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
- **TanStack React Query** — server state management and caching

## Project Structure

```
src/
├── app/                        # App entry, router configuration
│   ├── App.tsx
│   ├── router.tsx
│   └── routers/                # Route-level pages (NotFound, etc.)
├── components/                 # Shared components
│   ├── guards/                 # ProtectedRoute, GuestRoute
│   ├── layouts/                # Layout wrappers (MainLayout, AuthLayout)
│   └── ui/                     # Reusable UI (LoadingSpinner, etc.)
├── config/                     # App configuration
│   └── axios.ts                # Axios instance
└── features/                   # Feature modules
    ├── auth/                   # Authentication feature
    │   ├── components/         # LoginForm, RegisterForm, Profile
    │   ├── schemas/            # Zod validation schemas
    │   └── index.ts
    └── posts/                  # Posts feature
        ├── components/
        │   ├── Feed.tsx                # Post feed page
        │   ├── CreatePost.tsx          # New post form
        │   ├── PostCard.tsx            # Single post card
        │   ├── PostCardSkeleton.tsx    # Loading skeleton
        │   ├── PostHeader.tsx          # Post author & timestamp
        │   ├── PostStats.tsx           # Likes, comments, shares, view details
        │   ├── PostAction.tsx          # Like, comment, share buttons
        │   ├── PostDetails.tsx         # Full post details page
        │   └── TopComment.tsx          # Top comment preview
        ├── api/
        │   └── post.ts                # API functions (getFeedPosts, etc.)
        ├── hooks/
        │   ├── usePosts.ts            # Feed posts query
        │   └── usePost.ts             # Single post by ID query
        └── interfaces/
            └── post.interface.ts      # Post, PostUser, TopComment types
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

| Path               | Page           | Guard     |
| ------------------ | -------------- | --------- |
| `/`                | Redirect /feed | Protected |
| `/feed`            | Feed           | Protected |
| `/posts/:postId`   | Post Details   | Protected |
| `/profile`         | User Profile   | Protected |
| `/auth/login`      | Login          | Guest     |
| `/auth/register`   | Register       | Guest     |
| `*`                | 404 Not Found  | —         |
