# Java Fundamentals — UI Refresh Notes

## What changed
- Reworked the visual system with a midnight-navy and Java-orange palette, warm neutral page surfaces, consistent borders, and softer shadows.
- Improved hierarchy with a clearer hero area, section labels, stronger headings, and more deliberate spacing.
- Standardized buttons, cards, lesson panels, code editors, playlists, quiz choices, glossary cards, and progress controls.
- Improved navigation for the glossary and progress sections, with a responsive collapsible menu for tablet and mobile screens.
- Added a keyboard-accessible skip link and visible focus states.
- Refined the footer links to point to the learning tools already present in the site.

## Existing behavior retained
The existing `script.js` was not rewritten. Module lessons and completion tracking, video playlist selection, code copying and the in-browser Java practice runner, glossary search, quiz levels and scoring, local progress storage, and back-to-top behavior remain connected to the original element IDs and data attributes.

## Run locally
Open the folder in VS Code and use Live Server on `index.html`, as before. No backend or Java installation is required for the static website itself.
