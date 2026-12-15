const assert = require("node:assert/strict");
const { mkdtemp, readFile, realpath, rm } = require("node:fs/promises");
const { tmpdir } = require("node:os");
const { dirname, join } = require("node:path");
const { createContext, Script } = require("node:vm");
const webpack = require("webpack");

async function test() {
    const temporaryRoot = await realpath(tmpdir());
    const directory = await mkdtemp(join(temporaryRoot, "flexsearch-browser-"));
    assert.equal(dirname(directory), temporaryRoot);
    try {
        const stats = await new Promise((resolve, reject) => {
            webpack({
                mode: "development",
                target: "web",
                entry: require.resolve("./entry.mjs"),
                devtool: false,
                node: { __dirname: false },
                output: { path: directory, filename: "main.js", publicPath: "" }
            }, (error, result) => error ? reject(error) : resolve(result));
        });

        assert.equal(stats.hasErrors(), false, stats.toString());
        const context = createContext({ clearTimeout, setTimeout });
        context.window = context;
        context.self = context;
        new Script(await readFile(join(directory, "main.js"), "utf8")).runInContext(context);
        assert.equal(context.searchResult, 1);
    } finally {
        await rm(directory, { recursive: true, force: true });
    }
}

test().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
