export function normalizeLabel(label) {
  // Trim whitespace, convert to lower case, replace spaces/underscores with hyphens,
  // and remove any non-alphanumeric characters except hyphens.
  let cleaned = label.trim();
  cleaned = cleaned.toLowerCase();
  cleaned = cleaned.replace(/[ _]+/g, '-');
  cleaned = cleaned.replace(/[^a-z0-9-]/g, '');
  return cleaned;
}

export function formatCode(code) {
  return String(code).padStart(3, "0");
}
