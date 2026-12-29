# Kling 4.5 - a Claude Code skill

**What it makes:** 3-45 second videos with sound from Kling 4.5 Preview. It is especially good at anime (fights, slice of life, manga panels brought to life), clips that go from a first picture to a last picture, and scenes built from up to 9 reference images. Claude writes the prompt the way Kling reads it, shows the price, makes a cheap 480p draft, and finishes the one you like at 1080p.

## What you need
- **Claude Code** and **Node 18+**. ffmpeg (for checking clips) is recommended.
- **One** of these providers:
  - **fal**: account at fal.ai with credit. Uses the genmedia CLI, or a `FAL_KEY`.
  - **Pika**: an API key from dev.pika.art (`PIKA_API_KEY`).
  - **Higgsfield**: the Higgsfield CLI logged in, or an `HF_API_KEY`.
- **Cost:** about $0.07 per second for a 480p draft and $0.25 per second for 1080p (list prices, December 2026). A 5 second draft is about $0.33. Higgsfield charges credits from your plan. The skill always shows the price and waits for your yes.
- Optional: if you already pay for Kling, the official `kling` CLI can use your Kling credits instead (see SKILL.md).

## Install
Paste this into Claude Code:

```
Install the kling-4-5 skill: clone https://github.com/guyaga/kling-4-5 into ~/.claude/skills/kling-4-5 (on Windows %USERPROFILE%\.claude\skills\kling-4-5). Then run node ~/.claude/skills/kling-4-5/setup.mjs and tell me what is connected and what I still need. If no provider is connected, help me connect fal (genmedia CLI) step by step.
```

## First requests to try
- "Make a 5 second anime clip of a girl on a school rooftop at sunset, wind in her scarf. Draft first."
- "Here's a manga panel (panel.png). Bring it to life with Kling, 8 seconds, keep the ink look."
- "I have first.png and last.png. Make a Kling 4.5 clip that gets from one to the other in 6 seconds."
- "Write a 15 second sakuga duel prompt for Kling 4.5 in 21:9, then price it."
- "The draft is good - finalize it at 1080p."

## What's inside
- `SKILL.md` - when to use Kling, modes, prompt shape, anime, the run steps.
- `references/prompting.md` - the full prompting guide (Pika, Runware and Kling's own notes) with a faults table.
- `references/anime.md` - anime patterns and six copy-paste prompts.
- `references/providers.md` - endpoints, prices and CLI commands for fal, Pika and Higgsfield.
- `video.mjs` - the runner: `price`, `run`, `status`, `finalize`. Price first, never submits a job twice, saves jobs in `<out>/jobs.json`.
- `setup.mjs` - checks Node, ffprobe and each provider; `--install` installs the CLIs.

## Works with
- **10d10s-day04-video-generation** - the entry pack that picks between Seedance, Happy Wan and Kling for a job.
- **storyboard-studio** - plan the scenes, approve them, and it hands off `<project>/handoff.json`. This skill reads that file and makes each scene.
