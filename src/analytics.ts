// Google Analytics setup. This is a file, not an inline script, because the
// Content-Security-Policy in public/_headers disallows inline scripts.
declare global {
  interface Window { dataLayer?: unknown[] }
}

window.dataLayer = window.dataLayer || [];

// Google's tag needs the `arguments` object itself, not an array of the values
function gtag(..._args: unknown[]) {
  window.dataLayer!.push(arguments);
}

gtag('js', new Date());

export {};
