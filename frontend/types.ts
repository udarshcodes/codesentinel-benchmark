interface ReportRow {
  id: number;
  label: string;
}

export function reportId(row: ReportRow): string {
  return row.label;
}

export function safeLabel(row: ReportRow): string {
  return row.label;
}
