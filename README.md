# CHAINWORD

Two words. One missing link.

Find the word that pairs with both endpoints — `KEY ? BOOK` → `NOTE` — then keep the chain going for six links. Fifteen curated chains, alternate valid answers, hints, reveals, a streak multiplier, keyboard controls, and a personal best saved locally.

## Play

Open **`chainword.html`**. It is fully self-contained: CSS, JavaScript, and both typefaces are embedded, so it runs offline in any modern browser.

To serve it instead:

```powershell
npx serve .
```

## The source version

- `index.html` — markup
- `styles.css` — design and responsive layout
- `game.js` — game engine, chains, scoring, sound
- `fonts.css` — embedded Fraunces and DM Mono

No framework, build step, or external runtime assets.

## Scoring

- Clean link: **100 × current multiplier**, then the multiplier rises.
- Hint: scores **50**, resets the multiplier, counts as an assist.
- Reveal: scores **0**, resets the multiplier, counts as an assist.
- Wrong guess: resets the multiplier.
- Perfect chain: **2,100 points**.
