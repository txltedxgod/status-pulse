# status-pulse

[English](README.md) · [Українська](README.uk.md)

Service status dashboard and incident feed built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## Features

- Live status polling from `GET /api/status` every 60 seconds with manual refresh, skeleton loading, and error retry state.
- 60-day service uptime bar rendered from API history data.
- Light theme by default with dark theme toggle, plus English (`en`) and Ukrainian (`uk`) UI localization persisted in `localStorage`.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Docker

```bash
docker build -t status-pulse .
docker run --rm -p 3000:3000 status-pulse
```

## Testing & Build

```bash
npm test
npx tsc --noEmit
npm run build
```

## License

[MIT](LICENSE)
