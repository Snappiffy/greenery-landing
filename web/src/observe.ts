import { observe } from "@nestjs/observe-browser";

/**
 * NestJS Observe browser SDK. Safe to call without a key (no-op until the
 * Browser app public key is set in VITE_OBSERVE_PUBLIC_KEY).
 */
export function initObserve() {
  const publicKey = import.meta.env.VITE_OBSERVE_PUBLIC_KEY?.trim();
  if (!publicKey) return;

  const apiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/$/, "");
  const release =
    import.meta.env.VITE_APP_VERSION?.trim() ||
    import.meta.env.VITE_OBSERVE_RELEASE?.trim() ||
    undefined;

  observe.init({
    publicKey,
    release,
    environment: import.meta.env.PROD ? "production" : "development",
    // Same-origin proxy (empty VITE_API_URL) needs no propagation targets.
    ...(apiUrl ? { tracePropagationTargets: [apiUrl] } : {}),
  });
}
