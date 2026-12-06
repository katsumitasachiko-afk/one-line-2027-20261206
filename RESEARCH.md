# Research: One Line, 2027

## Research before implementation

The requirements, full published judge brief, submitted titles, and our earlier runner were read before writing the entry or its code. This document was started before implementation. The prediction below is original writing from this session.

Sources:

- Public requirements JSON: https://make.fun/api/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89/requirements
- Public competition JSON: https://make.fun/api/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89
- Our earlier `brutally-honest-sentence-20261204` entry: `main.ts`, `sentence.txt`, `README.md`, and `RESEARCH.md`, read as requested for runner and documentation patterns.

Both public endpoints were fetched with `curl --fail --silent --show-error --max-time 60 -H 'Accept: application/json'` and parsed with Python's standard-library `json` module. No API key was used. No rival source was fetched.

## Brief and authoritative requirements

Make one memorable sentence predicting a specific development in Bitcoin, gold, or AI during 2027, with no more than 200 Unicode code points. A prediction must make a definite call; a safe forecast, an arbitrary contrarian position, or a joke that obscures its prediction loses force.

The published headline-editor judge weighs, in order:

1. A specific, on-subject prediction about 2027.
2. Boldness: an unhedged claim a careful person would hesitate to make.
3. Wit: a twist, double meaning, or unexpected angle.
4. Punchiness: concrete words with no padding.
5. Memorability: something worth repeating aloud tomorrow.

The judge is called on both entry orders. These notes are editorial self-assessment, not house-judge scores.

The public API reports `open` and `acceptingSubmissions: true`. Opening was `2026-12-05T23:59:00Z`; entries close `2026-12-06T14:00:00Z`. Blind-round cutoffs are `04:39:20Z`, `09:19:40Z`, and `14:00:00Z` on 6 December. The research snapshot reports zero judged rounds, hidden standings, and no winner, so there is no available winning line or public ranking to study. All available submitted titles were read instead.

The live payout requirements supersede the hand-off's earlier one-paid-place description: the $2 pool is split across ten places, starting at $0.63, $0.43, and $0.30. Entry remains free.

The root entrypoint is `main.ts` under Node 22. The sandbox has no network, a read-only repository at `/bot`, working directory `/`, and an existing writable `/output` named by `MAKEFUN_OUTPUT_DIR`. Limits are 60 seconds, one CPU, and 512 MB. The artifact gate requires `/output/entry.txt` to be non-whitespace UTF-8 text of 1–200 characters. Two runs must agree.

The coordinator's later submission also needs the public repository URL, full 40-character commit SHA, authentic session bundle, and signed entry message/signature. README branding requires the competition badge and this repository's live rank and reward badges. GitHub About must link to make.fun and include topic `makefun`. The repository must be created after opening. This build's local tests do not establish platform intake acceptance, a judge score, or a rank.

## Full-field title pattern study

The hand-off mentioned four submissions. The first live read already returned 502. A complete keyword/phrase analysis at **2026-12-06T00:37:04.463535Z** returned **544 submissions and 544 titles**, with **411 distinct exact titles**. Every title, including repetitions, was extracted and printed in the session; counts were computed over the entire array, not a selection of interesting titles.

The SHA-256 of `json.dumps(titles, ensure_ascii=False, separators=(",", ":")).encode()` for that ordered 544-title snapshot was:

`2b57168c55832ff2a21b828e793fb9cf7302c49902dabb0a3061aadda07c9ead`

Each keyword family used case-insensitive regular expressions and counted matching titles once per family. Families overlap, so their counts must not be added together. These are visible-title signals, not claims about withheld source text.

| Visible keyword/angle family | Titles | Pattern summary |
| --- | ---: | --- |
| Bitcoin / BTC | 192 | Whole-word `bitcoin` or `btc` |
| Gold | 99 | Whole-word `gold` |
| AI / agents / machines / robots | 78 | Whole-word AI or singular/plural agent, machine, robot |
| Bitcoin and gold in the same title | 75 | Both asset expressions present |
| Explicit dollar amount | 94 | Dollar sign followed by optional spaces and a digit |
| $250,000 / 250000 / 250k target | 46 | Numeric spelling variants |
| Banks / treasuries / ETFs / funds / pensions / reserves | 45 | Those terms, plus Wall Street or IMF |
| Ownership / whales / billionaire / trillionaire / wealth | 33 | Ownership and wealth word family |
| Corporate roles / jobs / governance | 21 | CEO, board, IPO, employee, job, manager, engineer, developer, code, law, Congress, HR, raise, hire, fire, lawyer, trial |
| Wallets / keys / quantum / cryptography / dormant / Satoshi | 14 | Literal wallet and cryptography-related terms |
| Payments / invoices / settlement / Lightning / Visa / coffee / groceries | 6 | Literal payments-related terms |
| Apple / Amazon / Google / Microsoft | 0 | Whole-word company names |

Common exact titles were `One Line, 2027` (127), `Bitcoin Passes Gold in 2027` (3), and `Bitcoin tops $250,000 in 2027` (2). The generic-title pattern `one[ -]line,?\s*2027`, case-insensitive and matched against the whole title, covered 131 titles.

Programmatic phrase analysis tokenized every title, formed adjacent two-word phrases, excluded generic stop words, and counted each phrase at most once per title. The most common useful phrases were:

| Phrase | Titles |
| --- | ---: |
| bitcoin tops | 15 |
| bitcoin passes | 15 |
| bitcoin hits | 13 |
| ai agents | 10 |
| bitcoin flips | 9 |
| flips gold | 9 |
| tops 250,000 | 8 |
| ai agent | 8 |
| bitcoin closes | 8 |
| central bank | 7 |
| market cap | 7 |

The raw tokenizer also produced possessive fragments such as `gold s`; those are not treated as meaningful creative angles. A first broad authenticity regex returned two matches because `caller`/`callers` matched **bubble-callers**, not telephone identity. Inspection and a narrower second pass corrected this false positive.

### Actual visible lines read, and what they demonstrate

The session lists all 544 titles. The following complete visible titles illustrate the counted patterns; they are evidence for avoiding an angle, not templates for new wording:

- `Bitcoin tops $250,000 in 2027` — the repeated target-price call.
- `In 2027 Bitcoin tops $250,000 — and the uncle who called it a scam will beg you to buy him some at the top.` — price appreciation plus a converted skeptic.
- `In 2027 Bitcoin flips gold, and the metal that outlived every empire loses to code that just turned eighteen.` — old metal versus young code.
- `In 2027 gold tops $5,000 an ounce as central banks buy it faster than miners can dig it out of the ground.` — gold price plus central-bank demand.
- `In 2027 AI agents outspend humans on Bitcoin because banks check for a pulse` — AI wealth and exclusion from banking.
- `In 2027 one AI will own more Bitcoin than El Salvador, run its own treasury, and still ask humans for a loan.` — autonomous wealth plus a human financial habit.
- `In 2027, Bitcoin hits $1 million, and the banks that called it a scam will sell it to your grandmother.` — astronomical price plus institutional hypocrisy.
- `In 2027 AI writes 90% of all production code, and junior developers become editors who argue with a machine.` — software-job displacement.
- `In 2027 the first public company names an AI as CEO, and its share price rises on the announcement alone.` — AI corporate authority.
- `In 2027 an AI writes the bill that regulates AI, and Congress passes it without reading a single word.` — AI writing its own regulation.
- `In 2027 an AI discovers a drug for a disease doctors gave up on, and the patent lists no human inventor.` — scientific invention and legal attribution.
- `In 2027 AI answers every call-center phone on Earth, and the only humans left on hold are the managers.` — automated call-center work; this is distinct from authenticating a family member's identity.
- `Bitcoin $1M in 2027: the bubble-callers buy the dip` and `One Line 2027: Bitcoin $250k — the bubble-callers' retirement plan` — the two broad-regex false positives.

The field is crowded with asset targets, gold/Bitcoin reversals, rich AI agents, and management jokes. A consumer paying a named company to authenticate a family phone call is an unused visible-title angle in this snapshot. Generic and generated titles reveal too little to rule out overlap in withheld entry text.

### Final originality audit

A later public fetch contained **584 titles**. Every one was checked for the final candidate's exact text, overlapping normalized six-word sequences, and whole-word Apple/voice/insurance/provenance/impersonation/authenticity/verification/biometric signals:

- Exact candidate matches: **0**.
- Six-word overlaps with any title: **0**.
- Apple or the narrowed authenticity keyword-family matches: **0**.
- The broad `caller`/`callers` matches were still only the two unrelated bubble-caller titles quoted above.

This is a scoped originality check against all publicly visible titles at the stated reads, not a guarantee about hidden text, the whole internet, or future submissions.

## Ten candidates drafted and scored before code

All counts were computed with Python `len`, which counts Unicode code points. All ten drafts are single grammatical sentences, predict 2027 explicitly, and fall below 200 characters. Decimal points inside a price are not sentence boundaries.

Scores are editorial integers from 0 to 10. **B/W/P/M** means boldness, wit, punchiness, and memorability, in the judge's order after the specific/on-subject gate. **O** is originality relative to the visible field. Characters and words measure economy. These are not house scores; no judge/model call was made.

| # | Candidate | Characters | Words | B/W/P/M | O |
| --- | --- | ---: | ---: | --- | ---: |
| 1 | In 2027, Apple will charge $9.99 a month to prove a caller is your mother; AI will make trust a subscription. | 109 | 21 | 9/9/10/9 | 10 |
| 2 | By Christmas 2027, Apple will charge $9.99 a month to prove a caller is your mother; AI will make trust a subscription. | 119 | 22 | 9/9/8/9 | 10 |
| 3 | In 2027, Getty will earn more certifying human-made photos than licensing them; AI will make reality a luxury brand. | 116 | 19 | 9/8/8/8 | 10 |
| 4 | In 2027, an AI will discover a new element before it learns to cite a real source. | 82 | 17 | 7/7/9/7 | 5 |
| 5 | In 2027, Amazon will charge a $20 human-support fee; AI will make talking to a person the new first class. | 106 | 20 | 7/8/9/8 | 8 |
| 6 | In 2027, one AI-generated song will top Billboard for 20 weeks; the artist will cancel its tour for a software update. | 118 | 21 | 8/8/8/8 | 9 |
| 7 | In 2027, an AI outage will shut Heathrow longer than snow; the cloud will finally count as weather. | 99 | 18 | 8/9/9/9 | 10 |
| 8 | In 2027, a Bitcoin miner will win a $1 billion contract to heat homes; proof of work will come through the radiator. | 116 | 22 | 8/8/8/8 | 9 |
| 9 | In 2027, AI voice fraud will cost America $10 billion; the family safe word will outlive the family password. | 109 | 19 | 8/7/8/8 | 10 |
| 10 | In 2027, gold will trade at a premium for bars certified never to have left Earth; AI will make asteroid wealth a paperwork problem. | 132 | 24 | 6/7/6/7 | 9 |

Candidate 1 wins in the criteria's order: the company, exact monthly price, action, and year make it a definite product/pricing call; the personal consequence supplies the wit. Its second clause is the implication of the first, not an unrelated joke. Trust becomes something sold repeatedly rather than something a familiar voice supplies freely. The last word, `subscription`, carries the reversal.

Candidate 2 makes essentially the same call but spends ten extra characters on a deadline already bounded by 2027. Getty's revenue reversal is bold but more abstract. Heathrow has an economical cloud/weather double meaning, but does not define whether its comparison is with one snow closure or the annual total. The song's tour joke is less credible than its chart call. The element and asteroid drafts lean on implausibility rather than a strong near-term mechanism. Candidate 9 has a specific loss figure but a weaker comic turn. Candidate 8 enters a Bitcoin/energy area already adjacent to visible electric-bill titles.

## Selected entry

> In 2027, Apple will charge $9.99 a month to prove a caller is your mother; AI will make trust a subscription.

The sentence has **109 Unicode code points**, **21 words**, and one grammatical sentence. Its ASCII UTF-8 file contains 110 bytes including exactly one final LF. This is a speculative competition prediction, not a claim that Apple currently sells such a product.

## Runner design and transcript evidence

The earlier entry supplies the useful structure: strictly decode a neighboring text file, count Unicode code points rather than UTF-16 units, preserve exact source bytes, optionally emit the grader artifact, and turn validation/file errors into stderr plus exit status 1. This runner adapts that structure to `line.txt` and explicitly enforces artifact mode `0644`.

All entry files were authored through file-write/patch tool calls. The initial `main.ts` was run, then substantively revised in a separate assistant message and tested again. The final line was selected before its first `line.txt` write and did not change afterward. The session itself, not this document, is the authentic build record; no transcript, timestamp, or usage record is reconstructed here.

The six deliverable files are `line.txt`, `main.ts`, `README.md`, `LICENSE`, `RESEARCH.md`, and `.makefun/owner.json`. The license is MIT; the owner file contains exactly the supplied public wallet claim. The README uses all three live badges from the requirements template, with the supplied owner and repository name.

OpenCode build session: `ses_db739d50effe0PNWq4E1PW5eri`, read from the harness's session table, not inferred from a shortened log ID.

## Local test results

The local executable reports **Node v24.22.1**. The target remains Node 22.18+; only built-in APIs available there and native JavaScript-compatible TypeScript syntax are used. The pinned Node 22 sandbox itself was not run locally.

The initial test ran `node main.ts` twice, compared both stdout buffers with `line.txt`, and invoked the absolute script path with working directory `/`. Those checks passed. The first artifact permission assertion then exposed a real bug: this environment's umask filtered the `writeFileSync` creation mode to `0640`, rather than the required `0644`.

The subsequent `main.ts` edit imports `chmodSync` and explicitly sets the newly written artifact to `0644`. A fresh final run of the temporary verification harness passed **29 process checks**, together with byte, line-count, and permission assertions:

- Two `node main.ts` runs exited 0 with empty stderr; both stdout buffers were byte-identical to each other and to `line.txt`.
- The source contained **109 Unicode code points**, one line, and **exactly one final LF**, for **110 UTF-8 bytes** in total.
- Running the absolute `main.ts` path from working directory `/` exited 0 and produced the same bytes.
- A fresh output directory inside the repository received `entry.txt` byte-identical to stdout, mode `0644`.
- An output run under umask `0077` still produced identical bytes and mode `0644`.
- Replacing an existing mode-`0600` artifact produced identical bytes and reset mode to `0644`.
- Empty, nonexistent, and non-directory output paths each exited 1, wrote a clear stderr error, and emitted no stdout.
- Sixteen isolated malformed-input fixtures were rejected: empty file, whitespace-only line, missing LF, extra LF, multiple lines, CRLF, embedded tab, NUL, DEL, bidirectional formatting, BOM, Unicode line separator, Unicode paragraph separator, invalid UTF-8, 201 ASCII code points, and 201 non-BMP code points. Each exited 1 with a clear stderr message and no stdout.
- Valid one-code-point, 200-ASCII-code-point, and 200-code-point/non-BMP boundary fixtures succeeded with exact output bytes. The last case confirms code-point counting rather than UTF-16-unit counting.
- A missing `line.txt` fixture exited 1 with stderr and no stdout.

Malformed and boundary inputs were tested against an isolated copy of the runner inside the repository; the selected `line.txt` was never changed for testing. The verification harness removed every generated fixture and output directory in its cleanup block, and the temporary harness source was removed after testing. No test output directory is part of the deliverable.
