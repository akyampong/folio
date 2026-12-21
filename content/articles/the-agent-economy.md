---
date: '2026-12-21'
order: 5
title: 'The agent economy begins with a bad book recommendation'
description: 'In a market run by AI agents, most of the loss happened before anyone started bargaining. A book swap shows where the value went.'
image: '/articles/market.webp'
tags: ['AI Agents', 'Market Design']
---

Suppose I give an agent my copy of a novel and ask it to trade for something I’ll enjoy on a flight. I tell it I love history, I’m interested in cities and I’ve been meaning to read more about Lagos.

The agent gets me a 900-page history of urban development. The person who brought a slim collection of short stories would have been happy to swap with me.

Which part of the system would you improve?

The point of exchange raises hard engineering questions. Can the agents agree on terms? Who authorizes a transaction? What happens when one side backs out? A [book market that Anthropic ran with 201 employees](https://www.anthropic.com/research/project-swap) makes a persuasive case for spending more time on the five minutes before the agent enters the room.

## A market with a hidden answer key

In Project Swap, each participant brought a book. Claude interviewed them about their reading tastes and used the conversation to rank the books available in their local pool. Agents then negotiated trades. Two people could swap directly, or several could arrange a rotation if everyone agreed.

The clever part happened away from the trading floor. Participants separately ranked ten books from their pool. The trading agents never saw those rankings. The researchers now had two ways of judging a deal. They could ask how well the agent did according to its instructions, and how well it did according to the reader.

Of the 201 participants, 188 submitted rankings. For any two books a reader ranked, Claude put them in the same order as the reader about 61% of the time. Picking at random would give 50%. A simple popularity ranking managed about 53%.

That leaves plenty of room to be wrong about the one pair that matters.

## Where the value went

The researchers gave a reader’s first choice a score of 1 and their last choice 0, with equal steps in between. They averaged those scores across readers. Several people wanted the same books, so even a perfect allocation couldn’t give everyone a 1.

![Average preference scores. Best feasible allocation from reader rankings 0.89, optimized from agent rankings 0.60, negotiated by agents 0.55.](/articles/market-figure.svg)

*Figure 1. All three outcomes are scored using readers’ rankings. The first two are computed allocations. The third averages simulated trading runs with neutral instructions. [Project Swap, figure 4](https://www.anthropic.com/research/project-swap).*

Start with the best feasible allocation using the readers’ preferences. It scored **0.89**. Keep the optimizer, but give it Claude’s estimates of those preferences. The score falls to **0.60**. Finally, let the agents bargain using those same estimates. The score falls again, to **0.55**.

The first step costs 0.29 of the total 0.34 gap. That’s about 85%. Even an impeccable negotiator working from the same mistaken brief would leave most of the potential gain on the table.

This is a decomposition of one experiment. People ranked only a sample of books. The score treats the distance between first and second place as equal to the distance between ninth and tenth. Anyone who has desperately wanted one particular book knows how much that assumption can hide.

## What to ask before committing

I’d give the agent in my flight example a small budget for questions. The interesting design choice is when to spend it.

Asking me for my ten favourite authors would give the agent more information. Showing me the two books it can actually get might elicit something much more useful. I’m travelling with a small bag. I’ll be interrupted. I want to finish a story before the plane lands.

The same distinction comes up when an agent selects a software dependency. Ask a team what it values and you’ll hear about reliability, performance and maintenance. Offer a choice between a fast library with native bindings and a slower one that runs everywhere, and someone may remember that the build has to work on a locked-down runner.

There’s a testable product idea here. Give one group of readers a longer intake interview. Give another the same amount of extra time to compare two available books just before a trade. Keep the trading algorithm fixed, and ask a week later whether they actually started reading.

A market can record exactly when a deal closed. The book sitting unopened in a carry-on is much harder to see.
