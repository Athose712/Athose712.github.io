# Xiaoxu Zheng · Academic Pages

[English](https://athose712.github.io/) · [中文](https://athose712.github.io/zh/)

This site uses the [official Academic Pages Jekyll template](https://github.com/academicpages/academicpages.github.io/tree/c433dbd4f9f8295b9c010e33d764699220abf83b) and its default theme. See LICENSE for the upstream MIT notice. The relevant layouts, includes, Sass and vendor dependencies are kept in this repository. The site uses the native GitHub Pages build, compatible Sass division, a bilingual menu and local SVG icons. The template's sample entries, automation, webfont bundles and unused themes are omitted.

## Updating content

- Edit the affiliation and links in `_config.yml`, and the English and Chinese introductions in `_pages/about.md` and `_pages/zh.md`.
- Add a bilingual record under `_portfolio/` for a project. Its key matches the image name under `images/`. Use a unique position for sorting.
- Add a record under `_publications/` for a research output. Its project field matches the portfolio key. Give the first output for a project the same key for the project backlink. Keep the status distinct from the venue. Titles for unpublished work are descriptive.
- Update `_pages/cv.md`, `_pages/zh-cv.md` and `files/Xiaoxu-Zheng-CV.pdf` together. Navigation labels live in `_data/navigation.yml`.
- The tract illustration is AI-generated. Project diagrams are schematics. None are study data.

## Local preview

With Ruby and Bundler installed, run `bundle install` and `bundle exec jekyll serve`. Open [localhost:4000](http://localhost:4000). Push to main to rebuild GitHub Pages.
