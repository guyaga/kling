# Prompting Kling 4.5 Preview

Sources: Pika's "Kling 4.5 Preview: Prompt Guide" (pika.art/learn/kling-4-5-preview-prompt-guide), Runware's prompting guide (runware.ai/docs/models/klingai-video-4-5-preview/guides/prompting), Kling's own multi-image guide (`kling skill_catalog` → `kling-45-preview-multi-image-ref-video`), and test runs. Read December 2026. Anime has its own file: [anime.md](anime.md).

## What it is
- 3-45 seconds, 480p or 1080p, six aspect ratios, sound on every clip (dialogue with lip-sync, music, ambience).
- Text only, a first frame, a last frame, or both. Up to 9 reference images (fal, Pika) combined into one scene.
- **480p is a draft.** Like it, then render that same draft at 1080p within 14 days instead of starting over. Draft and final are two charges.
- Best pick for **first and last frame**: the prompt is the in-between.

## Settings win over the prompt
Length, shape and resolution come from the settings. "15 seconds", "vertical" or "4K" in the prompt do nothing. Always set the duration: left empty, some routes choose 30 seconds and bill for it.

## Shape of a prompt
`Story + Beats (action and camera) + Look + Rules`

```
[Who], [where], [doing what]: [the story in one sentence].

0-[x]s: [shot size and camera move]. [One main action.] [How the beat ends.]
[x]-[y]s: [next move or hard cut]. [Action.] [Ending.]
[y]-[end]s: [closing shot]. [Action.] [The final image.]

Look: [style, light, colour, texture].
Rules: [one continuous shot, or hard cuts]. [What stays the same throughout].
Avoid: [the few things that must not appear].
```
A short shot needs only the first two lines. Let the prompt's length follow the clip's length.

## Order of a long brief (Runware)
Scene and look → timed beats → camera → sound → one "Leave out:" line. Keeping the same order every time makes a long brief easy to edit.

- **Outline first, if you like.** A plain story with no camera or timings works: the model picks the shots. There is no seed, so every run differs; once a take works, write its choices (shot sizes, moves, timings) back into the prompt.
- **Size each action to its slot.** "0-3s: one pass of the cloth over the crumbs" fits; three actions in three seconds rush.
- **Camera = move + height + speed + what the shot ends on**, tied to something visible ("dolly in along the counter until the bell fills the frame").
- **Handheld** reads real when you describe the operator: a small overshoot and correction when the subject stops, focus pulled by hand. Name what you don't want: "no mechanical sliding, no sudden shake".
- **Aspect ratio is a creative choice.** Near 21:9 for landscapes and sideways travel with a small subject; 9:16 for one centred, close subject.

## Sound
Every clip comes with a stereo soundtrack; it can't be switched off. Say what you want to hear:
- Dialogue: name the speaker, the language and the delivery, and quote the line. One or two short lines per beat.
  `The chef calls over his shoulder, loud and fast: "Two salmon, walking!"`
- Ambience and effects: "rain on the window, a kettle starts to whistle at 6s".
- Music: name it and when it starts, or write "no music" if you will score the edit later.
- Close with: `Leave out: background music, subtitles, on-screen text, logos.` (keep what you do want).

## The rules that hold up
- **One sentence first**: who, where, doing what.
- **Long clips as timed beats** that add up to the duration, each with one main action and an ending the next beat starts from.
- **"One continuous shot, no cuts"** when you mean it, and let the camera carry every change of place: "the camera follows her through the door and up the stairs."
- **Describe what the camera sees, not a mood.** "One enormous soft light, a hand-painted cobalt backdrop" beats "dreamy".
- **Negatives short and last**, in an "Avoid:" line.
- **Action lands** when each blow has a target and a result, and the camera stays on one side of the fighters.
- **Performance**: lock the camera on the face and give each small reaction its own seconds (eyes, mouth, one breath).
- **Style once, first**, backed by the material (paper, felt, clay, paint), and describe motion in that material too.
- **Quiet pictures** (portrait, product): name the small movements (breathing, a blink, cloth in a breeze) and keep the camera still.

## With frames
- **First frame**: the image sets person, place and look. Describe only what moves, where the camera goes and how it ends.
  *"The swimmer bounces twice on the end of the board, raises her arms and dives in a clean arc. The camera tilts down with her..."*
- **First + last**: describe the change that gets from one to the other, and end with "as in the last frame".
  *"Locked camera. Real tangerines start rolling in through the open window... until the fruit reaches the window sill, as in the last frame."*
- **Last frame only**: write what happens before it; the clip builds toward it.
- On fal the images can be named `@image_1` (start) and `@image_2` (end).

## With references (up to 9)
Name each picture by its number and say what it is: "The skater from @Image1 carves on @Image2 through the subway tunnel in @Image3". Kling may open on a grid of the references; say "the video opens directly on the scene".

## Faults and fixes (official table)
| Fault | Fix |
|---|---|
| Wrong length or shape | Set duration and aspect ratio; the prompt can't change them |
| A long take cuts away | "One continuous shot, no cuts" in Rules; keep the camera moving between places |
| Story runs out early or rushes | Add beats to cover the duration, or shorten it |
| People or props change | Describe each once in full, same name every time, say what stays |
| Ignores the first or last frame | Describe only what moves; end "as in the last frame" |
| Something unwanted appears | Add it to the "Avoid:" line |
| The draft is right but soft | Render that draft at 1080p instead of generating again |

Note: for a long scene with Hebrew speech, or one continuous shot through several places, Happy Wan usually does better.
