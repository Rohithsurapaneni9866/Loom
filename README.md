# Loom

Loom is a school communication portal for administrators, teachers, parents, and students. It combines role-specific dashboards with school records such as timetables and fee information.

## Technology

- Frontend: React, Vite, and Tailwind CSS
- Backend: Node.js, Express, and MongoDB (Mongoose)

## Run locally

### Requirements

- Node.js and npm
- MongoDB, running locally or available through a MongoDB connection URI

### Backend

Create `backend/.env`:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/loom
JWT_SECRET=replace-with-a-long-random-secret
EMAIL_USER=
EMAIL_PASS=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
```

Email and Twilio settings are only needed for the corresponding notification features. Keep real credentials private and never commit `.env` files.

Install dependencies and start the API:

```sh
cd backend
npm install
npm start
```

The API listens on `http://localhost:5001` with the configuration above.

### Frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5001
```

In another terminal, install dependencies and start Vite:

```sh
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Project structure

```text
backend/   Express API, authentication, routes, and MongoDB models
frontend/  React application and role-based dashboards
```

## Build and lint the frontend

```sh
cd frontend
npm run build
npm run lint
```
