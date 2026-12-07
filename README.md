# Fitness-Tracker
Fitness tracker, super basic functionality.

## Usage
Open `index.html` in any browser. No install or server needed.

- Log a workout step by step: type the exercise → the sets appear → once a set has reps, notes/date/Save appear
- Each set has its own reps and weight (blank weight = bodyweight); **Add set** copies the previous set
- Exercises you've done before are pre-filled from last time, with a "Last time" reminder
- History grouped by day (Today, Yesterday, …), with a filter by exercise and tap-twice-to-delete
- Exercise names you've used before are suggested as you type
- Export everything to CSV (one row per set)
- Light/dark mode button (follows your system setting until you pick one)

Data is saved in your browser's `localStorage`, so it stays on that browser/device.
Use **Export** to back it up.

## Install on your phone
The app is a Progressive Web App (PWA): once it's hosted over HTTPS (for example with
GitHub Pages), you can add it to your home screen and it opens full-screen like a native
app and works offline.

- **iPhone (Safari):** Share → *Add to Home Screen*
- **Android (Chrome):** menu ⋮ → *Install app* / *Add to Home screen*

### Hosting with GitHub Pages
Repo **Settings → Pages → Build and deployment**: Source *Deploy from a branch*,
pick the branch and `/ (root)`, save. The app is then at
`https://<user>.github.io/fitness-tracker/`.

When you ship changes, bump `CACHE` in `sw.js` (e.g. `fitness-tracker-v2`) so installed
copies pick up the new version.
