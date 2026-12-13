---
{"id":"storage-purpose","sources":[{"uri":"sources/brief.md","title":"Fictional product brief","role":"evidence","sha256":"389cbeb5b4242ba74879c49cc0735511e8e5cf862567c12f31ae08e6232a08dc"}],"uncertainty":"How storage fails, how conflicting revisions are resolved and how a receipt is validated are not yet explained or verified."}
---
# Saving on the device and delivery to the server are separate outcomes

The [brief](../../../sources/brief.md) calls for saving to work offline.
Delivery can wait for a connection. The evidence for the two parts of
that design differs.

In [one normal restart](local.md), saved text reappeared on the same
device while it was offline. Recovery after an unexpected exit remains
open. The [receipt rule](sync.md) specifies how to recognize server
acceptance of an edit. No trial here exercises that rule or checks a
second device.

[Product experience](../../product/points/purpose.md) uses this
distinction to explain what a local save lets a writer rely on.
