# Providers: setup, endpoints, prices

Checked 29 December 2026. Prices move often; `node video.mjs price ...` shows Pika's live quote and the list prices below. On Higgsfield it asks the CLI for the credit cost.

## Prices per second, list price (USD)

| Model | Resolution | fal | Pika | Higgsfield |
|---|---|---|---|---|
| Seedance 2.6 | 720p | ~0.51 | **~0.24** | credits (CLI) |
| Seedance 2.6 | 1080p | ~1.14 | ~0.60 | credits (CLI) |
| Seedance 2.6 Flash | 720p | ~0.20 | **~0.08** | - |
| Seedance 2.5 | 480p draft | ~0.21 | **~0.10** | credits / API |
| Happy Wan | 480p / 720p / 1080p | 0.05 / 0.10 / 0.20 | same | same (API), credits (CLI) |
| Kling 4.5 | 480p draft / 1080p | 0.066 / 0.246 | same | **0.049 / 0.197** (API) |

- Seedance is billed in video tokens (width x height x 24 fps / 1024 per second), so the figures are close estimates.
- fal sometimes runs discounts per account (Happy Wan was half price in December 2026). The fal page or `genmedia pricing <endpoint>` shows the real rate.
- Happy Wan also bills the seconds of any input video (edit, extend, video references).
- Higgsfield credits can't be compared to dollars without the user's plan price per credit. Don't pretend.

## fal
- **CLI (recommended):** genmedia.
  - Windows (PowerShell): `irm https://genmedia.sh/install.ps1 | iex`
  - Mac/Linux: `curl -fsSL https://genmedia.sh/install | sh`
  - Key: make one at https://fal.ai/dashboard/keys, add credit at https://fal.ai/dashboard/usage-billing/credits, then run `genmedia setup` and paste it. genmedia also reads `FAL_KEY` from the environment.
  - Commands the skill uses: `genmedia upload <file>`, `genmedia run <endpoint> --async --<param> <value>`, `genmedia status <endpoint> <request_id> --result`, `genmedia pricing <endpoint>`.
- **API fallback:** `FAL_KEY`. Queue: `POST https://queue.fal.run/<endpoint>` returns `request_id`, `status_url`, `response_url`. Poll `status_url` until `COMPLETED`, then read `response_url`. Uploads: `POST https://rest.alpha.fal.ai/storage/upload/initiate?storage_type=fal-cdn-v3`, then PUT.
- Endpoints:
  - Seedance 2.6: `bytedance/seedance-2.6/{text-to-video,image-to-video,reference-to-video}`; Flash: `bytedance/seedance-2.6/flash/...`. First frame `image_url`, last `end_image_url`, refs `image_urls`. **Duration is text**: `"5"`.
  - Seedance 2.5 (480p): `bytedance/seedance-2.5/us/...`.
  - Happy Wan: `alibaba/happy-wan/{text-to-video,image-to-video,reference-to-video,edit-video,extend-video}`. `start_image_url`, `end_image_url`, `reference_image_urls`, `reference_audio_urls`, `reference_video_urls`. Duration a number 2-45.
  - Kling 4.5: `kling/v4.5-preview/{text-to-video,image-to-video,reference-to-video,draft-to-video}`. `start_image_url`, `end_image_url`, refs `image_urls` (1-9). Duration 3-45. A 480p result has `draft_id` for `draft-to-video`.

## Pika (cheapest for Seedance)
- **No CLI.** Make a key at https://dev.pika.art/keys (platform page: https://dev.pika.art/agent), add credit, put `PIKA_API_KEY=...` in the skill's `.env`.
- Base `https://api.dev.pika.art`, header `X-API-Key: $PIKA_API_KEY`.
  - Submit: `POST /v1/media/{vendor}/{model}/{function}` with an `Idempotency-Key` header. Returns a job with `id`.
  - Poll: `GET /v1/media/jobs/{id}`: `queued`, `running`, then `completed` (`output.video.url`), `failed` or `cancelled`. The real charge is `billing.charge_micro_usd` once `billing.state` is `settled`.
  - Upload: `POST /v1/media/uploads` with `{content_type, size_bytes}`, then PUT to `upload_url` with the returned headers; use `url`.
  - Free, no key: `GET /catalog/apis`, `GET /catalog/apis/{api_id}?expand=inputs`, `POST /catalog/apis/{api_id}/quote` (same body as the job). Balance: `GET /billing/balance`.
- Endpoints:
  - Seedance 2.6: `bytedance/seedance-2.6/{text-to-video,image-to-video,reference-to-video}`; Flash `bytedance/seedance-2.6-flash/...`. `image_url`, `end_image_url`, `image_urls`, `ratio`, duration a number.
  - Seedance 2.5: `bytedance/seedance-2.5/...` with `draft: true` at 480p, then `bytedance/seedance-2.5/draft-to-video` with `draft_job_id`.
  - Happy Wan: `alibaba/happywan/...` (no dash). `first_frame_url`, `last_frame_url`, `reference_image_urls`, `ratio`.
  - Kling 4.5: `kling/kling-4.5-preview/{text-to-video,image-to-video,reference-to-video-pika,draft-to-video}`. `image_url`, `last_frame_url`; finalize with `draft_job_id`.
- Prompt guides: https://pika.art/learn

## Higgsfield
- **CLI (recommended):** `npm i -g @higgsfield/cli`, then `higgsfield auth login` (opens the browser). If it says "No workspace selected": `higgsfield workspace list`, then `higgsfield workspace set <id>`.
  - Models: `seedance_2_6`, `seedance_2_5` (480p = draft), `happy_wan`, `happy_wan_prime` (4K/HDR), `kling_4_5_preview`. Check with `higgsfield model list --video` and `higgsfield model get <model>`.
  - Price: `higgsfield generate cost <model> ...same flags`. Credits left: `higgsfield account`.
  - Submit without `--wait` (the skill saves the job id), then `higgsfield generate get <id> --json` or `higgsfield generate wait <id>`. Never run `create` again to check a job.
  - Flags: `--start-image`, `--end-image`, `--image-references` (local paths upload by themselves), `--duration`, `--resolution`, `--aspect_ratio`; Seedance needs `--mode omni_reference` when you give any picture, `--mode t2v` for text only. The prompt can come on stdin.
- **API fallback:** key from https://open.higgsfield.ai/api-keys, `HF_API_KEY=id:secret` (or `HF_API_KEY_ID` + `HF_API_KEY_SECRET`). Header `Authorization: Key id:secret`.
  - `POST https://api.higgsfield.ai/<model-path>` returns `request_id`, `status_url`. Poll until `completed` (`video.url`), or `failed`, `nsfw`, `canceled`.
  - Upload: `POST /files/generate-upload-url` `{content_type}`, PUT to `upload_url` with `upload_headers`, use `public_url`.
  - Paths: `alibaba/happy-wan/{text-to-video,image-to-video,reference-to-video}` (`image_url`, `end_image_url`), `kling-video/v4.5-preview/{text-to-video,image-to-video,finalize-draft}` (`draft: true` for 480p), `bytedance/seedance-2.5/...`. Seedance 2.6 is CLI-only on Higgsfield at the time of writing.

## Kling's own plan (optional)
Members who pay Kling directly can use the official `kling` CLI (`kling login`, `kling image_to_video --model kling-video-v4_5_preview ...`). The skill doesn't run it, but the Kling prompt file applies.
