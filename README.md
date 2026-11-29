# 🕌 Prayer Timer | مواقيت الصلاة

An Arabic (RTL) React app that shows today's prayer times for several Arab cities and a live countdown to the next prayer, using the [Aladhan Prayer Times API](https://aladhan.com/prayer-times-api).

**Live demo:** [mahmoud-sabry0.github.io/prayer-timer](https://mahmoud-sabry0.github.io/prayer-timer/)

![Prayer Timer screenshot](screenshot.png)

## Features

- 🕐 Today's five prayer times: Fajr, Dhuhr, Asr, Maghrib and Isha
- ⏳ Live countdown to the next prayer, with the upcoming prayer highlighted
- 🌍 City picker: Cairo, Riyadh, Amman, Rabat and Jerusalem
- 📅 Current date and time shown in Arabic
- ↔️ Full right-to-left layout (MUI + `stylis-plugin-rtl`)
- 📱 Responsive card layout

## Tech Stack

| Area      | Tech                                        |
| --------- | ------------------------------------------- |
| UI        | React 18, Material UI (MUI), React Bootstrap |
| RTL       | Emotion cache + `stylis-plugin-rtl`         |
| Data      | Axios + [Aladhan API](https://aladhan.com/prayer-times-api) |
| Date/time | Moment.js (Arabic locale)                   |
| Tooling   | Create React App                            |
| Hosting   | GitHub Pages                                |

## How It Works

1. When a city is selected, the app requests that day's timings from the Aladhan API.
2. The five prayer times are displayed as cards.
3. Every second, Moment.js compares the current time with the timings to find the next prayer and update the countdown.

## Project Structure

```
src/
├── components/
│   ├── Maincontent/   # City picker, API call, countdown logic
│   └── prayer/        # Single prayer card
├── image/             # Card images
├── App.js             # RTL theme setup
└── index.js
```

## Getting Started

```bash
git clone https://github.com/mahmoud-sabry0/prayer-timer.git
cd prayer-timer
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `npm start`      | Run in development mode            |
| `npm run build`  | Production build                   |
| `npm run deploy` | Build and publish to GitHub Pages  |

## License

This project is licensed under the [MIT License](LICENSE).

## Author

**Mahmoud Sabry** — [GitHub](https://github.com/mahmoud-sabry0)
