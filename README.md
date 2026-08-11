# UploadToDrive - DOWN (Angular + Node Starter)

This repository contains a starter fullstack application: an Angular frontend and a minimal Node/Express backend. It implements a clean, minimal, responsive UI with dark/light themes and three main pages: Home, Download, and Dashboard. The server provides dummy data so the UI can be tried immediately.

Quick start (develop):

1. Install dependencies for server and client

   # from repo root
   cd server
   npm install

   cd ../client
   npm install

2. Run the backend

   cd ../server
   npm start

   Backend runs on http://localhost:4000

3. Run the Angular frontend (development server)

   cd ../client
   npm run start

   Frontend will be available at http://localhost:4200 and proxies API calls to the backend.

Notes:
- The Angular client is a lightweight hand-crafted app (no node_modules included). Use Angular CLI 15+ to scaffold if you prefer; the files here are ready to run with npm install.
- The server exposes /api/downloads and /api/dashboard endpoints and a POST /api/download to simulate downloads.

What I added:
- server: Express API with mock data
- client: Angular app with Home, Download, Dashboard pages, theme toggle, responsive layout and dummy data

Next steps I can take for you (pick one):
- Add authentication, user management and real download workers
- Integrate platform-specific download logic (YouTube, Instagram, TikTok) and the scraping/downloader engine
- Polish UI animations and production build scripts

