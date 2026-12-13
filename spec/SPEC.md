# Atlas

An Atlas is a maintained explanation of a project. It organizes project
knowledge into a hierarchy of claims and their explanations. People and
agents can follow a conclusion down to its supporting details, trace a
detail back to the claims it qualifies and check the evidence at its
source. Documents, data and code keep their own authority and can be
used independently.

This document owns meaning. [Format](spec/FORMAT.md) owns encoding,
[Operations](spec/OPERATIONS.md) owns reading and changing behavior, and the
[project workflow](spec/PROJECT.md) owns discovery and local setup. Uppercase
MUST, MUST NOT, SHOULD and MAY express normative requirements.

## Atlas and Tree

Within an Atlas, Tree IDs are unique among Trees, Point IDs among Points, Facet
IDs within their Tree and Check IDs among Checks. A Tree owns an
account: one declared subject seen from one declared perspective. Its scope
says what belongs in it and guides placement. A Tree MAY follow a product, a
discipline or a question the project keeps answering.

Each Tree has exactly one Base Point. The Base is an ordinary Point. Its claim
is the account's top claim and its explanation says what the account
establishes as a whole. It MAY stand alone while its account develops. Tree
metadata records identity and scope. The Base explains what a reader can
conclude within that scope and why.

## Point

A Point is one claim and its explanation: project knowledge that is meaningful
on its own and can be referred to. Its title states the claim and its body
explains it. The title SHOULD be a sentence a reader could check or dispute,
so that the titles down a path read as an argument. A Point MUST have exactly
one owning Tree and one place in it. Its ID remains stable through revision
and path changes.

A development is a Point that supports, qualifies or details the Point
above it. It warrants a separate place when a reader needs to refer to it,
assess it or revise it independently. A necessary condition belongs with
the claim it limits even when a development explains the condition in
detail. Placement provides context. The sources and the argument in the
explanation support the claim.

A reader can enter at any Point. Each Point explains its claim in its own
right. A higher Point says what its developments establish together. Its
claim MUST stay within what they and its sources support. A Point can
explain why the evidence leaves a question open.

Knowledge that needs independent reference has one owning Point. Other
records can state what follows for their own claims and refer to the owner
for the full explanation. Links leave ownership and placement unchanged.

Every Point MUST keep the scope and uncertainty that limit its claim. A
statement that goes beyond its sources MUST identify the account's own
interpretation where the statement appears.

## Facet

A Facet attaches to a Point and reads that Point's claim through another Tree.
It names that Tree, the Points there that bear on the claim, and what follows
from them, such as a dependency, a qualification, a consequence or a tension.
A Facet earns its place when the other account holds something that changes
how the host claim should be read. The host's explanation retains any
condition essential to its own claim. A link suffices when a reader only
needs a reference.

The host account owns this reading. A Facet MUST NOT redefine its targets or
imply their author's endorsement. It transfers no ownership and creates no
second placement. Reverse and transitive consequences are not inferred.
Facets are optional. Material outside the Atlas can support the reading
through source references.

## Sources and Types

A source reference identifies material an explanation rests on or points to.
It preserves the available role, revision and locator. A reference MAY carry a
stamp: the hash of the cited material as it stood when the explanation was
last checked against it. A stamp that no longer matches shows that the
material changed. That is a reason to read the explanation again; it does not
establish that the explanation is false, and a matching stamp does not
establish that it is true.

A reference establishes neither truth nor permission to retrieve the material.
Missing or inaccessible sources MUST remain visible as limits and MUST NOT be
presented as inspected evidence. Indexes derived from links and references
provide navigation and review cues; they MUST NOT be read as authored
dependency, support or endorsement.

Point Types are optional interpretation contracts. The supported Types are
`decision` and `observation`. A decision records its standing: `open` (not
yet decided), `proposed` (put forward, not chosen), `selected` (chosen),
`rejected` (considered and not chosen) or `superseded` (replaced by a later
decision); selection does not establish implementation. An observation records when something was
observed and its source; it does not establish continuing validity. Untyped
Points remain valid.

## Style and Checks

Several ways of organizing an account satisfy this specification. An Atlas
states its own in its Style: which accounts it keeps and what each owns, how
much of the argument it carries apart from its sources, and its own writing
conventions. An Atlas MUST have exactly one Style, kept with it as authored
content. Authors MUST read and apply it when placing, developing and reviewing
knowledge. A Style MUST NOT relax anything in this specification.

Changing the Style is the owner's decision. It MUST be made as a visible
change of its own, with its consequences for the existing accounts reviewed,
and MUST NOT happen as a side effect of other work. A change to a curated
definition elsewhere MUST NOT alter an Atlas's own Style. The
[curated catalogue](../styles/README.md) offers starting definitions.

A Check states a requirement that changes to this Atlas must meet, how to
verify it and what failure means. Checks are optional. A `required` Check
must pass, by the reviewer's report, before whoever authorizes a change
applies it; an `advisory` one informs that decision without deciding it. A reviewer verifies a
Check and reports the outcome with its evidence; Atlas establishes only that
the Check is well formed. The [shipped Checks](../checks/README.md)
offer review requirements a project may adopt.

## Reading

From the Base, a reader can follow the titles down a branch to the
detail a task needs. A reader who enters at that detail can recover the
same path. Route returns the claims above the selection, the selected
explanation, its developments, the Facets that bear on it, its sources
and its uncertainty. Search proposes matches. Identity and relevance
require comparison of meaning. A missing match or a missing authored
connection does not establish absence. A compact result that stands in for an
explanation MAY reduce repeated reading, but MUST preserve identity, standing,
uncertainty and a path to the complete explanation. A list of results MUST
show each result's standing and say when results were left out, and
continuation boundaries MUST remain explicit.

A presentation of an Atlas MUST keep the account that owns each explanation
visible, MUST distinguish a Facet's reading from its targets' own claims, and
MUST NOT execute authored content.

## Keeping an Atlas true

An Atlas describes a project and imposes no requirements on it. The project
can change without invalidating any Atlas file. A test can establish what
the project does while an explanation of it goes stale.

A change is prepared whole, validated whole and applied whole. A candidate
that fails validation MUST NOT be applied. Absorb reconciles incoming material
with the identity, ownership and meaning the Atlas already holds: it updates
the owning explanation, adds a development, adds a Facet or a reference,
records a conflict, or leaves the material out. Those judgments are the
author's and MUST be stated with the change. A removal names what goes
and where its meaning now lives.

The author MUST reread the Points above a changed Point and MUST NOT
rewrite them merely because a detail changed. A revised finding can change
a Facet's conclusion even when its host and targets stay in place.
Follow that consequence to the host and check whether its claim, scope
or uncertainty also needs revision.

Structural validity, agreement with the sources and usefulness to a reader are
distinct claims with distinct evidence. Validation establishes the first.
The second is established by reading statements against the material they
cite, and the third by readers who have only the Atlas. An author's own
reading of their change establishes neither, and a consumer MUST NOT present
one of these claims as another.

## Authority

Atlas records, source references and Checks grant no file, network,
credential, execution or publication authority. Consumers act only within
caller-supplied permissions.
