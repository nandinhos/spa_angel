# Project Overview: Angélica Domingos BPO Financeiro

**Purpose**:
A premium Single Page Application (SPA) landing page for a Financial BPO service. The project aims to provide a high-end, visually striking user experience to showcase services, methodology, and pricing.

**Key Features**:
- **Modern UI**: "Deep Midnight" aesthetic with glassmorphism and glow effects.
- **Smooth Interaction**: Uses Lenis for smooth scrolling and Framer Motion for animations.
- **AI Integration**: Includes a ChatWidget powered by Google Generative AI (Gemini).
- **Responsive Design**: Mobile-first approach using Tailwind CSS.

**Tech Stack**:
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: React 18
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS, clsx, tailwind-merge
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **AI**: @google/generative-ai

**Architecture**:
- **Type**: Client-side SPA
- **Hosting Target**: Hostinger VPS (Nginx)
- **Structure**: Non-standard Vite structure. Key source files (`App.tsx`, `index.tsx`) are located in the **project root**, not a `src/` directory. Components are in `components/`.
