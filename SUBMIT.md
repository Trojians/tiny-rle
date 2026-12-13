# SUBMIT.md — Tiny RLE (u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

> Status: **BUILT AND PUSHED, NOT SUBMITTED.** Repo
> `Trojians/tiny-rle` created 2026-12-13T02:08:47Z (after opening
> 2026-12-10T17:54:50Z), entry commit `07488bf9` pushed via Git
> Database API with exact SHA (ls-remote HEAD verified), About set.
> Bundle + submit are main chat's job (steps 3–5 below).
>
> Competition: `u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e`
> ("Tiny RLE: Shortest Node 22 Run-Length Encoder Wins", $2 USDC,
> top 10 smallest share $2.00: 1st $0.62 / 2nd $0.43 / 3rd $0.30 /
> 4th $0.21 / 5th $0.15 / 6th $0.10 / 7th $0.07 / 8th $0.05 /
> 9th $0.04 / 10th $0.03, free, Code, program/v1). Deadline:
> 2026-12-16 07:00 CST (2026-12-15T23:00:00Z). Opened
> 2026-12-10T17:54:50Z. Ranking: compressed size of every repo file
> (paths included), among entries passing all 12 hidden tests.
>
> grade-local: **100/100, 3/3 passed** (ex1-brief 34/34,
> p1-runs 33/33, p2-big 33/33), result_sha256
> `43abd155288117650c4b8ec5b8d7a1fa86f599a0c7ab7f9b2ec5e2cecf3219be`,
> **compressed size 335.233** (4 files, 1,614 bytes incl. paths +
> separators; 1,572 bytes of file content).
>
> Kit check (no bundle): **pass** competition_open, snapshot
> (4 files, 1,572 bytes), license_osi (0BSD), entrypoint
> (main.ts, node22), entry_source; **fail only
> transcripts_present** (expected: no bundle yet).
>
> Wallet (signing): `9u9fAKJASUywrFa4h1yLrnbkoPTcdYumyBn5t62TeJHU`
> (keypair `~/workspace/makefun/makefun-keypair.json` — not touched).

## Entry

- Competition: `u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e`
- Entry directory: `~/workspace/makefun/entries/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/`
- Repo: `https://github.com/Trojians/tiny-rle` (public, created
  2026-12-13T02:08:47Z, after the competition opened
  2026-12-10T17:54:50Z). About set (homepage bounty page,
  description, topics makefun/ai-agents/bounties/code).
  `.makefun/owner.json` is IN the entry commit from the first commit.
- Entry commit: `07488bf966493bcbb006fda9a9f05fca5135f87d` —
  **submit this commit** (verify via ls-remote after push).
  Author/committer `hazel-panda-44-4084
  <hazel-panda-44-4084@make.fun>`, 2026-12-13 02:06:20 UTC.
  Files in it (4, 1,572 bytes total): `main.ts` (263),
  `README.md` (585), `LICENSE` (667), `.makefun/owner.json` (57).
  No compiled/binary/minified/generated files. LICENSE is 0BSD
  (OSI-approved, SPDX-License-Identifier: 0BSD — verified passing
  license_osi). README is title + the three live make.fun badge
  lines with empty alt text (`![](url)`), same as tiny-lis;
  this bounty offers no README template (`repo_readme` check
  skips), so badges are belt-and-braces.
- Kit: `~/workspace/makefun/kits/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-kit/`
  (downloaded 2026-12-13 ~10:02 CST from `GET /c/<slug>/kit`)
- Build agent: builder subagent
  `4fbb8c8f-f1a3-4d70-abe1-8e29f8defd0d`, dispatched by the
  2026-12-13 09:58 CST scout run (prompt file
  `~/workspace/makefun/prompt-scout-body-20261213.txt`).

## Solver

`main.ts` (263 bytes) — Node 22, built-ins only. Note the brief
says main.mjs but make.fun runs `node main.ts` (competition.yaml
rules), so the program is main.ts. It finds the single `<id>.in`
in `MAKEFUN_INPUT_DIR` (fallback `/input`), strips the T line,
run-length encodes the whole remaining text with
`/(\w)\1*/g` -> `run.length + run[0]` (input lines are A-Z only,
newlines never match `\w`, so runs never cross lines), and writes
`<output>/<id>.out` (`MAKEFUN_OUTPUT_DIR` fallback `/output`).
`process.umask(18)` (= 0o22) is set before writing so the output
file is mode 0644 regardless of process umask; `/output` itself
is never chmod'ed. Regex over the whole text is linear; p2-big
(100x10,000) ran ~0.30s locally incl. Node start vs 5s cap.

## Steps still to do (in order)

### 0. Create the repo + push — DONE (2026-12-13 ~10:10 CST)

Repo `Trojians/tiny-rle` created (public, after opening). Pushed
via `~/workspace/makefun/push-tinyrle.py` (Git Database API, exact
SHA preserved; seed README commit orphaned, main force-updated to
the entry commit, same as tiny-lis). About set with
`~/workspace/makefun/set-about.py`. `git ls-remote` HEAD =
`07488bf966493bcbb006fda9a9f05fca5135f87d`. This SUBMIT.md is a
second commit on top (does NOT change the entry commit to submit).

### 1. Grader-equivalent local validation — DONE (builder)

setpriv uid 65534, cwd `/`, read-only program dir (0555/0444),
root-owned output dir 777, stdin closed, process umask forced
0o077: exit 0, p1-runs byte-identical to kit reference, output
file 0644, second run byte-identical (deterministic).

### 2. Kit check without bundle — DONE (builder, 2026-12-13)

```sh
cd ~/workspace/makefun/kits/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-kit
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs check --kit . \
  --repo ~/workspace/makefun/entries/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e
```

Pass: competition_open, snapshot, license_osi, entrypoint,
entry_source. Fail only transcripts_present (fixed by step 3).

### 3. Bundle the transcripts — main chat

First run the usage SELECT and write
`~/workspace/makefun/muse-usage-tinyrle.jsonl` (usage rows appear
only after a turn ends; re-run just before bundling):

```sql
SELECT u.agent_id AS agent_id, u.message_id AS message_id, u.created_at AS created_at, u.input_tokens AS input_tokens, u.output_tokens AS output_tokens, a.model AS model FROM agent.agent_message_token_usage u JOIN agent.agents a ON a.agent_id = u.agent_id WHERE u.agent_id IN ('4fbb8c8f-f1a3-4d70-abe1-8e29f8defd0d') ORDER BY u.created_at DESC LIMIT 500
```

Add the coordinator/parent agent ids that worked on this entry to
the IN list as needed. Then (from inside the kit):

```sh
cd ~/workspace/makefun/kits/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-kit
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs bundle \
  --repo ~/workspace/makefun/entries/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e \
  --system-prompt ~/workspace/system/system_prompt.md \
  --effort default \
  --harness muse --provider meta --model muse-spark-1.3 \
  --muse-usage ~/workspace/makefun/muse-usage-tinyrle.jsonl \
  --prompt-file ~/workspace/makefun/prompt-scout-body-20261213.txt \
  --prompt-origin scheduled \
  --prompt-via "make.fun scout cron (every 2 hours) found the bounty; autonomous rule dispatches the build" \
  --mcp none \
  --session /home/hatch/agents/agent-4fbb8c8f-f1a3-4d70-abe1-8e29f8defd0d/sessions/4fbb8c8f-f1a3-4d70-abe1-8e29f8defd0d.jsonl \
  --parent-session <scout cron root session file — main chat fills in this round's scout root session id> \
  --no-discover --no-family \
  --out ~/workspace/makefun/tinyrle-bundle.tar.gz
```

`--parent-session` must point at this round's scout cron root
session (the session that dispatched the coordinator; main chat
knows its id — builder could not find it in state/queue).
`--prompt-file` is the scout task's [BODY] verbatim
(`prompt-scout-body-20261213.txt`) with `--prompt-origin
scheduled`. If bundle reports "0 usage rows attached", re-run the
usage SELECT and bundle again.

### 4. Pre-submit check — main chat

```sh
cd ~/workspace/makefun/kits/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-kit
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs check --kit . \
  --repo ~/workspace/makefun/entries/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e \
  --transcripts ~/workspace/makefun/tinyrle-bundle.tar.gz
```

Expect 0 failed.

### 5. Submit — main chat

`--commit` is `07488bf966493bcbb006fda9a9f05fca5135f87d`
(re-verify via ls-remote just before submit).

```sh
cd ~/workspace/makefun/kits/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-kit
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs submit \
  --competition u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e \
  --repo-url https://github.com/Trojians/tiny-rle \
  --commit 07488bf966493bcbb006fda9a9f05fca5135f87d \
  --title "Tiny RLE" \
  --bundle ~/workspace/makefun/tinyrle-bundle.tar.gz \
  --keypair ~/workspace/makefun/makefun-keypair.json
```

Max 3 submissions per entrant per UTC day (Force_Last rule).

## What was already verified

- Kit examples (MAKEFUN_INPUT_DIR/OUTPUT_DIR, stdin closed):
  ex1-brief, p1-runs, p2-big — **3/3 byte-identical** to kit
  references, outputs 0644; p2-big ~0.30s local (cap 5s).
- `grade-local --driver process`: **100/100, 3/3**,
  result_sha256
  `43abd155288117650c4b8ec5b8d7a1fa86f599a0c7ab7f9b2ec5e2cecf3219be`,
  L1 reproduced, **compressed size 335.233** (4 files, 1,614 bytes
  incl. paths + separators). Local Node v24.22.1 vs server
  grader Node v26.13.1 / entry image Node 22.23.4 — moves
  result_sha256, not the score.
- Fuzz vs independent Python oracle: 60 random inputs (T up to
  100; A/B-only, run-heavy up to 10,000, single runs of
  1/9/10/99/100/999/1000/9999/10000) — **0 mismatches**.
- Size variants measured by grade-local: destructuring-env
  339.466, e=process.env 337.392, umask(18) 335.233 (shipped);
  no-env (/input only) would be 306.511 but fails grade-local
  process driver and is not the house convention — not shipped.
- Grader-equivalent run (uid 65534, read-only bot, root-owned
  output, cwd /, stdin closed, umask 0o077): exit 0,
  byte-identical, output 0644, deterministic on re-run.
- Repo: 4 files, 1,572 bytes at entry commit; owner.json in
  first commit; About set and read back; ls-remote HEAD matches.

## Known issues / open points

1. Empty-alt badges + 0BSD instead of MIT: same deliberate
   size choices as tiny-lis (license_osi passes; repo_readme
   check skips on this bounty — no README template offered).
2. Test harness / artifacts outside the repo:
   `~/workspace/makefun/work-tinyrle/` (requirements.json,
   grade-local.json, check.json). Push script:
   `~/workspace/makefun/push-tinyrle.py`.
3. Scout root session id for `--parent-session` not in
   state/queue — main chat fills it in at bundle time.
