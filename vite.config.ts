import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig(({ command }) => ({
  server: { host: "::", port: 8080 },
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      pages: [{ path: "/" }],
      prerender: { enabled: true, autoStaticPathsDiscovery: false },
    }),
    command === "build" &&
      nitro({
        output: {
          dir: "dist",
          serverDir: "dist/server",
          publicDir: "dist/client",
        },
        hooks: {
          async compiled(nitro) {
            const fs = await import("node:fs/promises");
            const path = await import("node:path");
            await fs.writeFile(
              path.resolve(nitro.options.output.serverDir, "server.js"),
              'export * from "./_ssr/ssr.mjs";\nexport { default } from "./_ssr/ssr.mjs";\n'
            );
          },
        },
      }),
    viteReact(),
  ].filter(Boolean),
}));
