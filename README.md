<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
    <img src="assets/readme/hero-light.svg" alt="LinkSwift: short links, QR codes and click analytics" width="100%">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-16181d?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-16181d?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Supabase-16181d?style=flat-square" alt="Supabase">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-16181d?style=flat-square" alt="Tailwind CSS">
</p>

<p align="center">Paste a long link, get a short one with its own QR code, then see who clicks it.</p>

<p align="center"><a href="https://link-swift.vercel.app"><b>Open LinkSwift</b></a> &nbsp;·&nbsp; <a href="https://link-swift.vercel.app/demo"><b>Follow a short link</b></a></p>

| | |
|---|---|
| **Short links** | Random or your own custom ending |
| **QR codes** | One per link. A scan counts as a click |
| **Analytics** | Clicks by city and by device |
| **Dashboard** | All your links behind a login |
| **Private** | Postgres row-level security: visitors can follow a link, and nothing else |

## What happens on a click

```mermaid
flowchart LR
  A[Short link] --> B[Look up in Supabase]
  B --> C[Record city and device]
  C --> D[Send to the long URL]
```

<details>
<summary><b>Run it locally</b></summary>

<br>

Make a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in its SQL editor. Copy `.env.example` to `.env` and fill in the project's address and publishable key.

```bash
git clone https://github.com/Tushar-exists/LinkSwift.git
cd LinkSwift
npm install
npm run dev
npm test
```

</details>

---

<p align="center"><sub>Built by <a href="https://github.com/Tushar-exists">Tushar Kumar Bhushan</a> · MIT licence</sub></p>
