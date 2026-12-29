# Anime with Kling 4.5

Kling 4.5 is strong at anime: clean line art that holds from frame to frame, believable cel shading, anime camera grammar, and Japanese dialogue with good lip-sync. Sources: Pika's tutorial "Anime scene with Kling 4.5 Preview" (pika.art/learn/anime-scene-kling-4-5-preview), the general guide in [prompting.md](prompting.md), and test runs.

## Settings
| Setting | Pick |
|---|---|
| Duration | 5-8 s for one moment or a test; 8-15 s for a scene; 20-45 s for a fight or a short story |
| Aspect | 16:9 TV anime, 21:9 film look, 9:16 Shorts / Reels / TikTok |
| Resolution | 480p draft first, then `finalize` the keeper to 1080p (within 14 days) |

## The pattern
1. **Name the style in drawing terms, not "anime style".** Line art (clean thin lines, ink weight), cel shading (two-tone, hard shadow edge), a limited palette, painted backgrounds, animation on 2s, smear frames, speed lines, lens flare, bloom. Put it in a `Look:` line near the end, and add the medium at the top in one phrase ("2D cel-shaded TV anime").
2. **One sentence of who, where, doing what**, then **timed beats**: one main action, one camera move and a clear ending each.
3. **Anime camera grammar** reads as anime by itself: held close-up on the eyes, a fast push-in (snap zoom) on a realisation, a low-angle hero shot, a pan across a still frame, a background-only cutaway (sky, power lines, cicadas), a speed-line background during a dash, an impact frame (white or inverted flash) on a hit.
4. **Sakuga action**: a held key pose before each hit, smear frames on fast swings, an impact frame, debris and dust in the follow-through, then a beat of stillness. Give each blow a target and a result; keep the camera on one side of the fighters.
5. **Dialogue**: name the speaker, the language and the delivery, and quote the line. Japanese lines lip-sync well. One or two short lines per beat. Add "no subtitles, no on-screen text" to Avoid; add your own subtitles in the edit.
6. **Sound**: "no music" if you will score it later; otherwise name the instrument and when it enters.
7. **Rules and Avoid**: `Rules: same line art and flat cel shading in every frame; [name] keeps [hair, outfit] throughout.` `Avoid: 3D render look, photorealism, text, speech balloons, logos.`

**Your own characters only.** Describe them fully once and use the same name every time. Don't ask for named characters, studios or shows from existing anime; describe the drawing style instead.

## From a manga panel or a still
- One panel per shot. Crop out speech balloons and sound-effect lettering first.
- Attach it as the first frame (`--start panel.png`), describe only the motion, and add: "Keep the panel's ink line art and screentone shading."
- A start frame from an image model (Nano Banana 3 or GPT Image 2.5) works the same way: ask the image model for "2D cel-shaded anime frame, clean line art, flat two-tone shading", then let Kling move it.

## First + last frame for action
Make the last frame by editing the first (same characters, same style, same place). Keep the camera fixed for one continuous take, describe the moves in order, and end the prompt with "ending exactly as in the last frame".

## Copy-paste prompts

### 1. Rooftop wind (5 s, 16:9, text-to-video, tested)
```
2D cel-shaded TV anime. A girl with short silver hair and a red scarf stands on a school rooftop at sunset, the wind pulling at her scarf, and turns to face the camera.

0-2s: wide low-angle shot, camera slowly pushes in; her scarf and hair whip sideways in the wind, clouds drift fast behind her.
2-5s: she turns her head toward the camera, eyes narrow with quiet resolve; snap zoom to a close-up of her eyes as lens flare crosses the frame.

Sound: strong wind, a distant school bell, no music.
Look: clean thin line art, flat two-tone cel shading, hand-painted orange and violet sky, limited animation on 2s, soft bloom on the sun.
Rules: one continuous shot, no cuts; same line art and flat shading in every frame.
Avoid: 3D render look, photorealism, subtitles, on-screen text, logos.
```
Test run (fal, 480p, 5 s, about $0.31): clean line art and cel shading, painted sunset sky, scarf moving in the wind, silver hair and red scarf held throughout, no text. The "snap zoom" came out as a hard cut to a medium close-up and then an eye close-up at about 3.5 s, despite "no cuts". If you need a true single take, write "the camera zooms in continuously, no cut" instead of "snap zoom".

### 2. Cozy rain kitchen (12 s, 16:9)
```
2D TV anime slice of life. A young woman with a low brown ponytail cooks curry alone in a small apartment kitchen on a rainy evening; a grey cat watches from the windowsill.

0-4s: medium shot from the side; she chops carrots with quick even strokes, steam rising from the pot behind her.
4-8s: close-up of the pot as she stirs in the roux; it thickens and bubbles; cut to the cat's ears twitching at the sound.
8-12s: medium shot; she tastes from the spoon, smiles and says softly in Japanese: "Yosh, kanpeki." The cat yawns.

Sound: rain on the window, simmering, a soft acoustic guitar enters at 6s.
Look: warm lamp light against blue rain outside, clean line art, soft cel shading, painted background.
Rules: same character design throughout; hard cuts only where written.
Avoid: 3D render look, photorealism, subtitles, on-screen text.
```

### 3. Sakuga duel (10 s, 21:9)
```
2D action anime, sakuga fight. Ren, a swordsman in a dark blue haori, faces Kaito, a tall fighter with a bo staff, on a stone bridge in falling snow.

0-2s: wide side-on shot; both hold their stance, snow drifting between them. A held beat of stillness.
2-5s: Kaito dashes in; speed-line background; he swings the staff at Ren's head. Smear frames on the swing. Ren blocks with the flat of his blade; impact frame, white flash, snow bursts off the railing.
5-8s: Ren spins under the staff and slashes upward; Kaito leaps back, landing in a crouch, sliding through the snow.
8-10s: low-angle hero shot of Ren raising his sword; wind lifts his haori. Hold.

Sound: steel on wood cracks, footsteps in snow, a sharp taiko hit on the impact, no music otherwise.
Look: bold ink line art, hard-edged two-tone shading, desaturated winter palette with red accents, animation on 2s with held key poses before each hit.
Rules: camera stays on the same side of the fighters; same designs in every frame.
Avoid: 3D render look, photorealism, blood, subtitles, on-screen text.
```

### 4. Manga panel comes alive (8 s, 16:9, start frame)
Attach the cropped panel with `--start panel.png`.
```
The figure in the panel crouches on the rooftop edge, then leaps across the gap to the next building, lands in a roll and draws a sword in one motion.

0-3s: hold on the panel's framing; wind moves the coat; she shifts her weight and jumps.
3-6s: the camera tilts up and follows her arc across the gap; speed lines behind her.
6-8s: she lands, rolls and rises drawing the sword; the camera settles on a low angle.

Rules: one continuous shot, no cuts; keep the panel's black-and-white ink line art and screentone shading in every frame.
Avoid: colour, 3D render look, speech balloons, text.
```

### 5. Romance close-ups (15 s, 9:16)
```
2D romance anime. Late night in a tiny ramen shop; Aoi (long black hair, grey hoodie) and Haru (messy blond hair, white shirt) sit side by side at the counter.

0-4s: medium two-shot from behind the counter; steam rises between them; Haru slides his egg into her bowl without a word.
4-8s: close-up on Aoi; she looks down at the bowl, then at him; a faint blush; her eyes shine.
8-12s: close-up on Haru, looking away, scratching his cheek; he says quietly in Japanese: "Tabenai no?"
12-15s: back to the two-shot; she laughs once and bumps his shoulder. A soft piano melody begins at 10s.

Look: warm yellow shop light, neon sign glow through the window, clean line art, soft cel shading, sparkle highlights in the eyes.
Rules: same character designs throughout; hard cuts on the beats.
Avoid: 3D render look, photorealism, subtitles, on-screen text.
```

### 6. Opening-credits pan (6 s, 16:9)
```
2D anime opening sequence. A slow pan across a sunlit train platform in summer; a lone student with a guitar case waits at the edge.

0-3s: slow horizontal pan from the vending machines to the student; cicadas; heat shimmer over the rails.
3-6s: a train rushes through between us and the student, frames of light flicker past; when it clears, petals swirl where she stood.

Look: saturated summer palette, big cumulus clouds, clean line art, flat cel shading, painted background, lens flare.
Sound: cicadas, a passing train roar, no music.
Avoid: 3D render look, photorealism, subtitles, on-screen text.
```

## When anime goes wrong
| Fault | Fix |
|---|---|
| Looks 3D or live action | Add "3D render look, photorealism" to Avoid; describe line art and cel shading more concretely |
| Style drifts mid-clip | Rules: "same line art and flat shading in every frame" |
| Motion is floaty | Ask for held key poses before hits and smear frames on fast swings; animation on 2s |
| Character changes | Describe once in full, same name throughout, say what stays (hair, outfit) |
| Text or balloons appear | Crop them out of the panel; add "no text, speech balloons" to Avoid |
| A "snap zoom" becomes a cut | Write "the camera zooms in continuously, no cut"; anime grammar pulls toward cuts |
| Clip ends early or runs long | Add beats to cover the duration, or shorten the duration |
