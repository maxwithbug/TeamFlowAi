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
