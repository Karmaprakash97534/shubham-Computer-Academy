# Career Computer Academy — AI environment setup

## Frontend environment variables
Angular public configuration lives in:
- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

Set `aiApiUrl` to the deployed Cloudflare Worker URL in the production environment file. This URL is public; do not put API keys here.

## Secure Gemini key
1. Create a Cloudflare Worker and deploy the code in `cloudflare-worker/`.
2. In the Worker settings, add a secret named `GEMINI_API_KEY` with your Google AI Studio key.
3. Deploy the Worker and copy its HTTPS URL.
4. Put that URL in `environment.prod.ts` as `aiApiUrl`.
5. Rebuild and redeploy the Angular site.

Never commit the Gemini key to GitHub, Angular environment files, HTML, or browser JavaScript.

## Academy configuration
Update academy name, phone numbers, address and training modes in both environment files when official details change. These are public website settings, not secrets.

The current chat UI remains in FAQ/fallback mode until its component is connected to the Worker endpoint.
