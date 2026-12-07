<div align="center">

<!--
Logo: save the brand mark to docs/assets/logo/techcom-logo.png,
then replace this comment with:
<img src="docs/assets/logo/techcom-logo.png" alt="TechCom logo" width="110" />
-->

# TechCom

**Your Productivity Companion, Right Where You Work.**

A pnpm + Turborepo monorepo with Next.js applications for the website and API, plus a Vite + React browser extension.

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Turborepo](https://img.shields.io/badge/Turborepo-2.5-EF4444?style=flat-square)](https://turborepo.dev)
[![pnpm](https://img.shields.io/badge/pnpm-12.26-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io)
[![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?style=flat-square&logo=eslint&logoColor=white)](https://eslint.org)

<!--
Hero visual: save a product preview to docs/assets/banners/hero.png
(recommended 1600x600), then replace this comment with:
<img src="docs/assets/banners/hero.png" alt="TechCom product preview" width="100%" />
-->

</div>

---

## About

## Core Features

## System Architecture

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Web** | Next.js 16.5, React 19.3, Tailwind CSS 4.1, JavaScript |
| **API** | Next.js 16.5, React 19.3, CSS Modules, JavaScript |
| **Extension** | React 19.3, Vite 6.3, Chromium Side Panel (Manifest V3), JavaScript |
| **Shared** | `@techcom/shared` JavaScript package |
| **Tooling** | pnpm 12.26, Turborepo 2.5, ESLint 10 |
| **Runtime** | Node.js 22 (`.nvmrc`), minimum `>= 20.9.0` |

## Project Structure

```text
techcom/
├── apps/
│   ├── api/                      # Next.js App Router application (Backend API)
│   │   ├── src/app/
│   │   ├── public/
│   │   └── package.json
│   │
│   ├── web/                      # Next.js App Router application (Frontend Website)
│   │   ├── src/app/              # Pages, layout, and Tailwind styles
│   │   └── package.json
│   │
│   └── extension/                # Chromium MV3 side panel (React + Vite)
│       ├── src/
│       ├── public/manifest.json
│       ├── vite.config.js
│       └── package.json
│
├── packages/
│   └── shared/                   # @techcom/shared JavaScript package
│       ├── src/
│       └── package.json
│
├── docs/
│   └── assets/                   # README visual assets
│
├── .nvmrc                        # Node.js version
├── eslint.config.js              # Root ESLint configuration
├── turbo.json                    # Turborepo task pipeline
├── pnpm-workspace.yaml           # pnpm workspace configuration
├── package.json                  # Root scripts and tooling
└── pnpm-lock.yaml                # Workspace dependency lockfile
```

The extension currently targets Chromium's native Side Panel API (Manifest V3). Firefox is not configured.

## Getting Started

### Prerequisites

| Requirement | Version |
| :--- | :--- |
| [Node.js](https://nodejs.org) | `22` (`.nvmrc`), minimum `>= 20.9.0` (required by Next.js 16) |
| [pnpm](https://pnpm.io) | `12.26.0` (pinned in `package.json`) |

Enable the pinned package manager through Corepack:

```bash
corepack enable
```

### Installation

Install every workspace dependency from the repository root:

```bash
pnpm install
```

### Running Locally

Run each application from the repository root:

```bash
pnpm --filter @techcom/web dev
pnpm --filter @techcom/api exec next dev --port 3001
pnpm --filter @techcom/extension dev
```

| Application | URL |
| :--- | :--- |
| Web | [http://localhost:3000](http://localhost:3000) |
| API | [http://localhost:3001](http://localhost:3001) |
| Extension | [http://localhost:5173](http://localhost:5173) |

`pnpm dev` runs all workspace dev servers. Both Next.js applications default to port 3000, so use the per-application commands above or pass `--port` to one of them.

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Run all workspace dev servers (web and API need distinct ports) |
| `pnpm build` | Build all workspaces |
| `pnpm lint` | Lint all workspaces |
| `pnpm typecheck` | Placeholder; the applications are JavaScript |

## Development Roadmap

> Planned milestones will be added here once confirmed.

<!--
When plans are confirmed, replace the placeholder above with a table:

| Phase | Scope | Status |
| :--- | :--- | :--- |
| 1 | ... | Planned |
-->
