export const LEGACY_AUTH_STORAGE_KEYS = [
  "maghraoui_users",
  "maghraoui_current_user",
] as const;

export const DEMO_SITE_STATUS = {
  isDemo: true,
  checkoutNotice:
    "All WhatsApp orders are test orders, not real restaurant orders. Orders are not stored or received.",
} as const;

export const BETA_AUTH_STATUS = {
  enabled: false,
  title: "Accounts Unavailable",
  message:
    "Sign in and account registration are disabled here. You can test the order flow using Guest Checkout.",
} as const;

export const BETA_CONTACT_STATUS = {
  enabled: false,
  canSubmit: false,
  title: "Contact Form Unavailable",
  message:
    "Direct contact messaging is disabled here because no backend is connected. To test ordering, use the Cart & WhatsApp checkout.",
  buttonLabel: "Messaging Disabled",
} as const;

export function clearLegacyAuthStorage(
  storage?: Pick<Storage, "removeItem"> | null
): void {
  const target =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
        ? window.localStorage
        : null;
  if (!target) return;

  for (const key of LEGACY_AUTH_STORAGE_KEYS) {
    try {
      target.removeItem(key);
    } catch {
      // ignore storage errors when disabled
    }
  }
}
