# Ashish Parmar · Developer Portfolio

Personal portfolio built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Update content

| What | Where |
| --- | --- |
| All text (profile, skills, experience, projects, awards, education, contact) | `src/data/portfolio.ts` |
| Profile photo | `public/images/profile.jpg` (path set by `profile.photo`) |
| Downloadable resume | `public/resume.pdf` |
| Page title, description, social preview | `index.html` |
| Favicon | `public/favicon.svg` |
| Colours, fonts, card and button styles | `src/index.css` |

If the photo file is missing, the hero shows an "AP" placeholder automatically.

## Deploy for free

### Netlify

1. Push this folder to a GitHub repository.
2. In Netlify choose **Add new site → Import an existing project** and pick the repo.
3. Netlify reads `netlify.toml`, so the build command (`npm run build`) and publish folder (`dist`) are filled in. Click **Deploy**.

Alternatively, run `npm run build` and drag the `dist` folder onto https://app.netlify.com/drop.

### Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project** and import the repo.
3. Vercel detects Vite from `vercel.json`. Click **Deploy**.

After deploying, you can set the `og:image` meta tag in `index.html` to the full URL of your photo, for example `https://your-site.netlify.app/images/profile.jpg`, so link previews show your picture.
