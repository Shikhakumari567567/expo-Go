# WebAgency Pro

A full-stack Android agency app starter built with Expo React Native, Express, MongoDB and JWT.

## Requirements
- Node.js 20+
- MongoDB Atlas connection string (or local MongoDB)
- Expo Go on Android for local testing

## Backend setup
```bash
cd backend
cp .env.example .env
# Edit .env and add MONGODB_URI and a long JWT_SECRET
npm install
npm run dev
```
Health endpoint: `http://localhost:5000/api/health`

## Mobile setup
```bash
cd mobile
npm install
```
Edit `src/constants/config.js` and set API_URL:
- Android emulator: `http://10.0.2.2:5000/api`
- Physical Android phone: `http://YOUR_LAPTOP_LAN_IP:5000/api`
Then:
```bash
npx expo start
```
Scan the QR code using Expo Go. Phone and laptop should be on the same Wi-Fi.

## First admin/developer accounts
Public registration always creates a `customer`. This is intentional.
Create the first admin manually in MongoDB only after registering, by changing that user's `role` to `admin` in a trusted database console. Never expose a public API that lets users choose their own role.
You can similarly assign `developer` to a trusted account.

## Important starter limitations
- Chat endpoints persist messages; real-time Socket.IO delivery is a next implementation step.
- Forgot-password screen is a UI placeholder; production password reset requires email verification and a secure one-time token.
- Cloudinary config is included as a starting point; upload endpoint and credentials must be configured before file uploads.
- Add rate limiting, request validation, audit logs, tests, HTTPS and production secrets before public deployment.
