/// <reference types="vite-plus/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  /** NestJS Observe Browser application public key (pk_...). */
  readonly VITE_OBSERVE_PUBLIC_KEY?: string;
  /** Optional build/release id (git SHA). */
  readonly VITE_APP_VERSION?: string;
  readonly VITE_OBSERVE_RELEASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
