# Working with Atlas

Write for the person or agent who will pick up the work without this
conversation. Explain what the project has established, why it matters,
what supports it and what remains uncertain.

Use the Atlas to get oriented. When asked to absorb what you learned,
find the claims it affects and prepare a draft for the owner. Put the
connection between the evidence and the conclusion in the explanation
so the next reader can check it.

Each Tree gives one account of the project. Its Base is the Point that
explains the account as a whole. Each Point makes one claim and explains
it. The Points beneath it develop that claim. A Facet explains what another
Tree changes about the way to read it.

Use the same operations from the CLI (`atlas route`) or MCP (`atlas_route`).
`guide` returns this text. For the exact rules, request `spec`
([meaning](SPEC.md)), `format` ([files](spec/FORMAT.md)), `operations`
([behavior](spec/OPERATIONS.md)) or `project` ([setup](spec/PROJECT.md)).

## Read: find the explanation, then read it whole

Identify the question the work turns on. A request for a decision, a
request for evidence that it was implemented and a request for the reason
behind it can lead to different records.

To get oriented, choose a Tree by its scope and read its Base. Use
`outline` to follow a branch by its titles. Each step should explain
a reason, condition or detail that matters to the claim above it. Stop
where the explanation and evidence are sufficient for the task.

Use an exact Point ID when you have one. For an unfamiliar term, start
with `route` in `discover` mode or with `search`. Compare titles, Trees,
excerpts and uncertainty. Include Facets when one account's reading of
another could matter. Try other wording or the outline if a word search
misses. A match tells you where to look.

Read the selected Point with `route` in its default `read` mode. For one
Point, `orientation` gives the Base and the intervening Points. Read that
path to see what the detail supports or qualifies. Keep the conditions
that affect your answer. Use `orientation: "compact"` for references to
the Points above when you only need to choose which ones to open.
Use `detail: "overview"` to leave out the developments below the Point.
For a single record and its immediate context, use `inspect`.

Check which Point each Facet belongs to. A Facet attached to an ancestor
may have a different scope. A Facet that targets your Point gives the other
account's interpretation of it.

Check the bounds of every result. Follow `next` unchanged against the same
captured view when omitted material could matter. Use an excerpt to choose
what to read. Check the full text for the conditions that govern the answer.

For exact requirements, quotations, implementation behavior or measurements,
check the relevant source within your grants. A source may sit alongside
the Atlas. Its citation gives you a place to look. `denied` means the
source could not be read, so its freshness remains unknown. A local source
without a stamp can also be unreadable. When a stamp differs, read the
cited material and the claim together before relying on either.

Give the reader the answer, the reason that supports it and the condition
that would change it. Name the Point and the evidence you inspected.
Distinguish what a decision authorizes from what someone built, and what
a dated observation showed from what can be relied on today. Say which
material you could not examine and how that limits the answer.

## Write: what makes a Point worth reading

**Start with what the next reader can conclude.** Write that claim as
the title. Read it in the outline and then open the Point without its
parent. Put the decisive condition in the title if leaving it out would
reverse the meaning. Give the reason and its limits in the opening.
Include the example or alternative that shows why the conclusion holds.
Link unfamiliar terms to the Point that defines them.

**Read it without the conversation.** If the answer depended on combining
two sources, explain what they establish together. If a source is no
longer available, say which part of the claim the reader cannot verify.
Keep the condition that would change the answer beside the claim.

**Test the nearest alternative.** In a fictional notes project, one writer
saved a note offline and reopened it after a normal close. “Offline notes
survive a restart” could lead someone to rely on crash recovery. “One trial
reopened an offline note after a normal restart” says what was observed.
Explain that the writer waited for a save indication on that device.
A forced exit during a write is a different case. Reconnecting to the
network tells us nothing about either result.

**Give the claim one home.** Find where it already lives. Keep the claim,
its reason and the condition that limits it together. Develop a separate
Point for something a reader could assess, cite or revise independently.
A team can change its delivery policy without changing the result of the
restart trial. Keep those claims distinct. Other accounts can link to the
finding and explain what it means for their readers.

**Explain what the findings establish together.** At each higher Point,
give the strongest conclusion that still holds across the relevant cases.
State what remains disputed when the evidence disagrees. A list of links
leaves the work of reconciliation to every new reader. A useful Base lets
a reader stop with a sound account of the whole.

**Distinguish sources from interpretation.** Cite the passage for what it
says. Identify an inference in the sentence that draws it, explain its
basis and name it in the record's `uncertainty` field. Say what would resolve
an important unknown. A dated trial can show that text reappeared. An
explanation of why it survived needs separate support.

**Cite the part you read.** Use `evidence` for a statement the passage
supports directly, `background` for context, `example` for a worked case,
`implementation` for behavior you inspected in code and `history` for an
earlier state identified as such. Give the reader a useful locator,
such as a heading or line range.

Prefer a section URI (`design.md#storage`) when that section carries the
claim. The stamp then covers the cited section. Cite the whole file for a
passage before its first heading. If the edition matters, give its
`revision` and a URI that leads to that edition. Atlas reads the URI as
given. A revision label alone cannot select an earlier file.

**Use a Facet for a consequence.** State what the other Tree establishes,
then what follows for the host Point. Storage reports a normal restart.
Product can explain why the offline promise leaves recovery after a forced
exit open. The host keeps the limit even when the Facet develops the reason.
Use a link when the reader only needs to reach the other account.

**Record standing explicitly.** A decision names the choice, the alternatives
that mattered and its current status. Selection alone leaves implementation
open. An observation says what was seen, when and under which
conditions, with the source a reader can inspect.

## Shape: where a claim belongs

Read the Atlas's own `style.md` before placing, developing or reviewing
a claim. Use `inspect style` or `atlas_inspect` with `{"style": true}`.
The file says what each account owns, how much to explain and which
writing conventions to follow. Apply it even when a starting Style
shares its title. Only the owner decides whether to change it.

For a new Atlas, list the two starting Styles with `styles` or
`atlas_styles`. In MCP, give `atlas_styles` an `id` to read one.

- `styles show field-guide` gives **Field guide**. Build a hierarchy of
  explanations from the findings. State what they establish together so
  the next reader can use the conclusion without reconstructing it.
- `styles show technical-reference` gives **Technical reference**. Write
  for a reader arriving directly at a rule or operation. Give the
  prerequisites, the result to inspect and what to do after a refusal.

Use the owner's explicit choice. Give `init --style` the chosen ID or
the path to a complete Style file. For `atlas_init`, supply `styleId`
or the complete text in `styleContent`.

Begin with the smallest account that answers a recurring question. A
single Base can be enough. Keep the decisive reason and conditions in
the Point. Where the Style leaves detail to a source, cite the precise
passage a reader needs.

Start another Tree when a subject or perspective needs a sustained account
with a top claim of its own. Before you restructure, name the reader's problem you
are solving and how you will tell that it is solved. Another plausible outline
is not a reason.

## The files

An Atlas is a folder of plain files. Use `guide format` for the complete
rules. These files appear in ordinary work.

```text
atlas.json                      {"format":"atlas/1.2","id":…,"title":…,"trees":["trees/product",…]}
style.md                        the Style: a title and its text, no header
trees/product/tree.json         {"id":"product","title":…,"scope":…,"base":"purpose","children":[…]}
trees/product/points/*.md       one Point per file
trees/product/facets/*.md       one Facet per file
.checks/*.md                    the Atlas's Checks
```

A Point file begins with a JSON header between `---` lines, then
its claim as the only H1, then its explanation:

```markdown
---
{"id":"local-persistence","type":"observation","observedAt":"2026-09-20","sources":[{"uri":"sources/trial.md","role":"evidence","locator":"Date and conditions"},{"uri":"sources/trial.md#limits","role":"evidence"}],"uncertainty":"The trial did not test a forced exit or power loss."}
---
# One trial reopened an offline note after a normal restart

On 20 September the writer waited for the local save indication, closed
the app normally and reopened it on the same device while still offline.
The text reappeared. This trial leaves recovery after a forced exit open.
```

The header requires `id`. It may add `type` (`decision` with a `status`, or
`observation` with an `observedAt` date and a source), `sources` (each a `uri`
with an optional `title`, `role`, `locator`, `revision` and the stamp
`sha256`) and `uncertainty`. Local source URIs are relative to the Atlas root.
Here the date is in the report title, above the individual sections.
The file reference covers it. The second reference takes the reader to
the limitations.

A Point is placed by its Tree's `tree.json`: `children` is the ordered list of
developments under the Base, each `{"point": ID, "children": […]}`. Every Point
in a Tree's `points/` folder appears there exactly once.

A Facet file has the same shape with `on` (the Point it attaches to, in this
Tree), `via` (the other Tree) and `targets` (Points of that Tree):
`{"id":"local-evidence-limit","on":"offline-work","via":"architecture","targets":["local-persistence"]}`.

Link to another record by its file's relative path, with no `#fragment`:
`[normal restart trial](../../architecture/points/local.md)`.

## Change: prepare whole, review, apply

1. **Find what the material changes.** Read the Style and the relevant
   Tree scopes. When asked to absorb new material, give `absorb` its text
   and source reference. Inspect the reasons for each lead. A Point or
   Facet can cite the exact URI, match by wording or both. The same URI
   may refer to a different revision. Check the source and the passage
   it supports. Follow a matching Facet to its host and targets.

   Inspection prepares nothing. Check the bounds, search for earlier
   wording and use `references` for other citations. A finding can matter
   even when none of its words occur in the Atlas. Revise the Point
   that owns the claim. Give a finding its own Point when a reader
   needs to examine it independently. Trace the effect back up the
   branch and across Trees. A qualification may belong in a Facet.
   A link, a recorded conflict or leaving the material out may suffice.
   Keep observations of different populations, revisions or tests in
   their own settings unless one corrects or replaces another.
2. **Write the change as files.** For a small edit, give `prepare` the
   changed files. For a larger change, `candidate` writes a fresh copy of
   the Atlas's records into `.atlas-candidate/` at the Atlas root. Save
   unfinished edits first. Each run replaces the contents of that folder.
   Keep it out of version control.

   Edit the copy and run `validate --from .atlas-candidate`. Inspect
   `changes` and `ignored`. Only Atlas records enter the draft. Preserve
   source edits separately in their project, within your authority.
   Check `missingSources`, `linkDiagnostics`, `bounds`, `unreadSources`
   and `limits`. A structurally invalid candidate skips link and source
   checks. An empty list alone establishes little when grants or scan
   limits prevent reading sources.

   Pass the folder to `prepare`. For MCP, give `atlas_prepare` the
   `baseline` returned by `atlas_candidate`. Leave the current Atlas
   untouched until `apply`. Use `recover` after an interrupted apply.
   Propose a change to a valid Style separately.
3. **Give the reason.** It travels with the draft and is what the owner reads
   first. State what changed, what was removed and where its meaning now
   lives, and what you left unresolved.
4. **Read the effects.** `review` lists every record that is new, changed or
   removed, the Points above each changed Point, the Facets attached to it
   and targeting it, the records that mention it, and link diagnostics. These
   are leads. Check `limits` for an incomplete reference scan. Reread
   the Points above and the passages that use the finding. Follow each
   affected Facet to its host and targets, even where the Facet’s text
   stayed the same. Check the conclusion a reader would carry away from
   each. Revise only the explanations whose meaning changed.
5. **Let the owner read it.** The Portal shows each draft with its
   differences marked and, when it validates, the whole candidate readable.
   Verify the active Checks that apply to this candidate. Each required
   Check among them must pass. Apply only the exact revision
   the owner authorized. If the Atlas has changed, run `candidate` again,
   make the change in the fresh copy and prepare that. Preparing from the old
   copy is refused, since it would undo what changed. After an interrupted
   apply, use `recover` to list transactions, then `recover TRANSACTION_ID`
   to roll back the interrupted transaction. Rollback does not complete
   the change. Check `baselineRestored` before retrying the authorized
   draft. If the baseline could not be confirmed, inspect the Atlas again.

A valid candidate is well formed. Check separately that the evidence
supports the claim. If the trial Point said “forced exit” in its title
while citing the same normal restart report, validation could still
succeed and every stamp match.

## Keep it true

The project can pass its tests while a claim in its Atlas goes stale.
Check source agreement, test what another reader takes away and verify the
Atlas's own requirements.

**Stamp what you checked, and read what went stale.** Selecting a Point for
`stamp` includes its attached Facets. Read them all against their sources
first. Review the proposed hashes in the draft and apply the exact revision
the owner authorized. Only then are the new hashes recorded.

When the project changes, use `stale` to find the records to read again.
Require a ready report. Follow each `bounds.next` with the same source
grants, and start over if the sources change during paging.
Check `limits` even when the report shows zero denied sources. A local
reference without a stamp can still be unreadable. Use `stale --full` for
the reasons and check `bounds.unread` for references beyond the scan limit.
Correct or confirm each affected explanation before stamping it again.
Also consider new material that no record cites. A new report can change
the answer without changing a single stamp.

**Use readers who were absent from the work.** Give each person or fresh
agent one job.

- An auditor receives the changed Points and their sources, and lists every
  statement the sources do not support or contradict, with the place in the
  source. Include titles, conditions and the basis of inferences.
- Question readers receive only the Atlas and a set of questions a real
  reader would ask. Each answers from the Atlas alone and names the Points it
  used. Check whether their reasons and qualifications would still lead to
  the right action in a closely related case.
- A whole reader reads one account from its top claim to its last Point and
  reports contradictions, statements that repeat with differences, and claims
  above that say more than the claims beneath them.

Decide before a round what ends it. Check each finding against the files,
fix the owning statement and have the changed lines audited again. Record
what remains open and how it limits use.

**Verify the Atlas's own Checks.** When the Atlas has active Checks, verify
each one that applies against the exact candidate. Check that the identity
read by reviewers matches `draft.candidate` from `review`. Searching the
live Atlas before application would test the earlier text. Report `pass`, `fail` or
`unable` with evidence. A required Check must pass before application.
An advisory Check informs the owner's decision.

Act within what you were authorized to do. Reading a source, preparing a
change and passing a Check do not authorize applying it.
