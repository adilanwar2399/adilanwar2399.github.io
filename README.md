# adilanwar2399.github.io

Source for the personal academic website of Muhammad Pirzada, a PhD researcher in software verification at the University of Manchester.

**Live site:** https://adilanwar2399.github.io

## Pages

- `index.md`: About (home page), laid out by `_layouts/home.html`
- `publications.md`: Publications, built from `_data/publications.yml`
- `projects.md`: Projects, built from `_data/projects.yml`
- `blog.html`: Blog, which lists everything in `_posts/`

## Filling in your details

Each item below appears on the site automatically once it's added. Until then it stays hidden.

| Item | What to do |
| :-- | :-- |
| Photo | Save a square photo (about 400×400 px) as `assets/images/profile.jpg`. It replaces the "MP" initials on the About page. |
| CV | Save it as `assets/files/cv.pdf` and a "Download CV" button appears. Remove your phone number and home address first: the file is public. |
| Google Scholar, ORCID, University profile | Paste each link between the quotes in its `url: ""` line under `external:` in `_config.yml`. |
| News | Add an item at the top of `_data/news.yml`. Markdown works in the text. |
| Papers | Add an entry at the top of `_data/publications.yml`. Mark one `featured: true` to show it on the About page. |
| Projects | Edit `_data/projects.yml`. |

## Writing a blog post

Add a file named `_posts/YYYY-MM-DD-title.md` that starts with:

```yaml
---
title: "Post title"
layout: post
---
```

Leave three blank lines after the first paragraph to mark where the excerpt on the Blog page ends. Once the first post is up, set the "Subscribe" link's `url` to `"/feed.xml"` in `_config.yml`.

## Link-preview image

`assets/images/og-image.png` is the card shown when the site is shared on LinkedIn, Slack or X. Its source is `_src/og-image.svg`; after editing it, re-render with:

```sh
rsvg-convert -w 1200 -h 630 _src/og-image.svg -o assets/images/og-image.png
```

## Credits

Built with [Jekyll](https://jekyllrb.com) on GitHub Pages, using the [Contrast](https://github.com/niklasbuschmann/contrast) theme by Niklas Buschmann (public domain, see `UNLICENSE.txt`). Icons by [Font Awesome Free](https://fontawesome.com) (CC BY 4.0); font PT Sans by ParaType.
