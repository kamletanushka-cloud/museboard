# 🖼️ Museboard

### A moodboard for your muses.

Museboard is a digital archive meets fashion editorial — a place to collect
doodles, photographs, makeup looks, movie stills, café corners and quiet
escapes before they disappear into your camera roll. Every muse gets a title,
a journal note, a mood, tags and a home in a named collection. Keep it public
for the gallery, or private in your own archive.

**Live demo:** https://museboard-ten.vercel.app

---

## ✨ Features

- **Accounts** — sign up / sign in with Supabase Auth; your archive persists
  across devices and sessions (hosted Postgres, not localStorage)
- **Upload a muse** — JPG, PNG, WebP or GIF up to 10 MB, with title, journal
  note, category, mood, tags, location and collection
- **Named collections** — file pieces into little archives like
  "Tanushka's favourites", public or private
- **Public gallery** — Selected Muses masonry archive with search and
  category filtering
- **Public / private pieces** — choose per piece whether it shows in the
  gallery or stays in your private archive
- **Likes & private saves** — saved muses appear in a visible named list,
  never invisibly
- **Curator profile** — personal work-archive page with counts, collections,
  your pieces and your saved list
- **Owner-only editing** — Row Level Security means only you can modify or
  delete your pieces and collections

## 🔐 How privacy actually works

- Images live in a **private** Supabase Storage bucket and are served through
  short-lived signed URLs — there are no public image links to guess
- Postgres **Row Level Security** policies enforce visibility in the
  database itself: public pieces are readable by everyone, private pieces
  only by their owner, saves only by the saver
- The browser only ever holds the publishable key; the secret key and
  database password never leave the server

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Auth | Supabase Auth (server-side sessions via @supabase/ssr) |
| Database | Supabase Postgres with Row Level Security |
| Storage | Supabase Storage (private bucket, signed URLs) |
| Hosting | Vercel |

## 📸 Screenshots

![Museboard home](screenshots/m1.jpg)
![Selected Muses gallery](screenshots/m2.jpg)
![Little archives and how Museboard works](screenshots/m3.jpg)
![Add a muse](screenshots/m4.jpg)
![Upload form](screenshots/m5.jpg)
![Collections](screenshots/m6.jpg)
![Curator profile](screenshots/m7.jpg)
![My muses](screenshots/m8.jpg)
![Saved muses](screenshots/m9.jpg)

## 🚀 Run Locally

```bash
git clone https://github.com/kamletanushka-cloud/museboard.git
cd museboard
npm install
```

Create a `.env.local` file with your own Supabase project values:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Then:

```bash
npm run dev
```

Open http://localhost:3000

## 🌱 Future Improvements

- Drag-and-drop reordering inside collections
- Follow other curators and a following feed
- Image colour-palette extraction for mood matching
- Shareable public collection pages

---

Built by **Tanushka Kamle** — MCA student, aspiring AI engineer,
content creator & video editor.
