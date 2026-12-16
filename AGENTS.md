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

# Build all (TypeScript + demo + API docs)
devcontainer exec --workspace-folder . pnpm run build

# Format code
devcontainer exec --workspace-folder . pnpm exec prettier --write "src/**/*.ts"

# Check assigned host port for dev server
docker port $(docker ps -q --filter "label=devcontainer.local_folder=$PWD")
```

## Architecture

This is a TypeScript library providing interactive button components for pixi.js v8.

### Button Class Hierarchy

```text
BasicClickButton<T>          # Base class - stateless click button
    └── BasicCheckButton<T>  # Toggle button with selection state
            └── BasicRadioButton<T>  # Mutually exclusive selection
```

### Core Components

- **ButtonMaterialSet**: Container collection for button visual states (normal, over, down, disable, select variants)
- **ButtonLabelColorSet**: Color definitions for text labels across button states
- **SelectionState**: EventEmitter for selection events (`selected`/`unselected`)
- **BasicRadioButtonManager**: Manages exclusive selection within a radio button group

### Button States

Defined in `BasicButtonState`: `normal`, `normal_over`, `normal_down`, `disable`, `select`, `select_over`, `select_down`

### Key Design Patterns

- Buttons extend pixi.js `Container` and use `eventMode = "static"` for pointer events
- Materials use visibility toggling (not add/remove) for state changes
- Generic type `<T>` allows typed `buttonValue` for data binding
- Selection events propagate through `SelectionState` EventEmitter
