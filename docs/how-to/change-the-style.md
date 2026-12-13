# Change the Style

Use this guide to change what each Tree covers, how much it explains or
which writing conventions authors follow.

The [owner decides](../../spec/SPEC.md#style-and-checks) whether to
change the [Style](../explanation/styles.md). This example changes an Atlas
from Field guide to Technical reference.

## Choose the new Style

Read the Atlas's own `style.md`, including any local conventions. Replace
`ATLAS` with the Atlas's directory. From a
[source checkout](install.md#from-the-source-checkout), run `pnpm atlas`
from the repository root wherever you see `atlas`.

```sh
atlas --root ATLAS inspect style
```

```text
    "title": "Field guide",
```

Compare the [two starting Styles](../../examples/styles.md) and read the
definition you want to use.

```sh
atlas styles
atlas styles show technical-reference
```

For [Field guide](../../styles/field-guide.md), use `field-guide`
in place of `technical-reference`. You can also supply a
[complete Style](../../spec/spec/FORMAT.md#style) of your own.

Review the consequences with the owner before applying a change. For
Technical reference, open a Point about an operation directly. Identify
any prerequisites, results or refusals a reader would have to find
elsewhere. The [worked reference](../../examples/technical-reference.md)
shows how to make a rule usable on its own.

## Prepare it as a change of its own

Save any unfinished edits outside `.atlas-candidate/` first. The
[`candidate` command](../reference/cli.md#candidate) replaces that folder.

```sh
atlas --root ATLAS candidate
```

For a custom Style, edit `ATLAS/.atlas-candidate/style.md` or copy your
own file there. To start from Technical reference, use this command.

```sh
atlas styles show technical-reference > ATLAS/.atlas-candidate/style.md
```

Keep any local conventions you still need in the proposed Style.
Leave the other records unchanged and validate the candidate.

```sh
atlas --root ATLAS validate --from .atlas-candidate
```

Check that `status` is `ready` and only `style.md` appears under `changes`.

```text
  "changes": [
    {
      "path": "style.md",
      "action": "write"
    }
  ],
```

If you see `STYLE_CHANGE_ALONE`, set the other edits aside and validate
again. A change to a valid Style must stand alone. A missing or invalid
`style.md` [can be repaired alongside other records](../reference/changes.md#the-style-changes-alone).

Prepare the draft with your reason.

```sh
atlas --root ATLAS prepare --from .atlas-candidate --reason "Adopt Technical reference so readers can check prerequisites and refusals at each operation."
```

If you prepare a draft with `STYLE_CHANGE_ALONE`, `prepare` saves it
as invalid and exits with 1. The Portal marks it invalid and `apply`
refuses it with `INVALID_CANDIDATE`. Use
`atlas --root ATLAS drafts delete ID --revision REV` to discard that
draft, then prepare the changes separately.

[Read the draft in the Portal](ask-for-a-change.md#read-the-proposed-change).
Under “How this Atlas is written”, open the Style's title and compare
the proposed text with “Before”. Once the owner authorizes the reviewed
revision and all applicable required Checks pass, apply it with the
draft's ID and revision.

```sh
atlas --root ATLAS apply ID --revision REV
```

```text
  "status": "complete",
```

## Bring the Atlas into line

Run `atlas --root ATLAS inspect style` again. Check the title and body,
including the local conventions you kept.

Applying the Style leaves the Trees, Points and Facets untouched.
[Ask your agent](ask-for-a-change.md) to review each Tree against the
new Style and propose any edits in separate drafts. For Technical
reference, reopen each revised operation directly and check that the
reader can tell when to proceed and what result to inspect.
