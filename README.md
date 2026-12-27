# ADETOLA

```bash
npm install
npm run images:download   # once: saves the Stitch sample images locally
npm run dev               # http://localhost:3000
```

## Replacing sample content

Everything shown is **sample copy from the Stitch designs**, not fact. Edit:

| File | Controls |
| --- | --- |
| `src/content/site.ts` | Links (CV, GitHub, email) and the "sample content" tag |
| `src/content/home.ts` | Homepage copy and door cards |
| `src/content/workshop.ts` | Bio, stack, projects, experience |
| `src/content/writing.ts` | Masthead, articles, archive |
| `src/content/girlhood/` | Books, watchlist, music, diary and photos |
| `src/content/kitchen.ts` | Food photos, captions, recipes |
| `src/content/images.ts` | Image paths |

Links to example or placeholder addresses are deliberately not clickable until replaced.

## Still to do
- Miscellany design.
- Recommendation email delivery: `src/lib/recommendations.ts`. Until then the form says nothing was sent.
