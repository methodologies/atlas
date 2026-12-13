# What an Atlas is for

The files in a project can outlast the conversation that made sense
of them. A decision may rest on a constraint in one document, a result
in another and a connection someone made while working through both.
The next agent can have both files and still have to work out the
connection again.

An Atlas gives that connection a place in the project. It explains what
follows from the evidence, under which conditions and why it matters.
The next reader can use the conclusion, check its sources or revise it
when a condition changes.

## When a project benefits

A single well-written document may already give readers what they need.
An Atlas earns its keep when people repeatedly have to combine several
sources, establish the limits of a finding or work out what a change in
one area means for another.

In [Eastbank Library](../../examples/README.md#eastbank-library), the
board minutes name four trial dates. Facilities has a room booking for
three of them. The staff coordinator has two trained people available
throughout two evenings. The library can announce only one date.

The [coverage table](../../examples/library-hours/trees/operations/points/coverage.md)
puts both conditions beside each date. The [announcement decision](../../examples/library-hours/trees/programme/points/visitors.md)
explains what follows for visitors. Someone writing a notice can start
there. Someone arranging cover can go straight to the missing shift.
Both can check the original confirmations.

The same connection matters when a shift changes. The new staffing
record can affect the table, the announcement and a notice already
posted. [Fresh readers](../how-to/check-with-fresh-readers.md) can show
whether the Atlas gives them enough to write an accurate notice. To
judge whether keeping it pays off, compare how well readers handle the
notice and a later amendment with and without the Atlas. Count the
work of updating it too.

## The reader

An Atlas offers several ways into the same argument. Each [Tree](trees-points-facets.md)
explains one part of the project from a particular perspective. Its top
Point, called the Base, states what that account establishes as a whole.
The Points beneath it develop or qualify that conclusion. Each has a
title that states its claim and a body that explains it.

A reader can follow the argument from the top or open a single Point.
A qualification that changes the answer belongs where the reader needs
it, even if a more detailed explanation lives elsewhere. The
[Portal](the-portal.md) gives every Point its own page. Agents can use
those pages or read the same records through the [CLI](../reference/cli.md)
and [MCP server](../reference/mcp.md).

## The maintainer and the owner

The agent that investigated a problem can also explain what it found
while the evidence is still at hand. It reads [Working with Atlas](../../spec/OPERATING.md)
and the project’s [Style](styles.md) to decide where the finding belongs.
An existing explanation may need a correction, a qualification or simply
a better source. The agent prepares the related changes together. The
owner can read the whole proposal in the Portal, see what changed and
decide whether to apply that exact revision.

What survives the session is what the author puts in the explanation.
If a source was available only in that conversation, the next reader
needs to know which part they cannot independently check.

A proposal that fails validation cannot be applied. A valid draft still
needs review and the owner’s authorization. [How changes land](how-changes-land.md)
explains how the files, review and revision fit together.

## What it leaves to the sources

The source retains its authority. A policy defines the rule, a trial
report records what happened and code determines what a program does.
The explanation can connect them while keeping their different roles
visible. A [source reference](../../spec/SPEC.md#sources-and-types)
identifies the material a reader can check. The source file itself stays
separate from the Atlas records, even if it shares their directory.

In [Offline Notes](../../examples/README.md#offline-notes), the brief
calls for saved work to survive a normal close. A [dated observation](../../examples/offline-notes/trees/architecture/points/local.md)
reports one successful restart. It cites the whole trial for its date
and conditions, and points to the Limits section for the cases the run
never exercised. A reader can rely on the account of that run while
leaving crash recovery open.

## What still needs review

A project can pass every test it has while a Point about it goes stale.
[Keeping an Atlas true](keeping-it-true.md) takes separate evidence that
the records are well formed, the statements agree with their sources and
another reader can use them correctly.

The [specification](../../spec/SPEC.md#authority) leaves authority
with the people responsible for the project. Writing a requirement in
an Atlas does not impose it on the project. A citation or Check grants
no access to files, credentials or networks, and no permission to execute
or publish anything. [What Atlas may read and write](access.md) explains
how the person starting Atlas sets those boundaries.
