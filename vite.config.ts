// @lovable.dev/vite-tanstack-config already includes nitro (Cloudflare target), tanstackStart,
// viteReact, tailwindcss and tsConfigPaths — do NOT add them here or publishing breaks.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
  },
  vite: {
    plugins: [mcpPlugin()],
  },
});
