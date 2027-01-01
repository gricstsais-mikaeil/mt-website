const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function normalizeDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const persianIndex = PERSIAN_DIGITS.indexOf(digit);
    if (persianIndex >= 0) return String(persianIndex);
    const arabicIndex = ARABIC_DIGITS.indexOf(digit);
    return arabicIndex >= 0 ? String(arabicIndex) : digit;
  });
}

function toPersianDigits(value: string): string {
  return value.replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/** Normalize Iranian mobile numbers to E.164 (+989xxxxxxxxx). */
export function normalizeIranianMobile(value: string): string | null {
  const compact = normalizeDigits(value).replace(/[^\d]/g, "");
  let nationalNumber: string;

  if (compact.startsWith("0098") && compact.length === 14) nationalNumber = compact.slice(4);
  else if (compact.startsWith("98") && compact.length === 12) nationalNumber = compact.slice(2);
  else nationalNumber = compact;

  if (nationalNumber.startsWith("0")) nationalNumber = nationalNumber.slice(1);
  if (!/^9\d{9}$/.test(nationalNumber)) return null;
  return "+98" + nationalNumber;
}

/** Display valid Iranian mobile numbers as Persian digits in the domestic 09xx xxx xxxx form. */
export function formatIranianMobileInput(value: string): string {
  const normalized = normalizeIranianMobile(value);
  if (!normalized) return toPersianDigits(normalizeDigits(value));
  const national = "0" + normalized.slice(3);
  return toPersianDigits(national.slice(0, 4) + " " + national.slice(4, 7) + " " + national.slice(7, 11));
}

/** Validate a conventional email address, including local-part and DNS-label constraints. */
export function isValidEmail(value: string): boolean {
  const email = value.trim();
  if (!email || email.length > 254 || /\s/.test(email)) return false;

  const at = email.indexOf("@");
  if (at <= 0 || at !== email.lastIndexOf("@")) return false;

  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  if (local.length > 64 || local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (!/^[A-Za-z0-9.!#$%&'*+/=?^_{|}~-]+$/.test(local)) return false;

  const labels = domain.split(".");
  if (labels.length < 2 || labels.some((label) =>
    label.length < 1 || label.length > 63 ||
    !/^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label)
  )) return false;

  const tld = labels[labels.length - 1];
  return tld.length >= 2 && /^[A-Za-z]{2,63}$/.test(tld);
}

/** Format a positive Rial amount with Persian digits and a three-digit thousands separator. */
export function formatRialAmountInput(value: string): string {
  const digits = normalizeDigits(value).replace(/[^\d]/g, "");
  if (!digits) return "";
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
  return toPersianDigits(grouped);
}

/** Parse a positive integer amount in Rial. */
export function parseRialAmount(value: string): number | null {
  const normalized = normalizeDigits(value).replace(/[^\d]/g, "");
  if (!normalized) return null;
  const amount = Number(normalized);
  return Number.isSafeInteger(amount) && amount > 0 ? amount : null;
}

/** Remove empty answers and unchecked optional checkboxes from the draft. */
export function cleanServiceAnswers(
  answers: Record<string, string | boolean>
): Record<string, string | boolean> {
  return Object.entries(answers).reduce<Record<string, string | boolean>>(
    (cleaned, [key, value]) => {
      if (typeof value === "boolean") {
        if (value) cleaned[key] = true;
        return cleaned;
      }
      const normalized = value.trim();
      if (normalized.length > 0) cleaned[key] = normalized;
      return cleaned;
    },
    {},
  );
}
