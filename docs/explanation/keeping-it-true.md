# Keeping an Atlas true

A project can pass its tests while its Atlas goes stale. Suppose a new
test shows that an app recovers a saved note after a forced close.
A Point that says “Recovery after a forced close is untested” is now
wrong. The [project can change](../../spec/SPEC.md#keeping-an-atlas-true)
without invalidating any Atlas file.

## Three claims, three kinds of evidence

[Validation](../../spec/spec/FORMAT.md#validation-and-captured-views)
establishes that the records fit together as an Atlas. A valid Point
could still claim that an offline note survived a crash while citing
a trial in which the writer closed the app normally.

An auditor can spot that error by comparing the claim with the trial
report. A writer reading the Atlas alone can show whether the explanation
is useful. Would they count on recovering the note after a crash?
The author knows how the trial ran and may fill gaps from memory.
The [specification](../../spec/SPEC.md#keeping-an-atlas-true)
requires independent evidence for source agreement and usefulness.

## Stamps and the stale report

A source reference can carry a [stamp](../../spec/SPEC.md#sources-and-types),
the hash of the material a maintainer checked an explanation against.
A match means the cited material reads the same today. A mistaken
claim about a crash can still have a matching stamp. A mismatch calls
for another reading, even if the edit turns out to be a spelling correction.

The [scope of a citation](../../spec/spec/FORMAT.md#source-reference)
determines which edits its stamp can reveal. In
[Offline Notes](../../examples/README.md#offline-notes), all 13 references
start stamped and current.

The [trial report](../../examples/offline-notes/sources/trial.md) gives
its date only in the heading. The
[Observation](../../examples/offline-notes/trees/architecture/points/local.md)
cites the whole file for the date and conditions. It also cites
[Limits](../../examples/offline-notes/sources/trial.md#limits) for the
cases the trial left open. Correcting the date alone marks the whole-file
reference `changed` and leaves the other twelve `current`. Those include
both references to Limits, one from the Observation and one from the
[Facet on the offline promise](../../examples/offline-notes/trees/product/facets/local-limit.md).

In a separate copy, suppose the team adds one sentence to the brief’s
[Offline work](../../examples/offline-notes/sources/brief.md#offline-work)
section requiring saved notes to survive a forced close. Three references
show `changed`. The Point `offline-work` cites that section and both Base
Points cite the whole brief. The other ten stay `current`. The new
requirement goes beyond the evidence of one normal restart on the same
device.

The [stale report](../../spec/spec/OPERATIONS.md#sources) lists
each changed or missing source with the records that cite it. Atlas
can compare only local material it can read. A stamped source outside
the granted directories is `denied`. An unreadable local reference
without a stamp remains `unstamped`. The [report’s `limits`](../reference/sources.md#the-stale-report)
count failed reads of unstamped sources. A separate field, `bounds.unread`,
counts references beyond the scan limit.

A maintainer checks the affected explanations before
[stamping them again](../how-to/keep-it-true.md#stamp-what-was-read).
Selecting a Point includes its attached Facets, so they need the same
review. The new hashes enter the Atlas only when the
[stamp draft](../../spec/spec/OPERATIONS.md#sources) is applied.

## Readers who were not there

The [operating guide](../../spec/OPERATING.md#keep-it-true)
separates three jobs. An auditor reads the proposed statements against
their sources, including the titles, dates and qualifications. A question
reader gets only the Atlas and a question. A whole reader follows one
account from its Base to its last Point, looking for contradictions
and claims that exceed the evidence beneath them.

A new trial that nobody has cited can change the answer without
affecting a single stamp. If it tests a forced close, the original
trial’s limits still hold. A general claim that a forced close has
never been tested now needs revision.

The [draft review](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)
identifies the Points above a changed finding and the Facets that use
it. A reviewer follows the finding through Product’s Facet to the
[Point it qualifies](../../examples/offline-notes/trees/product/points/offline.md).
Someone starting at that Point needs to know what remains untested
even if they never open the Facet.

A reader can find the right Point and still draw the wrong conclusion.
A [round with fresh readers](../how-to/check-with-fresh-readers.md)
tests search and understanding separately. For a draft, a copy containing
only the proposed records lets readers test the change while the live
Atlas still holds the earlier text.

## Checks

A project can adopt [Checks](../../checks/README.md) in its
`.checks/` folder. For example, `evidence-review` asks whether changed
claims agree with their sources. `reader-questions` asks whether readers
can find and use the explanations the project keeps for them.

Atlas [lists each Check](../../spec/spec/OPERATIONS.md#checks)
and validates its form. Reviewers assess each applicable active Check
against the exact candidate and report `pass`, `fail` or `unable` with
their evidence. A [required Check](../../spec/SPEC.md#style-and-checks)
must pass before application. An advisory Check informs the owner’s
decision. The owner still decides whether to apply that revision.
