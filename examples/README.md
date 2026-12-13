# Examples

[Offline Notes](#offline-notes) follows a promise about saved work to
the limits of a single trial. [Eastbank Library](#eastbank-library)
brings several records together to establish which dates a manager
can announce. Both projects and all their evidence are fictional.

## Open the example

In a source checkout with dependencies installed, run one of these commands.

```sh
pnpm atlas open examples/offline-notes
pnpm atlas open examples/library-hours
```

For a global installation, open the example in the package.

```sh
atlas open "$(npm root --global)/@methodologies/atlas/examples/offline-notes"
```

For a project-local installation, use
`npx atlas open node_modules/@methodologies/atlas/examples/offline-notes`.
Substitute `library-hours` for `offline-notes` to open Eastbank. The Portal
opens in your browser. Stop the server with `Ctrl+C`.

## Offline Notes

The team wants writers to keep working without a connection. It has
selected separate labels for a local save and for server acceptance.
The only trial took place entirely offline.

### Follow the answer

1. In **Product experience**, open [Writers need to keep working when
   the connection drops](offline-notes/trees/product/points/purpose.md).
   Follow the link to [A saved note should reopen offline after a normal
   close](offline-notes/trees/product/points/offline.md).
2. Under **Facets seen from Storage and delivery**, open [The offline
   promise rests on one normal restart](offline-notes/trees/product/facets/local-limit.md).
   This is Product’s interpretation of a result that Storage and delivery
   owns.
3. In that panel’s margin, follow the [Observation](offline-notes/trees/architecture/points/local.md).
   Open **2 sources**. The first cites the [whole trial](offline-notes/sources/trial.md),
   including the date in its heading. The second leads directly to
   [Limits](offline-notes/sources/trial.md#limits), including the forced
   close the trial never tested.
4. Press `/` and search for `receipt`. Open [A receipt confirms server
   acceptance of one revision](offline-notes/trees/architecture/points/sync.md).
   **Decision · selected** tells you the team chose this rule. Its
   implementation still needs evidence.
5. Under **Referred to by**, open [The delivery wording depends on the
   receipt rule](offline-notes/trees/product/facets/delivery.md).
   Follow it to the [wording decision](offline-notes/trees/product/points/promise.md).
   A receipt for yesterday’s edit says nothing about today’s.

## Eastbank Library

The board selected four trial evenings. On 18 June, the manager has
enough evidence to announce just one.

1. In **Evening hours**, open [As of 18 June 2026, Eastbank can announce
   only 1 July](library-hours/trees/programme/points/visitors.md). Read
   the [board’s rule](library-hours/sources/minutes.md#announcements).
   It requires written confirmation of the room and two trained staff
   for the entire evening.
2. Follow the link to the [coverage table](library-hours/trees/operations/points/coverage.md).
   Compare the [staffing record](library-hours/sources/staff.md) and
   [room confirmation](library-hours/sources/room.md). On 8 July, a second
   person starting at 18:30 would still leave half an hour uncovered.
   On 15 July, staffing is sufficient but a class has the room from 19:00.
3. Open the [Facet on announcements](library-hours/trees/programme/facets/notice.md).
   It explains the consequence for a notice that may already be in print.
   A change to either confirmation requires another look at that date.
4. Read the [survey finding](library-hours/trees/programme/points/preference.md)
   beside the [draft notice](library-hours/sources/notice.md). The 75%
   figure describes the 80 visitors who answered one question. It gives
   no estimate of attendance or of preference among all residents.

To work through a change in staffing, [absorb the coordinator’s amendment](../docs/how-to/absorb-material.md).

## Try a change on your own copy

Copy Offline Notes from the source checkout. In the copy, change only
the date in the first line of `sources/trial.md` from `2026-09-20` to
`2026-09-21`. For this exercise, treat the new date as a correction.

```sh
cp -R examples/offline-notes my-notes
```

After editing the date, run the following commands.

```sh
pnpm atlas --root my-notes stale --full
pnpm atlas --root my-notes candidate
```

The Observation’s whole-file reference now reads `changed`. Its separate
reference to **Limits** stays `current`, as does the Facet’s reference to
that section. Read both explanations. Only the Observation needs a new date.

In `my-notes/.atlas-candidate/trees/architecture/points/local.md`,
correct both `observedAt` and the date in the prose. Leave the trial’s
conditions and findings intact. Validate the copy and check that
`ignored` is empty before preparing the draft.

```sh
pnpm atlas --root my-notes validate --from .atlas-candidate
pnpm atlas --root my-notes prepare --from .atlas-candidate --reason "Correct the trial date in the observation and its explanation."
pnpm atlas open my-notes
```

Under **Proposed changes**, review the new date in both places and the
records that rely on the trial. The draft page gives the command to apply
that revision. Use `pnpm atlas` in place of `atlas` in the checkout.
Then [stamp the evidence you checked](../docs/how-to/keep-it-true.md#stamp-what-was-read)
with `pnpm atlas --root my-notes stamp --point local-persistence`. Review and
apply that draft as well. A final `pnpm atlas --root my-notes stale` should
show 13 current references.

## Choose a Style

[Offline Notes](offline-notes/style.md) and [Eastbank Library](library-hours/style.md)
both use Field guide. One follows an edit from a device to the server.
The other combines room bookings and staffing into a decision about
which evenings to announce.

[One receipt, two ways into the project](styles.md) compares Field guide
and Technical reference on the same material. The [worked reference](technical-reference.md)
shows how to write a rule for someone arriving directly at an operation.
