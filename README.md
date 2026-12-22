# n8n Workshop

Eight [n8n](https://n8n.io) workflows for everyday jobs: a personal assistant you can talk to, an inbox that sorts itself, receipts that file themselves, and a stock lookup bot. Import one, connect your accounts and run it.

## Workflows

### Assistants

| Workflow | What it does | Uses |
| --- | --- | --- |
| [Voice Assistant for Telegram](workflows/assistants/voice-assistant-telegram.json) | Send a voice note or text. It works out whether you want a call, a reminder, an email or a chat, then does it. | Telegram, Gemini, Perplexity, Twilio, Google Calendar, Gmail |
| [Voice Assistant with Gemini](workflows/assistants/voice-assistant-gemini.json) | The same idea with a simpler call step. | Telegram, Gemini, Perplexity, Twilio, Google Calendar, Gmail |
| [AI Assistant over HTTP](workflows/assistants/ai-assistant-http.json) | The same idea with plain HTTP calls to Perplexity, and email over SMTP. | Telegram, Gemini, Perplexity, Twilio, Google Calendar, SMTP |

### Email

| Workflow | What it does | Uses |
| --- | --- | --- |
| [Gmail Triage Assistant](workflows/email/gmail-triage-assistant.json) | Rates new email by importance, alerts you on Telegram and drafts a reply you can send or edit. | Gmail, Perplexity, Telegram |
| [Gmail Summarizer for Telegram](workflows/email/gmail-summarizer-telegram.json) | Send `update me 7` to get a summary of the last 7 days of email from one sender. | Telegram, Gmail, Perplexity |

### Receipts

| Workflow | What it does | Uses |
| --- | --- | --- |
| [Receipt OCR for Telegram](workflows/receipts/receipt-ocr-telegram.json) | Send a photo of a receipt. It is saved to Drive, read, added to a Google Sheet and summed up in a reply. | Telegram, OCR.space, Perplexity, Google Drive, Google Sheets |
| [Receipt OCR for WhatsApp](workflows/receipts/receipt-ocr-whatsapp.json) | The same, over WhatsApp. | WhatsApp, OCR.space, Perplexity, Google Drive, Google Sheets |

### Finance

| Workflow | What it does | Uses |
| --- | --- | --- |
| [Stock Insight Bot for Telegram](workflows/finance/stock-insight-bot.json) | Send a ticker. It combines a month of prices with recent news and replies with a short analysis. | Telegram, Yahoo Finance, NewsData.io, Perplexity |

## Quick start

1. Download a workflow file from the tables above.
2. In n8n, create a workflow, open the **⋯** menu and choose **Import from File**.
3. Open each node with a warning and pick your own credential.
4. Set the variables the workflow needs. [docs/setup.md](docs/setup.md) lists them.
5. Run it once by hand, then switch it on.

## Project layout

```
workflows/
  assistants/   talk to it, it acts
  email/        sort and summarize Gmail
  receipts/     photo in, spreadsheet row out
  finance/      stock lookups
docs/setup.md   credentials and variables for each workflow
scripts/        checks that run on every push
.env.example    every variable, ready to copy
```

## Adding a workflow

1. Export it from n8n and save it in the matching folder, with a lowercase-and-dashes name.
2. Replace keys, phone numbers, chat IDs and emails with `{{ $env.NAME }}`, and add new names to `.env.example`.
3. Run `node scripts/check-workflows.js`. It checks that the file is valid and looks for keys and personal data. GitHub runs it on every push too.

## Author

Gaurav Jha · [GitHub](https://github.com/GauravGit-007) · [Portfolio](https://dev-portfolio-mu-taupe.vercel.app)
