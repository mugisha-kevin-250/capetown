# CapeTown

CapeTown is split into a static Cloudflare Pages frontend and a Node.js/Express backend on Render. MongoDB Atlas remains the backend database.

## Cloudflare Pages frontend

Connect `mugisha-kevin-250/capetown` to Cloudflare Pages using the `main` branch.

- Framework preset: **None**
- Build command: leave empty (no build is required)
- Build output directory: `.`
- Deploy command, if your Cloudflare deployment screen asks for one: `npm run deploy:pages`

The Pages deploy command is `wrangler pages deploy . --project-name=capetown`. Do **not** use `npx wrangler deploy`: that command deploys a Worker script, not this static Pages site.

The frontend calls the production API at `https://capetown.onrender.com/api`. The frontend HTML files intentionally keep this backend URL so browser requests go to Render rather than to the Pages origin.

## Render backend

Keep the Render service as a separate Node web service:

- Repository: `mugisha-kevin-250/capetown`
- Branch: `main`
- Build command: `npm install`
- Start command: `node server.js`

Required Render environment variables:

- `NODE_ENV=production`
- `MONGODB_URI`: the dedicated CapeTown MongoDB Atlas connection string (do not use the Avera database)
- `JWT_SECRET`: a long, random secret
- `FRONTEND_URL=https://capetown.pages.dev`

Optional email configuration can remain in Render: `MAILJET_API_KEY`, `MAILJET_API_SECRET`, `MAILJET_FROM_EMAIL`, and `MAILJET_FROM_NAME`.

The backend CORS allowlist already supports Cloudflare Pages domains. Never put MongoDB credentials, JWT secrets, or email API credentials in Cloudflare Pages frontend variables or browser code.

## Verify after deployment

1. Open `https://capetown.pages.dev`.
2. Open `https://capetown.onrender.com/healthz` (if the backend health route is enabled) or test a public API endpoint such as `/api/menu/categories`.
3. Confirm browser Network requests from Pages go to `https://capetown.onrender.com/api/...` and do not fail with CORS errors.
4. Confirm the Render service has the CapeTown Atlas URI and is connected before testing authenticated admin operations.
