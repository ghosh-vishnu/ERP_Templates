# Project setup (use `frontend` as the frontend source)

This repository contains a legacy site and a modern `frontend` app (Vite + React).
The root `package.json` contains convenient scripts that run the `frontend` app.

Quick commands (Windows / PowerShell):

```powershell
# install dependencies for frontend and start dev server
npm run start

# or run only frontend dev (assumes you already ran npm install in frontend)
npm run dev

# build production bundle
npm run build

# preview the production build
npm run preview
```

Notes (Hindi):
- Agar aap chahte hain ki poora project `frontend` pe based ho, to upar wale commands chalayein.
- `npm run start` frontend ke andar dependencies install karta hai aur `vite` dev server chalata hai.
- Agar aapko root `index.html` ko `frontend` se replace/redirect karwana hai to bataiye, main kar dunga.
