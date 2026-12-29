# स्मिता × निलेश — विवाह निमंत्रण

## चालवणे (Node.js 20.9+)
    npm install
    npm run dev        # http://localhost:3000
    npm run typecheck
    npm run build      # static site -> out/
    npm run preview    # out/ स्थानिकरीत्या पाहा

## Photos (same file name ने बदला)
| File | वापर |
|---|---|
| public/images/bride-smita.jpg | वधू प्रोफाइल (portrait) |
| public/images/groom-nilesh.jpg | वर प्रोफाइल (portrait) |
| public/images/couple-hero.jpg | मुख्य hero फोटो |
| public/images/gallery/photo-1..6.jpg | गॅलरी (captions/size: src/data/wedding.ts) |
| public/images/ganpati-bappa.png | आमंत्रण cover + footer (square) |
| public/images/bg-soft.jpg | धूसर पार्श्वफोटो |
| public/images/og.jpg | WhatsApp link preview |

## मजकूर
सर्व नावे, तारखा, पत्ता आणि फोन: `src/data/wedding.ts`.
तारीख/वेळ बदलल्यास `public/calendar/*.ics` आणि `src/app/layout.tsx` सुद्धा बदला.

## Vercel
1. Project GitHub वर push करा.
2. vercel.com → Add New → Project → repo निवडा → Deploy (सेटिंग बदलायची गरज नाही).
3. किंवा CLI: `npx vercel --prod`.
Custom domain असल्यास env `NEXT_PUBLIC_SITE_URL=https://your-domain` सेट करून पुन्हा deploy करा.
