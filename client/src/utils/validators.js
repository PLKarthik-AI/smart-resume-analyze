export const emailValid = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const cleanText = value => String(value || "").replace(/\s+/g," ").trim();
