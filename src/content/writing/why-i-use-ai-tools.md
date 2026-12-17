---
title: "Why I'm all-in on AI tools"
date: "2026-03-20"
excerpt: "Where AI helps me explore a problem and how I check an answer before using it."
tags: ["ai"]
updated: "2026-12-17"
---

A lot of development time goes into small questions. Which part of this template builds the URL? What would an empty response look like? Which cases should a test cover?

AI tools are useful to me when they turn one of those questions into a short list of things I can check.

## Ask for a counterexample

Suppose a function removes the file extension from a URL. An assistant can suggest examples such as a nested article, the homepage, and a filename with two dots. Each example makes an assumption visible.

The homepage is particularly interesting. Removing the extension from /index.html still leaves /index. The public address should be just a slash.

## Make the answer testable

I can write down the expected addresses, run them through the function, and compare the results with the generated pages. That gives me a check that survives the conversation and runs again the next time I change the template.
