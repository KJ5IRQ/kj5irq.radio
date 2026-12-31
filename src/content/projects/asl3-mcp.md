---
title: "ASL3-MCP"
summary: "Nine fixed actions an AI agent can take on an AllStar node, and nothing else"
whyItMatters: "An agent should not need SSH to key a radio."
status: "active"
cluster: "radio"
updated: 2026-09-20
publish: true
privacyReviewed: true
repo: "https://github.com/KJ5IRQ/asl3-mcp"
stack: ["Python", "MCP", "FastAPI"]
order: 2
---

## What this is

A Model Context Protocol server that wraps my asl3-api and exposes an AllStarLink node as typed
tools. An agent can read node state, look up a callsign, send a voice announcement, or connect and
disconnect nodes, and it never holds Asterisk credentials or shell access to do any of it.

There are nine tools. Five look and four act. [What the agent could and couldn’t do](/radio/) has the full list and the limits.

## Why MCP instead of a skill

I wrote a bespoke agent skill first. It worked, and it only ever worked for me. Model Context
Protocol is a standard, so any client that speaks it can drive the node. Standards beat one-off integrations.

## Links

- [asl3-mcp on GitHub](https://github.com/KJ5IRQ/asl3-mcp)
- [The full toolchain write-up](/projects/allstar-toolchain/)
