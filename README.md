# ARAY LED — Сайт аренды оборудования для мероприятий

Производственный сайт компании ОсОО «Арай ЛЭД», г. Бишкек.

## Технологии

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — стилизация
- **Framer Motion** — анимации
- **React Hook Form + Zod** — валидация форм
- **Lucide React** — иконки

## Быстрый старт

```bash
npm install
npm run dev
```

Сайт будет доступен на [http://localhost:3000](http://localhost:3000).

## Настройка окружения

Скопируйте файл `.env.example` в `.env.local` и заполните переменные:

```bash
cp .env.example .env.local
```

| Переменная | Назначение |
|-----------|-----------|
| `FORM_HANDLER_URL` | URL для обработки форм (Formspree, Resend и т.д.) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics |
| `NEXT_PUBLIC_YANDEX_METRIKA_ID` | Яндекс.Метрика |
| `CRM_WEBHOOK_URL` | Вебхук для интеграции с CRM |
| `NEXT_PUBLIC_SITE_URL` | Основной URL сайта |

## Структура проекта

```
├── app/
│   ├── layout.tsx         # Root layout (meta, шрифты)
│   ├── page.tsx           # Главная страница
│   └── globals.css        # Глобальные стили
├── components/
│   ├── calculator/
│   │   ├── index.tsx      # Калькулятор (основной компонент)
│   │   ├── reducer.ts     # useReducer логика
│   │   └── types.ts       # TypeScript типы
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── EventTypes.tsx
│   ├── Portfolio.tsx
│   ├── FAQ.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── lib/
│   ├── pricing.ts         # Логика расчёта цен
│   └── utils.ts           # Утилиты (cn, formatPrice)
└── public/
    ├── robots.txt
    └── sitemap.xml
```

## Обновление тарифов на оборудование

Все ставки хранятся в одном файле: `lib/pricing.ts`.

### Изменение существующих цен

```ts
// lib/pricing.ts

export const LED_PRICES: Record<LedType, number> = {
  p25_indoor: 8000,           // ← сом / м² / день
  p391_indoor_outdoor: 6000,
  p481_outdoor: 5000,
}

export const SOUND_PRICES: Record<SoundCapacity, number> = {
  up_to_100: 25000,           // ← сом / день
  // ...
}
```

После изменения цен калькулятор автоматически пересчитает стоимость.

### Добавление нового типа оборудования

1. Добавьте новый тип в `lib/pricing.ts` (новый `type`, константу с ценой, метку)
2. Расширьте `CalculatorState` в `components/calculator/types.ts`
3. Добавьте обработку в `components/calculator/reducer.ts`
4. Добавьте UI-блок в `Step3` внутри `components/calculator/index.tsx`
5. Обновите функцию `calculatePrice` в `lib/pricing.ts`

## Деплой на Vercel

```bash
# Установка Vercel CLI (если ещё не установлен)
npm i -g vercel

# Деплой
vercel
```

Или просто свяжите репозиторий с проектом на [vercel.com](https://vercel.com) — деплой произойдёт автоматически при каждом push в main.

## Интеграция с формой

В `components/Contact.tsx` в методе `onSubmit` замените `console.log` на реальный API-вызов:

```ts
const onSubmit = async (data: ContactFormData) => {
  const res = await fetch(process.env.FORM_HANDLER_URL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Ошибка отправки формы')
}
```

## Карта (2GIS)

В `components/Contact.tsx` найдите `{/* 2GIS map embed can be added here */}` и вставьте iframe от 2GIS:

```html
<iframe
  src="https://2gis.kg/bishkek/geo/..."
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
/>
```
