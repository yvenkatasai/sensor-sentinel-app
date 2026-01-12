Deployment checklist
====================

1) Environment variables

- Set `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID` in your hosting provider (Netlify, Vercel, Firebase Hosting, etc.).
- You can copy `.env.example` as a template for local builds.

2) Firestore rules (quick test)

For quick testing you can temporarily allow read access to `sensor_data`:

```
service cloud.firestore {
  match /databases/{database}/documents {
    match /sensor_data/{doc} {
      allow read: if true;
    }
  }
}
```

Tighten these rules for production.

3) Build & deploy

Local build:

```bash
npm install
npm run build
```

Deploy notes:
- Firebase Hosting: set env in CI, then `firebase deploy --only hosting`.
- Vercel: set env vars in project Settings → Environment Variables and deploy.
- Netlify: set env vars in Site settings → Build & deploy → Environment.

4) Troubleshooting

- Open browser devtools on the public site and check the console for errors about missing env vars or Firebase initialization.
- If you see `Failed to initialize Firebase` or `Firebase config missing` that means required Vite vars were not provided at build-time.
- If you see permission errors from Firestore, check rules and authentication.

Netlify & Vercel notes
----------------------

- Netlify: Add the Vite env vars (`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`, optional `VITE_RECAPTCHA_SITE_KEY`) under Site settings → Build & deploy → Environment.
  Use `npm run build` as the build command and `dist` as the publish directory.

- Vercel: In the Project Settings → Environment Variables add the same `VITE_...` variables. Vercel will inject env vars at build-time. Configure the Build Command as `npm run build` and the Output Directory as `dist`.

App Check on these platforms
- If you enable App Check with reCAPTCHA v3, ensure `VITE_RECAPTCHA_SITE_KEY` is set in the build environment. You may also prefer server-side App Check token minting for advanced setups.

