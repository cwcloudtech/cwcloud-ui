// The text of a payload as it's stored: a string as is, anything else as compact JSON.
export const payloadText = (value: unknown) => {
  if (value === null || value === undefined) return "";
  return typeof value === "string" ? value : JSON.stringify(value);
};

// The same payload for reading: indented when it's JSON, and cut so that a huge one
// doesn't freeze the page (the copy button always copies it whole).
export const payloadPreview = (value: unknown, maxSize = 10000) => {
  let text = payloadText(value);
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    if (parsed !== null && typeof parsed === "object") text = JSON.stringify(parsed, null, 2);
  } catch {
    // not JSON: shown as is
  }
  return text.length > maxSize ? `${text.slice(0, maxSize)}...` : text;
};
