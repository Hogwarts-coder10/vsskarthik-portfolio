# Portfolio

Personal portfolio of V SS Karthik: systems and ML projects, shown in a split-screen master-detail layout (project list on the left, project details on the right). Plain HTML, CSS and JavaScript, with no build step.

## Run locally

```
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure

```
index.html      page shell, header and footer
style.css       layout, colour tokens, fonts
app.js          project data and routing (#project-id)
vercel.json     cache headers for /fonts and /img
fonts/          Geist Serif, Satoshi (WOFF2)
img/            header and footer halftone art
```

## Customise

- **Add or reorder projects:** edit the `P` array in `app.js`. Each entry needs an `id`, `name`, `tags`, `short`, `desc`, `pts` and `repo`.
- **Colours:** change the tokens at the top of `:root` in `style.css`.

## Deploy

Static site, deploys on Vercel with the default settings (framework preset: Other, no build command).

## Licenses

- **Code** (`index.html`, `style.css`, `app.js`, `vercel.json`): MIT, see `LICENSE`.
- **Fonts:** Geist Serif is by Vercel under the SIL Open Font License 1.1. Satoshi is by the Indian Type Foundry, distributed through Fontshare under its own free licence. Neither is covered by the MIT licence.
- **Images** in `img/` and the written content (bio, project descriptions) are not covered by the MIT licence.
