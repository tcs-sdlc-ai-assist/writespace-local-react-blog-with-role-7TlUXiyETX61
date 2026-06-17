# WriteSpace

A local React blog platform with role-based access control. All data persisted in localStorage — no backend required.

## Tech Stack

- React 18 (JavaScript/JSX)
- Vite (build tool)
- Tailwind CSS (styling)
- React Router v6 (client-side routing)
- localStorage (data persistence)

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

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

## Project Structure

```
writespace/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── PublicNavbar.jsx
    │   ├── Navbar.jsx
    │   ├── ProtectedRoute.jsx
    │   ├── BlogCard.jsx
    │   ├── StatCard.jsx
    │   ├── UserRow.jsx
    │   └── Avatar.jsx
    ├── pages/
    │   ├── LandingPage.jsx
    │   ├── LoginPage.jsx
    │   ├── RegisterPage.jsx
    │   ├── Home.jsx
    │   ├── ReadBlog.jsx
    │   ├── WriteBlog.jsx
    │   ├── AdminDashboard.jsx
    │   └── UserManagement.jsx
    └── utils/
        ├── storage.js
        └── auth.js
```

### File Responsibilities

| File | Description |
| --- | --- |
| `main.jsx` | React entry point, mounts App in BrowserRouter, imports index.css |
| `App.jsx` | Root component, defines all Route entries, wraps protected routes, renders navbars based on session |
| `index.css` | Tailwind CSS directives only |
| `PublicNavbar.jsx` | Guest navigation bar |
| `Navbar.jsx` | Authenticated navigation bar |
| `ProtectedRoute.jsx` | Route guard for protected and role-based routes |
| `BlogCard.jsx` | Post card component for blog list grid |
| `StatCard.jsx` | Admin dashboard stat tile |
| `UserRow.jsx` | User table row/card for admin user management |
| `Avatar.jsx` | Role-distinct avatar helper (Admin: crown emoji, User: book emoji) |
| `LandingPage.jsx` | Public landing page with hero, features, and latest posts |
| `LoginPage.jsx` | Login form with admin and user authentication |
| `RegisterPage.jsx` | Self-service registration form |
| `Home.jsx` | Authenticated blog list with CRUD controls |
| `ReadBlog.jsx` | Full post reading view with conditional edit/delete |
| `WriteBlog.jsx` | Blog create and edit form |
| `AdminDashboard.jsx` | Admin-only overview with stats and quick actions |
| `UserManagement.jsx` | Admin-only user creation and deletion panel |
| `storage.js` | localStorage helpers for posts, users, and session |
| `auth.js` | Session management helpers |

## Deployment

Deploy to Vercel as a static site. The `vercel.json` file handles SPA routing rewrites so that direct URL access works without 404 errors.

## Default Admin Credentials

- **Username:** admin
- **Password:** admin

## License

Private and Proprietary
