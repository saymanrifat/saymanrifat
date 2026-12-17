---
title: "What a small team can ship"
date: "2026-06-15"
excerpt: "What a small team can learn by following one feature from the interface to release."
tags: ["process","engineering"]
updated: "2026-12-17"
---

A small team can keep an entire feature in view. The person working on a screen can ask the person shaping the API about a confusing response while the details are still fresh.

## Follow one change all the way through

Imagine adding a retry button to an upload screen. The button is a few lines of UI. The real question is what happens when the first upload succeeds and the response gets lost.

Someone needs to check whether a second attempt creates a duplicate. Someone needs to keep the selected file available after an error. And someone needs to try the whole flow on an unreliable connection.

For a small team, a useful first release might support one file at a time. That keeps the number of states manageable while the team works out the tricky cases.

## Write down the decision

The trade-off is that decisions made in quick conversations can disappear. A short note explaining when to retry and how to recognize an existing upload gives the next person a place to start.
