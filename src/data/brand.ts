/**
 * Brand configuration for Haya Gifts Craft.
 * Edit contact placeholders below before publishing.
 */
export const BRAND = {
  name: "Haya Gifts Craft",
  shortName: "Craft by Haya",
  tagline: "Handmade Gifts, Made with Love",
  location: "Silchar, Assam, India",
  instagramHandle: "@craft.byhaya_",
  instagramUrl: "https://www.instagram.com/craft.byhaya_/",
  /**
   * PLACEHOLDER: Replace with your 10-digit WhatsApp number prefixed with country code (e.g. "919876543210").
   * Leave as placeholder until ready; order buttons will show a clear preview & copyable message.
   */
  whatsappNumber: "91XXXXXXXXXX",
  whatsappDisplay: "+91 [Placeholder WhatsApp Number]",
  emailPlaceholder: "[hello@placeholder-hayacraft.in]",
  dispatchNotePlaceholder: "[Placeholder: Typical crafting time 2–5 days · Local Silchar pickup & pan-India shipping details]",
} as const;

export function buildWhatsAppOrderUrl(message: string): string {
  const digits = BRAND.whatsappNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  if (digits.length >= 10 && !BRAND.whatsappNumber.includes("X")) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
