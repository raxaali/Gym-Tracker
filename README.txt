GYM TRACKER 2.0 — PERSONAL WORKOUT TRACKER

This is an installable Progressive Web App (PWA) designed for iPhone Safari and desktop browsers.

FEATURES
- Home dashboard with weekly training summary and five-day plan
- Five-day Push / Pull / Legs A / Upper Body / Lower Body split
- Wednesday and Saturday recovery days
- Three working sets per exercise by default
- Workout session logging for weight, reps and completed sets
- Save notes with each workout session and review them in workout history
- Add custom Library exercises with a body-part target, gallery illustration and exercise video URL
- Edit or remove custom Library exercises, and hide built-in Library entries without deleting existing workout records
- Open exercise demonstration videos from buttons beside exercise names in the Train tab
- In-progress session persistence across refreshes
- Add sets, add exercises, edit exercise names, muscles, reps, rest and set targets
- Rest timer, elapsed session timer and workout completion
- Routine editor and exercise library
- Workout history, volume chart and personal records
- Body weight and waist measurements
- Dark/light theme
- JSON backup and restore
- Offline app shell after first successful load

INSTALL ON IPHONE
1. Host the folder contents on an HTTPS website (GitHub Pages is suitable).
2. Open the website in Safari on iPhone.
3. Tap Share, then Add to Home Screen.
4. Launch Gym Tracker from the Home Screen.

GITHUB PAGES
Upload the CONTENTS of this folder to the root of your repository (index.html, manifest.webmanifest, sw.js and icons folder). Do not upload the parent folder as a nested directory unless you also change the Pages URL.

DATA & PRIVACY
Workout data is stored in localStorage on this browser/device. Custom exercise details, compressed gallery illustrations and workout notes are stored locally too. Exercise videos are saved as URLs and opened in a new tab; video files are not uploaded. No account, cloud sync, analytics, or social feed is included. Export JSON backups from Profile > Export backup. Backups are not automatically synchronized between devices.

MIGRATION
On first launch, the app attempts to import the active profile, five-day routine, logs and body measurements from the previous Gym Tracker localStorage key (gt101). The new app stores its data separately under gym_tracker_v2. Keep an export of your previous version before switching devices or clearing browser data.

VERSION
3.7 — Hevy-inspired personal workout experience, with original Gym Tracker branding and interface.
