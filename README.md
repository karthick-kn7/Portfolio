# Karthick K N - Personal Portfolio & Resume

A responsive, highly accessible, minimal white-and-navy themed personal portfolio built with React, TypeScript, and CSS Modules. Designed with a human-crafted, typography-first aesthetic (no landing hover grids, no face photos).

## Features

- **Typography-First Hero Layout**: Minimalist greeting using Space Grotesk and Plus Jakarta Sans. No template photo or distracting landing background hover effects.
- **Biography**: Details about education (Knowledge Institute of Technology), soft skills, and hobbies (Formula 1, E-sports).
- **Asymmetrical Projects Grid**: Highlighting key projects like the Tamil Nadu Information Commission - Redesign, Online Auction System, and Expense Tracker.
- **Career Timeline & Tech Stack**: Detailed timeline of internships (Cognifyz Technologies, Nexus Info) and a categorized technical skill board.
- **Custom Contact Form**: Hand-crafted form inputs with instant state validation (no external dependencies) and direct mail/call/social hooks.
- **Light & Dark Theme Toggle**: White-themed Light Mode (default) and Deep Navy Dark Mode, persisting in `localStorage`.
- **CV / Resume Printing**: Integrated `@media print` rules allowing the user to print or save the website directly as a formatted PDF (using the navbar download button).
- **Accessibility (WCAG AA compliant)**:
  - Clean focus states for keyboard navigation.
  - Fully accessible modals (Escape key closes, focus trapping, backdrop clicks).
  - ARIA landmark tags (`role="dialog"`, `role="button"`, etc.).

## Technical Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: CSS Modules + Vanilla CSS Variables
- **Icons**: Lucide React + custom inline SVGs (for brand logos)

## Getting Started

### Prerequisites

Make sure you have Node.js (version 18+ recommended) and npm installed.

### Installation

1. Navigate to the project folder:
   ```bash
   cd my_portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To launch the local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

To compile TypeScript and build optimized assets for hosting:
```bash
npm run build
```
The static production build will be saved in the `dist/` directory.

### Previewing the Production Build

To test the build locally before deployment:
```bash
npm run preview
```
