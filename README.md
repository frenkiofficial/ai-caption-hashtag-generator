<!-- Built by @frenkiofficial — https://github.com/frenkiofficial -->
# AI Caption & Hashtag Generator

Generate scroll-stopping social media captions and smart hashtag sets in seconds — for Instagram, TikTok, Facebook, and LinkedIn. Everything runs in your browser: no sign-up, no API key, no data leaves your device.

**Live demo:** https://frenkiofficial.github.io/ai-caption-hashtag-generator/

## What it does

- **3 caption variants per post** — each with a hook, body, and call to action, in your choice of tone (Playful, Professional, Inspirational, Bold), plus a live character count checked against the platform's recommended limit.
- **Smart hashtag sets** — grouped into Niche, Popular, and Branded, with a tag bank of 40+ tags per platform and keyword-matched tags for your topic. Tap any tag to include or exclude it; the estimated total reach updates live.
- **Best time to post** — posting-time hints and one practical engagement tip for each platform.
- **Surprise me** — loads a random example post from a real small business, so you can see it work instantly.
- **Favorites** — save captions you like; they're stored in your browser and you can copy or remove them any time.

## How to use it

1. Open the demo and describe your post (a product, a topic, anything).
2. Pick a platform and a tone, and tell it who the post is for.
3. Press **Generate captions** — copy your favourite caption and your hashtag set, then post.

No build step, no server: just open `index.html` in a browser, or serve the folder with any static host.

## How it works

Captions are assembled client-side from tone templates (hook + body + call to action) filled with your topic and audience. Hashtags come from a built-in bank with sample reach numbers, matched to your topic's keywords — no AI service or API key needed.

## Files

- `index.html` — the page structure
- `styles.css` — modern minimal styling (light + dark mode)
- `data.js` — platforms, tones, templates, sample topics, hashtag bank
- `app.js` — generation, hashtag toggling, favorites, copy-to-clipboard

---

Built by [@frenkiofficial](https://github.com/frenkiofficial)
