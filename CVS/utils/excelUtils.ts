import * as XLSX from "xlsx";
import * as fs from "fs";
import * as path from "path";

export type NavTileExpected = {
  navTitle: string;
  link: string;
  imageUrl: string;
};

export type SearchTermData = {
  term: string;
  tiles: NavTileExpected[];
};

function cellRaw(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value);
}

function isHeaderRow(cells: string[]): boolean {
  const first = cells[0]?.toLowerCase();
  return first === "term" && cells.some((c) => c.toLowerCase() === "nav tile");
}

function headerIndex(headers: string[], name: string): number {
  return headers.findIndex((h) => h.toLowerCase() === name.toLowerCase());
}

export function readSearchNavData(excelPath: string): SearchTermData[] {
  if (!fs.existsSync(excelPath)) {
    throw new Error(`Excel file not found: ${excelPath}`);
  }

  const workbook = XLSX.readFile(excelPath);
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json<(string | number | null)[]>(sheet, {
    header: 1,
    defval: null,
    raw: false,
  });

  const groups: SearchTermData[] = [];
  let headers: string[] = [];
  let current: SearchTermData | undefined;

  for (const row of rows) {
    const rawCells = (row || []).map(cellRaw);
    const cells = rawCells.map((c) => c.trim());
    if (cells.every((c) => !c)) {
      continue;
    }

    if (isHeaderRow(cells)) {
      headers = cells;
      continue;
    }

    if (!headers.length) {
      continue;
    }

    const termCol = headerIndex(headers, "Term");
    const navCol = headerIndex(headers, "Nav Tile");
    const linkCol = headerIndex(headers, "Link");
    const imageCol = headerIndex(headers, "Image URL");

    const term = termCol >= 0 ? cells[termCol] : "";
    const navTitle = navCol >= 0 ? rawCells[navCol] : "";
    const link = linkCol >= 0 ? rawCells[linkCol] : "";
    const imageUrl = imageCol >= 0 ? rawCells[imageCol] : "";

    if (term && !navTitle && !link && !imageUrl) {
      current = { term, tiles: [] };
      groups.push(current);
      continue;
    }

    if (term && (!current || current.term !== term)) {
      current = { term, tiles: [] };
      groups.push(current);
    }

    if (navTitle.trim() && current) {
      current.tiles.push({ navTitle, link, imageUrl });
    }
  }

  return groups.filter((g) => g.term && g.tiles.length > 0);
}

export function defaultExcelPath(): string {
  const fromEnv = process.env.EXCEL_PATH;
  if (fromEnv) {
    return fromEnv;
  }

  const testdataCopy = path.join(__dirname, "..", "testdata", "Try.xlsx");
  if (fs.existsSync(testdataCopy)) {
    return testdataCopy;
  }

  return path.join(process.env.USERPROFILE || "", "Downloads", "Try.xlsx");
}
