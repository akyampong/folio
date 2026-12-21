---
date: '2026-12-21'
order: 3
title: 'Who can debug the code after the assistant leaves?'
description: 'A randomized study found a gap in what developers learned while using AI. A small concurrency bug shows how to test for it in code review.'
image: '/articles/debug.webp'
tags: ['Software Engineering', 'AI Coding']
---

Two engineers submit the same patch. Both versions pass the tests. One engineer can tell you what will happen when a request times out halfway through. The other would need to ask the assistant that wrote the patch.

A metric like time to merge gives them the same score. Six weeks later, when someone has to change the timeout, the difference might become expensive.

There’s a small experiment that gets surprisingly close to measuring that difference. In a [randomized study by Anthropic](https://www.anthropic.com/research/AI-assistance-coding-skills), engineers learned an unfamiliar Python library with or without an AI assistant. Then everyone had to put the assistant away.

## What the second task revealed

The main study included 52 developers who had used Python weekly for more than a year. They were familiar with AI coding tools and new to Trio, a library for asynchronous programming. After a warm-up, they had 35 minutes to implement two features. Both groups received starter code and an introduction to the concepts they’d need.

Only one group had access to AI during implementation. The follow-up quiz allowed 25 minutes and covered the concepts they’d just used.

All 26 developers in the assisted group finished both features within the time limit. Four of the 26 working unaided ran out of time on the second. The researchers couldn’t establish a statistically significant difference in average completion time, but that difference in who finished is worth keeping in view.

Then the advantage changed hands. According to [Judy Hanwen Shen and Alex Tamkin’s revised paper, section 5.2.2](https://arxiv.org/pdf/2601.20245v3#page=9), the unaided group scored **4.15 points higher on a 27-point quiz** on average. That works out to 15.4 percentage points. Debugging questions showed the largest gap.

That’s a narrow finding. It tells us about immediate understanding while learning an unfamiliar library. It leaves open what happens when an experienced maintainer asks a model to generate the twentieth adapter in a codebase they know by heart. It also leaves my six-week maintenance story untested.

## The bug you can hear in a prediction

Here’s my own example of the kind of understanding I’d want a reviewer to check. Imagine a page that fetches a profile and a list of recent orders. Each operation can take up to a second. A change request asks for both to finish within a **single one-second budget**.

The assistant returns this simplified Python code.

```python
from asyncio import wait_for

async def load_page():
    profile = await wait_for(load_profile(), timeout=1)
    orders = await wait_for(load_orders(), timeout=1)
    return profile, orders
```

Before asking for a fix, predict the result if each operation takes 800 milliseconds.

Each call beats its own deadline. The second clock begins after the first call returns, so a successful page can take roughly 1.6 seconds. The code passes a test that makes either dependency take two seconds. It also passes a test where both respond immediately. The case that exposes the bug is two moderately slow successes.

![A profile request occupies the first 800 milliseconds. Orders take the next 800, crossing the page deadline at 1,000 milliseconds.](/articles/debug-figure.svg)

*Figure 1. An illustrative trace of the code above. Each call gets its own second. The page was only supposed to get one.*

Putting a shared timeout around the whole operation would express the budget more accurately. Running independent operations concurrently could also reduce latency. Those are separate decisions. Even concurrent work needs a policy for what to do with the remaining operation when its sibling fails. The [Python documentation on timeouts and cancellation](https://docs.python.org/3/library/asyncio-task.html#timeouts) explains another wrinkle. Waiting for cancellation itself can take time.

A reviewer who can produce the 800-millisecond example has identified the missing test, the faulty assumption and a reason to be careful with the fix.

## What I’d change in review

The researchers also watched how participants used the assistant. Some developers who asked for generated code followed up with questions about how it worked. Others moved on as soon as the code ran. The first pattern showed up among higher scorers, but just two people fell into that particular group. Nobody randomly assigned developers to those habits.

So I’d treat the following as a proposal worth testing. For a change that introduces an unfamiliar abstraction, ask the author to include **one prediction about a case the test suite doesn’t cover**. Write the prediction before running the example. Let the assistant help turn it into a test afterward.

If the prediction is wrong, the review has found something useful while the author still has the code open. If it’s right, the team gets a regression test and an explanation of why it exists.

A month later, give another engineer a small change to that same behaviour. Measure how long it takes them to find the relevant test and explain the trade-off. That’s the part of engineering productivity I’d like to see studied next.
