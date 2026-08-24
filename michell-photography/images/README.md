# Photos

Drop web-sized exports here. The filenames the site already expects:

| File                | Where it appears        | Suggested size          |
|---------------------|-------------------------|-------------------------|
| `hero.jpg`          | Full-bleed hero banner  | 2400 × 1600, landscape  |
| `about.jpg`         | About section portrait  | 1000 × 1250, portrait   |
| `portfolio-01.jpg`  | Gallery — tall tile     | 1200 × 1800, portrait   |
| `portfolio-02.jpg`  | Gallery                 | 1400 × 1400             |
| `portfolio-03.jpg`  | Gallery                 | 1400 × 1400             |
| `portfolio-04.jpg`  | Gallery                 | 1400 × 1400             |
| `portfolio-05.jpg`  | Gallery — wide tile     | 2000 × 1200, landscape  |
| `portfolio-06.jpg`  | Gallery                 | 1400 × 1400             |
| `portfolio-07.jpg`  | Gallery — tall tile     | 1200 × 1800, portrait   |
| `portfolio-08.jpg`  | Gallery                 | 1400 × 1400             |

Any file that isn't here yet renders as a labelled placeholder tile, so the
layout still reads while photos are pending. Add the file and the placeholder
disappears — no code change needed.

## Export settings

- **Format:** JPEG, quality 80. Web display doesn't benefit from more, and
  page weight is what visitors actually feel.
- **Long edge:** 2400px for the hero, 1600px for gallery tiles.
- **Colour space:** sRGB. Adobe RGB will look washed out in browsers.
- **Target:** under 400 KB per file. The whole page should land under 3 MB.
- **Strip location EXIF** before publishing, especially for home or venue
  shoots — it embeds GPS coordinates in the file.

## Don't commit RAWs

`.gitignore` already blocks `.CR2/.NEF/.ARW/.DNG/.psd` and the `originals/`
folder. Git handles large binaries badly and GitHub caps repos at 1 GB soft /
5 GB hard. Masters belong in your normal backup, not here.
