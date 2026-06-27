# 🚀 TeamFlow AI

<p align="center">

<img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=nextdotjs">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white">
<img src="https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">
<img src="https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white">

</p>

<p align="center">
A modern AI-powered project management platform inspired by Notion, Trello, and Jira.
</p>

---

# 📖 Overview

TeamFlow AI is a modern project management platform where teams can:

- 📋 Manage Projects
- ✅ Organize Tasks
- 🤖 Use AI to generate tasks and summaries
- 📊 Track project progress
- 📱 Access from any device

The project is designed to start as a simple MVP and gradually evolve into a production-ready SaaS application.

---

# ✨ MVP Features

## Authentication

- Login
- Register
- Protected Dashboard

---

## Dashboard

- Overview
- Recent Projects
- Recent Tasks
- Statistics

---

## Projects

- Create Project
- Edit Project
- Delete Project
- View Project

---

## Tasks

- Create Task
- Update Task
- Delete Task
- Drag & Drop Kanban Board

---

## AI Assistant

- AI Chat
- Task Generation
- Text Summarization
- Project Suggestions

---

## Responsive Design

- Desktop
- Tablet
- Mobile

---

# 🛠 Tech Stack

| Category | Technology |
|-----------|------------|
| Framework | Next.js 15 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Library | shadcn/ui |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | NextAuth |
| Validation | Zod |
| Forms | React Hook Form |
| AI | Google Gemini |
| Notifications | Sonner |
| Icons | Lucide React |
| Drag & Drop | @hello-pangea/dnd |
| HTTP Client | Axios |
| Deployment | Vercel |

---

# 📂 Project Structure

```text
teamflow-ai/

src/
│
├── app/
│   ├── api/
│   ├── login/
│   ├── register/
│   ├── dashboard/
│   ├── projects/
│   ├── tasks/
│   ├── ai/
│   └── settings/
│
├── components/
│   ├── ui/
│   ├── dashboard/
│   ├── kanban/
│   ├── forms/
│   ├── ai/
│   └── layout/
│
├── lib/
│   ├── mongodb.ts
│   ├── auth.ts
│   ├── gemini.ts
│   └── utils.ts
│
├── models/
│   ├── User.ts
│   ├── Project.ts
│   └── Task.ts
│
├── hooks/
│
├── actions/
│
├── types/
│
├── middleware.ts
│
└── styles/
```

---

# 📦 Dependencies

## Core

```bash
npm install mongoose
npm install next-auth
npm install bcryptjs
npm install jsonwebtoken
npm install axios
npm install zod
npm install react-hook-form
npm install @google/genai
npm install @hello-pangea/dnd
npm install sonner
npm install lucide-react
npm install clsx
npm install tailwind-merge
npm install class-variance-authority
npm install date-fns
npm install uuid
npm install react-icons
```

---

## Development

```bash
npm install -D @types/bcryptjs
npm install -D @types/jsonwebtoken
npm install -D @types/uuid
```

---

# 🎨 Install shadcn/ui

Initialize

```bash
npx shadcn@latest init
```

Install Components

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add card
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add avatar
npx shadcn@latest add badge
npx shadcn@latest add textarea
npx shadcn@latest add form
npx shadcn@latest add label
npx shadcn@latest add sheet
npx shadcn@latest add separator
npx shadcn@latest add skeleton
npx shadcn@latest add tabs
npx shadcn@latest add toast
```

---

# ⚙️ Environment Variables

Create

```
.env.local
```

```env
MONGODB_URI=

AUTH_SECRET=
AUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

GEMINI_API_KEY=
```

---

# 🚀 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/teamflow-ai.git
```

Move into project

```bash
cd teamflow-ai
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

# 🗄 Database Models

## User

```ts
{
  name,
  email,
  password,
  image,
  createdAt
}
```

---

## Project

```ts
{
  title,
  description,
  owner,
  createdAt
}
```

---

## Task

```ts
{
  title,
  description,
  status,
  priority,
  projectId,
  assignedTo,
  createdAt
}
```

---

# 📅 Development Roadmap

## ✅ Phase 1 — MVP

- Authentication
- Dashboard
- MongoDB Integration
- Project CRUD
- Task CRUD
- Kanban Board
- Gemini AI
- Responsive Design
- Deploy to Vercel

---

## 🚀 Phase 2

- Workspace Support
- Team Members
- Search
- Filters
- Dark Mode
- Profile Settings

---

## ⚡ Phase 3

- Socket.io
- Live Task Updates
- Notifications
- Online Users

---

## 🤖 Phase 4

- AI Task Generation
- AI Project Planner
- AI Document Summaries
- AI Meeting Notes

---

## ☁️ Phase 5

- Redis
- Rate Limiting
- File Uploads
- Cloudinary
- Docker
- CI/CD
- Monitoring
- Production Deployment

---

# 📦 Future Packages

## Real-Time

```bash
npm install socket.io socket.io-client
```

## React Query

```bash
npm install @tanstack/react-query
```

## Redis

```bash
npm install @upstash/redis
```

## Rate Limiting

```bash
npm install @upstash/ratelimit
```

## Background Jobs

```bash
npm install bullmq
```

## Rich Text Editor

```bash
npm install @tiptap/react @tiptap/starter-kit
```

## Collaboration

```bash
npm install yjs y-webrtc y-protocols
```

## File Uploads

```bash
npm install uploadthing
```

## Cloudinary

```bash
npm install cloudinary
```

---

# 📈 Future Features

- AI Workspace Assistant
- Document Collaboration
- Calendar View
- Team Chat
- Comments
- Attachments
- Activity Logs
- Analytics Dashboard
- Email Notifications
- Mobile Support
- PWA
- Multi Workspace
- Role-Based Access
- AI Reports

---

# 🎯 Goals

✅ Clean Architecture

✅ Scalable Codebase

✅ Portfolio Ready

✅ Production Ready

✅ Modern UI

✅ AI Integrated

---

# 📜 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Suman Pakira**

> Building modern full-stack AI applications with Next.js, TypeScript, MongoDB, and Generative AI.

⭐ If you like this project, consider giving it a star!

# Global Error Handling Strategy

This project follows a layered error-handling architecture to ensure application stability, provide a better user experience, and simplify debugging in development and production.

## Error Handling Architecture

```
Application
│
├── app/global-error.tsx          # Root-level error boundary
├── app/error.tsx                 # Route-level error boundary
├── components/GlobalErrorListener.tsx
│                                 # Global JavaScript error listeners
├── lib/api.ts                    # Fetch/API wrapper
├── lib/logger.ts                 # Centralized logging
├── lib/error.ts                  # Error utilities
├── app/api/*/route.ts            # API error handling
├── actions/*.ts                  # Server Action error handling
└── lib/validation.ts             # Input validation
```

---

# Error Handling Layers

## 1. Global Error Boundary

**File**

```
app/global-error.tsx
```

### Purpose

Handles unrecoverable rendering errors that reach the root of the application.

Examples:

- Root Layout crashes
- Root Template crashes
- Server Component rendering failures
- Client Component rendering failures that bubble to the root

### Responsibilities

- Display a fallback UI
- Log the error
- Allow the user to retry rendering

---

## 2. Route Error Boundary

**File**

```
app/error.tsx
```

### Purpose

Handles rendering errors within a specific route segment.

Instead of crashing the entire application, only the affected route displays a fallback interface.

### Responsibilities

- Display a friendly error message
- Allow retry using `unstable_retry`
- Log the exception

---

## 3. Global JavaScript Error Listener

**File**

```
components/GlobalErrorListener.tsx
```

### Purpose

Captures JavaScript errors that React Error Boundaries cannot catch.

Handled events include:

- `window.onerror`
- `window.unhandledrejection`

Examples:

- Unhandled Promise Rejections
- Async errors
- Runtime JavaScript exceptions
- Third-party library failures

---

## 4. API Route Error Handling

Every Route Handler should use `try/catch`.

Example responsibilities:

- Prevent application crashes
- Return standardized JSON responses
- Log unexpected exceptions
- Hide internal implementation details from clients

Recommended response format:

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## 5. Server Action Error Handling

All Server Actions should handle operational failures using `try/catch`.

Server Actions should return structured responses instead of exposing stack traces.

Recommended format:

```ts
{
    success: boolean;
    message?: string;
    data?: unknown;
}
```

---

## 6. Fetch/API Wrapper

Avoid calling `fetch()` directly throughout the application.

Instead, use a centralized API wrapper that:

- Checks HTTP status codes
- Throws standardized errors
- Simplifies client-side error handling
- Reduces duplicate code

Benefits:

- Consistent behavior
- Cleaner components
- Easier maintenance

---

## 7. Input Validation

Validate all incoming data before processing.

Examples include:

- Form submissions
- API payloads
- Server Action inputs
- Query parameters

Validation prevents invalid data from causing runtime exceptions.

---

## 8. Logging

Unexpected errors should always be logged.

Development:

```
console.error(error)
```

Production (recommended):

- Sentry
- Datadog
- New Relic
- Logtail
- Axiom

Logging should include:

- Error message
- Stack trace
- Timestamp
- Route
- User identifier (if available)
- Request metadata

---

# Expected vs Unexpected Errors

## Expected Errors

Expected errors are part of normal application behavior.

Examples:

- Invalid credentials
- User not found
- Validation failures
- Duplicate email
- Unauthorized access

These should **not** be thrown as exceptions.

Instead, return structured responses such as:

```ts
{
    success: false,
    message: "User not found"
}
```

---

## Unexpected Errors

Unexpected errors indicate bugs or infrastructure failures.

Examples:

- Database connection failure
- Null reference
- Network timeout
- Unhandled exception
- Rendering failure

These should be thrown and handled by the nearest error boundary or `try/catch` block.

---

# Error Flow

```
User Action
      │
      ▼
Validation
      │
      ├── Invalid
      │      │
      │      ▼
      │ Return Validation Error
      │
      ▼
Business Logic
      │
      ├── Expected Error
      │      │
      │      ▼
      │ Return Friendly Response
      │
      ▼
Unexpected Exception
      │
      ▼
try/catch
      │
      ├── API Route
      ├── Server Action
      ├── Fetch Wrapper
      │
      ▼
Error Boundary
      │
      ▼
Fallback UI
      │
      ▼
Logger
```

---

# Best Practices

- Use `app/global-error.tsx` for root-level rendering failures.
- Use `app/error.tsx` for route-specific rendering errors.
- Wrap all API routes with `try/catch`.
- Handle all Server Action failures gracefully.
- Validate all external input before processing.
- Avoid exposing stack traces to end users.
- Return consistent error response formats.
- Use centralized logging in production.
- Catch unhandled promise rejections with global listeners.
- Prefer returning expected errors instead of throwing exceptions.
- Throw errors only for truly unexpected situations.
- Display user-friendly error messages while logging technical details internally.

---

# Summary

This layered error-handling strategy ensures that:

- Rendering failures do not crash the entire application.
- API and Server Action errors are handled consistently.
- JavaScript runtime exceptions are captured globally.
- Invalid user input is caught before processing.
- Unexpected failures are logged for debugging.
- Users receive clear, actionable error messages instead of raw stack traces.
- The application remains stable, maintainable, and production-ready.
