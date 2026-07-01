# AI Starter 01

AI Starter 01 is a browser-based educational adventure for primary school
learners. It contains 12 AI learning levels, equipment collection, monster
battles, achievements, a shop, teacher guidance, and a completion certificate.

## Languages

- Simplified Chinese
- English
- Bahasa Melayu

## Run Locally

The game has no build step and no package dependencies. Serve this directory
with any static web server, then open `index.html` through that server.

Example with Python:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765`.

## Deploy to Vercel

1. Create an empty GitHub repository.
2. Push the contents of this directory to the repository root.
3. In Vercel, choose **Add New > Project** and import that GitHub repository.
4. Leave **Framework Preset** as `Other`.
5. Leave **Build Command** empty.
6. Leave **Output Directory** empty.
7. Select **Deploy**.

Vercel will serve `index.html` and the files in `assets/` directly. The supplied
`vercel.json` configures clean URLs, cache behavior, and basic security headers.

## Progress Storage

Player progress is stored in the browser using `localStorage`. Progress is tied
to the deployed domain and browser profile. Preview and production Vercel URLs
therefore keep separate progress records.

## Repository Structure

```text
assets/               Game artwork
app.js                Game data, interface, progression, and systems
level-challenges.js   Level interaction support
styles.css            Responsive visual design
index.html            Application entry point
vercel.json           Vercel deployment configuration
CONTENT_TEMPLATE.md   Reusable specification for books 02-06
```

## Content Reuse

See `CONTENT_TEMPLATE.md` for the content contract used to create the remaining
five books while retaining the same game engine.
