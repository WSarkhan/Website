# Ward Sarkhan portfolio

One-page portfolio built with React, TypeScript and Vite.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and production build
npm run lint
```

## Where things live

- `src/components/`: `atoms`, `molecules` and `organisms`. Components only import from their own
  layer or the ones below it, so an atom never imports a molecule.
- `src/pages/`: whole pages, assembled from organisms.
- `src/data/projects.ts`: project cards. All three are placeholders, and the first is featured.
- `src/styles/colors.css`: every colour, light then dark. `src/styles/index.css`: fonts and base styles.
- `src/hooks/useActiveSection.ts`: decides which nav link is current from scroll position.
- `src/hooks/useTheme.ts`: follows the device theme until the visitor chooses one. The inline
  script in `index.html` applies the same choice before first paint.

## Styling

Tailwind, mobile first: unprefixed classes are the phone layout, and `md:`, `lg:` and `xl:` add to
it. Use the standard scale and the named theme colours rather than bracketed values.

## Before going public

- Replace the placeholder projects with real case studies.
- Add a contact form that sends messages. For now the section links to GitHub and LinkedIn.
- Remove the `noindex` tag from `index.html`.
