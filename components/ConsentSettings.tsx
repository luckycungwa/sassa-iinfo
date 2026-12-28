"use client";

const STORAGE_KEY = "sassa-consent-v1";

/**
 * Lets a visitor change an earlier ad/analytics consent choice at any time,
 * which the privacy policy promises.
 */
export default function ConsentSettings() {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          /* nothing stored */
        }
        window.location.reload();
      }}
      className="text-xs text-muted-foreground underline underline-offset-2 hover:text-violet transition print:hidden"
    >
      Ad &amp; cookie settings
    </button>
  );
}
