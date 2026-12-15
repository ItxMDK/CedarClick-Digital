# Pushing these changes

The changes in this working tree are **not yet committed or pushed**. Claude
Code could not run `git add`, `git commit` or `git push` because command
execution was unavailable during the session. Everything else is done.

## What is waiting to be committed

| File | Change |
| --- | --- |
| `LICENSE` | **New.** Apache License 2.0, full text, copyright Cedar Click Digital 2026 |
| `NOTICE` | **New.** Records what the licence covers and what it does not |
| `package.json` | Added `"license": "Apache-2.0"` |
| `README.md` | New header, licence/ownership section, repository section, start-to-end guide, indexation checklist |
| `data/site.js` | Company description now says privately held, full-service, all disciplines |
| `data/services/priority.js` | One FAQ reworded to remove a near-duplicate |
| `docs/seo-audit-and-implementation-2026-12.md` | Round 2 record |

## Push it

From the repository folder:

```bash
git add -A
git commit -m "Add Apache 2.0 licence, NOTICE, repository docs and indexation guide"
git push origin main
```

Or on Windows, double-click `github.bat`, which stages, commits and pushes with
the same result and refuses likely secrets.

To validate the build before pushing:

```bat
github.bat --build
```

## If the push is rejected

```bash
git pull --rebase origin main
git push origin main
```

`github.bat` already reconciles diverged history with a normal merge commit and
never force-pushes.

---

## Two decisions you should make before pushing

### 1. Apache 2.0 is an open-source licence

Apache 2.0 grants anyone who receives the code the right to use, modify and
redistribute it. The `NOTICE` file states clearly that the brand, the written
content and the creative assets are **not** covered by that grant — but it
cannot make the *code* proprietary.

That is fine if the goal is "the code is reusable, the brand is not". It is the
wrong licence if the goal is "nobody may reuse this repository".

If you want a proprietary repository, replace `LICENSE` with an
"all rights reserved" notice (or a source-available licence such as the
Business Source License) and set `"license": "UNLICENSED"` in `package.json`.

### 2. Check the repository visibility on GitHub

The licence only governs what people may *do* with the code. Whether they can
*read* it is a GitHub setting:

**Settings → General → Danger Zone → Change repository visibility**

If it says **Public**, the source is readable by anyone. If the intent is a
private company repository, switch it to **Private**. Note that a public
repository's commit history stays visible even after you make it private.

### 3. Commit identity is still a placeholder

Commits currently record `Developer <dev@example.com>`. Set a real identity so
the history is attributable:

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
```

---

## Verifying the work once a terminal is available

```bash
npm run build        # proves the code compiles
npm run check:data   # proves no title/description/FAQ collisions
npm run check:links  # proves no broken internal links
```

`check:data` is the important one — it was written during this session to catch
exactly the defects that were fixed, so a clean run is real evidence rather
than an assertion. If it reports anything, the message names the URL and the
conflict.
