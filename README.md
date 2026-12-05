# Nicholas Leonid portfolio

A static, dependency free portfolio site. No build step, no framework.

## Files

- `index.html` is the home page
- `privacy.html`, `terms.html` and `404.html` are the legal and error pages
- `assets/styles.css` holds the design tokens and named text styles (heading 1 to 6, title 1 to 5, body 1 to 6, button, caption)
- `assets/main.js` handles scroll reveals, the tagline word reveal, the mobile menu, and copy email
- `assets/og.png` is the social sharing image, `assets/favicon.svg` is the favicon
- `assets/CV_Nicholas_Leonid.pdf` is the CV linked from the hero. Replace the file to update it.

## Deploy on GitHub Pages

1. Replace the contents of your repository with these files and push.
2. In the repository, open Settings, then Pages, and set the source to the `main` branch, root folder.
3. After it is live, open `index.html` and change the `og:image` value to the full address, for example `https://your-username.github.io/portfolio/assets/og.png`.

Vercel and Netlify also work. Import the repository and leave the build command empty.

## Editing

- Change colors and spacing only through the variables at the top of `assets/styles.css`.
- Style text with the named classes (`heading-3`, `body-3`, `caption-4`) instead of loose sizes.
- Keep new copy free of hyphens and avoid single words alone on the last line.

## Adding your photo

In `index.html`, find the comment inside `.portrait-frame` and replace the `NL` monogram with:

```html
<img src="assets/photo.jpg" alt="Portrait of Nicholas Leonid" />
```

A 4 by 5 portrait crop works best.

## Pastel card accents

The colored top edge on project cards comes from the `.tone-*` rules in `assets/styles.css`. Delete those five rules to return to plain, evenly bordered cards.
