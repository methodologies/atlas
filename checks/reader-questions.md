---
{"id":"reader-questions","status":"active","level":"required"}
---
# Readers with only the Atlas can answer its questions

## Requirement

The project keeps a list of the questions the Atlas is kept to answer, each
with the Points expected to answer it. A reader who has only the Atlas can
find those Points and answer each question correctly, with the conditions
that limit the answer.

## Verification

Write the question in a reader's words before searching. Keep the expected
Points and decisive conditions out of the reader's brief. For a draft,
open a reading session on a copy of the proposed records. Confirm its
identity matches `draft.candidate` from `review`. Refreshing the live
Atlas still reads the existing records. Search the proposed Atlas for
each question and confirm an expected Point is among the first five
results.

Give the affected questions to readers who did not write the change. Give
them only the Atlas through the Portal or the reading operations. Ask them
to explain what follows, why and where the conclusion stops, naming the
Points they used. Where a condition changes the answer, try a second case
that changes just that condition. Check the answers against the expected
Points and the sources. Score finding the Point separately from using it.
Record every question a reader could not answer, answered wrongly, or answered
without a condition that limits it, and what was changed in response. Add a
question to the list when a reader asks one the list lacks.

## Failure

Report `fail` when an expected Point is not found, or a reader's answer is
wrong, incomplete in a way that would change what they do, or drawn from
outside the Atlas. Report `unable` when there is no list of questions or no
reader other than the author, or when the proposed records cannot be
identified.

## Exceptions

A change that alters no title and no statement, such as a repaired link or a
new stamp, needs only the search step for the Points it touches.
