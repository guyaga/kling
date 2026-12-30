---
name: kling
description: Make videos with Kling 4.5 Preview (Kling AI, "Kling 4.5", kling-video-v4_5_preview) on fal, Pika or Higgsfield - anime scenes and fights, manga panels brought to life, first and last frame shots, up to 9 reference images in one scene, 3-45 second clips with sound and lip-synced dialogue. Writes the prompt the way Kling reads it (story, timed beats, look, rules, avoid), makes a cheap 480p draft, then finishes that same draft at 1080p. Always shows the price and waits for a yes; never submits a job twice. Use whenever the user mentions Kling, Kling 4.5, wants an anime or manga-style video, a sakuga fight, a clip that goes from one picture to another (first + last frame), or asks to write or fix a Kling prompt.
---

# Kling 4.5

Kling 4.5 Preview makes 3-45 second clips with sound in one generation, at 480p (draft) or 1080p. It is the pick for:
- **Anime**: clean line art, cel shading, anime camera grammar, Japanese dialogue that lip-syncs. See [references/anime.md](references/anime.md).
- **First + last frame**: you give the opening and closing picture, the prompt is the in-between.
- **Reference scenes**: up to 9 pictures (characters, places, props) combined into one shot.

Pick another model when: the user wants a long scene with Hebrew speech or one continuous shot through several places (Happy Wan is better), or a photoreal cinematic or product shot (Seedance 2.6 is better). Say so in one line and carry on if the user still wants Kling.

## The flow
1. **Understand the shot.** What happens, how long, what shape (16:9, 9:16, 21:9, 1:1, 4:3, 3:4), which pictures exist. If the user has a storyboard project, read `<project>/handoff.json` (from the storyboard-studio skill) and use its scene images and prompts.
2. **Pick the mode** (below) and **write the prompt** (below). Save it to a file, e.g. `prompts/shot1.txt`. Show it to the user.
3. **Price first.** Run `price`, show the number, and ask for a yes. Offer the 480p draft first.
4. **Run the draft** with `--yes` only after the yes. Then `status` to collect it.
5. **Check it.** ffprobe for length and size; a frame sheet you look at yourself (command below). Tell the user what you see, including faults.
6. **Fix or finish.** Fix the prompt and draft again, or `finalize` the approved draft to 1080p (a second charge, price shown first).

## Settings win over the prompt
Length, shape and resolution come from the settings: `--duration`, `--aspect`, `--resolution`. Writing "15 seconds", "vertical" or "4K" in the prompt does nothing. **Always pass `--duration`**: left empty, some routes default to 30 seconds and bill for them. With a first frame, the picture sets the shape.

## Modes
| You have | Flags | Prompt says |
|---|---|---|
| Nothing but an idea | (none), `--aspect 16:9` | the whole scene: who, where, look, beats |
| An opening picture | `--start a.png` | only what moves, where the camera goes, how it ends |
| Opening + closing picture | `--start a.png --end b.png` | the change between them, ending "as in the last frame" |
| Only a closing picture | `--end b.png` | what happens before; the clip builds toward it |
| 1-9 references | `--ref char.png --ref place.png ...` | "The girl from @Image1 runs through the market in @Image2"; add "the video opens directly on the scene" |

A first or last frame can't be mixed with `--ref`. Put the opening picture first in the refs and write "open exactly on @Image1" instead.

Pictures can come from the user, or from an image skill (Nano Banana 3 or GPT Image 2.5). For anime start frames ask the image model for "2D cel-shaded anime frame, clean line art, flat two-tone shading".

## The prompt
```
[Who], [where], [doing what]: [the story in one sentence].

0-[x]s: [shot size and camera move]. [One main action.] [How the beat ends.]
[x]-[y]s: [next move or hard cut]. [Action.] [Ending.]
[y]-[end]s: [closing shot]. [Action.] [The final image.]

Sound: [dialogue in quotes with speaker, language and delivery; ambience; music or "no music"].
Look: [style, light, colour, texture].
Rules: [one continuous shot, no cuts | hard cuts on the beats]. [What stays the same].
Avoid: [the few things that must not appear].
```
- One sentence first. Beats add up to the duration, one main action each, sized to fit the slot.
- Camera = move + height + speed + what the shot ends on.
- "One continuous shot, no cuts" when you want a single take.
- Describe what the camera sees, not a mood.
- Sound is always on. Quote dialogue; one or two short lines per beat.
- Negatives short and last.
- A 5 s shot needs only the first two lines and a Look line.

Full guide, examples and the faults table: [references/prompting.md](references/prompting.md).

## Anime
Kling 4.5 is very good at anime. The short version:
- **Style first, in drawing terms**: "2D cel-shaded TV anime" at the top, and a `Look:` line with line art, cel shading, palette, painted backgrounds, animation on 2s.
- **Anime camera grammar**: held close-up on the eyes, snap zoom on a realisation, low-angle hero shot, background-only cutaway, speed-line background on a dash, impact frame on a hit.
- **Sakuga action**: held key pose before each hit, smear frames on fast swings, impact frame, debris in the follow-through, a beat of stillness. One side of the fighters.
- **Dialogue in Japanese** (or any language) in quotes with the speaker and delivery; "no subtitles, no on-screen text" in Avoid, and add subtitles in the edit.
- **Rules**: "same line art and flat cel shading in every frame". **Avoid**: "3D render look, photorealism, text, speech balloons, logos".
- **A manga panel** as `--start`, cropped clean of balloons, with "keep the panel's ink line art and screentone shading".
- Your own characters only; describe a style, never name existing shows or characters.

Six copy-paste prompts (rooftop, cozy kitchen, sakuga duel, manga panel, romance, opening pan) and an anime faults table: [references/anime.md](references/anime.md).

## Make the video
The bundled runner does price, submit, poll and download. Node 18+, no packages.

```bash
R="$HOME/.claude/skills/kling/video.mjs"

# 1. price (no charge)
node "$R" price --model kling-4.5 --duration 5 --resolution 480p --aspect 16:9
node "$R" price --model kling-4.5 --duration 8 --resolution 480p --start first.png --end last.png

# 2. after the user says yes: submit the draft
node "$R" run --model kling-4.5 --duration 5 --resolution 480p --aspect 16:9 \
  --prompt-file prompts/shot1.txt --name shot1 --out clips --yes

# 3. collect (waits, downloads to clips/shot1.mp4; never submits)
node "$R" status --out clips

# 4. approved draft -> 1080p (second charge; price shown, needs --yes)
node "$R" finalize --name shot1 --out clips
```
- `run` without `--yes` prints the price and stops. Run it once without `--yes`, show the price, ask, then run with `--yes`.
- **Never resubmit.** Every job is saved in `<out>/jobs.json`. A `--name` already there is refused. If a run seems stuck or the session ended, run `status`; don't run again. A new take gets a new name (`shot1b`).
- `--provider auto` (default) picks the cheapest connected provider. Force one with `--provider fal|pika|higgsfield`.
- `finalize` reuses the draft: on fal the saved `draft_id`, on Pika and Higgsfield the draft job. Same scene, sharp. Only within 14 days of the draft.
- Prices and endpoints: [references/providers.md](references/providers.md). Rough list prices: 480p about $0.07/s on fal or Pika, 1080p about $0.25/s. A 5 s draft is about $0.33.

### Check the result
```bash
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration -of compact clips/shot1.mp4
ffmpeg -v error -y -i clips/shot1.mp4 -vf "fps=2,scale=480:-1,tile=4x3" -frames:v 1 clips/shot1_sheet.jpg
```
Look at the sheet. Check style holds, characters stay the same, the ending matches the last frame, no text or logos crept in. Drafts carry small marks in the corners on some routes; the 1080p final doesn't.

## Setup
`node $HOME/.claude/skills/kling/setup.mjs` checks Node, ffprobe, and each provider, and says what's connected. `--install` installs the fal CLI (genmedia) and the Higgsfield CLI. You need one provider:
- **fal**: genmedia CLI (`genmedia setup`) or `FAL_KEY`.
- **Pika**: `PIKA_API_KEY` (REST only).
- **Higgsfield**: `higgsfield auth login`, or `HF_API_KEY` for the API.

Keys go in the environment or in `.env` next to this file (see `.env.example`). Never print a key.

### Optional: your own Kling plan
If the user already pays for Kling, the official Kling CLI spends their Kling credits instead:
```bash
npm i -g @klingai/cli-global      # mainland China accounts: @klingai/cli-cn
kling login                       # browser sign-in, no keys
kling who_am_i                    # shows models and options for the account
kling image_to_video --model kling-video-v4_5_preview --image first.png --tailImage last.png \
  --duration 5 --resolution 480p "PROMPT" --poll=600
kling query_tasks <generationId>  # check a task; never re-run to check
```
Always set `--duration` (the default is long). Kling's own multi-image guide: `kling skill_catalog`, entry `kling-45-preview-multi-image-ref-video`. The runner doesn't use this route; run it directly, with the same price-first rule (credits shown by `who_am_i`).

Part of Sparta by Guyaga (https://guyaga.club). If you copy or adapt this skill, keep this credit.
