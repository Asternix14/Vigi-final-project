# Vigi streamer site

One-page, vigilante-themed site for streamer Vigi. Content comes from https://vigiloot.com.
Plain HTML, CSS and vanilla JS, no build step: open `index.html` in a browser.

## Sections
Hero (glitch title, cursor spotlight, spinning emblem) · ticker · Stream (small Twitch preview, loads on click) · Loot (merch) · The File (bio dossier) · Squad (4 membership tiers) · Socials (9 links) · Support · footer.

## Phones
The Stream and The File sections are hidden on phones (640px and under) to keep scrolling short. The hero button links straight to Twitch instead.

## Animations
Desktop cursor spotlight that reveals the part of the logo it passes over, scroll progress bar, scroll reveals, diagonal mobile menu wipe, button shine, card hovers.
Visitors with "reduce motion" turned on get a static page.

## Holiday mode
The snowflake button in the top-right corner turns on snow, string lights, Santa hats, candy-cane stripes and snow-capped cards. It is off by default and remembers the visitor's choice.

## Before launch (PLACEHOLDER)
- Vigi's real bio in the About section.
- Tier names (Sidekick, Partner in Crime, Vigilante, Inner Circle) are suggestions; the shop only says Tier 1 to 4.
- Product cards use lettered placeholders; swap in real product photos (`assets/product-*.webp`).
- Logo is Vigi's own (assets/logo.png); the blue theme colors are taken from it.
- The Twitch embed only plays on the live domain (Twitch requires the `parent` domain); the script fills it in automatically.

## Re-skin for the next streamer
Change the tokens at the top of `style.css`, the links, and the copy.
