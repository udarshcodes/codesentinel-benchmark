export function normalizeLabel(label) {
  // Trim whitespace, convert to lowercase, replace non-alphanumeric sequences with hyphen
  let cleaned = String(label).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
  // Remove leading/trailing hyphens that may result from replacement
  cleaned = cleaned.replace(/^[-]+|[-]+$/g, "");
  return cleaned || "untitled";
}

export function formatCode(code) {
  return String(code).padStart(3, "0");
}
