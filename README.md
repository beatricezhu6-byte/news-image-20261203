[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/beatricezhu6-byte/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/beatricezhu6-byte/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# The World in One Day — 3 December 2026

A one-page newspaper front page that sums up the world news of
Thursday, 3 December 2026, in a single image. Seven stories from four
regions, set as a classic broadsheet: a big masthead, one lead story
with an illustration, six shorter stories in two columns, and a strip
of three numbers that tell the day at a glance.

## The stories

- **Lead, Middle East:** an oil tanker blew up in flames after
  striking a mine as it left the Strait of Hormuz off its approved
  course. Iran's Revolutionary Guards reported the blast; the ship
  was sailing under American air cover and its name has not been
  released.
- **Ukraine:** a Russian drone hit the roof of a shopping centre in
  Obolon, Kyiv. Four people were killed and the city declared a day
  of mourning.
- **Israel:** the prime minister-elect's coalition bid is back on
  course to unseat Netanyahu as allies break ranks.
- **Europe:** Denmark and France agreed to work together on nuclear
  deterrence in the face of Russian threats.
- **Markets:** Bitcoin dropped as much as 14% to below $51,000, a
  two-year low, after a US warning on encryption.
- **Norway:** Labour refused Nobel committee chair Frydnes a second
  term — the first such ouster in 125 years — days before the Peace
  Prize ceremony.
- **Asia:** Nepal formally declared 3,915 people missing after
  August's glacial floods dead, three months on.

## How the image is made

`frontpage.html` holds the whole page: text, layout and artwork.
Everything is inline — plain CSS plus small hand-drawn SVG pictures —
so the page needs no network access and no outside files.

`main.ts` opens that page in a local Chromium and screenshots it to
`entry.png` (1024 x 1024). Run it with:

```sh
node main.ts
```

or with `npm run render`. Rendering twice produces a byte-identical
file, so the image is reproducible from the source alone.

## Files

- `frontpage.html` — the front page itself
- `main.ts` — renders the page to `entry.png`
- `entry.png` — the finished front page
- `package.json` — project metadata and the render script
