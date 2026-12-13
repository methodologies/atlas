# Start an Atlas

Use this guide when a project has no Atlas yet.

You choose where the Atlas lives and how it is written. Atlas saves a
draft and writes the records only when you apply it. Here
`PROJECT` is your project's directory. From a source checkout the command is
`pnpm atlas`, run from the repository root
([Install Atlas](install.md#from-the-source-checkout)).

## Decide where it lives

An Atlas is a folder of plain files. Keep it in a folder of its own in the
project, such as `atlas/`:

```sh
mkdir PROJECT/atlas
```

From here on `ATLAS` stands for that folder, `PROJECT/atlas`.

Once the folder holds an Atlas, `atlas open PROJECT` finds it by searching the
project. The search skips hidden folders and folders such as `node_modules`,
`dist` and `tmp` ([Discovery](../reference/configuration.md#discovery)). To
name the folder instead, write `atlas.workspace.json` at the project's root:

```json
{ "format": 1, "atlasPath": "atlas" }
```

`atlas locate PROJECT` says which folder the project selects, and how:

```text
  "source": "workspace",
```

`"atlasPath": "."` makes the project's folder itself the Atlas. The file's
rules are in [The workspace file](../reference/configuration.md#the-workspace-file),
and the order in which a project selects its Atlas in the
[project workflow](../../spec/spec/PROJECT.md).

## Choose a Style

Choose the [Style](../explanation/styles.md) your agent will follow.
There is no default. The [catalogue](../../styles/README.md)
offers two starting points.

- **Field guide** collects findings into a hierarchy of explanations so
  the next person or agent can see what they establish together.
- **Technical reference** helps readers who look up a rule or operation
  and need its prerequisites, expected result and reasons for refusal.

List the IDs and read the definitions. The [worked comparison](../../examples/styles.md)
uses the same material for both.

```sh
atlas styles
atlas styles show field-guide
atlas styles show technical-reference
```

`atlas styles show ID` prints the exact Markdown for `style.md`. You can also
supply your own complete file with one H1 title, a body and no header.

## Prepare it

Choose the Atlas's ID and title. For [`--style`](../reference/cli.md#init),
give `field-guide`, `technical-reference` or a file path such as
`./my-style.md`. This example uses Field guide.

```sh
atlas --root ATLAS init --id notes-app --title "Notes app" --style field-guide
```

This saves a draft for `atlas.json` and `style.md` and leaves `ATLAS`
untouched. Use the draft's `id` and `revision` as `ID` and `REV` below.

```text
  "id": "fbb6f0c5-40f7-4345-bd52-77188ecfecd9",
  "revision": "094ff0a8fae0ce31233f073d2da595ebdb7f623e91a8fa81312d8a349e2fabe9",
```

## Read it and apply it

Open the Portal on the new Atlas, and keep it running (Ctrl+C stops it).
`--root` names its folder, since until the draft is applied the project holds
no Atlas for `atlas open PROJECT` to find:

```sh
atlas --root ATLAS open
```

Until the draft is applied the folder holds no Atlas, so home says "No Atlas
here". Under "Proposed changes" it lists the draft, "Initialize Atlas with its
selected Style", and under it "a new Atlas · prepared" and the moment. With a
workspace file, `atlas open PROJECT` shows the same.

The draft's page says "Ready to apply". Under "What differs", "This Atlas" is
marked new, and "How this Atlas is written" names the Style, whose page shows
its text. Under "To apply" stands the command that applies the draft.
Use `atlas --root ATLAS review ID --full` to inspect the proposed Style
in `effects.changedStyle.after.body` and the revision in `draft.revision`.

Apply it:

```sh
atlas --root ATLAS apply ID --revision REV
```

```text
  "status": "complete",
```

`ATLAS` now holds `atlas.json` and its own `style.md`. The
[`apply` result](../reference/cli.md#apply) says whether the draft was
removed or kept. [How changes land](../explanation/how-changes-land.md)
explains why you apply the revision you read.

Check the Atlas:

```sh
atlas --root ATLAS validate
```

```text
  "status": "ready",
```

`atlas open PROJECT` now shows the Atlas's home, with its title, "Notes app",
and no Trees yet.

## Next

Start with something you had to work out that the next person or agent
will need. [Connect your agent](connect-an-agent.md) and tell it who
will use the explanation and which project files support it.

> Prepare the first Tree from what we learned in this session. Explain
> the conclusion, what supports it and what would change it. Cite the
> passages you checked and leave the draft for my review.

[Read the proposed change](ask-for-a-change.md#read-the-proposed-change)
as someone who missed the conversation. Once the first Tree is in place,
your agent can [absorb new material](absorb-material.md) into it.
