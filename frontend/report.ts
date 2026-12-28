import { reportId, safeLabel } from "./types";

export function projectRow(row: { id: number; label: string }) {
  return { id: reportId(row), label: safeLabel(row) };
}
