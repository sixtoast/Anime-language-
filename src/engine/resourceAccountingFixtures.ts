import resourceAccountingSpec from "../../docs/canon/arcane-incantations-v1.9-resource-accounting-and-conservation-contracts.md?raw";

export interface ResourceAccountingFixture {
  id: string;
  caseDescription: string;
  expectedResult: string;
}

export function parseResourceAccountingFixtures(markdown: string): ResourceAccountingFixture[] {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => /^\| ID \| Case \| Expected result \|$/.test(line.trim()));
  if (start < 0) throw new Error("Resource accounting fixture table header not found.");

  const separator = lines[start + 1]?.trim() ?? "";
  const separatorCells = separator.replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
  if (!separator.startsWith("|") || !separator.endsWith("|") ||
      separatorCells.length !== 3 || separatorCells.some((cell) => !/^:?-{3,}:?$/.test(cell))) {
    throw new Error("Malformed resource accounting fixture table separator.");
  }

  const fixtures: ResourceAccountingFixture[] = [];
  for (const line of lines.slice(start + 2)) {
    const row = line.trim();
    if (!row) {
      if (fixtures.length !== 60) {
        throw new Error("Incomplete resource accounting fixture table: expected 60 sequential rows, found " + fixtures.length + ".");
      }
      break;
    }
    if (!row.startsWith("|") || !row.endsWith("|")) {
      throw new Error("Malformed resource accounting fixture row: " + line);
    }
    const cells = row.replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
    const expectedId = "RES19-" + String(fixtures.length + 1).padStart(2, "0");
    if (cells.length !== 3 || cells[0] !== expectedId || !cells[1] || !cells[2]) {
      throw new Error("Malformed or out-of-sequence resource accounting fixture row: " + line);
    }
    fixtures.push({ id: cells[0], caseDescription: cells[1], expectedResult: cells[2] });
  }
  if (fixtures.length !== 60) {
    throw new Error("Incomplete resource accounting fixture table: expected 60 sequential rows, found " + fixtures.length + ".");
  }
  return fixtures;
}

export const resourceAccountingFixtures = parseResourceAccountingFixtures(resourceAccountingSpec);
