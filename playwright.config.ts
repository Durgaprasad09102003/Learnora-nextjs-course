import { defineConfig } from "@playwright/test";
const adminEmail = (process.env.LEARNORA_E2E_ADMIN ??=
  "admin-" + Date.now() + "@example.test");
const baseURL = "http://localhost:3101";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  timeout: 120000,
  workers: 1,
  use: { baseURL },
  webServer: {
    command: "npm run start -- -p 3101",
    url: baseURL,
    env: {
      APP_URL: baseURL,
      DEMO_MODE: "true",
      LEARNORA_TEST: "1",
      ADMIN_EMAIL: adminEmail,
    },
  },
});
