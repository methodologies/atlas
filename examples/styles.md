# One receipt, two ways into the project

The fictional [Offline Notes brief](offline-notes/sources/brief.md#save-and-delivery-states)
allows **Sent for sync** when the server acknowledges the same revision.
A writer can change the note again before that receipt arrives.

A [Field guide](../styles/field-guide.md) explains why a local
save and delivery need separate descriptions. A [Technical reference](../styles/technical-reference.md)
helps someone decide which label to show when a receipt arrives. Both
draw on the same evidence.

## Field guide

In the [included Atlas](offline-notes/style.md), follow the branch from
the writer's need to keep working offline to the words the product can
defend.

```text
Product experience
└─ Writers need to keep working when the connection drops
   └─ A saved note should reopen offline after a normal close
      └─ “Sent for sync” requires a receipt for the same revision
```

The [wording decision](offline-notes/trees/product/points/promise.md)
explains why a local save can coexist with an unsent edit. Its
[Facet](offline-notes/trees/product/facets/delivery.md) connects that
promise to the [receipt rule](offline-notes/trees/architecture/points/sync.md)
in Storage and delivery. Someone who starts at the rule can follow the
connection back to the words a writer sees.

Eastbank Library uses the [same starting Style](library-hours/style.md).
There a manager needs one conclusion from the room and staffing records.
The [coverage assessment](library-hours/trees/operations/points/coverage.md)
checks each evening. The [visitor guidance](library-hours/trees/programme/points/visitors.md)
puts the conclusion where the manager drafts the announcement.

## Technical reference

A developer working on a receipt handler could open this entry directly.

> **A receipt covers only the revision it names**
>
> Compare the revision in the receipt with the current edit. If they
> match, the interface may show **Sent for sync**. If the writer has
> edited the note again, keep the newer edit's delivery state visible.
> A receipt for revision 7 cannot confirm revision 8.
>
> The receipt establishes server acceptance. It leaves delivery to
> another device unverified.

The rule and the case that changes the action fit on the same page.
The [worked reference](technical-reference.md) traces the decision through
the interface wording, protocol and limits of the recorded trial.

## Place claims across source boundaries

A brief can supply both the wording decision and the protocol rule.
The trial report supports a different claim. It records [one offline
reopening](offline-notes/sources/trial.md#conditions-and-result) on the same
device after a normal close. A source can support several Points. Its
presence in a Tree gives that Tree no claim over everything in the file.

## Rehearse a reading and an update

Give a reader a note saved locally at revision 8 and a receipt for
revision 7. Ask them to decide which status is justified and identify
the evidence. Change only the receipt to revision 8. A reader who can
find the rule should be able to explain why the label may now change
and why the second device remains an open question.

Now suppose a separate trial finds that the note disappears after a
forced exit. Keep the dated normal-restart observation. In the Field
guide, follow the new result through the offline promise, its Facet and
the Base. In the Technical reference, check the recovery instructions
for anyone who tries to reopen after a forced exit. In both, leave the
receipt rule alone unless the evidence bears on server acceptance.

Record separately where the reader looked, what they concluded and
which passages needed revision. A coherent outline alone cannot tell
you which account helps a reader more.
