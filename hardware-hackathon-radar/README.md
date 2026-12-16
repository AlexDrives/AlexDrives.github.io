# Hardware Hackathon Radar

A bilingual public directory for hardware, robotics, and embodied AI hackathons.

## Live page

The radar is published at `https://alexdrives.github.io/hardware-hackathon-radar/` from this folder in the `AlexDrives.github.io` repository. The project index at `https://alexdrives.github.io/` links to both the radar and the RoboTwin research page.

## Data source

The event list is loaded from the public [`hardware-hackathon-radar` dataset](https://github.com/AlexDrives/hardware-hackathon-radar/blob/main/data/hackathons.json). The page does not keep a second event list. It shows the dataset's `last_updated` date and registration status. Event requirements and deadlines can change, so participants should confirm details with each organizer.

## Local preview

Serve the repository root with any static file server, then open `/hardware-hackathon-radar/`. For example, run `python -m http.server 8000` from the `AlexDrives.github.io` checkout and visit `http://localhost:8000/hardware-hackathon-radar/`.

## Public data policy

This site only displays information from the public event dataset. Keep private project concepts, personal information, and private repository links out of both the site and the public radar dataset.

The page uses plain HTML, CSS, and JavaScript. No build step or package installation is required.
