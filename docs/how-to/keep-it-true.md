# Keep an Atlas true as the project changes

Use this guide when the project's documents or code changed.

A source reference can carry a stamp: the hash of what it cites, taken when
the Point was last checked against it. A stamp that no longer matches is a
reason to read the Point again, not proof that it is wrong. Why, and what
Atlas can and cannot tell, is in
[Keeping an Atlas true](../explanation/keeping-it-true.md); every status and
field is in [Sources and stamps](../reference/sources.md).

## See what went stale

Run the stale report, with `ATLAS` the Atlas's directory:

```sh
atlas --root ATLAS stale
```

From a source checkout the command is `pnpm atlas`, run from the repository
root ([Install Atlas](install.md#from-the-source-checkout)). For sources
outside the Atlas, grant only a trusted directory that contains them. Here
`PROJECT` is the project directory.

```sh
atlas --root ATLAS --allow-source-root PROJECT stale
```

Atlas scans up to 10000 references, including remote ones. It reads local
sources within the [source grants](../reference/configuration.md#source-grants).

- Confirm that `status` is `ready`. An unavailable report can show zero
  unread references without having checked the sources.
- Check `limits`. If any `unstamped` local references could not be
  read, a warning counts them across the scan, even with `denied` at zero
  and an empty `summary`. Repeat the command with the same grants and
  `--full` to see each failure's `code` and `reason`.
- `counts` shows how many scanned references are `current`, `changed`,
  `missing`, `denied`, `unstamped` or `remote`. An `unstamped` reference is
  never reported `changed`. [Stamp a Point](#stamp-what-was-read) once it has
  been read against its sources.
- `summary` lists each changed or missing source once, by its `uri`. Its
  `citers` are the Points and Facets to read again.

Each page holds up to 100 entries per list by default. While `bounds.next`
is non-null, replace `NEXT` below with that JSON object unchanged. Use the
same source grants, omitting `--allow-source-root PROJECT` if you ran without it.

```sh
echo 'NEXT' | atlas --root ATLAS --allow-source-root PROJECT stale -
```

When `bounds.next` is `null`, there are no more pages. If `bounds.exhaustive`
is still `false`, `bounds.unread` counts the references beyond the scan limit.
Paging cannot reach them
([The stale report](../reference/sources.md#the-stale-report)).

`SOURCE_DENIED` means the source lies outside the grants. A stamped reference
then shows `denied` and an unstamped one stays `unstamped`. In either case,
Atlas could not check for changes. Keep the same grants for `read-source`
and `stamp` below. Outside the grants, `read-source` reports `denied` and
`stamp` lists the source under `skipped`, leaving its stamp as it was.

In a disposable copy of Offline Notes, add this requirement at the end
of **Offline work** in `sources/brief.md`.

> After a save completes, the note must also survive a forced close.

Run the stale report again. Here are the relevant entries.

```text
  "counts": {
    "references": 13,
    "current": 10,
    "changed": 3,
```

```text
      "uri": "sources/brief.md#offline-work",
      "status": "changed",
      "citers": [
        {
          "kind": "point",
          "id": "offline-work",
```

```text
      "uri": "sources/brief.md",
      "status": "changed",
      "citers": [
        {
          "kind": "point",
          "id": "product-purpose",
```

The section changed, so the Point that cites it is listed; so are the two
Points that cite the whole brief, `product-purpose` and `storage-purpose`.
The ten other references stay `current`.

On **A saved note should reopen offline after a normal close**, expand
the sources. The Portal marks the reference to **Offline work** with
“changed since this was checked” ([Read an Atlas](read-an-atlas.md#check-what-a-point-rests-on)).

## Have the agent read again

Ask your agent: "Read each Point and Facet the stale report lists, and the
Facets attached to those Points, against their sources, and prepare a change
wherever one no longer holds." The attached Facets are read too because the
stamp below records them as well. For each record, the agent reads it and what
it cites now:

```sh
atlas --root ATLAS inspect point offline-work
atlas --root ATLAS read-source 'sources/brief.md#offline-work'
```

It then prepares a change for each record that no longer holds, or tells you
that it still does. You read the change and apply it as in
[Ask your agent for a change](ask-for-a-change.md).

In Offline Notes, the **requirement** now includes a forced close.
The **observation** still covers one normal restart. Ask the agent to
revise the offline-work Point and check both top Points and the attached
Facet for language that equates the new requirement with demonstrated
recovery. Preserve the original observation and its date. A trial that
forces the app to close after the save indication would test the added
requirement.

Apply each correction before you stamp. A stamp is prepared against the Atlas
as it stands, so a stamp draft prepared before a correction is applied is
refused with `STALE` afterwards.

## Stamp what was read

Once the agent has read the records and every correction is applied, stamp
them, naming each Point that was read:

```sh
atlas --root ATLAS stamp --point offline-work --point product-purpose --point storage-purpose
```

```text
  "counts": {
    "records": 4,
    "stamped": 3,
    "current": 3,
```

Stamping prepares a draft; nothing is stamped until it is applied. A stamp
records that the record was checked against that material, so stamp only what
was read. `--point` also stamps the Facets attached to each Point, which is
why four records count here. `--tree ID` and `--all` stamp every Point and
Facet of a Tree or of the Atlas; use them only when every one was read
([`stamp`](../reference/cli.md#stamp)). When every stamp is already current,
`stamp` answers `"status": "noop"` with `"draft": null`, and there is nothing
to apply.

The draft's `id` and `revision` are under `draft` in what `stamp` printed.
Home lists it under "Proposed changes" as "only stamps: 3 Points stamped,
nothing they say differs", and its page marks each Point "stamped". Apply it
with that ID and revision:

```sh
atlas --root ATLAS apply ID --revision REV
```

```text
  "status": "complete",
```

Run `atlas --root ATLAS stale` again with the same source grants. In this
example, `status` is `ready`, `bounds.exhaustive` is `true` and `limits` has
no warning about unread references. The counts for `changed`, `missing` and
`denied` are all 0, `summary` is empty and no sources line in the Portal
carries a mark.
