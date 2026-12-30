![Genesis Prompt Expert · Describe the goal and get a prompt that explains how to check the result](assets/cover.svg)

# Genesis Prompt Expert

**Say “Create a Genesis prompt for…” and describe what you want.** Genesis turns your goal into instructions you can paste into an AI assistant. A complex project gets a detailed **Mega** prompt automatically. A simple request stays **Compact**.

**[Download the offline builder](../../releases/download/v2.0.0/genesis.html)** &nbsp; · &nbsp; **[Set up a chat](START-HERE.md)** &nbsp; · &nbsp; [Get the agent skill](../../releases/download/v2.0.0/genesis-prompt-expert-skill.zip) &nbsp; · &nbsp; [Explore 10 complete prompts](docs/examples.md)

## See exactly what you get

Imagine you're a salon owner. You know what a booking app should do, but there's a problem you may never think to test. **What happens if two people book the same time before either sees the confirmation?**

### You ask

> Create a Genesis prompt for a salon booking app. Let clients book and cancel appointments. Prevent double bookings. Give me a working prototype and test it.

### Genesis returns this Mega prompt

The following is the complete output of the offline builder in Auto mode. Only the heading styling changes here.

<!-- EXAMPLE:START -->
**Task**

a salon booking app. Let clients book and cancel appointments. Prevent double bookings. Give me a working prototype and test it.

**Outcome**

Make availability and confirmation agree. A successful booking must reserve one available slot exactly once.

**Inputs**

Preserve the brief’s limits and permissions. Ask one focused question only if a missing fact blocks the task. Otherwise label any necessary assumption.

**Approach**

1. Trace the shortest path from viewing availability to confirmation. Identify what owns a slot, how time is displayed and where booking state is stored.
2. Use the existing project conventions. For a standalone prototype, keep sample appointments fictional and clearly label simulated storage.
3. Check availability again when confirming. If another request has taken the slot, keep the first booking, explain the conflict and offer the remaining times.
4. Cancel a confirmed booking and return its slot to availability. A second cancellation must leave the schedule unchanged.

**Deliver**

Deliver the runnable prototype and the shortest way to try it. Identify any simulated behavior. Include the expected and observed results for booking and cancellation when in scope.

**Verify**

Try two clients requesting the same slot. Expect one confirmation and one conflict. Check a different slot still works. If cancellation is in scope, rebook the released time. Flag any concurrency guarantee the prototype cannot prove. Map each control to a visible result. Test the main path, empty input and one failure case. Fix failures within scope and rerun the affected checks. Distinguish what you verified from what remains untested.
<!-- EXAMPLE:END -->

---

**Why the extra detail matters**

A prototype can look finished while allowing two bookings for the same slot. This prompt gives the builder a concrete failure to reproduce, a way to check the repair and a reason to tell you if the demo uses simulated storage. [Compare the shorter version of this same request](docs/examples.md#compact-override).

## Choose how much detail you want

| Ask for | What happens | Best for |
| --- | --- | --- |
| **Create a Genesis prompt for…** | Auto selects the depth from the task. | Everyday use. Start here. |
| **Create a Genesis mega prompt for…** | A full brief with the outcome, inputs, work sequence, deliverable and tests. | Software, research, launches, creative direction and decisions with trade-offs. |
| **Create a compact Genesis prompt for…** | A short handoff with your limits and the checks that matter most. | Small revisions, captions, translations and familiar tasks. |

**Prompt length and answer length are separate.** You can ask for a Mega prompt that returns only a single JSON object, one recommendation or a six-word headline.

<details>
<summary><strong>Try a small task · A six-word bakery headline</strong></summary>

> Create a Genesis prompt for write a six-word headline for a bakery opening. Return only the headline.

```text
Task
write a six-word headline for a bakery opening. Return only the headline.

Follow the requested format exactly. Keep checks internal and omit extra commentary.

Count the final text against the requested length before answering.

Check the result against the brief. Fix any mismatch and recheck.
```

One test assistant returned **“Grand Opening: Sweet Treats Await You”**. That is the downstream answer. The prompt above is what Genesis gives you.

</details>

## Start with a problem you recognize

| You want to… | Details Genesis adds | What that helps you avoid |
| --- | --- | --- |
| [Direct a 15-second watch ad](docs/examples.md#video-direction) | Shot timing, camera intent, lighting, a framing pass and a check of the last frame. | A beautiful sequence that runs over time or crops the product. |
| [Launch a product in six weeks](docs/examples.md#product-launch) | Compare two channels, pick a first experiment and decide when to change course. | A calendar of activities with no way to tell which one worked. |
| [Fix a duplicate checkout order](docs/examples.md#debugging) | Reproduce the double click, check saved orders and retest a normal purchase. | A button that looks fixed while the system still records two orders. |
| [Reduce AI token use](docs/examples.md#performance) | Hold inputs and scoring fixed, include retries and look for lost correct answers. | A faster answer that only got shorter because it was cut off. |
| [Review an existing app](docs/examples.md#read-only-review) | Prioritize issues by consequence and describe how to reproduce each one. | Turning a request for feedback into unapproved implementation work. |
| [Extract decisions from notes](docs/examples.md#exact-data) | Keep proposals separate from decisions and leave an unnamed owner unknown. | Invented assignments entering your tracker. |

## Can a cheaper supplier really meet the deadline?

Asking a chat to “pick the cheapest printer” can produce a tidy ranking even when one delivery date is missing. A careful manual prompt could catch that too.

**Worked example** — Try “Create a Genesis prompt for comparing two printers for 200 menus. They must arrive by Friday. Choose the lowest confirmed delivered price and show what is unknown.” Give the receiving assistant two quotes. A costs $92 delivered on Friday. B costs $79 before delivery, with no arrival date. Expect A. Now confirm that B ships for $8 and arrives Thursday. Expect B at $87.

**What you gain** — The same prompt now has a test. Check that the choice changes only when price and delivery are both confirmed.

**When to keep it simple** — If you have a clear question and complete figures, ask it directly. A generated prompt is useful when you want to repeat or hand off the decision.

[Compare related tools](../../../genesis-suite/blob/codex/initial-release/TOOLS.md) · [Test against your current workflow](../../../genesis-suite/blob/codex/initial-release/WORKFLOWS.md)

## What the expert brings to the task

Genesis adapts techniques from published prompting guides. You can inspect [the method and its sources](docs/field-guide.md) and [the complete check library](docs/checks.md).

| Source | Applied idea | Practical benefit |
| --- | --- | --- |
| [OpenAI · Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) | Separate instructions, examples and source material. Compare revisions on fixed cases. | A pasted document stays evidence. A shorter rewrite has to survive the same tests. |
| [Google Gemini · Prompt design](https://ai.google.dev/gemini-api/docs/prompting-strategies) | Define constraints and demonstrate ambiguous cases with consistently formatted examples. | The assistant can distinguish a blank fee from a verified zero. |
| [Google · 70 practical AI tips](https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/) | **20 numbered examples** inspired ten everyday task checks, from meeting summaries to prototypes. | The prompt anticipates mistakes specific to the work. |
| [Anthropic · Prompting practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | Explain a constraint's purpose when the reason is known. | The assistant can apply the rule to an unfamiliar case. |
| **Genesis** | Adaptive depth, task-specific approaches, four additional workflow checks and a repair step. | A working result has a test. An improvement has a comparison. A small task stays small. |

The **14 checks** are original adaptations. A prompt gets up to two of the most relevant ones alongside the task plan. Some simple requests need none. This is an independent project with no provider affiliation.

| A rough request | An example of a useful check |
| --- | --- |
| “Summarize the team call.” | Separate decisions from ideas and mark missing owners. |
| “Tailor my résumé.” | Trace every metric to the source. |
| “Turn this sketch into an app.” | Test each control with empty input. |
| “Quiz me on photosynthesis.” | Wait for an attempt before revealing the answer. |

## Start in your preferred tool

1. **Your usual AI chat** — Copy [the setup block](START-HERE.md) or download [the plain-text setup](../../releases/download/v2.0.0/Genesis-Prompt-Expert.txt). Paste it once in a new conversation. Give your request, then refine it with “Make it shorter” or “Keep the same goal but make the audience beginners.” Save the setup in your assistant's instructions if you want it available across chats.
2. **Your browser** — Download [genesis.html](../../releases/download/v2.0.0/genesis.html) and open it locally. The booking example is ready to explore. Switch between **Auto**, **Mega** and **Compact**, then copy the prompt. The file runs without an account, API key, network or saved history. It uses English matching rules and handles one brief at a time.
3. **An agent that supports skills** — Extract [the skill ZIP](../../releases/download/v2.0.0/genesis-prompt-expert-skill.zip) into your agent’s skills directory. Keep the folder intact, reload skills and use the same phrase. [Inspect the skill](skills/genesis-prompt-expert/SKILL.md).

The phrase works in chat **after setup**. Chat assistants adapt the wording and can use the prior conversation. The offline builder uses local rules. All three paths draft the prompt. Paste it into the assistant doing the work when you want execution. Only share source material with a service you trust.

## What changed in 2.0

The previous offline builder gave the same basic wrapping to simple and complex goals. The new version makes the deliverable and its most likely failure explicit. It also supports a genuine depth override.

On [15 fixed prompt checks](docs/results.md), the earlier offline outputs passed **8 of 15** and the new builder passed **15 of 15**. The new builder matched **12 of 12** specified depth choices. These are checks of the instructions, including their structure. They cannot predict the quality of every answer.

[Try the budget exercise](docs/try-it.md) · [Reproduce the comparison](docs/results.md) · [Verify downloads](../../releases/download/v2.0.0/SHA256SUMS.txt)

<details>
<summary><strong>Build, customize and test</strong></summary>

Use Node.js 22 or newer. No package installation is required.

```sh
node tools/build.cjs
node tools/build.cjs --check
node --test
node tools/evaluate.cjs
```

Edit [the chat instructions](src/instructions.txt), [offline logic and checks](src/expert.js), [example requests](tools/examples.cjs) or [browser layout](src/page.html). Rebuild before testing. The tests compare the README demonstration with the actual generated prompt.

</details>
