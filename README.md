# Wenpeng Mu · Academic Homepage

Personal academic homepage powered by Jekyll and the
[Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) theme.

## Update content

- Add news in reverse chronological order in `_data/news.yml` using `YYYY.MM` dates.
  The `news_limit` setting in `index.md` controls how many entries appear before “Show all”.
- Edit `_data/publications.yml` to manage publications and links.
- Edit `index.md` for biography, research interests, and education.
- Edit `_config.yml` for profile links and site metadata.

The homepage uses `_layouts/academic.html` and `assets/css/academic.css`.
The portrait is served from `assets/WenpengMu-avatar.webp` and the original JPEG is retained.

## Preview locally

```bash
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000`.
