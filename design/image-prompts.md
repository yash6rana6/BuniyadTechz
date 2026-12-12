# Image prompts: Buniyad Techz

Buniyad Techz builds websites, software, admin panels and AI tools, so **every image puts a digital product on screen first** and the room second. The painted style and colours match the current images.

There are 29 new scenes, including three for the home page. Each needs a **day** and a **night** version, so 58 images in total. The original 22 files stay safely in their folder, and the site uses them only until a new image is ready.

## How to use this

1. Attach these three existing files as style references each time: `web-layout-day.webp`, `operations-day.webp` and `exam-product-day.webp`, all in `public/images/generated/`.
2. Paste the **day** prompt. Regenerate until the empty wall is clean, because the page text sits there.
3. Attach your finished day image first and `operations-night.webp` second, then paste the **night** prompt. It edits the day image, so the two versions line up when a visitor switches theme.
4. Save both as PNG in `design/incoming/`, using the exact filenames shown. The website prompt tells Codex to convert and connect them.

Make **home-hero** first. Once you like it, attach it as a fourth reference for all the others, so the screens look like one family. If you can't make all of them at once, do the home, service and product pages first.

## Check each image before saving it

- Someone who has never heard of you could tell it shows software, and roughly what kind.
- The text side really is empty, with no plant or lamp reaching into it.
- There are no letters, numbers or almost-words on the screens.
- There are no people.
- The day and night versions have the same objects and the same screen designs.
- It still looks good when cropped to a square on the side with the screens.

---

## Home page

### 1. Home, opening image

Used on: `/`. Empty wall: **left**.

**Day.** Save as `home-hero-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A modern software studio desk showing the full range of work. A large monitor in the centre shows a finished website home page: navigation bar, big picture area, heading bars and an ochre button. A laptop to one side shows a business dashboard with a sidebar, bar chart and table. A phone on a stand in front shows a chat assistant with message bubbles. All three clearly belong to the same design family. Behind them are a glass partition, a trailing plant, a brass lamp and a city skyline.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `home-hero-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass desk lamp and the soft cream glow of the three screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 2. Home, inside the studio

Used on: `/`. Empty wall: **right**.

**Day.** Save as `home-studio-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A website going from sketch to finished product, read from back to front. On the wall is a pinned pencil wireframe of a web page. On the oak desk a monitor shows the same page half designed, with a colour palette panel and layer list beside it. In front, a tablet shows the same page finished in full colour. An open sketchbook, a pencil and a brass lamp sit beside them.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `home-studio-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the sketchbook and the glow of the monitor and tablet. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 3. Home, the bigger picture

Used on: `/`. Empty wall: **left**.

**Day.** Save as `home-connected-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: One connected system across several devices. A monitor shows an orders dashboard, a laptop shows an online form, and a phone shows a confirmation screen with a large tick shape. The same ochre card appears on all three screens, making it clear that information moves from one to the next. A brass lamp and a small plant stand behind.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `home-connected-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp, with the ochre card glowing gently on each of the three screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

---

## Main pages

### 4. About

Used on: `/about`. Empty wall: **left**.

**Day.** Save as `about-studio-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: The working desk of a small software team. Two monitors sit side by side: one shows a website design, the other shows the same website as neat coloured blocks of structured code, painted as short indented olive, ochre and limestone bars on a cream background. Two keyboards, a shared notebook with screen sketches, two stoneware cups and a brass lamp sit on the desk. A wall behind holds a few sticky notes in cream, olive and ochre.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `about-studio-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp between the two monitors and the soft light of the screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 5. Services

Used on: `/services`. Empty wall: **right**.

**Day.** Save as `services-devices-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: Six kinds of software shown as one orderly display of screens: a large monitor with a website, a second monitor with an admin dashboard, a laptop with a chat assistant, a tablet with a single landing page, another tablet with a business form, and a phone with a mobile app. Each screen has a clearly different layout, but all share the same olive, cream and ochre design. A brass lamp stands at one end.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `services-devices-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the even cream glow of all six screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 6. Work

Used on: `/work`. Empty wall: **left**.

**Day.** Save as `work-products-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: Two software products in development, side by side on one oak desk. On a laptop, an exam practice app shows a question card, four answer options with geometric shapes and a round timer. On a monitor, a school management dashboard shows a weekly timetable grid, rows of attendance dots and a small chart. Pencil wireframes of both lie in front, and a brass lamp stands behind.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `work-products-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the wireframes and the glow of both screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 7. Clients

Used on: `/clients`. Empty wall: **right**.

**Day.** Save as `clients-review-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A design review with a client, just before everyone sits down. A large wall-mounted screen shows a website design with three round ochre comment markers on it. On the oak table below are an open laptop showing the same page, two notebooks, two glasses of water and two chairs slightly pulled back. A brass pendant lamp hangs above.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `clients-review-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass pendant over the table and the glow of the large wall screen. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 8. Contact

Used on: `/contact`. Empty wall: **left**.

**Day.** Save as `contact-message-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: The start of a project conversation. A laptop shows a simple message form with three fields and an ochre button. Beside it a phone shows a chat with a few alternating olive and limestone message bubbles. A notebook is open on a rough pencil sketch of an app screen, next to a stoneware cup, a pencil and a brass lamp. Two comfortable chairs are visible at the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `contact-message-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the notebook and the soft glow of the laptop and phone. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 9. Journal

Used on: `/blog`. Empty wall: **right**.

**Day.** Save as `journal-reading-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A comfortable reading set-up for articles about software. A large tablet on a stand shows an article page with a picture, a heading bar and lines of text painted as thin strokes. Beside it a laptop shows a grid of article cards. Headphones, a notebook with small screen sketches, a stoneware cup and a brass lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `journal-reading-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the gentle glow of the tablet. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 10. At a glance

Used on: `/stats`. Empty wall: **left**.

**Day.** Save as `stats-overview-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: One large monitor showing a very clear, calm report screen: three large summary panels at the top, each with a different simple symbol made of shapes, and below them one rising olive bar chart and one ring chart with an ochre segment. A keyboard, a closed notebook and a brass lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `stats-overview-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the soft light of the report screen. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 11. Colophon

Used on: `/colophon`. Empty wall: **right**.

**Day.** Save as `colophon-design-system-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: The design system behind a website. A monitor shows a page of neatly arranged interface parts: buttons, form fields, switches, cards and a row of colour swatches in cream, limestone, olive, ochre and graphite. Next to it a tablet stands with its screen split down the middle, the same web page in a light theme on one half and a dark theme on the other. Printed swatches, a pencil and a brass lamp lie in front.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `colophon-design-system-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the printed swatches and the glow of both screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 12. Privacy

Used on: `/privacy`. Empty wall: **left**.

**Day.** Save as `privacy-secure-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A laptop showing a simple account privacy screen: a large padlock shape in olive, and below it three rows, each with a switch, one of them ochre. A phone beside it shows a matching padlock and a round unlock ring. A closed olive notebook with an elastic band, a small plant and a brass lamp complete the calm desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `privacy-secure-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the soft glow of the padlock screen. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 13. Terms

Used on: `/terms`. Empty wall: **right**.

**Day.** Save as `terms-agreement-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A tablet lying at a slight angle on an oak desk shows a document screen with thin text lines, two tick boxes and an ochre button. A laptop behind it shows a project plan with a few horizontal timeline bars. A stylus, a closed olive folder and a brass lamp sit beside them.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `terms-agreement-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the tablet and the soft glow of the project plan. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

---

## Service pages

### 14. Web Development

Used on: `/services/web-development`. Empty wall: **right**.

**Day.** Save as `service-web-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: One business website working perfectly on every size of screen. A large monitor, a tablet on a stand and a phone on a stand sit in a row. All three show the same website: navigation bar, large olive hill picture, heading bars, three content cards and an ochre button, rearranged to fit each screen. A keyboard and a brass lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `service-web-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the cream glow of the three screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 15. AI Integration

Used on: `/services/ai-integration`. Empty wall: **left**.

**Day.** Save as `service-ai-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: An AI assistant helping with everyday work. A large monitor shows two connected parts: on one side, a chat conversation with alternating olive and limestone bubbles and a small ochre four-pointed sparkle next to the assistant’s replies; on the other, a simple automation flow of four rounded steps joined by arrows, where the third step has a tick box for a person to approve. A phone beside it shows the same assistant chat. A notebook and a brass lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `service-ai-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the glow of the monitor, with the ochre sparkle slightly brighter than the rest. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 16. Software Development

Used on: `/services/software-development`. Empty wall: **right**.

**Day.** Save as `service-software-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: Custom business software replacing scattered spreadsheets. A large monitor shows a tidy business application with a sidebar, a list of records, an open detail panel and a row of coloured status tags. Beside the monitor a laptop shows how it is made, as short indented olive, ochre and limestone code bars on a cream background. A small untidy pile of printed spreadsheet grids sits at the edge of the desk, next to a brass lamp.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `service-software-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the bright, clear screen of the business application. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 17. Landing Page Design

Used on: `/services/landing-page-design`. Empty wall: **left**.

**Day.** Save as `service-landing-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: One focused landing page as the only star of the picture. A single very large upright display shows a tall one-page website: one bold product picture of an ochre sun over olive hills, two heading bars, one large ochre button, then a row of three benefit symbols and a short sign-up form. A phone in front shows the same page with its ochre button. The desk is otherwise nearly empty, with one brass lamp.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `service-landing-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the strong, clean glow of the tall display. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 18. Admin Panel Development

Used on: `/services/admin-panel-development`. Empty wall: **right**.

**Day.** Save as `service-admin-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: An admin panel that makes a busy operation easy to run. An extra-wide monitor shows an olive sidebar with simple menu symbols, four summary cards, a bar chart, a ring chart and a table with coloured status dots, with one row highlighted in ochre. A tablet beside it shows the detail of that same highlighted row. A keyboard, mouse and brass lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `service-admin-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the calm glow of the wide dashboard. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 19. Full Stack Web Development

Used on: `/services/full-stack-web-development`. Empty wall: **left**.

**Day.** Save as `service-fullstack-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: Every part of one web application in a single view. A laptop in front shows the finished customer screen, an online booking page with a calendar and an ochre button. A large monitor behind shows the system beneath it as a clean diagram: a browser window shape at the top, a row of service boxes in the middle and three cylinder-shaped databases at the bottom, all joined by thin lines. A keyboard and a brass lamp sit beside them.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `service-fullstack-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the glow of both screens, with the connecting lines softly visible. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

---

## Product pages

### 20. Pariksha Pillar

Used on: `/work/pariksha-pillar`. Empty wall: **right**.

**Day.** Save as `product-pariksha-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: An online exam preparation app in use. A large laptop shows a mock test: a question card with a geometric puzzle, four answer options with one selected in ochre, a round countdown timer and a row of small question dots. A phone beside it shows the results screen with a ring score, a rising line and bars for different subjects. A practice notebook with pencil shapes, two sharpened pencils, a cup and an olive task lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `product-pariksha-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the olive task lamp over the notebook and the glow of the laptop and phone. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 21. School Management System

Used on: `/work/school-management-system`. Empty wall: **left**.

**Day.** Save as `product-school-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: School management software in a bright school office. A large monitor shows a dashboard with a weekly timetable in coloured blocks, a student list with round portrait placeholders, rows of attendance ticks and a small fee chart. A tablet beside it shows a simple class attendance screen with large tick buttons. Through the window are a school building and an empty playground. A school bag, a few exercise books and a brass lamp sit nearby.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `product-school-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp, the glow of both screens and a few lit classroom windows outside. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

---

## Journal articles

### 22. School Website article

Used on: `/article/school-website`. Empty wall: **right**.

**Day.** Save as `article-school-website-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A modern school website on a large monitor: a wide picture of a school building with trees, a navigation bar, a calendar block, three notice cards and an ochre admissions button. A phone beside it shows the same school site for parents. A school notebook, coloured pencils and a brass lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `article-school-website-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the cream glow of the monitor and phone. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 23. School ERP article

Used on: `/article/erp-system`. Empty wall: **left**.

**Day.** Save as `article-school-erp-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: One school system with a different view for each person. Three devices stand together: a monitor with a full administration dashboard, a laptop with a teacher’s class timetable and mark sheet, and a phone with a parent’s simple view showing attendance ticks and one ochre notice. A small stack of old paper registers sits closed at the edge of the desk beside a brass lamp.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `article-school-erp-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the glow of the three screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 24. Portfolio Website article

Used on: `/article/portfolio-website`. Empty wall: **right**.

**Day.** Save as `article-portfolio-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A developer’s portfolio website on a large monitor: a round portrait placeholder shape, a heading bar and a grid of six different project pictures, one larger than the others. A laptop beside it shows the open case study for that larger project. A mechanical keyboard, headphones, a small plant and a brass lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `article-portfolio-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp and the glow of the monitor and laptop. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

---

## Shared journal pages

### 25. Topics, categories and tags

Used on: `/blog/tags, /blog/category/*, /blog/tag/*`. Empty wall: **left**.

**Day.** Save as `journal-topics-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A monitor showing a library of articles organised by topic: a row of rounded filter buttons at the top with one selected in ochre, and below it a grid of article cards with small olive, limestone and terracotta topic markers. Printed cards with the same coloured markers are sorted into three small piles on the desk, next to a brass lamp.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `journal-topics-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the sorted cards and the glow of the monitor. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 26. Author page

Used on: `/author/buniyad-techz`. Empty wall: **right**.

**Day.** Save as `author-desk-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A studio writer’s desk. A laptop shows an article being written, with thin text lines, a picture block and a narrow editing toolbar. A second screen shows the app dashboard the article is about. Several notebooks with screen sketches, three different mugs and a brass lamp sit around them. The chair is pushed back as if someone has just stepped away.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `author-desk-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the notebooks and the glow of both screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

---

## Error pages and footer

### 27. 404 page

Used on: `not-found`. Empty wall: **left**.

**Day.** Save as `error-missing-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: A friendly lost-page moment. A large monitor shows an almost empty browser window with a dotted path that wanders across the page, loops once and ends at a small ochre map pin. A phone in front shows a simple ochre home button with a house shape. A paper map, a small brass compass and a brass lamp sit on the desk.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `error-missing-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the map and the soft glow of the monitor and phone. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 28. Something went wrong page

Used on: `error`. Empty wall: **right**.

**Day.** Save as `error-repair-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: Software being calmly repaired. A monitor shows a web page made of blocks with one block slightly out of place and its matching empty space outlined in ochre. A laptop beside it shows a short checklist with most items ticked. An unplugged cable is neatly coiled beside a small screwdriver, a cup and a brass lamp.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The RIGHT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the left 55%. The main screen is centred about 28% across and the screens together fill at least half of the left side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `error-repair-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the coiled cable and the glow of both screens. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty right 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

### 29. Footer, every page

Used on: `footer`. Empty wall: **left**.

**Day.** Save as `footer-start-day.png`

```text
STYLE: Hand-painted illustration, watercolour and gouache over fine pencil linework, on lightly textured warm paper. Realistic perspective and proportions, soft painterly edges, visible paper grain. Match the attached reference images exactly in medium, line weight, colour and level of detail.

SUBJECT: This is for a software company that builds websites, apps, dashboards and AI tools. The digital product on the screens is the hero of the picture. Screens are large, switched on, turned towards the viewer and painted in clear detail, so anyone can tell at a glance what kind of software it is. The room, plants and desk objects are quiet background.

SCENE: The beginning of a new project. A laptop shows a blank browser page with only one ochre plus-shaped button in the centre. Around it are an open notebook with a first rough sketch of an app, a few blank cream and olive sticky notes, a phone, a pencil and a fresh cup of tea. A wide window behind shows a city at golden hour. A brass lamp stands to one side.

COMPOSITION: Wide 16:9 landscape, 2560 x 1440 or the largest available. The LEFT 45% is an almost empty plaster wall with only faint texture and soft shadow, because website text sits there. All objects are in the right 55%. The main screen is centred about 72% across and the screens together fill at least half of the right side, so a square crop of that side still works on a phone. An oak desktop runs along the bottom edge.

LIGHT: Late-morning sun from a large black steel-framed window, casting soft leaf and window-bar shadows on the plaster. No glare or reflections on the screens.

PALETTE: plaster cream #F4E3CE and #ECD2B3, limestone #CFB18F, oak #B0926E, walnut #6F5230, olive green #5D592F, ochre and brass #CF9043, a small touch of terracotta #854C2B, and graphite #342D27 for devices and window frames. Screens use cream backgrounds with olive, limestone and ochre interface shapes. Any blue is limited to pale grey-blue sky or glass. No other colours.

AVOID: people, hands, faces, readable text, letters, numbers, logos, watermarks, real brands or real app designs, photorealism, 3D render look, neon, purple or bright blue, dark code screens, robots, glowing brains, holograms, floating icons, architectural models, stone blocks, clutter. Where an interface would have words, paint plain bars and lines instead.
```

**Night.** Save as `footer-start-night.png`

```text
Edit the first attached image so the same scene is shown at night. Use the second attached image only as a guide to night lighting and colour.

KEEP IDENTICAL: camera angle, crop, image size, the position, shape and size of every object, and the exact design shown on every screen. Add no objects and remove none. Keep the painted watercolour and gouache texture.

CHANGE ONLY THE LIGHT: Any visible sky is deep grey-blue #202D3A, and any distant city has a few warm windows. The main light is the brass lamp over the sketch and the soft glow of the blank page, with a lit city outside the window. Lamp light is warm ochre #D89246 and fades into shadow. Screens stay clear and easy to see, with a cream glow, not blue. Walls in shadow are warm charcoal #2D2D2C to #23221F, never pure black.

The empty left 45% becomes an even, quiet charcoal area, dark enough for cream website text.

AVOID: readable text, letters, numbers, people, new objects, purple or neon light, blue screen glow, heavy blue tint, photorealism.
```

