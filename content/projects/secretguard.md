---
title: "SecretGuard"
slug: "secretguard"
plate: 7
order: 6
draft: false
featured: false

summary: "A free, open-source plugin for Claude Code and Codex that runs local checks on prompts and tool calls and blocks the action when it finds a password, API key or other secret."
role: "Creator and maintainer"
year: 2026
status: "Live"
type: "Open source"

stack:
  - Python
  - gitleaks
  - Claude Code plugin hooks
  - Codex hooks
  - GitHub Actions

ai: false
aiNote: ""
aiImage:
  src: ""
  alt: ""

links:
  live: ""
  repo: "https://github.com/JTHCode/secretguard"
  caseStudy: ""

cover: "/projects/secretguard/icon.png"
coverAlt: "SecretGuard icon: a light shield with a keyhole on a dark navy square"
images: []

callouts:
  - label: "Problem"
    text: "AI coding assistants read files, run commands and see pasted text, which is how keys end up in chats, settings files and commits."
  - label: "Built"
    text: "Hooks that check prompts and tool calls before they run, and withhold tool results that contain a secret."
  - label: "Tested"
    text: "A built-in fuzzer throws disguised fake secrets at the rules, and CI runs the regression tests on Linux, macOS and Windows."
  - label: "Result"
    text: "Released in December 2026 and at version 0.4, with merged changes from three outside contributors."

measureLead: "Everything runs on your own computer, and nothing is sent anywhere."
metrics:
  - label: "AI coding tools supported"
    value: "2"
  - label: "Runtime dependencies beyond Python"
    value: "0"
  - label: "Outside contributors with merged changes"
    value: "3"
---

## Overview

SecretGuard is an open-source plugin, MIT licensed, that stops accidental credential leaks when you work with Claude Code or Codex. I created it and maintain it. It runs as a set of local hooks: it checks what you type and what the assistant is about to do, and blocks the step when it finds a secret.

## The problem

An AI coding assistant reads your files, runs commands and sees whatever you paste, and that is also how secrets leak. It opens a .env file to understand the project and now holds every password. A command with a password in it gets saved to a settings file that later gets committed. A key gets written straight into code and pushed, or an error log with an API key gets pasted into the chat. A leaked key can mean a surprise cloud bill, exposed data or a hijacked account, plus rotating every key afterwards.

## What I built

SecretGuard hooks into the assistant at four points: when a prompt is submitted, before a supported tool runs, after it returns, and at session start. It blocks secrets in your messages, secrets in code the assistant writes or commands it runs, reads and searches of secrets files such as .env, SSH keys and cloud credential files, and Git commands that would stage a secrets file. On supported tools it withholds a result that contains a credential before the model sees it. Everyday work stays allowed: writing to .env, reading .env.example, and commands like git status or npm test.

It installs from its own marketplace in Claude Code, on the terminal, desktop or web, and as hooks or a plugin in Codex. The only requirement is Python 3. On first start it downloads a pinned release of gitleaks for broader coverage, and it keeps its built-in checks active if that download is blocked.

## Technical notes

- The guard uses only Python's standard library. Gitleaks is optional: it is fetched once over HTTPS, checked against a SHA-256 stored in the code, and thrown away on a mismatch.
- Disguised secrets are decoded before checking. The guard sees through base64, hex, string concatenation, invisible Unicode, octal escapes and tokens split across lines.
- It fails closed: if the guard itself errors, it blocks the call or withholds the result instead of letting it through.
- To cut false positives, each part of a chained command is judged on its own, commands that use a secrets file without printing it are allowed, and placeholder values such as "your-key-here" are ignored.
- A built-in fuzzer generates disguised fake credentials and reports any that get past the rules, and the assistant can run it as a skill. GitHub Actions runs the regression tests on Linux and macOS with Python 3.11 and 3.13, and on Windows.
- It sends nothing: no uploads, telemetry or accounts, and it writes only inside the plugin's own data folder.

## Outcome

SecretGuard went from version 0.1 to 0.4 in December 2026, and three outside contributors have had changes merged. The 0.4 release widened coverage to Grep, WebFetch, WebSearch and sub-agents, and cut false positives on everyday commands.

## What I'd do next

Close the gaps the README already lists: secrets assembled while a command runs can't be spotted by reading the text, and Git checks cover settings and secrets files rather than the whole index and history.
