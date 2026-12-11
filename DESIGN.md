---
name: Sujatro Chakraborty Portfolio
description: A printed railway ticket and a station departures board; projects run as scheduled services with real numbers.
colors:
  ticket-pink: "#f4e6e4"
  ticket-pink-deep: "#ecd6d3"
  prs-blue: "#1b2f7a"
  prs-blue-faded: "#3e4f8f"
  prs-blue-pressed: "#12215a"
  ink-rule: "rgba(27, 47, 122, 0.18)"
  board-black: "#15130f"
  board-cell: "#221f19"
  board-rule: "#34302a"
  led-amber: "#f2a516"
  led-amber-hot: "#ffbb3a"
  lamp-cream: "#f7e9c8"
  board-dim: "#ada491"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(44px, 8.4vw, 104px)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "font-optical-sizing: auto"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 700
    letterSpacing: "-0.02em"
  headline-board:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 500
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.3
  lead:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  figure:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "tnum"
  field-value:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.35
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  none: "0px"
  flap: "4px"
  stop: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "72px"
components:
  button-primary:
    backgroundColor: "{colors.prs-blue}"
    textColor: "{colors.ticket-pink}"
    rounded: "{rounded.none}"
    padding: "14px 18px"
  button-primary-hover:
    backgroundColor: "{colors.prs-blue-pressed}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.prs-blue}"
    rounded: "{rounded.none}"
    padding: "14px 18px"
  button-ghost-hover:
    backgroundColor: "{colors.ticket-pink-deep}"
  button-board:
    backgroundColor: "{colors.led-amber}"
    textColor: "{colors.board-black}"
    rounded: "{rounded.none}"
    padding: "14px 18px"
  button-board-hover:
    backgroundColor: "{colors.led-amber-hot}"
  flap-cell:
    backgroundColor: "{colors.board-cell}"
    textColor: "{colors.led-amber}"
    typography: "{typography.figure}"
    rounded: "{rounded.flap}"
    padding: "6px 8px"
  ticket-field:
    textColor: "{colors.prs-blue}"
    typography: "{typography.field-value}"
---

# Design System: Sujatro Chakraborty Portfolio

## Overview

**Creative North Star: "The Printed Ticket and the Departures Board"**

The site is two physical objects from an Indian Railways station. The light half is ticket stock: pink paper printed in a single PRS blue ink, with 2px ruled borders, a dashed tear line before the stub, and faint horizontal ruling on the ticket body. The dark half is a departures board: near-black housing, amber LED figures in split-flap cells, cream lamp text, and thin rules between services. Projects are services with numbers, a route and one key figure; skills are a route map; contact is the enquiry counter.

Density is timetable-like: few colors, hard rules, typed fields, and numbers set in a monospaced face. Ornament is never added; every device is one a ticket or a board actually carries. Motion is mechanical: the ticket prints in, flaps spin then settle, route lines draw down. All of it is additive and reduced motion shows the final state.

**Key Characteristics:**
- One ink on one paper for the ticket world; one LED color on one black for the board world.
- Square corners and 2px solid ink rules; radius exists only on flap cells and route stops.
- Bricolage Grotesque for names and headings, Martian Mono only for numbers, field labels and train numbers.
- Depth comes from tone (paper vs board) and rules, not shadows.

## Colors

Two closed palettes, one per object: blue on pink for paper, amber and cream on black for the board.

### Primary
- **PRS Blue** (prs-blue): the only ink on paper. Text, 2px rules, primary button fill, focus outline, selection fill.
- **LED Amber** (led-amber): the only signal on the board. Train numbers, flap figures, metric values, board primary button, bullet ticks, board focus outline.

### Neutral
- **Ticket Pink** (ticket-pink): page background and button text on blue.
- **Ticket Pink Deep** (ticket-pink-deep): hover fill for ghost buttons on paper.
- **Faded Blue** (prs-blue-faded): secondary ink for field labels, location lines, footer.
- **Ink Rule** (ink-rule): 1px dividers in contact lists and the coursework line.
- **Board Black** (board-black): departures board housing.
- **Board Cell** (board-cell): flap cell fill and row hover.
- **Board Rule** (board-rule): 1px rules between services, ghost button border on the board.
- **Lamp Cream** (lamp-cream): primary text on the board.
- **Board Dim** (board-dim): column headers, sub-titles, the "via" stack line.

### Named Rules
**The One Ink Rule.** Paper surfaces print in PRS Blue only, in two strengths (full and faded). No second hue appears on paper.

**The Amber Is Data Rule.** On the board, amber marks numbers and the primary action. Prose stays lamp cream or dim.

## Typography

**Display Font:** Bricolage Grotesque (variable, opsz axis; fallback system-ui)
**Label/Mono Font:** Martian Mono (variable; fallback ui-monospace)

**Character:** A bold, slightly quirky grotesque does the speaking at poster size; a wide, technical mono does the counting, the way a ticket prints fixed fields beside a handwritten-feeling name.

### Hierarchy
- **Display** (700, clamp 44–104px, 0.92, -0.035em, optical sizing auto, balanced wrap): the name on the ticket only.
- **Headline** (700, 40px, -0.02em; 32px under 680px): paper section titles (route map, enquiry).
- **Headline Board** (500, 28px, -0.01em): the "Departures" header on the board.
- **Title** (500, 20px, 1.3): service names in board rows. Route-line headings use 500 at 17px.
- **Lead** (400, 22px, 1.35, max 32ch; 19px on phones): the one-line ticket lead.
- **Body** (400, 17px, 1.55, 62–70ch): about copy and service detail prose.
- **Figure** (Mono 500, 16px, tabular numerals): flap-cell metrics. Train numbers use Mono 500 at 15px.
- **Field value** (Mono 500, 14px): stub values and metric values in expanded rows.
- **Label** (Mono 400, 11–12px, sentence case): stub field names, board column headers, contact labels.
- **Contact address** (500, clamp 22–52px, -0.02em, 2px underline at 8px offset): the email at the enquiry counter.

### Named Rules
**The Mono Counts Rule.** Martian Mono is reserved for numbers, field labels and identifiers. Headings, names and prose are never set in mono.

**The Sentence Case Label Rule.** Labels are small mono in sentence case. No uppercase tracked eyebrows above headings.

## Layout

A single centered column, `min(1184px, 100% - 96px)`, narrowing to `100% - 48px` under 960px. The board breaks out full bleed while its contents keep the column.

The ticket is a two-column grid: flexible main body and a 280px stub. Under 680px the stub drops below the body and its fields form a 2-column grid, with the tear line turning horizontal. Board rows use a five-column timetable grid (56px number, name, via, key figure, 24px toggle, 20px gaps); under 960px the column header hides and rows stack into number, name, via, figure. The route map is 4 columns, then 2, then 1. Contact rows are a 120px label column plus value, stacking on phones.

Spacing steps on 4/8: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, with paper sections padded 72px vertically and the board 40/48px.

## Elevation & Depth

Flat. Depth is carried by tone (pink paper against the black board) and by rules (2px ink outlines, 1px dividers). The only shadow is inside the flap cell: a 1px dark inset at the bottom, a faint light inset at the top, and a 1px horizontal split line across the middle, which together draw the physical flap hinge.

### Named Rules
**The Paper Has No Shadow Rule.** Nothing on paper casts a shadow or lifts on hover. Hover changes fill or underline only.

## Shapes

Rectangles with square corners and 2px solid PRS Blue borders. The ticket stub is separated by a 2px dashed tear line, vertical on desktop and horizontal on phones. Two shapes break the square: flap cells (4px radius) and route-map stops (12px circles with 2px ink border on a 2px vertical line). Plus/minus toggles are drawn from two 12x1.5px bars; external-link arrows are 14px inline SVG strokes at 1.5px.

## Components

### Buttons
Rectangular, typed like a ticket counter sign.
- **Shape:** square corners (0), 2px border, 14px 18px padding, 500 15px Bricolage, 8px icon gap.
- **Primary (paper):** PRS Blue fill, pink text; hover darkens to pressed blue; active nudges down 1px.
- **Ghost (paper):** transparent with blue text and border; hover fills Ticket Pink Deep.
- **Board primary:** LED Amber fill and border, board-black text; hover to hot amber.
- **Board ghost:** transparent, lamp text, board-rule border; hover fills board cell.
- **Focus:** 2px outline at 3px offset, blue on paper, amber on the board. Transitions 0.2s on the shared exponential ease.

### Ticket
The first-viewport card. Main body with faint 24px horizontal ruling (blue at 5%) and the display name; stub carrying six label/value fields (mono label in faded blue over mono value). Prints in on load with a top-down clip reveal (1.1s) and the fields rise in a 80ms stagger.

### Departures Row (signature)
A disclosure row on the board: amber train number, service name with dim subtitle, dim mono "via" stack, one key figure in a flap cell over its dim label, and a plus/minus toggle. Hover fills board cell. Open rows reveal prose, amber-tick bullet list, mono metric pairs and board buttons, rising in over 0.4s. Flap figures spin through characters on first scroll into view then settle on the real value, with a screen-reader copy carrying the true text.

### Route Map
Skill groups as transit lines: a 17px heading over a 2px rule, then stops on a 2px vertical line. The line draws down (0.9s) and stops pop in with a 200ms stagger when scrolled into view.

### Navigation
Quiet top bar under a 2px ink rule: bold 18px name left, 15px text links right with 28px gaps, underline on hover. Stacks under 680px.

### Contact List
Rows divided by 1px ink rules: mono label column, 16px link with an inline arrow icon, underline on hover.

## Do's and Don'ts

### Do:
- **Do** keep paper to PRS Blue on Ticket Pink, at full or faded strength.
- **Do** set every number, field label and identifier in Martian Mono with tabular numerals where figures align.
- **Do** put project metrics in flap cells with their real values; the split-flap spin must settle on the true figure and be skipped under reduced motion.
- **Do** separate regions with 2px ink rules and 1px dividers rather than cards or shadows.
- **Do** use the shared exponential ease `cubic-bezier(0.16, 1, 0.3, 1)` for every transition and keep motion additive.

### Don't:
- **Don't** add drop shadows, glows or lifted cards on paper; the flap cell's inset hinge is the only shadow in the system.
- **Don't** round paper elements; radius belongs to flap cells and route stops only.
- **Don't** use amber on paper or a second accent hue anywhere.
- **Don't** set headings or prose in Martian Mono, or add uppercase tracked eyebrow labels above headings.
- **Don't** hide content behind animation; every animated element must render its final state without JavaScript or motion.
