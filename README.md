# CapeTown

CapeTown is split into a static frontend hosted on Firebase Hosting and a Node.js/Express backend on Render. MongoDB Atlas remains the backend database.

## Firebase Hosting frontend

Firebase project: `capetown-k-hotel`

- GitHub repository: `mugisha-kevin-250/capetown`
- Branch: `main`
- Public directory: repository root (`.`)
- Build command: none (the frontend is static HTML/CSS/JavaScript)
- Firebase Hosting config: `firebase.json`
- Firebase project alias: `.firebaserc`

The Hosting ignore list excludes backend source, package files, local data, and documentation from the public deployment. The frontend pages continue to call the Render API directly at `https://capetown.onrender.com/api`.

From the repository root in Windows CMD:

```cmd
npm install -g firebase-tools
firebase login
firebase use capetown-k-hotel
firebase deploy --only hosting
```

If Firebase asks you to initialize Hosting, select the existing project `capetown-k-hotel`, use `.` as the public directory, and answer **No** to configuring as a single-page app. Keep the checked-in `firebase.json` and `.firebaserc` files.

## Render backend

Keep the Render service separate:

- Repository: `mugisha-kevin-250/capetown`
- Branch: `main`
- Build command: `npm install`
- Start command: `node server.js`

Required Render environment variables:

- `NODE_ENV=production`
- `MONGODB_URI`: the dedicated CapeTown MongoDB Atlas connection string
- `JWT_SECRET`: a long, random secret
- `FRONTEND_URL=https://capetown-k-hotel.web.app`

Optional email configuration can remain on Render: `MAILJET_API_KEY`, `MAILJET_API_SECRET`, `MAILJET_FROM_EMAIL`, and `MAILJET_FROM_NAME`.

The backend CORS allowlist includes the Firebase Hosting domains `https://capetown-k-hotel.web.app` and `https://capetown-k-hotel.firebaseapp.com`. Do not put MongoDB credentials, JWT secrets, or email API credentials in Firebase Hosting frontend files.

## Verify after deployment

1. Open `https://capetown-k-hotel.web.app`.
2. Test the public API at `https://capetown.onrender.com/api/menu/categories`.
3. Confirm browser Network requests from the Firebase site go to `https://capetown.onrender.com/api/...` and do not fail with CORS errors.
4. Confirm Render has the CapeTown Atlas URI and is connected before testing authenticated admin operations.
