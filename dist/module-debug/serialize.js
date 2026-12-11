
import Index from "./index.js";
import Document from "./document.js";
import WorkerIndex from "./worker.js";
import Charset from "./charset.js";
import Encoder from "./encoder.js";
import { KeystoreMap, KeystoreSet } from "./keystore.js";
import { is_string } from "./common.js";

const chunk_size_reg = 250000,
      chunk_size_map = 5000,
      chunk_size_ctx = 1000;


/** @constructor */export function IndexContextRecord() {}
/** @constructor */export function IndexConfigRecord() {}
/** @constructor */export function FieldConfigRecord() {}
/** @constructor */export function DocumentConfigRecord() {}

/**
 * Escape a string for safe embedding in a JS string literal.
 * Handles backslash, double-quote, single-quote, newlines, and other control chars.
 * @param {string} str
 * @return {string}
 */
function escape_js_string(str) {
    return str.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}

/**
 * @param {Map<IntermediateSearchResults>|KeystoreMap<IntermediateSearchResults>} map
 * @param {number=} size
 * @return {Array<Object>}
 */
function map_to_json(map, size = 0) {
    let chunk = [],
        json = [];

    if (size) {
        size = 0 | chunk_size_map * (chunk_size_reg / size);
    }
    for (const item of map.entries()) {
        json.push(item);
        if (json.length === size) {
            chunk.push(json);
            json = [];
        }
    }
    json.length && chunk.push(json);
    return chunk;
}

/**
 * @param {Array<Object>} json
 * @param {Map<IntermediateSearchResults>|KeystoreMap<IntermediateSearchResults>} map
 * @return {Map<IntermediateSearchResults>|KeystoreMap<IntermediateSearchResults>}
 */
function json_to_map(json, map) {
    map || (map = new Map());
    for (let i = 0, entry; i < json.length; i++) {
        entry = json[i];
        map.set(entry[0], entry[1]);
    }
    return (/** @type {Map} */map
    );
}

/**
 * @param {Map<Map<IntermediateSearchResults>>|KeystoreMap<KeystoreMap<IntermediateSearchResults>>} ctx
 * @param {number=} size
 * @return {Array<Object>}
 */
function ctx_to_json(ctx, size = 0) {
    let chunk = [],
        json = [];

    if (size) {
        size = 0 | chunk_size_ctx * (chunk_size_reg / size);
    }
    for (const item of ctx.entries()) {
        const key = item[0],
              value = item[1];

        json.push([key, map_to_json(value)[0] || []]);
        if (json.length === size) {
            chunk.push(json);
            json = [];
        }
    }
    json.length && chunk.push(json);
    return chunk;
}

/**
 * @param {Array<Object>} json
 * @param {Map<Map<IntermediateSearchResults>>|KeystoreMap<KeystoreMap<IntermediateSearchResults>>} ctx
 * @return {Map<Map<IntermediateSearchResults>>|KeystoreMap<KeystoreMap<IntermediateSearchResults>>}
 */
function json_to_ctx(json, ctx) {
    ctx || (ctx = new Map());
    for (let i = 0, entry, map; i < json.length; i++) {
        entry = json[i];
        map = ctx.get(entry[0]);
        ctx.set(entry[0], json_to_map(entry[1], map));
    }
    return ctx;
}

/**
 * @param {
 *   Set<string|number>|
 *   Map<Array<string|number>>|
 *   KeystoreSet<string|number>|
 *   KeystoreMap<Array<string|number>>
 * } reg
 * @return {Array<Array<string|number>>}
 */
function reg_to_json(reg) {
    let chunk = [],
        json = [];

    for (const key of reg.keys()) {
        json.push(key);
        if (json.length === chunk_size_reg) {
            chunk.push(json);
            json = [];
        }
    }
    json.length && chunk.push(json);
    return chunk;
}

/**
 * @param {Array<string|number>} json
 * @param {
 *   Set<string|number>|
 *   Map<Array<string|number>>|
 *   KeystoreSet<string|number>|
 *   KeystoreMap<Array<string|number>>
 * } reg
 * @return {
 *   Set<string|number>|
 *   KeystoreSet<string|number>
 * }
 */
function json_to_reg(json, reg) {
    reg || (reg = new Set());
    for (let i = 0; i < json.length; i++) {
        reg.add(json[i]);
    }
    return (/** @type {Set<string|number>} */reg
    );
}

/**
 * Find the name of a Charset preset by object reference.
 * @param {*} encoderOpt
 * @return {string|null}
 */
function find_charset_name(encoderOpt) {
    if (!encoderOpt || "string" == typeof encoderOpt) return null;
    const keys = Object.keys(Charset);
    for (let i = 0; i < keys.length; i++) {
        if (Charset[keys[i]] === encoderOpt) return keys[i];
    }
    return null;
}

/**
 * Serialize an encoder option to a string key for JSON export/import.
 * @param {*} encoderOpt
 * @return {string|null}
 */
function serialize_encoder_to_str(encoderOpt) {
    if (!encoderOpt) return null;
    if ("string" == typeof encoderOpt) return encoderOpt;
    const name = find_charset_name(encoderOpt);
    if (name) return name;
    if ("function" == typeof encoderOpt) return encoderOpt.toString();
    return null;
}

/**
 * Serialize an encoder option to a JS expression for inject function bodies.
 * @param {*} encoderOpt
 * @param {string} charsetRef - JS variable name for Charset
 * @return {string|null}
 */
function serialize_encoder_to_js(encoderOpt, charsetRef) {
    if (!encoderOpt) return null;
    if ("string" == typeof encoderOpt) return charsetRef + '["' + encoderOpt + '"]';
    const name = find_charset_name(encoderOpt);
    if (name) return charsetRef + '["' + name + '"]';
    if ("function" == typeof encoderOpt) return encoderOpt.toString();
    return null;
}

/**
 * Build an Index config as a JS object literal string.
 * @param {Index|WorkerIndex} index
 * @param {string} charsetRef
 * @return {string}
 */
function index_config_to_js(index, charsetRef) {
    const parts = [];
    if (index.tokenize && "strict" !== index.tokenize) {
        parts.push('tokenize:"' + index.tokenize + '"');
    }
    if (index.resolution !== void 0 && 9 !== index.resolution) {
        parts.push("resolution:" + index.resolution);
    }
    if (index.depth) {
        const ctxParts = ["depth:" + index.depth];
        if (!index.bidirectional) ctxParts.push("bidirectional:false");
        if (index.resolution_ctx !== void 0 && 3 !== index.resolution_ctx) {
            ctxParts.push("resolution:" + index.resolution_ctx);
        }
        parts.push("context:{" + ctxParts.join(",") + "}");
    }
    if (index.rtl) parts.push("rtl:true");
    if (index._encoderOpt) {
        const expr = serialize_encoder_to_js(index._encoderOpt, charsetRef);
        if (expr) parts.push("encoder:" + expr);
    }
    if (index.score) parts.push("score:" + index.score.toString());
    if (index.priority && 4 !== index.priority) parts.push("priority:" + index.priority);
    if (index.keystore) parts.push("keystore:" + index.keystore);
    return "{" + parts.join(",") + "}";
}

/**
 * Build an Index config as a plain object for JSON export.
 * @param {Index|WorkerIndex} index
 * @return {IndexConfigRecord}
 */
function index_config_to_obj(index) {
    const cfg = new IndexConfigRecord();
    if (index.tokenize && "strict" !== index.tokenize) cfg.tokenize = index.tokenize;
    if (9 !== index.resolution) cfg.resolution = index.resolution;
    if (index.depth) {
        const ctx = new IndexContextRecord();
        ctx.depth = index.depth;
        if (!index.bidirectional) ctx.bidirectional = !1;
        if (3 !== index.resolution_ctx) ctx.resolution = index.resolution_ctx;
        cfg.context = ctx;
    }
    if (index.rtl) cfg.rtl = !0;
    if (index._encoderOpt) {
        const str = serialize_encoder_to_str(index._encoderOpt);
        if (str) cfg.encoder = str;
    }
    if (index.score) cfg.score = index.score.toString();
    if (index.priority && 4 !== index.priority) cfg.priority = index.priority;
    if (index.keystore) cfg.keystore = index.keystore;
    return cfg;
}

/**
 * Build a Document config as a JS object literal string for inject functions.
 * @param {Document} doc
 * @param {string} charsetRef
 * @return {string}
 */
function document_config_to_js(doc, charsetRef) {
    const idField = doc._cfgKey || doc.key || "id";
    let indexFields = "";
    for (let i = 0; i < doc.field.length; i++) {
        const fieldName = doc.field[i],
              fieldIdx = doc.index.get(fieldName),
              inner = fieldIdx ? index_config_to_js(fieldIdx, charsetRef).slice(1, -1) : "";

        indexFields += (indexFields ? "," : "") + '{field:"' + fieldName + '"' + (inner ? "," + inner : "") + "}";
    }
    const parts = ['id:"' + idField + '"'];
    if (indexFields) parts.push("index:[" + indexFields + "]");
    if (doc.tagfield && doc.tagfield.length) {
        let tagFields = "";
        for (let i = 0; i < doc.tagfield.length; i++) {
            tagFields += (tagFields ? "," : "") + '{field:"' + doc.tagfield[i] + '"}';
        }
        parts.push("tag:[" + tagFields + "]");
    }
    if (null !== doc.store) parts.push("store:true");
    return "{document:{" + parts.join(",") + "}}";
}

/**
 * Build a Document config as a plain object for JSON export.
 * @param {Document} doc
 * @return {DocumentConfigRecord}
 */
function document_config_to_export_obj(doc) {
    const cfg = new DocumentConfigRecord();
    cfg.id = doc._cfgKey || doc.key || "id";
    cfg.fields = [];
    for (let i = 0; i < doc.field.length; i++) {
        const fieldName = doc.field[i],
              fieldIdx = doc.index.get(fieldName),
              fieldCfg = new FieldConfigRecord();

        fieldCfg.field = fieldName;
        if (fieldIdx) {
            Object.assign(fieldCfg, index_config_to_obj(fieldIdx));
        }
        cfg.fields.push(fieldCfg);
    }
    if (doc.tagfield && doc.tagfield.length) {
        cfg.tagfields = doc.tagfield.slice();
    }
    if (null !== doc.store) cfg.store = !0;
    return cfg;
}

/**
 * Apply a serialized config object to an Index instance.
 * @param {Index} index
 * @param {IndexConfigRecord|FieldConfigRecord|Object} cfg
 */
function apply_index_cfg(index, cfg) {
    if (cfg.tokenize) index.tokenize = cfg.tokenize;
    if (cfg.resolution !== void 0) index.resolution = cfg.resolution;
    if (cfg.context) {
        index.depth = cfg.context.depth || 0;
        if (cfg.context.bidirectional !== void 0) index.bidirectional = cfg.context.bidirectional;
        if (cfg.context.resolution !== void 0) index.resolution_ctx = cfg.context.resolution;
    }
    if (cfg.rtl !== void 0) index.rtl = cfg.rtl;
    if (cfg.encoder) {
        let encoderOpt;
        const encoderStr = cfg.encoder;
        if ("string" == typeof encoderStr && !0 && Charset[encoderStr]) {
            encoderOpt = Charset[encoderStr];
        } else if ("string" == typeof encoderStr) {
            try {
                encoderOpt = new Function("return (" + encoderStr + ")")();
            } catch (e) {}
        }
        if (encoderOpt) {
            index.encoder = encoderOpt.encode ? encoderOpt : "object" == typeof encoderOpt ? new Encoder(encoderOpt) : { encode: encoderOpt };
            index._encoderOpt = cfg.encoder;
        }
    }
    if (cfg.score && "string" == typeof cfg.score) {
        try {
            const scoreFn = new Function("return (" + cfg.score + ")")();
            if ("function" == typeof scoreFn) index.score = scoreFn;
        } catch (e) {}
    }
    if (void 0 !== cfg.priority) index.priority = cfg.priority;
    if (cfg.keystore) {
        const ks = cfg.keystore;
        index.keystore = ks;

        if (!index.map.size) index.map = new KeystoreMap(ks);
        if (!index.ctx.size) index.ctx = new KeystoreMap(ks);
    }
}

/**
 * Apply a serialized config object to a Document instance.
 * Initializes fields/tags/store only when the document has no data yet.
 * @param {Document} doc
 * @param {DocumentConfigRecord|Object} cfg
 */
function apply_document_cfg(doc, cfg) {
    if (cfg.id || cfg.key) doc.key = cfg.id || cfg.key;
    if (!doc.field.length && cfg.fields && cfg.fields.length) {
        for (let i = 0; i < cfg.fields.length; i++) {
            const fc = cfg.fields[i],
                  fieldName = "string" == typeof fc ? fc : fc.field;

            doc.field.push(fieldName);

            const parts = fieldName.split(":");
            doc.tree[i] = 1 < parts.length ? parts : parts[0];
            if (!doc.index.has(fieldName)) {
                const idx = new Index({}, doc.reg);
                if ("object" == typeof fc) apply_index_cfg(idx, fc);
                doc.index.set(fieldName, idx);
            }
        }
    }
    if (cfg.tagfields && cfg.tagfields.length && !doc.tag) {
        if (!doc.tagtree) doc.tagtree = [];
        doc.tag = new Map();
        doc.tagfield = cfg.tagfields;
        for (let i = 0; i < cfg.tagfields.length; i++) {
            const parts = cfg.tagfields[i].split(":");
            doc.tagtree[i] = 1 < parts.length ? parts : parts[0];
            doc.tag.set(cfg.tagfields[i], new Map());
        }
    }
    if (cfg.store && !doc.store) {
        doc.store = new Map();
    }
}

/**
 *
 * @param {function(string, (string|Array<Object>|Object)):Promise|void} callback
 * @param {string|null|void} field
 * @param {string} key
 * @param {Array|null} chunk
 * @param {number} index_doc
 * @param {number} index_obj
 * @param {number=} index_prt
 * @this {Index|Document}
 * @return {Promise}
 */
function save(callback, field, key, chunk, index_doc, index_obj, index_prt = 0, raw = !1) {
    const is_arr = chunk && chunk.constructor === Array,
          data = is_arr ? chunk.shift() : chunk;

    if (!data) {
        return this.export(callback, field, index_doc, index_obj + 1, raw);
    }

    const res = callback((field ? field + "." : "") + (index_prt + 1) + "." + key, raw ? data : JSON.stringify(data));

    if (res && res.then) {
        const self = this;
        return res.then(function () {
            return save.call(self, callback, field, key, is_arr ? chunk : null, index_doc, index_obj, index_prt + 1, raw);
        });
    }

    return save.call(this, callback, field, key, is_arr ? chunk : null, index_doc, index_obj, index_prt + 1, raw);
}

/**
 * @param {function(string,(string|Array<Object>|Object)):Promise|void} callback
 * @param {!string|null=} _field
 * @param {number=} _index_doc
 * @param {number=} _index_obj
 * @param {boolean=} _raw
 * @this {Index}
 */

export function exportIndex(callback, _field, _index_doc = 0, _index_obj = 0, _raw = !1) {

    let key, chunk;

    switch (_index_obj) {

        case 0:

            key = "reg";
            chunk = reg_to_json(this.reg);
            break;

        case 1:

            key = "cfg";
            chunk = [index_config_to_obj(this)];
            break;

        case 2:

            key = "map";
            chunk = map_to_json(this.map, this.reg.size);
            break;

        case 3:

            key = "ctx";
            chunk = ctx_to_json(this.ctx, this.reg.size);
            break;

        default:

            return;
    }

    return save.call(this, callback, _field, key, chunk, _index_doc, _index_obj, 0, _raw);
}

/**
 * @param {string|Map<string,(string|Array<Object>|Object)>|Array<Array<*>>} key
 * @param {string|Array<Object>|Object=} data
 * @this Index
 */

export function importIndex(key, data) {

    if (key && (key instanceof Map || Array.isArray(key))) {
        for (const [k, v] of key) {
            importIndex.call(this, k, v);
        }
        return;
    }

    if (!data) {
        return;
    }
    if ("string" == typeof data) {
        data = /** @type {Array<Object>} */JSON.parse( /** @type {string} */data);
    }

    const split = key.split(".");
    if ("json" === split[split.length - 1]) {
        split.pop();
    }
    if (3 === split.length) {
        split.shift();
    }
    key = 1 < split.length ? split[1] : split[0];

    switch (key) {

        case "cfg":
            apply_index_cfg(this, data);
            break;

        case "reg":

            this.fastupdate = !1;
            this.reg = json_to_reg( /** @type {Array<string|number>} */data, this.reg);
            break;

        case "map":

            this.map = json_to_map( /** @type {Array<(Object|null)>} */data, this.map);
            break;

        case "ctx":

            this.ctx = json_to_ctx( /** @type {Array<(Object|null)>} */data, this.ctx);
            break;
    }
}

/**
 * @param {function(string,(string|Array<Object>|Object)):Promise|void} callback
 * @param {string|null=} _field
 * @param {number=} _index_doc
 * @param {number=} _index_obj
 * @this {Document}
 */

export function exportDocument(callback, _field, _index_doc = -1, _index_obj = 0, _raw = !1) {

    if (-1 === _index_doc) {
        const cfgObj = document_config_to_export_obj(this),
              res = callback("1.cfg", _raw ? cfgObj : JSON.stringify(cfgObj));

        if (res && res.then) {
            const self = this;
            return res.then(function () {
                return self.export(callback, null, 0, 0, _raw);
            });
        }
        return this.export(callback, null, 0, 0, _raw);
    }

    if (_index_doc < this.field.length) {
        const field = this.field[_index_doc],
              idx = this.index.get(field),
              res = idx.export(callback, field, _index_doc, _index_obj = 1, _raw);


        if (res && res.then) {
            const self = this;
            return res.then(function () {
                return self.export(callback, field, _index_doc + 1, 0, _raw);
            });
        }

        return this.export(callback, field, _index_doc + 1, 0, _raw);
    } else {

        let key, chunk;

        switch (_index_obj) {

            case 0:

                key = "reg";
                chunk = reg_to_json(this.reg);
                _field = null;
                break;

            case 1:

                key = "tag";
                chunk = this.tag && ctx_to_json(this.tag, this.reg.size);
                _field = null;
                break;

            case 2:

                key = "doc";
                chunk = this.store && map_to_json(
                /** @type {Map<IntermediateSearchResults>} */this.store);
                _field = null;
                break;

            default:

                return;
        }

        return save.call(this, callback, _field, key,
        /** @type {Array|null} */chunk || null, _index_doc, _index_obj, 0, _raw);
    }
}

/**
 * @param {string|Map<string,(string|Array<Object>|Object)>|Array<Array<*>>} key
 * @param {string|Array<Object>|Object=} data
 * @this {Document}
 */

export function importDocument(key, data) {

    if (key && (key instanceof Map || Array.isArray(key))) {
        for (const [k, v] of key) {
            importDocument.call(this, k, v);
        }
        return;
    }

    const split = key.split(".");
    if ("json" === split[split.length - 1]) {
        split.pop();
    }
    const field = 2 < split.length ? split[0] : "",
          ref = 2 < split.length ? split[2] : split[1];


    if (this.worker && field) {
        return this.index.get(field).import(key);
    }

    if (!data) {
        return;
    }
    if ("string" == typeof data) {
        data = /** @type {Array<Object>} */JSON.parse( /** @type {string} */data);
    }

    if (!field) {

        switch (ref) {

            case "reg":

                this.fastupdate = !1;
                this.reg = json_to_reg( /** @type {Array<string|number>} */data, this.reg);

                for (let i = 0, idx; i < this.field.length; i++) {
                    idx = this.index.get(this.field[i]);
                    idx.fastupdate = !1;
                    idx.reg = this.reg;
                }

                if (this.worker) {
                    const promises = [],
                          self = this;


                    for (const index of this.index.values()) {

                        promises.push(index.import(key));
                    }

                    return Promise.all(promises);
                }

                break;

            case "tag":

                this.tag = json_to_ctx( /** @type {Array<(Object|null)>} */data, this.tag);
                break;

            case "doc":

                this.store = json_to_map( /** @type {Array<(Object|null)>} */data, this.store);
                break;

            case "cfg":

                apply_document_cfg(this, data);
                break;

        }
    } else {

        return this.index.get(field).import(ref, data);
    }
}

/*
reg: "1,2,3,4,5,6,7,8,9"
map: "gulliver:1,2,3|4,5,6|7,8,9;"
ctx: "gulliver+travel:1,2,3|4,5,6|7,8,9;"
*/

/**
 * @this {Index}
 * @param {boolean} withFunctionWrapper
 * @param {boolean} withCfg - When true, embed config and return a self-contained function(FlexSearch)
 * @return {string}
 */

export function serializeIndex(withFunctionWrapper = !0, withCfg = !1) {
    let reg = '',
        map = '',
        ctx = '';


    if (this.reg.size) {

        let type;
        for (const key of this.reg.keys()) {
            type || (type = typeof key);
            reg += (reg ? ',' : '') + ("string" === type ? '"' + escape_js_string(key) + '"' : key);
        }
        reg = 'index.reg=new Set([' + reg + ']);';

        map = parse_map(this.map, type);
        map = "index.map=new Map([" + map + "]);";

        for (const context of this.ctx.entries()) {
            const key_ctx = context[0],
                  value_ctx = context[1];

            let ctx_map = parse_map(value_ctx, type);
            ctx_map = "new Map([" + ctx_map + "])";
            ctx_map = '["' + escape_js_string(key_ctx) + '",' + ctx_map + ']';
            ctx += (ctx ? ',' : '') + ctx_map;
        }
        ctx = "index.ctx=new Map([" + ctx + "]);";
    }

    if (withCfg) {
        const cfgJs = index_config_to_js(this, "Charset"),
              body = "const {Index,Charset}=FlexSearch;const index=new Index(" + cfgJs + ");" + reg + map + ctx + "return index;";

        return withFunctionWrapper ? "function inject(FlexSearch){" + body + "}" : body;
    }

    return withFunctionWrapper ? "function inject(index){" + reg + map + ctx + "}" : reg + map + ctx;
}

function parse_map(map, type) {
    let result = '';
    for (const item of map.entries()) {
        const key = item[0],
              value = item[1];

        let res = '';
        for (let i = 0, ids; i < value.length; i++) {
            ids = value[i];
            let str = '';
            if (ids && ids.length) {
                for (let j = 0; j < ids.length; j++) {
                    str += (str ? ',' : '') + ("string" === type ? '"' + escape_js_string(ids[j]) + '"' : ids[j]);
                }
                str = '[' + str + ']';
            } else {
                str = 'null';
            }
            res += (res ? ',' : '') + str;
        }
        res = '["' + escape_js_string(key) + '",[' + res + ']]';
        result += (result ? ',' : '') + res;
    }
    return result;
}

/**
 * Helper: Serialize a Map<tagValue, Array<ID>> for tags
 * @param {Map} tagMap - inner map: tagValue → Array<ID>
 * @param {string=} type - "string" or "number"
 * @return {string}
 */
function parse_tag_map(tagMap, type = "string") {
    let result = '';
    for (const item of tagMap.entries()) {
        const key = item[0],
              ids = item[1];

        let idsStr = '';
        for (let j = 0; j < ids.length; j++) {
            idsStr += (idsStr ? ',' : '') + ("string" === type ? '"' + escape_js_string(ids[j]) + '"' : ids[j]);
        }
        result += (result ? ',' : '') + '["' + escape_js_string(key) + '",[' + idsStr + ']]';
    }
    return result;
}

/**
 * Serialize a Document's multi-field indexes with optional streaming compression
 * @this {Document}
 * @param {boolean=} withFunctionWrapper - Wrap in function(doc) or return raw statements
 * @param {boolean=} withCompression - Apply gzip compression
 * @param {boolean=} withCfg - When true, embed config and return a self-contained function(FlexSearch)
 * @return {string|Promise<Uint8Array>|Uint8Array}
 */
export function serializeDocument(withFunctionWrapper = !0, withCompression = !1, withCfg = !1) {
    let statements = '',
        type = void 0;


    if (this.reg && this.reg.size) {
        let reg = '';
        for (const key of this.reg.keys()) {
            type || (type = typeof key);
            reg += (reg ? ',' : '') + ("string" === type ? '"' + escape_js_string(key) + '"' : key);
        }
        statements += 'doc.reg=new Set([' + reg + ']);';

        for (const fieldName of this.field) {
            statements += 'doc.index.get("' + escape_js_string(fieldName) + '").reg=doc.reg;';
        }
    }

    if (this.index && this.index.size) {
        for (const fieldName of this.field) {
            const index = this.index.get(fieldName);
            if (!index) continue;

            if (index.map && index.map.size) {
                let map = parse_map(index.map, type);
                if (map) {
                    statements += 'doc.index.get("' + escape_js_string(fieldName) + '").map=new Map([' + map + ']);';
                }

                if (index.ctx && index.ctx.size) {
                    let ctx = '';
                    for (const context of index.ctx.entries()) {
                        const key_ctx = context[0],
                              value_ctx = context[1];

                        let ctx_map = parse_map(value_ctx, type);
                        if (ctx_map) {
                            ctx_map = "new Map([" + ctx_map + "])";
                            ctx_map = '["' + escape_js_string(key_ctx) + '",' + ctx_map + ']';
                            ctx += (ctx ? ',' : '') + ctx_map;
                        }
                    }
                    if (ctx) {
                        statements += 'doc.index.get("' + escape_js_string(fieldName) + '").ctx=new Map([' + ctx + ']);';
                    }
                }
            }
        }
    }

    if (this.tag && this.tagfield) {
        for (let i = 0; i < this.tagfield.length; i++) {
            const tagField = this.tagfield[i],
                  tagMap = this.tag.get(tagField);

            if (tagMap && tagMap.size) {
                let tag = parse_tag_map(tagMap, type);
                if (tag) {
                    statements += 'doc.tag.set("' + escape_js_string(tagField) + '",new Map([' + tag + ']));';
                }
            }
        }
    }

    if (this.store && this.store.size) {
        let storeData = '';
        for (const item of this.store.entries()) {
            const key = item[0],
                  value = item[1],
                  valueJson = JSON.stringify(value);

            storeData += (storeData ? ',' : '') + '[' + ("string" == typeof key ? '"' + escape_js_string(key) + '"' : key) + ',' + valueJson + ']';
        }
        if (storeData) {
            statements += 'doc.store=new Map([' + storeData + ']);';
        }
    }

    if (withCfg) {
        const cfgJs = document_config_to_js(this, "Charset"),
              body = "const {Document,Charset}=FlexSearch;const doc=new Document(" + cfgJs + ");" + statements + "return doc;",
              result = withFunctionWrapper ? "function inject(FlexSearch){" + body + "}" : body;

        return withCompression ? compress(result) : result;
    }

    const plain = withFunctionWrapper ? "function inject(doc){" + statements + "}" : statements;

    return withCompression ? compress(plain) : plain;
}

/**
 * Export bulk index data with optional gzip compression
 * Collects all index data into a single bulk format.
 * @param {boolean=} compressed - Whether to apply gzip compression (default: false)
 * @this {Index}
 * @return {Promise<string|Uint8Array>}
 */
export async function exportIndexBulk(compressed = !1) {
    const map = new Map();
    await exportIndex.call(this, (key, data) => {
        map.set(key, data);
        return null;
    }, null, 0, 0, !0);
    const json = JSON.stringify([...map]);
    return compressed ? compress(json) : json;
}

/**
 * Export bulk document data with optional gzip compression
 * Collects all document data into a single bulk format.
 * @param {boolean=} compressed - Whether to apply gzip compression (default: false)
 * @this {Document}
 * @return {Promise<string|Uint8Array>}
 */
export async function exportDocumentBulk(compressed = !1) {
    const map = new Map();
    await exportDocument.call(this, (key, data) => {
        map.set(key, data);
        return null;
    }, null, -1, 0, !0);
    const json = JSON.stringify([...map]);
    return compressed ? compress(json) : json;
}

/**
 * Import bulk index data with optional gzip decompression
 * @param {Uint8Array|string|null} source - Bulk data (compressed as Uint8Array, or uncompressed as string)
 * @param {boolean=} compressed - Whether source is gzip compressed (default: false)
 * @this {Index}
 * @return {Promise<void>}
 */
export async function importIndexBulk(source, compressed = !1) {
    /** @type {string} */
    let json = "";
    if (compressed) {
        if ("string" == typeof source || !source) {
            throw new TypeError("Compressed import expects a Uint8Array source.");
        }
        json = /** @type {string} */await decompress(source);
    } else {
        if (null === source) {
            throw new TypeError("Import source must not be null.");
        }
        json = "string" == typeof source ? source : new TextDecoder().decode(source);
    }
    const entries = /** @type {Array<Array<*>>} */JSON.parse(json);
    return importIndex.call(this, entries);
}

/**
 * Import bulk document data with optional gzip decompression
 * @param {Uint8Array|string|null} source - Bulk data (compressed as Uint8Array, or uncompressed as string)
 * @param {boolean=} compressed - Whether source is gzip compressed (default: false)
 * @this {Document}
 * @return {Promise<void>}
 */
export async function importDocumentBulk(source, compressed = !1) {
    /** @type {string} */
    let json = "";
    if (compressed) {
        if ("string" == typeof source || !source) {
            throw new TypeError("Compressed import expects a Uint8Array source.");
        }
        json = /** @type {string} */await decompress(source);
    } else {
        if (null === source) {
            throw new TypeError("Import source must not be null.");
        }
        json = "string" == typeof source ? source : new TextDecoder().decode(source);
    }
    const entries = /** @type {Array<Array<*>>} */JSON.parse(json);
    return importDocument.call(this, entries);
}

/**
 * Compress string using gzip
 * @param {string} data - String to compress
 * @return {Promise<Uint8Array>} Compressed data
 */
export async function compress(data) {
    const cs = new CompressionStream('gzip'),
          writer = cs.writable.getWriter(),
          encoder = new TextEncoder(),
          reading = new Response(cs.readable).arrayBuffer();

    try {
        await writer.write(encoder.encode(data));
        await writer.close();
    } catch (error) {
        reading.catch(() => {});
        throw error;
    }
    return new Uint8Array((await reading));
}

/**
 * Decompress gzip-compressed data
 * @param {Uint8Array} data - Compressed data
 * @return {Promise<string>} Decompressed string
 */
export async function decompress(data) {
    const ds = new DecompressionStream('gzip'),
          writer = ds.writable.getWriter(),
          reading = new Response(ds.readable).arrayBuffer();

    try {
        await writer.write(data);
        await writer.close();
    } catch (error) {
        reading.catch(() => {});
        throw error;
    }
    return new TextDecoder().decode((await reading));
}