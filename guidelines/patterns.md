# Patterns

Layout and behaviour we have already decided. Follow them on new screens too. Page-by-page details are in `DEVELOPERS.md`.

## Layout

- **App shell:** the window never scrolls on desktop. The sidebar is full height, the page header stays at the top, and only the page body scrolls, with 60px of space after the last section.
- **Group related things:** a section's heading, its actions and its content (table or list) sit in one container with a 12–16px gap. Sections are separated by the larger page gap.
- **Table toolbar:** count, search and Export sit in one toolbar right above the table.
- **Lists have no side padding.** List items have 0 left and right padding; the container gives the inset (12px sides, 8px top and bottom), so rows line up with their heading.
- **Fill the container.** Fields and info boxes fill their container. Selects with short, known options (currency, period, page size) fit their content; currency fields in forms are 120px.
- **Form fields are 20px apart** in create and edit forms. A field label sits 8px above its field.
- **Breadcrumbs go under the page title.** No back arrow.
- **Don't clip focus rings.** Only containers that scroll or truncate clip their content.
- **Side drawers are 560px** on desktop and full screen on mobile.
- **Modals are 560px wide on desktop** (Size Default), horizontal or stacked. **On phones use Size Small**, which fills the screen with 16px each side (358 on a 390 screen). Don't resize a modal to fit its content. They are at most 720px tall; the header and buttons stay put and only the body scrolls. Modal padding is 20px on every side.

## Behaviour

- **One overlay at a time.** Never a modal on top of a drawer. An action started in a drawer continues in the same drawer, with Back in the footer.
- **⋮ opens a dropdown Menu** under it, on mobile too. Never a bottom sheet.
- **No bottom sheets.** On mobile, small dialogs are centred modals 16px from each side; filters and pickers are dropdowns like desktop; drawers are full screen.
- **Mobile keeps every action** desktop has. A row with a ⋮ on desktop has a ⋮ on mobile.
- **Toasts** appear at the top centre, title only.
- **Overlays blur.** Modals and drawers dim and blur the page behind them.
- **Dropdowns and popovers** have no arrow and a soft shadow.
- **Tabs that hold a list show a count badge.** Counts are totals and don't change while searching. All tabs use the Line style, never Pill.
- **Period filters** list Today, Yesterday, Last 7 days, Last 30 days and All time. No custom range or calendar.
- **Choices behind a switch** (redirect after purchase): the switch turns it on, and the dropdown has no "None" option.
- **Don't disable options when a limit is reached.** Let the person choose, then explain the limit.

## Create and edit flows

- Create flows are steps with a live preview. They start from the list page.
- **Bottom bar (desktop):** Cancel (and Back from step 2) on the left. On the right: Save as draft, then Next, or Publish on the last step. The last button is always **Publish**.
- **Cancel** opens a "Leave without saving?" `Modal`: **Discard changes** (Destructive, back to the list) and **Save as draft** (Primary); ✕ closes it and the coach keeps editing. Never leave the flow without asking.
- **Save as draft** in the bottom bar keeps the coach on the step and shows a "Draft saved" toast. **Save as draft** in the leave modal goes back to the list with a "Saved as draft" toast; the item shows a Draft badge.
- **Edit pages** use the same steps. Right side: Next (not on the last step) and a primary **Update** on every step. No demo video card.
- **No bank account, no paid offerings:** if the coach hasn't connected a bank account and picks a paid option (Single fee, Pay what you want, or Set a price on a subscription tier), show a Warning `Alert` under "How do customers pay?" with one line, "Connect a bank account to create a paid offering", and a "Connect bank account" `LinkButton` (text, Primary) that opens the Connect bank flow. Hide the price fields. Free works as normal; keep every option in the dropdown.
- **Button text:** the Settings step of every offering (not invoices) ends with a "Button text" `Input`, below the other settings,, filled with the default: **Book now** for one-off sessions and session bundles, **Reserve a spot** for live events, **Buy now** for digital products and services, **Subscribe now** for subscriptions. The coach can change it; the preview and the public page show what is in the field.
- Step titles name the exact kind: "Create a one-off session", not "Create a 1:1 session".
- On mobile, ✕ closes the flow, with 12px between ✕ and the title.
- **Mobile create top bar:** ✕, the title, then one icon-only ⋮ `Button` (Secondary, Small, `aria-label="More options"`). It opens a `Menu` under it with **Preview** (Eye) and **Watch demo video** (PlayCircle). Watch demo video opens the same video `Modal` (Size Small). Edit pages have no demo video.
- **Mobile edit top bar:** ✕, the offering name (fills the bar, one line with an ellipsis), then the ⋮. Sales and insights is the first item in its `Menu`, followed by the desktop ⋮ items (Preview, Copy link, View … page, Duplicate, Delete). No labelled buttons in the bar.

## Tables and lists

- **Text:** the first column (what the row is) is semibold. Every other cell is regular `text/primary`, amounts included. Grey only for a second line under a name in the same cell (an email under a customer).
- **Names** in tables and list rows stay on one line with an ellipsis.
- **Offerings** show their cover image as a rounded thumbnail before the name (36px in tables, 40px in lists, 8px radius).
- **Tables on mobile** become one bordered card of list items with dividers, 4px apart, pagination below.
- **Every ⋮ has its menu designed**, in tables and in lists, on desktop and mobile.
- **Message the customer:** a Secondary Small icon-only Button (chat icon) next to the customer's name, everywhere a customer is shown.
- **Sales and insights / Attendees and insights:** a filter bar above the metrics, currency `Select` on the left and the period `Select` on the right (same as Home). The tables have no purchase or registration date column (Booked, Bought, Registered, Ordered or Subscribed on) and no message button; tapping a row opens the customer's details, which has the message button.
- **Event details drawer:** lists attendees one per row (name, email, message Button), the first five, then a "View all N attendees" `LinkButton`. No single "message everyone" icon.

## Badges and colour

- **Badges are never the brand colour.** "Starts in" is Warning. "Paid by customer", "New" and unread counts are Information.
- **Event types** are neutral soft badges with a coloured dot (Session, Live event).
- **Primary buttons** are teal with a white label. Other brand fills are aubergine.
- **Red error text** uses the same red as the error icon.

## Component details

- **Rich text** (descriptions, notes): `RichTextEditorField` with `onImageUpload` wired to the app's upload (resolve with the https URL) and `onImageUploadError` shown as a toast. Never a custom editor.
- **Celebrations** ("Session published", "New badge earned"): a `Modal` with `<Confetti />` inside the body.
- **Coachli-wide news** (an upcoming Coachli event): `AnnouncementBar` at the very top, event name and date only, a "Register now" `LinkButton`, no close button.
- **Awards:** earned awards use `<Award name="…" />`; not earned yet, `<Award name="…" inactive />`. Never fade with opacity.
- **Price fields:** currency code only in the prefix, no flag. Price and currency are one field.
- **Watch demo video** opens the video in a `Modal` on Coachli, never YouTube in a new tab.
- **Help and resources:** video cards open the video in a `Modal`. Article cards go straight to the article on the Coachli blog in a new tab; no article modal.
