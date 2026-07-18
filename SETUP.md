# Setup notes for this portfolio

## Run locally
```
npm install
npm run dev
```

## Build for production
```
npm run build
npm run preview
```

## 1. Contact form (real submissions)
The form posts to Formspree so messages actually reach your inbox.
1. Go to https://formspree.io and sign up free.
2. Create a new form, verify your email.
3. Copy the endpoint it gives you (looks like `https://formspree.io/f/xxxxabcd`).
4. Copy `.env.example` to `.env` and paste it in:
   ```
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxabcd
   ```
5. Redeploy. Until this is set, submitting the form just opens the visitor's
   email app addressed to you (still works, just not automatic).

## 2. Resume
Add your resume PDF at `public/resume.pdf` (exact filename). The "Resume"
button in the nav, hero, and contact section already link to `/resume.pdf`.

## 3. CodeChef username
I set `CODECHEF_USERNAME = "triptig"` in `src/components/Portfolio.tsx`
based on your Codolio handle — double check this matches your actual
CodeChef username and update it there if not, otherwise the stats card
won't load (it'll just quietly hide itself).

## 4. Deploy
Easiest options: Vercel or Netlify, both auto-detect this TanStack Start
project. Push this folder to a GitHub repo and import it on either
platform, or run `npx vercel` / `npx netlify deploy` from this folder.
