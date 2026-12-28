export function normalizeLabel(label) {
  return label.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function formatCode(code) {
  return String(code).padStart(3, "0");
}
