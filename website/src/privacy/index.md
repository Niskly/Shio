---
layout: page
title: Privacy
description: What Shio stores, what it sends and to whom.
sidebar: false
aside: false
---

<div class="s-page s-narrow">

<span class="s-kicker">Privacy</span>

# Privacy

Short version: Shio has no ads, no analytics and no trackers. Your library lives on your phone unless you turn on sync.

## On your phone

Your library, history, downloads, settings and profiles are stored on the device and in the Shio folder you pick. Backups you export stay where you save them.

## With a Shio account (optional)

If you sign in, Shio stores your profile (username, display name, avatar, banner), library and reading history in our Firebase database so they sync between phones and shios.me. Your email is used to sign in and to send verification and password reset codes. It is never shown on your profile.

To keep spam out, sign-up and changes are protected by a Cloudflare Turnstile check. The Devices page lists the phones you're signed in on (browser or phone model, rough location) so you can sign them out.

## Connections (optional)

When you connect Comick, AniList or MangaBaka, Shio stores the login token tied to your Shio account so the connection follows you. Shio only reads and updates your list there. Disconnecting deletes the token.

## Sources and extensions

Pages, covers and videos load straight from the sites you read from, or through the extensions you install. Those sites see your IP address like any browser visit. Their privacy policies apply, not ours.

## Notifications

New-chapter pushes go through Firebase Cloud Messaging. Shio sends the IDs of the series you follow so it can tell you when something new comes out.

## Deleting your data

Settings → Account → Edit profile lets you sign out everywhere. To delete your account and everything synced, contact us through [GitHub](https://github.com/Niskly/Shio/issues). Uninstalling Shio removes everything on the phone except your Shio folder.

</div>
