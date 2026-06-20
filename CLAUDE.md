# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ Next.js version notice (read first)

This project uses **Next.js 16.2.9 + React 19.2** — a version with breaking changes from
older training data (APIs, conventions, file structure may differ). Before writing any
Next.js-specific code, consult `node_modules/next/dist/docs/` and heed deprecation notices.
This is reinforced by `AGENTS.md` (referenced from this file's `@AGENTS.md` history).

## Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Serve the production build
npm run lint     # ESLint (eslint-config-next, flat config in eslint.config.mjs)
```

No test runner is configured.

## What this is

A Japanese-language admin dashboard for managing university student part-time workers
(アルバイト管理システム). Two audiences share one app:
- **Admin** pages: dashboard (`/`), shift management (`/shifts`), attendance (`/attendance`),
  staff management (`/staff`).
- **Student** page: clock in/out (`/student`).

The whole app is currently **mock-data-driven with no backend**. It is designed to later swap
the mock layer for Neon (Postgres) — keep that migration path in mind.

## Architecture

- **Next.js App Router** under `src/app/`. Each route is a `page.tsx`. The root `layout.tsx`
  wraps everything in shadcn's `SidebarProvider` + `AppSidebar` + `SidebarInset`, so every page
  renders inside the persistent sidebar shell. Navigation items live in `src/components/app-sidebar.tsx`.
- **Data layer**: `src/lib/mock-data.ts` holds all seed data as exported arrays and exposes
  `getXxx()` accessor functions (`getKpi`, `getStudents`, `getPendingAttendance`, `getShifts`,
  `getTodayShifts`, `getAlerts`, `getWeeklyTrend`). **Always read data through these getters**, not
  the raw arrays — they are the single seam where Postgres fetching will be substituted.
- **Domain types**: `src/lib/types.ts` is the canonical source of truth for all entities
  (`Student`, `AttendanceRecord`, `Shift`, `AlertItem`, `DashboardKpi`, `TrendPoint`) and their
  status unions. Written to map cleanly onto a future DB schema — change types here first.
- **Formatting/labels**: `src/lib/format.ts` centralizes display formatting (`formatYen`,
  `formatHours`, `formatDelta`) and the Japanese label maps for status enums
  (`staffStatusLabel`, `attendanceStatusLabel`, `attendanceFlagLabel`, `shiftStatusLabel`).
  Use these maps instead of hardcoding Japanese status strings in components.
- **Components**: `src/components/ui/` is shadcn/ui (style `radix-nova`, base color neutral,
  lucide icons — see `components.json`). Feature components are grouped by domain folder
  (`dashboard/`, `attendance/`, `staff/`, `shifts/`, `student/`).

## Conventions

- Import alias `@/*` → `src/*` (see `tsconfig.json`). Aliases: `@/components`, `@/components/ui`,
  `@/lib`, `@/lib/utils`, `@/hooks`.
- Add shadcn components via the CLI so they land in `src/components/ui/` with project config.
- UI text is Japanese; domain notes worth knowing live in code comments (e.g. `yearlyIncome`
  tracks the ¥1,030,000 tax threshold / 103万円の壁).
- Merge Tailwind classes with `cn()` from `@/lib/utils`.
