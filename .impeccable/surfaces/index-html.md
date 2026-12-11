---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: home (index.html)

Scope: the single page of the `simple` branch portfolio. Mode: Experience (portfolio), recruiter-first.
Audience/job: recruiters and ML engineers skim <60s for who, best work, links. Constraints: static, GitHub Pages sub-path, animations that respect reduced motion, no Pokémon theme, no invented claims.
Chosen direction: Indian Railways timetable and PRS ticket stock (user picked mockup A after a council vote). Memorable moment: the departures board whose key figures flap into place.

## Direction contract

THESIS: The portfolio is a printed railway ticket and a station departures board; projects are scheduled services with real numbers. Refuses the hero-plus-cards dev portfolio.
OWN-WORLD: Ticket-pink paper (#f4e6e4) printed in PRS blue (#1b2f7a), 2px ink rules, dashed tear line, faint ruled lines on ticket stock. Departures board: near-black (#15130f) with amber LED (#f2a516) figures in flap cells. Bricolage Grotesque for names and headings, Martian Mono for numbers, fields and train numbers only.
STORY: Visitor sees name, role and IIT Madras at once, reads three key figures on the board, opens a service row for details and repo/demo links, scans skills as a route map, then emails or opens GitHub from the enquiry counter.
FIRST VIEWPORT: Quiet top bar (name, Projects/Skills/Contact). Ticket card spanning the width: name at ~104px (display optical size), one-line lead, primary action "View departures", GitHub link; right stub with From, To, Class, Valid, Duty, Status fields (the route lives in From/To, not an eyebrow). Departures header and first rows visible in a 1440x900 viewport; About follows the board.
FORM: Indian Railways timetable, candidate 6 of 7 (assigned). seed:4114d83a626d153e
Signature interaction and motion: ticket prints in once on load (clip reveal, stub fields stagger); each board row's figure split-flaps through characters then settles when scrolled into view; route-map lines draw in. Exponential ease-out; animations only add motion, never hide content, and reduced motion shows the final state.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
