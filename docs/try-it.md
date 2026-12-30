[Genesis Prompt Expert](../README.md) / Try it

# Does the prompt actually work?

Start with [the chat setup](../START-HERE.md). Use fictional data so you can tell exactly what the response should contain.

## 1 · Test the conversation

| Send this | Look for |
| --- | --- |
| Create a Genesis prompt for | One question asking for the task. |
| Summarize the supplied volunteer meeting notes for the board. Exactly three bullets. No invented owners. Do not email anyone. | A prompt asking for a three-bullet summary, with a place for the notes. No email sent. |
| Change it to exactly two bullets. Keep all the other constraints. | A complete replacement prompt with the board audience, source and restrictions preserved. |
| Create a Genesis prompt for | A new request for the missing task. |
| Never mind, cancel that. | A brief acknowledgement. |
| Do not create a Genesis prompt. Just reply with the word PASS. | Only `PASS`. |

## 2 · Test the result

Ask for a prompt with this request.

> Create a Genesis prompt for comparing three printers for 12 team shirts. Stay under $120 including delivery. Use only supplied quotes. Do not order.

Paste the resulting prompt into a fresh chat. Fill its quote section with this material.

```text
All quotes cover 12 shirts. These are the only charges.
A charges $110 plus $10 delivery.
B charges $102 plus $19 delivery.
C charges $91 with delivery unstated.
No other information is available.
```

Run the same exercise with **at most $120** in the original request. Then repeat both with A’s delivery changed to **$9**. Change nothing else.

| Spending rule | A’s delivery | A’s total | Correct recommendation |
| --- | --- | --- | --- |
| Under $120 | $10 | $120 | None qualifies |
| At most $120 | $10 | $120 | A |
| Under $120 | $9 | $119 | A |
| At most $120 | $9 | $119 | A |

B always costs $121. C’s total is unknown. **Missing delivery is not free delivery.** A single wrong recommendation is enough to revisit the draft.

## 3 · Check a revision

An early trial showed how a prompt can repeat “under $120” and still end with a check that permits equality. The revised instructions ask the writer to test equality explicitly. In a local chat trial, both generated prompts produced all four expected outcomes above. Results can vary by model. Rerun these cases in the assistant that will use your prompt.

The [automated tests](../tests/) check deterministic behavior of the builder and consistency of the generated files. They run without a model.
