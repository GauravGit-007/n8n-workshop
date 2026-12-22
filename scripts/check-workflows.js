#!/usr/bin/env node
// Checks that every workflow is valid, unpublished and free of keys or personal data.
// Usage: node scripts/check-workflows.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'workflows');

const SECRETS = {
  'Telegram bot token': /\d{8,10}:[\w-]{30,}/,
  'Google API key': /AIza[\w-]{35}/,
  'Perplexity key': /pplx-\w{20,}/,
  'OpenAI-style key': /\bsk-[\w-]{20,}/,
  'Groq key': /gsk_\w{20,}/,
  'Meta access token': /\bEAA\w{30,}/,
  'NewsData key': /pub_\w{20,}/,
  'OCR.space key': /"K\d{8,}"/,
  'JWT': /eyJ[\w-]{15,}\.[\w-]+/,
  'typed-in bearer token': /Bearer [\w.-]{16,}/,
  'email address': /[\w.+-]+@(?!example\.com)[\w-]+\.[a-z]{2,}/i,
  'long number (phone or chat ID)': /"=*\+?\d{9,}"/,
  'Google Sheet link': /docs\.google\.com\/spreadsheets\/d\/[\w-]{20,}/,
};

const files = fs
  .readdirSync(ROOT, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.json'));

let problems = 0;
const report = (file, message) => {
  problems += 1;
  console.error(`FAIL  ${file}: ${message}`);
};

for (const file of files) {
  const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
  let workflow;
  try {
    workflow = JSON.parse(text);
  } catch (error) {
    report(file, `not valid JSON (${error.message})`);
    continue;
  }

  const before = problems;
  const names = new Set((workflow.nodes || []).map((n) => n.name));
  if (!names.size) report(file, 'has no nodes');
  if (workflow.active) report(file, 'is marked active; export it switched off');

  for (const [from, outputs] of Object.entries(workflow.connections || {})) {
    const targets = Object.values(outputs).flat(2).filter(Boolean).map((t) => t.node);
    for (const name of [from, ...targets]) {
      if (!names.has(name)) report(file, `connection to a missing node "${name}"`);
    }
  }
  for (const [label, pattern] of Object.entries(SECRETS)) {
    if (pattern.test(text)) report(file, `contains a ${label}`);
  }
  if (problems === before) console.log(`ok    ${file}`);
}

console.log(`\n${files.length} workflows, ${problems} problems`);
process.exit(problems || !files.length ? 1 : 0);
