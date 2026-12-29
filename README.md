# Homaro Robotics — website

Marketing site for Homaro Robotics (find why your robot failed). Next.js 16 App Router, TypeScript, Tailwind v4.

Requires Node.js 20.9+. Install with `npm install`.

## Run

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Structure

```
src/
  app/          page.tsx (/), layout, waitlist server action, social image, globals.css
  components/   header, footer, waitlist pop-up, icons, product examples
  content/      shared constants
public/brand/   logo files
docs/           waitlist sheet setup
```

Design rules and scope: see CLAUDE.md.
