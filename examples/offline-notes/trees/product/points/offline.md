---
{"id":"offline-work","sources":[{"uri":"sources/brief.md#offline-work","title":"Fictional product brief","role":"evidence","sha256":"dc91728562f5e59eedc58f3bc988c7b6c123bbba51f743d25a78f89c32e89712"},{"uri":"sources/brief.md#save-and-delivery-states","title":"Fictional product brief","role":"evidence","sha256":"1b544f420724bf5d8869236267c1450135fa0f183b780ba77ba81330c5439e9e"},{"uri":"sources/brief.md#what-remains-to-be-established","title":"Fictional product brief","role":"evidence","sha256":"f86c3a8d843ff27ee1d7031ff64d567ea545d97cbfffee8899ec7a8255dc9ab3"}],"uncertainty":"Only one fictional normal restart has been observed. A forced close, a crash, power loss and repeated runs are untested."}
---
# A saved note should reopen offline after a normal close

The [offline requirement](../../../sources/brief.md#offline-work) lets a
writer start or revise notes without a connection. The interface should
distinguish work still being saved from a completed save. After a normal
close the writer should be able to reopen saved work on that device,
still offline.

A [single trial](../facets/local-limit.md) supports this expectation.
It leaves recovery after a crash, forced close or power loss
[open](../../../sources/brief.md#what-remains-to-be-established).

A writer can keep editing while the device is offline. Even if a server
has an earlier version, saving the latest edit here gives the writer
no assurance that this revision is available elsewhere.
The [delivery states](../../../sources/brief.md#save-and-delivery-states)
and the [wording decision](promise.md) keep those outcomes distinct.
