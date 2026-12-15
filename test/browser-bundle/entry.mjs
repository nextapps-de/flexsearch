import { Document } from "flexsearch";

const index = new Document({ document: { id: "id", index: ["title"] } });
index.add({ id: 1, title: "hello" });
globalThis.searchResult = index.search("hello")[0].result[0];
