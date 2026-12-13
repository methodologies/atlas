---
{"id":"sync-policy","type":"decision","status":"selected","sources":[{"uri":"sources/brief.md#save-and-delivery-states","title":"Fictional product brief","role":"evidence","sha256":"1b544f420724bf5d8869236267c1450135fa0f183b780ba77ba81330c5439e9e"},{"uri":"sources/brief.md#what-remains-to-be-established","title":"Fictional product brief","role":"evidence","sha256":"f86c3a8d843ff27ee1d7031ff64d567ea545d97cbfffee8899ec7a8255dc9ab3"}],"uncertainty":"Conflict handling, safe retries and receipt validation have no implementation evidence."}
---
# A receipt confirms server acceptance of one revision

The [selected rule](../../../sources/brief.md#save-and-delivery-states)
calls for retrying pending changes on reconnection. Failed deliveries
must stay visible. The brief leaves open when a failed change gets
another attempt.

Only a receipt for the same revision supports **Sent for sync**. Retrying
a change tells us nothing about whether the server accepted it. Even a
matching receipt leaves open whether another device has fetched it.

The [restart trial](local.md) stayed offline throughout. It could not
exercise this delivery rule. The brief leaves
[receipt validation and conflict handling](../../../sources/brief.md#what-remains-to-be-established)
unverified. Product explains [what writers may be
told](../../product/facets/delivery.md) as each state changes.
