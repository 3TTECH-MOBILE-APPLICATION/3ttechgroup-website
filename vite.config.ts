import react from "@vitejs/plugin-react";
import { loadEnv, type ViteDevServer, type PreviewServer } from "vite";
import { defineConfig } from "vitest/config";
import { contactHandler } from "./server/contact";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "CONTACT_");
  function setupContact(server: ViteDevServer | PreviewServer) {
    server.middlewares.use("/api/contact", contactHandler(env));
  }
  return {
    plugins: [react(), {
      name: "contact",
      configureServer: setupContact,
      configurePreviewServer: setupContact,
    }],
    test: {
      environment: "jsdom",
      globals: true,
      setupFiles: "./src/test/setup.ts",
    },
  };
});
