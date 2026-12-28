# Macro — one-tap nutrition logger

A small, fast, offline-first PWA for logging calories + protein from a personal food
database. Built mobile-first for iPhone (add to home screen). Bilingual (Hebrew / English),
RTL-aware. No backend, no login, no tracking — data lives on the device (IndexedDB).

Design language: the labs.google system (cream ground, soft-charcoal ink, Onest type,
flat geometric shapes).

## What it does
- **One-tap logging** of repeat meals from a frequency-ranked tile grid.
- **Live daily rings** — protein and calories vs editable targets (fresh install starts at
  1400 kcal / 150 g; a stored value always wins).
- **Food database** of ~55 seeded Israeli/protein-forward foods + combos; add/edit your own.
- **Food with a label**: copy two numbers (calories and protein per 100 g, 100 ml or unit), say
  how much of the package was eaten, and it is logged and saved for next time.
- **A dish without a label**: photograph or describe it, and the Gemini API lists its ingredients
  with amounts to correct. Then choose how much of it was eaten. Estimates count in the day and
  are marked, with a dashed arc in the rings. Without a key or a network, the same list can be
  filled in by hand, or the dish is logged and its estimate is added later.
- **Amounts**: a food measured in grams or ml is logged in its last amount, and tapping the
  number in the diary changes it.
- **Paste-parse**: paste a reply with calories and protein into the food form to fill it.
- **Undo**, per-entry quantity, day navigation.
- **Backup**: one-tap share to Files/Drive, optional daily auto-backup to Google Drive, and
  JSON export/import.
- **Offline**: installs to the home screen and works with no network (service worker). Only
  the estimates need a connection.

## Run locally
```bash
cd ~/Developer/macro
python3 -m http.server 8765
# open http://127.0.0.1:8765
```
Must be served over http(s), not opened as a `file://` (the seed DB is fetched).

## Structure
```
index.html              app shell (markup + i18n hooks)
styles.css              bespoke mobile styles on labs tokens
app.js                  data, amounts, day, search, settings, backup
estimate.js             Gemini request, monthly budget, dishes waiting for an estimate
flow.js                 screens for food that is not in the database, and for amounts
assets/labs-font.css    embedded Onest (LabsSans) font
data/seed-foods.json    initial bilingual food database
data/basics.json        14 basic ingredients, added once; in the grid only after first use
manifest.webmanifest    PWA manifest
sw.js                   service worker (offline shell; bump CACHE and every ?v= together to ship)
icons/                  app icons (512 / 192 / 180)
```

## Data model
- **foods**: `{id, name_he, name_en, kcal, protein_g, carbs_g?, fat_g?, serving_label, kind, components, category, favorite, use_count, last_used}` — `carbs_g`/`fat_g` are optional; unset means *unknown*, which is not the same as 0. They are captured but deliberately not shown on the main screen, so the seeded foods can't render a misleading zero.
- **days**: `{date, entries:[{eid, food_id, name_he, name_en, kcal, protein, carbs, fat, qty, at}]}` — macros are snapshotted at log time, so editing a food never rewrites history.
  Optional on an entry: `unit, per` (the amount is `qty × per`); `dish, part` (the list of
  ingredients and the part eaten); `pending` (waiting for an estimate, not counted) and `arrived`.
- Optional on a food: `last` (last amount logged), `pack`, `pack_units`; `kind:'dish'` with `dish`
  and `last_part`; `basic`.
- **meta/drafts, meta/ai, meta/photo:…**: an unfinished dish, the month's estimate spending, and
  photos still needed. **Never** in a backup.
- **meta/settings**: targets + language. Included in every backup.
- **meta/secrets**: Gemini API key, model, an old Anthropic key if one was saved before 1.2 (unused, never sent, deleted in Settings), Google OAuth client ID, Drive file id + last-backup time. **Never** serialised into a backup, a share sheet, or Drive — `buildBackup()` is the single place a payload is built and it never reads this record.

Adding `carbs_g`/`fat_g` needed no `DB_VER` bump: IndexedDB object stores are schemaless, so
records simply gained fields. Bump `DB_VER` only for a new store or index.

## Setup for the optional bits
Both are off until configured, and the app works fully without either.

- **AI estimates**: need a Gemini API key from [Google AI Studio](https://aistudio.google.com).
  Paste it into Settings; it stays in this device's IndexedDB and goes only to Google. Default
  model is `gemini-3.8-flash`, editable in Settings. The app holds itself to $1.5 a month at the
  paid price, spread over the days. With billing on the project, Google does not use the photos to
  improve its products; with a free key it does, and people may review them. A spend cap can also
  be set in AI Studio. Keep it a little above $1.5, so the app's own ceiling, which explains itself, comes first.
- **Google Drive backup** — create an OAuth 2.0 Client ID (type *Web application*) in a
  Google Cloud project with authorized JavaScript origin `https://<user>.github.io`, and
  paste the client ID into Settings. The client ID is public by design, so unlike the API
  key it is safe to commit. Scope is `drive.file`, so the app only ever sees the one backup
  file it created. Note a browser client gets no refresh token: the access token lasts about
  an hour, so occasional reconnecting is expected — the share-sheet export is the fallback
  that always works, offline and without auth.

## Roadmap
- **Phase 2 — weekly sync to the vault + Coach.** Now that the daily log lands in Drive, a
  local `/nutrition-sync` command on the Mac can pull it into the Obsidian `20 Health/Logs/`
  notes, so the Coach agent reads real per-day protein/kcal. Health data stays local.

Personal project. Contains no health data in source — the database of *what was eaten* lives
only on-device and (later) in the local Obsidian vault.
