---
title: "Who decides? The software factory as a decision architecture"
description: "Every architecture answers one question, who decides. The factory makes the answer explicit. Conviction built it, policy transforms the models, consensus produces them."
created: 2026-11-28
updated: 2026-11-29
status: published
venue: chronograph, linkedin
published: https://chronograph.rosenlidholm.se/who-decides-in-the-factory
---

# Who decides? The software factory as a decision architecture

![One person at a panel of four notation tiles, an unmanned press line, and a group gathered around an event model board](who-decides-in-the-factory.jpeg)

*This piece is for the tech executive who remembers her compiler courses, and who found, on reaching the executive rung, that she had to add conviction to the ways she leads and decides.*

**TL;DR:** At ChronosHub we have built a software factory. People describe two things in a structured form: what the business does, step by step, and how each user should experience it. The factory turns those descriptions into running software on one fixed architecture. That gives us a massive productivity gain, and we spend it on human time for the right decisions and tasks. One leader bets on how to build, once. Deterministic tooling, not AI, takes every decision that recurs. The people who know the business agree on what to build.

Every architecture is an answer to one question: who decides? Most organizations never write the answer down. It gets settled in pull requests, one diff at a time, by whoever happens to be reviewing.

The software factory we've built at ChronosHub is that answer made explicit. It is easier to understand as a decision architecture than as a build pipeline: every kind of decision has a named decider and a binding time.

I have written about the factory before, in [The Spec Is the Product](https://chronograph.rosenlidholm.se/the-spec-is-the-product) and its follow-up, [The Two-Stage Rocket Fills the Hole the Thought-Leaders Identified](https://chronograph.rosenlidholm.se/two-stage-sdd-rocket). Those pieces describe the factory itself. This one is about why it is constructed the way it is.

## Decisions belong to whoever can read the system

In [Rewilding Software Engineering](https://medium.com/feenk/rewilding-software-engineering-900ca95ebc8c), Tudor Gîrba and Simon Wardley start from a plain observation: developers spend most of their time reading code, and they read in order to decide. Reading is how decisions about software get made.

The consequence is rarely said out loud. If a decision requires reading code, only people who read code can make it. Everyone else decides by proxy, through whatever the readers choose to report.

Their remedy is moldable development, practiced in Glamorous Toolkit: build small custom tools that show the system in the shape of the question being asked. The tool does more than speed up the reading. It changes who can take part in the decision.

That is the design principle the factory starts from: choosing a representation is choosing a decider.

## Three ways to decide, three binding times

In [Developing leadership styles](https://lethain.com/developing-leadership-styles/), Will Larson describes three styles: conviction, policy and consensus. His point is that each fits a different kind of decision, and that most leaders overuse one of them.

Read with a compiler in mind, the three styles are three binding times. The factory assigns each one a place.

| Style | Fits decisions that are | In the factory | In language design | Who decides | Bound |
| --- | --- | --- | --- | --- | --- |
| Conviction | Contested, without a clear proposal, or with outsized long-term impact | Designing DSLs and building the factory | Designing the language and writing its compiler | The technology leader | Once |
| Policy | Recurring, made by many people, where consistency matters | The factory's tooling and transformers | Compilation or interpretation: the same rules applied to every program | The tool author, ahead of time | Before any build or request |
| Consensus | Infrequent, with context spread across stakeholders | Event and experience modeling | Writing and reviewing the source program | The room | Per model |

Conviction built the factory, consensus produces the event and experience models, and policy transforms them at compile time or runtime.

## Conviction built the factory

A compiler is an opinion about the target machine, frozen into a tool. Someone had to hold that opinion first.

In our case the opinion is a target architecture: Event Modeling, Vertical Slices and Event Sourcing, used together. That combination is EVE, a name coined by [Jocelyn Englund](https://github.com/jocelynenglund/itsybit-eve-template) and taken up by [Martin Dilger](https://www.linkedin.com/pulse/using-event-sourcing-really-worth-martin-dilger-crtwe/). More recently Dilger has written it as AVE², with the A for the agentic way of building on it. Ours I would call FVE³: the Factory, on a Vertical Slice architecture, with Event Sourcing, Event Modeling and Experience Modeling.

We have two product DSLs. One is a flavor of the community's event model, for domain logic. The other is [the experience model, my own invention](https://chronograph.rosenlidholm.se/the-screens-left-the-repo), taken further by the team, for UI and UX. Their constructs map one-to-one onto that architecture. Translation is then syntax-directed: every construct has exactly one emission rule.

Each of those choices has credible opponents, and the outcome shapes the organization for years. Larson reserves conviction for exactly that: stakeholders deeply at odds, or decisions with outsized, long-term impact.

Consensus fails here. A committee produces a compromise architecture, and a compiler can only emit one answer. Ten opinions on how to build leave nothing to encode.

Policy fails too. A policy is distilled from a decision that recurs, and this one is made once.

So it falls to the leader: one named person, accountable for the bet. That is also the honest answer to the question every policy invites, "who decided this?".

The guard rail is Larson's own: go deep on context and test the decision widely before committing. Language designers know why. A mistake in the language is paid for by every program written in it, so the testing has to happen before the opinion is poured into tooling.

## Policy transforms the models

The bet fixes the target. The rules that get every slice there are a different kind of decision: many engineers used to make them, they recur, and they can be revised with data.

Most how-to-build decisions recur in every slice: structure, naming, persistence, wiring, tests. In a traditional team each one is decided again per feature, by whoever writes or reviews the code. Consistency then depends on vigilance.

Larson's mechanics for policy: find a decision that many people make often, study how the best of them make it, write that down, roll it out, and revisit it with data. The weak point in most organizations is the rollout, because a written policy still has to be enforced in review, and review does not scale.

The factory collapses rollout and enforcement into one act. The policy is executable, so enforcing it is running the factory. The event model is compiled, as described in [The Spec Is the Product](https://chronograph.rosenlidholm.se/the-spec-is-the-product): the domain code is derived from it on every build and verified by the compiler. The experience model is interpreted per request, as described in [The Screens Left the Repo](https://chronograph.rosenlidholm.se/the-screens-left-the-repo), so no screen exists as an artifact at all. What the system does is compiled. What people see is interpreted.

Either way the decision is bound early: it was made when the tool was written, and nobody makes it again per feature. It also encodes the judgment of your best engineers instead of the average one, and revisiting the policy becomes a new release of the compiler.

There is a later pass in which agents write the event-emitting and projection function bodies the transformers leave open. It adds no decider. The agent runs inside a harness, a part of the factory like the transformers, and the harness loops it until the code compiles, every scenario in the event model passes, and the code-health gates are met. Nothing else leaves the loop.

So the agent decides nothing. The room decided what correct means when it agreed on the scenarios, and the tool author decided what acceptable code is when the gates were written. If a body passes every scenario and the behaviour is still wrong, a scenario was missing, and the fix is a change to the model.

## Consensus produces the models

What remains is the one thing no tool can know: what the business actually does. That context is spread across domain experts, product, design and engineering, and nobody holds the whole process alone. It is Larson's consensus case without any stretching.

Event modeling is the consensus protocol. One timeline, readable by everyone in the room, so agreement and disagreement are both visible. This is the Gîrba and Wardley point applied to the domain: a representation non-coders can read makes the room the decider, not whoever can read the code.

Distributed systems offer the closest comparison. In a replicated state machine, consensus is expensive, so you run it on the log and nothing else. Everything after the log is deterministic application.

The factory works the same way. People agree on the event and experience models, and everything downstream is deterministic. Because conviction and policy have already removed every how-debate, the group's scarcest resource, agreement, goes entirely to the domain.

Acting on that agreement is also cheap. The agreed model is the input, with no translation step in which it can erode, and a wrong consensus costs a rebuild instead of a quarter.

## What this asks of the CTO

The job shifts from making decisions to assigning each decision its style and its binding time. Three habits follow.

- **Spend conviction rarely and in the open.** The target architecture is your bet. Put your name on it, test it widely, then freeze it into tooling.
- **Treat every recurring debate as a missing policy.** If the team argues the same how-question twice, the answer belongs in the compiler, not in the next review.
- **Protect the consensus budget.** Group agreement is the most expensive operation you have. Spend it on the model, where only people can contribute.

The factory is constructed so that the model is the only thing left that needs consensus. Who decides? You decided once, the tooling decides every time, and the room decides what to build.

## Earlier pieces on the factory

- ["The Spec Is the Product" Is a Slogan Until the Code Leaves Your Repo](https://chronograph.rosenlidholm.se/the-spec-is-the-product)
- [The Two-Stage Rocket Fills the Hole the Thought-Leaders Identified](https://chronograph.rosenlidholm.se/two-stage-sdd-rocket)
- [The Screens Left the Repo, and Nothing Replaced Them](https://chronograph.rosenlidholm.se/the-screens-left-the-repo)

## Sources

- Tudor Gîrba and Simon Wardley, [Rewilding Software Engineering](https://medium.com/feenk/rewilding-software-engineering-900ca95ebc8c), a book written in the open, and Gîrba's work on moldable development and Glamorous Toolkit.
- Will Larson, [Developing leadership styles](https://lethain.com/developing-leadership-styles/), October 2023, a chapter from *The Engineering Executive's Primer*.
- Jocelyn Englund, [ItsyBIT EVE Template](https://github.com/jocelynenglund/itsybit-eve-template), GitHub, 2026.
- Martin Dilger, [E.V.E - Event Modeling, Vertical Slices and Event Sourcing (with a real example)](https://www.linkedin.com/pulse/using-event-sourcing-really-worth-martin-dilger-crtwe/), LinkedIn.
- Martin Dilger, [Understanding Eventsourcing](https://leanpub.com/eventmodeling-and-eventsourcing), 2024.
