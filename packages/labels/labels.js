export function normalizeLabel(label) {
  return label.replace(/[^A-Za-z0-9 ]/g, '').trim().replace(/\s+/g, ' ');
}

export function formatCode(code) {
  return String(code).padStart(3, "0");
}
