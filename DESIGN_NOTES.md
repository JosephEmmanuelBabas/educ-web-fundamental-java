# Java Fundamentals — UI Refresh Notes

## What changed
- Reworked the visual system with a midnight-navy and Java-orange palette, warm neutral page surfaces, consistent borders, and softer shadows.
- Improved hierarchy with a clearer hero area, section labels, stronger headings, and more deliberate spacing.
- Standardized buttons, cards, lesson panels, code editors, playlists, quiz choices, glossary cards, and progress controls.
- Improved navigation for the glossary and progress sections, with a responsive collapsible menu for tablet and mobile screens.
- Added a keyboard-accessible skip link and visible focus states.
- Refined the footer links to point to the learning tools already present in the site.

## Design principles applied

The interface uses the following visual design principles to make the learning content easier to scan and the website more consistent:

1. **Visual hierarchy** — The hero title, section headings, and smaller labels use different font sizes, weights, and colors to show the order of importance. Primary actions are more visually prominent than secondary actions.
2. **Contrast** — Midnight navy, Java orange, and light neutral surfaces separate the navigation, important actions, headings, and content areas. Text and controls are styled to remain distinguishable from their backgrounds.
3. **Alignment** — The content uses a shared page width, consistent side spacing, and grid layouts. Headings, cards, and learning panels follow predictable alignment to make the pages feel organized.
4. **Proximity** — Related content is grouped together. For example, a lesson's explanation and controls stay together, video details sit beside the playlist, and quiz questions stay with their answer choices.
5. **Repetition and consistency** — Shared styles for buttons, cards, borders, corner radii, typography, and spacing are reused across sections. Repeated patterns help users recognize similar elements and interactions.
6. **White space** — Padding, margins, and gaps separate sections and card content. This reduces visual crowding and gives headings, text, and controls room to breathe.
7. **Balance** — The hero uses a two-column layout to balance introductory text and the Java visual. Content grids distribute cards across the available width, then adapt as the screen becomes narrower.
8. **Scale and proportion** — Larger type and components are reserved for prominent content, while supporting labels and descriptions are smaller. Card widths, gaps, and columns adjust to the available screen size.

## Usability and accessibility considerations
- **Responsive layout:** Navigation, grids, and content panels adapt for tablet and mobile screen widths.
- **Navigation feedback:** The sticky navigation highlights the section currently being viewed, and the back-to-top control appears after scrolling.
- **Keyboard access:** A skip link and visible focus styles make key navigation easier to use without a mouse.
- **Interaction feedback:** Quiz answer states, module completion indicators, and progress information help communicate the result of user actions.
- **Readable grouping:** Search, lesson, video, quiz, glossary, and progress controls are kept close to the content they affect.

## Existing behavior retained
The existing `script.js` learning behavior was preserved while the interface styles and navigation presentation were refined. Module lessons and completion tracking, video playlist selection, code copying and the in-browser Java practice runner, glossary search, quiz levels and scoring, local progress storage, and back-to-top behavior remain connected to the original element IDs and data attributes.

## Run locally
Open the folder in VS Code and use Live Server on `index.html`, as before. No backend or Java installation is required for the static website itself.
