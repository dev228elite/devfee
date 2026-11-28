# DEVFEE — The Developer Always Gets Paid

Landing page for **$DEVFEE**, a tech memecoin parody.
Built with React, Vite and TypeScript. No backend, no API keys, no accounts needed.

## Run it on your computer

1. Install **Node.js** (the "LTS" version) from https://nodejs.org. This is a one-time setup.
2. Unzip this folder and open a terminal inside it.
   - Mac: right-click the folder in Finder → "New Terminal at Folder"
   - Windows: open the folder, click the address bar, type `cmd`, press Enter
3. Run these two commands:

```
npm install
npm run dev
```

4. Open the link it prints (usually http://localhost:5173) in your browser.

Press `Ctrl + C` in the terminal to stop it.

## Add your real links and contract address

Open **`src/config.ts`** in any text editor and paste your values between the quotes:

```ts
contractAddress: '',          // your Pump.fun contract address
links: {
  x: '',                      // e.g. https://x.com/yourhandle
  telegram: '',               // e.g. https://t.me/yourgroup
},
```

Save the file. The site updates automatically. Empty values keep the
"Coming soon" and "Contract address will be announced." placeholders.

## Put it online

```
npm run build
```

This creates a `dist` folder. Drag that folder onto a free static host such
as Netlify Drop (https://app.netlify.com/drop), or deploy the project to Vercel or Cloudflare Pages.

## Where things live

| File | What it is |
| --- | --- |
| `src/config.ts` | Links and contract address (the only file you need to edit) |
| `src/components/Hero.tsx` | Headline, buttons, ticker copy |
| `src/components/Terminal.tsx` | Terminal commands and their responses |
| `src/components/FeeSimulator.tsx` | Fictional fee calculator |
| `src/components/Mascot.tsx` | Pixel-art robot (drawn in code) |
| `src/styles.css` | Colors, fonts, layout, animations |

## Disclaimer

DEVFEE is a meme project for entertainment. The terminal and fee simulator are
fictional and do not connect to any wallet, blockchain, or service.
