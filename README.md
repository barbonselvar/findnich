# FindNich

**Evidence-based niche research for print-on-demand, Amazon KDP and digital products.**

Live app: https://barbonselvar.github.io/findnich/ · About, privacy and terms: https://barbonselvar.github.io/findnich/about/

FindNich helps small creators discover niches, check trademark risk and plan around global events using
dated, attributed public evidence — never invented sales, revenue or search-volume numbers.

## What is in this repository

This repository contains the **public static website** only: product overview, features, a public global
event calendar snapshot, architecture explanation, About, Contact, Privacy Policy and Terms of Use.

The research itself is performed by **RAMO Market Lab 1**, a local research engine that runs on the owner's
computer together with Agent Reach, local AI models, SQLite databases and API credentials. None of those
components, credentials or private data are part of this repository, and the public site never connects to
the owner's computer.

| Component | Where it runs |
| --- | --- |
| Public website (this repo) | GitHub Pages |
| FindNich research app, RAMO Market Lab 1, Agent Reach, databases, API keys | Owner's local computer only |

## Status

FindNich is under active development and is not a commercial service. Features on the site are labelled
*In public site*, *Available locally* or *Planned*. Planned marketplace integrations (e.g. the Etsy Open API)
will use official APIs within their terms. FindNich is not affiliated with Etsy, Amazon or any marketplace.

## Development

Plain HTML/CSS/JS, no build step. Preview locally:

```
python -m http.server 8080
```

Deployment: pushing to `main` runs `.github/workflows/pages.yml`, which publishes the repository root to
GitHub Pages. `data/events.json` is a snapshot exported from the local RAMO event catalog.

## Contact

Use [GitHub issues](https://github.com/barbonselvar/findnich/issues).

## Licence

© 2026 FindNich. All rights reserved unless stated otherwise.
