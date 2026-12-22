# rvlasov-wip.github.io

Personal site. Jekyll, built by GitHub Pages — no build step.

## Writing a post
Add a file to `_posts/` named `YYYY-MM-DD-short-title.md`:

```
---
layout: post
title: Your title
category: finance   # finance | build | log
summary: One-line lede (optional)
---

Body in Markdown.
```

Commit and push. Live in ~1 minute.

## Merger calculator in a post
Put your deal's numbers (millions) in a post and readers can play with them:

```
{% include merger-maths.html acquirer="Big plc" target="Small plc" a_price=40 a_shares=100 a_income=200 t_price=25 t_shares=50 t_income=100 premium=30 stock=50 %}
```

All options are in `_includes/merger-maths.html`. Check the sums with `node --test tests/*.test.js`.
