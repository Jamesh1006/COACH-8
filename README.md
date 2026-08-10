# Overload Coach — downloadable web app

A self-contained HTML/CSS/JavaScript workout tracker inspired by the supplied Overload Coach reference image.

## Included
- Home dashboard with overall rank, XP progress, body-part rankings and body-map styling
- Workouts: Today / History / Calendar
- Exercise logging with weight, reps, sets, RIR, target range and notes
- Next-time recommendation
- Add exercise flow
- Programs: Push/Pull/Legs, Upper/Lower, Full Body 3x
- Personal Records list
- Profile / rank progression
- Export backup to JSON
- Import backup from JSON
- LocalStorage persistence
- Responsive layout for desktop and mobile
- PWA manifest for installable/mobile-style use

## Run
Open `index.html` in a browser.

For best PWA behavior, serve the folder with any simple static server, e.g.
`python -m http.server 8000`
then visit `http://localhost:8000`.

No external libraries or network connection are required.


## New in this version
- Added a dedicated **Overload Advisor** tab.
- Tracks weight, reps, target rep range, RIR, sets, tempo, pain/discomfort, rep quality and recent trend.
- Gives an exercise-specific recommendation: **Add Weight**, **Add Reps**, or **Stick**.
- Adds session-level sleep, soreness, energy and technique factors that can temper progression advice.
- Replaced the basic body silhouette with a more detailed front/back muscular anatomy map showing individual muscle groups.
