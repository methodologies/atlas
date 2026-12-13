# Absorb new material

Use this when a session turns up something worth keeping. Give your
agent the finding and the material that supports it. The agent uses
the existing Trees to work out where it belongs, check its consequences
and prepare one revision for you to read.

This exercise uses [Eastbank Library](../../examples/README.md#eastbank-library).
On 18 June the manager could announce only the 1 July evening.
The board chose four trial dates. A single staffing amendment changes
which one qualifies.

## Give the agent the source

From a [source checkout](install.md#from-the-source-checkout), make a
fresh copy. Append the fictional amendment to the written confirmation
so the earlier evidence remains available.

```sh
cp -R examples/library-hours my-library
cat >> my-library/sources/staff.md <<'END'

## Amendment, 21 June 2026

The staff coordinator confirms two changes in writing. On 1 July only
one trained person is available from 19:00 to 20:00. On 8 July a second
trained person is confirmed from 18:00 to 19:00. All other shifts stand.
END
```

Give a [connected agent](connect-an-agent.md) the copy and this request.

> Absorb the staff coordinator’s amendment of 21 June into the Atlas in
> `my-library`. Show me what the manager can announce now. Prepare the
> change for review and leave it unapplied.

The request names the material and the decision it bears on. The agent
can work out which explanations to revise from the Atlas itself.

## Find the affected claims

The [`absorb` command](../reference/cli.md#absorb) does the initial
inspection. It compares the supplied text and citation with the Atlas.
The agent reads the sources and writes the proposal. To see the same
leads yourself, send the file’s text and its URI to the command.

```sh
node -e '
  const uri = "sources/staff.md"
  const text = require("node:fs").readFileSync("my-library/" + uri, "utf8")
  console.log(JSON.stringify({text, source: {uri, role: "evidence"}}))
' | pnpm atlas --root my-library absorb -
```

The reasons distinguish three kinds of lead.

- **Citation.** The staffing Point, the coverage table and the account
  for visitors cite that exact URI. Read each passage against the
  amendment. An earlier use of the file may still be accurate.
- **Wording.** Other Points share words with the confirmation. The
  amendment leaves the board’s resolution and the survey result intact.
- **Connection.** The `notice-dates` Facet attaches to `visitors` and
  uses `coverage`. It explains why the change in one Tree matters in
  the other. A Facet can also match directly, even when no Point does.

Check the bounds before treating a list as complete. Inspect the
[room booking](../../examples/library-hours/sources/room.md) and the
[board’s rule](../../examples/library-hours/sources/minutes.md#announcements)
as well. The staffing confirmation alone cannot settle the announcement.

## Read the proposed revision

Open the copy with `pnpm atlas open my-library` and choose **Proposed
changes**. Read the proposal from the top, then check the path the agent
followed from the new evidence.

1. **Evening hours.** As of 21 June, the manager may announce only
   8 July, from 18:00 to 20:00. The notice must be corrected if one
   already went out. Publication and attendance remain unknown.
2. **The Facet on announcements.** Both confirmations must cover the
   same evening in full. The Facet must explain the revised conclusion
   even though it does not cite the staff file directly.
3. **Room and staffing.** The table and the staffing Point should agree
   on both hours. On 1 July the second hour now lacks a second person.
   On 8 July the first hour now has two. The room is booked for both
   dates. The problems on 15 and 22 July remain.

The earlier account should still make sense as of 18 June. Check the
dates, titles and sources as well as the prose. The manager’s authority
to announce a date comes from the board. Your approval concerns the
Atlas revision.

[Review the exact draft](ask-for-a-change.md#read-the-proposed-change)
before authorizing it. After applying a revision, [stamp the material
you checked](keep-it-true.md#stamp-what-was-read). The stale report can
flag the three direct citations before you update their stamps. Following
the coverage table to the announcement brings the Facet into the review.
