export function LinkedInIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M6.5 8.25H3.25V20H6.5V8.25Z" fill="currentColor" />
      <path
        d="M4.87 3A1.88 1.88 0 1 0 4.9 6.76 1.88 1.88 0 0 0 4.87 3Z"
        fill="currentColor"
      />
      <path
        d="M10 8.25h3.11v1.6h.04c.44-.82 1.5-1.98 3.55-1.98 3.8 0 4.5 2.5 4.5 5.75V20h-3.24v-5.66c0-1.35-.03-3.08-1.88-3.08-1.88 0-2.17 1.47-2.17 2.98V20H10V8.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="3" y="13" width="4.5" height="8" rx="1.5" fill="currentColor" opacity="0.65" />
      <rect x="9.75" y="8" width="4.5" height="13" rx="1.5" fill="currentColor" opacity="0.88" />
      <rect x="16.5" y="3" width="4.5" height="18" rx="1.5" fill="currentColor" />
    </svg>
  );
}
