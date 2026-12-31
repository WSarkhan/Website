# Ward Sarkhan portfolio

My personal site: a one-page portfolio with light and dark themes, built mobile first.

**Status:** in progress. The project cards are placeholders while I write the case studies.

## Built with

- React and TypeScript
- Tailwind CSS
- Vite

## Run it locally

```sh
npm install
npm run dev
```

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the development server         |
| `npm run build`   | Type-checks and builds for production |
| `npm run preview` | Serves the production build locally   |
| `npm run lint`    | Runs ESLint                           |
| `npm run format`  | Formats the code with Prettier        |
| `npm run check`   | Checks formatting, lint and the build |

## Project structure

```
src/
  components/   atoms, molecules and organisms
  data/         project card content
  hooks/        theme, active nav section and scroll position
  pages/        full pages built from organisms
  styles/       colours, fonts and base styles
```

Components follow atomic design: each one only imports from its own layer or the layers below it.
