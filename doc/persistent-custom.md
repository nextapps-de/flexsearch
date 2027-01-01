# Custom Storage Adapters

The bundled persistent storages use a common, implementation-level protocol. If none of the bundled storages fit your application, use the [storage interface](../src/db/interface.js) and the existing adapters (for example [IndexedDB](../src/db/indexeddb/index.js) and [SQLite](../src/db/sqlite/index.js)) as references. The description below applies to FlexSearch 0.8.215. It includes internal index state and is not a separate, stable storage API; check the implementation and tests when upgrading.

## What is stored?

A persistent index delegates lookups of committed postings to the backend instead of keeping the complete index in FlexSearch's in-memory maps. FlexSearch still tokenizes incoming content and accumulates changes in memory. During a commit, the bundled adapters transfer the pending term postings (`index.map`), context postings (`index.ctx`), IDs (`index.reg`), and, where applicable, tags and stored documents. They also apply queued deletions from `index.commit_task`. The transferred state is cleared from the index after the batch, with the shared document register cleared after all of its fields commit.

The backend can therefore fetch postings for the terms in a query without loading the entire index into FlexSearch. This does not imply a fixed memory footprint: pending writes, query results, the optional search cache, and any caching or buffering done by the storage engine still use memory.

Persistence does not provide encryption by itself. In particular, an application that cannot allow plaintext outside of RAM needs to ensure that its chosen storage implementation and its temporary files, journals, backups and other storage paths all meet that requirement.

## Adapter methods

For a basic `Index`, the adapter is passed to `await index.mount(db)`. It does not have to inherit from a particular JavaScript class. The interface file describes the common methods, and the bundled adapters show their required behavior:

| Method | Responsibility |
|---|---|
| `mount(index)` | Assign the adapter to `index.db`, open the storage, and return when it is ready. |
| `open()`, `close()` | Initialize and release the storage connection or handle. |
| `destroy()`, `clear()` | Drop the index's stored structures, or empty them while keeping the storage usable, respectively. |
| `commit(index)` | Transfer pending changes in batches, including replacements, appends and deletions. Clear the staged data once transferred. |
| `has(id)` | Check whether an ID is present in the committed register. |
| `remove(ids)` | Remove the given IDs from the register and the associated postings, including context and tags if used. The bundled adapters call this during commit. |
| `get(key, ctx, limit, offset, resolve, enrich, tags)` | Read postings for one term, or for a term with a context, optionally filtered by tags. Return a promise of the results. |

The `get` method needs to preserve the scoring information. When the `resolve` argument is true, return IDs in score order (or objects containing `id` and `doc` when enrichment is requested). When it is false, return arrays of results grouped by their scoring slot, preserving the slot indices. Return an empty array for a missing term. For the multi-term fallback, FlexSearch passes zero for both limit and offset to request all postings.

The `search(index, query, limit, offset, suggest, resolve, enrich, tags)` method is optional. It lets the backend handle multi-term queries directly. If it is absent, null, or returns `false` **synchronously** for an unsupported query, FlexSearch fetches the scoring-slot arrays using `get` and combines them in JavaScript. A promise resolving to `false` does not select this fallback. For multi-term `Document` queries with tag filters, see the limitation below. Treat the encoded `query` array as read-only: copy it before appending storage-specific parameters, since FlexSearch may reuse encoded terms. The optional `info()` method can expose storage information.

For a `Document` index, take the additional field-level storage behavior into account:

- FlexSearch creates an adapter per indexed field using `new db.constructor(db.id, config)`. The config includes `field`, `db`, `type` and `fastupdate`; field postings need to be isolated while the ID register and stored documents are shared.
- Implement `enrich(ids)` to retrieve one or more stored documents as an array of `{ id, doc }` objects. For tags, implement `tag(tag, limit, offset, enrich)`. If the backend can filter term results by tags itself, set `support_tag_search` to true and handle the tag arguments to `get` and `search` (an array of alternating field names and tag values). Otherwise, leave it false so FlexSearch can combine term and tag results.
- Inspect `index.document`, `index.bypass`, `index.store` and `index.tag` in the bundled implementations when transferring and clearing staged data. The basic `Index` contract alone does not implement all `Document` features.

In 0.8.215, an adapter with `support_tag_search` set to true must handle tagged multi-term queries in `search`; do not omit `search` or return `false` for those queries. The JavaScript multi-term fallback does not pass the tag filters to `get`, and `Document` skips its own tag intersection when the backend advertises tag support. If your backend needs that fallback for tagged queries, leave `support_tag_search` false and implement `tag` for FlexSearch's intersection.

## Performance considerations

The [persistence benchmarks](persistent.md#benchmark) compare backend implementations, not just the speed of encoding or writing a document. Different storage engines have different costs for looking up terms, intersecting postings, and deleting or replacing all postings for an ID.

- Use the backend's indexed lookup facilities for terms, context-term pairs and IDs (for example, see the schemas created by SQLite).
- Batch writes and deletions; use transactions where appropriate. With `commit: false`, the application controls the batch size via explicit `await index.commit()` calls.
- If the backend can efficiently intersect and rank postings, implementing `search` can avoid transferring full posting lists for multi-term queries. Otherwise the `get` fallback is available, subject to the tag-filter limitation above.
- Measure realistic add, search, update and remove workloads, including storage size and peak memory. The benchmark figures cannot predict the performance of a different backend.

## Testing an adapter

Start with a small test through the public index API before checking all the applicable cases in the [persistent storage tests](../test/persistent.js). For example, the following Node.js smoke test uses the bundled SQLite adapter (with `flexsearch` and `sqlite3` installed). Replace the adapter with your implementation and use a disposable store when testing it.

```js
import assert from "node:assert/strict";
import { Index } from "flexsearch";
import SQLite from "flexsearch/db/sqlite";

const db = new SQLite(":memory:", { type: "integer" });
const index = new Index({ commit: false, tokenize: "strict" });
await index.mount(db);

try {
    index.add(1, "alpha beta");
    index.add(2, "alpha gamma");
    await index.commit();
    assert.deepEqual(await index.search("alpha beta"), [1]);
    assert.equal(await index.contain(2), true);

    index.update(1, "delta");
    index.remove(2);
    await index.commit();
    assert.deepEqual(await index.search("alpha"), []);
    assert.deepEqual(await index.search("delta"), [1]);
    assert.equal(await index.contain(2), false);

    await index.clear();
    assert.deepEqual(await index.search("delta"), []);
} finally {
    await index.destroy();
    await db.close();
}
```

For disk-backed storage, also close and reopen the database and verify the committed results using a new index with the same configuration. Test both single- and multi-term queries, context search, paging and, if supported, document enrichment and tag filtering.

For a `Document` adapter that supports tags, also test a multi-term query with a tag filter that must exclude an otherwise matching document. The following example uses SQLite's native tag filtering. For your own adapter, the result should be the same whether the backend handles the filter or FlexSearch intersects the tags using `tag`.

```js
import assert from "node:assert/strict";
import { Document } from "flexsearch";
import SQLite from "flexsearch/db/sqlite";

const db = new SQLite(":memory:", { type: "integer" });
const document = new Document({
    commit: false,
    document: { id: "id", index: ["text"], tag: ["category"], store: true }
});
await document.mount(db);

try {
    document.add({ id: 1, text: "alpha beta", category: "A" });
    document.add({ id: 2, text: "alpha beta", category: "B" });
    document.add({ id: 3, text: "alpha gamma", category: "A" });
    await document.commit();

    assert.deepEqual((await document.search("alpha beta"))[0].result.sort((a, b) => a - b), [1, 2]);
    assert.deepEqual((await document.search("alpha", { tag: { category: "A" } }))[0].result.sort((a, b) => a - b), [1, 3]);

    assert.deepEqual(await document.search("alpha beta", { tag: { category: "A" }, enrich: true }), [
        { field: "text", result: [{ id: 1, doc: { id: 1, text: "alpha beta", category: "A" } }] }
    ]);
} finally {
    await document.destroy();
    await db.close();
}
```

When testing your own adapter, also repeat the same multi-term query with a different tag or without a tag filter after a tagged query to catch accidental changes to the encoded query array.
