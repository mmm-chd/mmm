<div align="center">

<!--
Logo: save the brand mark to docs/assets/logo/techcom-logo.png,
then replace this comment with:
<img src="docs/assets/logo/techcom-logo.png" alt="TechCom logo" width="110" />
-->

# TechCom

**Your Productivity Companion, Right Where You Work.**

A pnpm + Turborepo monorepo powered by a Next.js App Router application.

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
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
| **Frontend** | [![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org) [![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org) [![CSS Modules](https://img.shields.io/badge/CSS_Modules-scoped-000000?style=for-the-badge)](https://github.com/css-modules/css-modules) |
| **Tooling** | [![pnpm](https://img.shields.io/badge/pnpm-12.26-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io) [![Turborepo](https://img.shields.io/badge/Turborepo-2.5-EF4444?style=for-the-badge)](https://turborepo.dev) [![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org) |
| **Runtime** | [![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A520.9-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org) |

## Project Structure

```text
mmm/
├── apps/
│   ├── api/                      # Next.js application (Backend API)
│   │   ├── src/
│   │   │   └── app/              # API routes and handlers
│   │   ├── public/
│   │   └── package.json
│   │
│   ├── web/                      # Next.js application (Frontend Website)
│   │   ├── src/
│   │   │   └── app/              # Pages, layouts, and global styles
│   │   ├── public/
│   │   └── package.json
│   │
│   └── extension/                # Browser Extension (React + Vite)
│       ├── src/
│       ├── public/
│       └── package.json
│
├── packages/                     # Shared packages
│
├── docs/
│   └── assets/                   # README visual assets
│
├── turbo.json                    # Turborepo task pipeline
├── pnpm-workspace.yaml           # pnpm workspace configuration
├── tsconfig.base.json            # Shared TypeScript configuration
├── package.json                  # Root scripts and tooling
└── pnpm-lock.yaml                # Workspace dependency lockfile
```

## Getting Started

### Prerequisites

| Requirement | Version |
| :--- | :--- |
| [Node.js](https://nodejs.org) | `>= 20.9.0` (required by Next.js 16) |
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

Start the development server for all workspaces:

```bash
pnpm dev
```

The application is served at [http://localhost:3000](http://localhost:3000).

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Run development servers |
| `pnpm build` | Build all workspaces |
| `pnpm lint` | Lint all workspaces |
| `pnpm typecheck` | Type-check all workspaces |

## Development Roadmap

> Planned milestones will be added here once confirmed.

<!--
When plans are confirmed, replace the placeholder above with a table:

| Phase | Scope | Status |
| :--- | :--- | :--- |
| 1 | ... | Planned |
-->
