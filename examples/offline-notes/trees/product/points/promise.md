---
{"id":"delivery-promise","type":"decision","status":"selected","sources":[{"uri":"sources/brief.md#save-and-delivery-states","title":"Fictional product brief","role":"evidence","sha256":"1b544f420724bf5d8869236267c1450135fa0f183b780ba77ba81330c5439e9e"},{"uri":"sources/brief.md#what-remains-to-be-established","title":"Fictional product brief","role":"evidence","sha256":"f86c3a8d843ff27ee1d7031ff64d567ea545d97cbfffee8899ec7a8255dc9ab3"}],"uncertainty":"The wording has not been tested with writers. Wording for a failed delivery and for conflicting revisions is still open."}
---
# “Sent for sync” requires a receipt for the same revision

The [selected wording](../../../sources/brief.md#save-and-delivery-states)
is **Saved on this device** once the local write completes. Keep pending
delivery visible. Use **Sent for sync** only when the server acknowledges
that same revision. The brief also requires visible unsaved work and
failures. It leaves the words for failures and conflicts open.

A writer can [keep editing offline](offline.md) after the server accepted
an earlier revision. Reusing the old receipt would make a newer edit look
delivered. That is why [the wording depends on the receipt
rule](../facets/delivery.md). Even a matching receipt leaves open whether
any other device has the note.

The team chose these labels. The brief
[leaves user testing and implementation open](../../../sources/brief.md#what-remains-to-be-established).
