# Lead Extractor website

The download page for the Lead Extractor Windows app. Next.js, one static page, no database.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Publish a new version of the app

Copy `Lead-Extractor-Setup.exe` and `version.json` from the app's `dist` folder into `public/download`, then deploy. Always
replace both: installed apps read `version.json` to tell people about the new version. The size and checksum on the page
are read from the installer during the build. GitHub refuses files over 100 MB and shows a warning above 50 MB.

## Where things are

| Path | Contents |
|---|---|
| `app/page.tsx` | All text and sections |
| `app/globals.css` | Colours and layout |
| `app/shots` | App screenshots. The businesses in them are made up. |
| `app/opengraph-image.png` | Picture shown when the link is shared |

Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) when hosting outside Vercel, so shared links show the picture.
