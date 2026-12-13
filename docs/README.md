# Atlas documentation

An Atlas lets people and agents build on what others have already
learned about a project.

- **Picking up the work.** [Read an Atlas](how-to/read-an-atlas.md) from
  the top or start at a detail and follow the claims it supports.
- **Passing it on.** Ask your agent to [absorb what you learned](how-to/absorb-material.md).
  [Review the proposed changes](how-to/ask-for-a-change.md#read-the-proposed-change)
  before you decide what to apply.

Explore [Offline Notes or Eastbank Library](../examples/README.md),
or [start an Atlas for your project](how-to/start-an-atlas.md).
The [specification](../spec/SPEC.md) defines the model and the
rules the interfaces follow.

## How-to guides

| Guide | When |
| --- | --- |
| [Install Atlas](how-to/install.md) | Before you use Atlas |
| [Start an Atlas](how-to/start-an-atlas.md) | A project has no Atlas yet |
| [Connect an agent](how-to/connect-an-agent.md) | An agent should read or keep an Atlas |
| [Read an Atlas](how-to/read-an-atlas.md) | You want to understand a project from its Atlas |
| [Absorb new material](how-to/absorb-material.md) | You have a finding or a source and want the agent to work out where it belongs |
| [Ask your agent for a change](how-to/ask-for-a-change.md) | The Atlas should say something new or different |
| [Keep an Atlas true as the project changes](how-to/keep-it-true.md) | The project's documents or code changed |
| [Check an Atlas with fresh readers](how-to/check-with-fresh-readers.md) | Before you rely on an Atlas, or after a large change |
| [Change the Style](how-to/change-the-style.md) | You want to change what each Tree covers, how much it explains or how it is written |
| [Publish an Atlas](how-to/publish.md) | People outside your machine should read it |
| [Recover an interrupted apply](how-to/recover-an-apply.md) | An apply stopped before it finished |
| [Use the Library from code](how-to/use-the-library.md) | You build a tool on Atlas |

## Explanation

- [What an Atlas is for](explanation/what-an-atlas-is.md): the reader and the
  maintainer, and what an Atlas leaves to the project's own sources.
- [Trees, Points and Facets](explanation/trees-points-facets.md): one claim for
  each Point, every level explaining, one owner for each statement.
- [Styles](explanation/styles.md) explains how Field guide and Technical
  reference serve different readers and why each Atlas keeps its own Style.
- [How changes land](explanation/how-changes-land.md): a copy edited, a change
  prepared whole, read by the owner and applied at one revision.
- [Keeping an Atlas true](explanation/keeping-it-true.md): stamps, the stale
  report, fresh readers and Checks.
- [The Portal](explanation/the-portal.md): one page for each Point, the margin
  as a map, and pages complete without a script.
- [What Atlas may read and write](explanation/access.md): what the launch
  grants, and what nothing in an Atlas can.

## Reference

- [The atlas command](reference/cli.md): every command, its options, its input,
  what it prints and how it exits.
- [The MCP server](reference/mcp.md): the launch, the session and every tool.
- [The Portal](reference/portal.md): its pages and addresses, labels and marks,
  keys, the service and the export folder.
- [Changes](reference/changes.md): the candidate folder, drafts, the review,
  apply, recovery and the refusal codes.
- [Reading](reference/reading.md): inspect, outline, search, Route and
  references.
- [Sources and stamps](reference/sources.md): reading a source, stamping, the
  stale report and moving a file.
- [Configuration](reference/configuration.md): where state lives, environment
  variables, source grants, the workspace file and discovery.

## The rules

Each rule has one owner, and these pages link it:

- [Working with Atlas](../spec/OPERATING.md), the guide every agent is
  handed: reading an Atlas, writing a Point worth reading and keeping an Atlas
  true.
- The specification: [meaning](../spec/SPEC.md), [file
  format](../spec/spec/FORMAT.md),
  [operations](../spec/spec/OPERATIONS.md) and the [project
  workflow](../spec/spec/PROJECT.md).
- The [curated Styles](../styles/README.md), with a [worked
  comparison](../examples/styles.md).
- The [shipped Checks](../checks/README.md).
- [Offline Notes and Eastbank Library](../examples/README.md) trace a
  promise to a trial and an announcement to the records it depends on.
