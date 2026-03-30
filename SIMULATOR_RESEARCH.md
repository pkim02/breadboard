# Breadboard Simulator Research

Date: 2026-03-29

## Bottom line

We should not copy proprietary code, proprietary art assets, or a competitor's UI 1:1.

We can safely build an original product inspired by common patterns that appear across multiple breadboard and circuit tools:

- beginner-friendly part palette
- visual breadboard-first editing
- shareable project format
- editable component values
- optional schematic / alternate views later
- simulation and validation layered on top of the layout editor

## Current products worth learning from

### Autodesk Tinkercad Circuits

What stands out:

- browser-first and easy for students to start
- simulates and programs Arduino and breadboard components
- uses standard modules
- can hand work off to PCB tooling later

Why it matters for us:

- confirms that a browser-first student workflow is viable
- supports the idea that "breadboard first, deeper tooling later" is the right entry point for class use

Source:

- Autodesk circuit design page: <https://www.autodesk.com/solutions/circuit-design-software>

### Fritzing

What stands out:

- breadboard, schematic, and PCB views stay in sync
- breadboard view is the natural starting point for beginners
- schematic and PCB become progressively more advanced views

Why it matters for us:

- we should treat the current breadboard editor as the first view in a larger workflow
- future expansion should likely be:
  1. breadboard layout
  2. connectivity / schematic view
  3. printable or fabrication-oriented output

Source:

- Fritzing Project View: <https://fritzing.org/learning/get-started/project-view>

### Wokwi

What stands out:

- uses a clear project file model with `parts` and `connections`
- supports visual editing and text editing
- emphasizes easy sharing and browser access
- explicitly supports "unlimited hardware"

Why it matters for us:

- our data model should move toward `parts + connections + attrs`, not only "placements"
- text export/import is valuable for versioning, templates, and course reuse
- a teacher-friendly format matters as much as the canvas UI

Sources:

- Wokwi docs home: <https://docs.wokwi.com/>
- Wokwi diagram editor docs: <https://docs.wokwi.com/vscode/diagram-editor>
- Wokwi `diagram.json` docs: <https://docs.wokwi.com/de-DE/diagram-format>

### Breadboard Simulator

What stands out:

- explicitly built for beginners and educators
- focuses on realistic component interaction
- highlights live value changes during simulation
- uses a SPICE-style backend concept

Why it matters for us:

- "educator workflow" should be a first-class requirement
- eventually, the app should let students tweak component values and immediately see what changes
- simulation should come after the layout model is solid

Risk note:

- the public availability page still says the product is "slated for an early-access release in 2022", so the public site appears stale as of 2026-03-29
- that makes it useful as inspiration, but not as a dependable benchmark for current shipping expectations

Sources:

- Home page: <https://breadboardsimulator.com/>
- Features page: <https://breadboardsimulator.com/features.html>
- Availability page: <https://breadboardsimulator.com/availability.html>

### Open-source BreadboardSim

What stands out:

- open-source breadboard UI exists
- repo is explicitly GPL-3.0
- built as a dedicated breadboard-style simulator

Why it matters for us:

- this is the clearest legal path only if we intentionally want a GPL-3.0 project
- if we do not want GPL obligations, we should study the architecture and UX ideas, but not copy code into this repo

Source:

- GitHub repo: <https://github.com/gatecat/BreadboardSim>

## What we should copy in principle

These are product patterns, not protected implementations:

1. Breadboard-first editing for beginners.
2. A stable project data model with explicit parts and connections.
3. A teacher mode and a student sandbox mode.
4. Editable part properties such as resistance, capacitance, LED color, and labels.
5. Save / load / import / export so a teacher can distribute prepared exercises.
6. A path from visual layout to stronger validation and later simulation.

## What we should not copy

- proprietary source code
- proprietary component SVGs / illustrations / screenshots
- a competitor's exact layout, naming, or visual branding
- any GPL source unless we intentionally adopt GPL-3.0 for this project

## Recommended build order

### Phase 1: Better editor

- replace the current "hole list" placement model with explicit parts and wires
- allow moving placed parts
- allow drawing routed jumper wires
- add a selected-part inspector

### Phase 2: Course workflow

- add teacher-authored weekly templates
- add inventory presets by week
- add import/export for assignment templates
- add read-only lesson mode vs free sandbox mode

### Phase 3: Validation and simulation

- validate breadboard connectivity rules
- detect obvious mistakes such as unpowered rails or floating LEDs
- add a simple DC simulator first
- only then consider SPICE-backed behavior

## Recommendation for this repo

The safest and most practical interpretation of "copy working breadboard simulators" is:

- emulate their successful interaction patterns
- keep our own code and visuals original
- avoid direct reuse of GPL or proprietary code unless we explicitly choose that licensing path
