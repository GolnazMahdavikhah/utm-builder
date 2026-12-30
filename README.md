# UTM Link Builder & New-Client Tracker

A small web tool for small businesses (clinics, dance schools, shops) that post on social media and want to know **which channel brings new clients**.

**Live demo:** https://golnazmahdavikhah.github.io/utm-builder/

## Why I built it

In my work I report on new clients by acquisition channel (Google, Instagram, Facebook, referrals). This tool makes that easier: create a tagged link for each post, then count new clients per channel.

## Features

- Builds clean **UTM links** (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`) with presets for Instagram, Facebook, Google Business Profile, newsletters and TikTok
- Turns campaign names into URL-safe slugs (handles French accents: "Janvier Été" → `janvier-ete`)
- One-click copy and **QR code** for printed posters
- Logs **new clients by channel**, shows a bar chart and exports a **CSV** for reports
- Everything is saved in the browser (localStorage): no account, no server

## How it was made

Built with AI assistance (Claude), then reviewed, tested and adjusted by me. Plain HTML, CSS and JavaScript.

## Run it

Open `index.html` in a browser.
