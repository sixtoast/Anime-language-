export type ProvenanceNodeKind =
  | "primary_source" | "external_record" | "observation" | "dataset"
  | "assumption" | "model" | "calibration" | "method"
  | "report" | "test_result" | "analysis" | "other";
export type ProvenanceNode = {
  id: string;
  kind: ProvenanceNodeKind;
  lineageStatus: "complete" | "partial" | "unknown";
  sourceIdentity?: string;
};
export type ProvenanceEdge = {
  fromEntityId: string;
  toEntityId: string;
  relation: "derived_from" | "used" | "based_on" | "calibrated_by";
};
export type EvidenceProvenanceBinding = { evidenceId: string; entityId: string };
export type PairProvenanceStatus =
  | "SAME_EVIDENCE" | "SHARED_PROVENANCE"
  | "NO_SHARED_RECORDED_PROVENANCE" | "UNKNOWN_PROVENANCE";
export type EvidencePairAssessment = {
  leftEvidenceId: string; rightEvidenceId: string;
  status: PairProvenanceStatus; sharedSourceIds: string[];
};
export type ProvenanceAssessment = {
  status: "COMPLETE" | "INCOMPLETE";
  evidencePairs: EvidencePairAssessment[];
  distinctRecordedLineageGroups: number | null;
  unknownEvidenceIds: string[];
  cycles: string[][];
  issues: string[];
  limitation: string;
};
const unique = <T,>(values: T[]): T[] => [...new Set(values)];
const SOURCE_KINDS = new Set<ProvenanceNodeKind>([
  "primary_source","external_record","observation","dataset",
  "assumption","model","calibration","method"
]);

function lineageFor(
  startId: string,
  nodes: Map<string, ProvenanceNode>,
  parents: Map<string, string[]>
): { roots: Set<string>; complete: boolean; cycles: string[][]; issues: string[] } {
  const start = nodes.get(startId);
  if (!start) return { roots:new Set(), complete:false, cycles:[], issues:["Missing provenance entity "+startId+"."] };
  const roots = new Set<string>(), cycles:string[][]=[], issues:string[]=[];
  const colour = new Map<string,number>();
  const path:string[]=[startId];
  const frames=[{id:startId,index:0}];
  colour.set(startId,1);
  let complete = true;
  while (frames.length) {
    const frame=frames[frames.length-1];
    const node=nodes.get(frame.id);
    if (!node) {
      complete=false; issues.push("Missing provenance entity "+frame.id+".");
      frames.pop(); path.pop(); continue;
    }
    if (node.lineageStatus!=="complete") {
      complete=false;
      issues.push("Lineage for "+frame.id+" is "+node.lineageStatus+".");
    }
    const nexts=parents.get(frame.id)??[];
    if (frame.index>=nexts.length) {
      if (!nexts.length) {
        if (SOURCE_KINDS.has(node.kind)) roots.add(node.sourceIdentity ?? node.id);
        else {
          complete=false;
          issues.push("Terminal provenance node "+node.id+" is not a declared source-kind node.");
        }
      }
      frames.pop(); path.pop(); colour.set(frame.id,2); continue;
    }
    const next=nexts[frame.index++];
    if (!nodes.has(next)) {
      complete=false; issues.push("Provenance edge from "+frame.id+" references missing entity "+next+".");
      continue;
    }
    const mark=colour.get(next)??0;
    if (mark===1) {
      const i=path.indexOf(next);
      cycles.push([...path.slice(i),next]);
      complete=false;
    } else if (mark===0) {
      colour.set(next,1); path.push(next); frames.push({id:next,index:0});
    }
  }
  return {roots,complete,cycles,issues:unique(issues)};
}

export function assessEvidenceProvenance(
  evidenceIds:string[],
  bindings:EvidenceProvenanceBinding[],
  nodesInput:ProvenanceNode[],
  edges:ProvenanceEdge[]
):ProvenanceAssessment {
  const issues:string[]=[];
  const nodes=new Map<string,ProvenanceNode>();
  for (const node of nodesInput) {
    if (nodes.has(node.id)) issues.push("Duplicate provenance entity ID "+node.id+".");
    nodes.set(node.id,node);
  }
  const parents=new Map<string,string[]>();
  for (const edge of edges) {
    if (!nodes.has(edge.fromEntityId)) issues.push("Edge references missing derived entity "+edge.fromEntityId+".");
    if (!nodes.has(edge.toEntityId)) issues.push("Edge references missing source entity "+edge.toEntityId+".");
    if (edge.fromEntityId===edge.toEntityId) issues.push("Self-derivation at "+edge.fromEntityId+".");
    parents.set(edge.fromEntityId,unique([...(parents.get(edge.fromEntityId)??[]),edge.toEntityId]));
  }
  const bindingMap=new Map<string,EvidenceProvenanceBinding>();
  for (const binding of bindings) {
    if (bindingMap.has(binding.evidenceId)) issues.push("Duplicate evidence provenance binding "+binding.evidenceId+".");
    bindingMap.set(binding.evidenceId,binding);
  }
  const lineages=new Map<string,{roots:Set<string>;complete:boolean;cycles:string[][]}>();
  const unknownEvidenceIds:string[]=[];
  for (const evidenceId of unique(evidenceIds)) {
    const binding=bindingMap.get(evidenceId);
    if (!binding) {
      unknownEvidenceIds.push(evidenceId);
      issues.push("Evidence "+evidenceId+" has no provenance binding.");
      continue;
    }
    const lineage=lineageFor(binding.entityId,nodes,parents);
    lineages.set(evidenceId,{roots:lineage.roots,complete:lineage.complete,cycles:lineage.cycles});
    issues.push(...lineage.issues);
    if (!lineage.complete) unknownEvidenceIds.push(evidenceId);
  }
  const evidencePairs:EvidencePairAssessment[]=[];
  if (unique(evidenceIds).length!==evidenceIds.length) issues.push("Evidence selection contains duplicate identifiers; repeated records are not independent evidence.");
  const ids=evidenceIds;
  for (let i=0;i<ids.length;i++) for (let j=i+1;j<ids.length;j++) {
    const left=ids[i],right=ids[j],l=lineages.get(left),r=lineages.get(right);
    if (left===right) evidencePairs.push({leftEvidenceId:left,rightEvidenceId:right,status:"SAME_EVIDENCE",sharedSourceIds:[]});
    else if (!l?.complete || !r?.complete) evidencePairs.push({leftEvidenceId:left,rightEvidenceId:right,status:"UNKNOWN_PROVENANCE",sharedSourceIds:[]});
    else {
      const shared=[...l.roots].filter(x=>r.roots.has(x)).sort();
      evidencePairs.push({leftEvidenceId:left,rightEvidenceId:right,
        status:shared.length?"SHARED_PROVENANCE":"NO_SHARED_RECORDED_PROVENANCE",sharedSourceIds:shared});
    }
  }
  let distinctRecordedLineageGroups:number|null=null;
  if (!unknownEvidenceIds.length) {
    const parent=new Map(ids.map(id=>[id,id]));
    const find=(id:string):string=>{
      let x=id; while(parent.get(x)!==x) x=parent.get(x)!;
      let y=id; while(parent.get(y)!==y){const n=parent.get(y)!;parent.set(y,x);y=n;}
      return x;
    };
    const join=(a:string,b:string)=>{const x=find(a),y=find(b);if(x!==y)parent.set(y,x);};
    for (const pair of evidencePairs) if (pair.status==="SHARED_PROVENANCE"||pair.status==="SAME_EVIDENCE") join(pair.leftEvidenceId,pair.rightEvidenceId);
    distinctRecordedLineageGroups=new Set(ids.map(find)).size;
  }
  const cycleKeys=new Set<string>(),cycles:string[][]=[];
  for (const lineage of lineages.values()) for (const cycle of lineage.cycles) {
    const key=cycle.join("->");
    if (!cycleKeys.has(key)) {cycleKeys.add(key);cycles.push(cycle);}
  }
  return {
    status:unknownEvidenceIds.length||issues.length?"INCOMPLETE":"COMPLETE",
    evidencePairs,distinctRecordedLineageGroups,unknownEvidenceIds:unique(unknownEvidenceIds),
    cycles,issues:unique(issues),
    limitation:"NO_SHARED_RECORDED_PROVENANCE is not proof of statistical independence. It means only that complete declared lineage graphs share no recorded terminal source identities; hidden common causes, copied data, correlated methods and false provenance declarations require separate review."
  };
}
