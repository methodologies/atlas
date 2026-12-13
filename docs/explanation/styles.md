# Styles

A Style tells authors which claims belong together, how much to explain
in the Atlas and which writing conventions to follow. Atlas offers two
starting Styles. A project can also write its own.

## Why an Atlas says how it is written

In Offline Notes, a receipt for an earlier edit cannot justify showing
**Sent for sync** on the current one. That condition matters both to the
person implementing delivery and to the person choosing the words on
screen.

Under the [local conventions](../../examples/offline-notes/style.md#offline-notes-conventions),
**Storage and delivery** owns the
[receipt rule](../../examples/offline-notes/trees/architecture/points/sync.md).
**Product experience** owns the
[wording decision](../../examples/offline-notes/trees/product/points/promise.md).
If the rule changes, the next author knows where to revise it and
which promise to check.

Authors [apply the Style](../../spec/OPERATING.md#shape-where-a-claim-belongs)
when they place, develop and review claims. Every Style must respect the
[specification](../../spec/SPEC.md#style-and-checks). In particular,
each [Point](../../spec/SPEC.md#point) explains its claim and
keeps the conditions that limit it, wherever a reader starts.

## Two starting Styles

[**Field guide**](../../styles/field-guide.md) (`field-guide`)
collects findings into a hierarchy of project explanations. Each branch
shows what the details establish together so the next person or agent
can pick up the work without reconstructing the argument.

[Offline Notes](../../examples/offline-notes/style.md) and
[Eastbank Library](../../examples/library-hours/style.md) both use Field
guide with their own conventions. At Eastbank, the
[announcement decision](../../examples/library-hours/trees/programme/points/visitors.md)
explains why only 1 July could be announced as of 18 June 2026. Of four
trial dates, only that evening had the room and two trained staff for
both hours. The [coverage table](../../examples/library-hours/trees/operations/points/coverage.md)
shows the gap on each other date.

[**Technical reference**](../../styles/technical-reference.md)
(`technical-reference`) serves readers who land directly on a rule or
operation. The Point gives them the prerequisites, the result to inspect
and what to do if the operation is refused. The Meta-Atlas uses this
Style to explain Atlas itself. For example, the owner authorizes a
specific draft revision. [`apply`](../reference/cli.md#apply) checks
the revision supplied and the Atlas the draft was prepared against.
If that Atlas has changed, `apply` refuses the draft with `STALE` and
the author prepares a fresh proposal.

The [worked comparison](../../examples/styles.md) applies both Styles to
the same material. The [worked reference](../../examples/technical-reference.md)
follows a reader from a search result to the receipt rule.

## One Style, kept in the Atlas

A new Atlas starts with an [explicit choice](../../spec/spec/PROJECT.md).
An application can recommend a Style. The caller selects one by ID or
supplies a complete definition as a [file on the CLI](../reference/cli.md#init)
or [text through MCP](../reference/mcp.md#atlas_init). The draft shows
the definition alongside the manifest before either is applied.

Each Atlas keeps exactly one [`style.md`](../../spec/spec/FORMAT.md#style)
at its root, with an H1 title, a body and no header. Its exact contents
govern the Atlas. A shared title creates no link to the catalogue, so a
catalogue edit leaves existing Atlases untouched. Opening an Atlas
[captures the Style](../../spec/spec/OPERATIONS.md#reading) with
the other records for identity, comparison and validation.

[`inspect style`](../reference/cli.md#inspect) returns the local definition.
The Portal gives the Style [its own page](../reference/portal.md#addresses)
only in a proposed change. Under “How this Atlas is written”, the
title links to the proposed text with the differences marked.

## Changed alone, by the owner

The [owner reviews the consequences](../../spec/SPEC.md#style-and-checks)
for existing accounts and decides whether to change the Style. Reviewing
the policy separately lets the owner approve a correction to a Point
without also changing where future findings belong. Validation cannot
establish the owner's approval.

A [draft that changes a valid Style](../../spec/spec/OPERATIONS.md#prepared-changes-and-recovery)
and another record is invalid. The diagnostic is
[`STYLE_CHANGE_ALONE`](../reference/changes.md#the-style-changes-alone).
A missing or invalid Style can be repaired alongside other records.

Applying a Style leaves the accounts as written. Any changes they need
follow in separate drafts. [Change the Style](../how-to/change-the-style.md)
gives the steps.
