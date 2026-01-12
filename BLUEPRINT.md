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
- [x] Setup **Zustand** store for Sidebar state (usando SidebarProvider do shadcn).

### ✅ Phase 2: App Layout (The Shell)
- [x] Component: `AppSidebar` (Collapsible, responsive).
- [x] Component: `SiteHeader` (Breadcrumbs, Theme Toggle, User Profile).
- [x] Layout: Create the persistent dashboard shell in `app/dashboard/layout.tsx`.

### ✅ Phase 3: Analytics Dashboard (Home)
- [x] Lib: Install **Recharts**.
- [x] Component: `StatsCards` (Total Revenue, Active Users, etc.).
- [x] Component: `OverviewChart` (Bar chart showing monthly data).
- [x] Component: `RecentSales` (Simple list).

### ✅ Phase 4: Advanced Data Grid (TanStack Table)
- [x] Lib: Install **TanStack Table**.
- [x] Component: `DataTable` (Reusable component with pagination/sorting).
- [x] Feature: `UsersPage` displaying dummy user data.
- [x] Feature: Row Actions (Edit/Delete).

### ✅ Phase 5: Forms & Settings
- [x] Lib: React Hook Form + Zod.
- [x] Page: `SettingsPage` (Profile form).
- [x] Feature: Form validation and toast notifications.