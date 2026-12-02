# LUMINA — Personal OS

> **Organize Everything. Achieve More.**
> A production-ready, offline-first personal operating system uniting tasks, goals, rich notes, and an extensible AI workspace—built with Next.js 15, Tailwind CSS, Framer Motion, Zustand, Dexie (IndexedDB), and Capacitor 8.

## Architecture & Folder Structure

```text
src/
├── app/                      # Next.js 15 App Router pages & layouts
│   ├── (workspace)/          # Authenticated workspace shell (Sidebar + BottomNav + TopBar)
│   │   ├── dashboard/        # Overview: Today Tasks, Goals, AI card, Notes, Activity, Stats
│   │   ├── tasks/            # Drag-and-drop Task Manager (@dnd-kit)
│   │   ├── goals/            # Goals & Milestones with animated CircularProgress
│   │   ├── notes/            # TipTap rich text editor, search, categories, pin
│   │   ├── ai/               # Premium AI Workspace & conversation history
│   │   ├── settings/         # Profile, Theme, Effects quality, Notifications, Storage
│   │   └── admin/            # Admin Control Center (user management & system settings)
│   ├── login/                # Sign In + quick demo account switcher
│   ├── signup/               # Account registration
│   ├── forgot-password/      # Password reset flow
│   ├── globals.css           # Design tokens, glassmorphism utilities, aurora keyframes
│   ├── layout.tsx            # Root layout (Geist fonts, PWA metadata, viewport)
│   ├── providers.tsx         # ThemeProvider, MotionConfig, Toaster, SW registration
│   └── page.tsx              # Public Landing Page
├── components/
│   ├── layout/               # SidebarNav, BottomNav (mobile), TopBar
│   ├── motion/               # AuroraBackground, GlassCard, MagneticButton, PageTransition
│   └── shared/               # RoleGuard, ThemeToggle, ApkDownloadButton, ApkComingSoonModal,
│                             # InstallPrompt, SplashScreen, CommandPalette, CircularProgress
├── features/
│   └── landing/              # LandingPage (Hero, 3D floating cards, Features, Pricing, Footer)
├── hooks/                    # useHydrate, useOnlineStatus, useHaptics
├── lib/                      # constants.ts, roles.ts, native.ts
├── services/                 # db.ts (Dexie), sync.ts (offline queue), ai.ts, auth.ts
├── store/                    # Zustand stores (useAuthStore, useAppStore, useUIStore)
├── types/                    # Domain TypeScript interfaces
└── utils/                    # cn.ts, date.ts, format.ts, id.ts
```

## Theme & Design System

- **Dark Mode**: `#050816` deep space canvas with drifting GPU-accelerated aurora blobs (`#7C3AED` violet, `#00D4FF` cyan, `#00FFA3` emerald).
- **Light Mode**: Clean `#F6F7FB` off-white canvas with soft glass surfaces.
- **Glassmorphism**: `24px` backdrop blur, `28px` border radius, `1px solid rgba(255,255,255,0.15)` border, and `data-effects="lite"` battery-saving mode.
- **Switching**: Managed by `next-themes` (`dark` | `light` | `system`) with animated pill indicator.

## State Management & Offline-First Sync

- **IndexedDB (Dexie)**: All entities (`users`, `projects`, `tasks`, `goals`, `notes`, `activities`, `conversations`, `messages`, `preferences`, `systemSettings`, `syncQueue`) are persisted locally.
- **Zustand**: `useAppStore` and `useAuthStore` provide reactive state, optimistic updates, and automatic hydration on boot.
- **Sync Queue**: Every local mutation enqueues a `SyncOperation` in `db.syncQueue`. When connectivity returns (`useOnlineStatus`), `flushSyncQueue()` replays pending operations to `NEXT_PUBLIC_SYNC_ENDPOINT` if configured.

## Android APK Preparation (Capacitor)

1. Build the static export for mobile:
   ```bash
   npm run build:mobile
   ```
2. Sync web assets to Android:
   ```bash
   npx cap add android   # first time only
   npx cap sync android
   ```
3. Build the APK (requires Android Studio / JDK + Gradle):
   ```bash
   npm run apk:debug     # or npm run apk:release
   npm run apk:publish   # copies APK to public/releases/lumina.apk
   ```
   If `public/releases/lumina.apk` is not present, clicking **Download APK** gracefully opens the **Android APK Coming Soon** modal.

## Vercel Deployment

1. Push this repository to GitHub.
2. Import the project in Vercel (`Framework Preset: Next.js`).
3. Optional environment variables:
   - `NEXT_PUBLIC_AI_ENDPOINT`: Your custom AI/LLM backend endpoint.
   - `NEXT_PUBLIC_SYNC_ENDPOINT`: Your backend sync endpoint.
4. Deploy—`vercel.json` is preconfigured with headers for `/sw.js`, `/manifest.webmanifest`, and `/releases/*.apk`.

## Future AI Integration Roadmap

- `src/services/ai.ts` exposes `sendAIRequest(payload)` with workspace context (`taskCount`, `goalCount`, `noteCount`).
- Set `NEXT_PUBLIC_AI_ENDPOINT` to any OpenAI/Anthropic/Gemini proxy or Vercel Edge Function to enable live cloud inference without changing any UI code.
