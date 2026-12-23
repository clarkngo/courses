---
title: "Below the Surface: How AI Works, Where It Breaks, and Where It Fits in Your Work"
description: "You can explain AI in plain language. Can you say where it will break in your own work? Take four mechanisms (it predicts the next word, its knowledge has edges, its context has limits, it's steerable but not obedient) and walk each one through real business and tech processes, then design the checks that keep a process safe. No coding or ML background needed."
icon: "🌊"
category: "AI Fluency"
color: "#2547d0"
status: "unlisted"
order: 64
audience: "Business and tech students and early-career professionals who have taken an intro AI course and want to apply it to real work processes. No ML or coding background required."
---

<!--
  Course file body is not rendered on the site; it is the plan of record for the course.
  Status is "unlisted": testers can open it by link; it stays out of the catalog and search until Clark sets it to "available".
  Built: all seven modules, one interactive lab each, and the start/end diagnostic (start in module 1, end in module 7).
-->

**Below the Surface** is the sequel to [How AI Works: Starting From Zero](/courses/how-ai-works/). That course builds understanding: what a language model is and why fluent can be wrong. This one teaches **transfer**: taking each mechanism into a work process you actually run and predicting where it will break before it does.

The gap it closes: people fresh from a short AI course can explain AI in plain language, but struggle to say what it means for the invoice review, the client memo, the deploy, or the support queue in front of them.

## How every lesson works

1. **Mechanism.** A short reading and a demo of one property of today's models.
2. **Business case.** The mechanism inside a business process.
3. **Tech case.** The same mechanism inside a software or IT process.
4. **Predict the failure.** Scenario questions: where will it break, and how loudly?
5. **Now try it on your work.** Walk one process from your own job through the mechanism.

## Outline

1. **It predicts the next word: fluent is not the same as true.** Business case: a client memo with a confident wrong figure. Tech case: generated code that calls a function or package that doesn't exist. Interactive: Next-Word Explorer.
2. **Its knowledge has edges.** Training cutoff, private data, and retrieval. Cases: a policy that changed last month; a team's internal code conventions.
3. **Its context has limits.** Long documents and working memory (Liu et al., "Lost in the Middle," TACL 2024). Cases: an 80-page contract; a multi-file refactor.
4. **It's steerable, not obedient.** Instructions, consistency, and prompt injection. Cases: brand and compliance rules; output that must be valid JSON on every run.
5. **Capable once vs. right every time.** METR time horizons (arXiv 2503.14499: 80% horizons 4–6x shorter than 50%); τ-bench (arXiv 2406.12045: GPT-4o retail 61.2% pass^1, under 25% pass^8); TheAgentCompany (arXiv 2412.14161: best agent 30.3% of 175 tasks, and the renamed-user shortcut). Cases: a support agent; a coding agent.
6. **Designing around the limits.** Checks, checkers, step review, permissions, and human sign-off. Cases: month-end finance close; a deploy pipeline.
7. **Capstone.** Walk one process from your own work through every mechanism, with a worksheet and a peer-review rubric.

Plus a short **start and end diagnostic** that uses the same scenario questions, so growth can be measured.

## Prerequisites and related courses

- Required background: [How AI Works: Starting From Zero](/courses/how-ai-works/), or any intro course that covers next-word prediction and hallucination.
- For prompting technique: [AI Fundamentals](/courses/ai-fundamentals/) (CRAFT) and [AI Fluency: Foundations](/courses/ai-fluency-foundations/) (the 4D framework).
- For the developer path (APIs, RAG, tool use): [AI & LLM Skills](/courses/ai-llm-skills/).

## Credit

The mechanism framing (next-token prediction, knowledge, working memory, steerability, context limits) is inspired by Anthropic Academy's course [AI Capabilities and Limitations](https://anthropic.skilljar.com/ai-capabilities-and-limitations). All text, cases, and exercises here are original.

Byline: Clark Ngo.
