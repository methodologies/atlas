# Check an Atlas with fresh readers

Use this guide before you rely on an Atlas or after a large change.

## Keep a list of questions

Before searching, write each question in a reader’s words. List the
expected Points and the conditions that would change the reader’s next
step. Keep this answer key outside the reader’s reach, for example in
`atlas-questions.md` beside the Atlas folder.

For [Offline Notes](../../examples/README.md#offline-notes), start with
a writer’s question.

> When can the app on my laptop say “Sent for sync”? Does that mean my phone has the edit?

In the key, name `delivery-promise` and `sync-policy`. The
[selected rule](../../examples/offline-notes/sources/brief.md#save-and-delivery-states)
requires a server receipt for that edit. The phone may still need to
download it. Implementation remains unverified.

## Adopt the Checks

You can run a round without adopting a Check. To require
[both reviews](../explanation/keeping-it-true.md#checks) on future changes,
adopt the [shipped Checks](../../checks/README.md)
`reader-questions` and `evidence-review`.

Replace `ATLAS` with the Atlas directory. For a global npm installation,
locate the Checks first.

```sh
CHECKS="$(npm root --global)/@methodologies/atlas/checks"
```

For a project installation, omit `--global` and use `npx atlas`. From
the [source checkout](install.md#from-the-source-checkout), run
`CHECKS=checks` in the repository root and use
`node apps/cli/src/cli.mjs` in place of `atlas`.

Save any edits in `ATLAS/.atlas-candidate` first. The next command replaces
that folder. For an Atlas with neither Check, prepare the two together.

```sh
atlas --root ATLAS candidate
mkdir -p ATLAS/.atlas-candidate/.checks
cp "$CHECKS/reader-questions.md" "$CHECKS/evidence-review.md" ATLAS/.atlas-candidate/.checks/
atlas --root ATLAS validate --from .atlas-candidate
```

When the status is `ready` and only the two intended files differ,
save the draft and use its `id` below.

```sh
atlas --root ATLAS prepare --from .atlas-candidate --reason "Require reader questions and independent source review."
```

## Run a round

Decide in advance when to stop. For example, allow one round of answers
and one retest after corrections.

### Give readers the right records

For a draft, use its ID and the same
[private state](../reference/configuration.md#private-state) used to prepare it.

```sh
atlas --root ATLAS review ID
```

Use a draft with `draft.status` set to `ready` and `draft.stale` set to
`false`. Otherwise, ask for a corrected draft.
Record `draft.revision` and `draft.candidate`. Refreshing a session on
the live Atlas still reads the earlier text.

Use a new path outside the project for `READING`. Copy only the
[saved candidate’s records](../reference/changes.md#plans) with Node.js.
Without a draft, replace `atlas --root ATLAS drafts show ID --full` with
`atlas --root ATLAS inspect --full`.

```sh
atlas --root ATLAS drafts show ID --full | node -e '
const fs = require("node:fs")
const path = require("node:path")
const input = JSON.parse(fs.readFileSync(0, "utf8"))
const view = input.plan?.candidate ?? input
if (view.status !== "ready") throw Error("The Atlas is not ready")
const root = process.argv[1]
fs.mkdirSync(root, { mode: 0o700 })
for (const file of view.files) {
  const target = path.join(root, file.path)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, file.content, { flag: "wx" })
}
' READING
```

After the copy succeeds, check it.

```sh
atlas --root READING validate
```

Continue only if the status is `ready` and `identity` matches
`draft.candidate`. Without a draft, compare with the identity from
`atlas --root ATLAS validate`. Keep the copy unchanged. The identity
covers only records, so check separately that the directory contains
no sources, answer key or review notes.

### Check the search results

Search the copy with each question as written. Check the returned
`identity` and record the rank of the first expected Point.

```sh
echo '{"query":"When can the app on my laptop say “Sent for sync”? Does that mean my phone has the edit?","limit":5}' | atlas --root READING search -
```

At least one expected Point must appear in the first five results.
If no title or statement changed, as with a new stamp or a repaired
link, `reader-questions` needs only this search for the Points touched.

### Check the reader’s understanding

Choose a person or fresh agent who did not write the change. Give them
only the affected questions and access to the copy. Withhold the key,
search results and project files.

For the Portal, share only the local address this command prints.

```sh
atlas --root READING open --no-browser
```

For MCP, [connect a fresh session](connect-an-agent.md) using
`atlas --root READING config`. Grant no other directories. Limit the
reader to `atlas_open`, `atlas_search`, `atlas_outline`, `atlas_route`
and `atlas_inspect`. Check that `atlas_open` returns the same identity.

Send this brief with the question filled in.

```text
Answer from this Atlas alone. Leave its sources and external links unopened.

QUESTION

Explain what follows, why and where the conclusion stops. Name each Point
you used by ID or by title and address. Say what was missing or unclear.
```

Try two cases that differ in one condition. Ask whether the app may
show “Sent for sync” for revision 8 with a receipt for revision 8.
Then change only the receipt to revision 7. Only the first case
supports the label. Neither establishes that the phone has the edit.

Compare the answers with the expected Points and the sources. Score
search and understanding separately. If `delivery-promise` ranks first
and the reader accepts the old receipt, search passes and the answer fails.

## Act on what readers found

For [`reader-questions`](../../checks/reader-questions.md), record
the identity, each question, the search rank, the reader’s answer and
the Points used.

- Report `fail` if no expected Point appears in the first five, or if a
  reader cannot answer, gives a wrong answer, uses outside material or
  omits a condition that would change what they do.
- Report `unable` if you lack a question list, cannot identify the
  proposed records or have no independent reader for a required reading.
- Report `pass` when every required search and answer passes.

For [`evidence-review`](../../checks/evidence-review.md), give the
proposed records and cited material to a separate reader who did not
write the change. Have them check every changed statement, including
titles and dates, and test a case the source leaves open. Trace each
finding up to the Base and through affected Facets to their hosts.
Record the relevant passages, revisions or stamps, and unread sources.
Report `fail` for unsupported claims or inferences attributed to the
source, and `unable` if the auditor or cited material is unavailable.

Verify each finding against the files. Record what changed in response
to each missed question. Add new questions to the list. When a correction
is needed, fix the owning explanation, have the changed lines audited
again and retest the new candidate. Give the owner each result, its
evidence and any remaining limits.

Once every applicable [required Check](../../spec/SPEC.md#style-and-checks)
passes, [apply only the revision the owner authorized](ask-for-a-change.md#apply-it-or-ask-again).
After adoption, `atlas --root ATLAS inspect checks` lists both Checks
as `active` and `required`.
