# Code Style and Conventions

**Languages & Frameworks**:
- **TypeScript**: Strictly typed components and logic.
- **React**: Functional components with Hooks.

**Project Structure**:
- **Root-level Source**: `App.tsx`, `index.tsx`, `vite.config.ts` are in the project root.
- **Components**: Located in `components/` directory (e.g., `components/Navbar.tsx`).
- **Assets**: Static assets in `public/`.

**Styling (Tailwind CSS)**:
- Use utility classes for most styling.
- **Design System**:
  - **Background**: `bg-slate-950`
  - **Accents**: Emerald (`text-emerald-500`, etc.) and Gold (`amber/yellow`).
  - **Effects**: Glassmorphism (backdrop blur), Glow effects.
- **Helpers**: Use `clsx` and `tailwind-merge` for conditional class names (likely a `cn()` utility exists, check utils if available).

**Conventions**:
- **Component Naming**: PascalCase (e.g., `Hero.tsx`).
- **Icons**: Use `lucide-react` components.
- **Animations**: Use `framer-motion` for complex transitions.

**Linting & Formatting**:
- No explicit linter (ESLint) or formatter (Prettier) configuration found in root. Follow existing code style (2 spaces indentation, likely).
