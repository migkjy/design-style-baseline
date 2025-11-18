# Minimal Neutral UI Showcase

This Vite + React + TypeScript application renders a mock dashboard that demonstrates every UI component from `design_system2.json`. Styling is implemented entirely with Tailwind CSS v3 using custom tokens that mirror the design system’s palette, typography, spacing, and elevation primitives.

## Tech stack

- Vite 7 with React 19 and TypeScript
- Tailwind CSS 3.4 with theme extensions for the Minimal Neutral UI tokens
- lucide-react for lightweight outline iconography

## Local development

```bash
pnpm install
pnpm dev
```

The dev server runs on the default Vite port (5173). No additional environment variables are required. Press `o` in the terminal to open the dashboard preview in your browser.

## Design implementation notes

- Theme values in `tailwind.config.js` (colors, spacing, radii, typography, and shadows) are direct translations of the values in `design_system2.json`.
- Each component described in the design file is represented on the mock dashboard: top navigation, large + mini sidebars, floating toolbar, rich text toolbar, action badges, search dropdown, chat inputs, and the reply action card.
- Interaction states (hover, active, focus) follow the prescribed background + color pairings for neutral, accent, and dark surfaces.
- Update `design_system2.json` with any new tokens; Tailwind can be extended in the same structure to keep the preview in sync.
