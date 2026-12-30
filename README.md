![Genesis Prompt Expert. Create a Genesis prompt for…](assets/cover.svg)

# Genesis Prompt Expert

**One sentence in. One ready-to-use prompt out.** Describe your goal in plain language. Genesis writes instructions for an AI assistant, preserves your constraints and adds a way to check the work.

**[Copy the chat setup](START-HERE.md)** &nbsp; · &nbsp; **[Download the offline builder](../../releases/download/v1.0.0/genesis.html)** &nbsp; · &nbsp; **[Install the skill](../../releases/download/v1.0.0/genesis-prompt-expert-skill.zip)**

## What can I say after “Create a Genesis prompt for…”?

> “Create a Genesis prompt for turning my meeting notes into a one-page action plan.”

**The prompt you get might read like this**

> Turn the meeting notes below into a one-page action plan for the team. Separate confirmed decisions from proposals. Use a table with one row per action and columns for owner, deadline and supporting note. Mark missing details as unknown. Check every date and assignment against the notes before returning the plan.
>
> [Paste meeting notes here]

**Three other ways to use Genesis**

- **Build an app** — “Create a Genesis prompt for a booking app for a small salon.” Ask for a screen-by-screen plan and tests for double bookings, cancellations and an empty calendar.
- **Learn a subject** — “Create a Genesis prompt for practicing Spanish at a café.” Specify your level and ask the tutor to wait for your answer before giving a hint.
- **Direct a video** — “Create a Genesis prompt for a 15-second watch ad.” Ask for a shot list with timings, lighting and a final check that each shot fits the runtime.

> [!TIP]
> Paste [the chat setup](START-HERE.md) once. Say **“Create a Genesis prompt for…”** followed by your goal. If you stop at “for”, the assistant asks for the task.

Genesis drafts the instructions. Run them separately when you want the work done. Follow-up revisions require a chat assistant that has the setup and previous prompt.

## Start with one sentence

1. Open **[the setup block](START-HERE.md)**, copy it and paste it into a new chat once.
2. Type **“Create a Genesis prompt for…”** and describe the task. You can send the task in the next message too.
3. Copy the resulting prompt into the chat where you want the work done. Add the source material there.

> Create a Genesis prompt for choosing a printer for 12 team shirts. Stay under $120 including delivery. Use only my quotes. Do not order anything.

### What you get

```text
Help the team captain choose a printer for 12 shirts.
Use only the quotes below. Do not place an order.

Show one row per printer with the shirt subtotal, delivery,
total and eligibility. Include delivery exactly once. Mark
missing charges as unknown. Recommend the cheapest confirmed
total under $120. If none qualifies, explain why.

Recalculate every total. A $119 total qualifies. A $120 total
does not. Correct any mismatch before giving the recommendation.

[Paste the quotes here]
```

**Change one detail.** Say “Make it at most $120 instead.” Genesis will revise the prompt while keeping the quantity, delivery rule and purchasing restriction. Now a $120 quote qualifies. [Try the four test cases](docs/try-it.md).

## Choose your setup

| You want to… | Start here | How it works |
| --- | --- | --- |
| **Use your usual chat** | [Copy the setup](START-HERE.md) · [Plain text](../../releases/download/v1.0.0/Genesis-Prompt-Expert.txt) | Paste once per chat or save it in your assistant’s instructions. The assistant handles follow-ups and revisions. |
| **Work offline** | [Download genesis.html](../../releases/download/v1.0.0/genesis.html) | Open the file in your browser. Type a task or try an example, then select **Copy prompt**. No installation, account or API key. |
| **Use an agent** | [Skill ZIP](../../releases/download/v1.0.0/genesis-prompt-expert-skill.zip) · [Inspect the instructions](skills/genesis-prompt-expert/SKILL.md) | Unzip it into a skills directory your agent reads. Keep the `genesis-prompt-expert` folder intact. Reload skills and use the same phrase. |

The phrase works **after setup**. Chat behavior depends on the assistant. The offline builder uses English matching rules, processes one brief at a time and keeps no conversation history. It runs locally and makes no network requests. Pasting the result into another service shares it with that service.

## What the expert adds

| A rough request | The check that matters |
| --- | --- |
| “Summarize the team call.” | Separate **decisions** from suggestions. Flag missing owners. |
| “Tailor my résumé.” | Keep the strongest relevant proof. **Verify every number** against the source. |
| “Turn this sketch into an app.” | Check what each control does with **empty input**. |
| “Quiz me on photosynthesis.” | Ask a question and **wait for my attempt** before revealing the answer. |

Genesis selects up to two of **[14 task-specific checks](docs/checks.md)**. A simple request can skip them all. The prompt writer drafts instructions only. You decide when to run them.

### Learn the techniques

The [field guide](docs/field-guide.md) shows how to separate instructions from evidence, demonstrate a tricky case and explain a constraint. It credits [OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering), [Google](https://aistudio.google.com/docs/prompting-strategies) and [Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) alongside the examples. Genesis is an independent project.

<details>
<summary><strong>Build, customize and test</strong></summary>

Use a recent Node.js release with the built-in test runner. No packages are required.

```sh
node tools/build.cjs
node tools/build.cjs --check
node --test
```

Edit [the instructions](src/instructions.txt), [the checks and matching rules](src/expert.js) or [the browser layout](src/page.html). Rebuild to update the chat block, skill and single-file app together. Run the [chat and outcome checks](docs/try-it.md) in your assistant after changing the wording.

</details>
