# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Commands

All pnpm commands run inside DevContainer for supply chain security. Git runs on the host.

Each worktree has its own DevContainer. In a new worktree, run `devcontainer up --workspace-folder .` once before the other commands.

```bash
# Build TypeScript
devcontainer exec --workspace-folder . pnpm run buildTS

# Run tests (browser-based via Vitest + WebDriverIO)
devcontainer exec --workspace-folder . pnpm run test

# Run single test file
devcontainer exec --workspace-folder . pnpm exec vitest --run __test__/BasicClickButton.spec.ts

# Run tests with coverage
devcontainer exec --workspace-folder . pnpm run coverage

# Start development server (watch mode)
devcontainer exec --workspace-folder . pnpm run start:dev

# Build all (TypeScript + demo)
devcontainer exec --workspace-folder . pnpm run build

# Format code
devcontainer exec --workspace-folder . pnpm exec prettier --write "src/**/*.ts"

# Check assigned host port for dev server
docker port $(docker ps -q --filter "label=devcontainer.local_folder=$PWD")
```
