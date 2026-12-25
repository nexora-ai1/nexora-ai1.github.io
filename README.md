# Nexora AI

Website of Nexora AI, an independent reseller of AI subscriptions in Bangladesh.

**Live site:** https://shop.nexora-ai-bd.workers.dev/

## Plans

| Service | Plan | Price | Validity |
|---|---|---|---|
| ChatGPT | Shared | ৳300 | 1 month |
| ChatGPT | Go | ৳720 | 1 month |
| ChatGPT | Plus | ৳2,720 | 1 month |
| Claude | Pro | ৳2,720 | 1 month |
| Claude | Max | ৳13,500 | 1 month |
| Claude | Pro · 1 Year | ৳27,000 | 12 months |
| Grok AI | Plus | ৳1,110 | 1 month |
| YouTube | Premium Lite | ৳200 | 1 month |
| YouTube | Premium | ৳320 | 1 month |
| Fliki AI | Basic | ৳1,100 | 1 month |
| Fliki AI | Standard | ৳3,600 | 1 month |
| ElevenLabs | Starter | ৳870 | 1 month |
| ElevenLabs | Creator | ৳3,000 | 1 month |

The website always has the current prices.

## Code

Built with React and Vite. Orders are sent through WhatsApp.

- `app/src/data/plans.js`: plans, prices and features
- `app/src/config.js`: contact and payment details
- `app/src/components/`: page sections
- `index.html`, `assets/`: built site, do not edit by hand

```bash
cd app
npm install
npm run build
```

The build is written to the repository root. Cloudflare deploys it on every push.

Nexora AI is not affiliated with the companies whose plans it sells.
