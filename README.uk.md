# status-pulse

[English](README.md) · [Українська](README.uk.md)

Сторінка статусу сервісів і стрічка інцидентів на **Next.js 14 (App Router)**, **TypeScript** та **Tailwind CSS**.

---

## Можливості

- Автоматичне опитування `GET /api/status` кожні 60 секунд із ручним оновленням, skeleton-завантаженням та повторною спробою в разі помилки.
- 60-денна шкала доступності сервісів на основі даних історії з API.
- Світла тема за замовчуванням із перемикачем темної теми, а також локалізація інтерфейсу (`en` / `uk`) зі збереженням у `localStorage`.

## Швидкий старт

```bash
npm install
npm run dev
```

Відкрийте `http://localhost:3000`.

### Docker

```bash
docker build -t status-pulse .
docker run --rm -p 3000:3000 status-pulse
```

## Тестування та збірка

```bash
npm test
npx tsc --noEmit
npm run build
```

## Ліцензія

[MIT](LICENSE)
