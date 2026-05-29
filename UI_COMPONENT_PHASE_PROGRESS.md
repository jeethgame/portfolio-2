# UI Component Integration Progress

This file tracks the portfolio UI component rollout by phase. Each item includes the intended placement, the implementation approach, and current progress.

## Phase 1: Quick Wins & Core UI

- [x] GithubMorphButton
  - Where: `Home.jsx` hero CTA bar.
  - Previous intent: replace the standard GitHub link with a premium morphing social button.
  - Current implementation intent: keep it simple and neutral by default; when hovered, switch to GitHub color. No floating red/name label.
  - Status: integrated and adjusted.

- [x] LinkedinMorphButton
  - Where: `Home.jsx` hero CTA bar.
  - Previous intent: place next to GitHub and mirror the morphing interaction with LinkedIn brand color.
  - Current implementation intent: keep it simple and neutral by default; when hovered, switch to LinkedIn blue. No floating red/name label.
  - Status: integrated and adjusted.

- [x] Footer social logo buttons
  - Where: `Footer.jsx`, bottom social row used at the bottom of the Home page and globally.
  - Previous intent: bottom logo buttons should match the simpler social button behavior.
  - Current implementation intent: default state stays plain; hover reveals each service color.
  - Status: GitHub, LinkedIn, Email, and LeetCode hover colors updated.

- [x] TextBorderAnimation
  - Where 1: `Home.jsx` section headers.
  - Where 2: `Skills.jsx` category/page headers.
  - Previous intent: wrap headers so an elegant animated border line draws beneath the text when it comes into view.
  - Current implementation intent: use `IntersectionObserver` so the underline animates on scroll reveal, not only on hover.
  - Status: integrated into Home, Skills, Projects, About, and Contact section rules. Animata hover replay behavior was merged into the existing scroll-reveal wrapper.

- [ ] GlowingCard
  - Where: `Skills.jsx` main skill cards.
  - Previous intent: replace static skill containers with cards that track the user's mouse and project a soft spotlight glow near the cursor.
  - Implementation intent: verify the existing `GlowingCards.jsx` behavior, then make every main skill category card use it consistently without making the page visually noisy.
  - Status: pending. Current skills showcase is not the desired direction; revisit later with an altered approach.

- [ ] NeuFollowButton
  - Where: `About.jsx`, "Let's Connect" or newsletter/follow section.
  - Previous intent: use as the primary Follow or Subscribe button with a tactile neumorphic press effect.
  - Implementation intent: find or create the best connect CTA area, replace the current button with `NeuFollowButton`, and ensure click/keyboard states remain accessible.
  - Status: pending.

- [ ] GeometricSplitText / Base Elements
  - Where: `Home.jsx` main hero text or interactive CTA element.
  - Previous intent: use dramatic split text reveals, possibly combined with `BorderBeam` on CTA wrapper cards.
  - Implementation intent: preserve the current hero readability, then use the effect only where it adds motion without distracting from the main headline.
  - Status: partially present on the `HIRE ME` CTA. Animata `SplitText` is now also applied to the Home hero name so letters split on hover.

- [ ] SparkleCursor
  - Where: global app layer, likely `App.js` or root layout.
  - Previous intent: full-screen canvas layer behind the UI, leaving small sparkle/star particles trailing the cursor.
  - Implementation intent: add globally with pointer-events disabled, respect performance, and verify it does not obscure text or buttons.
  - Status: pending.

- [ ] ThemeToggle
  - Where: `Navigation.jsx`.
  - Previous intent: nav bar toggle for smooth transition between light mode and dark HUD mode.
  - Implementation intent: replace dark mode with two light modes: black-and-white mono and colorful solid-color mode.
  - Status: updated. Toggle now switches `BLACK_WHITE` / `COLOR_SOLID`; old black/dark mode tokens were removed from the main design system.

## Phase 2: Showcase & Interactive Components

- [x] BrowserMockup
  - Where: `Projects.jsx`, featured project section.
  - Previous intent: wrap the top/featured project, such as AI Sales Agent or SaaS platform, inside a browser viewport with URL bar, tabs, and controls.
  - Implementation intent: identify the featured project card, replace the image frame with `BrowserMockup`, and keep project actions accessible.
  - Status: integrated on the Projects page featured case-study section.

- [ ] GridHoverHero
  - Where 1: `Projects.jsx`, secondary projects grid.
  - Where 2: `About.jsx`, career timeline.
  - Previous intent: replace the standard grid layout with a 2x2 hover-lift grid that feels modern and floating.
  - Implementation intent: use it first in Projects with four secondary items, then evaluate whether the same interaction fits the About timeline.
  - Status: removed from Projects after design review. Revisit later only if the About timeline or another section needs it.

- [x] ProjectStructurePopover
  - Where: `Projects.jsx`, inside individual project cards.
  - Previous intent: add a "View Details" or "Architecture" button that opens a wobbly tree-view explorer of each project's mock directory structure.
  - Implementation intent: add project-specific structure data, attach a compact Architecture action, and ensure popovers do not collide with card links.
  - Status: integrated on featured and secondary project cards with project-specific mock structures.

- [ ] MouseImageTrail
  - Where: `Projects.jsx` or `About.jsx`, certifications/badges gallery area.
  - Previous intent: feed certificate images to the component so images spawn, scale, rotate, and trail behind the cursor.
  - Implementation intent: use only where there are real certificate/badge visuals; otherwise add data-safe placeholders or postpone.
  - Status: removed from the current cert design. Certifications now use a horizontal marquee instead.

- [x] CertificationMarquee
  - Where: `Skills.jsx`, certifications section.
  - Previous intent: use the Animata marquee component from `npx shadcn@latest add https://animata.design/r/container/marquee.json`.
  - Implementation intent: display certification cards in a horizontally moving row with hover-to-pause behavior.
  - Status: integrated in the Skills certifications area.

- [ ] PixelatedCanvas
  - Where: `Projects.jsx`, secondary project posters/images.
  - Previous intent: wrap secondary project images with a retro pixel shader-style hover effect where pixels attract/swirl around the cursor.
  - Implementation intent: test performance and fallback behavior before using it across multiple project cards.
  - Status: removed from Projects after design review. Currently used as a placeholder rectangular visual panel beside the Home hero name; revisit project-poster usage later only if needed.

- [ ] BrutalTooltip
  - Where 1: `Home.jsx`, Resume / Hire Me button.
  - Where 2: `Contact.jsx`, Submit Message button.
  - Previous intent: wrap primary CTA buttons with a rigid neo-brutalist tooltip and click compression/wobble effect.
  - Implementation intent: add concise tooltip text such as "Download PDF" or "Send message"; verify it works with links and buttons.
  - Status: pending.

## Phase 3: Visual Accents & Dividers

- [ ] WavePatternBackground
  - Where: `Home.jsx`, main hero section background.
  - Previous intent: absolute positioned backdrop behind "Building Systems That Breathe" with looping ocean-ripple movement.
  - Implementation intent: place behind hero content with low contrast and no pointer capture; verify text readability in light/dark modes.
  - Status: pending.

- [x] StripeBackground
  - Where: `Skills.jsx`, section divider between skill categories such as Frontend and Backend.
  - Previous intent: animated diagonal warning-stripe marquee for a mechanical engineering work-in-progress feel.
  - Implementation intent: use as a restrained divider band, not a full section background, to avoid overpowering skill cards.
  - Status: integrated as a slim animated lattice divider on the Skills page.

- [ ] DoodleSocialBar
  - Where: `About.jsx` or `Footer.jsx`.
  - Previous intent: replace standard social icon links with hand-drawn, wiggly SVG displacement-style social icons.
  - Implementation intent: test in About first; keep Footer simpler unless the doodle style fits the whole site footer.
  - Status: pending.

## Working Notes

- We will integrate one component at a time.
- After each component, run `npm --prefix frontend run build`.
- Keep the existing portfolio design language intact: technical, clean, and interactive without turning every section into a heavy animation surface.
- Avoid changing unrelated files or reverting unrelated user work.
