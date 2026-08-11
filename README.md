# Secure Notes Frontend

Frontend application for the Secure Notes note-taking platform.

Next.js · TypeScript · REST API · JWT Authentication

---

## Quick start

Clone the repository:

```bash
git clone https://github.com/aviafrid781/scure_taking_note_frontend.git
cd scure_taking_note_frontend

Install dependencies:

npm install

Create a .env.local file in the project root.

For the deployed Render backend:

NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1

For local backend development:

NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1

Start the development server:

npm run dev

The frontend will be available at:

http://localhost:3000
Environment configuration
Production backend

Use the following configuration when connecting the frontend to the deployed Render backend:

NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1
Local backend

If the backend is running locally on port 4000:

NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1

Use only one NEXT_PUBLIC_API_URL value at a time.

Local development

To run the complete project locally:

1. Start the backend

The backend should be running on:

http://localhost:4000

The backend API base URL is:

http://localhost:4000/api/v1
2. Configure the frontend

Create .env.local:

NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
3. Install frontend dependencies
npm install
4. Start the frontend
npm run dev

Open:

http://localhost:3000
Using the deployed backend

The frontend can also be run locally while using the production backend deployed on Render.

Set .env.local to:

NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1

Then run:

npm run dev

The frontend will run at:

http://localhost:3000

while communicating with the deployed backend.

Production deployment

The frontend is deployed on Netlify.

Live application:

https://deft-gumption-8a6dee.netlify.app/

Production API:

https://secure-notes-taking-backend.onrender.com/api/v1

For the Netlify environment configuration, use:

NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1

After changing environment variables in Netlify, trigger a new deployment so the updated value is included in the frontend build.

Project URLs
Resource	URL
Live Frontend	https://deft-gumption-8a6dee.netlify.app/
Live Backend API	https://secure-notes-taking-backend.onrender.com/api/v1
Frontend GitHub	https://github.com/aviafrid781/scure_taking_note_frontend
Backend GitHub	https://github.com/aviafrid781/secure-notes-taking-backend
Local Frontend	http://localhost:3000
Local Backend	http://localhost:4000
Local API	http://localhost:4000/api/v1
Available commands
Script	What it does
npm run dev	Starts the Next.js development server
npm run build	Creates the production frontend build
npm start	Starts the production Next.js server
npm install	Installs project dependencies
Backend API

The frontend communicates with the Secure Notes REST API.

Production
https://secure-notes-taking-backend.onrender.com/api/v1
Local
http://localhost:4000/api/v1

The API includes authentication, users, notes, posts, and insights functionality.

Repository

Frontend source code:

https://github.com/aviafrid781/scure_taking_note_frontend

Backend source code:

https://github.com/aviafrid781/secure-notes-taking-backend
Notes
Node.js 20+ is recommended.
Node.js 22+ is recommended for the current deployment environment.
Do not commit .env.local or other environment files containing secrets.
The deployed frontend uses the Render backend through NEXT_PUBLIC_API_URL.
For local development, make sure the backend is running before testing API-dependent features.
