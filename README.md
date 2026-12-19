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

| | |
|---|---|
| **Short links** | Random or your own custom ending |
| **QR codes** | Made and stored with every link |
| **Analytics** | Clicks by city and by device |
| **Dashboard** | All your links behind a login |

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

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` in `.env` to your own Supabase project.

```bash
git clone https://github.com/Tushar-exists/LinkSwift.git
cd LinkSwift
npm install
npm run dev
```

</details>

---

<p align="center"><sub>Built by <a href="https://github.com/Tushar-exists">Tushar Kumar Bhushan</a> · MIT licence</sub></p>
