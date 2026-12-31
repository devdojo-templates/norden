# Norden

<img src="./thumbnail.png" style="width:100%; height:auto" />

The Norden template for DevDojo.

A calm, photographic coffee house: a split hero under a rotating seal, a full drinks menu with a page for every cup, a drawn neighbourhood map, and five journal entries.

Six pages: Home, Menu, Drink, Journal, About and Visit.

It is written in the HTML syntax of
[DevDojo Framework](https://github.com/thedevdojo/framework).

## What is in it

```
public/              served as it is: images, js, favicon.svg, robots.txt
src/
  pages/             one file for each page
    blog/[posts.slug].html          one page for each entry of posts
    menu/[drinks.slug].html         one page for each entry of drinks
  components/
    layouts/main.html              the page frame: head, nav, footer
    sections/                      the sections pages are made of
    drink-card.html, footer.html, icon.html and the rest  parts every page shares
  data/
    site.json                      the site's name, navigation and settings
    collections/*.json             board, drinks, moments, posts, stats, testimonials and the rest
  css/site.css       the theme: colours, type and motion
template.json        how DevDojo lists the template
thumbnail.png        the picture DevDojo shows for it
```

A section is a file in `src/components/sections/`. It names what it takes in
`<Props />`, and the `.yml` beside it says how DevDojo's editor shows those
fields.

## Running it

With the `devdojo` command from DevDojo Framework:

```bash
devdojo serve
```

serves the site at `http://localhost:8000` and reloads the page as you edit.

```bash
devdojo lint .
```

checks every page and prints anything that does not compile.
