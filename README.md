# Francis B M — Portfolio

Static React + Tailwind portfolio (no backend). Project copy is drawn from the PROJECT-PORTFOLIO-REPORT (CAZA, MaddParts, The Land App, AceOne CMS clients).

## Run locally

```bash
cd portfolio
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Edit copy in `src/data/content.ts`.

## Contact form → Google Form

Messages POST to a Google Form owned by **francishiworth@gmail.com**.

1. Sign in as that account → [Google Forms](https://forms.google.com) → blank form titled **Portfolio contact**.
2. Add four questions: **Name**, **Email**, **Subject**, **Message**.
3. Responses → ⋮ → **Get email notifications for new responses**.
4. Copy the form link, open it, View Source, find `entry.XXXXXXXXX` for each field.
5. Paste the `/formResponse` URL and entry IDs into `src/data/googleForm.ts`.
