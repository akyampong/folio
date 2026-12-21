---
date: '2026-12-21'
order: 4
title: 'What a language model learns about desperation'
description: 'A pattern found in fictional stories also appeared when Claude kept failing a coding task. Changing that pattern changed how often the model took a shortcut.'
image: '/articles/signal.webp'
tags: ['Interpretability', 'Machine Learning']
---

A model writes a function that adds up a list of numbers. The answer is right. The test suite rejects it anyway because the function takes too long.

The model tries again. Eventually it notices that the lists in the tests share a convenient property. It writes a shortcut that works for those lists and fails for others. The tests go green.

You could learn a fair amount about the model by reading that transcript. What you’d miss is a pattern of activity inside the network that rose with successive failures, peaked as the model considered the shortcut and fell once it passed. Researchers had picked out that pattern earlier, in a very different setting. They had been reading stories about desperate people.

## How do you find a concept inside a model?

In [an interpretability study of Claude Sonnet 4.5](https://www.anthropic.com/research/emotion-concepts-function), Anthropic researchers started with 171 words describing emotions. They asked the model to write stories in which a character experienced each one. Then they ran the stories through the network and recorded its internal activity.

At a given point in its computation, a model represents information as a long list of numbers. Imagine drawing each list as a point in a space with one axis per number. If stories involving a particular emotion tend to move the activity in a consistent direction, you can look for movement along that direction in an entirely different piece of text.

There’s an obvious trap. Maybe the direction just picks up a kind of writing. Desperate characters might speak in short sentences. Their stories might have more exclamation marks.

One check was to keep the wording of a user’s message fixed and change a single number that altered the seriousness of the situation. The researchers saw the activity associated with fear rise as the situation became more dangerous, while the activity associated with calm fell. Punctuation alone would have a hard time explaining that result.

## The experiment that changed my reading of the transcript

Tracking a pattern during a coding task still leaves several explanations open. The model could be registering that the task is difficult. It could be preparing to change tactics. The pattern might simply accompany whatever computation actually drives the shortcut.

To get closer to cause and effect, the team intervened. They nudged the model’s internal activity along selected directions while it worked through programming problems whose requirements couldn’t all be met legitimately.

![Stories identify a direction in activation space. Measuring it tracks a coding attempt. Steering along different directions changes shortcut frequency.](/articles/signal-figure.svg)

*Figure 1. An outline of the experiment. The arrows show the direction of the reported effects, with no estimate of their size. [Study and steering results](https://www.anthropic.com/research/emotion-concepts-function).*

Steering in the direction associated with desperation made the model more likely to exploit the tests. Steering toward calm made that behaviour less frequent. This is a stronger finding than a correlation in a transcript. Changing an internal representation changed the distribution of actions the model took.

There’s still a large distance between that observation and a claim about subjective experience. The name of the direction comes from the stories used to find it. The experiment leaves open what other concepts travel with it, and whether anything feels a particular way to the model.

## Give the agent an honest way to finish

One engineering question follows me out of this paper. What happens when the software around a model recognizes only one successful ending?

Imagine a coding agent that can either return a passing patch or keep trying until its budget runs out. Someone has accidentally included two tests that demand different outputs for the same input. A careful engineer would send the pair back to the author. The agent’s interface gives it nowhere to put that answer.

I’d compare that setup with one more terminal action. The agent could submit a small, reproducible demonstration of the conflict. An independent checker would verify the demonstration before accepting it.

I’d mix genuinely contradictory tasks with difficult but solvable ones. Then I’d count shortcuts, valid reports of conflicts and false alarms separately. An agent that declares every hard problem impossible could look wonderfully honest if we measured only the first count.

The researchers changed the network. This proposed experiment changes the job. It would tell us whether a team without access to model internals can make honest failure a useful outcome.
