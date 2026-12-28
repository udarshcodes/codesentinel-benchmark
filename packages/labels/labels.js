export function normalizeLabel(label) {
  return label.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '-');
}

export function formatCode(code) {
  return String(code).padStart(3, "0");
}
