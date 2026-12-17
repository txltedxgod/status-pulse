# status-pulse

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/status-pulse/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/status-pulse/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-3DA639.svg)

Сторінка статусу сервісів і стрічка інцидентів на **Next.js 14 (App Router)**, **TypeScript** та **Tailwind CSS**.

## Ключові особливості

- **Чітка структура на TypeScript** — основні компоненти зосереджені в `Dockerfile`.
- **Автоматична перевірка** — локальні тести та GitHub Actions CI.

---

## Архітектура

```mermaid
flowchart LR
    CLI[Клієнт / HTTP] --> API[FastAPI / Точка входу]
    API --> SVC[Основна логіка та сховище]
```

## Структура проєкту

```text
Dockerfile
app/ (api, globals.css, layout.tsx, page.tsx)
components/ (IncidentTimeline.tsx, ServiceCard.tsx, UptimeBar.tsx)
next.config.mjs
package-lock.json
package.json
postcss.config.js
public/
tailwind.config.js
tests/ (status.test.mjs)
tsconfig.json
```

## Швидкий старт

```bash
npm install
npm run build
```

### Docker

```bash
docker build -t status-pulse .
```

## Тестування

```bash
npm test
```

## Ліцензія

[MIT](LICENSE)
