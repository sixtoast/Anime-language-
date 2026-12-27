export type TruthState = "SUPPORTED" | "REFUTED" | "UNKNOWN" | "CONDITIONAL";
export type EvaluationState = TruthState | "CHALLENGED";
export type EvidenceDisposition = "supports" | "refutes" | "neutral";
export type Premise = {
  id: string; kind: "evidence" | "assumption" | "claim";
  state?: TruthState; claimId?: string;
  disposition?: EvidenceDisposition;
  freshness?: "current" | "reviewDue" | "stale" | "invalid" | "unknown";
  review?: "accepted" | "reviewed" | "unreviewed" | "rejected";
  independenceGroup?: string;
};
export type Scope = {
  claimIds?: string[]; argumentIds?: string[]; configurationIds?: string[];
  targetIds?: string[]; environmentIds?: string[];
  operatingEnvelopeIds?: string[];
  validFrom?: string; validUntil?: string;
};
export type Defeater = {
  id: string; disposition: "open" | "resolved_in_favour" | "upheld";
  resolutionEvidenceIds?: string[]; addressesClaimIds?: string[];
  scope?: Scope;
};
export type Argument = {
  id: string; conclusionClaimId: string;
  operator: "ALL" | "ANY" | "AT_LEAST";
  premiseIds: string[]; threshold?: number;
  defeaterIds?: string[]; conditionalOn?: string[];
};
export type Claim = {
  id: string; argumentIds: string[]; aggregation: "ANY" | "ALL";
  required?: boolean; claimClass?: string;
};
export type EvaluationContext = {
  evaluatedAt: string;
  configurationId?: string; targetId?: string; environmentId?: string;
  operatingEnvelopeId?: string;
};
export type DecisionPolicy = {
  id: string; version?: string; authorityId?: string; sourceRecordId?: string;
  requiredClaimIds: string[]; requiredClaimClasses: string[];
  applicability?: Scope; approved?: boolean;
};
export type Evaluation = {
  id: string; state: EvaluationState; reasons: string[];
  independentSupportCount: number; cyclePath?: string[];
};
export type AssuranceDecision = {
  state: "ACCEPTABLE_WITHIN_SCOPE" | "CONDITIONAL" | "NOT_ESTABLISHED" | "CHALLENGED" | "REJECTED";
  claimEvaluations: Record<string, Evaluation>;
  argumentEvaluations: Record<string, Evaluation>;
  blockers: string[]; warnings: string[];
  graph: { valid: boolean; cycles: string[][]; missingReferences: string[] };
  policy?: {
    id: string; status: "COMPLETE_FOR_DECLARED_SCOPE" | "INCOMPLETE" | "UNKNOWN";
    declaredCoverageComplete: boolean; authoritativelyValidated: boolean;
    missingClaimIds: string[]; missingClaimClasses: string[]; reasons: string[];
  };
};
const unique = <T,>(xs:T[]):T[] => [...new Set(xs)];
function evidenceState(p:Premise):TruthState {
  if(p.kind==="evidence") {
    if(p.freshness!=="current" || !["accepted","reviewed"].includes(String(p.review))) return "UNKNOWN";
    if(p.disposition==="supports") return "SUPPORTED";
    if(p.disposition==="refutes") return "REFUTED";
    return "UNKNOWN";
  }
  return p.state ?? "UNKNOWN";
}
function combine(states:TruthState[], op:"ALL"|"ANY"|"AT_LEAST", k:number):TruthState {
  if(!states.length) return "UNKNOWN";
  const s=states.filter(x=>x==="SUPPORTED").length;
  const r=states.filter(x=>x==="REFUTED").length;
  const c=states.filter(x=>x==="CONDITIONAL").length;
  const u=states.length-s-r-c;
  if(op==="ALL") {
    if(r) return "REFUTED";
    if(s===states.length) return "SUPPORTED";
    if(c) return "CONDITIONAL";
    return "UNKNOWN";
  }
  if(op==="ANY") {
    if(s) return "SUPPORTED";
    if(r===states.length) return "REFUTED";
    if(c) return "CONDITIONAL";
    return "UNKNOWN";
  }
  if(!Number.isInteger(k)||k<1||k>states.length) return "UNKNOWN";
  if(s>=k) return "SUPPORTED";
  if(s+c+u<k) return "REFUTED";
  if(s+c>=k) return "CONDITIONAL";
  return "UNKNOWN";
}
type Applicability = "APPLIES" | "DOES_NOT_APPLY" | "UNKNOWN";
function applies(scope:Scope|undefined, target:Scope, ctx:EvaluationContext):Applicability {
  if(!scope) return "APPLIES";
  const dimensions:[keyof Scope,string|undefined][]=[
    ["claimIds",target.claimIds?.[0]],["argumentIds",target.argumentIds?.[0]],
    ["configurationIds",ctx.configurationId],["targetIds",ctx.targetId],
    ["environmentIds",ctx.environmentId],["operatingEnvelopeIds",ctx.operatingEnvelopeId]
  ];
  for(const [key,value] of dimensions) {
    const allowed=scope[key] as string[]|undefined;
    if(allowed?.length) {
      if(!value) return "UNKNOWN";
      if(!allowed.includes(value)) return "DOES_NOT_APPLY";
    }
  }
  const now=Date.parse(ctx.evaluatedAt);
  if(!Number.isFinite(now)) return "UNKNOWN";
  if(scope.validFrom) {
    const from=Date.parse(scope.validFrom);
    if(!Number.isFinite(from)) return "UNKNOWN";
    if(now<from) return "DOES_NOT_APPLY";
  }
  if(scope.validUntil) {
    const until=Date.parse(scope.validUntil);
    if(!Number.isFinite(until)) return "UNKNOWN";
    if(now>until) return "DOES_NOT_APPLY";
  }
  return "APPLIES";
}
function cyclesFor(claims:Claim[], args:Argument[], premises:Premise[]):string[][] {
  const claimIds=new Set(claims.map(c=>c.id));
  const argMap=new Map(args.map(a=>[a.id,a]));
  const premMap=new Map(premises.map(p=>[p.id,p]));
  const edges=new Map<string,string[]>();
  for(const c of claims) {
    const deps:string[]=[];
    for(const aid of c.argumentIds) {
      const a=argMap.get(aid); if(!a) continue;
      for(const pid of a.premiseIds) {
        const p=premMap.get(pid);
        if(p?.kind==="claim" && p.claimId && claimIds.has(p.claimId)) deps.push(p.claimId);
      }
    }
    edges.set(c.id,unique(deps));
  }
  // Iterative three-colour DFS: graph depth cannot consume the JavaScript call stack.
  const colour=new Map<string,number>(), found:string[][]=[];
  for(const root of claimIds) {
    if(colour.has(root)) continue;
    const path=[root], frames=[{id:root,index:0}]; colour.set(root,1);
    while(frames.length) {
      const frame=frames[frames.length-1], nexts=edges.get(frame.id)??[];
      if(frame.index>=nexts.length) {
        frames.pop(); path.pop(); colour.set(frame.id,2); continue;
      }
      const next=nexts[frame.index++], mark=colour.get(next)??0;
      if(mark===1) {
        const i=path.indexOf(next); found.push([...path.slice(i),next]);
      } else if(mark===0) {
        colour.set(next,1); path.push(next); frames.push({id:next,index:0});
      }
    }
  }
  return found;
}
export function evaluateAssuranceGraph(
  premises:Premise[], arguments_:Argument[], claims:Claim[], defeaters:Defeater[],
  context:EvaluationContext, policy?:DecisionPolicy
):AssuranceDecision {
  const pMap=new Map(premises.map(x=>[x.id,x]));
  const aMap=new Map(arguments_.map(x=>[x.id,x]));
  const cMap=new Map(claims.map(x=>[x.id,x]));
  const dMap=new Map(defeaters.map(x=>[x.id,x]));
  const argumentEvaluations:Record<string,Evaluation>={};
  const claimEvaluations:Record<string,Evaluation>={};
  const missing:string[]=[];\n  const duplicateIds=[...premises.map(x=>x.id),...arguments_.map(x=>x.id),...claims.map(x=>x.id),...defeaters.map(x=>x.id)].filter((id,i,all)=>all.indexOf(id)!==i);\n  for(const id of unique(duplicateIds)) missing.push("duplicate record identifier across graph namespaces: "+id);
  const cycles=cyclesFor(claims,arguments_,premises);
  for(const a of arguments_) {
    if(!cMap.has(a.conclusionClaimId)) missing.push("argument "+a.id+" concludes missing claim "+a.conclusionClaimId);
    for(const id of a.premiseIds) if(!pMap.has(id)) missing.push("argument "+a.id+" references missing premise "+id);
    for(const id of a.defeaterIds??[]) if(!dMap.has(id)) missing.push("argument "+a.id+" references missing defeater "+id);
  }
  for(const p of premises) if(p.kind==="claim" && p.claimId && !cMap.has(p.claimId)) missing.push("premise "+p.id+" references missing claim "+p.claimId);\n  for(const c of claims) for(const id of c.argumentIds) {
    if(!aMap.has(id)) missing.push("claim "+c.id+" references missing argument "+id);
    else if(aMap.get(id)!.conclusionClaimId!==c.id) missing.push("argument "+id+" conclusion does not match owning claim "+c.id);
  }
  const cycleNodes=new Set(cycles.flat());
  const claimStatus=new Map<string,"VISITING"|"DONE">();
  const MAX_RECURSIVE_EVALUATION_DEPTH=128;
  const evaluateClaim=(id:string,depth=0):Evaluation=>{
    const cached=claimEvaluations[id]; if(cached) return cached;
    const claim=cMap.get(id);
    if(depth>MAX_RECURSIVE_EVALUATION_DEPTH) return {id,state:"UNKNOWN",reasons:["Maximum recursive evaluation depth exceeded; evaluation stopped safely."],independentSupportCount:0};
    if(!claim) return {id,state:"UNKNOWN",reasons:["Referenced subordinate claim is missing."],independentSupportCount:0};
    if(cycleNodes.has(id)) {
      const path=cycles.find(x=>x.includes(id))??[id,id];
      return claimEvaluations[id]={id,state:"UNKNOWN",reasons:["Recursive support cycle prevents a well-founded evaluation."],independentSupportCount:0,cyclePath:path};
    }
    if(claimStatus.get(id)==="VISITING") return {id,state:"UNKNOWN",reasons:["Recursive evaluation guard detected a cycle."],independentSupportCount:0};
    claimStatus.set(id,"VISITING");
    const args=claim.argumentIds.map(aid=>evaluateArgument(aid,depth+1));
    let state:EvaluationState="UNKNOWN"; const reasons:string[]=[];
    if(!args.length) reasons.push("Claim has no supporting arguments.");
    else {
      const truth=args.map(x=>x.state==="CHALLENGED"?"UNKNOWN":x.state as TruthState);
      state=combine(truth,claim.aggregation,1);
      const challenged=args.some(x=>x.state==="CHALLENGED");
      if(state!=="REFUTED" && challenged && (claim.aggregation==="ALL" || state!=="SUPPORTED")) {
        state="CHALLENGED"; reasons.push("A necessary or unresolved alternative argument remains challenged.");
      }
      for(const x of args) reasons.push(...x.reasons);
    }
    claimStatus.set(id,"DONE");
    const support=unique(args.flatMap(x=>x.reasons.filter(r=>r.startsWith("support-group:")))).length;
    return claimEvaluations[id]={id,state,reasons:unique(reasons),independentSupportCount:support};
  };
  const evaluateArgument=(id:string,depth=0):Evaluation=>{
    const cached=argumentEvaluations[id]; if(cached) return cached;
    const a=aMap.get(id);
    if(!a) return {id,state:"UNKNOWN",reasons:["Argument record is missing."],independentSupportCount:0};
    const selected=a.premiseIds.map(pid=>pMap.get(pid)).filter(Boolean) as Premise[];
    if(selected.length!==a.premiseIds.length) return argumentEvaluations[id]={id,state:"UNKNOWN",reasons:["One or more premise records are missing."],independentSupportCount:0};
    const states:TruthState[]=[], groups:string[]=[], reasons:string[]=[];
    for(const p of selected) {
      let s:TruthState;
      if(p.kind==="claim") {
        if(!p.claimId) {s="UNKNOWN";reasons.push("Claim premise "+p.id+" has no claimId.");}
        else {
          const child=evaluateClaim(p.claimId,depth+1); s=child.state==="CHALLENGED"?"UNKNOWN":child.state;
          reasons.push("Subclaim "+p.claimId+" evaluated "+child.state+".");
        }
      } else s=evidenceState(p);
      states.push(s);
      if(p.kind==="evidence" && s==="SUPPORTED") groups.push(p.independenceGroup??"evidence:"+p.id);
      if(p.kind==="evidence" && s==="UNKNOWN") reasons.push("Evidence "+p.id+" is not currently admissible as support.");
    }
    const uniqueGroups=unique(groups);
    let state= a.operator==="AT_LEAST"
      ? combine([...states.filter((s,i)=>selected[i].kind!=="evidence"||s!=="SUPPORTED"),...uniqueGroups.map(()=> "SUPPORTED" as TruthState)],"AT_LEAST",a.threshold??1)
      : combine(states,""+a.operator as "ALL"|"ANY",1);
    if(a.operator==="AT_LEAST" && groups.length!==uniqueGroups.length)
      reasons.push("Repeated evidence independence groups are counted once.");
    for(const condId of a.conditionalOn??[]) {
      const p=pMap.get(condId);
      if(!p) {state="UNKNOWN";reasons.push("Missing condition "+condId+".");continue;}
      const s=p.kind==="claim"&&p.claimId?evaluateClaim(p.claimId,depth+1).state:evidenceState(p);
      if(s==="REFUTED") {state="REFUTED";reasons.push("Condition "+condId+" is refuted.");}
      else if(s!=="SUPPORTED"&&state==="SUPPORTED") {state="CONDITIONAL";reasons.push("Condition "+condId+" is unresolved.");}
    }
    for(const did of a.defeaterIds??[]) {
      const d=dMap.get(did); if(!d) {state="UNKNOWN";continue;}
      const applicability=applies(d.scope,{argumentIds:[a.id],claimIds:[a.conclusionClaimId]},context);
      if(applicability==="DOES_NOT_APPLY") {reasons.push("Defeater "+did+" is outside the evaluated scope.");continue;}
      if(applicability==="UNKNOWN") {if(state!=="REFUTED") state="CHALLENGED";reasons.push("Applicability of defeater "+did+" is unknown.");continue;}
      if(d.disposition==="upheld") {state="REFUTED";reasons.push("Applicable defeater "+did+" is upheld.");}
      else if(d.disposition==="open" && state!=="REFUTED") {state="CHALLENGED";reasons.push("Applicable defeater "+did+" remains open.");}
      else if(d.disposition==="resolved_in_favour") {
        if(!d.resolutionEvidenceIds?.length) {state="UNKNOWN";reasons.push("Defeater "+did+" lacks resolution evidence.");}
        else if(!d.addressesClaimIds?.includes(a.conclusionClaimId)) {state="UNKNOWN";reasons.push("Resolution evidence is not explicitly linked to the proposition challenged.");}
      }
    }
    reasons.push(...uniqueGroups.map(g=>"support-group:"+g));
    return argumentEvaluations[id]={id,state,reasons:unique(reasons),independentSupportCount:uniqueGroups.length};
  };
  // Evaluate all nodes; cycles are quarantined as UNKNOWN rather than recursed through.
  for(const c of claims) evaluateClaim(c.id);
  for(const a of arguments_) if(!argumentEvaluations[a.id]) evaluateArgument(a.id);
  const blockers:string[]=[],warnings:string[]=[];
  const policyRequiredIds=new Set(policy?.requiredClaimIds??[]);\n  const policyRequiredClasses=new Set(policy?.requiredClaimClasses??[]);\n  const required=claims.filter(c=>c.required!==false || policyRequiredIds.has(c.id) || (!!c.claimClass && policyRequiredClasses.has(c.claimClass)));
  for(const c of required) {
    const e=claimEvaluations[c.id];
    if(!e||e.state==="UNKNOWN") blockers.push("Required claim "+c.id+" is not established.");
    else if(e.state==="REFUTED") blockers.push("Required claim "+c.id+" is refuted.");
    else if(e.state==="CHALLENGED") blockers.push("Required claim "+c.id+" remains challenged.");
    else if(e.state==="CONDITIONAL") warnings.push("Required claim "+c.id+" is conditional.");
  }
  if(missing.length) blockers.push(...missing);
  let state:AssuranceDecision["state"];
  if(required.some(c=>claimEvaluations[c.id]?.state==="REFUTED")) state="REJECTED";
  else if(required.some(c=>claimEvaluations[c.id]?.state==="CHALLENGED")) state="CHALLENGED";
  else if(required.some(c=>!claimEvaluations[c.id]||claimEvaluations[c.id].state==="UNKNOWN")||!required.length||missing.length||cycles.length) state="NOT_ESTABLISHED";
  else if(required.some(c=>claimEvaluations[c.id]?.state==="CONDITIONAL")) state="CONDITIONAL";
  else state="ACCEPTABLE_WITHIN_SCOPE";
  let policyResult:AssuranceDecision["policy"];
  if(policy) {
    const missingClaimIds=policy.requiredClaimIds.filter(id=>!cMap.has(id));
    const represented=new Set(claims.map(c=>c.claimClass).filter(Boolean) as string[]);
    const missingClaimClasses=policy.requiredClaimClasses.filter(x=>!represented.has(x));
    const applicability=applies(policy.applicability,{},context);
    const reasons:string[]=[];
    if(!policy.version||!policy.authorityId||!policy.sourceRecordId) reasons.push("Policy version, authority and source record are all required for accountable completeness.");
    if(policy.approved!==true) reasons.push("Policy approval is not verified.");
    if(applicability!=="APPLIES") reasons.push("Policy applicability to this evaluation context is not established.");
    if(missingClaimIds.length) reasons.push("Required policy claim identifiers are absent from the claim graph.");
    if(missingClaimClasses.length) reasons.push("Required claim classes are absent from the claim graph.");
    const declaredCoverageComplete=!missingClaimIds.length&&!missingClaimClasses.length&&applicability==="APPLIES";
    const authoritativelyValidated=declaredCoverageComplete&&!!policy.version&&!!policy.authorityId&&!!policy.sourceRecordId&&policy.approved===true;
    const status=authoritativelyValidated?"COMPLETE_FOR_DECLARED_SCOPE":(reasons.length?"INCOMPLETE":"UNKNOWN");
    if(!authoritativelyValidated) warnings.push("Decision-policy completeness is not established; a valid decision cannot establish policy exhaustiveness.");
    policyResult={id:policy.id,status,declaredCoverageComplete,authoritativelyValidated,missingClaimIds,missingClaimClasses,reasons};
  }
  return {state,claimEvaluations,argumentEvaluations,blockers,warnings,graph:{valid:!cycles.length&&!missing.length,cycles,missingReferences:unique(missing)},...(policyResult?{policy:policyResult}:{})};
}
