# Gemini AI Support Setup

The GitHub Pages site remains the public frontend. The `api/chat.js` serverless function must be deployed on Vercel as the secure Gemini proxy.

## 1. Deploy the backend

1. Sign in to Vercel with the GitHub account that owns this repository.
2. Import `Karmaprakash97534/shubham-Computer-Academy` as a new Vercel project.
3. Keep the project root at the repository root. Use the existing `vercel.json` build settings.
4. Add the environment variable `GEMINI_API_KEY` in Vercel Project Settings → Environment Variables. Paste the key created in Google AI Studio there only. Never commit the key or put it in a `VITE_*` variable.
5. Deploy. The serverless endpoint will be `https://YOUR-VERCEL-DOMAIN/api/chat`.

## 2. Connect GitHub Pages to the backend

1. In this repository, open Settings → Secrets and variables → Actions → New repository secret.
2. Name the secret `VITE_AI_API_URL`.
3. Set its value to the Vercel project origin only, for example `https://your-project.vercel.app` (do not add `/api/chat`).
4. Re-run the GitHub Pages deployment workflow or push a new commit.

The deployment workflow reads this secret at build time. If it is absent, the website continues to use the built-in guided FAQ answers.

## 3. Create a Gemini key

Create a Gemini API key in Google AI Studio: https://aistudio.google.com/app/apikey

The backend currently uses the Gemini 2.5 Flash `generateContent` endpoint. Check current Google AI Studio availability, quotas and billing terms for your account before production use.

## Security notes

- The Gemini key is read only from the server-side `GEMINI_API_KEY` environment variable.
- The browser sends questions to the Vercel endpoint; it never receives the Gemini key.
- The endpoint limits message length and chat history and returns generic upstream errors.
- Review Vercel usage limits and add rate limiting/abuse protection before promoting the chatbot widely.
- The assistant is instructed not to invent fees, schedules, duration, official syllabus, placements or accreditation.
