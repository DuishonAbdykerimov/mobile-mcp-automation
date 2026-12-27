[🇬🇧 English](README.md) | [🇷🇺 Русский](README.ru.md)

# Агентное тестирование мобильных приложений

<p>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://developer.android.com/"><img src="https://img.shields.io/badge/Android-API%2037-3DDC84?logo=android&logoColor=white" alt="Android"></a>
  <a href="https://developer.apple.com/ios/"><img src="https://img.shields.io/badge/iOS-Simulator-000000?logo=apple&logoColor=white" alt="iOS"></a>
  <a href="https://modelcontextprotocol.io/"><img src="https://img.shields.io/badge/MCP-Mobile%20MCP-7C3AED" alt="MCP"></a>
  <a href="https://www.npmjs.com/package/mobilewright"><img src="https://img.shields.io/badge/MobileWright-1.4.0-536DFE" alt="MobileWright"></a>
</p>

Сначала исследуйте мобильный сценарий с помощью ИИ-агента, затем закрепите проверенное поведение детерминированными регрессионными тестами на TypeScript. В этом проекте показаны Android-приложение General Store и встроенное приложение «Настройки» на iOS.

## Двухэтапный процесс агентного мобильного тестирования

### Этап 1 — исследовательское выполнение с ИИ

Используйте `@mobilenext/mobile-mcp`, чтобы изучать экран реального устройства, переходить по приложению, выполнять действия и проверять видимые результаты. Агент помогает обнаружить последовательность шагов и подходящие accessibility-локаторы.

### Этап 2 — детерминированная регрессия на TypeScript

Закрепите проверенный сценарий в тестах MobileWright. Тестовый раннер выполняет фиксированные действия и проверки напрямую на устройстве — без участия ИИ во время прогона.

```mermaid
flowchart LR
  Human[QA-инженер] --> Agent[ИИ-агент для исследования]
  Agent --> MCP["@mobilenext/mobile-mcp"]
  MCP <--> Devices[Android-эмулятор и iOS-симулятор]
  MCP --> Observations[Проверенные шаги и UI-локаторы]
  Observations --> Specs[Тесты MobileWright на TypeScript]
  Specs --> Runner[Детерминированный MobileWright-раннер]
  Runner <--> Devices
  CI[GitHub Actions] --> Typecheck[npm run typecheck]
```

## Демонстрация на устройствах

<table>
  <tr>
    <td align="center">
      <img src="docs/screenshots/android-e2e.png" width="300" alt="Корзина General Store на Android с двумя товарами Air Jordan и суммой $280.97">
      <br><strong>Android — корзина General Store</strong>
    </td>
    <td align="center">
      <img src="docs/screenshots/ios-e2e.png" width="300" alt="Экран «Об этом устройстве» с моделью iPhone 16 Pro и iOS 18.6">
      <br><strong>iOS — Настройки → Основные → Об этом устройстве</strong>
    </td>
  </tr>
</table>

## Демонстрационные видео

- [Запуск Android-теста](./docs/demos/android-demo.mp4)
- [Запуск iOS-теста](./docs/demos/ios-demo.mp4)

Чтобы добавить встроенный видеоплеер GitHub, загрузите или вставьте видео в редактор GitHub через веб-интерфейс — GitHub добавит собственный плеер.

## Быстрый старт

### Требования

- Node.js версии 22.12 или новее
- Android: доступный эмулятор и APK `apps/General-Store.apk`
- iOS: macOS с Xcode и доступный симулятор iPhone

Установите зависимости и проверьте типы:

```bash
npm ci
npm run typecheck
```

Запустите тесты на устройствах:

```bash
npm run test:android
npm run test:ios
```

Android-тест устанавливает APK из репозитория и проверяет профиль, выбор товаров, корзину и точную сумму `$ 280.97`. iOS smoke-тест открывает Настройки → Основные → Об этом устройстве и проверяет отображаемые модель и версию iOS. Выбор устройств настраивается в [`mobilewright.config.ts`](mobilewright.config.ts).

## Структура проекта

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

GitHub Actions устанавливает зависимости по `package-lock.json` и запускает `npm run typecheck` при push, pull request и ручном запуске workflow. Тесты устройств выполняются локально на подключённых симуляторах и эмуляторах.

## Другие флагманские проекты

Посмотрите другие проекты на [GitHub](https://github.com).
