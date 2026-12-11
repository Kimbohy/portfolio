import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4178";

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  use: { baseURL, reducedMotion: "reduce", viewport: { width: 1280, height: 800 } },
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 4178",
    url: baseURL,
    env: { EMAIL_USER: "", EMAIL_PASSWORD: "", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
