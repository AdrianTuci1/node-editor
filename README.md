# Nodes Canvas

Nodes Canvas is a visual editor for defining and testing node-based workflows. The application renders steps, anchors, and edges inside an interactive canvas, so teams can configure business logic without writing imperative code.

![Nodes Canvas preview](./public/view.png)

## Features

- Build workflows with an interactive canvas: drag nodes, connect anchors, and visualise edges in real time.
- Side drawer with node-specific details, controls, and a consistent reservation width of `400px`.
- Configurable editor toolbar for quick actions (zoom, persistence toggles, selections).
- Searchable NextStepLibrary sourced from curated groups of steps (NextStepLibrary) with icons, descriptions, and metadata enrichment passed to the workflow graph.
- Internal workflow model (`workflowGraph`) with undo/redo, validation helpers, and serialisation.
- Global state managed with Zustand to keep the UI in sync.

## NextStepLibrary

The toolbar integrates the NextStepLibrary to accelerate flow authoring:

- Groups steps into themed collections (messaging, branching, integrations, etc.) provided by `NEXT_STEP_GROUPS`.
- Supports instant search across labels and descriptions.
- Emits rich payloads with icon metadata and group appearance to consumers via `onNextStepSelect`.
- Provides accessible UI: keyboard-friendly buttons, labelled sections, and meaningful fallbacks for icons.

### Conditions

- **Filter** – Narrow the population downstream by applying granular predicates; only matching records advance.
- **If / else** – Branch into two paths using a single condition, enabling targeted follow-up logic per outcome.
- **Switch** – Fan out into multiple named branches (minimum two) with an initial branch count baked into the config; ideal for multi-outcome routing.

### Tools & Utilities

- **Loop** – Iterate across a collection (e.g., records or list entries) and execute a sub-flow for each item.
- **Send HTTP request** – Trigger webhooks or call external APIs, opening integrations beyond the built-in actions.
- **Adjust time** – Compute relative timestamps (offsets, delays) for scheduling downstream steps.
- **Aggregate values** – Summarise numeric fields (sum, count, average) for reporting or decision-making.
- **Formula** – Run custom calculations over inputs to produce derived data for later use.
- **Random number** – Generate seeded randomness for experiments, sampling, or load distribution.

## Tech Stack

- **Frontend:** React 19, Zustand state management, Lucide iconography.
- **Bundler:** Vite 7 (development, build, preview).
- **Code quality:** ESLint with React and hooks presets.

## Prerequisites

- Node.js ≥ 18
- A package manager (npm by default, but pnpm/yarn work as well)

## Getting Started

```bash
npm install
npm run dev
```

By default the development server runs on `http://localhost:5173`. For production builds and manual verification:

```bash
npm run build
npm run preview
```

## NPM Scripts

- `npm run dev` – start the Vite dev server with HMR.
- `npm run build` – create the optimised production bundle.
- `npm run preview` – preview the production bundle locally.
- `npm run lint` – run ESLint across the project.

## Project Structure

```text
src/
├─ components/
│  ├─ FlowNode.jsx          # Core node component rendered on the canvas
│  ├─ FlowEdges.jsx         # Edge rendering and styling
│  ├─ FlowAnchors.jsx       # Anchor hit zones and connection handling
│  └─ editorToolbar/        # Toolbar controls (NextStepLibrary, switches, etc.)
├─ hooks/
│  └─ useWorkflowGraph.js   # Central hook for workflow graph manipulation
├─ models/
│  └─ workflowGraph.js      # Workflow graph data structures and utilities
└─ Views/
   └─ WorkflowEditor.jsx    # Main page composing canvas, drawers, and toolbar
```

## Development Guidelines

- Keep reservation drawers at `400px` width for visual consistency.
- Run `npm run lint` before submitting changes to ensure style and correctness.
- Extend existing primitives (`FlowNode`, `FlowAnchors`, `FlowEdges`, `NextStepLibrary`) to maintain UI and data cohesion.

## License

This project is proprietary to the team and does not currently provide a public license. Contact the maintainers for additional information.
