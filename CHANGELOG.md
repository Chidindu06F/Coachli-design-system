# Changelog

Changes to `@chidindu06f/coachli-react` and `@chidindu06f/coachli-tokens`. Both packages share one version number. New work collects under **Unreleased**; see Releasing in [MAINTAINING.md](MAINTAINING.md).

## Unreleased

### Changes
- Figma only: **booking page buttons are all Medium.** The Service page (and its explorations) still had Large Buy now and cart buttons; every button in the booking panels is now Size Medium, matching the time slots, the CTAs and the share links.
- Figma only: **all booking pages rebuilt from DS parts, desktop and mobile.** Session bundle, Live event (single date and series), Digital product, Digital product with add-ons (add-on Select fields and a total) and Subscription (tier cards with Radio, billing line and features) follow the One-off layout; mobile has all eight, Service and add-on included. Live event series show their sessions and the location with a map under the description. Long descriptions collapse with a Show more / Show less `LinkButton`. A "Booking page variants" section shows the creation options: free, pay what you want (a "Your price" field with the minimum in the hint), Google Meet, a custom meeting link, and a physical location with the address shown or only sent after registering. The header share icon is now Export, and the share links are Medium icon-only buttons.
- Figma only: **booking page adjustments.** One-off session and Service: 200px sides on header, body and footer (40px column gap); panels use surface/minimal with 16px padding; the cover is a DS Carousel (one per view, 16:9) because coaches can upload more than one cover; times are listed like the reschedule drawer (full-width Secondary buttons, and the picked time splits into the time, Book now and an icon-only cart button); the Calendar keeps its own size. The Service page drops "1 revision included" and shows work samples as a 3-across grid (exploration A; coaches only upload files, no captions).
- Figma only: **booking pages rebuilt from DS parts (started).** The One-off session and Service booking pages are now built only from design system components: Text and Heading, Avatar, Select (currency), icon-only Secondary Buttons for cart, share, menu and the share links, Select field for the time zone, Calendar, Chips for times, Progress bars (rating colour) for the star breakdown, Rating, and fully rounded Primary Buttons with an icon-only cart button beside Book now / Buy now. The page is white; the booking, share and review panels are grey (surface/secondary). The header lines up with the body (140px sides). Four work-sample explorations for services sit beside the Booking pages section. The other booking pages and mobile follow once the model is approved.
- **Slider field: no gap between the header, slider and min/max row.** The gap was 6px; it is 0 now, matching Figma.
- Figma only: **mobile lists use the DS List.** Every mobile list card (tables shown as lists on Digital products, Services, Subscriptions, Invoices, Contacts, Messaging, Recordings, Reviews, Discounts, Automation, Payout, Transactions, Customer invoices and the insights pages) is now a bordered card holding a `List` (Divided) with the List items and Dividers in its slot, instead of a hand-built frame. The unused old "Invoice template" component set (Classic, Soft, Bold, Card, Banner) is deleted from the Components page.
- Figma only: **fixes from review.** Integrations, location options and their dropdowns use the newer Google Calendar, Meet and Drive logos from the design system (the old 2020 set is gone). Transaction details no longer show the payment method. Thirteen more mobile modals that showed the Modal's placeholder text are rebuilt from desktop: time zone, new badge, new message, withdraw funds. Mobile Workflows and Invoices rows have their labels between the row title and the screens again, and dev notes no longer sit on screens.
- Figma only: **Cancel can actually leave a create flow.** The "Leave without saving?" modal (one-off sessions, live events, digital products, services, subscriptions, invoices; desktop and mobile) now has Discard changes (destructive) and Save as draft (primary); ✕ keeps editing. Before, it only had Save as draft and Keep editing. Save as draft now has screens: the bottom-bar button stays on the step with a "Draft saved" toast; the modal's button returns to the list with a "Saved as draft" toast (every create flow, desktop and mobile, linked).
- **Combobox (multiple): the caret stays on the first line.** When tags wrap onto more lines, the caret (and left icon) are top aligned instead of centred. Figma: all 36 Type=Multiple variants. React already did this.
- Figma only: **email automations and insights.** "When should this email be sent?" is a Select (Immediately / Custom delay; the delay fields show for Custom delay) on the Automation page and in every offering's automation step, each with an open-dropdown screen. Recipients' activity filter lists All, Sent, Delivered, Opened, Bounced, Spammed, has a filtered screen, and no longer gets cut off on mobile; the old mobile view details screen is replaced by the full one. Sales and insights / Attendees and insights have the Home currency + period filter bar, and their desktop tables drop the purchase/registration date column (messaging stays in the customer details drawer). Home's Create button has a dropdown caret; the event details drawer lists attendees with a message button each; Home is wired (about 400 links).
- Figma only: **mobile screens mirror desktop rows.** Mobile 1:1 sessions and Live events are re-laid out row for row like desktop (all ten pricing states together, availability, location, settings and so on in their own rows), with the same row titles and labels. New mobile screens: Services empty state and no orders yet; Live events "Your events" row menu. Help and resources articles now open the Coachli blog in a new tab (the article modal screens are gone); videos still open in a modal. The 9 mobile 2FA modals and the mobile Help video modal, which showed the Modal's placeholder text, are rebuilt from desktop.
- Figma only: **paid offerings need a bank account.** New "Pricing: no bank account" state for one-off sessions, live events, digital products, services and subscription tiers (desktop and mobile, 10 screens): a one-line Warning Alert "Connect a bank account to create a paid offering" with a "Connect bank account" text link button under the pay-type dropdown; the price fields are hidden. The guidelines (patterns) describe it.
- Figma only: **coaches can change the button text.** The Settings step of every offering create flow (one-off sessions, session bundles, live events, digital products, services, subscriptions; desktop and mobile, 32 screens) ends with a "Button text" field, below the other settings, filled with the default: Book now, Reserve a spot, Buy now or Subscribe now. Live event previews now say "Reserve a spot" (87 buttons, was "Register") and subscription previews "Subscribe now" (61, was "Subscribe"). The guidelines (patterns) describe it.
- Figma only: **Watch demo video on mobile.** Every mobile create flow top bar (one-off sessions, session bundles, live events, digital products, services, subscriptions, invoices; about 340 screens) now ends with one icon-only Secondary Small ⋮ Button instead of the Preview icon. It opens a Menu with Preview and Watch demo video; each flow has a "more menu" screen showing it open and a mobile demo video screen (new for digital products, services and subscriptions), all linked. Mobile edit top bars (sessions, digital products, services, subscriptions, invoices) no longer have a "Sales and insights" button, so the offering name gets the full width; Sales and insights is now the first item of their ⋮ menu. Services now has Sales and insights too (no sales yet, list, customer details; desktop and mobile), like the other offerings, and the service row actions (link copied, hidden from profile, duplicated, delete confirm, deleted) on desktop and mobile. Mobile drawer footers on Discounts and Automation now put the primary button on the right, like desktop. The guidelines (patterns) describe the top bar.
- Figma only: **every tab bar uses the Line style.** About 480 Pill tabs in the Coachli file (Home, What's new, Help, Report a bug, Rewards, 1:1 sessions, Live events, Invoices, Messaging, Reviews, Discounts, Transactions, customer pages) are now Line tabs with their labels and counts. The guidelines now say Line everywhere; `Tabs` already defaults to `variant="line"`.
- **Modal has a size: Default 560px and Small for phones.** `size="default"` (the default) is 560px wide, horizontal or stacked; it never gets wider than the window less 16px each side. `size="small"` fills the screen with 16px each side (358 on a 390 phone). The stacked layout no longer narrows to 340. Figma: Modal has a new **Size** property (Default 560, Small 358).
- Figma only: **published modals have a second button.** Every "… published" modal (one-off sessions, session bundles, live events, digital products, services, subscriptions; desktop, mobile and the confetti frames) now has Done (primary) and, under it, a secondary button to the public page: View booking page, View event page, View product page, View service page or View subscription page. "Your session is live!" and similar lines lost their exclamation mark. About 1,100 frames that were still called "Frame 12" or "Group 3" are named after their content.
- **Avatar has four more colours: Pink, Yellow, Red and Teal.** Pink, Yellow and Red use the `tag/pink|yellow|red/surface` and `text` tokens; Teal uses `surface/brand-secondary` and `text/brand`. `color` now takes `'pink' | 'yellow' | 'red' | 'teal'` too. Figma: Avatar Colour has the same four options for initials and icon avatars. In the Coachli designs, upcoming event rows now colour their icon avatar by how the meeting happens: video is Yellow and voice call is Red. Figma: the icon inside Pink, Yellow, Red and Teal icon avatars now matches the colour (it was purple).
- **Avatar Purple is purple again.** `color="purple"` used the brand tokens (`surface/brand-secondary`, `text/brand`), so it turned teal when the brand did. It now uses `tag/purple/surface` and `tag/purple/text`, in light and dark mode. Figma: every Avatar Colour=Purple variant (initials and icon) and the Avatar page token row match.
- **The Sidebar has no border on its right edge.** The 1px `border/secondary` line between the sidebar and the page is gone, in Figma (Sidebar, both layouts) and in React.
- **New: `Chip` and `ChipGroup`.** A choice the user clicks to turn on or off, for interests, topics, days and the options in a create step. It was a local Coachli component (155 uses); it is now in the design system. 32px pill, 14px semibold label; selected chips are light blue (`tag/blue/surface`, `state/information/primary` border, `tag/blue/text`) with a check; hover, a 3px focus ring and a disabled state. `ChipGroup` lays chips out in a wrapping row and handles `type="multiple"` or `"single"`; each chip is a `button` with `aria-pressed`. Figma: new **Chip** page (Selected × State, Label property). All 155 chips in the Coachli file now use it, and the old local Chip is in the Archive.
- Figma only: **the Coachli screens use Heading and the cover upload.** About 1,970 loose page titles, greetings and section titles (24 and 18 semibold) across every product page and the Components page are now Heading instances (Medium and Small), keeping their text, width and truncation. The 11 loose cover image uploads (onboarding desktop and mobile, Public profile) are now Image upload Kind=Cover with Show Unsplash on. Four titles in white or untokenised colours were left as they were.
- **New: `Heading`.** Page titles, the Home greeting and section titles are now a component, like body text. Sizes: `lg` 30 (rare big moments), `md` 24 (page titles and greetings, the default) and `sm` 18 (section titles), in the primary, secondary and contrast colours. It renders an `h1` (or `h2` for `sm`); pass `as` to match the page outline. Figma: the **Heading** set on the Text page (Size, Colour, Text), built on Heading/H5 sb, H6 sb and H8 sb. Use it instead of loose text with a heading style.
- **Image upload has a cover image kind.** `kind="cover"` shows a 120×64 rounded thumbnail (86×48 compact) with the small pattern image placeholder until there is an image, the title "Upload cover image" and the hint "Min 640×200px, PNG or JPEG". New `extraActions` puts more buttons after Upload, such as an icon-only "Choose from Unsplash" Button. Figma: Image upload Kind=Cover (Layout × State) and a **Show Unsplash** property. Use it for cover uploads in onboarding and the public profile instead of a loose frame.
- Figma only: **tag icons match their label everywhere.** 165 tags in the Coachli file (Help and resources, What's new, Report a bug, Rewards & Badges, Home) still had black icons left over from before the Tag icon fix; they now use the tag's text colour.
- Figma only: **the Sidebar footer works in dark mode.** The Footer slot (where the Coach / Customer switch sits) had a plain white fill with no token, so it stayed white in dark mode. The fill is removed, so the sidebar's own `surface/primary` shows through, as it does behind the other slots. React was already correct.
- Figma only: **one Getting started page.** The old Getting started page and the How to use page are merged into one shorter, colour-coded page right after the thumbnail: overview, the rules, choosing components, copy (with sentence case), formats, images, patterns, designing screens, design gaps, setup for designers (library and AI) and developers, and links. The full details stay in Storybook → Guidelines. The open-source wording, Discussions link and Contributing section are gone: this is Coachli's own design system. `CONTRIBUTING.md` is now `MAINTAINING.md`.
- Guidelines: **sentence case** is spelled out in Writing copy (Storybook, Figma Getting started, `coachli-copy` skill): only the first word and proper nouns take a capital, feature names are not proper nouns, text people type stays as written, no exclamation marks.
- **Guidelines for designers, developers and AI.** New [`guidelines/`](guidelines/README.md) folder: using the design system (components only, no detaching, when a new component is allowed, who adds what), choosing components, patterns, writing copy, formats (money, numbers, dates, times), images (default cover and profile images), designing screens, design gaps and AI setup. The same text shows in Storybook under **Guidelines**, with a new **Developer setup** page, and on the Figma **Getting started** page (it replaces the old one and adds the rules).
- **Coachli plugin for Claude Code.** The repository is now a Claude Code plugin marketplace: `/plugin marketplace add Chidindu06F/Coachli-design-system`, then `/plugin install coachli-design-system@coachli-design-system`. It adds four skills (`coachli-ui`, `coachli-copy`, `coachli-gaps`, `coachli-review`) and connects Figma's MCP server. `AGENTS.app.md` points to the guidelines for other AI tools.

## 0.3.0

### Changes
- **Awards: three colours only, and a gray inactive look.** `Award` drops the `colors` prop (and the `AwardColors` type): every earned award now blends its three colours. New `inactive` prop draws an award not earned yet as flat gray with a gray symbol, shades of black in dark mode, from the new `award/inactive-face`, `award/inactive-edge`, `award/inactive-edge-shade` and `award/inactive-symbol` tokens. Use it instead of fading an award with opacity (the locked level in Badges). Figma: the One colour and Two colours sets are gone; the Awards page has Earned (`Awards/Earned/…`) and Inactive (`Awards/Inactive/…`), Avatar's award swap lists the earned awards, and the Coachli designs use the three-colour awards. **Breaking:** remove `colors` from any `<Award>`.

- **"Built on Halo" removed.** The design system no longer says it is built on Halo: the Figma docs footer reads just "Coachli Design System", the Getting started intro drops the line, and docs, stories and the README say Coachli instead of Halo. Token names keep the `--halo-` prefix (renaming them would break every app), and the licence, third-party notices and Halo history in this changelog stay as they are.
- Figma only: **logos trimmed and the Coachli logo tidied.** The Logos page keeps the curated groups (abstract, social, sign-in and platforms, Google and Microsoft apps, productivity, payments, media). The 1,382-logo A–Z set and the Developer group are gone; Meta moved into Social and Unsplash has its own tile. The Coachli logo (logo mark, logo icon, both) now has its own group: its properties are Icon colour (Green, Gray, Bermuda, Purple), Type (Logo mark, Logo icon, Logo mark + icon) and Size, and the logo mark is always black (`text/primary`); only the icon takes colour, and it always sits on its background (black on gray, green on green, purple on purple). The standalone logo mark and logo icon parts are gone; the docs logo and the image placeholder's small logo now use the logo icon on its gray background. Paystack and Flutterwave are still to be added for checkout.
- Docs: **amounts drop `.00`.** The Result story shows "$1,265"; whole amounts have no decimals across the docs and the Coachli designs.
- **Switch moves with springs.** The thumb stretches toward where it is going, lands with a small bounce and rounds back up, and the track fills with the brand colour as it travels. Off with reduced motion. Code only: Figma has no motion.
- **Number input rolls.** Pressing plus or minus rolls the number up or down. At the limit the button shakes "no" and the number nudges; the button keeps the disabled look and is marked `aria-disabled` so it can still take the press. Off with reduced motion. Code only.
- **Round buttons inside fields.** The compact buttons inside Input (show password), Number input, Rich text editor, Color picker and the field info button are fully round, to match the round fields. In Figma, the Compact buttons in the Color picker, Field label and Editor toolbar sets have Full radius set to Yes, so the Rich text editor and every placed field follow.
- Figma only: **the Unsplash logo has icon padding.** Its glyph is now 16px inside the 24px box (it was 20px), so in a Compact button or any icon slot it reads the same size as the Phosphor icons and keeps the same space inside the hover background. Solid logos look larger than line icons at the same size, so logos used as icons need this extra room. If the app draws the Unsplash logo itself, export it from Figma so the padding comes with it.
- **Tour spotlight uses the overlay colour.** The `Tour` spotlight now fills with `--halo-surface-overlay` (40%, 60% in dark mode), like `Overlay`, instead of `--halo-overlay-primary` (20%). Figma: the Tour page token table matches.
- Figma only: **Tag icons take the tag's text colour.** In every Tag variant the left icon and the close icon now use the same token as the label (for example `tag/pink/text`); they were `icon/primary` black.
- Figma only: **the design system documentation shows the teal brand.** The colour token tables on every component page still showed the purple brand left over from Halo (154 of 457 rows were out of date, including some dark-mode neutrals). Every row now shows the current Light and Dark values, and each swatch is linked to its token, so it follows future changes on its own. 45 lines that said "purple" for the brand colour now say teal. The Colour page has a new **Teal (brand)** palette, and Purple is now listed as an accent for tags and avatars. The old `icons/…` and `buttons/…` rows use the current `icon/…` and `button/…` names.
- **New: Auth showcase video** in `assets/auth-showcase/` (WebM, MP4 and a poster), the looping left panel for sign up and log in (all black, six scenes, 31 seconds, ending with payouts). See DEVELOPERS.md for how to embed it.
- **The overlay behind modals and drawers matches Figma.** `surface/overlay` stays black at 40% in light mode and 60% in dark mode. `Overlay` now uses `--halo-surface-overlay`, the same token as the Figma Overlay; it used `--halo-overlay-primary` (20%), so in React it was lighter than the design. (A darker 55%/70% was tried and rolled back.) The Overlay story now opens on Blur, the default Modal and Drawer use. `overlay/primary` is unchanged and still used by `Tour`.
- **Modals and drawers blur the page behind them.** `Modal` and `Drawer` now default to `overlay="blur"`: the same dim plus an 8px background blur, so the dialog stands out. Pass `overlay="dim"` for the old look. Figma: every Overlay in the Coachli file now uses Style=Blur; the Overlay component itself is unchanged.
- **Buttons shrink on press and return with no bounce.** Button and SocialButton go to 94% while held; CompactButton and icon-only Buttons, being small, go to 88%. The release eases back in 180ms without the old overshoot, which made icons look like they wobbled. The press now uses the CSS `scale` property instead of `transform`, so a button positioned with a transform stays put: **the Carousel arrows no longer jump down when pressed.** People who ask for reduced motion still see no shrink. Figma: no change (the Pressed state keeps its colour; the motion is code only).
- **Popovers, menus and pickers no longer jump sides while open.** A floating panel keeps the side it opened on (below, or above when there is no room) even when its content changes height, for example switching tabs inside a popover. It only flips if it no longer fits there. The panel is also re-measured reliably when its size changes, so it stays against its trigger.
- **Rich text editor: links, images and pasting.**
  - **Links:** the link popover has **Text** (optional) and **Link** (required). Highlighted text becomes the link; with nothing highlighted, the link is added with its text (or the address, if Text is empty). `coachli.co` becomes `https://coachli.co`, email addresses become `mailto:` links, and anything else shows "Enter a valid link." instead of being ignored. With the caret inside a link, the button opens **Edit link** with Save and **Remove link**. Highlighting a link and clicking the button removes it straight away and leaves plain text.
  - **Images:** new props `onImageUpload(file) => Promise<url>`, `maxImageSize` (default 10 MB) and `onImageUploadError(file, error)`. With `onImageUpload`, the image popover has **Upload** and **Link** tabs (PNG, JPG, GIF or WebP), and images pasted or dropped into the editor are uploaded too. An image shows faded until its upload finishes and is removed if it fails; `onChange` and `getHTML()` leave out images still uploading. Without `onImageUpload`, images are added by link only (http or https).
  - **Pasting** keeps only what the toolbar can make: headings, bold, italic, underline, strikethrough, lists, quotes, code, links and images. Fonts, colours, sizes, scripts and unsafe links are dropped, and a dropped file is never inserted as-is.
  - Figma: new **Editor link popover** (Mode=Add, Edit, Error) and **Editor image popover** (Tab=Upload, Link × State=Default, Error) on the Rich text editor page.
- Figma only: **compact Stepper supports four, five and six steps.** New options `Show step 4`, `Show step 5` and `Show step 6` add progress segments; three stay the default. In React, pass more items to `steps`.
- **New: `Confetti`.** A short burst of 40 pieces in the six Coachli confetti colours that falls through its parent, for "Session published" and "New badge earned". Put it inside a positioned parent such as a Modal body: it fills it, is clipped at its edge and never blocks clicks. It plays on mount and each time `active` turns true; `onDone` fires when it ends. Props: `pieces`, `duration`, `colors`. People who ask for reduced motion see no confetti. Figma: the Confetti layer in those modals in the Coachli file.
- **New: skills for AI coding tools** in [`skills/`](skills/README.md). `coachli-ui` makes AI tools build dashboard screens with these components and tokens; `AGENTS.app.md` is the short version for the app repository. `AGENTS.md` and `CLAUDE.md` at the root give the rules for working in this repository.
- **The Premium button gradient is now teal to lime.** `button/premium-start`, `-middle` and `-end` now point to `colours/premium/teal` (#1B7470), `colours/premium/green` (#549E4B) and `colours/premium/lime` (#8CC926). It was teal to blue to violet. The Button `variant="premium"` and its name are unchanged. **Breaking for anyone using the primitives directly:** `--halo-color-premium-blue` and `--halo-color-premium-violet` are gone; use `--halo-color-premium-green` and `--halo-color-premium-lime`. Figma: Button Type=Premium picks this up from the variables.
- **New tokens: Profile theme.** A new collection with 10 modes for the public profile presets: Mono (default), Ledger, Frost, Midnight, Lush, Velvet, Terminal, Retro, Brutal and Mint. It holds 17 tokens: background, block surface, item surface, highlight surface, text (primary, secondary, tertiary), icon (primary, secondary), button fill and text, image, highlight and surface borders, and heading, body and display fonts. In CSS they are `--halo-profile-*` (for example `--halo-profile-background`, `--halo-profile-font-heading`). Mono sits on `:root`; switch a preset with `data-profile-theme="ledger"` on the profile page. It is separate from `data-theme`, so it never replaces light or dark. Spacing and radius stay on Primitives because they don't change between presets. Figma: the Profile theme collection in the design system.
- **New: `InputAffixSelect`.** A small picker for an Input's `prefix` or `suffix`, with an icon or flag, a short label and a caret, for example the currency in a price field. A native select underneath handles keyboard and screen readers. Figma: Input affix, Kind=Select. It takes a flag (4:3) or a square icon or logo, and `showLabel={false}` shows the icon only, e.g. a social platform picker. Figma: Input affix Kind=Select has one square Icon slot (Icon, Change icon) and Show label; the separate Flag slot is gone. Use the new "Flags (square)" components there, so flags, logos and icons share one slot without stretching.
- **File item error text wraps** inside the card instead of running past it on narrow screens. The default error stays "Upload failed. Try again."
- **Input, Select and Combobox pad by content:** an icon, flag, avatar, caret or tag at the edge sits 6px (sm), 8px (md) or 12px (lg) from it. Text at the edge keeps 10, 12 or 16px, because the text has 4px of its own inset. The gap between an icon and its text is unchanged. This needs no new prop: it follows what is shown. Date, colour, number and tree pickers are unchanged. Figma: the Input, Select and Combobox variants match (text sits in a "Text inset" frame), and every Combobox variant centres its content vertically.
- Figma only: **new Unsplash logo** (Logos/Media & services/Unsplash) for stock-photo pickers, like the cover image upload on Public profile.
- Figma only: **flag outlines sit outside.** All 271 flags keep their 1px `border/secondary` outline, so white flags (Japan, Finland) stay visible on white, but it is now outside the flag instead of covering its outer pixel. The **Instagram logos** (Logos/Social and Logos/A-Z) use the Instagram brand gradient instead of black, like the other social logos. No code change: flags and logos are passed in by the app.
- **Error and destructive text is the same red as their icons** (`state/error/primary`, #E93544) instead of the dark red `state/error/contrast`. This covers field error messages (Input, Select, Textarea, date and time fields, Rich text editor, Radio group), File upload and File item errors, Progress hints, the Stepper error title and destructive Menu items. Alert, Badge, Result and the destructive Modal icon keep the dark red, because it sits on a light red fill.

## 0.2.8

### Changes

- Guide: **never a modal on top of a drawer.** Actions started in a drawer continue in that drawer with Back. Figma: the customer Purchases review, cancel subscription and service order actions (30 screens, desktop and mobile) now do this.
- **Lighter greys.** Light mode `surface/secondary` is now `neutrals/200` (#F2F2F2, was the bluish #E1E4EA) and `surface/minimal` is `neutrals/100` (#F5F5F5, was #F2F2F2). Hover, pressed and selected states, neutral badges and the page background are lighter and less dull; `button/secondary-hover` and `-pressed` follow. Dark mode is unchanged. Figma: the Doc/Token row labels are updated.
- **Tab count badges are Neutral Soft; on a selected Pill tab the badge turns white** (`surface/primary`, the dark surface in dark mode) so it still shows on the grey pill. The Solid badge was tried and dropped: it pulled too much attention. Figma: every Tab variant's Badge is Neutral Soft; Pill + Selected sets the badge fill to `surface/primary`.
- Guide: **table text rule.** First column semibold, every other cell regular `text/primary` (amounts too), no grey cells except a second line under a name. Figma: Home, Store (Digital products, Services, Subscriptions), Payout, Reviews and the customer Purchases tables, and their mobile lists, now follow it.
- **Modal spacing matches Figma.** 20px padding on every side (was 24px) and 12px between header, body and footer (was 16px). The header, body and footer keep a 4px inset so focus rings inside aren't clipped. Figma: the setup checklist border now uses the `Gradient/Highlight` style.
- Guide: **the WhatsApp community button is on Home only** (coach and customer Home), not every page. Figma: removed from about 1,280 other screens.
- **Highlight gradient tokens.** New `gradient/highlight-1` to `-5` (yellow, sky blue, lime, pink, orange; the same in light and dark) and a Figma colour style `Gradient/Highlight` built from them. The setup checklist border used chart, Premium button and warning tokens for its gradient, so changing those would have changed it too; it now uses its own. On screen the border moves: the colours turn slowly around it (8 seconds a turn, off for reduced motion). New Storybook page Foundations → Gradients has the CSS to copy.
- **New: `AnnouncementBar`.** A full-width dark bar pinned to the very top of the app for news about all of Coachli, like an upcoming Coachli event: the event name in bold (`title`), its date, and an optional `action` (a small `LinkButton` "Register now"). The message is capped at two lines (keep it to 60 characters). No close button: show it until the event is over. It is always dark (it sets `data-theme="dark"` on itself), sticks to the top while the page scrolls (`sticky`), and on phones the text wraps with the link centred on its own line. Figma: new Announcement bar page (Layout Desktop and Mobile, Show link). It replaces the Alert used for the Coachli event banner.
- **Modal is Header, Body, Footer.** The Body holds everything between the title and the buttons: the `description` first, then any `children` (a form, an image, a list). It is one area with a 12px gap, and it's the part that scrolls past 720px. Before, the description and the content were two separate areas.
- **Style parts renamed:** `content` → `body` (it now also wraps the description) and `actions` → `footer`. The `description` part stays. Props are unchanged.
- **The whole brand is teal, not only buttons.** Every brand token now uses the teal ramp at the same step it used on aubergine: `surface/brand` (`teal/0`), `surface/brand-secondary` (`teal/100`), `surface/brand-contrast` and `text/brand` and `border/contrast` (`teal/300`), `surface/brand-heavy-contrast` (`teal/600`), `border/focus` (`teal/200`), `illustration/accent` (`teal/100`) and `illustration/accent-strong` (`teal/200`). Dark mode does the same with the dark steps. So progress bars, checkboxes, radios, switches, tabs, selected dates, sliders, steppers and focus rings are teal. `text/on-brand` and `icon/on-brand` are white in light mode (were lilac) and `teal/900` in dark mode. The `colours/aubergine/*` ramp stays for anything that names it directly.
- **New: `ImageUpload`.** A round image with Upload, or Change and a red Remove once there's an image, for profile photos and business logos. `kind` is `person` (user icon when empty) or `business` (building icon), and `layout` is `default` (title and hint beside it) or `compact`. Figma: Image upload on the File upload page.
- **List rows have no side padding**, matching Figma: the container gives the inset. The `card` list is 12px at the sides and 8px at the top and bottom, and rows sit flush (gap 0).
- **New `inset` on `List` and `ListItem`** for lists whose rows can be hovered or selected, like conversations and pickers: each row gets 8px side padding (`spacing-4`) so the highlight doesn't touch the avatar.
- **New tokens for chat bubbles:** `surface/chat-sent` and `text/chat-sent` on a new `colours/slate` ramp (`100`, `200`, `800`, `900`), with light and dark values. Sent messages use them instead of brand teal.
- Figma: the Modal's Body frame and Content slot are now one **Body** slot that starts with the description; replace it or add anything. **Show content** is gone, and the **Actions** slot is now **Footer**.

## 0.2.7

### Changes

- **Primary buttons are teal again.** `button/primary` is `colours/teal/300` (`#1B7470`), with `teal/400` for hover and pressed. Dark mode uses `teal/250`, with `teal/200` for hover and pressed. Link buttons follow, since they use `button/primary` for their text.
- **New token `button/primary-label`** for the label, icons and loading spinner on Primary buttons: white in light mode, `teal/900` in dark mode. Primary buttons no longer use `text/on-brand` / `icon/on-brand`, which stay lilac for the other brand fills.
- Only buttons change. Checkboxes, radios, switches, tabs, the selected date and other brand fills keep `surface/brand-contrast` (aubergine). The Figma library has the same change.

## 0.2.6

### Changes

- **Modal: long content scrolls inside the modal.** The modal never grows past 720px (or the window, if smaller). The title, description and actions stay put; only the content area scrolls. Before, the whole modal scrolled. Figma: the Modal's Content slot has a 480px max height with vertical scrolling.

## 0.2.5

### Fixes

- **Avatar icon badge:** the icon now sits at 64% of the badge, centred, so icons without built-in padding (like a pencil) no longer touch the edge. In Figma, the Avatar's status slots are also anchored to their corner, so a smaller badge on a large avatar stays tucked in the corner.

## 0.2.4

### Changes

- **Avatar status icon badge: new `brand` option.** Plain by default (white circle, `icon/primary`). Pass `brand` to fill it with the primary colour (`surface/brand-contrast`) and an `icon/on-brand` icon, like a small primary button. The account menu's pencil uses `brand`. Figma: Avatar status, Type=Icon, Brand.

## 0.2.3

### Changes

- **Avatar status: `icon` replaces `pin` and `edit`.** One badge type for any icon: `<AvatarStatus type="icon" icon={<PencilSimple />} />`. It's a push pin when you don't pass `icon`. `type="pin"` still works but is deprecated. The `edit` type from 0.2.2 is removed: use `icon` with a pencil. Figma: Avatar status, Type=Icon with Change icon (Pin was renamed and the Edit variants were removed).

## 0.2.2

### Changes

- **Avatar status: new `edit` type.** A pencil in a white circle with a thin border, for "change photo" or "edit profile", like the account menu's avatar: `<Avatar status="edit" />`. Screen readers announce "Edit" unless you pass a `label`. Figma: Avatar status, Type=Edit.

## 0.2.1

### Changes

- **Button tokens are for buttons only.** Brand-coloured parts of other components used `button/primary` (inherited from Halo). They now use brand surface tokens with the same colours:
  - `surface/brand-contrast`: Badge (brand dot, solid brand badge), Checkbox and Radio (checked), Switch (on), Slider, Progress bar and circle, Spinner, Stepper, Tabs indicator, Carousel dot, Tree, Avatar "add" status.
  - `surface/brand-heavy-contrast`: their hover states (a touch deeper than the button hover).
  - `surface/secondary`: grey hover rows in Menu, List, Tag, Date picker, Event calendar and Accordion.
  - `text/brand`: the open Accordion title.
  - Buttons, Compact button, Social button and Link button keep the `button/*` tokens. The Figma library has the same change.

## 0.2.0

### New components

- **Image placeholder:** `ImagePlaceholder`, the default image Coachli shows when someone hasn't uploaded one (offering and event covers, product images, thumbnails). A grey background (`illustration/backdrop`) with a pattern of 24 coaching and mentorship icons (`illustration/shade`). It follows dark mode. `ratio`: `16:9` (covers), `4:3`, `1:1`, `small-pattern` and `small-logo` (the faint Coachli mark) for thumbnails under about 80px. Large ratios fill their container; small ones are 64px unless you set `width`. Pass `label` (for example "No cover image") to have screen readers announce it; otherwise it's hidden from them. Figma: Image placeholder (Ratio). Code Connect is mapped.

## 0.1.0 (Coachli)

The first Coachli release: Halo's components (as of "Add Form with built-in checks and layout helpers"), themed and adjusted to match the COACHLI DESIGN SYSTEM Figma library.

### Brand

- **Primary colour is aubergine.** `button/primary` is `#3B1240` with a lilac label (`text/on-brand` `#F3C8F4`). In dark mode it's a light purple (`#C98BD2`) with a dark label. Hover, pressed, brand surfaces, brand text, the focus ring (`#DDAFE2`) and illustration accents follow. Provisional: the colour may still change.
- **New colour ramps:** `colours/aubergine/*`, plus `colours/raspberry/*` and `colours/lilac/*` (kept as alternatives, not used yet), `colours/teal/*` (the previous brand colour) and `colours/premium/*` (the Premium gradient: teal, blue, violet).
- **Typography is Inter** for headings, body, captions and labels (`--halo-font-family-*`). `family/display` is New Spirit, for marketing only. Load Inter with `@fontsource/inter`.

### Dark mode fixes

Text and icons on coloured fills were using `text/on-brand`, which only suits the brand colour. In dark mode the X, LinkedIn and GitHub logos were nearly invisible. New tokens, with each component using the right one:

- `text/on-color`, `icon/on-color`: white in both modes. Used by **Social button** (logo and label), the **Premium** button and **Avatar** status icons.
- `text/on-status`, `icon/on-status`: white in light mode, near-black in dark mode. Used by **solid Badges** in information, success, warning and error.
- `icon/on-contrast`: white in light mode, near-black in dark mode. Used by the **Switch** knob.

### Components

- **Sidebar:** new `beforeFooter` prop, for content between the main items and the footer, like the Coach / Customer role switch. It's hidden when the sidebar is collapsed. Figma: *Show footer* (Footer slot). Report a bug and Log out go in `footer` as NavItems (Figma: *Show report a bug*, *Show log out*).

### Tooling

- Packages renamed to `@chidindu06f/coachli-react` and `@chidindu06f/coachli-tokens`, published to GitHub Packages by the *Publish packages* action.
- `pnpm tokens:merge` applies the COACHLI Figma export (`packages/tokens/coachli/export.json`) to the token files and rebuilds them.
- Code Connect points at the COACHLI library. Mappings for components the library doesn't have yet are excluded.
- Storybook uses Inter and the Coachli logo.

---

The entries below are Halo's history, from before this copy was made.

## Halo: Unreleased (at the time of the copy)

### New components

- **Form**: `Form`, `FormSection`, `FormRow` and `FormActions`. A form that checks itself: fields with a `name` show the form's errors, `required` fields are checked for you, and `validate` adds your own rules. Errors show after the first submit, focus moves to the first problem, and errors update as people fix them. `errors` shows messages from the server. `layout="horizontal"` puts labels beside fields, and they move above on phones.
- **Tree**: nested items people open and close, like folders, categories or permissions. Pick one row, or turn on `checkable` for checkboxes that cascade: checking a branch checks everything inside it, and a branch shows a dash when partly checked. Full keyboard support (arrow keys, Home, End, Enter, Space), icons per row, two sizes.
- **Tree select**: `TreeSelect` and `TreeSelectField`. A Select-style box that opens a Tree, for picking from nested options. Single, or `multiple` with checkboxes and tags in the box, with optional `search`.
- **Resizable**: `ResizablePanelGroup`, `ResizablePanel` and `ResizableHandle`. Panels people resize by dragging the line between them, side by side or stacked, and nested. Sizes are in percent with a minimum and maximum. Handles work with the arrow keys, Home and End, can show a grip, and `onLayout` reports the sizes so you can save them.
- **Result**: the outcome of something people did, like a payment going through, or why a page can't show. Success, error, warning and information show an icon in a circle; not found, no access, server error, offline and maintenance show an illustration. Takes a title, description, actions and details like a receipt, in two sizes.
- **Statistic**: a key number with its label, an optional prefix or suffix, and how it changed (a trend badge and "vs last month"). Small, Medium and Large, with a loading state. `sentiment` sets whether the change is good or bad, for numbers like churn where down is good.

### Changes

- **Fields in forms**: Combobox, the date pickers and the colour input take a `name` and submit their values with the form, like the other fields. Date pickers send YYYY-MM-DD.
- **Table extras**: `stickyHeader` with `maxHeight` keeps the header in view while rows scroll, and `stickyFirstColumn` keeps the first column in view on wide tables. `TableHeaderCell` takes a `filter` that opens from a funnel button. New `TableExpandToggle` and `TableExpandedRow` for rows that open to show details. `DataTable` wires these up: column `filters` (with an optional `onFilter`) and `expandable` with `rowExpandable`.
- **Stepper on small screens**: a horizontal Stepper now switches to the compact version by itself when it has less than 600px, like on a phone. Change the width with `compactBelow`, or pass `false` to keep it horizontal.
- **Premium button**: `variant="premium"` is a violet, purple and rose gradient for upgrades and paid features, like Upgrade to Pro or Start free trial. Use at most one per screen and never next to a Primary button. It comes in every size, with icons, icon-only and loading. In Figma it's Type=Premium.

### Tokens

- `button/premium-start`, `button/premium-middle` and `button/premium-end` set the Premium gradient (`--halo-button-premium-*`).

## 0.2.0

**Breaking:** the date range picker's `placeholder` prop is now `startPlaceholder` and `endPlaceholder`. Everything else is new or backwards compatible.

### New components

- **Time picker**: `TimePicker` and `TimePickerField`. A list of times at a set step, in 12 or 24 hours, with `min` and `max`.
- **Rating**: stars for giving a score or showing an average, with half stars and a read-only mode.
- **Carousel**: `Carousel` and `CarouselSlide`, with arrows, dots and several slides per view. It never moves on its own.
- **Charts**: `LineChart`, `AreaChart`, `BarChart` (vertical or horizontal, grouped or stacked), `PieChart` (pie or donut) and `Sparkline`. Drawn with SVG and no chart library. They fill their container, show fewer labels on small screens, have hover, tap and keyboard tooltips, and give screen readers a table of the numbers.
- **QR code**: `QRCode` draws a scannable code from any text or link, with an encoder built in (no extra package). Three sizes, all four error correction levels, an optional logo in the middle, and loading and expired states with a Refresh button. It stays dark on light in dark mode so every phone can read it. A `scanned` status shows when a phone has read the code. `color` and `bgColor` set custom colours, and `labels` changes the cover text for other languages.
- **Tour**: shows new people around a screen one step at a time. Each step points at part of the page like a Popover, with Back, Next and Skip, a "2 of 5" counter or dots, an optional image, and a spotlight that dims the rest of the page. Steps without a target sit in the middle for a welcome or wrap-up. Arrow keys move between steps, Escape skips, and `onFinish` and `onSkip` let the app remember it was seen.
- **Event calendar**: `EventCalendar` is a full-size calendar for planning. Click the title to open a calendar and jump to any date (its month name jumps to other months and years), and a switch changes the view; events over several days run as one bar, busy days show "+2 more", and `renderDay` adds your own content to each day. Under 600px wide it shows dots and lists the chosen day's events. Event colours use the Tag colours. Day and Week views show hours with timed events placed by their start and end, overlapping events side by side, an all-day row and a line at the current time; `onSlotClick` gives the time of an empty slot people click. Events can show an `avatar` before the title and a `detail` line, like the reason for an appointment, instead of the time.

### Changes

- **Top bar on phones**: with a menu button, the logo now leaves the bar too, so it only holds the menu button and the actions. Open a Drawer from the menu button with the logo at the top and the links below; the Top bar story shows how.
- **Style the parts inside any component**: every component takes `classNames` and `styles` keyed by part name, like `<Modal classNames={{ header: 'my-header' }} />` or `<Table styles={{ cell: { padding: 8 } }} />`. Your classes are added after Halo's and your styles are merged on top. Outer elements get `data-halo` with the component's name and parts get `data-part`, so you can also style them from your own CSS: `[data-halo='modal'] [data-part='header']`. Each component exports its part names as a type (like `ModalPart`). Fields with a label take `fieldClassNames` and `fieldStyles` for the label, hint and count. A new **Customising** docs page explains it all.
- **Find the code from Figma**: every component set in Figma links to its Storybook page and shows its React import in Dev Mode. Code Connect files in `packages/react/figma` are ready to publish for teams on a Figma plan that supports it (see CONTRIBUTING).

- **Button**: new `loading` prop shows a Spinner and ignores clicks while an action runs.
- **Select**: new `icon` prop for an icon at the start of the box.
- **Toast**: a soft shadow under it, so it reads as floating over the page.
- **Event calendar**: the back and forward arrows now sit either side of the title they change (‹ 12 – 18 Oct 2026 ›), and the title keeps a steady width so the arrows stay put. There is no Today button; the calendar that opens from the title marks today.
- **Calendar and DatePicker**: new month and year picker (`header="picker"` on Calendar, `calendarHeader="picker"` on DatePicker). Click the month name (plain text, no dropdown arrow) to swap the days for the twelve months, or the year for a grid of years, to jump straight to a date years away.
- **Several dates**: new `MultiDatePicker` and `MultiDatePickerField` pick separate days, like days off, and show each as a Tag in the box. Calendar has a matching `mode="multiple"`, with `maxCount` to set a limit.
- **Popovers and menus**: a menu opened inside another panel, like a Select in a date picker, no longer closes the panel when you pick from it, and Escape closes only the top one.
- **Rich text editor**: new `size="sm"` for phones and narrow panels: tighter padding and a toolbar that scrolls sideways in one row.
- **Popover**: stays on screen when it opens to the left or right of something near the top or bottom edge.
- **Tag**: new `color` prop. Pick one of seven preset colours (`blue`, `green`, `yellow`, `orange`, `red`, `pink`, `purple`) or pass any CSS colour, like `"#7C3AED"`, for colours people choose themselves. Neutral stays the default.
- **Field states**: every text, select, combobox, date, time, colour, textarea and rich text field shows a red warning icon inside the box when it has an error, next to the red border and the message. **Input** also takes a new `valid` prop that shows a green check, with no green border and no message. The error message under a field no longer has its own icon, since the box shows it.
- **Date range picker**: the box now reads "Start date – End date". **Breaking:** `placeholder` is replaced by `startPlaceholder` and `endPlaceholder`.

### Tokens

- New `icon/rating` and `icon/rating-empty` colours.
- New `chart/series-1` to `chart/series-6` and `chart/grid` colours, with dark mode values.
- New `tag/<colour>/surface` and `tag/<colour>/text` colours for blue, green, yellow, orange, red, pink and purple tags, with dark mode values.
- New `shadow/soft` colour for shadows under things that float over the page, with a darker dark mode value.

## 0.1.0

First public release.
