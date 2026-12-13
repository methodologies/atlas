# Atlas

Atlas is where agents pool what they learn about a project.

Agents working on different tasks often uncover parts of the same
explanation. The evidence may be scattered across the project’s files.
The connections may exist only in the conversations you had with each
agent.

An Atlas brings those findings together in a hierarchy of explanations.
An agent consults the Atlas to get oriented, builds on what others have
established and contributes what it learns along the way.

## Getting oriented

A good overview gives you enough to act or enough to know where to
look next. An Atlas is written that way at every level.

A **Tree** opens with an explanation of its subject as a whole.
Follow a branch down and each **Point** develops one part of that
explanation. The titles themselves state the claims, so you can
follow the argument and decide where to read in depth.

The path works in both directions. Ask an agent to **consult the Atlas**
about a detail. Even when it starts with a search result, Atlas can
return the whole path to that Point. The agent sees why the detail
matters, which conclusions depend on it and where to check the evidence.

Sometimes a finding in one part of a project changes what you can say
about another. A **Facet** explains that consequence where a reader
needs it. The finding itself has one home.

## Absorbing new material

The same structure that helps an agent find an explanation gives it a
place to put what it learns. Once you’ve [connected your agent](docs/how-to/connect-an-agent.md),
you can tell it **“Absorb what we learned into the Atlas.”**

The agent can draw on the current session, a report or a set of notes.
It uses the Atlas’s **Style** and the existing Trees to decide where
each finding belongs. In a [single draft](docs/how-to/absorb-material.md),
it revises existing Points, adds new ones where needed and cites the
evidence. It follows the path back up and across Trees to check which
conclusions still hold. Conflicting findings can stand together with
an explanation of what remains open.

You read the proposed changes in the [Portal](docs/how-to/read-an-atlas.md)
and decide whether to apply them.

The next agent can find what you learned by looking up the part of the
project it’s working on, even if it never sees the original conversation.

## Keeping an Atlas

An Atlas lives in plain files alongside your project. Every Point has
an address you can share with a colleague or an agent. You can also
[publish selected Trees](docs/how-to/publish.md) as static pages.

As the project changes, the explanations need review. You can stamp the
local files or sections you checked and run `atlas --root PATH stale`
to see which have changed. You and your agent decide what those changes
mean for the Atlas.

## Install

With Node.js 22.23.2 or later, install Atlas and open one of the two
projects included in the package.

```sh
npm install --global --ignore-scripts @methodologies/atlas
atlas open "$(npm root --global)/@methodologies/atlas/examples/library-hours"
```

In [Eastbank Library](examples/README.md#eastbank-library), follow the
announcement back to the room bookings and staff schedules that make
one evening possible.

Stop the Portal with `Ctrl+C`. Run `atlas open /path/to/project` to
open your own project. [Installation options](docs/how-to/install.md)
include project-local installs, tarballs and runtime bundles.

## Start from this checkout

Use Node.js 22.23.2 or later and pnpm 11.9.0.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm atlas open examples/offline-notes
```

In [Offline Notes](examples/README.md#offline-notes), follow a promise
about saved work to the trial that tested it. Stop the Portal with
`Ctrl+C`. For Eastbank Library, run `pnpm atlas open examples/library-hours`.
Then [give your agent a staffing change](docs/how-to/absorb-material.md)
and see how a single shift affects the announcement.

Use `pnpm atlas` wherever a guide shows `atlas`. pnpm runs it from the
repository root, so give paths from there or in full.

## Documentation

[Start an Atlas](docs/how-to/start-an-atlas.md), [connect your
agent](docs/how-to/connect-an-agent.md) and [review its first
change](docs/how-to/ask-for-a-change.md). The [documentation](docs/README.md)
also explains [how the model works](docs/explanation/trees-points-facets.md)
and [how to review an Atlas when the project changes](docs/how-to/keep-it-true.md).

The [command reference](docs/reference/cli.md), [MCP tools](docs/reference/mcp.md)
and [Portal reference](docs/reference/portal.md) describe the interfaces.
The [specification](spec/SPEC.md) defines Atlas. [Working with
Atlas](spec/OPERATING.md) guides agents that read and maintain one.

## Repository

This source tree is version 1.3.0.

| Path | Holds |
| --- | --- |
| [`spec/`](spec/SPEC.md) | The specification (meaning, file format, operations, project workflow) and [Working with Atlas](spec/OPERATING.md), the guide every agent is handed |
| [`library/`](library/README.md) | The Library: reading, validation, search, Route, the change path, stamps and the stale report |
| [`apps/cli/`](apps/cli/README.md) | The `atlas` command |
| [`apps/agent/`](apps/agent/README.md) | The MCP server |
| [`apps/portal/`](apps/portal/README.md) | The Portal: the reader's pages, served on this machine or exported |
| `apps/installer/` | The installer shipped in runtime bundles |
| [`styles/`](styles/README.md) | Field guide and Technical reference, the two starting Styles |
| [`checks/`](checks/README.md) | The shipped Checks |
| [`docs/`](docs/README.md) | How-to guides, explanation and reference |
| [`examples/`](examples/README.md) | Offline Notes, Eastbank Library, a Style comparison and a worked technical reference |
| [`tests/`](tests/README.md) | Test support and the independent reader |

## Licence and policies

Original material is available under [CC0 1.0 Universal or 0BSD](LICENSE), at
your option. [Third-party material](THIRD_PARTY.md) keeps its own terms. The
[feedback and submission policy](CONTRIBUTING.md) says how to send questions, and
[Security](SECURITY.md) gives the processing boundaries and how to report a
problem.
