---
title: "A Workshop Full of Agents Is Not a Factory"
description: "Anthropic's head of engineering for Claude Platform says Anthropic works in the spirit of a software factory. A factory repeats one fixed process, and its quality is built in. What Anthropic describes is one-off craft, done by agents and inspected by agents."
created: 2026-12-02
updated: 2026-12-06
status: published
venue: chronograph, linkedin
published: https://chronograph.rosenlidholm.se/a-workshop-is-not-a-factory
---

# A Workshop Full of Agents Is Not a Factory

![Robots at two workbenches making one-off parts while other robots inspect them with magnifying glasses, beside a tall stack of output, and a person at an event model blueprint feeding a machine that turns out event model slices on a conveyor](a-workshop-is-not-a-factory.png)

> **factory:** a building or set of buildings where large amounts of goods are made using machines
>
> **workshop:** a room or building where things are made or repaired using machines and/or tools

— [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/factory)

## Agents or a compiler

Suppose you have designed a new programming language: statically typed, compiled, with semantics you are proud of. Now you need running programs, and you have two options.

The first is a team of agents. Every time someone writes a program, an agent reads it and writes the machine code. A second agent reviews that machine code. A classifier agent decides whether the change is risky enough for a human to read the assembly. QA agents run the binary around the clock and open pull requests when it misbehaves. Because the machine code is the only thing that runs, you keep it in version control, and when the volume outgrows Git, you build a new version control system.

The second is a compiler. Skilled engineers build it with frontier models. From then on every build takes seconds, costs no tokens, and turns the same source into the same binary every time. Almost nobody reads its output, and nobody commits it.

No computer scientist picks the first option. It is slow, it costs money per program, it gives a different result on every run, and its quality comes from inspecting the output after the fact. The second is built once and fast forever, and its quality comes from the compiler having been made right.

Yet the first option is what our industry has started calling a software factory.

I spent 1997 to 1999 at Tetra Pak R&D, first writing my master's thesis and then employed, in Industrial IT, a department whose work was industrial automation. A plant is not written from scratch. It is assembled from standard function blocks in standard languages, and tooling configures, tests and runs it. To me, a software factory is industrial automation for information systems: [software civil engineering](https://chronograph.rosenlidholm.se/software-civil-engineering) put to work.

You build the tooling once: transformers such as source generators, metaprogramming, interpreters and code generators, plus harnesses that deal with what is unique to each job. The compiler above is one such tool. A compiler targets one hardware architecture, or one runtime such as the JVM or the CLR. A factory targets one software architecture and the runtime it runs on: a particular cloud and the services chosen from it. Together the tools create and operate systems on that target cheaply, fast and with very high quality. Ours is FVE³ (a factory on vertical slice architecture, with event sourcing, event modeling and experience modeling), and any information system can be built on it.

## The latest factory that isn't one

In a recent episode of [*The Pragmatic Engineer*](https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in), [Gergely Orosz](https://www.linkedin.com/in/gergelyorosz/) asked [Katelyn Lesse](https://www.linkedin.com/in/katelynlesse/), head of engineering for Claude Platform at Anthropic, whether her teams' way of working could be called a software factory. Her answer: "I haven't really heard us use the term internally, but I do think that the spirit of what it's talking about is very much something that we are doing at Anthropic." Then she described it: "you've got the agents that are actually making the change, you've got agents that are verifying the change, you've got agents that are taking the first pass at code review, maybe they're doing the whole code review." Next come agents that deploy, the QA agents they have started trying out, which keep testing the system in production, and a Claude that takes the first on-call page.

The work she described is impressive. A small team rewrote the API layer that serves every Claude token, from Python to Rust, in five or six months. Another team built Claude Managed Agents, threw the first version away and rebuilt it from first principles.

Look at what these have in common. Each was done once. A rewrite is a project. A system rebuilt from first principles is a prototype that earned a second draft.

None of that is a factory.

## A factory is repetition

Both halves of the dictionary's definition matter. Large amounts means the same thing, made again and again. Machines means the know-how sits in fixed equipment instead of in the people at the bench.

Operations management made the same point almost fifty years ago. In their [product-process matrix](https://en.wikipedia.org/wiki/Hayes-Wheelwright_matrix), Robert Hayes and Steven Wheelwright matched the process to the product. One-of-a-kind work belongs in a job shop or a project. Standard work in volume belongs on a line. Neither is better. A process is right when it fits what it makes, and the costly mistakes are the mismatches: a line built for a single unit, or a job shop asked to turn out millions.

Software borrowed the word with that meaning intact. In 1968 Bob Bemer urged General Electric to build a "software factory" to [reduce the variability](https://dspace.mit.edu/bitstream/1721.1/2280/1/SWP-3087-24832363.pdf) in how programmers worked, through standard tools. The same year, at the NATO conference that named software engineering, Doug McIlroy asked for mass-produced components. Hitachi opened its Software Works in 1969, and the Japanese factories that Michael Cusumano studied in [*Japan's Software Factories*](https://academic.oup.com/book/52424) were built around reuse. In 2004 Jack Greenfield and Keith Short published *Software Factories*: product lines, domain-specific languages and generators for assembling families of similar applications. For almost sixty years the word has meant repetition, reuse and less variance.

Software adds one twist. Copying the product costs nothing, so a software factory cannot be about copies. What repeats is the transformation: a decision about the business, turned into running code, slice after slice, workflow after workflow. A software factory is a fixed process that makes that transformation the same way every time. The process is cheap to run, like a line, and like a compiler. Building it used to be the expensive part. It no longer is: skilled engineers with Claude Code and Fable, or similar tools, can build it.

So the trouble is not the work Anthropic described. A rewrite and a rebuild are one-offs, and a workshop is the right place for one-offs. The trouble is the sign over the door, and others have already hung it: Israel Electronics News headlined its report on Anthropic's tooling ["Agents Write, Agents Review: Inside Anthropic's Software Factory"](https://techtime.news/2026/10/26/anthropic/).

Does Anthropic have anything to build a factory for? I think it does. A platform like theirs is full of work that repeats, such as the SDK updates that follow every new API version or model. But none of Lesse's examples were that work. A rewrite and a rebuild belong to no family of products, so there is no language to describe them, and without a language a compiler has nothing to translate. A factory that took them on would have to be a factory for everything. Amazon could build an everything store. An everything factory is an oxymoron at best.

LEGO shows what a factory can do instead. Its factories make thousands of brick types, all on one system of studs and tubes, so they combine into almost anything. Ours works the same way: it makes the slices of one target architecture, and any information system can be assembled from them. A rewrite of an existing system is not made of anyone's bricks.

## Craftsmen turned managers of agentic craftsmen

Lesse describes teams of about the same size as before, skewing more senior. The tech lead no longer designs a system for mid-level engineers to implement. Instead "anyone on the team is likely thinking deeply about design or thinking deeply about coordination with other teams and then they're, you know, orchestrating Claudes to go and build it." The average engineer, she says, spends "so much more of their time on that type of coordination work and much less on actual implementation."

The craftsmen have become managers of agentic craftsmen. I [predicted as much](https://www.linkedin.com/pulse/from-software-developerengineer-ai-engineering-evolve-ros%C3%A9n-lidholm-htpgf/) more than a year and a half ago: the engineer "won't just write code – they'll manage an expanding team of AI agents." The craftsmen they manage are not specialised either. Anthropic does not run a floor of agents with their own identities: "you've kind of got your one Claude," and it works in every role. That is the workshop, scaled up. The know-how lives in the people and the agents at the bench, so every job needs someone to coordinate them, and the coordination grows with the number of hands. A factory moves the know-how into fixed equipment, and most of the coordination goes with it.

Orosz reached for civil engineering in the episode, with AI as "a new material". Agents in a workshop give incremental gains; the large ones need specification and verification first.

Quality in the workshop comes from looking. An agent makes the change, another verifies it, another reviews it. QA agents test the running system against a human-written description of how it should work, and open pull requests when it does not. A Claude takes the first page. Each of these finds a defect after it has been made. W. Edwards Deming said it in the third of his [fourteen points](https://en.wikipedia.org/wiki/W._Edwards_Deming): "Cease dependence on inspection to achieve quality. Eliminate the need for inspection on a mass basis by building quality into the product in the first place." Anthropic's own [account of its code review](https://claude.dev/blog/solving-code-review-at-anthropic/) shows where the other road leads: one pull request went through more than fifty rounds of agent review and fixes overnight before its author stopped it. Agents make inspection cheap. They do not make it something else.

The clearest case is the most routine one. Every new API version or model means a version bump across Anthropic's SDKs, a change Lesse calls "very mechanical". Claude opens the pull request, and a second Claude reviews it and decides whether it is one of the mechanical changes they know how to do or risky enough for a human. That is a change that repeats, inspected every time it repeats. Deming's answer is to fix the process so the change cannot come out wrong, and then stop inspecting it.

To be fair, Anthropic knows how to build quality in when it chooses to. The team picked Rust for the rewrite partly for its compile-time checks: "as long as you can get stuff to be verifiable, you're in a really really great spot." To trust the new system, they ran real requests through both Python and Rust and drove the share of differing results down "day over day" until it was near perfect. After that, "you don't have to look at every single line of Rust code that's getting written." That is quality built into the process, not inspected into the product. It was also built for one migration and taken down when the migration was done. A factory keeps that kind of check running on every build.

The Claude Code team makes the same move in its review. When the reviewer keeps flagging the same thing, they "fix it at the source: in the skill, with a lint rule", and the share of merged pull requests they had to revert fell by more than 40 percent over a period in which merged pull requests more than doubled. Fixing the source is Deming's move, and a lint rule is a small piece of factory. But it gets added one rule at a time, and every change is still inspected.

## Agents as a station, not the line

Our factory uses agents too. The difference is where they stand. 80% of the backend code is metaprogrammed deterministically from the event model, and none of it is committed. The generators leave open the bodies of small, pure functions with fixed signatures. An agent fills them in a harness that loops until the code compiles, every scenario passes and the code-health gates are green. Each slice is sealed by a content hash, so the agent filling one body cannot change any other slice.

The agent decides one thing: how to write a body that passes its scenarios and gates. Two runs can produce different text. They cannot produce different behaviour on anything the scenarios cover, or code below the bar the gates measure. That is ordinary manufacturing: no two steel beams are identical at the grain, and every one meets the tolerance on the drawing, as I argued in [Steel Is Sampled, Too](https://chronograph.rosenlidholm.se/steel-is-sampled-too). Where the scenarios leave behaviour open, it does not decide quietly. It records a guess, a person checks it, and the answer goes into the model.

The frontend has no code at all. The experience model is interpreted per request, much as [SQLPage](https://sql-page.com/) renders a website from SQL queries, so there is nothing to generate, review or version.

Each part has a counterpart on an automated plant:

| Industrial automation             | In our factory                                       |
| --------------------------------- | ---------------------------------------------------- |
| Engineering station (where the plant is designed and built) | Generator and agent harness |
| PLC (the controller that runs the plant's logic) | The compiled event model |
| HMI (the screens operators use) | The interpreted experience model |
| Historian (the record of every signal) | The event ledger (the record of every business fact) |
| Factory and site acceptance tests | BDD scenarios, approval tests, and code-health gates |

## The code leaves the repo

There is a simple test for any software factory: look at what is in the repo.

Anthropic's answer came up in the same conversation. Its developer acceleration team built a new source control system, Scion, to get through what Lesse called "this period of like insane number of changes". Anthropic has [published the numbers](https://www.anthropic.com/engineering/redesigning-source-control): merged changes went from around 2,500 a day to over 30,000 a day in four months, and the history of the main branch alone is almost 100 GB. It expects no slowdown, because "every bottleneck we remove immediately leads to a further increase in the amount of code we produce." The workshop built a bigger storeroom.

Go back to the compiler. Nobody commits `.o` files. The shipped product is made of them, but they are a function of the source, the compiler and its settings, so versioning them would record no decision. Where generated code does get committed, as Go projects do with protobuf stubs, it is because the generator runs outside the build. Put the generator inside the build and the reason disappears. Leave it outside and the code drifts from its source, the way a plant drifts from its program when someone patches the running controller. If the abstraction really goes up, the same thing happens one level higher. The specs enter the repo and the source code leaves it. You version the models and the languages they are written in, and the code becomes a build output, made again on every build. It does not need a new source control system. It does not need source control at all. What ships is still kept, the way release binaries always have been, in an artifact store for rollback and audit. An artifact store holds what shipped. Source control holds why.

In [The Spec Is the Product](https://chronograph.rosenlidholm.se/the-spec-is-the-product) I called this arrangement rung 2½, the AI plaster: one model transforms, another verifies, and the output is still what you keep, review and store. It hangs off the side of the ladder, because a half-rung holds no weight. A bigger repo for agent code makes the plaster thicker. It does not add a rung.

In a factory, the repo grows with the specifications, not with the output.
