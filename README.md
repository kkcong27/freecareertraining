# Free Career Training (freecareertraining.org)

Static site for **Free Career Training**, an independent guide to free and
government-funded job training (WIOA) in all 50 states and DC.

- Live domain: https://freecareertraining.org (GitHub Pages, custom domain via `CNAME`)
- Pages URL: https://kkcong27.github.io/freecareertraining/

## Source of truth

The site content is built and edited by the Grok Build agent
`bc-e6359ff2-fa78-5bc4-8dcd-4666301be86e`, which publishes to
https://free-career-training.apps.grok.bot.

**Do not hand-edit files in this repository.** Make content changes in the Grok
Build project, then re-mirror the published site into this repo and push.
This repo is a published copy only.

## Layout

Every page is a folder with an `index.html` (for example `states/utah/index.html`),
so trailing-slash URLs such as `/states/utah/` resolve on GitHub Pages.
`.nojekyll` disables Jekyll processing. `404.html` is served for unknown paths.
