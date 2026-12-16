# AlexDrives project pages

The `main` branch contains the project directory page and the assembled GitHub Pages site. The projects are maintained in separate source branches:

- `paper` contains the RoboTwin paper page and its assets.
- `radar` contains the Hardware Hackathon Radar page.

The `Sync project pages` workflow copies those branches into the published routes on `main` whenever `main`, `paper`, or `radar` changes. The public URLs stay stable:

- `https://alexdrives.github.io/robotwin-clean2clutter/`
- `https://alexdrives.github.io/hardware-hackathon-radar/`

GitHub Pages serves one site for this user repository. Branches are source organization, while the two project pages use paths on that site.
