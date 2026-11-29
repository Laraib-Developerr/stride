# STRIDE - Module 1: User & Role Management (Frontend)

**Student Record Tracking, Real-Time Instruction & Dynamic Evaluation Platform**
ILM Group of Colleges, Gujrat Campus - Final Year Project, BS Software Engineering, University of Gujrat.

This repository contains the **frontend only** of Module 1, built from the approved UI design
(11 screens). It runs on **mock data** in the browser; the Node.js + Express + MySQL backend comes next.

**Tech:** React 19 · Tailwind CSS 4 · React Router · Vite · Inter font

## Run it

Needs Node.js 18 or newer.

```bash
npm install
npm run dev        # open http://localhost:5173
```

Other commands: `npm run build` (production build into `dist/`), `npm run preview`.

## Demo logins

| Role    | User ID | Password     |
|---------|---------|--------------|
| Admin   | A-0001  | Admin@123    |
| Teacher | T-0012  | Stride@123   |
| Student | S-2301  | Stride@123   |
| Parent  | P-1187  | Stride@123   |

`T-0019` (Sana Iqbal) is deactivated, so logging in with it shows the deactivated message.

**Forgot password (mock SMS):** enter a User ID with its registered mobile number
(e.g. `P-1187` + `0302 3456789`). The code is always **123456** and is also printed in the browser console.

## Screens (from the design file)

| # | Screen | URL |
|---|--------|-----|
| 1, 3 | Login (desktop and mobile layouts) | `/login` |
| 2 | Forgot / Reset password (3 steps) | `/forgot-password` |
| 4 | Admin dashboard | `/admin/dashboard` |
| 5 | Users list: search, role/status filter, activate/deactivate | `/admin/users` |
| 6 | Add / Edit user + Assign role | `/admin/users/new`, `/admin/users/:id/edit` |
| 7 | Register student + link parents | `/admin/register-student` |
| 8 | Change password (strength meter) | `/change-password` |
| 9 | My profile | `/profile` |
| 10 | Role-based access (menu per role) | `/role-access` |
| 11 | Style guide | `/style-guide` |

Teacher, Student and Parent each have their own dashboard (`/teacher/dashboard`, `/student/dashboard`,
`/parent/dashboard`). The design only draws the Admin one, so these reuse its look.

## What works

- **Role-based access (RBAC):** every page is wrapped in `ProtectedRoute`. A Student opening `/admin/users`
  is sent back to their own dashboard; a logged-out visitor is sent to `/login`.
- **Role-based menus:** only Admin sees Users and Register Student.
- **Users:** add (User ID auto-generated, e.g. `T-0020`), edit, assign one role, activate / deactivate.
  Duplicate phone or email shows "User already exists". Deactivated users cannot log in.
- **Register student:** creates `S-<admission number>` and links one or more parents. A Parent's dashboard
  shows only their linked children.
- **Profile and Change password** with the same rules as the design (8+ characters, one uppercase, one number).
- Data is saved in the browser (`localStorage`), so it survives a refresh. To reset the demo data,
  clear the site's storage in the browser dev tools.

## Folder structure

```
src/
├── main.jsx, App.jsx          app start and all routes
├── index.css                  Tailwind + design tokens (colors, radius, font) from the style guide
├── assets/logo.png
├── data/mockData.js           demo users, roles, constants (replaced by the API later)
├── context/
│   ├── UsersContext.jsx       mock "users table": add / update / toggle / register student
│   └── AuthContext.jsx        login, logout, change password, current user
├── hooks/usePersistentState.js
├── utils/validation.js        password rules, phone/email checks
├── components/
│   ├── ui/                    Button, Alert, Badge, Avatar, FormControls
│   └── layout/                AppLayout (sidebar), ProtectedRoute (RBAC guard)
└── pages/
    ├── Login.jsx, ForgotPassword.jsx, Profile.jsx, ChangePassword.jsx
    ├── dashboards/            AdminDashboard, RoleDashboard (Teacher/Student/Parent)
    ├── admin/                 UsersList, UserForm, RegisterStudent
    └── design/                RoleAccess, StyleGuide
```

## Connecting the backend later

All data access goes through two small files, `UsersContext.jsx` and `AuthContext.jsx`. To connect the real
API, replace the functions inside them with `fetch`/`axios` calls (login returns a JWT, passwords are checked
with bcrypt on the server). The screens themselves do not need to change.

> The demo passwords are stored in plain text **only because this is a mock**. Real passwords are never stored
> or compared in the browser.

## Deploy (optional)

Works on Vercel or Netlify as-is (`vercel.json` and `public/_redirects` handle page refreshes on deep links).
For GitHub Pages, use a host that supports single-page-app routing, or switch `BrowserRouter` to `HashRouter` in `src/main.jsx`.
