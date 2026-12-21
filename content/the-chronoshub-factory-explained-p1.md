---
title: "AI Raises the Level of Abstraction Only With a New Kind of Compiler and Interpreter"
description: "The ChronosHub factory explained, part 1. Programming moves up a level when a small language, a deterministic translator and a place to work exist together. Our factory has that twice: the event model, compiled in two passes, for what a system does, and the experience model, interpreted and bound at build time, for what people see, with no front-end code in any product. Code health and proof are built into the build."
created: 2026-12-17
updated: 2026-12-21
status: published
venue: chronograph, linkedin
published: https://chronograph.rosenlidholm.se/the-chronoshub-factory-explained-p1
---

# AI Raises the Level of Abstraction Only With a New Kind of Compiler and Interpreter

![A two-storey building in cutaway. Upstairs a team works at an event model board and a board of page wireframes. Two machines pass through the floor: a press that turns out identical tiles on a conveyor, and a projector that casts pages onto a monitor, a phone and a terminal. Downstairs there is nobody, only an empty desk](factory-explained-hero.jpeg)

> [!abstract] TL;DR
> We are told that AI raises the level of abstraction of software engineering. It can, but not by turning English into code. A level is raised when three things exist together: a small, closed language at the new level, a deterministic translator to the level below, and a place to work in which nobody needs the level below.
>
> Our factory is that, twice. The domain logic is programmed in em, the event model, and compiled in two passes: the first derives the structure of the system, the second writes its decisions. What people and agents see is programmed in xm, the experience model, and interpreted: per request where load is light, bound at build time where speed matters, with no front-end code in the product either way.
>
> Quality is not reviewed in afterwards. It is built in: both languages are defined in Lean, the checkers and the translator carry proofs that agents write and a kernel checks, and every line the build writes has to clear a code-health threshold. The result is a team that programs a business in the business's own terms and ships a running system without opening the code.

## When did you last read the assembly?

Most of us would answer: years ago, to chase one bug, or never.

Matt Godbolt built Compiler Explorer so that people could read the assembly their compiler emits, and even he does not ask anyone to live there. His rule, from an interview in 2025: "I think you should know one level well, have a working knowledge of the level beneath you", and be "aware of the shape of the layer beneath that". Scott Hanselman said it more broadly in 2012: "Everything is a layer of abstraction over something else", and the thing to learn is "that everything new and simple hides something large and complex".

Hold Godbolt's rule against a team that works in our factory. The level they know well is the model. The level beneath it, where a working knowledge is enough, is C#. IL has dropped to the layer whose shape you are aware of. That is the good news: knowing C# is now sufficient. The better news is that you finally get to write your own compiler.

![Two stacks of levels side by side. A C# team knows C# well, has a working knowledge of IL and is aware of the shape of machine code. A team in the factory knows the model well, has a working knowledge of C# and is aware of the shape of IL. The place of work has moved up one level](factory-explained-level.svg)

*Godbolt's three levels, for a C# team and for a team in the factory. The place of work has moved up one level, and C# has become the level you only need a working knowledge of.*

Nobody reads the assembly because nobody has to, and that is all a raised level of abstraction means. It gives a test, and the rest of this article leans on it: **a level has been raised when the level below stops being a place of work.** Nobody edits it, reviews it, versions it or debugs in it.

The claim that AI raises the level of abstraction, with English as the new source language, should bother anyone with a computer science degree, because it looks like no raise we were ever taught. So this article works from first principles. It says what a raise takes, and then shows the one we built.

## Every raise shipped three things

A raise needs a language, a translator and a workbench, and it needs them together.

- **A language.** Small and closed, so that a machine can decide by a few rules whether a text in it is legal.
- **A translator.** Deterministic: the same source gives the same result. That is what lets you review it once, as a tool, and never review its output.
- **A workbench.** A place where writing, checking, asking, comparing and debugging all happen at the new level.

Fred Brooks called high-level languages "the most powerful stroke for software productivity, reliability, and simplicity". The stroke was never the notation alone. When Fortran arrived in 1957, programmers doubted that a compiler could match hand-written code, and the notation did not settle the argument. The compiler's output did, by running nearly as fast as what they wrote by hand.

| Raise | Language | Translator | What stopped being a place of work |
| --- | --- | --- | --- |
| Machine code to assembly | Mnemonics | An assembler | Numeric codes |
| Assembly to Fortran and its heirs | Formulas, then structured code | A compiler | Assembly |
| File access to SQL | Queries | A query planner, which is an interpreter | Hand-written access paths |
| Drawing code to HTML | Markup | A browser, which is an interpreter | Rendering code per page |
| Servers to Terraform | Resources | Plan and apply | Scripts and consoles |

Each row also grew its tools at the new level: the symbolic debugger, the query console and its explain plan, the browser's developer tools, the plan diff. In 2005 Martin Fowler defined a language workbench by three parts: a schema, an editor and a generator. The editor is in the definition, not beside it.

Two of the five translators are interpreters. A raise has never required a compiler in particular. It requires a function.

## The raises that did not hold

CASE tools, fourth-generation languages, model-driven architecture and most low-code platforms had a language and a generator. Then they kept the generated code in the repository, where people edited it. The level below stayed a place of work, so the level never rose. I told that story in [The Spec Is the Product](https://chronograph.rosenlidholm.se/the-spec-is-the-product).

Now hold English plus an agent against the same three columns. The language is open, so nothing can decide whether a text in it is legal. The translator is a sample from a distribution, not a function. The workbench is still the code editor. And the level below is busier than ever: the code is committed, reviewed by more agents, and stored in such volume that Anthropic built a new version control system to hold it. I made that argument in [A Workshop Full of Agents Is Not a Factory](https://chronograph.rosenlidholm.se/a-workshop-is-not-a-factory) and will not repeat it.

So the question for anyone who wants AI to raise the level is not which model to prompt. It is which language, which translator and which workbench. And then where, in that arrangement, a language model does work that nobody has to check by hand. Here are our answers.

## Programming one level up

This is what work looks like in the factory.

The people who know the business sit with a product manager, a designer and engineers in front of one model. They add a slice: an author submits a manuscript. They say which facts are recorded and where each value comes from, when the submission is refused, and what the author sees afterwards. They write the examples in the business's own words. The model is checked while they talk. When the slice is ready they mark it, and a release is cut.

Nobody writes a controller, a handler, a migration, a test class, a component or a page. Nobody reviews a pull request of generated code, because there is none: the build derives the system from the model and keeps nothing in between. What reaches production is what the model says, with every example passing, every line that was written scored for health, and the properties of the model proved.

It is an ordinary dream. It is what a C# programmer already has with respect to IL. We moved it up one level, to where the business is.

What the room gets back is feedback at the level it works on, while it works. A field with no origin is marked the moment it is drawn, not found in a review a week later. A change to what people see is shown as the page before and the page after. Beside the two pictures it is listed element by element: this command moved, this field was added, this label changed.

![A page before and after a change to the experience model, side by side, with three changes ringed and numbered on both pictures, and beside them the same three changes listed element by element: a command moved, a field was added, a label changed](factory-explained-diff.svg)

*A change to what people see, in the team's own editor: the page before and after with each change ringed, and the same changes listed element by element.*

This is Chad Fowler's argument in [SaaS Isn't Dead. Sameness Is.](https://chadfowler.com/regenerative-software/3mtu6c5wsvc2n/) turned on our own tools. His point is that ten thousand companies no longer need to use the same application. The same holds one floor down: ten thousand engineering teams no longer need the same editor. Visual Studio, Rider, Figma and Figma Make are built for everyone's code and everyone's screens. We have neither code nor screens to edit, so we built editors for what we do have, which is two models. It is vertical integration of the toolchain, from the language through the translator to the place of work, and each of the three can be as small as it is because we own the other two.

It takes two languages, because a system gives two kinds of answer. What it does must be the same every time. What people and agents see should keep getting better. The first is compiled. The second is interpreted.

## em: the domain logic, as a language

Designing the factory began as language design, and each of the two languages is small on purpose.

**em, the event model, says what the system does.** It is a dialect of Event Modeling, which Adam Dymitruk summed up as "3 moving pieces and 4 patterns based on 2 ideas". A product is told as a timeline of slices. Every slice is one of four patterns: a state change, a state view, an automation or a translation from another system. One slice looks like this:

```yaml
Submit manuscript:
  steps:
    - c: Author / Submit manuscript
      props: { manuscriptId: Guid, journalId: Guid, title: string }
    - e: Manuscript / Manuscript submitted
      props: { manuscriptId: Guid, journalId: Guid, title: string, submittedAt: DateTimeOffset }
    - x: Submissions closed
      when: not Journal.windowOpen
  tests:
    Submitting after the window closes is rejected:
      given:
        - v: State / Journal
          props: { windowOpen: false }
      when:
        - c: Submit manuscript
      then:
        - x: Submissions closed
```

Three properties make this a programming language for domain logic, and not a diagram format.

**A rule is stated once, in a closed language.** A refusal says when it applies, in a rule language of a handful of words: equals, is among, is absent, at least, every, and, or, not. That is enough for nearly every guard an information system has, and small enough that a machine can read a rule, check it and translate it. It is also the sentence the business would say: submissions are refused when the window is closed.

**The examples are the tests.** Every slice carries its own examples, written as Given, When, Then. A rule says it for every case. An example shows one case to the people who own the rule, and tests both the rule and the compiler. An example is good at checking a rule and poor at carrying one, so em has a place for each. An example that contradicts its rule is an error in the model, found while you type.

**Information is complete.** This is the property of Event Modeling I value most, and Dymitruk's rule for it is one sentence: "All information has to have an origin and a destination." In em it is not a workshop habit but a rule of the language. Every field says where its value comes from, and a field that is copied names the field it is copied from. A view that shows a due date no event carries is an error, reported before anything is built. Completeness is to a model what type checking is to a program. Dozens of such rules reject a faulty model, and each rejection names the rule and the reason.

em is not Turing complete and it does not say how. It says which facts are recorded, what causes them, who reads them and what must be refused: the whole of the domain logic, and none of the plumbing.

## xm: what people see, as a language

**xm, the experience model, says what people and agents see and do.** Who sees which view and which command, in what order of importance, with what friction, landing where, under which name. It records judgment as data and never as geometry: it has no words for coordinates, containers or breakpoints. It refers to em and em never refers back, and a reference to something em does not hold is an error. The reasoning is in [The Screens Left the Repo](https://chronograph.rosenlidholm.se/the-screens-left-the-repo).

One page, for the author of the slice above:

```yaml
Manuscript:
  for: [Author]
  compose:
    - v: Manuscript
      fields:
        primary: [title, status]
        secondary: [journal, submittedAt]
        on-demand: [manuscriptId]
    - c: Submit manuscript
      prominence: primary
      confirm: true
      then: Submissions
```

It says who the page is for, which view of em it shows, which fields matter most, which command it offers, that the command asks before it acts, and where the author lands afterwards. It says nothing of pixels, columns, breakpoints or components.

## Both are defined once, in Lean

Lean is a functional programming language and a proof assistant in one. You write types and functions as in any typed functional language, you state theorems about them in the same language, and a small kernel checks every proof.

In Lean a language is a type, and a model is a value of that type. So what the language cannot say cannot be written: a command has no rows, a link holds no content, a condition is one of a handful of things and nothing else. The definition is held to reality by a round trip. Every model we have is read into the type and written back, and must come out as it went in.

That one definition replaced four. The rules used to live in a specification in prose, in a schema, in the checker's code and in the studio's copy of the checker. The prose is still there, for people. The Lean is what the tools obey, and it is what makes the rest of this article possible: a checker, a compiler and a drafter of pages that are functions, with theorems about them.

## A new kind of compiler

Much of it is the compiler from the textbook.

- **A closed grammar and syntax-directed translation.** Every construct in em has exactly one emission rule.
- **One target.** Then it was a hardware architecture. Now it is a software architecture: vertical slices on an event-sourced record, with the decisions in pure functions.
- **Errors in the source's terms.** A faulty model is rejected as a model, with the rule it breaks.
- **Output nobody stores.** The derived code exists only inside the build. Nobody commits object files either.

What is new is the source, the target, and what each of the two passes does.

**The source is a model of a business, not a program.** The compiler's input is the timeline of slices, with their rules and examples.

**The target is an architecture.** A classic compiler has to serve every program anyone might write. This one serves a family: information systems on one architecture. That narrowness is why a small team can build it, why the mapping from language to target can be one to one, and why its proofs are small.

**Pass one derives the structure.** It is a function, and it is proved. From the model it derives the commands, events and refusals as closed types, the dispatch, the endpoints, the storage, and every example as an executable test. Counted in statements, that is about four fifths of a backend, and no language model is involved in any of it. The same model gives the same output, byte for byte, at no cost in tokens.

**The gap is typed.** A two-pass compiler declares before it defines. Pass one declares every decision of the system as a method with a fixed signature and no body. Add an event to the model and the next build names the method that is now owed. The textbook has an analogue in the unresolved symbol. Every raise has kept a way down. Here the way down is declared, typed and counted.

**Pass two writes the decisions.** Most of a decision is already said in the model. Every event field names where its value comes from, so the events a command records are derived. Every refusal states its rule, so the guards are derived, by a function with a theorem: the guard refuses exactly when the rule holds. What is left is what a rule language should not try to say, which is computation. A score, a fee, a ranking, a schedule. Those bodies go to an agent, inside a harness. It may edit one slice and nothing else. Each finished slice is sealed with a content hash so that later work cannot alter it. The harness loops the agent until the code compiles, every example passes, the laws every body owes hold (replaying the same facts gives the same state), and the code is healthy.

So the agent decides nothing about the business. The people who wrote the rules and agreed on the examples decided what correct means. If a body passes every example and the behaviour is still wrong, an example was missing, and the fix is a change to the model. The longer version of the split is [The Two-Stage Rocket](https://chronograph.rosenlidholm.se/two-stage-sdd-rocket).

![The two-pass compiler. Pass one, a proved function, derives about four fifths of a backend from the event model and leaves a typed gap: each decision as a signature with no body. Pass two fills it: guards and copies by a function with a theorem, computation by an agent in a harness that loops until four checks hold. A container image leaves the build](factory-explained-two-pass.svg)

*The two-pass compiler. A proved function derives the structure and leaves each decision as a signature with no body. A second function fills in the guards and the copies, and an agent in a harness writes only the computation.*

What leaves the build is a container image, where the textbook compiler leaves a binary. Where that image runs is the subject of the runtime model, and of part 2.

## A new kind of interpreter

What people see is not derived by the compiler, and for a reason. Rendering judgment is the same for every product: how an importance tier becomes disclosure, where commands sit relative to content, how an empty list speaks. A generator would stamp a copy of that judgment into each product's repository, where it ages from the day it is generated. An interpreter keeps one living copy, so improving it once improves every screen of every product at its next release.

It is the oldest move in the stack. Nobody generates rendering code per page from HTML. The browser interprets the page, and a better browser improves every page ever written.

**A product has no front-end code.** Not little: none. No components, no templates, no stylesheet, no client-side state of its own. Its pages are data in xm, and everything that draws them belongs to the interpreter, which belongs to every product.

**When the interpreter runs is a deployment choice.** An interpreter can do its work at two moments, and the pair of models does not care which.

- **At request time.** The server walks xm on every request and draws the page from the model and the live state. Nothing is materialized, not even between two requests. It is the least machinery there is, and it is right where load is light. [The Screens Left the Repo](https://chronograph.rosenlidholm.se/the-screens-left-the-repo) describes three small products served this way.
- **At build time.** For a system that has to be fast for many people, the build runs the interpreter once per release. Everything that is the same for every visitor is bound there: what each page holds, how each placement is drawn, which address answers each view and each command, every word in every language. The result is bundled, stripped of what no page uses, and compressed. The browser parses nothing and derives nothing. It signs in, asks the backend and shows the answer.

![One product of two models and no front-end code, and one interpreter that can run at two moments: at every request, or once when the release is built, after which the browser only signs in, asks and shows](factory-explained-binding.svg)

*One product, one interpreter, two moments. Bound at request, the interpreter runs every time and keeps nothing. Bound at build, it runs once, and the browser is left to sign in, ask and show.*

It is the same interpreter both times. Specialise an interpreter to one program and what you hold is a compiled program: Yoshihiko Futamura wrote that down in 1971. The stack you work in already does it. A Minimal API route is a table that ASP.NET interprets when the app starts, and under Native AOT a source generator emits the same delegates at build time instead. Nobody rewrites a handler. A deployment property picks the moment.

Binding at build also gives back what an interpreter usually gives up. An interpreter's failures are runtime failures. Bound at build, they are build failures: a page that cannot be drawn, a link to a page that does not exist, or a view with no address behind it stops the build and names itself. And the rule of the whole factory still holds. What the build binds exists only inside the build, like object files. Nobody stores it, so nothing can drift from the model.

Five more things are new against the browser.

**Most of a page is drafted, not written.** A function in Lean drafts every page from em and a short brief. The brief says whom the page is for, what its address takes, and which views and commands it holds. Everything else is a question with one answer, given by one function: where a command sits and how much it stands out, which fields a list shows and in what order, when a thing is drawn, what a form asks. Those functions are the house style, written down as rules instead of as a style guide. On the forty pages of one product, the drafts say about nine tenths of what the pages written by people say. People write the brief, and the places where a page should depart from the draft.

**The design rules are held like axioms.** Each rule has a name, and three theorems are proved of the set. The drafter follows all of them, so they do not contradict each other. Any drafter that follows all of them writes the same page, so they leave no choice open. And none follows from the others, so none can be dropped.

**No dead ends, by proof.** A model can pass every rule of its language and still leave a person stuck: a page nothing leads to, a link that cannot open its page because it gives it too little, a command that can never be sent. A checker finds each of these, and a theorem says what an application it passes is free of. Every page can be reached, every link gives its page what it needs, and every command can be sent.

**The screen asks the model.** A command the system would refuse is drawn disabled, with the refusal as the reason. The rule has one copy, in em, and the screen never restates it.

**One pair of models, five surfaces.** A command is already a typed call with named refusals. A view is already a query. So web, API, command line, MCP tools and MCP apps are five readings of the same pair, each bound the same way. A product built for people is built for agents in the same stroke.

What is left in the browser is drawing, and no proof follows it there. So on every build the renderer's working-out is compared with the Lean definition's, page by page.

## One of each

The two verbs are not a matter of taste. Each fits one kind of answer.

| Model | Verb | Contract | Fits | Proved |
| --- | --- | --- | --- | --- |
| em | Compiled | Equality: the result is exactly a function of the model | What must be the same every time: what the system does | The checker is complete. Pass one is total, covering and stable. A guard refuses exactly when its rule holds |
| xm | Interpreted, per request or bound at build | Conformance: the result stays within what the model allows | What should keep improving: what people see | The design rules agree, decide and are independent. An application the checker passes has no dead ends |

![The modelling studio is the one place of work. Under it stand two models: em, which is compiled in two passes, and xm, which is interpreted, bound at build or run at request, with no front-end code in a product. Both are defined in Lean. Three gates, examples, code health and proof, stand before the running system with its five surfaces and its record of business facts, and production reports back to the studio](factory-explained-toolchain.svg)

*Two models, two translators, three gates, one studio. em is compiled in two passes and xm is interpreted, both stand on one definition in Lean, and nothing between a model and the running system is kept as a file.*

## Quality is built in

At the old level, quality is inspected in. Someone reviews the code, someone keeps the test suite alive, someone reads the report of a static analyser and decides which findings to ignore this sprint. One level up, quality is a property of the build. There are three gates, and no person operates any of them.

![Three gates stand between a model and a release, and no person operates any of them: the business's examples run as tests, a code-health threshold that only moves up, and a kernel that checks every proof. A failure at the first two goes back to the agent, a failure at the third back to the model](factory-explained-gates.svg)

*Three gates between a model and a release, and no person at any of them. A failure at the first two goes back to the agent. A failure at the third goes back to the model.*

### The examples

The business's examples are the tests. They are derived by pass one, they run on every build, and a release in which one fails does not exist. Nobody maintains a test suite, because nobody wrote one. They wrote down what the business expects.

### Code health

The second pass writes code, and code that passes its tests can still be a tangle. So every function the build writes is scored for health, a measure of how hard code is to understand and to change (we use CodeScene's). The build has a threshold. Under it there is no release: the agent gets the finding back and works until the body clears it. The threshold only ever moves up.

Why hold code to that standard when nobody is meant to read it? For the reason Godbolt keeps a working knowledge of the level beneath him. The level below is not a place of work, but it is a place you can visit. The day you do, to chase the one bug, it reads like code a careful colleague wrote. The agent that writes the next body needs it as much. Adam Tornhill, who founded CodeScene: "Coding via agents requires more rigor, more structure, more code quality, not less."

### Proof

A translator you review once and trust from then on is the whole economy of a raise. So the review had better be good, and that is the weak point of every home-made compiler.

GCC, the JVM and the CLR earned their trust by mileage: decades of use by millions of programmers, who found the bugs for each other. A factory's compiler has a few dozen users and one target. It will never earn trust by mileage. It has to earn it by construction, and construction means proof.

Proof used to be out of reach for a team like ours. Martin Kleppmann's baseline is the seL4 kernel, where 8,700 lines of C took "20 person-years and 200,000 lines of Isabelle code". In December 2025 he predicted that AI "will bring formal verification, which for decades has been a bit of a fringe pursuit, into the software engineering mainstream". His reason is the one that matters here: a hallucinated proof does no harm, because "the proof checker will reject any invalid proof".

Read that sentence as an engineer who has to decide where to let a language model work. Almost everything a model writes needs a reviewer, and the review is the bottleneck. A proof does not. It passes the kernel or it fails, in seconds, and no opinion is involved. **A proof is the one thing a language model writes that nobody has to review.** So that is where our agents do their heaviest work. We do not ask the language model to be the compiler. We ask it to prove things about the compiler.

The cost is small. One of our engineers, working with an agent, modelled the experience language in Lean in under two weeks, including one full rewrite when the language changed version: about fourteen thousand lines and about three hundred theorems. What they say is in the table under One of each.

Proof also finds things. "Complete by construction" was a sentence in our specification, and stating it as a theorem is how we found out what it had to mean. To state it we had to define what having an origin is: something a person typed, a handler generated, another system supplied, or the caller's own identity. The definition handed us a counterexample at once: four fields that copy each other in a ring. The view takes a title from the event, the screen takes it from the view, the command from the screen and the event from the command. Nobody types that title and nothing generates it. Every rule accepted the model, because each rule checked one hop and none asked where the hops end. The checker got one more rule, and the theorem holds. Its proof is a page of Lean.

The definition and the theorem, as the kernel reads them:

```lean
/-- A model, as far as lineage goes: which fields are origins, and which fields each field says it is copied from. -/
structure Lineage (F : Type) where
  origin : F → Bool
  copies : F → List F

/-- A field is grounded: it is an origin, or it copies a grounded field. -/
inductive Grounded (m : Lineage F) : F → Prop where
  | origin {f : F} (h : m.origin f = true) : Grounded m f
  | copy {f g : F} (hg : g ∈ m.copies f) (h : Grounded m g) : Grounded m f

/-- A model the check says nothing of: every one of its fields is grounded. -/
theorem ungrounded_nil {m : Lineage F} {fs : List F} (h : m.ungrounded fs = []) :
    ∀ f ∈ fs, Grounded m f := by
  intro f hf
  simp only [Lineage.ungrounded, List.filter_eq_nil_iff] at h
  have := h f hf
  simp only [Bool.not_eq_true', Bool.not_eq_false, List.contains_iff_mem] at this
  exact reach_grounded m fs _ f this
```

A ring is not grounded for a reason that needs no rule: a grounded field is reached in finitely many steps from an origin, and a ring has no first step.

Nobody reads the proofs either. The kernel does. For that to be safe, three rules hold, and they are rules of the build, not of good intentions.

- **No unproven step.** Lean lets a proof be left open with a placeholder. Our build refuses one, and refuses any warning.
- **Nothing on trust.** A program reads everything that was built and reports what each theorem rests on. It stops on anything but the three axioms of Lean's own logic.
- **The audit is audited.** Its own test feeds it a library broken on purpose, and it must object.

There is another road to the same summit, and it is worth saying where ours parts from it. Kleppmann, Leonardo de Moura, who created Lean, and Ashwin Rao at Stanford all argue that proof changes what AI may be trusted with. De Moura: "As AI takes over implementation, specification becomes the core engineering discipline." Rao wants specifications written in a dependently typed language and compiled by AI, so that "the problem specifications we write in this language will be the new source code". Hold that against this article's own test, and it passes: the language is closed, the checker is sound, and nobody has to read what the model wrote. I once wrote of full formal synthesis that nobody serious is claiming it. That is out of date.

We agree about proof and differ about what to prove. They prove each program, each time it is generated. We prove the translator, once per version of the language. Under their arrangement the same specification yields a different program at every build: different text, different performance, a fresh bill in tokens and a new proof to find. Under ours the build is a function and the proofs were paid for when the translator was written.

A proof holds where it applies, and the famous proved compiler shows what that is worth. When the Csmith team threw random programs at C compilers in 2011, they found "79 GCC bugs and 202 LLVM bugs". Of CompCert's proven part they wrote: "the middle-end bugs we found in all other compilers are absent". So we prove what can be proved, and where a proof cannot follow, in the renderer and the runtime, the build tests against the definition.

## The studio

Code that is never stored cannot be opened in an editor. So every question about the system has to be answerable at the level of the model, and the workbench stops being a convenience. Deciding to keep no derived code is what forced the studio to exist.

![Six drawings of what the modelling studio does: model, check, ask, release, see the change, watch and count](factory-explained-studio.svg)

*What the studio does, as drawings and not screenshots. The example in the Ask panel is the slice shown earlier.*

**Model.** The product is laid out as slices on timelines, on a canvas with four zoom levels: the whole workspace, one model, the slices of a chapter, and one slice opened as a card. A catalogue holds every slice and every event once, and a model is a set of memberships over it, so the same slice can appear in more than one story.

**Check.** The rules of both languages are judged while you model. A finding sits on the slice it concerns and marks the field, and one tray lists them all. The findings come from the Lean checkers, so a clean model is more than a clean lint: it has the properties the theorems state.

**Ask.** Anyone can ask the model a question in plain words: can an author submit after the window closes? The answer is a verdict (yes, no, partly, or the model doesn't say), the slices where it is decided, the rule that decides it and the examples that show it. The agent that answers can only read. This is AI used on the level we raised to: business rules and user journeys can be asked about, because they are stated somewhere a machine can read.

**Release.** A slice is marked ready, and ready slices are gathered into a release. Before the release is cut, the factory judges whether it can build it, and a second person approves the exact content hash. The cut is a signed snapshot of the model. A build run takes it and runs unattended. There are no sprints in a factory, but a continuous flow: a slice ships when it is ready.

**See the change.** A change to a model is shown on the pages it touches, as described above. It was built for people who read neither language.

**Watch and count.** The studio holds the desired state, which is the model. Production reports what it actually serves after every rollout. The studio compares the two for each slice and says: released, awaiting deploy, or drift. It also counts. Every release reports how many statements the compiler derived, how many were written, and the health of what was written. Every agent session reports, for each slice, whether it went green, how many failed runs came first and why, and what it cost in tokens and money. So the cost of a finished slice is a chart, by week, by compiler version and by language model, and every unattended run has a budget. The financial operations of the build come with the workbench.

Three more things about the studio matter to the argument.

- **Its users changed.** A code editor is for one programmer. The studio is for a room: the people who know the business, product and engineering. It is also for agents, since everything the studio can do is offered as an MCP tool.
- **It is written in its own language.** The studio is itself modelled in em and built by the compiler, slice by slice, and it watches its own production the way it watches any product's. A compiler that compiles itself is the classic rite of passage.
- **It is where the level is really raised.** A product's model runs to tens of thousands of lines, and nobody wants to read that either. The text of a model is to the studio what the syntax tree is to an editor: the stored form, not the place of work.

## What the raise buys

- **The whole portfolio improves at once.** A better compiler improves every backend at its next build. A better renderer improves every screen. A security fix in the architecture is one change, in one place.
- **The architecture stops being a life sentence.** The target is a back end of the compiler. Moving every product to a new one is a compiler project, not a rewrite of each product.
- **People work where no machine can stand in for them.** They decide what the business wants, in a language the business can read.

## Where it stops

A realistic dream has edges, and these are ours.

- **It is for one family of systems.** New information systems on one architecture. A game engine or a trading system at microsecond latency wants another compiler.
- **There is a way down, and it is used.** Joel Spolsky's law says all non-trivial abstractions leak. Ours leak through the bodies an agent writes. The way down is typed, named and counted, and the studio shows the count for every release.
- **There are two small languages to learn.** Small is the design goal, and still it is a cost.
- **No proof says the specification is what the customer meant.** Kleppmann names that catch himself: "the challenge will move to correctly defining the specification". Mike Dodds of Galois says it shorter: "Even Claude can't tell us what to want." A language the business can read, examples they can approve and a studio that shows them what a change does are our answer. I would want them on any road.

## Three more models

em and xm are two of five. A system can also work on the drawing board and fail where it runs, run and be operated by hand, or break a rule. Those are the runtime model, the operations model and the policy model.

![Four specification models drawn as rings, each derived from the one inside it: the event model innermost, then the experience model, the runtime model and the operations model. The policy model is not a ring: it cuts through all four](factory-explained-five-models.svg)

*Four models as rings, each derived from the one inside it. The policy model is not a ring: it cuts through all four. This part covers the two inner rings.*

This was part 1 of The ChronosHub factory explained. Part 2 takes the runtime model: where the container image goes, and how well it has to run there.

So, when did you last read the assembly? The honest answer is the measure of a raise. For the structure of our backends the level below is no longer a place of work, because there is no file to open. For the screens there never was one. For the decisions it is a place where a function works, and then an agent, under the model's rules, its examples, a health threshold and a kernel.

AI did raise the level here, and not by turning English into code. It made a compiler, an interpreter and their proofs cheap enough for a small team to build, and it writes the little that a function cannot. The raise is finished the day someone asks one of our engineers when they last read the C#, and they have to think about it.

## Earlier pieces on the factory

- ["The Spec Is the Product" Is a Slogan Until the Code Leaves Your Repo](https://chronograph.rosenlidholm.se/the-spec-is-the-product)
- [The Screens Left the Repo, and Nothing Replaced Them](https://chronograph.rosenlidholm.se/the-screens-left-the-repo)
- [The Two-Stage Rocket Fills the Hole the Thought-Leaders Identified](https://chronograph.rosenlidholm.se/two-stage-sdd-rocket)
- [Who decides? The software factory as a decision architecture](https://chronograph.rosenlidholm.se/who-decides-in-the-factory)
- [A Workshop Full of Agents Is Not a Factory](https://chronograph.rosenlidholm.se/a-workshop-is-not-a-factory)

## Sources

- Matt Godbolt with Adam Gordon Bell, [Godbolt's Rule: When Abstractions Fail](https://corecursive.com/godbolt-rule-matt-godbolt/), CoRecursive #116, 2025-11-04.
- Scott Hanselman, [Please Learn to Think about Abstractions](https://www.hanselman.com/blog/please-learn-to-think-about-abstractions), 2012-05-16.
- Fred Brooks, [No Silver Bullet: Essence and Accidents of Software Engineering](https://worrydream.com/refs/Brooks_1986_-_No_Silver_Bullet.pdf), 1986.
- John Backus, [The History of FORTRAN I, II, and III](https://www.softwarepreservation.org/projects/FORTRAN/paper/p25-backus.pdf), and IBM's [history of Fortran](https://www.ibm.com/history/fortran).
- Martin Fowler, [Language Workbenches: The Killer-App for Domain Specific Languages?](https://www.martinfowler.com/articles/languageWorkbench.html), 2005.
- Chad Fowler, [SaaS Isn't Dead. Sameness Is.](https://chadfowler.com/regenerative-software/3mtu6c5wsvc2n/), The Phoenix Architecture.
- Adam Tornhill, [Agentic AI Coding: Best Practice Patterns for Speed with Quality](https://codescene.com/blog/agentic-ai-coding-best-practice-patterns-for-speed-with-quality), CodeScene, 2025.
- Adam Dymitruk, [Event Modeling: What is it?](https://eventmodeling.org/posts/what-is-event-modeling/), 2019-06-23.
- [Lean](https://lean-lang.org/), the programming language and proof assistant.
- Yoshihiko Futamura, Partial Evaluation of Computation Process: An Approach to a Compiler-Compiler, 1971.
- Martin Kleppmann, [Prediction: AI will make formal verification go mainstream](https://martin.kleppmann.com/2025/12/08/ai-formal-verification.html), 2025-12-08.
- Leonardo de Moura, [When AI Writes the World's Software, Who Verifies It?](https://leodemoura.github.io/blog/2026-2-28-when-ai-writes-the-worlds-software-who-verifies-it/), 2026-02-28.
- Ashwin Rao, [The Future of Programming: From Problem Specifications to AI-Compiled Implementations](https://github.com/coverdrive/technical-documents/blob/master/math/ProblemSpecLanguage/ProblemSpecLanguage.pdf), 2026-03-15.
- Mike Dodds, [Specifications Don't Exist](https://www.galois.com/articles/specifications-dont-exist), Galois, 2025-06-16.
- Xuejun Yang, Yang Chen, Eric Eide and John Regehr, [Finding and Understanding Bugs in C Compilers](https://www-old.cs.utah.edu/~regehr/papers/pldi11-preprint.pdf), PLDI 2011.
- Joel Spolsky, The Law of Leaky Abstractions, 2002.
