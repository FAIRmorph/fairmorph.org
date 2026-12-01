---
title: Accessibility
description: How accessible fairmorph.org is, how it is checked and how to report a barrier.
pagefind: false
---

This website should be usable for everyone, including people who use a keyboard, a screen reader, voice control or a high zoom level.

## Target

The [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/), level AA.

## Status

Every page passes the automated checks described below. A manual review against all WCAG 2.2 AA success criteria has not been done yet, so this statement does not yet claim conformance.

No barriers are known at the moment.

## How the website is checked

- **Automatically, on every change.** Every pull request and every change to `main` checks every page with [axe-core](https://github.com/dequelabs/axe-core) against the WCAG 2.0, 2.1 and 2.2 rules of levels A and AA, in the light and the dark theme, at desktop and at phone width. A violation stops the change.
- **One reviewed exception.** axe reports the search button because it joins the label *Search* and the shortcut hint *Ctrl K* into one word and looks for it in the button's name. The button's name is *Search*, the same as its visible label (WCAG 2.5.3), and the shortcut is announced separately.
- **Limits of automated checks.** They find only part of the possible barriers. Keyboard use, zoom and reflow, and the output of screen readers need a manual review.

The check is [`scripts/check-accessibility.mjs`](https://github.com/FAIRmorph/fairmorph.org/blob/main/scripts/check-accessibility.mjs) in the website's repository.

## Report a barrier

If something on this website is hard or impossible to use for you, please write to [contact@fairmorph.org](mailto:contact@fairmorph.org). It helps to name the page, what you tried to do, and the browser or assistive technology you used.

This statement was written on 1 December 2026.
