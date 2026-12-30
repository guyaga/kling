# Kling 4.5 - a Claude Code skill

**What it makes:** 3-45 second videos with sound from Kling 4.5 Preview. It is especially good at anime (fights, slice of life, manga panels brought to life), clips that go from a first picture to a last picture, and scenes built from up to 9 reference images. Claude writes the prompt the way Kling reads it, shows the price, makes a cheap 480p draft, and finishes the one you like at 1080p.

## At a glance

- **What it makes:** 3-45 second video clips with sound (MP4), as a cheap 480p draft first and then the same take finished at 1080p.
- **Good for:** anime scenes and sakuga fights; bringing a manga panel to life; a clip that goes from a first picture to a last picture; one scene built from up to 9 reference images.
- **Models and tools:** Kling 4.5 Preview, through fal, Pika or Higgsfield (one is enough). Optional: ffmpeg for checking clips, the official Kling CLI if you already pay for Kling, Nano Banana 3 or GPT Image 2.5 for start frames.
- **What you need:** Node.js 18+ and one provider. fal: `irm https://genmedia.sh/install.ps1 | iex` (Windows) or `curl -fsSL https://genmedia.sh/install | sh`, then `genmedia setup`; or a `FAL_KEY`. Higgsfield: `npm i -g @higgsfield/cli`, then `higgsfield auth login`; or an `HF_API_KEY`. Pika: a `PIKA_API_KEY` (no CLI). `node setup.mjs` says what is connected. It does not run without a provider.
- **Cost:** about $0.07 per second for a 480p draft (a 5 second draft is about $0.33) and about $0.25 per second at 1080p. Higgsfield charges credits from your plan. The price is shown before anything is paid.
- **Time:** a few minutes per clip (estimate); longer clips and 1080p take longer.
- **Works with:** the video pack (fal-ai-video-generation), seedance, happy-wan, storyboard-studio, nano-banano-pro, gpt2-image.
- **Install:** Members: copy the install prompt from the skill's page at guyaga.club. Or by hand: `git clone https://github.com/guyaga/kling ~/.claude/skills/kling`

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
Install the kling skill: clone https://github.com/guyaga/kling into ~/.claude/skills/kling (on Windows %USERPROFILE%\.claude\skills\kling). Then run node ~/.claude/skills/kling/setup.mjs and tell me what is connected and what I still need. If no provider is connected, help me connect fal (genmedia CLI) step by step.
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

---

Made by Guy Aga for **Sparta by Guyaga**, the Hebrew-first AI club at https://guyaga.club. Members get the step-by-step video for this skill, the courses, hourly AI news and the community.
