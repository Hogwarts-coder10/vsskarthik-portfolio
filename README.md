# Portfolio

Personal portfolio of V SS Karthik: systems and ML projects on one continuous scrolling page. Plain HTML, CSS and JavaScript, with no build step.

## Run locally

```
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure

```
index.html      page: header, hero, work, focus, contact, footer
style.css       layout and colour tokens, fonts, header/footer art
app.js          your details and project data at the top, rendering below
vercel.json     cache headers for /fonts and /img
fonts/          Geist Serif, Satoshi (WOFF2)
img/            header and footer art, project screenshots
```

## Customise

- **Add or reorder projects:** edit the `P` array at the top of `app.js`. Each entry needs an `id`, `name`, `tags`, `short`, `desc`, `pts` and `repo`. Add `imgs` for screenshots and `live` for a live link. The order of the array is the order on the page.
- **Colours:** change the tokens at the top of `:root` in `style.css`.

## Deploy

Static site, deploys on Vercel with the default settings (framework preset: Other, no build command).

## Licenses

- **Code** (`index.html`, `style.css`, `app.js`, `vercel.json`): MIT, see `LICENSE`.
- **Fonts:** Geist Serif is by Vercel under the SIL Open Font License 1.1. Satoshi is by the Indian Type Foundry, distributed through Fontshare under its own free licence. Neither is covered by the MIT licence.
- **Images** in `img/` and the written content (bio, project descriptions) are not covered by the MIT licence.
