# Career Computer Academy

A responsive, job-oriented computer education website built with **Angular 19**.

## Features

- Course catalogue with live search and category filters
- Online and classroom training information
- Responsive mobile-friendly layout
- WhatsApp admission enquiries
- Built-in guided FAQ assistant plus Gemini/OpenAI support through a Vercel serverless API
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

The root `vercel.json` configures the Angular production build and publishes `dist/browser`. The `api/chat.js` serverless function supports Gemini and OpenAI. The production frontend points to the configured Vercel API URL.

See [AI_SETUP.md](AI_SETUP.md) for the required `GEMINI_API_KEY` and `OPENAI_API_KEY` Vercel environment variables and redeployment steps. No provider key belongs in frontend files or GitHub commits. The AI service is not confirmed live until the Vercel variables are configured and both providers are tested.

## Academy information

- Brand: Career Computer Academy
- Training: Online and Classroom
- Phone: 79990 61439 / 91721 52822
- Address: Chhatrachhaya Colony, near Narayandas School, Pithampur, Dhar, Madhya Pradesh

Course fees, durations, official syllabus and batch schedules must be confirmed directly with the academy before publication.
