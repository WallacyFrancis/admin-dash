# BLUEPRINT.md - Nexus Dashboard Roadmap

## 1. Project Overview
**Name:** Nexus Dashboard
**Goal:** A comprehensive admin panel to manage users, analytics, and settings.
**Key Features:** Data Grid with filtering, Interactive Charts, Dark Mode, Sidebar Navigation.

## 2. Implementation Roadmap

### ✅ Phase 1: Setup & Design System
- [x] Initialize Next.js 15 project.
- [x] Initialize **shadcn/ui** (`npx shadcn@latest init`).
- [x] Install Core UI: Button, Card, Sheet, Dropdown, Avatar, Input, Separator, Breadcrumb, Collapsible.
- [x] Configure `font-geist` or `Inter` (Geist já configurado).
- [ ] Setup **Zustand** store for Sidebar state.

### ⏳ Phase 2: App Layout (The Shell)
- [ ] Component: `AppSidebar` (Collapsible, responsive).
- [ ] Component: `Header` (Breadcrumbs, Theme Toggle, User Profile).
- [ ] Layout: Create the persistent dashboard shell in `app/dashboard/layout.tsx`.

### ⏳ Phase 3: Analytics Dashboard (Home)
- [ ] Lib: Install **Recharts**.
- [ ] Component: `StatsCards` (Total Revenue, Active Users, etc.).
- [ ] Component: `OverviewChart` (Bar chart showing monthly data).
- [ ] Component: `RecentSales` (Simple list).

### ⏳ Phase 4: Advanced Data Grid (TanStack Table)
- [ ] Lib: Install **TanStack Table**.
- [ ] Component: `DataTable` (Reusable component with pagination/sorting).
- [ ] Feature: `UsersPage` displaying dummy user data.
- [ ] Feature: Row Actions (Edit/Delete).

### ⏳ Phase 5: Forms & Settings
- [ ] Lib: React Hook Form + Zod.
- [ ] Page: `SettingsPage` (Profile form).
- [ ] Feature: Form validation and toast notifications.