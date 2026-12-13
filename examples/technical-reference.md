# A technical reference for Offline Notes

The fictional Offline Notes brief permits **Sent for sync** once the server
accepts the same revision. The recorded trial examined local storage. A writer
closed the app normally, reopened it on the same device while offline, and
found the note’s text available. [Save and delivery states](offline-notes/sources/brief.md#save-and-delivery-states) · [Trial conditions and result](offline-notes/sources/trial.md#conditions-and-result)

This example applies the [Technical reference Style](../styles/technical-reference.md)
to the brief and trial. The [included Atlas](offline-notes/style.md) uses
Field guide.

## Choose an outline by the decisions readers face

A Tree for **Saving** and another for **Synchronization** would put the local
save condition beside its restart evidence. Someone deciding when to replace
the save label would need both Trees. The existing division into **Product
experience** and **Storage and delivery** keeps the wording decision whole.
It gives an implementer a separate place to find the exact receipt condition.
For these two readers, keep that division and make the connection explicit.

| Reader’s question | Entry and next action |
| --- | --- |
| Which words can appear on the screen? | Open the [wording decision](offline-notes/trees/product/points/promise.md). It owns both labels and identifies the wording still open for failures and conflicts. |
| A receipt arrives for an earlier edit. Can the current edit be marked as sent? | Open the [receipt rule](offline-notes/trees/architecture/points/sync.md). Compare the acknowledged revision with the current one. A receipt for an earlier edit cannot authorize **Sent for sync** for this one. |
| Has anyone reopened a saved note after a crash? | Open the [restart observation](offline-notes/trees/architecture/points/local.md). It identifies one normal close and reopen. The [Facet on the offline promise](offline-notes/trees/product/facets/local-limit.md) explains how far that evidence supports the product requirement. |

## Rewrite one Point

An illustrative first draft headed **Sync status** opens with “Writers can
keep track of their work as their connection changes.” It gives someone
reviewing a status message no way to decide whether a particular receipt
justifies the wording. A replacement for the same Point, `delivery-promise`,
could read as follows.

> **“Sent for sync” requires a server receipt for the same revision**
>
> The brief selects **Saved on this device** after local persistence. The
> interface may switch to **Sent for sync** when the server acknowledges
> that revision. A receipt establishes server acceptance. Whether a second
> device has downloaded the note is a separate question.
>
> Keep unsaved work, pending delivery and failed delivery visible. The brief
> leaves the wording for failures and conflicting revisions open. No user
> test has established how writers understand the selected labels.

“The brief selects” identifies a wording decision. Changing it to “the app
displays” would claim the behavior has been implemented. The same distinction
matters in the restart observation. “Notes survive interruptions” extends the
claim to crashes and power loss. “The note reopened on the same device after
one normal close” reports what the trial examined.

The [delivery Facet](offline-notes/trees/product/facets/delivery.md) belongs
on this decision. It identifies which wording must be reviewed if the meaning
of a receipt changes. The [receipt rule](offline-notes/trees/architecture/points/sync.md)
owns retry and acknowledgement behavior.

## Follow a reader’s question

With the Atlas CLI installed, run these commands from the directory containing
`examples/offline-notes/` in the source checkout or installed package.

```sh
printf '%s\n' '{"query":"Can another device read a note marked Sent for sync?","limit":5}' |
  atlas --root examples/offline-notes search -
atlas --root examples/offline-notes inspect point delivery-promise
atlas --root examples/offline-notes inspect facet product delivery-dependency
```

On the included files, the search returns `delivery-promise` among its five
results. The Point's `record.type` is `decision` and its `record.status` is
`selected`. The Facet names `sync-policy` in `record.targets`. In the Portal,
open the wording Point directly from search. Its first paragraph should let
the reader identify which revision needs a receipt. Follow the Facet to the
receipt rule to answer the second-device question. A reader who infers that a
second copy exists has found a wording or navigation problem worth inspecting.

## Revise the evidence without broadening the promise

Suppose a later fictional trial forcibly closes the app *after* the save
indication and reopens the note on the same device. Record that run as a
separate dated observation with its conditions and source. Reread the
[offline-work Point](offline-notes/trees/product/points/offline.md) and its
Facet. A statement that only normal reopening has been examined would now
omit evidence. The earlier trial still reports one normal restart. The new
run would supply no observation of an interrupted write, loss of power, a
server receipt or delivery to a second device. The selected wording and
receipt rule continue to rest on the brief.
