<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Boundaries

- `apps/web` is the Next.js frontend.
- `apps/api` is the Next.js backend.
- `apps/extension` is the browser extension.
- `packages/shared` contains shared JavaScript only.
- Do not import directly between applications. Put shared code in `@techcom/shared`.
- Do not add new apps or packages without explicit request.

## JavaScript Only

- Do not introduce TypeScript, `.ts`, `.tsx`, `tsconfig.json`, or TypeScript dependencies.
- Use `.js`, `.jsx`, `.mjs`, or `.cjs`.
- Keep React components in `.jsx`.

## Workspace

- Use pnpm only. Do not add `package-lock.json` or `yarn.lock`.
- Run workspace commands from the repository root with `pnpm --filter @techcom/<app> ...`.
- Use `workspace:*` for internal dependencies.
- Do not edit `pnpm-lock.yaml` manually.
- Do not add dependencies unless they are necessary; prefer existing tools.

## Validation

- Run the relevant lint and build before claiming a change is complete:
  - `pnpm --filter @techcom/web build`
  - `pnpm --filter @techcom/api build`
  - `pnpm --filter @techcom/extension build`
- Report failed checks with the exact error. Do not hide failures.
- `pnpm dev` runs all apps, but web and API both default to port 3000. Use per-app commands or pass a different port.

## Logging

- Add logs only at critical boundaries, not to every function. Critical boundaries include auth/session changes, storage reads/writes or migrations, cross-app messages, external API calls, background jobs, session start/end, and error recovery.
- Keep one concise log per meaningful step. For long-running or cross-boundary work, log start and completion; for short functions, log only the outcome or failure.
- Do not log inside render paths, tight loops, or per-item operations. Log once before/after a batch with a count or summary instead.
- Use the existing `console` conventions:
  - `console.debug` for routine local diagnostics.
  - `console.info` for important lifecycle events.
  - `console.warn` for recoverable problems.
  - `console.error` for failures.
- Include the operation and outcome in the message, for example `Terrarium: overlay mounted` or `Unable to load terrarium.`.
- Never log secrets, tokens, passwords, full request bodies, or personal data. Follow `Environment Files and Secrets`.
- Do not add a logging dependency without explicit request.
- Logs must be side-effect free and must not change control flow.

## Commit Message Suggestions

Provide a commit message suggestion only when a logical unit of work is complete (a checkpoint), not on every response.

A checkpoint is:

- a requested change is implemented and validated, or
- the user explicitly asks for a commit message.

### Format

Use Conventional Commits 1.0.0:

```text
<type>(<scope>): <subject>

[optional body]

[optional footer(s)]
```

- `type`: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, or `revert`.
- `scope`: optional; use `web`, `api`, `extension`, `shared`, `root`, or `deps`.
- `subject`: imperative mood, lowercase, no trailing period, maximum 72 characters.
- `body`: optional; explain what and why, wrapped at 72 characters.
- `footer`: optional; use `BREAKING CHANGE:` or issue references.
- Mark breaking changes with `!` after the type/scope and add a `BREAKING CHANGE:` footer.

Examples:

```text
feat(web): add workspace landing page
fix(api): return 404 for unknown routes
docs(agents): add checkpoint and environment safety rules
chore(deps): update next to 16.5.0
```

At a checkpoint:

- Inspect the entire uncommitted working tree (`git status`, `git diff`, and untracked files) before writing the suggestion.
- Base the suggestion on all uncommitted changes, not only the latest response or the most recently edited file.
- Include untracked files in the summary.
- Summarize the complete set of changes in the body when useful.
- Suggest one message when all changes belong together.
- If the changes are unrelated, suggest a small set of messages that together cover every uncommitted change.
- Do not repeat the same suggestion if the working tree has not changed since the previous suggestion.
- Do not suggest a commit message for planning, questions, read-only answers, or intermediate progress updates.
- Do not run `git commit` unless the user explicitly asks.

## Environment Files and Secrets

- The only environment file the agent may read or modify is `.env.example`.
- Never read, open, print, search, copy, or modify `.env`, `.env.local`, `.env.*` (except `.env.example`), or any file that stores credentials, tokens, API keys, or secrets.
- Never include secrets in code, logs, commit messages, or responses.
- When configuration is needed, update `.env.example` with placeholder values and ask the user to set the real values locally.
- If a task cannot proceed without a secret, ask the user to configure it themselves. Do not ask them to paste secrets into the conversation.
