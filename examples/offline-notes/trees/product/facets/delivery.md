---
{"id":"delivery-dependency","on":"delivery-promise","via":"architecture","targets":["sync-policy"],"sources":[{"uri":"sources/brief.md#save-and-delivery-states","title":"Fictional product brief","role":"evidence","sha256":"1b544f420724bf5d8869236267c1450135fa0f183b780ba77ba81330c5439e9e"}]}
---
# The delivery wording depends on the receipt rule

Under [the selected wording](../points/promise.md), the app may say
**Saved on this device** after local persistence. An outstanding delivery
must remain visible. The [receipt rule](../../architecture/points/sync.md)
gives Product its condition for saying **Sent for sync**. The receipt must
cover the edit the writer is looking at.

A receipt for an earlier edit can coexist with a pending delivery for this
one. Neither a local save nor a receipt establishes that another device
has this revision. If the receipt rule changes, review the label and its
meaning together. Both decisions describe intended behavior.
