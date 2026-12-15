# <p align="center">TaskFlow Frontend</p>

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" width="90" alt="React Logo" />
</p>

<p align="center">
  A modern, responsive task management application built with React, TypeScript, and Tailwind CSS.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite" />
</p>

---

## Overview

TaskFlow is a full-stack task management application that helps users organize and manage their daily tasks efficiently.

The frontend provides a clean and responsive user interface, communicating with a secure REST API built using NestJS and MongoDB.

## Features

- **User Authentication:** Register and log in securely.
- **Session Persistence:** Restore authenticated sessions after refreshing the page.
- **Protected Routes:** Restrict dashboard access to authenticated users.
- **Task Management:** Create, view, update, and delete personal tasks.
- **Task Completion:** Mark tasks as completed or pending.
- **User-Specific Tasks:** Display only tasks belonging to the authenticated user.
- **Responsive UI:** Clean interface designed with Tailwind CSS.
- **API Integration:** Communicate with the backend using Axios.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Vite | Development and build tool |
| React Router | Client-side routing |
| Axios | HTTP requests |
| NestJS | Backend API |
| MongoDB | Database |

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── contexts/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- TaskFlow Backend API running locally

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/irtazaahmad/taskflow-frontend.git
```

**2. Navigate to the project directory**

```bash
cd taskflow-frontend
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:3000
```

**5. Start the development server**

```bash
npm run dev
```

The application will be available at:

`http://localhost:5173`

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Backend Integration

TaskFlow Frontend communicates with the TaskFlow Backend API.

**Backend Repository:**

https://github.com/irtazaahmad/taskflow-backend

The backend handles authentication, authorization, task operations, and database management.

## Security

- JWT-based authentication.
- Protected frontend routes.
- Authorization headers for authenticated API requests.
- Environment variables for API configuration.
- Backend-level user ownership validation.

## Future Improvements

- Task editing interface.
- Task filtering and searching.
- Task priority and due dates.
- Dashboard statistics.
- Dark mode.
- Production deployment.

## Author

**Irtaza Ahmad**

GitHub: https://github.com/irtazaahmad

---

<p align="center">
  Built with ❤️ using React, TypeScript, and Tailwind CSS.
</p>