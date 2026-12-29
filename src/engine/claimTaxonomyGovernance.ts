export type ClaimClassDefinition = {
  id:string; label:string; definition:string;
  inclusionCriteria:string[]; exclusionCriteria:string[];
  status:"active"|"deprecated"|"retired"; mandatory?:boolean;
  replacementClassIds?:string[];
};
export type ClaimTaxonomy = {
  id:string; version:string; status:"draft"|"approved"|"retired";
  ownerId?:string; authorityId?:string; sourceRecordId?:string;
  effectiveFrom?:string; effectiveUntil?:string;
  classes:ClaimClassDefinition[];
};
export type TaxonomyPolicyBinding = {
  policyId:string; policyVersion:string; taxonomyId:string; taxonomyVersion:string;
  authorityId?:string; approved:boolean; requiredClassIds:string[];
};
export type ClaimAssignment = {claimId:string;classId:string};
export type TaxonomyIssue = {code:string;message:string};
export type TaxonomyValidation = {valid:boolean;issues:TaxonomyIssue[];resolvedRequiredClassIds:string[]};
export function validateClaimTaxonomy(
  taxonomy:ClaimTaxonomy, policy:TaxonomyPolicyBinding, assignments:ClaimAssignment[], evaluatedAt:string
):TaxonomyValidation {
  const issues:TaxonomyIssue[]=[];
  const add=(code:string,message:string)=>issues.push({code,message});
  if(!taxonomy.id||!taxonomy.version||!taxonomy.ownerId||!taxonomy.authorityId||!taxonomy.sourceRecordId)
    add("TAXONOMY_GOVERNANCE_METADATA_MISSING","Taxonomy ID, version, owner, authority and source record are required.");
  if(taxonomy.status!=="approved") add("TAXONOMY_NOT_APPROVED","Only an approved taxonomy can govern an acceptance decision.");
  if(!policy.policyId||!policy.policyVersion||!policy.authorityId||policy.approved!==true)
    add("POLICY_GOVERNANCE_METADATA_MISSING","The binding policy requires identity, version, authority and approval.");
  if(policy.taxonomyId!==taxonomy.id||policy.taxonomyVersion!==taxonomy.version)
    add("TAXONOMY_VERSION_MISMATCH","The policy binding must identify this exact taxonomy ID and version.");
  const at=Date.parse(evaluatedAt);
  if(!Number.isFinite(at)) add("INVALID_EVALUATION_TIME","Evaluation timestamp is invalid.");
  else {
    if(taxonomy.effectiveFrom && at<Date.parse(taxonomy.effectiveFrom)) add("TAXONOMY_NOT_YET_EFFECTIVE","Taxonomy is not yet effective.");
    if(taxonomy.effectiveUntil && at>Date.parse(taxonomy.effectiveUntil)) add("TAXONOMY_EXPIRED","Taxonomy validity has ended.");
  }
  const byId=new Map<string,ClaimClassDefinition>();
  for(const c of taxonomy.classes) {
    if(byId.has(c.id)) add("DUPLICATE_CLASS_ID","Duplicate class ID "+c.id+".");
    byId.set(c.id,c);
    if(!c.id||!c.label||!c.definition||!c.inclusionCriteria.length||!c.exclusionCriteria.length)
      add("CLASS_DEFINITION_INCOMPLETE","Class "+(c.id||"(blank)")+" requires a definition and inclusion/exclusion criteria.");
  }
  const resolved:string[]=[];
  for(const id of policy.requiredClassIds) {
    const c=byId.get(id);
    if(!c) add("REQUIRED_CLASS_MISSING","Required class "+id+" is absent from the bound taxonomy version.");
    else if(c.status!=="active") add("REQUIRED_CLASS_NOT_ACTIVE","Required class "+id+" is "+c.status+".");
    else resolved.push(id);
  }
  const seenAssignments=new Set<string>();
  for(const a of assignments) {
    const key=a.claimId+"::"+a.classId;
    if(seenAssignments.has(key)) add("DUPLICATE_CLAIM_CLASS_ASSIGNMENT","Duplicate assignment "+key+".");
    seenAssignments.add(key);
    const c=byId.get(a.classId);
    if(!c) add("ASSIGNMENT_UNKNOWN_CLASS","Claim "+a.claimId+" uses unknown class "+a.classId+".");
    else if(c.status!=="active") add("ASSIGNMENT_TO_INACTIVE_CLASS","Claim "+a.claimId+" uses inactive class "+a.classId+".");
  }
  return {valid:issues.length===0,issues,resolvedRequiredClassIds:resolved};
}
export function compareTaxonomyVersions(previous:ClaimTaxonomy,next:ClaimTaxonomy):TaxonomyIssue[] {
  const issues:TaxonomyIssue[]=[];
  if(previous.id!==next.id) return [{code:"TAXONOMY_ID_CHANGED",message:"Version comparison requires the same stable taxonomy ID."}];
  if(previous.version===next.version) issues.push({code:"VERSION_NOT_INCREMENTED",message:"Changed taxonomy content must not reuse the same version identifier."});
  const after=new Map(next.classes.map(c=>[c.id,c]));
  for(const old of previous.classes) {
    const current=after.get(old.id);
    if(!current) {
      issues.push({code:"CLASS_REMOVED_WITHOUT_TOMBSTONE",message:"Class "+old.id+" was removed; retain a retired record and explicit replacement mapping."});
      continue;
    }
    if(old.definition!==current.definition ||
       JSON.stringify(old.inclusionCriteria)!==JSON.stringify(current.inclusionCriteria) ||
       JSON.stringify(old.exclusionCriteria)!==JSON.stringify(current.exclusionCriteria)) {
      issues.push({code:"SEMANTIC_REDEFINITION_REUSES_CLASS_ID",message:"Class "+old.id+" changed meaning; allocate a new class ID and provide a migration mapping."});
    }
    if(old.status==="active" && current.status==="retired" && !current.replacementClassIds?.length)
      issues.push({code:"RETIREMENT_WITHOUT_REPLACEMENT",message:"Retired class "+old.id+" needs explicit replacement IDs or a documented no-replacement rationale."});
    for(const replacement of current.replacementClassIds??[]) if(!after.has(replacement))
      issues.push({code:"UNKNOWN_REPLACEMENT_CLASS",message:"Class "+old.id+" references missing replacement "+replacement+"."});
  }
  return issues;
}
