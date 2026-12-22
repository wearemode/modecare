---
name: MODE Care
description: Mid-century public safety poster in flat cut paper, for a Craft CMS care service.
colors:
  vermilion: "#c9371f"
  marigold: "#f4b52e"
  navy: "#123a5c"
  navy-deep: "#0c2a44"
  sky: "#bfdce6"
  white: "#ffffff"
  red: "#e2492f"
  green: "#4fa58a"
  sky-shade: "#8fbfcf"
  sky-deep: "#6b9fb3"
  sky-tint: "#e6f1f5"
  navy-stripe: "#1b4870"
  tick-green: "#2f7f68"
typography:
  display:
    fontFamily: "'Hammersmith One', 'Gill Sans', sans-serif"
    fontSize: "clamp(44px, 6.1vw, 88px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Hammersmith One', 'Gill Sans', sans-serif"
    fontSize: "clamp(36px, 4.7vw, 64px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Hammersmith One', 'Gill Sans', sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "'Cabin Variable', 'Gill Sans', sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: "'Cabin Variable', 'Gill Sans', sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "'Cabin Variable', 'Gill Sans', sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.5
  action:
    fontFamily: "'Hammersmith One', 'Gill Sans', sans-serif"
    fontSize: "22px"
    fontWeight: 400
rounded:
  none: "0"
spacing:
  gutter: "clamp(20px, 4.45vw, 64px)"
  section: "clamp(72px, 9vw, 128px)"
  column-gap: "clamp(32px, 6vw, 96px)"
  paper: "clamp(22px, 2.1vw, 30px)"
  field-gap: "14px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    height: "58px"
  button-primary-hover:
    backgroundColor: "{colors.navy}"
  button-primary-active:
    backgroundColor: "{colors.navy-deep}"
  button-primary-disabled:
    backgroundColor: "{colors.navy}"
  button-header:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-header-hover:
    backgroundColor: "{colors.vermilion}"
  button-outline:
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "11px 18px"
  button-outline-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "48px"
  choice-selected:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.navy}"
    padding: "0 14px"
  paper:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "{spacing.paper}"
  tag-popular:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.navy}"
    padding: "2px 8px"
  window-label-selected:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.navy}"
---

# Design System: MODE Care

## Overview

**Creative North Star: "The Safety Poster"**

MODE Care looks like a British public safety poster from the 1940s to 60s, made from flat cut paper. A website is a building, and someone sensible goes round checking its windows. Large areas of marigold, navy, vermilion, pale blue and white meet edge to edge, with one thing to say in each.

The tone is steady and friendly. Risk appears as a red window and a plain sentence, never as an alarm. Headlines are big and round-shouldered; the text beneath them is short and set at a comfortable reading size.

Illustration is part of the system. Every drawing is built from the same solid shapes and palette, and the inspector in his pale blue coat is the recurring figure.

**Key Characteristics:**
- Whole regions of solid colour, stacked without gaps or dividers
- Square corners on every surface and control
- No shadows, gradients or textures
- One round, sturdy display face with a plain humanist text face
- Flat SVG drawings: the inspector, the window and simple objects
- Motion only when it answers the visitor

## Colors

Five poster inks used at full strength, plus rating colours and a few tints for drawing and tables.

### Primary
- **Vermilion** (vermilion): the action colour, used for the main form and pricing buttons. It also fills whole regions, marks form errors and colours list numbers.

### Secondary
- **Marigold** (marigold): the page background and the opening colour. On navy it marks the selected or recommended thing. It is also the amber rating and the colour of the inspector's boots and tools.

### Tertiary
- **Pale Blue** (sky): a region colour, the building's pediment, the inspector's coat, quiet text on navy and the fill of a chosen radio option.
- **Rating Red** (red): the red rating in windows and swatches. It is brighter than vermilion.
- **Rating Green** (green): the green rating in windows and swatches.

### Neutral
- **Navy** (navy): all text on light regions, the building, control borders, and the hover colour of vermilion buttons.
- **Deep Navy** (navy-deep): the footer and the pressed state of the form button.
- **Paper White** (white): plain regions, forms, tables, the report sheet, window sills, and text on navy or vermilion.
- **Coat Shade** and **Trouser Blue** (sky-shade, sky-deep): the inspector only. They colour his cap and sleeve, then his trousers and gloves. On pale blue regions they move up to his coat, cap and sleeve.
- **Pale Stripe** and **Navy Stripe** (sky-tint, navy-stripe): alternate rows of the pricing table and its recommended column.
- **Tick Green** (tick-green): "included" ticks on white, darker than the rating green for legibility.

### Named Rules
**The Whole Region Rule.** A main colour fills its region from edge to edge. Neighbouring regions change colour, and that change is the divider.

**The Rated in Words Rule.** Red, amber and green always appear with the word Red, Amber or Green. The colour never carries the rating alone.

**The Two Reds Rule.** Vermilion is for actions, regions and errors. Rating Red is only for ratings.

## Typography

**Display Font:** Hammersmith One (with Gill Sans, sans-serif)
**Body Font:** Cabin Variable (with Gill Sans, sans-serif)

**Character:** Hammersmith One has the sturdy, rounded look of public lettering. Cabin shares its humanist shapes and stays quiet at reading sizes. Both are self-hosted.

### Hierarchy
- **Display** (400, clamp 44px to 88px, 0.98): the page headline, held to about 10em. On phones it runs from 30px to 42px.
- **Headline** (400, clamp 36px to 64px, 1.04): section headings. The closing section goes up to 80px; the heading under the building stops at 46px.
- **Title** (400, 26px to 40px, 1.15): headings inside a section, most often 28px. Larger steps mark illustrated points and process steps.
- **Lead** (400, 20px to 21px): the paragraph under a section heading.
- **Body** (400, 18px, 1.5): running text, held to 65ch or less.
- **Label** (600, 16px to 17px): form labels and window names. Emphasis in Cabin uses 600, with 500 for lighter table and rating text.
- **Action** (display face, 17px to 23px): button text.

The display face also sets prices, plan names, questions, example findings and the list of who the service is for.

### Named Rules
**The Single Weight Rule.** Hammersmith One has one weight. Set it at 400 and make emphasis with size or colour.

**The Sentence Case Rule.** Headings, labels and buttons use sentence case.

## Layout

Content sits in a container up to 1440px wide with a fluid gutter (20px to 64px). Colour regions run the full width behind it. Sections have 72px to 128px of space above and below.

Most two-part sections use a 5:7 split with a 32px to 96px gap: heading or figure on the left, detail on the right. The opening pairs a flexible headline with a fixed 372px form. Process steps form one continuous three-panel strip with no gaps.

Two-column layouts become one column at 900px. The windows go from eight across to four. The pricing table changes at 760px: plan names stay visible at the top and each row label sits above its three values. At 700px the header navigation drops to its own line. At 480px the headline, form spacing and windows tighten so the building shows sooner.

### Named Rules
**The Standing Figure Rule.** The inspector stands on something: a sill, the bottom of a scene or the edge of a region. He may cross into the next region, as he does below the report.

## Elevation & Depth

The system is flat, with no shadows or blur. Depth comes from overlap and contrast: white paper on a coloured region, a figure in front of a window, boots crossing a region edge. Translucent white is used only inside drawings, for glass shine and torch beams.

### Named Rules
**The Cut Paper Rule.** Every surface is one solid colour. If something needs to stand out, change its colour or size.

## Shapes

Surfaces and controls have square corners. Curves belong to the drawings: the inspector's shoulders and cap, the moon, the plaster and the key.

Borders are kept for things people operate. Fields, radio options and the outline button have a solid 2px border; panels, tables and sections have none. The two recurring shapes are the four-pane window and the shallow triangular pediment. The window also appears, simplified, as the list marker and favicon.

## Components

### Buttons
Solid blocks of colour with display lettering.
- **Shape:** square corners.
- **Primary:** white on vermilion. The form button fills its column at 58px high (48px on phones); the pricing link uses 17px by 28px padding.
- **Hover:** vermilion becomes navy. The form button fades over 0.2s and goes to deep navy when pressed.
- **Disabled:** navy with a progress cursor, while the form is starting up or sending.
- **Header:** white on navy, becoming vermilion on hover.
- **Outline:** for the secondary paid action on navy. A 2px white border fills white with navy text on hover.

### Focus
A solid 4px outline, 3px clear of the element. It is navy on light regions and marigold on navy. White paper inside a dark region goes back to navy. The outline button uses white.

### Inputs / Fields
- **Style:** white, 48px high (44px on phones), 2px navy border, label above in semibold.
- **Select:** the same box with a solid navy triangle.
- **Radio options:** full-width bordered rows, at least 48px high. The chosen row fills pale blue.
- **Error:** the border turns vermilion with a written correction below. A failed send shows white text on a vermilion block.

### Paper panels
Forms and the example report sit on plain white blocks with no border or shadow. Form padding is 22px to 30px; the report uses 24px to 48px.

### Navigation
Semibold Cabin links beside the Window logo (42px high, 30px on phones, 26px at 385px and below). Links have no underline until hover, when a 3px one appears. Links in running text have a 2px underline that thickens to 4px. On phones the links wrap below the logo and call button; there is no hidden menu.

### Pricing table
One white table with alternating pale rows. The recommended plan is a full navy column with marigold ticks and a small marigold tag. On phones that column's cells become pale blue. Missing features say "Not included".

### The Window
A four-pane window with navy bars, a white sill and a diagonal shine at 20% opacity. The glass shows the rating. Used as a button, the shine strengthens on hover, the name is underlined, and the selected name sits on a marigold block.

### The Portrait
Simon's photo sits in the About section's vermilion panel as a window: a 14px white frame on a wider white sill, up to 400px wide (300px at 900px and below). The photo itself is unfiltered.

### The Inspector
A small figure in a pale blue coat and cap, with blue gloves and marigold boots. He holds a clipboard, hammer or torch to suit the job. On pale blue regions he darkens by a step so he doesn't disappear: a mid-blue coat with navy gloves, trousers and boots.

At the building he walks to the window the visitor picks, taking 0.7s to 1.6s depending on distance, and turns to face the way he is going. With reduced motion he moves there at once.

## Do's and Don'ts

### Do:
- **Do** give each region one solid colour from edge to edge.
- **Do** write the rating beside every red, amber or green mark.
- **Do** keep vermilion for the main action on light regions and white paper.
- **Do** build new drawings from flat shapes in the existing palette.
- **Do** use the inspector's darker colours on pale blue regions.
- **Do** switch focus outlines to marigold on navy regions.
- **Do** label illustrative ratings and reports as examples.

### Don't:
- **Don't** add shadows, gradients or textures.
- **Don't** round the corners of panels, buttons or fields.
- **Don't** put borders around panels or sections; borders mark controls.
- **Don't** use Rating Red for buttons or vermilion for ratings.
- **Don't** set text in Rating Green on white; use Tick Green for marks there.
- **Don't** animate the inspector unless the visitor has asked him to move.
