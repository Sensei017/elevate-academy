# Elevate Academy — Premium refinement

A responsive Next.js App Router landing page concept for an Indian coaching institute.

## Brand palette
- Silver: `#DDE3E8`
- Deep plum: `#3A0F34`
- Amber: `#EAAA00`

## Included
- CSS-built dimensional graduation cap, orbital rings, metallic platform and glass-style learning panels.
- Responsive navigation and mobile menu.
- IIT JEE, NEET and Foundation programme cards.
- Learning approach section and accessible FAQ accordions.
- Enquiry form that prepares a WhatsApp message.
- Refined hover, focus and reduced-motion states.
- SEO metadata and mobile viewport settings.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
```

On Windows PowerShell, create the local environment file:

```powershell
Copy-Item .env.example .env.local
```

Edit `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the academy's WhatsApp number in international format, digits only (example: `919876543210`). Then run:

```bash
npm run dev
```

Open http://localhost:3000. If port 3000 is already in use, Next.js will show the alternate local URL in the terminal.

## Quality checks

```bash
npm run typecheck
npm run build
```

## Before publishing
- Replace the demo programme details and copy with confirmed academy information.
- Add a real contact email and WhatsApp number.
- Use a real domain when one is available.
- The enquiry form opens WhatsApp; it does not store submissions in a database.
- Keep `.env.local` private and do not commit it to Git.


## Visual refinement (December 2026)
- Adjusted desktop hero column proportions and headline sizing to reduce awkward wrapping.
- Refined the CSS graduation-cap crown with a more elliptical rim and metallic shading.
- Repositioned floating information panels to give the central cap more breathing room.
- Kept the brand palette: #DDE3E8, #3A0F34, #EAAA00.
