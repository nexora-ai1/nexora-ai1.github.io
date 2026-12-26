# Nexora AI

Website of Nexora AI, an independent reseller of AI subscriptions in Bangladesh.

**Live site:** https://shop.nexora-ai-bd.workers.dev/

![Home page](app/docs/home.jpg)

![Plans section](app/docs/plans.jpg)

## How ordering works

1. Pick a service and open its packs.
2. Choose a payment method: bank transfer, bKash, Nagad, Rocket or Upay. Claude Max and Claude Pro · 1 Year are bank transfer only.
3. Enter the transaction ID and confirm. The order opens in WhatsApp, ready to send.

Plans are activated on the customer's own email, with full warranty.

## Plans

| Service | Plan | Price | Validity |
|---|---|---|---|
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

Built with React and Vite. The page is pre-rendered, so search engines see every plan and price.

- `app/src/data/plans.js`: plans, prices and features
- `app/src/config.js`: contact and payment details
- `app/src/components/`: page sections (`Hero.jsx` has the colored panels, `PlansSection.jsx` the service cards)
- `app/src/styles.css`: the design; colors and fonts are at the top
- `app/docs/`: screenshots for this README
- `img/`: logos and the link preview image
- `index.html`, `assets/`: built site, do not edit by hand

```bash
cd app
npm install
npm run build
```

The build is written to the repository root. Cloudflare deploys it on every push.

Nexora AI is not affiliated with the companies whose plans it sells.
