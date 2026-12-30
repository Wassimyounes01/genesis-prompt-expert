[Genesis Prompt Expert](../README.md) / Evaluation

# What improved and how to check it

A good prompt makes the expected result easier to test. A few extra headings alone cannot tell you whether the final answer will be right. This project checks the **instructions** and separately tries a few **answers**.

## 1 · Same request, different depth

Open the [booking app example](examples.md#booking-app) and its [Compact version](examples.md#compact-override). Both keep the request intact. Mega adds a decision about which record owns the slot, a conflict case, the effect of cancelling twice and a request to distinguish a simulated booking from a tested guarantee. The shorter version keeps the critical conflict and recovery checks.

For the [video example](examples.md#video-direction), try deleting the camera or runtime requirement. Decide whether the prompt still has enough detail to judge a usable shot plan. Edit the brief and regenerate if the automatic selection misses your intent.

## 2 · Compare the offline builder with the previous release

From the project folder, run these commands with Node.js 22 or later.

```sh
node tools/build.cjs --check
node --test
node tools/evaluate.cjs
```

The [evaluation script](../tools/evaluate.cjs) scores the [saved version 1 outputs](../tests/fixtures/v1-offline.json) and the current output on the same 15 requests. The original engine was read from revision `f3d122fa`. Each request counts once. Every applicable check must pass.

| Observation | Version 1 | Version 2 |
| --- | ---: | ---: |
| Complete requests retained verbatim | 13/13 | 13/13 |
| Missing or non-trigger requests handled | 2/2 | 2/2 |
| Cases passing all applicable content checks | 8/15 | 15/15 |
| Depth choices matching the expected mode | No mode control | 12/12 |

The cases cover short writing, tutoring, structured extraction, a spending boundary, scheduling, a launch, film direction, debugging, measurement and explicit depth choices. Two requests expect no prompt. The quote comparison checks a cost rule without prescribing a depth.

**What the score means**

The checks look for relevant instructions and a correction step. Compact cases allow at most 100 added words. Mega cases require structure and selected cases require a task-specific test. Seven older outputs missed at least one expectation, including the structure requirement that the old builder was never designed to meet. The cases were used to refine version 2, so this is a regression suite. It does not establish a percentage increase in answer quality, model speed or cost savings.

## 3 · Follow the prompt into a fresh chat

In a local trial, we pasted the chat setup, requested a prompt, then sent that prompt to a fresh conversation. The same assistant handled both stages. No external tools ran. These are individual examples. Your assistant can produce different wording or miss a requirement.

| Requested result | What happened |
| --- | --- |
| Six words for a bakery opening with no explanation | The receiving assistant returned **Grand Opening: Sweet Treats Await You**. |
| Only JSON with the approved date and owner | The notes proposed 12 May 2027, approved 19 May 2027 and omitted the owner. The result was `{"date": "19 May 2027", "owner": null}`. |
| Under $120 delivered, with an unknown fee on supplier B | At $110 plus $10 shipping the answer was `NONE`. At $110 plus $9 it changed to `A`. |
| Revising the salon prompt to be compact and cover a dog groomer | The new draft kept booking, cancellation and the double-booking check. |

For the same six-word headline request, one assistant wrote a 65-word prompt with the earlier setup and a 25-word prompt with this one. For the booking prototype the drafts were 333 and 351 words. This varies by model and request. The longer setup itself takes more input space. No end-to-end token savings are implied.

The app and film examples were checked as **prompts**. No booking service or finished commercial was produced during these trials. To test the underlying task, run the prompt with a capable assistant and verify the artifact yourself. [Try the four boundary cases](try-it.md).
