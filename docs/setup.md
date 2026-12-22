# Setup

Every workflow needs two things: **credentials**, which you connect inside n8n, and **variables**, which n8n reads from its environment.

## Variables

Copy `.env.example` to `.env`, fill in what you need and start n8n with it:

```bash
docker run -it --rm -p 5678:5678 --env-file .env -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

If `$env` shows "access denied", your n8n blocks environment variables in nodes. Start it with `N8N_BLOCK_ENV_ACCESS_IN_NODE=false`. Anyone who can edit workflows on that n8n can then read them. If you can't change the setting, for example on n8n Cloud, type the values into the nodes instead, and don't share that export.

| Workflow | Variables |
| --- | --- |
| Voice Assistant for Telegram | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `TWILIO_FROM_NUMBER`, `CALL_TO_NUMBER`, `OWNER_EMAIL` |
| Voice Assistant with Gemini | `TELEGRAM_BOT_TOKEN`, `TWILIO_FROM_NUMBER` |
| AI Assistant over HTTP | `PPLX_API_KEY`, `TWILIO_FROM_NUMBER`, `EMAIL_FROM_ADDRESS` |
| Gmail Triage Assistant | `TELEGRAM_CHAT_ID` |
| Gmail Summarizer for Telegram | `OWNER_EMAIL` (the sender whose email it summarizes) |
| Receipt OCR for Telegram | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `OCR_SPACE_API_KEY` |
| Receipt OCR for WhatsApp | `WHATSAPP_PHONE_NUMBER_ID`, `OCR_SPACE_API_KEY` |
| Stock Insight Bot for Telegram | `NEWSDATA_API_KEY` |

## Values to set in the nodes

- **Both receipt workflows:** choose your own folder in *Upload to Google Drive* and your own sheet in *Append to Google Sheets*.
- **Voice Assistant for Telegram:** edit the names and addresses in *Map Email Contact*, and replace `YOUR_N8N_HOST` in *Twilio Call1*.

## Where to get each key

| Service | Where |
| --- | --- |
| Telegram | Message [@BotFather](https://t.me/BotFather) to create a bot. Your chat ID is `message.chat.id` in the Telegram Trigger output. |
| Perplexity | [API settings](https://www.perplexity.ai/settings/api) |
| Gemini | [Google AI Studio](https://aistudio.google.com/apikey) |
| Twilio | [Console](https://console.twilio.com) |
| OCR.space | [Free API key](https://ocr.space/ocrapi) |
| NewsData.io | [Dashboard](https://newsdata.io) |
| WhatsApp | [Meta for Developers](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started) |
| Gmail, Calendar, Drive, Sheets | Google OAuth, from inside n8n |
