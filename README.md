# Social Media — FedEx Posts

A social media frontend application built with React, TypeScript, and Vite.

## Tech Stack

- **React 19** with TypeScript
- **Vite 8** — build tool and dev server
- **Tailwind CSS 4** — utility-first styling
- **HeroUI** — component library
- **React Router 7** — client-side routing
- **React Hook Form** + **Zod** — form handling and validation
- **Axios** — HTTP client



## Project Structure

```
src/
├── app/                    # App entry, router configuration
│   ├── App.tsx
│   ├── router.tsx
│   └── routers/            # Route-level pages (NotFound, etc.)
├── components/             # Shared components
│   ├── layouts/            # Layout wrappers (MainLayout, AuthLayout)
│   └── Auth.tsx
├── config/                 # App configuration
│   └── auth.ts
└── features/               # Feature modules
    ├── auth/               # Authentication feature
    │   ├── components/     # LoginForm, RegisterForm, Profile
    │   ├── schemas/        # Zod validation schemas
    │   └── index.ts
    └── posts/              # Posts feature
        └── components/     # Feed
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Routes

| Path               | Page          |
| ------------------ | ------------- |
| `/`              | Feed          |
| `/profile`       | User Profile  |
| `/auth`          | Login         |
| `/auth/login`    | Login         |
| `/auth/register` | Register      |
| `*`              | 404 Not Found |
