# Pokédex

A web application displaying all 151 original Pokémon with detailed stats, type filtering, and search functionality.

## Features

- Browse all Generation I Pokémon in a responsive grid
- Search by name or Pokédex number
- Filter by one or more types
- Click any card to open a detail view with base stats, abilities, height, weight, and a shiny toggle
- Data sourced live from [PokéAPI](https://pokeapi.co/)

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Backend | Node.js, Express, TypeScript |
| Styling | Plain CSS |
| Data | PokéAPI (REST) |
| Frontend host | Vercel |
| Backend host | Render |

## Project Structure

```
Pokedex/
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/
│       ├── types/
│       └── utils/
└── server/          # Express backend / PokéAPI proxy
    └── src/
        ├── routes/
        └── types.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm run install:all
```

### Run locally

```bash
npm run dev
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:3001](http://localhost:3001)

### Build for production

```bash
npm run build
```

## Environment Variables

The frontend reads one optional variable at build time:

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the backend (required in production) | *(empty — uses Vite proxy in dev)* |

Set this to your Render backend URL when deploying to Vercel.
