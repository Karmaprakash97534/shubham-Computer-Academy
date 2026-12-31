# Career Computer Academy

A responsive, job-oriented computer education website built with **Angular 19**.

## Features

- Course catalogue with live search and category filters
- Online and classroom training information
- Responsive mobile-friendly layout
- WhatsApp admission enquiries
- Guided FAQ assistant with optional Gemini-powered AI support
- GitHub Actions deployment to GitHub Pages
- Vercel deployment configuration for the Angular app and secure chat API

## Run locally

```bash
npm install
npm start
```

## Production build

```bash
npm run build
```

Angular outputs the browser build to `dist/browser`.

## Deploy

### GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the Angular app with the project-site base path and deploys it to GitHub Pages.

Expected URL: https://karmaprakash97534.github.io/shubham-Computer-Academy/

In repository Settings → Pages, ensure the source is set to **GitHub Actions**.

### Vercel

The root `vercel.json` configures the Angular production build and publishes `dist/browser`. The build overrides the GitHub Pages base path to `/` for the Vercel domain. The `api/chat.js` serverless function provides the Gemini proxy.

See [AI_SETUP.md](AI_SETUP.md) for the required Vercel environment variable and GitHub Actions secret setup. Never place the Gemini API key in frontend files or GitHub commits.

## Academy information

- Brand: Career Computer Academy
- Training: Online and Classroom
- Phone: 79990 61439 / 91721 52822
- Address: Chhatrachhaya Colony, near Narayandas School, Pithampur, Dhar, Madhya Pradesh

Course fees, durations, official syllabus and batch schedules must be confirmed directly with the academy before publication.
