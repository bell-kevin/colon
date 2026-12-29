# Ogden Colon Hydrotherapy (Inside Tract)

The website of Inside Tract, a colon hydrotherapy practice in Ogden, Utah. Visitors can read what each service is, see who should ask a doctor first, call with one tap, or send a message.

Every page is plain HTML and CSS, so it opens fast, works with JavaScript turned off and is easy for search engines to read. There are no packages to install or update.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Home page |
| `/services/` | All services |
| `/services/colon-hydrotherapy/` | Colon hydrotherapy |
| `/services/ionic-foot-bath/` | Ionic foot bath |
| `/services/asyra-feedback/` | Asyra bioenergetic feedback |
| `/about/` | About Lori Underwood |
| `/before-you-book/` | Who should ask a doctor first, and warning signs |
| `/reviews/` | Client reviews |
| `/contact/` | Phone, hours, address and the message form |
| `/privacy/` | What happens to a message |

## Changing the site

You need Node.js 20 or newer, and nothing else.

```bash
npm run dev     # show the site at http://localhost:4173/, rebuilt on every reload
npm run build   # build the site into dist/
npm run check   # check the built site's links, titles and wording
```

| To change | Edit |
| --- | --- |
| Phone, hours, address, form address | `src/site.mjs` |
| The words on a page | the page's file in `src/pages/` |
| Links to health sources | `src/sources.mjs` |
| Colors, type and spacing | `src/styles.css` |
| The mountains at the top, by day and by night | `scripts/draw-hero.mjs`, then `npm run draw` |
| The drawing for each service | `src/pictures.mjs` |

### Light and dark colors

The site follows the visitor's device by default. They can also pick light or dark, with the round button at the top or inside the menu on a phone, and their browser remembers the pick.

Both sets of colors are at the top of `src/styles.css`, and the dark ones are written once: the build repeats them for devices that are set to dark. `src/colors.js` handles the pick, and a short script in `src/layout.mjs` applies it before the page is drawn, so the wrong colors never flash. With JavaScript turned off, the choice is hidden and the site follows the device.

### Wording about health

The site says what a service is and what a visit is like. It does not say that a service diagnoses, treats, cures or prevents anything, and `npm run check` fails on the most common claims of that kind. Client reviews are never reworded: whole sentences are quoted, and `[...]` marks a gap.

## The contact form

The form posts to [Formspree](https://formspree.io), which emails each message on. There is no server to run. If the form's "Restrict to Domain" setting is on in Formspree, the site's address has to be listed there, or messages land in Formspree's spam folder.

## Publishing

Every push to `main` builds the site and publishes it on GitHub Pages. In the repository's settings, under Pages, the source has to be set to GitHub Actions once.

## Fonts

[Petrona](https://github.com/RingoSeeber/Petrona) and [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next), both under the SIL Open Font License. The license texts are in `public/fonts/`.
