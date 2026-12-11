# Gym Tracker 3.0 UI redesign

Vanilla HTML/CSS/JS, no framework, no new dependencies.

## Files
| File | Status | Notes |
|---|---|---|
| `index.html` | rewritten | Shell only; CSS/JS moved to separate files |
| `css/app.css` | new | Design tokens, layout, components (mobile-first, sidebar from 900px) |
| `js/storage.js` | new | Data layer: `gym_tracker_v2` key, `gt101` migration, backup format. Logic copied unchanged; adds `normalise()` for partial backups |
| `js/icons.js` | new | Inline SVG icon set |
| `js/app.js` | new | Views, SVG charts, events, timers |
| `sw.js` | modified | Cache bumped to `gym-tracker-3.0`, new asset list |
| `manifest.webmanifest` | modified | Only `background_color` / `theme_color` changed to `#0e1013` |
| `icons/*`, `.github/workflows/*`, README, CHANGELOG | untouched | |

## Behaviour changes (all additive)
- Planner: move exercises up/down
- Library screen with search, muscle filter and detail sheet
- History screen with session detail and delete
- Muscle-split, body-weight and waist charts
- Restore now normalises missing fields
- Emoji icons in the UI replaced by SVG (the `icon` field stays in saved data)

## Illustration update (v3.1)
- `img/exercises/seated-cable-row.png` (512x512, transparent PNG) is mapped by exact name to **Seated cable row** only (`ILLUSTRATIONS` in `js/icons.js`).
- Shown in library cards, planner rows, workout exercise cards and the library detail sheet (`.exercise-icon`, `.exercise-detail-image`). If the file fails to load, the vector tile is shown instead of a broken image.
- **Not used:** the dumbbell-row illustration. There is no exact "Chest-supported dumbbell row" exercise (the database only has "Chest-supported row machine"), so it is left unwired. The other uploaded images (leg press, triceps pushdown, chest press machine, standing calf raise, dumbbell shoulder press, barbell row) were not part of the request.
- `sw.js`: cache `gym-tracker-3.1`, image added to precache list.

## Illustration update (v3.2)
Mapped by exact exercise name (all transparent 512px PNGs in `img/exercises/`):
- Seated cable row, Seated chest press machine, Leg press machine, Cable triceps pushdown.
- Unused (no exact exercise in the database): Chest-supported dumbbell row, dumbbell shoulder press, barbell bent-over row, standing dumbbell calf raise.
- `sw.js` cache bumped to `gym-tracker-3.2`.

## Illustration update (v3.3)
15 illustrations from exercises.zip mapped by exact exercise name (cropped, transparent, 400px PNG in `img/exercises/`):
Seated chest press machine, Pec deck machine chest fly, Incline chest press machine, Shoulder press machine, Machine lateral raise, Reverse pec deck, Cable triceps pushdown, Overhead cable triceps extension, Seated cable row, Biceps curl machine, Preacher curl machine, Leg press machine, Hack squat machine, Leg extension machine, Lying leg curl machine.
Ignored (duplicate or no matching exercise): 2nd cable row, 2nd leg press, barbell row, dumbbell shoulder press, standing dumbbell calf raise, chest-supported dumbbell row.
Exercises with no illustration keep the vector tile: Cable crossover, Lat pulldown, Neutral grip lat pulldown, Chest-supported row machine, Plank, Cable Pallof press, Reverse crunch, Seated leg curl machine, Hip thrust machine, Leg press calf raise, Seated calf raise machine, Dumbbell exercise.
`sw.js` cache bumped to `gym-tracker-3.3`.

## Illustration update (v3.4)
- Added `lat-pulldown-machine.png` (used for **Lat pulldown machine** and **Neutral grip lat pulldown**) and `cable-crossover.png` (**Cable crossover**). Cache `gym-tracker-3.4`.

## v3.5
- New illustrations: Seated leg curl machine, Cable Pallof press.
- Removed from the library and default routine: Dumbbell exercise, Hip thrust machine, Reverse crunch, Plank, Chest-supported row machine.
- Existing devices: those five are stripped once from the saved routine on first load (flag `gym_tracker_cleanup_v1`) and from any restored backup. Logged workout history is never modified.
- Cache `gym-tracker-3.5`.

## v3.6
- New illustration: Seated calf raise machine.
- Removed "Leg press calf raise" from the library and default routine; stripped once from saved routines (flag `gym_tracker_cleanup_v2`) and from restored backups. History untouched. Cache `gym-tracker-3.6`.


## Additive update (v3.7)
- Added autosaved notes to an active workout; notes are retained with completed sessions and shown in workout history.
- Added custom Library exercises with name, target body part, rep range, rest period, gallery-selected illustration and optional video URL.
- Added editing and removal for custom Library exercises. Built-in exercises can be hidden from the Library without deleting them from existing plans or workout history.
- Added a Video button beside exercise names in both the selected-day Train view and active workout view.
- Custom exercise illustrations are resized/compressed before being stored in the existing local browser storage.
- Existing `gym_tracker_v2` storage key, version 2 data schema, profiles, routines, sessions and measurements are retained; new fields are optional and normalized when older data is loaded.
- Service-worker cache bumped to `gym-tracker-3.7`.


## Library update (v3.8)
- Built-in and custom Library exercises can now be edited; the edit form includes a video URL field.
- Video links saved for built-in exercises are also resolved by name in existing planner/workout copies, so their Train video buttons appear without re-adding the exercise.
- The Library action is labelled **Delete**. Deleting a built-in exercise hides it from the Library; deleting a custom exercise removes its Library entry. Existing plan copies and workout history are retained.
- The Library detail view now lets the user select any weekday (Sunday–Saturday) before adding the exercise to the plan.
- Service-worker cache bumped to `gym-tracker-3.8`; local storage key and schema remain unchanged.
