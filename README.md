# Loris BD — লজ্জাবতী বানর 🌙

Offline bilingual (EN/বাংলা) field guide to the **Bengal slow loris** (*Nycticebus bengalensis*), Bangladesh's shy, venomous, Endangered night primate.

## Problem
The Bengal slow loris is little known, often confused with the pygmy slow loris in photos and the illegal pet trade, and its exact locations must not be shared. There is no small offline Bangla-first guide that explains what it is, why it must never be touched or bought, and how to watch for it responsibly.

## Features
1. **Guide** — what it is, a prominent venom warning (brachial-gland toxin + saliva; the only venomous primates), diet (tree gum specialist), threats, 6 verified facts, timeline (1800 / 2001 / 2020).
2. **Compare** — the Bengal slow loris (in Bangladesh) vs pygmy slow loris and grey slender loris (neighbours, **not** in Bangladesh), with search (EN/বাংলা/scientific) and status filter.
3. **Identify** — 3-question helper (size, face, tail) ranking the three lorises with a match score.
4. **Night Watch** — planner scoring moonlight, season and canopy into a 0–100 score, band and suggested nights, with responsible-watching tips.
5. **Sightings** — private on-device log (localStorage only) with validation, delete, JSON export, strict import and typed-DELETE erase. No location is ever sent anywhere.
6. **Quiz** — 10 questions from the verified facts, explanations, best score saved.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, responsive, zero network requests.

## Verified facts (checked 2026-12-13)
26–38 cm, 1–2.1 kg (largest slow loris); IUCN Endangered (2020 assessment, suspected >50% decline); CITES Appendix I; up to ~20 years; recognised as a full species in 2001; described by Lacépède in 1800; pygmy slow loris adults under 500 g. Sources: IUCN assessment via Wikipedia "Bengal slow loris", and *Illegal Hunting of the IUCN-Listed Endangered Bengal Slow Loris* (PMC12099303, 2025). No population count is claimed — none is reliably published for Bangladesh.

## Stack
Vanilla HTML/CSS/JS, no dependencies, no build step. Logic in `js/app.js` is unit-testable in Node (`module.exports` guard).

## Prerequisites
Any modern browser. Node.js only for running tests.

## Install / run
Open `index.html` directly, or serve the folder:
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Environment
None. No secrets, no API keys, no network calls.

## Testing
```bash
node tests/run-tests.js   # 31 unit checks
node tests/smoke.mjs      # 28 headless-Chrome checks @1280 + @390 (needs Playwright chromium_headless_shell cache)
```
See `TEST_RESULTS.md` for the recorded run.

## Deployment
Static site: GitHub Pages (public repo) or any static host. Works from `file://` offline.

## Limitations
- Identification helper is a guide, not a certain ID from a photo.
- Night-watch score is a planning heuristic, not a sighting guarantee.
- Sightings are stored only in the browser; clearing site data erases them (export JSON to back up).
- **Safety/legal:** never buy, touch, feed or keep a loris. It is venomous, Endangered, CITES Appendix I, and protected under Bangladeshi wildlife law. Report trade instead.

## Status
MUSE Project Factory run, 2026-12-13 14:00 slot. Built and tested locally; see ledger for publication status.
