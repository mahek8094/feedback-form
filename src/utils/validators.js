export function checkName(rawText) {
  const cleaned = rawText.trim();
  if (cleaned.length < 3) {
    return "Name must be at least 3 characters";
  }
  return null;
}

export function checkEmail(rawEmail) {
  const cleaned = rawEmail.trim();
  const hasAt = cleaned.includes("@");
  const hasDotAfterAt = hasAt && cleaned.slice(cleaned.indexOf("@")).includes(".");

  if (!hasAt || !hasDotAfterAt) {
    return "Please enter a valid email address";
  }
  return null;
}