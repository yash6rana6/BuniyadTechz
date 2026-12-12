# Task: redesign the whole Buniyad Techz website

You are working in the `frontend` folder of a Next.js App Router site. Redesign every page, including the home page. When you finish, nobody should recognise the old layout.

## Who this is for

Buniyad Techz is a software and web development studio in Moradabad, India. It sells six services: web development, AI integration, custom software, landing page design, admin panels and full stack web apps. It is also planning two products of its own: Pariksha Pillar (exam preparation) and a School Management System.

The visitor is usually a business owner or school administrator, not a developer, and is often on a phone. Within five seconds they should know three things: this company builds websites, software and AI tools; the work looks good; and how to get in touch. The main action everywhere is starting a project enquiry.

The old design looked like an interior design or architecture studio. Avoid that. Do not use building, room, stone or blueprint themes in the layout.

## Before writing code

- Read `AGENTS.md` and the relevant guides in `node_modules/next/dist/docs/`.
- Read `app/page.tsx`, `app/[...slug]/page.tsx`, every file in `components/` and `data/`, and `microfrontends/contact/src/contact.js`.
- Look at the images in `public/images/generated/`, both day and night, and any files in `design/incoming/`.
- Run the site and look at the home page, `/about`, `/services/ai-integration` and `/contact` in both themes.

## Rules that must not be broken

1. **Never edit, recompress, rename, overwrite or delete the 22 existing files in `public/images/generated/`**, even after new artwork replaces them on the site. Record their SHA-256 hashes before you start and compare them at the end.
2. Put no CSS filter, colour tint or blend mode over any artwork. Text must be readable because it sits on the empty part of a painting or on a solid surface.
3. Keep every route, the API, the MongoDB code, the contact form's behaviour and the light/dark toggle working, including its saved choice and system default.
4. Keep the wording in `data/`, except for the changes named in this document. Do not invent clients, statistics, reviews, prices or finished projects. Both products must always be described as upcoming.
5. Do not add a UI kit or an animation library. `framer-motion` is installed, but CSS is enough here.

## The idea: show the software

Every page shows what the company makes, in two ways:

- **Painted scenes.** Each page opens with a full-width painting of real-looking software on screens. The heading, intro and button sit directly on the painting's empty wall, not in a separate beige box beside it. This replaces the 50/50 split hero on every page.
- **Working samples.** Each service has one small interface that visitors can use, built in HTML and CSS. It proves the skill instead of describing it. This is the most memorable part of the site, so spend the most care here.

### The six working samples

Give each a visible label, "Sample", so nobody takes it for a client project. Use clearly fictional, generic data. Each needs one obvious interaction, full keyboard support and a sensible starting state that looks good without any interaction.

| Service | Sample |
|---|---|
| Web Development | A small website preview with Desktop, Tablet and Phone buttons. The layout rearranges to fit the chosen size. |
| AI Integration | A customer message arrives and the assistant drafts a reply. The visitor chooses "Approve reply" or "Edit reply". The replies are scripted: do not call an AI service, and say it is a scripted sample. |
| Software Development | A job moves through New, In progress and Done with a button, and its history updates. |
| Landing Page Design | One landing page with a switch between "Unclear" and "Focused" versions, showing how one message and one action improve it. |
| Admin Panel Development | A small orders table that can be searched and filtered by status, with totals that update. |
| Full Stack Web Development | A short booking form on one side. Submitting it adds a row to the team's view on the other. Nothing is saved or sent. |

Build them as separate client components, each loaded only where it is used. On phones they must be designed for the small screen, not shrunk.

## Colour

These values come from the artwork. Define them once as CSS variables and use no others, apart from form error and success colours.

| Role | Day | Night |
|---|---|---|
| Page background | `#F4E3CE` cream | `#23221F` charcoal |
| Second surface | `#ECD2B3` warm cream | `#2D2D2C` |
| Strong surface | `#5D592F` olive | `#3F3D25` deep olive |
| Warm surface | `#CFB18F` sand | `#4B3A2A` walnut |
| Main text | `#262A22` | `#F4E3CE` |
| Secondary text | `#5A4A33` (use main text on sand) | `#CFBAA5` |
| Text on olive | `#F4E3CE` | `#F4E3CE` |
| Main button | `#CF9043` with `#262A22` text | `#D89246` with `#23221F` text |
| Lines | `#B0926E` | `#6D5947` |

Use colour in large areas. Today almost every section is a similar beige, which is why the site looks flat. On the home page at least two full sections should be olive and one sand. Ochre is for the main action and current selection only. Form field borders need 3:1 contrast, so use the secondary text colour for those.

## Type

Replace Georgia, Inter and Plus Jakarta Sans with one family, **Archivo**, loaded through `next/font/google` with its width axis. Remove the Google Fonts `@import`.

- Large headings: weight 600, width about 112%, line height 1.02 to 1.08, letter spacing no tighter than -0.025em, size `clamp(2.5rem, 5.5vw, 5.25rem)`.
- Section headings: weight 600, width about 106%, size `clamp(1.875rem, 3.2vw, 3rem)`.
- Body: weight 400, normal width, 17 to 18px, line height 1.6, at most 65 characters per line.
- Small text: at least 14px, in sentence case.

## Shape and spacing

- Paintings have square corners. Buttons and form fields have a 6px radius, and the working samples have a 12px radius so they read as software. No pill shapes, except inside a sample where a real interface would use one.
- No shadows. Separate things with colour and space.
- Spacing uses multiples of 8px. Sections have about 72px of vertical space on phones and 120 to 160px on desktop, and they should not all be equal.
- Use a 12-column grid with a 1360px maximum for text. Paintings may run to the edge of the screen.

## Remove these habits from the current design

- The small uppercase label with a line above almost every heading. Keep one only where it carries real information, such as an article category, and set it in sentence case.
- Numbering such as "01 / 06" and "02 / WHAT WE DO". Keep numbers only for the four steps of the process, where the order is real.
- The ↗ arrow on every link and button. Use none on buttons, and a simple → only on text links that lead to another page.
- The scrolling word ticker and the ✳ symbols.
- Grids of identical bordered cards with a thumbnail, title, text and tags.
- Offset box shadows on hover.

Where this leaves text unused in `data/`, such as `site.marquee` or `ui.scroll`, delete the unused entry.

## Header and footer

**Header:** the logo and name on the left, then Services, Studio, Work and Journal, with the theme switch and "Let's talk" on the right. It sits transparently on the painting at the top and becomes a solid page-coloured bar after scrolling. If any header item falls on a busy part of a painting, use the solid bar from the start on that page. The Services menu opens as one wide panel with the six services and their one-line summaries; focusing or hovering a service shows its painting beside the list. Menus must close on Escape, on an outside click and after choosing a link. On phones, the menu is a full-screen olive panel with large links.

**Footer:** the `footer-start` painting at full width, with the invitation heading and link on its empty wall. Below it is an olive area with the navigation, email, phone, location and copyright.

## Home page

Every section gets new artwork or a working sample. Order:

1. **Hero.** `home-hero` fills the first screen, with the text on its empty left wall.
   - Heading: "We build websites, software and AI tools."
   - Paragraph: "Bring us the messy first idea. We'll help make it real."
   - Buttons: "Start a project" goes to the contact section, and "See our services" goes to the services section.
   - Remove the old "Make your next move." heading, the small label and the strip of text at the bottom. Update the page description in the metadata to match.
2. **Services.** Directly after the hero. Not cards. On desktop, a large image stays in view on one side while the six services are a list of large names with their summaries on the other. Hover, focus or scrolling to a service changes the image to that service's painting. Each row is one link. On phones, each service is an image followed by its name and summary.
3. **Try it.** Olive section with the Admin Panel working sample at a large size, the heading "Try a small piece of what we build." and a link to that service.
4. **Studio.** `home-studio` painting at full width, with "It starts with a good foundation." and its paragraph on the empty wall.
5. **Process.** Sand section. Listen, Sketch, Ship and Stay as four clear steps in a row joined by one line. On phones they stack.
6. **Products.** Pariksha Pillar and School Management System as two large rows with their own paintings on alternating sides, both marked "Upcoming".
7. **The bigger picture.** `home-connected` painting, with "The best ideas connect." and its text on the empty wall.
8. **Client quote.** Olive section with a large quote, the name and the role.
9. **Toolkit and questions.** One section with two columns: the toolkit as plain grouped text, and the FAQ as accessible disclosures.
10. **Journal.** One large lead article with its painting and the other two as rows with small paintings beside it.
11. **Contact.** The form on a solid surface next to the heading, email, phone and location.

The "Make it look good. Make it work harder." statement may introduce section 3 or 5. Merge the two old editorial interludes and the "Inside the workshop" text into the sections above, but keep a way to reach the pages they link to.

## Inner pages

All use the full-width painted hero described above, with the text side shown in the table under "New artwork". After the hero, every page type has its own layout:

- **About:** mission and vision as two large statements on olive, not cards. Then "Curiosity before code." with its three points beside the `home-studio` painting. Then the toolkit as plain grouped text.
- **Services:** six wide rows with alternating image sides and varied image widths. Each row shows its own service painting, summary and tags as plain text.
- **Service detail:** the working sample comes directly after the hero at a large size. Then a two-column section with "What goes into it" as a clean checklist and "A good fit for" in a sand panel that stays in view while scrolling. Then the process as three connected steps. End with three related services as large text links with a small painting each.
- **Work:** the two upcoming products as two near-full-height sections, each with its own painting.
- **Product detail:** stage and audience stated plainly below the hero. Show the modules as the menu of an app: a list on one side and the selected module's name at a large size on the other. Do not invent descriptions or finished screens. Goals follow as large sentences.
- **Clients:** the testimonial comes directly after the hero at a large size, then the collaboration points.
- **Contact:** the form must be visible without scrolling at 1440 x 900. Put it on a solid surface next to the hero text, over the painting if needed. Below the hero, show the three prompts for a useful first message.
- **Journal, category, tag and author pages:** a large lead article, then the rest as rows with a painting, category and title. Topic links work as simple filters, with the current one clearly marked.
- **Article:** a comfortable reading column of about 68 characters with a list of sections beside it on desktop. Set the takeaway large on olive. Finish with the other articles.
- **At a glance:** three facts set very large. Use only the figures already in `data/`.
- **Colophon:** show the real colours, type sizes, buttons and form fields of this site as a small design system, and one painting in its day and night versions side by side.
- **Privacy and Terms:** a shorter hero and a plain, highly readable text layout.
- **404 and error:** a full-screen painting with the message and buttons on its empty wall.

Keep the remaining text blocks from `data/pages.ts`, `data/details.ts` and `visuals.pageNotes` on the pages where they appear today, restyled to fit these layouts.

## New artwork

I am generating 29 new scenes, each with a day and a night version. Connect them like this:

| Page | Route | Scene key | Empty wall, where text goes |
|---|---|---|---|
| Home, opening image | `/` | `home-hero` | left |
| Home, inside the studio | `/` | `home-studio` | right |
| Home, the bigger picture | `/` | `home-connected` | left |
| About | `/about` | `about-studio` | left |
| Services | `/services` | `services-devices` | right |
| Work | `/work` | `work-products` | left |
| Clients | `/clients` | `clients-review` | right |
| Contact | `/contact` | `contact-message` | left |
| Journal | `/blog` | `journal-reading` | right |
| At a glance | `/stats` | `stats-overview` | left |
| Colophon | `/colophon` | `colophon-design-system` | right |
| Privacy | `/privacy` | `privacy-secure` | left |
| Terms | `/terms` | `terms-agreement` | right |
| Web Development | `/services/web-development` | `service-web` | right |
| AI Integration | `/services/ai-integration` | `service-ai` | left |
| Software Development | `/services/software-development` | `service-software` | right |
| Landing Page Design | `/services/landing-page-design` | `service-landing` | left |
| Admin Panel Development | `/services/admin-panel-development` | `service-admin` | right |
| Full Stack Web Development | `/services/full-stack-web-development` | `service-fullstack` | left |
| Pariksha Pillar | `/work/pariksha-pillar` | `product-pariksha` | right |
| School Management System | `/work/school-management-system` | `product-school` | left |
| School Website article | `/article/school-website` | `article-school-website` | right |
| School ERP article | `/article/erp-system` | `article-school-erp` | left |
| Portfolio Website article | `/article/portfolio-website` | `article-portfolio` | right |
| Topics, categories and tags | `/blog/tags`, `/blog/category/*`, `/blog/tag/*` | `journal-topics` | left |
| Author page | `/author/buniyad-techz` | `author-desk` | right |
| 404 page | `not-found` | `error-missing` | left |
| Something went wrong page | `error` | `error-repair` | right |
| Footer, every page | footer | `footer-start` | left |

Each is a 16:9 painting. I will place PNG files named `{key}-day.png` and `{key}-night.png` in `design/incoming/`.

- Write `scripts/import-scenes.mjs` using `sharp` (add it as a dev dependency) and an `npm run images` command. It converts each PNG to WebP at quality 88, at most 2560px wide, into `public/images/scenes/`. It must never write to `public/images/generated/`, and it should report missing files and incomplete day/night pairs.
- The script also records which complete pairs exist in a generated data file. **Until a new pair exists, that place must use an existing scene**, so the site always works and never shows a broken image. Use the page's current scene from `data/visuals.ts`, and these for the rest: `hero` for `home-hero`, `webLayout` for `home-studio`, `workflow` for `home-connected`, `webLayout` for the error pages and `meeting` for the footer.
- Except for `hero`, the existing scenes have no empty wall. When one of them is in use, put the text in a solid panel over the image instead of directly on it. Switch automatically once the new image arrives.
- Store for each scene: alt text describing the software shown, the text side and the focal point.
- In rows, lists and previews, crop to the side with the screens, using a square or 4:5 shape. Never show the empty wall in a small image.
- On phones, use the same crop and put the hero text on a solid surface above the image.
- Load only the image for the current theme. At present both versions are requested for every scene. Avoid a flash of the wrong theme on first load, and give only the hero image priority.

## Motion

Keep it small. Motion belongs mainly to the working samples: layouts resizing, rows filtering and steps completing, each within 200 to 350ms. Switching theme crossfades the paintings over 500ms; load the second image when the visitor switches. Links and buttons respond within 180ms. No scroll-triggered fade-ins. With `prefers-reduced-motion`, remove all movement.

## Fixes to include

- `data/media.ts` contains broken characters (`Letâ€™s`, `couldnâ€™t`). Correct the apostrophes.
- Rewrite the Colophon wording about design direction, typography, colour and interaction so that it describes the new design truthfully.
- The contact form lives in a Shadow DOM with its own styles. Update `microfrontends/contact/src/contact.js` and run its build; do not only edit the built file in `public/`. Give its fields visible borders, 16px text and clear focus and error states.
- On a service page, "Start a project" should open the contact form with that service already selected.

## Code structure

The CSS is now about 3,800 lines across three files that override each other. Replace all three instead of adding a fourth layer. Split the large `[...slug]/page.tsx` into one component per page type while keeping the same URLs. Use Server Components unless interaction needs the client. Delete components, styles and data that nothing uses any more, but not the 22 original images.

## Order of work

1. If this folder is not in a Git repository, run `git init`, add `.chrome-*` to `.gitignore`, confirm that `.env.local` is ignored, and commit the current state.
2. Colours, type, header, footer and the image system.
3. Home page, including the Admin Panel sample. Take screenshots and improve it before continuing.
4. Service pages and the other five samples.
5. The remaining inner pages, one type at a time.
6. Contact form, error pages and clean-up.

Commit after each step.

## Finished means

- `npm run lint`, `npm run typecheck` and `npm run build` all pass.
- You have opened every page type at 375, 768, 1440 and 1920px in both themes, looked at the screenshots and fixed what was wrong.
- You have used all six working samples with a mouse, with only the keyboard and at phone size.
- There is no sideways scrolling, no text over a busy part of a painting and no overlapping text.
- Text contrast is at least 4.5:1, or 3:1 for large headings. There is a visible focus ring, and touch targets are at least 44px.
- The 22 original image hashes are unchanged.
- The first screen of the home page says what the company does, and no page still looks like the old split hero followed by beige cards.

Finish with a short summary of what changed, what you checked, and which new images are still missing.
