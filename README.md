# Vigi (SG_Vigilante) streamer site

One-page, vigilante-themed site for streamer Vigi. Content comes from https://vigiloot.com.
Plain HTML, CSS and vanilla JS, no build step: open `index.html` in a browser.

## Sections
Hero (glitch title, cursor spotlight, spinning emblem) · ticker · Stream (Twitch player loads on click) · The File (bio dossier) · Loot (merch) · Squad (4 membership tiers) · Socials (9 links) · Support · footer.

## Animations
Intro flash, scroll progress bar, scroll reveals, diagonal mobile menu wipe, button shine, card hovers.
Visitors with "reduce motion" turned on get a static page.

## Before launch (PLACEHOLDER)
- Vigi's real bio in the About section.
- Tier names (Sidekick, Partner in Crime, Vigilante, Inner Circle) are suggestions; the shop only says Tier 1 to 4.
- Product cards use lettered placeholders; swap in real product photos (`assets/product-*.webp`).
- Logo and colors (red #e3263b on near-black) are a theme guess, not her official brand.
- The Twitch embed only plays on the live domain (Twitch requires the `parent` domain); the script fills it in automatically.

## Re-skin for the next streamer
Change the tokens at the top of `style.css`, the links, and the copy.
