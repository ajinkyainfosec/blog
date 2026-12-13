# Learn with Ajinkya

**Learn. Build. Explore. Share.**

A personal technical journal about cybersecurity and system administration at [blog.learnwithajinkya.dev](https://blog.learnwithajinkya.dev). Jekyll builds Markdown into static HTML. The interface uses CSS and vanilla JavaScript without a frontend build step.

## Run locally

Install Ruby 3.3 and Bundler. On Windows, use RubyInstaller with Devkit or run these commands in WSL.

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000). Run `bundle exec jekyll build` to check the production output in `_site/`. Restart the server after editing `_config.yml`.

## Create an article

Add a file such as `_posts/2025-06-01-my-first-article.md`. Match the filename date to the publication date and choose one category from `_data/topics.yml`. Tags use a YAML list.

```markdown
---
title: "My first article"
description: "A short description for the archive and search engines."
date: 2025-06-01 09:00:00 +0530
category: Linux
tags: [linux, administration]
author: Ajinkya
featured: true
last_modified_at: 2025-06-02 09:00:00 +0530
---

## First section

Write the article in Markdown.
```

Set `featured: true` to make the post eligible for the two featured slots on the home page. Set `last_modified_at` when revising a published article. Both fields are optional. Use second-level and deeper Markdown headings for the table of contents, and add a language after the opening backticks of code fences for syntax highlighting. Articles in the `Projects` category also appear on the Projects page.

The example posts are labeled with `sample: true`. Delete those Markdown files when you are ready to replace them with your own articles. Archive results, related posts, featured and latest lists, sitemap, and RSS update as the site rebuilds.

## Publish with GitHub Pages

1. Commit the site source and push it to the repository’s existing Pages publishing branch.
2. In **Settings → Pages**, verify the source is **Deploy from a branch** and points to the branch and `/ (root)` folder containing this site. If Pages is already publishing the root of that branch, keep the existing setting.
3. Check the Pages deployment in the repository’s **Actions** tab. After deployment, open the custom domain and check the blog archive, an article, `/sitemap.xml`, and `/feed.xml`.

Keep the root `CNAME` file and the existing GitHub Pages custom-domain and DNS settings. GitHub Pages builds the Jekyll source, so publish the Markdown and templates rather than the generated `_site/` directory. [GitHub Pages and Jekyll documentation](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll)

## Site structure

- `_posts/` contains Markdown articles.
- `_data/` defines navigation and categories.
- `_layouts/` and `_includes/` contain shared templates.
- `assets/` contains styles, theme preference, archive search, and article interactions.
- `_config.yml` configures the public URL, article routes, and GitHub Pages plugins.
