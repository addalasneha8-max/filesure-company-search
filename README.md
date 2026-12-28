# FileSure company search (take-home demo)
React, Vite, Tailwind CSS, Fuse.js, PapaParse. All data is made up.

## Run in VS Code
1. Install Node.js (LTS version, from nodejs.org) and VS Code.
2. Unzip. In VS Code: File → Open Folder → choose this folder.
3. Terminal → New Terminal, then:

       npm install
       npm run dev

4. Open the address shown (usually http://localhost:5173). Check with `npm test` and `npm run build`.

## Upload to GitHub
1. On github.com create a new **public**, empty repository.
2. In the terminal (install Git first; use your own link):

       git init
       git add .
       git commit -m "Company search"
       git branch -M main
       git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
       git push -u origin main

## Deploy
Vercel: sign in with GitHub → Add New → Project → import the repository → Deploy.
Netlify: Add new project → import from GitHub. Build command `npm run build`, publish folder `dist`.
Open the live link in a private window to check it works without sign-in.

## How it works
CSV (`public/`) → PapaParse → `src/lib/search.js` (Fuse.js) → filters in `App.jsx` → table and detail view.
Legal words are ignored. Every typed word must match. Former names rank slightly lower. Active companies win ties.

## Limits
Search runs in the browser. Fine for 600 rows; millions would need a server.
