# Secure Notes Frontend

A modern frontend application for the Secure Notes platform.

Built with **Next.js, TypeScript, REST API integration, JWT authentication, and responsive UI components**.

The application communicates with the Secure Notes backend API for authentication, users, notes, posts, and insights.

---

## 🚀 Live Application

**Frontend:**  
https://deft-gumption-8a6dee.netlify.app/

**Backend API:**  
https://secure-notes-taking-backend.onrender.com/api/v1

---

## 🛠️ Tech Stack

- Next.js
- TypeScript
- React
- REST API
- JWT Authentication
- Responsive UI
- Netlify Deployment

---

## 📋 Prerequisites

Make sure the following are installed on your machine:

- Node.js 20+
- npm 10+

Verify your versions:

```bash
node -v
npm -v
```

---

## ⚡ Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/aviafrid781/scure_taking_note_frontend.git
cd scure_taking_note_frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1
```

---

## 💻 Local Development

### Option 1 — Use the deployed Render backend

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1
```

Then:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Option 2 — Use the local backend

If the backend is running on port `4000`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

Then:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

Backend API:

```text
http://localhost:4000/api/v1
```

---

## 🔐 Environment Configuration

### Production Backend

```env
NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1
```

### Local Backend

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

Only one `NEXT_PUBLIC_API_URL` value should be active in `.env.local` at a time.

---

## 📦 Available Scripts

| Command | Description |
| --- | --- |
| `npm install` | Install project dependencies |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create the production build |
| `npm start` | Start the production Next.js server |

---

## 🏗️ Production Build

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

---

## 🌐 Deployment

The frontend is deployed on **Netlify**.

### Production URL

```text
https://deft-gumption-8a6dee.netlify.app/
```

### Production Backend

```text
https://secure-notes-taking-backend.onrender.com/api/v1
```

### Netlify Environment Variable

Configure:

```text
NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1
```

After changing the environment variable in Netlify, trigger a new deployment so the updated value is included in the frontend build.

---

## 🔗 Project Links

### Frontend

**Live Application**

https://deft-gumption-8a6dee.netlify.app/

**GitHub Repository**

https://github.com/aviafrid781/scure_taking_note_frontend

### Backend

**Live API**

https://secure-notes-taking-backend.onrender.com/api/v1

**GitHub Repository**

https://github.com/aviafrid781/secure-notes-taking-backend

---

## 🔌 Backend Integration

The frontend communicates with the Secure Notes REST API.

### Production API

```text
https://secure-notes-taking-backend.onrender.com/api/v1
```

### Local API

```text
http://localhost:4000/api/v1
```

The API provides functionality for:

- Authentication
- User management
- Notes
- Posts
- User posts
- Insights
- JWT-protected resources

---

## 🔑 Authentication

The application uses JWT-based authentication.

Protected API requests use:

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## 🧪 Complete Local Development Workflow

### 1. Start the backend

The backend should be running on:

```text
http://localhost:4000
```

Backend API base URL:

```text
http://localhost:4000/api/v1
```

### 2. Configure the frontend

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the frontend

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## ☁️ Run Frontend Locally with Production Backend

You can also run the frontend locally while using the deployed Render backend.

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1
```

Then:

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 📁 Project Structure

```text
scure_taking_note_frontend/
│
├── app/
├── components/
├── lib/
├── public/
├── .env.local
├── .gitignore
├── next.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## 🔒 Environment Variables

Do not commit `.env.local` or other environment files containing sensitive configuration.

Local development:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

Production:

```env
NEXT_PUBLIC_API_URL=https://secure-notes-taking-backend.onrender.com/api/v1
```

---

## 📝 Notes

- Node.js 20+ is recommended.
- The frontend requires the backend API for authentication and data operations.
- The production frontend is deployed on Netlify.
- The production backend is deployed on Render.
- The API endpoint can be switched between local and production environments using `NEXT_PUBLIC_API_URL`.
- Do not commit `.env.local` or sensitive environment configuration.

---

## 👨‍💻 Repository

**Frontend Source Code**

https://github.com/aviafrid781/scure_taking_note_frontend

**Backend Source Code**

https://github.com/aviafrid781/secure-notes-taking-backend

---

## 📄 License

This project was developed as part of a technical assignment.
