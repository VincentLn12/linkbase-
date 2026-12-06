#!/usr/bin/env node
import { basename } from 'node:path';

const PROTECTED = new Set(['.env', '.env.local']);

let raw = '';
for await (const chunk of process.stdin) raw += chunk;

const input = JSON.parse(raw);
const filePath = input.tool_input?.file_path ?? input.tool_input?.notebook_path ?? '';

if (PROTECTED.has(basename(filePath))) {
  // Exit code 2 is the blocking signal: Claude Code cancels the tool call and feeds stderr back to Claude.
  console.error(`${basename(filePath)} is a protected environment file. Ask the user first.`);
  process.exit(2);
}
