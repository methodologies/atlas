# Read an Atlas

Use the Atlas to pick up a project from a previous session. Start at
the top for an overview or find a specific claim and follow it back
to the evidence.

In [Offline Notes](../../examples/README.md#offline-notes), trace what
a writer can rely on after saving a note and what remains unknown about
other devices. Follow the same path in [the Portal](../explanation/the-portal.md)
or with an agent. The [Portal reference](../reference/portal.md) lists
every page, label, address and key.

## Open the Portal

Run `atlas open` with `PROJECT`, the project's directory:

```sh
atlas open PROJECT
```

Atlas finds the project's Atlas, serves the Portal on your machine and opens
it in your browser. The terminal prints its address:

```text
  "url": "http://127.0.0.1:PORT/",
```

Keep the terminal running while you read; `Ctrl+C` stops the Portal. Reading
writes nothing. From a source checkout the command is `pnpm atlas`, run from
the repository root ([Install Atlas](install.md#from-the-source-checkout)).

Open it through the project, as above, rather than with
`atlas --root ATLAS open`, `ATLAS` being the Atlas's own directory. Through
the project, the Portal may read the project's files the Atlas cites, so it
can tell you whether they changed
([Check what a Point rests on](#check-what-a-point-rests-on)).
When the project holds several Atlases, `atlas open` asks which one; the
options are in [`open`](../reference/cli.md#open).

To follow these steps on the example, open the copy inside the installed
package; reading it writes nothing there:

```sh
atlas open "$(npm root --global)/@methodologies/atlas/examples/offline-notes"
```

With Atlas installed in one project, run from that project:

```sh
npx atlas open "$(npm root)/@methodologies/atlas/examples/offline-notes"
```

From a source checkout, run `pnpm atlas open examples/offline-notes` from the
repository root.

## Start from the top or a question

Home lists each Tree: its title, its top Point, which states the claim the
whole Tree makes, the Tree's scope, and a line such as "2 Points" that opens
the Tree's outline.

Choose the top Point to read an account from the beginning. In Offline
Notes, open **Writers need to keep working when the connection drops**
under **Product experience**.

Press `/` to search. Try `receipt` and open **A receipt confirms server
acceptance of one revision**, marked **Storage and delivery · Decision ·
selected**. Read the full Point before relying on the excerpt. A result
marked **Uncertainty** shows where the search matched a qualification.

Search matches words. When a search misses, try another term or browse
the [Outline](#jump-with-outline). The Outline also works with scripts off.

## Give an agent the path to a Point

An agent can follow the same outline or enter at a search result.
Ask it to explain the wording for a saved edit and trace that
wording to the condition that permits it.

From a source checkout, read the selected Point with its path.

```sh
echo '{"point":"delivery-promise","detail":"overview"}' | pnpm atlas --root examples/offline-notes route -
```

In `orientation`, the Base explains why writers need to work offline.
The next Point limits the promise to reopening after a normal close.
The selected Point gives the rule for **Sent for sync**. Only a receipt
for the same revision permits that message.

Two Facets accompany the path. One links the selected wording to the
receipt rule. The other limits what a restart trial established about
the broader offline promise. Check where each Facet attaches before
using it to support an answer.

Use [Route](../reference/reading.md#route) with `orientation: "compact"`
for a shorter path of titles and references. Open any Point whose
conditions could change your answer.

## Read a Point

A Point's page holds, from the top:

- The kind line: "Point", or a typed Point's Type and standing.
  "Decision · selected" records a choice, which does not mean it was built.
  "Observation · 20 September 2026" records what was seen on that date, which
  does not mean it still holds.
- The title: the claim the Point makes.
- The prose that explains it. An underlined name in it goes to its page; a
  name marked `↗` leaves the Atlas.
- "Uncertainty": what limits the claim.
- The sources, behind a line such as "3 sources"
  ([Check what a Point rests on](#check-what-a-point-rests-on)).
- "Next": the next Point in reading order, or at the end of a Tree "Next, in"
  and the next Tree's title.

In the example, open "A saved note should reopen offline after a normal close" and read its
Uncertainty: only one normal restart has been observed. Its prose links to
the wording decision and to the Facet that says what that limit means.

## Follow the margin

Beside the prose, or under it on a narrow screen, the margin shows where the
Point stands:

- The Tree's title, then its outline around this Point: up to three Points
  above it, the Points beside it, this Point (not a link) and the Points it
  develops into.
- "Facets seen from" and another Tree's title: what that Tree holds that
  changes how this Point is read.
- "Refers to": the Points this Point's prose links to, in any Tree.
- "Referred to by": the Points whose prose links to this one, and the Facets
  of other Trees that draw on it.

"Refers to" and "Referred to by" leave out what the outline above already
shows.

An underlined name goes to its page. Choose a name marked `▸` to read
it here. Its mark turns to `▾` and focus moves to the panel's title.
Follow the title to the full page or open another panel from its margin.
Escape closes the innermost panel and returns you to the name that
opened it. Copy the address to reopen the same panels.

In the example, on "A saved note should reopen offline after a normal close":

1. Under "Facets seen from Storage and delivery", open "The offline promise
   rests on one normal restart". Its panel reads "Product experience · Facet,
   seen from Storage and delivery": Product's reading of its own claim
   through the other Tree.
2. In the panel's margin, under "In Storage and delivery", open "One trial
   reopened an offline note after a normal restart". It opens inside the
   first panel as "Observation · 20 September 2026", and the address ends in
   `#product:local-evidence-limit/local-persistence`.

## Jump with Outline

"Outline", in the strip at the top of the Atlas's pages other than home, and
not under a proposed change, lays every Tree
whole over the page, with the current Point marked and its Tree open. Choose
any title to go to its page. Escape, "Close" or a click outside closes it.
Without the script, "Outline" is a link to home, which holds the same
outlines.

"?", at the right end of the strip, opens Help: what an Atlas, a Tree, a
Point, a Decision, an Observation and a Facet are, how to move around, and
every mark.

## Check what a Point rests on

Open the sources line at the foot of the prose. The sources stand in groups by
their role: "Evidence", "Background", "Examples", "Implementation", "History",
and "Sources" for those with none. Each line names the source, its locator
when it has one, the path of a local file, and a mark when one applies. The
name of a web address links to it, marked `↗`. On the Portal that `atlas open`
serves, the name of a cited local file within the directories the Portal may
read goes to a page of that file as it is now, "Source, as it is now", opened
at the cited section. Its margin, "Cited by", lists every Point and Facet that
cites the file.

A mark says what Atlas found when it read the cited source: whether it is
there, and whether it still matches its stamp, the record of the source as it
stood when the Point was last checked against it. The sources line counts the
marks, as in "3 sources · 1 changed since this was checked".

- `△ changed since this was checked`: the cited material changed after the
  Point was checked against it. Read both before you rely on either; it is a
  reason to read again, not proof of an error. [Keep an Atlas true as the
  project changes](keep-it-true.md) has the owner's side.
- `✗ missing`: the cited file is not there, or the section it names is not in
  it.
- `○ not checked here`: the Portal could not compare the source, because it
  lies outside the directories it may read or could not be read. Open the
  project with `atlas open PROJECT`, or grant the directory with
  `--allow-source-root` ([`open`](../reference/cli.md#open)).

A source without a mark matches its stamp, or carries none, or is a web
address, which is never fetched. When none of a page's stamps could be
compared, its sources line says "not checked here" once and no source is
marked. Help also lists "new", "changed", "removed"
and "stamped": those mark what differs under a
[proposed change](ask-for-a-change.md#read-the-proposed-change), not a source.

In Offline Notes, open **One trial reopened an offline note after a normal
restart**. Expand **2 sources**. The first cites `sources/trial.md` as a
whole. The heading gives the date and **Conditions and result** describes
a normal close and restart on the same device. The second goes directly
to **Limits**, which records what the trial left untested.

The two Trees now give you three distinct conclusions. A local save
records work on this device. One saved note survived a normal restart.
A receipt for a revision confirms server acceptance of that revision.
Whether another device has downloaded it remains open.
