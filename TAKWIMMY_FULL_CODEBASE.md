# TakwimMY — Snapshot Kod Sebenar Projek

- **Dijana pada:** 2026-12-15T13:32:52.769Z
- **Branch Git:** `main`
- **Komit Terkini:** `58ff4d2 Selaraskan semua kemas kini TakwimMY`
- **Status Git:**
```
Clean (tiada perubahan belum dikomit)
```

## 1. Struktur Penuh Fail Projek (55 fail)
```
.gitignore
AcademicLifeCalendar_Backup.tar.gz
AcademicLifeCalendar_Backup.zip
CLAUDE_HANDOFF_CONTEXT.md
CODE_REVIEW_SNAPSHOT.md
README.md
eslint.config.js
index.html
package.json
public/apple-touch-icon.png
public/favicon.svg
public/icon-192.png
public/icon-512.png
public/icons.svg
public/manifest.webmanifest
public/sw.js
src/App.tsx
src/components/CurrentMonthAutoFeed.tsx
src/components/MobileTakwimHeader.tsx
src/index.css
src/main.tsx
src/modules/calendar-transfer/TransferModal.tsx
src/modules/calendar-transfer/backupRestore.ts
src/modules/calendar-transfer/icsGenerator.ts
src/modules/calendar-transfer/types.ts
src/modules/life-travel/TravelPlannerPanel.tsx
src/modules/life-travel/index.ts
src/modules/life-travel/travelStorage.ts
src/modules/life-travel/types.ts
src/modules/malaysia-calendar/academicKpmData.ts
src/modules/malaysia-calendar/calendarEngine.ts
src/modules/malaysia-calendar/holidaysData.ts
src/modules/malaysia-calendar/index.ts
src/modules/malaysia-calendar/paydaysData.ts
src/modules/malaysia-calendar/types.ts
src/modules/malaysia-state/StateContext.tsx
src/modules/malaysia-state/StateSelector.tsx
src/modules/malaysia-state/dbConfig.ts
src/modules/malaysia-state/stateStorage.ts
src/modules/malaysia-state/statesData.ts
src/modules/malaysia-state/types.ts
src/modules/pwa/PwaStatusBanner.tsx
src/modules/pwa/registerPwa.ts
src/modules/terra-ui/TerraAmbientBackdrop.tsx
src/modules/terra-ui/TerraDashboardHero.tsx
src/modules/terra-ui/TerraDigitalClock.tsx
src/modules/terra-ui/TerraPrimitives.tsx
src/modules/terra-ui/TerraTelemetryBadge.tsx
src/modules/terra-ui/TerraThemeToggle.tsx
src/modules/terra-ui/index.ts
src/styles/terra-theme.css
tsconfig.app.json
tsconfig.json
tsconfig.node.json
vite.config.ts
```

## 2. Kandungan Penuh Kod Sebenar (47 fail)

---
### FILE: `README.md`
```md
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

```

---
### FILE: `eslint.config.js`
```js
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])

```

---
### FILE: `index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>tailwind.config = { darkMode: 'class' };</script>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Academic &amp; Life Calendar — TERRA</title>
      <!-- PWA & Ikon Tersuai iPhone -->
    <link rel="manifest" href="/manifest.webmanifest" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="Takwim MY" />
    <meta name="theme-color" content="#B65148" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>


```

---
### FILE: `package.json`
```json
{
  "name": "academic-life-calendar",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^1.92.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "recharts": "^3.11.3"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.3",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.3.1",
    "eslint": "^10.17.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.8",
    "globals": "^17.15.0",
    "typescript": "~6.0.3",
    "typescript-eslint": "^8.75.0",
    "vite": "^8.4.3"
  }
}

```

---
### FILE: `public/favicon.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="46" fill="none" viewBox="0 0 48 46"><path fill="#863bff" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z" style="fill:#863bff;fill:color(display-p3 .5252 .23 1);fill-opacity:1"/><mask id="a" width="48" height="46" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#000" d="M25.842 44.938c-.664.844-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.183c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.498 0-3.579-1.842-3.579H1.133c-.92 0-1.456-1.04-.92-1.787L9.91.473c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.578 1.842 3.578h11.377c.943 0 1.473 1.088.89 1.832L25.843 44.94z" style="fill:#000;fill-opacity:1"/></mask><g mask="url(#a)"><g filter="url(#b)"><ellipse cx="5.508" cy="14.704" fill="#ede6ff" rx="5.508" ry="14.704" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -4.47 31.516)"/></g><g filter="url(#c)"><ellipse cx="10.399" cy="29.851" fill="#ede6ff" rx="10.399" ry="29.851" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -39.328 7.883)"/></g><g filter="url(#d)"><ellipse cx="5.508" cy="30.487" fill="#7e14ff" rx="5.508" ry="30.487" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.814 -25.913 -14.639)scale(1 -1)"/></g><g filter="url(#e)"><ellipse cx="5.508" cy="30.599" fill="#7e14ff" rx="5.508" ry="30.599" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.814 -32.644 -3.334)scale(1 -1)"/></g><g filter="url(#f)"><ellipse cx="5.508" cy="30.599" fill="#7e14ff" rx="5.508" ry="30.599" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -34.34 30.47)"/></g><g filter="url(#g)"><ellipse cx="14.072" cy="22.078" fill="#ede6ff" rx="14.072" ry="22.078" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="rotate(93.35 24.506 48.493)scale(-1 1)"/></g><g filter="url(#h)"><ellipse cx="3.47" cy="21.501" fill="#7e14ff" rx="3.47" ry="21.501" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.009 28.708 47.59)scale(-1 1)"/></g><g filter="url(#i)"><ellipse cx="3.47" cy="21.501" fill="#7e14ff" rx="3.47" ry="21.501" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.009 28.708 47.59)scale(-1 1)"/></g><g filter="url(#j)"><ellipse cx=".387" cy="8.972" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(39.51 .387 8.972)"/></g><g filter="url(#k)"><ellipse cx="47.523" cy="-6.092" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 47.523 -6.092)"/></g><g filter="url(#l)"><ellipse cx="41.412" cy="6.333" fill="#47bfff" rx="5.971" ry="9.665" style="fill:#47bfff;fill:color(display-p3 .2799 .748 1);fill-opacity:1" transform="rotate(37.892 41.412 6.333)"/></g><g filter="url(#m)"><ellipse cx="-1.879" cy="38.332" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 -1.88 38.332)"/></g><g filter="url(#n)"><ellipse cx="-1.879" cy="38.332" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 -1.88 38.332)"/></g><g filter="url(#o)"><ellipse cx="35.651" cy="29.907" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 35.651 29.907)"/></g><g filter="url(#p)"><ellipse cx="38.418" cy="32.4" fill="#47bfff" rx="5.971" ry="15.297" style="fill:#47bfff;fill:color(display-p3 .2799 .748 1);fill-opacity:1" transform="rotate(37.892 38.418 32.4)"/></g></g><defs><filter id="b" width="60.045" height="41.654" x="-19.77" y="16.149" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="c" width="90.34" height="51.437" x="-54.613" y="-7.533" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="d" width="79.355" height="29.4" x="-49.64" y="2.03" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="e" width="79.579" height="29.4" x="-45.045" y="20.029" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="f" width="79.579" height="29.4" x="-43.513" y="21.178" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="g" width="74.749" height="58.852" x="15.756" y="-17.901" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="h" width="61.377" height="25.362" x="23.548" y="2.284" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="i" width="61.377" height="25.362" x="23.548" y="2.284" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="j" width="56.045" height="63.649" x="-27.636" y="-22.853" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="k" width="54.814" height="64.646" x="20.116" y="-38.415" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="l" width="33.541" height="35.313" x="24.641" y="-11.323" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="m" width="54.814" height="64.646" x="-29.286" y="6.009" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="n" width="54.814" height="64.646" x="-29.286" y="6.009" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="o" width="54.814" height="64.646" x="8.244" y="-2.416" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="p" width="39.409" height="43.623" x="18.713" y="10.588" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter></defs></svg>
```

---
### FILE: `public/icons.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg">
  <symbol id="bluesky-icon" viewBox="0 0 16 17">
    <g clip-path="url(#bluesky-clip)"><path fill="#08060d" d="M7.75 7.735c-.693-1.348-2.58-3.86-4.334-5.097-1.68-1.187-2.32-.981-2.74-.79C.188 2.065.1 2.812.1 3.251s.241 3.602.398 4.13c.52 1.744 2.367 2.333 4.07 2.145-2.495.37-4.71 1.278-1.805 4.512 3.196 3.309 4.38-.71 4.987-2.746.608 2.036 1.307 5.91 4.93 2.746 2.72-2.746.747-4.143-1.747-4.512 1.702.189 3.55-.4 4.07-2.145.156-.528.397-3.691.397-4.13s-.088-1.186-.575-1.406c-.42-.19-1.06-.395-2.741.79-1.755 1.24-3.64 3.752-4.334 5.099"/></g>
    <defs><clipPath id="bluesky-clip"><path fill="#fff" d="M.1.85h15.3v15.3H.1z"/></clipPath></defs>
  </symbol>
  <symbol id="discord-icon" viewBox="0 0 20 19">
    <path fill="#08060d" d="M16.224 3.768a14.5 14.5 0 0 0-3.67-1.153c-.158.286-.343.67-.47.976a13.5 13.5 0 0 0-4.067 0c-.128-.306-.317-.69-.476-.976A14.4 14.4 0 0 0 3.868 3.77C1.546 7.28.916 10.703 1.231 14.077a14.7 14.7 0 0 0 4.5 2.306q.545-.748.965-1.587a9.5 9.5 0 0 1-1.518-.74q.191-.14.372-.293c2.927 1.369 6.107 1.369 8.999 0q.183.152.372.294-.723.437-1.52.74.418.838.963 1.588a14.6 14.6 0 0 0 4.504-2.308c.37-3.911-.63-7.302-2.644-10.309m-9.13 8.234c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.894 0 1.614.82 1.599 1.82.001 1-.705 1.82-1.6 1.82m5.91 0c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.893 0 1.614.82 1.599 1.82 0 1-.706 1.82-1.6 1.82"/>
  </symbol>
  <symbol id="documentation-icon" viewBox="0 0 21 20">
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="m15.5 13.333 1.533 1.322c.645.555.967.833.967 1.178s-.322.623-.967 1.179L15.5 18.333m-3.333-5-1.534 1.322c-.644.555-.966.833-.966 1.178s.322.623.966 1.179l1.534 1.321"/>
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="M17.167 10.836v-4.32c0-1.41 0-2.117-.224-2.68-.359-.906-1.118-1.621-2.08-1.96-.599-.21-1.349-.21-2.848-.21-2.623 0-3.935 0-4.983.369-1.684.591-3.013 1.842-3.641 3.428C3 6.449 3 7.684 3 10.154v2.122c0 2.558 0 3.838.706 4.726q.306.383.713.671c.76.536 1.79.64 3.581.66"/>
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="M3 10a2.78 2.78 0 0 1 2.778-2.778c.555 0 1.209.097 1.748-.047.48-.129.854-.503.982-.982.145-.54.048-1.194.048-1.749a2.78 2.78 0 0 1 2.777-2.777"/>
  </symbol>
  <symbol id="github-icon" viewBox="0 0 19 19">
    <path fill="#08060d" fill-rule="evenodd" d="M9.356 1.85C5.05 1.85 1.57 5.356 1.57 9.694a7.84 7.84 0 0 0 5.324 7.44c.387.079.528-.168.528-.376 0-.182-.013-.805-.013-1.454-2.165.467-2.616-.935-2.616-.935-.349-.91-.864-1.143-.864-1.143-.71-.48.051-.48.051-.48.787.051 1.2.805 1.2.805.695 1.194 1.817.857 2.268.649.064-.507.27-.857.49-1.052-1.728-.182-3.545-.857-3.545-3.87 0-.857.31-1.558.8-2.104-.078-.195-.349-1 .077-2.078 0 0 .657-.208 2.14.805a7.5 7.5 0 0 1 1.946-.26c.657 0 1.328.092 1.946.26 1.483-1.013 2.14-.805 2.14-.805.426 1.078.155 1.883.078 2.078.502.546.799 1.247.799 2.104 0 3.013-1.818 3.675-3.558 3.87.284.247.528.714.528 1.454 0 1.052-.012 1.896-.012 2.156 0 .208.142.455.528.377a7.84 7.84 0 0 0 5.324-7.441c.013-4.338-3.48-7.844-7.773-7.844" clip-rule="evenodd"/>
  </symbol>
  <symbol id="social-icon" viewBox="0 0 20 20">
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="M12.5 6.667a4.167 4.167 0 1 0-8.334 0 4.167 4.167 0 0 0 8.334 0"/>
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="M2.5 16.667a5.833 5.833 0 0 1 8.75-5.053m3.837.474.513 1.035c.07.144.257.282.414.309l.93.155c.596.1.736.536.307.965l-.723.73a.64.64 0 0 0-.152.531l.207.903c.164.715-.213.991-.84.618l-.872-.52a.63.63 0 0 0-.577 0l-.872.52c-.624.373-1.003.094-.84-.618l.207-.903a.64.64 0 0 0-.152-.532l-.723-.729c-.426-.43-.289-.864.306-.964l.93-.156a.64.64 0 0 0 .412-.31l.513-1.034c.28-.562.735-.562 1.012 0"/>
  </symbol>
  <symbol id="x-icon" viewBox="0 0 19 19">
    <path fill="#08060d" fill-rule="evenodd" d="M1.893 1.98c.052.072 1.245 1.769 2.653 3.77l2.892 4.114c.183.261.333.48.333.486s-.068.089-.152.183l-.522.593-.765.867-3.597 4.087c-.375.426-.734.834-.798.905a1 1 0 0 0-.118.148c0 .01.236.017.664.017h.663l.729-.83c.4-.457.796-.906.879-.999a692 692 0 0 0 1.794-2.038c.034-.037.301-.34.594-.675l.551-.624.345-.392a7 7 0 0 1 .34-.374c.006 0 .93 1.306 2.052 2.903l2.084 2.965.045.063h2.275c1.87 0 2.273-.003 2.266-.021-.008-.02-1.098-1.572-3.894-5.547-2.013-2.862-2.28-3.246-2.273-3.266.008-.019.282-.332 2.085-2.38l2-2.274 1.567-1.782c.022-.028-.016-.03-.65-.03h-.674l-.3.342a871 871 0 0 1-1.782 2.025c-.067.075-.405.458-.75.852a100 100 0 0 1-.803.91c-.148.172-.299.344-.99 1.127-.304.343-.32.358-.345.327-.015-.019-.904-1.282-1.976-2.808L6.365 1.85H1.8zm1.782.91 8.078 11.294c.772 1.08 1.413 1.973 1.425 1.984.016.017.241.02 1.05.017l1.03-.004-2.694-3.766L7.796 5.75 5.722 2.852l-1.039-.004-1.039-.004z" clip-rule="evenodd"/>
  </symbol>
</svg>

```

---
### FILE: `public/manifest.webmanifest`
```webmanifest
{
  "name": "Academic & Life Calendar (Malaysia)",
  "short_name": "Takwim MY",
  "description": "Takwim KPM, Cuti Umum Malaysia, Tarikh Gaji, Percutian & Bajet dengan sokongan luar talian.",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#F4F5F7",
  "theme_color": "#B65148",
  "lang": "ms-MY",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

---
### FILE: `public/sw.js`
```js
const CACHE_NAME = 'alc-malaysia-pwa-v1';
const CORE_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL)).catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (data && data.type === 'CACHE_URLS' && Array.isArray(data.urls)) {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) =>
        Promise.all(
          data.urls.map((url) =>
            fetch(url, { credentials: 'same-origin' })
              .then((res) => (res.ok ? cache.put(url, res) : undefined))
              .catch(() => undefined)
          )
        )
      )
    );
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigasi halaman: cuba rangkaian dahulu (supaya kemas kini Vercel sentiasa segar), jatuh ke cache bila luar talian
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return res;
        })
        .catch(() =>
          caches.match('/index.html').then((cached) => cached || caches.match('/'))
        )
    );
    return;
  }

  // Aset statik (JS, CSS, ikon, fon): Cache-First dengan kemas kini latar belakang
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});

```

---
### FILE: `src/App.tsx`
```tsx
// @ts-nocheck
import { PwaStatusBanner } from './modules/pwa/PwaStatusBanner';
import React, { useState, useEffect, useMemo } from 'react';
import { TerraAmbientBackdrop, TerraDigitalClock } from './modules/terra-ui';
import { ALC_IDB_VERSION, runSafeSchemaMigration } from './modules/malaysia-state/dbConfig';
import { MalaysiaStateProvider, useMalaysiaState } from './modules/malaysia-state/StateContext';
import { StateSelector, FirstTimeStateModal } from './modules/malaysia-state/StateSelector';
import { TransferModalHost, openTransferModal } from './modules/calendar-transfer/TransferModal';
import { TravelPlannerPanel } from './modules/life-travel';
import { CurrentMonthAutoFeed } from './components/CurrentMonthAutoFeed';
import { MobileTakwimHeader } from './components/MobileTakwimHeader';
import { readFullBackupPayload, restoreFullBackupPayload } from './modules/calendar-transfer/backupRestore';
import { buildIcsCalendarContent, extractPersonalItemsFromAppState } from './modules/calendar-transfer/icsGenerator';
import {
  KPM_ACADEMIC_2027,
  PAYDAYS_2027,
  getNextPayday,
  OFFICIAL_HOLIDAYS,
  formatDateISO,
  formatDisplayDate,
  daysBetween,
  getDayOfWeek,
  isDateInRange,
  calculateRemainingSchoolDays,
  evaluateDateStatus,
  findLongWeekendOpportunities,
  calculateDateRangeStats,
} from './modules/malaysia-calendar';
import {
  LayoutDashboard,
  Calendar as CalendarIcon,
  GraduationCap,
  Flag,
  Plane,
  Palmtree,
  Bell,
  BarChart3,
  Settings,
  Search,
  Sun,
  Moon,
  Plus,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Edit3,
  Download,
  Upload,
  FileText,
  Check,
  X,
  Sparkles,
  Compass,
  Calculator,
  ShieldCheck,
  Wallet,
  RefreshCw,
  Menu,
  ExternalLink,
  CalendarDays,
  Filter,
  ArrowRight,
  BellRing,
  History,
  Database,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

// ============================================================================
// 1. CONSTANTS & OFFICIAL MALAYSIA DATA (KPM 2027, SPANM 2027, 2027)
// ============================================================================

const MALAYSIA_STATES = [
  { id: 'JHR', name: 'Johor', group: 'B', weekend: [0, 6] }, // KPM 2027 Lampiran B
  { id: 'KDH', name: 'Kedah', group: 'A', weekend: [5, 6] },
  { id: 'KTN', name: 'Kelantan', group: 'A', weekend: [5, 6] },
  { id: 'MLK', name: 'Melaka', group: 'B', weekend: [0, 6] },
  { id: 'NSN', name: 'Negeri Sembilan', group: 'B', weekend: [0, 6] },
  { id: 'PHG', name: 'Pahang', group: 'B', weekend: [0, 6] },
  { id: 'PRK', name: 'Perak', group: 'B', weekend: [0, 6] },
  { id: 'PLS', name: 'Perlis', group: 'B', weekend: [0, 6] },
  { id: 'PNG', name: 'Pulau Pinang', group: 'B', weekend: [0, 6] },
  { id: 'SBH', name: 'Sabah', group: 'B', weekend: [0, 6] },
  { id: 'SWK', name: 'Sarawak', group: 'B', weekend: [0, 6] },
  { id: 'SGR', name: 'Selangor', group: 'B', weekend: [0, 6] },
  { id: 'TRG', name: 'Terengganu', group: 'A', weekend: [5, 6] },
  { id: 'KUL', name: 'WP Kuala Lumpur', group: 'B', weekend: [0, 6] },
  { id: 'LBN', name: 'WP Labuan', group: 'B', weekend: [0, 6] },
  { id: 'PJY', name: 'WP Putrajaya', group: 'B', weekend: [0, 6] },
];

const CATEGORIES = {
  'Academic': { color: '#B65148', bg: 'bg-[#ECEEF2] text-[#B65148] dark:bg-[#272A32] dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'School Events': { color: '#4F46E5', bg: 'bg-[#ECEEF2] text-[#B65148] dark:bg-[#B65148]/40 dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'Examination': { color: '#DC2626', bg: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300', dot: 'bg-red-600' },
  'Public Holiday': { color: '#E11D48', bg: 'bg-[#F4DFDC] text-[#9B3E36] dark:bg-rose-900/40 dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'State Holiday': { color: '#D97706', bg: 'bg-[#F3E4D5] text-[#9F5E32] dark:bg-[#CB8654]/14 dark:text-[#DF9B80]', dot: 'bg-[#CB8654]' },
  'School Holiday': { color: '#059669', bg: 'bg-[#E6ECDC] text-[#5D6B47] dark:bg-emerald-900/40 dark:text-[#9BAA7D]', dot: 'bg-[#7E8E64]' },
  'KPM Additional Holiday': { color: '#0D9488', bg: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300', dot: 'bg-teal-600' },
  'Payday': { color: '#16A34A', bg: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300', dot: 'bg-green-600' },
  'Meeting': { color: '#CB8654', bg: 'bg-[#F0E1D4] text-[#9F5D34] dark:bg-[#CB8654]/15 dark:text-[#DF9B80]', dot: 'bg-[#CB8654]' },
  'Personal': { color: '#475569', bg: 'bg-[#ECEEF2] text-[#374151] dark:bg-[#272A32] dark:text-[#D1D5DB]', dot: 'bg-[#F2F3F6]' },
  'Flight': { color: '#0284C7', bg: 'bg-[#ECEEF2] text-[#8F5531] dark:bg-sky-900/40 dark:text-sky-300', dot: 'bg-sky-600' },
  'Vacation': { color: '#9333EA', bg: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/40 dark:text-fuchsia-300', dot: 'bg-fuchsia-600' },
  'Others': { color: '#64748B', bg: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300', dot: 'bg-gray-500' },
};

// Official KPM 2027 Academic Calendar (Lampiran A & B)

// Official SPANM Bil. 5/2026 Government Paydays 2027

// Comprehensive Malaysia Holidays 2026 & 2027 (with strict verification status)

// Initial Seed Data (Clearly editable user entries)
const INITIAL_EVENTS = [
  {
    id: 'evt-1',
    title: 'Mesyuarat Kurikulum & Takwim Penggal 1',
    category: 'Meeting',
    startDate: '2027-01-04',
    endDate: '2027-01-04',
    startTime: '09:00',
    endTime: '11:30',
    location: 'Bilik Mesyuarat Utama',
    notes: 'Penyelarasan jadual waktu dan sasaran akademik 2027.',
    recurrence: 'None',
    reminder: '1 day before',
  },
  {
    id: 'evt-2',
    title: 'Peperiksaan Pertengahan Tahun (UASA)',
    category: 'Examination',
    startDate: '2027-05-10',
    endDate: '2027-05-14',
    startTime: '08:00',
    endTime: '13:00',
    location: 'Dewan Peperiksaan',
    notes: 'Sila pastikan semua kertas soalan disahkan 1 minggu sebelum tarikh.',
    recurrence: 'None',
    reminder: '7 days before',
  }
];

const INITIAL_FLIGHTS = [
  {
    id: 'flt-1',
    airline: 'Malaysia Airlines',
    flightNumber: 'MH 2610',
    pnr: 'MY7X9K',
    depAirport: 'KUL',
    arrAirport: 'BKI',
    depDate: '2027-05-23',
    depTime: '08:30',
    arrDate: '2027-05-23',
    arrTime: '11:10',
    terminal: 'Terminal 1 (KLIA)',
    seat: '14A',
    baggage: '30kg Checked + 7kg Cabin',
    price: 480,
    status: 'Confirmed',
    notes: 'Penerbangan sempena Cuti Pertengahan Tahun 2027.',
    checklist: { checkin: false, ticket: true, passport: true, baggage: false }
  }
];

const INITIAL_VACATIONS = [
  {
    id: 'vac-1',
    name: 'Percutian Keluarga Kota Kinabalu & Kundasang',
    destination: 'Sabah, Malaysia',
    startDate: '2027-05-23',
    endDate: '2027-05-27',
    accommodation: 'Sutera Harbour Resort & Kundasang Pine Resort',
    transport: 'Penerbangan MH 2610 + Kereta Sewa',
    budget: 4500,
    notes: 'Selaras dengan Cuti Pertengahan Tahun KPM 2027.',
    itinerary: [
      { id: 'it-1', day: 1, title: 'Tiba di BKI & Daftar Masuk Hotel', time: '12:00' },
      { id: 'it-2', day: 2, title: 'Desa Dairy Farm & Pekan Kundasang', time: '08:30' },
      { id: 'it-3', day: 3, title: 'Island Hopping Pulau Manukan & Sapi', time: '09:00' },
    ],
    travelChecklist: [
      { id: 'tc-1', text: 'Tempahan tiket penerbangan', done: true },
      { id: 'tc-2', text: 'Pengesahan hotel & kereta sewa', done: true },
      { id: 'tc-3', text: 'Insurans perjalanan', done: false },
    ],
    packingChecklist: [
      { id: 'pc-1', text: 'MyKad / Sijil Lahir anak', done: true },
      { id: 'pc-2', text: 'Jaket sejuk untuk Kundasang', done: false },
      { id: 'pc-3', text: 'Pakaian mandi & sunblock', done: false },
    ],
    expenses: [
      { id: 'ex-1', category: 'Flight', title: 'Tiket MH 2610 (Pergi Balik)', amount: 1440 },
      { id: 'ex-2', category: 'Hotel', title: 'Penginapan 4 Malam', amount: 1650 },
      { id: 'ex-3', category: 'Transport', title: 'Sewa MPV 5 Hari', amount: 600 },
    ]
  }
];

const INITIAL_REMINDERS = [
  {
    id: 'rem-1',
    title: 'Semak Cuti Tambahan KPM Tahun Baharu Cina 2027',
    date: '2027-01-20',
    time: '09:00',
    category: 'KPM Additional Holiday',
    priority: 'High',
    read: false,
    snoozedUntil: null,
  },
  {
    id: 'rem-2',
    title: 'Check-in Online Penerbangan MH 2610 (24 jam sebelum)',
    date: '2027-05-22',
    time: '08:30',
    category: 'Flight',
    priority: 'High',
    read: false,
    snoozedUntil: null,
  }
];

// ============================================================================
// 2. UTILITY & DATE HELPERS
// ============================================================================

const MONTH_NAMES = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
const DAY_SHORT = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];

// IndexedDB helper (graceful fallback if unavailable)
const IDB_NAME = 'AcademicLifeCalendarMY_DB';
const IDB_STORE = 'appState';

const saveToIDB = async (key, value) => {
  try {
    if (!window.indexedDB) return false;
    const req = indexedDB.open(IDB_NAME, ALC_IDB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      runSafeSchemaMigration(db);
    };
    return await new Promise((resolve) => {
      req.onblocked = () => resolve(false);
      req.onsuccess = (e) => {
        const db = e.target.result;
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(value, key);
          tx.oncomplete = () => { db.close(); resolve(true); };
          tx.onerror = () => { db.close(); resolve(false); };
          tx.onabort = () => { db.close(); resolve(false); };
        } catch {
          db.close();
          resolve(false);
        }
      };
      req.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
};

const loadFromIDB = async (key) => {
  try {
    if (!window.indexedDB) return null;
    const req = indexedDB.open(IDB_NAME, ALC_IDB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      runSafeSchemaMigration(db);
    };
    return await new Promise((resolve) => {
      req.onblocked = () => resolve(null);
      req.onsuccess = (e) => {
        const db = e.target.result;
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const getReq = tx.objectStore(IDB_STORE).get(key);
          getReq.onsuccess = () => { db.close(); resolve(getReq.result || null); };
          getReq.onerror = () => { db.close(); resolve(null); };
        } catch {
          db.close();
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
};

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

function Phase1AppInner() {
  // Core Navigation & UI State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', Boolean(darkMode));
      document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
    }
  }, [darkMode]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [vacSubMode, setVacSubMode] = useState<'core' | 'planner'>('core');

  // Global Malaysia Context State
  const [selectedStateId, setSelectedStateId] = useState('PRK'); // Perak default
  const [selectedYear, setSelectedYear] = useState(2027);
  const [showPaydays, setShowPaydays] = useState(true);
  const [customInstitution, setCustomInstitution] = useState(false);

  const malaysiaState = useMalaysiaState();
  React.useEffect(() => {
    if (malaysiaState.isReady && malaysiaState.settings.stateCode) {
      setSelectedStateId(malaysiaState.settings.stateCode);
    }
  }, [malaysiaState.isReady, malaysiaState.settings.stateCode]);

  React.useEffect(() => {
    if (malaysiaState.isReady) {
      setCustomInstitution(malaysiaState.settings.institutionType !== 'KPM_SCHOOL');
    }
  }, [malaysiaState.isReady, malaysiaState.settings.institutionType]);
  const [globalSearch, setGlobalSearch] = useState('');

  // App Data State
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [flights, setFlights] = useState(INITIAL_FLIGHTS);
  const [vacations, setVacations] = useState(INITIAL_VACATIONS);
  const [reminders, setReminders] = useState(INITIAL_REMINDERS);
  const [auditLogs, setAuditLogs] = useState([
    { id: 'log-1', time: new Date().toLocaleTimeString('ms-MY'), action: 'Sistem dimulakan dengan data rasmi KPM 2027 & SPANM Bil. 5/2026.' }
  ]);
  const [idbStatus, setIdbStatus] = useState('Active');
  const [isHydrated, setIsHydrated] = useState(false);
  const [toast, setToast] = useState(null);

  // Modals State
  const [eventModal, setEventModal] = useState({ open: false, data: null });
  const [flightModal, setFlightModal] = useState({ open: false, data: null });
  const [vacationModal, setVacationModal] = useState({ open: false, data: null });
  const [reminderModal, setReminderModal] = useState({ open: false });
  const [dayDrawerDate, setDayDrawerDate] = useState(null);

  // Calendar View State
  const [calView, setCalView] = useState('monthly'); // monthly | weekly | daily | yearly | agenda
  const [calCursor, setCalCursor] = useState(new Date(2027, 0, 1)); // Jan 2027
  const [activeCategories, setActiveCategories] = useState(Object.keys(CATEGORIES));
  const [draggedEventId, setDraggedEventId] = useState(null);

  // Holidays Sub-tab State
  const [holidaySubTab, setHolidaySubTab] = useState('directory'); // directory | checker | compare | optimizer
  const [checkerDate, setCheckerDate] = useState('2027-02-09');
  const [checkerState, setCheckerState] = useState('PRK');
  const [compareFestival, setCompareFestival] = useState('Hari Thaipusam');

  // Smart Calculators State
  const [calcStart, setCalcStart] = useState('2027-01-04');
  const [calcEnd, setCalcEnd] = useState('2027-03-05');

  // Selected Vacation Detail
  const [selectedVacId, setSelectedVacId] = useState('vac-1');

  // Reminders Filter
  const [remFilter, setRemFilter] = useState('all'); // all | unread | snoozed

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const logAudit = (action) => {
    setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: new Date().toLocaleTimeString('ms-MY'), action }, ...prev].slice(0, 50));
  };

  // Load persisted data from IndexedDB on mount
  useEffect(() => {
    (async () => {
      try {
        const saved = await loadFromIDB('alc_state_v1');
        if (saved) {
          if (saved.events) setEvents(saved.events);
          if (saved.flights) setFlights(saved.flights);
          if (saved.vacations) setVacations(saved.vacations);
          if (saved.reminders) setReminders(saved.reminders);
          if (saved.selectedStateId) setSelectedStateId(saved.selectedStateId);
          setSelectedYear(2027);
          if (typeof saved.darkMode === 'boolean') setDarkMode(saved.darkMode);
          if (typeof saved.showPaydays === 'boolean') setShowPaydays(saved.showPaydays);
        }
      } finally {
        setIsHydrated(true);
      }
    })();
  }, []);

  // Auto-save to IndexedDB whenever core state changes (after initial hydration)
  useEffect(() => {
    if (!isHydrated) return;
    saveToIDB('alc_state_v1', {
      events, flights, vacations, reminders, selectedStateId, selectedYear, darkMode, showPaydays
    }).then(ok => setIdbStatus(ok ? 'Synced (IndexedDB)' : 'In-Memory Mode'));
  }, [isHydrated, events, flights, vacations, reminders, selectedStateId, selectedYear, darkMode, showPaydays]);

  // Sync calendar cursor year when selectedYear changes
  useEffect(() => {
    setCalCursor(prev => new Date(selectedYear, prev.getMonth(), 1));
  }, [selectedYear]);

  const currentState = useMemo(
    () => MALAYSIA_STATES.find(s => s.id === selectedStateId) || MALAYSIA_STATES[0],
    [selectedStateId]
  );

  const todayISO = useMemo(() => formatDateISO(new Date()), []);
  const nextPayday = useMemo(() => getNextPayday(todayISO) || PAYDAYS_2027[0], [todayISO]);

  // ============================================================================
  // 4. MASTER UNIFIED CALENDAR ITEMS & CONFLICT DETECTION ENGINE
  // ============================================================================

  const stateHolidaysForYear = useMemo(() => {
    return OFFICIAL_HOLIDAYS.filter(h =>
      h.year === selectedYear && h.states.includes(selectedStateId)
    );
  }, [selectedStateId, selectedYear]);

  const masterItems = useMemo(() => {
    const items = [];

    // 1. State & Federal Holidays + KPM Additional Holidays
    OFFICIAL_HOLIDAYS.forEach(h => {
      if (h.states.includes(selectedStateId)) {
        items.push({
          id: `hol-${h.id}`,
          sourceType: 'holiday',
          title: h.name,
          category: h.category,
          startDate: h.date,
          endDate: h.date,
          startTime: 'Sepanjang Hari',
          location: currentState.name,
          notes: `${h.subType} • Status: ${h.status} • Sumber: ${h.source}`,
          status: h.status,
          url: h.url,
          readonly: true
        });
      }
    });

    // 2. KPM School Breaks (2027)
    if (!customInstitution) {
      const kpmGroup = KPM_ACADEMIC_2027[currentState.group];
      kpmGroup.terms.filter(t => t.type === 'break').forEach(brk => {
        items.push({
          id: `brk-${brk.id}`,
          sourceType: 'school_break',
          title: brk.name,
          category: 'School Holiday',
          startDate: brk.start,
          endDate: brk.end,
          startTime: 'Cuti Sekolah',
          location: `Kumpulan ${currentState.group}`,
          notes: `${brk.days} hari (${brk.weeks} minggu) • Sumber Rasmi KPM 2027`,
          status: 'Verified',
          readonly: true
        });
      });
    }

    // 3. Paydays 2027 (SPANM Bil. 5/2026)
    if (showPaydays) {
      PAYDAYS_2027.forEach((p, idx) => {
        items.push({
          id: `pay-${idx}`,
          sourceType: 'payday',
          title: `Gaji Penjawat Awam (${p.month})`,
          category: 'Payday',
          startDate: p.date,
          endDate: p.date,
          startTime: 'SPANM Bil. 5/2026',
          location: 'JANM Malaysia',
          notes: p.note,
          status: 'Verified',
          readonly: true
        });
      });
    }

    // 4. User Events
    events.forEach(e => {
      items.push({ ...e, sourceType: 'event', readonly: false });
    });

    // 5. Flights
    flights.forEach(f => {
      items.push({
        id: `flt-cal-${f.id}`,
        refId: f.id,
        sourceType: 'flight',
        title: `✈️ ${f.airline} ${f.flightNumber} (${f.depAirport} → ${f.arrAirport})`,
        category: 'Flight',
        startDate: f.depDate,
        endDate: f.arrDate || f.depDate,
        startTime: f.depTime,
        location: f.terminal,
        notes: `PNR: ${f.pnr} | Seat: ${f.seat} | Status: ${f.status}`,
        readonly: true
      });
    });

    // 6. Vacations
    vacations.forEach(v => {
      items.push({
        id: `vac-cal-${v.id}`,
        refId: v.id,
        sourceType: 'vacation',
        title: `🌴 ${v.name}`,
        category: 'Vacation',
        startDate: v.startDate,
        endDate: v.endDate,
        startTime: 'Percutian',
        location: v.destination,
        notes: `Bajet: RM ${v.budget} • ${v.accommodation}`,
        readonly: true
      });
    });

    return items;
  }, [selectedStateId, currentState, showPaydays, customInstitution, events, flights, vacations]);

  // Conflict Detection Engine (Non-destructive)
  const conflicts = useMemo(() => {
    const found = [];
    const checkPairs = [
      ...events.map(e => ({ id: e.id, title: e.title, category: e.category, start: e.startDate, end: e.endDate })),
      ...flights.map(f => ({ id: f.id, title: `Penerbangan ${f.flightNumber}`, category: 'Flight', start: f.depDate, end: f.arrDate || f.depDate })),
      ...vacations.map(v => ({ id: v.id, title: v.name, category: 'Vacation', start: v.startDate, end: v.endDate }))
    ];

    for (let i = 0; i < checkPairs.length; i++) {
      for (let j = i + 1; j < checkPairs.length; j++) {
        const a = checkPairs[i];
        const b = checkPairs[j];
        // Ignore Flight inside its own Vacation unless it's Exam/Meeting overlap
        if ((a.category === 'Flight' && b.category === 'Vacation') || (a.category === 'Vacation' && b.category === 'Flight')) continue;
        if (a.start <= b.end && b.start <= a.end) {
          found.push({
            id: `conf-${a.id}-${b.id}`,
            itemA: a,
            itemB: b,
            suggestion: `Pertindihan dikesan antara "${a.title}" dan "${b.title}". Sila semak dan laraskan tarikh secara manual jika perlu.`
          });
        }
      }
    }

    // Check if Vacation overlaps with 2027 KPM School Days (non-break)
    if (!customInstitution) {
      const kpmTerms = KPM_ACADEMIC_2027[currentState.group].terms.filter(t => t.type === 'school');
      vacations.forEach(v => {
        kpmTerms.forEach(term => {
          if (v.startDate <= term.end && term.start <= v.endDate) {
            found.push({
              id: `conf-sch-${v.id}-${term.id}`,
              itemA: { title: v.name, category: 'Vacation', start: v.startDate, end: v.endDate },
              itemB: { title: term.name, category: 'Academic', start: term.start, end: term.end },
              suggestion: `Percutian "${v.name}" bertindih dengan hari persekolahan (${term.name}). Pertimbangkan Cuti Penggal KPM.`
            });
          }
        });
      });
    }

    return found;
  }, [events, flights, vacations, currentState, customInstitution]);

  // ============================================================================
  // 5. SMART CALCULATORS & LONG WEEKEND FINDER
  // ============================================================================

  const remainingSchoolDays2027 = useMemo(
    () => calculateRemainingSchoolDays(2027, selectedStateId as any, todayISO),
    [selectedStateId, todayISO]
  );

  // Holiday Checker Logic
  const checkDateStatus = (dateISO: string, stateId: string) =>
    evaluateDateStatus(dateISO, stateId as any);

  // Smart Long Weekend Optimizer
  const longWeekendOpportunities = useMemo(
    () => findLongWeekendOpportunities(selectedStateId as any, selectedYear),
    [selectedStateId, selectedYear]
  );

  // Working Day & School Day Calculator
  const calcStats = useMemo(
    () => calculateDateRangeStats(calcStart, calcEnd, selectedStateId as any),
    [calcStart, calcEnd, selectedStateId]
  );

  // ============================================================================
  // 6. EXPORT & IMPORT HANDLERS (CSV, ICS, JSON)
  // ============================================================================

  const downloadFile = (content, filename, mime) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    const rows = [['Tajuk', 'Kategori', 'Tarikh Mula', 'Tarikh Tamat', 'Lokasi', 'Catatan']];
    masterItems.forEach(item => {
      rows.push([
        `"${(item.title || '').replace(/"/g, '""')}"`,
        `"${item.category}"`,
        item.startDate,
        item.endDate,
        `"${(item.location || '').replace(/"/g, '""')}"`,
        `"${(item.notes || '').replace(/"/g, '""')}"`
      ]);
    });
    downloadFile(rows.map(r => r.join(',')).join('\n'), `Academic_Life_Calendar_${currentState.id}_${selectedYear}.csv`, 'text/csv;charset=utf-8;');
    logAudit(`Eksport CSV berjaya (${masterItems.length} rekod).`);
    showToast('Fail CSV berjaya dimuat turun!');
  };

  const handleExportICS = () => {
    const personalItems = extractPersonalItemsFromAppState({
      alc_state_v1: { events, flights, vacations }
    });
    const { content, eventCount } = buildIcsCalendarContent(
      {
        year: selectedYear,
        stateCode: selectedStateId as any,
        includePublicAndStateHolidays: true,
        includeKpmAdditionalHolidays: !customInstitution,
        includeKpmSchoolBreaks: !customInstitution,
        includePaydays: showPaydays,
        includePersonalEvents: true,
      },
      personalItems
    );
    downloadFile(content, `Academic_Life_Calendar_${currentState.id}_${selectedYear}.ics`, 'text/calendar;charset=utf-8;');
    logAudit(`Eksport iCalendar (.ics) berjaya (${eventCount} acara).`);
    showToast(`${eventCount} acara dieksport ke fail .ICS (RFC 5545)!`);
  };

  const handleExportJSON = async () => {
    try {
      const backup = await readFullBackupPayload();
      downloadFile(JSON.stringify(backup, null, 2), `alc-malaysia-backup-${currentState.id.toLowerCase()}-${formatDateISO(new Date())}.json`, 'application/json');
      logAudit('Backup penuh JSON dimuat turun.');
      showToast('Backup JSON berjaya disimpan!');
    } catch {
      showToast('Gagal menjana backup JSON.', 'error');
    }
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const raw = String(ev.target?.result || '');
        const parsed = JSON.parse(raw);
        if (parsed?.app === 'AcademicLifeCalendarMY') {
          const res = await restoreFullBackupPayload(raw);
          if (!res.ok) {
            showToast(res.message, 'error');
            return;
          }
          const core = parsed.appState?.alc_state_v1;
          if (core?.events) setEvents(core.events);
          if (core?.flights) setFlights(core.flights);
          if (core?.vacations) setVacations(core.vacations);
          if (core?.reminders) setReminders(core.reminders);
          if (core?.selectedStateId) setSelectedStateId(core.selectedStateId);
          await malaysiaState.reloadFromPhase1DB();
        } else {
          if (parsed.events) setEvents(parsed.events);
          if (parsed.flights) setFlights(parsed.flights);
          if (parsed.vacations) setVacations(parsed.vacations);
          if (parsed.reminders) setReminders(parsed.reminders);
          if (parsed.selectedStateId) setSelectedStateId(parsed.selectedStateId);
        }
        logAudit('Data dipulihkan daripada fail backup JSON.');
        showToast('Backup JSON berjaya dipulihkan!');
      } catch {
        showToast('Fail JSON tidak sah.', 'error');
      }
    };
    reader.readAsText(file);
  };

  // ============================================================================
  // 7. CRUD HANDLERS (EVENTS, FLIGHTS, VACATIONS, REMINDERS)
  // ============================================================================

  const saveEvent = (formData) => {
    if (formData.id) {
      setEvents(prev => prev.map(e => e.id === formData.id ? formData : e));
      logAudit(`Acara dikemas kini: ${formData.title}`);
      showToast('Acara berjaya dikemas kini');
    } else {
      const newEvt = { ...formData, id: `evt-${Date.now()}` };
      setEvents(prev => [...prev, newEvt]);
      logAudit(`Acara ditambah: ${newEvt.title}`);
      showToast('Acara baharu ditambah ke Master Calendar');
    }
    setEventModal({ open: false, data: null });
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    logAudit(`Acara dipadam (ID: ${id})`);
    showToast('Acara dipadam', 'info');
  };

  const handleDropOnDate = (targetDateISO) => {
    if (!draggedEventId) return;
    setEvents(prev => prev.map(e => {
      if (e.id !== draggedEventId) return e;
      const span = daysBetween(e.startDate, e.endDate);
      const newEnd = new Date(targetDateISO + 'T00:00:00');
      newEnd.setDate(newEnd.getDate() + span);
      return { ...e, startDate: targetDateISO, endDate: formatDateISO(newEnd) };
    }));
    logAudit(`Acara dijadualkan semula ke ${targetDateISO} (Drag & Drop)`);
    showToast(`Acara dipindahkan ke ${formatDisplayDate(targetDateISO)}`);
    setDraggedEventId(null);
  };

  const saveFlight = (formData) => {
    if (formData.id) {
      setFlights(prev => prev.map(f => f.id === formData.id ? formData : f));
      logAudit(`Penerbangan dikemas kini: ${formData.flightNumber}`);
      showToast('Maklumat penerbangan dikemas kini');
    } else {
      const newFlt = {
        ...formData,
        id: `flt-${Date.now()}`,
        checklist: { checkin: false, ticket: false, passport: false, baggage: false }
      };
      setFlights(prev => [...prev, newFlt]);
      logAudit(`Penerbangan ditambah: ${newFlt.airline} ${newFlt.flightNumber}`);
      showToast('Penerbangan ditambah & diselaraskan ke Master Calendar');
    }
    setFlightModal({ open: false, data: null });
  };

  const saveVacation = (formData) => {
    if (formData.id) {
      setVacations(prev => prev.map(v => v.id === formData.id ? { ...v, ...formData } : v));
      logAudit(`Percutian dikemas kini: ${formData.name}`);
      showToast('Pelan percutian dikemas kini');
    } else {
      const newVac = {
        ...formData,
        id: `vac-${Date.now()}`,
        itinerary: [],
        travelChecklist: [{ id: `tc-${Date.now()}`, text: 'Pengesahan penginapan & pengangkutan', done: false }],
        packingChecklist: [{ id: `pc-${Date.now()}`, text: 'Dokumen pengenalan diri', done: false }],
        expenses: []
      };
      setVacations(prev => [...prev, newVac]);
      setSelectedVacId(newVac.id);
      logAudit(`Percutian ditambah: ${newVac.name}`);
      showToast('Percutian baharu ditambah ke Master Calendar');
    }
    setVacationModal({ open: false, data: null });
  };

  // ============================================================================
  // 8. NAVIGATION ITEMS
  // ============================================================================

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Utama', icon: LayoutDashboard },
    { id: 'calendar', label: 'Kalendar', icon: CalendarIcon },
    { id: 'academic', label: 'Takwim KPM', icon: GraduationCap },
    { id: 'holidays', label: 'Cuti Umum', icon: Flag },
    { id: 'flights', label: 'Penerbangan', icon: Plane },
    { id: 'vacations', label: 'Percutian', icon: Palmtree },
    { id: 'reminders', label: 'Peringatan', icon: Bell, badge: reminders.filter(r => !r.read).length + conflicts.length },
    { id: 'reports', label: 'Laporan', icon: BarChart3 },
    { id: 'settings', label: 'Tetapan', icon: Settings },
  ];

  // Filtered search results
  const searchResults = useMemo(() => {
    if (!globalSearch.trim()) return [];
    const q = globalSearch.toLowerCase();
    return masterItems.filter(i =>
      i.title.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q) ||
      (i.location || '').toLowerCase().includes(q)
    ).slice(0, 8);
  }, [globalSearch, masterItems]);

  // ============================================================================
  // 9. RENDER UI
  // ============================================================================

  return (
    <div className={`terra-shell ${darkMode ? 'dark' : ''} min-h-screen font-sans antialiased`}>
      <div className="min-h-screen flex text-[#1D1D1F] dark:text-[#F4F5F7] transition-colors duration-200">

        {/* DESKTOP LEFT SIDEBAR */}
        <aside className={`hidden lg:flex flex-col border-r border-[#E5E7EB]/80 dark:border-[#2E323C] bg-white/85 dark:bg-[#1E2026]/85 backdrop-blur-xl transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} sticky top-0 h-screen z-30 print:hidden`}>
          <div className="p-4 flex items-center justify-between border-b border-[#E5E7EB]/70 dark:border-[#2E323C]">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#B65148] to-[#CB8654] flex items-center justify-center text-white shadow-md shrink-0">
                <CalendarDays className="w-5 h-5" />
              </div>
              {sidebarOpen && (
                <div className="truncate">
                  <h1 className="text-sm font-bold tracking-tight leading-tight">ACADEMIC & LIFE</h1>
                  <p className="text-[10px] font-medium text-[#6E727A] dark:text-[#9BA1AE]">Malaysia Edition</p>
                </div>
              )}
            </div>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] text-[#6E727A]">
              {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  data-active={active}
                  aria-current={active ? 'page' : undefined}
                  className="terra-nav-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium"
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {sidebarOpen && <span className="truncate flex-1 text-left">{item.label}</span>}
                  {sidebarOpen && item.badge > 0 && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/25 text-white' : 'bg-[#B65148] text-white'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {sidebarOpen && (
            <div className="px-4 py-3 m-3 rounded-xl border text-[11px] flex items-center justify-between" style={{ backgroundColor: 'var(--terra-surface-2)', borderColor: 'var(--terra-border)', color: 'var(--terra-muted)' }}>
              <span className="font-semibold" style={{ color: 'var(--terra-text)' }}>{currentState.name}</span>
              <span className="font-mono text-[10px]">Kump. {currentState.group} • 2027</span>
            </div>
          )}
        </aside>

        {/* MOBILE SLIDE-OUT DRAWER */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm terra-fade-in" onClick={() => setMobileMenuOpen(false)} />
            <div className="terra-drawer-in relative w-72 max-w-[85vw] bg-white dark:bg-[#1E2026] h-full shadow-2xl p-4 flex flex-col z-10">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#2E323C]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#B65148] to-[#CB8654] flex items-center justify-center text-white">
                    <CalendarDays className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">ACADEMIC & LIFE</p>
                    <p className="text-[10px] text-[#6E727A]">One Calendar. Every State.</p>
                  </div>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                      data-active={activeTab === item.id}
                      aria-current={activeTab === item.id ? 'page' : undefined}
                      className="terra-nav-item w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium"
                    >
                      <Icon className="w-4 h-4" />
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#B65148] text-white">{item.badge}</span>}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* TOP GLOBAL HEADER */}
          {/* PAPARAN TELEFON: TakwimMY (Coklat+Hitam) + Bubble Fungsi Sticky */}
        <MobileTakwimHeader
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          states={MALAYSIA_STATES}
          selectedStateId={selectedStateId}
          onSelectState={setSelectedStateId}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          unreadReminders={reminders.filter(r => !r.read).length}
        />

        <header className="takwim-desktop-only sticky top-0 z-20 border-b px-4 lg:px-6 pt-3 pb-0 lg:pb-3 print:hidden terra-glass">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
                  <Menu className="w-5 h-5" />
                </button>

                {/* Global State Selector Pill */}
                <StateSelector onChangedToast={showToast} />
              <button
                type="button"
                onClick={openTransferModal}
                title="Sandaran Data JSON & Eksport Kalendar (.ICS)"
                className="flex items-center gap-1.5 bg-[#F2F3F6] dark:bg-[#272A32]/90 hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] px-3 py-1.5 rounded-full border border-[#E5E7EB]/80 dark:border-[#2E323C] text-xs font-semibold transition cursor-pointer"
              >
                <span>Sandaran / .ICS</span>
              </button>

                {/* Year Selector Pill */}
                <div className="flex items-center bg-[#F2F3F6] dark:bg-[#272A32]/90 p-0.5 rounded-full border border-[#E5E7EB]/80 dark:border-[#2E323C]">
                  {[2027].map(yr => (
                    <button
                      key={yr}
                      onClick={() => setSelectedYear(yr)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                        selectedYear === yr
                          ? 'bg-white dark:bg-[#F2F3F6] text-[#B65148] dark:text-[#DF9B80] shadow-sm'
                          : 'text-[#6E727A] hover:text-[#374151] dark:text-[#9BA1AE]'
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Controls: Search, Notifications, Theme */}
              <div className="flex items-center gap-2 sm:gap-3 flex-1 sm:flex-initial justify-end">
                <div className="relative hidden md:block w-56 lg:w-64">
                  <Search className="w-4 h-4 text-[#868B94] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                    placeholder="Cari cuti, acara, flight..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F2F3F6] dark:bg-[#272A32] border border-transparent focus:border-[#B65148] rounded-full focus:outline-none transition-all"
                  />
                  {searchResults.length > 0 && (
                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1E2026] rounded-2xl shadow-xl border border-[#E5E7EB] dark:border-[#2E323C] p-2 z-50">
                      <p className="text-[10px] font-semibold text-[#868B94] px-2 py-1 uppercase">Hasil Carian</p>
                      {searchResults.map(res => (
                        <button
                          key={res.id}
                          onClick={() => {
                            setDayDrawerDate(res.startDate);
                            setGlobalSearch('');
                          }}
                          className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] flex items-center justify-between gap-2"
                        >
                          <div className="truncate">
                            <p className="text-xs font-semibold truncate">{res.title}</p>
                            <p className="text-[10px] text-[#6E727A]">{formatDisplayDate(res.startDate)} • {res.category}</p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#868B94] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setActiveTab('reminders')}
                  className="relative p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] transition-colors"
                  title="Peringatan & Amaran"
                >
                  <Bell className="w-4 h-4" />
                  {(reminders.filter(r => !r.read).length + conflicts.length) > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#B65148] text-white text-[9px] font-bold flex items-center justify-center">
                      {reminders.filter(r => !r.read).length + conflicts.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] transition-colors"
                  title="Tukar Tema"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-[#CB8654]" /> : <Moon className="w-4 h-4 text-[#4B5563]" />}
                </button>
              </div>
            </div>
            {/* Airbnb-style category rail (sticky inside header) */}
            <nav
              aria-label="Navigasi Kategori Utama"
              className="terra-category-rail terra-no-scrollbar lg:hidden flex items-stretch gap-1 overflow-x-auto mt-2 -mx-4 px-4"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    data-active={isActive}
                    aria-current={isActive ? 'page' : undefined}
                    className="terra-rail-item shrink-0 flex flex-col items-center gap-1 px-3 pt-1.5 pb-2 text-[11px] font-semibold cursor-pointer"
                  >
                    <span className="relative">
                      <Icon className="w-5 h-5" />
                      {item.badge > 0 && (
                        <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#B65148] text-white text-[9px] font-bold flex items-center justify-center terra-tabular">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </header>

          {/* DYNAMIC MODULE CONTENT */}
          <main key={activeTab} className="terra-animate-in flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto space-y-6 pb-8 relative z-10">

            {/* ============================================================== */}
            {/* MODULE 1: STATISTIK UTAMA + JADUAL BULAN SEMASA AUTO-SLIDE     */}
            {/* ============================================================== */}
            {activeTab === 'dashboard' && (
              <div className="space-y-4 sm:space-y-5 terra-animate-in">
                {/* 1. Bar Ringkas Atas + Butang Tambah Pantas */}
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7C4A2D] dark:text-[#C98A55] truncate">
                      {currentState.name} • Kumpulan {currentState.group}
                    </p>
                    <h1 className="text-lg sm:text-xl font-extrabold tracking-tight truncate" style={{ color: 'var(--terra-text)' }}>
                      Ringkasan & Jadual
                    </h1>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="hidden sm:block">
                      <TerraDigitalClock compact displayYear={selectedYear} />
                    </div>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setQuickAddOpen(!quickAddOpen)}
                        className="px-3.5 py-2 rounded-full bg-[#7C4A2D] hover:bg-[#683C23] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Tambah</span>
                      </button>

                      {quickAddOpen && (
                        <>
                          <div className="fixed inset-0 z-30" onClick={() => setQuickAddOpen(false)} />
                          <div
                            className="terra-card terra-modal-in absolute right-0 mt-2 w-52 p-1.5 z-40 shadow-xl"
                            style={{ backgroundColor: 'var(--terra-surface)' }}
                          >
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setEventModal({ open: true, data: null }); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <CalendarIcon className="w-3.5 h-3.5 text-[#7C4A2D]" /> Acara Baharu
                            </button>
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setFlightModal({ open: true, data: null }); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <Plane className="w-3.5 h-3.5 text-[#CB8654]" /> Penerbangan
                            </button>
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setVacationModal({ open: true, data: null }); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <Palmtree className="w-3.5 h-3.5 text-[#7E8E64]" /> Pelan Percutian
                            </button>
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setReminderModal({ open: true }); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <Bell className="w-3.5 h-3.5 text-[#B65148]" /> Peringatan
                            </button>
                            <div className="my-1 border-t" style={{ borderColor: 'var(--terra-border)' }} />
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setActiveTab('holidays'); setHolidaySubTab('checker'); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <Search className="w-3.5 h-3.5 text-[#CB8654]" /> Semak Status Cuti
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Amaran Pertindihan (jika wujud) */}
                {conflicts.length > 0 && (
                  <div className="terra-card px-4 py-2.5 flex items-center justify-between gap-3 border-l-4" style={{ borderLeftColor: '#CB8654' }}>
                    <div className="flex items-center gap-2 min-w-0">
                      <AlertTriangle className="w-4 h-4 text-[#CB8654] shrink-0" />
                      <p className="text-xs font-semibold truncate">
                        {conflicts.length} pertindihan jadual — {conflicts[0].suggestion}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('reminders')}
                      className="text-xs font-bold text-[#7C4A2D] dark:text-[#DF9B80] shrink-0 cursor-pointer"
                    >
                      Semak
                    </button>
                  </div>
                )}

                {/* 2. KEKALKAN 4 KAD STATISTIK DI HADAPAN */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    {
                      label: 'Hari Persekolahan',
                      val: remainingSchoolDays2027,
                      sub: `Kumpulan ${currentState.group} • KPM`,
                      icon: GraduationCap,
                      accent: '#7C4A2D',
                      tab: 'academic',
                    },
                    {
                      label: 'Cuti Negeri',
                      val: stateHolidaysForYear.length,
                      sub: currentState.name,
                      icon: Flag,
                      accent: '#CB8654',
                      tab: 'holidays',
                    },
                    {
                      label: 'Penerbangan',
                      val: flights.length,
                      sub: `${vacations.length} pelan percutian`,
                      icon: Plane,
                      accent: '#7E8E64',
                      tab: 'flights',
                    },
                    {
                      label: 'Peringatan Aktif',
                      val: reminders.filter(r => !r.read).length,
                      sub: 'Belum diselesaikan',
                      icon: Bell,
                      accent: '#B65148',
                      tab: 'reminders',
                    },
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <button
                        key={stat.label}
                        type="button"
                        onClick={() => setActiveTab(stat.tab)}
                        className="terra-card p-3.5 sm:p-4 text-left hover:border-[#7C4A2D]/50 transition group cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="text-[11px] font-semibold truncate" style={{ color: 'var(--terra-muted)' }}>
                            {stat.label}
                          </span>
                          <span
                            className="w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${stat.accent}18`, color: stat.accent }}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                        </div>
                        <p className="text-2xl sm:text-3xl font-extrabold tracking-tight terra-tabular leading-none" style={{ color: 'var(--terra-text)' }}>
                          {stat.val}
                        </p>
                        <p className="text-[11px] mt-1.5 truncate" style={{ color: 'var(--terra-muted)' }}>
                          {stat.sub}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Jalur Ringkas Tarikh Gaji Seterusnya (SPANM) */}
                {showPaydays && nextPayday && (
                  <div className="terra-card px-4 py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-[#5B7C6A]/15 text-[#5B7C6A] inline-flex items-center justify-center shrink-0">
                        <Wallet className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--terra-muted)' }}>
                          Tarikh Gaji Seterusnya (SPANM)
                        </p>
                        <p className="text-xs sm:text-sm font-bold truncate terra-tabular" style={{ color: 'var(--terra-text)' }}>
                          {formatDisplayDate(nextPayday.date)} ({nextPayday.month})
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDayDrawerDate(nextPayday.date)}
                      className="text-xs font-bold text-[#7C4A2D] dark:text-[#DF9B80] shrink-0 cursor-pointer"
                    >
                      Lihat
                    </button>
                  </div>
                )}

                {/* 3. JADUAL BULAN SEMASA — AUTO SLIDE DOWN POPUP */}
                <CurrentMonthAutoFeed
                  items={masterItems}
                  todayISO={todayISO}
                  selectedYear={selectedYear}
                  categories={CATEGORIES}
                  onSelectDate={(iso) => setDayDrawerDate(iso)}
                  onOpenCalendar={() => setActiveTab('calendar')}
                  onAddEvent={() => setEventModal({ open: true, data: null })}
                />
              </div>
            )}

            {/* MODULE 2: INTERACTIVE MASTER CALENDAR                          */}
            {/* ============================================================== */}
            {activeTab === 'calendar' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB]/80 dark:border-[#2E323C] shadow-sm">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const d = new Date(calCursor);
                        if (calView === 'daily') d.setDate(d.getDate() - 1);
                        else if (calView === 'weekly') d.setDate(d.getDate() - 7);
                        else if (calView === 'yearly') d.setFullYear(d.getFullYear() - 1);
                        else d.setMonth(d.getMonth() - 1, 1);
                        setCalCursor(d);
                      }}
                      className="p-2 rounded-xl hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <h2 className="text-base sm:text-lg font-bold min-w-[180px] text-center">
                      {calView === 'yearly'
                        ? calCursor.getFullYear()
                        : calView === 'daily'
                        ? formatDisplayDate(formatDateISO(calCursor))
                        : `${MONTH_NAMES[calCursor.getMonth()]} ${calCursor.getFullYear()}`}
                    </h2>
                    <button
                      onClick={() => {
                        const d = new Date(calCursor);
                        if (calView === 'daily') d.setDate(d.getDate() + 1);
                        else if (calView === 'weekly') d.setDate(d.getDate() + 7);
                        else if (calView === 'yearly') d.setFullYear(d.getFullYear() + 1);
                        else d.setMonth(d.getMonth() + 1, 1);
                        setCalCursor(d);
                      }}
                      className="p-2 rounded-xl hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* 5 Calendar Views Switcher */}
                  <div className="flex items-center bg-[#F2F3F6] dark:bg-[#272A32] p-1 rounded-xl">
                    {['monthly', 'weekly', 'daily', 'yearly', 'agenda'].map(v => (
                      <button
                        key={v}
                        onClick={() => setCalView(v)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                          calView === v ? 'bg-white dark:bg-[#F2F3F6] text-[#B65148] shadow-sm' : 'text-[#6E727A]'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>

                  <button onClick={() => setEventModal({ open: true, data: null })} className="px-4 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                    <Plus className="w-4 h-4" /> Tambah Acara
                  </button>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {Object.keys(CATEGORIES).map(cat => {
                    const active = activeCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        onClick={() => setActiveCategories(prev => active ? prev.filter(c => c !== cat) : [...prev, cat])}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 border transition ${
                          active ? 'bg-white dark:bg-[#272A32] border-[#D1D5DB] dark:border-[#2E323C] shadow-xs' : 'opacity-40 border-transparent'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${CATEGORIES[cat].dot}`} />
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* MONTHLY VIEW (With Drag & Drop) */}
                {calView === 'monthly' && (() => {
                  const year = calCursor.getFullYear();
                  const month = calCursor.getMonth();
                  const firstDay = new Date(year, month, 1).getDay();
                  const daysInMonth = new Date(year, month + 1, 0).getDate();
                  const cells = [];
                  for (let i = 0; i < firstDay; i++) cells.push(null);
                  for (let d = 1; d <= daysInMonth; d++) cells.push(formatDateISO(new Date(year, month, d)));

                  return (
                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl border border-[#E5E7EB]/80 dark:border-[#2E323C] overflow-hidden shadow-sm">
                      <div className="grid grid-cols-7 border-b border-[#E5E7EB] dark:border-[#2E323C] bg-[#F4F5F7] dark:bg-[#272A32]/75">
                        {DAY_SHORT.map((d, idx) => (
                          <div key={d} className={`py-2.5 text-center text-xs font-bold ${currentState.weekend.includes(idx) ? 'text-rose-500' : 'text-[#6E727A]'}`}>
                            {d}
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 auto-rows-fr">
                        {cells.map((iso, idx) => {
                          if (!iso) return <div key={`empty-${idx}`} className="min-h-[96px] border-b border-r border-[#E5E7EB] dark:border-[#2E323C]/60 bg-[#F4F5F7]/40 dark:bg-[#1E2026]/40" />;
                          const dayItems = masterItems.filter(it => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate));
                          const isWknd = currentState.weekend.includes(getDayOfWeek(iso));
                          const dayNum = Number(iso.split('-')[2]);

                          return (
                            <div
                              key={iso}
                              onClick={() => setDayDrawerDate(iso)}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={() => handleDropOnDate(iso)}
                              className={`min-h-[100px] p-1.5 border-b border-r border-[#E5E7EB] dark:border-[#2E323C]/60 cursor-pointer hover:bg-[#F2F3F6]/40 dark:hover:bg-[#B65148]/12 transition ${
                                isWknd ? 'bg-[#F4F5F7]/70 dark:bg-[#272A32]/20' : ''
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full ${
                                  iso === todayISO ? 'bg-[#B65148] text-white' : isWknd ? 'text-rose-500' : ''
                                }`}>
                                  {dayNum}
                                </span>
                                {dayItems.length > 3 && <span className="text-[9px] text-[#868B94]">+{dayItems.length - 3}</span>}
                              </div>
                              <div className="space-y-1">
                                {dayItems.slice(0, 3).map(it => (
                                  <div
                                    key={it.id}
                                    draggable={!it.readonly}
                                    onDragStart={() => !it.readonly && setDraggedEventId(it.id)}
                                    className={`text-[10px] font-semibold px-1.5 py-0.5 rounded truncate ${CATEGORIES[it.category]?.bg || ''}`}
                                    title={it.title}
                                  >
                                    {it.title}
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

                {/* WEEKLY VIEW */}
                {calView === 'weekly' && (() => {
                  const startOfWeek = new Date(calCursor);
                  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
                  const days = Array.from({ length: 7 }, (_, i) => {
                    const d = new Date(startOfWeek);
                    d.setDate(d.getDate() + i);
                    return formatDateISO(d);
                  });
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-7 gap-2.5">
                      {days.map(iso => {
                        const dayItems = masterItems.filter(it => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate));
                        return (
                          <div key={iso} onClick={() => setDayDrawerDate(iso)} className="bg-white dark:bg-[#1E2026] rounded-2xl p-3 border border-[#E5E7EB] dark:border-[#2E323C] min-h-[240px] cursor-pointer hover:border-[#B65148]">
                            <p className="text-xs font-bold text-[#6E727A]">{DAY_SHORT[getDayOfWeek(iso)]}</p>
                            <p className="text-lg font-black mb-2">{Number(iso.split('-')[2])}</p>
                            <div className="space-y-1.5">
                              {dayItems.map(it => (
                                <div key={it.id} className={`p-1.5 rounded-lg text-[11px] font-semibold ${CATEGORIES[it.category]?.bg || ''}`}>
                                  {it.title}
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}

                {/* DAILY VIEW */}
                {calView === 'daily' && (() => {
                  const iso = formatDateISO(calCursor);
                  const dayItems = masterItems.filter(it => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate));
                  return (
                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-6 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                      <h3 className="text-lg font-bold">{formatDisplayDate(iso)} ({DAY_SHORT[getDayOfWeek(iso)]})</h3>
                      {dayItems.length === 0 ? (
                        <p className="text-sm text-[#6E727A]">Tiada acara atau cuti pada tarikh ini.</p>
                      ) : dayItems.map(it => (
                        <div key={it.id} className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#272A32]/85 flex items-center justify-between">
                          <div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[it.category]?.bg || ''}`}>{it.category}</span>
                            <p className="font-bold text-sm mt-1">{it.title}</p>
                            <p className="text-xs text-[#6E727A]">{it.startTime} • {it.location}</p>
                            {it.notes && <p className="text-xs text-[#4B5563] dark:text-[#9BA1AE] mt-1">{it.notes}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}

                {/* YEARLY VIEW */}
                {calView === 'yearly' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {MONTH_NAMES.map((mName, mIdx) => {
                      const yr = calCursor.getFullYear();
                      const first = new Date(yr, mIdx, 1).getDay();
                      const totalDays = new Date(yr, mIdx + 1, 0).getDate();
                      const mCells = [...Array(first).fill(null), ...Array.from({ length: totalDays }, (_, i) => i + 1)];
                      return (
                        <div key={mName} className="bg-white dark:bg-[#1E2026] rounded-2xl p-3.5 border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs font-bold text-[#B65148] mb-2">{mName} {yr}</p>
                          <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                            {DAY_SHORT.map(d => <span key={d} className="text-[#868B94] font-semibold">{d[0]}</span>)}
                            {mCells.map((day, i) => {
                              if (!day) return <span key={i} />;
                              const iso = `${yr}-${String(mIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                              const hasHol = stateHolidaysForYear.some(h => h.date === iso);
                              return (
                                <button
                                  key={i}
                                  onClick={() => setDayDrawerDate(iso)}
                                  className={`py-1 rounded-md font-semibold ${hasHol ? 'bg-[#B65148] text-white' : 'hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]'}`}
                                >
                                  {day}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* AGENDA VIEW */}
                {calView === 'agenda' && (
                  <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-2.5">
                    {masterItems
                      .filter(it => activeCategories.includes(it.category) && it.startDate.startsWith(String(selectedYear)))
                      .sort((a, b) => a.startDate.localeCompare(b.startDate))
                      .map(it => (
                        <div key={it.id} onClick={() => setDayDrawerDate(it.startDate)} className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F4F5F7] dark:hover:bg-[#2E323C]/60 border border-[#E5E7EB] dark:border-[#2E323C] cursor-pointer">
                          <div className="flex items-center gap-3">
                            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${CATEGORIES[it.category]?.dot || 'bg-[#F2F3F6]'}`} />
                            <div>
                              <p className="text-sm font-bold">{it.title}</p>
                              <p className="text-xs text-[#6E727A]">{formatDisplayDate(it.startDate)} {it.endDate !== it.startDate ? `– ${formatDisplayDate(it.endDate)}` : ''} • {it.location}</p>
                            </div>
                          </div>
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${CATEGORIES[it.category]?.bg || ''}`}>{it.category}</span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 3: ACADEMIC CALENDAR (KPM 2027 OFFICIAL DATA)           */}
            {/* ============================================================== */}
            {activeTab === 'academic' && (() => {
              const kpm = KPM_ACADEMIC_2027[currentState.group];
              const kpmAddHols = OFFICIAL_HOLIDAYS.filter(h => h.year === 2027 && h.category === 'KPM Additional Holiday' && h.states.includes(selectedStateId));
              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#ECEEF2] text-[#B65148] dark:bg-[#B65148]/12 dark:text-[#DF9B80] text-xs font-bold">
                          KPM 2027 Rasmi (Lampiran {currentState.group})
                        </span>
                        <a href="https://www.moe.gov.my/" target="_blank" rel="noreferrer" className="text-xs text-[#B65148] flex items-center gap-1 hover:underline">
                          moe.gov.my <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <h2 className="text-xl font-bold mt-1">Kalendar Akademik {currentState.name} — Kumpulan {currentState.group}</h2>
                      <p className="text-xs text-[#6E727A] mt-0.5">{kpm.groupName}</p>
                    </div>
                    <label className="flex items-center gap-2 text-xs font-semibold bg-[#F2F3F6] dark:bg-[#272A32] px-3 py-2 rounded-xl cursor-pointer">
                      <input type="checkbox" checked={customInstitution} onChange={(e) => setCustomInstitution(e.target.checked)} className="rounded" />
                      Mod Institusi Bukan-KPM (IPTA/Swasta)
                    </label>
                  </div>

                  {customInstitution ? (
                    <div className="bg-[#F7ECE0] dark:bg-[#CB8654]/14 border border-[#CB8654]/45 dark:border-[#CB8654]/40 rounded-2xl p-6 text-center">
                      <GraduationCap className="w-10 h-10 text-[#CB8654] mx-auto mb-2" />
                      <h3 className="font-bold text-base">Mod Kalendar Institusi Tersuai Aktif</h3>
                      <p className="text-xs text-[#4B5563] dark:text-[#9BA1AE] max-w-lg mx-auto mt-1">
                        Takwim KPM tidak dipaksa ke atas Master Calendar anda. Anda boleh menambah tarikh semester, peperiksaan dan cuti institusi anda secara manual melalui Master Calendar.
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Academic KPIs */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs text-[#6E727A]">Jumlah Hari Persekolahan</p>
                          <p className="text-2xl font-black text-[#B65148] mt-1">{kpm.totalSchoolDays} hari</p>
                          <p className="text-[11px] text-[#868B94]">{kpm.totalSchoolWeeks} minggu rasmi</p>
                        </div>
                        <div className="bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs text-[#6E727A]">Baki Hari Persekolahan</p>
                          <p className="text-2xl font-black text-[#B65148] mt-1">{remainingSchoolDays2027} hari</p>
                          <p className="text-[11px] text-[#868B94]">Dikira automatik</p>
                        </div>
                        <div className="bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs text-[#6E727A]">Jumlah Cuti Penggal</p>
                          <p className="text-2xl font-black text-[#7E8E64] mt-1">{kpm.totalBreakDays} hari</p>
                          <p className="text-[11px] text-[#868B94]">{kpm.totalBreakWeeks} minggu cuti</p>
                        </div>
                        <div className="bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs text-[#6E727A]">Cuti Tambahan KPM</p>
                          <p className="text-2xl font-black text-teal-600 mt-1">{kpmAddHols.length} hari</p>
                          <p className="text-[11px] text-[#868B94]">Lampiran C ({currentState.name})</p>
                        </div>
                      </div>

                      {/* Terms Table */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] overflow-hidden">
                        <div className="p-4 border-b border-[#E5E7EB] dark:border-[#2E323C] font-bold text-sm">
                          Jadual Penggal & Cuti Persekolahan 2027
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead className="bg-[#F4F5F7] dark:bg-[#272A32]/85 text-[#6E727A] uppercase">
                              <tr>
                                <th className="p-3.5">Sesi / Cuti</th>
                                <th className="p-3.5">Tarikh Mula</th>
                                <th className="p-3.5">Tarikh Akhir</th>
                                <th className="p-3.5">Hari</th>
                                <th className="p-3.5">Minggu</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#2E323C]">
                              {kpm.terms.map(t => (
                                <tr key={t.id} className={t.type === 'break' ? 'bg-[#EEF2E7]/60 dark:bg-emerald-950/20 font-semibold' : ''}>
                                  <td className="p-3.5 flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${t.type === 'break' ? 'bg-[#7E8E64]' : 'bg-[#B65148]'}`} />
                                    {t.name}
                                  </td>
                                  <td className="p-3.5">{formatDisplayDate(t.start)}</td>
                                  <td className="p-3.5">{formatDisplayDate(t.end)}</td>
                                  <td className="p-3.5">{t.days} hari</td>
                                  <td className="p-3.5">{t.weeks} minggu</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Cuti Tambahan KPM Lampiran C */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C]">
                        <h3 className="font-bold text-sm mb-3">Cuti Tambahan Perayaan KPM 2027 — {currentState.name} (Lampiran C)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {kpmAddHols.map(h => (
                            <div key={h.id} className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/50">
                              <p className="text-xs font-bold text-teal-900 dark:text-teal-200">{h.name}</p>
                              <p className="text-xs text-teal-700 dark:text-teal-400 mt-1">{formatDisplayDate(h.date)} ({DAY_SHORT[getDayOfWeek(h.date)]})</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })()}

            {/* ============================================================== */}
            {/* MODULE 4: MALAYSIA STATE-BASED HOLIDAY INTELLIGENCE            */}
            {/* ============================================================== */}
            {activeTab === 'holidays' && (
              <div className="space-y-5">
                {/* Sub-tabs */}
                <div className="flex flex-wrap gap-2 bg-white dark:bg-[#1E2026] p-2 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                  {[
                    { id: 'directory', label: 'Direktori Cuti Negeri', icon: Flag },
                    { id: 'checker', label: 'Is It a Holiday? Checker', icon: Search },
                    { id: 'compare', label: 'Perbandingan 16 Negeri', icon: Compass },
                    { id: 'optimizer', label: 'Long Weekend & Kalkulator', icon: Sparkles },
                  ].map(st => {
                    const Icon = st.icon;
                    return (
                      <button
                        key={st.id}
                        onClick={() => setHolidaySubTab(st.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                          holidaySubTab === st.id ? 'bg-[#B65148] text-white shadow-sm' : 'text-[#4B5563] dark:text-[#D1D5DB] hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" /> {st.label}
                      </button>
                    );
                  })}
                </div>

                {/* SUB-TAB A: DIRECTORY */}
                {holidaySubTab === 'directory' && (
                  <div className="bg-white dark:bg-[#1E2026] rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] overflow-hidden">
                    <div className="p-4 border-b border-[#E5E7EB] dark:border-[#2E323C] flex items-center justify-between">
                      <h3 className="font-bold text-sm">Senarai Cuti {currentState.name} ({selectedYear}) — {stateHolidaysForYear.length} Rekod</h3>
                    </div>
                    <div className="divide-y divide-[#E5E7EB] dark:divide-[#2E323C]">
                      {stateHolidaysForYear.map(h => (
                        <div key={h.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F4F5F7] dark:hover:bg-[#2E323C]/40">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-sm">{h.name}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[h.category]?.bg || ''}`}>{h.subType}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${h.status === 'Verified' ? 'bg-[#E6ECDC] text-[#5D6B47]' : 'bg-[#F3E4D5] text-[#9F5E32]'}`}>
                                {h.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#6E727A] mt-1">
                              {formatDisplayDate(h.date)} ({DAY_SHORT[getDayOfWeek(h.date)]}) • Sumber: <a href={h.url} target="_blank" rel="noreferrer" className="text-[#B65148] hover:underline">{h.source}</a>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SUB-TAB B: IS IT A HOLIDAY? CHECKER */}
                {holidaySubTab === 'checker' && (() => {
                  const res = checkDateStatus(checkerDate, checkerState);
                  return (
                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-6 border border-[#E5E7EB] dark:border-[#2E323C] max-w-2xl mx-auto space-y-5">
                      <div className="text-center">
                        <h3 className="text-lg font-bold">Semakan "Is It a Holiday?" Malaysia</h3>
                        <p className="text-xs text-[#6E727A]">Pilih sebarang tarikh dan negeri untuk semakan rasmi cuti umum, cuti sekolah & KPM.</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-[#6E727A] block mb-1">Pilih Tarikh</label>
                          <input type="date" value={checkerDate} onChange={(e) => setCheckerDate(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-sm font-semibold" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-[#6E727A] block mb-1">Pilih Negeri</label>
                          <select value={checkerState} onChange={(e) => setCheckerState(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-sm font-semibold">
                            {MALAYSIA_STATES.map(s => <option key={s.id} value={s.id}>{s.name} (Kump. {s.group})</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="p-5 rounded-2xl bg-[#F4F5F7] dark:bg-[#272A32]/75 border border-[#E5E7EB] dark:border-[#2E323C] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#B65148]">{res.verdict}</span>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${res.status === 'Verified' ? 'bg-[#E6ECDC] text-[#5D6B47]' : 'bg-[#F3E4D5] text-[#9F5E32]'}`}>
                            {res.status}
                          </span>
                        </div>
                        <h4 className="text-xl font-black">{res.title}</h4>
                        <p className="text-xs text-[#4B5563] dark:text-[#D1D5DB]">{res.reason}</p>
                        <p className="text-[11px] text-[#6E727A] pt-2 border-t border-[#E5E7EB] dark:border-[#2E323C]">
                          Sumber Rasmi: <a href={res.url} target="_blank" rel="noreferrer" className="text-[#B65148] underline">{res.source}</a>
                        </p>
                      </div>
                    </div>
                  );
                })()}

                {/* SUB-TAB C: STATE HOLIDAY COMPARISON MATRIX */}
                {holidaySubTab === 'compare' && (() => {
                  const uniqueNames = Array.from(new Set(OFFICIAL_HOLIDAYS.filter(h => h.year === selectedYear).map(h => h.name)));
                  const matchingHols = OFFICIAL_HOLIDAYS.filter(h => h.year === selectedYear && h.name === compareFestival);

                  return (
                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-bold text-sm">Matriks Perbandingan 16 Negeri ({selectedYear})</h3>
                        <select value={compareFestival} onChange={(e) => setCompareFestival(e.target.value)} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold">
                          {uniqueNames.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {MALAYSIA_STATES.map(st => {
                          const isHol = matchingHols.some(h => h.states.includes(st.id));
                          const isUnconfirmed = matchingHols.some(h => h.unconfirmedStates?.includes(st.id));
                          const isKpm = matchingHols.some(h => h.states.includes(st.id) && h.category === 'KPM Additional Holiday');
                          return (
                            <div key={st.id} className={`p-3 rounded-xl border ${
                              isHol ? 'bg-[#EEF2E7] dark:bg-emerald-950/30 border-[#C7D1B7] dark:border-emerald-800'
                                : isUnconfirmed ? 'bg-[#F7ECE0] dark:bg-[#CB8654]/14 border-[#CB8654]/45 dark:border-[#CB8654]/40'
                                : 'bg-[#F4F5F7] dark:bg-[#272A32]/65 border-[#E5E7EB] dark:border-[#2E323C]'
                            }`}>
                              <p className="text-xs font-bold">{st.name}</p>
                              <p className={`text-[11px] font-semibold mt-1 ${
                                isHol ? 'text-[#5D6B47] dark:text-[#9BAA7D]' : isUnconfirmed ? 'text-[#9F5E32]' : 'text-[#6E727A]'
                              }`}>
                                {isKpm ? 'Cuti Tambahan KPM' : isHol ? '✓ Bercuti (Verified)' : isUnconfirmed ? '⚠ Belum Disahkan' : '✕ Tidak Bercuti'}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

                {/* SUB-TAB D: LONG WEEKEND FINDER & SMART CALCULATORS */}
                {holidaySubTab === 'optimizer' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#CB8654]" /> Cadangan Long Weekend ({currentState.name} {selectedYear})
                      </h3>
                      <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                        {longWeekendOpportunities.map(op => (
                          <div key={op.id} className="p-3.5 rounded-xl bg-[#F5E9DF]/70 dark:bg-[#CB8654]/15 border border-[#CB8654] dark:border-[#CB8654]/50">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-[#CB8654] dark:text-[#CB8654]">{op.holiday}</span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#CB8654]/15 dark:bg-[#CB8654]/15 text-[#CB8654] dark:text-[#CB8654]">
                                {op.totalDays} Hari Cuti
                              </span>
                            </div>
                            <p className="text-xs text-[#4B5563] dark:text-[#D1D5DB] mt-1">{op.tip}</p>
                            <p className="text-[10px] text-[#868B94] mt-1">{op.type} • Tarikh Cuti: {formatDisplayDate(op.holidayDate)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <Calculator className="w-4 h-4 text-[#B65148]" /> Kalkulator Tarikh, Hari Bekerja & Hari Sekolah
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-[#6E727A] block mb-1">Tarikh Mula</label>
                          <input type="date" value={calcStart} onChange={(e) => setCalcStart(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="text-xs text-[#6E727A] block mb-1">Tarikh Tamat</label>
                          <input type="date" value={calcEnd} onChange={(e) => setCalcEnd(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                        <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                          <p className="text-[11px] text-[#6E727A]">Jumlah Hari</p>
                          <p className="text-xl font-black">{calcStats.total}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]/90">
                          <p className="text-[11px] text-[#B65148]">Hari Bekerja</p>
                          <p className="text-xl font-black text-[#B65148] dark:text-[#DF9B80]">{calcStats.working}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
                          <p className="text-[11px] text-[#B65148]">Hari Sekolah (KPM)</p>
                          <p className="text-xl font-black text-[#B65148] dark:text-[#DF9B80]">{calcStats.school}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F9EAE8] dark:bg-[#3F2623]">
                          <p className="text-[11px] text-[#B65148]">Cuti Umum</p>
                          <p className="text-xl font-black text-[#9B3E36] dark:text-[#DF9B80]">{calcStats.holidays}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
                          <p className="text-[11px] text-[#6E727A]">Hujung Minggu</p>
                          <p className="text-xl font-black">{calcStats.weekends}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 5: FLIGHT MANAGER                                       */}
            {/* ============================================================== */}
            {activeTab === 'flights' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold">Flight Manager</h2>
                    <p className="text-xs text-[#6E727A]">Mod kemas kini manual — status penerbangan sebenar tidak direka tanpa kunci API tracking.</p>
                  </div>
                  <button onClick={() => setFlightModal({ open: true, data: null })} className="px-4 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Tambah Penerbangan
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {flights.map(f => {
                    const daysLeft = Math.max(0, daysBetween(todayISO, f.depDate));
                    return (
                      <div key={f.id} className="bg-white dark:bg-[#1E2026] rounded-3xl border border-[#E5E7EB] dark:border-[#2E323C] overflow-hidden shadow-sm">
                        {/* Boarding Pass Header */}
                        <div className="bg-gradient-to-r from-[#B65148] to-[#CB8654] p-5 text-white">
                          <div className="flex justify-between items-center text-xs opacity-90">
                            <span className="font-bold">{f.airline} • {f.flightNumber}</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/20 font-semibold">{f.status}</span>
                          </div>
                          <div className="flex items-center justify-between my-4">
                            <div>
                              <p className="text-3xl font-black">{f.depAirport}</p>
                              <p className="text-xs opacity-90">{formatDisplayDate(f.depDate)} • {f.depTime}</p>
                            </div>
                            <div className="text-center">
                              <Plane className="w-6 h-6 mx-auto" />
                              <p className="text-[10px] mt-1 font-semibold">{daysLeft} hari lagi</p>
                            </div>
                            <div className="text-right">
                              <p className="text-3xl font-black">{f.arrAirport}</p>
                              <p className="text-xs opacity-90">{formatDisplayDate(f.arrDate || f.depDate)} • {f.arrTime}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/20 text-xs">
                            <div><span className="opacity-70 block text-[10px]">PNR</span><span className="font-mono font-bold">{f.pnr}</span></div>
                            <div><span className="opacity-70 block text-[10px]">Terminal</span><span className="font-bold">{f.terminal}</span></div>
                            <div><span className="opacity-70 block text-[10px]">Seat / Harga</span><span className="font-bold">{f.seat} • RM{f.price}</span></div>
                          </div>
                        </div>

                        {/* Checklist & Milestone Reminders */}
                        <div className="p-5 space-y-4">
                          <div>
                            <p className="text-xs font-bold mb-2">Senarai Semak Pra-Penerbangan</p>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { k: 'checkin', l: 'Online Check-in' },
                                { k: 'ticket', l: 'E-Tiket / Boarding Pass' },
                                { k: 'passport', l: 'MyKad / Pasport' },
                                { k: 'baggage', l: `Bagasi (${f.baggage})` }
                              ].map(ck => (
                                <label key={ck.k} className="flex items-center gap-2 text-xs p-2 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={f.checklist?.[ck.k] || false}
                                    onChange={() => setFlights(prev => prev.map(fl => fl.id === f.id ? { ...fl, checklist: { ...fl.checklist, [ck.k]: !fl.checklist?.[ck.k] } } : fl))}
                                  />
                                  <span className={f.checklist?.[ck.k] ? 'line-through text-[#868B94]' : ''}>{ck.l}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="text-[11px] text-[#6E727A] bg-[#F4F5F7] dark:bg-[#272A32]/75 p-3 rounded-xl">
                            <p className="font-bold text-[#374151] dark:text-[#D1D5DB] mb-1">Jadual Peringatan Automatik:</p>
                            30 hari, 14 hari, 7 hari, 3 hari, 1 hari, 6 jam & 3 jam sebelum berlepas.
                          </div>

                          <div className="flex justify-end gap-2">
                            <button onClick={() => setFlightModal({ open: true, data: f })} className="px-3 py-1.5 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold">Edit / Status</button>
                            <button onClick={() => { setFlights(prev => prev.filter(x => x.id !== f.id)); showToast('Penerbangan dipadam', 'info'); }} className="px-3 py-1.5 rounded-xl bg-[#F9EAE8] text-[#B65148] text-xs font-semibold">Padam</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 6: VACATION PLANNER                                     */}
            {/* ============================================================== */}
            {activeTab === 'vacations' && (
              <div className="flex items-center gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setVacSubMode('core')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${vacSubMode === 'core' ? 'terra-btn-primary border-transparent' : ''}`}
                  style={vacSubMode === 'core' ? undefined : { backgroundColor: 'var(--terra-surface)', borderColor: 'var(--terra-border)', color: 'var(--terra-text)' }}
                >
                  Pelan &amp; Bajet Utama
                </button>
                <button
                  type="button"
                  onClick={() => setVacSubMode('planner')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${vacSubMode === 'planner' ? 'terra-btn-primary border-transparent' : ''}`}
                  style={vacSubMode === 'planner' ? undefined : { backgroundColor: 'var(--terra-surface)', borderColor: 'var(--terra-border)', color: 'var(--terra-text)' }}
                >
                  Perancang Lanjutan
                </button>
              </div>
            )}
            {activeTab === 'vacations' && vacSubMode === 'planner' && (
              <div className="mb-6">
                <TravelPlannerPanel onToast={showToast} />
              </div>
            )}
            {activeTab === 'vacations' && vacSubMode === 'core' && (() => {
              const activeVac = vacations.find(v => v.id === selectedVacId) || vacations[0];
              const totalSpent = activeVac ? activeVac.expenses.reduce((s, e) => s + Number(e.amount), 0) : 0;

              return (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Vacation Planner</h2>
                    <button onClick={() => setVacationModal({ open: true, data: null })} className="px-4 py-2 rounded-xl bg-[#CB8654] text-white text-xs font-semibold flex items-center gap-1.5">
                      <Plus className="w-4 h-4" /> Rancang Percutian
                    </button>
                  </div>

                  {/* Trip Selector Pills */}
                  <div className="flex flex-wrap gap-2">
                    {vacations.map(v => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVacId(v.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                          activeVac?.id === v.id ? 'bg-[#CB8654] text-white border-[#CB8654]' : 'bg-white dark:bg-[#1E2026] border-[#E5E7EB] dark:border-[#2E323C]'
                        }`}
                      >
                        🌴 {v.name}
                      </button>
                    ))}
                  </div>

                  {activeVac && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                      {/* Trip Summary & Budget */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                        <div>
                          <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#F0E1D4] text-[#9F5D34]">
                            {Math.max(0, daysBetween(todayISO, activeVac.startDate))} Hari Lagi
                          </span>
                          <h3 className="text-lg font-bold mt-2">{activeVac.name}</h3>
                          <p className="text-xs text-[#6E727A]">{activeVac.destination} • {formatDisplayDate(activeVac.startDate)} – {formatDisplayDate(activeVac.endDate)}</p>
                          <p className="text-xs font-semibold text-[#CB8654] mt-1">
                            {daysBetween(activeVac.startDate, activeVac.endDate) + 1} Hari / {Math.max(0, daysBetween(activeVac.startDate, activeVac.endDate))} Malam
                          </p>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85 space-y-2">
                          <div className="flex justify-between text-xs font-bold">
                            <span>Bajet vs Perbelanjaan</span>
                            <span>RM {totalSpent} / RM {activeVac.budget}</span>
                          </div>
                          <div className="w-full h-2.5 bg-[#ECEEF2] dark:bg-[#F2F3F6] rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${totalSpent > activeVac.budget ? 'bg-[#B65148]' : 'bg-[#CB8654]'}`} style={{ width: `${Math.min(100, (totalSpent / Math.max(1, activeVac.budget)) * 100)}%` }} />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-xs font-bold">Rekod Perbelanjaan</p>
                          {activeVac.expenses.map(ex => (
                            <div key={ex.id} className="flex justify-between text-xs p-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32]/75">
                              <span>{ex.title} <span className="text-[10px] text-[#868B94]">({ex.category})</span></span>
                              <span className="font-bold">RM {ex.amount}</span>
                            </div>
                          ))}
                          <button
                            onClick={() => {
                              const newExp = { id: `ex-${Date.now()}`, category: 'Food', title: 'Makan & Aktiviti Tambahan', amount: 150 };
                              setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, expenses: [...v.expenses, newExp] } : v));
                              showToast('Perbelanjaan RM150 ditambah');
                            }}
                            className="w-full py-2 rounded-xl border border-dashed border-[#D1D5DB] dark:border-[#2E323C] text-xs font-semibold text-[#6E727A] hover:border-[#CB8654]"
                          >
                            + Tambah Perbelanjaan Pantas (RM150)
                          </button>
                        </div>
                      </div>

                      {/* Daily Itinerary */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
                        <h4 className="font-bold text-sm">Itinerari Harian</h4>
                        {activeVac.itinerary.map(it => (
                          <div key={it.id} className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-[#F0E1D4] text-[#9F5D34] dark:bg-[#272A32] dark:text-[#DF9B80] text-xs font-bold flex items-center justify-center shrink-0">
                              H{it.day}
                            </span>
                            <div>
                              <p className="text-xs font-bold">{it.title}</p>
                              <p className="text-[11px] text-[#6E727A]">{it.time}</p>
                            </div>
                          </div>
                        ))}
                        <button
                          onClick={() => {
                            const nextDay = activeVac.itinerary.length + 1;
                            setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, itinerary: [...v.itinerary, { id: `it-${Date.now()}`, day: nextDay, title: `Aktiviti Hari ${nextDay}`, time: '10:00' }] } : v));
                          }}
                          className="w-full py-2 rounded-xl bg-[#F5E9DF] dark:bg-[#272A32] text-[#9F5D34] dark:text-[#DF9B80] text-xs font-semibold"
                        >
                          + Tambah Aktiviti Hari Seterusnya
                        </button>
                      </div>

                      {/* Travel & Packing Checklists */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                        <div>
                          <h4 className="font-bold text-sm mb-2">Travel Checklist</h4>
                          <div className="space-y-1.5">
                            {activeVac.travelChecklist.map(item => (
                              <label key={item.id} className="flex items-center gap-2 text-xs p-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32]/75 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={item.done}
                                  onChange={() => setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, travelChecklist: v.travelChecklist.map(c => c.id === item.id ? { ...c, done: !c.done } : c) } : v))}
                                />
                                <span className={item.done ? 'line-through text-[#868B94]' : ''}>{item.text}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-bold text-sm mb-2">Packing Checklist</h4>
                          <div className="space-y-1.5">
                            {activeVac.packingChecklist.map(item => (
                              <label key={item.id} className="flex items-center gap-2 text-xs p-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32]/75 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={item.done}
                                  onChange={() => setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, packingChecklist: v.packingChecklist.map(c => c.id === item.id ? { ...c, done: !c.done } : c) } : v))}
                                />
                                <span className={item.done ? 'line-through text-[#868B94]' : ''}>{item.text}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* ============================================================== */}
            {/* MODULE 7: REMINDERS & ALERTS                                   */}
            {/* ============================================================== */}
            {activeTab === 'reminders' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">Smart Reminders & Conflict Center</h2>
                    <p className="text-xs text-[#6E727A]">Notifikasi dalam aplikasi, Browser Notification API & status PWA Push.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if ('Notification' in window) {
                          Notification.requestPermission().then(p => showToast(`Status Browser Notification: ${p}`));
                        } else {
                          showToast('Browser ini tidak menyokong Notification API', 'info');
                        }
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#ECEEF2] dark:bg-[#272A32] text-xs font-semibold flex items-center gap-1.5"
                    >
                      <BellRing className="w-3.5 h-3.5" /> Aktifkan Push
                    </button>
                    <button onClick={() => setReminderModal({ open: true })} className="px-4 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                      <Plus className="w-4 h-4" /> Tambah Peringatan
                    </button>
                  </div>
                </div>

                {/* Conflict Center */}
                {conflicts.length > 0 && (
                  <div className="bg-[#F7ECE0] dark:bg-[#CB8654]/14 border border-[#CB8654]/45 dark:border-[#CB8654]/40 rounded-2xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-[#CB8654] dark:text-[#CB8654] flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" /> Amaran Pertindihan Jadual ({conflicts.length})
                    </h3>
                    {conflicts.map(c => (
                      <p key={c.id} className="text-xs text-[#8A522B] dark:text-[#DF9B80] bg-white/60 dark:bg-[#1E2026]/50 p-2.5 rounded-xl">
                        • {c.suggestion}
                      </p>
                    ))}
                  </div>
                )}

                {/* Filter Tabs */}
                <div className="flex gap-2">
                  {['all', 'unread', 'snoozed'].map(f => (
                    <button key={f} onClick={() => setRemFilter(f)} className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize ${remFilter === f ? 'bg-[#B65148] text-white' : 'bg-white dark:bg-[#1E2026] border border-[#E5E7EB] dark:border-[#2E323C]'}`}>
                      {f}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {reminders
                    .filter(r => remFilter === 'all' ? true : remFilter === 'unread' ? !r.read : !!r.snoozedUntil)
                    .map(r => (
                      <div key={r.id} className={`bg-white dark:bg-[#1E2026] p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${r.read ? 'opacity-60 border-[#E5E7EB] dark:border-[#2E323C]' : 'border-[#DF9B80] dark:border-[#2E323C]'}`}>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[r.category]?.bg || ''}`}>{r.category}</span>
                            <span className="text-xs font-bold">{r.title}</span>
                          </div>
                          <p className="text-[11px] text-[#6E727A] mt-1">{formatDisplayDate(r.date)} • {r.time} {r.snoozedUntil ? `• Snoozed (${r.snoozedUntil})` : ''}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => setReminders(prev => prev.map(x => x.id === r.id ? { ...x, read: !x.read } : x))} className="px-2.5 py-1 rounded-lg bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold">
                            {r.read ? 'Tanda Belum Baca' : 'Mark as Read'}
                          </button>
                          <button onClick={() => { setReminders(prev => prev.map(x => x.id === r.id ? { ...x, snoozedUntil: '+1 jam' } : x)); showToast('Peringatan ditunda 1 jam'); }} className="px-2.5 py-1 rounded-lg bg-[#F3E4D5] text-[#8A522B] text-xs font-semibold">
                            Snooze +1j
                          </button>
                          <button onClick={() => setReminders(prev => prev.filter(x => x.id !== r.id))} className="p-1.5 text-rose-500 hover:bg-[#F9EAE8] rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 8: REPORTS & ANALYTICS                                  */}
            {/* ============================================================== */}
            {activeTab === 'reports' && (() => {
              const kpm = KPM_ACADEMIC_2027[currentState.group];
              const academicChartData = kpm.terms.map(t => ({ name: t.name.split(' ')[0] + ' ' + (t.name.split(' ')[1] || ''), Hari: t.days }));
              const catCounts = Object.keys(CATEGORIES).map(cat => ({
                name: cat,
                value: masterItems.filter(i => i.category === cat && i.startDate.startsWith(String(selectedYear))).length
              })).filter(c => c.value > 0);
              const PIE_COLORS = ['#B65148', '#CB8654', '#E11D48', '#059669', '#D97706', '#0284C7', '#4F46E5'];

              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold">Reports & Analytics ({currentState.name} {selectedYear})</h2>
                      <p className="text-xs text-[#6E727A]">Laporan akademik, cuti, aktiviti bulanan & perbelanjaan perjalanan.</p>
                    </div>
                    <div className="flex flex-wrap gap-2 print:hidden">
                      <button onClick={handleExportCSV} className="px-3.5 py-2 rounded-xl bg-[#7E8E64] text-white text-xs font-semibold flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Export CSV
                      </button>
                      <button onClick={handleExportICS} className="px-3.5 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                        <CalendarIcon className="w-3.5 h-3.5" /> Export ICS
                      </button>
                      <button onClick={() => window.print()} className="px-3.5 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-[#1D1D1F] dark:text-[#F4F5F7] border border-[#E5E7EB] dark:border-[#2E323C] hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] text-xs font-semibold flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" /> Cetak / PDF
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                      <h3 className="font-bold text-sm mb-4">Taburan Hari Persekolahan & Cuti Penggal 2027 (Kump. {currentState.group})</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={academicChartData}>
                            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <RechartsTooltip />
                            <Bar dataKey="Hari" fill="#B65148" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                      <h3 className="font-bold text-sm mb-4">Pecahan Kategori Kalendar ({selectedYear})</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={catCounts} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                              {catCounts.map((_, idx) => <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                            </Pie>
                            <RechartsTooltip />
                            <Legend wrapperStyle={{ fontSize: '11px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ============================================================== */}
            {/* MODULE 9: SETTINGS & DATA MANAGEMENT                           */}
            {/* ============================================================== */}
            {activeTab === 'settings' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Pusat Sandaran & Eksport (.ICS / JSON) */}
                  <div className="terra-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 border-l-4" style={{ borderLeftColor: '#7C4A2D' }}>
                    <div className="space-y-1 min-w-0">
                      <h3 className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--terra-text)' }}>
                        <Download className="w-4 h-4 text-[#7C4A2D] dark:text-[#C98A55]" />
                        <span>Pusat Sandaran & Eksport Kalendar</span>
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--terra-muted)' }}>
                        Eksport jadual ke Apple/Google Calendar (.ICS) atau simpan & pulihkan sandaran penuh JSON.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleExportICS()}
                      className="px-4 py-2.5 rounded-full bg-[#7C4A2D] hover:bg-[#683C23] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-sm shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Buka Sandaran / .ICS</span>
                    </button>
                  </div>

                <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                  <h3 className="font-bold text-base">Tetapan Aplikasi</h3>
                  <div className="space-y-3 text-sm">
                    <label className="flex items-center justify-between p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                      <span className="font-semibold text-xs">Papar Tarikh Gaji Penjawat Awam 2027 (SPANM Bil. 5/2026)</span>
                      <input type="checkbox" checked={showPaydays} onChange={(e) => setShowPaydays(e.target.checked)} />
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                      <span className="font-semibold text-xs">Mod Gelap (Dark Mode)</span>
                      <input type="checkbox" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
                    </label>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
                    <h4 className="font-bold text-xs uppercase text-[#6E727A]">Pengurusan Data & Backup</h4>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={handleExportJSON} className="px-3.5 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Backup JSON
                      </button>
                      <label className="px-3.5 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" /> Restore JSON
                        <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                      </label>
                      <button
                        onClick={() => {
                          setEvents(INITIAL_EVENTS);
                          setFlights(INITIAL_FLIGHTS);
                          setVacations(INITIAL_VACATIONS);
                          setReminders(INITIAL_REMINDERS);
                          showToast('Data demo ditetapkan semula');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#F9EAE8] text-[#B65148] text-xs font-semibold flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Reset Demo Data
                      </button>
                    </div>
                  </div>
                </div>

                {/* Official Sources & Audit Log */}
                <div className="space-y-5">
                  <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] space-y-2.5">
                    <h3 className="font-bold text-sm flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#7E8E64]" /> Sumber Rasmi Rujukan</h3>
                    <ul className="text-xs space-y-1.5 text-[#4B5563] dark:text-[#9BA1AE]">
                      <li>• Kementerian Pendidikan Malaysia (KPM): <a href="https://www.moe.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">moe.gov.my</a></li>
                      <li>• Portal Rasmi Kerajaan Malaysia: <a href="https://www.malaysia.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">malaysia.gov.my</a></li>
                      <li>• Jabatan Akauntan Negara Malaysia (SPANM Bil. 5/2026): <a href="https://www.anm.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">anm.gov.my</a></li>
                    </ul>
                  </div>

                  <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                    <h3 className="font-bold text-sm mb-3 flex items-center gap-2"><History className="w-4 h-4 text-[#6E727A]" /> Audit Log Aktiviti</h3>
                    <div className="space-y-1.5 max-h-48 overflow-y-auto text-xs">
                      {auditLogs.map(log => (
                        <div key={log.id} className="p-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32]/75 flex justify-between gap-2">
                          <span>{log.action}</span>
                          <span className="text-[10px] text-[#868B94] shrink-0">{log.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
        {/* ================================================================ */}
        {/* DAY DETAIL DRAWER                                                */}
        {/* ================================================================ */}
        {dayDrawerDate && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setDayDrawerDate(null)} />
            <div className="relative w-full max-w-md bg-white dark:bg-[#1E2026] h-full shadow-2xl p-6 flex flex-col z-10 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#2E323C]">
                <div>
                  <p className="text-xs font-semibold text-[#B65148]">{DAY_SHORT[getDayOfWeek(dayDrawerDate)]} • {currentState.name}</p>
                  <h3 className="text-lg font-bold">{formatDisplayDate(dayDrawerDate)}</h3>
                </div>
                <button onClick={() => setDayDrawerDate(null)} className="p-2 rounded-xl hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]"><X className="w-5 h-5" /></button>
              </div>
              <div className="flex-1 py-4 space-y-3">
                {masterItems.filter(it => isDateInRange(dayDrawerDate, it.startDate, it.endDate)).map(it => (
                  <div key={it.id} className="p-3.5 rounded-2xl bg-[#F4F5F7] dark:bg-[#272A32]/85 border border-[#E5E7EB]/70 dark:border-[#2E323C] space-y-1">
                    <div className="flex justify-between items-center">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[it.category]?.bg || ''}`}>{it.category}</span>
                      {!it.readonly && (
                        <div className="flex gap-1">
                          <button onClick={() => { setEventModal({ open: true, data: it }); setDayDrawerDate(null); }} className="p-1 text-[#B65148]"><Edit3 className="w-3.5 h-3.5" /></button>
                          <button onClick={() => deleteEvent(it.id)} className="p-1 text-[#B65148]"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      )}
                    </div>
                    <p className="font-bold text-sm">{it.title}</p>
                    <p className="text-xs text-[#6E727A]">{it.startTime} • {it.location}</p>
                    {it.notes && <p className="text-xs text-[#4B5563] dark:text-[#9BA1AE]">{it.notes}</p>}
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setEventModal({ open: true, data: { startDate: dayDrawerDate, endDate: dayDrawerDate } }); setDayDrawerDate(null); }}
                className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold"
              >
                + Tambah Acara pada Tarikh Ini
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* MODALS: EVENT, FLIGHT, VACATION, REMINDER                        */}
        {/* ================================================================ */}
        {eventModal.open && (
          <EventModalForm
            initial={eventModal.data}
            onClose={() => setEventModal({ open: false, data: null })}
            onSave={saveEvent}
          />
        )}

        {flightModal.open && (
          <FlightModalForm
            initial={flightModal.data}
            onClose={() => setFlightModal({ open: false, data: null })}
            onSave={saveFlight}
          />
        )}

        {vacationModal.open && (
          <VacationModalForm
            initial={vacationModal.data}
            onClose={() => setVacationModal({ open: false, data: null })}
            onSave={saveVacation}
          />
        )}

        {reminderModal.open && (
          <ReminderModalForm
            onClose={() => setReminderModal({ open: false })}
            onSave={(rem) => {
              setReminders(prev => [{ ...rem, id: `rem-${Date.now()}`, read: false, snoozedUntil: null }, ...prev]);
              showToast('Peringatan baharu ditambah');
              setReminderModal({ open: false });
            }}
          />
        )}

        {/* TOAST NOTIFICATION */}
        {toast && (
          <div className="fixed bottom-5 right-4 lg:bottom-6 lg:right-6 z-50 px-4 py-3 rounded-2xl bg-[#1D1D1F] dark:bg-white text-white dark:text-[#1D1D1F] text-xs font-bold shadow-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-[#7E8E64]" />
            {toast.message}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 10. MODAL FORM COMPONENTS
// ============================================================================

function EventModalForm({ initial, onClose, onSave }) {
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    id: initial?.id || null,
    title: initial?.title || '',
    category: initial?.category || 'Academic',
    startDate: initial?.startDate || '2027-01-15',
    endDate: initial?.endDate || initial?.startDate || '2027-01-15',
    startTime: initial?.startTime || '09:00',
    endTime: initial?.endTime || '10:00',
    location: initial?.location || '',
    notes: initial?.notes || '',
    recurrence: initial?.recurrence || 'None',
    reminder: initial?.reminder || '1 day before',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#1E2026] rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">{form.id ? 'Edit Acara' : 'Tambah Acara Baharu'}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3 text-xs">
          <input required placeholder="Tajuk Acara" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] font-semibold" />
          <div className="grid grid-cols-2 gap-2">
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="px-3 py-2.5 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] font-semibold">
              {Object.keys(CATEGORIES).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={form.recurrence} onChange={e => setForm({ ...form, recurrence: e.target.value })} className="px-3 py-2.5 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] font-semibold">
              {['None', 'Daily', 'Weekly', 'Monthly', 'Yearly'].map(r => <option key={r} value={r}>Ulang: {r}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value, endDate: e.target.value > form.endDate ? e.target.value : form.endDate })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
            <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input type="time" value={form.startTime} onChange={e => setForm({ ...form, startTime: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
            <input placeholder="Lokasi" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          </div>
          <textarea placeholder="Nota tambahan..." rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
        </div>
        {error && <p className="text-[11px] font-semibold text-[#B65148]">{error}</p>}
        <button
          onClick={() => {
            if (!form.title.trim()) { setError('Sila masukkan tajuk acara.'); return; }
            onSave({ ...form, endDate: form.endDate < form.startDate ? form.startDate : form.endDate });
          }}
          className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold"
        >
          Simpan Acara
        </button>
      </div>
    </div>
  );
}

function FlightModalForm({ initial, onClose, onSave }) {
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    id: initial?.id || null,
    airline: initial?.airline || 'Malaysia Airlines',
    flightNumber: initial?.flightNumber || '',
    pnr: initial?.pnr || '',
    depAirport: initial?.depAirport || 'KUL',
    arrAirport: initial?.arrAirport || 'PEN',
    depDate: initial?.depDate || '2027-06-01',
    depTime: initial?.depTime || '09:00',
    arrDate: initial?.arrDate || '2027-06-01',
    arrTime: initial?.arrTime || '10:00',
    terminal: initial?.terminal || 'Terminal 1',
    seat: initial?.seat || '12A',
    baggage: initial?.baggage || '20kg',
    price: initial?.price || 250,
    status: initial?.status || 'Confirmed',
    notes: initial?.notes || ''
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#1E2026] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C] max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">{form.id ? 'Edit Penerbangan' : 'Tambah Penerbangan'}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <input placeholder="Syarikat (cth: AirAsia)" value={form.airline} onChange={e => setForm({ ...form, airline: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="No. Flight (cth: AK 5110)" value={form.flightNumber} onChange={e => setForm({ ...form, flightNumber: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="Berlepas (KUL)" value={form.depAirport} onChange={e => setForm({ ...form, depAirport: e.target.value.toUpperCase() })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="Tiba (BKI)" value={form.arrAirport} onChange={e => setForm({ ...form, arrAirport: e.target.value.toUpperCase() })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input type="date" value={form.depDate} onChange={e => setForm({ ...form, depDate: e.target.value, arrDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input type="time" value={form.depTime} onChange={e => setForm({ ...form, depTime: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="PNR / Booking Ref" value={form.pnr} onChange={e => setForm({ ...form, pnr: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
            {['Confirmed', 'Checked-In', 'Delayed', 'Completed', 'Manual Update'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <input placeholder="Seat" value={form.seat} onChange={e => setForm({ ...form, seat: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input type="number" placeholder="Harga (RM)" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
        </div>
        {error && <p className="text-[11px] font-semibold text-[#B65148]">{error}</p>}
        <button
          onClick={() => {
            if (!form.flightNumber.trim()) { setError('Sila masukkan nombor penerbangan.'); return; }
            onSave({ ...form, arrDate: (form.arrDate || form.depDate) < form.depDate ? form.depDate : (form.arrDate || form.depDate) });
          }}
          className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold"
        >
          Simpan Penerbangan
        </button>
      </div>
    </div>
  );
}

function VacationModalForm({ initial, onClose, onSave }) {
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    id: initial?.id || null,
    name: initial?.name || '',
    destination: initial?.destination || '',
    startDate: initial?.startDate || '2027-08-28',
    endDate: initial?.endDate || '2027-09-01',
    accommodation: initial?.accommodation || '',
    transport: initial?.transport || '',
    budget: initial?.budget || 2500,
    notes: initial?.notes || ''
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#1E2026] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">Rancang Percutian Baharu</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-2.5 text-xs">
          <input placeholder="Nama Percutian" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="Destinasi" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value, endDate: e.target.value > form.endDate ? e.target.value : form.endDate })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
            <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          </div>
          <input placeholder="Penginapan" value={form.accommodation} onChange={e => setForm({ ...form, accommodation: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input type="number" placeholder="Bajet (RM)" value={form.budget} onChange={e => setForm({ ...form, budget: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
        </div>
        {error && <p className="text-[11px] font-semibold text-[#B65148]">{error}</p>}
        <button
          onClick={() => {
            if (!form.name.trim()) { setError('Sila masukkan nama percutian.'); return; }
            onSave({ ...form, endDate: form.endDate < form.startDate ? form.startDate : form.endDate });
          }}
          className="w-full py-2.5 rounded-xl bg-[#CB8654] text-white text-xs font-bold"
        >
          Simpan Percutian
        </button>
      </div>
    </div>
  );
}

function ReminderModalForm({ onClose, onSave }) {
  const [error, setError] = useState('');
  const [form, setForm] = useState({ title: '', date: '2027-01-10', time: '09:00', category: 'Personal', priority: 'Medium' });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#1E2026] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">Tambah Peringatan</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-2.5 text-xs">
          <input placeholder="Tajuk Peringatan" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
            <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          </div>
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
            {Object.keys(CATEGORIES).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {error && <p className="text-[11px] font-semibold text-[#B65148]">{error}</p>}
        <button
          onClick={() => {
            if (!form.title.trim()) { setError('Sila masukkan tajuk peringatan.'); return; }
            onSave(form);
          }}
          className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold"
        >
          Simpan Peringatan
        </button>
      </div>
    
    </div>
  );
}

export default function App() {
  const [phase1DbReady, setPhase1DbReady] = React.useState(false);

  React.useEffect(() => {
    saveToIDB('alc_phase2_init', true).finally(() => setPhase1DbReady(true));
  }, []);

  return (
    <MalaysiaStateProvider phase1DbReady={phase1DbReady}>
      <Phase1AppInner />
      <FirstTimeStateModal />
      <TerraAmbientBackdrop />
      <TransferModalHost />
      <PwaStatusBanner />
    </MalaysiaStateProvider>
  );
}


```

---
### FILE: `src/components/CurrentMonthAutoFeed.tsx`
```tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Pause,
  Play,
  Plus,
} from 'lucide-react';

export interface ScheduleFeedItem {
  id: string;
  title: string;
  startDate: string;
  endDate?: string;
  startTime?: string;
  location?: string;
  category: string;
  sourceType?: string;
  notes?: string;
}

interface CurrentMonthAutoFeedProps {
  items: ScheduleFeedItem[];
  todayISO: string;
  selectedYear: number;
  categories: Record<string, { color?: string; bg?: string; dot?: string }>;
  onSelectDate: (isoDate: string) => void;
  onOpenCalendar: () => void;
  onAddEvent: () => void;
}

const MONTHS_MY = [
  'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
  'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember',
];
const DAYS_MY = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];

function parseISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function daysDiff(fromISO: string, toISO: string): number {
  const a = parseISO(fromISO).getTime();
  const b = parseISO(toISO).getTime();
  return Math.round((b - a) / 86400000);
}

function formatShortDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${(MONTHS_MY[(m || 1) - 1] || '').slice(0, 3)} ${y}`;
}

function getAccentColor(sourceType?: string, category?: string): string {
  if (sourceType === 'holiday' || category === 'Cuti Umum') return '#CB8654';
  if (sourceType === 'school_break' || category === 'Akademik') return '#7C4A2D';
  if (sourceType === 'vacation' || category === 'Percutian') return '#7E8E64';
  if (sourceType === 'flight' || category === 'Penerbangan') return '#B65148';
  if (sourceType === 'payday' || category === 'Gaji') return '#5B7C6A';
  return '#7C4A2D';
}

export const CurrentMonthAutoFeed: React.FC<CurrentMonthAutoFeedProps> = ({
  items,
  todayISO,
  selectedYear,
  categories,
  onSelectDate,
  onOpenCalendar,
  onAddEvent,
}) => {
  const initialYM = useMemo(() => {
    const nowYM = todayISO.slice(0, 7);
    if (items.some((it) => it.startDate.startsWith(nowYM))) return nowYM;
    const sameMonthSelectedYear = `${selectedYear}-${todayISO.slice(5, 7)}`;
    if (items.some((it) => it.startDate.startsWith(sameMonthSelectedYear))) {
      return sameMonthSelectedYear;
    }
    const sorted = [...items].sort((a, b) => a.startDate.localeCompare(b.startDate));
    const upcoming = sorted.find((it) => (it.endDate || it.startDate) >= todayISO);
    if (upcoming) return upcoming.startDate.slice(0, 7);
    if (sorted.length > 0) return sorted[0].startDate.slice(0, 7);
    return `${selectedYear}-01`;
  }, [items, todayISO, selectedYear]);

  const [activeYM, setActiveYM] = useState<string>(initialYM);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [phase, setPhase] = useState<'enter' | 'visible' | 'exit'>('enter');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [showAll, setShowAll] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveYM(initialYM);
  }, [initialYM]);

  const monthItems = useMemo(() => {
    return items
      .filter((it) => {
        const startYM = it.startDate.slice(0, 7);
        const endYM = (it.endDate || it.startDate).slice(0, 7);
        return startYM === activeYM || endYM === activeYM || (startYM < activeYM && endYM > activeYM);
      })
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [items, activeYM]);

  useEffect(() => {
    setActiveIndex(0);
    setPhase('enter');
  }, [activeYM, monthItems.length]);

  const shiftMonth = (delta: number) => {
    const [y, m] = activeYM.split('-').map(Number);
    const next = new Date(y, (m || 1) - 1 + delta, 1);
    const ny = next.getFullYear();
    const nm = String(next.getMonth() + 1).padStart(2, '0');
    setActiveYM(`${ny}-${nm}`);
  };

  const jumpToIndex = (targetIdx: number) => {
    if (targetIdx === activeIndex || monthItems.length <= 1) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('exit');
    timerRef.current = window.setTimeout(() => {
      setActiveIndex(targetIdx);
      setPhase('enter');
    }, 420);
  };

  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (monthItems.length === 0) return;

    if (phase === 'enter') {
      timerRef.current = window.setTimeout(() => {
        setPhase('visible');
      }, 560);
    } else if (phase === 'visible') {
      if (monthItems.length <= 1 || isPaused || isHovered) return;
      timerRef.current = window.setTimeout(() => {
        setPhase('exit');
      }, 3600);
    } else if (phase === 'exit') {
      timerRef.current = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % monthItems.length);
        setPhase('enter');
      }, 430);
    }

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [phase, monthItems.length, isPaused, isHovered]);

  const [dispYear, dispMonth] = activeYM.split('-').map(Number);
  const monthLabel = MONTHS_MY[(dispMonth || 1) - 1] || '';
  const currentItem = monthItems[activeIndex] || monthItems[0] || null;

  const renderCountdown = (item: ScheduleFeedItem) => {
    const diff = daysDiff(todayISO, item.startDate);
    if (diff === 0) return 'Hari ini';
    if (diff === 1) return 'Esok';
    if (diff > 1) return `${diff} hari lagi`;
    if ((item.endDate || item.startDate) >= todayISO) return 'Sedang berlangsung';
    return 'Selesai';
  };

  return (
    <section className="terra-card overflow-hidden">
      <div
        className="px-4 py-3.5 border-b flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--terra-border)' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7C4A2D] opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7C4A2D]" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold tracking-tight truncate" style={{ color: 'var(--terra-text)' }}>
              Jadual Bulan Semasa
            </h2>
            <div className="flex items-center gap-1 mt-0.5">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Bulan sebelumnya"
                className="p-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" style={{ color: 'var(--terra-muted)' }} />
              </button>
              <span className="text-[11px] font-semibold terra-tabular" style={{ color: 'var(--terra-muted)' }}>
                {monthLabel} {dispYear}
              </span>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Bulan seterusnya"
                className="p-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" style={{ color: 'var(--terra-muted)' }} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {monthItems.length > 1 && (
            <>
              <span
                className="text-[11px] font-bold px-2 py-1 rounded-full terra-tabular"
                style={{
                  backgroundColor: 'var(--terra-surface-2)',
                  color: 'var(--terra-muted)',
                }}
              >
                {activeIndex + 1}/{monthItems.length}
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Mainkan automatik' : 'Jeda automatik'}
                className="p-1.5 rounded-full border hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
                style={{ borderColor: 'var(--terra-border)', color: 'var(--terra-text)' }}
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onOpenCalendar}
            className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#7C4A2D] dark:text-[#DF9B80] pl-1 cursor-pointer"
          >
            <span>Kalendar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        className="p-4 sm:p-5"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        {!currentItem ? (
          <div
            className="rounded-2xl border border-dashed p-6 text-center space-y-2"
            style={{ borderColor: 'var(--terra-border)' }}
          >
            <Calendar className="w-6 h-6 mx-auto opacity-50" style={{ color: 'var(--terra-muted)' }} />
            <p className="text-xs font-semibold" style={{ color: 'var(--terra-muted)' }}>
              Tiada jadual direkodkan untuk {monthLabel} {dispYear}.
            </p>
            <button
              type="button"
              onClick={onAddEvent}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7C4A2D] dark:text-[#DF9B80] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah Acara
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            <div className="takwim-popup-stage relative overflow-hidden min-h-[126px] sm:min-h-[132px] flex items-center">
              {(() => {
                const [, mNum, dNum] = currentItem.startDate.split('-').map(Number);
                const monthShort = (MONTHS_MY[(mNum || 1) - 1] || '').slice(0, 3);
                const dayName = DAYS_MY[parseISO(currentItem.startDate).getDay()] || '';
                const accent = getAccentColor(currentItem.sourceType, currentItem.category);
                const animClass =
                  phase === 'enter'
                    ? 'takwim-popup-enter'
                    : phase === 'exit'
                    ? 'takwim-popup-exit'
                    : 'takwim-popup-visible';

                return (
                  <button
                    key={`${currentItem.id}-${activeIndex}`}
                    type="button"
                    onClick={() => onSelectDate(currentItem.startDate)}
                    className={`${animClass} w-full text-left relative overflow-hidden rounded-2xl border p-4 sm:p-4.5 shadow-sm hover:shadow-md transition-shadow cursor-pointer`}
                    style={{
                      backgroundColor: 'var(--terra-surface-2)',
                      borderColor: 'var(--terra-border)',
                    }}
                  >
                    <span
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full"
                      style={{ backgroundColor: accent }}
                    />

                    <div className="flex items-center gap-3.5 pl-2">
                      <div
                        className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 border shadow-xs terra-tabular"
                        style={{
                          backgroundColor: 'var(--terra-surface)',
                          borderColor: 'var(--terra-border)',
                        }}
                      >
                        <span className="text-[10px] font-extrabold uppercase tracking-wider leading-none" style={{ color: accent }}>
                          {monthShort}
                        </span>
                        <span className="text-xl font-extrabold leading-tight mt-0.5" style={{ color: 'var(--terra-text)' }}>
                          {String(dNum || '').padStart(2, '0')}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              categories[currentItem.category]?.bg || 'bg-[#7C4A2D]/10 text-[#7C4A2D]'
                            }`}
                          >
                            {currentItem.category}
                          </span>
                          <span className="text-[10px] font-semibold terra-tabular" style={{ color: 'var(--terra-muted)' }}>
                            • {renderCountdown(currentItem)}
                          </span>
                        </div>

                        <p className="text-sm sm:text-base font-bold leading-snug line-clamp-2" style={{ color: 'var(--terra-text)' }}>
                          {currentItem.title}
                        </p>

                        <p className="text-[11px] truncate terra-tabular" style={{ color: 'var(--terra-muted)' }}>
                          {dayName}
                          {currentItem.endDate && currentItem.endDate !== currentItem.startDate
                            ? ` – ${formatShortDate(currentItem.endDate)}`
                            : ''}
                          {currentItem.startTime ? ` • ${currentItem.startTime}` : ''}
                          {currentItem.location ? ` • ${currentItem.location}` : ''}
                        </p>
                      </div>
                    </div>

                    {monthItems.length > 1 && phase === 'visible' && !isPaused && !isHovered && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-black/5 dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full takwim-progress-bar origin-left"
                          style={{ backgroundColor: accent }}
                        />
                      </div>
                    )}
                  </button>
                );
              })()}
            </div>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-1.5 overflow-x-auto terra-no-scrollbar py-1">
                {monthItems.slice(0, 10).map((it, idx) => (
                  <button
                    key={it.id}
                    type="button"
                    aria-label={`Papar jadual ${idx + 1}`}
                    onClick={() => jumpToIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[#7C4A2D] dark:bg-[#DF9B80]'
                        : 'w-1.5 bg-black/15 dark:bg-white/20 hover:bg-black/30'
                    }`}
                  />
                ))}
                {monthItems.length > 10 && (
                  <span className="text-[10px] font-semibold pl-1" style={{ color: 'var(--terra-muted)' }}>
                    +{monthItems.length - 10}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7C4A2D] dark:text-[#DF9B80] shrink-0 cursor-pointer"
              >
                <span>{showAll ? 'Tutup senarai' : `Semua (${monthItems.length})`}</span>
                {showAll ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {showAll && (
              <div
                className="rounded-2xl border divide-y overflow-hidden terra-animate-in"
                style={{ borderColor: 'var(--terra-border)' }}
              >
                {monthItems.map((it, idx) => {
                  const [, mNum, dNum] = it.startDate.split('-').map(Number);
                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => onSelectDate(it.startDate)}
                      className={`w-full text-left px-3.5 py-2.5 flex items-center gap-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition cursor-pointer ${
                        idx === activeIndex ? 'bg-[#7C4A2D]/[0.06] dark:bg-[#DF9B80]/[0.08]' : ''
                      }`}
                    >
                      <span className="text-xs font-extrabold w-12 shrink-0 terra-tabular text-[#7C4A2D] dark:text-[#DF9B80]">
                        {String(dNum || '').padStart(2, '0')} {(MONTHS_MY[(mNum || 1) - 1] || '').slice(0, 3)}
                      </span>
                      <span className="text-xs font-semibold flex-1 truncate" style={{ color: 'var(--terra-text)' }}>
                        {it.title}
                      </span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${categories[it.category]?.bg || ''}`}>
                        {it.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

```

---
### FILE: `src/components/MobileTakwimHeader.tsx`
```tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Bell,
  Calendar as CalendarIcon,
  Flag,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  Moon,
  Palmtree,
  Plane,
  Settings,
  Sun,
} from 'lucide-react';

interface StateOption {
  id: string;
  name: string;
}

interface MobileTakwimHeaderProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  states: StateOption[];
  selectedStateId: string;
  onSelectState: (id: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  unreadReminders: number;
}

const MOBILE_FUNCTION_BUBBLES = [
  { id: 'dashboard', label: 'Utama', icon: LayoutDashboard },
  { id: 'calendar', label: 'Kalendar', icon: CalendarIcon },
  { id: 'academic', label: 'Akademik', icon: GraduationCap },
  { id: 'holidays', label: 'Cuti', icon: Flag },
  { id: 'flights', label: 'Penerbangan', icon: Plane },
  { id: 'vacations', label: 'Percutian', icon: Palmtree },
  { id: 'reminders', label: 'Peringatan', icon: Bell },
  { id: 'reports', label: 'Laporan', icon: BarChart3 },
  { id: 'settings', label: 'Tetapan', icon: Settings },
];

export const MobileTakwimHeader: React.FC<MobileTakwimHeaderProps> = ({
  activeTab,
  onSelectTab,
  states,
  selectedStateId,
  onSelectState,
  darkMode,
  onToggleDarkMode,
  unreadReminders,
}) => {
  const [isPinned, setIsPinned] = useState(false);
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsPinned(window.scrollY > 38);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (activeBtnRef.current) {
      activeBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeTab]);

  return (
    <>
      <div
        className="lg:hidden px-4 pt-3.5 pb-2 flex items-center justify-between gap-2"
        style={{ backgroundColor: 'var(--terra-bg)' }}
      >
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          className="inline-flex items-baseline select-none cursor-pointer"
          aria-label="TakwimMY Utama"
        >
          <span className="text-[24px] font-black leading-none tracking-[-0.055em]">
            <span className="text-[#7C4A2D] dark:text-[#C98A55]">Takwim</span>
            <span className="text-[#111111] dark:text-[#F4F5F7]">MY</span>
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          <label
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-[11px] font-semibold max-w-[138px]"
            style={{
              backgroundColor: 'var(--terra-surface)',
              borderColor: 'var(--terra-border)',
              color: 'var(--terra-text)',
            }}
          >
            <MapPin className="w-3 h-3 shrink-0 text-[#7C4A2D] dark:text-[#C98A55]" />
            <select
              value={selectedStateId}
              onChange={(e) => onSelectState(e.target.value)}
              aria-label="Pilih Negeri"
              className="bg-transparent outline-none truncate text-[11px] font-semibold pr-0.5 cursor-pointer"
            >
              {states.map((st) => (
                <option key={st.id} value={st.id} className="text-black">
                  {st.name}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Tukar Tema"
            className="w-8 h-8 rounded-full border inline-flex items-center justify-center cursor-pointer transition"
            style={{
              backgroundColor: 'var(--terra-surface)',
              borderColor: 'var(--terra-border)',
              color: 'var(--terra-text)',
            }}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-[#DF9B80]" /> : <Moon className="w-3.5 h-3.5 text-[#7C4A2D]" />}
          </button>
        </div>
      </div>

      <nav
        aria-label="Navigasi Fungsi TakwimMY"
        className={`lg:hidden sticky top-0 z-30 transition-all duration-200 ${
          isPinned
            ? 'backdrop-blur-xl shadow-sm border-b'
            : 'border-b border-transparent'
        }`}
        style={{
          backgroundColor: isPinned
            ? darkMode
              ? 'rgba(20, 22, 27, 0.88)'
              : 'rgba(248, 246, 242, 0.90)'
            : 'var(--terra-bg)',
          borderColor: isPinned ? 'var(--terra-border)' : 'transparent',
        }}
      >
        <div className="flex items-center gap-2 overflow-x-auto terra-no-scrollbar px-3.5 py-2.5 snap-x">
          {MOBILE_FUNCTION_BUBBLES.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const showDot = item.id === 'reminders' && unreadReminders > 0;

            return (
              <button
                key={item.id}
                ref={isActive ? activeBtnRef : null}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`snap-start shrink-0 relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#7C4A2D] text-white border-[#7C4A2D] shadow-md scale-[1.02]'
                    : 'bg-white/90 dark:bg-[#1E2128] text-[#2D2A26] dark:text-[#E5E7EB] border-[#E5E1D8] dark:border-[#2E323C] hover:border-[#7C4A2D]/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
                {showDot && (
                  <span
                    className={`ml-0.5 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-extrabold inline-flex items-center justify-center terra-tabular ${
                      isActive ? 'bg-white text-[#7C4A2D]' : 'bg-[#B65148] text-white'
                    }`}
                  >
                    {unreadReminders}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

```

---
### FILE: `src/index.css`
```css
@import './styles/terra-theme.css';

```

---
### FILE: `src/main.tsx`
```tsx
import { registerPwaServiceWorker } from './modules/pwa/registerPwa';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

registerPwaServiceWorker();

```

---
### FILE: `src/modules/calendar-transfer/TransferModal.tsx`
```tsx
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Download,
  Upload,
  Calendar,
  FileJson,
  X,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Copy,
  ExternalLink,
  Share2,
} from 'lucide-react';
import { useMalaysiaState } from '../malaysia-state/StateContext';
import {
  readFullBackupPayload,
  restoreFullBackupPayload,
  createDownloadBlobUrl,
  triggerBlobDownload,
} from './backupRestore';
import {
  buildIcsCalendarContent,
  extractPersonalItemsFromAppState,
} from './icsGenerator';
import type { IcsExportOptions } from './types';

const OPEN_TRANSFER_EVENT = 'alc:open-transfer-modal';

export function openTransferModal(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_TRANSFER_EVENT));
  }
}

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast?: (message: string) => void;
}

interface GeneratedFileInfo {
  url: string;
  fileName: string;
  rawText: string;
  mimeType: string;
}

export const TransferModal: React.FC<TransferModalProps> = ({
  isOpen,
  onClose,
  onToast,
}) => {
  const { settings, activeState, reloadFromPhase1DB } = useMalaysiaState();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeStateCode = settings.stateCode ?? 'PRK';
  const [icsOpts, setIcsOpts] = useState<IcsExportOptions>({
    year: 2027,
    stateCode: activeStateCode,
    includePublicAndStateHolidays: true,
    includeKpmAdditionalHolidays: settings.institutionType === 'KPM_SCHOOL',
    includeKpmSchoolBreaks: settings.institutionType === 'KPM_SCHOOL',
    includePaydays: false,
    includePersonalEvents: true,
  });

  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [readyFile, setReadyFile] = useState<GeneratedFileInfo | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const supportsWebShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    const isKpm = settings.institutionType === 'KPM_SCHOOL';
    setIcsOpts((prev) => ({
      ...prev,
      stateCode: activeStateCode,
      includeKpmAdditionalHolidays: isKpm,
      includeKpmSchoolBreaks: isKpm,
    }));
  }, [isOpen, activeStateCode, settings.institutionType]);

  useEffect(() => {
    return () => {
      if (readyFile?.url) {
        URL.revokeObjectURL(readyFile.url);
      }
    };
  }, [readyFile]);

  if (!isOpen || typeof document === 'undefined') return null;

  const replaceGeneratedFile = (content: string, fileName: string, mimeType: string) => {
    if (readyFile?.url) {
      URL.revokeObjectURL(readyFile.url);
    }
    const url = createDownloadBlobUrl(content, mimeType);
    setReadyFile({ url, fileName, rawText: content, mimeType });
    setCopied(false);
    triggerBlobDownload(url, fileName);
  };

  const handleCopyContent = async () => {
    if (!readyFile) return;
    try {
      await navigator.clipboard.writeText(readyFile.rawText);
      setCopied(true);
      onToast?.('Kandungan fail disalin ke papan keratan.');
    } catch {
      setStatusBanner({
        type: 'err',
        text: 'Pelayar menyekat salinan automatik. Gunakan butang Simpan Fail atau Kongsi.',
      });
    }
  };

  const handleShareFile = async () => {
    if (!readyFile || !supportsWebShare) return;
    try {
      const file = new File([readyFile.rawText], readyFile.fileName, {
        type: readyFile.mimeType,
      });
      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: readyFile.fileName,
        });
      } else {
        await navigator.share({
          title: readyFile.fileName,
          text: readyFile.rawText,
        });
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setStatusBanner({
        type: 'err',
        text: 'Gagal membuka menu kongsi. Sila klik butang Simpan Fail di sebelah.',
      });
    }
  };

  const handleDownloadBackupJson = async () => {
    setBusy(true);
    setStatusBanner(null);
    try {
      const payload = await readFullBackupPayload();
      const dateTag = new Date().toISOString().slice(0, 10);
      const fileName = 'alc-malaysia-backup-' + activeStateCode.toLowerCase() + '-' + dateTag + '.json';
      const jsonText = JSON.stringify(payload, null, 2);

      replaceGeneratedFile(jsonText, fileName, 'application/json;charset=utf-8');
      setStatusBanner({
        type: 'ok',
        text: 'Fail sandaran ' + fileName + ' sedia! Di Mac/iPhone, klik butang Simpan Fail atau Kongsi di bawah jika tidak turun secara automatik.',
      });
      onToast?.('Fail sandaran JSON sedia dimuat turun.');
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menjana fail sandaran.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleRestoreFileSelected = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setBusy(true);
    setStatusBanner(null);
    setReadyFile(null);
    try {
      const text = await file.text();
      const res = await restoreFullBackupPayload(text);
      if (!res.ok) {
        setStatusBanner({ type: 'err', text: res.message });
        setBusy(false);
        return;
      }

      await reloadFromPhase1DB();
      setStatusBanner({ type: 'ok', text: res.message });
      onToast?.('Data dipulihkan! Memuat semula aplikasi...');
      setTimeout(() => {
        window.location.reload();
      }, 1100);
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal membaca fail yang dipilih.',
      });
      setBusy(false);
    }
  };

  const handleDownloadIcs = async () => {
    setBusy(true);
    setStatusBanner(null);
    try {
      const payload = await readFullBackupPayload();
      const personalItems = extractPersonalItemsFromAppState(payload.appState);
      const { content, eventCount } = buildIcsCalendarContent(
        { ...icsOpts, stateCode: activeStateCode },
        personalItems
      );

      if (eventCount === 0) {
        setStatusBanner({
          type: 'err',
          text: 'Tiada acara dipilih untuk dieksport. Tandakan sekurang-kurangnya satu kategori.',
        });
        setBusy(false);
        return;
      }

      const fileName = 'takwim-' + activeStateCode.toLowerCase() + '-' + icsOpts.year + '.ics';
      replaceGeneratedFile(content, fileName, 'text/calendar;charset=utf-8');
      setStatusBanner({
        type: 'ok',
        text: eventCount + ' acara dijana ke ' + fileName + '. Klik Simpan Fail atau Kongsi di bawah untuk import ke Apple / Google Calendar.',
      });
      onToast?.(eventCount + ' acara berjaya dieksport (.ics).');
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menjana fail kalendar .ics.',
      });
    } finally {
      setBusy(false);
    }
  };

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <div className="bg-white dark:bg-[#1E2026] text-[#1D1D1F] dark:text-[#F4F5F7] rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Sandaran Data &amp; Eksport Kalendar</h2>
            <p className="text-xs text-[#6E727A] dark:text-[#9BA1AE] mt-0.5">
              Pindahkan data antara Mac dan iPhone atau eksport ke Apple / Google Calendar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-2 rounded-full hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {statusBanner && (
          <div
            className={
              'p-3.5 rounded-2xl border text-xs space-y-2.5 ' +
              (statusBanner.type === 'ok'
                ? 'bg-[#EEF2E7] dark:bg-[#2E3426] border-[#C7D1B7] dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-[#F9EAE8] dark:bg-[#3F2623] border-[#DF9B80] dark:border-[#6B3832] text-rose-800 dark:text-[#DF9B80]')
            }
          >
            <div className="flex items-start gap-2">
              {statusBanner.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{statusBanner.text}</span>
            </div>

            {statusBanner.type === 'ok' && readyFile && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={readyFile.url}
                  download={readyFile.fileName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#7E8E64] hover:bg-emerald-700 text-white font-bold transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Simpan Fail ({readyFile.fileName})
                </a>
                {supportsWebShare && (
                  <button
                    type="button"
                    onClick={handleShareFile}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#B65148] hover:bg-[#A1453D] text-white font-bold transition cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Kongsi / Simpan (iPhone)
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopyContent}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1E2026] border border-emerald-300 dark:border-emerald-700 font-semibold hover:opacity-90 transition cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Disalin!' : 'Salin Teks'}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#272A32]/85 border border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
          <div className="flex items-center gap-2">
            <FileJson className="w-4 h-4 text-[#B65148]" />
            <h3 className="text-sm font-bold">1. Sandaran &amp; Pindah Peranti (.JSON)</h3>
          </div>
          <p className="text-xs text-[#6E727A] dark:text-[#9BA1AE]">
            Simpan salinan penuh acara peribadi, percutian, bajet dan tetapan negeri anda ke satu fail JSON untuk dipulihkan pada peranti lain.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={handleDownloadBackupJson}
              className="py-2.5 px-3 rounded-xl bg-[#B65148] hover:bg-[#A1453D] disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Muat Turun Sandaran
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => fileInputRef.current?.click()}
              className="py-2.5 px-3 rounded-xl bg-white dark:bg-[#1E2026] border border-[#D1D5DB] dark:border-slate-600 hover:border-[#B65148] disabled:opacity-50 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Pulihkan dari Fail JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleRestoreFileSelected}
              className="hidden"
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#272A32]/85 border border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#CB8654]" />
              <h3 className="text-sm font-bold">2. Eksport ke Google / Apple Calendar (.ICS)</h3>
            </div>
            <select
              aria-label="Tahun Eksport"
              value={icsOpts.year}
              onChange={(e) =>
                setIcsOpts((prev) => ({ ...prev, year: Number(e.target.value) }))
              }
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#1E2026] border border-[#D1D5DB] dark:border-slate-600 text-xs font-bold"
            >
              <option value={2027}>Tahun 2027</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-[#4B5563] dark:text-[#D1D5DB]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7E8E64] shrink-0" />
            <span>
              Negeri aktif: <strong>{activeState?.name ?? 'Perak'}</strong>
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includePublicAndStateHolidays}
                onChange={(e) =>
                  setIcsOpts((p) => ({
                    ...p,
                    includePublicAndStateHolidays: e.target.checked,
                  }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Cuti Umum Persekutuan &amp; Cuti Negeri</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includeKpmAdditionalHolidays}
                onChange={(e) =>
                  setIcsOpts((p) => ({
                    ...p,
                    includeKpmAdditionalHolidays: e.target.checked,
                  }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Cuti Tambahan Perayaan KPM (2027)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includeKpmSchoolBreaks}
                onChange={(e) =>
                  setIcsOpts((p) => ({
                    ...p,
                    includeKpmSchoolBreaks: e.target.checked,
                  }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Cuti Penggal Persekolahan KPM (2027)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includePaydays}
                onChange={(e) =>
                  setIcsOpts((p) => ({ ...p, includePaydays: e.target.checked }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Tarikh Gaji Penjawat Awam SPANM (2027)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includePersonalEvents}
                onChange={(e) =>
                  setIcsOpts((p) => ({
                    ...p,
                    includePersonalEvents: e.target.checked,
                  }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Acara &amp; Percutian Peribadi Saya</span>
            </label>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={handleDownloadIcs}
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#B65148] to-[#7C3AED] hover:opacity-95 disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Muat Turun Fail Kalendar (.ICS)
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export const TransferModalHost: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener(OPEN_TRANSFER_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_TRANSFER_EVENT, handleOpen);
  }, []);

  return <TransferModal isOpen={isOpen} onClose={() => setIsOpen(false)} />;
};

```

---
### FILE: `src/modules/calendar-transfer/backupRestore.ts`
```ts
import {
  ALC_IDB_NAME,
  ALC_IDB_VERSION,
  ALC_STORE_USER_STATE_SETTINGS,
  ALC_USER_STATE_KEY,
  runSafeSchemaMigration,
} from '../malaysia-state/dbConfig';
import type { UserStateSettings } from '../malaysia-state/types';
import type { BackupPayloadV1 } from './types';

function openCalendarDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('Pelayar ini tidak menyokong IndexedDB.'));
      return;
    }

    const req = window.indexedDB.open(ALC_IDB_NAME, ALC_IDB_VERSION);

    req.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      runSafeSchemaMigration(db);
    };

    req.onblocked = () => {
      reject(new Error('Pangkalan data sedang digunakan tab lain. Sila tutup tab lain dan cuba lagi.'));
    };

    req.onsuccess = () => resolve(req.result);
    req.onerror = () =>
      reject(req.error ?? new Error(`Gagal membuka pangkalan data ${ALC_IDB_NAME}.`));
  });
}

export async function readFullBackupPayload(): Promise<BackupPayloadV1> {
  const db = await openCalendarDatabase();

  return new Promise((resolve, reject) => {
    try {
      const allStores = Array.from(db.objectStoreNames);
      const primaryStoreName =
        allStores.find((name) => name !== ALC_STORE_USER_STATE_SETTINGS) ?? null;

      const storesToOpen: string[] = [];
      if (primaryStoreName) storesToOpen.push(primaryStoreName);
      if (allStores.includes(ALC_STORE_USER_STATE_SETTINGS)) {
        storesToOpen.push(ALC_STORE_USER_STATE_SETTINGS);
      }

      if (storesToOpen.length === 0) {
        db.close();
        resolve({
          app: 'AcademicLifeCalendarMY',
          schemaVersion: 1,
          exportedAt: new Date().toISOString(),
          stateSettings: null,
          appState: {},
        });
        return;
      }

      const tx = db.transaction(storesToOpen, 'readonly');
      const keysReq = primaryStoreName ? tx.objectStore(primaryStoreName).getAllKeys() : null;
      const valsReq = primaryStoreName ? tx.objectStore(primaryStoreName).getAll() : null;
      const stateReq = storesToOpen.includes(ALC_STORE_USER_STATE_SETTINGS)
        ? tx.objectStore(ALC_STORE_USER_STATE_SETTINGS).get(ALC_USER_STATE_KEY)
        : null;

      tx.oncomplete = () => {
        db.close();
        const appStateMap: Record<string, unknown> = {};
        if (keysReq && valsReq) {
          const keys = keysReq.result ?? [];
          const vals = valsReq.result ?? [];
          keys.forEach((k, idx) => {
            appStateMap[String(k)] = vals[idx];
          });
        }

        resolve({
          app: 'AcademicLifeCalendarMY',
          schemaVersion: 1,
          exportedAt: new Date().toISOString(),
          stateSettings: (stateReq?.result as UserStateSettings | undefined) ?? null,
          appState: appStateMap,
        });
      };

      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error('Gagal membaca data sandaran dari IndexedDB.'));
      };
    } catch (err) {
      db.close();
      reject(err);
    }
  });
}

export async function restoreFullBackupPayload(
  rawText: string
): Promise<{ ok: boolean; message: string }> {
  let parsed: BackupPayloadV1;
  try {
    parsed = JSON.parse(rawText) as BackupPayloadV1;
  } catch {
    return {
      ok: false,
      message: 'Format fail tidak sah. Sila pilih fail sandaran .json yang dijana oleh aplikasi ini.',
    };
  }

  if (parsed?.app !== 'AcademicLifeCalendarMY' || !('appState' in parsed)) {
    return {
      ok: false,
      message: 'Fail ini bukan fail sandaran rasmi Academic & Life Calendar.',
    };
  }

  const db = await openCalendarDatabase();

  return new Promise((resolve) => {
    try {
      const allStores = Array.from(db.objectStoreNames);
      const primaryStoreName =
        allStores.find((name) => name !== ALC_STORE_USER_STATE_SETTINGS) ?? null;

      const storesToOpen: string[] = [];
      if (primaryStoreName) storesToOpen.push(primaryStoreName);
      if (parsed.stateSettings && allStores.includes(ALC_STORE_USER_STATE_SETTINGS)) {
        storesToOpen.push(ALC_STORE_USER_STATE_SETTINGS);
      }

      if (storesToOpen.length === 0) {
        db.close();
        resolve({
          ok: false,
          message: 'Ruang simpanan pangkalan data tidak ditemui pada peranti ini.',
        });
        return;
      }

      const tx = db.transaction(storesToOpen, 'readwrite');

      if (
        primaryStoreName &&
        parsed.appState &&
        typeof parsed.appState === 'object' &&
        !Array.isArray(parsed.appState)
      ) {
        const store = tx.objectStore(primaryStoreName);
        const usesInlineKey = store.keyPath !== null;
        Object.entries(parsed.appState as Record<string, unknown>).forEach(([key, value]) => {
          if (value === undefined) return;
          if (usesInlineKey) {
            store.put(value);
          } else {
            store.put(value, key);
          }
        });
      }

      if (parsed.stateSettings && storesToOpen.includes(ALC_STORE_USER_STATE_SETTINGS)) {
        const cleanSettings: UserStateSettings = {
          ...parsed.stateSettings,
          id: ALC_USER_STATE_KEY,
          updatedAt: new Date().toISOString(),
        };
        tx.objectStore(ALC_STORE_USER_STATE_SETTINGS).put(cleanSettings);
      }

      tx.oncomplete = () => {
        db.close();
        resolve({
          ok: true,
          message: 'Data berjaya dipulihkan! Halaman akan dimuat semula sebentar lagi...',
        });
      };

      tx.onerror = () => {
        db.close();
        resolve({
          ok: false,
          message: tx.error?.message || 'Gagal menulis data pemulihan ke pangkalan data.',
        });
      };
    } catch (err) {
      db.close();
      resolve({
        ok: false,
        message: err instanceof Error ? err.message : 'Ralat semasa memulihkan sandaran.',
      });
    }
  });
}

export function createDownloadBlobUrl(content: string, mimeType: string): string {
  const blob = new Blob([content], { type: mimeType });
  return URL.createObjectURL(blob);
}

export function triggerBlobDownload(blobUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

```

---
### FILE: `src/modules/calendar-transfer/icsGenerator.ts`
```ts
import { STATE_RECORD_MAP, resolveSchoolGroup } from '../malaysia-state/statesData';
import { getHolidaysForStateAndYear } from '../malaysia-calendar/holidaysData';
import { getKpmSchedule } from '../malaysia-calendar/academicKpmData';
import { getPaydaysForYear } from '../malaysia-calendar/paydaysData';
import type { IcsExportOptions, PersonalCalendarItem } from './types';

function escapeIcsText(raw: string): string {
  return raw
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function toCompactDate(isoDate: string): string {
  return isoDate.replace(/-/g, '').slice(0, 8);
}

function addOneDayCompact(isoDate: string): string {
  const [y, m, d] = isoDate.slice(0, 10).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + 1);
  const ny = dt.getUTCFullYear();
  const nm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const nd = String(dt.getUTCDate()).padStart(2, '0');
  return `${ny}${nm}${nd}`;
}

function formatUtcTimestamp(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

export function extractPersonalItemsFromAppState(appState: unknown): PersonalCalendarItem[] {
  if (!appState || typeof appState !== 'object') return [];
  const root = appState as Record<string, unknown>;
  const results: PersonalCalendarItem[] = [];
  const seenIds = new Set<string>();

  const collectArray = (arr: unknown, defaultCategory: string) => {
    if (!Array.isArray(arr)) return;
    arr.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      const rec = item as Record<string, unknown>;
      const title =
        (typeof rec.title === 'string' && rec.title) ||
        (typeof rec.name === 'string' && rec.name) ||
        (typeof rec.destination === 'string' && `Percutian: ${rec.destination}`) ||
        '';
      const startDate =
        (typeof rec.date === 'string' && rec.date) ||
        (typeof rec.startDate === 'string' && rec.startDate) ||
        (typeof rec.start === 'string' && rec.start) ||
        (typeof rec.departureDate === 'string' && rec.departureDate) ||
        '';
      const endDate =
        (typeof rec.endDate === 'string' && rec.endDate) ||
        (typeof rec.end === 'string' && rec.end) ||
        (typeof rec.returnDate === 'string' && rec.returnDate) ||
        undefined;

      if (title && /^\d{4}-\d{2}-\d{2}/.test(startDate)) {
        const itemId =
          typeof rec.id === 'string' ? rec.id : `${defaultCategory}-${idx}-${startDate.slice(0, 10)}`;
        if (seenIds.has(itemId)) return;
        seenIds.add(itemId);

        results.push({
          id: itemId,
          title,
          startDate: startDate.slice(0, 10),
          endDate: endDate && /^\d{4}-\d{2}-\d{2}/.test(endDate) ? endDate.slice(0, 10) : undefined,
          category: typeof rec.category === 'string' ? rec.category : defaultCategory,
          notes:
            (typeof rec.notes === 'string' && rec.notes) ||
            (typeof rec.note === 'string' && rec.note) ||
            undefined,
        });
      }
    });
  };

  // Ekstrak rekod bersarang di dalam kunci utama alc_state_v1 (events, flights, vacations)
  const coreState = root.alc_state_v1;
  if (coreState && typeof coreState === 'object') {
    const core = coreState as Record<string, unknown>;
    collectArray(core.events, 'Acara Peribadi');
    if (Array.isArray(core.flights)) {
      const mappedFlights = core.flights.map((f) => {
        if (!f || typeof f !== 'object') return f;
        const fl = f as Record<string, unknown>;
        const title = fl.flightNumber
          ? `✈️ ${fl.airline ?? ''} ${fl.flightNumber} (${fl.depAirport ?? ''} → ${fl.arrAirport ?? ''})`.trim()
          : fl.title;
        return {
          ...fl,
          title,
          startDate: fl.depDate,
          endDate: fl.arrDate || fl.depDate,
          notes: `PNR: ${fl.pnr ?? '-'} | ${fl.notes ?? ''}`.trim(),
        };
      });
      collectArray(mappedFlights, 'Penerbangan');
    }
    collectArray(core.vacations, 'Percutian');
  }

  Object.entries(root).forEach(([key, val]) => {
    if (key === 'alc_state_v1') return;
    const lower = key.toLowerCase();
    const label = lower.includes('trip')
      ? 'Percutian'
      : lower.includes('flight')
      ? 'Penerbangan'
      : 'Acara Peribadi';
    collectArray(val, label);
    if (val && typeof val === 'object' && Array.isArray((val as Record<string, unknown>).plans)) {
      collectArray((val as Record<string, unknown>).plans, 'Percutian');
    }
  });

  return results;
}

export function buildIcsCalendarContent(
  options: IcsExportOptions,
  personalItems: PersonalCalendarItem[] = []
): { content: string; eventCount: number } {
  const stateRecord = STATE_RECORD_MAP[options.stateCode] ?? STATE_RECORD_MAP.PRK;
  const dtStamp = formatUtcTimestamp(new Date());
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Academic & Life Calendar Malaysia//MY Edition//MS',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(`Takwim ${stateRecord.shortName} ${options.year}`)}`,
    'X-WR-TIMEZONE:Asia/Kuala_Lumpur',
  ];

  let eventCount = 0;

  const pushAllDayEvent = (
    uid: string,
    summary: string,
    startISO: string,
    endISOInclusive: string,
    description: string,
    category: string
  ) => {
    eventCount++;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}@academic-life-calendar.my`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${toCompactDate(startISO)}`,
      `DTEND;VALUE=DATE:${addOneDayCompact(endISOInclusive)}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      `CATEGORIES:${escapeIcsText(category)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT'
    );
  };

  const holidays = getHolidaysForStateAndYear(options.stateCode, options.year);
  holidays.forEach((h) => {
    const isKpmAdd = h.category === 'KPM Additional Holiday';
    if (isKpmAdd && !options.includeKpmAdditionalHolidays) return;
    if (!isKpmAdd && !options.includePublicAndStateHolidays) return;

    pushAllDayEvent(
      `hol-${h.id}-${options.stateCode}`,
      `${h.name} (${stateRecord.shortName})`,
      h.date,
      h.date,
      `Kategori: ${h.subType} | Status: ${h.status} | Sumber: ${h.source}`,
      h.subType
    );
  });

  if (options.includeKpmSchoolBreaks) {
    const group = resolveSchoolGroup(options.stateCode, options.year);
    const schedule = getKpmSchedule(options.year, group);
    if (schedule) {
      schedule.terms
        .filter((t) => t.type === 'break')
        .forEach((term) => {
          pushAllDayEvent(
            `kpm-${term.id}-${options.stateCode}`,
            `${term.name} (Kumpulan ${group})`,
            term.start,
            term.end,
            `Takwim Akademik KPM ${options.year} (${term.days} hari / ${term.weeks} minggu). Sumber: ${schedule.source}`,
            'Cuti Sekolah KPM'
          );
        });
    }
  }

  if (options.includePaydays) {
    const paydays = getPaydaysForYear(options.year);
    paydays.forEach((p) => {
      pushAllDayEvent(
        `pay-${p.id}`,
        `Tarikh Gaji (${p.month} ${p.year})`,
        p.date,
        p.date,
        `Catatan: ${p.note} | Sumber: ${p.source}`,
        'Tarikh Gaji'
      );
    });
  }

  if (options.includePersonalEvents) {
    personalItems.forEach((item) => {
      const endISO = item.endDate && item.endDate >= item.startDate ? item.endDate : item.startDate;
      pushAllDayEvent(
        `personal-${item.id}`,
        item.title,
        item.startDate,
        endISO,
        item.notes ? `${item.category ?? 'Peribadi'} — ${item.notes}` : `${item.category ?? 'Acara Peribadi'}`,
        item.category ?? 'Acara Peribadi'
      );
    });
  }

  lines.push('END:VCALENDAR');
  return {
    content: lines.join('\r\n'),
    eventCount,
  };
}

```

---
### FILE: `src/modules/calendar-transfer/types.ts`
```ts
import type { MalaysiaStateCode, UserStateSettings } from '../malaysia-state/types';

export interface BackupPayloadV1 {
  app: 'AcademicLifeCalendarMY';
  schemaVersion: 1;
  exportedAt: string;
  stateSettings: UserStateSettings | null;
  appState: unknown;
}

export interface IcsExportOptions {
  year: number;
  stateCode: MalaysiaStateCode;
  includePublicAndStateHolidays: boolean;
  includeKpmAdditionalHolidays: boolean;
  includeKpmSchoolBreaks: boolean;
  includePaydays: boolean;
  includePersonalEvents: boolean;
}

export interface PersonalCalendarItem {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate?: string;  // YYYY-MM-DD
  category?: string;
  notes?: string;
}
```

---
### FILE: `src/modules/life-travel/TravelPlannerPanel.tsx`
```tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  Plane,
  Plus,
  Trash2,
  Wallet,
  CheckSquare,
  Square,
  Calendar,
  MapPin,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type {
  BudgetCategory,
  PackingCategory,
  PackingTemplateKey,
  TripPlan,
  TripStatus,
} from './types';
import {
  calculateTripDays,
  createPresetPackingItems,
  loadTravelPlans,
  saveTravelPlans,
} from './travelStorage';

const BUDGET_CATEGORIES: BudgetCategory[] = [
  'Pengangkutan & Penerbangan',
  'Penginapan',
  'Makan & Minum',
  'Tiket & Aktiviti',
  'Membeli-belah & Lain-lain',
];

const PACKING_CATEGORIES: PackingCategory[] = [
  'Dokumen & Kewangan',
  'Pakaian',
  'Elektronik & Gajet',
  'Kesihatan & Toiletries',
  'Keperluan Keluarga',
];

const TRIP_STATUSES: TripStatus[] = ['Rancangan', 'Disahkan', 'Selesai'];

interface TravelPlannerPanelProps {
  onToast?: (message: string) => void;
}

export const TravelPlannerPanel: React.FC<TravelPlannerPanelProps> = ({ onToast }) => {
  const [plans, setPlans] = useState<TripPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'budget' | 'packing'>('budget');
  const [showNewTripForm, setShowNewTripForm] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDestination, setNewDestination] = useState('');
  const [newStartDate, setNewStartDate] = useState('2027-03-13');
  const [newEndDate, setNewEndDate] = useState('2027-03-16');
  const [newBudgetLimit, setNewBudgetLimit] = useState('1500');
  const [newNotes, setNewNotes] = useState('');

  const [budgetCategory, setBudgetCategory] = useState<BudgetCategory>('Penginapan');
  const [budgetTitle, setBudgetTitle] = useState('');
  const [budgetEstimated, setBudgetEstimated] = useState('');
  const [budgetActual, setBudgetActual] = useState('');

  const [packingCategory, setPackingCategory] = useState<PackingCategory>('Pakaian');
  const [packingLabel, setPackingLabel] = useState('');
  const [packingQty, setPackingQty] = useState('1');

  useEffect(() => {
    let active = true;
    loadTravelPlans().then((loaded) => {
      if (!active) return;
      setPlans(loaded);
      if (loaded.length > 0) {
        setSelectedTripId(loaded[0].id);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const persistPlans = async (updated: TripPlan[]) => {
    setPlans(updated);
    await saveTravelPlans(updated);
  };

  const activeTrip = useMemo(
    () => plans.find((p) => p.id === selectedTripId) ?? plans[0] ?? null,
    [plans, selectedTripId]
  );

  const budgetSummary = useMemo(() => {
    if (!activeTrip) {
      return { estimated: 0, actual: 0, remaining: 0, overLimit: false };
    }
    const estimated = activeTrip.budgetItems.reduce((sum, item) => sum + item.estimatedRM, 0);
    const actual = activeTrip.budgetItems.reduce((sum, item) => sum + item.actualRM, 0);
    const referenceTotal = actual > 0 ? actual : estimated;
    const remaining = activeTrip.totalBudgetLimitRM - referenceTotal;
    return {
      estimated,
      actual,
      remaining,
      overLimit: activeTrip.totalBudgetLimitRM > 0 && remaining < 0,
    };
  }, [activeTrip]);

  const packingSummary = useMemo(() => {
    if (!activeTrip || activeTrip.packingItems.length === 0) {
      return { total: 0, packed: 0, percent: 0 };
    }
    const total = activeTrip.packingItems.length;
    const packed = activeTrip.packingItems.filter((i) => i.packed).length;
    return {
      total,
      packed,
      percent: Math.round((packed / total) * 100),
    };
  }, [activeTrip]);

  const handleCreateTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDestination.trim()) return;

    const safeEnd = newEndDate >= newStartDate ? newEndDate : newStartDate;
    const created: TripPlan = {
      id: 'trip-' + Date.now(),
      title: newTitle.trim(),
      destination: newDestination.trim(),
      startDate: newStartDate,
      endDate: safeEnd,
      status: 'Rancangan',
      totalBudgetLimitRM: Math.max(0, Number(newBudgetLimit) || 0),
      notes: newNotes.trim(),
      budgetItems: [],
      packingItems: createPresetPackingItems('DOMESTIC'),
      updatedAt: new Date().toISOString(),
    };

    const updated = [created, ...plans];
    await persistPlans(updated);
    setSelectedTripId(created.id);
    setShowNewTripForm(false);
    setNewTitle('');
    setNewDestination('');
    setNewNotes('');
    onToast?.('Percutian baharu ditambah bersama senarai semak asas.');
  };

  const handleDeleteTrip = async (tripId: string) => {
    const updated = plans.filter((p) => p.id !== tripId);
    await persistPlans(updated);
    if (selectedTripId === tripId) {
      setSelectedTripId(updated[0]?.id ?? null);
    }
    onToast?.('Pelan percutian dipadam.');
  };

  const handleChangeTripStatus = async (status: TripStatus) => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? { ...p, status, updatedAt: new Date().toISOString() }
        : p
    );
    await persistPlans(updated);
  };

  const handleAddBudgetItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrip || !budgetTitle.trim()) return;

    const newItem = {
      id: 'bud-' + Date.now(),
      category: budgetCategory,
      title: budgetTitle.trim(),
      estimatedRM: Math.max(0, Number(budgetEstimated) || 0),
      actualRM: Math.max(0, Number(budgetActual) || 0),
    };

    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            budgetItems: [...p.budgetItems, newItem],
            updatedAt: new Date().toISOString(),
          }
        : p
    );

    await persistPlans(updated);
    setBudgetTitle('');
    setBudgetEstimated('');
    setBudgetActual('');
    onToast?.('Item bajet ditambah.');
  };

  const handleDeleteBudgetItem = async (itemId: string) => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            budgetItems: p.budgetItems.filter((item) => item.id !== itemId),
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
  };

  const handleAddPackingItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrip || !packingLabel.trim()) return;

    const newItem = {
      id: 'pack-' + Date.now(),
      category: packingCategory,
      label: packingLabel.trim(),
      qty: Math.max(1, Number(packingQty) || 1),
      packed: false,
    };

    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: [...p.packingItems, newItem],
            updatedAt: new Date().toISOString(),
          }
        : p
    );

    await persistPlans(updated);
    setPackingLabel('');
    setPackingQty('1');
  };

  const handleTogglePackingItem = async (itemId: string) => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: p.packingItems.map((item) =>
              item.id === itemId ? { ...item, packed: !item.packed } : item
            ),
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
  };

  const handleDeletePackingItem = async (itemId: string) => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: p.packingItems.filter((item) => item.id !== itemId),
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
  };

  const handleApplyPackingPreset = async (template: PackingTemplateKey) => {
    if (!activeTrip) return;
    const presetItems = createPresetPackingItems(template);
    const existingLabels = new Set(
      activeTrip.packingItems.map((item) => item.label.toLowerCase())
    );
    const filteredNew = presetItems.filter(
      (item) => !existingLabels.has(item.label.toLowerCase())
    );

    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: [...p.packingItems, ...filteredNew],
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
    onToast?.(filteredNew.length + ' item template ditambah ke senarai semak.');
  };

  const handleResetPackingChecks = async () => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: p.packingItems.map((item) => ({ ...item, packed: false })),
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
    onToast?.('Semua tanda senarai semak diset semula.');
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-xs text-[#6E727A]">
        Memuatkan modul perancangan percutian...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-[#B65148]">
            <Plane className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <span className="terra-telemetry">UPCOMING JOURNEY</span>
            </div>
            <h2 className="text-base font-bold">Perancangan Percutian, Bajet &amp; Senarai Semak</h2>
            <p className="text-xs text-[#6E727A] dark:text-[#9BA1AE]">
              Urus destinasi cuti sekolah, bajet dalam RM, dan senarai barang perjalanan.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowNewTripForm((prev) => !prev)}
          className="px-3.5 py-2 rounded-xl bg-[#B65148] hover:bg-[#A1453D] text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{showNewTripForm ? 'Tutup Borang' : 'Percutian Baharu'}</span>
        </button>
      </div>

      {showNewTripForm && (
        <form
          onSubmit={handleCreateTrip}
          className="bg-white dark:bg-[#1E2026] p-3.5 sm:p-5 rounded-2xl border border-[#DF9B80] dark:border-[#2E323C] space-y-4 shadow-sm"
        >
          <h3 className="text-sm font-bold text-[#B65148]">Cipta Pelan Percutian Baharu</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Nama Percutian *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Cuti Penggal 1 Langkawi"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Destinasi *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Langkawi, Kedah"
                value={newDestination}
                onChange={(e) => setNewDestination(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Tarikh Mula</label>
              <input
                type="date"
                required
                value={newStartDate}
                onChange={(e) => setNewStartDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Tarikh Tamat</label>
              <input
                type="date"
                required
                value={newEndDate}
                onChange={(e) => setNewEndDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Had Bajet Keseluruhan (RM)</label>
              <input
                type="number"
                min="0"
                step="50"
                value={newBudgetLimit}
                onChange={(e) => setNewBudgetLimit(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Catatan Ringkas</label>
              <input
                type="text"
                placeholder="Contoh: Tempah feri Kuala Perlis awal"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewTripForm(false)}
              className="px-4 py-2 rounded-xl border border-[#D1D5DB] dark:border-[#2E323C] text-xs font-semibold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#B65148] hover:bg-[#A1453D] text-white text-xs font-bold cursor-pointer"
            >
              Simpan Pelan Percutian
            </button>
          </div>
        </form>
      )}

      {plans.length === 0 ? (
        <div className="bg-white dark:bg-[#1E2026] p-5 sm:p-8 rounded-2xl border border-dashed border-[#D1D5DB] dark:border-[#2E323C] text-center space-y-3">
          <Plane className="w-8 h-8 text-[#868B94] mx-auto" />
          <h3 className="text-sm font-bold">Belum Ada Pelan Percutian</h3>
          <p className="text-xs text-[#6E727A] max-w-md mx-auto">
            Klik butang <strong>Percutian Baharu</strong> di atas untuk merancang destinasi, mengira bajet dalam RM, dan menjana senarai semak perjalanan automatik.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {plans.map((trip) => {
              const isSelected = activeTrip?.id === trip.id;
              const days = calculateTripDays(trip.startDate, trip.endDate);
              return (
                <div
                  key={trip.id}
                  onClick={() => setSelectedTripId(trip.id)}
                  className={
                    'p-4 rounded-2xl border transition cursor-pointer space-y-2 ' +
                    (isSelected
                      ? 'bg-[#F2F3F6] dark:bg-[#272A32]/80 border-[#B65148] shadow-sm'
                      : 'bg-white dark:bg-[#1E2026] border-[#E5E7EB] dark:border-[#2E323C] hover:border-[#D1D5DB]')
                  }
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ECEEF2] dark:bg-[#272A32] text-[#374151] dark:text-[#D1D5DB] mb-1">
                        {trip.status} • {days} Hari
                      </span>
                      <h3 className="text-sm font-bold">{trip.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteTrip(trip.id);
                      }}
                      aria-label="Padam percutian"
                      className="p-1.5 rounded-lg text-[#868B94] hover:text-[#B65148] hover:bg-[#F9EAE8] dark:hover:bg-rose-950/40 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-xs text-[#6E727A] dark:text-[#9BA1AE] space-y-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#B65148] shrink-0" />
                      <span>{trip.destination}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#CB8654] shrink-0" />
                      <span>
                        {trip.startDate} → {trip.endDate}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {activeTrip && (
            <div className="bg-white dark:bg-[#1E2026] p-3.5 sm:p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] space-y-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] dark:border-[#2E323C] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold">{activeTrip.title}</h3>
                    <CheckCircle2 className="w-4 h-4 text-[#7E8E64]" />
                  </div>
                  {activeTrip.notes && (
                    <p className="text-xs text-[#6E727A] mt-0.5">{activeTrip.notes}</p>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {TRIP_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleChangeTripStatus(st)}
                      className={
                        'px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ' +
                        (activeTrip.status === st
                          ? 'bg-[#B65148] text-white'
                          : 'bg-[#F2F3F6] dark:bg-[#272A32] text-[#4B5563] dark:text-[#D1D5DB]')
                      }
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSubTab('budget')}
                  className={
                    'flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition cursor-pointer ' +
                    (activeSubTab === 'budget'
                      ? 'bg-[#1D1D1F] text-white dark:bg-white dark:text-[#1D1D1F] border-transparent'
                      : 'bg-[#F4F5F7] dark:bg-[#272A32]/85 border-[#E5E7EB] dark:border-[#2E323C]')
                  }
                >
                  <Wallet className="w-4 h-4" />
                  <span>Bajet Percutian (RM)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSubTab('packing')}
                  className={
                    'flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition cursor-pointer ' +
                    (activeSubTab === 'packing'
                      ? 'bg-[#1D1D1F] text-white dark:bg-white dark:text-[#1D1D1F] border-transparent'
                      : 'bg-[#F4F5F7] dark:bg-[#272A32]/85 border-[#E5E7EB] dark:border-[#2E323C]')
                  }
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>
                    Senarai Semak ({packingSummary.packed}/{packingSummary.total})
                  </span>
                </button>
              </div>

              {activeSubTab === 'budget' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                      <span className="text-[#6E727A] block">Had Bajet</span>
                      <strong className="text-sm font-bold">
                        RM {activeTrip.totalBudgetLimitRM.toFixed(2)}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                      <span className="text-[#6E727A] block">Anggaran Item</span>
                      <strong className="text-sm font-bold text-[#B65148]">
                        RM {budgetSummary.estimated.toFixed(2)}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                      <span className="text-[#6E727A] block">Belanja Sebenar</span>
                      <strong className="text-sm font-bold text-[#CB8654]">
                        RM {budgetSummary.actual.toFixed(2)}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                      <span className="text-[#6E727A] block">Baki Bajet</span>
                      <strong
                        className={
                          'text-sm font-bold ' +
                          (budgetSummary.overLimit ? 'text-[#B65148]' : 'text-[#7E8E64]')
                        }
                      >
                        RM {budgetSummary.remaining.toFixed(2)}
                      </strong>
                    </div>
                  </div>

                  {budgetSummary.overLimit && (
                    <div className="p-3 rounded-xl bg-[#F9EAE8] dark:bg-[#3F2623] border border-[#DF9B80] dark:border-[#6B3832] text-xs text-[#9B3E36] dark:text-[#DF9B80] flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        Perbelanjaan melebihi had bajet asal sebanyak RM{' '}
                        {Math.abs(budgetSummary.remaining).toFixed(2)}.
                      </span>
                    </div>
                  )}

                  <form
                    onSubmit={handleAddBudgetItem}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs bg-[#F4F5F7] dark:bg-[#272A32]/65 p-3 rounded-xl"
                  >
                    <select
                      aria-label="Kategori Bajet"
                      value={budgetCategory}
                      onChange={(e) => setBudgetCategory(e.target.value as BudgetCategory)}
                      className="sm:col-span-3 px-2.5 py-2 rounded-lg bg-white dark:bg-[#1E2026] border border-[#D1D5DB] dark:border-[#2E323C]"
                    >
                      {BUDGET_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Perkara (cth: Hotel 3 Malam)"
                      value={budgetTitle}
                      onChange={(e) => setBudgetTitle(e.target.value)}
                      className="sm:col-span-4 px-2.5 py-2 rounded-lg bg-white dark:bg-[#1E2026] border border-[#D1D5DB] dark:border-[#2E323C]"
                    />
                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Anggaran (RM)"
                      value={budgetEstimated}
                      onChange={(e) => setBudgetEstimated(e.target.value)}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-white dark:bg-[#1E2026] border border-[#D1D5DB] dark:border-[#2E323C]"
                    />
                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Sebenar (RM)"
                      value={budgetActual}
                      onChange={(e) => setBudgetActual(e.target.value)}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-white dark:bg-[#1E2026] border border-[#D1D5DB] dark:border-[#2E323C]"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-1 py-2 px-3 rounded-lg bg-[#B65148] hover:bg-[#A1453D] text-white font-bold flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>

                  {activeTrip.budgetItems.length === 0 ? (
                    <p className="text-xs text-[#868B94] text-center py-4">
                      Belum ada pecahan kos. Masukkan penginapan, tiket, atau bajet makan di atas.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#E5E7EB] dark:divide-[#2E323C] text-xs">
                      {activeTrip.budgetItems.map((item) => (
                        <div
                          key={item.id}
                          className="py-2.5 flex items-center justify-between gap-2"
                        >
                          <div>
                            <span className="font-bold">{item.title}</span>
                            <span className="block text-[11px] text-[#868B94]">
                              {item.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <span className="block text-[#6E727A]">
                                Anggaran: RM {item.estimatedRM.toFixed(2)}
                              </span>
                              <span className="font-bold text-[#CB8654]">
                                Sebenar: RM {item.actualRM.toFixed(2)}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteBudgetItem(item.id)}
                              aria-label="Padam item bajet"
                              className="p-1.5 text-[#868B94] hover:text-[#B65148] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeSubTab === 'packing' && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold">
                        Kemajuan Persiapan: {packingSummary.packed} / {packingSummary.total} item
                      </span>
                      <span className="font-bold text-[#B65148]">{packingSummary.percent}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#ECEEF2] dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#B65148] to-[#7E8E64] transition-all"
                        style={{ width: packingSummary.percent + '%' }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[#6E727A] inline-flex items-center gap-1 font-semibold">
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          Template Pantas:
                        </span>
                        <button
                          type="button"
                          onClick={() => handleApplyPackingPreset('DOMESTIC')}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#1E2026] border border-[#E5E7EB] dark:border-[#2E323C] hover:border-[#B65148] font-semibold cursor-pointer"
                        >
                          + Jalan Darat
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyPackingPreset('FLIGHT')}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#1E2026] border border-[#E5E7EB] dark:border-[#2E323C] hover:border-[#B65148] font-semibold cursor-pointer"
                        >
                          + Penerbangan
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyPackingPreset('FAMILY')}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#1E2026] border border-[#E5E7EB] dark:border-[#2E323C] hover:border-[#B65148] font-semibold cursor-pointer"
                        >
                          + Keluarga &amp; Anak
                        </button>
                      </div>

                      {packingSummary.packed > 0 && (
                        <button
                          type="button"
                          onClick={handleResetPackingChecks}
                          className="inline-flex items-center gap-1 text-[#6E727A] hover:text-[#1D1D1F] dark:hover:text-slate-200 font-semibold cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Set Semula</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <form
                    onSubmit={handleAddPackingItem}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs"
                  >
                    <select
                      aria-label="Kategori Barang"
                      value={packingCategory}
                      onChange={(e) => setPackingCategory(e.target.value as PackingCategory)}
                      className="sm:col-span-4 px-2.5 py-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
                    >
                      {PACKING_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Nama barang (cth: Tuala Mandi)"
                      value={packingLabel}
                      onChange={(e) => setPackingLabel(e.target.value)}
                      className="sm:col-span-5 px-2.5 py-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
                    />
                    <input
                      type="number"
                      min="1"
                      max="99"
                      value={packingQty}
                      onChange={(e) => setPackingQty(e.target.value)}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32] border border-[#D1D5DB] dark:border-[#2E323C]"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-1 py-2 px-3 rounded-lg bg-[#B65148] hover:bg-[#A1453D] text-white font-bold flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>

                  <div className="space-y-3">
                    {PACKING_CATEGORIES.map((category) => {
                      const itemsInCat = activeTrip.packingItems.filter(
                        (item) => item.category === category
                      );
                      if (itemsInCat.length === 0) return null;

                      return (
                        <div key={category} className="space-y-1.5">
                          <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#868B94]">
                            {category}
                          </h4>
                          <div className="divide-y divide-[#E5E7EB] dark:divide-[#2E323C] rounded-xl border border-[#E5E7EB] dark:border-[#2E323C] overflow-hidden">
                            {itemsInCat.map((item) => (
                              <div
                                key={item.id}
                                onClick={() => handleTogglePackingItem(item.id)}
                                className="px-3 py-2.5 bg-white dark:bg-[#1E2026] hover:bg-[#F4F5F7] dark:hover:bg-[#2E323C]/50 flex items-center justify-between gap-2 text-xs cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  {item.packed ? (
                                    <CheckSquare className="w-4 h-4 text-[#7E8E64] shrink-0" />
                                  ) : (
                                    <Square className="w-4 h-4 text-[#868B94] shrink-0" />
                                  )}
                                  <span
                                    className={
                                      item.packed
                                        ? 'line-through text-[#868B94]'
                                        : 'font-medium'
                                    }
                                  >
                                    {item.label}
                                  </span>
                                  {item.qty > 1 && (
                                    <span className="px-1.5 py-0.5 rounded bg-[#F2F3F6] dark:bg-[#272A32] text-[10px] font-bold">
                                      x{item.qty}
                                    </span>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeletePackingItem(item.id);
                                  }}
                                  aria-label="Padam item senarai semak"
                                  className="p-1 text-[#868B94] hover:text-[#B65148] cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

```

---
### FILE: `src/modules/life-travel/index.ts`
```ts
export * from './types';
export * from './travelStorage';
export { TravelPlannerPanel } from './TravelPlannerPanel';

```

---
### FILE: `src/modules/life-travel/travelStorage.ts`
```ts
import {
  ALC_IDB_NAME,
  ALC_IDB_VERSION,
  ALC_STORE_USER_STATE_SETTINGS,
  runSafeSchemaMigration,
} from '../malaysia-state/dbConfig';
import type { PackingItem, PackingTemplateKey, TripPlan } from './types';

const TRAVEL_STORAGE_KEY = 'alc_life_travel_plans_v1';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB tidak disokong oleh pelayar ini.'));
      return;
    }

    const req = window.indexedDB.open(ALC_IDB_NAME, ALC_IDB_VERSION);
    req.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      runSafeSchemaMigration(db);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () =>
      reject(req.error ?? new Error('Gagal membuka pangkalan data IndexedDB.'));
  });
}

function readLocalFallback(): TripPlan[] {
  try {
    const raw = window.localStorage.getItem(TRAVEL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TripPlan[]) : [];
  } catch {
    return [];
  }
}

function writeLocalFallback(plans: TripPlan[]): void {
  try {
    window.localStorage.setItem(TRAVEL_STORAGE_KEY, JSON.stringify(plans));
  } catch {
    // Abaikan jika kuota localStorage penuh
  }
}

export async function loadTravelPlans(): Promise<TripPlan[]> {
  try {
    const db = await openDatabase();
    return await new Promise<TripPlan[]>((resolve) => {
      const allStores = Array.from(db.objectStoreNames);
      const primaryStore =
        allStores.find((name) => name !== ALC_STORE_USER_STATE_SETTINGS) ?? null;

      if (!primaryStore) {
        db.close();
        resolve(readLocalFallback());
        return;
      }

      const tx = db.transaction(primaryStore, 'readonly');
      const req = tx.objectStore(primaryStore).get(TRAVEL_STORAGE_KEY);

      tx.oncomplete = () => {
        db.close();
        const res = req.result;
        if (Array.isArray(res)) {
          resolve(res as TripPlan[]);
          return;
        }
        if (res && typeof res === 'object' && Array.isArray((res as { plans?: unknown }).plans)) {
          resolve((res as { plans: TripPlan[] }).plans);
          return;
        }
        resolve(readLocalFallback());
      };

      tx.onerror = () => {
        db.close();
        resolve(readLocalFallback());
      };
    });
  } catch {
    return readLocalFallback();
  }
}

export async function saveTravelPlans(plans: TripPlan[]): Promise<void> {
  writeLocalFallback(plans);
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve) => {
      const allStores = Array.from(db.objectStoreNames);
      const primaryStore =
        allStores.find((name) => name !== ALC_STORE_USER_STATE_SETTINGS) ?? null;

      if (!primaryStore) {
        db.close();
        resolve();
        return;
      }

      const tx = db.transaction(primaryStore, 'readwrite');
      const store = tx.objectStore(primaryStore);

      if (typeof store.keyPath === 'string') {
        store.put({ [store.keyPath]: TRAVEL_STORAGE_KEY, plans });
      } else if (store.keyPath === null) {
        store.put(plans, TRAVEL_STORAGE_KEY);
      }

      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Disimpan dalam localStorage sebagai sandaran
  }
}

export function calculateTripDays(startDate: string, endDate: string): number {
  if (!startDate || !endDate) return 1;
  const start = new Date(startDate + 'T00:00:00');
  const end = new Date(endDate + 'T00:00:00');
  const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
  return diff >= 0 ? diff + 1 : 1;
}

export function createPresetPackingItems(template: PackingTemplateKey): PackingItem[] {
  const baseStamp = Date.now();
  const presets: Record<PackingTemplateKey, Omit<PackingItem, 'id' | 'packed'>[]> = {
    DOMESTIC: [
      { category: 'Dokumen & Kewangan', label: 'Kad Pengenalan (MyKad) & Lesen Memandu', qty: 1 },
      { category: 'Dokumen & Kewangan', label: 'Kad Touch n Go / RFID & Tunai Kecemasan', qty: 1 },
      { category: 'Pakaian', label: 'Pakaian Harian & Pakaian Tidur', qty: 3 },
      { category: 'Pakaian', label: 'Selipar / Kasut Selesa', qty: 1 },
      { category: 'Elektronik & Gajet', label: 'Pengecas Telefon & Powerbank', qty: 1 },
      { category: 'Kesihatan & Toiletries', label: 'Berus Gigi, Ubat Gigi & Sabun', qty: 1 },
      { category: 'Kesihatan & Toiletries', label: 'Ubat Demam / Panadol & Plaster', qty: 1 },
    ],
    FLIGHT: [
      { category: 'Dokumen & Kewangan', label: 'Pasport / MyKad & Pas Masuk (Boarding Pass)', qty: 1 },
      { category: 'Dokumen & Kewangan', label: 'Tempahan Hotel & Insurans Perjalanan', qty: 1 },
      { category: 'Dokumen & Kewangan', label: 'Kad Kredit / Debit Antarabangsa & Mata Wang', qty: 1 },
      { category: 'Pakaian', label: 'Jaket Sejuk (dalam kabin) & Pakaian Utama', qty: 4 },
      { category: 'Elektronik & Gajet', label: 'Universal Travel Adapter & Kabel Pengecas', qty: 1 },
      { category: 'Elektronik & Gajet', label: 'Powerbank (bawa dalam beg kabin sahaja)', qty: 1 },
      { category: 'Kesihatan & Toiletries', label: 'Cecair Toiletries bawah 100ml (beg lutsinar)', qty: 1 },
    ],
    FAMILY: [
      { category: 'Dokumen & Kewangan', label: 'MyKad / MyKid Semua Ahli Keluarga', qty: 1 },
      { category: 'Keperluan Keluarga', label: 'Susu, Botol & Makanan Ringan Anak', qty: 1 },
      { category: 'Keperluan Keluarga', label: 'Lampin Pakai Buang & Tisu Basah (Wet Wipes)', qty: 2 },
      { category: 'Pakaian', label: 'Baju Persalinan Tambahan Anak', qty: 4 },
      { category: 'Kesihatan & Toiletries', label: 'Termometer, Ubat Demam Kanak-kanak & Minyak Angin', qty: 1 },
      { category: 'Elektronik & Gajet', label: 'Pengecas Telefon & Kabel Kereta', qty: 1 },
    ],
  };

  return presets[template].map((item, index) => ({
    ...item,
    id: 'pack-' + baseStamp + '-' + index,
    packed: false,
  }));
}

```

---
### FILE: `src/modules/life-travel/types.ts`
```ts
export type TripStatus = 'Rancangan' | 'Disahkan' | 'Selesai';

export type BudgetCategory =
  | 'Pengangkutan & Penerbangan'
  | 'Penginapan'
  | 'Makan & Minum'
  | 'Tiket & Aktiviti'
  | 'Membeli-belah & Lain-lain';

export type PackingCategory =
  | 'Dokumen & Kewangan'
  | 'Pakaian'
  | 'Elektronik & Gajet'
  | 'Kesihatan & Toiletries'
  | 'Keperluan Keluarga';

export type PackingTemplateKey = 'DOMESTIC' | 'FLIGHT' | 'FAMILY';

export interface TripBudgetItem {
  id: string;
  category: BudgetCategory;
  title: string;
  estimatedRM: number;
  actualRM: number;
}

export interface PackingItem {
  id: string;
  category: PackingCategory;
  label: string;
  qty: number;
  packed: boolean;
}

export interface TripPlan {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
  totalBudgetLimitRM: number;
  notes: string;
  budgetItems: TripBudgetItem[];
  packingItems: PackingItem[];
  updatedAt: string;
}

```

---
### FILE: `src/modules/malaysia-calendar/academicKpmData.ts`
```ts
import type { SchoolGroup } from '../malaysia-state/types';
import type { KpmAcademicGroupSchedule, KpmAcademicTerm } from './types';

export const KPM_ACADEMIC_BY_YEAR: Record<
  number,
  Record<SchoolGroup, KpmAcademicGroupSchedule>
> = {
  2027: {
    A: {
      year: 2027,
      group: 'A',
      groupName: 'Kumpulan A (Kedah, Kelantan, Terengganu)',
      totalSchoolDays: 201,
      totalSchoolWeeks: 44,
      totalBreakDays: 63,
      totalBreakWeeks: 8,
      openingDate: '2027-01-04',
      source: 'Kalendar Akademik KPM 2027 (Lampiran A)',
      sourceUrl: 'https://www.moe.gov.my/',
      verificationStatus: 'Verified',
      terms: [
        { id: 'a-p1-1', name: 'Penggal 1 (Bahagian 1)', type: 'school', start: '2027-01-04', end: '2027-03-04', days: 39, weeks: 9 },
        { id: 'a-c1', name: 'Cuti Penggal 1, Tahun 2027', type: 'break', start: '2027-03-05', end: '2027-03-13', days: 9, weeks: 1 },
        { id: 'a-p1-2', name: 'Penggal 1 (Bahagian 2)', type: 'school', start: '2027-03-14', end: '2027-05-20', days: 43, weeks: 10 },
        { id: 'a-cpt', name: 'Cuti Pertengahan Tahun 2027', type: 'break', start: '2027-05-21', end: '2027-06-05', days: 16, weeks: 2 },
        { id: 'a-p2-1', name: 'Penggal 2 (Bahagian 1)', type: 'school', start: '2027-06-06', end: '2027-08-26', days: 57, weeks: 12 },
        { id: 'a-c2', name: 'Cuti Penggal 2, Tahun 2027', type: 'break', start: '2027-08-27', end: '2027-09-04', days: 9, weeks: 1 },
        { id: 'a-p2-2', name: 'Penggal 2 (Bahagian 2)', type: 'school', start: '2027-09-05', end: '2027-12-02', days: 62, weeks: 13 },
        { id: 'a-cat', name: 'Cuti Akhir Persekolahan Tahun 2027', type: 'break', start: '2027-12-03', end: '2027-12-31', days: 29, weeks: 4 },
      ],
    },
    B: {
      year: 2027,
      group: 'B',
      groupName: 'Kumpulan B (Johor, Melaka, N. Sembilan, Pahang, Perak, Perlis, P. Pinang, Sabah, Sarawak, Selangor & WP)',
      totalSchoolDays: 203,
      totalSchoolWeeks: 44,
      totalBreakDays: 62,
      totalBreakWeeks: 8,
      openingDate: '2027-01-04',
      source: 'Kalendar Akademik KPM 2027 (Lampiran B)',
      sourceUrl: 'https://www.moe.gov.my/',
      verificationStatus: 'Verified',
      terms: [
        { id: 'b-p1-1', name: 'Penggal 1 (Bahagian 1)', type: 'school', start: '2027-01-04', end: '2027-03-05', days: 39, weeks: 9 },
        { id: 'b-c1', name: 'Cuti Penggal 1, Tahun 2027', type: 'break', start: '2027-03-06', end: '2027-03-14', days: 9, weeks: 1 },
        { id: 'b-p1-2', name: 'Penggal 1 (Bahagian 2)', type: 'school', start: '2027-03-15', end: '2027-05-21', days: 45, weeks: 10 },
        { id: 'b-cpt', name: 'Cuti Pertengahan Tahun 2027', type: 'break', start: '2027-05-22', end: '2027-06-06', days: 16, weeks: 2 },
        { id: 'b-p2-1', name: 'Penggal 2 (Bahagian 1)', type: 'school', start: '2027-06-07', end: '2027-08-27', days: 58, weeks: 12 },
        { id: 'b-c2', name: 'Cuti Penggal 2, Tahun 2027', type: 'break', start: '2027-08-28', end: '2027-09-05', days: 9, weeks: 1 },
        { id: 'b-p2-2', name: 'Penggal 2 (Bahagian 2)', type: 'school', start: '2027-09-06', end: '2027-12-03', days: 61, weeks: 13 },
        { id: 'b-cat', name: 'Cuti Akhir Persekolahan Tahun 2027', type: 'break', start: '2027-12-04', end: '2027-12-31', days: 28, weeks: 4 },
      ],
    },
  },
};

export const KPM_ACADEMIC_2027 = KPM_ACADEMIC_BY_YEAR[2027];

export function getKpmSchedule(
  year: number,
  group: SchoolGroup | 'UNVERIFIED'
): KpmAcademicGroupSchedule | null {
  if (group === 'UNVERIFIED') return null;
  return KPM_ACADEMIC_BY_YEAR[year]?.[group] ?? null;
}

export function findKpmBreakForDate(
  dateISO: string,
  group: SchoolGroup | 'UNVERIFIED'
): KpmAcademicTerm | null {
  const year = Number(dateISO.slice(0, 4));
  const schedule = getKpmSchedule(year, group);
  if (!schedule) return null;
  return (
    schedule.terms.find(
      (t) => t.type === 'break' && dateISO >= t.start && dateISO <= t.end
    ) ?? null
  );
}
```

---
### FILE: `src/modules/malaysia-calendar/calendarEngine.ts`
```ts
import type { MalaysiaStateCode } from '../malaysia-state/types';
import {
  STATE_RECORD_MAP,
  resolveSchoolGroup,
  resolveWeekendDays,
} from '../malaysia-state/statesData';
import type {
  DateRangeStats,
  DateStatusEvaluation,
  LongWeekendOpportunity,
} from './types';
import { OFFICIAL_HOLIDAYS, getHolidaysForStateAndYear } from './holidaysData';
import { findKpmBreakForDate, getKpmSchedule } from './academicKpmData';

export function formatDateISO(d: Date | string | number): string {
  const dt = new Date(d);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatDisplayDate(isoStr: string): string {
  if (!isoStr) return '-';
  const [y, m, d] = isoStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('ms-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function daysBetween(startISO: string, endISO: string): number {
  const s = new Date(startISO + 'T00:00:00');
  const e = new Date(endISO + 'T00:00:00');
  return Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDayOfWeek(isoStr: string): number {
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
}

export function isDateInRange(target: string, start: string, end: string): boolean {
  return target >= start && target <= end;
}

export function evaluateDateStatus(
  dateISO: string,
  stateCode: MalaysiaStateCode
): DateStatusEvaluation {
  const st = STATE_RECORD_MAP[stateCode] ?? STATE_RECORD_MAP.PRK;
  const year = Number(dateISO.slice(0, 4));
  const dow = getDayOfWeek(dateISO);
  const schoolGroup = resolveSchoolGroup(stateCode, year);
  const weekendDays = resolveWeekendDays(stateCode, year);
  const fallbackWeekend: [number, number] =
    schoolGroup === 'A' ? [5, 6] : [0, 6];
  const activeWeekend =
    weekendDays === 'UNVERIFIED' ? fallbackWeekend : weekendDays;
  const isWeekend = activeWeekend.includes(dow);

  const matches = OFFICIAL_HOLIDAYS.filter(
    (h) => h.date === dateISO && h.states.includes(stateCode)
  );
  const unconfirmedMatches = OFFICIAL_HOLIDAYS.filter(
    (h) => h.date === dateISO && h.unconfirmedStates?.includes(stateCode)
  );
  const kpmBreak = findKpmBreakForDate(dateISO, schoolGroup);

  if (matches.length > 0) {
    const primary = matches[0];
    return {
      date: dateISO,
      stateCode,
      verdict: primary.subType,
      category: primary.category,
      title: primary.name,
      reason: `${primary.name} adalah ${primary.subType} bagi negeri ${st.name}.`,
      status: primary.status,
      source: primary.source,
      url: primary.url,
      isWeekend,
      kpmBreak,
    };
  }

  if (unconfirmedMatches.length > 0) {
    const u = unconfirmedMatches[0];
    return {
      date: dateISO,
      stateCode,
      verdict: 'Belum Disahkan',
      category: 'State Holiday',
      title: u.name,
      reason: `Tarikh ${u.name} bagi negeri ${st.name} masih menunggu pengesahan warta rasmi kerajaan negeri.`,
      status: 'Pending Announcement',
      source: u.source,
      url: u.url,
      isWeekend,
      kpmBreak,
    };
  }

  if (kpmBreak) {
    return {
      date: dateISO,
      stateCode,
      verdict: 'Cuti Sekolah',
      category: 'School Holiday',
      title: kpmBreak.name,
      reason: `Termasuk dalam ${kpmBreak.name} (Kumpulan ${schoolGroup} KPM ${year}). Bukan cuti umum pekerjaan.`,
      status: 'Verified',
      source: 'Kementerian Pendidikan Malaysia (KPM)',
      url: 'https://www.moe.gov.my/',
      isWeekend,
      kpmBreak,
    };
  }

  return {
    date: dateISO,
    stateCode,
    verdict: isWeekend ? 'Hujung Minggu' : 'Bukan Cuti Umum',
    category: 'Personal',
    title: isWeekend
      ? `Hujung Minggu (${schoolGroup === 'A' ? 'Jumaat/Sabtu' : 'Sabtu/Ahad'})`
      : 'Hari Bekerja / Persekolahan Biasa',
    reason: isWeekend
      ? `Hari rehat hujung minggu rasmi bagi negeri ${st.name}${schoolGroup !== 'UNVERIFIED' ? ` (Kumpulan ${schoolGroup})` : ''}.`
      : `Tiada rekod cuti umum atau cuti sekolah rasmi pada tarikh ini bagi negeri ${st.name}.`,
    status: schoolGroup === 'UNVERIFIED' ? 'Unverified' : 'Verified',
    source: 'Takwim Rasmi Malaysia',
    url: 'https://www.malaysia.gov.my/',
    isWeekend,
    kpmBreak: null,
  };
}

export function findLongWeekendOpportunities(
  stateCode: MalaysiaStateCode,
  year: number
): LongWeekendOpportunity[] {
  const ops: LongWeekendOpportunity[] = [];
  const schoolGroup = resolveSchoolGroup(stateCode, year);
  const isGroupA = schoolGroup === 'A';
  const hols = getHolidaysForStateAndYear(stateCode, year).filter(
    (h) => h.category === 'Public Holiday' || h.category === 'State Holiday'
  );

  hols.forEach((h) => {
    const dow = getDayOfWeek(h.date);
    if (!isGroupA) {
      if (dow === 2) {
        const d = new Date(h.date + 'T00:00:00');
        d.setDate(d.getDate() - 1);
        const leaveISO = formatDateISO(d);
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: leaveISO,
          totalDays: 4,
          leaveNeeded: 1,
          type: 'Cuti Pekerjaan',
          tip: `Ambil 1 hari cuti pada ${formatDisplayDate(leaveISO)} (Isnin) untuk nikmati 4 hari cuti berterusan!`,
        });
      } else if (dow === 4) {
        const d = new Date(h.date + 'T00:00:00');
        d.setDate(d.getDate() + 1);
        const leaveISO = formatDateISO(d);
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: leaveISO,
          totalDays: 4,
          leaveNeeded: 1,
          type: 'Cuti Pekerjaan',
          tip: `Ambil 1 hari cuti pada ${formatDisplayDate(leaveISO)} (Jumaat) untuk nikmati 4 hari cuti berterusan!`,
        });
      } else if (dow === 1 || dow === 5) {
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: null,
          totalDays: 3,
          leaveNeeded: 0,
          type: 'Hujung Minggu Panjang Automatik',
          tip: 'Hujung minggu panjang 3 hari tanpa perlu mengambil cuti tambahan!',
        });
      }
    } else {
      if (dow === 1) {
        const d = new Date(h.date + 'T00:00:00');
        d.setDate(d.getDate() - 1);
        const leaveISO = formatDateISO(d);
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: leaveISO,
          totalDays: 4,
          leaveNeeded: 1,
          type: 'Cuti Pekerjaan (Kumpulan A)',
          tip: `Ambil 1 hari cuti pada ${formatDisplayDate(leaveISO)} (Ahad) untuk nikmati 4 hari cuti berterusan!`,
        });
      } else if (dow === 3) {
        const d = new Date(h.date + 'T00:00:00');
        d.setDate(d.getDate() + 1);
        const leaveISO = formatDateISO(d);
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: leaveISO,
          totalDays: 4,
          leaveNeeded: 1,
          type: 'Cuti Pekerjaan (Kumpulan A)',
          tip: `Ambil 1 hari cuti pada ${formatDisplayDate(leaveISO)} (Khamis) untuk nikmati 4 hari cuti berterusan!`,
        });
      } else if (dow === 0 || dow === 4) {
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: null,
          totalDays: 3,
          leaveNeeded: 0,
          type: 'Hujung Minggu Panjang Automatik',
          tip: 'Hujung minggu panjang 3 hari secara automatik bagi Kumpulan A!',
        });
      }
    }
  });

  return ops;
}

export function calculateDateRangeStats(
  startISO: string,
  endISO: string,
  stateCode: MalaysiaStateCode
): DateRangeStats {
  if (!startISO || !endISO || endISO < startISO) {
    return { total: 0, working: 0, school: 0, weekends: 0, holidays: 0, isVerifiedYear: true };
  }

  let total = 0;
  let working = 0;
  let school = 0;
  let weekends = 0;
  let holidays = 0;

  const startYear = Number(startISO.slice(0, 4));
  const schoolGroup = resolveSchoolGroup(stateCode, startYear);
  const weekendDays = resolveWeekendDays(stateCode, startYear);
  const activeWeekend: [number, number] =
    weekendDays === 'UNVERIFIED' ? (schoolGroup === 'A' ? [5, 6] : [0, 6]) : weekendDays;

  const holDates = new Set(
    OFFICIAL_HOLIDAYS.filter(
      (h) =>
        h.states.includes(stateCode) &&
        (h.category === 'Public Holiday' || h.category === 'State Holiday')
    ).map((h) => h.date)
  );
  const kpmAddDates = new Set(
    OFFICIAL_HOLIDAYS.filter(
      (h) =>
        h.states.includes(stateCode) && h.category === 'KPM Additional Holiday'
    ).map((h) => h.date)
  );

  const cur = new Date(startISO + 'T00:00:00');
  const end = new Date(endISO + 'T00:00:00');

  while (cur <= end && total < 1000) {
    total++;
    const iso = formatDateISO(cur);
    const isWknd = activeWeekend.includes(cur.getDay());
    const isHol = holDates.has(iso);
    const isKpmAdd = kpmAddDates.has(iso);
    const isKpmBreak = Boolean(findKpmBreakForDate(iso, schoolGroup));

    if (isWknd) weekends++;
    else if (isHol) holidays++;
    else {
      working++;
      if (!isKpmBreak && !isKpmAdd) school++;
    }
    cur.setDate(cur.getDate() + 1);
  }

  return {
    total,
    working,
    school,
    weekends,
    holidays,
    isVerifiedYear: schoolGroup !== 'UNVERIFIED',
  };
}

export function calculateRemainingSchoolDays(
  year: number,
  stateCode: MalaysiaStateCode,
  todayISO: string
): number {
  const schoolGroup = resolveSchoolGroup(stateCode, year);
  const schedule = getKpmSchedule(year, schoolGroup);
  if (!schedule) return 0;

  const opening = schedule.openingDate;
  const schoolTerms = schedule.terms.filter((t) => t.type === 'school');
  const lastSchoolDay = schoolTerms[schoolTerms.length - 1]?.end ?? `${year}-12-03`;

  const refDate = todayISO < opening ? opening : todayISO;
  if (refDate > lastSchoolDay) return 0;
  if (refDate <= opening) return schedule.totalSchoolDays;

  let remaining = 0;
  schoolTerms.forEach((t) => {
    if (refDate <= t.start) {
      remaining += t.days;
    } else if (refDate <= t.end) {
      const totalSpan = Math.max(1, daysBetween(t.start, t.end) + 1);
      const leftSpan = Math.max(0, daysBetween(refDate, t.end) + 1);
      remaining += Math.round((leftSpan / totalSpan) * t.days);
    }
  });

  return remaining;
}
```

---
### FILE: `src/modules/malaysia-calendar/holidaysData.ts`
```ts
import type { MalaysiaStateCode } from '../malaysia-state/types';
import type { OfficialHolidayRecord } from './types';

export const ALL_STATE_IDS: MalaysiaStateCode[] = [
  'JHR', 'KDH', 'KTN', 'MLK', 'NSN', 'PHG', 'PRK', 'PLS',
  'PNG', 'SBH', 'SWK', 'SGR', 'TRG', 'KUL', 'LBN', 'PJY',
];

export const GROUP_A_IDS: MalaysiaStateCode[] = ['KDH', 'KTN', 'TRG'];
export const GROUP_B_IDS: MalaysiaStateCode[] = ALL_STATE_IDS.filter(
  (id) => !GROUP_A_IDS.includes(id)
);

export const OFFICIAL_HOLIDAYS: OfficialHolidayRecord[] = [
  // --- 2027 FEDERAL, STATE & KPM ADDITIONAL HOLIDAYS ---
  { id: 'h27-ny', name: 'Tahun Baru 2027', date: '2027-01-01', year: 2027, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KUL', 'LBN', 'PJY', 'MLK', 'NSN', 'PHG', 'PNG', 'PRK', 'SBH', 'SWK', 'SGR'], status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-tp', name: 'Hari Thaipusam', date: '2027-01-22', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['JHR', 'KUL', 'NSN', 'PNG', 'PRK', 'PJY', 'SGR'], unconfirmedStates: ['KDH'], status: 'Provisional', source: 'Warta Kerajaan Negeri', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-wp', name: 'Hari Wilayah Persekutuan', date: '2027-02-01', year: 2027, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KUL', 'LBN', 'PJY'], status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-kpm-tbc1', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-05', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_B_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-tbc1', name: 'Tahun Baharu Cina (Hari Pertama)', date: '2027-02-06', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM & Portal Kerajaan Malaysia', url: 'https://www.moe.gov.my/' },
  { id: 'h27-tbc2', name: 'Tahun Baharu Cina (Hari Kedua)', date: '2027-02-07', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM & Portal Kerajaan Malaysia', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc2', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-08', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ['KTN', 'TRG'], status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc3', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-09', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc4', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-10', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc5', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-11', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc6', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-12', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_B_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-nz', name: 'Hari Nuzul Al-Quran', date: '2027-02-24', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['KUL', 'LBN', 'PJY', 'KTN', 'PHG', 'PRK', 'PLS', 'PNG', 'SGR', 'TRG'], status: 'Provisional', source: 'Portal Kerajaan Negeri (Tertakluk Cerapan)', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-hra1', name: 'Hari Raya Aidilfitri (Hari Pertama)', date: '2027-03-10', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C & SPANM 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-hra2', name: 'Hari Raya Aidilfitri (Hari Kedua)', date: '2027-03-11', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C & SPANM 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-hra', name: 'Cuti Tambahan KPM (Hari Raya Puasa)', date: '2027-03-14', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_A_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-gf', name: 'Good Friday', date: '2027-03-26', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SBH', 'SWK'], status: 'Verified', source: 'Kerajaan Negeri Sabah & Sarawak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-hp', name: 'Hari Pekerja', date: '2027-05-01', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-kpm-hrh1', name: 'Cuti Tambahan KPM (Hari Raya Korban)', date: '2027-05-16', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_A_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-hrh1', name: 'Hari Raya Aidiladha (Hari Pertama)', date: '2027-05-17', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C & SPANM 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-hrh2', name: 'Hari Raya Aidiladha (Hari Kedua)', date: '2027-05-18', year: 2027, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KTN', 'TRG'], unconfirmedStates: ['KDH', 'PLS'], status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-hrh2', name: 'Cuti Tambahan KPM (Hari Raya Korban)', date: '2027-05-18', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ['KDH', ...GROUP_B_IDS], status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-hrh3', name: 'Cuti Tambahan KPM (Hari Raya Korban)', date: '2027-05-19', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-wsk', name: 'Hari Wesak', date: '2027-05-20', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-wsk', name: 'Cuti Tambahan KPM (Hari Wesak)', date: '2027-05-21', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_B_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-km1', name: 'Pesta Kaamatan (Hari Pertama)', date: '2027-05-30', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SBH', 'LBN'], status: 'Verified', source: 'KPM Lampiran C & Kerajaan Sabah', url: 'https://www.moe.gov.my/' },
  { id: 'h27-km2', name: 'Pesta Kaamatan (Hari Kedua)', date: '2027-05-31', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SBH', 'LBN'], status: 'Verified', source: 'KPM Lampiran C & Kerajaan Sabah', url: 'https://www.moe.gov.my/' },
  { id: 'h27-gw1', name: 'Hari Gawai Dayak (Hari Pertama)', date: '2027-06-01', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SWK'], status: 'Verified', source: 'KPM Lampiran C & Kerajaan Sarawak', url: 'https://www.moe.gov.my/' },
  { id: 'h27-gw2', name: 'Hari Gawai Dayak (Hari Kedua)', date: '2027-06-02', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SWK'], status: 'Verified', source: 'KPM Lampiran C & Kerajaan Sarawak', url: 'https://www.moe.gov.my/' },
  { id: 'h27-am', name: 'Awal Muharram (Maal Hijrah)', date: '2027-06-06', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Provisional', source: 'Portal Kerajaan Malaysia (Tertakluk Pengesahan)', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-ydpa', name: 'Hari Keputeraan Rasmi YDP Agong', date: '2027-06-07', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-mr', name: 'Maulidur Rasul', date: '2027-08-15', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Provisional', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-mdk', name: 'Hari Kebangsaan (Merdeka)', date: '2027-08-31', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-hm', name: 'Hari Malaysia', date: '2027-09-16', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-kpm-dp1', name: 'Cuti Tambahan KPM (Hari Deepavali)', date: '2027-10-27', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS.filter((s) => s !== 'SWK'), status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-dp', name: 'Hari Deepavali', date: '2027-10-28', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan (Kecuali Sarawak)', states: ALL_STATE_IDS.filter((s) => s !== 'SWK'), status: 'Verified', source: 'KPM Lampiran C & SPANM 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-dp-swk', name: 'Cuti Tambahan KPM (Hari Deepavali - Sarawak)', date: '2027-10-28', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ['SWK'], status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-dp2', name: 'Cuti Tambahan KPM (Hari Deepavali)', date: '2027-10-29', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_B_IDS.filter((s) => s !== 'SWK'), status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-xmas', name: 'Hari Krismas', date: '2027-12-25', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM & Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },

  // --- 2026 VERIFIED HIGHLIGHTS ---
  { id: 'h26-ny', name: 'Tahun Baru 2026', date: '2026-01-01', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KUL', 'LBN', 'PJY', 'MLK', 'NSN', 'PHG', 'PNG', 'PRK', 'SBH', 'SWK', 'SGR'], status: 'Verified', source: 'Kalendar 2026 Rasmi', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-nsn', name: 'Hari Keputeraan YDP Besar Negeri Sembilan', date: '2026-01-14', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['NSN'], status: 'Verified', source: 'Kerajaan Negeri Sembilan', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-im', name: 'Cuti Ganti Israk dan Mikraj', date: '2026-01-18', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['TRG'], status: 'Verified', source: 'Kerajaan Negeri Terengganu', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-tp', name: 'Hari Thaipusam', date: '2026-02-01', year: 2026, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['JHR', 'KUL', 'NSN', 'PNG', 'PRK', 'PJY', 'SGR'], status: 'Verified', source: 'Warta Kerajaan Negeri 2026', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-wp', name: 'Hari Wilayah Persekutuan', date: '2026-02-01', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KUL', 'LBN', 'PJY'], status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-tpg', name: 'Cuti Ganti Hari Thaipusam', date: '2026-02-02', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['JHR', 'KUL', 'NSN', 'PNG', 'PRK', 'PJY', 'SGR'], status: 'Verified', source: 'Warta Kerajaan Negeri 2026', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-trg', name: 'Hari Pertabalan Sultan Terengganu', date: '2026-03-04', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['TRG'], status: 'Verified', source: 'Kerajaan Negeri Terengganu', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-nzg', name: 'Cuti Ganti Nuzul Al-Quran', date: '2026-03-08', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['KTN', 'TRG'], status: 'Verified', source: 'Kerajaan Negeri Kelantan & Terengganu', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-hra', name: 'Hari Raya Aidilfitri', date: '2026-03-21', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-gf', name: 'Good Friday', date: '2026-04-03', year: 2026, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SBH', 'SWK'], status: 'Verified', source: 'Kerajaan Sabah & Sarawak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-hp', name: 'Hari Pekerja', date: '2026-05-01', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-hpg', name: 'Cuti Ganti Hari Pekerja', date: '2026-05-03', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['KDH'], status: 'Verified', source: 'Kerajaan Negeri Kedah', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-ydpa', name: 'Hari Keputeraan Rasmi YDP Agong', date: '2026-06-01', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-gw1', name: 'Hari Gawai Dayak', date: '2026-06-01', year: 2026, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SWK'], status: 'Verified', source: 'Kerajaan Negeri Sarawak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-gw2', name: 'Hari Gawai Dayak (Hari Kedua)', date: '2026-06-02', year: 2026, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SWK'], status: 'Verified', source: 'Kerajaan Negeri Sarawak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-png1', name: 'Hari Perisytiharan Tapak Warisan Dunia', date: '2026-07-07', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['PNG'], status: 'Verified', source: 'Kerajaan Pulau Pinang', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-jhr', name: 'Hari Hol Almarhum Sultan Iskandar', date: '2026-07-21', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['JHR'], status: 'Verified', source: 'Kerajaan Negeri Johor', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-mr', name: 'Maulidur Rasul', date: '2026-08-25', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-mdk', name: 'Hari Merdeka', date: '2026-08-31', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-hm', name: 'Hari Malaysia', date: '2026-09-16', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-prk', name: 'Hari Keputeraan Sultan Perak', date: '2026-11-06', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['PRK'], status: 'Verified', source: 'Kerajaan Negeri Perak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-dp', name: 'Hari Deepavali', date: '2026-11-08', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan (Kecuali Sarawak)', states: ALL_STATE_IDS.filter((s) => s !== 'SWK'), status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-dpg', name: 'Cuti Ganti Deepavali', date: '2026-11-09', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ALL_STATE_IDS.filter((s) => s !== 'SWK' && !GROUP_A_IDS.includes(s)), status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-sgr', name: 'Hari Keputeraan Sultan Selangor', date: '2026-12-11', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['SGR'], status: 'Verified', source: 'Kerajaan Negeri Selangor', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-xmas-e', name: 'Christmas Eve', date: '2026-12-24', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['SBH'], status: 'Verified', source: 'Kerajaan Negeri Sabah', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-xmas', name: 'Hari Krismas', date: '2026-12-25', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-xmas-g', name: 'Cuti Ganti Hari Krismas', date: '2026-12-27', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['KDH'], status: 'Verified', source: 'Kerajaan Negeri Kedah', url: 'https://www.malaysia.gov.my/' },
];

export function getHolidaysForStateAndYear(
  stateCode: MalaysiaStateCode,
  year: number
): OfficialHolidayRecord[] {
  return OFFICIAL_HOLIDAYS.filter(
    (h) => h.year === year && h.states.includes(stateCode)
  );
}

export function getHolidaysForDate(
  dateISO: string,
  stateCode: MalaysiaStateCode
): OfficialHolidayRecord[] {
  return OFFICIAL_HOLIDAYS.filter(
    (h) => h.date === dateISO && h.states.includes(stateCode)
  );
}
```

---
### FILE: `src/modules/malaysia-calendar/index.ts`
```ts
export type {
  VerificationStatus,
  HolidayCategory,
  OfficialHolidayRecord,
  KpmAcademicTerm,
  KpmAcademicGroupSchedule,
  PaydayRecord,
  DateStatusEvaluation,
  LongWeekendOpportunity,
  DateRangeStats,
} from './types';

export {
  KPM_ACADEMIC_BY_YEAR,
  KPM_ACADEMIC_2027,
  getKpmSchedule,
  findKpmBreakForDate,
} from './academicKpmData';

export {
  PAYDAYS_BY_YEAR,
  PAYDAYS_2027,
  getPaydaysForYear,
  getNextPayday,
} from './paydaysData';

export {
  ALL_STATE_IDS,
  GROUP_A_IDS,
  GROUP_B_IDS,
  OFFICIAL_HOLIDAYS,
  getHolidaysForStateAndYear,
  getHolidaysForDate,
} from './holidaysData';

export {
  formatDateISO,
  formatDisplayDate,
  daysBetween,
  getDayOfWeek,
  isDateInRange,
  evaluateDateStatus,
  findLongWeekendOpportunities,
  calculateDateRangeStats,
  calculateRemainingSchoolDays,
} from './calendarEngine';
```

---
### FILE: `src/modules/malaysia-calendar/paydaysData.ts`
```ts
import type { PaydayRecord } from './types';

const SPANM_2027_SOURCE = 'SPANM Bil. 5/2026 (JANM Malaysia)';

export const PAYDAYS_BY_YEAR: Record<number, PaydayRecord[]> = {
  2027: [
    { id: 'pay-2027-01', year: 2027, date: '2027-01-25', month: 'Januari', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-02', year: 2027, date: '2027-02-25', month: 'Februari', note: 'Tahun Baharu Cina (6 & 7 Feb)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-03', year: 2027, date: '2027-03-25', month: 'Mac', note: 'Hari Raya Puasa (10 & 11 Mac)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-04', year: 2027, date: '2027-04-22', month: 'April', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-05', year: 2027, date: '2027-05-12', month: 'Mei', note: 'Awal sempena Hari Raya Haji (17 & 18 Mei)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-06', year: 2027, date: '2027-06-17', month: 'Jun', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-07', year: 2027, date: '2027-07-21', month: 'Julai', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-08', year: 2027, date: '2027-08-25', month: 'Ogos', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-09', year: 2027, date: '2027-09-23', month: 'September', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-10', year: 2027, date: '2027-10-21', month: 'Oktober', note: 'Awal sempena Hari Deepavali (28 Okt)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-11', year: 2027, date: '2027-11-25', month: 'November', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-12', year: 2027, date: '2027-12-20', month: 'Disember', note: 'Awal sempena Hari Krismas (25 Dis)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
  ],
};

export const PAYDAYS_2027 = PAYDAYS_BY_YEAR[2027];

export function getPaydaysForYear(year: number): PaydayRecord[] {
  return PAYDAYS_BY_YEAR[year] ?? [];
}

export function getNextPayday(fromDateISO: string): PaydayRecord | null {
  const allPaydays = Object.values(PAYDAYS_BY_YEAR)
    .flat()
    .sort((a, b) => a.date.localeCompare(b.date));
  return allPaydays.find((p) => p.date >= fromDateISO) ?? null;
}
```

---
### FILE: `src/modules/malaysia-calendar/types.ts`
```ts
import type { MalaysiaStateCode, SchoolGroup } from '../malaysia-state/types';

export type VerificationStatus =
  | 'Verified'
  | 'Provisional'
  | 'Pending Announcement'
  | 'Unverified';

export type HolidayCategory =
  | 'Public Holiday'
  | 'State Holiday'
  | 'KPM Additional Holiday';

export interface OfficialHolidayRecord {
  id: string;
  name: string;
  date: string; // Format YYYY-MM-DD
  year: number;
  category: HolidayCategory;
  subType: string;
  states: MalaysiaStateCode[];
  unconfirmedStates?: MalaysiaStateCode[];
  status: VerificationStatus;
  source: string;
  url: string;
}

export interface KpmAcademicTerm {
  id: string;
  name: string;
  type: 'school' | 'break';
  start: string;
  end: string;
  days: number;
  weeks: number;
}

export interface KpmAcademicGroupSchedule {
  year: number;
  group: SchoolGroup;
  groupName: string;
  totalSchoolDays: number;
  totalSchoolWeeks: number;
  totalBreakDays: number;
  totalBreakWeeks: number;
  openingDate: string;
  source: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  terms: KpmAcademicTerm[];
}

export interface PaydayRecord {
  id: string;
  year: number;
  date: string;
  month: string;
  note: string;
  source: string;
  verificationStatus: VerificationStatus;
}

export interface DateStatusEvaluation {
  date: string;
  stateCode: MalaysiaStateCode;
  verdict: string;
  category: string;
  title: string;
  reason: string;
  status: VerificationStatus;
  source: string;
  url: string;
  isWeekend: boolean;
  kpmBreak: KpmAcademicTerm | null;
}

export interface LongWeekendOpportunity {
  id: string;
  holiday: string;
  holidayDate: string;
  leaveDate: string | null;
  totalDays: number;
  leaveNeeded: number;
  type: string;
  tip: string;
}

export interface DateRangeStats {
  total: number;
  working: number;
  school: number;
  weekends: number;
  holidays: number;
  isVerifiedYear: boolean;
}
```

---
### FILE: `src/modules/malaysia-state/StateContext.tsx`
```tsx
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type {
  InstitutionType,
  MalaysiaStateCode,
  MalaysiaStateRecord,
  SchoolGroup,
  StateStorageErrorCode,
  UserStateSettings,
  YearlyStateRule,
} from './types';
import {
  MALAYSIA_STATES_DATA,
  STATE_RECORD_MAP,
  getVerifiedYearlyRule,
  resolveSchoolGroup,
  resolveWeekendDays,
} from './statesData';
import {
  UNCONFIRMED_STATE_SETTINGS,
  loadUserStateSettings,
  saveUserStateSettings,
} from './stateStorage';

interface MalaysiaStateContextValue {
  isReady: boolean;
  isStateConfirmed: boolean;
  dbError: { code: StateStorageErrorCode; message: string } | null;
  settings: UserStateSettings;
  activeState: MalaysiaStateRecord | null;
  yearlyRule: YearlyStateRule | null;
  schoolGroup: SchoolGroup | 'UNVERIFIED';
  weekendDays: [number, number] | 'UNVERIFIED';
  allStates: MalaysiaStateRecord[];
  confirmInitialSelection: (
    stateCode: MalaysiaStateCode,
    institutionType: InstitutionType
  ) => Promise<boolean>;
  setStateCode: (code: MalaysiaStateCode) => Promise<boolean>;
  setAcademicYear: (year: number) => Promise<boolean>;
  setInstitutionType: (type: InstitutionType) => Promise<boolean>;
  reloadFromPhase1DB: () => Promise<void>;
}

const MalaysiaStateContext = createContext<MalaysiaStateContextValue | null>(null);

interface ProviderProps {
  children: React.ReactNode;
  phase1DbReady: boolean;
  onStateChanged?: (next: UserStateSettings) => void;
}

export const MalaysiaStateProvider: React.FC<ProviderProps> = ({
  children,
  phase1DbReady,
  onStateChanged,
}) => {
  const [settings, setSettings] = useState<UserStateSettings>(UNCONFIRMED_STATE_SETTINGS);
  const [isReady, setIsReady] = useState(false);
  const [dbError, setDbError] = useState<{
    code: StateStorageErrorCode;
    message: string;
  } | null>(null);

  const reloadFromPhase1DB = useCallback(async () => {
    const result = await loadUserStateSettings();
    if (!result.ok) {
      setDbError({
        code: result.errorCode ?? 'READ_FAILED',
        message: result.message ?? 'Gagal membaca pangkalan data Phase 1.',
      });
      setIsReady(true);
      return;
    }

    setDbError(null);
    if (result.data) {
      setSettings(result.data);
    } else {
      setSettings(UNCONFIRMED_STATE_SETTINGS);
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!phase1DbReady) return;
    reloadFromPhase1DB();
  }, [phase1DbReady, reloadFromPhase1DB]);

  const persistUpdate = useCallback(
    async (partial: Partial<UserStateSettings>): Promise<boolean> => {
      const next: UserStateSettings = {
        ...settings,
        ...partial,
        updatedAt: new Date().toISOString(),
      };

      const res = await saveUserStateSettings(next);
      if (!res.ok || !res.data) {
        setDbError({
          code: res.errorCode ?? 'WRITE_FAILED',
          message: res.message ?? 'Gagal menyimpan tetapan negeri ke AcademicLifeCalendarMY_DB.',
        });
        return false;
      }

      setDbError(null);
      setSettings(res.data);
      onStateChanged?.(res.data);
      return true;
    },
    [settings, onStateChanged]
  );

  const confirmInitialSelection = useCallback(
    (stateCode: MalaysiaStateCode, institutionType: InstitutionType) =>
      persistUpdate({
        stateCode,
        institutionType,
        isConfirmed: true,
        confirmedAt: new Date().toISOString(),
      }),
    [persistUpdate]
  );

  const setStateCode = useCallback(
    (stateCode: MalaysiaStateCode) =>
      persistUpdate({
        stateCode,
        isConfirmed: true,
        confirmedAt: settings.confirmedAt ?? new Date().toISOString(),
      }),
    [persistUpdate, settings.confirmedAt]
  );

  const setAcademicYear = useCallback(
    (academicYear: number) => persistUpdate({ academicYear }),
    [persistUpdate]
  );

  const setInstitutionType = useCallback(
    (institutionType: InstitutionType) => persistUpdate({ institutionType }),
    [persistUpdate]
  );

  const value = useMemo<MalaysiaStateContextValue>(() => {
    const activeState = settings.stateCode ? STATE_RECORD_MAP[settings.stateCode] : null;
    const yearlyRule = getVerifiedYearlyRule(settings.stateCode, settings.academicYear);

    return {
      isReady,
      isStateConfirmed: Boolean(settings.isConfirmed && settings.stateCode),
      dbError,
      settings,
      activeState,
      yearlyRule,
      schoolGroup: resolveSchoolGroup(settings.stateCode, settings.academicYear),
      weekendDays: resolveWeekendDays(settings.stateCode, settings.academicYear),
      allStates: MALAYSIA_STATES_DATA,
      confirmInitialSelection,
      setStateCode,
      setAcademicYear,
      setInstitutionType,
      reloadFromPhase1DB,
    };
  }, [
    isReady,
    dbError,
    settings,
    confirmInitialSelection,
    setStateCode,
    setAcademicYear,
    setInstitutionType,
    reloadFromPhase1DB,
  ]);

  return (
    <MalaysiaStateContext.Provider value={value}>
      {children}
    </MalaysiaStateContext.Provider>
  );
};

export function useMalaysiaState(): MalaysiaStateContextValue {
  const ctx = useContext(MalaysiaStateContext);
  if (!ctx) {
    throw new Error('useMalaysiaState mesti digunakan di dalam <MalaysiaStateProvider>.');
  }
  return ctx;
}
```

---
### FILE: `src/modules/malaysia-state/StateSelector.tsx`
```tsx
import React, { useState } from 'react';
import { MapPin, ShieldCheck, AlertTriangle, CheckCircle2, Building2 } from 'lucide-react';
import { useMalaysiaState } from './StateContext';
import { formatWeekendLabel, resolveSchoolGroup } from './statesData';
import type { InstitutionType, MalaysiaStateCode } from './types';

interface StateSelectorProps {
  compact?: boolean;
  onChangedToast?: (message: string) => void;
}

export const StateSelector: React.FC<StateSelectorProps> = ({
  compact = true,
  onChangedToast,
}) => {
  const {
    isReady,
    settings,
    activeState,
    schoolGroup,
    weekendDays,
    allStates,
    setStateCode,
    setInstitutionType,
  } = useMalaysiaState();

  if (!isReady) {
    return (
      <div className="h-8 w-44 animate-pulse rounded-full bg-[#ECEEF2] dark:bg-[#272A32]" />
    );
  }

  const handleStateChange = async (nextCode: MalaysiaStateCode) => {
    const ok = await setStateCode(nextCode);
    if (ok && onChangedToast) {
      const target = allStates.find((s) => s.id === nextCode);
      const grp = resolveSchoolGroup(nextCode, settings.academicYear);
      const grpText = grp === 'UNVERIFIED' ? 'Status UNVERIFIED' : `Kumpulan ${grp}`;
      onChangedToast(
        `Kalendar dilaraskan ke ${target?.name ?? nextCode} (${grpText}). Acara peribadi dikekalkan.`
      );
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1.5 bg-[#F2F3F6] dark:bg-[#272A32]/90 px-3 py-1.5 rounded-full border border-[#E5E7EB]/80 dark:border-[#2E323C]">
        <MapPin className="w-3.5 h-3.5 text-[#B65148] shrink-0" />
        <select
          aria-label="Pilih Negeri Malaysia"
          value={settings.stateCode ?? ''}
          onChange={(e) => {
            if (e.target.value) {
              handleStateChange(e.target.value as MalaysiaStateCode);
            }
          }}
          className="bg-transparent text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer pr-1"
        >
          {!settings.stateCode && (
            <option value="" disabled className="dark:bg-[#1E2026]">
              Pilih Negeri...
            </option>
          )}
          {allStates.map((s) => (
            <option key={s.id} value={s.id} className="dark:bg-[#1E2026]">
              {s.name}
            </option>
          ))}
        </select>

        {activeState && (
          <span
            title={formatWeekendLabel(weekendDays)}
            className={`hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
              schoolGroup === 'UNVERIFIED'
                ? 'bg-[#F3E4D5] text-[#8A522B] dark:bg-amber-900/50 dark:text-[#DF9B80]'
                : schoolGroup === 'A'
                ? 'bg-[#F0E1D4] text-[#9F5D34] dark:bg-purple-900/50 dark:text-[#DF9B80]'
                : 'bg-[#ECEEF2] text-[#B65148] dark:bg-blue-900/50 dark:text-[#DF9B80]'
            }`}
          >
            {schoolGroup === 'UNVERIFIED' ? 'UNVERIFIED' : `Kump. ${schoolGroup}`}
          </span>
        )}
      </div>

      {!compact && (
        <div className="flex items-center gap-1.5 bg-[#F2F3F6] dark:bg-[#272A32]/90 px-3 py-1.5 rounded-full border border-[#E5E7EB]/80 dark:border-[#2E323C]">
          <Building2 className="w-3.5 h-3.5 text-[#6E727A] shrink-0" />
          <select
            aria-label="Jenis Institusi"
            value={settings.institutionType}
            onChange={(e) => setInstitutionType(e.target.value as InstitutionType)}
            className="bg-transparent text-xs font-semibold focus:outline-none cursor-pointer"
          >
            <option value="KPM_SCHOOL" className="dark:bg-[#1E2026]">
              Sekolah KPM (Takwim KPM)
            </option>
            <option value="NON_KPM_INSTITUTION" className="dark:bg-[#1E2026]">
              Institusi Bukan-KPM (IPTA/Swasta)
            </option>
            <option value="GENERAL_PUBLIC" className="dark:bg-[#1E2026]">
              Umum / Pekerja Sahaja
            </option>
          </select>
        </div>
      )}
    </div>
  );
};

export const FirstTimeStateModal: React.FC = () => {
  const {
    isReady,
    isStateConfirmed,
    dbError,
    settings,
    allStates,
    confirmInitialSelection,
    reloadFromPhase1DB,
  } = useMalaysiaState();

  const [pickedState, setPickedState] = useState<MalaysiaStateCode | ''>('');
  const [pickedInstitution, setPickedInstitution] = useState<InstitutionType>('KPM_SCHOOL');
  const [saving, setSaving] = useState(false);

  if (!isReady || isStateConfirmed) return null;

  const previewGroup = pickedState
    ? resolveSchoolGroup(pickedState, settings.academicYear)
    : null;

  const handleConfirm = async () => {
    if (!pickedState) return;
    setSaving(true);
    await confirmInitialSelection(pickedState, pickedInstitution);
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-[#1E2026] rounded-3xl w-full max-w-lg p-6 space-y-5 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#B65148] to-[#7C3AED] text-white flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Pilih Negeri Utama Anda</h2>
            <p className="text-xs text-[#6E727A] dark:text-[#9BA1AE] mt-0.5">
              Academic &amp; Life Calendar menyesuaikan cuti umum, cuti negeri, dan takwim KPM mengikut negeri pilihan anda. Anda boleh menukarnya pada bila-bila masa tanpa menjejaskan data peribadi.
            </p>
          </div>
        </div>

        {dbError && (
          <div className="p-3.5 rounded-2xl bg-[#F7ECE0] dark:bg-[#3D3025] border border-amber-200 dark:border-amber-800 text-xs text-[#8A522B] dark:text-amber-200 space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Status Pangkalan Data: {dbError.code}</span>
            </div>
            <p>{dbError.message}</p>
            <button
              type="button"
              onClick={() => reloadFromPhase1DB()}
              className="px-3 py-1.5 rounded-xl bg-[#CB8654] text-white font-semibold"
            >
              Semak Semula Pangkalan Data
            </button>
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#4B5563] dark:text-[#D1D5DB] mb-1.5">
              13 Negeri &amp; 3 Wilayah Persekutuan Malaysia
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
              {allStates.map((st) => {
                const selected = pickedState === st.id;
                const grp = resolveSchoolGroup(st.id, settings.academicYear);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setPickedState(st.id)}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      selected
                        ? 'bg-[#B65148] text-white border-[#B65148] shadow-sm'
                        : 'bg-[#F4F5F7] dark:bg-[#272A32]/85 border-[#E5E7EB] dark:border-[#2E323C] hover:border-[#B65148]'
                    }`}
                  >
                    <p className="text-xs font-bold truncate">{st.shortName}</p>
                    <p
                      className={`text-[10px] mt-0.5 ${
                        selected ? 'text-blue-100' : 'text-[#6E727A] dark:text-[#9BA1AE]'
                      }`}
                    >
                      {grp === 'UNVERIFIED' ? 'UNVERIFIED' : `Kumpulan ${grp}`}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4B5563] dark:text-[#D1D5DB] mb-1.5">
              Jenis Institusi / Kegunaan
            </label>
            <select
              value={pickedInstitution}
              onChange={(e) => setPickedInstitution(e.target.value as InstitutionType)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold border border-[#E5E7EB] dark:border-[#2E323C]"
            >
              <option value="KPM_SCHOOL">Sekolah KPM (Aktifkan Takwim KPM Kumpulan A/B)</option>
              <option value="NON_KPM_INSTITUTION">Institusi Bukan-KPM (IPTA/Swasta — Tiada paksaan Takwim KPM)</option>
              <option value="GENERAL_PUBLIC">Umum / Pekerja Sahaja</option>
            </select>
          </div>
        </div>

        {pickedState && (
          <div className="p-3 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32]/90 border border-blue-100 dark:border-[#2E323C]/50 flex items-center gap-2 text-xs text-blue-800 dark:text-blue-200">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              Pengelasan {settings.academicYear}:{' '}
              <strong>
                {previewGroup === 'UNVERIFIED'
                  ? 'Belum Disahkan (UNVERIFIED)'
                  : `Kumpulan ${previewGroup}`}
              </strong>
            </span>
          </div>
        )}

        <button
          type="button"
          disabled={!pickedState || saving || Boolean(dbError)}
          onClick={handleConfirm}
          className="w-full py-3 rounded-2xl bg-[#B65148] disabled:opacity-40 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-[#A1453D] transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          {saving ? 'Menyimpan...' : 'Sahkan Negeri & Teruskan'}
        </button>
      </div>
    </div>
  );
};
```

---
### FILE: `src/modules/malaysia-state/dbConfig.ts`
```ts
export const ALC_IDB_NAME = 'AcademicLifeCalendarMY_DB';
export const ALC_IDB_VERSION = 2;

// Store sedia ada daripada Phase 1 (dikekalkan sepenuhnya)
export const ALC_STORE_APP_STATE = 'appState';
export const ALC_APP_STATE_KEY = 'alc_state_v1';

// Store baharu untuk tetapan negeri Modul 2.1
export const ALC_STORE_USER_STATE_SETTINGS = 'user_state_settings';
export const ALC_USER_STATE_KEY = 'primary_state_config';

export function runSafeSchemaMigration(db: IDBDatabase): void {
  if (!db.objectStoreNames.contains(ALC_STORE_APP_STATE)) {
    db.createObjectStore(ALC_STORE_APP_STATE);
  }
  if (!db.objectStoreNames.contains(ALC_STORE_USER_STATE_SETTINGS)) {
    db.createObjectStore(ALC_STORE_USER_STATE_SETTINGS, { keyPath: 'id' });
  }
}

export function openPhase1Database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB tidak disokong oleh pelayar ini.'));
      return;
    }

    const req = window.indexedDB.open(ALC_IDB_NAME, ALC_IDB_VERSION);
    req.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      runSafeSchemaMigration(db);
    };
    req.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };
    req.onerror = () => {
      reject(req.error ?? new Error('Gagal membuka AcademicLifeCalendarMY_DB.'));
    };
  });
}
```

---
### FILE: `src/modules/malaysia-state/stateStorage.ts`
```ts
import {
  ALC_IDB_NAME,
  ALC_IDB_VERSION,
  ALC_STORE_USER_STATE_SETTINGS,
  ALC_USER_STATE_KEY,
  runSafeSchemaMigration,
} from './dbConfig';
import type { StateStorageResult, UserStateSettings } from './types';

export const UNCONFIRMED_STATE_SETTINGS: UserStateSettings = {
  id: ALC_USER_STATE_KEY,
  stateCode: null,
  academicYear: 2027,
  institutionType: 'KPM_SCHOOL',
  isConfirmed: false,
  confirmedAt: null,
  updatedAt: new Date().toISOString(),
};

export async function checkPhase1DatabaseExists(): Promise<boolean | 'UNKNOWN'> {
  if (typeof window === 'undefined' || !window.indexedDB) return false;

  if (typeof window.indexedDB.databases === 'function') {
    try {
      const dbs = await window.indexedDB.databases();
      return dbs.some((d) => d.name === ALC_IDB_NAME);
    } catch {
      return 'UNKNOWN';
    }
  }
  return 'UNKNOWN';
}

async function openExistingPhase1DB(): Promise<StateStorageResult<IDBDatabase>> {
  if (typeof window === 'undefined' || !window.indexedDB) {
    return {
      ok: false,
      data: null,
      errorCode: 'INDEXEDDB_UNAVAILABLE',
      message: 'Pelayar tidak menyokong IndexedDB.',
    };
  }

  const exists = await checkPhase1DatabaseExists();
  if (exists === false) {
    return {
      ok: false,
      data: null,
      errorCode: 'PHASE1_DB_NOT_FOUND',
      message: `Pangkalan data Phase 1 (${ALC_IDB_NAME}) tidak ditemui. Tiada pangkalan data baharu dicipta secara automatik.`,
    };
  }

  return new Promise((resolve) => {
    let abortedMissingDb = false;
    const req = window.indexedDB.open(ALC_IDB_NAME, ALC_IDB_VERSION);

    req.onupgradeneeded = (event) => {
      const openReq = event.target as IDBOpenDBRequest;
      const db = openReq.result;

      if (event.oldVersion === 0) {
        abortedMissingDb = true;
        openReq.transaction?.abort();
        return;
      }

      runSafeSchemaMigration(db);
    };

    req.onsuccess = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(ALC_STORE_USER_STATE_SETTINGS)) {
        db.close();
        resolve({
          ok: false,
          data: null,
          errorCode: 'MIGRATION_FAILED',
          message: `Object store '${ALC_STORE_USER_STATE_SETTINGS}' gagal disediakan dalam ${ALC_IDB_NAME}.`,
        });
        return;
      }
      resolve({ ok: true, data: db });
    };

    req.onerror = () => {
      if (abortedMissingDb) {
        resolve({
          ok: false,
          data: null,
          errorCode: 'PHASE1_DB_NOT_FOUND',
          message: `Pangkalan data Phase 1 (${ALC_IDB_NAME}) tidak ditemui. Tiada pangkalan data baharu dicipta secara automatik.`,
        });
        return;
      }
      resolve({
        ok: false,
        data: null,
        errorCode: 'MIGRATION_FAILED',
        message: req.error?.message || `Gagal membuka ${ALC_IDB_NAME}.`,
      });
    };
  });
}

export async function loadUserStateSettings(): Promise<StateStorageResult<UserStateSettings>> {
  const openRes = await openExistingPhase1DB();
  if (!openRes.ok || !openRes.data) {
    return {
      ok: false,
      data: null,
      errorCode: openRes.errorCode,
      message: openRes.message,
    };
  }

  const db = openRes.data;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(ALC_STORE_USER_STATE_SETTINGS, 'readonly');
      const store = tx.objectStore(ALC_STORE_USER_STATE_SETTINGS);
      const getReq = store.get(ALC_USER_STATE_KEY);

      getReq.onsuccess = () => {
        db.close();
        resolve({
          ok: true,
          data: (getReq.result as UserStateSettings | undefined) ?? null,
        });
      };

      getReq.onerror = () => {
        db.close();
        resolve({
          ok: false,
          data: null,
          errorCode: 'READ_FAILED',
          message: getReq.error?.message || 'Gagal membaca tetapan negeri.',
        });
      };
    } catch (err) {
      db.close();
      resolve({
        ok: false,
        data: null,
        errorCode: 'READ_FAILED',
        message: err instanceof Error ? err.message : 'Ralat transaksi bacaan.',
      });
    }
  });
}

export async function saveUserStateSettings(
  settings: UserStateSettings
): Promise<StateStorageResult<UserStateSettings>> {
  const openRes = await openExistingPhase1DB();
  if (!openRes.ok || !openRes.data) {
    return {
      ok: false,
      data: null,
      errorCode: openRes.errorCode,
      message: openRes.message,
    };
  }

  const db = openRes.data;
  const payload: UserStateSettings = {
    ...settings,
    id: ALC_USER_STATE_KEY,
    updatedAt: new Date().toISOString(),
  };

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(ALC_STORE_USER_STATE_SETTINGS, 'readwrite');
      const store = tx.objectStore(ALC_STORE_USER_STATE_SETTINGS);
      store.put(payload);

      tx.oncomplete = () => {
        db.close();
        resolve({ ok: true, data: payload });
      };

      tx.onerror = () => {
        db.close();
        resolve({
          ok: false,
          data: null,
          errorCode: 'WRITE_FAILED',
          message: tx.error?.message || 'Gagal menyimpan tetapan negeri.',
        });
      };
    } catch (err) {
      db.close();
      resolve({
        ok: false,
        data: null,
        errorCode: 'WRITE_FAILED',
        message: err instanceof Error ? err.message : 'Ralat transaksi simpanan.',
      });
    }
  });
}
```

---
### FILE: `src/modules/malaysia-state/statesData.ts`
```ts
import type {
  MalaysiaStateCode,
  MalaysiaStateRecord,
  SchoolGroup,
  YearlyStateRule,
} from './types';

const RULE_2027_A: YearlyStateRule = {
  schoolGroup: 'A',
  weekendDays: [5, 6],
  verificationStatus: 'VERIFIED',
  source: 'Kalendar Akademik KPM 2027 (Lampiran A)',
  sourceUrl: 'https://www.moe.gov.my/',
};

const RULE_2027_B: YearlyStateRule = {
  schoolGroup: 'B',
  weekendDays: [0, 6],
  verificationStatus: 'VERIFIED',
  source: 'Kalendar Akademik KPM 2027 (Lampiran B)',
  sourceUrl: 'https://www.moe.gov.my/',
};

const RULE_2026_A: YearlyStateRule = {
  schoolGroup: 'A',
  weekendDays: [5, 6],
  verificationStatus: 'VERIFIED',
  source: 'Takwim & Kalendar Rasmi Malaysia 2026',
  sourceUrl: 'https://www.moe.gov.my/',
};

const RULE_2026_B: YearlyStateRule = {
  schoolGroup: 'B',
  weekendDays: [0, 6],
  verificationStatus: 'VERIFIED',
  source: 'Takwim & Kalendar Rasmi Malaysia 2026',
  sourceUrl: 'https://www.moe.gov.my/',
};

const GROUP_A_RULES = { 2026: RULE_2026_A, 2027: RULE_2027_A };
const GROUP_B_RULES = { 2026: RULE_2026_B, 2027: RULE_2027_B };

export const MALAYSIA_STATES_DATA: MalaysiaStateRecord[] = [
  { id: 'JHR', name: 'Johor', shortName: 'Johor', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.johor.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'KDH', name: 'Kedah', shortName: 'Kedah', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.kedah.gov.my/', verifiedRulesByYear: GROUP_A_RULES },
  { id: 'KTN', name: 'Kelantan', shortName: 'Kelantan', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.kelantan.gov.my/', verifiedRulesByYear: GROUP_A_RULES },
  { id: 'MLK', name: 'Melaka', shortName: 'Melaka', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.melaka.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'NSN', name: 'Negeri Sembilan', shortName: 'N. Sembilan', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.ns.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PHG', name: 'Pahang', shortName: 'Pahang', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.pahang.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PRK', name: 'Perak', shortName: 'Perak', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.perak.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PLS', name: 'Perlis', shortName: 'Perlis', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.perlis.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PNG', name: 'Pulau Pinang', shortName: 'P. Pinang', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.penang.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'SBH', name: 'Sabah', shortName: 'Sabah', region: 'Sabah & Labuan', isFederalTerritory: false, officialPortalUrl: 'https://www.sabah.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'SWK', name: 'Sarawak', shortName: 'Sarawak', region: 'Sarawak', isFederalTerritory: false, officialPortalUrl: 'https://www.sarawak.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'SGR', name: 'Selangor', shortName: 'Selangor', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.selangor.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'TRG', name: 'Terengganu', shortName: 'Terengganu', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.terengganu.gov.my/', verifiedRulesByYear: GROUP_A_RULES },
  { id: 'KUL', name: 'WP Kuala Lumpur', shortName: 'WP Kuala Lumpur', region: 'Semenanjung', isFederalTerritory: true, officialPortalUrl: 'https://www.jwp.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'LBN', name: 'WP Labuan', shortName: 'WP Labuan', region: 'Sabah & Labuan', isFederalTerritory: true, officialPortalUrl: 'https://www.pl.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PJY', name: 'WP Putrajaya', shortName: 'WP Putrajaya', region: 'Semenanjung', isFederalTerritory: true, officialPortalUrl: 'https://www.ppj.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
];

export const STATE_RECORD_MAP: Record<MalaysiaStateCode, MalaysiaStateRecord> =
  MALAYSIA_STATES_DATA.reduce((acc, st) => {
    acc[st.id] = st;
    return acc;
  }, {} as Record<MalaysiaStateCode, MalaysiaStateRecord>);

export function getVerifiedYearlyRule(
  stateCode: MalaysiaStateCode | null,
  year: number
): YearlyStateRule | null {
  if (!stateCode) return null;
  const record = STATE_RECORD_MAP[stateCode];
  if (!record) return null;
  return record.verifiedRulesByYear[year] ?? null;
}

export function resolveSchoolGroup(
  stateCode: MalaysiaStateCode | null,
  year: number
): SchoolGroup | 'UNVERIFIED' {
  const rule = getVerifiedYearlyRule(stateCode, year);
  return rule ? rule.schoolGroup : 'UNVERIFIED';
}

export function resolveWeekendDays(
  stateCode: MalaysiaStateCode | null,
  year: number
): [number, number] | 'UNVERIFIED' {
  const rule = getVerifiedYearlyRule(stateCode, year);
  return rule ? rule.weekendDays : 'UNVERIFIED';
}

export function formatWeekendLabel(weekendDays: [number, number] | 'UNVERIFIED'): string {
  if (weekendDays === 'UNVERIFIED') return 'Hujung Minggu: UNVERIFIED';
  return weekendDays.includes(5) ? 'Jumaat – Sabtu' : 'Sabtu – Ahad';
}
```

---
### FILE: `src/modules/malaysia-state/types.ts`
```ts
export type MalaysiaStateCode =
  | 'JHR' | 'KDH' | 'KTN' | 'MLK' | 'NSN' | 'PHG' | 'PRK' | 'PLS'
  | 'PNG' | 'SBH' | 'SWK' | 'SGR' | 'TRG' | 'KUL' | 'LBN' | 'PJY';

export type SchoolGroup = 'A' | 'B';
export type InstitutionType = 'KPM_SCHOOL' | 'NON_KPM_INSTITUTION' | 'GENERAL_PUBLIC';

export interface YearlyStateRule {
  schoolGroup: SchoolGroup;
  /** 0 = Ahad, 5 = Jumaat, 6 = Sabtu */
  weekendDays: [number, number];
  verificationStatus: 'VERIFIED';
  source: string;
  sourceUrl: string;
}

export interface MalaysiaStateRecord {
  id: MalaysiaStateCode;
  name: string;
  shortName: string;
  region: 'Semenanjung' | 'Sabah & Labuan' | 'Sarawak';
  isFederalTerritory: boolean;
  officialPortalUrl: string;
  verifiedRulesByYear: Record<number, YearlyStateRule>;
}

export interface UserStateSettings {
  id: 'primary_state_config';
  stateCode: MalaysiaStateCode | null;
  academicYear: number;
  institutionType: InstitutionType;
  isConfirmed: boolean;
  confirmedAt: string | null;
  updatedAt: string;
}

export type StateStorageErrorCode =
  | 'INDEXEDDB_UNAVAILABLE'
  | 'PHASE1_DB_NOT_FOUND'
  | 'MIGRATION_FAILED'
  | 'READ_FAILED'
  | 'WRITE_FAILED';

export interface StateStorageResult<T> {
  ok: boolean;
  data: T | null;
  errorCode?: StateStorageErrorCode;
  message?: string;
}
```

---
### FILE: `src/modules/pwa/PwaStatusBanner.tsx`
```tsx
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { WifiOff, Wifi } from 'lucide-react';

export const PwaStatusBanner: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [showRestored, setShowRestored] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    const handleOffline = () => {
      setIsOnline(false);
      setShowRestored(false);
    };

    const handleOnline = () => {
      setIsOnline(true);
      setShowRestored(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setShowRestored(false), 3200);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      window.clearTimeout(timer);
    };
  }, []);

  if (typeof document === 'undefined' || (isOnline && !showRestored)) {
    return null;
  }

  return createPortal(
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[9990] pointer-events-none px-4 w-full max-w-sm">
      <div
        className={
          'px-3.5 py-2 rounded-full shadow-lg border text-xs font-semibold flex items-center justify-center gap-2 backdrop-blur-md ' +
          (!isOnline
            ? 'bg-[#1E2026]/95 text-white border-slate-700'
            : 'bg-[#7E8E64]/95 text-white border-[#9BAA7D]')
        }
      >
        {!isOnline ? (
          <>
            <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Mod Luar Talian Aktif • Data &amp; takwim tersedia</span>
          </>
        ) : (
          <>
            <Wifi className="w-3.5 h-3.5 shrink-0" />
            <span>Sambungan internet dipulihkan</span>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

```

---
### FILE: `src/modules/pwa/registerPwa.ts`
```ts
export function registerPwaServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

  const cacheLoadedAssets = (sw: ServiceWorker | null) => {
    if (!sw) return;
    const urls = new Set<string>(['/', '/index.html', '/manifest.webmanifest']);
    document.querySelectorAll('script[src], link[rel="stylesheet"][href]').forEach((el) => {
      const raw = el.getAttribute('src') || el.getAttribute('href');
      if (!raw) return;
      try {
        const parsed = new URL(raw, window.location.origin);
        if (parsed.origin === window.location.origin) {
          urls.add(parsed.pathname + parsed.search);
        }
      } catch {
        // Abaikan URL tidak sah
      }
    });
    sw.postMessage({ type: 'CACHE_URLS', urls: Array.from(urls) });
  };

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => {
        if (reg.active) {
          cacheLoadedAssets(reg.active);
        }
        reg.addEventListener('updatefound', () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'activated') {
              cacheLoadedAssets(reg.active);
            }
          });
        });
      })
      .catch(() => {
        // Senyap pada persekitaran dev/pratinjau yang menyekat SW
      });
  });
}

```

---
### FILE: `src/modules/terra-ui/TerraAmbientBackdrop.tsx`
```tsx
import React from 'react';

export const TerraAmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      <div
        className="absolute inset-0 terra-grid-bg opacity-80"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 10%, #000 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 65% at 50% 10%, #000 25%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-44 right-0 w-[460px] h-[460px] rounded-full blur-3xl opacity-65"
        style={{
          background: 'radial-gradient(circle, var(--terra-glow) 0%, transparent 70%)',
        }}
      />
      <svg
        className="hidden lg:block absolute -top-24 right-10 w-[380px] h-[380px] opacity-25"
        viewBox="0 0 380 380"
        fill="none"
      >
        <circle cx="190" cy="190" r="160" stroke="var(--terra-accent)" strokeWidth="0.75" strokeDasharray="3 7" />
        <circle cx="190" cy="190" r="112" stroke="var(--terra-primary)" strokeWidth="0.6" strokeOpacity="0.5" />
        <circle cx="350" cy="190" r="3" fill="var(--terra-primary)" />
      </svg>
    </div>
  );
};

```

---
### FILE: `src/modules/terra-ui/TerraDashboardHero.tsx`
```tsx
import React from 'react';
import { CalendarDays, Compass, MapPin, Plane, Sparkles } from 'lucide-react';
import { TerraDigitalClock } from './TerraDigitalClock';
import { TerraTelemetryBadge } from './TerraTelemetryBadge';
import { TerraThemeToggle } from './TerraThemeToggle';

interface TerraDashboardHeroProps {
  stateName?: string;
  groupLabel?: string;
  year?: number;
  darkMode: boolean;
  onToggleDark: () => void;
  onNavigate?: (tabId: string) => void;
}

export const TerraDashboardHero: React.FC<TerraDashboardHeroProps> = ({
  stateName = 'Malaysia',
  groupLabel,
  year = 2027,
  darkMode,
  onToggleDark,
  onNavigate,
}) => {
  return (
    <section
      className="relative overflow-hidden rounded-3xl p-5 sm:p-6 border terra-animate-in"
      style={{
        backgroundColor: 'var(--terra-surface)',
        borderColor: 'var(--terra-border)',
        boxShadow: 'var(--terra-shadow-sm)',
      }}
    >
      {/* Jalur aksen TERRA nipis di bahagian atas kad */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'var(--terra-grad-primary)' }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <TerraTelemetryBadge label="LIVE OVERVIEW" pulse tone="primary" />
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border"
              style={{
                backgroundColor: 'var(--terra-surface-2)',
                borderColor: 'var(--terra-border)',
                color: 'var(--terra-text)',
              }}
            >
              <MapPin className="w-3 h-3" style={{ color: 'var(--terra-primary)' }} />
              <span>{stateName}</span>
              {groupLabel && (
                <span style={{ color: 'var(--terra-muted)' }}>• Kumpulan {groupLabel}</span>
              )}
            </span>
            <span
              className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[11px] font-bold border terra-tabular"
              style={{
                backgroundColor: 'var(--terra-accent-soft)',
                borderColor: 'var(--terra-border)',
                color: 'var(--terra-accent)',
              }}
            >
              SESI {year}
            </span>
          </div>

          <div>
            <h1
              className="text-2xl sm:text-[1.75rem] font-bold tracking-tight"
              style={{ color: 'var(--terra-text)' }}
            >
              Academic &amp; Life Calendar
            </h1>
            <p
              className="text-xs sm:text-sm mt-1 flex items-center gap-1.5"
              style={{ color: 'var(--terra-muted)' }}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--terra-accent)' }} />
              <span className="italic">Where Time Meets Design.</span>
              <span className="hidden sm:inline opacity-70">• TERRA Edition</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('calendar')}
                  className="terra-btn-primary px-3.5 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Kalendar Utama</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('academic')}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--terra-surface-2)',
                    borderColor: 'var(--terra-border)',
                    color: 'var(--terra-text)',
                  }}
                >
                  <Compass className="w-3.5 h-3.5" style={{ color: 'var(--terra-accent)' }} />
                  <span>Takwim KPM</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('vacations')}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--terra-surface-2)',
                    borderColor: 'var(--terra-border)',
                    color: 'var(--terra-text)',
                  }}
                >
                  <Plane className="w-3.5 h-3.5" style={{ color: 'var(--terra-primary)' }} />
                  <span>Percutian &amp; Bajet</span>
                </button>
              </>
            )}
            <TerraThemeToggle darkMode={darkMode} onToggle={onToggleDark} />
          </div>
        </div>

        <div className="shrink-0">
          <TerraDigitalClock displayYear={year} />
        </div>
      </div>
    </section>
  );
};

```

---
### FILE: `src/modules/terra-ui/TerraDigitalClock.tsx`
```tsx
import React, { useEffect, useState } from 'react';

const HARI_MY = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
const BULAN_MY = [
  'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
  'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember',
];

interface TerraDigitalClockProps {
  compact?: boolean;
  displayYear?: number;
}

export const TerraDigitalClock: React.FC<TerraDigitalClockProps> = ({
  compact = false,
  displayYear = 2027,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  const dashOffset = 100 - (now.getSeconds() / 60) * 100;
  const dateLabel = `${HARI_MY[now.getDay()]}, ${now.getDate()} ${BULAN_MY[now.getMonth()]} ${displayYear}`;

  if (compact) {
    return (
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border"
        style={{
          backgroundColor: 'var(--terra-surface)',
          borderColor: 'var(--terra-border)',
          color: 'var(--terra-text)',
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: 'var(--terra-primary)' }}
        />
        <span className="terra-digital-font font-bold">
          {hh}:{mm}<span className="opacity-55">:{ss}</span>
        </span>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl px-4 py-3.5 border min-w-[225px]"
      style={{
        backgroundColor: 'var(--terra-surface-2)',
        borderColor: 'var(--terra-border)',
      }}
    >
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <span
          className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase flex items-center gap-1.5"
          style={{ color: 'var(--terra-muted)' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: 'var(--terra-primary)' }}
          />
          MYT • UTC+8
        </span>
        <svg className="w-4 h-4 -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="15.5"
            fill="none"
            stroke="var(--terra-border-strong)"
            strokeWidth="3"
          />
          <circle
            cx="18"
            cy="18"
            r="15.5"
            fill="none"
            stroke="var(--terra-primary)"
            strokeWidth="3"
            strokeDasharray="100"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex items-baseline gap-1" style={{ color: 'var(--terra-text)' }}>
        <span className="terra-digital-font text-3xl leading-none font-bold tracking-tight">
          {hh}
          <span className="opacity-45 mx-0.5">:</span>
          {mm}
        </span>
        <span
          className="terra-digital-font text-sm font-bold ml-0.5"
          style={{ color: 'var(--terra-primary)' }}
        >
          :{ss}
        </span>
      </div>

      <p className="text-[11px] font-medium mt-1.5" style={{ color: 'var(--terra-muted)' }}>
        {dateLabel}
      </p>
    </div>
  );
};

```

---
### FILE: `src/modules/terra-ui/TerraPrimitives.tsx`
```tsx
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface TerraCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  padded?: 'none' | 'sm' | 'md' | 'lg';
}

export const TerraCard: React.FC<TerraCardProps> = ({
  interactive = false,
  padded = 'md',
  className = '',
  children,
  ...rest
}) => {
  const padMap = { none: '', sm: 'p-3.5', md: 'p-4 sm:p-5', lg: 'p-5 sm:p-6' };
  return (
    <div
      className={`terra-card ${interactive ? 'terra-card-lift cursor-pointer' : ''} ${padMap[padded]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

interface TerraButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
}

export const TerraButton: React.FC<TerraButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const sizeCls = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs sm:text-sm';
  const variantCls =
    variant === 'primary'
      ? 'terra-btn-primary font-bold'
      : variant === 'danger'
      ? 'bg-[#B65148]/12 text-[#B65148] dark:text-[#DF9B80] border border-[#DF9B80]/50 hover:bg-[#B65148]/20 font-semibold'
      : variant === 'ghost'
      ? 'hover:bg-black/5 dark:hover:bg-white/5 font-semibold'
      : 'border font-semibold';

  const style: React.CSSProperties | undefined =
    variant === 'secondary'
      ? {
          backgroundColor: 'var(--terra-surface-2)',
          borderColor: 'var(--terra-border)',
          color: 'var(--terra-text)',
        }
      : undefined;

  return (
    <button
      type={rest.type ?? 'button'}
      style={style}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${sizeCls} ${variantCls} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

interface TerraSectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const TerraSectionHeader: React.FC<TerraSectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  action,
}) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
    <div className="space-y-1">
      {eyebrow && <span className="terra-telemetry">{eyebrow}</span>}
      <h2 className="text-lg sm:text-xl font-bold tracking-tight" style={{ color: 'var(--terra-text)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs sm:text-sm" style={{ color: 'var(--terra-muted)' }}>
          {subtitle}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

interface TerraEmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const TerraEmptyState: React.FC<TerraEmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => (
  <TerraCard padded="lg" className="text-center flex flex-col items-center justify-center gap-2.5">
    {icon && (
      <div
        className="w-11 h-11 rounded-2xl flex items-center justify-center"
        style={{ backgroundColor: 'var(--terra-surface-2)', color: 'var(--terra-primary)' }}
      >
        {icon}
      </div>
    )}
    <h3 className="text-sm font-bold" style={{ color: 'var(--terra-text)' }}>
      {title}
    </h3>
    <p className="text-xs max-w-sm" style={{ color: 'var(--terra-muted)' }}>
      {description}
    </p>
    {action && <div className="pt-1">{action}</div>}
  </TerraCard>
);

interface TerraModalShellProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const TerraModalShell: React.FC<TerraModalShellProps> = ({
  open,
  title,
  subtitle,
  onClose,
  maxWidthClass = 'max-w-lg',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`terra-card terra-modal-in w-full ${maxWidthClass} max-h-[88vh] overflow-y-auto p-5 sm:p-6`}
      >
        <div
          className="flex items-start justify-between gap-3 pb-3.5 mb-4 border-b"
          style={{ borderColor: 'var(--terra-border)' }}
        >
          <div>
            <h3 className="text-base font-bold" style={{ color: 'var(--terra-text)' }}>
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs mt-0.5" style={{ color: 'var(--terra-muted)' }}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer shrink-0"
            style={{
              backgroundColor: 'var(--terra-surface-2)',
              borderColor: 'var(--terra-border)',
              color: 'var(--terra-muted)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

```

---
### FILE: `src/modules/terra-ui/TerraTelemetryBadge.tsx`
```tsx
import React from 'react';

interface TerraTelemetryBadgeProps {
  label: string;
  pulse?: boolean;
  tone?: 'primary' | 'accent' | 'success' | 'light';
}

export const TerraTelemetryBadge: React.FC<TerraTelemetryBadgeProps> = ({
  label,
  pulse = false,
  tone = 'primary',
}) => {
  const styles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--terra-primary-soft)',
      color: 'var(--terra-primary)',
      borderColor: 'var(--terra-border)',
    },
    accent: {
      backgroundColor: 'var(--terra-accent-soft)',
      color: 'var(--terra-accent)',
      borderColor: 'var(--terra-border)',
    },
    success: {
      backgroundColor: 'var(--terra-success-soft)',
      color: 'var(--terra-success)',
      borderColor: 'var(--terra-border)',
    },
    light: {
      backgroundColor: 'rgba(255, 252, 246, 0.14)',
      color: '#FFFCF6',
      borderColor: 'rgba(255, 252, 246, 0.28)',
    },
  };

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold tracking-[0.13em] uppercase border"
      style={styles[tone]}
    >
      <span
        className={'w-1.5 h-1.5 rounded-full ' + (pulse ? '' : '')}
        style={{
          backgroundColor:
            tone === 'light'
              ? '#DF9B80'
              : tone === 'success'
              ? 'var(--terra-success)'
              : tone === 'accent'
              ? 'var(--terra-accent)'
              : 'var(--terra-primary)',
        }}
      />
      <span>{label}</span>
    </span>
  );
};

```

---
### FILE: `src/modules/terra-ui/TerraThemeToggle.tsx`
```tsx
import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface TerraThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
  variant?: 'default' | 'hero';
}

export const TerraThemeToggle: React.FC<TerraThemeToggleProps> = ({
  darkMode,
  onToggle,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={darkMode ? 'Tukar ke Light Mode' : 'Tukar ke Night Mode'}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer"
      style={{
        backgroundColor: 'var(--terra-surface-2)',
        borderColor: 'var(--terra-border)',
        color: 'var(--terra-text)',
      }}
    >
      <span
        className="w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300"
        style={{
          background: 'var(--terra-grad-primary)',
          color: '#FFFFFF',
          transform: darkMode ? 'rotate(180deg)' : 'rotate(0deg)',
        }}
      >
        {darkMode ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
      </span>
      <span>{darkMode ? 'Night Mode' : 'Light Mode'}</span>
    </button>
  );
};

```

---
### FILE: `src/modules/terra-ui/index.ts`
```ts
export { TerraAmbientBackdrop } from './TerraAmbientBackdrop';
export { TerraDigitalClock } from './TerraDigitalClock';
export { TerraDashboardHero } from './TerraDashboardHero';
export { TerraThemeToggle } from './TerraThemeToggle';
export { TerraTelemetryBadge } from './TerraTelemetryBadge';
export {
  TerraCard,
  TerraButton,
  TerraSectionHeader,
  TerraEmptyState,
  TerraModalShell,
} from './TerraPrimitives';

```

---
### FILE: `src/styles/terra-theme.css`
```css
/* ============================================================================
   TERRA DESIGN SYSTEM — CENTRALIZED TOKENS & MOTION PRESETS
   Light Mode: White-to-Gray Apple Canvas + Warm TERRA Accents
   Night Mode: Clean Deep Charcoal Canvas + Crisp Contrast + Warm TERRA Accents
   ============================================================================ */

:root {
  color-scheme: light;

  --terra-brick: #B65148;
  --terra-coral: #DF9B80;
  --terra-terracotta: #CB8654;
  --terra-olive: #7E8E64;
  --terra-sand: #E8DFCD;

  --terra-bg: #F4F5F7;
  --terra-bg-gradient: linear-gradient(180deg, #FFFFFF 0%, #F5F6F8 52%, #ECEEF1 100%);
  --terra-surface: #FFFFFF;
  --terra-surface-2: #F2F3F6;
  --terra-surface-glass: rgba(255, 255, 255, 0.86);
  --terra-primary: #B65148;
  --terra-primary-soft: rgba(182, 81, 72, 0.10);
  --terra-accent: #CB8654;
  --terra-accent-soft: rgba(203, 134, 84, 0.12);
  --terra-success: #7E8E64;
  --terra-success-soft: rgba(126, 142, 100, 0.13);
  --terra-text: #1D1D1F;
  --terra-text-secondary: #4B4F56;
  --terra-muted: #6E727A;
  --terra-border: #E5E7EB;
  --terra-border-strong: #D1D5DB;
  --terra-grid: rgba(29, 29, 31, 0.035);
  --terra-glow: rgba(203, 134, 84, 0.15);
  --terra-grad-primary: linear-gradient(135deg, #B65148 0%, #CB8654 100%);

  --terra-radius-sm: 0.75rem;
  --terra-radius-md: 1rem;
  --terra-radius-lg: 1.5rem;
  --terra-shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.04), 0 4px 12px -4px rgba(15, 23, 42, 0.05);
  --terra-shadow-md: 0 12px 28px -10px rgba(15, 23, 42, 0.10), 0 2px 6px rgba(15, 23, 42, 0.04);
  --terra-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --terra-dur-fast: 160ms;
  --terra-dur-base: 220ms;
}

:root.dark,
.dark {
  color-scheme: dark;

  --terra-bg: #101114;
  --terra-bg-gradient: linear-gradient(180deg, #101114 0%, #16181D 55%, #1B1E24 100%);
  --terra-surface: #1E2026;
  --terra-surface-2: #272A32;
  --terra-surface-glass: rgba(24, 26, 31, 0.86);
  --terra-primary: #DF9B80;
  --terra-primary-soft: rgba(223, 155, 128, 0.15);
  --terra-accent: #CB8654;
  --terra-accent-soft: rgba(203, 134, 84, 0.16);
  --terra-success: #9BAA7D;
  --terra-success-soft: rgba(155, 170, 125, 0.16);
  --terra-text: #F4F5F7;
  --terra-text-secondary: #D1D5DB;
  --terra-muted: #9BA1AE;
  --terra-border: #2E323C;
  --terra-border-strong: #3E4451;
  --terra-grid: rgba(244, 245, 247, 0.032);
  --terra-glow: rgba(223, 155, 128, 0.14);
  --terra-grad-primary: linear-gradient(135deg, #B65148 0%, #CB8654 58%, #DF9B80 100%);
  --terra-shadow-sm: 0 2px 10px -2px rgba(0, 0, 0, 0.34);
  --terra-shadow-md: 0 14px 30px -10px rgba(0, 0, 0, 0.48);
}

html,
body {
  min-height: 100%;
  background: var(--terra-bg-gradient);
  background-attachment: fixed;
  color: var(--terra-text);
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-tap-highlight-color: transparent;
  overflow-x: hidden;
  transition: background-color var(--terra-dur-base) ease, color var(--terra-dur-base) ease;
}

.terra-shell {
  min-height: 100vh;
  background: var(--terra-bg-gradient);
  color: var(--terra-text);
  position: relative;
}

.terra-glass {
  background-color: var(--terra-surface-glass);
  backdrop-filter: blur(16px) saturate(155%);
  -webkit-backdrop-filter: blur(16px) saturate(155%);
  border-color: var(--terra-border);
}

.terra-card {
  background-color: var(--terra-surface);
  border: 1px solid var(--terra-border);
  border-radius: var(--terra-radius-lg);
  box-shadow: var(--terra-shadow-sm);
  transition: transform var(--terra-dur-base) var(--terra-ease),
              box-shadow var(--terra-dur-base) var(--terra-ease),
              border-color var(--terra-dur-fast) ease;
}

.terra-card-lift:hover {
  transform: translateY(-2px);
  box-shadow: var(--terra-shadow-md);
  border-color: var(--terra-border-strong);
}

.terra-btn-primary {
  background: var(--terra-grad-primary);
  color: #FFFFFF;
  box-shadow: 0 6px 18px -6px rgba(182, 81, 72, 0.52);
  transition: transform var(--terra-dur-fast) var(--terra-ease),
              opacity var(--terra-dur-fast) ease;
}

.terra-btn-primary:hover:not(:disabled) {
  opacity: 0.94;
}

.terra-btn-primary:active:not(:disabled) {
  transform: scale(0.975);
}

.terra-tabular {
  font-variant-numeric: tabular-nums;
}

.terra-digital-font {
  font-family: 'SF Mono', ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.025em;
}

.terra-telemetry {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.22rem 0.65rem;
  border-radius: 9999px;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background-color: var(--terra-primary-soft);
  color: var(--terra-primary);
  border: 1px solid var(--terra-border);
}

.terra-grid-bg {
  background-image:
    linear-gradient(to right, var(--terra-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--terra-grid) 1px, transparent 1px);
  background-size: 28px 28px;
}

.terra-shell button {
  transition: transform var(--terra-dur-fast) var(--terra-ease),
              background-color var(--terra-dur-fast) ease,
              border-color var(--terra-dur-fast) ease,
              color var(--terra-dur-fast) ease,
              opacity var(--terra-dur-fast) ease;
}

.terra-shell button:active:not(:disabled) {
  transform: scale(0.98);
}

.terra-shell input:not([type="checkbox"]):not([type="radio"]),
.terra-shell select,
.terra-shell textarea {
  background-color: var(--terra-surface-2);
  color: var(--terra-text);
  border-color: var(--terra-border);
  transition: border-color var(--terra-dur-fast) ease, box-shadow var(--terra-dur-fast) ease;
}

.terra-shell input:focus,
.terra-shell select:focus,
.terra-shell textarea:focus {
  outline: none;
  border-color: var(--terra-primary);
  box-shadow: 0 0 0 3px var(--terra-glow);
}

@keyframes terraFadeSlide {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes terraModalIn {
  from { opacity: 0; transform: scale(0.97) translateY(6px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.terra-animate-in {
  animation: terraFadeSlide var(--terra-dur-base) var(--terra-ease) both;
}

.terra-modal-in {
  animation: terraModalIn var(--terra-dur-base) var(--terra-ease) both;
}

.terra-shell .recharts-cartesian-grid line {
  stroke: var(--terra-border);
}
.terra-shell .recharts-text,
.terra-shell .recharts-cartesian-axis-tick-value {
  fill: var(--terra-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
.terra-shell .recharts-default-tooltip {
  background-color: var(--terra-surface) !important;
  border: 1px solid var(--terra-border) !important;
  border-radius: 14px !important;
  box-shadow: var(--terra-shadow-md) !important;
  color: var(--terra-text) !important;
}

.terra-no-scrollbar::-webkit-scrollbar {
  display: none;
}
.terra-no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.alc-safe-bottom {
  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
}
.alc-safe-top {
  padding-top: max(0.5rem, env(safe-area-inset-top));
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--terra-border-strong);
  border-radius: 9999px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}


/* ============================================================================
   NAVIGATION — Airbnb-inspired rail, sidebar, bottom bar (token-driven)
   ============================================================================ */

.terra-glass { border-bottom-color: var(--terra-border); }

.terra-nav-item {
  color: var(--terra-text-secondary);
  background: transparent;
  transition: background-color var(--terra-dur-fast) ease,
              color var(--terra-dur-fast) ease,
              transform var(--terra-dur-fast) var(--terra-ease),
              box-shadow var(--terra-dur-base) var(--terra-ease);
}
.terra-nav-item:hover { background-color: var(--terra-surface-2); color: var(--terra-text); }
.terra-nav-item[data-active="true"] {
  background: var(--terra-grad-primary);
  color: #FFFFFF;
  box-shadow: 0 6px 16px -6px rgba(182, 81, 72, 0.5);
}
.terra-nav-item svg { transition: transform var(--terra-dur-base) var(--terra-ease); }
.terra-nav-item:hover svg { transform: translateX(1px) scale(1.06); }

.terra-category-rail { border-top: 1px solid transparent; scroll-snap-type: x proximity; }
.terra-rail-item {
  position: relative;
  color: var(--terra-muted);
  scroll-snap-align: start;
  transition: color var(--terra-dur-fast) ease, transform var(--terra-dur-fast) var(--terra-ease);
}
.terra-rail-item::after {
  content: '';
  position: absolute;
  left: 18%; right: 18%; bottom: 0;
  height: 2px;
  border-radius: 9999px;
  background: var(--terra-grad-primary);
  transform: scaleX(0);
  transition: transform var(--terra-dur-base) var(--terra-ease);
}
.terra-rail-item:hover { color: var(--terra-text); }
.terra-rail-item[data-active="true"] { color: var(--terra-primary); }
.terra-rail-item[data-active="true"]::after { transform: scaleX(1); }
.terra-rail-item svg { transition: transform var(--terra-dur-base) var(--terra-ease); }
.terra-rail-item[data-active="true"] svg { transform: translateY(-1px) scale(1.08); }

.terra-nav-item:focus-visible,
.terra-rail-item:focus-visible {
  outline: 2px solid var(--terra-primary);
  outline-offset: 2px;
}

@keyframes terraFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes terraDrawerIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }
.terra-fade-in { animation: terraFadeIn var(--terra-dur-base) ease both; }
.terra-drawer-in { animation: terraDrawerIn 280ms var(--terra-ease) both; }

/* ============================================================================
   TAKWIMMY PREMIUM AUTO-SLIDE POPUP & MOBILE STICKY HEADER
   ============================================================================ */
@keyframes takwim-popup-slide-in {
  0% {
    opacity: 0;
    transform: translate3d(0, -26px, 0) scale(0.965);
    filter: blur(4px);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
    filter: blur(0px);
  }
}

@keyframes takwim-popup-slide-out {
  0% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
    filter: blur(0px);
  }
  100% {
    opacity: 0;
    transform: translate3d(0, 28px, 0) scale(0.955);
    filter: blur(3px);
  }
}

@keyframes takwim-progress-fill {
  0% {
    transform: scaleX(0);
  }
  100% {
    transform: scaleX(1);
  }
}

.takwim-popup-enter {
  animation: takwim-popup-slide-in 560ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  will-change: transform, opacity, filter;
}

.takwim-popup-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

.takwim-popup-exit {
  animation: takwim-popup-slide-out 430ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
  will-change: transform, opacity, filter;
}

.takwim-progress-bar {
  animation: takwim-progress-fill 3.6s linear forwards;
  will-change: transform;
}

@media (max-width: 1023px) {
  .takwim-desktop-only,
  .terra-cat-rail {
    display: none !important;
  }
}

```

---
### FILE: `tsconfig.app.json`
```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "types": ["vite/client"],
    "allowArbitraryExtensions": true,
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}

```

---
### FILE: `tsconfig.json`
```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}

```

---
### FILE: `tsconfig.node.json`
```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023"],
    "types": ["node"],
    "skipLibCheck": true,

    /* Bundler mode */
    "module": "nodenext",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}

```

---
### FILE: `vite.config.ts`
```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('recharts') || id.includes('d3-')) return 'vendor-recharts';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react-dom') || id.includes('/react/')) return 'vendor-react';
          }
        },
      },
    },
  },
})

```
