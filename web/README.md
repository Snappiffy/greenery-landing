# Greenery Productions Legal & Support

A React website built with Vite+.

```bash
vp install
bun run dev
```

Open the local URL displayed in the terminal. You can also start the site with `vp dev`.

| Route           | Content                              |
| --------------- | ------------------------------------ |
| `/` or `/terms` | Terms and Conditions                 |
| `/privacy`      | Privacy Policy                       |
| `/support`      | Contact details and email draft form |

The legal pages use the Markdown files in the project root. Draft placeholders are displayed in English and still need confirmation from Greenery. The support form opens a draft in the visitor's email app.

```bash
vp run ready
bun run preview
```

The build generates a static site in `dist/`, with an `index.html` for each route. Serve the directory on a static host that supports directory indexes.
