export function normalizeLabel(label) {
  return label.trim();
}

export function formatCode(code) {
  return String(code).padStart(3, "0");
}
