# Pair & Peer: The Twinlight Gallery

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nexrodestro/pair-and-peer-twinlight/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nexrodestro/pair-and-peer-twinlight/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game for the desktop browser,
built for [make.fun's best spot the difference game competition](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Static files only, no network requests, keyboard + mouse.

Four gallery rooms — **Harbor Dawn**, **Night Market**, **Alpine Cabin**
and **Coral Reef** — each hang a painting beside its lying twin. Every
room hides 9 named differences (a sail turns orange-striped, the roof
cat slips away, the owl closes its eyes, gold spots appear on the
turtle…); the difficulty picks a prefix of them: **Cozy 5 / Classic 7 /
Sharp 9**, with 210/180/150 seconds and 4/3/2 hints.

## How it plays

- Two gilt-framed panels side by side, labelled ORIGINAL and THE TWIN.
  All art is procedural canvas with a seeded RNG, so the twins are
  pixel-identical except for the active mutations.
- Click a difference on **either** panel: a gold pulsing ring, white
  outer ring and green ✓ badge appear mirrored on both, the message
  bar names the lie ("Found: the awning stripes swapped. · 4 to go."),
  and the big gold **N LEFT** counter, found pips and score update.
- Score is 100 + streak bonus; wrong clicks flash a red ✕, shake the
  panel and cost 5 seconds and 40 points; clicking an already-found
  difference is free.
- **Hint** (button or `H`, −60) sends a cyan ripple across both panels
  at an unfound difference. Timer turns red under 30 seconds; timeout
  loses, clearing a room banks a +5/second time bonus and advances the
  gallery progress (n/4).
- Menu with room cards and difficulty pills over a live twin preview,
  pause overlay, win/lose screens, hover ring, synthesised WebAudio
  (found chime, wrong buzz, hint arpeggio, win fanfare, lose descent).
- Keys: `1–4` rooms · `H` hint · `P`/`Space` pause · `R` restart ·
  `M` mute · `Esc` gallery · `Enter` start/next room.

## Layout

- `game/index.html` — the whole game (canvas scenes, HUD, input, audio)
- `main.ts` — Node 22 hand-in program (copies `game/` + `screenshots/`,
  writes `dossier.json`)
- `vendor/makefun-game.ts` — make.fun kit library, unchanged
- `screenshots/` — four 1280×480 real renders, one per room, each
  showing found markers, several differences still unfound and the
  remaining counter (one shot on Sharp)
- `serve.ts` — local static server; `shots.json` — screenshot staging

## Run it

```sh
node serve.ts            # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Source: https://github.com/nexrodestro/pair-and-peer-twinlight ·
Competition: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

## Verification

- Built-in self-test (`game/index.html?test=1`): all 12 room ×
  difficulty combinations are winnable by clicking every difference
  alternating panels, wrong clicks are always penalised, hints always
  fire, pause blocks clicks, timeout loses.
- Screenshots are real headless-Chrome renders of the staged states in
  `shots.json`, each 1280×480 and ≤ 256 KiB; rendering the same shot
  twice is byte-identical.
- Hand-in determinism: two `MAKEFUN_OUTPUT_DIR=… node main.ts` runs
  produce byte-identical output (`diff -r` clean).

## License

MIT — see `LICENSE`.
