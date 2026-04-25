# Territory Runner Pro

This is a strengthened mobile MVP for iOS and Android using Expo, Supabase, and Mapbox.

## What is improved

- Cleaner modular architecture (`services`, `hooks`, `components`, `screens`)
- Better run tracking flow with pause/resume support
- GPS quality filtering to reduce noisy points
- Dedicated run history screen
- Stable auth/session bootstrapping

## Setup

1. Copy envs:

```bash
cp .env.example .env
```

1. Install dependencies:

```bash
npm install
```

1. Run:

```bash
npm run android
# or
npm run ios
```

## Supabase SQL

Use your existing SQL from `territory-runner-all-in-one.md`:

- `schema.sql`
- `rpc.sql`

After applying SQL, ensure RPCs exist:

- `start_run`
- `track_point`
- `finish_run`
- `get_grids_around`

