export function normalizeLabel(label) {
  // Trim leading/trailing whitespace
  let result = label.trim();
  // Collapse consecutive whitespace characters into a single space
  result = result.replace(/\s+/g, " ");
  // Remove surrounding punctuation (non-word characters at start or end)
  result = result.replace(/^[^\w]+|[^\w]+$/g, "");
  // Convert to lower case
  return result.toLowerCase();
}

export function formatCode(code) {
  return String(code).padStart(3, "0");
}
