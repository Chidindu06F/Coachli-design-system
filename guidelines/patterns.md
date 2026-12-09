# Patterns

How the components are laid out and behave together. Follow them on every screen.

## Layout

- **Lists have no side padding.** List items have 0 left and right padding; the container gives the inset (12px sides, 8px top and bottom), so rows line up with their heading.
- **Fill the container.** Fields and info boxes fill their container. Selects with short, known options (currency, period, page size) fit their content; currency fields in forms are 120px.
- **Form fields are 20px apart.** A field label sits 8px above its field.
- **Breadcrumbs go under the page title.** No back arrow.
- **Don't clip focus rings.** Only containers that scroll or truncate clip their content.
- **Side drawers are 560px** on desktop and full screen on mobile.
- **Modals are 560px wide on desktop** (Size Default), horizontal or stacked. **On phones use Size Small**, which fills the screen with 16px each side (358 on a 390 screen). Don't resize a modal to fit its content. They are at most 720px tall; the header and buttons stay put and only the body scrolls. Modal padding is 20px on every side.

## Behaviour

- **One overlay at a time.** Never a modal on top of a drawer. An action started in a drawer continues in the same drawer, with Back in the footer.
- **⋮ opens a dropdown Menu** under it, on mobile too. Never a bottom sheet.
- **No bottom sheets.** On mobile, small dialogs are centred modals 16px from each side; filters and pickers are dropdowns like desktop; drawers are full screen.
- **Toasts** appear at the top centre, title only.
- **Overlays blur.** Modals and drawers dim and blur the page behind them.
- **Dropdowns and popovers** have no arrow and a soft shadow.
- **Tabs that hold a list show a count badge.** Counts are totals and don't change while searching. All tabs use the Line style, never Pill.
- **Don't disable options when a limit is reached.** Let the person choose, then explain the limit.

## Tables and lists

- **Text:** the first column (what the row is) is semibold. Every other cell is regular `text/primary`, amounts included. Grey only for a second line under a name in the same cell (an email under a customer).
- **Names** in tables and list rows stay on one line with an ellipsis.
- **Tables on mobile** become one bordered card of list items with dividers, 4px apart, pagination below.

## Badges and colour

- **Badges are never the brand colour.** Use Warning, Information, Success, Error or Neutral.
- **Primary buttons** are teal with a white label. Other brand fills are aubergine.
- **Red error text** uses the same red as the error icon.

## Component details

- **Rich text:** `RichTextEditorField` with `onImageUpload` wired to the app's upload (resolve with the https URL) and `onImageUploadError` shown as a toast. Never a custom editor.
- **Celebrations:** a `Modal` with `<Confetti />` inside the body.
- **App-wide news:** `AnnouncementBar` at the very top, a short title and date, a `LinkButton`, no close button.
- **Awards:** earned awards use `<Award name="…" />`; not earned yet, `<Award name="…" inactive />`. Never fade with opacity.
- **Price fields:** currency code only in the prefix, no flag. Price and currency are one field.
