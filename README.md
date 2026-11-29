# VOYARA — AI Travel Planner for India

**Your journey. Your budget. Your way.**

VOYARA is a mobile-first web app prototype. It helps you discover destinations across India and plan a trip with AI that fits your time, your interests and your budget.

It is built with plain **HTML, CSS and JavaScript**. There are no frameworks, no build step and no installs: open `index.html` and it runs.

## Features

- **Animated splash and onboarding:** a moving photo collage, a logo that draws itself, and three onboarding slides.
- **Home:** a hero photo, search, an AI planner card, travel styles, popular destinations, budget trips, weekend getaways, what's trending and travel inspiration.
- **Search** with live filtering and category chips.
- **Destination pages** for 14 Indian destinations, each with attractions, best time to visit, budget and experiences.
- **AI Trip Planner** in 5 steps:
  1. A destination wheel that changes photos as you choose.
  2. Duration, picked from tiles or a range calendar.
  3. Travellers, with counters.
  4. Budget.
  5. Interests, shown as photo tiles, plus your stay type.
- **Review screen**, then an **AI "generating" screen** with an animated orb.
- **Trip overview:** a per-person or group cost estimate, a day-by-day plan and travel tips.
- **Day detail** timeline and a **Customise** screen where you can remove, retime and add activities.
- **Finalise & Save:** a success screen, then your **Saved** collection.
- **Profile** and **Settings**, with working switches.
- Everything you choose is remembered in `localStorage`, so the destination you pick appears on every screen.

## Project structure

```
voyara-web/
├── index.html            # entry point
├── css/styles.css        # design system, layout, animations
├── js/data.js            # destinations, icons, photo focal points
├── js/store.js           # app state (localStorage) + trip calculations
├── js/ui.js              # shared UI helpers (icons, nav, orb, toast)
├── js/screens-a.js       # splash, onboarding, login, home, search, destination
├── js/screens-b.js       # planner, generating, trip, day, customise, saved, profile, settings
├── js/app.js             # router (#/routes), actions, inputs
└── assets/images/        # destination photography
```

## Run it locally

You can double-click `index.html`. For the most reliable result, serve the folder with a local server instead:

```bash
# Python
python -m http.server 8000
# or Node
npx serve .
```

Then open http://localhost:8000

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `voyara`.
2. Upload **everything inside this folder**, so that `index.html` sits at the root of the repository.
3. Open the repository's **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**. Select branch **main** and folder **/ (root)**, then click **Save**.
5. Wait 1–2 minutes. Your app will be live at `https://<your-username>.github.io/voyara/`.

## Viewing it on a laptop

- **As a normal web page:** on a wide screen, the app shows inside a **393 × 852 px** phone frame (iPhone 15 / 16 size).
- **Using DevTools:**
  1. Press `F12` (or `Ctrl+Shift+I`, or `Cmd+Option+I` on a Mac).
  2. Press `Ctrl+Shift+M` (`Cmd+Shift+M` on a Mac) to switch on the device toolbar.
  3. Pick **Dimensions: Responsive** and type **393 × 852**. You can also pick **iPhone 14 Pro Max / 15 Pro (430 × 932)** or **iPhone 12 Pro (390 × 844)**.
  4. Reload the page. In device mode, the app fills the whole screen like a real phone.
- The layout works from **360 px** to **430 px** wide.

## Notes

- Trip costs are **illustrative estimates**, not booking prices.
- Fonts (DM Serif Display, Inter) load from Google Fonts, so you need an internet connection to see them.
- To reset the demo, run `localStorage.removeItem('voyara_state_v1')` in the browser console, then reload.
