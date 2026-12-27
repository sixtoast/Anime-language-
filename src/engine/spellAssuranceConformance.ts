export type AssuranceRecordType =
  | "artifact" | "configuration" | "evidence" | "claim" | "execution" | "grant" | "defeater"
  | "argument" | "context" | "assumption" | "justification" | "loss" | "hazard" | "causalScenario"
  | "safetyConstraint" | "risk" | "residualRisk" | "requirement" | "contract" | "interface" | "module"
  | "dependency" | "physicalModel" | "capabilityGrant" | "rootDefinition" | "dependencyLock" | "operatingEnvelope"
  | "calibration" | "testPlan" | "testCase" | "testResult" | "monitor" | "recoveryProcedure"
  | "changeRequest" | "impactAssessment" | "reviewFinding" | "waiver" | "approval"
  | "qualificationDecision" | "revocationEvent" | "postOperationAssessment" | "agent";

export type AssuranceRecord = {
  recordType: AssuranceRecordType | "relation";
  recordId: string;
  revisionId?: string;
  status?: string;
  lifecycleState?: string;
  freshnessState?: string;
  reviewState?: string;
  configurationId?: string;
  rootArtifactRevision?: string;
  dependencyLockId?: string;
  physicalModelRevision?: string;
  calibrationSetId?: string;
  envelopeRevisionId?: string;
  authorityPolicyRevision?: string;
  targetScopeId?: string;
  residualAssessmentId?: string;
  scopeId?: string;
  scope?: string;
  environmentScope?: string;
  executedAt?: string;
  validFrom?: string;
  expiresAt?: string;
  revokedAt?: string;
  grantStatus?: string;
  subjectId?: string;
  actions?: string[];
  delegatedFrom?: string;
  parentGrantId?: string;
  authorityGrantIds?: string[];
  sourceInputs?: string[];
  claimConfigurationId?: string;
  [key: string]: unknown;
};
export type AssuranceRelation = {relationType:string;sourceRecordId:string;targetRecordId:string;sourceRevisionId?:string;targetRevisionId?:string;scope?:string;rationale?:string};
export type AssuranceIssue = {code:string;recordId?:string;detail:string;severity?:"error"|"warning"|"info"};

const allowed=new Set(["supports","refutes","depends_on","assumes","implements","constrains","verified_by","validated_by","measured_by","monitored_by","recovered_by","invalidates","supersedes","composed_with","grants","revokes","derived_from","configured_by"]);
export function inspectAssuranceModel(records:AssuranceRecord[],relations:AssuranceRelation[]):AssuranceIssue[]{
 const issues:AssuranceIssue[]=[];const byId=new Map<string,AssuranceRecord>();
 for(const r of records){if(byId.has(r.recordId))issues.push({code:"DUPLICATE_ID",recordId:r.recordId,detail:"Record identity is not unique."});else byId.set(r.recordId,r);}
 for(const e of relations){if(!allowed.has(e.relationType))issues.push({code:"UNKNOWN_RELATION",detail:e.relationType});if(!byId.has(e.sourceRecordId)||!byId.has(e.targetRecordId))issues.push({code:"BROKEN_EDGE",detail:e.sourceRecordId+" -> "+e.targetRecordId});}
 const configs=new Set(records.filter(r=>r.recordType==="configuration").map(r=>r.recordId));
 for(const r of records){
  if(r.recordType==="configuration")for(const f of ["rootArtifactRevision","dependencyLockId","physicalModelRevision","calibrationSetId","envelopeRevisionId","authorityPolicyRevision","targetScopeId"] as const)if(!r[f])issues.push({code:"INCOMPLETE_CONFIGURATION",recordId:r.recordId,detail:"Missing "+f});
  if(r.recordType==="execution"){if(!r.configurationId||!configs.has(r.configurationId))issues.push({code:"EXECUTION_CONFIGURATION_MISSING",recordId:r.recordId,detail:"Execution must reference one existing configuration."});if(["interrupted","failed","unknown"].includes(String(r.lifecycleState??""))&&!r.residualAssessmentId)issues.push({code:"RESIDUAL_ASSESSMENT_MISSING",recordId:r.recordId,detail:"Abnormal execution lacks residual-state assessment."});}
  if(r.recordType==="claim"&&r.status==="SUPPORTED"){const inc=relations.filter(e=>e.relationType==="supports"&&e.targetRecordId===r.recordId);if(!inc.length)issues.push({code:"UNSUPPORTED_CLAIM",recordId:r.recordId,detail:"SUPPORTED claim has no incoming support relation."});for(const e of inc){const s=byId.get(e.sourceRecordId);if(s?.recordType==="evidence"&&(s.freshnessState!=="current"||!["reviewed","accepted"].includes(String(s.reviewState??""))))issues.push({code:"INAPPLICABLE_SUPPORT",recordId:r.recordId,detail:"Supporting evidence is not current and reviewed/accepted."});}}
 }
 const graph=new Map<string,string[]>();for(const e of relations.filter(e=>e.relationType==="supports"&&byId.get(e.sourceRecordId)?.recordType==="claim")){const a=graph.get(e.sourceRecordId)??[];a.push(e.targetRecordId);graph.set(e.sourceRecordId,a);}
 const visiting=new Set<string>(),visited=new Set<string>();const visit=(id:string):boolean=>{if(visiting.has(id))return true;if(visited.has(id))return false;visiting.add(id);for(const n of graph.get(id)??[])if(visit(n))return true;visiting.delete(id);visited.add(id);return false;};
 for(const id of graph.keys())if(visit(id)){issues.push({code:"SUPPORT_CYCLE",recordId:id,detail:"Claim-support dependency contains a cycle."});break;}return issues;
}

type Kind = AssuranceRecord["recordType"];
const relationContracts:Record<string,{source:Kind[];target:Kind[]}> = {
 supports:{source:["evidence","argument","claim","justification","testResult","reviewFinding"],target:["claim","argument","requirement","safetyConstraint","qualificationDecision"]},
 refutes:{source:["evidence","defeater","reviewFinding","testResult"],target:["claim","argument","assumption","justification"]},
 depends_on:{source:["artifact","configuration","module","contract","interface","dependency","dependencyLock","execution","claim","requirement"],target:["artifact","configuration","module","contract","interface","dependency","dependencyLock","physicalModel","calibration","operatingEnvelope","capabilityGrant"]},
 assumes:{source:["claim","argument","configuration","module","contract","execution"],target:["assumption","context"]},
 implements:{source:["artifact","module","contract","interface"],target:["requirement","safetyConstraint","contract"]},
 constrains:{source:["hazard","safetyConstraint","requirement","contract","operatingEnvelope"],target:["artifact","module","configuration","execution","interface"]},
 verified_by:{source:["evidence","testResult"],target:["requirement","contract","claim","hazard","safetyConstraint","qualificationDecision"]},
 validated_by:{source:["evidence","testResult","reviewFinding"],target:["claim","context","assumption","operatingEnvelope","qualificationDecision"]},
 measured_by:{source:["evidence","testResult"],target:["risk","residualRisk","hazard","claim","postOperationAssessment"]},
 monitored_by:{source:["monitor","evidence"],target:["hazard","risk","execution","configuration","claim"]},
 recovered_by:{source:["recoveryProcedure"],target:["hazard","execution","residualRisk","postOperationAssessment"]},
 invalidates:{source:["changeRequest","reviewFinding","defeater","revocationEvent","evidence"],target:["claim","evidence","configuration","qualificationDecision","approval","capabilityGrant"]},
 supersedes:{source:["artifact","configuration","evidence","claim","requirement","contract","module","dependencyLock","calibration","operatingEnvelope","approval","qualificationDecision","capabilityGrant"],target:["artifact","configuration","evidence","claim","requirement","contract","module","dependencyLock","calibration","operatingEnvelope","approval","qualificationDecision","capabilityGrant"]},
 composed_with:{source:["module","contract","interface","artifact"],target:["module","contract","interface","artifact"]},
 grants:{source:["capabilityGrant"],target:["module","artifact","execution","agent"]},
 revokes:{source:["revocationEvent"],target:["capabilityGrant"]},
 derived_from:{source:["artifact","evidence","claim","argument","configuration","impactAssessment"],target:["artifact","evidence","claim","argument","configuration","changeRequest","testResult"]},
 configured_by:{source:["execution","module","artifact"],target:["configuration","dependencyLock","rootDefinition"]}
};

function isString(v:unknown):v is string{return typeof v==="string"&&v.length>0;}
function scopeMatches(a:unknown,b:unknown):boolean{return !isString(a)||!isString(b)||a===b;}
function parseTime(v:unknown):number|undefined{if(!isString(v))return undefined;const n=Date.parse(v);return Number.isFinite(n)?n:undefined;}

/** Expanded semantic pass. Findings are deterministic and do not infer physical truth. */
export function inspectAssuranceModelV2(records:AssuranceRecord[],relations:AssuranceRelation[]):AssuranceIssue[]{
 const issues:AssuranceIssue[]=[];const byId=new Map<string,AssuranceRecord>();
 const add=(code:string,recordId:string|undefined,detail:string,severity:"error"|"warning"|"info"="error")=>issues.push({code,recordId,detail,severity});
 for(const r of records){if(byId.has(r.recordId))add("DUPLICATE_ID",r.recordId,"Record identity is not unique.");else byId.set(r.recordId,r);}
 for(const e of relations){
  const s=byId.get(e.sourceRecordId),t=byId.get(e.targetRecordId);
  if(!allowed.has(e.relationType)){add("UNKNOWN_RELATION",e.sourceRecordId,"Unknown relation type: "+e.relationType);continue;}
  if(!s||!t){add("BROKEN_EDGE",e.sourceRecordId,e.sourceRecordId+" -> "+e.targetRecordId+" has a missing endpoint.");continue;}
  const contract=relationContracts[e.relationType];
  if(contract&&(!contract.source.includes(s.recordType)||!contract.target.includes(t.recordType)))add("RELATION_ENDPOINT_TYPE_MISMATCH",e.sourceRecordId,e.relationType+" does not permit "+s.recordType+" -> "+t.recordType+".");
  if(e.sourceRevisionId&&s.revisionId&&e.sourceRevisionId!==s.revisionId)add("RELATION_SOURCE_REVISION_MISMATCH",e.sourceRecordId,"Edge source revision does not match the referenced record revision.");
  if(e.targetRevisionId&&t.revisionId&&e.targetRevisionId!==t.revisionId)add("RELATION_TARGET_REVISION_MISMATCH",e.targetRecordId,"Edge target revision does not match the referenced record revision.");
 }
 const configs=new Map(records.filter(r=>r.recordType==="configuration").map(r=>[r.recordId,r]));
 for(const r of records){
  if(r.recordType==="configuration"){
   for(const f of ["rootArtifactRevision","dependencyLockId","physicalModelRevision","calibrationSetId","envelopeRevisionId","authorityPolicyRevision","targetScopeId"] as const)if(!isString(r[f]))add("INCOMPLETE_CONFIGURATION",r.recordId,"Missing "+f+".");
   if(r.qualificationState!=="qualified")add("CONFIGURATION_NOT_QUALIFIED",r.recordId,"Configuration is not explicitly qualified; this is a blocker for an acceptance decision.","warning");
  }
  if(r.recordType==="execution"){
   const c=isString(r.configurationId)?configs.get(r.configurationId):undefined;
   if(!c)add("EXECUTION_CONFIGURATION_MISSING",r.recordId,"Execution must reference an existing configuration.");
   if(["interrupted","failed","unknown","partial"].includes(String(r.lifecycleState??""))&&!isString(r.residualAssessmentId))add("RESIDUAL_ASSESSMENT_MISSING",r.recordId,"Abnormal or indeterminate execution lacks a residual-state assessment.");
   if(c&&isString(r.targetScopeId)&&isString(c.targetScopeId)&&r.targetScopeId!==c.targetScopeId)add("EXECUTION_TARGET_SCOPE_MISMATCH",r.recordId,"Execution target scope differs from its configuration.");
   const start=parseTime(r.executedAt);
   for(const grantId of Array.isArray(r.authorityGrantIds)?r.authorityGrantIds:[]){
    const g=typeof grantId==="string"?byId.get(grantId):undefined;
    if(!g||g.recordType!=="capabilityGrant"){add("EXECUTION_GRANT_MISSING",r.recordId,"Execution references a missing or non-grant authority record.");continue;}
    const from=parseTime(g.validFrom),until=parseTime(g.expiresAt),revoked=parseTime(g.revokedAt);
    if(start!==undefined&&from!==undefined&&start<from)add("GRANT_NOT_YET_VALID",r.recordId,"Execution began before a referenced grant became valid.");
    if(start!==undefined&&until!==undefined&&start>=until)add("GRANT_EXPIRED",r.recordId,"Execution began at or after grant expiry.");
    if(g.grantStatus==="revoked"||revoked!==undefined&&(start===undefined||start>=revoked))add("GRANT_REVOKED",r.recordId,"Execution references a grant revoked at or before the recorded start; this does not establish that already-produced physical effects were reversed.");
    if(g.grantStatus==="revoked"&&revoked!==undefined&&start!==undefined&&start<revoked&&["active","interrupted","unknown"].includes(String(r.lifecycleState??"")))add("GRANT_REVOKED_DURING_EXECUTION",r.recordId,"Grant revocation occurred during a potentially active execution; termination and residual-state handling require separate evidence.","warning");
    if(isString(r.targetScopeId)&&isString(g.scopeId)&&r.targetScopeId!==g.scopeId)add("GRANT_SCOPE_MISMATCH",r.recordId,"Grant scope does not match execution target scope.");
   }
  }
  if(r.recordType==="evidence"){
   const c=isString(r.configurationId)?configs.get(r.configurationId):undefined;
   if(isString(r.configurationId)&&!c)add("EVIDENCE_CONFIGURATION_MISSING",r.recordId,"Evidence references an unknown configuration.");
   if(c){
    for(const [field,configField] of [["targetScopeId","targetScopeId"],["physicalModelRevision","physicalModelRevision"],["calibrationSetId","calibrationSetId"],["envelopeRevisionId","envelopeRevisionId"]] as const)
     if(isString(r[field])&&isString(c[configField])&&r[field]!==c[configField])add("EVIDENCE_CONFIGURATION_BINDING_MISMATCH",r.recordId,"Evidence "+field+" does not match the referenced configuration.");
   }
   if(r.freshnessState==="stale"||r.freshnessState==="invalid"||r.freshnessState==="unknown")add("EVIDENCE_NOT_CURRENT",r.recordId,"Evidence freshness is not current.","warning");
   if(r.uncertaintyState==="contradicted")add("EVIDENCE_CONTRADICTED",r.recordId,"Evidence is marked contradicted.","warning");
  }
  if(r.recordType==="claim"&&r.status==="SUPPORTED"){
   const incoming=relations.filter(e=>e.relationType==="supports"&&e.targetRecordId===r.recordId);
   if(!incoming.length)add("UNSUPPORTED_CLAIM",r.recordId,"SUPPORTED claim has no incoming support relation.");
   for(const e of incoming){const source=byId.get(e.sourceRecordId);if(source?.recordType==="evidence"){
    if(source.freshnessState!=="current"||!["reviewed","accepted"].includes(String(source.reviewState??"")))add("INAPPLICABLE_SUPPORT",r.recordId,"Supporting evidence is not both current and reviewed/accepted.");
    if(!scopeMatches(source.targetScopeId,r.targetScopeId))add("EVIDENCE_TARGET_SCOPE_MISMATCH",r.recordId,"Supporting evidence and claim declare different target scopes.");
    if(!scopeMatches(source.environmentScope,r.environmentScope))add("EVIDENCE_ENVIRONMENT_SCOPE_MISMATCH",r.recordId,"Supporting evidence and claim declare different environment scopes.");
    const claimCfg=isString(r.configurationId)?r.configurationId:undefined;
    if(claimCfg&&isString(source.configurationId)&&claimCfg!==source.configurationId)add("EVIDENCE_CONFIGURATION_MISMATCH",r.recordId,"Supporting evidence is bound to a different configuration.");
   }}
  }
 }
 // Delegation may narrow, never broaden, a parent grant.
 for(const g of records.filter(r=>r.recordType==="capabilityGrant"&&isString(r.parentGrantId))){
  const parent=byId.get(String(g.parentGrantId));
  if(!parent||parent.recordType!=="capabilityGrant"){add("PARENT_GRANT_MISSING",g.recordId,"Delegated grant has no valid parent grant.");continue;}
  const parentActions=Array.isArray(parent.actions)?parent.actions:[],childActions=Array.isArray(g.actions)?g.actions:[];
  if(childActions.some(a=>!parentActions.includes(a)))add("DELEGATION_ACTION_ESCALATION",g.recordId,"Delegated grant contains an action absent from its parent grant.");
  if(isString(g.scopeId)&&isString(parent.scopeId)&&g.scopeId!==parent.scopeId)add("DELEGATION_SCOPE_NOT_PROVEN_SUBSET",g.recordId,"Scope differs from parent scope; this checker cannot prove a narrower set relationship, so delegation requires review.","warning");
  const pExpiry=parseTime(parent.expiresAt),cExpiry=parseTime(g.expiresAt);
  if(pExpiry!==undefined&&(cExpiry===undefined||cExpiry>pExpiry))add("DELEGATION_VALIDITY_ESCALATION",g.recordId,"Delegated grant expiry is absent or later than its parent grant.");
 }
 // Only claim-to-claim support dependencies are cycle-checked; runtime and provenance cycles are not conflated.
 const graph=new Map<string,string[]>();for(const e of relations.filter(e=>e.relationType==="supports"&&byId.get(e.sourceRecordId)?.recordType==="claim"&&byId.get(e.targetRecordId)?.recordType==="claim")){const a=graph.get(e.sourceRecordId)??[];a.push(e.targetRecordId);graph.set(e.sourceRecordId,a);}
 const visiting=new Set<string>(),visited=new Set<string>();const visit=(id:string):boolean=>{if(visiting.has(id))return true;if(visited.has(id))return false;visiting.add(id);for(const n of graph.get(id)??[])if(visit(n))return true;visiting.delete(id);visited.add(id);return false;};
 for(const id of graph.keys())if(visit(id)){add("SUPPORT_CYCLE",id,"Claim-support dependency contains a cycle.");break;}
 // Multiple evidence items sharing the same source inputs are not independent corroboration.
 for(const e of records.filter(r=>r.recordType==="evidence"&&Array.isArray(r.sourceInputs))){
  const peers=records.filter(r=>r.recordType==="evidence"&&r.recordId!==e.recordId&&Array.isArray(r.sourceInputs)&&JSON.stringify([...(r.sourceInputs as string[])].sort())===JSON.stringify([...(e.sourceInputs as string[])].sort()));
  if(peers.length)add("SHARED_EVIDENCE_PROVENANCE",e.recordId,"Evidence shares the same declared source inputs with another evidence record; do not count it as independent corroboration.","warning");
 }
 return issues;
}
