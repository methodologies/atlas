# How changes land

An agent prepares a draft while readers continue to see the Atlas as it
stands. The owner reads the proposal and decides whether to authorize that
exact revision. Only [apply and recovery](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)
write the Atlas's records. The [operating guide](../../spec/OPERATING.md#change-prepare-whole-review-apply)
gives the agent the steps.

## The agent edits a copy

For a larger change the agent edits a candidate, a folder holding the
whole proposed Atlas. [`candidate`](../reference/cli.md#candidate) replaces
the contents of `.atlas-candidate/` at the Atlas root with a fresh copy of
the records. Readers skip that folder. The agent can edit ordinary files
there with its own tools.

[`prepare`](../reference/cli.md#prepare) compares the copy with the current
Atlas. A record missing from the copy becomes a proposed removal. An old
copy could therefore undo a recent addition. Atlas records the original
content identity in private state once the copy is complete. If the Atlas
has changed or that record is missing, Atlas [refuses the folder as
stale](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)
and the agent starts from a fresh copy.
A [candidate outside the Atlas and private state](../reference/changes.md#candidate-directories)
has no such record.

Only Atlas records enter the change. [`validate --from`](../reference/cli.md#validate)
previews what `prepare` would include. Both list a new or edited
`sources/brief.md` in `ignored`. An identical copy goes unlisted.
The draft carries no edit to the brief. The next `candidate` replaces the
folder, so an agent authorized to change the brief saves those edits
separately in the project.

## A change is prepared whole

A change is prepared whole, validated whole and applied whole, and a candidate
that fails validation is never applied ([Keeping an Atlas
true](../../spec/SPEC.md#keeping-an-atlas-true)). An Atlas is valid or
invalid as a whole: an outline names Points in other files, and a Facet names
a Tree and Points in it. So what is checked is the Atlas as it would stand
after the change. A small edit can be given as explicit file changes instead
of a candidate; either way, preparation writes no authored file ([Prepared
changes and recovery](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)).

## A draft holds the change and its reason

A [draft](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)
holds each changed file's complete contents before and after, the original
Atlas's identity, the validation result and a reason. The CLI and MCP
server save the draft when they prepare a change. In the
[Library](../how-to/use-the-library.md#prepare-and-apply-a-change),
`prepareChange` returns a plan and `saveDraft` saves it. An invalid draft
can be read and repaired but cannot be applied. Drafts survive a restart.
Each revision identifies the draft's complete saved content.

The reason travels with the draft and is what the owner reads first. The guide
asks the agent to state in it what changed, what was removed and where its
meaning now lives, and what was left unresolved.

## The owner reviews by reading

The [draft review](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)
names each record added, changed or removed, the Points above a changed
Point and the Facets attached to it or targeting it. When the candidate
validates, the [Portal](the-portal.md#a-proposed-change-read-like-the-atlas)
shows the whole proposed Atlas with differences marked. Otherwise it shows
diagnostics and the files that differ.

Suppose a draft in Offline Notes clarifies [A receipt confirms server
acceptance of one revision](../../examples/offline-notes/trees/architecture/points/sync.md).
Even if the receipt for revision 7 arrives after the writer saves revision 8,
it confirms only revision 7. Under “What differs” the Portal marks the
receipt rule as changed. “Before” shows the earlier paragraph. “What else
to read” names [the Point above it](../../examples/offline-notes/trees/architecture/points/purpose.md)
and Product's [Facet on delivery wording](../../examples/offline-notes/trees/product/facets/delivery.md).

The reviewer follows that unchanged Facet from its target, the receipt
rule, to its host, [Product's wording decision](../../examples/offline-notes/trees/product/points/promise.md).
The decision can stand. It already tells a reader who starts there that
“Sent for sync” requires a receipt for the very revision on screen.

The [reference scan](../reference/changes.md#the-summary) finds direct
Markdown links to changed Points and Facets. The host's link to the rule
goes through the Facet. The [full review](../reference/changes.md#the-full-review)
includes the host even though the rule's `mentionedBy` list omits it.
If a scan stops early, `effects.limits` identifies which version of the
Atlas was only partly scanned. Both the full review and the last page of
the summary can report an incomplete scan.
The scan reads no cited source and cannot establish every consequence.

## Apply at the revision that was read

A ready draft still needs authorization. If the Atlas has adopted
[Checks](keeping-it-true.md#checks), a reviewer also verifies them against
the exact proposal. The owner needs a pass for every applicable required
Check before the change can go ahead. Atlas validates the records. The
reviewer supplies the evidence and judgment.

Applying works only on the Atlas the caller selected and the exact draft
revision the caller names. It validates the paths, the plan and the complete
candidate again, and checks every affected file against the bytes recorded
when the draft was prepared before it writes the first one. Concurrent writers
are kept apart by an exclusive lock ([Prepared changes and
recovery](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)).

The caller supplies the revision the owner authorized. If someone saves
a new revision under the same ID, the earlier authorization no longer
applies. Atlas refuses the old revision with `STALE_DRAFT`. If the Atlas
has changed since preparation, the Portal marks the draft stale, apply
fails with `STALE` and the agent prepares a new draft.

A refusal at the start leaves the records untouched. A change detected
after writing starts [interrupts the apply](../reference/changes.md#apply).
A completed apply tries to remove its draft and then its journal. The
result reports whether the draft was removed. The journal may remain in
either case.

## When an apply is interrupted

An apply writes one file at a time, so it is not atomic across files, and
Atlas does not claim that it is. Before the first write it records each
file's original bytes in a journal in private state, and it records its
progress as it goes. An apply that stops partway, because a write failed or a
file changed under it, reports the files it wrote and keeps its draft and its
journal. [`recover`](../reference/cli.md#recover) rolls it back from the
journal. Each file of the change that holds the bytes the change proposed is
given back its original bytes, whoever wrote them; a file that holds
anything else is never overwritten
(`RECOVERY_CONFLICT`; [Recover](../reference/changes.md#recover)).

Until that transaction is recovered, the Atlas takes no other apply.
Another apply could write a file that recovery needs to restore. Even a
journal that lists no written files can require recovery. A process may
have stopped between writing a file and recording the write. Recovery
checks every file of the change.

The journal can remain if cleanup fails or stops. Its phase tells you
whether there is work to roll back. A finished rollback restores the
affected files. If the whole Atlas matches the draft's baseline, you can
apply the draft again. If another file changed in the meantime, the draft
is stale and is prepared again ([Prepared changes and
recovery](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)).
[Recover an interrupted apply](../how-to/recover-an-apply.md) gives the steps.

## Why the Portal writes nothing

The Portal presents each draft for reading and offers no way to apply one
([Product adapters](../../spec/spec/OPERATIONS.md#product-adapters)). Its
local service accepts only read requests, and only those addressed to its
loopback name and port ([Project workflow](../../spec/spec/PROJECT.md)),
so nothing done in a browser, by a reader or by another site's page, can
change the Atlas. A change reaches the Atlas's files only through apply, which
validates the whole candidate and checks the revision. Preparing, reviewing,
applying and recovering stay distinct, visible actions. The page of a draft
that can be applied names the command that applies it, for whoever is to run
it.
