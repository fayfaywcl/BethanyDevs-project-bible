# Rooted Mobile

Rooted is a native iOS and Android app built with Expo SDK 59, React Native, and TypeScript.

## Run the app

1. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
2. Run `npm install` and `npm start`. If your phone cannot reach the computer over Wi-Fi, use `npm run start:tunnel`.
3. Open the project in Expo Go or a development build. Use `npm run android` or `npm run ios` to open a platform target when its emulator/toolchain is available.

Only the Supabase publishable key belongs in the client. Never put a service-role key in an Expo public environment variable.

## Gamification implementation

- `src/types/gamification.ts` defines learning, reward, quest, and progress types.
- `src/data/learning.ts` contains the two starter learning paths, achievements, and quests.
- `src/services/gamification.ts` contains XP, level, timezone-aware date, streak, and AsyncStorage demo-persistence helpers.
- `src/hooks/useGamification.ts` coordinates lesson completion, quest progress, and achievements.
- `src/components/` contains native screens and reusable path, XP, streak, quest, badge, and celebration components.
- `src/lib/supabase.ts` keeps the existing `learning_paths` connection and configures native Supabase auth persistence through AsyncStorage.

Gamification progress is currently demo data stored on the device under `rooted-gamification-demo-v1`. It is not a permanent or secure account ledger. Same lesson and quest rewards are idempotent in the demo ledger. Do not promote local values to trusted account progress.

## Supabase integration still needed

1. Confirm the `learning_paths` row fields (`id`, `title`, `description`, `level`, and `display_order`) and map remote lessons if lesson data already exists.
2. Add authenticated activity, XP ledger, study-day, quest-claim, and achievement tables with row-level security.
3. Add idempotent security-definer RPCs that validate activity and quest eligibility, choose XP amounts server-side, and write streak and achievement changes atomically.
4. Connect RPCs to the signed-in Supabase Auth user and replace demo AsyncStorage progress with server-backed reads and writes.
5. Decide the account timezone policy and optional streak-protection rules before enabling cross-device streaks.

XP, streaks, badges, and rankings describe learning activity only. They do not describe a person's faith or spiritual maturity.
