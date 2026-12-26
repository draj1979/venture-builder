# Daily Instagram content playbook (Kartavya Technology)

Goal: every day create ONE feed post (1080x1350) + ONE Story (1080x1920) and publish both to @kartavya7795 automatically. The owner approved fully automatic posting, so the guardrails below are the only review step. Follow them strictly.

## 1. Facts only
- Source of truth for products: `src/data/products.js`, `src/data/partners.js`, and page copy in `src/pages/`. Re-read them each run.
- Never invent features, prices, customers, statistics, awards, partnerships, discounts or timelines. If a claim is not in those files, do not make it.
- NEVER say or imply DPDP compliance happens "within a day" or in any fixed time, even though `products.js` says so (owner instruction 2026-12-21). Say "get ready for / stay compliant with India's DPDP Act" instead.
- DPDP posts: only say what `products.js` says plus well-known general facts (it is India's Digital Personal Data Protection Act; businesses that handle personal data need to comply). No legal advice, no penalty amounts, no deadlines.
- NO phone number in posts or captions (owner decision 2026-12-26; replaces the old 77956 91794 CTA and "Call" footer). Use the website only: www.kartavyatech.com. Footer left side may carry a short note (e.g. TDS note) or be omitted. Company line: Kartavya Technology · Inferex Pvt Ltd.

## 2. Content rotation (by weekday, Asia/Kolkata)
| Day | Type | Notes |
|---|---|---|
| Mon | Product spotlight | Cycle Boliye, Setu, Smartleads, StaffStream, BuzzPilot, DPDP Compliance in order; use `marketing/daily/log.md` to see which was last |
| Tue | Customer problem | Use a `problem` line from products.js as the hook, show the fix |
| Wed | AI tip for small business | Practical, generic, no unverifiable claims |
| Thu | Product spotlight | Next product in the cycle |
| Fri | DPDP awareness | Soft CTA to DPDP Compliance (dpdp.kartavyatech.com) |
| Sat | Capability recap | "Six jobs your business can hand to AI" style, vary headline and layout |
| Sun | Engagement question | Ask which task owners want AI to take over; CTA to call |

Never repeat the same headline within 30 days (check `log.md`).

**Affiliate content (owner decisions 2026-12-26):**
- *Every post:* keep the affiliate mention SHORT: a small amber card ("NEW · AFFILIATE PROGRAM", e.g. "Earn by referring businesses. Free to join.") above the CTA bar, plus 1-2 caption lines pointing to www.kartavyatech.com/affiliates. Do NOT mention any follower requirement (removed by the owner; anyone in India can apply).
- *Alternate days are affiliate-only posts:* when (today - 2026-12-26) in days is even, the whole post (feed + Story) is about the affiliate program, overriding the weekday rotation. Reference render: `marketing/daily/2026-12-26-affiliate/` (headline, 3 cards: 10% monthly commission, free to join, dashboard; "LIMITED OFFER" sticker; CTA "Apply today. Free to join till 31 Dec 2026." with kartavyatech.com/affiliates). Vary headline and cards each time (never repeat a headline within 30 days) using only facts from `src/pages/Affiliates.jsx` (benefits, steps, TDS note) and these owner-approved offer facts: 10% recurring monthly commission and "free to join till 31 Dec 2026" (both appear in the owner's own earlier Instagram posts).
- *Offer expiry:* after 31 Dec 2026 do not say "free till 31 Dec" or "limited offer" unless the owner gives a new date; fall back to "Free to join".
- Never state income amounts or promise earnings. Always keep the footer note "TDS applies as per Indian law" on affiliate-only posts.
- Footnote on commission: the page says the rate may change; keep "10%" only on affiliate-only posts, not on regular-day cards.

## 3. Design rules
- DEFAULT TEMPLATE (owner decision 2026-12-21): `marketing/src/kartavyav3.html` (preview `marketing/kartavyav3.png`). Every daily Story uses it (1080x1920): full white background, playful theme (tilted bordered cards with offset colour shadows, soft rounded icon tiles, yellow squiggle highlight, confetti dots, sticker on the CTA), sober coloured icons (teal, blue, amber, violet, rose, green), original-colour logo with the name right beside it. Copy it to `marketing/daily/YYYY-MM-DD/` and change only the content (headline, cards, icons). Always use the white playful look; do not rotate themes.
- The daily feed post (1080x1350) uses the same style, adapted to 4:5 by tightening spacing and reducing the number of cards. It must look like the same family as the Story.
- Default CTA bar (owner-approved): "Register today. Get free credits instantly." with www.kartavyatech.com and the "FREE CREDITS" sticker; phone 77956 91794 in the footer. This offer comes from the owner, not the repo files. A post may swap in a different CTA (for example a call CTA) only if the content type calls for it.
- Large readable type (headline >= 60px on 4:5, body >= 24px; >= 28px on 9:16). Keep the CTA bar prominent.
- Logo: original colours on the white background (no invert filter). NEVER put the logo in a white circle.
- Fonts: Plus Jakarta Sans or Inter via Google Fonts. Keep everything inside the frame.
- Render with headless Chrome:
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 --virtual-time-budget=8000 --screenshot=OUT.png file://SRC.html` (use 1080,1920 for the Story).
- ALWAYS open each PNG with the Read tool and check: no text cut off, CTA not touching other blocks, number correct, nothing overflows. Fix and re-render. If it cannot be made clean after 3 attempts, skip posting and log why.

## 4. Caption (feed only; Stories have none)
Hook line, 3-6 short lines of value, `🌐 www.kartavyatech.com`, then 5-8 relevant hashtags including #KartavyaTechnology. Max ~900 characters. No claims beyond section 1.

## 5. Publishing steps
1. Save outputs in `marketing/daily/YYYY-MM-DD/` (`feed.png`, `story.png`, sources, `caption.txt`).
2. Upload to the private S3 bucket `kartavya-marketing-flyers-170202974851` (ap-south-1), keys `daily/YYYY-MM-DD/feed.png` and `story.png`: get PUT URLs with the AWS MCP `get_presigned_url` (upload, ContentType image/png), then `curl -X PUT -H "Content-Type: image/png" --data-binary @file URL`. Expect HTTP 200. Never make the bucket public.
3. Get GET (download) presigned URLs (900s) right before publishing.
4. Publish the feed post with `mcp__instagram__publish_image` (image_url + caption). The first call frequently fails with "Media ID is not available": retry ONCE. Before any retry, confirm with `list_media` that the post did not already appear, so you never double-post.
5. Publish the Story with `mcp__instagram__publish_story`. Failures with "The requested resource does not exist" can be transient but an "error" may still have posted: retry at most once and only after waiting a minute. Stories are not listed by the API, so if unsure, do NOT retry a third time.
6. Check the publishing quota with `publishing_limit` first; stop if fewer than 5 remain.
7. Append a line to `marketing/daily/log.md`: date, type, headline, product, feed media id/permalink, story result, any errors.

## 5b. Cloud mode (scheduled routine, no local MCP tools)
The cloud agent has NO Instagram/AWS MCP tools and no Chrome by default. Differences from section 5:
- Secrets come from environment variables: `IG_ACCESS_TOKEN` (Instagram Graph API token) and `IG_USER_ID` (17841478639555960). If either is missing, stop and log it. Never print the token.
- Rendering: use an installed Chrome/Chromium if present (`which google-chrome chromium chromium-browser`); otherwise `npx --yes playwright install chromium` (or puppeteer) and screenshot at the exact sizes. If rendering is impossible, stop and log it.
- Hosting: save the PNGs to `public/daily/YYYY-MM-DD/feed.png` and `story.png`, commit ("Daily Instagram content YYYY-MM-DD") and push to `main`. Wait until `https://www.kartavyatech.com/daily/YYYY-MM-DD/feed.png` returns HTTP 200 with `image/png` (poll with curl, up to ~6 minutes). Do not touch any other file under `public/` or `src/`.
- Publish via the Graph API (`https://graph.facebook.com/v21.0`):
  1. Feed: `POST /{IG_USER_ID}/media` with `image_url` and `caption` → `creation_id`; poll `GET /{creation_id}?fields=status_code` until `FINISHED` (up to ~2 min); then `POST /{IG_USER_ID}/media_publish` with `creation_id`.
  2. Story: `POST /{IG_USER_ID}/media` with `image_url` and `media_type=STORIES` → poll → `media_publish`.
  3. Before any retry, `GET /{IG_USER_ID}/media?fields=id,timestamp,caption&limit=5` to confirm the post did not already appear. Retry each step at most once.
- Image URLs must be the plain public `https://www.kartavyatech.com/daily/...` URLs (they publish reliably; long signed URLs often fail the first time).
- Project overview: `marketing/README.md`.
- Log to `marketing/daily/log.md` (commit and push it with the images). Quota: check `GET /{IG_USER_ID}/content_publishing_limit` first.

## 6. Stop conditions
- If any step fails twice, stop, log the failure, and tell the user. Do not loop.
- Never delete posts, comment, DM, or change the account.
- Do not commit or push git changes unless the user asks.
