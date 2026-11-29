// Small validation helpers shared by several pages.

// Password rule from the design: 8+ characters, one uppercase letter, one number.
export function passwordChecks(pw) {
  return [
    { text: 'At least 8 characters', ok: pw.length >= 8 },
    { text: 'One uppercase letter', ok: /[A-Z]/.test(pw) },
    { text: 'One number', ok: /[0-9]/.test(pw) },
  ];
}
export const isStrongPassword = (pw) => passwordChecks(pw).every((c) => c.ok);
export const PASSWORD_RULE_TEXT = 'Use at least 8 characters with one uppercase letter and one number.';

// Pakistani mobile number: 03XX XXXXXXX (spaces optional)
export const isValidPhone = (phone) => /^03\d{2}\s?\d{7}$/.test(phone.trim());
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

// "03001234567" -> "0300 1234567"   (same look as the design)
export function formatPhone(phone) {
  const d = phone.replace(/\D/g, '');
  return d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4)}` : phone.trim();
}

// Compare phone numbers ignoring spaces and dashes
export const samePhone = (a, b) => a.replace(/\D/g, '') === b.replace(/\D/g, '');

// "Ayesha Khan" -> "AK"
export function initials(name) {
  const words = name.split(/\s+/).filter(Boolean);
  // "Ayesha Khan" -> "AK",  "Administrator" -> "AD"
  const letters = words.length > 1 ? words.slice(0, 2).map((w) => w[0]).join('') : (words[0] || '').slice(0, 2);
  return letters.toUpperCase();
}
