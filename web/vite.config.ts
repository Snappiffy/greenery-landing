import { defineConfig } from "vite-plus";

export default defineConfig({
  build: {
    rolldownOptions: {
      input: ["index.html", "terms/index.html", "privacy/index.html", "support/index.html"],
    },
  },
  server: {
    proxy: {
      "/support": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
  fmt: {
    ignorePatterns: ["Greenery_Politica_de_Privacidad_v1.2_EN.md"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  run: {
    cache: false,
  },
});
