---
title: Extensions and repos
description: Add Mihon, Aniyomi and Tsundoku extension repos to Shio, install extensions, and fix the common errors.
---

# Extensions and repos

Extensions add sources: sites Shio can search and read or watch from. Shio uses the same extensions as **Mihon** (manga), **Aniyomi** (anime) and **Tsundoku** (novels).

## Where they are

Profile → **Sources**:

- **Local**: Shio's own built-in sources, each with an on/off switch.
- **Outsourced**: your extensions, with a **Manage** row for manga, anime and novel extensions.

## Adding a repo

The main repo for each kind is already added (Keiyoushi, Yūzōnō, NovelSourcery). To add another:

- **From this site**: go to [Extensions](/docs/repos) and tap **Add** on your phone. Shio opens and asks before adding.
- **By hand**: copy the repo link (it ends in `index.min.json`), then Manage → **Repos** → paste.

::: warning
Only add repos you trust. Shio checks every extension's signature against the repo's key, but it can't check what the code does.
:::

## Installing

Manage → pick a language → tap **Install**. Updates show at the top. Settings → Extensions can check daily and update them by themselves.

18+ extensions only show when your content rating allows Erotica or Pornographic.

## Linking

A Comick manga, AniList anime or novel page searches your installed extensions for the same series and adds their chapters or servers. Turn this off per kind in Settings → Extensions → **Linking**.

## Per-extension tools

On an extension's source page: **filters**, **WebView** (log in or pass a Cloudflare check) and **settings** if the extension has any.

## Common errors

| Error | What to do |
| --- | --- |
| **HTTP 403 / 503** | The site wants a check. Open it in **WebView**, pass the check, go back. |
| **HTTP 404** | The site moved or changed. Update the extension, or wait for the repo to fix it. |
| **"Turned off: it crashed Shio"** | Shio paused an extension that crashed the app. Update or reinstall it to turn it back on. |
| **Nothing shows in a language** | Check the language filter on the Manage page. |

Errors from extensions come from the site or the extension, not from Shio itself. Report them to the repo.
