---
title: Troubleshooting
description: Fixes for crashes, sources that won't load, sync problems and failed updates.
---

# Troubleshooting

## Shio crashed

After a crash, Shio shows the crash report the next time it opens, with a **Copy** button. If an extension caused it, Shio turns that extension off ("Turned off: it crashed Shio") until you update or reinstall it. If Shio crashes twice right after starting, it opens once with all extensions paused.

## A source or extension won't load

1. Open the series in **WebView**. If the site shows a Cloudflare check or a login, pass it and go back.
2. Update the extension (Profile → Sources → Outsourced → Manage).
3. Try another source: on the series page, tap **Sources** and pick a different one.
4. Settings → Advanced → **Clear cookies**, then try again.

**HTTP 404** usually means the site moved. That's fixed by the extension's repo, not by Shio.

## A series shows the wrong chapters

Series page → **Sources** → **Wrong or missing series?** → pick the right match, or mark it as not on that source.

## Sync isn't working

- Check that you're signed in: Settings → Account.
- Pull down on Library or History to refresh.
- Connections (Comick, AniList, MangaBaka) have **Sync now**, with a 5 minute cooldown.
- If a phone was signed out from Devices, sign in again on it.

## Notifications don't arrive

- Allow notifications for Shio in Android settings.
- Settings → Advanced → **Battery optimization** → let Shio run in the background. Some phones (Huawei, Xiaomi, Samsung) stop background checks otherwise.
- Check **quiet hours** and muted series in Settings → Notifications.

## The update won't install

See [Install and update](/docs/install#if-the-update-fails).

## Still stuck?

Settings → Advanced → **Export logs**, and open an issue on [GitHub](https://github.com/Niskly/Shio/issues).
