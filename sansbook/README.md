# SansBook

SansBook is a legal online ebook library, author repository, and universal document reader.

## Run locally (with real disk repository folders)

Run the zero-dependency Python server so uploaded files save into real folders under `repository/`:

```bash
python server.py
```

Then open `http://127.0.0.1:8123` in your browser.
*(It also works in pure static/browser mode via `index.html` using IndexedDB + `localStorage`.)*

## Features

- **Dedicated Pages & Accounts**:
  - **Home Library (`#home`)**: Search, category chips, sorting, Continue Reading banner, Book Details modal, ratings & reviews.
  - **Guest Page (`#guest`) & Guest Account**: Built-in Guest account (`guest@sansbook.local`) for instant reading without signup.
  - **Login / Accounts (`#login`)**: Full Sign In & Create Account page, 1-click Demo Accounts (Guest, Reader, Author, Admin), and Account & Author Rights write-up.
  - **Author & Repo (`#author`)**: Smart file upload that auto-detects file format/category and routes uploads into `repository/authors/<author>/<section>/<type>/` with an interactive Folder Explorer.
  - **Admin Console (`#admin`)**: Approval queue with inline **Preview in Reader**, reported books moderation, Registered Accounts & Roles manager, All Author Repositories folder browser, and Catalog Management.
  - **Universal Reader (`#reader`)**: Read `.pdf`, `.pptx` slides (with bullets, images & speaker notes), `.epub`, `.docx`, `.txt`, `.md`, `.html`, `.csv`, and `.json` right inside SansBook with Paper/Sepia/Night themes, fullscreen, Text-to-Speech, search, bookmarks, inline highlights, notes, and reading progress.
  - **Legal & DMCA (`#legal`)**: Copyright report form and publishing rules.

## Supabase setup (optional cloud mode)

1. Create a free Supabase project.
2. Open the SQL editor and run `supabase-schema.sql`.
3. Create a Storage bucket named `ebooks`.
4. Open `config.js` and replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_KEY`.
