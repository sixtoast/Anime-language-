export type TruthState = "SUPPORTED" | "REFUTED" | "UNKNOWN" | "CONDITIONAL";
export type EvidenceDisposition = "supports" | "refutes" | "neutral";
export type Premise = {
  id: string;
  kind: "evidence" | "assumption" | "claim";
  state?: TruthState;
  disposition?: EvidenceDisposition;
  freshness?: "current" | "reviewDue" | "stale" | "invalid" | "unknown";
  review?: "accepted" | "reviewed" | "unreviewed" | "rejected";
  independenceGroup?: string;
};
export type Defeater = { id: string; disposition: "open" | "resolved_in_favour" | "upheld"; resolutionEvidenceIds?: string[] };
export type Argument = {
  id: string;
  conclusionClaimId: string;
  operator: "ALL" | "ANY" | "AT_LEAST";
  premiseIds: string[];
  threshold?: number;
  defeaterIds?: string[];
  conditionalOn?: string[];
};
export type Claim = { id: string; argumentIds: string[]; aggregation: "ANY" | "ALL"; required?: boolean };
export type Evaluation = { id: string; state: TruthState | "CHALLENGED"; reasons: string[]; independentSupportCount: number };
export type AssuranceDecision = {
  state: "ACCEPTABLE_WITHIN_SCOPE" | "CONDITIONAL" | "NOT_ESTABLISHED" | "CHALLENGED" | "REJECTED";
  claimEvaluations: Record<string, Evaluation>;
  blockers: string[];
  warnings: string[];
};

const unique = <T,>(values:T[]):T[] => [...new Set(values)];
function premiseState(p:Premise):TruthState {
  if(p.kind==="evidence"){
    if(p.freshness!=="current" || !["accepted","reviewed"].includes(String(p.review))) return "UNKNOWN";
    if(p.disposition==="supports") return "SUPPORTED";
    if(p.disposition==="refutes") return "REFUTED";
    return "UNKNOWN";
  }
  return p.state ?? "UNKNOWN";
}
function aggregate(states:TruthState[],operator:"ALL"|"ANY"|"AT_LEAST",threshold:number):TruthState {
  if(!states.length) return "UNKNOWN";
  const yes=states.filter(s=>s==="SUPPORTED").length;
  const no=states.filter(s=>s==="REFUTED").length;
  const conditional=states.filter(s=>s==="CONDITIONAL").length;
  const unknown=states.length-yes-no-conditional;
  if(operator==="ALL"){
    if(no>0)return "REFUTED";
    if(yes===states.length)return "SUPPORTED";
    if(conditional>0)return "CONDITIONAL";
    return "UNKNOWN";
  }
  if(operator==="ANY"){
    if(yes>0)return "SUPPORTED";
    if(no===states.length)return "REFUTED";
    if(conditional>0)return "CONDITIONAL";
    return "UNKNOWN";
  }
  if(!Number.isInteger(threshold)||threshold<1||threshold>states.length)return "UNKNOWN";
  if(yes>=threshold)return "SUPPORTED";
  if(yes+conditional+unknown<threshold)return "REFUTED";
  if(yes+conditional>=threshold)return "CONDITIONAL";
  return "UNKNOWN";
}
export function evaluateAssuranceArguments(premises:Premise[],arguments_:Argument[],claims:Claim[],defeaters:Defeater[]):AssuranceDecision {
 const premiseMap=new Map(premises.map(p=>[p.id,p]));
 const argumentMap=new Map(arguments_.map(a=>[a.id,a]));
 const defeaterMap=new Map(defeaters.map(d=>[d.id,d]));
 const evaluations:Record<string,Evaluation>={};
 const warnings:string[]=[];
 const blockers:string[]=[];
 for(const a of arguments_){
  const selected=a.premiseIds.map(id=>premiseMap.get(id));
  const missing=a.premiseIds.filter(id=>!premiseMap.has(id));
  if(missing.length){evaluations[a.id]={id:a.id,state:"UNKNOWN",reasons:["Missing premises: "+missing.join(", ")],independentSupportCount:0};continue;}
  const present=selected as Premise[];
  const states=present.map(p=>premiseState(p));
  const supportedEvidence=present.filter(p=>p.kind==="evidence"&&premiseState(p)==="SUPPORTED");
  const groups=supportedEvidence.map(p=>p.independenceGroup??"evidence:"+p.id);
  const independentSupportCount=unique(groups).length;
  const duplicateGroups=groups.filter((g,i)=>groups.indexOf(g)!==i);
  const countedGroups=new Set<string>();
  const independentStates=present.map((p,i)=>{
   if(p.kind!=="evidence"||states[i]!=="SUPPORTED")return states[i];
   const group=p.independenceGroup??"evidence:"+p.id;
   if(countedGroups.has(group))return "UNKNOWN" as TruthState;
   countedGroups.add(group);return states[i];
  });
  const reasons:string[]=[];
  if(duplicateGroups.length)reasons.push("Some supporting evidence shares an independence group; it is counted once.");
  if(present.some(p=>p.kind==="evidence"&&premiseState(p)==="UNKNOWN"))reasons.push("At least one evidence premise is stale, unreviewed, neutral or otherwise inapplicable.");
  const conditionStates=(a.conditionalOn??[]).map(id=>({id,p:premiseMap.get(id)}));
  const missingConditions=conditionStates.filter(x=>!x.p).map(x=>x.id);
  const refutedConditions=conditionStates.filter(x=>x.p&&premiseState(x.p)==="REFUTED").map(x=>x.id);
  const unresolved=conditionStates.filter(x=>!x.p||premiseState(x.p)!=="SUPPORTED").map(x=>x.id);
  if(unresolved.length)reasons.push("Unresolved conditions: "+unresolved.join(", "));
  let state=aggregate(independentStates,a.operator,a.threshold??1);
  if(missingConditions.length){state="UNKNOWN";reasons.push("Missing condition records: "+missingConditions.join(", "));}
  else if(refutedConditions.length){state="REFUTED";reasons.push("Refuted conditions: "+refutedConditions.join(", "));}
  else if(unresolved.length&&state==="SUPPORTED")state="CONDITIONAL";
  const ds=(a.defeaterIds??[]).map(id=>defeaterMap.get(id));
  const missingDefeaters=(a.defeaterIds??[]).filter(id=>!defeaterMap.has(id));
  if(missingDefeaters.length){state="UNKNOWN";reasons.push("Missing defeater records: "+missingDefeaters.join(", "));}
  if(ds.some(d=>d?.disposition==="upheld")){state="REFUTED";reasons.push("An upheld defeater defeats this argument.");}
  else if(ds.some(d=>d?.disposition==="open")){state="CHALLENGED";reasons.push("An unresolved defeater remains open.");}
  else if(ds.some(d=>d?.disposition==="resolved_in_favour"&&!(d.resolutionEvidenceIds?.length))){state="UNKNOWN";reasons.push("A defeater is marked resolved in favour without resolution evidence.");}
  evaluations[a.id]={id:a.id,state,reasons,independentSupportCount};
 }
 for(const c of claims){
  const args=c.argumentIds.map(id=>evaluations[id]);
  const missing=c.argumentIds.filter(id=>!argumentMap.has(id)||!evaluations[id]);
  let state:Evaluation["state"];
  const reasons:string[]=[];
  if(missing.length){state="UNKNOWN";reasons.push("Missing argument records: "+missing.join(", "));}
  else {
   const states=args.map(a=>a.state==="CHALLENGED"?"UNKNOWN":a.state as TruthState);
   state=aggregate(states,c.aggregation,1);
   const challenged=args.some(a=>a.state==="CHALLENGED");
   if(state!=="REFUTED"&&challenged&&(c.aggregation==="ALL"||state!=="SUPPORTED")){state="CHALLENGED";reasons.push("A required contributing argument has an unresolved defeater.");}
   for(const a of args)reasons.push(...a.reasons);
  }
  const supportCount=missing.length?0:args.reduce((n,a)=>n+a.independentSupportCount,0);
  evaluations[c.id]={id:c.id,state,reasons:unique(reasons),independentSupportCount:supportCount};
 }
 for(const c of claims.filter(c=>c.required!==false)){
  const e=evaluations[c.id];
  if(!e){blockers.push("Required claim "+c.id+" has no evaluation.");continue;}
  if(e.state==="REFUTED")blockers.push("Required claim "+c.id+" is refuted.");
  else if(e.state==="UNKNOWN")blockers.push("Required claim "+c.id+" is not established.");
  else if(e.state==="CHALLENGED")blockers.push("Required claim "+c.id+" remains challenged.");
  else if(e.state==="CONDITIONAL")warnings.push("Required claim "+c.id+" is conditional.");
 }
 const required=claims.filter(c=>c.required!==false);
 let state:AssuranceDecision["state"];
 if(required.some(c=>evaluations[c.id]?.state==="REFUTED"))state="REJECTED";
 else if(required.some(c=>evaluations[c.id]?.state==="CHALLENGED"))state="CHALLENGED";
 else if(required.some(c=>evaluations[c.id]?.state==="UNKNOWN")||!required.length)state="NOT_ESTABLISHED";
 else if(required.some(c=>evaluations[c.id]?.state==="CONDITIONAL"))state="CONDITIONAL";
 else state="ACCEPTABLE_WITHIN_SCOPE";
 return {state,claimEvaluations:evaluations,blockers,warnings};
}
