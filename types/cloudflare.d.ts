import type { KVNamespace } from '@cloudflare/workers-types';

declare module '@cloudflare/next-on-pages' {
    interface CloudflareEnv {
        CONVERSATIONS_KV: KVNamespace;
    }
}
