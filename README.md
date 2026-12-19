# Vacation Rental App

A full-stack web application for renting vacation cottages, with separate roles for tourists, cottage owners and an administrator.

Built as the project for the *Internet Application Programming* course (Programiranje internet aplikacija) at the School of Electrical Engineering, University of Belgrade. The user interface is in Serbian.

## Features

**Visitors**
- Browse cottages, search and sort by different fields
- Register as a tourist or owner, with form validation (password rules, email, credit card number and card type detection)

**Tourists**
- View cottage details and make reservations
- Track reservations: active, waiting for approval, and rejected (with the owner's reason)
- Edit profile, profile picture and password

**Owners**
- Add and edit cottages, including seasonal prices and photo galleries
- Approve or reject reservation requests with a comment

**Administrator**
- Approve or reject registration requests
- Edit, block and unblock users

## Tech stack

- **Frontend:** Angular 18, TypeScript, Bootstrap
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB with Mongoose

## Running locally

Requirements: Node.js and a local MongoDB instance (the backend connects to `mongodb://127.0.0.1:27017/piavikendice`).

```bash
# Backend (http://localhost:4000)
cd backend
npm install
npm run build
npm start

# Frontend (http://localhost:4200)
cd frontend
npm install
npx ng serve
```

## Known limitations

This was a course project, and a few things would be done differently in production:

- Passwords are encrypted on the client with AES and a shared key. A real application should hash passwords on the server (for example with bcrypt) and never send them back to the client.
- There is no token-based authentication, so the API endpoints are not protected.
- Uploaded images are stored on the local file system.
