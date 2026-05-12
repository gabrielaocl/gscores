# gscores

gscores is a live sports scoreboard built with Next.js. It shows scheduled, live, and final games across supported leagues, with filters for sport, date, and search.

## Live Demo

[View the live site](https://sports-gscores.vercel.app/)

## Features

- Browse games across NBA, NHL, NFL, MLB, and soccer
- Filter by sport and date
- Search by league, team, or matchup
- View game details, scores, venue, and broadcast information
- Uses ESPN public scoreboard data with demo mock data support

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Vercel

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
```

## Data Source

The app uses ESPN public scoreboard endpoints for live sports data. It can also run with mock data by setting:

```bash
DEMO_MODE=true
```

## Deployment

The app is deployed on Vercel:

https://sports-gscores.vercel.app/
