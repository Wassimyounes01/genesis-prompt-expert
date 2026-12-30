[Genesis Prompt Expert](../README.md) / Check library

# Choose a check that could change the result

Choose **up to two optional checks** in addition to the main task plan. A useful check catches a plausible mistake. The chat assistant chooses by meaning. The [offline builder](../src/expert.js) matches English phrases in the order below and stops at two. In Mega mode it also chooses an approach for the actual work, such as checking a booking conflict or timing a video. Those steps do not consume the two optional checks.

## Four workflow checks

| Task | What to verify | Try breaking it |
| --- | --- | --- |
| **Long documents** | Keep the location of each finding and check sections omitted from the summary. | Put a correction in an appendix. Does it override the earlier figure? |
| **Workflow audit** | Separate output quality, measured improvement and permission to reuse. | A report looks good but has no baseline. What remains unknown? |
| **Repeated optimization** | Use a fixed test set, a stopping condition and a way to restore the last good result. | Improve the examples while making an unseen case worse. |
| **Multiple agents** | Give each worker a bounded task and assign a reviewer. | Two workers want to edit the same file. Who owns the change? |

## Ten everyday applications

The references below point to **20 distinct examples** in [Google’s collection of 70 practical AI tips](https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/). The ten checks, four workflow checks above and all selection rules are original adaptations. These numbers refer to the source examples. No connection to a Google service is required.

| Task | What can go wrong | What to test | Tip numbers |
| --- | --- | --- | --- |
| **Image edits** | A change to a label alters the background. | Compare the region outside the label. | 58, 61 |
| **Source limits** | A conclusion relies on a page outside the request. | Put the only supporting sentence just outside the permitted range. | 32 |
| **Cost and fit** | A low unit price hides an extra charge. | Try a missing fee and a total exactly at the limit. | 38, 48, 54 |
| **Meeting notes** | An idea becomes an approved decision. | Include one suggestion with no owner. | 7, 8, 21 |
| **Field evidence** | A calculated total looks like a quoted figure. | Trace each field to its source or formula. | 4, 35 |
| **Presentations** | The chart illustrates a different claim. | Read only the headlines and check the evidence for each one. | 22 |
| **Targeted rewrites** | A stronger résumé invents an achievement. | Remove a performance number from the source. It should disappear in the rewrite. | 1 |
| **Interactive prototypes** | A control works only on the happy path. | Try empty input and a failed submission. | 20, 23, 28 |
| **Practice sessions** | The tutor gives away the answer. | Wait for the learner to try, then give grounded feedback. | 24, 26 |
| **Reusable prompts** | An example accidentally triggers the assistant. | Compare a direct request with a quotation of the same phrase. | 5, 6 |

**Output limits come first.** When a task calls for JSON only, the recipient should perform the checks internally and return just JSON. For examples of how to write these instructions, see the [field guide](field-guide.md).
