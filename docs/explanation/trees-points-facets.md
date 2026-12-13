# Trees, Points and Facets

The path to a detail reveals why it matters. Read down a Tree to see
what supports a conclusion. Read up from a finding to see which claims
rely on it. A Facet explains the consequence for a claim in another
account. A maintainer follows those same connections when the finding
changes.

## A Tree is one account

A [Tree](../../spec/SPEC.md#atlas-and-tree) has a scope and a Base.
The scope says which questions the account takes responsibility for.
The Base is a Point that answers them at the highest useful level.

In [Eastbank Library](../../examples/README.md#eastbank-library), **Room
and staffing** covers the availability of a room and trained staff. Its
[Base](../../examples/library-hours/trees/operations/points/coverage.md)
goes further. It says that only 1 July has both for the full evening and
shows why the other dates fall short. A change in a shift can change the
answer while leaving the Tree’s scope intact.

A Tree can start with just its Base. The [Style](styles.md) guides which
accounts the project needs and how far to develop each argument.

## A Point is one claim

A [Point](../../spec/SPEC.md#point) states a claim in its title and
explains it in the body. The titles along a path should make sense together.
In the Product experience Tree of [Offline Notes](../../examples/README.md#offline-notes),
the outline follows the writer’s need down to the rule for a status message.

- Writers need to keep working when the connection drops
  - A saved note should reopen offline after a normal close
    - “Sent for sync” requires a receipt for the same revision

A reader starting at the Base can choose which branch to open next.
A reader who finds the last Point through search can see why the
receipt matters to someone writing offline. A local save lets the
writer keep working. It leaves open whether the server has accepted
that edit. [Route](../how-to/read-an-atlas.md#give-an-agent-the-path-to-a-point)
can return the selected Point with the explanations above it. The
depth of that branch determines how many explanations make up the path.

The middle title carries the condition **after a normal close**. Omitting
it would let someone reading the outline assume a promise of crash
recovery. The body explains the basis for the promise and where the
evidence stops. The [writing guide](../../spec/OPERATING.md#write-what-makes-a-point-worth-reading)
shows how to test a Point in isolation.

## Every level explains

A development earns a Point of its own when a reader needs to refer to
it, assess it or revise it independently. The Point above explains
what its developments establish together.

The [Storage and delivery Base](../../examples/offline-notes/trees/architecture/points/purpose.md)
distinguishes saving on one device from delivering to the server. Its
two developments have different kinds of support. One records an
observation. The other explains a selected rule. Someone reading the
Base learns which part has been tried before opening either development.

A change below gives the maintainer a reason to reread the Point above.
Adding a second successful restart would change the evidence count. It
would leave the distinction between saving and delivery intact.

## One owner for each statement

Each Point belongs to one Tree in one place. Its ID stays the same
through edits and moves. The outline in [`tree.json`](../../spec/spec/FORMAT.md#tree-and-outline)
places it. Folders locate files. Every level in the outline contains a
claim that a reader can open and examine.

The [receipt rule](../../examples/offline-notes/trees/architecture/points/sync.md)
owns the explanation of what the server acknowledges. The [wording
decision](../../examples/offline-notes/trees/product/points/promise.md)
repeats the condition that a receipt must match the revision, because
the writer needs it to choose the right words. It links back to the
rule for the full explanation. If the rule changes, the wording
decision also needs review.

## Facets

A link tells the reader where to look. A [Facet](../../spec/SPEC.md#facet)
explains what another Tree’s finding means for this claim. It attaches
to a Point, names the other Tree and identifies the Points there that
support the interpretation.

The [trial observation](../../examples/offline-notes/trees/architecture/points/local.md)
belongs to Storage and delivery. The [Facet on the offline promise](../../examples/offline-notes/trees/product/facets/local-limit.md)
belongs to Product experience. It explains how far Product can rely
on that run when telling writers what to expect. The trial supports a
normal restart on the same device. A guarantee against losing work in
a crash would go beyond the evidence.

The [Portal](the-portal.md) labels the Facet “Product experience · Facet,
seen from Storage and delivery”. Product owns the interpretation.
Storage and delivery keeps its original finding. A reader starting
at the host Point still sees the limit on the promise.

## Decisions and Observations

The optional [Type](../../spec/SPEC.md#sources-and-types) makes
the standing of a Point visible. A Decision can be open, proposed,
selected, rejected or superseded. **Selected** records a choice. Evidence
that someone implemented it comes separately.

An Observation names its source and the date of the finding. The restart
trial took place on 20 September 2026. A failure tomorrow could change
the advice to writers while leaving that dated result true.

## Style and Checks

The Atlas keeps its [Style](styles.md) alongside the explanations. It can
also adopt [Checks](keeping-it-true.md#checks) that say how to assess
proposed changes. A reader finds both outside the Tree outlines.
