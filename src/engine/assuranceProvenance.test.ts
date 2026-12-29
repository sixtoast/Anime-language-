import {describe,expect,it} from "vitest";
import {assessEvidenceProvenance,type ProvenanceNode,type ProvenanceEdge,type EvidenceProvenanceBinding} from "./assuranceProvenance";
const n=(id:string,kind:ProvenanceNode["kind"]="report"):ProvenanceNode=>({id,kind,lineageStatus:"complete"});
const b=(evidenceId:string,entityId:string):EvidenceProvenanceBinding=>({evidenceId,entityId});
const e=(fromEntityId:string,toEntityId:string):ProvenanceEdge=>({fromEntityId,toEntityId,relation:"derived_from"});
describe("WP-B4.31 evidence provenance",()=>{
it("[PRV-001] two reports derived from same observation are shared provenance",()=>{const r=assessEvidenceProvenance(["E1","E2"],[b("E1","R1"),b("E2","R2")],[n("R1"),n("R2"),n("O","observation")],[e("R1","O"),e("R2","O")]);expect(r.evidencePairs[0].status).toBe("SHARED_PROVENANCE");expect(r.distinctRecordedLineageGroups).toBe(1);});
it("[PRV-002] distinct complete source lineages have no recorded overlap",()=>{const r=assessEvidenceProvenance(["E1","E2"],[b("E1","R1"),b("E2","R2")],[n("R1"),n("R2"),n("O1","observation"),n("O2","observation")],[e("R1","O1"),e("R2","O2")]);expect(r.evidencePairs[0].status).toBe("NO_SHARED_RECORDED_PROVENANCE");expect(r.distinctRecordedLineageGroups).toBe(2);});
it("[PRV-003] canonical sourceIdentity joins duplicate source records",()=>{const r=assessEvidenceProvenance(["E1","E2"],[b("E1","R1"),b("E2","R2")],[n("R1"),n("R2"),{...n("O1","observation"),sourceIdentity:"lab-run-77"},{...n("O2","observation"),sourceIdentity:"lab-run-77"}],[e("R1","O1"),e("R2","O2")]);expect(r.evidencePairs[0].status).toBe("SHARED_PROVENANCE");});
it("[PRV-004] missing evidence binding yields UNKNOWN_PROVENANCE",()=>{const r=assessEvidenceProvenance(["E1","E2"],[b("E1","R1")],[n("R1","observation")],[]);expect(r.evidencePairs[0].status).toBe("UNKNOWN_PROVENANCE");expect(r.status).toBe("INCOMPLETE");});
it("[PRV-005] partial lineage cannot be counted as independent",()=>{const r=assessEvidenceProvenance(["E1","E2"],[b("E1","R1"),b("E2","R2")],[{...n("R1"),lineageStatus:"partial"},n("R2","observation")],[]);expect(r.evidencePairs[0].status).toBe("UNKNOWN_PROVENANCE");});
it("[PRV-006] unknown lineage cannot be counted as independent",()=>{const r=assessEvidenceProvenance(["E1"],[b("E1","R1")],[{...n("R1"),lineageStatus:"unknown"}],[]);expect(r.unknownEvidenceIds).toContain("E1");});
it("[PRV-007] provenance cycle is detected and quarantined",()=>{const r=assessEvidenceProvenance(["E1"],[b("E1","R1")],[n("R1"),n("R2")],[e("R1","R2"),e("R2","R1")]);expect(r.cycles.length).toBeGreaterThan(0);expect(r.status).toBe("INCOMPLETE");});
it("[PRV-008] dangling source reference makes lineage incomplete",()=>{const r=assessEvidenceProvenance(["E1"],[b("E1","R1")],[n("R1")],[e("R1","MISSING")]);expect(r.status).toBe("INCOMPLETE");});
it("[PRV-009] report with no declared source ancestry is not a terminal source",()=>{const r=assessEvidenceProvenance(["E1"],[b("E1","R1")],[n("R1","report")],[]);expect(r.unknownEvidenceIds).toContain("E1");});
it("[PRV-010] dataset can be a terminal source",()=>{const r=assessEvidenceProvenance(["E1"],[b("E1","D1")],[n("D1","dataset")],[]);expect(r.status).toBe("COMPLETE");});
it("[PRV-011] assumption can be a declared terminal dependency",()=>{const r=assessEvidenceProvenance(["E1"],[b("E1","A1")],[n("A1","assumption")],[]);expect(r.status).toBe("COMPLETE");});
it("[PRV-012] duplicated evidence bindings are reported",()=>{const r=assessEvidenceProvenance(["E1"],[b("E1","R1"),b("E1","R2")],[n("R1","observation"),n("R2","observation")],[]);expect(r.issues.some(x=>x.includes("Duplicate evidence provenance binding"))).toBe(true);});
it("[PRV-013] duplicate provenance node IDs are reported",()=>{const r=assessEvidenceProvenance(["E1"],[b("E1","R1")],[n("R1","observation"),n("R1","dataset")],[]);expect(r.issues.some(x=>x.includes("Duplicate provenance entity ID"))).toBe(true);});
it("[PRV-014] duplicate derivation paths to one source remain one group",()=>{const r=assessEvidenceProvenance(["E1","E2"],[b("E1","R1"),b("E2","R2")],[n("R1"),n("R2"),n("O","observation")],[e("R1","O"),e("R2","O")]);expect(r.distinctRecordedLineageGroups).toBe(1);});
it("[PRV-015] one shared source among multiple sources flags dependence",()=>{const r=assessEvidenceProvenance(["E1","E2"],[b("E1","R1"),b("E2","R2")],[n("R1"),n("R2"),n("O1","observation"),n("O2","observation"),n("O3","dataset")],[e("R1","O1"),e("R1","O3"),e("R2","O2"),e("R2","O3")]);expect(r.evidencePairs[0].status).toBe("SHARED_PROVENANCE");});
it("[PRV-016] empty selection has zero recorded lineage groups",()=>{const r=assessEvidenceProvenance([],[],[],[]);expect(r.distinctRecordedLineageGroups).toBe(0);});

it("[PRV-017] repeated evidence selection is explicitly marked as the same evidence",()=>{const r=assessEvidenceProvenance(["E1","E1"],[b("E1","O1")],[n("O1","observation")],[]);expect(r.evidencePairs[0].status).toBe("SAME_EVIDENCE");expect(r.status).toBe("INCOMPLETE");});
});
