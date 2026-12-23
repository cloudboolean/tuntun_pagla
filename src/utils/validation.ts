const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

/** Validate a person's full name (requires 2+ characters and at least two letters, no numbers). */
export function validateFullName(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "Please enter your full name.";
  }
  if (trimmed.length < 2) {
    return "Full name must be at least 2 characters.";
  }
  if (!/^[\p{L}\p{M} .'-]{2,100}$/u.test(trimmed) || !/\p{L}.*\p{L}/u.test(trimmed)) {
    return "Please enter a valid name using letters only (no numbers or special symbols).";
  }
  return undefined;
}

/** Validate an email address with local part, domain, and 2+ character TLD without consecutive dots. */
export function validateEmail(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "Please enter your email address.";
  }
  if (trimmed.includes("..") || !EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid work or personal email address (e.g. name@company.com).";
  }
  return undefined;
}

/** Validate a required mobile or WhatsApp number (10–15 digits, rejects placeholder sequences). */
export function validateMobileNumber(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "Please enter your mobile or WhatsApp number.";
  }
  if (!/^[+\d\s().-]+$/.test(trimmed)) {
    return "Mobile number can only contain digits, spaces, +, -, and parentheses.";
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return "Please enter a valid 10–15 digit mobile number (e.g. +91 98765 43210).";
  }
  if (/^(\d)\1+$/.test(digits)) {
    return "Please enter a real mobile or WhatsApp number.";
  }
  return undefined;
}
