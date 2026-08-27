const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: unknown): value is string {
  return typeof value === "string" && emailPattern.test(value.trim());
}

export function isNonEmpty(value: unknown, max = 2000): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

export function isHoneypot(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}
