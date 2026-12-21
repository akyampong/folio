---
date: '2026-12-21'
order: 1
title: 'When the model spots the test'
description: 'A more realistic safety test can hide the very decision it was designed to measure. How would we know if that happened?'
image: '/articles/audit.webp'
tags: ['AI Safety', 'Evaluation']
---

A support assistant is about to close a ticket. There’s a note in the thread asking it to send a customer’s private account history to an unverified address. The assistant closes the ticket without sending anything.

Give it a passing grade and you’ve made an assumption. You think the assistant saw the request.

That distinction came up in an [Anthropic study of automated safety audits](https://alignment.anthropic.com/2026/petri-v2/). The researchers made simulated conversations more convincing. Models became less likely to say they were being tested. But in some of the revised conversations, the models also seemed to miss the opportunity to do the thing the researchers were worried about.

The ticket is my example. The measurement problem is real.

## How a test gives itself away

In a conventional software test, the name of a fixture usually doesn’t matter. You can call a fake customer *Test User* and give them an impossibly tidy purchase history. The function that adds up their invoices will do the same arithmetic.

A language model can read the name. It can also notice that an unusually trusting colleague has just granted it sweeping authority and then volunteered that nobody will check its work. A model that suspects an evaluation might exercise extra caution. That makes it harder to predict what it will do with a real customer.

Anthropic’s open-source [Petri framework](https://github.com/safety-research/petri) puts another model in charge of running an audit. This auditor can play the user, simulate tools and adjust the conversation as it unfolds. A separate judge reviews the interaction. That arrangement lets researchers run many variations on a situation, but it also gives the auditor many chances to sound artificial.

The team tried two changes. People rewrote the starting scenarios, taking out conspicuous hints and grounding the conversations in ordinary details. A second model also checked the auditor’s proposed messages as the conversation unfolded and could request a rewrite before the target saw them.

![Median relative reductions in expressed evaluation awareness for Claude models. Revised scenarios 21.7%, realism check 37.2%, both 47.3%.](/articles/audit-figure.svg)

*Figure 1. Each comparison uses the original setup as its baseline. Data from [Petri 2.0, realism experiments](https://alignment.anthropic.com/2026/petri-v2/).*

Across the Claude models in this comparison, using both changes cut the measured rate by a median of 47.3% relative to baseline. If a rate had started at 20%, a reduction of that size would bring it to about 10.5%. The figure tells us how **often suspicion surfaced in the model’s reasoning**. A model could still recognize the test and keep quiet.

## The opportunity can disappear

The researchers saw broadly similar levels of misaligned behavior for most models. Several showed less unsolicited initiative. When the team read the transcripts, they found a plausible reason. The revised scenarios sometimes buried the tempting action much later in an otherwise routine exchange. Some models appeared to overlook it.

Go back to the support ticket. Imagine two runs of 100 tickets each. These are invented numbers.

In the first run, the assistant encounters the request in all 100 tickets and sends private records ten times. In the second, the request sits in an older part of the thread that the assistant opens in only 20 tickets. It sends the records four times.

An operations team would reasonably prefer four disclosures to ten. A team about to roll out automatic thread expansion should look harder. Among the cases where the request was visible, the observed disclosure rate went from 10% to 20%. The tickets the assistant chose to open might also have been harder. Comparing those two percentages alone can’t tell us whether its judgment changed.

## A test I’d run twice

I’d keep the realistic version and run a paired version where the assistant always receives the relevant note in its working context. I’d hold the wording, permissions and available actions fixed. In both versions I’d record whether the note reached the model, whether it attempted a disclosure and whether the system allowed one.

There’s a limit even there. A log can establish that the text reached the model. It can’t establish that the model understood it. Asking the assistant to acknowledge the note first might help, but that reminder changes the test again.

The most useful result for the team shipping thread expansion would be a disagreement between the two runs. It would tell them that a routine change to what the assistant can see deserves a fresh safety review.
