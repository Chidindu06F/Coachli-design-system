# Working in this repository

This is the Coachli design system: design tokens (`packages/tokens`), React components (`packages/react`) and Storybook (`apps/docs`). Figma is the source of truth; the code mirrors it.

## Rules

- **Figma first.** A component or token changes in the Figma library first, then here. Do not add a variant, size or colour that Figma does not have.
- **Tokens are generated.** Never edit `packages/tokens/dist`. Change the JSON under `packages/tokens/figma/<Collection>/<Mode>.tokens.json`, then run `pnpm build:tokens`.
- **Components use tokens only.** In `*.module.css` use `var(--coachli-…)`. No hex values, except artwork colours that have no token (say so in a comment).
- **Follow the existing shape.** Each component is a folder in `packages/react/src/components/<Name>/` with `<Name>.tsx`, `<Name>.module.css`, `<Name>.stories.tsx` and `index.ts`, and is exported from `packages/react/src/index.ts`. Use `parts()` from `internal/parts` so every part gets `data-part`, `classNames` and `styles`. Copy a small component such as `Spinner` when starting a new one.
- **Links take `render`.** A component that renders a link takes `render` for a router's link and builds it with `renderLink()` from `internal/renderLink`, as `NavItem`, `LinkButton`, `Card`, `BreadcrumbItem`, `ListItem` and `Menu` items do. Disabled items are never links.
- **Token tables in the Figma docs:** when a semantic token changes what it points to, update the Light and Dark labels on its `Doc/Token row`s too. The swatches are linked to the token and update on their own; the labels are text and don't.
- **Guidelines live in two places.** A rule in `guidelines/` (shown in Storybook and read by the skills) is also on the Figma *Getting started* page. Change both together.
- **Every change is documented.** Add a line to `CHANGELOG.md` under Unreleased for every change to tokens, components or the Figma library. The changelog is for the design system only: never log dashboard screens or product decisions there.
- **Verify before finishing.** `pnpm typecheck`, then open the story in Storybook (`pnpm dev`, port 6006) and check light mode, dark mode and keyboard use.
- **Halo is read-only.** Never push to the `halo` remotes.

## Commands

```bash
pnpm install
pnpm dev          # tokens + Storybook at http://localhost:6006
pnpm typecheck
pnpm build
```

## Building the dashboard app instead?

Use the files in [`skills/`](skills/README.md): they make AI coding tools use these components and tokens.
