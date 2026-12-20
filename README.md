# Ogden Colon Hydrotherapy (Inside Tract)

The website for Inside Tract, a colon hydrotherapy practice in Ogden, Utah. It is a multi-page site that tells visitors what the practice offers and lets them send a message straight from the contact page.

The site needs JavaScript turned on.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Home page and an overview of the practice |
| `/about` | About the practice |
| `/services` | All three services side by side |
| `/services/colon-hydrotherapy` | Colon hydrotherapy |
| `/services/ionic-foot-bath` | Ionic foot bath |
| `/services/asyra-feedback` | Asyra bioenergetic feedback |
| `/reviews` | Client reviews |
| `/contact` | Contact details and the message form |

## The contact form

The form on the contact page posts to [Formspree](https://formspree.io), which emails each message on. There is no server of our own, so nothing else needs to run for the form to work.

## Built with

React 18, React Router, TypeScript, Vite and Tailwind CSS, with icons from lucide-react.

## Running it yourself

You need Node.js 20 or newer.

```bash
npm ci          # install exactly what package-lock.json lists
npm run dev     # start a local server with live reload
npm run lint    # check the code with ESLint
npm run build   # type check, then build the site into dist/
npm run preview # serve the built site locally
```

Every pull request and every push to `main` runs the lint and the build on GitHub, so a change that breaks the site shows a red check before it is merged.

## Deploying

`npm run build` writes a static site to `dist/`, which is what gets published. The live site is hosted on Netlify.
