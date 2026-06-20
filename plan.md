# Plan: Grace for Purpose Ministries (GPM) App

Build a comprehensive Chinyanja Christian app featuring Bible access, daily devotionals, quizzes, hymns, and spiritual advice.

## Scope Summary
- **Bible:** Full 66 books, search, bookmarks, offline capability.
- **Daily Content:** Bible readings, verse of the day, commentaries.
- **Bible Quiz:** Categorized quizzes (Beginner to Advanced) with scoring.
- **Mood-based Advice:** Verses and prayers based on emotional state.
- **Prayers:** Categorized daily prayers (Morning, Evening, Healing, etc.).
- **Hymns:** Lyrics and placeholders for audio/sharing (Catholic, Protestant, etc.).
- **Devotionals:** Daily teachings and prayers.
- **Media:** Integration for "Grace for Purpose TV" (YouTube/Video links).
- **Admin & Accounts:** Localized simulation of user accounts and admin features (as per session constraints).
- **UI/UX:** Dark mode, multi-language support (Chinyanja, Chibemba, English), professional Christian design.

## Non-Goals
- Remote server-side persistence (Supabase/Postgres). All data persistence will use `localStorage`.
- Real-time push notifications (will use local browser notifications).
- Live streaming infrastructure (will use embedded links).
- Actual file downloads (will simulate or use browser save features).

## Assumptions & Open Questions
- **Data Source:** Since there is no database, we will use static JSON files for the Bible, hymns, and initial content.
- **Audio:** Audio playback will rely on external links or public assets.
- **Auth:** Simulated login state for "User Accounts" stored in `localStorage`.

## Affected Areas
- **Frontend (React):** New routing structure for all 10+ sections.
- **UI Components:** Custom cards for verses, audio player for hymns, quiz interface.
- **State Management:** LocalStorage for favorites, bookmarks, scores, and settings.
- **Language Support:** i18next or a custom hook for Chinyanja/Chibemba/English.

## Phases

### Phase 1: Foundation & Navigation (frontend_engineer)
- Set up routing with `react-router-dom`.
- Implement main shell (Bottom Navigation for mobile feel, Sidebar for desktop).
- Setup multi-language context/i18n.
- Implement Dark Mode toggle.
- **Deliverable:** Functional app shell with empty pages for all sections.

### Phase 2: Bible & Search (frontend_engineer)
- Create JSON-based Bible data structure (or fetch from public API if available).
- Implement Bible reader with chapter/verse selection.
- Add Search, Bookmark, and Favorites functionality (persisted to localStorage).
- **Deliverable:** Full Bible reading experience.

### Phase 3: Daily Content & Prayers (frontend_engineer)
- Build "Verse of the Day" and "Daily Reading" dashboard.
- Create Prayer categories and display prayer text.
- Implement "Daily Mood Bible Advice" selector and logic.
- **Deliverable:** Home dashboard and prayer center.

### Phase 4: Bible Quiz & Hymns (frontend_engineer)
- Build Quiz engine (question logic, scoring, "Certificate" generator).
- Create Hymns library with search and lyrics view.
- Basic Audio player component for hymns.
- **Deliverable:** Interactive quiz and hymn player.

### Phase 5: Media, Admin & Settings (frontend_engineer)
- "Grace for Purpose TV" video gallery.
- Contact Us page with social links.
- Mock "Admin Panel" to manage local content (stored in state/localStorage).
- Finalize Dark Mode and Language switcher.
- **Deliverable:** Complete feature set.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build shell, routing, and language support.
2. frontend_engineer — Implement Bible and Search features.
3. frontend_engineer — Build Daily Content, Prayers, and Mood features.
4. frontend_engineer — Build Quiz, Hymns, and Media sections.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1-5
- **Scope:** Complete UI/UX development using React and Tailwind. 
- **Files:** `src/App.tsx`, `src/components/*`, `src/pages/*`, `src/hooks/*`.
- **Depends on:** none
- **Acceptance criteria:**
    - App matches all 10 requested sections.
    - Chinyanja is the primary language, with English/Chibemba options.
    - Bible is readable and searchable.
    - Quiz works with scoring.
    - LocalStorage persists bookmarks and dark mode.
    - Design is professional and "Christian" themed (clean, gold/purple/white accents).

**Do not dispatch:**
- supabase_engineer (Out of scope)
