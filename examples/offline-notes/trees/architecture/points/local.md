---
{"id":"local-persistence","type":"observation","observedAt":"2026-09-20","sources":[{"uri":"sources/trial.md","title":"Fictional normal-restart trial","role":"evidence","locator":"Date and conditions","sha256":"8b3959fc66d1169d4166310f38a0ddbbec8a9fe5bdcb4fe9b0c90b914778a4ca"},{"uri":"sources/trial.md#limits","title":"Fictional normal-restart trial","role":"evidence","sha256":"145813f0994f8119d31fdac0fe123b7a18cbc5aa1318299b17b091de97a9bd96"}],"uncertainty":"One fictional run on one device. Durability after a crash, a forced close or power loss needs its own evidence."}
---
# One trial reopened an offline note after a normal restart

On 20 September 2026 a writer in a fictional trial created a note
offline, waited for the local save indication, closed the app normally
and reopened it on the same device without a connection. The note's text
was there. The [trial record](../../../sources/trial.md#conditions-and-result) gives these
conditions.

The result supports the normal-restart part of [saving on the
device](purpose.md), under exactly those conditions. The trial [did not
test](../../../sources/trial.md#limits) an interrupted write, a forced close,
lost storage or lost power, and it never reconnected, so it says nothing about
delivery. [The receipt rule](sync.md) needs evidence of its own.

Product reads this observation as a [limit on its offline
promise](../../product/facets/local-limit.md). That Facet owns the consequence
for the product; this Point keeps the observation and its limits.
