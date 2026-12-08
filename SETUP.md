# Ola Live MVP — Setup

This is a starter web app (React + Vite + Firebase Auth/Firestore). It is a development MVP, not a production-ready video-chat or payments service.

## 1. Requirements
- Node.js 20 or newer
- A new Firebase project
- A Firebase Web App config

## 2. Firebase setup
1. Open https://console.firebase.google.com/ and create a project named `ola-live`.
2. Add a Web App and copy its Firebase config.
3. In Authentication → Sign-in method, enable Email/Password.
4. Create Firestore Database in production mode.
5. Copy `.env.example` to `.env` and fill in the Firebase values.
6. Publish `firestore.rules` in Firestore → Rules.

## 3. Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite. To create a production build:
```bash
npm run build
```
The output is in `dist/`.

## 4. Current MVP scope
- Email/password registration and login
- 18+ confirmation checkbox (self-declaration only; not age verification)
- Basic profile document
- Demo wallet with free sample coins
- Demo gift spends sample coins
- Responsive PWA shell

## 5. Not yet enabled — do not advertise as live
- Random matching and real WebRTC calls
- Live streaming / broadcast
- Paid coin recharge, payment gateway, refunds and creator payouts
- Government-grade age/KYC verification
- Admin moderation dashboard, report review workflow and audit logs
- TURN server, abuse detection and operational monitoring

## 6. Before public launch
- Add verified age assurance and legal review for India.
- Add consent flow before camera/microphone access.
- Implement server-authoritative wallet transactions using Cloud Functions or a trusted backend. Never let the browser edit coin balances.
- Integrate a compliant payment provider only after its approval for the business model.
- Add creator KYC, payout checks, tax/accounting and refund handling.
- Add report/block tools, moderation staffing, evidence retention rules and grievance contact.
- Add a real streaming provider and TURN infrastructure; test on mobile networks.
- Publish Terms, Privacy Policy, Community Guidelines and Grievance/Contact details.
- Conduct security testing before collecting money or opening registration publicly.

## Budget note
₹5,000 is suitable for a small prototype and initial testing, not a secure production deployment with video infrastructure, moderation, payments and legal/compliance costs.

## 7. Deploy under `/olalive/` (without showing Digi Point branding)
This project is configured with Vite base path `/olalive/` and React Router basename `/olalive`.
1. Run `npm run build`.
2. Upload the **contents** of the generated `dist/` folder into Hostinger's `public_html/olalive/` folder (create `olalive` if needed).
3. Ensure the app's fallback routing serves `index.html` for routes under `/olalive/`. The included `.htaccess` below can be placed in `public_html/olalive/`.
4. Open `https://digipointportal.in/olalive/`. The app UI contains only Ola Live branding; the domain itself remains `digipointportal.in`.

Example `.htaccess` for Apache:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /olalive/
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /olalive/index.html [L]
</IfModule>
```
