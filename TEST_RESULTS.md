# Test Results — Loris BD (2026-12-13)

## Unit tests — `node tests/run-tests.js`
31/31 passed. Covers: 3 lorises with exactly 1 in Bangladesh, scientific names,
Bengal 26–38 cm / 1–2.1 kg, pygmy under 500 g, search EN/বাংলা/scientific,
status filters, identify (bengal 8/8, pygmy, slender 8/8), night score
(dark winter full canopy = 100 excellent; full-moon monsoon gap = 5 poor;
invalid inputs rejected; nights 1–7), Bengali digits, date validation
(impossible/future rejected), sighting validation, strict import, quiz
10 questions perfect-score, i18n key parity, facts/timeline counts.

## Smoke tests — `node tests/smoke.mjs` (headless Chrome, raw CDP)
28/28 passed (14 checks × 1280px and 390px): title, 6 tabs, 6 fact cards,
"26–38" present, no horizontal overflow, 3 compare cards, search "pygmy"
filters to 1, identify ranks Bengal Slow first, night score /100 shown,
sighting persisted to localStorage, quiz 4 options, Bangla toggle
(লজ্জাবতী + lang=bn), 0 page errors, 0 HTTP network requests.

## Hand-verified
- Guide facts match sources checked 2026-12-13 (see README).
- No fabricated population figure is shown anywhere.
