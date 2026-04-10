# Cabinet Configurator UI

React frontend for a parametric cabinet configurator prototype.

This application collects cabinet dimensions, sends them to a backend API, and displays the resulting cut list, summary, export payload, and 3D cabinet visualization.

## Features

- cabinet input form
- backend API integration
- summary panel
- cut list table
- export payload viewer
- 3D cabinet visualization using Babylon.js

## Tech Stack

- React
- Vite
- TypeScript
- Babylon.js

## What the UI Does

The frontend:

- collects user input
- calls the backend API
- renders the returned data
- displays the cabinet structure in 3D

All cabinet calculation logic is handled by the backend.

## UI Sections

- Cabinet Inputs
- 3D Cabinet View
- Summary
- Cut List
- Export Payload

## Getting Started

### Clone the repository

```bash
git clone https://github.com/adelinegayle/cabinet-configurator-ui.git
cd cabinet-configurator-ui
```

### Install dependencies

```bash
npm install
```

### Run the app

```bash
npm run dev
```

### Configure Backend URL (Optional)

Vite automatically loads environment files based on the mode:

- **Development** (`.env.dev`): Loaded during `npm run dev` — defaults to `http://localhost:3000`
- **Production** (`.env.production`): Loaded during `npm run build` — defaults to `https://api.example.com`

To override these values locally without committing changes:

1. Create `.env.local` (git-ignored):
   ```bash
   VITE_API_URL=http://your-custom-url:port
   ```

2. Restart the dev server for changes to take effect

### Open in browser

```
http://localhost:5173
```

## Backend Requirement

Make sure the backend is running before using the UI.

**Default backend URL:** `http://localhost:3000`

To use a different backend URL, see the "Configure Backend URL" section in Getting Started above.

## Project Structure

```
src/
├── components/
│   ├── CabinetForm.tsx
│   ├── CabinetScene.tsx
│   ├── CutListTable.tsx
│   └── ExportPanel.tsx
├── services/
│   └── cabinetApi.ts
├── types/
│   └── cabinet.ts
├── App.tsx
└── App.css
```

## Application Flow

```
User Input
    ↓
Frontend API Request
    ↓
Backend Calculation (NestJS)
    ↓
Structured Response
    ↓
Summary + Cut List + Export Payload + 3D View
```

## Design Notes

- Components handle UI rendering
- Services handle API calls
- Types define request/response contracts
- Babylon.js renders the cabinet using backend data

The same data drives:

- cut list table
- 3D visualization

This keeps everything consistent.

## Related Repository

Backend API repository:
https://github.com/adelinegayle/cabinet-configurator-api

## Future Improvements

- live recalculation on input change
- drag-based resizing
- multiple cabinet support
- material selection
- pricing calculation
- enhanced 3D interaction