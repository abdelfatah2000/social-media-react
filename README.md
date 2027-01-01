# Social Media — FedEx Posts

A social media frontend application built with React, TypeScript, and Vite.

## Tech Stack

- **React 19** with TypeScript
- **Vite 8** — build tool and dev server
- **Tailwind CSS 4** — utility-first styling
- **HeroUI 3** — component library (on React Aria Components)
- **React Router 7** — client-side routing
- **React Hook Form** + **Zod 4** — form handling and validation
- **Axios** — HTTP client
- **TanStack React Query 5** — server state management and caching
- **date-fns** — date formatting
- **react-icons** / **@gravity-ui/icons** — iconography

## Project Structure

```
src/
├── app/                        # App entry and router configuration
│   ├── App.tsx
│   ├── router.tsx
│   └── routers/                # Route-level pages (NotFound)
├── components/                 # Shared components
│   ├── guards/                 # ProtectedRoute, GuestRoute
│   ├── layouts/                # MainLayout, AuthLayout, FeedLayout, Navbar
│   └── ui/                     # Reusable UI (LoadingSpinner)
├── config/
│   ├── axios.ts                # api (token interceptor) + publicApi instances
│   └── auth.ts                 # Branding / marketing copy for auth screens
├── interfaces/
│   └── api.interface.ts        # Shared API response types
└── features/                   # Feature modules
    ├── auth/
    │   ├── api/                # login, register
    │   ├── components/         # LoginForm, RegisterForm, AuthTabs, Profile
    │   ├── context/            # AuthContext (token + user in localStorage)
    │   ├── hooks/              # useLogin, useRegister
    │   ├── interfaces/         # auth, register, user types
    │   └── schemas/            # Zod validation schemas
    ├── posts/
    │   ├── api/                # post.ts (feed, by id), likes.api.ts (toggle like)
    │   ├── components/         # Feed, CreatePost, PostCard, PostCardSkeleton,
    │   │                       # PostHeader, PostStats, PostAction, PostDetails
    │   ├── hooks/              # usePosts, usePost, useToggleLike
    │   ├── utils/PostCache.ts  # Cache helpers for optimistic like updates
    │   └── interfaces/         # Post, PostUser, feed params, like + responses
    ├── comments/
    │   ├── api/comments.api.ts # getComments (paginated, 5/page), addComment
    │   ├── components/         # CommentSection, CommentItem, AddComment,
    │   │                       # CommentSkeleton, TopComment
    │   ├── hooks/              # useComments, useAddComment
    │   └── interfaces/         # Comment types
    ├── users/
    │   ├── api/users.api.ts    # getSuggestedUsers
    │   ├── components/         # SuggestedUsers, SuggestedUsersSlide,
    │   │                       # SuggestedUserItem, SuggestedUserSkeleton
    │   ├── hooks/              # useSuggestedUsers
    │   └── interfaces/         # Suggested user types
    └── sidebar/
        └── components/         # Sidebar (feed navigation)
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```bash
VITE_API_BASE_URL=https://your-api-host/api/v1/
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

| Path            | Page                      | Layout              | Guard     |
| --------------- | ------------------------- | ------------------- | --------- |
| `/`             | Redirect → `/feed`        | MainLayout          | Protected |
| `/feed`         | Feed (following)          | MainLayout + Feed   | Protected |
| `/my-posts`     | Feed (own posts)          | MainLayout + Feed   | Protected |
| `/community`    | Feed (all posts)          | MainLayout + Feed   | Protected |
| `/post/:postId` | Post details + comments   | MainLayout          | Protected |
| `/profile`      | User profile              | MainLayout          | Protected |
| `/suggestions`  | Suggested users           | MainLayout          | Protected |
| `/auth`         | Redirect → `/auth/login`  | AuthLayout          | Guest     |
| `/auth/login`   | Login                     | AuthLayout          | Guest     |
| `/auth/register`| Register                  | AuthLayout          | Guest     |
| `*`             | 404 Not Found             | —                   | —         |

## Authentication

`AuthContext` holds the token and user, persisted in `localStorage`. The
configured axios instance (`src/config/axios.ts`) attaches the stored token to
every request via a `token` header; `publicApi` is used for unauthenticated
calls. `ProtectedRoute` and `GuestRoute` gate the two route trees.

## API Endpoints Used

| Method | Endpoint                 | Used by                       |
| ------ | ------------------------ | ----------------------------- |
| GET    | `posts/feed/?only=`      | Feed (`following`/`me`/`all`) |
| GET    | `posts/:postId`          | Post details                  |
| PUT    | `posts/:postId/like`     | Like / unlike a post          |
| GET    | `posts/:postId/comments` | Comment section (paginated)   |
| POST   | `posts/:postId/comments` | Add a comment                 |
| GET    | `users/suggestions`      | Suggested users               |

## Server State & Caching

All server data goes through TanStack Query, keyed by `["posts", ...]` and
`["comments", postId]`.

- **Likes** (`useToggleLike`) update optimistically: `onMutate` cancels in-flight
  `posts` queries, snapshots them, and rewrites every matching cache entry via
  the helpers in `posts/utils/PostCache.ts` — which patch a post in both the
  feed-list and single-post response shapes. `onError` restores the snapshot.
  Clicks on the same post are serialized with a mutation `scope`, so different
  posts can still mutate in parallel.
- **Comments** (`useAddComment`) take the simpler path: on success they
  invalidate `posts` and `comments` for that post and refetch.
