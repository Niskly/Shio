---
title: Backups and import
description: Export and restore backups, daily auto backups, and import from Comick, MAL, AniList and more.
---

# Backups and import

Settings → Account → **Import / Export**.

## Backups

- **Export** saves your library, history and settings to one file.
- **Import** restores that file. Shio merges it with what you have; nothing is deleted.
- **Auto backup** writes a backup to `Shio/autobackup` every day and keeps the last 7. It's on once you have a Shio folder.

## Import from another app

Pick the **source** and the **mode** (manga, anime or novel), then import:

| From | How |
| --- | --- |
| **Comick / Comix** | Their CSV export |
| **MyAnimeList** | XML export (`.xml` or `.xml.gz`), manga or anime |
| **AniList** | Your AniList username, or connect AniList to include private lists |
| **Shio** | A Shio backup file |

Shio matches each entry to the right series (by AniList or MAL id first, then by title) and adds it with its status. You get a summary of what matched.

## Export your anime list

Anime can be exported as a MyAnimeList XML file to import anywhere that accepts MAL lists.
