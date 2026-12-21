---
date: '2026-12-21'
order: 2
title: 'What counts as an AI discovery in mathematics?'
description: 'Five mathematicians read the same AI proof. Four accepted a step that the fifth wanted proved. The disagreement is worth understanding.'
image: '/articles/proof.webp'
tags: ['Mathematics', 'AI Research']
---

The most interesting result in a study of 700 mathematical problems is tucked into a footnote.

Five mathematicians reviewed an argument produced by Aletheia, a research agent built on Gemini Deep Think. At a crucial point, the agent appealed to a standard result about sequences. Four reviewers thought a mathematician could reasonably fill in the missing steps. One thought the gap was too large. They discussed it and still disagreed.

The authors of [the study](https://arxiv.org/pdf/2601.22401#page=4) printed an argument from a different run.

That footnote captures something a count of solved problems leaves out. A mathematical argument can contain a promising idea, leave work for a reader and eventually lead to a checked proof. If you want to know what an AI system contributed, each stage matters.

## A sum that looks suspiciously simple

The disputed argument concerned [Erdős problem 1051](https://arxiv.org/pdf/2601.22401#page=11). Start with an increasing sequence of positive whole numbers. Multiply each adjacent pair, take the reciprocal of each product and add the results forever. Can the answer be a fraction of two integers?

For the sequence 1, 2, 3, 4 and so on, the answer is yes. Each term cancels neatly against its neighbour.

![One half plus one sixth plus one twelfth equals three quarters. Rewriting the terms as differences cancels the inner fractions.](/articles/proof-figure.svg)

*Figure 1. A worked example with consecutive integers. After n terms the partial sum is 1 − 1/(n + 1), which approaches 1.*

Erdős asked what happens when the sequence grows extremely fast. In one equivalent formulation, there must be some fixed number c greater than 1 such that, eventually, the nth entry is at least **c raised to the power 2ⁿ**. That rules out our first example by an enormous margin.

Here’s a special case you can solve yourself. Start at 2 and square each entry to get the next one. The sequence begins 2, 4, 16, 256. The first three products are 8, 64 and 4,096. The sum begins

**1/2³ + 1/2⁶ + 1/2¹² + 1/2²⁴ + …**

In binary, each term puts a single 1 in a different place after the point. The gaps of zeros keep growing. A rational number has an eventually repeating binary expansion because long division by a fixed integer has only finitely many possible remainders. Either you hit zero or a remainder comes back. Our sum has infinitely many ones, separated by arbitrarily long runs of zeros. It can’t repeat.

That little proof depends on the numbers being powers of two. Try starting at 3 and squaring each time and you can switch to base three. Now try a sequence that changes the rule at every step while still clearing the growth threshold. Which base would you pick?

That’s how much work the word **every** does in this problem.

## Three different checks

The [argument published by Feng and colleagues](https://arxiv.org/pdf/2601.22401#page=11) establishes that the sum is irrational under the growth condition. The authors flag an inequality error in the printed model output and report that Kevin Barreto formalised the solution in Lean. A formalisation gives a proof checker explicit steps to verify against a precise statement. It also records some of the labour that an informal argument leaves to a reader.

There’s another check that even a perfect proof checker can’t perform on its own. Did we formalise the question the mathematician meant to ask?

In the wider study, the researchers reached a definite verdict on 200 candidate answers. They judged 63 technically correct. Of those, **50** exploited readings of the question that missed its mathematical intent. That left 13 meaningful answers.

Then came the library work. Some answers were already in the literature. An entry marked open in a database tells you what the database knows. It can’t guarantee that nobody has published an answer under different terminology.

## A better record of a discovery

For a result like this, I’d want to keep four things together. The original question. The unedited model output. A record of the steps people repaired or supplied. And the final proof, with a link to any earlier work it depends on.

Those records let us ask a much sharper question than whether a machine solved a problem. If we gave another mathematician only the first two documents, how much of the last two could they reconstruct?

The five reviewers already gave us a small, unusually honest glimpse of the answer.
