// Mirrors the backend rule (utils/contactRules.js): digits with an optional leading "+", 10 to 15
// digits. Covers 05XXXXXXXX, +9665XXXXXXXX and international numbers.
export const normalizePhone = (value: string) =>
  value.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "").slice(0, 16);

export const isValidPhone = (value: string) => /^\+?\d{10,15}$/.test(value);
