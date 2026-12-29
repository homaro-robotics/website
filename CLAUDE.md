@AGENTS.md

# Design rules (from owner, apply to every UI change)

1. No filler badges.
2. No redundant labels.
3. Don't make random words italic.
4. Mono only where needed (data, IDs, timestamps, code).
5. Show the actual product, using simulations and visualizations.
6. Enlarge the main feature.
7. Group with spacing.
8. Make headlines specific.
9. Emphasize the CTA.
10. Keep icons consistent (one set, one stroke weight, one size scale).
11. Add an accent color.
12. Inner radius = outer radius - padding.
13. Improve text contrast.
14. Wrap headlines properly (`text-wrap: balance`).
15. Align by eye, not just pixels (optical alignment).
16. Tabular numbers (`tabular-nums`) for any figures.
17. Add loading states.
18. Animate useful feedback only.
19. No purple gradients.
20. No gradient text.
21. Lose the glow (no glow effects).
22. No glossy blobs.
23. No pill/eyebrow chip above headlines.
24. No hype words.
25. Don't center everything; default to left-aligned.
26. One main button per view.
27. 4-point spacing grid.
28. Not every corner a pill; vary radius by role.
29. No tiny all-caps text.
30. One bright moment per page.

# Brand

Lowercase "homaro" wordmark only (`public/brand/`), coral o's. Don't retype the logo. Tokens live in `src/app/globals.css`: navy #0E1A3A, coral #FF7A66, off-white #F4F6FB, muted #A9B4CF; status pass #5FD39A, fail #FF7A66, memory #F5C55B. Manrope for text, JetBrains Mono for terminal and data. Dark site with faint grid.

# Positioning

Helping robotics teams find why their robot failed, fix it, and not hit it twice. First users: robotics engineers who change robot policies and programs.

# Site scope

One page (`/`); `/how-it-works` redirects to it. Primary action is "Join waitlist" (email saved to a Google Sheet, see `docs/waitlist-sheet.md`); secondary is "Send us a failed run" (mailto). No booking link.
Public copy must not include internal information: tech stack, customer profiles, pricing, partner plans, competitor notes.

# Copy

Plain words, short sentences, no em dashes, no invented customers or results. Say "likely cause". Unbuilt features say "we're building". Don't mention live recovery, robot control or dead-end warnings.

# Color usage

Navy is the background, off-white the text. Coral is for the primary button, fail status and the logo's o's only.

# References

- Style library: https://styles.refero.design/ (DESIGN.md per brand). Relevant: teenage engineering, Linear, Vercel, Depot, Dovetail, Moving Parts. Use for structure ideas, not to copy a brand.
