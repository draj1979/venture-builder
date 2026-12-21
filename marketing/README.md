# Kartavya Technology marketing: project record

Closed out 2026-12-21. This file records what exists, how it works and how to operate it. No secrets are stored here.

## 1. Flyers (in `marketing/`)
| File | Format | Style |
|---|---|---|
| `kartavya-flyer-dark.png` | 1080x1350 | Dark, product list |
| `kartavya-flyer-light.png` | 1080x1350 | Light, product list |
| `kartavya-flyer-capabilities-light.png` | 1080x1350 | Light, capabilities focus |
| `kartavya-flyer-capabilities-dark.png` | 1080x1350 | Dark, capabilities, bigger type |
| `kartavya-flyer-capabilities-white.png` | 1080x1350 | White, capabilities |
| `kartavya-flyer-mobile.png` | 1080x1920 | Purple gradient, mobile screen |
| `kartavya-flyer-mobile-turquoise.png` | 1080x1920 | Turquoise variant |
| `kartavyav1.png` | 1080x1920 | Default: light mobile. CTA: register at www.kartavyatech.com for free credits instantly |
| `kartavyav2.png` | 1080x1920 | Same as v1 in dark theme |
| `kartavyav3.png` | 1080x1920 | DEFAULT TEMPLATE for the daily routine. Full white, playful, sober coloured icons, original logo with name beside it |

Naming from now on: `<name>v<N>` (kartavyav1, boliyev1, staffstreamv2), light background + mobile layout by default.

Older assets (reseller flyers, WhatsApp posts, e-brochure) were already here and are untouched.

- Sources: `marketing/src/*.html` plus `logo.png` and `base.css`. Edit the HTML, then re-render.
- Render: headless Chrome, `--window-size=1080,1350` (feed) or `1080,1920` (Story/mobile), `--force-device-scale-factor=1`.
- Brand gradient: `linear-gradient(135deg,#d12ab0 0%,#7a2fb4 50%,#4a36b8 100%)`. Turquoise: `#14c2b0 → #0a95a6 → #0a5f8a`.
- Logo rule: no white circle. Original colours on light backgrounds; `filter: brightness(0) invert(1)` on dark/gradient.
- CTA: call 77956 91794. Website: www.kartavyatech.com. Company: Kartavya Technology · Inferex Pvt Ltd.

## 2. Instagram (@kartavya7795)
- 2026-12-21: the 7 flyers were posted as 5 feed posts and 2 Stories. The purple mobile Story's status is unverified; the turquoise one posted.
- Feed caption style: hook line, short value lines, `📲 Call 77956 91794`, `🌐 www.kartavyatech.com`, hashtags.
- IG user id: 17841478639555960.

## 3. Daily automation
- Cloud routine: https://claude.ai/code/routines/trig_01CTvSu3CcvXrMddbKPfx9fz
  - Cron `30 4 * * *` UTC = 10:00 AM IST, enabled. Next run 2026-12-22.
  - Repo `draj1979/venture-builder`, no connectors, model claude-sonnet-5-5.
  - Environment `env_01NERrvdTGhc8rf67ghMoCQy`: holds secrets `IG_ACCESS_TOKEN` and `IG_USER_ID`, and its network policy must allow `graph.facebook.com` and `www.kartavyatech.com`.
- Instructions: `marketing/daily/PLAYBOOK.md` (facts only, weekday rotation, design rules, caption, publishing).
- Log: `marketing/daily/log.md`. Each day's work: `marketing/daily/YYYY-MM-DD/`; hosted images: `public/daily/YYYY-MM-DD/`.
- Flow: render PNGs → commit and push to main → Vercel serves them at www.kartavyatech.com → Graph API container → poll FINISHED → media_publish.
- The routine posts with no approval step. To pause it, disable the routine in claude.ai.

## 4. Operations notes
- Token: a ~60-day user token expires. Replace the environment secret before then, or switch to a non-expiring Page / System User token. If posting fails with an OAuth error, this is the cause.
- Cloud failure behaviour: it stops after two failures, writes a note to the log and does not loop.
- Instagram quirk: the first publish sometimes fails with "Media ID is not available". Check `/media` for the post first, then retry once, so nothing is double-posted.
- Stories are not returned by the media list API.
- Local session cron `cfd10ccd` was deleted so nothing double-posts.
- AWS: private S3 bucket `kartavya-marketing-flyers-170202974851` (ap-south-1, account 170202974851) holds the 7 flyers under `flyers/`. It is no longer needed for the daily flow. Delete it if you want to stop any cost.
- 2026-12-21 history: the first cloud run was blocked by the network policy and did not post. The Boliye spotlight was published manually from the laptop (feed 17989535310132697, Story 17944098819408908). A later cloud re-run correctly detected it was live and did not re-post.
- Content rule: never promise DPDP compliance "within a day" (or any timeline). Older flyers and `src/data/products.js` still carry that line; they were not changed.
