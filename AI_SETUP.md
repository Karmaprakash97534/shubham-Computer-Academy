# AI Support Setup — Career Computer Academy

The public website is hosted on GitHub Pages. Its production Angular configuration calls the Vercel serverless endpoint:

`https://shubham-computer-academy.vercel.app/api/chat`

## 1. Configure the Vercel project

1. Sign in to Vercel with the GitHub account that owns this repository.
2. Import `Karmaprakash97534/shubham-Computer-Academy`.
3. Keep the project root at the repository root so Vercel can discover `api/chat.js`.
4. In Project Settings → Environment Variables, add the following variables. Select **Production** (and Preview too if you use preview deployments).

| Name | Value |
| --- | --- |
| `GEMINI_API_KEY` | Your private Gemini API key from Google AI Studio |
| `OPENAI_API_KEY` | Your private OpenAI API key |

5. Save the variables and redeploy the Vercel project. Environment-variable changes do not update an existing deployment until it is redeployed.

Do not paste either key into Angular files, GitHub source code, public build variables, screenshots, or chat messages.

## 2. Check the endpoint

The endpoint is `https://shubham-computer-academy.vercel.app/api/chat`.

The browser sends a POST request with JSON shaped like:

```json
{ "message": "What courses are available?", "provider": "gemini" }
```

Choose `gemini` or `openai` in the website's AI Support panel. A successful response contains an `answer` field.

A GET request is not a chatbot test; the endpoint accepts POST and OPTIONS only. Test from the deployed website after setting the keys.

## 3. Local development

The development configuration in `src/environments/environment.ts` leaves `aiApiUrl` empty. In that case, the website uses its built-in guided FAQ responses. Production uses the Vercel URL in `src/environments/environment.prod.ts`.

## 4. Troubleshooting

- **503 / provider not configured:** Add the matching environment variable in Vercel and redeploy.
- **502 / provider temporarily unavailable:** Check the provider key, API access, quota and billing in the provider dashboard; then inspect Vercel Function logs.
- **CORS error:** Confirm the site is opened from the allowed GitHub Pages origin and that the API is deployed to the configured Vercel domain.
- **404:** Confirm the Vercel project is connected to this repository, its root directory is the repository root, and `api/chat.js` is included in the deployment.

## Security and production readiness

- API keys are read only on the server and must never be exposed in frontend code.
- The endpoint validates the HTTP method and message length, restricts browser origins, applies a 25-second upstream timeout and returns generic provider errors.
- CORS is not authentication and does not stop direct scripted requests. Add Vercel Firewall/rate-limit or another server-side abuse-control layer and monitor provider usage before promoting the public chatbot widely.
- The assistant must not invent fees, batch schedules, course durations, official syllabus, placements, accreditation or student results.
