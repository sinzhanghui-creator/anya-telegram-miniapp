# Anya — Telegram Mini App MVP

Anya is a mobile-first Telegram Mini App prototype for a Russian-market AI assistant.

## What is included

- Landing screen for Anya (`Anya — умный AI-помощник в Telegram`)
- Telegram WebApp SDK initialization with safe browser fallbacks
- Chat UI with quick prompts
- Image upload flow placeholder for future vision model integration
- Free-message quota UI
- Pricing modal prepared for Telegram Stars packages
- Telegram share/invite flow

This is a no-build static MVP: HTML + CSS + JavaScript.

## Run locally

```bash
cd anya-telegram-miniapp
python3 -m http.server 8080
```

Open:

```text
http://localhost:8080
```

## Deploy

Telegram Mini Apps require a public HTTPS URL. Good options:

- Vercel
- Cloudflare Pages
- Netlify
- GitHub Pages

After deployment, use the HTTPS URL in BotFather.

## BotFather setup

1. Open `@BotFather` in Telegram.
2. Send `/newbot`.
3. Suggested bot display name: `Anya AI`.
4. Suggested usernames to try:
   - `AnyaAIAssistantBot`
   - `AskAnyaAIBot`
   - `AnyaHelperBot`
   - `MyAnyaBot`
5. Save the bot token privately. Do not commit it.
6. Send `/newapp`.
7. Pick the bot.
8. App name: `Anya`.
9. Short description: `Умный AI-помощник в Telegram`.
10. Add the deployed HTTPS URL.

## Suggested product copy

```text
Anya — умный AI-помощник в Telegram.
Задавай вопросы, отправляй изображения, создавай тексты и решай задачи быстрее.
```

## Next sprint

1. Add a backend API: `/chat`, `/vision`, `/user/quota`.
2. Verify Telegram `initData` on the backend.
3. Connect an AI model provider for text and image understanding.
4. Persist users, messages, quota, and purchases.
5. Implement Telegram Stars payments.
6. Configure bot menu button with `setChatMenuButton`.

## Files

```text
index.html   # Mini App structure
styles.css   # Mobile-first UI
app.js       # Telegram SDK, chat interactions, upload/pricing/share flows
```
