[🇬🇧 English](README.md) | [🇷🇺 Русский](README.ru.md)

# Agentic Mobile Testing

<p>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://developer.android.com/"><img src="https://img.shields.io/badge/Android-API%2037-3DDC84?logo=android&logoColor=white" alt="Android"></a>
  <a href="https://developer.apple.com/ios/"><img src="https://img.shields.io/badge/iOS-Simulator-000000?logo=apple&logoColor=white" alt="iOS"></a>
  <a href="https://modelcontextprotocol.io/"><img src="https://img.shields.io/badge/MCP-Mobile%20MCP-7C3AED" alt="MCP"></a>
  <a href="https://www.npmjs.com/package/mobilewright"><img src="https://img.shields.io/badge/MobileWright-1.4.0-536DFE" alt="MobileWright"></a>
</p>

Explore mobile flows with an AI agent, then preserve verified behavior as deterministic TypeScript regression tests. This project demonstrates the workflow on an Android General Store app and the built-in iOS Settings app.

## Two-Phase Agentic Mobile Testing

### Phase 1 — AI exploratory execution

Use `@mobilenext/mobile-mcp` to inspect a live device, navigate the app, try realistic actions, and verify visible outcomes. The agent helps discover the flow and useful accessibility locators.

### Phase 2 — Deterministic TypeScript regression

Encode the verified flow as MobileWright tests. The test runner executes fixed actions and assertions directly against the device; there is no AI in the test loop.

```mermaid
flowchart LR
  Human[QA engineer] --> Agent[AI exploratory agent]
  Agent --> MCP["@mobilenext/mobile-mcp"]
  MCP <--> Devices[Android emulator and iOS simulator]
  MCP --> Observations[Verified steps and UI locators]
  Observations --> Specs[TypeScript MobileWright specs]
  Specs --> Runner[Deterministic MobileWright runner]
  Runner <--> Devices
  CI[GitHub Actions] --> Typecheck[npm run typecheck]
```

## Device showcase

<table>
  <tr>
    <td align="center">
      <img src="docs/screenshots/android-e2e.png" width="300" alt="General Store cart on the Android emulator showing both Air Jordan products and a $280.97 total">
      <br><strong>Android — General Store cart</strong>
    </td>
    <td align="center">
      <img src="docs/screenshots/ios-e2e.png" width="300" alt="iOS Settings About screen showing iPhone 16 Pro and iOS 18.6">
      <br><strong>iOS — Settings → General → About</strong>
    </td>
  </tr>
</table>

## Video Demos

- [Android test execution](./docs/demos/android-demo.mp4)
- [iOS test execution](./docs/demos/ios-demo.mp4)

To add a native GitHub video embed, upload or paste the video in the GitHub web editor; GitHub will insert its hosted player.

## Quick start

### Requirements

- Node.js 22.12 or newer
- Android: an available emulator and the included `apps/General-Store.apk`
- iOS: macOS with Xcode and an available iPhone simulator

Install dependencies and type-check:

```bash
npm ci
npm run typecheck
```

Run the device tests:

```bash
npm run test:android
npm run test:ios
```

The Android test installs the included APK and verifies the profile, product/cart flow, and exact `$ 280.97` total. The iOS smoke test opens Settings → General → About and checks the displayed model and iOS version. Device selection is configured in [`mobilewright.config.ts`](mobilewright.config.ts).

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml
├── apps/
│   └── General-Store.apk
├── docs/
│   └── screenshots/
│       ├── android-e2e.png
│       └── ios-e2e.png
├── tests/
│   ├── general-store-e2e.spec.ts
│   └── ios-smoke.spec.ts
├── mobilewright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── README.ru.md
```

## CI

GitHub Actions installs the locked npm dependencies and runs `npm run typecheck` on pushes, pull requests, and manual dispatches. Device tests run locally against connected simulators and emulators.

## Flagship Portfolio

Explore more projects on [GitHub](https://github.com).
