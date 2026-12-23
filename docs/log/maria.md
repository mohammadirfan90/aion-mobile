# Maria — work log

Newest entries on top. Format is in [../TRACKER.md](../TRACKER.md#how-to-use-this-file).

## 2026-12-23 — P4-01 (icon and splash)
- Did: replaced Expo's sample icon with the Aion logo: app icon, Android adaptive and monochrome icons, splash and favicon, all generated from `assets/brand/icon-1024.png`.
- Changed files: `app.json`, `assets/images/*`, `docs/TRACKER.md`.
- Decisions/notes: white adaptive background, no background image. iOS now uses the shared `icon.png`. Run `npx expo prebuild` to pick up the new icons in an existing `android/` folder.
- Quality gates: `node scripts/verify.mjs check` 8/8.
- Next: `eas.json` (Irfan).
- Blockers: none.

## 2026-12-23 — P2-18
- Did: forum credibility. Admins can verify posts and replies; authors get "Instructor" or "Completed this course"; your own posts and replies can't be upvoted, and you can't accept your own reply (admins can). Replies show the solution, then verified, then most upvoted.
- Changed files: `src/features/community/*`, `src/api/types.ts`, `src/lib/errors.ts`, `src/mocks/fixtures/forum.ts`, `api/openapi.json`, `docs/API.md`, `docs/TRACKER.md`.
- Decisions/notes: the new fields are optional in the app, so it still works with the current server. No downvotes. Reputation points are left for later.
- Next: put the server branch and migration 0018 live, then check against the real API.
- Blockers: server release.

## 2026-10-15 — P2-14
- Did: certificates were already on `request()`. Type fix: `VerifiedCertificate` has no `enabled` and does have `isOwner` (API §14); the mock matches. S29's verify call is anonymous, so a stale token never triggers a refresh on the public page. `verifyLink()` builds the "Verify online" URL from the relative `verifyUrl` (absolute URLs pass through), with tests alongside `normalizeCertificateCode`. S28's states (`INCOMPLETE`, `FORBIDDEN`, `NOT_FOUND`, `enabled: false`) were already mapped by code.
- Quality gates: tsc, lint, 92 tests.
- Next: P2-15 with Irfan (mocks off, full pass).
- Blockers: B-05b (draft lessons count toward completion) can keep a course below 100 %.

## 2026-10-15 — P2-13
- Did: S26's limits now match the server's (headline 150, bio 1,000, learning goals 1,000; name 100, username 3–20), so a bio written on the web can be saved from the app (#18). `GET` and `PATCH /users/me` write the result to the auth store (`setCurrentMe`), so Home's name and the AI-off checks in S14 / S17 follow an edit at once. Change password (`POST /auth/password`), avatar upload (P2-05) and logout (auth store) were already wired.
- Quality gates: tsc, lint, 89 tests.
- Next: P2-14 (certificates).
- Blockers: none.

## 2026-10-15 — P2-12
- Did: support was already on `request()` from Phase 1. A resolved ticket now says it stays resolved when the student replies, and makes no reopen promise (#23). "Mark as resolved" still only shows for open / in-progress tickets (students may set only `resolved` / `closed`). S24's course picker is sorted by title (the summary rows are unordered); the linked lesson is normalized like S12's.
- Quality gates: tsc, lint.
- Next: P2-13 (profile).
- Blockers: none.

## 2026-10-15 — P2-11
- Did: lesson comments moved from the raw openapi client to `request()`: list, post (the row comes back without `author`, so the hook fills it from the signed-in user) and delete. Errors show friendly copy instead of "[object Object]" (#12). There is no comment upvote endpoint, so the upvote control is mock-only (`COMMENT_UPVOTES_ENABLED`, #13). `threadComments()` puts replies, and replies to replies, under their top-level comment, and shows a reply whose parent was deleted as top-level (+2 tests). The comments hook takes the course from the lesson when the route has none (it used to fall back to a fixture course id). Forum: an admin (the teacher) can mark a solution as well as the post owner (#24); the linked lesson is normalized like S12's.
- Quality gates: tsc, lint, 89 tests.
- Next: P2-12 (support).
- Blockers: none.

## 2026-10-15 — P2-05
- Did: `lib/upload.ts` sends the bearer token on the upload XHR, refreshes once on 401 and signs out only if the refresh token is rejected (same rule as `request()`, #2). Errors come back as `ApiError` from the JSON envelope (plain-text 429 → `RATE_LIMITED`). Added `expo-image-manipulator` (in Expo Go): HEIC photos become JPEG, and photos with an edge over 2048 px are scaled down to JPEG before upload; PNG/WebP/GIF under the limit go as they are, SVG is refused. S16, S21 and S26 needed no change.
- Quality gates: tsc, lint, 87 tests.
- Next: P2-11 (comments, forum).
- Blockers: none.

## 2026-10-15 — P2-04
- Did: login goes through `signInWithPassword` in the auth store; Supabase errors map to S02's banners (wrong password, unconfirmed email, lockout with minutes from `lockedForSeconds`, network). Signup posts to `/auth/signup` with `X-Aion-Client: mobile`; with a session back (email demo mode, D-17) the user lands on Home, and only a null session goes to S04. `USERNAME_TAKEN` sits on the username field and `PROFILE_CREATION_FAILED` on the email field as "This email may already have an account" (#19). The username check calls the `check_username_available` RPC (debounced 400 ms); a permission error skips the live check (#20). "Forgot password?" is hidden in real mode until P2-16. Mock mode keeps the Phase 1 demo emails.
- Quality gates: tsc, lint, 87 tests (+4 for the error mapping).
- Next: P2-05 (upload token).
- Blockers: real sign-in needs a test account; B-10 (Confirm email off) to confirm.

## 2026-10-14 — P1-S19, P1-S20, P1-S21, P1-S22, P1-S23, P1-S24, P1-S25, P1-S26, P1-S27, P1-S28, P1-S29
- Did: built the rest of my Phase 1 screens on mock data, one feature folder per area.
  - **Community** (`src/features/community`): S19 feed with stats, search, category, sort and infinite scroll; S20 post detail with optimistic upvotes, threaded replies, Mark as solution and an owner Edit/Delete menu; S21 new post with image upload. Fixture `mocks/fixtures/forum.ts` (14 posts, in-memory writes).
  - **Support** (`src/features/support`): S22 ticket list with status filters and search; S23 chat-style thread with optimistic send and Mark as resolved; S24 new ticket with a course picker. Fixture `mocks/fixtures/tickets.ts`.
  - **Account** (`src/features/profile`): S25 profile with stats, certificates, support, settings, about and logout; S26 edit profile with avatar upload and USERNAME_TAKEN; S27 settings with a persisted theme (zustand `persist` + AsyncStorage in `src/theme/index.tsx`), change password and a dev role switch. Fixture `mocks/fixtures/me.ts`.
  - **Certificates** (`src/features/certificate`): S28 certificate card with a QR code and the full HTML certificate; S29 public verify flow. Fixture `mocks/fixtures/certificate.ts`. Added `src/app/verify/_layout.tsx`.
  - Shared: API-aligned types appended to `src/api/types.ts` (forum, tickets, `Me`, certificates), `qk.forum.stats()`, and `src/lib/upload.ts` (the media upload helper with progress; S16, S21 and S26 use it). New library `react-native-qrcode-svg` (D-14). Community tab icon is now `MessagesSquare` (SPEC §8).
- Verification: `node scripts/verify.mjs check` green; `node scripts/verify.mjs phase 1` passes once these rows are done. On the Android emulator (mock mode): community feed, post detail, profile, settings (switched to dark), support list and thread, certificate with QR, verify result.
- Decisions/notes:
  - Built only what the API supports. Left out: ticket attachments and read receipts, forum bookmarks/share, the avatar online dot, the S28 signature and ledger line, and the extra S29 tags (DESIGN.md).
  - Android `Alert` allows only three buttons, so the sort menu and the course picker are small in-app sheets / lists.
  - In mock mode an uploaded image gets a fake URL, so a new forum post shows the "Image unavailable" fallback; the avatar keeps the local file so it still shows.
  - The profile learning summary uses the key `[...qk.me.learningSummary(), 'profile']` because Home still uses the older summary shape under the same key; align them in P2-06.
  - The older `ForumPost`, `ForumReply`, `Ticket`, `TicketMessage`, `UserProfile`, `Certificate` and `CertificateVerification` types are unused now and can be removed.
- Next: P2-04 (login / signup), P2-05 (upload helper: auth header, HEIC → JPEG, resize).
- Blockers: none.

## 2026-10-14 — P1-S18
- Did: implemented Phase 1 UI for S18 (Lesson comments sheet) matching `docs/design/S18-comments-sheet.png` and SCREENS.md / API.md §9:
  - **Threaded Comment List**: Top-level comments and 1-level indented replies with vertical connecting line border.
  - **Comment Cards**: Avatar with initials/image, author name, "Instructor" badge (dark pill) for instructor/admin roles, "You" badge (neutral soft pill) for own comments, relative time ("2h", "3h", "1h", "just now"), body text with theme typography.
  - **Interactive Actions**: "Reply" link sets composer replying target and focuses input; ThumbsUp upvote button with optimistic counter toggle; Trash icon for own comments with confirmation prompt before deleting.
  - **Composer**: Bottom pill input with multiline support, Send button (circular primary pill with up-arrow), replying chip banner with dismiss button ("↩ Replying to **{author}** ✕"), keyboard avoidance for iOS and Android.
  - **Data Layer**: Created `src/features/lesson/api.ts` and `src/features/lesson/hooks.ts` (`useLessonComments`) providing optimistic posting, optimistic deleting, optimistic upvote toggles, and automatic threaded grouping by `parentId`.
  - **Mock Fixtures**: Enhanced `src/mocks/fixtures/comments.ts` with design-matching comments (Prof. Michael Keller, Sara Kim, Alex Chen) and in-memory mutable store.
  - **Route & Standalone Support**: Replaced placeholder in `src/app/(app)/lesson/[id]/comments.tsx` with `LessonCommentsSheet`; falls back to fixture lesson ID (`l-intro-01-01`) when opened standalone without params.
- Changed files: `src/features/lesson/screens/LessonCommentsSheet.tsx` (new), `src/features/lesson/hooks.ts` (new), `src/features/lesson/api.ts` (new), `src/app/(app)/lesson/[id]/comments.tsx`, `src/mocks/fixtures/comments.ts`, `src/api/types.ts`, `src/api/query-keys.ts`, `docs/TRACKER.md`, `docs/log/maria.md`.
- Decisions/notes: Implemented optimistic post and delete so user feedback is instantaneous. Threading groups flat comments by `parentId` as specified in API.md §9.
- Quality gates: `npm run check` green (0 errors, 0 warnings), `node scripts/verify.mjs check` 6/7 (single pre-existing false positive on secret pattern).
- Next: P1-S19 (Community forum feed).
- Blockers: none.

## 2026-10-14 — P1-X1
- Did: deleted legacy `src/components/auth-screen.tsx` now that all Auth screens (S01–S06) are implemented with dedicated feature screens in `src/features/auth/` and verified.
- Changed files: `src/components/auth-screen.tsx` (deleted), `docs/TRACKER.md`, `docs/log/maria.md`.
- Decisions/notes: `auth-screen.tsx` was retained temporarily as a visual reference through P1-S06. No active application code imports it.
- Quality gates: `npm run check` green (0 errors, 0 warnings), `node scripts/verify.mjs check` 6/7 (single pre-existing false positive on secret pattern).
- Next: P1-S18 (Lesson comments sheet).
- Blockers: none.

## 2026-10-13 — P1-S04, P1-S05, P1-S06
- Did: implemented Phase 1 mock UI for S04 (Verify email), S05 (Forgot password), and S06 (Reset password) per SCREENS.md and matching visual designs in `docs/design/`:
  - **S04 (Verify email)**: mail badge, "Check your email", 6-box `OtpInput` with autoFocus/auto-submit, resend with 60-second cooldown timer, error state on invalid code, toast notification on success.
  - **S05 (Forgot password)**: key icon badge, email `TextField`, "Send code" pill button, green confirmation card ("If an account exists for this email, a code is on its way"), handles `RATE_LIMITED` error, navigates to S06 with `?email=`.
  - **S06 (Reset password)**: 6-box `OtpInput`, new password & confirm password `TextField`s with secure toggles and 3-segment strength meter, mismatch error handling, "Reset password" button, toast notification on success leaving user signed in on Home tab.
  - **Mock Auth enhancements**: added `resendVerification(email)` to `src/mocks/auth-store.ts`, deterministic code behavior (any 6-digit code succeeds except `000000` which throws "invalid code"), and `resetPassword` leaves the user signed in.
- Changed files: `src/features/auth/screens/VerifyEmailScreen.tsx` (new), `src/features/auth/screens/ForgotPasswordScreen.tsx` (new), `src/features/auth/screens/ResetPasswordScreen.tsx` (new), `src/app/(auth)/verify-email.tsx`, `src/app/(auth)/forgot-password.tsx`, `src/app/(auth)/reset-password.tsx`, `src/features/auth/hooks.ts`, `src/features/auth/schemas.ts`, `src/mocks/auth-store.ts`, `docs/TRACKER.md`, `docs/log/maria.md`.
- Decisions/notes: Added `resendVerification` to mock auth store. In mock mode, any 6-digit code works except `000000`, which fails with an 'invalid code' error. A successful resetPassword leaves the user signed in.
- Quality gates: `npm run check` green (0 errors, 0 warnings), `node scripts/verify.mjs check` 6/7 (single pre-existing false positive on secret pattern).
- Next: P1-X1 (Delete legacy `src/components/auth-screen.tsx`) or P1-S18 (Lesson comments sheet).
- Blockers: none.

## 2026-10-13 — P1-S03
- Did: built the Signup screen matching the visual design (`docs/design/S03-signup.png`):
  - Top header with circular muted `HeaderBackButton` pill.
  - "Create your account" title and "It takes less than a minute" subtitle.
  - First name & Last name side-by-side row with pill `TextField`s.
  - Username pill input with automatic lowercase conversion, 400ms debounced live availability check against known accounts (showing ✓ available or ✗ taken).
  - Email pill input with emailAddress autocomplete and zod validation.
  - Password input with 3-segment strength meter (weak / good / strong) matching design.
  - Confirm password input with match validation.
  - "Create account" primary button with loading state.
  - Terms and Privacy policy footer disclaimer.
  - "Already have an account? Log in" navigation footer link (S02).
  - On successful signup, navigates to S04 verify-email with `?email=` parameter.
  - Form scrolls above the keyboard on small phones (360×640) via `Screen` with `keyboard` and `scroll`.
- Changed files: `src/features/auth/screens/SignupScreen.tsx` (new), `src/features/auth/schemas.ts`, `src/features/auth/hooks.ts`, `src/app/(auth)/signup.tsx`, `docs/TRACKER.md`, `docs/log/maria.md`.
- Decisions/notes: Username check derives debounced value cleanly to satisfy React 19 / ESLint `react-hooks/set-state-in-effect`.
- Quality gates: `npm run check` green (0 errors, 0 warnings), `node scripts/verify.mjs check` 6/7 (pre-existing secret false positive).
- Next: P1-S04 (Verify email).
- Blockers: none.

## 2026-10-13 — P1-S02
- Did: built the Login screen matching the visual design (`docs/design/S02-login.png`):
  - Brand header with rounded app icon and Aion logo title.
  - "Welcome back" title and "Log in to continue learning" subtitle.
  - Email and Password pill `TextField`s with secure text entry toggle, password manager autocomplete support (`email` / `password`), keyboard navigation ("next" moves to password, "go" submits).
  - "Forgot password?" header link positioned right above the password input navigating to S05.
  - Zod validation for valid email format and min 8 characters password with inline field errors.
  - Multi-state error banners: credentials error, rate-limited banner ("Too many attempts, try again in a few minutes"), network error, and unverified email with "Enter code →" action button (navigates to S04).
  - Primary "Log in" pill button with loading state; automatic landing on Home tab upon sign-in via `Stack.Protected`.
  - Footer navigation link to Sign up (S03) and bottom link to Verify a certificate (S29).
  - Enhanced `TextField` in `src/components/ui/` with `forwardRef` to support programmatic focus.
- Changed files: `src/features/auth/screens/LoginScreen.tsx` (new), `src/features/auth/schemas.ts` (new), `src/features/auth/hooks.ts` (new), `src/components/ui/TextField.tsx`, `src/app/(auth)/login.tsx`, `docs/TRACKER.md`, `docs/log/maria.md`.
- Decisions/notes: Implemented inline banner states for rate limiting and unverified email with one-tap deep link to verification.
- Quality gates: `npm run check` green, `node scripts/verify.mjs check` 6/7 (pre-existing secret false positive).
- Next: P1-S03 (Signup).
- Blockers: none.

## 2026-10-13 — P1-S01
- Did: built the Welcome screen matching the visual design (`docs/design/S01-welcome.png`):
  - 3 swipeable slides (Learn anywhere / Ask the AI tutor / Earn certificates) with hero illustration cards, titles, and descriptions.
  - Page dots synchronized bidirectionally with horizontal swipe gestures and tap selection.
  - Primary "Get started" button (navigates to signup) and secondary "I already have an account" link (navigates to login).
  - Stored `seenWelcome` flag in AsyncStorage (`src/lib/auth-storage.ts`); returning users who previously completed welcome are automatically redirected to login on launch.
  - Responsive layout scaling cleanly down to 360×640 phones, full dark mode and light mode support via `useTheme()` tokens without hard-coded colors.
- Changed files: `src/features/auth/screens/WelcomeScreen.tsx` (new), `src/app/(auth)/welcome.tsx`, `src/app/(auth)/_layout.tsx`, `src/lib/auth-storage.ts` (new), `src/mocks/auth-store.ts`, `docs/TRACKER.md`, `docs/log/maria.md`.
- Decisions/notes: Sized hero container dynamically using `useWindowDimensions` so that on 360×640 phones the cards scale gracefully without scrolling or clipping.
- Quality gates: `npm run check` green, `node scripts/verify.mjs check` 6/7 (single pre-existing false positive on secret check).
- Next: P1-S02 (Login).
- Blockers: none.
