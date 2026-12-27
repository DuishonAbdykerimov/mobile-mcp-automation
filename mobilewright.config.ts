import { defineConfig } from 'mobilewright';

export default defineConfig({
  timeout: 60_000,
  workers: 1,
  viewTree: 'on-failure',
  autoAppLaunch: false,
  use: {
    actionTimeout: 10_000,
    appLaunchTimeout: 30_000,
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'android',
      testMatch: '**/general-store-e2e.spec.ts',
      use: {
        platform: 'android',
        deviceName: /Medium Phone API 37/,
        bundleId: 'com.androidsample.generalstore',
        installApps: './apps/General-Store.apk',
      },
    },
    {
      name: 'ios',
      testMatch: '**/ios-smoke.spec.ts',
      use: {
        platform: 'ios',
        deviceName: /iPhone 16 Pro/,
        deviceType: 'simulator',
        bundleId: 'com.apple.Preferences',
      },
    },
  ],
});
