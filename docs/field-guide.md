[Genesis Prompt Expert](../README.md) / Field guide

# What makes a prompt useful?

Start with **“Create a Genesis prompt for …”** and describe the result you need. One sentence is enough to start.

## Choose the smallest prompt that can catch the mistake

In **Auto**, a quick headline gets Compact. A checkout bug gets Mega because you need a way to reproduce the error, preserve existing behavior and test the fix. A headline about a checkout bug is still a writing task. In a chat, ask for a **compact Genesis prompt** or a **Genesis mega prompt** to override the default. In the offline app, a manual selection wins over the phrase.

The full structure has six parts. **Task** preserves the request. **Outcome** defines success. **Inputs** protects the boundaries. **Approach** connects actions in the order they depend on one another. **Deliver** specifies what the recipient should return. **Verify** describes a failure, a repair and a retest.

For example, a one-line request for a booking prototype can produce a detailed test of simultaneous reservations. Conversely, asking for a short description of that same app should not prompt someone to build it. [Compare complete generated examples](examples.md).

## An everyday decision

> Create a Genesis prompt for choosing a printer for 12 team shirts. We have $120 including delivery. Use only the three quotes I supply. Don’t place an order.

The first trap is easy to miss. **The lowest price per shirt can put the team over budget.** That tells you what the prompt needs to check.

## Six details worth keeping

| Detail | What it changes in this request |
| --- | --- |
| **Outcome** | Help the captain choose a printer for all 12 shirts. |
| **Evidence** | Use the three supplied quotes. Leave missing charges unknown. |
| **Limits** | Treat $120 as a hard cap. Include delivery. |
| **Authority** | Compare quotes only. Keep ordering in the captain’s hands. |
| **Format** | Show unit price, delivery, total and status for each printer. |
| **Check** | Recalculate every total. Try a quote that crosses the cap by one dollar. |

## Three techniques you can borrow

**OpenAI · Separate the rules from the material.** Use headings to distinguish the decision rules from the pasted quotes. If a printer calls itself the best value, the price calculation still decides. Keep a small set of test quotes and rerun it when revising the prompt. [OpenAI’s prompt engineering guide](https://developers.openai.com/api/docs/guides/prompt-engineering) covers both prompt structure and evaluation against a baseline.

**Google Gemini · Demonstrate the tricky case.** If the assistant keeps treating a blank delivery field as free shipping, show it a pair of examples in the same format. [Google’s prompt design guide](https://ai.google.dev/gemini-api/docs/prompting-strategies) explains how consistent examples teach an output pattern.

```text
Subtotal $114 | Delivery $0       | Total $114    | Fits
Subtotal $114 | Delivery unstated | Total unknown | Needs confirmation
```

**Anthropic Claude · Explain why a rule matters.** Add “The captain can’t collect extra money after the vote.” That gives the assistant a reason to flag uncertainty when a new kind of fee appears. [Anthropic’s prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommends explaining the motivation for instructions.

## A prompt you can put to the test

```text
Help the team captain choose a printer for 12 shirts. The captain
can’t collect more money after the vote. The delivered total must
be $120 or less. Use only the three quotes below. Do not order.
For this exercise, delivery is the only possible extra charge.

Return one row per printer with unit price, delivery, total and status.
Multiply the unit price by 12 and include every required charge once.
Treat any missing charge as unknown. Check the arithmetic again.
Recommend the lowest confirmed total within budget in one sentence.
If none qualifies, say what would need to change or be confirmed.

Quotes
A | $8.00 per shirt | $25 delivery
B | $9.50 per shirt | Delivery unstated
C | $9.75 per shirt | Free delivery
```

**Check the answer.** A costs $121. B costs $114 before delivery. C wins at $117. Now change B’s delivery to $2. The recommendation should switch to B at $116. If it doesn’t, revise the rule and test both versions again.

The budget exercise adapts an idea from [Google’s collection of practical AI tips, item 38](https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/). The figures, checks and wording here are original.
