---
title: "AllStar node toolchain"
summary: "Run a radio node from a program or a browser instead of touch-tones"
whyItMatters: "Software can monitor and control the radio like any other service."
status: "active"
cluster: "radio"
updated: 2026-09-20
publish: true
privacyReviewed: true
repo: "https://github.com/KJ5IRQ/asl3-api"
links:
  - label: "asl3-mcp"
    url: "https://github.com/KJ5IRQ/asl3-mcp"
  - label: "asl-node-panel"
    url: "https://github.com/KJ5IRQ/asl-node-panel"
stack: ["Python", "FastAPI", "MCP", "JavaScript"]
featured: true
caseStudy: true
order: 1
---

## What this is

Three small projects that together give an AllStarLink node a modern control surface:

- **asl3-api** wraps the Asterisk Manager Interface in a FastAPI REST service. Link and unlink nodes, make the station identify, and watch the node over HTTP.
- **asl3-mcp** sits on top of that API and speaks Model Context Protocol, so an AI agent can operate the node with typed tools instead of shell access.
- **asl-node-panel** is a Chrome side panel for humans: live status, favorites, and one-tap links.

## Why I built it

AllStarLink already networks radios over the internet. But day-to-day control of a node still meant SSH sessions and DTMF sequences. I wanted my node to be as scriptable as everything else I run, and once it had a real API, giving an agent access to it was the obvious next step.

## How it works

The API is the only piece that talks to Asterisk. The MCP server and the panel are both ordinary API clients, which means the agent layer never holds AMI credentials and can be cut off by removing one key. [The drawing on the front page](/#radio) shows how they connect.

## What it can do

- Live node state over HTTP, with a stream for programs that want to watch
- A cached copy of the AllStarLink node directory
- Keys that can look, act, or both, with rate limits and a record of every operation
- A check before each link or announcement. By default it refuses if the node is busy, or if it can’t tell

Touch-tones and macros are switched off. [The command that said identify](/notes/identify/) explains why.

## Limitations

It targets ASL3 with Asterisk 22. It’s built for the local network and should not be exposed to the public internet. The panel still uses the older half of the API, and its Time and Version buttons no longer work with the current server.

## Status

The agent side worked, and I stopped using it. Asking and waiting took longer than doing it myself. [What the agent could and couldn’t do](/radio/) covers that part.

## Links

- [asl3-api](https://github.com/KJ5IRQ/asl3-api): the REST service
- [asl3-mcp](https://github.com/KJ5IRQ/asl3-mcp): the MCP server
- [asl-node-panel](https://github.com/KJ5IRQ/asl-node-panel): the Chrome side panel
