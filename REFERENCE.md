# Nebula UI — Reference Guide

## Configuration

| Property | Default | Description |
|----------|---------|-------------|
| `API_KEY` | — | Google Gemini API key (required for AI features) |
| `NEBULA_API_URL` | `/api` | Nebula backend API base URL (browser) |
| `NEBULA_SUBSTANCE_URL` | `/substance` | Substance backend base URL (browser) |
| `NEBULA_EVENT_BUS_URL` | `/ui-event-bus` | UI event bus base URL (browser) |
| `NEBULA_API_TARGET` | `http://localhost:3101` | Dev-server proxy target for `/api` |
| `SUBSTANCE_TARGET` | `http://localhost:3115` | Dev-server proxy target for `/substance` |
| `UI_EVENT_BUS_TARGET` | `http://localhost:3200` | Dev-server proxy target for `/ui-event-bus` |

The proxy target variables are read by `proxy.conf.js` when `ng serve` starts.
Set them in a host-local systemd drop-in or shell to point the UI at another
deployment without changing tracked files.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `API_KEY` | — | Gemini API key (set via UI or env) |
| `NEBULA_API_URL` | `/api` | Backend API base URL |
| `NEBULA_SUBSTANCE_URL` | `/substance` | Substance API base URL |
| `NEBULA_EVENT_BUS_URL` | `/ui-event-bus` | UI event bus base URL |
| `NEBULA_API_TARGET` | `http://localhost:3101` | Proxy target for `/api` |
| `SUBSTANCE_TARGET` | `http://localhost:3115` | Proxy target for `/substance` |
| `UI_EVENT_BUS_TARGET` | `http://localhost:3200` | Proxy target for `/ui-event-bus` |

## Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Angular dev server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests |

## Troubleshooting

- **AI generation not working**: Click Setup AI in the toolbar and enter a valid Gemini API key — the key must have access to the Gemini 2.5 Flash model
- **Data not persisting**: All data is stored in localStorage — check that localStorage is not full or disabled in the browser
- **UI not loading**: Clear the browser cache and reload — Angular 21 zoneless mode requires a modern browser
- **Dark mode not toggling**: Theme preference is persisted in localStorage — clear site data to reset
