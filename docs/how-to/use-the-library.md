# Use the Library from code

Use this guide when you build a tool on Atlas.

The CLI, the MCP server and the Portal share the
[Library's operations](../../library/README.md). Here `prepare.mjs` finds
a Point in Offline Notes and saves a draft. Run `apply.mjs` only after the
owner reads and authorizes that exact revision.

## Install it

In your project's folder:

```sh
npm install --save-exact --ignore-scripts @methodologies/atlas
```

The Library is the package's main entry, `@methodologies/atlas`, and its types come
with it. It is an ES module, so import it from a `.mjs` file or from a package
whose `type` is `module`. It needs Node.js 22.23.2 or later. The other ways to
install the package are in [Install Atlas](install.md).

## Open an Atlas

Make a disposable copy of [Offline Notes](../../examples/README.md#offline-notes).
Run the commands in the same shell from your project's folder.

```sh
notes=$(mktemp -d) &&
  cp -R node_modules/@methodologies/atlas/examples/offline-notes/. "$notes"
```

Start `prepare.mjs` with this block. `openAtlas` reads the whole Atlas and
returns a view with its records, `status`, `identity` and `diagnostics`.
It writes nothing.

```js
import { openAtlas, route, prepareChange, saveDraft } from '@methodologies/atlas';

const root = process.argv[2];
const view = await openAtlas(root);
if (view.status !== 'ready' || view.atlas.id !== 'offline-notes') {
  throw new Error('Expected a valid copy of Offline Notes.');
}
```

The Library reads sources only within the directories you grant, the Atlas's
folder by default. Drafts and recovery journals go to your user state
directory, or to the absolute directory `ATLAS_STATE_HOME` names
([Private state](../reference/configuration.md#private-state)).

## Find and read

Append this block. In `discover` mode, `route` finds several matches.
Choose [“Sent for sync” requires a receipt for the same revision](../../examples/offline-notes/trees/product/points/promise.md)
by ID and read it with its exact `selector`.

```js
const found = route(view, {
  query: 'delivery wording', kinds: ['point'], mode: 'discover',
});
const match = found.selected.find(({ point }) => point.id === 'delivery-promise');
if (!match) throw new Error('The wording decision was not found.');
const reading = route(view, match.point.selector);
const point = reading.selected[0].point;
```

The reading holds the Point's explanation and sources, the Points above it, its
developments and the Facets that bear on it. Its modes and levels are in
[Reading](../reference/reading.md#route).

## Prepare and apply a change

Finish `prepare.mjs` by using the [brief's receipt rule](../../examples/offline-notes/sources/brief.md#save-and-delivery-states)
to explain a late receipt. Give `prepareChange` the complete revised file
and a reason. It validates the proposed Atlas and returns a plan.

```js
const file = view.files.find(entry => entry.path === point.path);
const content = file.content.replace(
  /Reusing the old receipt would make a newer edit look\s+delivered\./,
  'If the receipt for revision 7 arrives after the\n' +
  'writer saves revision 8, it confirms only revision 7. Revision 8\n' +
  'needs its own receipt for **Sent for sync**.'
);
const plan = prepareChange(view, {
  reason: 'Show why a late receipt cannot confirm a newer edit.',
  changes: [{ path: point.path, content }],
});
if (plan.status !== 'ready') throw new Error(plan.status);
const draft = await saveDraft(root, { plan });
console.log(draft.id);
```

Run the script to save the plan as a draft. Use the ID it prints to open
the [full review](../reference/changes.md#the-full-review). The copy still
holds the original wording.

```sh
id=$(node prepare.mjs "$notes") &&
  npx atlas --root "$notes" review "$id" --full | less
```

Have the owner read the reason, both versions of `delivery-promise` in
`effects.changedPoints` and the related records in `effects.review`. Check
that the receipt for revision 7 cannot justify “Sent for sync” for revision 8.
Keep `draft.revision` and `draft.candidate` from the top of that review.
Press `q` to exit.

Put this separate program in `apply.mjs`.

```js
import { applyDraft } from '@methodologies/atlas';

const [root, id, expectedRevision] = process.argv.slice(2);
const applied = await applyDraft(root, id, { expectedRevision });
console.log(applied.status, applied.draft);
```

Run this line once the owner authorizes that exact revision and every
applicable [required Check](../explanation/keeping-it-true.md#checks)
has passed against the candidate.
Paste the reviewed `draft.revision` without quotes and press Return.

```sh
read -r revision && node apply.mjs "$notes" "$id" "$revision"
```

Expect `complete removed`. Check the changed paragraph. Validation should
report `"status": "ready"` and an `identity` matching `draft.candidate`
from the review.

```sh
cat "$notes/trees/product/points/promise.md"
npx atlas --root "$notes" validate
```

If someone saves a new revision under the same ID, `applyDraft` refuses
the old one with `STALE_DRAFT`. The new revision needs its own review
and authorization.
[How changes land](../explanation/how-changes-land.md) explains why.
[Changes](../reference/changes.md#apply) covers the other outcomes.
