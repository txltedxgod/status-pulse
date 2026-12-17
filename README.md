# status-pulse

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/status-pulse/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/status-pulse/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-3DA639.svg)

Service status dashboard and incident feed built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Highlights

- **Focused TypeScript codebase** — structured around `Dockerfile`.
- **Automated verification** — includes local checks and GitHub Actions CI.

---

## Architecture

```mermaid
flowchart LR
    CLI[Client / HTTP] --> API[FastAPI / App Entrypoint]
    API --> SVC[Core Logic & Storage]
```

## Project layout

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

## Quick start

```bash
npm install
npm run build
```

### Docker

```bash
docker build -t status-pulse .
```

## Testing

```bash
npm test
```

## License

[MIT](LICENSE)
