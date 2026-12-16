# Personal Portfolio Website

A responsive personal portfolio built with React, TypeScript, and Vite. The desktop interface is styled like a MacBook, while the mobile layout is styled like an iPhone. Projects are loaded from Firebase Firestore.

Live site: [avirandabush.co.il](https://avirandabush.co.il)

## Requirements

- Node.js 24.12 or newer
- npm
- A Firebase project with Cloud Firestore enabled

## Getting started

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a `.env.local` file in the project root and provide the Firebase web app configuration:

   ```dotenv
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   ```

   These values are available in the Firebase console under your project's web app settings. The Firebase client configuration is included in the browser bundle; secure Firestore data with Firebase Security Rules.

3. Start the development server:

   ```sh
   npm run dev
   ```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the app and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Firestore project data

The app reads projects from collections named `ios`, `android`, `react`, and `other`, ordered by `createdAt` in descending order. Each project document must include:

| Field | Expected value |
| --- | --- |
| `name` | Non-empty string |
| `description` | Non-empty string |
| `videoUrl` | Non-empty string URL for the preview video |
| `codeUrl` | Non-empty string URL for the source-code link |
| `createdAt` | Firestore Timestamp |
| `tags` | Array of strings or a comma-separated string; optional |
| `type` | `ios`, `android`, or `desktop` |
| `liveUrl` | Optional string URL |

The Firestore document ID is used as the project ID. Invalid documents cause the collection load to show an error rather than rendering incomplete project data.

## Project structure

- `src/components/desktop/` — desktop-specific interface components
- `src/components/mobile/` — mobile-specific interface components
- `src/components/shared/` — components shared between layouts
- `src/context/` — shared device-layout state
- `src/layouts/` — app screens
- `src/types/` — TypeScript data and screen types
- `src/utils/` — Firebase, project loading, and browser utilities
- `public/` — static files served from the site root

Styles are regular CSS files colocated with components and layouts.
