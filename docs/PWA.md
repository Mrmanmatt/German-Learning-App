# Progressive Web App

## v0.14.0 implementation

The German Learning App is served from GitHub Pages at the repository subpath. All PWA paths and service-worker scope are therefore relative to `./`, not the domain root.

- `manifest.webmanifest` supplies the app name, standalone display mode, theme colours, portrait orientation and icon.
- `sw.js` is registered with scope `./` and `updateViaCache: 'none'`.
- `icons/app-icon.svg` is the scalable app icon.
- The service worker precaches the HTML shell, JS, CSS, manifest, icon and all four A1 data files.
- Same-origin requests are network-first and saved to the current release cache. When offline, the matching cached response is returned; the cached app shell is the navigation fallback.
- On activation, older `german-learning-shell-*` caches are removed and the new worker claims open clients.
- The new worker calls `skipWaiting()`. The page listens for `controllerchange` and reloads once when an already-controlled page receives the new worker.
- The page requests an update on app startup, and the browser also performs its normal service-worker update checks. The More page offers a manual update check. Updates are not polled repeatedly during an active lesson, avoiding unexpected interruption.
- The header shows online/offline status. More includes installation guidance, the browser install prompt when available, and a manual update check.

## Install on Android

1. Open `https://mrmanmatt.github.io/German-Learning-App/` in Chrome while online.
2. Allow the first load to finish so the service worker can install and cache the app shell/course data.
3. Open More → Install the app. Use the Install button if Chrome offers it, or Chrome's menu (⋮) → Install app / Add to Home screen.
4. Launch German Learning from the home screen.

## Offline behaviour and limits

The app shell and the bundled A1 course data are cached after a successful online visit. The core course should load offline after that. A first-ever install requires internet. New releases also require a connection to be discovered and downloaded. No cloud sync is provided: progress remains in browser storage on that device. Continue to use the app's JSON backup/export as protection against browser data loss.

## Update behaviour

A published release changes the service-worker script/cache version and asset cache-busting references. On the next online launch or return to the foreground, the page asks the browser to check for a new worker. The new worker precaches its release assets, activates immediately, removes the prior app-shell cache, and causes one page refresh. This is intentionally automatic rather than a “tap to update” workflow. Avoid publishing partial commits as releases; GitHub Pages should serve a consistent set of files for the worker to cache.

## Validation

The `testing/v0.14.0.md` checklist covers manifest/scope, install prompt, online/offline use, update refresh and progress preservation. A real Android Chrome installation and airplane-mode test are still required; static repository checks do not prove device installability.
