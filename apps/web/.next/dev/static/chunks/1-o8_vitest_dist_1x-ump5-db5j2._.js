(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/display.Cj2h2zsY.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "a",
    ()=>formatRegExp,
    "f",
    ()=>format,
    "i",
    ()=>inspect,
    "s",
    ()=>stringify,
    "t",
    ()=>truncateString
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.Or9psEGe.js [app-client] (ecmascript)");
;
const { AsymmetricMatcher, DOMCollection, DOMElement, Immutable, ReactElement, ReactTestComponent } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"];
const PLUGINS = [
    ReactTestComponent,
    ReactElement,
    DOMElement,
    DOMCollection,
    Immutable,
    AsymmetricMatcher
];
function stringify(object, maxDepth = 10, { maxLength, filterNode, ...options } = {}) {
    const MAX_LENGTH = maxLength ?? 1e4;
    let result;
    // Convert string selector to filter function
    const filterFn = typeof filterNode === "string" ? createNodeFilterFromSelector(filterNode) : filterNode;
    const plugins = filterFn ? [
        ReactTestComponent,
        ReactElement,
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(filterFn),
        DOMCollection,
        Immutable,
        AsymmetricMatcher
    ] : PLUGINS;
    try {
        result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(object, {
            maxDepth,
            escapeString: false,
            // min: true,
            plugins,
            ...options
        });
    } catch  {
        result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(object, {
            callToJSON: false,
            maxDepth,
            escapeString: false,
            // min: true,
            plugins,
            ...options
        });
    }
    // Prevents infinite loop https://github.com/vitest-dev/vitest/issues/7249
    return result.length >= MAX_LENGTH && maxDepth > 1 ? stringify(object, Math.floor(Math.min(maxDepth, Number.MAX_SAFE_INTEGER) / 2), {
        maxLength,
        filterNode,
        ...options
    }) : result;
}
function createNodeFilterFromSelector(selector) {
    const ELEMENT_NODE = 1;
    const COMMENT_NODE = 8;
    return (node)=>{
        // Filter out comments
        if (node.nodeType === COMMENT_NODE) return false;
        // Filter out elements matching the selector
        if (node.nodeType === ELEMENT_NODE && node.matches) try {
            return !node.matches(selector);
        } catch  {
            return true;
        }
        return true;
    };
}
const formatRegExp = /%[sdjifoOc%]/g;
function format(args, options = {}) {
    const formatArg = (item)=>inspect(item, options);
    if (typeof args[0] !== "string") {
        const objects = [];
        for(let i = 0; i < args.length; i++)objects.push(formatArg(args[i]));
        return objects.join(" ");
    }
    const len = args.length;
    let i = 1;
    const template = args[0];
    let str = String(template).replace(formatRegExp, (x)=>{
        if (x === "%%") return "%";
        if (i >= len) return x;
        switch(x){
            case "%s":
                {
                    const value = args[i++];
                    if (typeof value === "bigint") return `${value.toString()}n`;
                    if (typeof value === "number" && value === 0 && 1 / value < 0) return "-0";
                    if (typeof value === "object" && value !== null) {
                        if (typeof value.toString === "function" && value.toString !== Object.prototype.toString) return value.toString();
                        return formatArg(value);
                    }
                    return String(value);
                }
            case "%d":
                {
                    const value = args[i++];
                    if (typeof value === "bigint") return `${value.toString()}n`;
                    if (typeof value === "symbol") return "NaN";
                    return Number(value).toString();
                }
            case "%i":
                {
                    const value = args[i++];
                    if (typeof value === "bigint") return `${value.toString()}n`;
                    return Number.parseInt(String(value)).toString();
                }
            case "%f":
                return Number.parseFloat(String(args[i++])).toString();
            case "%o":
            case "%O":
                return formatArg(args[i++]);
            case "%c":
                i++;
                return "";
            case "%j":
                try {
                    return JSON.stringify(args[i++]);
                } catch (err) {
                    const m = err.message;
                    if (m.includes("circular structure") || m.includes("cyclic structures") || m.includes("cyclic object")) return "[Circular]";
                    throw err;
                }
            default:
                return x;
        }
    });
    for(let x = args[i]; i < len; x = args[++i])if (x === null || typeof x !== "object") str += ` ${typeof x === "symbol" ? x.toString() : x}`;
    else str += ` ${formatArg(x)}`;
    return str;
}
function inspect(obj, options) {
    const { truncate, multiline, ...stringifyOptions } = options ?? {};
    const prettyFormatOptions = {
        singleQuote: true,
        quoteKeys: false,
        min: true,
        spacingInner: " ",
        spacingOuter: " ",
        printBasicPrototype: false,
        compareKeys: null,
        ...multiline ? {
            min: false,
            spacingInner: void 0,
            spacingOuter: void 0
        } : {}
    };
    const threshold = truncate ?? 0;
    const formatted = stringify(obj, void 0, {
        ...prettyFormatOptions,
        ...stringifyOptions,
        maxLength: threshold || void 0
    });
    if (threshold === 0 || formatted.length <= threshold) return formatted;
    // if stringify's adaptive maxDepth (down to 1) fails to truncate enough,
    // - for known types (e.g. string, object, array, etc), apply best effort truncation.
    // - for other values, fallback to maxDepth = 0 which should can show minimal output.
    const type = Object.prototype.toString.call(obj);
    if (typeof obj === "string") {
        let end = threshold - 1;
        if (end > 0 && isHighSurrogate(formatted[end - 1])) end = end - 1;
        return `'${formatted.slice(1, end)}…'`;
    }
    if (type === "[object Array]" || type === "[object Object]" || type === "[object Set]" || type === "[object Map]") return stringifyByMaxWidth(obj, threshold, {
        ...prettyFormatOptions,
        ...stringifyOptions,
        maxDepth: 1
    });
    return stringify(obj, void 0, {
        ...prettyFormatOptions,
        ...stringifyOptions,
        maxDepth: 0
    });
}
function truncateString(string, maxLength) {
    if (string.length <= maxLength) return string;
    let end = maxLength - 1;
    if (isHighSurrogate(string[end - 1])) end = end - 1;
    return `${string.slice(0, end)}…`;
}
function stringifyByMaxWidth(object, threshold, options) {
    function evaluate(x) {
        return stringify(object, void 0, {
            ...options,
            maxWidth: x
        });
    }
    return evaluate(binarySearch(0, threshold, (x)=>evaluate(x).length <= threshold));
}
// find max(x \in [x, y) | f(x) = true)
// if f(x0) is false, then returns x0.
function binarySearch(x0, x1, f) {
    while(x0 + 1 < x1){
        const x = Math.floor((x0 + x1) / 2);
        if (f(x)) x0 = x;
        else x1 = x;
    }
    return x0;
}
// https://github.com/chaijs/loupe/pull/79
function isHighSurrogate(char) {
    return char >= "\ud800" && char <= "\udbff";
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.CAmut2NG.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "V",
    ()=>VitestEvaluatedModules,
    "c",
    ()=>createBirpc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/source-map.DPHGMWvM.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0$2f$node_modules$2f$vite$2f$dist$2f$node$2f$module$2d$runner$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0/node_modules/vite/dist/node/module-runner.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/pathe.M-eThtNZ.zq3TM4NT.js [app-client] (ecmascript)");
;
;
;
class VitestEvaluatedModules extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0$2f$node_modules$2f$vite$2f$dist$2f$node$2f$module$2d$runner$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EvaluatedModules"] {
    getModuleSourceMapById(id) {
        const mod = this.getModuleById(id);
        const sourceMap = mod?.meta?.sourceMap;
        if (mod && sourceMap) {
            mod.map ??= new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["D"](JSON.parse(sourceMap), mod.file);
            return mod.map;
        }
        // TODO: this is not needed in Vite 7.2+
        /** the return type is not exposed by Vite */ const map = super.getModuleSourceMapById(id);
        if (map != null && !("_patched" in map)) {
            map._patched = true;
            const dir = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"])(map.url);
            map.resolvedSources = (map.map.sources || []).map((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])(dir, s || ""));
        }
        return map;
    }
}
//#region src/utils.ts
function createPromiseWithResolvers() {
    let resolve;
    let reject;
    return {
        promise: new Promise((res, rej)=>{
            resolve = res;
            reject = rej;
        }),
        resolve,
        reject
    };
}
const random = Math.random.bind(Math);
const urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
function nanoid(size = 21) {
    let id = "";
    let i = size;
    while(i--)id += urlAlphabet[random() * 64 | 0];
    return id;
}
//#endregion
//#region src/main.ts
const DEFAULT_TIMEOUT = 6e4;
const defaultSerialize = (i)=>i;
const defaultDeserialize = defaultSerialize;
const { clearTimeout, setTimeout } = globalThis;
function createBirpc($functions, options) {
    const { post, on, off = ()=>{}, eventNames = [], serialize = defaultSerialize, deserialize = defaultDeserialize, resolver, bind = "rpc", timeout = DEFAULT_TIMEOUT, proxify = true } = options;
    let $closed = false;
    const _rpcPromiseMap = /* @__PURE__ */ new Map();
    let _promiseInit;
    let rpc;
    async function _call(method, args, event, optional) {
        if ($closed) throw new Error(`[birpc] rpc is closed, cannot call "${method}"`);
        const req = {
            m: method,
            a: args,
            t: "q"
        };
        if (optional) req.o = true;
        const send = async (_req)=>post(serialize(_req));
        if (event) {
            await send(req);
            return;
        }
        if (_promiseInit) try {
            await _promiseInit;
        } finally{
            _promiseInit = void 0;
        }
        let { promise, resolve, reject } = createPromiseWithResolvers();
        const id = nanoid();
        req.i = id;
        let timeoutId;
        async function handler(newReq = req) {
            if (timeout >= 0) {
                timeoutId = setTimeout(()=>{
                    try {
                        if (options.onTimeoutError?.call(rpc, method, args) !== true) throw new Error(`[birpc] timeout on calling "${method}"`);
                    } catch (e) {
                        reject(e);
                    }
                    _rpcPromiseMap.delete(id);
                }, timeout);
                if (typeof timeoutId === "object") timeoutId = timeoutId.unref?.();
            }
            _rpcPromiseMap.set(id, {
                resolve,
                reject,
                timeoutId,
                method
            });
            await send(newReq);
            return promise;
        }
        try {
            if (options.onRequest) await options.onRequest.call(rpc, req, handler, resolve);
            else await handler();
        } catch (e) {
            if (options.onGeneralError?.call(rpc, e) !== true) throw e;
            return;
        } finally{
            clearTimeout(timeoutId);
            _rpcPromiseMap.delete(id);
        }
        return promise;
    }
    const builtinMethods = {
        $call: (method, ...args)=>_call(method, args, false),
        $callOptional: (method, ...args)=>_call(method, args, false, true),
        $callEvent: (method, ...args)=>_call(method, args, true),
        $callRaw: (options)=>_call(options.method, options.args, options.event, options.optional),
        $rejectPendingCalls,
        get $closed () {
            return $closed;
        },
        get $meta () {
            return options.meta;
        },
        $close,
        $functions
    };
    if (proxify) rpc = new Proxy({}, {
        get (_, method) {
            if (Object.hasOwn(builtinMethods, method)) return builtinMethods[method];
            if (method === "then" && !eventNames.includes("then") && !("then" in $functions)) return void 0;
            const sendEvent = (...args)=>_call(method, args, true);
            if (eventNames.includes(method)) {
                sendEvent.asEvent = sendEvent;
                return sendEvent;
            }
            const sendCall = (...args)=>_call(method, args, false);
            sendCall.asEvent = sendEvent;
            return sendCall;
        }
    });
    else rpc = builtinMethods;
    function $close(customError) {
        $closed = true;
        _rpcPromiseMap.forEach(({ reject, method })=>{
            const error = /* @__PURE__ */ new Error(`[birpc] rpc is closed, cannot call "${method}"`);
            if (customError) {
                customError.cause ??= error;
                return reject(customError);
            }
            reject(error);
        });
        _rpcPromiseMap.clear();
        off(onMessage);
    }
    function $rejectPendingCalls(handler) {
        const handlerResults = Array.from(_rpcPromiseMap.values()).map(({ method, reject })=>{
            if (!handler) return reject(/* @__PURE__ */ new Error(`[birpc]: rejected pending call "${method}".`));
            return handler({
                method,
                reject
            });
        });
        _rpcPromiseMap.clear();
        return handlerResults;
    }
    async function onMessage(data, ...extra) {
        let msg;
        try {
            msg = deserialize(data);
        } catch (e) {
            if (options.onGeneralError?.call(rpc, e) !== true) throw e;
            return;
        }
        if (msg.t === "q") {
            const { m: method, a: args, o: optional } = msg;
            let result, error;
            let fn = await (resolver ? resolver.call(rpc, method, $functions[method]) : $functions[method]);
            if (optional) fn ||= ()=>void 0;
            if (!fn) error = /* @__PURE__ */ new Error(`[birpc] function "${method}" not found`);
            else try {
                result = await fn.apply(bind === "rpc" ? rpc : $functions, args);
            } catch (e) {
                error = e;
            }
            if (msg.i) {
                if (error && options.onFunctionError) {
                    if (options.onFunctionError.call(rpc, error, method, args) === true) return;
                }
                if (!error) try {
                    await post(serialize({
                        t: "s",
                        i: msg.i,
                        r: result
                    }), ...extra);
                    return;
                } catch (e) {
                    error = e;
                    if (options.onGeneralError?.call(rpc, e, method, args) !== true) throw e;
                }
                try {
                    await post(serialize({
                        t: "s",
                        i: msg.i,
                        e: error
                    }), ...extra);
                } catch (e) {
                    if (options.onGeneralError?.call(rpc, e, method, args) !== true) throw e;
                }
            }
        } else {
            const { i: ack, r: result, e: error } = msg;
            const promise = _rpcPromiseMap.get(ack);
            if (promise) {
                clearTimeout(promise.timeoutId);
                if (error) promise.reject(error);
                else promise.resolve(result);
            }
            _rpcPromiseMap.delete(ack);
        }
    }
    _promiseInit = on(onMessage);
    return rpc;
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.D5jWOaqm.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "S",
    ()=>Snapshots,
    "T",
    ()=>TestRunner,
    "a",
    ()=>assert,
    "b",
    ()=>assertType,
    "c",
    ()=>createExpect,
    "d",
    ()=>inject,
    "e",
    ()=>vitest,
    "g",
    ()=>globalExpect,
    "i",
    ()=>index,
    "s",
    ()=>should,
    "v",
    ()=>vi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/run.zBhXlcZQ.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/utils.DYj33du9.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/source-map.DPHGMWvM.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/spy.BO0hTE3G.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/pathe.M-eThtNZ.zq3TM4NT.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.Or9psEGe.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/display.Cj2h2zsY.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/tinyrainbow.Do8I1XRG.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/chai@6.3.0/node_modules/chai/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/task-utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$plugins$2e$BPruPOR8$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/plugins.BPruPOR8.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/rawSnapshot.DvoRLRNr.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$CAmut2NG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.CAmut2NG.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tinybench$40$6$2e$2$2e$5$2f$node_modules$2f$tinybench$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tinybench@6.2.5/node_modules/tinybench/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rpc$2e$CNYWPa97$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/rpc.CNYWPa97.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$expect$2d$type$40$1$2e$4$2e$0$2f$node_modules$2f$expect$2d$type$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/expect-type@1.4.0/node_modules/expect-type/dist/index.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function isSameStackPosition(x, y) {
    return x.file === y.file && x.column === y.column && x.line === y.line;
}
class SnapshotState {
    testFilePath;
    snapshotPath;
    _counters = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"]();
    _dirty;
    _updateSnapshot;
    _snapshotData;
    _initialData;
    _inlineSnapshots;
    _inlineSnapshotStacks;
    _testIdToKeys = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["D"](()=>[]);
    _rawSnapshots;
    _rawSnapshotFiles = /* @__PURE__ */ new Set();
    _uncheckedKeys;
    _snapshotFormat;
    _environment;
    _fileExists;
    expand;
    // getter/setter for jest-image-snapshot compat
    // https://github.com/vitest-dev/vitest/issues/7322
    _added = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"]();
    _matched = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"]();
    _unmatched = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"]();
    _updated = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["C"]();
    get added() {
        return this._added;
    }
    set added(value) {
        this._added._total = value;
    }
    get matched() {
        return this._matched;
    }
    set matched(value) {
        this._matched._total = value;
    }
    get unmatched() {
        return this._unmatched;
    }
    set unmatched(value) {
        this._unmatched._total = value;
    }
    get updated() {
        return this._updated;
    }
    set updated(value) {
        this._updated._total = value;
    }
    constructor(testFilePath, snapshotPath, fileData, options){
        this.testFilePath = testFilePath;
        this.snapshotPath = snapshotPath;
        const data = fileData ?? Object.create(null);
        this._fileExists = fileData != null;
        const update = options.updateSnapshot;
        const dirty = (update === "all" || update === "new") && fileData != null;
        this._initialData = {
            ...data
        };
        this._snapshotData = {
            ...data
        };
        this._dirty = dirty;
        this._inlineSnapshots = [];
        this._inlineSnapshotStacks = [];
        this._rawSnapshots = [];
        this._uncheckedKeys = new Set(Object.keys(this._snapshotData));
        this.expand = options.expand || false;
        this._updateSnapshot = options.updateSnapshot;
        this._snapshotFormat = {
            printBasicPrototype: false,
            escapeString: false,
            // more generous safety cap 128MB (same as Node's util.inspect)
            // instead of tighter pretty-format default 1MB
            // since users can purposely save large snapshot to a dedicated file.
            maxOutputLength: 2 ** 27,
            ...options.snapshotFormat
        };
        this._environment = options.snapshotEnvironment;
    }
    static async create(testFilePath, options) {
        const environment = options.snapshotEnvironment;
        const snapshotPath = await environment.resolvePath(testFilePath);
        let fileData;
        if (environment.readSnapshotFileData) fileData = await environment.readSnapshotFileData(snapshotPath);
        else {
            const content = await environment.readSnapshotFile(snapshotPath);
            fileData = content != null ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])(snapshotPath, content) : null;
        }
        return new SnapshotState(testFilePath, snapshotPath, fileData, options);
    }
    get snapshotUpdateState() {
        return this._updateSnapshot;
    }
    get environment() {
        return this._environment;
    }
    markSnapshotsAsCheckedForTest(testName) {
        this._uncheckedKeys.forEach((uncheckedKey)=>{
            // skip snapshots with following keys
            //   testName n
            //   testName > xxx n (this is for toMatchSnapshot("xxx") API)
            if (uncheckedKey.startsWith(testName) && /^ \d+$|^ > /.test(uncheckedKey.slice(testName.length))) this._uncheckedKeys.delete(uncheckedKey);
        });
    }
    clearTest(testId) {
        // clear inline
        this._inlineSnapshots = this._inlineSnapshots.filter((s)=>s.testId !== testId);
        this._inlineSnapshotStacks = this._inlineSnapshotStacks.filter((s)=>s.testId !== testId);
        // clear file
        for (const key of this._testIdToKeys.get(testId)){
            const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"])(key);
            const count = this._counters.get(name);
            if (count > 0) {
                if (key in this._initialData) this._snapshotData[key] = this._initialData[key];
                else delete this._snapshotData[key];
                this._counters.set(name, count - 1);
            }
        }
        this._testIdToKeys.delete(testId);
        // clear stats
        this.added.delete(testId);
        this.updated.delete(testId);
        this.matched.delete(testId);
        this.unmatched.delete(testId);
    }
    _inferInlineSnapshotStack(stacks) {
        // if called inside resolves/rejects, stacktrace is different
        const promiseIndex = stacks.findIndex((i)=>i.method.match(/__VITEST_(RESOLVES|REJECTS)__/));
        if (promiseIndex !== -1) return stacks[promiseIndex + 3];
        // support poll + inline snapshot
        const pollChainIndex = stacks.findIndex((i)=>i.method.match(/__VITEST_POLL_CHAIN__/));
        if (pollChainIndex !== -1) return stacks[pollChainIndex + 1];
        // inline snapshot function can be named __INLINE_SNAPSHOT_OFFSET_<n>__
        // to specify a custom stack offset
        for(let i = 0; i < stacks.length; i++){
            const match = stacks[i].method.match(/__INLINE_SNAPSHOT_OFFSET_(\d+)__/);
            if (match) return stacks[i + Number(match[1])] ?? null;
        }
        // custom matcher registered via expect.extend() — the wrapper function
        // in jest-extend.ts is named __VITEST_EXTEND_ASSERTION__
        const customMatcherIndex = stacks.findIndex((i)=>i.method.includes("__VITEST_EXTEND_ASSERTION__"));
        if (customMatcherIndex !== -1) return stacks[customMatcherIndex + 3] ?? null;
        // inline snapshot function is called __INLINE_SNAPSHOT__
        // in integrations/snapshot/chai.ts
        const stackIndex = stacks.findIndex((i)=>i.method.includes("__INLINE_SNAPSHOT__"));
        return stackIndex !== -1 ? stacks[stackIndex + 2] : null;
    }
    _addSnapshot(key, receivedSerialized, options) {
        this._dirty = true;
        if (options.stack) this._inlineSnapshots.push({
            ...options.stack,
            snapshot: receivedSerialized,
            testId: options.testId,
            assertionName: options.assertionName
        });
        else if (options.rawSnapshot) this._rawSnapshots.push({
            ...options.rawSnapshot,
            snapshot: receivedSerialized
        });
        else this._snapshotData[key] = receivedSerialized;
    }
    _resolveKey(testId, testName, key) {
        this._counters.increment(testName);
        const count = this._counters.get(testName);
        if (!key) key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(testName, count);
        this._testIdToKeys.get(testId).push(key);
        return {
            key,
            count
        };
    }
    _resolveInlineStack(options) {
        const { testId, snapshot, assertionName, error } = options;
        const stacks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])(error, {
            ignoreStackEntries: []
        });
        const _stack = this._inferInlineSnapshotStack(stacks);
        if (!_stack) {
            const message = stacks.map((s)=>`  ${s.file}:${s.line}:${s.column}${s.method ? ` (${s.method})` : ""}`).join("\n");
            throw new Error(`@vitest/snapshot: Couldn't infer stack frame for inline snapshot.\n${message}`);
        }
        const stack = this.environment.processStackTrace?.(_stack) || _stack;
        // removing 1 column, because source map points to the wrong
        // location for js files, but `column-1` points to the same in both js/ts
        // https://github.com/vitejs/vite/issues/8657
        stack.column--;
        // reject multiple inline snapshots at the same location if snapshot is different
        const snapshotsWithSameStack = this._inlineSnapshotStacks.filter((s)=>isSameStackPosition(s, stack));
        if (snapshotsWithSameStack.length > 0) {
            // ensure only one snapshot will be written at the same location
            this._inlineSnapshots = this._inlineSnapshots.filter((s)=>!isSameStackPosition(s, stack));
            const differentSnapshot = snapshotsWithSameStack.find((s)=>s.snapshot !== snapshot);
            if (differentSnapshot) throw Object.assign(/* @__PURE__ */ new Error(`${assertionName} with different snapshots cannot be called at the same location`), {
                actual: snapshot,
                expected: differentSnapshot.snapshot
            });
        }
        this._inlineSnapshotStacks.push({
            ...stack,
            testId,
            snapshot
        });
        return stack;
    }
    _reconcile(opts) {
        // These are the conditions on when to write snapshots:
        //  * There's no snapshot file in a non-CI environment.
        //  * There is a snapshot file and we decided to update the snapshot.
        //  * There is a snapshot file, but it doesn't have this snapshot.
        // These are the conditions on when not to write snapshots:
        //  * The update flag is set to 'none'.
        //  * There's no snapshot file or a file without this snapshot on a CI environment.
        if (opts.hasSnapshot && this._updateSnapshot === "all" || (!opts.hasSnapshot || !opts.snapshotIsPersisted) && (this._updateSnapshot === "new" || this._updateSnapshot === "all")) {
            if (this._updateSnapshot === "all") {
                if (!opts.pass) {
                    if (opts.hasSnapshot) this.updated.increment(opts.testId);
                    else this.added.increment(opts.testId);
                    this._addSnapshot(opts.key, opts.addValue, {
                        stack: opts.stack,
                        testId: opts.testId,
                        rawSnapshot: opts.rawSnapshot,
                        assertionName: opts.assertionName
                    });
                } else this.matched.increment(opts.testId);
            } else {
                this._addSnapshot(opts.key, opts.addValue, {
                    stack: opts.stack,
                    testId: opts.testId,
                    rawSnapshot: opts.rawSnapshot,
                    assertionName: opts.assertionName
                });
                this.added.increment(opts.testId);
            }
            return {
                actual: "",
                count: opts.count,
                expected: "",
                key: opts.key,
                pass: true
            };
        } else if (!opts.pass) {
            this.unmatched.increment(opts.testId);
            return {
                actual: opts.actualDisplay,
                count: opts.count,
                expected: opts.expectedDisplay,
                key: opts.key,
                pass: false,
                update: this._createUpdate(opts)
            };
        } else {
            this.matched.increment(opts.testId);
            return {
                actual: "",
                count: opts.count,
                expected: "",
                key: opts.key,
                pass: true
            };
        }
    }
    _createUpdate(opts) {
        if (opts.stack) return {
            type: "inline",
            file: opts.stack.file,
            line: opts.stack.line,
            column: opts.stack.column,
            snapshot: opts.addValue,
            testId: opts.testId,
            assertionName: opts.assertionName
        };
        if (opts.rawSnapshot) return {
            type: "raw",
            file: opts.rawSnapshot.file,
            readonly: opts.rawSnapshot.readonly,
            snapshot: opts.addValue
        };
        return {
            type: "file",
            file: this.snapshotPath,
            key: opts.key,
            snapshot: opts.addValue
        };
    }
    async save() {
        const hasExternalSnapshots = Object.keys(this._snapshotData).length;
        const hasInlineSnapshots = this._inlineSnapshots.length;
        const hasRawSnapshots = this._rawSnapshots.length;
        const isEmpty = !hasExternalSnapshots && !hasInlineSnapshots && !hasRawSnapshots;
        const status = {
            deleted: false,
            saved: false
        };
        if ((this._dirty || this._uncheckedKeys.size) && !isEmpty) {
            if (hasExternalSnapshots) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(this._environment, this._snapshotData, this.snapshotPath);
                this._fileExists = true;
            }
            if (hasInlineSnapshots) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(this._environment, this._inlineSnapshots);
            if (hasRawSnapshots) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(this._environment, this._rawSnapshots);
            status.saved = true;
        } else if (!hasExternalSnapshots && this._fileExists) {
            if (this._updateSnapshot === "all") {
                await this._environment.removeSnapshotFile(this.snapshotPath);
                this._fileExists = false;
            }
            status.deleted = true;
        }
        return status;
    }
    getUncheckedCount() {
        return this._uncheckedKeys.size || 0;
    }
    getUncheckedKeys() {
        return Array.from(this._uncheckedKeys);
    }
    removeUncheckedKeys() {
        if (this._updateSnapshot === "all" && this._uncheckedKeys.size) {
            this._dirty = true;
            this._uncheckedKeys.forEach((key)=>delete this._snapshotData[key]);
            this._uncheckedKeys.clear();
        }
    }
    probeExpectedSnapshot(options) {
        const count = this._counters.get(options.testName) + 1;
        const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(options.testName, count);
        return {
            key,
            count,
            data: options?.isInline ? options.inlineSnapshot : this._snapshotData[key],
            markAsChecked: ()=>{
                this._counters.increment(options.testName);
                this._testIdToKeys.get(options.testId).push(key);
                this._uncheckedKeys.delete(key);
            }
        };
    }
    match({ testId, testName, received, key, inlineSnapshot, isInline, error, rawSnapshot, assertionName }) {
        const resolved = this._resolveKey(testId, testName, key);
        key = resolved.key;
        const count = resolved.count;
        // Do not mark the snapshot as "checked" if the snapshot is inline and
        // there's an external snapshot. This way the external snapshot can be
        // removed with `--updateSnapshot`.
        if (!(isInline && this._snapshotData[key] !== void 0)) this._uncheckedKeys.delete(key);
        let receivedSerialized = rawSnapshot && typeof received === "string" ? received : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(received, void 0, this._snapshotFormat);
        if (!rawSnapshot) receivedSerialized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"])(receivedSerialized);
        if (rawSnapshot) {
            this._rawSnapshotFiles.add(rawSnapshot.file);
            // normalize EOL when snapshot contains CRLF but received is LF
            if (rawSnapshot.content && /\r\n/.test(rawSnapshot.content) && !/\r\n/.test(receivedSerialized)) rawSnapshot.content = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"])(rawSnapshot.content);
        }
        const expected = isInline ? inlineSnapshot : rawSnapshot ? rawSnapshot.content : this._snapshotData[key];
        const expectedTrimmed = rawSnapshot ? expected : expected?.trim();
        const pass = expectedTrimmed === (rawSnapshot ? receivedSerialized : receivedSerialized.trim());
        const hasSnapshot = expected !== void 0;
        const snapshotIsPersisted = isInline || this._fileExists || rawSnapshot && rawSnapshot.content != null;
        if (pass && !isInline && !rawSnapshot) // When the file is re-saved (because other snapshots changed), the JS
        // round-trip can lose proper escaping. Refresh in-memory data with the
        // freshly serialized string so the file is written correctly.
        // _reconcile does not write _snapshotData on pass, so this is the only
        // place it gets refreshed. Domain snapshots skip this because the stored
        // value may contain match patterns that differ from the received output.
        this._snapshotData[key] = receivedSerialized;
        const stack = isInline ? this._resolveInlineStack({
            testId,
            snapshot: receivedSerialized,
            assertionName: assertionName || "toMatchInlineSnapshot",
            error: error || /* @__PURE__ */ new Error("snapshot")
        }) : void 0;
        return this._reconcile({
            testId,
            key,
            count,
            pass,
            hasSnapshot,
            snapshotIsPersisted: !!snapshotIsPersisted,
            addValue: receivedSerialized,
            actualDisplay: rawSnapshot ? receivedSerialized : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])(receivedSerialized),
            expectedDisplay: expectedTrimmed !== void 0 ? rawSnapshot ? expectedTrimmed : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])(expectedTrimmed) : void 0,
            stack,
            rawSnapshot,
            assertionName
        });
    }
    processDomainSnapshot({ testId, received, expectedSnapshot, matchResult, isInline, error, assertionName }) {
        const stack = isInline ? this._resolveInlineStack({
            testId,
            snapshot: received,
            assertionName,
            error: error || /* @__PURE__ */ new Error("STACK_TRACE_ERROR")
        }) : void 0;
        const actualResolved = matchResult?.resolved ?? received;
        const expectedResolved = matchResult?.expected ?? expectedSnapshot.data;
        return this._reconcile({
            testId,
            key: expectedSnapshot.key,
            count: expectedSnapshot.count,
            pass: matchResult?.pass ?? false,
            hasSnapshot: expectedSnapshot.data !== void 0,
            snapshotIsPersisted: isInline ? true : this._fileExists,
            addValue: actualResolved,
            actualDisplay: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])(actualResolved),
            expectedDisplay: expectedResolved !== void 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])(expectedResolved) : void 0,
            stack,
            assertionName
        });
    }
    /**
	* The snapshot file, if the test file stores snapshots in it, and every asserted file snapshot.
	*/ getSnapshotFiles() {
        const files = Array.from(this._rawSnapshotFiles);
        if (this._fileExists || Object.keys(this._snapshotData).length) files.unshift(this.snapshotPath);
        return files;
    }
    async pack() {
        const snapshot = {
            filepath: this.testFilePath,
            added: 0,
            fileDeleted: false,
            matched: 0,
            unchecked: 0,
            uncheckedKeys: [],
            unmatched: 0,
            updated: 0
        };
        const uncheckedCount = this.getUncheckedCount();
        const uncheckedKeys = this.getUncheckedKeys();
        if (uncheckedCount) this.removeUncheckedKeys();
        const status = await this.save();
        snapshot.fileDeleted = status.deleted;
        snapshot.added = this.added.total();
        snapshot.matched = this.matched.total();
        snapshot.unmatched = this.unmatched.total();
        snapshot.updated = this.updated.total();
        snapshot.unchecked = !status.deleted ? uncheckedCount : 0;
        snapshot.uncheckedKeys = Array.from(uncheckedKeys);
        return snapshot;
    }
}
function createMismatchError(message, expand, actual, expected) {
    const error = new Error(message);
    Object.defineProperty(error, "actual", {
        value: actual,
        enumerable: true,
        configurable: true,
        writable: true
    });
    Object.defineProperty(error, "expected", {
        value: expected,
        enumerable: true,
        configurable: true,
        writable: true
    });
    Object.defineProperty(error, "diffOptions", {
        value: {
            expand
        }
    });
    return error;
}
class SnapshotClient {
    options;
    snapshotStateMap = /* @__PURE__ */ new Map();
    constructor(options = {}){
        this.options = options;
    }
    async setup(filepath, options) {
        if (this.snapshotStateMap.has(filepath)) return;
        this.snapshotStateMap.set(filepath, await SnapshotState.create(filepath, options));
    }
    async finish(filepath) {
        const result = await this.getSnapshotState(filepath).pack();
        this.snapshotStateMap.delete(filepath);
        return result;
    }
    skipTest(filepath, testName) {
        this.getSnapshotState(filepath).markSnapshotsAsCheckedForTest(testName);
    }
    clearTest(filepath, testId) {
        this.getSnapshotState(filepath).clearTest(testId);
    }
    getSnapshotState(filepath) {
        const state = this.snapshotStateMap.get(filepath);
        if (!state) throw new Error(`The snapshot state for '${filepath}' is not found. Did you call 'SnapshotClient.setup()'?`);
        return state;
    }
    match(options) {
        const { filepath, name, testId = name, message, isInline = false, properties, inlineSnapshot, error, errorMessage, rawSnapshot, assertionName } = options;
        let { received } = options;
        if (!filepath) throw new Error("Snapshot cannot be used outside of test");
        const snapshotState = this.getSnapshotState(filepath);
        if (rawSnapshot?.file === snapshotState.snapshotPath) // note that this hard rejection is best-effort in a sense that,
        // if `toMatchFileSnapshot` is called with a different test file's snapshot path,
        // this check will not catch it.
        throw new Error(`File snapshot cannot use the same path as the test snapshot file: ${rawSnapshot.file}`);
        const testName = [
            name,
            ...message ? [
                message
            ] : []
        ].join(" > ");
        // Probe first so we can mark as checked even on early return
        const expectedSnapshot = snapshotState.probeExpectedSnapshot({
            testName,
            testId,
            isInline,
            inlineSnapshot
        });
        if (typeof properties === "object") {
            if (typeof received !== "object" || !received) {
                expectedSnapshot.markAsChecked();
                throw new Error("Received value must be an object when the matcher has properties");
            }
            let propertiesPass;
            try {
                propertiesPass = this.options.isEqual?.(received, properties) ?? false;
            } catch (err) {
                expectedSnapshot.markAsChecked();
                throw err;
            }
            if (!propertiesPass) {
                expectedSnapshot.markAsChecked();
                return {
                    pass: false,
                    message: ()=>errorMessage || "Snapshot properties mismatched",
                    actual: received,
                    expected: properties
                };
            }
            received = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(received, properties);
        }
        const { actual, expected, key, pass, update } = snapshotState.match({
            testId,
            testName,
            received,
            isInline,
            error,
            inlineSnapshot,
            rawSnapshot,
            assertionName
        });
        return {
            pass,
            message: ()=>`Snapshot \`${key || "unknown"}\` mismatched`,
            actual: rawSnapshot ? actual : actual?.trim(),
            expected: rawSnapshot ? expected : expected?.trim(),
            meta: createMatchMeta(key, update)
        };
    }
    assert(options) {
        const result = this.match(options);
        if (!result.pass) {
            const snapshotState = this.getSnapshotState(options.filepath);
            throw createMismatchError(result.message(), snapshotState.expand, result.actual, result.expected);
        }
    }
    matchDomain(options) {
        const { received, filepath, name, testId = name, message, adapter, isInline = false, inlineSnapshot, error, assertionName } = options;
        if (!filepath) throw new Error("Snapshot cannot be used outside of test");
        const captured = adapter.capture(received);
        const rendered = adapter.render(captured);
        const snapshotState = this.getSnapshotState(filepath);
        const testName = [
            name,
            ...message ? [
                message
            ] : []
        ].join(" > ");
        const expectedSnapshot = snapshotState.probeExpectedSnapshot({
            testName,
            testId,
            isInline,
            inlineSnapshot
        });
        expectedSnapshot.markAsChecked();
        const matchResult = expectedSnapshot.data !== void 0 ? adapter.match(captured, adapter.parseExpected(expectedSnapshot.data)) : void 0;
        const { actual, expected, key, pass, update } = snapshotState.processDomainSnapshot({
            testId,
            received: rendered,
            expectedSnapshot,
            matchResult,
            isInline,
            error,
            assertionName
        });
        return {
            pass,
            message: ()=>`Snapshot \`${key}\` mismatched`,
            actual: actual?.trim(),
            expected: expected?.trim(),
            meta: createMatchMeta(key, update)
        };
    }
    async pollMatchDomain(options) {
        const { poll, filepath, name, testId = name, message, adapter, isInline = false, inlineSnapshot, error, timeout = 1e3, interval = 50, assertionName } = options;
        if (!filepath) throw new Error("Snapshot cannot be used outside of test");
        const snapshotState = this.getSnapshotState(filepath);
        const testName = [
            name,
            ...message ? [
                message
            ] : []
        ].join(" > ");
        const expectedSnapshot = snapshotState.probeExpectedSnapshot({
            testName,
            testId,
            isInline,
            inlineSnapshot
        });
        const reference = expectedSnapshot.data !== void 0 && snapshotState.snapshotUpdateState !== "all" ? adapter.parseExpected(expectedSnapshot.data) : void 0;
        const timeoutController = new AbortController();
        const stableResult = await getStableSnapshot({
            adapter,
            poll: ()=>poll({
                    signal: timeoutController.signal
                }),
            interval,
            timedOut: timeout > 0 ? new Promise((r)=>setTimeout(()=>{
                    timeoutController.abort();
                    r();
                }, timeout)) : void 0,
            match: reference ? (captured)=>adapter.match(captured, reference).pass : void 0
        });
        expectedSnapshot.markAsChecked();
        if (stableResult?.rendered === void 0) {
            // the original caller `expect.poll` later manipulates error via `throwWithCause`,
            // so here we can directly throw `lastPollError` if exists.
            if (stableResult?.lastPollError) throw stableResult.lastPollError;
            return {
                pass: false,
                message: ()=>`poll() did not produce a stable snapshot within the timeout`
            };
        }
        // TODO: should `all` mode ignore parse error?
        // Silently hiding the error and creating snapshot full scratch isn't good either.
        // Users can fix or purge the broken snapshot manually and that decision affects how domain snapshot gets updated.
        const matchResult = expectedSnapshot.data !== void 0 ? adapter.match(stableResult.captured, adapter.parseExpected(expectedSnapshot.data)) : void 0;
        const { actual, expected, key, pass, update } = snapshotState.processDomainSnapshot({
            testId,
            received: stableResult.rendered,
            expectedSnapshot,
            matchResult,
            isInline,
            error,
            assertionName
        });
        return {
            pass,
            message: ()=>`Snapshot \`${key}\` mismatched`,
            actual: actual?.trim(),
            expected: expected?.trim(),
            meta: createMatchMeta(key, update)
        };
    }
    async assertRaw(options) {
        if (!options.rawSnapshot) throw new Error("Raw snapshot is required");
        const { filepath, rawSnapshot } = options;
        if (rawSnapshot.content == null) {
            if (!filepath) throw new Error("Snapshot cannot be used outside of test");
            const snapshotState = this.getSnapshotState(filepath);
            // save the filepath, so it don't lose even if the await make it out-of-context
            options.filepath ||= filepath;
            // resolve and read the raw snapshot file
            rawSnapshot.file = await snapshotState.environment.resolveRawPath(filepath, rawSnapshot.file);
            rawSnapshot.content = await snapshotState.environment.readSnapshotFile(rawSnapshot.file) ?? void 0;
        }
        return this.assert(options);
    }
    clear() {
        this.snapshotStateMap.clear();
    }
}
/**
* Polls repeatedly until the value reaches a stable state.
*
* Compares consecutive rendered outputs from the current session —
* when two consecutive polls produce the same rendered string,
* the value is considered stable.
*
* Every `await` (poll call, interval delay) races against `timedOut`
* so that hanging polls and delays are interrupted.
*/ async function getStableSnapshot({ adapter, poll, interval, timedOut, match }) {
    let lastRendered;
    let lastPollError;
    let lastStable;
    while(true){
        try {
            const pollResult = await raceWith$1(Promise.resolve(poll()), timedOut);
            if (!pollResult.ok) break;
            const captured = adapter.capture(pollResult.value);
            const rendered = adapter.render(captured);
            if (lastRendered !== void 0 && rendered === lastRendered) {
                lastStable = {
                    captured,
                    rendered
                };
                if (!match || match(captured)) break;
            } else {
                lastRendered = rendered;
                lastStable = void 0;
            }
        } catch (pollError) {
            // poll() threw — reset stability baseline and retry
            lastRendered = void 0;
            lastStable = void 0;
            lastPollError = pollError;
        }
        if (!(await raceWith$1(new Promise((r)=>setTimeout(r, interval)), timedOut)).ok) break;
    }
    return {
        ...lastStable,
        lastPollError
    };
}
/** Type-safe `Promise.race` — tells you which promise won. */ function raceWith$1(promise, other) {
    const left = promise.then((value)=>({
            ok: true,
            value
        }));
    if (!other) return left;
    return Promise.race([
        left,
        other.then((value)=>({
                ok: false,
                value
            }))
    ]);
}
function createMatchMeta(key, update) {
    return update && {
        type: "snapshot",
        key,
        update
    };
}
const ChaiStyleAssertions = (chai, utils)=>{
    function defProperty(name, delegateTo) {
        utils.addProperty(chai.Assertion.prototype, name, function() {
            const jestMethod = chai.Assertion.prototype[delegateTo];
            if (!jestMethod) throw new Error(`Cannot delegate to ${String(delegateTo)}: method not found. Ensure JestChaiExpect plugin is loaded first.`);
            return jestMethod.call(this);
        });
    }
    function defPropertyWithArgs(name, delegateTo, ...args) {
        utils.addProperty(chai.Assertion.prototype, name, function() {
            const jestMethod = chai.Assertion.prototype[delegateTo];
            if (!jestMethod) throw new Error(`Cannot delegate to ${String(delegateTo)}: method not found. Ensure JestChaiExpect plugin is loaded first.`);
            return jestMethod.call(this, ...args);
        });
    }
    function defMethod(name, delegateTo) {
        utils.addMethod(chai.Assertion.prototype, name, function(...args) {
            const jestMethod = chai.Assertion.prototype[delegateTo];
            if (!jestMethod) throw new Error(`Cannot delegate to ${String(delegateTo)}: method not found. Ensure JestChaiExpect plugin is loaded first.`);
            return jestMethod.call(this, ...args);
        });
    }
    // API to (somewhat) mirror sinon-chai
    // https://github.com/chaijs/sinon-chai
    defProperty("called", "toHaveBeenCalled");
    defProperty("calledOnce", "toHaveBeenCalledOnce");
    defPropertyWithArgs("calledTwice", "toHaveBeenCalledTimes", 2);
    defPropertyWithArgs("calledThrice", "toHaveBeenCalledTimes", 3);
    defMethod("callCount", "toHaveBeenCalledTimes");
    defMethod("calledWith", "toHaveBeenCalledWith");
    defMethod("calledOnceWith", "toHaveBeenCalledExactlyOnceWith");
    defMethod("lastCalledWith", "toHaveBeenLastCalledWith");
    defMethod("nthCalledWith", "toHaveBeenNthCalledWith");
    defMethod("returned", "toHaveReturnedWith");
    defMethod("returnedWith", "toHaveReturnedWith");
    defMethod("returnedTimes", "toHaveReturnedTimes");
    defMethod("lastReturnedWith", "toHaveLastReturnedWith");
    defMethod("nthReturnedWith", "toHaveNthReturnedWith");
    defMethod("calledBefore", "toHaveBeenCalledBefore");
    defMethod("calledAfter", "toHaveBeenCalledAfter");
// TODO: implement
// defMethod('thrown', 'toHaveThrown')
};
const MATCHERS_OBJECT = Symbol.for("matchers-object");
const JEST_MATCHERS_OBJECT = Symbol.for("$$jest-matchers-object");
const GLOBAL_EXPECT = Symbol.for("expect-global");
const ASYMMETRIC_MATCHERS_OBJECT = Symbol.for("asymmetric-matchers-object");
// selectively ported from https://github.com/jest-community/jest-extended
const customMatchers = {
    toSatisfy (actual, expected, message) {
        const { printReceived, printExpected, matcherHint } = this.utils;
        const pass = expected(actual);
        return {
            pass,
            message: ()=>pass ? `\
${matcherHint(".not.toSatisfy", "received", "")}

Expected value to not satisfy:
${message || printExpected(expected)}
Received:
${printReceived(actual)}` : `\
${matcherHint(".toSatisfy", "received", "")}

Expected value to satisfy:
${message || printExpected(expected)}

Received:
${printReceived(actual)}`
        };
    },
    toBeOneOf (actual, expected) {
        const { equals, customTesters } = this;
        const { printReceived, printExpected, matcherHint, iterableEquality } = this.utils;
        const testers = [
            ...customTesters,
            iterableEquality
        ];
        let pass;
        if (Array.isArray(expected)) pass = expected.length === 0 || expected.some((item)=>equals(item, actual, testers));
        else if (expected instanceof Set) pass = expected.size === 0 || expected.has(actual) || [
            ...expected
        ].some((item)=>equals(item, actual, testers));
        else throw new TypeError(`You must provide an array or set to ${matcherHint(".toBeOneOf")}, not '${typeof expected}'.`);
        return {
            pass,
            message: ()=>pass ? `\
${matcherHint(".not.toBeOneOf", "received", "")}

Expected value to not be one of:
${printExpected(expected)}
Received:
${printReceived(actual)}` : `\
${matcherHint(".toBeOneOf", "received", "")}

Expected value to be one of:
${printExpected(expected)}

Received:
${printReceived(actual)}`
        };
    }
};
const EXPECTED_COLOR = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].green;
const RECEIVED_COLOR = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].red;
const INVERTED_COLOR = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].inverse;
const BOLD_WEIGHT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold;
const DIM_COLOR = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].dim;
function matcherHint(matcherName, received = "received", expected = "expected", options = {}) {
    const { comment = "", isDirectExpectCall = false, isNot = false, promise = "", secondArgument = "", expectedColor = EXPECTED_COLOR, receivedColor = RECEIVED_COLOR, secondArgumentColor = EXPECTED_COLOR } = options;
    let hint = "";
    let dimString = "expect";
    if (!isDirectExpectCall && received !== "") {
        hint += DIM_COLOR(`${dimString}(`) + receivedColor(received);
        dimString = ")";
    }
    if (promise !== "") {
        hint += DIM_COLOR(`${dimString}.`) + promise;
        dimString = "";
    }
    if (isNot) {
        hint += `${DIM_COLOR(`${dimString}.`)}not`;
        dimString = "";
    }
    if (matcherName.includes(".")) // Old format: for backward compatibility,
    // especially without promise or isNot options
    dimString += matcherName;
    else {
        // New format: omit period from matcherName arg
        hint += DIM_COLOR(`${dimString}.`) + matcherName;
        dimString = "";
    }
    if (expected === "") dimString += "()";
    else {
        hint += DIM_COLOR(`${dimString}(`) + expectedColor(expected);
        if (secondArgument) hint += DIM_COLOR(", ") + secondArgumentColor(secondArgument);
        dimString = ")";
    }
    if (comment !== "") dimString += ` // ${comment}`;
    if (dimString !== "") hint += DIM_COLOR(dimString);
    return hint;
}
const SPACE_SYMBOL = "·";
// Instead of inverse highlight which now implies a change,
// replace common spaces with middle dot at the end of any line.
function replaceTrailingSpaces(text) {
    return text.replace(/\s+$/gm, (spaces)=>SPACE_SYMBOL.repeat(spaces.length));
}
function printReceived(object) {
    return RECEIVED_COLOR(replaceTrailingSpaces((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(object)));
}
function printExpected(value) {
    return EXPECTED_COLOR(replaceTrailingSpaces((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(value)));
}
function getMatcherUtils() {
    return {
        EXPECTED_COLOR,
        RECEIVED_COLOR,
        INVERTED_COLOR,
        BOLD_WEIGHT,
        DIM_COLOR,
        diff: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"],
        matcherHint,
        printReceived,
        printExpected,
        printDiffOrStringify: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"],
        printWithType
    };
}
function printWithType(name, value, print) {
    const type = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(value);
    return (type !== "null" && type !== "undefined" ? `${name} has type:  ${type}\n` : "") + `${name} has value: ${print(value)}`;
}
function addCustomEqualityTesters(newTesters) {
    if (!Array.isArray(newTesters)) throw new TypeError(`expect.customEqualityTesters: Must be set to an array of Testers. Was given "${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(newTesters)}"`);
    globalThis[JEST_MATCHERS_OBJECT].customEqualityTesters.push(...newTesters);
}
function getCustomEqualityTesters() {
    return globalThis[JEST_MATCHERS_OBJECT].customEqualityTesters;
}
// Extracted out of jasmine 2.5.2
function equals(a, b, customTesters, strictCheck) {
    customTesters = customTesters || [];
    return eq(a, b, [], [], customTesters, strictCheck ? hasKey : hasDefinedKey);
}
function isAsymmetric(obj) {
    return !!obj && typeof obj === "object" && "asymmetricMatch" in obj && isA("Function", obj.asymmetricMatch);
}
function asymmetricMatch(a, b, customTesters) {
    const asymmetricA = isAsymmetric(a);
    const asymmetricB = isAsymmetric(b);
    if (asymmetricA && asymmetricB) return;
    // Asymmetric matchers define their own subset semantics.
    const testers = customTesters.filter((tester)=>!isSubsetEqualityTester(tester));
    if (asymmetricA) return a.asymmetricMatch(b, testers);
    if (asymmetricB) return b.asymmetricMatch(a, testers);
}
// https://github.com/jestjs/jest/blob/905bcbced3d40cdf7aadc4cdf6fb731c4bb3dbe3/packages/expect-utils/src/utils.ts#L509
function isError(value) {
    if (typeof Error.isError === "function") return Error.isError(value);
    switch(Object.prototype.toString.call(value)){
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
            return true;
        default:
            return value instanceof Error;
    }
}
// Equality function lovingly adapted from isEqual in
//   [Underscore](http://underscorejs.org)
function eq(a, b, aStack, bStack, customTesters, hasKey) {
    let result = true;
    const asymmetricResult = asymmetricMatch(a, b, customTesters);
    if (asymmetricResult !== void 0) return asymmetricResult;
    const testerContext = {
        equals
    };
    for(let i = 0; i < customTesters.length; i++){
        const customTesterResult = customTesters[i].call(testerContext, a, b, customTesters);
        if (customTesterResult !== void 0) return customTesterResult;
    }
    if (typeof URL === "function" && a instanceof URL && b instanceof URL) return a.href === b.href;
    if (Object.is(a, b)) return true;
    // A strict comparison is necessary because `null == undefined`.
    if (a === null || b === null) return a === b;
    const className = Object.prototype.toString.call(a);
    if (className !== Object.prototype.toString.call(b)) return false;
    switch(className){
        case "[object Boolean]":
        case "[object String]":
        case "[object Number]":
            if (typeof a !== typeof b) // One is a primitive, one a `new Primitive()`
            return false;
            else if (typeof a !== "object" && typeof b !== "object") // both are proper primitives
            return Object.is(a, b);
            else // both are `new Primitive()`s
            return Object.is(a.valueOf(), b.valueOf());
        case "[object Date]":
            {
                const numA = +a;
                const numB = +b;
                // Coerce dates to numeric primitive values. Dates are compared by their
                // millisecond representations. Note that invalid dates with millisecond representations
                // of `NaN` are equivalent.
                return numA === numB || Number.isNaN(numA) && Number.isNaN(numB);
            }
        // RegExps are compared by their source patterns and flags.
        case "[object RegExp]":
            return a.source === b.source && a.flags === b.flags;
        case "[object Temporal.Instant]":
        case "[object Temporal.ZonedDateTime]":
        case "[object Temporal.PlainDateTime]":
        case "[object Temporal.PlainDate]":
        case "[object Temporal.PlainTime]":
        case "[object Temporal.PlainYearMonth]":
        case "[object Temporal.PlainMonthDay]":
            return a.equals(b);
        case "[object Temporal.Duration]":
            return a.toString() === b.toString();
    }
    if (typeof a !== "object" || typeof b !== "object") return false;
    // Use DOM3 method isEqualNode (IE>=9)
    if (isDomNode(a) && isDomNode(b)) return a.isEqualNode(b);
    // Used to detect circular references.
    let length = aStack.length;
    while(length--)// Linear search. Performance is inversely proportional to the number of
    // unique nested structures.
    // circular references at same depth are equal
    // circular reference is not equal to non-circular one
    if (aStack[length] === a) return bStack[length] === b;
    else if (bStack[length] === b) return false;
    // Add the first object to the stack of traversed objects.
    aStack.push(a);
    bStack.push(b);
    // Recursively compare objects and arrays.
    // Compare array lengths to determine if a deep comparison is necessary.
    if (className === "[object Array]" && a.length !== b.length) return false;
    if (isError(a) && isError(b)) try {
        return isErrorEqual(a, b, aStack, bStack, customTesters, hasKey);
    } finally{
        aStack.pop();
        bStack.pop();
    }
    // Deep compare objects.
    const aKeys = keys(a, hasKey);
    let key;
    let size = aKeys.length;
    // Ensure that both objects contain the same number of properties before comparing deep equality.
    if (keys(b, hasKey).length !== size) return false;
    while(size--){
        key = aKeys[size];
        // Deep compare each member
        result = hasKey(b, key) && eq(a[key], b[key], aStack, bStack, customTesters, hasKey);
        if (!result) return false;
    }
    // Remove the first object from the stack of traversed objects.
    aStack.pop();
    bStack.pop();
    return result;
}
function isErrorEqual(a, b, aStack, bStack, customTesters, hasKey) {
    // https://nodejs.org/docs/latest-v22.x/api/assert.html#comparison-details
    // - [[Prototype]] of objects are compared using the === operator.
    // - Only enumerable "own" properties are considered.
    // - Error names, messages, causes, and errors are always compared, even if these are not enumerable properties. errors is also compared.
    let result = Object.prototype.toString.call(a) === Object.prototype.toString.call(b) && a.name === b.name && a.message === b.message;
    // check Error.cause asymmetrically
    if (typeof b.cause !== "undefined") result &&= eq(a.cause, b.cause, aStack, bStack, customTesters, hasKey);
    // AggregateError.errors
    if (a instanceof AggregateError && b instanceof AggregateError) result &&= eq(a.errors, b.errors, aStack, bStack, customTesters, hasKey);
    // spread to compare enumerable properties
    result &&= eq({
        ...a
    }, {
        ...b
    }, aStack, bStack, customTesters, hasKey);
    return result;
}
function keys(obj, hasKey) {
    const keys = [];
    for(const key in obj)if (hasKey(obj, key)) keys.push(key);
    for (const symbol of Object.getOwnPropertySymbols(obj))if (Object.getOwnPropertyDescriptor(obj, symbol).enumerable) keys.push(symbol);
    return keys;
}
function hasDefinedKey(obj, key) {
    return hasKey(obj, key) && obj[key] !== void 0;
}
function hasKey(obj, key) {
    return Object.hasOwn(obj, key);
}
function isA(typeName, value) {
    return Object.prototype.toString.apply(value) === `[object ${typeName}]`;
}
function isDomNode(obj) {
    return obj !== null && typeof obj === "object" && "nodeType" in obj && typeof obj.nodeType === "number" && "nodeName" in obj && typeof obj.nodeName === "string" && "isEqualNode" in obj && typeof obj.isEqualNode === "function";
}
// SENTINEL constants are from https://github.com/immutable-js/immutable-js
const IS_KEYED_SENTINEL = "@@__IMMUTABLE_KEYED__@@";
const IS_SET_SENTINEL = "@@__IMMUTABLE_SET__@@";
const IS_LIST_SENTINEL = "@@__IMMUTABLE_LIST__@@";
const IS_ORDERED_SENTINEL = "@@__IMMUTABLE_ORDERED__@@";
const IS_RECORD_SYMBOL = "@@__IMMUTABLE_RECORD__@@";
function isImmutableUnorderedKeyed(maybeKeyed) {
    return !!(maybeKeyed && maybeKeyed[IS_KEYED_SENTINEL] && !maybeKeyed[IS_ORDERED_SENTINEL]);
}
function isImmutableUnorderedSet(maybeSet) {
    return !!(maybeSet && maybeSet[IS_SET_SENTINEL] && !maybeSet[IS_ORDERED_SENTINEL]);
}
function isObjectLiteral(source) {
    return source != null && typeof source === "object" && !Array.isArray(source);
}
function isImmutableList(source) {
    return Boolean(source && isObjectLiteral(source) && source[IS_LIST_SENTINEL]);
}
function isImmutableOrderedKeyed(source) {
    return Boolean(source && isObjectLiteral(source) && source[IS_KEYED_SENTINEL] && source[IS_ORDERED_SENTINEL]);
}
function isImmutableOrderedSet(source) {
    return Boolean(source && isObjectLiteral(source) && source[IS_SET_SENTINEL] && source[IS_ORDERED_SENTINEL]);
}
function isImmutableRecord(source) {
    return Boolean(source && isObjectLiteral(source) && source[IS_RECORD_SYMBOL]);
}
/**
* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/ const IteratorSymbol = Symbol.iterator;
function hasIterator(object) {
    return !!(object != null && object[IteratorSymbol]);
}
function isTypedArray(value) {
    return ArrayBuffer.isView(value);
}
function getNonIndexEntries(typedArray) {
    return Object.keys(typedArray).slice(typedArray.length).map((key)=>[
            key,
            Reflect.get(typedArray, key)
        ]);
}
function iterableEquality(a, b, customTesters = [], aStack = [], bStack = []) {
    if (typeof a !== "object" || typeof b !== "object" || Array.isArray(a) || Array.isArray(b) || !hasIterator(a) || !hasIterator(b)) return;
    if (a.constructor !== b.constructor) return false;
    let length = aStack.length;
    while(length--)// Linear search. Performance is inversely proportional to the number of
    // unique nested structures.
    // circular references at same depth are equal
    // circular reference is not equal to non-circular one
    if (aStack[length] === a) return bStack[length] === b;
    aStack.push(a);
    bStack.push(b);
    const filteredCustomTesters = [
        ...customTesters.filter((t)=>t !== iterableEquality),
        iterableEqualityWithStack
    ];
    function iterableEqualityWithStack(a, b) {
        return iterableEquality(a, b, [
            ...customTesters
        ], [
            ...aStack
        ], [
            ...bStack
        ]);
    }
    if (a.size !== void 0) {
        if (a.size !== b.size) return false;
        else if (isA("Set", a) || isImmutableUnorderedSet(a)) {
            let allFound = true;
            for (const aValue of a)if (!b.has(aValue)) {
                let has = false;
                for (const bValue of b)if (equals(aValue, bValue, filteredCustomTesters) === true) has = true;
                if (has === false) {
                    allFound = false;
                    break;
                }
            }
            // Remove the first value from the stack of traversed values.
            aStack.pop();
            bStack.pop();
            return allFound;
        } else if (isA("Map", a) || isImmutableUnorderedKeyed(a)) {
            let allFound = true;
            for (const aEntry of a)if (!b.has(aEntry[0]) || !equals(aEntry[1], b.get(aEntry[0]), filteredCustomTesters)) {
                let has = false;
                for (const bEntry of b){
                    const matchedKey = equals(aEntry[0], bEntry[0], filteredCustomTesters);
                    let matchedValue = false;
                    if (matchedKey === true) matchedValue = equals(aEntry[1], bEntry[1], filteredCustomTesters);
                    if (matchedValue === true) has = true;
                }
                if (has === false) {
                    allFound = false;
                    break;
                }
            }
            // Remove the first value from the stack of traversed values.
            aStack.pop();
            bStack.pop();
            return allFound;
        }
    }
    if (isTypedArray(a) && isTypedArray(b)) {
        if (a.length !== b.length) return false;
        for(let i = 0; i < a.length; i++)if (!Object.is(a[i], b[i]) && !equals(a[i], b[i], filteredCustomTesters)) return false;
        if (!equals(getNonIndexEntries(a), getNonIndexEntries(b), filteredCustomTesters)) return false;
        aStack.pop();
        bStack.pop();
        return true;
    }
    const bIterator = b[IteratorSymbol]();
    for (const aValue of a){
        const nextB = bIterator.next();
        if (nextB.done || !equals(aValue, nextB.value, filteredCustomTesters)) return false;
    }
    if (!bIterator.next().done) return false;
    if (!isImmutableList(a) && !isImmutableOrderedKeyed(a) && !isImmutableOrderedSet(a) && !isImmutableRecord(a)) {
        if (!equals(Object.entries(a), Object.entries(b), filteredCustomTesters)) return false;
    }
    // Remove the first value from the stack of traversed values.
    aStack.pop();
    bStack.pop();
    return true;
}
/**
* Checks if `hasOwnProperty(object, key)` up the prototype chain, stopping at `Object.prototype`.
*/ function hasPropertyInObject(object, key) {
    if (!object || typeof object !== "object" || object === Object.prototype) return false;
    return Object.hasOwn(object, key) || hasPropertyInObject(Object.getPrototypeOf(object), key);
}
function isObjectWithKeys(a) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(a) && !isError(a) && !Array.isArray(a) && !(a instanceof Date) && !(a instanceof Set) && !(a instanceof Map);
}
// Recursive subset testers are closures, so track them by identity.
const subsetEqualityTesters = /* @__PURE__ */ new WeakSet();
function registerSubsetEqualityTester(tester) {
    subsetEqualityTesters.add(tester);
    return tester;
}
function isSubsetEqualityTester(tester) {
    return tester === subsetEquality || subsetEqualityTesters.has(tester);
}
function subsetEquality(object, subset, customTesters = []) {
    const filteredCustomTesters = customTesters.filter((t)=>t !== subsetEquality);
    // subsetEquality needs to keep track of the references
    // it has already visited to avoid infinite loops in case
    // there are circular references in the subset passed to it.
    const subsetEqualityWithContext = (seenReferences = /* @__PURE__ */ new WeakMap())=>registerSubsetEqualityTester((object, subset)=>{
            if (!isObjectWithKeys(subset)) return;
            return Object.keys(subset).every((key)=>{
                if (subset[key] != null && typeof subset[key] === "object") {
                    if (seenReferences.has(subset[key])) return equals(object[key], subset[key], filteredCustomTesters);
                    seenReferences.set(subset[key], true);
                }
                const result = object != null && hasPropertyInObject(object, key) && equals(object[key], subset[key], [
                    ...filteredCustomTesters,
                    subsetEqualityWithContext(seenReferences)
                ]);
                // The main goal of using seenReference is to avoid circular node on tree.
                // It will only happen within a parent and its child, not a node and nodes next to it (same level)
                // We should keep the reference for a parent and its child only
                // Thus we should delete the reference immediately so that it doesn't interfere
                // other nodes within the same level on tree.
                seenReferences.delete(subset[key]);
                return result;
            });
        });
    return subsetEqualityWithContext()(object, subset);
}
function typeEquality(a, b) {
    if (a == null || b == null || a.constructor === b.constructor) return;
    return false;
}
function arrayBufferEquality(a, b) {
    let dataViewA = a;
    let dataViewB = b;
    if (!(a instanceof DataView && b instanceof DataView)) {
        if (!(a instanceof ArrayBuffer) || !(b instanceof ArrayBuffer)) return;
        try {
            dataViewA = new DataView(a);
            dataViewB = new DataView(b);
        } catch  {
            return;
        }
    }
    // Buffers are not equal when they do not have the same byte length
    if (dataViewA.byteLength !== dataViewB.byteLength) return false;
    // Check if every byte value is equal to each other
    for(let i = 0; i < dataViewA.byteLength; i++)if (dataViewA.getUint8(i) !== dataViewB.getUint8(i)) return false;
    return true;
}
function sparseArrayEquality(a, b, customTesters = []) {
    if (!Array.isArray(a) || !Array.isArray(b)) return;
    // A sparse array [, , 1] will have keys ["2"] whereas [undefined, undefined, 1] will have keys ["0", "1", "2"]
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    return equals(a, b, customTesters.filter((t)=>t !== sparseArrayEquality), true) && equals(aKeys, bKeys);
}
function generateToBeMessage(deepEqualityName, expected = "#{this}", actual = "#{exp}") {
    const toBeMessage = `expected ${expected} to be ${actual} // Object.is equality`;
    if ([
        "toStrictEqual",
        "toEqual"
    ].includes(deepEqualityName)) return `${toBeMessage}\n\nIf it should pass with deep equality, replace "toBe" with "${deepEqualityName}"\n\nExpected: ${expected}\nReceived: serializes to the same string\n`;
    return toBeMessage;
}
function pluralize(word, count) {
    return `${count} ${word}${count === 1 ? "" : "s"}`;
}
function getObjectKeys(object) {
    return [
        ...Object.keys(object),
        ...Object.getOwnPropertySymbols(object).filter((s)=>Object.getOwnPropertyDescriptor(object, s)?.enumerable)
    ];
}
function getObjectSubset(object, subset, customTesters) {
    let stripped = 0;
    const getObjectSubsetWithContext = (seenReferences = /* @__PURE__ */ new WeakMap())=>(object, subset)=>{
            if (Array.isArray(object)) {
                if (Array.isArray(subset) && subset.length === object.length) // The map method returns correct subclass of subset.
                return subset.map((sub, i)=>getObjectSubsetWithContext(seenReferences)(object[i], sub));
            } else if (object instanceof Date) return object;
            else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(object) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(subset)) {
                if (equals(object, subset, [
                    ...customTesters,
                    iterableEquality,
                    subsetEquality
                ])) // return "expected" subset to avoid showing irrelevant toMatchObject diff
                return subset;
                const trimmed = {};
                seenReferences.set(object, trimmed);
                // preserve constructor for toMatchObject diff
                if (typeof object.constructor === "function" && typeof object.constructor.name === "string") Object.defineProperty(trimmed, "constructor", {
                    enumerable: false,
                    value: object.constructor
                });
                for (const key of getObjectKeys(object))if (hasPropertyInObject(subset, key)) trimmed[key] = seenReferences.has(object[key]) ? seenReferences.get(object[key]) : getObjectSubsetWithContext(seenReferences)(object[key], subset[key]);
                else if (!seenReferences.has(object[key])) {
                    stripped += 1;
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(object[key])) stripped += getObjectKeys(object[key]).length;
                    getObjectSubsetWithContext(seenReferences)(object[key], subset[key]);
                }
                if (getObjectKeys(trimmed).length > 0) return trimmed;
            }
            return object;
        };
    return {
        subset: getObjectSubsetWithContext()(object, subset),
        stripped
    };
}
/**
* Detects if an object is a Standard Schema V1 compatible schema
*/ function isStandardSchema(obj) {
    return !!obj && (typeof obj === "object" || typeof obj === "function") && obj["~standard"] && typeof obj["~standard"].validate === "function";
}
if (!Object.hasOwn(globalThis, MATCHERS_OBJECT)) {
    const globalState = /* @__PURE__ */ new WeakMap();
    const matchers = Object.create(null);
    const customEqualityTesters = [];
    const asymmetricMatchers = Object.create(null);
    // `configurable` so that vm pools can strip the accessors from a disposed
    // context: the getters capture the expect state, which would otherwise keep
    // the whole test-file world reachable from the leaked context shell
    Object.defineProperty(globalThis, MATCHERS_OBJECT, {
        configurable: true,
        get: ()=>globalState
    });
    Object.defineProperty(globalThis, JEST_MATCHERS_OBJECT, {
        configurable: true,
        get: ()=>({
                state: globalState.get(globalThis[GLOBAL_EXPECT]),
                matchers,
                customEqualityTesters
            })
    });
    Object.defineProperty(globalThis, ASYMMETRIC_MATCHERS_OBJECT, {
        configurable: true,
        get: ()=>asymmetricMatchers
    });
}
function getState(expect) {
    return globalThis[MATCHERS_OBJECT].get(expect);
}
function setState(state, expect) {
    const map = globalThis[MATCHERS_OBJECT];
    const current = map.get(expect);
    // so it keeps getters from `testPath`
    const next = Object.defineProperties(current || {}, Object.getOwnPropertyDescriptors(state));
    if (!current) map.set(expect, next);
}
class AsymmetricMatcher {
    sample;
    inverse;
    // should have "jest" to be compatible with its ecosystem
    $$typeof = Symbol.for("jest.asymmetricMatcher");
    constructor(sample, inverse = false){
        this.sample = sample;
        this.inverse = inverse;
    }
    getMatcherContext(expect) {
        return {
            ...getState(expect || globalThis[GLOBAL_EXPECT]),
            equals,
            isNot: this.inverse,
            customTesters: getCustomEqualityTesters(),
            utils: {
                ...getMatcherUtils(),
                diff: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"],
                stringify: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"],
                iterableEquality,
                subsetEquality
            }
        };
    }
}
// implement custom chai/loupe inspect for better AssertionError.message formatting
// https://github.com/chaijs/loupe/blob/9b8a6deabcd50adc056a64fb705896194710c5c6/src/index.ts#L29
// @ts-expect-error computed properties is not supported when isolatedDeclarations is enabled
// FIXME: https://github.com/microsoft/TypeScript/issues/61068
AsymmetricMatcher.prototype[Symbol.for("chai/inspect")] = function(options) {
    // minimal pretty-format with simple manual truncation
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(this, options.depth, {
        min: true
    });
    if (result.length <= options.truncate) return result;
    return `${this.toString()}{…}`;
};
class StringContaining extends AsymmetricMatcher {
    constructor(sample, inverse = false){
        if (!isA("String", sample)) throw new Error("Expected is not a string");
        super(sample, inverse);
    }
    asymmetricMatch(other) {
        const result = isA("String", other) && other.includes(this.sample);
        return this.inverse ? !result : result;
    }
    toString() {
        return `String${this.inverse ? "Not" : ""}Containing`;
    }
    getExpectedType() {
        return "string";
    }
}
class Anything extends AsymmetricMatcher {
    asymmetricMatch(other) {
        return other != null;
    }
    toString() {
        return "Anything";
    }
    toAsymmetricMatcher() {
        return "Anything";
    }
}
class ObjectContaining extends AsymmetricMatcher {
    constructor(sample, inverse = false){
        super(sample, inverse);
    }
    getPrototype(obj) {
        if (Object.getPrototypeOf) return Object.getPrototypeOf(obj);
        if (obj.constructor.prototype === obj) return null;
        return obj.constructor.prototype;
    }
    hasProperty(obj, property) {
        if (!obj) return false;
        if (Object.hasOwn(obj, property)) return true;
        return this.hasProperty(this.getPrototype(obj), property);
    }
    getProperties(obj) {
        return [
            ...Object.keys(obj),
            ...Object.getOwnPropertySymbols(obj).filter((s)=>Object.getOwnPropertyDescriptor(obj, s)?.enumerable)
        ];
    }
    asymmetricMatch(other, customTesters) {
        if (typeof this.sample !== "object") throw new TypeError(`You must provide an object to ${this.toString()}, not '${typeof this.sample}'.`);
        let result = true;
        const properties = this.getProperties(this.sample);
        for (const property of properties){
            if (!this.hasProperty(other, property)) {
                result = false;
                break;
            }
            const value = this.sample[property];
            const otherValue = other[property];
            if (!equals(value, otherValue, customTesters)) {
                result = false;
                break;
            }
        }
        return this.inverse ? !result : result;
    }
    toString() {
        return `Object${this.inverse ? "Not" : ""}Containing`;
    }
    getExpectedType() {
        return "object";
    }
}
class ArrayContaining extends AsymmetricMatcher {
    constructor(sample, inverse = false){
        super(sample, inverse);
    }
    asymmetricMatch(other, customTesters) {
        if (!Array.isArray(this.sample)) throw new TypeError(`You must provide an array to ${this.toString()}, not '${typeof this.sample}'.`);
        const result = this.sample.length === 0 || Array.isArray(other) && this.sample.every((item)=>other.some((another)=>equals(item, another, customTesters)));
        return this.inverse ? !result : result;
    }
    toString() {
        return `Array${this.inverse ? "Not" : ""}Containing`;
    }
    getExpectedType() {
        return "array";
    }
}
class Any extends AsymmetricMatcher {
    constructor(sample){
        if (typeof sample === "undefined") throw new TypeError("any() expects to be passed a constructor function. Please pass one or use anything() to match any object.");
        super(sample);
    }
    fnNameFor(func) {
        if (func.name) return func.name;
        const matches = Function.prototype.toString.call(func).match(/^(?:async)?\s*function\s*(?:\*\s*)?([\w$]+)\s*\(/);
        return matches ? matches[1] : "<anonymous>";
    }
    asymmetricMatch(other) {
        if (this.sample === String) return typeof other == "string" || other instanceof String;
        if (this.sample === Number) return typeof other == "number" || other instanceof Number;
        if (this.sample === Function) return typeof other == "function" || typeof other === "function";
        if (this.sample === Boolean) return typeof other == "boolean" || other instanceof Boolean;
        if (this.sample === BigInt) return typeof other == "bigint" || other instanceof BigInt;
        if (this.sample === Symbol) return typeof other == "symbol" || other instanceof Symbol;
        if (this.sample === Object) return typeof other == "object";
        return other instanceof this.sample;
    }
    toString() {
        return "Any";
    }
    getExpectedType() {
        if (this.sample === String) return "string";
        if (this.sample === Number) return "number";
        if (this.sample === Function) return "function";
        if (this.sample === Object) return "object";
        if (this.sample === Boolean) return "boolean";
        return this.fnNameFor(this.sample);
    }
    toAsymmetricMatcher() {
        return `Any<${this.fnNameFor(this.sample)}>`;
    }
}
class StringMatching extends AsymmetricMatcher {
    constructor(sample, inverse = false){
        if (!isA("String", sample) && !isA("RegExp", sample)) throw new Error("Expected is not a String or a RegExp");
        super(new RegExp(sample), inverse);
    }
    asymmetricMatch(other) {
        const result = isA("String", other) && this.sample.test(other);
        return this.inverse ? !result : result;
    }
    toString() {
        return `String${this.inverse ? "Not" : ""}Matching`;
    }
    getExpectedType() {
        return "string";
    }
}
class CloseTo extends AsymmetricMatcher {
    precision;
    constructor(sample, precision = 2, inverse = false){
        if (!isA("Number", sample)) throw new Error("Expected is not a Number");
        if (!isA("Number", precision)) throw new Error("Precision is not a Number");
        super(sample);
        this.inverse = inverse;
        this.precision = precision;
    }
    asymmetricMatch(other) {
        if (!isA("Number", other)) return false;
        let result = false;
        if (other === Number.POSITIVE_INFINITY && this.sample === Number.POSITIVE_INFINITY) result = true;
        else if (other === Number.NEGATIVE_INFINITY && this.sample === Number.NEGATIVE_INFINITY) result = true;
        else result = Math.abs(this.sample - other) < 10 ** -this.precision / 2;
        return this.inverse ? !result : result;
    }
    toString() {
        return `Number${this.inverse ? "Not" : ""}CloseTo`;
    }
    getExpectedType() {
        return "number";
    }
    toAsymmetricMatcher() {
        return [
            this.toString(),
            this.sample,
            `(${pluralize("digit", this.precision)})`
        ].join(" ");
    }
}
class SchemaMatching extends AsymmetricMatcher {
    result;
    constructor(sample, inverse = false){
        if (!isStandardSchema(sample)) throw new TypeError("SchemaMatching expected to receive a Standard Schema.");
        super(sample, inverse);
    }
    asymmetricMatch(other) {
        const result = this.sample["~standard"].validate(other);
        // Check if the result is a Promise (async validation)
        if (result instanceof Promise) throw new TypeError("Async schema validation is not supported in asymmetric matchers.");
        this.result = result;
        const pass = !this.result.issues || this.result.issues.length === 0;
        return this.inverse ? !pass : pass;
    }
    toString() {
        return `Schema${this.inverse ? "Not" : ""}Matching`;
    }
    getExpectedType() {
        return "object";
    }
    toAsymmetricMatcher() {
        const { utils } = this.getMatcherContext();
        if ((this.result?.issues || []).length > 0) return `${this.toString()} ${utils.stringify(this.result, void 0, {
            printBasicPrototype: false
        })}`;
        return this.toString();
    }
}
const JestAsymmetricMatchers = (chai, utils)=>{
    utils.addMethod(chai.expect, "anything", ()=>new Anything());
    utils.addMethod(chai.expect, "any", (expected)=>new Any(expected));
    utils.addMethod(chai.expect, "stringContaining", (expected)=>new StringContaining(expected));
    utils.addMethod(chai.expect, "objectContaining", (expected)=>new ObjectContaining(expected));
    utils.addMethod(chai.expect, "arrayContaining", (expected)=>new ArrayContaining(expected));
    utils.addMethod(chai.expect, "stringMatching", (expected)=>new StringMatching(expected));
    utils.addMethod(chai.expect, "closeTo", (expected, precision)=>new CloseTo(expected, precision));
    utils.addMethod(chai.expect, "schemaMatching", (expected)=>new SchemaMatching(expected));
    chai.expect.not = {
        stringContaining: (expected)=>new StringContaining(expected, true),
        objectContaining: (expected)=>new ObjectContaining(expected, true),
        arrayContaining: (expected)=>new ArrayContaining(expected, true),
        stringMatching: (expected)=>new StringMatching(expected, true),
        closeTo: (expected, precision)=>new CloseTo(expected, precision, true),
        schemaMatching: (expected)=>new SchemaMatching(expected, true)
    };
};
function createAssertionMessage(util, assertion, hasArgs) {
    const soft = util.flag(assertion, "soft") ? ".soft" : "";
    const not = util.flag(assertion, "negate") ? "not." : "";
    const name = `${util.flag(assertion, "_name")}(${hasArgs ? "expected" : ""})`;
    const promiseName = util.flag(assertion, "promise");
    return `expect${soft}(actual)${promiseName ? `.${promiseName}` : ""}.${not}${name}`;
}
function recordAsyncExpect(_test, promise, assertion, error, isSoft) {
    const test = _test;
    // record promise for test, that resolves before test ends
    if (test && promise instanceof Promise) {
        // if promise is explicitly awaited, remove it from the list
        promise = promise.finally(()=>{
            if (!test.promises) return;
            const index = test.promises.indexOf(promise);
            if (index !== -1) test.promises.splice(index, 1);
        });
        // record promise
        if (!test.promises) test.promises = [];
        // setup `expect.soft` handler here instead of `wrapAssertion`
        // to avoid double error tracking while keeping non-await promise detection.
        if (isSoft) promise = promise.then(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["D"], (err)=>{
            handleTestError(test, err);
        });
        test.promises.push(promise);
        let resolved = false;
        test.onFinished ??= [];
        test.onFinished.push(()=>{
            if (!resolved) {
                const awaitError = /* @__PURE__ */ new Error(`Promise returned by \`${assertion}\` was not awaited. This assertion is asynchronous and must be awaited; otherwise, it is not guaranteed to complete before the test finishes:\n\nawait ${assertion}\n`);
                if (error.stack) awaitError.stack = error.stack.replace(error.message, awaitError.message);
                throw awaitError;
            }
        });
        return {
            then (onFulfilled, onRejected) {
                resolved = true;
                return promise.then(onFulfilled, onRejected);
            },
            catch (onRejected) {
                resolved = true;
                return promise.catch(onRejected);
            },
            finally (onFinally) {
                resolved = true;
                return promise.finally(onFinally);
            },
            [Symbol.toStringTag]: "Promise"
        };
    }
    return promise;
}
function handleTestError(test, err) {
    test.result ||= {
        state: "fail"
    };
    test.result.state = "fail";
    test.result.errors ||= [];
    test.result.errors.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(err));
}
/** wrap assertion function to support `expect.soft` and provide assertion name as `_name` */ function wrapAssertion(utils, name, fn) {
    return function(...args) {
        // private
        if (name !== "withTest") utils.flag(this, "_name", name);
        if (!(utils.flag(this, "soft") && !utils.flag(this, "promise"))) // avoid WebKit's proper tail call to preserve stacktrace offset for inline snapshot
        // https://webkit.org/blog/6240/ecmascript-6-proper-tail-calls-in-webkit
        try {
            return fn.apply(this, args);
        } finally{}
        const test = utils.flag(this, "vitest-test");
        if (!test) throw new Error("expect.soft() can only be used inside a test");
        try {
            const result = fn.apply(this, args);
            if (result && typeof result === "object" && typeof result.then === "function") return result.then(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["D"], (err)=>{
                handleTestError(test, err);
            });
            return result;
        } catch (err) {
            handleTestError(test, err);
        }
    };
}
// Jest Expect Compact
const JestChaiExpect = (chai, utils)=>{
    const { AssertionError } = chai;
    const customTesters = getCustomEqualityTesters();
    function def(name, fn) {
        const addMethod = (n)=>{
            const softWrapper = wrapAssertion(utils, n, fn);
            utils.addMethod(chai.Assertion.prototype, n, softWrapper);
            utils.addMethod(globalThis[JEST_MATCHERS_OBJECT].matchers, n, softWrapper);
        };
        if (Array.isArray(name)) name.forEach((n)=>addMethod(n));
        else addMethod(name);
    }
    [
        "throw",
        "throws",
        "Throw"
    ].forEach((m)=>{
        utils.overwriteMethod(chai.Assertion.prototype, m, (_super)=>{
            return function(...args) {
                const promise = utils.flag(this, "promise");
                const object = utils.flag(this, "object");
                const isNot = utils.flag(this, "negate");
                if (promise === "rejects") utils.flag(this, "object", ()=>{
                    throw object;
                });
                else if (promise === "resolves" && typeof object !== "function") {
                    if (!isNot) {
                        const message = utils.flag(this, "message") || "expected promise to throw an error, but it didn't";
                        throw new AssertionError(message, {
                            showDiff: false
                        }, utils.flag(this, "ssfi"));
                    } else return;
                }
                _super.apply(this, args);
            };
        });
    });
    // @ts-expect-error @internal
    def("withTest", function(test) {
        utils.flag(this, "vitest-test", test);
        return this;
    });
    def("toEqual", function(expected) {
        const actual = utils.flag(this, "object");
        const equal = equals(actual, expected, [
            ...customTesters,
            iterableEquality
        ]);
        return this.assert(equal, "expected #{this} to deeply equal #{exp}", "expected #{this} to not deeply equal #{exp}", expected, actual);
    });
    def("toStrictEqual", function(expected) {
        const obj = utils.flag(this, "object");
        const equal = equals(obj, expected, [
            ...customTesters,
            iterableEquality,
            typeEquality,
            sparseArrayEquality,
            arrayBufferEquality
        ], true);
        return this.assert(equal, "expected #{this} to strictly equal #{exp}", "expected #{this} to not strictly equal #{exp}", expected, obj);
    });
    def("toBe", function(expected) {
        const actual = this._obj;
        const pass = Object.is(actual, expected);
        let deepEqualityName = "";
        if (!pass) {
            if (equals(actual, expected, [
                ...customTesters,
                iterableEquality,
                typeEquality,
                sparseArrayEquality,
                arrayBufferEquality
            ], true)) deepEqualityName = "toStrictEqual";
            else if (equals(actual, expected, [
                ...customTesters,
                iterableEquality
            ])) deepEqualityName = "toEqual";
        }
        return this.assert(pass, generateToBeMessage(deepEqualityName), "expected #{this} not to be #{exp} // Object.is equality", expected, actual);
    });
    def("toMatchObject", function(expected) {
        const actual = this._obj;
        const pass = equals(actual, expected, [
            ...customTesters,
            iterableEquality,
            subsetEquality
        ]);
        const isNot = utils.flag(this, "negate");
        const { subset: actualSubset, stripped } = getObjectSubset(actual, expected, customTesters);
        if (pass && isNot || !pass && !isNot) {
            const msg = utils.getMessage(this, [
                pass,
                "expected #{this} to match object #{exp}",
                "expected #{this} to not match object #{exp}",
                expected,
                actualSubset,
                false
            ]);
            const message = stripped === 0 ? msg : `${msg}\n(${stripped} matching ${stripped === 1 ? "property" : "properties"} omitted from actual)`;
            throw new AssertionError(message, {
                showDiff: true,
                expected,
                actual: actualSubset
            });
        }
    });
    def("toMatch", function(expected) {
        const actual = this._obj;
        if (typeof actual !== "string") throw new TypeError(`.toMatch() expects to receive a string, but got ${typeof actual}`);
        return this.assert(typeof expected === "string" ? actual.includes(expected) : actual.match(expected), `expected #{this} to match #{exp}`, `expected #{this} not to match #{exp}`, expected, actual);
    });
    def("toContain", function(item) {
        const actual = this._obj;
        if (typeof Node !== "undefined" && actual instanceof Node) {
            if (!(item instanceof Node)) throw new TypeError(`toContain() expected a DOM node as the argument, but got ${typeof item}`);
            return this.assert(actual.contains(item), "expected #{this} to contain element #{exp}", "expected #{this} not to contain element #{exp}", item, actual);
        }
        if (typeof DOMTokenList !== "undefined" && actual instanceof DOMTokenList) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(item, "class name", [
                "string"
            ]);
            const expectedClassList = utils.flag(this, "negate") ? actual.value.replace(item, "").trim() : `${actual.value} ${item}`;
            return this.assert(actual.contains(item), `expected "${actual.value}" to contain "${item}"`, `expected "${actual.value}" not to contain "${item}"`, expectedClassList, actual.value);
        }
        // handle simple case on our own using `this.assert` to include diff in error message
        if (typeof actual === "string" && typeof item === "string") return this.assert(actual.includes(item), `expected #{this} to contain #{exp}`, `expected #{this} not to contain #{exp}`, item, actual);
        // make "actual" indexable to have compatibility with jest
        if (actual != null && typeof actual !== "string") utils.flag(this, "object", Array.from(actual));
        return this.contain(item);
    });
    def("toContainEqual", function(expected) {
        const obj = utils.flag(this, "object");
        const index = Array.from(obj).findIndex((item)=>{
            return equals(item, expected, [
                ...customTesters,
                iterableEquality
            ]);
        });
        this.assert(index !== -1, "expected #{this} to deep equally contain #{exp}", "expected #{this} to not deep equally contain #{exp}", expected);
    });
    def("toBeTruthy", function() {
        const obj = utils.flag(this, "object");
        this.assert(Boolean(obj), "expected #{this} to be truthy", "expected #{this} to not be truthy", true, obj);
    });
    def("toBeFalsy", function() {
        const obj = utils.flag(this, "object");
        this.assert(!obj, "expected #{this} to be falsy", "expected #{this} to not be falsy", false, obj);
    });
    def("toBeGreaterThan", function(expected) {
        const actual = this._obj;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(actual, "actual", [
            "number",
            "bigint"
        ]);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(expected, "expected", [
            "number",
            "bigint"
        ]);
        return this.assert(actual > expected, `expected ${actual} to be greater than ${expected}`, `expected ${actual} to be not greater than ${expected}`, expected, actual, false);
    });
    def("toBeGreaterThanOrEqual", function(expected) {
        const actual = this._obj;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(actual, "actual", [
            "number",
            "bigint"
        ]);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(expected, "expected", [
            "number",
            "bigint"
        ]);
        return this.assert(actual >= expected, `expected ${actual} to be greater than or equal to ${expected}`, `expected ${actual} to be not greater than or equal to ${expected}`, expected, actual, false);
    });
    def("toBeLessThan", function(expected) {
        const actual = this._obj;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(actual, "actual", [
            "number",
            "bigint"
        ]);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(expected, "expected", [
            "number",
            "bigint"
        ]);
        return this.assert(actual < expected, `expected ${actual} to be less than ${expected}`, `expected ${actual} to be not less than ${expected}`, expected, actual, false);
    });
    def("toBeLessThanOrEqual", function(expected) {
        const actual = this._obj;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(actual, "actual", [
            "number",
            "bigint"
        ]);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(expected, "expected", [
            "number",
            "bigint"
        ]);
        return this.assert(actual <= expected, `expected ${actual} to be less than or equal to ${expected}`, `expected ${actual} to be not less than or equal to ${expected}`, expected, actual, false);
    });
    def("toBeNaN", function() {
        const obj = utils.flag(this, "object");
        this.assert(Number.isNaN(obj), "expected #{this} to be NaN", "expected #{this} not to be NaN", NaN, obj);
    });
    def("toBeUndefined", function() {
        const obj = utils.flag(this, "object");
        this.assert(void 0 === obj, "expected #{this} to be undefined", "expected #{this} not to be undefined", void 0, obj);
    });
    def("toBeNull", function() {
        const obj = utils.flag(this, "object");
        this.assert(obj === null, "expected #{this} to be null", "expected #{this} not to be null", null, obj);
    });
    def("toBeNullable", function() {
        const obj = utils.flag(this, "object");
        this.assert(obj == null, "expected #{this} to be nullish", "expected #{this} not to be nullish", null, obj);
    });
    def("toBeDefined", function() {
        const obj = utils.flag(this, "object");
        this.assert(typeof obj !== "undefined", "expected #{this} to be defined", "expected #{this} to be undefined", obj);
    });
    def("toBeTypeOf", function(expected) {
        const actual = typeof this._obj;
        const equal = expected === actual;
        return this.assert(equal, "expected #{this} to be type of #{exp}", "expected #{this} not to be type of #{exp}", expected, actual);
    });
    def("toBeInstanceOf", function(obj) {
        return this.instanceOf(obj);
    });
    def("toHaveLength", function(length) {
        return this.have.length(length);
    });
    // destructuring, because it checks `arguments` inside, and value is passing as `undefined`
    def("toHaveProperty", function(...args) {
        if (Array.isArray(args[0])) args[0] = args[0].map((key)=>String(key).replace(/([.[\]])/g, "\\$1")).join(".");
        const actual = this._obj;
        if (actual == null) throw new TypeError(`.toHaveProperty() expects to receive a valid object, but got ${actual}`);
        const [propertyName, expected] = args;
        const getValue = ()=>{
            if (Object.hasOwn(actual, propertyName)) return {
                value: actual[propertyName],
                exists: true
            };
            return utils.getPathInfo(actual, propertyName);
        };
        const { value, exists } = getValue();
        const pass = exists && (args.length === 1 || equals(expected, value, [
            ...customTesters,
            iterableEquality
        ]));
        const valueString = args.length === 1 ? "" : ` with value ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(expected, {
            truncate: 40
        })}`;
        return this.assert(pass, `expected #{this} to have property "${propertyName}"${valueString}`, `expected #{this} to not have property "${propertyName}"${valueString}`, expected, exists ? value : void 0);
    });
    def("toBeCloseTo", function(received, precision = 2) {
        const expected = this._obj;
        let pass = false;
        let expectedDiff = 0;
        let receivedDiff = 0;
        if (received === Number.POSITIVE_INFINITY && expected === Number.POSITIVE_INFINITY) pass = true;
        else if (received === Number.NEGATIVE_INFINITY && expected === Number.NEGATIVE_INFINITY) pass = true;
        else {
            expectedDiff = 10 ** -precision / 2;
            receivedDiff = Math.abs(expected - received);
            pass = receivedDiff < expectedDiff;
        }
        return this.assert(pass, `expected #{this} to be close to #{exp}, received difference is ${receivedDiff}, but expected ${expectedDiff}`, `expected #{this} to not be close to #{exp}, received difference is ${receivedDiff}, but expected ${expectedDiff}`, received, expected, false);
    });
    function assertIsMock(assertion) {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(assertion._obj)) throw new TypeError(`${utils.inspect(assertion._obj)} is not a spy or a call to a spy!`);
    }
    function getSpy(assertion) {
        assertIsMock(assertion);
        return assertion._obj;
    }
    def([
        "toHaveBeenCalledTimes",
        "toBeCalledTimes"
    ], function(number) {
        const spy = getSpy(this);
        const spyName = spy.getMockName();
        const callCount = spy.mock.calls.length;
        return this.assert(callCount === number, `expected "${spyName}" to be called #{exp} times, but got ${callCount} times`, `expected "${spyName}" to not be called #{exp} times`, number, callCount, false);
    });
    def("toHaveBeenCalledOnce", function() {
        const spy = getSpy(this);
        const spyName = spy.getMockName();
        const callCount = spy.mock.calls.length;
        return this.assert(callCount === 1, `expected "${spyName}" to be called once, but got ${callCount} times`, `expected "${spyName}" to not be called once`, 1, callCount, false);
    });
    def([
        "toHaveBeenCalled",
        "toBeCalled"
    ], function() {
        const spy = getSpy(this);
        const spyName = spy.getMockName();
        const callCount = spy.mock.calls.length;
        const called = callCount > 0;
        const isNot = utils.flag(this, "negate");
        let msg = utils.getMessage(this, [
            called,
            `expected "${spyName}" to be called at least once`,
            `expected "${spyName}" to not be called at all, but actually been called ${callCount} times`,
            true,
            called
        ]);
        if (called && isNot) msg = formatCalls(spy, msg);
        if (called && isNot || !called && !isNot) throw new AssertionError(msg);
    });
    // manually compare array elements since `jestEquals` cannot
    // apply asymmetric matcher to `undefined` array element.
    function equalsArgumentArray(a, b) {
        return a.length === b.length && a.every((aItem, i)=>equals(aItem, b[i], [
                ...customTesters,
                iterableEquality
            ]));
    }
    def([
        "toHaveBeenCalledWith",
        "toBeCalledWith"
    ], function(...args) {
        const spy = getSpy(this);
        const spyName = spy.getMockName();
        const pass = spy.mock.calls.some((callArg)=>equalsArgumentArray(callArg, args));
        const isNot = utils.flag(this, "negate");
        if (pass && isNot || !pass && !isNot) {
            const msg = utils.getMessage(this, [
                pass,
                `expected "${spyName}" to be called with arguments: #{exp}`,
                `expected "${spyName}" to not be called with arguments: #{exp}`,
                args
            ]);
            throw new AssertionError(formatCalls(spy, msg, args));
        }
    });
    def("toHaveBeenCalledExactlyOnceWith", function(...args) {
        const spy = getSpy(this);
        const spyName = spy.getMockName();
        const callCount = spy.mock.calls.length;
        const pass = spy.mock.calls.some((callArg)=>equalsArgumentArray(callArg, args)) && callCount === 1;
        const isNot = utils.flag(this, "negate");
        if (pass && isNot || !pass && !isNot) {
            const msg = utils.getMessage(this, [
                pass,
                `expected "${spyName}" to be called once with arguments: #{exp}`,
                `expected "${spyName}" to not be called once with arguments: #{exp}`,
                args
            ]);
            throw new AssertionError(formatCalls(spy, msg, args));
        }
    });
    def("toHaveBeenNthCalledWith", function(times, ...args) {
        const spy = getSpy(this);
        const spyName = spy.getMockName();
        const nthCall = spy.mock.calls[times - 1];
        const callCount = spy.mock.calls.length;
        const isCalled = times <= callCount;
        this.assert(nthCall && equalsArgumentArray(nthCall, args), `expected ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"])(times)} "${spyName}" call to have been called with #{exp}${isCalled ? `` : `, but called only ${callCount} times`}`, `expected ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"])(times)} "${spyName}" call to not have been called with #{exp}`, args, nthCall, isCalled);
    });
    def("toHaveBeenLastCalledWith", function(...args) {
        const spy = getSpy(this);
        const spyName = spy.getMockName();
        const lastCall = spy.mock.calls.at(-1);
        this.assert(lastCall && equalsArgumentArray(lastCall, args), `expected last "${spyName}" call to have been called with #{exp}`, `expected last "${spyName}" call to not have been called with #{exp}`, args, lastCall);
    });
    /**
	* Used for `toHaveBeenCalledBefore` and `toHaveBeenCalledAfter` to determine if the expected spy was called before the result spy.
	*/ function isSpyCalledBeforeAnotherSpy(beforeSpy, afterSpy, failIfNoFirstInvocation) {
        const beforeInvocationCallOrder = beforeSpy.mock.invocationCallOrder;
        const afterInvocationCallOrder = afterSpy.mock.invocationCallOrder;
        if (beforeInvocationCallOrder.length === 0) return !failIfNoFirstInvocation;
        if (afterInvocationCallOrder.length === 0) return false;
        return beforeInvocationCallOrder[0] < afterInvocationCallOrder[0];
    }
    def([
        "toHaveBeenCalledBefore"
    ], function(resultSpy, failIfNoFirstInvocation = true) {
        const expectSpy = getSpy(this);
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(resultSpy)) throw new TypeError(`${utils.inspect(resultSpy)} is not a spy or a call to a spy`);
        this.assert(isSpyCalledBeforeAnotherSpy(expectSpy, resultSpy, failIfNoFirstInvocation), `expected "${expectSpy.getMockName()}" to have been called before "${resultSpy.getMockName()}"`, `expected "${expectSpy.getMockName()}" to not have been called before "${resultSpy.getMockName()}"`, resultSpy, expectSpy);
    });
    def([
        "toHaveBeenCalledAfter"
    ], function(resultSpy, failIfNoFirstInvocation = true) {
        const expectSpy = getSpy(this);
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(resultSpy)) throw new TypeError(`${utils.inspect(resultSpy)} is not a spy or a call to a spy`);
        this.assert(isSpyCalledBeforeAnotherSpy(resultSpy, expectSpy, failIfNoFirstInvocation), `expected "${expectSpy.getMockName()}" to have been called after "${resultSpy.getMockName()}"`, `expected "${expectSpy.getMockName()}" to not have been called after "${resultSpy.getMockName()}"`, resultSpy, expectSpy);
    });
    def([
        "toThrow",
        "toThrowError"
    ], function(expected) {
        if (typeof expected === "string" || typeof expected === "undefined" || expected instanceof RegExp) return this.throws(expected);
        const obj = this._obj;
        const promise = utils.flag(this, "promise");
        const isNot = utils.flag(this, "negate");
        let thrown = null;
        if (promise === "rejects") thrown = obj;
        else if (promise === "resolves" && typeof obj !== "function") {
            if (!isNot) {
                const message = utils.flag(this, "message") || "expected promise to throw an error, but it didn't";
                throw new AssertionError(message, {
                    showDiff: false
                }, utils.flag(this, "ssfi"));
            } else return;
        } else {
            let isThrow = false;
            try {
                obj();
            } catch (err) {
                isThrow = true;
                thrown = err;
            }
            if (!isThrow && !isNot) {
                const message = utils.flag(this, "message") || "expected function to throw an error, but it didn't";
                throw new AssertionError(message, {
                    showDiff: false
                }, utils.flag(this, "ssfi"));
            }
        }
        if (typeof expected === "function") {
            const name = expected.name || expected.prototype.constructor.name;
            return this.assert(thrown && thrown instanceof expected, `expected error to be instance of ${name}`, `expected error not to be instance of ${name}`, expected, thrown);
        }
        if (isError(expected)) {
            const equal = equals(thrown, expected, [
                ...customTesters,
                iterableEquality
            ]);
            return this.assert(equal, "expected a thrown error to be #{exp}", "expected a thrown error not to be #{exp}", expected, thrown);
        }
        if (typeof expected === "object" && "asymmetricMatch" in expected && typeof expected.asymmetricMatch === "function") {
            const matcher = expected;
            return this.assert(thrown && matcher.asymmetricMatch(thrown, [
                ...customTesters,
                iterableEquality
            ]), "expected error to match asymmetric matcher", "expected error not to match asymmetric matcher", matcher, thrown);
        }
        const equal = equals(thrown, expected, [
            ...customTesters,
            iterableEquality
        ]);
        return this.assert(equal, "expected a thrown value to equal #{exp}", "expected a thrown value not to equal #{exp}", expected, thrown);
    });
    [
        {
            name: "toHaveResolved",
            condition: (spy)=>spy.mock.settledResults.length > 0 && spy.mock.settledResults.some(({ type })=>type === "fulfilled"),
            action: "resolved"
        },
        {
            name: [
                "toHaveReturned",
                "toReturn"
            ],
            condition: (spy)=>spy.mock.calls.length > 0 && spy.mock.results.some(({ type })=>type !== "throw"),
            action: "called"
        }
    ].forEach(({ name, condition, action })=>{
        def(name, function() {
            const spy = getSpy(this);
            const spyName = spy.getMockName();
            const pass = condition(spy);
            this.assert(pass, `expected "${spyName}" to be successfully ${action} at least once`, `expected "${spyName}" to not be successfully ${action}`, pass, !pass, false);
        });
    });
    [
        {
            name: "toHaveResolvedTimes",
            condition: (spy, times)=>spy.mock.settledResults.reduce((s, { type })=>type === "fulfilled" ? ++s : s, 0) === times,
            action: "resolved"
        },
        {
            name: [
                "toHaveReturnedTimes",
                "toReturnTimes"
            ],
            condition: (spy, times)=>spy.mock.results.reduce((s, { type })=>type === "throw" ? s : ++s, 0) === times,
            action: "called"
        }
    ].forEach(({ name, condition, action })=>{
        def(name, function(times) {
            const spy = getSpy(this);
            const spyName = spy.getMockName();
            const pass = condition(spy, times);
            this.assert(pass, `expected "${spyName}" to be successfully ${action} ${times} times`, `expected "${spyName}" to not be successfully ${action} ${times} times`, `expected resolved times: ${times}`, `received resolved times: ${pass}`, false);
        });
    });
    [
        {
            name: "toHaveResolvedWith",
            condition: (spy, value)=>spy.mock.settledResults.some(({ type, value: result })=>type === "fulfilled" && equals(value, result, [
                        ...customTesters,
                        iterableEquality
                    ])),
            action: "resolve"
        },
        {
            name: [
                "toHaveReturnedWith",
                "toReturnWith"
            ],
            condition: (spy, value)=>spy.mock.results.some(({ type, value: result })=>type === "return" && equals(value, result, [
                        ...customTesters,
                        iterableEquality
                    ])),
            action: "return"
        }
    ].forEach(({ name, condition, action })=>{
        def(name, function(value) {
            const spy = getSpy(this);
            const pass = condition(spy, value);
            const isNot = utils.flag(this, "negate");
            if (pass && isNot || !pass && !isNot) {
                const spyName = spy.getMockName();
                const msg = utils.getMessage(this, [
                    pass,
                    `expected "${spyName}" to ${action} with: #{exp} at least once`,
                    `expected "${spyName}" to not ${action} with: #{exp}`,
                    value
                ]);
                const results = action === "return" ? spy.mock.results : spy.mock.settledResults;
                throw new AssertionError(formatReturns(spy, results, msg, value));
            }
        });
    });
    [
        {
            name: "toHaveLastResolvedWith",
            condition: (spy, value)=>{
                const result = spy.mock.settledResults.at(-1);
                return Boolean(result && result.type === "fulfilled" && equals(result.value, value, [
                    ...customTesters,
                    iterableEquality
                ]));
            },
            action: "resolve"
        },
        {
            name: "toHaveLastReturnedWith",
            condition: (spy, value)=>{
                const result = spy.mock.results.at(-1);
                return Boolean(result && result.type === "return" && equals(result.value, value, [
                    ...customTesters,
                    iterableEquality
                ]));
            },
            action: "return"
        }
    ].forEach(({ name, condition, action })=>{
        def(name, function(value) {
            const spy = getSpy(this);
            const result = (action === "return" ? spy.mock.results : spy.mock.settledResults).at(-1);
            const spyName = spy.getMockName();
            this.assert(condition(spy, value), `expected last "${spyName}" call to ${action} #{exp}`, `expected last "${spyName}" call to not ${action} #{exp}`, value, result?.value);
        });
    });
    [
        {
            name: "toHaveNthResolvedWith",
            condition: (spy, index, value)=>{
                const result = spy.mock.settledResults[index - 1];
                return result && result.type === "fulfilled" && equals(result.value, value, [
                    ...customTesters,
                    iterableEquality
                ]);
            },
            action: "resolve"
        },
        {
            name: "toHaveNthReturnedWith",
            condition: (spy, index, value)=>{
                const result = spy.mock.results[index - 1];
                return result && result.type === "return" && equals(result.value, value, [
                    ...customTesters,
                    iterableEquality
                ]);
            },
            action: "return"
        }
    ].forEach(({ name, condition, action })=>{
        def(name, function(nthCall, value) {
            const spy = getSpy(this);
            const spyName = spy.getMockName();
            const result = (action === "return" ? spy.mock.results : spy.mock.settledResults)[nthCall - 1];
            const ordinalCall = `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"])(nthCall)} call`;
            this.assert(condition(spy, nthCall, value), `expected ${ordinalCall} "${spyName}" call to ${action} #{exp}`, `expected ${ordinalCall} "${spyName}" call to not ${action} #{exp}`, value, result?.value);
        });
    });
    // @ts-expect-error @internal
    def("withContext", function(context) {
        for(const key in context)utils.flag(this, key, context[key]);
        return this;
    });
    utils.addProperty(chai.Assertion.prototype, "resolves", function __VITEST_RESOLVES__() {
        const error = /* @__PURE__ */ new Error("resolves");
        utils.flag(this, "promise", "resolves");
        utils.flag(this, "error", error);
        const test = utils.flag(this, "vitest-test");
        const obj = utils.flag(this, "object");
        if (utils.flag(this, "poll")) throw new SyntaxError(`expect.poll() is not supported in combination with .resolves`);
        if (typeof obj?.then !== "function") throw new TypeError(`You must provide a Promise to expect() when using .resolves, not '${typeof obj}'.`);
        const proxy = new Proxy(this, {
            get: (target, key, receiver)=>{
                const result = Reflect.get(target, key, receiver);
                if (typeof result !== "function") return result instanceof chai.Assertion ? proxy : result;
                return (...args)=>{
                    utils.flag(this, "_name", key);
                    const promise = Promise.resolve(obj).then((value)=>{
                        utils.flag(this, "object", value);
                        return result.call(this, ...args);
                    }, (err)=>{
                        const _error = new AssertionError(`promise rejected "${utils.inspect(err)}" instead of resolving`, {
                            showDiff: false
                        });
                        _error.cause = err;
                        throw _error;
                    }).catch((err)=>{
                        if (isError(err) && error.stack) err.stack = error.stack.replace(error.message, err.message);
                        throw err;
                    });
                    return recordAsyncExpect(test, promise, createAssertionMessage(utils, this, !!args.length), error, utils.flag(this, "soft"));
                };
            }
        });
        return proxy;
    });
    utils.addProperty(chai.Assertion.prototype, "rejects", function __VITEST_REJECTS__() {
        const error = /* @__PURE__ */ new Error("rejects");
        utils.flag(this, "promise", "rejects");
        utils.flag(this, "error", error);
        const test = utils.flag(this, "vitest-test");
        const obj = utils.flag(this, "object");
        const wrapper = typeof obj === "function" ? obj() : obj;
        if (utils.flag(this, "poll")) throw new SyntaxError(`expect.poll() is not supported in combination with .rejects`);
        if (typeof wrapper?.then !== "function") throw new TypeError(`You must provide a Promise to expect() when using .rejects, not '${typeof wrapper}'.`);
        const proxy = new Proxy(this, {
            get: (target, key, receiver)=>{
                const result = Reflect.get(target, key, receiver);
                if (typeof result !== "function") return result instanceof chai.Assertion ? proxy : result;
                return (...args)=>{
                    utils.flag(this, "_name", key);
                    const promise = Promise.resolve(wrapper).then((value)=>{
                        throw new AssertionError(`promise resolved "${utils.inspect(value)}" instead of rejecting`, {
                            showDiff: true,
                            expected: /* @__PURE__ */ new Error("rejected promise"),
                            actual: value
                        });
                    }, (err)=>{
                        utils.flag(this, "object", err);
                        return result.call(this, ...args);
                    }).catch((err)=>{
                        if (isError(err) && error.stack) err.stack = error.stack.replace(error.message, err.message);
                        throw err;
                    });
                    return recordAsyncExpect(test, promise, createAssertionMessage(utils, this, !!args.length), error, utils.flag(this, "soft"));
                };
            }
        });
        return proxy;
    });
};
function formatDiff(expected, received) {
    const { replacedExpected, replacedActual } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(received, {
        forceWritable: true
    }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(expected, {
        forceWritable: true
    }));
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"])(replacedExpected, replacedActual, {
        omitAnnotationLines: true
    });
}
function formatCalls(spy, msg, showActualCall) {
    if (spy.mock.calls.length) msg += __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].gray(`\n\nReceived:\n\n${spy.mock.calls.map((callArg, i)=>{
        let methodCall = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold(`  ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"])(i + 1)} ${spy.getMockName()} call:\n\n`);
        if (showActualCall) methodCall += formatDiff(showActualCall, callArg);
        else methodCall += (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(callArg).split("\n").map((line)=>`    ${line}`).join("\n");
        methodCall += "\n";
        return methodCall;
    }).join("\n")}`);
    msg += __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].gray(`\n\nNumber of calls: ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold(spy.mock.calls.length)}\n`);
    return msg;
}
function formatReturns(spy, results, msg, showActualReturn) {
    if (results.length) msg += __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].gray(`\n\nReceived:\n\n${results.map((callReturn, i)=>{
        let methodCall = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold(`  ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"])(i + 1)} ${spy.getMockName()} call return:\n\n`);
        if (showActualReturn) methodCall += formatDiff(showActualReturn, callReturn.value);
        else methodCall += (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(callReturn).split("\n").map((line)=>`    ${line}`).join("\n");
        methodCall += "\n";
        return methodCall;
    }).join("\n")}`);
    msg += __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].gray(`\n\nNumber of calls: ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold(spy.mock.calls.length)}\n`);
    return msg;
}
function getMatcherState(assertion, expect) {
    const obj = assertion._obj;
    const isNot = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["util"].flag(assertion, "negate");
    const promise = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["util"].flag(assertion, "promise") || "";
    const customMessage = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["util"].flag(assertion, "message");
    const jestUtils = {
        ...getMatcherUtils(),
        diff: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"],
        stringify: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"],
        iterableEquality,
        subsetEquality
    };
    let task = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["util"].flag(assertion, "vitest-test");
    const currentTestName = task?.fullTestName ?? "";
    if (task?.type !== "test") task = void 0;
    const matcherState = {
        ...getState(expect),
        currentTestName,
        customTesters: getCustomEqualityTesters(),
        isNot,
        utils: jestUtils,
        promise,
        equals,
        // needed for built-in jest-snapshots, but we don't use it
        suppressedErrors: [],
        soft: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["util"].flag(assertion, "soft"),
        poll: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["util"].flag(assertion, "poll"),
        assertion
    };
    Object.assign(matcherState, {
        task
    });
    return {
        state: matcherState,
        isNot,
        obj,
        customMessage
    };
}
class JestExtendError extends Error {
    actual;
    expected;
    __vitest_error_context__;
    constructor(message, actual, expected, __vitest_error_context__){
        super(message);
        this.actual = actual;
        this.expected = expected;
        this.__vitest_error_context__ = __vitest_error_context__;
    }
}
function JestExtendPlugin(c, expect, matchers) {
    return (_, utils)=>{
        Object.entries(matchers).forEach(([expectAssertionName, expectAssertion])=>{
            function __VITEST_EXTEND_ASSERTION__(...args) {
                const { state, isNot, obj, customMessage } = getMatcherState(this, expect);
                const result = expectAssertion.call(state, obj, ...args);
                if (result && typeof result === "object" && typeof result.then === "function") return result.then(({ pass, message, actual, expected, meta })=>{
                    if (pass && isNot || !pass && !isNot) {
                        const errorMessage = (customMessage ? `${customMessage}: ` : "") + message();
                        throw new JestExtendError(errorMessage, actual, expected, {
                            assertionName: expectAssertionName,
                            meta
                        });
                    }
                });
                const { pass, message, actual, expected, meta } = result;
                if (pass && isNot || !pass && !isNot) {
                    const errorMessage = (customMessage ? `${customMessage}: ` : "") + message();
                    throw new JestExtendError(errorMessage, actual, expected, {
                        assertionName: expectAssertionName,
                        meta
                    });
                }
            }
            const softWrapper = wrapAssertion(utils, expectAssertionName, __VITEST_EXTEND_ASSERTION__);
            utils.addMethod(globalThis[JEST_MATCHERS_OBJECT].matchers, expectAssertionName, softWrapper);
            utils.addMethod(c.Assertion.prototype, expectAssertionName, softWrapper);
            // `expect.poll()` inspects the installed Chai assertion method,
            // so copy the internal marker from the original matcher function.
            // this is only for domain snapshot matchers for now.
            if (expectAssertion.__vitest_poll_takeover__) {
                const addedMethod = c.Assertion.prototype[expectAssertionName];
                Object.defineProperty(addedMethod, "__vitest_poll_takeover__", {
                    value: true
                });
            }
            class CustomMatcher extends AsymmetricMatcher {
                constructor(inverse = false, ...sample){
                    super(sample, inverse);
                }
                asymmetricMatch(other, customTesters) {
                    const context = this.getMatcherContext(expect);
                    const { pass } = expectAssertion.call(customTesters ? {
                        ...context,
                        customTesters
                    } : context, other, ...this.sample);
                    return this.inverse ? !pass : pass;
                }
                toString() {
                    return `${this.inverse ? "not." : ""}${expectAssertionName}`;
                }
                getExpectedType() {
                    return "any";
                }
                toAsymmetricMatcher() {
                    return `${this.toString()}<${this.sample.map((item)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(item)).join(", ")}>`;
                }
            }
            const customMatcher = (...sample)=>new CustomMatcher(false, ...sample);
            Object.defineProperty(expect, expectAssertionName, {
                configurable: true,
                enumerable: true,
                value: customMatcher,
                writable: true
            });
            Object.defineProperty(expect.not, expectAssertionName, {
                configurable: true,
                enumerable: true,
                value: (...sample)=>new CustomMatcher(true, ...sample),
                writable: true
            });
            // keep track of asymmetric matchers on global so that it can be copied over to local context's `expect`.
            // note that the negated variant is automatically shared since it's assigned on the single `expect.not` object.
            Object.defineProperty(globalThis[ASYMMETRIC_MATCHERS_OBJECT], expectAssertionName, {
                configurable: true,
                enumerable: true,
                value: customMatcher,
                writable: true
            });
        });
    };
}
const JestExtend = (chai, utils)=>{
    utils.addMethod(chai.expect, "extend", (expect, expects)=>{
        // not `chai.use`, it keeps every plugin forever
        JestExtendPlugin(chai, expect, expects)(chai, utils);
    });
};
function isBenchResult(value) {
    return typeof value === "object" && value !== null && "latency" in value && typeof value.latency?.mean === "number";
}
function formatOps(ops) {
    return ops.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
const benchMatchers = {
    toBeFasterThan (actual, expected, options) {
        const { matcherHint, RECEIVED_COLOR, EXPECTED_COLOR } = this.utils;
        const delta = options?.delta ?? 0;
        if (!isBenchResult(actual)) throw new TypeError(`${matcherHint(".toBeFasterThan")} expects the actual value to be a benchmark result.`);
        if (!isBenchResult(expected)) throw new TypeError(`${matcherHint(".toBeFasterThan")} expects the expected value to be a benchmark result.`);
        const threshold = expected.latency.mean * (1 - delta);
        const pass = actual.latency.mean < threshold;
        return {
            pass,
            message: ()=>{
                const relation = ((actual.latency.mean - expected.latency.mean) / expected.latency.mean * 100).toFixed(2);
                return pass ? `${matcherHint(".not.toBeFasterThan")}\n\nExpected to not be faster, but was ${Math.abs(Number(relation))}% faster.\n\nReceived: ${RECEIVED_COLOR(formatOps(actual.throughput.mean))} ops/sec\nExpected: ${EXPECTED_COLOR(formatOps(expected.throughput.mean))} ops/sec\n` : `${matcherHint(".toBeFasterThan")}\n\nExpected to be faster${delta > 0 ? ` by at least ${(delta * 100).toFixed(0)}%` : ""}, but was ${Number(relation) > 0 ? `${relation}% slower` : `only ${Math.abs(Number(relation))}% faster`}.\n\nReceived: ${RECEIVED_COLOR(formatOps(actual.throughput.mean))} ops/sec\nExpected: ${EXPECTED_COLOR(formatOps(expected.throughput.mean))} ops/sec\n`;
            }
        };
    },
    toBeSlowerThan (actual, expected, options) {
        const { matcherHint, RECEIVED_COLOR, EXPECTED_COLOR } = this.utils;
        const delta = options?.delta ?? 0;
        if (!isBenchResult(actual)) throw new TypeError(`${matcherHint(".toBeSlowerThan")} expects the actual value to be a benchmark result.`);
        if (!isBenchResult(expected)) throw new TypeError(`${matcherHint(".toBeSlowerThan")} expects the expected value to be a benchmark result.`);
        const threshold = expected.latency.mean * (1 + delta);
        const pass = actual.latency.mean > threshold;
        return {
            pass,
            message: ()=>{
                const relation = ((actual.latency.mean - expected.latency.mean) / expected.latency.mean * 100).toFixed(2);
                return pass ? `${matcherHint(".not.toBeSlowerThan")}\n\nExpected to not be slower, but was ${relation}% slower.\n\nReceived: ${RECEIVED_COLOR(formatOps(actual.throughput.mean))} ops/sec\nExpected: ${EXPECTED_COLOR(formatOps(expected.throughput.mean))} ops/sec\n` : `${matcherHint(".toBeSlowerThan")}\n\nExpected to be slower${delta > 0 ? ` by at least ${(delta * 100).toFixed(0)}%` : ""}, but was ${Number(relation) < 0 ? `${Math.abs(Number(relation))}% faster` : `only ${relation}% slower`}.\n\nReceived: ${RECEIVED_COLOR(formatOps(actual.throughput.mean))} ops/sec\nExpected: ${EXPECTED_COLOR(formatOps(expected.throughput.mean))} ops/sec\n`;
            }
        };
    }
};
const attempts = /* @__PURE__ */ new WeakMap();
function startTraceAttempt(test, options) {
    attempts.set(test, {
        ...options,
        startTime: performance.now(),
        entries: []
    });
}
function getTraceAttempt(test) {
    return attempts.get(test);
}
function createTraceRangeId() {
    return Math.random().toString(36).slice(2);
}
function recordTraceEntry(attempt, entry, source) {
    attempt.entries.push({
        entry: {
            ...entry,
            startTime: performance.now() - attempt.startTime
        },
        source
    });
}
function startPromiseTraceRange(name, source) {
    const test = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])();
    // the current test is a guess when several tests run concurrently
    const attempt = test && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])().size === 1 ? attempts.get(test) : void 0;
    if (!attempt) return (promise)=>promise;
    const id = createTraceRangeId();
    recordTraceEntry(attempt, {
        name,
        kind: "expect",
        range: {
            id,
            phase: "start"
        }
    }, source);
    const end = (status)=>recordTraceEntry(attempt, {
            name,
            kind: "expect",
            range: {
                id,
                phase: "end"
            },
            status
        }, source);
    return (promise)=>{
        promise.then(()=>end("pass"), ()=>end("fail"));
        return promise;
    };
}
async function finishTraceAttempt(test) {
    const attempt = attempts.get(test);
    attempts.delete(test);
    // record only failed attempts
    if (!attempt || test.result?.state !== "fail" || !attempt.entries.length) return;
    // locations are resolved in the main process, like error stacks
    const entries = attempt.entries.map(({ entry, source })=>({
            ...entry,
            stack: source.stack
        }));
    const data = {
        retry: attempt.retry,
        repeats: attempt.repeats,
        entries
    };
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])(test, {
        type: "internal:browserTrace",
        data
    });
}
/**
* Copies the stack trace from one error to another.
*
* If the source has no stack trace, the target is left unchanged.
*
* @param target - The error to copy the stack trace to.
* @param source - The error to copy the stack trace from.
* @returns The target error with the updated stack trace.
*/ function copyStackTrace(target, source) {
    if (source.stack !== void 0) target.stack = source.stack.replace(source.message, target.message);
    return target;
}
var fakeTimersSrc = {};
var global;
var hasRequiredGlobal;
function requireGlobal() {
    if (hasRequiredGlobal) return global;
    hasRequiredGlobal = 1;
    /**
	 * A reference to the global object
	 * @type {object} globalObject
	 */ var globalObject;
    /* istanbul ignore else */ if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"] !== "undefined") {
        // Node
        globalObject = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"];
    } else if (typeof window !== "undefined") {
        // Browser
        globalObject = window;
    } else {
        // WebWorker
        globalObject = self;
    }
    global = globalObject;
    return global;
}
var throwsOnProto_1;
var hasRequiredThrowsOnProto;
function requireThrowsOnProto() {
    if (hasRequiredThrowsOnProto) return throwsOnProto_1;
    hasRequiredThrowsOnProto = 1;
    /**
	 * Is true when the environment causes an error to be thrown for accessing the
	 * __proto__ property.
	 * This is necessary in order to support `node --disable-proto=throw`.
	 *
	 * See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto
	 * @type {boolean}
	 */ let throwsOnProto;
    try {
        const object = {};
        // eslint-disable-next-line no-proto, no-unused-expressions
        object.__proto__;
        throwsOnProto = false;
    } catch (_) {
        // This branch is covered when tests are run with `--disable-proto=throw`,
        // however we can test both branches at the same time, so this is ignored
        /* istanbul ignore next */ throwsOnProto = true;
    }
    throwsOnProto_1 = throwsOnProto;
    return throwsOnProto_1;
}
var copyPrototypeMethods;
var hasRequiredCopyPrototypeMethods;
function requireCopyPrototypeMethods() {
    if (hasRequiredCopyPrototypeMethods) return copyPrototypeMethods;
    hasRequiredCopyPrototypeMethods = 1;
    var call = Function.call;
    var throwsOnProto = requireThrowsOnProto();
    var disallowedProperties = [
        // ignore size because it throws from Map
        "size",
        "caller",
        "callee",
        "arguments"
    ];
    // This branch is covered when tests are run with `--disable-proto=throw`,
    // however we can test both branches at the same time, so this is ignored
    /* istanbul ignore next */ if (throwsOnProto) {
        disallowedProperties.push("__proto__");
    }
    copyPrototypeMethods = function copyPrototypeMethods(prototype) {
        // eslint-disable-next-line @sinonjs/no-prototype-methods/no-prototype-methods
        return Object.getOwnPropertyNames(prototype).reduce(function(result, name) {
            if (disallowedProperties.includes(name)) {
                return result;
            }
            if (typeof prototype[name] !== "function") {
                return result;
            }
            result[name] = call.bind(prototype[name]);
            return result;
        }, Object.create(null));
    };
    return copyPrototypeMethods;
}
var array;
var hasRequiredArray;
function requireArray() {
    if (hasRequiredArray) return array;
    hasRequiredArray = 1;
    var copyPrototype = requireCopyPrototypeMethods();
    array = copyPrototype(Array.prototype);
    return array;
}
var calledInOrder_1;
var hasRequiredCalledInOrder;
function requireCalledInOrder() {
    if (hasRequiredCalledInOrder) return calledInOrder_1;
    hasRequiredCalledInOrder = 1;
    var every = requireArray().every;
    /**
	 * @private
	 */ function hasCallsLeft(callMap, spy) {
        if (callMap[spy.id] === undefined) {
            callMap[spy.id] = 0;
        }
        return callMap[spy.id] < spy.callCount;
    }
    /**
	 * @private
	 */ function checkAdjacentCalls(callMap, spy, index, spies) {
        var calledBeforeNext = true;
        if (index !== spies.length - 1) {
            calledBeforeNext = spy.calledBefore(spies[index + 1]);
        }
        if (hasCallsLeft(callMap, spy) && calledBeforeNext) {
            callMap[spy.id] += 1;
            return true;
        }
        return false;
    }
    /**
	 * A Sinon proxy object (fake, spy, stub)
	 * @typedef {object} SinonProxy
	 * @property {Function} calledBefore - A method that determines if this proxy was called before another one
	 * @property {string} id - Some id
	 * @property {number} callCount - Number of times this proxy has been called
	 */ /**
	 * Returns true when the spies have been called in the order they were supplied in
	 * @param  {SinonProxy[] | SinonProxy} spies An array of proxies, or several proxies as arguments
	 * @returns {boolean} true when spies are called in order, false otherwise
	 */ function calledInOrder(spies) {
        var callMap = {};
        // eslint-disable-next-line no-underscore-dangle
        var _spies = arguments.length > 1 ? arguments : spies;
        return every(_spies, checkAdjacentCalls.bind(null, callMap));
    }
    calledInOrder_1 = calledInOrder;
    return calledInOrder_1;
}
var className_1;
var hasRequiredClassName;
function requireClassName() {
    if (hasRequiredClassName) return className_1;
    hasRequiredClassName = 1;
    /**
	 * Returns a display name for a value from a constructor
	 * @param  {object} value A value to examine
	 * @returns {(string|null)} A string or null
	 */ function className(value) {
        const name = value.constructor && value.constructor.name;
        return name || null;
    }
    className_1 = className;
    return className_1;
}
var deprecated = {};
/* eslint-disable no-console */ var hasRequiredDeprecated;
function requireDeprecated() {
    if (hasRequiredDeprecated) return deprecated;
    hasRequiredDeprecated = 1;
    (function(exports) {
        /**
		 * Returns a function that will invoke the supplied function and print a
		 * deprecation warning to the console each time it is called.
		 * @param  {Function} func
		 * @param  {string} msg
		 * @returns {Function}
		 */ exports.wrap = function(func, msg) {
            var wrapped = function() {
                exports.printWarning(msg);
                return func.apply(this, arguments);
            };
            if (func.prototype) {
                wrapped.prototype = func.prototype;
            }
            return wrapped;
        };
        /**
		 * Returns a string which can be supplied to `wrap()` to notify the user that a
		 * particular part of the sinon API has been deprecated.
		 * @param  {string} packageName
		 * @param  {string} funcName
		 * @returns {string}
		 */ exports.defaultMsg = function(packageName, funcName) {
            return `${packageName}.${funcName} is deprecated and will be removed from the public API in a future version of ${packageName}.`;
        };
        /**
		 * Prints a warning on the console, when it exists
		 * @param  {string} msg
		 * @returns {undefined}
		 */ exports.printWarning = function(msg) {
            /* istanbul ignore next */ if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] === "object" && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].emitWarning) {
                // Emit Warnings in Node
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].emitWarning(msg);
            } else if (console.info) {
                console.info(msg);
            } else {
                console.log(msg);
            }
        };
    })(deprecated);
    return deprecated;
}
var every;
var hasRequiredEvery;
function requireEvery() {
    if (hasRequiredEvery) return every;
    hasRequiredEvery = 1;
    /**
	 * Returns true when fn returns true for all members of obj.
	 * This is an every implementation that works for all iterables
	 * @param  {object}   obj
	 * @param  {Function} fn
	 * @returns {boolean}
	 */ every = function every(obj, fn) {
        var pass = true;
        try {
            // eslint-disable-next-line @sinonjs/no-prototype-methods/no-prototype-methods
            obj.forEach(function() {
                if (!fn.apply(this, arguments)) {
                    // Throwing an error is the only way to break `forEach`
                    throw new Error();
                }
            });
        } catch (e) {
            pass = false;
        }
        return pass;
    };
    return every;
}
var functionName;
var hasRequiredFunctionName;
function requireFunctionName() {
    if (hasRequiredFunctionName) return functionName;
    hasRequiredFunctionName = 1;
    /**
	 * Returns a display name for a function
	 * @param  {Function} func
	 * @returns {string}
	 */ functionName = function functionName(func) {
        if (!func) {
            return "";
        }
        try {
            return func.displayName || func.name || // Use function decomposition as a last resort to get function
            // name. Does not rely on function decomposition to work - if it
            // doesn't debugging will be slightly less informative
            // (i.e. toString will say 'spy' rather than 'myFunc').
            (String(func).match(/function ([^\s(]+)/) || [])[1];
        } catch (e) {
            // Stringify may fail and we might get an exception, as a last-last
            // resort fall back to empty string.
            return "";
        }
    };
    return functionName;
}
var orderByFirstCall_1;
var hasRequiredOrderByFirstCall;
function requireOrderByFirstCall() {
    if (hasRequiredOrderByFirstCall) return orderByFirstCall_1;
    hasRequiredOrderByFirstCall = 1;
    var sort = requireArray().sort;
    var slice = requireArray().slice;
    /**
	 * @private
	 */ function comparator(a, b) {
        // uuid, won't ever be equal
        var aCall = a.getCall(0);
        var bCall = b.getCall(0);
        var aId = aCall && aCall.callId || -1;
        var bId = bCall && bCall.callId || -1;
        return aId < bId ? -1 : 1;
    }
    /**
	 * A Sinon proxy object (fake, spy, stub)
	 * @typedef {object} SinonProxy
	 * @property {Function} getCall - A method that can return the first call
	 */ /**
	 * Sorts an array of SinonProxy instances (fake, spy, stub) by their first call
	 * @param  {SinonProxy[] | SinonProxy} spies
	 * @returns {SinonProxy[]}
	 */ function orderByFirstCall(spies) {
        return sort(slice(spies), comparator);
    }
    orderByFirstCall_1 = orderByFirstCall;
    return orderByFirstCall_1;
}
var _function;
var hasRequired_function;
function require_function() {
    if (hasRequired_function) return _function;
    hasRequired_function = 1;
    var copyPrototype = requireCopyPrototypeMethods();
    _function = copyPrototype(Function.prototype);
    return _function;
}
var map;
var hasRequiredMap;
function requireMap() {
    if (hasRequiredMap) return map;
    hasRequiredMap = 1;
    var copyPrototype = requireCopyPrototypeMethods();
    map = copyPrototype(Map.prototype);
    return map;
}
var object;
var hasRequiredObject;
function requireObject() {
    if (hasRequiredObject) return object;
    hasRequiredObject = 1;
    var copyPrototype = requireCopyPrototypeMethods();
    object = copyPrototype(Object.prototype);
    return object;
}
var set;
var hasRequiredSet;
function requireSet() {
    if (hasRequiredSet) return set;
    hasRequiredSet = 1;
    var copyPrototype = requireCopyPrototypeMethods();
    set = copyPrototype(Set.prototype);
    return set;
}
var string;
var hasRequiredString;
function requireString() {
    if (hasRequiredString) return string;
    hasRequiredString = 1;
    var copyPrototype = requireCopyPrototypeMethods();
    string = copyPrototype(String.prototype);
    return string;
}
var prototypes;
var hasRequiredPrototypes;
function requirePrototypes() {
    if (hasRequiredPrototypes) return prototypes;
    hasRequiredPrototypes = 1;
    prototypes = {
        array: requireArray(),
        function: require_function(),
        map: requireMap(),
        object: requireObject(),
        set: requireSet(),
        string: requireString()
    };
    return prototypes;
}
var typeDetect$1 = {
    exports: {}
};
var typeDetect = typeDetect$1.exports;
var hasRequiredTypeDetect;
function requireTypeDetect() {
    if (hasRequiredTypeDetect) return typeDetect$1.exports;
    hasRequiredTypeDetect = 1;
    (function(module, exports) {
        (function(global, factory) {
            module.exports = factory();
        })(typeDetect, function() {
            /* !
		 * type-detect
		 * Copyright(c) 2013 jake luer <jake@alogicalparadox.com>
		 * MIT Licensed
		 */ var promiseExists = typeof Promise === 'function';
            /* eslint-disable no-undef */ var globalObject = typeof self === 'object' ? self : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"]; // eslint-disable-line id-blacklist
            var symbolExists = typeof Symbol !== 'undefined';
            var mapExists = typeof Map !== 'undefined';
            var setExists = typeof Set !== 'undefined';
            var weakMapExists = typeof WeakMap !== 'undefined';
            var weakSetExists = typeof WeakSet !== 'undefined';
            var dataViewExists = typeof DataView !== 'undefined';
            var symbolIteratorExists = symbolExists && typeof Symbol.iterator !== 'undefined';
            var symbolToStringTagExists = symbolExists && typeof Symbol.toStringTag !== 'undefined';
            var setEntriesExists = setExists && typeof Set.prototype.entries === 'function';
            var mapEntriesExists = mapExists && typeof Map.prototype.entries === 'function';
            var setIteratorPrototype = setEntriesExists && Object.getPrototypeOf(new Set().entries());
            var mapIteratorPrototype = mapEntriesExists && Object.getPrototypeOf(new Map().entries());
            var arrayIteratorExists = symbolIteratorExists && typeof Array.prototype[Symbol.iterator] === 'function';
            var arrayIteratorPrototype = arrayIteratorExists && Object.getPrototypeOf([][Symbol.iterator]());
            var stringIteratorExists = symbolIteratorExists && typeof String.prototype[Symbol.iterator] === 'function';
            var stringIteratorPrototype = stringIteratorExists && Object.getPrototypeOf(''[Symbol.iterator]());
            var toStringLeftSliceLength = 8;
            var toStringRightSliceLength = -1;
            /**
		 * ### typeOf (obj)
		 *
		 * Uses `Object.prototype.toString` to determine the type of an object,
		 * normalising behaviour across engine versions & well optimised.
		 *
		 * @param {Mixed} object
		 * @return {String} object type
		 * @api public
		 */ function typeDetect(obj) {
                /* ! Speed optimisation
		   * Pre:
		   *   string literal     x 3,039,035 ops/sec ±1.62% (78 runs sampled)
		   *   boolean literal    x 1,424,138 ops/sec ±4.54% (75 runs sampled)
		   *   number literal     x 1,653,153 ops/sec ±1.91% (82 runs sampled)
		   *   undefined          x 9,978,660 ops/sec ±1.92% (75 runs sampled)
		   *   function           x 2,556,769 ops/sec ±1.73% (77 runs sampled)
		   * Post:
		   *   string literal     x 38,564,796 ops/sec ±1.15% (79 runs sampled)
		   *   boolean literal    x 31,148,940 ops/sec ±1.10% (79 runs sampled)
		   *   number literal     x 32,679,330 ops/sec ±1.90% (78 runs sampled)
		   *   undefined          x 32,363,368 ops/sec ±1.07% (82 runs sampled)
		   *   function           x 31,296,870 ops/sec ±0.96% (83 runs sampled)
		   */ var typeofObj = typeof obj;
                if (typeofObj !== 'object') {
                    return typeofObj;
                }
                /* ! Speed optimisation
		   * Pre:
		   *   null               x 28,645,765 ops/sec ±1.17% (82 runs sampled)
		   * Post:
		   *   null               x 36,428,962 ops/sec ±1.37% (84 runs sampled)
		   */ if (obj === null) {
                    return 'null';
                }
                /* ! Spec Conformance
		   * Test: `Object.prototype.toString.call(window)``
		   *  - Node === "[object global]"
		   *  - Chrome === "[object global]"
		   *  - Firefox === "[object Window]"
		   *  - PhantomJS === "[object Window]"
		   *  - Safari === "[object Window]"
		   *  - IE 11 === "[object Window]"
		   *  - IE Edge === "[object Window]"
		   * Test: `Object.prototype.toString.call(this)``
		   *  - Chrome Worker === "[object global]"
		   *  - Firefox Worker === "[object DedicatedWorkerGlobalScope]"
		   *  - Safari Worker === "[object DedicatedWorkerGlobalScope]"
		   *  - IE 11 Worker === "[object WorkerGlobalScope]"
		   *  - IE Edge Worker === "[object WorkerGlobalScope]"
		   */ if (obj === globalObject) {
                    return 'global';
                }
                /* ! Speed optimisation
		   * Pre:
		   *   array literal      x 2,888,352 ops/sec ±0.67% (82 runs sampled)
		   * Post:
		   *   array literal      x 22,479,650 ops/sec ±0.96% (81 runs sampled)
		   */ if (Array.isArray(obj) && (symbolToStringTagExists === false || !(Symbol.toStringTag in obj))) {
                    return 'Array';
                }
                // Not caching existence of `window` and related properties due to potential
                // for `window` to be unset before tests in quasi-browser environments.
                if (typeof window === 'object' && window !== null) {
                    /* ! Spec Conformance
		     * (https://html.spec.whatwg.org/multipage/browsers.html#location)
		     * WhatWG HTML$7.7.3 - The `Location` interface
		     * Test: `Object.prototype.toString.call(window.location)``
		     *  - IE <=11 === "[object Object]"
		     *  - IE Edge <=13 === "[object Object]"
		     */ if (typeof window.location === 'object' && obj === window.location) {
                        return 'Location';
                    }
                    /* ! Spec Conformance
		     * (https://html.spec.whatwg.org/#document)
		     * WhatWG HTML$3.1.1 - The `Document` object
		     * Note: Most browsers currently adher to the W3C DOM Level 2 spec
		     *       (https://www.w3.org/TR/DOM-Level-2-HTML/html.html#ID-26809268)
		     *       which suggests that browsers should use HTMLTableCellElement for
		     *       both TD and TH elements. WhatWG separates these.
		     *       WhatWG HTML states:
		     *         > For historical reasons, Window objects must also have a
		     *         > writable, configurable, non-enumerable property named
		     *         > HTMLDocument whose value is the Document interface object.
		     * Test: `Object.prototype.toString.call(document)``
		     *  - Chrome === "[object HTMLDocument]"
		     *  - Firefox === "[object HTMLDocument]"
		     *  - Safari === "[object HTMLDocument]"
		     *  - IE <=10 === "[object Document]"
		     *  - IE 11 === "[object HTMLDocument]"
		     *  - IE Edge <=13 === "[object HTMLDocument]"
		     */ if (typeof window.document === 'object' && obj === window.document) {
                        return 'Document';
                    }
                    if (typeof window.navigator === 'object') {
                        /* ! Spec Conformance
		       * (https://html.spec.whatwg.org/multipage/webappapis.html#mimetypearray)
		       * WhatWG HTML$8.6.1.5 - Plugins - Interface MimeTypeArray
		       * Test: `Object.prototype.toString.call(navigator.mimeTypes)``
		       *  - IE <=10 === "[object MSMimeTypesCollection]"
		       */ if (typeof window.navigator.mimeTypes === 'object' && obj === window.navigator.mimeTypes) {
                            return 'MimeTypeArray';
                        }
                        /* ! Spec Conformance
		       * (https://html.spec.whatwg.org/multipage/webappapis.html#pluginarray)
		       * WhatWG HTML$8.6.1.5 - Plugins - Interface PluginArray
		       * Test: `Object.prototype.toString.call(navigator.plugins)``
		       *  - IE <=10 === "[object MSPluginsCollection]"
		       */ if (typeof window.navigator.plugins === 'object' && obj === window.navigator.plugins) {
                            return 'PluginArray';
                        }
                    }
                    if ((typeof window.HTMLElement === 'function' || typeof window.HTMLElement === 'object') && obj instanceof window.HTMLElement) {
                        /* ! Spec Conformance
		      * (https://html.spec.whatwg.org/multipage/webappapis.html#pluginarray)
		      * WhatWG HTML$4.4.4 - The `blockquote` element - Interface `HTMLQuoteElement`
		      * Test: `Object.prototype.toString.call(document.createElement('blockquote'))``
		      *  - IE <=10 === "[object HTMLBlockElement]"
		      */ if (obj.tagName === 'BLOCKQUOTE') {
                            return 'HTMLQuoteElement';
                        }
                        /* ! Spec Conformance
		       * (https://html.spec.whatwg.org/#htmltabledatacellelement)
		       * WhatWG HTML$4.9.9 - The `td` element - Interface `HTMLTableDataCellElement`
		       * Note: Most browsers currently adher to the W3C DOM Level 2 spec
		       *       (https://www.w3.org/TR/DOM-Level-2-HTML/html.html#ID-82915075)
		       *       which suggests that browsers should use HTMLTableCellElement for
		       *       both TD and TH elements. WhatWG separates these.
		       * Test: Object.prototype.toString.call(document.createElement('td'))
		       *  - Chrome === "[object HTMLTableCellElement]"
		       *  - Firefox === "[object HTMLTableCellElement]"
		       *  - Safari === "[object HTMLTableCellElement]"
		       */ if (obj.tagName === 'TD') {
                            return 'HTMLTableDataCellElement';
                        }
                        /* ! Spec Conformance
		       * (https://html.spec.whatwg.org/#htmltableheadercellelement)
		       * WhatWG HTML$4.9.9 - The `td` element - Interface `HTMLTableHeaderCellElement`
		       * Note: Most browsers currently adher to the W3C DOM Level 2 spec
		       *       (https://www.w3.org/TR/DOM-Level-2-HTML/html.html#ID-82915075)
		       *       which suggests that browsers should use HTMLTableCellElement for
		       *       both TD and TH elements. WhatWG separates these.
		       * Test: Object.prototype.toString.call(document.createElement('th'))
		       *  - Chrome === "[object HTMLTableCellElement]"
		       *  - Firefox === "[object HTMLTableCellElement]"
		       *  - Safari === "[object HTMLTableCellElement]"
		       */ if (obj.tagName === 'TH') {
                            return 'HTMLTableHeaderCellElement';
                        }
                    }
                }
                /* ! Speed optimisation
		  * Pre:
		  *   Float64Array       x 625,644 ops/sec ±1.58% (80 runs sampled)
		  *   Float32Array       x 1,279,852 ops/sec ±2.91% (77 runs sampled)
		  *   Uint32Array        x 1,178,185 ops/sec ±1.95% (83 runs sampled)
		  *   Uint16Array        x 1,008,380 ops/sec ±2.25% (80 runs sampled)
		  *   Uint8Array         x 1,128,040 ops/sec ±2.11% (81 runs sampled)
		  *   Int32Array         x 1,170,119 ops/sec ±2.88% (80 runs sampled)
		  *   Int16Array         x 1,176,348 ops/sec ±5.79% (86 runs sampled)
		  *   Int8Array          x 1,058,707 ops/sec ±4.94% (77 runs sampled)
		  *   Uint8ClampedArray  x 1,110,633 ops/sec ±4.20% (80 runs sampled)
		  * Post:
		  *   Float64Array       x 7,105,671 ops/sec ±13.47% (64 runs sampled)
		  *   Float32Array       x 5,887,912 ops/sec ±1.46% (82 runs sampled)
		  *   Uint32Array        x 6,491,661 ops/sec ±1.76% (79 runs sampled)
		  *   Uint16Array        x 6,559,795 ops/sec ±1.67% (82 runs sampled)
		  *   Uint8Array         x 6,463,966 ops/sec ±1.43% (85 runs sampled)
		  *   Int32Array         x 5,641,841 ops/sec ±3.49% (81 runs sampled)
		  *   Int16Array         x 6,583,511 ops/sec ±1.98% (80 runs sampled)
		  *   Int8Array          x 6,606,078 ops/sec ±1.74% (81 runs sampled)
		  *   Uint8ClampedArray  x 6,602,224 ops/sec ±1.77% (83 runs sampled)
		  */ var stringTag = symbolToStringTagExists && obj[Symbol.toStringTag];
                if (typeof stringTag === 'string') {
                    return stringTag;
                }
                var objPrototype = Object.getPrototypeOf(obj);
                /* ! Speed optimisation
		  * Pre:
		  *   regex literal      x 1,772,385 ops/sec ±1.85% (77 runs sampled)
		  *   regex constructor  x 2,143,634 ops/sec ±2.46% (78 runs sampled)
		  * Post:
		  *   regex literal      x 3,928,009 ops/sec ±0.65% (78 runs sampled)
		  *   regex constructor  x 3,931,108 ops/sec ±0.58% (84 runs sampled)
		  */ if (objPrototype === RegExp.prototype) {
                    return 'RegExp';
                }
                /* ! Speed optimisation
		  * Pre:
		  *   date               x 2,130,074 ops/sec ±4.42% (68 runs sampled)
		  * Post:
		  *   date               x 3,953,779 ops/sec ±1.35% (77 runs sampled)
		  */ if (objPrototype === Date.prototype) {
                    return 'Date';
                }
                /* ! Spec Conformance
		   * (http://www.ecma-international.org/ecma-262/6.0/index.html#sec-promise.prototype-@@tostringtag)
		   * ES6$25.4.5.4 - Promise.prototype[@@toStringTag] should be "Promise":
		   * Test: `Object.prototype.toString.call(Promise.resolve())``
		   *  - Chrome <=47 === "[object Object]"
		   *  - Edge <=20 === "[object Object]"
		   *  - Firefox 29-Latest === "[object Promise]"
		   *  - Safari 7.1-Latest === "[object Promise]"
		   */ if (promiseExists && objPrototype === Promise.prototype) {
                    return 'Promise';
                }
                /* ! Speed optimisation
		  * Pre:
		  *   set                x 2,222,186 ops/sec ±1.31% (82 runs sampled)
		  * Post:
		  *   set                x 4,545,879 ops/sec ±1.13% (83 runs sampled)
		  */ if (setExists && objPrototype === Set.prototype) {
                    return 'Set';
                }
                /* ! Speed optimisation
		  * Pre:
		  *   map                x 2,396,842 ops/sec ±1.59% (81 runs sampled)
		  * Post:
		  *   map                x 4,183,945 ops/sec ±6.59% (82 runs sampled)
		  */ if (mapExists && objPrototype === Map.prototype) {
                    return 'Map';
                }
                /* ! Speed optimisation
		  * Pre:
		  *   weakset            x 1,323,220 ops/sec ±2.17% (76 runs sampled)
		  * Post:
		  *   weakset            x 4,237,510 ops/sec ±2.01% (77 runs sampled)
		  */ if (weakSetExists && objPrototype === WeakSet.prototype) {
                    return 'WeakSet';
                }
                /* ! Speed optimisation
		  * Pre:
		  *   weakmap            x 1,500,260 ops/sec ±2.02% (78 runs sampled)
		  * Post:
		  *   weakmap            x 3,881,384 ops/sec ±1.45% (82 runs sampled)
		  */ if (weakMapExists && objPrototype === WeakMap.prototype) {
                    return 'WeakMap';
                }
                /* ! Spec Conformance
		   * (http://www.ecma-international.org/ecma-262/6.0/index.html#sec-dataview.prototype-@@tostringtag)
		   * ES6$24.2.4.21 - DataView.prototype[@@toStringTag] should be "DataView":
		   * Test: `Object.prototype.toString.call(new DataView(new ArrayBuffer(1)))``
		   *  - Edge <=13 === "[object Object]"
		   */ if (dataViewExists && objPrototype === DataView.prototype) {
                    return 'DataView';
                }
                /* ! Spec Conformance
		   * (http://www.ecma-international.org/ecma-262/6.0/index.html#sec-%mapiteratorprototype%-@@tostringtag)
		   * ES6$23.1.5.2.2 - %MapIteratorPrototype%[@@toStringTag] should be "Map Iterator":
		   * Test: `Object.prototype.toString.call(new Map().entries())``
		   *  - Edge <=13 === "[object Object]"
		   */ if (mapExists && objPrototype === mapIteratorPrototype) {
                    return 'Map Iterator';
                }
                /* ! Spec Conformance
		   * (http://www.ecma-international.org/ecma-262/6.0/index.html#sec-%setiteratorprototype%-@@tostringtag)
		   * ES6$23.2.5.2.2 - %SetIteratorPrototype%[@@toStringTag] should be "Set Iterator":
		   * Test: `Object.prototype.toString.call(new Set().entries())``
		   *  - Edge <=13 === "[object Object]"
		   */ if (setExists && objPrototype === setIteratorPrototype) {
                    return 'Set Iterator';
                }
                /* ! Spec Conformance
		   * (http://www.ecma-international.org/ecma-262/6.0/index.html#sec-%arrayiteratorprototype%-@@tostringtag)
		   * ES6$22.1.5.2.2 - %ArrayIteratorPrototype%[@@toStringTag] should be "Array Iterator":
		   * Test: `Object.prototype.toString.call([][Symbol.iterator]())``
		   *  - Edge <=13 === "[object Object]"
		   */ if (arrayIteratorExists && objPrototype === arrayIteratorPrototype) {
                    return 'Array Iterator';
                }
                /* ! Spec Conformance
		   * (http://www.ecma-international.org/ecma-262/6.0/index.html#sec-%stringiteratorprototype%-@@tostringtag)
		   * ES6$21.1.5.2.2 - %StringIteratorPrototype%[@@toStringTag] should be "String Iterator":
		   * Test: `Object.prototype.toString.call(''[Symbol.iterator]())``
		   *  - Edge <=13 === "[object Object]"
		   */ if (stringIteratorExists && objPrototype === stringIteratorPrototype) {
                    return 'String Iterator';
                }
                /* ! Speed optimisation
		  * Pre:
		  *   object from null   x 2,424,320 ops/sec ±1.67% (76 runs sampled)
		  * Post:
		  *   object from null   x 5,838,000 ops/sec ±0.99% (84 runs sampled)
		  */ if (objPrototype === null) {
                    return 'Object';
                }
                return Object.prototype.toString.call(obj).slice(toStringLeftSliceLength, toStringRightSliceLength);
            }
            return typeDetect;
        });
    })(typeDetect$1);
    return typeDetect$1.exports;
}
var typeOf;
var hasRequiredTypeOf;
function requireTypeOf() {
    if (hasRequiredTypeOf) return typeOf;
    hasRequiredTypeOf = 1;
    var type = requireTypeDetect();
    /**
	 * Returns the lower-case result of running type from type-detect on the value
	 * @param  {*} value
	 * @returns {string}
	 */ typeOf = function typeOf(value) {
        return type(value).toLowerCase();
    };
    return typeOf;
}
var valueToString_1;
var hasRequiredValueToString;
function requireValueToString() {
    if (hasRequiredValueToString) return valueToString_1;
    hasRequiredValueToString = 1;
    /**
	 * Returns a string representation of the value
	 * @param  {*} value
	 * @returns {string}
	 */ function valueToString(value) {
        if (value && value.toString) {
            // eslint-disable-next-line @sinonjs/no-prototype-methods/no-prototype-methods
            return value.toString();
        }
        return String(value);
    }
    valueToString_1 = valueToString;
    return valueToString_1;
}
var lib;
var hasRequiredLib;
function requireLib() {
    if (hasRequiredLib) return lib;
    hasRequiredLib = 1;
    lib = {
        global: requireGlobal(),
        calledInOrder: requireCalledInOrder(),
        className: requireClassName(),
        deprecated: requireDeprecated(),
        every: requireEvery(),
        functionName: requireFunctionName(),
        orderByFirstCall: requireOrderByFirstCall(),
        prototypes: requirePrototypes(),
        typeOf: requireTypeOf(),
        valueToString: requireValueToString()
    };
    return lib;
}
var hasRequiredFakeTimersSrc;
function requireFakeTimersSrc() {
    if (hasRequiredFakeTimersSrc) return fakeTimersSrc;
    hasRequiredFakeTimersSrc = 1;
    const globalObject = requireLib().global;
    /**
	 * @typedef {"nextAsync" | "manual" | "interval"} TickMode
	 */ /**
	 * @typedef {object} NextAsyncTickMode
	 * @property {"nextAsync"} mode - runs timers one macrotask at a time
	 */ /**
	 * @typedef {object} ManualTickMode
	 * @property {"manual"} mode - advances only when the caller explicitly ticks
	 */ /**
	 * @typedef {object} IntervalTickMode
	 * @property {"interval"} mode - advances automatically on a native interval
	 * @property {number} [delta] - interval duration in milliseconds
	 */ /**
	 * @typedef {IntervalTickMode | NextAsyncTickMode | ManualTickMode} TimerTickMode
	 */ /**
	 * @callback FakeTimersFunction
	 * @param {...unknown[]} args
	 * @returns {unknown}
	 */ /**
	 * @callback VoidVarArgsFunc
	 * @param {...unknown[]} args - optional arguments to call the callback with
	 * @returns {void}
	 */ /**
	 * @callback NextTick
	 * @param {VoidVarArgsFunc} callback - the callback to run
	 * @param {...unknown[]} args - optional arguments to call the callback with
	 * @returns {void}
	 */ /**
	 * @callback SetImmediate
	 * @param {VoidVarArgsFunc} callback - the callback to run
	 * @param {...unknown[]} args - optional arguments to call the callback with
	 * @returns {NodeImmediate}
	 */ /**
	 * @callback SetTimeout
	 * @param {VoidVarArgsFunc} callback - the callback to run
	 * @param {number} [delay] - optional delay in milliseconds
	 * @param {...unknown[]} args - optional arguments to call the callback with
	 * @returns {TimerId} - the timeout identifier
	 */ /**
	 * @callback ClearTimeout
	 * @param {TimerId} [id] - the timeout identifier to clear
	 * @returns {void}
	 */ /**
	 * @callback SetInterval
	 * @param {VoidVarArgsFunc} callback - the callback to run
	 * @param {number} [delay] - optional delay in milliseconds
	 * @param {...unknown[]} args - optional arguments to call the callback with
	 * @returns {TimerId} - the interval identifier
	 */ /**
	 * @callback ClearInterval
	 * @param {TimerId} [id] - the interval identifier to clear
	 * @returns {void}
	 */ /**
	 * @callback QueueMicrotask
	 * @param {VoidVarArgsFunc} callback - the callback to run
	 * @returns {void}
	 */ /**
	 * @callback TimeRemaining
	 * @returns {number}
	 */ /**
	 * @typedef {object} IdleDeadline
	 * @property {boolean} didTimeout - whether or not the callback was called before reaching the optional timeout
	 * @property {TimeRemaining} timeRemaining - a floating-point value providing an estimate of the number of milliseconds remaining in the current idle period
	 */ /**
	 * @callback RequestIdleCallbackCallback
	 * @param {IdleDeadline} deadline
	 */ /**
	 * Queues a function to be called during a browser's idle periods
	 * @callback RequestIdleCallback
	 * @param {RequestIdleCallbackCallback} callback
	 * @param {{timeout?: number}} [options] - an options object
	 * @returns {number} the id
	 */ /**
	 * @callback AnimationFrameCallback
	 * @param {number} timestamp
	 */ /**
	 * @callback RequestAnimationFrame
	 * @param {AnimationFrameCallback} callback
	 * @returns {TimerId} - the request id
	 */ /**
	 * @callback CancelAnimationFrame
	 * @param {TimerId} id - cancels a frame callback
	 * @returns {void}
	 */ /**
	 * @callback CancelIdleCallback
	 * @param {TimerId} id - cancels a scheduled idle callback
	 * @returns {void}
	 */ /**
	 * @callback ClearImmediate
	 * @param {NodeImmediate} id - faked `clearImmediate`
	 * @returns {void}
	 */ /**
	 * @callback CountTimers
	 * @returns {number}
	 */ /**
	 * @callback RunMicrotasks
	 * @returns {void}
	 */ /**
	 * @typedef {object} TemporalDuration
	 * @property {number} years - years component
	 * @property {number} months - months component
	 * @property {number} weeks - weeks component
	 * @property {number} days - days component
	 * @property {number} hours - hours component
	 * @property {number} minutes - minutes component
	 * @property {number} seconds - seconds component
	 * @property {number} milliseconds - milliseconds component
	 * @property {number} microseconds - microseconds component
	 * @property {number} nanoseconds - nanoseconds component
	 * @property {(options: {unit: string, relativeTo?: unknown}) => number} total - converts to a single unit
	 */ /**
	 * @typedef {object} TemporalTimelike
	 * @property {number} epochMilliseconds - milliseconds since the Unix epoch (present on Temporal.Instant and Temporal.ZonedDateTime)
	 */ /**
	 * @callback Tick
	 * @param {number|string|TemporalDuration} tickValue milliseconds, a string parseable by parseTime, or a Temporal.Duration
	 * @returns {number} will return the new `now` value
	 */ /**
	 * @callback TickAsync
	 * @param {number|string|TemporalDuration} tickValue milliseconds, a string parseable by parseTime, or a Temporal.Duration
	 * @returns {Promise<number>}
	 */ /**
	 * @callback Next
	 * @returns {number}
	 */ /**
	 * @callback NextAsync
	 * @returns {Promise<number>}
	 */ /**
	 * @callback RunAll
	 * @returns {number}
	 */ /**
	 * @callback RunToFrame
	 * @returns {number}
	 */ /**
	 * @callback RunAllAsync
	 * @returns {Promise<number>}
	 */ /**
	 * @callback RunToLast
	 * @returns {number}
	 */ /**
	 * @callback RunToLastAsync
	 * @returns {Promise<number>}
	 */ /**
	 * @callback Reset
	 * @returns {void}
	 */ /**
	 * @callback SetSystemTime
	 * @param {number|Date|TemporalTimelike} [now] initial mocked time, as milliseconds since epoch, a Date, a Temporal.Instant, or a Temporal.ZonedDateTime
	 * @returns {void}
	 */ /**
	 * @callback Jump
	 * @param {number|string|TemporalDuration} tickValue milliseconds, a human-readable value like "01:11:15", or a Temporal.Duration
	 * @returns {number}
	 */ /**
	 * @callback Uninstall
	 * @returns {void}
	 */ /**
	 * @callback SetTickMode
	 * @param {SetTickModeConfig} tickModeConfig - The new configuration for how the clock should tick.
	 * @returns {void}
	 */ /**
	 * @callback Hrtime
	 * @param {Array<number>} [prev]
	 * @returns {Array<number>}
	 */ /**
	 * @callback WithGlobal
	 * @param {object} _global Namespace to mock (e.g. `window`)
	 * @returns {FakeTimers}
	 */ /**
	 * @typedef {"setTimeout" | "clearTimeout" | "setImmediate" | "clearImmediate" | "setInterval" | "clearInterval" | "Date" | "nextTick" | "hrtime" | "requestAnimationFrame" | "cancelAnimationFrame" | "requestIdleCallback" | "cancelIdleCallback" | "performance" | "queueMicrotask" | "Intl" | "Temporal"} FakeMethod
	 */ /**
	 * @typedef {number | NodeImmediate | Timer} TimerId
	 */ /* eslint-disable jsdoc/reject-any-type */ /**
	 * @typedef {Record<string, any> & {
	 *   setTimeout?: SetTimeout,
	 *   clearTimeout?: ClearTimeout,
	 *   setInterval?: SetInterval,
	 *   clearInterval?: ClearInterval,
	 *   setImmediate?: SetImmediate,
	 *   clearImmediate?: ClearImmediate,
	 *   queueMicrotask?: QueueMicrotask,
	 *   requestAnimationFrame?: RequestAnimationFrame,
	 *   cancelAnimationFrame?: CancelAnimationFrame,
	 *   requestIdleCallback?: RequestIdleCallback,
	 *   cancelIdleCallback?: CancelIdleCallback,
	 *   process?: any,
	 *   performance?: any,
	 *   Performance?: any,
	 *   Intl?: any,
	 *   Temporal?: any,
	 *   Promise?: typeof Promise,
	 *   Date: typeof Date & { isFake?: boolean, toSource?: () => string, clock?: any }
	 * }} GlobalObject
	 */ /**
	 * @typedef {object} TimerHeap
	 * @property {Timer[]} timers - the heap-ordered timers
	 * @property {() => Timer | undefined} peek - returns the next timer without removing it
	 * @property {(timer: Timer) => void} push - adds a timer to the heap
	 * @property {() => Timer | undefined} pop - removes and returns the next timer
	 * @property {(timer: Timer) => void} remove - removes a specific timer
	 */ /**
	 * @typedef {object} ClockTickMode
	 * @property {TickMode} mode - active tick mode
	 * @property {number} counter - increments whenever the mode changes
	 * @property {number} [delta] - interval length in milliseconds
	 */ /**
	 * @typedef {object} SetTickModeConfig
	 * @property {TickMode} mode - desired tick mode
	 * @property {number} [delta] - interval length in milliseconds
	 */ /**
	 * @typedef {Record<string, any> & { clock: Clock }} IntlWithClock
	 */ /**
	 * @typedef {Record<string, any> & { now: () => number }} PerformanceLike
	 */ /**
	 * @typedef {object} Timers
	 * @property {SetTimeout} setTimeout - native `setTimeout`
	 * @property {ClearTimeout} clearTimeout - native `clearTimeout`
	 * @property {SetInterval} setInterval - native `setInterval`
	 * @property {ClearInterval} clearInterval - native `clearInterval`
	 * @property {typeof Date} Date - native `Date`
	 * @property {typeof Intl} [Intl] - native `Intl`
	 * @property {any} [Temporal] - native `Temporal`
	 * @property {SetImmediate} [setImmediate] - native `setImmediate`, if available
	 * @property {ClearImmediate} [clearImmediate] - native `clearImmediate`, if available
	 * @property {Hrtime} [hrtime] - native `process.hrtime`, if available
	 * @property {NextTick} [nextTick] - native `process.nextTick`, if available
	 * @property {PerformanceLike} [performance] - native `performance`, if available
	 * @property {RequestAnimationFrame} [requestAnimationFrame] - native `requestAnimationFrame`, if available
	 * @property {QueueMicrotask} [queueMicrotask] - whether `queueMicrotask` exists
	 * @property {CancelAnimationFrame} [cancelAnimationFrame] - native `cancelAnimationFrame`, if available
	 * @property {RequestIdleCallback} [requestIdleCallback] - native `requestIdleCallback`, if available
	 * @property {CancelIdleCallback} [cancelIdleCallback] - native `cancelIdleCallback`, if available
	 */ /**
	 * @typedef {object} ClockState
	 * @property {number} tickFrom - lower bound of the current tick range
	 * @property {number} tickTo - upper bound of the current tick range
	 * @property {number} [previous] - previous timer time used during ticking
	 * @property {number | null} [oldNow] - previous value of `now`
	 * @property {Timer} [timer] - timer currently being processed
	 * @property {unknown} [firstException] - first exception raised while processing timers
	 * @property {number} [nanosTotal] - accumulated nanoseconds from fractional ticks
	 * @property {number} [msFloat] - accumulated fractional milliseconds
	 * @property {number} [ms] - accumulated whole milliseconds
	 */ /**
	 * @typedef {object} TimerInitialProps
	 * @property {VoidVarArgsFunc} func - callback or string to execute
	 * @property {unknown[]} [args] - arguments passed to the callback
	 * @property {'Timeout' | 'Interval' | 'Immediate' | 'AnimationFrame' | 'IdleCallback'} [type] - timer kind
	 * @property {number} [delay] - requested delay in milliseconds
	 * @property {number} [callAt] - scheduled execution time
	 * @property {number} [createdAt] - time at which the timer was created
	 * @property {boolean} [immediate] - whether this timer should run before non-immediate timers at the same time
	 * @property {number} [id] - unique timer identifier
	 * @property {Error} [error] - captured stack for loop diagnostics
	 * @property {number} [interval] - interval for repeated timers
	 * @property {boolean} [animation] - whether this is an animation frame timer
	 * @property {boolean} [requestIdleCallback] - whether this is an idle callback timer
	 * @property {number} [order] - execution order for timers at the same time
	 * @property {number} [heapIndex] - index in the timer heap
	 */ /**
	 * @callback CreateClockCallback
	 * @param {number|Date|TemporalTimelike} [start] initial mocked time, as milliseconds since epoch, a Date, a Temporal.Instant, or a Temporal.ZonedDateTime
	 * @param {number} [loopLimit] maximum number of timers run before aborting with an infinite-loop error
	 * @returns {Clock}
	 */ /**
	 * @callback InstallCallback
	 * @param {Config} [config] Optional config
	 * @returns {Clock}
	 */ /**
	 * @typedef {object} FakeTimers
	 * @property {Timers} timers - the native timer APIs saved for later restoration
	 * @property {CreateClockCallback} createClock - creates a new fake clock
	 * @property {InstallCallback} install - installs the fake timers onto the default global object
	 * @property {WithGlobal} withGlobal - creates a fake-timers instance for a provided global object
	 */ /**
	 * @typedef {object} Clock
	 * @property {number} now - current mocked time in milliseconds
	 * @property {typeof Date & {clock?: Clock, isFake?: boolean, toSource?: () => string}} Date - fake Date constructor bound to this clock
	 * @property {number} loopLimit - maximum number of timers before assuming an infinite loop
	 * @property {RequestIdleCallback} requestIdleCallback - schedules an idle callback
	 * @property {CancelIdleCallback} cancelIdleCallback - cancels a scheduled idle callback
	 * @property {SetTimeout} setTimeout - faked `setTimeout`
	 * @property {ClearTimeout} clearTimeout - faked `clearTimeout`
	 * @property {NextTick} nextTick - faked `process.nextTick`
	 * @property {QueueMicrotask} queueMicrotask - faked `queueMicrotask`
	 * @property {SetInterval} setInterval - faked `setInterval`
	 * @property {ClearInterval} clearInterval - faked `clearInterval`
	 * @property {SetImmediate} setImmediate - faked `setImmediate`
	 * @property {ClearImmediate} clearImmediate - faked `clearImmediate`
	 * @property {CountTimers} countTimers - counts scheduled timers
	 * @property {RequestAnimationFrame} requestAnimationFrame - schedules a frame callback
	 * @property {CancelAnimationFrame} cancelAnimationFrame - cancels a frame callback
	 * @property {RunMicrotasks} runMicrotasks - drains microtasks
	 * @property {Tick} tick - advances fake time synchronously
	 * @property {TickAsync} tickAsync - advances fake time asynchronously
	 * @property {Next} next - runs the next scheduled timer
	 * @property {NextAsync} nextAsync - runs the next scheduled timer asynchronously
	 * @property {RunAll} runAll - runs all scheduled timers
	 * @property {RunToFrame} runToFrame - runs timers up to the next animation frame
	 * @property {RunAllAsync} runAllAsync - runs all scheduled timers asynchronously
	 * @property {RunToLast} runToLast - runs timers up to the last scheduled timer
	 * @property {RunToLastAsync} runToLastAsync - runs timers up to the last scheduled timer asynchronously
	 * @property {Reset} reset - clears all timers and resets the clock
	 * @property {SetSystemTime} setSystemTime - sets the clock to a specific wall-clock time
	 * @property {Jump} jump - advances time and returns the new `now`
	 * @property {any} performance - fake performance object
	 * @property {Hrtime} hrtime - faked `process.hrtime`
	 * @property {Uninstall} uninstall - restores native timers
	 * @property {string[]} methods - names of faked methods
	 * @property {boolean} [shouldClearNativeTimers] - inherited from config
	 * @property {{methodName:string, original:unknown}[] | undefined} timersModuleMethods - saved Node timers module methods
	 * @property {{methodName:string, original:unknown}[] | undefined} timersPromisesModuleMethods - saved Node timers/promises methods
	 * @property {Map<VoidVarArgsFunc, AbortSignal>} abortListenerMap - active abort listeners
	 * @property {SetTickMode} setTickMode - switches the auto-tick mode
	 * @property {Map<number, Timer>} [timers] - internal timer storage
	 * @property {TimerHeap} [timerHeap] - internal timer heap
	 * @property {boolean} [duringTick] - internal flag
	 * @property {boolean} isNearInfiniteLimit - internal flag indicating the loop limit is nearly reached
	 * @property {TimerId} [attachedInterval] - internal flag
	 * @property {ClockTickMode} [tickMode] - internal flag
	 * @property {Timer[]} [jobs] - internal flag
	 * @property {IntlWithClock} [Intl] - fake Intl object
	 * @property {any} [Temporal] - fake Temporal object
	 */ /* eslint-enable jsdoc/reject-any-type */ /**
	 * Configuration object for the `install` method.
	 * @typedef {object} Config
	 * @property {number|Date|TemporalTimelike} [now] initial mocked time, as milliseconds since epoch, a Date, a Temporal.Instant, or a Temporal.ZonedDateTime
	 * @property {FakeMethod[]} [toFake] method names that should be faked
	 * @property {FakeMethod[]} [toNotFake] method names that should remain native
	 * @property {number} [loopLimit] maximum number of timers run before aborting with an infinite-loop error
	 * @property {boolean} [shouldAdvanceTime] automatically increments mocked time while the clock is installed
	 * @property {number} [advanceTimeDelta] interval in milliseconds used when `shouldAdvanceTime` is enabled
	 * @property {boolean} [shouldClearNativeTimers] forwards clear calls to native methods when the timer is not fake
	 * @property {boolean} [ignoreMissingTimers] suppresses errors when a requested timer is missing from the global object
	 * @property {GlobalObject} [target] global object to install onto
	 */ /**
	 * The internal structure to describe a scheduled fake timer
	 * @typedef {TimerInitialProps} Timer
	 * @property {unknown[]} args - arguments passed to the callback
	 * @property {number} callAt - scheduled execution time
	 * @property {number} createdAt - time at which the timer was created
	 * @property {number} id - unique timer identifier
	 * @property {'Timeout' | 'Interval' | 'Immediate' | 'AnimationFrame' | 'IdleCallback'} type - timer kind
	 */ /**
	 * @callback NodeImmediateHasRef
	 * @returns {boolean}
	 */ /**
	 * @callback NodeImmediateRef
	 * @returns {NodeImmediate}
	 */ /**
	 * @callback NodeImmediateUnref
	 * @returns {NodeImmediate}
	 */ /**
	 * A Node timer
	 * @typedef {object} NodeImmediate
	 * @property {NodeImmediateHasRef} hasRef - reports whether the timer keeps the event loop alive
	 * @property {NodeImmediateRef} ref - marks the timer as referenced
	 * @property {NodeImmediateUnref} unref - marks the timer as unreferenced
	 */ /* eslint-disable complexity */ /**
	 * Mocks available features in the specified global namespace.
	 * @param {GlobalObject} _global Namespace to mock (e.g. `window`)
	 * @returns {FakeTimers}
	 */ function withGlobal(_global) {
        const maxTimeout = Math.pow(2, 31) - 1; //see https://heycam.github.io/webidl/#abstract-opdef-converttoint
        const idCounterStart = 1e12; // arbitrarily large number to avoid collisions with native timer IDs
        const NOOP = function() {
            return undefined;
        };
        const NOOP_ARRAY = function() {
            return [];
        };
        const isPresent = {};
        let timeoutResult, addTimerReturnsObject = false;
        if (_global.setTimeout) {
            isPresent.setTimeout = true;
            timeoutResult = _global.setTimeout(NOOP, 0);
            addTimerReturnsObject = typeof timeoutResult === "object";
        }
        isPresent.clearTimeout = Boolean(_global.clearTimeout);
        isPresent.setInterval = Boolean(_global.setInterval);
        isPresent.clearInterval = Boolean(_global.clearInterval);
        isPresent.hrtime = _global.process && typeof _global.process.hrtime === "function";
        isPresent.hrtimeBigint = isPresent.hrtime && typeof _global.process.hrtime.bigint === "function";
        isPresent.nextTick = _global.process && typeof _global.process.nextTick === "function";
        const utilPromisify = _global.process && _global.__vitest_required__?.util.promisify;
        isPresent.performance = _global.performance && typeof _global.performance.now === "function";
        const hasPerformancePrototype = _global.Performance && (typeof _global.Performance).match(/^(function|object)$/);
        const hasPerformanceConstructorPrototype = _global.performance && _global.performance.constructor && _global.performance.constructor.prototype;
        isPresent.queueMicrotask = Object.prototype.hasOwnProperty.call(_global, "queueMicrotask");
        isPresent.requestAnimationFrame = _global.requestAnimationFrame && typeof _global.requestAnimationFrame === "function";
        isPresent.cancelAnimationFrame = _global.cancelAnimationFrame && typeof _global.cancelAnimationFrame === "function";
        isPresent.requestIdleCallback = _global.requestIdleCallback && typeof _global.requestIdleCallback === "function";
        isPresent.cancelIdleCallback = _global.cancelIdleCallback && typeof _global.cancelIdleCallback === "function";
        isPresent.setImmediate = _global.setImmediate && typeof _global.setImmediate === "function";
        isPresent.clearImmediate = _global.clearImmediate && typeof _global.clearImmediate === "function";
        isPresent.Intl = _global.Intl && typeof _global.Intl === "object";
        isPresent.Temporal = _global.Temporal !== null && typeof _global.Temporal === "object" && typeof _global.Temporal.Now !== "undefined" && typeof _global.Temporal.Instant !== "undefined";
        if (_global.clearTimeout) {
            _global.clearTimeout(timeoutResult);
        }
        const NativeDate = _global.Date;
        const NativeIntl = isPresent.Intl ? Object.defineProperties(Object.create(null), Object.getOwnPropertyDescriptors(_global.Intl)) : undefined;
        const NativeTemporal = isPresent.Temporal ? _global.Temporal : undefined;
        let uniqueTimerId = idCounterStart;
        /** @type {number} */ let uniqueTimerOrder = 0;
        if (NativeDate === undefined) {
            throw new Error("The global scope doesn't have a `Date` object" + " (see https://github.com/sinonjs/sinon/issues/1852#issuecomment-419622780)");
        }
        isPresent.Date = true;
        /**
	     * The PerformanceEntry object encapsulates a single performance metric
	     * that is part of the browser's performance timeline.
	     *
	     * This is an object returned by the `mark` and `measure` methods on the Performance prototype
	     */ class FakePerformanceEntry {
            constructor(name, entryType, startTime, duration){
                this.name = name;
                this.entryType = entryType;
                this.startTime = startTime;
                this.duration = duration;
            }
            toJSON() {
                return JSON.stringify({
                    ...this
                });
            }
        }
        /**
	     * @param {number} num
	     * @returns {boolean}
	     */ function isNumberFinite(num) {
            if (Number.isFinite) {
                return Number.isFinite(num);
            }
            return isFinite(num);
        }
        /**
	     * @param {Clock} clock
	     * @param {number} i
	     */ function checkIsNearInfiniteLimit(clock, i) {
            if (clock.loopLimit && i === clock.loopLimit - 1) {
                clock.isNearInfiniteLimit = true;
            }
        }
        /**
	     * @param {Clock} clock
	     */ function resetIsNearInfiniteLimit(clock) {
            if (clock) {
                clock.isNearInfiniteLimit = false;
            }
        }
        /**
	     * Parse strings like "01:10:00" (meaning 1 hour, 10 minutes, 0 seconds) into
	     * number of milliseconds. This is used to support human-readable strings passed
	     * to clock.tick()
	     * @param {string} str
	     * @returns {number}
	     */ function parseTime(str) {
            if (!str) {
                return 0;
            }
            const strings = str.split(":");
            const l = strings.length;
            let i = l;
            let ms = 0;
            let parsed;
            if (l > 3 || !/^(\d\d:){0,2}\d\d?$/.test(str)) {
                throw new Error("tick only understands numbers, 'm:s' and 'h:m:s'. Each part must be two digits");
            }
            while(i--){
                parsed = parseInt(strings[i], 10);
                if (parsed >= 60) {
                    throw new Error(`Invalid time ${str}`);
                }
                ms += parsed * Math.pow(60, l - i - 1);
            }
            return ms * 1000;
        }
        /**
	     * Get the decimal part of the millisecond value as nanoseconds
	     * @param {number} msFloat the number of milliseconds
	     * @returns {number} an integer number of nanoseconds in the range [0,1e6)
	     *
	     * Example: nanoRemainer(123.456789) -> 456789
	     */ function nanoRemainder(msFloat) {
            const modulo = 1e6;
            const remainder = msFloat * 1e6 % modulo;
            const positiveRemainder = remainder < 0 ? remainder + modulo : remainder;
            return Math.floor(positiveRemainder);
        }
        /**
	     * Used to grok the `now` parameter to createClock.
	     * @param {Date|number|TemporalTimelike} epoch the system time
	     * @returns {number}
	     */ function getEpoch(epoch) {
            if (!epoch) {
                return 0;
            }
            if (typeof epoch === "number") {
                return epoch;
            }
            if (typeof /** @type {Date} */ epoch.getTime === "function") {
                return /** @type {Date} */ epoch.getTime();
            }
            if (typeof /** @type {TemporalTimelike} */ epoch.epochMilliseconds === "number") {
                // Temporal.Instant and Temporal.ZonedDateTime both have epochMilliseconds
                return /** @type {TemporalTimelike} */ epoch.epochMilliseconds;
            }
            throw new TypeError("now should be milliseconds since UNIX epoch");
        }
        /**
	     * @param {number} from
	     * @param {number} to
	     * @param {Timer} timer
	     * @returns {boolean}
	     */ function inRange(from, to, timer) {
            return timer && timer.callAt >= from && timer.callAt <= to;
        }
        /**
	     * @param {Clock} clock
	     * @param {Timer} job
	     * @returns {Error}
	     */ function getInfiniteLoopError(clock, job) {
            const infiniteLoopError = new Error(`Aborting after running ${clock.loopLimit} timers, assuming an infinite loop!`);
            if (!job.error) {
                return infiniteLoopError;
            }
            // pattern never matched in Node
            const computedTargetPattern = /target\.*[<|(|[].*?[>|\]|)]\s*/;
            let clockMethodPattern = new RegExp(String(Object.keys(clock).join("|")));
            if (addTimerReturnsObject) {
                // node.js environment
                clockMethodPattern = new RegExp(`\\s+at (Object\\.)?(?:${Object.keys(clock).join("|")})\\s+`);
            }
            let matchedLineIndex = -1;
            job.error.stack.split("\n").some(function(line, i) {
                // If we've matched a computed target line (e.g. setTimeout) then we
                // don't need to look any further. Return true to stop iterating.
                const matchedComputedTarget = line.match(computedTargetPattern);
                /* istanbul ignore if */ if (matchedComputedTarget) {
                    matchedLineIndex = i;
                    return true;
                }
                // If we've matched a clock method line, then there may still be
                // others further down the trace. Return false to keep iterating.
                const matchedClockMethod = line.match(clockMethodPattern);
                if (matchedClockMethod) {
                    matchedLineIndex = i;
                    return false;
                }
                // If we haven't matched anything on this line, but we matched
                // previously and set the matched line index, then we can stop.
                // If we haven't matched previously, then we should keep iterating.
                return matchedLineIndex >= 0;
            });
            const stack = `${infiniteLoopError}\n${job.type || "Microtask"} - ${job.func.name || "anonymous"}\n${job.error.stack.split("\n").slice(matchedLineIndex + 1).join("\n")}`;
            try {
                Object.defineProperty(infiniteLoopError, "stack", {
                    value: stack
                });
            } catch  {
            // noop
            }
            return infiniteLoopError;
        }
        /**
	     * @returns {typeof Date & { clock: Clock }}
	     */ function createDate() {
            class ClockDate extends NativeDate {
                /** @type {Clock} */ static clock;
                constructor(...args){
                    // Preserve fake time when Date is called without arguments.
                    if (args.length === 0) {
                        super(ClockDate.clock.now);
                    } else {
                        // The subclass is intentionally thin for explicit args.
                        // @ts-expect-error Date constructor overloads are intentionally dynamic.
                        super(...args);
                    }
                    // ensures identity checks using the constructor prop still works
                    // this should have no other functional effect
                    Object.defineProperty(this, "constructor", {
                        value: NativeDate,
                        enumerable: false
                    });
                }
                static [Symbol.hasInstance](instance) {
                    return instance instanceof NativeDate;
                }
            }
            ClockDate.isFake = true;
            if (NativeDate.now) {
                ClockDate.now = function now() {
                    return ClockDate.clock.now;
                };
            }
            const NativeDateWithToSource = NativeDate;
            if (NativeDateWithToSource.toSource) {
                ClockDate.toSource = function toSource() {
                    return NativeDateWithToSource.toSource();
                };
            }
            ClockDate.toString = function toString() {
                return NativeDateWithToSource.toString();
            };
            // noinspection UnnecessaryLocalVariableJS
            /**
	         * A normal Class constructor cannot be called without `new`, but Date can, so we need
	         * to wrap it in a Proxy in order to ensure this functionality of Date is kept intact
	         * @type {typeof ClockDate}
	         */ const ClockDateProxy = new Proxy(ClockDate, {
                // handler for [[Call]] invocations (i.e. not using `new`)
                apply () {
                    // the Date constructor called as a function, ref Ecma-262 Edition 5.1, section 15.9.2.
                    // This remains so in the 10th edition of 2019 as well.
                    if (this instanceof ClockDate) {
                        throw new TypeError("A Proxy should only capture `new` calls with the `construct` handler. This is not supposed to be possible, so check the logic.");
                    }
                    return new NativeDate(ClockDate.clock.now).toString();
                }
            });
            return ClockDateProxy;
        }
        /**
	     * Mirror Intl by default on our fake implementation
	     *
	     * Most of the properties are the original native ones,
	     * but we need to take control of those that have a
	     * dependency on the current clock.
	     * @param {Clock} clock
	     * @returns {IntlWithClock} the partly fake Intl implementation
	     */ function createIntl(clock) {
            /** @type {IntlWithClock} */ const IntlWithClock = {
                clock: clock
            };
            /*
	         * All properties of Intl are non-enumerable, so we need
	         * to do a bit of work to get them out.
	         */ Object.getOwnPropertyNames(NativeIntl).forEach((property)=>IntlWithClock[property] = NativeIntl[property]);
            IntlWithClock.DateTimeFormat = function(...args) {
                const realFormatter = new NativeIntl.DateTimeFormat(...args);
                const formatter = {};
                [
                    "formatRange",
                    "formatRangeToParts",
                    "resolvedOptions"
                ].forEach((method)=>{
                    formatter[method] = realFormatter[method].bind(realFormatter);
                });
                [
                    "format",
                    "formatToParts"
                ].forEach((method)=>{
                    formatter[method] = function(date) {
                        return realFormatter[method](date || IntlWithClock.clock.now);
                    };
                });
                return formatter;
            };
            IntlWithClock.DateTimeFormat.prototype = Object.create(NativeIntl.DateTimeFormat.prototype);
            IntlWithClock.DateTimeFormat.supportedLocalesOf = NativeIntl.DateTimeFormat.supportedLocalesOf;
            return IntlWithClock;
        }
        //eslint-disable-next-line jsdoc/require-jsdoc
        function createTemporal(clock, getNanos) {
            const fakeNow = {
                instant () {
                    return NativeTemporal.Instant.fromEpochNanoseconds(BigInt(clock.now) * 1_000_000n + BigInt(getNanos()));
                },
                timeZoneId () {
                    return NativeTemporal.Now.timeZoneId();
                },
                zonedDateTimeISO (timeZone) {
                    const tz = timeZone ?? NativeTemporal.Now.timeZoneId();
                    return fakeNow.instant().toZonedDateTimeISO(tz);
                },
                plainDateTimeISO (timeZone) {
                    return fakeNow.zonedDateTimeISO(timeZone).toPlainDateTime();
                },
                plainDateISO (timeZone) {
                    return fakeNow.zonedDateTimeISO(timeZone).toPlainDate();
                },
                plainTimeISO (timeZone) {
                    return fakeNow.zonedDateTimeISO(timeZone).toPlainTime();
                }
            };
            const TemporalWithClock = Object.create(Object.getPrototypeOf(NativeTemporal));
            [
                ...Object.getOwnPropertyNames(NativeTemporal),
                ...Object.getOwnPropertySymbols(NativeTemporal)
            ].forEach((prop)=>{
                Object.defineProperty(TemporalWithClock, prop, Object.getOwnPropertyDescriptor(NativeTemporal, prop));
            });
            // Temporal.Now is writable:false in the spec so we must use defineProperty
            Object.defineProperty(TemporalWithClock, "Now", {
                value: fakeNow,
                writable: true,
                enumerable: false,
                configurable: true
            });
            return TemporalWithClock;
        }
        //eslint-disable-next-line jsdoc/require-jsdoc
        function enqueueJob(clock, job) {
            // enqueues a microtick-deferred task - ecma262/#sec-enqueuejob
            if (!clock.jobs) {
                clock.jobs = [];
            }
            clock.jobs.push(job);
        }
        //eslint-disable-next-line jsdoc/require-jsdoc
        function runJobs(clock) {
            // runs all microtick-deferred tasks - ecma262/#sec-runjobs
            if (!clock.jobs) {
                return;
            }
            const wasNearLimit = clock.isNearInfiniteLimit;
            for(let i = 0; i < clock.jobs.length; i++){
                const job = clock.jobs[i];
                job.func.apply(null, job.args);
                checkIsNearInfiniteLimit(clock, i);
                if (clock.loopLimit && i > clock.loopLimit) {
                    throw getInfiniteLoopError(clock, job);
                }
            }
            if (!wasNearLimit) {
                resetIsNearInfiniteLimit(clock);
            }
            clock.jobs = [];
        }
        /**
	     * A compact "soonest timer first" container.
	     *
	     * Think of this as a waiting room for scheduled callbacks where the next
	     * callback to run is always kept at the front of the list. The internal
	     * array is arranged so we can find, add, remove, and reorder timers
	     * efficiently without sorting the whole list every time something changes.
	     *
	     * The important idea is not the data structure name, but the behavior:
	     * the timer that should run next stays near the front, and when one timer
	     * moves, the rest are shifted just enough to keep that promise true.
	     */ class TimerHeap {
            constructor(){
                this.timers = [];
            }
            /**
	         * Look at the next timer without removing it.
	         * This is the timer the clock would run first if time advanced now.
	         * @returns {Timer}
	         */ peek() {
                return this.timers[0];
            }
            /**
	         * Add a timer to the waiting room, then move it upward until it is in
	         * the right place relative to the timers it should run before and after.
	         * @param {Timer} timer
	         */ push(timer) {
                this.timers.push(timer);
                this.bubbleUp(this.timers.length - 1);
            }
            /**
	         * Remove and return the next timer to run.
	         *
	         * We pull the front timer out, move the last timer into the empty spot,
	         * and then shift that replacement down until the ordering is correct
	         * again. That avoids rebuilding the whole list from scratch.
	         * @returns {Timer|undefined}
	         */ pop() {
                if (this.timers.length === 0) {
                    return undefined;
                }
                const first = this.timers[0];
                const last = this.timers.pop();
                if (this.timers.length > 0) {
                    this.timers[0] = last;
                    last.heapIndex = 0;
                    this.bubbleDown(0);
                }
                delete first.heapIndex;
                return first;
            }
            /**
	         * Remove a specific timer from the waiting room.
	         *
	         * The heap stores timers in a shape that lets us jump directly to the
	         * timer's current position, replace it with the last timer, and then
	         * move that replacement up or down until the ordering is correct again.
	         * @param {Timer} timer
	         * @returns {boolean}
	         */ remove(timer) {
                const index = timer.heapIndex;
                if (index === undefined || this.timers[index] !== timer) {
                    return false;
                }
                const last = this.timers.pop();
                if (timer !== last) {
                    this.timers[index] = last;
                    last.heapIndex = index;
                    if (compareTimers(last, timer) < 0) {
                        this.bubbleUp(index);
                    } else {
                        this.bubbleDown(index);
                    }
                }
                delete timer.heapIndex;
                return true;
            }
            /**
	         * Move a timer toward the front until it is no longer "earlier" than
	         * the timer above it.
	         *
	         * Conceptually, this is what happens when something newly scheduled
	         * turns out to belong ahead of its parent in the waiting room. We keep
	         * swapping it upward until it is no longer out of place.
	         * @param {number} index
	         */ bubbleUp(index) {
                const timer = this.timers[index];
                let currentIndex = index;
                while(currentIndex > 0){
                    const parentIndex = Math.floor((currentIndex - 1) / 2);
                    const parent = this.timers[parentIndex];
                    if (compareTimers(timer, parent) < 0) {
                        this.timers[currentIndex] = parent;
                        parent.heapIndex = currentIndex;
                        currentIndex = parentIndex;
                    } else {
                        break;
                    }
                }
                this.timers[currentIndex] = timer;
                timer.heapIndex = currentIndex;
            }
            /**
	         * Move a timer away from the front until the timer below it is no
	         * longer supposed to run after it.
	         *
	         * This is the opposite of `bubbleUp`: when a timer at the front is
	         * removed or moved, the replacement may be too far ahead, so we
	         * repeatedly swap it downward with the best child until the waiting
	         * room is ordered again.
	         * @param {number} index
	         */ bubbleDown(index) {
                const timer = this.timers[index];
                let currentIndex = index;
                const halfLength = Math.floor(this.timers.length / 2);
                while(currentIndex < halfLength){
                    const leftIndex = currentIndex * 2 + 1;
                    const rightIndex = leftIndex + 1;
                    let bestChildIndex = leftIndex;
                    let bestChild = this.timers[leftIndex];
                    if (rightIndex < this.timers.length && compareTimers(this.timers[rightIndex], bestChild) < 0) {
                        bestChildIndex = rightIndex;
                        bestChild = this.timers[rightIndex];
                    }
                    if (compareTimers(bestChild, timer) < 0) {
                        this.timers[currentIndex] = bestChild;
                        bestChild.heapIndex = currentIndex;
                        currentIndex = bestChildIndex;
                    } else {
                        break;
                    }
                }
                this.timers[currentIndex] = timer;
                timer.heapIndex = currentIndex;
            }
        }
        /**
	     * Ensure timer storage and heap stay in sync even if a clear path touches
	     * timer state before anything has been scheduled.
	     *
	     * Why do we need two data structures to keep tabs on timers?
	     * 1. Fast ID Lookup (clock.timers): This is a Map from timer IDs to their respective timer objects. It allows clearTimeout(id) and
	     * clearInterval(id) to be $O(1)$ operations. Without this map, finding a specific timer in the heap to remove it would require a linear
	     * $O(n)$ search, which would significantly degrade performance as the number of active timers grows.
	     * 2. Efficient Scheduling (clock.timerHeap): This is a priority queue (min-heap) that keeps timers ordered by their execution time (callAt). It
	     * allows the library to instantly find the next timer to run (peek() in $O(1)$) and efficiently update the schedule when timers are added or
	     * removed ($O(\log n)$).
	     *
	     * In short: clock.timers provides fast access by ID, while clock.timerHeap provides fast access by Time. Removing either one would make common
	     * operations (like clearing or finding the next timer) much slower.
	     * @param {Clock} clock
	     */ function ensureTimerState(clock) {
            if (!clock.timers) {
                clock.timers = new Map();
                clock.timerHeap = new TimerHeap();
            }
        }
        /**
	     * @param {Clock} clock
	     * @param {number} id
	     * @returns {boolean}
	     */ function hasTimer(clock, id) {
            return clock.timers ? clock.timers.has(id) : false;
        }
        /**
	     * @param {Clock} clock
	     * @param {number} id
	     * @returns {Timer}
	     */ function getTimer(clock, id) {
            return clock.timers ? clock.timers.get(id) : undefined;
        }
        /**
	     * @param {Clock} clock
	     * @param {Timer} timer
	     */ function setTimer(clock, timer) {
            ensureTimerState(clock);
            clock.timers.set(timer.id, timer);
        }
        /**
	     * @param {Clock} clock
	     * @param {number} id
	     * @returns {boolean}
	     */ function deleteTimer(clock, id) {
            return clock.timers ? clock.timers.delete(id) : false;
        }
        /**
	     * @param {Clock} clock
	     * @param {(timer: Timer) => void} callback
	     */ function forEachActiveTimer(clock, callback) {
            if (!clock.timers) {
                return;
            }
            for (const timer of clock.timers.values()){
                callback(timer);
            }
        }
        /**
	     * @param {Clock} clock
	     */ function rebuildTimerHeap(clock) {
            clock.timerHeap = new TimerHeap();
            forEachActiveTimer(clock, (timer)=>{
                clock.timerHeap.push(timer);
            });
        }
        /**
	     * @param {Clock} clock
	     * @param {TimerInitialProps} timer
	     * @returns {TimerId} id of the created timer
	     */ function addTimer(clock, timer) {
            if (timer.func === undefined) {
                throw new Error("Callback must be provided to timer calls");
            }
            if (typeof timer.func !== "function") {
                throw new TypeError(`[ERR_INVALID_CALLBACK]: Callback must be a function. Received ${timer.func} of type ${typeof timer.func}`);
            }
            if (clock.isNearInfiniteLimit) {
                timer.error = new Error();
            }
            timer.type = timer.immediate ? "Immediate" : "Timeout";
            if (Object.prototype.hasOwnProperty.call(timer, "delay")) {
                if (typeof timer.delay !== "number") {
                    timer.delay = parseInt(timer.delay, 10);
                }
                if (!isNumberFinite(timer.delay)) {
                    timer.delay = 0;
                }
                timer.delay = timer.delay > maxTimeout ? 1 : timer.delay;
                timer.delay = Math.max(0, timer.delay);
            }
            if (Object.prototype.hasOwnProperty.call(timer, "interval")) {
                timer.type = "Interval";
                timer.interval = timer.interval > maxTimeout ? 1 : timer.interval;
            }
            if (Object.prototype.hasOwnProperty.call(timer, "animation")) {
                timer.type = "AnimationFrame";
                timer.animation = true;
            }
            if (Object.prototype.hasOwnProperty.call(timer, "requestIdleCallback")) {
                // mark timer as IdleCallback type if it has no delay, otherwise it'd be of type timeout
                // this way we are able to sort such that the timer only gets called when there's truly no pending task to run
                if (!timer.delay) {
                    timer.type = "IdleCallback";
                }
                timer.requestIdleCallback = true;
            }
            ensureTimerState(clock);
            while(hasTimer(clock, uniqueTimerId)){
                uniqueTimerId++;
                if (uniqueTimerId >= Number.MAX_SAFE_INTEGER) {
                    uniqueTimerId = idCounterStart;
                }
            }
            timer.id = uniqueTimerId++;
            if (uniqueTimerId >= Number.MAX_SAFE_INTEGER) {
                uniqueTimerId = idCounterStart;
            }
            timer.order = uniqueTimerOrder++;
            timer.createdAt = clock.now;
            timer.callAt = clock.now + (parseInt(String(timer.delay)) || (clock.duringTick ? 1 : 0));
            setTimer(clock, timer);
            clock.timerHeap.push(timer);
            if (addTimerReturnsObject) {
                const res = {
                    refed: true,
                    ref: function() {
                        this.refed = true;
                        return this;
                    },
                    unref: function() {
                        this.refed = false;
                        return this;
                    },
                    hasRef: function() {
                        return this.refed;
                    },
                    refresh: function() {
                        timer.callAt = clock.now + (parseInt(String(timer.delay)) || (clock.duringTick ? 1 : 0));
                        clock.timerHeap.remove(timer);
                        timer.order = uniqueTimerOrder++;
                        setTimer(clock, timer);
                        clock.timerHeap.push(timer);
                        return this;
                    },
                    [Symbol.toPrimitive]: function() {
                        return timer.id;
                    }
                };
                return res;
            }
            return timer.id;
        }
        /* eslint consistent-return: "off" */ /**
	     * Timer comparator
	     * @param {Timer} a
	     * @param {Timer} b
	     * @returns {number}
	     */ function compareTimers(a, b) {
            // Sort IdleCallback timers to the bottom when scheduled for the same time
            if (a.type === "IdleCallback" && b.type !== "IdleCallback") {
                return 1;
            }
            if (a.type !== "IdleCallback" && b.type === "IdleCallback") {
                return -1;
            }
            // Sort first by absolute timing
            if (a.callAt < b.callAt) {
                return -1;
            }
            if (a.callAt > b.callAt) {
                return 1;
            }
            // Sort next by immediate, immediate timers take precedence
            if (a.immediate && !b.immediate) {
                return -1;
            }
            if (!a.immediate && b.immediate) {
                return 1;
            }
            if (a.order < b.order) {
                return -1;
            }
            if (a.order > b.order) {
                return 1;
            }
            // Sort next by creation time, earlier-created timers take precedence
            if (a.createdAt < b.createdAt) {
                return -1;
            }
            if (a.createdAt > b.createdAt) {
                return 1;
            }
            // Sort next by id, lower-id timers take precedence
            if (a.id < b.id) {
                return -1;
            }
            if (a.id > b.id) {
                return 1;
            }
            // As timer ids are unique, no fallback `0` is necessary
            return 0;
        }
        /**
	     * @param {Clock} clock
	     * @param {number} from
	     * @param {number} to
	     * @returns {Timer}
	     */ function firstTimerInRange(clock, from, to) {
            if (!clock.timerHeap) {
                return null;
            }
            const timers = clock.timerHeap.timers;
            if (timers.length === 1 && timers[0].requestIdleCallback) {
                return timers[0];
            }
            const first = clock.timerHeap.peek();
            if (first && inRange(from, to, first)) {
                return first;
            }
            /**
	         * @type {?Timer}
	         */ let timer = null;
            for(let i = 0; i < timers.length; i++){
                if (inRange(from, to, timers[i]) && (!timer || compareTimers(timer, timers[i]) === 1)) {
                    timer = timers[i];
                }
            }
            return timer;
        }
        /**
	     * @param {Clock} clock
	     * @returns {Timer}
	     */ function firstTimer(clock) {
            if (!clock.timerHeap) {
                return null;
            }
            return clock.timerHeap.peek() || null;
        }
        /**
	     * @param {Clock} clock
	     * @returns {Timer}
	     */ function lastTimer(clock) {
            if (!clock.timerHeap) {
                return null;
            }
            const timers = clock.timerHeap.timers;
            let timer = null;
            for(let i = 0; i < timers.length; i++){
                if (!timer || compareTimers(timer, timers[i]) === -1) {
                    timer = timers[i];
                }
            }
            return timer;
        }
        /**
	     * @param {Clock} clock
	     * @param {Timer} timer
	     */ function callTimer(clock, timer) {
            if (typeof timer.interval === "number") {
                clock.timerHeap.remove(timer);
                timer.callAt += timer.interval;
                timer.order = uniqueTimerOrder++;
                if (clock.isNearInfiniteLimit) {
                    timer.error = new Error();
                }
                clock.timerHeap.push(timer);
            } else {
                deleteTimer(clock, timer.id);
                clock.timerHeap.remove(timer);
            }
            if (typeof timer.func === "function") {
                timer.func.apply(null, timer.args);
            }
        }
        /**
	     * Gets clear handler name for a given timer type
	     * @param {string} ttype
	     * @returns {string}
	     */ function getClearHandler(ttype) {
            if (ttype === "IdleCallback" || ttype === "AnimationFrame") {
                return `cancel${ttype}`;
            }
            return `clear${ttype}`;
        }
        /**
	     * Gets schedule handler name for a given timer type
	     * @param {string} ttype
	     * @returns {string}
	     */ function getScheduleHandler(ttype) {
            if (ttype === "IdleCallback" || ttype === "AnimationFrame") {
                return `request${ttype}`;
            }
            return `set${ttype}`;
        }
        /**
	     * Creates an anonymous function to warn only once
	     * @returns {(msg: string) => void}
	     */ function createWarnOnce() {
            let calls = 0;
            return function(msg) {
                // eslint-disable-next-line
                !calls++ && console.warn(msg);
            };
        }
        const warnOnce = createWarnOnce();
        /**
	     * @param {Clock} clock
	     * @param {TimerId} timerId
	     * @param {string} ttype
	     * @returns {void}
	     */ function clearTimer(clock, timerId, ttype) {
            if (!timerId) {
                // null appears to be allowed in most browsers, and appears to be
                // relied upon by some libraries, like Bootstrap carousel
                return;
            }
            // in Node, the ID is stored as the primitive value for `Timeout` objects
            // for `Immediate` objects, no ID exists, so it gets coerced to NaN
            const id = Number(timerId);
            if (Number.isNaN(id) || id < idCounterStart) {
                const handlerName = getClearHandler(ttype);
                if (clock.shouldClearNativeTimers === true) {
                    const nativeHandler = clock[`_${handlerName}`];
                    return typeof nativeHandler === "function" ? nativeHandler(timerId) : undefined;
                }
                // Include the stacktrace, excluding the 'error' line
                const stackTrace = new Error().stack.split("\n").slice(1).join("\n");
                warnOnce(`FakeTimers: ${handlerName} was invoked to clear a native timer instead of one created by this library.` + "\nTo automatically clean-up native timers, use `shouldClearNativeTimers`." + `\n${stackTrace}`);
            }
            if (hasTimer(clock, id)) {
                // check that the ID matches a timer of the correct type
                const timer = getTimer(clock, id);
                if (timer.type === ttype || timer.type === "Timeout" && ttype === "Interval" || timer.type === "Interval" && ttype === "Timeout") {
                    deleteTimer(clock, id);
                    clock.timerHeap.remove(timer);
                } else {
                    const clear = getClearHandler(ttype);
                    const schedule = getScheduleHandler(timer.type);
                    throw new Error(`Cannot clear timer: timer created with ${schedule}() but cleared with ${clear}()`);
                }
            }
        }
        /**
	     * @param {object} target the target containing the method to replace
	     * @param {string} method the keyname of the method on the target
	     * @param {Clock} clock
	     */ function hijackMethod(target, method, clock) {
            clock[method].hasOwnProperty = Object.prototype.hasOwnProperty.call(target, method);
            clock[`_${method}`] = target[method];
            if (method === "Date") {
                target[method] = clock[method];
            } else if (method === "Intl") {
                target[method] = clock[method];
            } else if (method === "Temporal") {
                target[method] = clock[method];
            } else if (method === "performance") {
                const originalPerfDescriptor = Object.getOwnPropertyDescriptor(target, method);
                // JSDOM has a read only performance field so we have to save/copy it differently
                if (originalPerfDescriptor && originalPerfDescriptor.get && !originalPerfDescriptor.set) {
                    Object.defineProperty(clock, `_${method}`, originalPerfDescriptor);
                    const perfDescriptor = Object.getOwnPropertyDescriptor(clock, method);
                    Object.defineProperty(target, method, perfDescriptor);
                } else {
                    target[method] = clock[method];
                }
            } else {
                target[method] = function() {
                    return clock[method].apply(clock, arguments);
                };
                Object.defineProperties(target[method], Object.getOwnPropertyDescriptors(clock[method]));
            }
            target[method].clock = clock;
        }
        /**
	     * @param {Clock} clock
	     * @param {number} advanceTimeDelta
	     */ function doIntervalTick(clock, advanceTimeDelta) {
            clock.tick(advanceTimeDelta);
        }
        /** @type {Timers} */ const timers = {
            setTimeout: _global.setTimeout,
            clearTimeout: _global.clearTimeout,
            setInterval: _global.setInterval,
            clearInterval: _global.clearInterval,
            Date: _global.Date
        };
        if (isPresent.setImmediate) {
            timers.setImmediate = _global.setImmediate;
        }
        if (isPresent.clearImmediate) {
            timers.clearImmediate = _global.clearImmediate;
        }
        if (isPresent.hrtime) {
            timers.hrtime = _global.process.hrtime;
        }
        if (isPresent.nextTick) {
            timers.nextTick = _global.process.nextTick;
        }
        if (isPresent.performance) {
            timers.performance = _global.performance;
        }
        if (isPresent.requestAnimationFrame) {
            timers.requestAnimationFrame = _global.requestAnimationFrame;
        }
        if (isPresent.queueMicrotask) {
            timers.queueMicrotask = _global.queueMicrotask;
        }
        if (isPresent.cancelAnimationFrame) {
            timers.cancelAnimationFrame = _global.cancelAnimationFrame;
        }
        if (isPresent.requestIdleCallback) {
            timers.requestIdleCallback = _global.requestIdleCallback;
        }
        if (isPresent.cancelIdleCallback) {
            timers.cancelIdleCallback = _global.cancelIdleCallback;
        }
        if (isPresent.Intl) {
            timers.Intl = NativeIntl;
        }
        if (isPresent.Temporal) {
            timers.Temporal = NativeTemporal;
        }
        const originalSetTimeout = _global.setImmediate || _global.setTimeout;
        const originalClearInterval = _global.clearInterval;
        const originalSetInterval = _global.setInterval;
        /**
	     * @param {Date|number|TemporalTimelike} [start] the system time - non-integer values are floored
	     * @param {number} [loopLimit] maximum number of timers that will be run when calling runAll()
	     * @returns {Clock}
	     */ function createClock(start, loopLimit) {
            /** @type {number} */ // eslint-disable-next-line no-param-reassign
            start = Math.floor(getEpoch(start));
            const startTimestamp = start;
            // eslint-disable-next-line no-param-reassign
            loopLimit = loopLimit || 1000;
            /** @type {number} */ let nanos = 0;
            let uninstalled = false;
            /** @type {number[]} */ const adjustedSystemTime = [
                0,
                0
            ]; // [millis, nanoremainder]
            /** @type {Clock} */ const clock = {
                now: start,
                Date: createDate(),
                loopLimit: loopLimit,
                isNearInfiniteLimit: false,
                tickMode: {
                    mode: "manual",
                    counter: 0,
                    delta: undefined
                }
            };
            clock.Date.clock = clock;
            //eslint-disable-next-line jsdoc/require-jsdoc
            function getTimeToNextFrame() {
                return 16 - (clock.now - startTimestamp) % 16;
            }
            //eslint-disable-next-line jsdoc/require-jsdoc
            function hrtime(prev) {
                const millisSinceStart = clock.now - adjustedSystemTime[0] - startTimestamp;
                const secsSinceStart = Math.floor(millisSinceStart / 1000);
                const remainderInNanos = (millisSinceStart - secsSinceStart * 1e3) * 1e6 + nanos - adjustedSystemTime[1];
                if (Array.isArray(prev)) {
                    if (prev[1] > 1e9) {
                        throw new TypeError("Number of nanoseconds can't exceed a billion");
                    }
                    const oldSecs = prev[0];
                    let nanoDiff = remainderInNanos - prev[1];
                    let secDiff = secsSinceStart - oldSecs;
                    if (nanoDiff < 0) {
                        nanoDiff += 1e9;
                        secDiff -= 1;
                    }
                    return [
                        secDiff,
                        nanoDiff
                    ];
                }
                return [
                    secsSinceStart,
                    remainderInNanos
                ];
            }
            /**
	         * A high resolution timestamp in milliseconds.
	         * @typedef {number} DOMHighResTimeStamp
	         */ /**
	         * performance.now()
	         * @returns {DOMHighResTimeStamp}
	         */ function fakePerformanceNow() {
                const hrt = hrtime();
                const millis = hrt[0] * 1000 + hrt[1] / 1e6;
                return millis;
            }
            if (isPresent.hrtimeBigint) {
                hrtime.bigint = function() {
                    const parts = hrtime();
                    return BigInt(parts[0]) * BigInt(1e9) + BigInt(parts[1]);
                };
            }
            if (isPresent.Intl) {
                clock.Intl = createIntl(clock);
                clock.Intl.clock = clock;
            }
            if (isPresent.Temporal) {
                clock.Temporal = createTemporal(clock, ()=>nanos);
            }
            /**
	         * @param {SetTickModeConfig} tickModeConfig - The new configuration for how the clock should tick.
	         */ clock.setTickMode = function(tickModeConfig) {
                const { mode: newMode, delta: newDelta } = tickModeConfig;
                const { mode: oldMode, delta: oldDelta } = clock.tickMode;
                if (newMode === oldMode && newDelta === oldDelta) {
                    return;
                }
                if (oldMode === "interval") {
                    originalClearInterval(clock.attachedInterval);
                }
                clock.tickMode = {
                    counter: clock.tickMode.counter + 1,
                    mode: newMode,
                    delta: newDelta
                };
                if (newMode === "nextAsync") {
                    advanceUntilModeChanges();
                } else if (newMode === "interval") {
                    createIntervalTick(clock, newDelta || 20);
                }
            };
            /**
	         * Keeps advancing the native event loop until the tick mode changes.
	         * @returns {Promise<void>}
	         */ async function advanceUntilModeChanges() {
                /**
	             * Waits for one native macrotask and then one microtask turn.
	             * @returns {Promise<void>}
	             */ async function newMacrotask() {
                    // MessageChannel ensures that setTimeout is not throttled to 4ms.
                    // https://developer.mozilla.org/en-US/docs/Web/API/setTimeout#reasons_for_delays_longer_than_specified
                    // https://stackblitz.com/edit/stackblitz-starters-qtlpcc
                    const channel = new MessageChannel();
                    await new Promise((resolve)=>{
                        channel.port1.onmessage = ()=>{
                            resolve(undefined);
                            channel.port1.close();
                        };
                        channel.port2.postMessage(undefined);
                    });
                    channel.port1.close();
                    channel.port2.close();
                    // setTimeout ensures microtask queue is emptied
                    await new Promise((resolve)=>{
                        originalSetTimeout(resolve);
                    });
                }
                const { counter } = clock.tickMode;
                while(clock.tickMode.counter === counter){
                    await newMacrotask();
                    if (clock.tickMode.counter !== counter) {
                        return;
                    }
                    clock.next();
                }
            }
            /**
	         * Temporarily pauses nextAsync auto-ticking while an async operation runs.
	         * @param {Promise<unknown>} promise
	         * @returns {Promise<unknown>}
	         */ function pauseAutoTickUntilFinished(promise) {
                if (clock.tickMode.mode !== "nextAsync") {
                    return promise;
                }
                clock.setTickMode({
                    mode: "manual"
                });
                return promise.finally(()=>{
                    if (!uninstalled) {
                        clock.setTickMode({
                            mode: "nextAsync"
                        });
                    }
                });
            }
            /**
	         * Returns the remaining time in the current idle window.
	         * @returns {number}
	         */ function getTimeToNextIdlePeriod() {
                let timeToNextIdlePeriod = 0;
                if (clock.countTimers() > 0) {
                    timeToNextIdlePeriod = 50; // const for now
                }
                return timeToNextIdlePeriod;
            }
            clock.requestIdleCallback = function requestIdleCallback(func, { timeout } = {}) {
                /**
	             * @type {IdleDeadline}
	             */ const idleDeadline = {
                    didTimeout: true,
                    timeRemaining: getTimeToNextIdlePeriod
                };
                const result = addTimer(clock, {
                    func: func,
                    args: [
                        idleDeadline
                    ],
                    delay: timeout,
                    requestIdleCallback: true
                });
                return Number(result);
            };
            clock.cancelIdleCallback = function cancelIdleCallback(timerId) {
                return clearTimer(clock, timerId, "IdleCallback");
            };
            clock.setTimeout = function setTimeout1(func, timeout) {
                return addTimer(clock, {
                    func: func,
                    args: Array.prototype.slice.call(arguments, 2),
                    delay: timeout
                });
            };
            if (typeof _global.Promise !== "undefined" && utilPromisify) {
                clock.setTimeout[utilPromisify.custom] = function promisifiedSetTimeout(timeout, arg) {
                    return new _global.Promise(function setTimeoutExecutor(resolve) {
                        addTimer(clock, {
                            func: resolve,
                            args: [
                                arg
                            ],
                            delay: timeout
                        });
                    });
                };
            }
            clock.clearTimeout = function clearTimeout(timerId) {
                return clearTimer(clock, timerId, "Timeout");
            };
            clock.nextTick = function nextTick(func) {
                return enqueueJob(clock, {
                    func: func,
                    args: Array.prototype.slice.call(arguments, 1),
                    error: clock.isNearInfiniteLimit ? new Error() : null
                });
            };
            clock.queueMicrotask = function queueMicrotask(func) {
                return clock.nextTick(func); // explicitly drop additional arguments
            };
            clock.setInterval = function setInterval(func, timeout) {
                // eslint-disable-next-line no-param-reassign
                timeout = parseInt(String(timeout), 10);
                return addTimer(clock, {
                    func: func,
                    args: Array.prototype.slice.call(arguments, 2),
                    delay: timeout,
                    interval: timeout
                });
            };
            clock.clearInterval = function clearInterval(timerId) {
                return clearTimer(clock, timerId, "Interval");
            };
            if (isPresent.setImmediate) {
                clock.setImmediate = function setImmediate(func) {
                    return addTimer(clock, {
                        func: func,
                        args: Array.prototype.slice.call(arguments, 1),
                        immediate: true
                    });
                };
                if (typeof _global.Promise !== "undefined" && utilPromisify) {
                    clock.setImmediate[utilPromisify.custom] = function promisifiedSetImmediate(arg) {
                        return new _global.Promise(function setImmediateExecutor(resolve) {
                            addTimer(clock, {
                                func: resolve,
                                args: [
                                    arg
                                ],
                                immediate: true
                            });
                        });
                    };
                }
                clock.clearImmediate = function clearImmediate(timerId) {
                    return clearTimer(clock, timerId, "Immediate");
                };
            }
            clock.countTimers = function countTimers() {
                return (clock.timerHeap ? clock.timerHeap.timers.length : 0) + (clock.jobs || []).length;
            };
            clock.requestAnimationFrame = function requestAnimationFrame(func) {
                const result = addTimer(clock, {
                    func: func,
                    delay: getTimeToNextFrame(),
                    get args () {
                        return [
                            fakePerformanceNow()
                        ];
                    },
                    animation: true
                });
                return Number(result);
            };
            clock.cancelAnimationFrame = function cancelAnimationFrame(timerId) {
                return clearTimer(clock, timerId, "AnimationFrame");
            };
            clock.runMicrotasks = function runMicrotasks() {
                runJobs(clock);
            };
            //eslint-disable-next-line jsdoc/require-jsdoc
            function durationToMs(duration) {
                // relativeTo uses the real system timezone — fake-timers fakes time, not place.
                // Calendar-unit durations (months, years) will resolve DST/length using the host tz.
                const relativeTo = NativeTemporal.Instant.fromEpochMilliseconds(clock.now).toZonedDateTimeISO(NativeTemporal.Now.timeZoneId());
                return duration.total({
                    unit: "millisecond",
                    relativeTo
                });
            }
            /**
	         * @param {number|string|TemporalDuration} tickValue
	         * @returns {number} milliseconds as a float
	         */ function tickValueToMs(tickValue) {
                if (typeof tickValue === "number") {
                    return tickValue;
                }
                if (isPresent.Temporal && tickValue !== null && typeof tickValue === "object" && typeof /** @type {TemporalDuration} */ tickValue.total === "function") {
                    return durationToMs(tickValue);
                }
                return parseTime(tickValue);
            }
            /**
	         * @param {number|string|TemporalDuration} tickValue milliseconds, a string parseable by parseTime, or a Temporal.Duration
	         * @returns {ClockState} a mutable state object for the tick execution
	         */ function createTickState(tickValue) {
                const msFloat = tickValueToMs(tickValue);
                const ms = Math.floor(msFloat);
                const remainder = nanoRemainder(msFloat);
                let nanosTotal = nanos + remainder;
                let tickTo = clock.now + ms;
                if (msFloat < 0) {
                    throw new TypeError("Negative ticks are not supported");
                }
                // adjust for positive overflow
                if (nanosTotal >= 1e6) {
                    tickTo += 1;
                    nanosTotal -= 1e6;
                }
                return {
                    msFloat: msFloat,
                    ms: ms,
                    nanosTotal: nanosTotal,
                    tickFrom: clock.now,
                    tickTo: tickTo,
                    previous: clock.now,
                    timer: null,
                    firstException: null,
                    oldNow: null
                };
            }
            /**
	         * @param {ClockState} state mutable tick state
	         * @param {number} oldNow the clock.now before some action
	         * @param {object} [options] compensation options
	         * @param {boolean} [options.includePrevious] whether to also update state.previous
	         */ function applyClockChangeCompensation(state, oldNow, options) {
                if (oldNow !== clock.now) {
                    const difference = clock.now - oldNow;
                    state.tickFrom += difference;
                    state.tickTo += difference;
                    if (options && options.includePrevious) {
                        state.previous += difference;
                    }
                }
            }
            /**
	         * @param {ClockState} state mutable tick state
	         */ function runInitialJobs(state) {
                state.oldNow = clock.now;
                runJobs(clock);
                applyClockChangeCompensation(state, state.oldNow);
            }
            /**
	         * @param {ClockState} state mutable tick state
	         */ function runPostLoopJobs(state) {
                state.oldNow = clock.now;
                runJobs(clock);
                applyClockChangeCompensation(state, state.oldNow);
            }
            /**
	         * @param {ClockState} state mutable tick state
	         */ function selectNextTimerInRange(state) {
                state.timer = firstTimerInRange(clock, state.previous, state.tickTo);
                state.previous = state.tickFrom;
            }
            /**
	         * @param {ClockState} state mutable tick state
	         * @param {boolean} isAsync whether this is an async tick
	         * @param {FakeTimersFunction} nextPromiseTick callback for async promise settlement
	         * @param {FakeTimersFunction} compensationCheck callback for clock change compensation
	         * @returns {boolean} whether an early return was triggered (async mode)
	         */ function runTimersInRange(state, isAsync, nextPromiseTick, compensationCheck) {
                state.timer = firstTimerInRange(clock, state.tickFrom, state.tickTo);
                while(state.timer && state.tickFrom <= state.tickTo){
                    if (hasTimer(clock, state.timer.id)) {
                        state.tickFrom = state.timer.callAt;
                        clock.now = state.timer.callAt;
                        state.oldNow = clock.now;
                        try {
                            runJobs(clock);
                            callTimer(clock, state.timer);
                        } catch (e) {
                            state.firstException = state.firstException || e;
                        }
                        if (isAsync) {
                            // finish up after native setImmediate callback to allow
                            // all native es6 promises to process their callbacks after
                            // each timer fires.
                            originalSetTimeout(nextPromiseTick);
                            return true;
                        }
                        compensationCheck();
                    }
                    selectNextTimerInRange(state);
                }
                return false;
            }
            /**
	         * @param {ClockState} state mutable tick state
	         * @param {boolean} isAsync whether this is an async tick
	         * @param {FakeTimersFunction} resolve promise resolve function
	         * @returns {number|undefined} the new clock.now or nothing for async
	         */ function finalizeTick(state, isAsync, resolve) {
                // corner case: during runJobs new timers were scheduled which could be in the range [clock.now, tickTo]
                state.timer = firstTimerInRange(clock, state.tickFrom, state.tickTo);
                if (state.timer) {
                    try {
                        clock.tick(state.tickTo - clock.now); // do it all again - for the remainder of the requested range
                    } catch (e) {
                        state.firstException = state.firstException || e;
                    }
                } else {
                    // no timers remaining in the requested range: move the clock all the way to the end
                    clock.now = state.tickTo;
                    // update nanos
                    nanos = state.nanosTotal;
                }
                if (state.firstException) {
                    throw state.firstException;
                }
                if (isAsync) {
                    resolve(clock.now);
                } else {
                    return clock.now;
                }
            }
            /**
	         * @param {number|string|TemporalDuration} tickValue milliseconds or a string parseable by parseTime
	         * @param {boolean} isAsync whether this is an async tick
	         * @param {FakeTimersFunction} [resolve] promise resolve function
	         * @param {FakeTimersFunction} [reject] promise reject function
	         * @returns {number|undefined} the new clock.now or nothing for async
	         */ function doTick(tickValue, isAsync, resolve, reject) {
                /** @type {ClockState} */ const state = createTickState(tickValue);
                nanos = state.nanosTotal;
                clock.duringTick = true;
                runInitialJobs(state);
                const compensationCheck = function() {
                    applyClockChangeCompensation(state, state.oldNow, {
                        includePrevious: true
                    });
                };
                const nextPromiseTick = isAsync && function() {
                    try {
                        compensationCheck();
                        selectNextTimerInRange(state);
                        doTickInner();
                    } catch (e) {
                        reject(e);
                    }
                };
                //eslint-disable-next-line jsdoc/require-jsdoc
                function doTickInner() {
                    if (runTimersInRange(state, isAsync, nextPromiseTick, compensationCheck)) {
                        return;
                    }
                    runPostLoopJobs(state);
                    clock.duringTick = false;
                    return finalizeTick(state, isAsync, resolve);
                }
                return doTickInner();
            }
            /**
	         * @param {string|number|TemporalDuration} tickValue number of milliseconds, a human-readable value like "01:11:15", or a Temporal.Duration
	         * @returns {number} will return the new `now` value
	         */ clock.tick = function tick(tickValue) {
                return doTick(tickValue, false);
            };
            clock.next = function next() {
                runJobs(clock);
                const timer = firstTimer(clock);
                if (!timer) {
                    return clock.now;
                }
                clock.duringTick = true;
                try {
                    clock.now = timer.callAt;
                    callTimer(clock, timer);
                    runJobs(clock);
                    return clock.now;
                } finally{
                    clock.duringTick = false;
                }
            };
            /**
	         * @param {(resolve: (value: unknown) => void, reject: (reason?: unknown) => void) => void} callback function to run inside native setTimeout
	         * @returns {Promise}
	         */ function runAsyncWithNativeTimeout(callback) {
                return pauseAutoTickUntilFinished(new _global.Promise(function(resolve, reject) {
                    originalSetTimeout(function() {
                        try {
                            callback(resolve, reject);
                        } catch (e) {
                            reject(e);
                        }
                    });
                }));
            }
            clock.runAll = function runAll() {
                runJobs(clock);
                for(let i = 0; i < clock.loopLimit; i++){
                    if (!clock.timers) {
                        resetIsNearInfiniteLimit(clock);
                        return clock.now;
                    }
                    const numTimers = clock.timerHeap.timers.length;
                    if (numTimers === 0) {
                        resetIsNearInfiniteLimit(clock);
                        return clock.now;
                    }
                    checkIsNearInfiniteLimit(clock, i);
                    clock.next();
                }
                const excessJob = firstTimer(clock);
                throw getInfiniteLoopError(clock, excessJob);
            };
            clock.runToFrame = function runToFrame() {
                return clock.tick(getTimeToNextFrame());
            };
            clock.runToLast = function runToLast() {
                const timer = lastTimer(clock);
                if (!timer) {
                    runJobs(clock);
                    return clock.now;
                }
                return clock.tick(timer.callAt - clock.now);
            };
            if (typeof _global.Promise !== "undefined") {
                /**
	             * @param {string|number|TemporalDuration} tickValue number of milliseconds, a human-readable value like "01:11:15", or a Temporal.Duration
	             * @returns {Promise}
	             */ clock.tickAsync = function tickAsync(tickValue) {
                    return runAsyncWithNativeTimeout(function(resolve, reject) {
                        doTick(tickValue, true, resolve, reject);
                    });
                };
                clock.nextAsync = function nextAsync() {
                    return runAsyncWithNativeTimeout(function(resolve, reject) {
                        const timer = firstTimer(clock);
                        if (!timer) {
                            resolve(clock.now);
                            return;
                        }
                        let err;
                        clock.duringTick = true;
                        clock.now = timer.callAt;
                        try {
                            callTimer(clock, timer);
                        } catch (e) {
                            err = e;
                        }
                        clock.duringTick = false;
                        originalSetTimeout(function() {
                            if (err) {
                                reject(err);
                            } else {
                                resolve(clock.now);
                            }
                        });
                    });
                };
                clock.runAllAsync = function runAllAsync() {
                    let i = 0;
                    /**
	                 * @param {(value: unknown) => void} resolve promise resolve function
	                 * @param {(reason?: unknown) => void} reject promise reject function
	                 */ function doRun(resolve, reject) {
                        try {
                            runJobs(clock);
                            let numTimers;
                            if (i < clock.loopLimit) {
                                if (!clock.timerHeap) {
                                    resetIsNearInfiniteLimit(clock);
                                    resolve(clock.now);
                                    return;
                                }
                                numTimers = clock.timerHeap.timers.length;
                                if (numTimers === 0) {
                                    resetIsNearInfiniteLimit(clock);
                                    resolve(clock.now);
                                    return;
                                }
                                checkIsNearInfiniteLimit(clock, i);
                                clock.next();
                                i++;
                                originalSetTimeout(function() {
                                    doRun(resolve, reject);
                                });
                                return;
                            }
                            const excessJob = firstTimer(clock);
                            reject(getInfiniteLoopError(clock, excessJob));
                        } catch (e) {
                            reject(e);
                        }
                    }
                    return runAsyncWithNativeTimeout(function(resolve, reject) {
                        doRun(resolve, reject);
                    });
                };
                clock.runToLastAsync = function runToLastAsync() {
                    return runAsyncWithNativeTimeout(function(resolve) {
                        const timer = lastTimer(clock);
                        if (!timer) {
                            runJobs(clock);
                            resolve(clock.now);
                            return;
                        }
                        resolve(clock.tickAsync(timer.callAt - clock.now));
                    });
                };
            }
            clock.reset = function reset() {
                nanos = 0;
                clock.timers = new Map();
                clock.timerHeap = new TimerHeap();
                clock.jobs = [];
                clock.now = start;
            };
            clock.setSystemTime = function setSystemTime(systemTime) {
                // determine time difference
                const newNow = getEpoch(systemTime);
                const difference = newNow - clock.now;
                adjustedSystemTime[0] = adjustedSystemTime[0] + difference;
                adjustedSystemTime[1] = adjustedSystemTime[1] + nanos;
                // update 'system clock'
                clock.now = newNow;
                nanos = 0;
                // update timers and intervals to keep them stable
                forEachActiveTimer(clock, (timer)=>{
                    timer.createdAt += difference;
                    timer.callAt += difference;
                });
            };
            /**
	         * @param {string|number|TemporalDuration} tickValue number of milliseconds, a human-readable value like "01:11:15", or a Temporal.Duration
	         * @returns {number} the new `now` value
	         */ clock.jump = function jump(tickValue) {
                const msFloat = tickValueToMs(tickValue);
                const ms = Math.floor(msFloat);
                forEachActiveTimer(clock, (timer)=>{
                    if (clock.now + ms > timer.callAt) {
                        timer.callAt = clock.now + ms;
                    }
                });
                // Rebuild heap as order might have changed
                rebuildTimerHeap(clock);
                clock.tick(ms);
                return clock.now;
            };
            if (isPresent.performance) {
                clock.performance = Object.create(null);
                clock.performance.now = fakePerformanceNow;
            }
            if (isPresent.hrtime) {
                clock.hrtime = hrtime;
            }
            /**
	         * @returns {Timer[]}
	         */ clock.uninstall = function() {
                uninstalled = true;
                clock.setTickMode({
                    mode: "manual"
                });
                const { timersModule, timersPromisesModule } = clock;
                if (clock.methods) {
                    const installedHrTime = "_hrtime";
                    const installedNextTick = "_nextTick";
                    let method, i, l;
                    for(i = 0, l = clock.methods.length; i < l; i++){
                        method = clock.methods[i];
                        if (method === "hrtime" && _global.process) {
                            _global.process.hrtime = clock[installedHrTime];
                        } else if (method === "nextTick" && _global.process) {
                            _global.process.nextTick = clock[installedNextTick];
                        } else if (method === "performance") {
                            const originalPerfDescriptor = Object.getOwnPropertyDescriptor(clock, `_${method}`);
                            if (originalPerfDescriptor && originalPerfDescriptor.get && !originalPerfDescriptor.set) {
                                Object.defineProperty(_global, method, originalPerfDescriptor);
                            } else if (originalPerfDescriptor.configurable) {
                                _global[method] = clock[`_${method}`];
                            }
                        } else {
                            if (clock[method] && clock[method].hasOwnProperty) {
                                _global[method] = clock[`_${method}`];
                            } else {
                                try {
                                    delete _global[method];
                                } catch  {
                                /* eslint no-empty: "off" */ }
                            }
                        }
                        if (clock.timersModuleMethods !== undefined) {
                            for(let j = 0; j < clock.timersModuleMethods.length; j++){
                                const entry = clock.timersModuleMethods[j];
                                timersModule[entry.methodName] = entry.original;
                            }
                        }
                        if (clock.timersPromisesModuleMethods !== undefined) {
                            for(let j = 0; j < clock.timersPromisesModuleMethods.length; j++){
                                const entry = clock.timersPromisesModuleMethods[j];
                                timersPromisesModule[entry.methodName] = entry.original;
                            }
                        }
                    }
                    // Prevent multiple executions which will completely remove these props
                    clock.methods = [];
                }
                if (clock.abortListenerMap) {
                    for (const [listener, signal] of clock.abortListenerMap.entries()){
                        signal.removeEventListener("abort", listener);
                        clock.abortListenerMap.delete(listener);
                    }
                }
                // return pending timers, to enable checking what timers remained on uninstall
                if (!clock.timerHeap) {
                    return [];
                }
                return clock.timerHeap.timers.slice();
            };
            return clock;
        }
        /**
	     * Starts the interval used to advance the clock automatically.
	     * @param {Clock} clock
	     * @param {number} delta
	     */ function createIntervalTick(clock, delta) {
            const intervalTick = doIntervalTick.bind(null, clock, delta);
            const intervalId = originalSetInterval(intervalTick, delta);
            clock.attachedInterval = intervalId;
        }
        /* eslint-disable complexity */ /**
	     * @param {Config=} [config] Optional config
	     * @returns {Clock}
	     */ function install(config) {
            if (arguments.length > 1 || config instanceof Date || Array.isArray(config) || typeof config === "number") {
                throw new TypeError(`FakeTimers.install called with ${String(config)} install requires an object parameter`);
            }
            if (_global.Date.isFake === true) {
                // Timers are already faked; this is a problem.
                // Make the user reset timers before continuing.
                throw new TypeError("Can't install fake timers twice on the same global object.");
            }
            // eslint-disable-next-line no-param-reassign
            config = typeof config !== "undefined" ? config : {};
            config.shouldAdvanceTime = config.shouldAdvanceTime || false;
            config.advanceTimeDelta = config.advanceTimeDelta || 20;
            config.shouldClearNativeTimers = config.shouldClearNativeTimers || false;
            const hasToFake = Object.prototype.hasOwnProperty.call(config, "toFake");
            const hasToNotFake = Object.prototype.hasOwnProperty.call(config, "toNotFake");
            if (hasToFake && hasToNotFake) {
                throw new TypeError("config.toFake and config.toNotFake cannot be used together");
            }
            if (config.target) {
                throw new TypeError("config.target is no longer supported. Use `withGlobal(target)` instead.");
            }
            /**
	         * Handles a missing timer or API name during installation.
	         * @param {string} timer - the name of the missing timer or object
	         */ function handleMissingTimer(timer) {
                if (config.ignoreMissingTimers) {
                    return;
                }
                throw new ReferenceError(`non-existent timers and/or objects cannot be faked: '${timer}'`);
            }
            let i, l;
            const clock = createClock(config.now, config.loopLimit);
            clock.shouldClearNativeTimers = config.shouldClearNativeTimers;
            // Vitest injects Node builtins because this file is bundled without require.
            const vitestRequired = config.fakeNodeBuiltins && _global.__vitest_required__;
            const timersModule = vitestRequired?.timers;
            const timersPromisesModule = vitestRequired?.timersPromises;
            const syncBuiltinESMExports = vitestRequired?.syncBuiltinESMExports;
            // Keep the modules on the clock so uninstall can restore their methods.
            clock.timersModule = timersModule;
            clock.timersPromisesModule = timersPromisesModule;
            clock.abortListenerMap = new Map();
            if (hasToFake) {
                clock.methods = config.toFake || [];
                if (clock.methods.length === 0) {
                    clock.methods = Object.keys(timers);
                }
            } else if (hasToNotFake) {
                const methodsToNotFake = config.toNotFake || [];
                clock.methods = Object.keys(timers).filter((method)=>!methodsToNotFake.includes(method));
            } else {
                clock.methods = Object.keys(timers);
            }
            if (config.shouldAdvanceTime === true) {
                clock.setTickMode({
                    mode: "interval",
                    delta: config.advanceTimeDelta
                });
            }
            if (clock.methods.includes("performance")) {
                const proto = (()=>{
                    if (hasPerformanceConstructorPrototype) {
                        return _global.performance.constructor.prototype;
                    }
                    if (hasPerformancePrototype) {
                        return _global.Performance.prototype;
                    }
                })();
                if (proto) {
                    Object.getOwnPropertyNames(proto).forEach(function(name) {
                        if (name !== "now") {
                            clock.performance[name] = name.indexOf("getEntries") === 0 ? NOOP_ARRAY : NOOP;
                        }
                    });
                    // ensure `mark` returns a value that is valid
                    clock.performance.mark = (name)=>new FakePerformanceEntry(name, "mark", 0, 0);
                    clock.performance.measure = (name)=>new FakePerformanceEntry(name, "measure", 0, 100);
                    // `timeOrigin` should return the time of when the Window session started
                    // (or the Worker was installed)
                    clock.performance.timeOrigin = getEpoch(config.now);
                } else if ((config.toFake || []).includes("performance")) {
                    handleMissingTimer("performance");
                }
            }
            if (_global === globalObject && timersModule) {
                clock.timersModuleMethods = [];
            }
            if (_global === globalObject && timersPromisesModule) {
                clock.timersPromisesModuleMethods = [];
            }
            for(i = 0, l = clock.methods.length; i < l; i++){
                const nameOfMethodToReplace = clock.methods[i];
                if (!isPresent[nameOfMethodToReplace]) {
                    handleMissingTimer(nameOfMethodToReplace);
                    continue;
                }
                if (nameOfMethodToReplace === "hrtime") {
                    if (_global.process && typeof _global.process.hrtime === "function") {
                        hijackMethod(_global.process, nameOfMethodToReplace, clock);
                    }
                } else if (nameOfMethodToReplace === "nextTick") {
                    if (_global.process && typeof _global.process.nextTick === "function") {
                        hijackMethod(_global.process, nameOfMethodToReplace, clock);
                    }
                } else {
                    hijackMethod(_global, nameOfMethodToReplace, clock);
                }
                if (clock.timersModuleMethods !== undefined && timersModule[nameOfMethodToReplace]) {
                    const original = timersModule[nameOfMethodToReplace];
                    clock.timersModuleMethods.push({
                        methodName: nameOfMethodToReplace,
                        original: original
                    });
                    timersModule[nameOfMethodToReplace] = _global[nameOfMethodToReplace];
                }
                if (clock.timersPromisesModuleMethods !== undefined) {
                    if (nameOfMethodToReplace === "setTimeout") {
                        clock.timersPromisesModuleMethods.push({
                            methodName: "setTimeout",
                            original: timersPromisesModule.setTimeout
                        });
                        timersPromisesModule.setTimeout = (delay, value, options = {})=>new Promise((resolve, reject)=>{
                                const abort = ()=>{
                                    options.signal.removeEventListener("abort", abort);
                                    clock.abortListenerMap.delete(abort);
                                    // This is safe, there is no code path that leads to this function
                                    // being invoked before handle has been assigned.
                                    // eslint-disable-next-line no-use-before-define
                                    clock.clearTimeout(handle);
                                    reject(options.signal.reason);
                                };
                                const handle = clock.setTimeout(()=>{
                                    if (options.signal) {
                                        options.signal.removeEventListener("abort", abort);
                                        clock.abortListenerMap.delete(abort);
                                    }
                                    resolve(value);
                                }, delay);
                                if (options.signal) {
                                    if (options.signal.aborted) {
                                        abort();
                                    } else {
                                        options.signal.addEventListener("abort", abort);
                                        clock.abortListenerMap.set(abort, options.signal);
                                    }
                                }
                            });
                    } else if (nameOfMethodToReplace === "setImmediate") {
                        clock.timersPromisesModuleMethods.push({
                            methodName: "setImmediate",
                            original: timersPromisesModule.setImmediate
                        });
                        timersPromisesModule.setImmediate = (value, options = {})=>new Promise((resolve, reject)=>{
                                const abort = ()=>{
                                    options.signal.removeEventListener("abort", abort);
                                    clock.abortListenerMap.delete(abort);
                                    // This is safe, there is no code path that leads to this function
                                    // being invoked before handle has been assigned.
                                    // eslint-disable-next-line no-use-before-define
                                    clock.clearImmediate(handle);
                                    reject(options.signal.reason);
                                };
                                const handle = clock.setImmediate(()=>{
                                    if (options.signal) {
                                        options.signal.removeEventListener("abort", abort);
                                        clock.abortListenerMap.delete(abort);
                                    }
                                    resolve(value);
                                });
                                if (options.signal) {
                                    if (options.signal.aborted) {
                                        abort();
                                    } else {
                                        options.signal.addEventListener("abort", abort);
                                        clock.abortListenerMap.set(abort, options.signal);
                                    }
                                }
                            });
                    } else if (nameOfMethodToReplace === "setInterval") {
                        clock.timersPromisesModuleMethods.push({
                            methodName: "setInterval",
                            original: timersPromisesModule.setInterval
                        });
                        timersPromisesModule.setInterval = (delay, value, options = {})=>({
                                [Symbol.asyncIterator]: ()=>{
                                    const createResolvable = ()=>{
                                        let resolve, reject;
                                        const promise = new Promise((res, rej)=>{
                                            resolve = res;
                                            reject = rej;
                                        });
                                        promise.resolve = resolve;
                                        promise.reject = reject;
                                        return promise;
                                    };
                                    let done = false;
                                    let hasThrown = false;
                                    let returnCall;
                                    let nextAvailable = 0;
                                    const nextQueue = [];
                                    const handle = clock.setInterval(()=>{
                                        if (nextQueue.length > 0) {
                                            nextQueue.shift().resolve();
                                        } else {
                                            nextAvailable++;
                                        }
                                    }, delay);
                                    const abort = ()=>{
                                        options.signal.removeEventListener("abort", abort);
                                        clock.abortListenerMap.delete(abort);
                                        clock.clearInterval(handle);
                                        done = true;
                                        for (const resolvable of nextQueue){
                                            resolvable.resolve();
                                        }
                                    };
                                    if (options.signal) {
                                        if (options.signal.aborted) {
                                            done = true;
                                        } else {
                                            options.signal.addEventListener("abort", abort);
                                            clock.abortListenerMap.set(abort, options.signal);
                                        }
                                    }
                                    return {
                                        next: async ()=>{
                                            if (options.signal?.aborted && !hasThrown) {
                                                hasThrown = true;
                                                throw options.signal.reason;
                                            }
                                            if (done) {
                                                return {
                                                    done: true,
                                                    value: undefined
                                                };
                                            }
                                            if (nextAvailable > 0) {
                                                nextAvailable--;
                                                return {
                                                    done: false,
                                                    value: value
                                                };
                                            }
                                            const resolvable = createResolvable();
                                            nextQueue.push(resolvable);
                                            await resolvable;
                                            if (returnCall && nextQueue.length === 0) {
                                                returnCall.resolve();
                                            }
                                            if (options.signal?.aborted && !hasThrown) {
                                                hasThrown = true;
                                                throw options.signal.reason;
                                            }
                                            if (done) {
                                                return {
                                                    done: true,
                                                    value: undefined
                                                };
                                            }
                                            return {
                                                done: false,
                                                value: value
                                            };
                                        },
                                        return: async ()=>{
                                            if (done) {
                                                return {
                                                    done: true,
                                                    value: undefined
                                                };
                                            }
                                            if (nextQueue.length > 0) {
                                                returnCall = createResolvable();
                                                await returnCall;
                                            }
                                            clock.clearInterval(handle);
                                            done = true;
                                            if (options.signal) {
                                                options.signal.removeEventListener("abort", abort);
                                                clock.abortListenerMap.delete(abort);
                                            }
                                            return {
                                                done: true,
                                                value: undefined
                                            };
                                        }
                                    };
                                }
                            });
                    }
                }
            }
            // Keep ESM named exports in sync with the patched CommonJS modules.
            if (syncBuiltinESMExports && (clock.timersModuleMethods?.length || clock.timersPromisesModuleMethods?.length)) {
                const uninstall = clock.uninstall;
                clock.uninstall = ()=>{
                    const result = uninstall();
                    syncBuiltinESMExports();
                    return result;
                };
                syncBuiltinESMExports();
            }
            return clock;
        }
        /* eslint-enable complexity */ return {
            timers: timers,
            createClock: createClock,
            install: install,
            withGlobal: withGlobal
        };
    }
    /** @type {FakeTimers} */ const defaultImplementation = withGlobal(globalObject);
    fakeTimersSrc.timers = defaultImplementation.timers;
    fakeTimersSrc.createClock = defaultImplementation.createClock;
    fakeTimersSrc.install = defaultImplementation.install;
    /** @type {WithGlobal} */ fakeTimersSrc.withGlobal = withGlobal;
    return fakeTimersSrc;
}
var fakeTimersSrcExports = requireFakeTimersSrc();
const RealDate = globalThis.Date;
class FakeTimers {
    _global;
    _clock;
    // | _fakingTime | _fakingDate |
    // +-------------+-------------+
    // | false       | falsy       | initial
    // | false       | truthy      | vi.setSystemTime called first (for mocking only Date without fake timers)
    // | true        | falsy       | vi.useFakeTimers called first
    // | true        | truthy      | unreachable
    _fakingTime;
    _fakingDate;
    _fakeTimers;
    _userConfig;
    _now = RealDate.now;
    constructor({ global, config }){
        this._userConfig = config;
        this._fakingDate = null;
        this._fakingTime = false;
        this._fakeTimers = fakeTimersSrcExports.withGlobal(global);
        this._global = global;
    }
    clearAllTimers() {
        if (this._fakingTime) this._clock.reset();
    }
    dispose() {
        this.useRealTimers();
    }
    runAllTimers() {
        if (this._checkFakeTimers()) this._clock.runAll();
    }
    async runAllTimersAsync() {
        if (this._checkFakeTimers()) await this._clock.runAllAsync();
    }
    runOnlyPendingTimers() {
        if (this._checkFakeTimers()) this._clock.runToLast();
    }
    async runOnlyPendingTimersAsync() {
        if (this._checkFakeTimers()) await this._clock.runToLastAsync();
    }
    advanceTimersToNextTimer(steps = 1) {
        if (this._checkFakeTimers()) for(let i = steps; i > 0; i--){
            this._clock.next();
            // Fire all timers at this point: https://github.com/sinonjs/fake-timers/issues/250
            this._clock.tick(0);
            if (this._clock.countTimers() === 0) break;
        }
    }
    async advanceTimersToNextTimerAsync(steps = 1) {
        if (this._checkFakeTimers()) for(let i = steps; i > 0; i--){
            await this._clock.nextAsync();
            // Fire all timers at this point: https://github.com/sinonjs/fake-timers/issues/250
            this._clock.tick(0);
            if (this._clock.countTimers() === 0) break;
        }
    }
    advanceTimersByTime(msToRun) {
        if (this._checkFakeTimers()) this._clock.tick(msToRun);
    }
    async advanceTimersByTimeAsync(msToRun) {
        if (this._checkFakeTimers()) await this._clock.tickAsync(msToRun);
    }
    advanceTimersToNextFrame() {
        if (this._checkFakeTimers()) this._clock.runToFrame();
    }
    runAllTicks() {
        if (this._checkFakeTimers()) this._clock.runMicrotasks();
    }
    useRealTimers() {
        if (this._fakingDate) {
            this._clock.uninstall();
            this._fakingDate = null;
        }
        if (this._fakingTime) {
            this._clock.uninstall();
            this._fakingTime = false;
        }
    }
    useFakeTimers() {
        const fakeDate = this._fakingDate || Date.now();
        if (this._fakingDate) {
            this._clock.uninstall();
            this._fakingDate = null;
        }
        if (this._fakingTime) this._clock.uninstall();
        let toFake = this._userConfig?.toFake;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])() && toFake?.includes("nextTick")) throw new Error("process.nextTick cannot be mocked inside child_process");
        let toNotFake = this._userConfig?.toNotFake;
        if (toFake === void 0 && toNotFake === void 0) // Do not mock timers internally used by node by default. It can still be mocked through userConfig.
        toFake = Object.keys(this._fakeTimers.timers).filter((timer)=>timer !== "nextTick" && timer !== "queueMicrotask");
        else if (toFake === void 0 && toNotFake !== void 0) {
            // Do not mock timers internally used by node via `toNotFake`
            for (const timer of [
                "nextTick",
                "queueMicrotask"
            ])if (!toNotFake.includes(timer)) toNotFake = [
                ...toNotFake,
                timer
            ];
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])() && toNotFake && !toNotFake.includes("nextTick")) toNotFake = [
            ...toNotFake,
            "nextTick"
        ];
        this._clock = this._fakeTimers.install({
            now: fakeDate,
            ...this._userConfig,
            ...toFake && {
                toFake
            },
            ...toNotFake && {
                toNotFake
            },
            ignoreMissingTimers: true
        });
        this._fakingTime = true;
    }
    reset() {
        if (this._checkFakeTimers()) {
            const { now } = this._clock;
            this._clock.reset();
            this._clock.setSystemTime(now);
        }
    }
    setSystemTime(now) {
        const normalized = normalizeSystemTime(now);
        const date = typeof normalized === "undefined" || normalized instanceof Date ? normalized : new Date(normalized);
        if (this._fakingTime) this._clock.setSystemTime(date);
        else {
            const newFakingDate = date ?? new Date(this.getRealSystemTime());
            if (this._fakingDate) {
                this._fakingDate = newFakingDate;
                this._clock.setSystemTime(newFakingDate);
            } else {
                this._fakingDate = newFakingDate;
                this._clock = this._fakeTimers.install({
                    now: newFakingDate,
                    toFake: [
                        "Date",
                        "Temporal"
                    ],
                    ignoreMissingTimers: true
                });
            }
        }
    }
    getMockedSystemTime() {
        return this._fakingTime ? new Date(this._clock.now) : this._fakingDate;
    }
    getRealSystemTime() {
        return this._now();
    }
    getTimerCount() {
        if (this._checkFakeTimers()) return this._clock.countTimers();
        return 0;
    }
    setTimerTickMode(mode, interval) {
        if (this._checkFakeTimers()) {
            if (mode === "manual") this._clock.setTickMode({
                mode: "manual"
            });
            else if (mode === "nextTimerAsync") this._clock.setTickMode({
                mode: "nextAsync"
            });
            else if (mode === "interval") this._clock.setTickMode({
                mode: "interval",
                delta: interval
            });
            else throw new Error(`Invalid tick mode: ${mode}`);
        }
    }
    configure(config) {
        this._userConfig = config;
    }
    isFakeTimers() {
        return this._fakingTime;
    }
    _checkFakeTimers() {
        if (!this._fakingTime) throw new Error("A function to advance timers was called but the timers APIs are not mocked. Call `vi.useFakeTimers()` in the test file first.");
        return this._fakingTime;
    }
}
// Like fake-timers, read epochMilliseconds from Instant or ZonedDateTime without requiring built-in Temporal types.
function normalizeSystemTime(time) {
    return time && typeof time === "object" && "epochMilliseconds" in time ? time.epochMilliseconds : time;
}
const whenSymbol = Symbol.for("$$vitest:when");
/**
* Returns `true` if the given value is a {@linkcode When} chain created by {@linkcode when|vi.when}.
*
* @param input - The value to check.
* @returns `true` if `input` is a {@linkcode When} instance, `false` otherwise.
*
* @example
* const spy = vi.fn()
* const w = vi.when(spy).calledWith(1).thenReturn(0)
*
* expect(isWhenChain(w)).toBe(true)
* expect(isWhenChain(spy)).toBe(false)
*/ function isWhenChain(input) {
    try {
        return Reflect.has(input, whenSymbol);
    } catch  {
        return false;
    }
}
/**
* Defines conditional behaviors on a Vitest spy based on the arguments it is called with.
*
* Behaviors are matched using deep equality, last-registered first within each argument set.
*
* It automatically restores the spy's original implementation when the enclosing block exits if used with the `using` keyword.
*
* @param spy - A Vitest mock function to attach behaviors to.
* @param options - Optional configuration.
* @returns A {@linkcode When} instance for registering behaviors.
*
* @throws {TypeError} If `spy` is not a Vitest mock function.
* @throws {Error} If chaining a non-existent method after `calledWith`.
* @throws {RangeError} If setting the `times` option on a `then*` method as a negative value or `0`.
*
* @since 5.0.0
* @see {@link https://vitest.dev/api/vi#vi-when}
* @see {@link https://vitest.dev/guide/recipes/conditional-mocking}
*
* @example
* // Basic usage
* const spy = vi.fn(() => Number.NEGATIVE_INFINITY)
* vi.when(spy).calledWith(1).thenReturn(0)
*
* expect(spy(1)).toBe(0)
* expect(spy(2)).toBe(Number.NEGATIVE_INFINITY) // falls through to original implementation
*
* @example
* // Async
* const spy = vi.fn()
* vi.when(spy).calledWith('user').thenResolve({ id: 1 })
*
* await expect(spy('user')).resolves.toEqual({ id: 1 })
*
* @example
* // Scoped with `using`
* const spy = vi.fn()
*
* {
*   using w = vi.when(spy)
*     .calledWith('darkMode')
*     .thenReturn(true)
*
*   expect(spy('darkMode')).toBe(true)
* }
*
* // spy's original implementation is restored here
* expect(spy('darkMode')).toBe(undefined)
*
* @example
* // Throw on unmatched calls
* vi.when(spy, { onUnmatched: 'throw' })
*   .calledWith(1)
*   .thenReturn({ id: 1, name: 'Alice' })
*
* expect(spy(1)).toEqual({ id: 1, name: 'Alice' })
* expect(() => spy(2)).toThrow()
*/ function when(spy, options) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(spy)) throw new TypeError("vi.when: the argument must be a mock function created with `vi.fn()` or `vi.spyOn()`");
    const behaviors = [];
    const originalImplementation = spy.getMockImplementation();
    function findAction(args) {
        const testers = [
            ...getCustomEqualityTesters(),
            iterableEquality
        ];
        for (const behavior of behaviors)if (equals(args, behavior.arguments, testers)) return behavior.actions.findLast((action)=>!(action.remaining === 0 && action.called)) ?? null;
        return null;
    }
    spy.mockImplementation(// @ts-expect-error cannot resolve generic args
    (...args)=>{
        const action = findAction(args);
        if (action === null) return (typeof options?.onUnmatched === "function" ? options.onUnmatched : options?.onUnmatched === "throw" ? ()=>{
            throw new Error(`vi.when: no behavior defined when called with [${args.map((arg)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(arg)).join(", ")}]`);
        } : originalImplementation)?.(...args);
        action.remaining -= 1;
        action.called = true;
        switch(action.type){
            case "return":
                return action.value;
            case "throw":
                throw action.value;
            case "resolve":
                return Promise.resolve(action.value);
            case "reject":
                return Promise.reject(action.value);
        }
    });
    function getOrCreateBehavior(args) {
        const testers = [
            ...getCustomEqualityTesters(),
            iterableEquality
        ];
        let behavior = behaviors.find((behavior)=>equals(args, behavior.arguments, testers));
        if (behavior === void 0) {
            behavior = {
                arguments: args,
                actions: []
            };
            behaviors.push(behavior);
        }
        return behavior;
    }
    // @ts-expect-error `Symbol.dispose` has to be assigned conditionally since it's only supported in Node >= 24
    const output = markWhenChain({
        calledWith: (...args)=>{
            const behavior = getOrCreateBehavior(args);
            function appendAction(behavior, type, value, times) {
                behavior.actions.push({
                    type,
                    value,
                    times,
                    remaining: times,
                    called: false
                });
            }
            const calledWithInstance = markWhenChain({
                ...output,
                thenThrow: (value, options)=>{
                    validateOptions(options);
                    appendAction(behavior, "throw", value, options?.times ?? Number.POSITIVE_INFINITY);
                    return calledWithInstance;
                },
                thenThrowOnce: (value)=>{
                    appendAction(behavior, "throw", value, 1);
                    return calledWithInstance;
                },
                thenReturn: (value, options)=>{
                    validateOptions(options);
                    appendAction(behavior, "return", value, options?.times ?? Number.POSITIVE_INFINITY);
                    return calledWithInstance;
                },
                thenReturnOnce: (value)=>{
                    appendAction(behavior, "return", value, 1);
                    return calledWithInstance;
                },
                thenResolve: (value, options)=>{
                    validateOptions(options);
                    appendAction(behavior, "resolve", value, options?.times ?? Number.POSITIVE_INFINITY);
                    return calledWithInstance;
                },
                thenResolveOnce: (value)=>{
                    appendAction(behavior, "resolve", value, 1);
                    return calledWithInstance;
                },
                thenReject: (value, options)=>{
                    validateOptions(options);
                    appendAction(behavior, "reject", value, options?.times ?? Number.POSITIVE_INFINITY);
                    return calledWithInstance;
                },
                thenRejectOnce: (value)=>{
                    appendAction(behavior, "reject", value, 1);
                    return calledWithInstance;
                }
            });
            return calledWithInstance;
        },
        _getDiagnostics: ()=>{
            const pendingBehaviors = behaviors.filter((behavior)=>behavior.actions.length === 0 || behavior.actions.some((action)=>!hasBeenConsumed(action)));
            return {
                isExhausted: behaviors.length !== 0 && pendingBehaviors.length === 0,
                pendingBehaviors: pendingBehaviors.map((behavior)=>`calledWith(${behavior.arguments.map((argument)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(argument)).join(", ")})${behavior.actions.length === 0 ? "  → no actions" : `\n${formatActions(behavior.actions)}`}`).join("\n\n")
            };
        }
    });
    if (Symbol.dispose) output[Symbol.dispose] = ()=>{
        spy.mockImplementation(// @ts-expect-error without an original implementation we should fall back to an undefined-returning function as that's what the mocking functions do
        originalImplementation ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["D"]);
    };
    return output;
}
const whenChainMarkerOptions = {};
function markWhenChain(input) {
    Reflect.defineProperty(input, whenSymbol, whenChainMarkerOptions);
    return input;
}
function formatActions(actions) {
    const lines = actions.map((action, index)=>{
        const method = getMethodName(action.type);
        const left = `  ${getSymbol(action)} ${method}(${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(action.value)}${action.times === Number.POSITIVE_INFINITY ? "" : `, { times: ${action.times} }`})`;
        const unreachable = !hasBeenConsumed(action) && actions.slice(index + 1).some((later)=>later.times === Number.POSITIVE_INFINITY);
        return {
            left,
            remaining: getRemainingLabel(action) + (unreachable ? "  → unreachable action" : "")
        };
    });
    const maxLeft = Math.max(...lines.map((line)=>line.left.length));
    return lines.map(({ left, remaining })=>`${left.padEnd(maxLeft + 2)}${remaining}`).join("\n");
}
function getMethodName(type) {
    switch(type){
        case "return":
            return "thenReturn";
        case "resolve":
            return "thenResolve";
        case "throw":
            return "thenThrow";
        case "reject":
            return "thenReject";
        default:
            throw new Error(`vi.when: "${type}" is not a known method`);
    }
}
function hasBeenConsumed(action) {
    return action.remaining === 0 || action.remaining === Number.POSITIVE_INFINITY && action.called;
}
function getRemainingLabel(action) {
    if (hasBeenConsumed(action)) return action.remaining === Number.POSITIVE_INFINITY ? "exhausted" : `exhausted (${action.times} of ${action.times})`;
    return action.remaining === Number.POSITIVE_INFINITY ? "never called" : `${action.remaining} remaining (out of ${action.times})`;
}
function getSymbol(action) {
    if (hasBeenConsumed(action)) return "✓";
    return "✗";
}
function validateOptions(options) {
    if (typeof options?.times === "number" && options.times <= 0) throw new RangeError("vi.when: `times` option must be greater than 0");
}
function prefixMessage(error, message) {
    if (message && error instanceof Error) {
        const original = error.message;
        try {
            error.message = `${message}: ${original}`;
        } catch  {
            // message can be read-only, e.g. DOMException
            return error;
        }
        if (error.stack !== void 0) error.stack = error.stack.replace(original, error.message);
    }
    return error;
}
function getTraceName(name, message) {
    return message ? `${message} (${name})` : `${name}()`;
}
function waitFor(callback, options = {}) {
    const { setTimeout: setTimeout1, setInterval, clearTimeout, clearInterval } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
    const { interval = 50, timeout = 1e3, message } = typeof options === "number" ? {
        timeout: options
    } : options;
    const STACK_TRACE_ERROR = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
    return startPromiseTraceRange(getTraceName("vi.waitFor", message), STACK_TRACE_ERROR)(new Promise((resolve, reject)=>{
        let lastError;
        let promiseStatus = "idle";
        let timeoutId;
        let intervalId;
        const onResolve = (result)=>{
            if (timeoutId) clearTimeout(timeoutId);
            if (intervalId) clearInterval(intervalId);
            resolve(result);
        };
        const handleTimeout = ()=>{
            if (intervalId) clearInterval(intervalId);
            let error = lastError;
            if (!error) error = copyStackTrace(/* @__PURE__ */ new Error("Timed out in waitFor!"), STACK_TRACE_ERROR);
            reject(prefixMessage(error, message));
        };
        const checkCallback = ()=>{
            if (vi.isFakeTimers()) vi.advanceTimersByTime(interval);
            if (promiseStatus === "pending") return;
            try {
                const result = callback();
                if (result !== null && typeof result === "object" && typeof result.then === "function") {
                    const thenable = result;
                    promiseStatus = "pending";
                    thenable.then((resolvedValue)=>{
                        promiseStatus = "resolved";
                        onResolve(resolvedValue);
                    }, (rejectedValue)=>{
                        promiseStatus = "rejected";
                        lastError = rejectedValue;
                    });
                } else {
                    onResolve(result);
                    return true;
                }
            } catch (error) {
                lastError = error;
            }
        };
        if (checkCallback() === true) return;
        timeoutId = setTimeout1(handleTimeout, timeout);
        intervalId = setInterval(checkCallback, interval);
    }));
}
function waitUntil(callback, options = {}) {
    const { setTimeout: setTimeout1, setInterval, clearTimeout, clearInterval } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
    const { interval = 50, timeout = 1e3, message } = typeof options === "number" ? {
        timeout: options
    } : options;
    const STACK_TRACE_ERROR = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
    return startPromiseTraceRange(getTraceName("vi.waitUntil", message), STACK_TRACE_ERROR)(new Promise((resolve, reject)=>{
        let promiseStatus = "idle";
        let timeoutId;
        let intervalId;
        const onReject = (error)=>{
            if (intervalId) clearInterval(intervalId);
            if (!error) error = copyStackTrace(/* @__PURE__ */ new Error("Timed out in waitUntil!"), STACK_TRACE_ERROR);
            reject(prefixMessage(error, message));
        };
        const onResolve = (result)=>{
            if (!result) return;
            if (timeoutId) clearTimeout(timeoutId);
            if (intervalId) clearInterval(intervalId);
            resolve(result);
            return true;
        };
        const checkCallback = ()=>{
            if (vi.isFakeTimers()) vi.advanceTimersByTime(interval);
            if (promiseStatus === "pending") return;
            try {
                const result = callback();
                if (result !== null && typeof result === "object" && typeof result.then === "function") {
                    const thenable = result;
                    promiseStatus = "pending";
                    thenable.then((resolvedValue)=>{
                        promiseStatus = "resolved";
                        onResolve(resolvedValue);
                    }, (rejectedValue)=>{
                        promiseStatus = "rejected";
                        onReject(rejectedValue);
                    });
                } else return onResolve(result);
            } catch (error) {
                onReject(error);
            }
        };
        if (checkCallback() === true) return;
        timeoutId = setTimeout1(onReject, timeout);
        intervalId = setInterval(checkCallback, interval);
    }));
}
function createVitest() {
    let _config = null;
    const state = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])();
    let _timers;
    const timers = ()=>_timers ||= new FakeTimers({
            global: globalThis,
            config: state().config.fakeTimers
        });
    const _stubsGlobal = /* @__PURE__ */ new Map();
    const _stubsEnv = /* @__PURE__ */ new Map();
    const _envBooleans = [
        "PROD",
        "DEV",
        "SSR"
    ];
    const utils = {
        useFakeTimers (config) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])()) {
                if (config?.toFake?.includes("nextTick") || state().config?.fakeTimers?.toFake?.includes("nextTick")) throw new Error("vi.useFakeTimers({ toFake: [\"nextTick\"] }) is not supported in node:child_process. Use --pool=threads if mocking nextTick is required.");
            }
            if (config) timers().configure({
                ...state().config.fakeTimers,
                ...config
            });
            else timers().configure(state().config.fakeTimers);
            timers().useFakeTimers();
            return utils;
        },
        isFakeTimers () {
            return timers().isFakeTimers();
        },
        useRealTimers () {
            timers().useRealTimers();
            return utils;
        },
        runOnlyPendingTimers () {
            timers().runOnlyPendingTimers();
            return utils;
        },
        async runOnlyPendingTimersAsync () {
            await timers().runOnlyPendingTimersAsync();
            return utils;
        },
        runAllTimers () {
            timers().runAllTimers();
            return utils;
        },
        async runAllTimersAsync () {
            await timers().runAllTimersAsync();
            return utils;
        },
        runAllTicks () {
            timers().runAllTicks();
            return utils;
        },
        advanceTimersByTime (ms) {
            timers().advanceTimersByTime(ms);
            return utils;
        },
        async advanceTimersByTimeAsync (ms) {
            await timers().advanceTimersByTimeAsync(ms);
            return utils;
        },
        advanceTimersToNextTimer () {
            timers().advanceTimersToNextTimer();
            return utils;
        },
        async advanceTimersToNextTimerAsync () {
            await timers().advanceTimersToNextTimerAsync();
            return utils;
        },
        advanceTimersToNextFrame () {
            timers().advanceTimersToNextFrame();
            return utils;
        },
        getTimerCount () {
            return timers().getTimerCount();
        },
        setSystemTime (time) {
            timers().setSystemTime(time);
            return utils;
        },
        getMockedSystemTime () {
            return timers().getMockedSystemTime();
        },
        getRealSystemTime () {
            return timers().getRealSystemTime();
        },
        clearAllTimers () {
            timers().clearAllTimers();
            return utils;
        },
        setTimerTickMode (mode, interval) {
            timers().setTimerTickMode(mode, interval);
            return utils;
        },
        // mocks
        spyOn: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"],
        fn: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"],
        when,
        isWhenChain,
        waitFor,
        waitUntil,
        defineHelper: (fn)=>{
            return function __VITEST_HELPER__(...args) {
                const result = fn.apply(this, args);
                if (result && typeof result === "object" && typeof result.then === "function") {
                    const stackTraceError = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
                    return async function __VITEST_HELPER__() {
                        try {
                            return await result;
                        } catch (error) {
                            if (error instanceof Error && !error.stack?.includes("__VITEST_HELPER__")) copyStackTrace(error, stackTraceError);
                            throw error;
                        }
                    }();
                }
                return result;
            };
        },
        hoisted (factory) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(factory, "\"vi.hoisted\" factory", [
                "function"
            ]);
            return factory();
        },
        mock (path, factory) {
            if (typeof path !== "string") throw new TypeError(`vi.mock() expects a string path, but received a ${typeof path}`);
            const importer = getImporter("mock");
            _mocker().queueMock(path, importer, typeof factory === "function" ? ()=>factory(()=>_mocker().importActual(path, importer, _mocker().getMockContext().callstack)) : factory);
        },
        unmock (path) {
            if (typeof path !== "string") throw new TypeError(`vi.unmock() expects a string path, but received a ${typeof path}`);
            _mocker().queueUnmock(path, getImporter("unmock"));
        },
        doMock (path, factory) {
            if (typeof path !== "string") throw new TypeError(`vi.doMock() expects a string path, but received a ${typeof path}`);
            const importer = getImporter("doMock");
            _mocker().queueMock(path, importer, typeof factory === "function" ? ()=>factory(()=>_mocker().importActual(path, importer, _mocker().getMockContext().callstack)) : factory);
            const rv = {};
            if (Symbol.dispose) rv[Symbol.dispose] = ()=>{
                _mocker().queueUnmock(path, importer);
            };
            return rv;
        },
        doUnmock (path) {
            if (typeof path !== "string") throw new TypeError(`vi.doUnmock() expects a string path, but received a ${typeof path}`);
            const importer = getImporter("doUnmock");
            _mocker().queueUnmock(path, importer);
        },
        async importActual (path) {
            const importer = getImporter("importActual");
            return _mocker().importActual(path, importer, _mocker().getMockContext().callstack);
        },
        async importMock (path) {
            const importer = getImporter("importMock");
            return _mocker().importMock(path, importer);
        },
        mockObject (value, options) {
            return _mocker().mockObject({
                value
            }, void 0, options?.spy ? "autospy" : "automock").value;
        },
        // this is typed in the interface so it's not necessary to type it here
        mocked (item, _options = {}) {
            return item;
        },
        isMockFunction (fn) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(fn);
        },
        clearAllMocks () {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])();
            return utils;
        },
        resetAllMocks () {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])();
            return utils;
        },
        restoreAllMocks () {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$spy$2e$BO0hTE3G$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])();
            return utils;
        },
        stubGlobal (name, value) {
            if (!_stubsGlobal.has(name)) _stubsGlobal.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
            Object.defineProperty(globalThis, name, {
                value,
                writable: true,
                configurable: true,
                enumerable: true
            });
            return utils;
        },
        stubEnv (name, value) {
            const env = state().metaEnv;
            if (!_stubsEnv.has(name)) _stubsEnv.set(name, env[name]);
            if (value === void 0) delete env[name];
            else if (_envBooleans.includes(name)) env[name] = value ? "1" : "";
            else env[name] = String(value);
            return utils;
        },
        unstubAllGlobals () {
            _stubsGlobal.forEach((original, name)=>{
                if (!original) Reflect.deleteProperty(globalThis, name);
                else Object.defineProperty(globalThis, name, original);
            });
            _stubsGlobal.clear();
            return utils;
        },
        unstubAllEnvs () {
            const env = state().metaEnv;
            _stubsEnv.forEach((original, name)=>{
                if (original === void 0) delete env[name];
                else env[name] = original;
            });
            _stubsEnv.clear();
            return utils;
        },
        resetModules () {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])(state().evaluatedModules);
            return utils;
        },
        async dynamicImportSettled () {
            return waitForImportsToResolve();
        },
        setConfig (config) {
            if (!_config) _config = {
                ...state().config
            };
            Object.assign(state().config, config);
        },
        resetConfig () {
            if (_config) Object.assign(state().config, _config);
        }
    };
    return utils;
}
const vitest = createVitest();
const vi = vitest;
function _mocker() {
    // @ts-expect-error injected by vite-nide
    return typeof __vitest_mocker__ !== "undefined" ? __vitest_mocker__ : new Proxy({}, {
        get (_, name) {
            throw new Error(`Vitest mocker was not initialized in this environment. vi.${String(name)}() is forbidden.`);
        }
    });
}
function getImporter(name) {
    const stackArray = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["E"])({
        stackTraceLimit: 5
    }).split("\n");
    // if there is no message in a stack trace, use the item - 1
    const importerStackIndex = stackArray.findLastIndex((stack)=>{
        return stack.includes(` at Object.${name}`) || stack.includes(`${name}@`) || stack.includes(` at ${name} (`);
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(stackArray[importerStackIndex + 1])?.file || "";
}
function waitNextTick() {
    const { setTimeout: setTimeout1 } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
    return new Promise((resolve)=>setTimeout1(resolve, 0));
}
async function waitForImportsToResolve() {
    await waitNextTick();
    const state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])();
    const promises = [];
    const resolvingCount = state.resolvingModules.size;
    for (const [_, mod] of state.evaluatedModules.idToModuleMap)if (mod.promise && !mod.evaluated) promises.push(mod.promise);
    if (!promises.length && !resolvingCount) return;
    await Promise.allSettled(promises);
    await waitForImportsToResolve();
}
// these matchers are not supported because they don't make sense with poll
const unsupported = [
    "matchSnapshot",
    "toMatchSnapshot",
    "toMatchInlineSnapshot",
    "toThrowErrorMatchingSnapshot",
    "toThrowErrorMatchingInlineSnapshot",
    "throws",
    "Throw",
    "throw",
    "toThrow",
    "toThrowError"
];
/**
* Attaches a `cause` property to the error if missing, prefixes the custom message, copies the stack trace from the source, and throws.
*
* @param error - The error to throw
* @param source - Error to copy the stack trace from
* @param message - Custom message passed to `expect.poll`
*
* @throws Always throws the provided error with an amended stack trace
*/ function throwWithCause(error, source, message) {
    error.cause ??= /* @__PURE__ */ new Error("Matcher did not succeed in time.");
    // matcher errors already start with the custom message
    if (message && typeof error.message === "string" && !error.message.startsWith(`${message}: `)) try {
        error.message = `${message}: ${error.message}`;
    } catch  {}
    throw copyStackTrace(error, source);
}
function createExpectPoll(expect, isLocalExpect) {
    return function poll(fn, options = {}) {
        const defaults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])().config.expect?.poll ?? {};
        const { interval = defaults.interval ?? 50, timeout = defaults.timeout ?? 1e3, message } = options;
        // @ts-expect-error private poll access
        const assertion = expect(null, message).withContext({
            poll: true
        });
        fn = fn.bind(assertion);
        // injected so that domain snapshot can take over poll implementation.
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.fn", fn);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.timeout", timeout);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.interval", interval);
        const test = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "vitest-test");
        if (!test) throw new Error("expect.poll() must be called inside a test");
        // the global expect guesses the current test, which is ambiguous while several tests run concurrently
        if (isLocalExpect || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])().size === 1) setTraceHandlers(assertion, test);
        const proxy = new Proxy(assertion, {
            get (target, key, receiver) {
                const assertionFunction = Reflect.get(target, key, receiver);
                if (typeof assertionFunction !== "function") return assertionFunction instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.Assertion ? proxy : assertionFunction;
                if (key === "assert") return assertionFunction;
                if (typeof key === "string" && unsupported.includes(key)) throw new SyntaxError(`expect.poll() is not supported in combination with .${key}(). Use vi.waitFor() if your assertion condition is unstable.`);
                // Core poll stack-trace trick:
                //   1. capture STACK_TRACE_ERROR here before entering the async poll loop
                //   2. when the matcher eventually fails, rethrow via throwWithCause()
                //      so the final error keeps this earlier stack
                //
                // For example, when user writes:
                //    await expect.poll(...).toBeSomething()
                // STACK_TRACE_ERROR.stack would look like
                //   at ...(more internal stacks)...
                //   at __VITEST_POLL_CHAIN__ .../packages/vitest/dist/...
                //   at .../my-file.test.ts:12:3   (this points to `toBeSomething()` callsite in user test file)
                // Vitest later filters out internal stacks from `vitest/dist`, so the reported errors correctly
                // points to the user callsite for poll assertion errors.
                //
                // Inline snapshots piggyback on the same idea. We pass
                // STACK_TRACE_ERROR through `chai.util.flag(assertion, 'error', ...)`.
                // Inline snapshot assertion access the same error stack for
                // extracting inline snapshot location to validate and update new snapshots.
                return function __VITEST_POLL_CHAIN__(...args) {
                    const STACK_TRACE_ERROR = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
                    const promise = async ()=>{
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_name", key);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "error", STACK_TRACE_ERROR);
                        const onStart = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.onStart");
                        const onSettled = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.onSettled");
                        await onStart?.({
                            assertion
                        });
                        if (Object.getOwnPropertyDescriptor(assertionFunction, "__vitest_poll_takeover__")?.value) try {
                            const output = await assertionFunction.call(assertion, ...args);
                            await onSettled?.({
                                assertion,
                                status: "pass"
                            });
                            return output;
                        } catch (err) {
                            await onSettled?.({
                                assertion,
                                status: "fail"
                            });
                            throwWithCause(err, STACK_TRACE_ERROR, message);
                        }
                        const { setTimeout: setTimeout1, clearTimeout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
                        let timerId;
                        const timeoutController = new AbortController();
                        const timeoutPromise = new Promise((resolve)=>{
                            timerId = setTimeout1(()=>{
                                timeoutController.abort();
                                resolve();
                            }, timeout);
                        });
                        let lastError;
                        try {
                            while(true)try {
                                const fnResult = await raceWith(Promise.resolve().then(()=>fn({
                                        signal: timeoutController.signal
                                    })), timeoutPromise);
                                if (!fnResult.ok) {
                                    lastError ??= /* @__PURE__ */ new Error(`expect.poll() function didn't resolve in time.`);
                                    break;
                                }
                                const obj = fnResult.value;
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "object", obj);
                                const assertionResult = await raceWith(Promise.resolve().then(()=>assertionFunction.apply(assertion, args)), timeoutPromise);
                                if (!assertionResult.ok) {
                                    lastError ??= /* @__PURE__ */ new Error(`expect.poll() assertion didn't resolve in time.`);
                                    break;
                                }
                                const output = assertionResult.value;
                                await onSettled?.({
                                    assertion,
                                    status: "pass"
                                });
                                return output;
                            } catch (err) {
                                lastError = err;
                                // no retry for toMatchScreenshot since
                                // it owns retry/stability after the first element resolution
                                if (key === "toMatchScreenshot") break;
                                if (!(await raceWith((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"])(interval, setTimeout1), timeoutPromise)).ok) break;
                                if (vi.isFakeTimers()) vi.advanceTimersByTime(interval);
                            }
                        } finally{
                            clearTimeout(timerId);
                        }
                        if (lastError) {
                            await onSettled?.({
                                assertion,
                                status: "fail"
                            });
                            throwWithCause(lastError, STACK_TRACE_ERROR, message);
                        }
                    };
                    let awaited = false;
                    test.onFinished ??= [];
                    test.onFinished.push(()=>{
                        if (!awaited) {
                            const negated = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "negate") ? "not." : "";
                            const assertionString = `expect.${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.element") ? "element(locator)" : "poll(assertion)"}.${negated}${String(key)}()`;
                            const error = /* @__PURE__ */ new Error(`${assertionString} was not awaited. This assertion is asynchronous and must be awaited; otherwise, it is not executed to avoid unhandled rejections:\n\nawait ${assertionString}\n`);
                            throw copyStackTrace(error, STACK_TRACE_ERROR);
                        }
                    });
                    let resultPromise;
                    // lets `expect.element` register the poll with the task deadline
                    const wrap = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.wrap");
                    const start = ()=>resultPromise ||= wrap ? wrap(promise(), STACK_TRACE_ERROR) : promise();
                    // only .then is enough to check awaited, but we type this as `Promise<void>` in global types
                    // so let's follow it
                    return {
                        then (onFulfilled, onRejected) {
                            awaited = true;
                            return start().then(onFulfilled, onRejected);
                        },
                        catch (onRejected) {
                            awaited = true;
                            return start().catch(onRejected);
                        },
                        finally (onFinally) {
                            awaited = true;
                            return start().finally(onFinally);
                        },
                        [Symbol.toStringTag]: "Promise"
                    };
                };
            }
        });
        return proxy;
    };
}
function setTraceHandlers(assertion, test) {
    const attempt = getTraceAttempt(test);
    if (!attempt) return;
    const rangeId = createTraceRangeId();
    // TODO: compute the name once in `__VITEST_POLL_CHAIN__` and pass it to the hooks,
    // so this and `getTraceName` in packages/browser/src/client/tester/expect-element.ts can share it
    const getName = (assertion)=>{
        const negated = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "negate") ? "not." : "";
        const message = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "message");
        const name = `expect.poll().${negated}${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_name")}`;
        return message ? `${message} (${name})` : `${name}()`;
    };
    const onStart = ({ assertion })=>{
        recordTraceEntry(attempt, {
            name: getName(assertion),
            kind: "expect",
            range: {
                id: rangeId,
                phase: "start"
            }
        }, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "error"));
    };
    const onSettled = ({ assertion, status })=>{
        recordTraceEntry(attempt, {
            name: getName(assertion),
            kind: "expect",
            range: {
                id: rangeId,
                phase: "end"
            },
            status
        }, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "error"));
    };
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.onStart", onStart);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.onSettled", onSettled);
}
function raceWith(promise, other) {
    const left = promise.then((value)=>({
            ok: true,
            value
        }));
    if (!other) return left;
    return Promise.race([
        left,
        other.then((value)=>({
                ok: false,
                value
            }))
    ]);
}
const MockPlugin = (chai, utils)=>{
    utils.addMethod(chai.Assertion.prototype, "toHaveBeenExhausted", wrapAssertion(utils, "toHaveBeenExhausted", function() {
        const chain = utils.flag(this, "object");
        if (!isWhenChain(chain)) throw new TypeError(`${utils.inspect(chain)} is not a \`vi.when\` instance`);
        const diagnostics = chain._getDiagnostics();
        this.assert(diagnostics.isExhausted, `expected all behaviors to have been exhausted, but some remain:\n\n  ${diagnostics.pendingBehaviors.replaceAll(/\n(?!\n)/g, "\n  ")}`, "expected at least one behavior to remain un-exhausted, but all were");
    }));
};
let _client;
function getSnapshotClient() {
    if (!_client) _client = new SnapshotClient({
        isEqual: (received, expected)=>{
            return equals(received, expected, [
                iterableEquality,
                subsetEquality
            ]);
        }
    });
    return _client;
}
function getError(expected, promise) {
    if (typeof expected !== "function") {
        if (!promise) throw new Error(`expected must be a function, received ${typeof expected}`);
        // when "promised", it receives thrown error
        return expected;
    }
    try {
        expected();
    } catch (e) {
        return e;
    }
    throw new Error("snapshot function didn't throw");
}
function getTestNames(test) {
    return {
        filepath: test.file.filepath,
        name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNames"])(test).slice(1).join(" > "),
        testId: test.id
    };
}
function getAssertionName(assertion) {
    const name = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_name");
    if (!name) throw new Error("Assertion name is not set. This is a bug in Vitest. Please, open a new issue with reproduction.");
    return name;
}
function getTest(obj) {
    const test = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(obj, "vitest-test");
    if (!test) throw new Error(`'${getAssertionName(obj)}' cannot be used without test context`);
    if (test.fails) throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"](`'${getAssertionName(obj)}' cannot be used with 'test.fails'`);
    return test;
}
function validateAssertion(assertion) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "negate")) throw new Error(`${getAssertionName(assertion)} cannot be used with "not"`);
}
const SnapshotPlugin = (chai, utils)=>{
    for (const key of [
        "matchSnapshot",
        "toMatchSnapshot"
    ])utils.addMethod(chai.Assertion.prototype, key, wrapAssertion(utils, key, function(propertiesOrHint, hint) {
        return assertMatchResult(toMatchSnapshotImpl({
            assertion: this,
            received: utils.flag(this, "object"),
            ...normalizeArguments(propertiesOrHint, hint)
        }), chai.util.flag(this, "message"));
    }));
    utils.addMethod(chai.Assertion.prototype, "toMatchFileSnapshot", function(filepath, hint) {
        // set name manually since it's not wrapped by wrapAssertion
        utils.flag(this, "_name", "toMatchFileSnapshot");
        // validate early synchronously just not to break some existing tests
        validateAssertion(this);
        const assertPromise = toMatchFileSnapshotImpl({
            assertion: this,
            received: utils.flag(this, "object"),
            filepath,
            hint
        }).then((result)=>assertMatchResult(result, chai.util.flag(this, "message")));
        // `.resolves/rejects` handle `expect.soft` through `recordAsyncExpect`
        const isSoft = utils.flag(this, "soft") && !utils.flag(this, "promise");
        return recordAsyncExpect(getTest(this), assertPromise, createAssertionMessage(utils, this, true), /* @__PURE__ */ new Error("resolves"), isSoft);
    });
    utils.addMethod(chai.Assertion.prototype, "toMatchInlineSnapshot", wrapAssertion(utils, "toMatchInlineSnapshot", function __INLINE_SNAPSHOT_OFFSET_3__(propertiesOrInlineSnapshot, inlineSnapshotOrHint, hint) {
        return assertMatchResult(toMatchSnapshotImpl({
            assertion: this,
            received: utils.flag(this, "object"),
            isInline: true,
            ...normalizeInlineArguments(propertiesOrInlineSnapshot, inlineSnapshotOrHint, hint)
        }), chai.util.flag(this, "message"));
    }));
    utils.addMethod(chai.Assertion.prototype, "toThrowErrorMatchingSnapshot", wrapAssertion(utils, "toThrowErrorMatchingSnapshot", function(propertiesOrHint, hint) {
        validateAssertion(this);
        const received = utils.flag(this, "object");
        const promise = utils.flag(this, "promise");
        return assertMatchResult(toMatchSnapshotImpl({
            assertion: this,
            received: getError(received, promise),
            ...normalizeArguments(propertiesOrHint, hint)
        }), chai.util.flag(this, "message"));
    }));
    utils.addMethod(chai.Assertion.prototype, "toThrowErrorMatchingInlineSnapshot", wrapAssertion(utils, "toThrowErrorMatchingInlineSnapshot", function __INLINE_SNAPSHOT_OFFSET_3__(inlineSnapshotOrHint, hint) {
        validateAssertion(this);
        const received = utils.flag(this, "object");
        const promise = utils.flag(this, "promise");
        return assertMatchResult(toMatchSnapshotImpl({
            assertion: this,
            received: getError(received, promise),
            isInline: true,
            ...normalizeInlineArguments(void 0, inlineSnapshotOrHint, hint)
        }), chai.util.flag(this, "message"));
    }));
    utils.addMethod(chai.expect, "addSnapshotSerializer", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$plugins$2e$BPruPOR8$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"]);
};
function toMatchDomainSnapshotImpl(opts) {
    const { assertion } = opts;
    validateAssertion(assertion);
    const assertionName = getAssertionName(assertion);
    const test = getTest(assertion);
    let { inlineSnapshot } = opts;
    if (inlineSnapshot !== void 0) inlineSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(inlineSnapshot);
    const pollFn = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.fn");
    if (pollFn) return getSnapshotClient().pollMatchDomain({
        poll: pollFn,
        adapter: opts.adapter,
        message: opts.hint,
        isInline: opts.isInline,
        errorMessage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "message"),
        timeout: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.timeout"),
        interval: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "_poll.interval"),
        assertionName,
        inlineSnapshot,
        error: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "error"),
        ...getTestNames(test)
    });
    return getSnapshotClient().matchDomain({
        received: opts.received,
        adapter: opts.adapter,
        message: opts.hint,
        isInline: opts.isInline,
        errorMessage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "message"),
        assertionName,
        inlineSnapshot,
        error: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "error"),
        ...getTestNames(test)
    });
}
// toMatchSnapshot(propertiesOrHint?, hint?)
function normalizeArguments(propertiesOrHint, hint) {
    if (typeof propertiesOrHint === "string") return {
        hint: propertiesOrHint
    };
    return {
        properties: propertiesOrHint,
        hint
    };
}
// toMatchInlineSnapshot(propertiesOrInlineSnapshot?, inlineSnapshotOrHint?, hint?)
function normalizeInlineArguments(propertiesOrInlineSnapshot, inlineSnapshotOrHint, hint) {
    let inlineSnapshot;
    if (typeof propertiesOrInlineSnapshot === "string") {
        inlineSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(propertiesOrInlineSnapshot);
        return {
            inlineSnapshot,
            hint: inlineSnapshotOrHint
        };
    }
    if (inlineSnapshotOrHint) inlineSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rawSnapshot$2e$DvoRLRNr$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(inlineSnapshotOrHint);
    return {
        properties: propertiesOrInlineSnapshot,
        inlineSnapshot,
        hint
    };
}
function toMatchSnapshotImpl(options) {
    const { assertion } = options;
    validateAssertion(assertion);
    const assertionName = getAssertionName(assertion);
    const test = getTest(assertion);
    return getSnapshotClient().match({
        received: options.received,
        properties: options.properties,
        message: options.hint,
        isInline: options.isInline,
        inlineSnapshot: options.inlineSnapshot,
        // pass `assertionName` for inline snapshot stack probing
        assertionName,
        // set by async assertion (e.g. resolves/rejects) for inline snapshot stack probing
        error: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.flag(assertion, "error"),
        ...getTestNames(test)
    });
}
async function toMatchFileSnapshotImpl(options) {
    const { assertion } = options;
    validateAssertion(assertion);
    const testNames = getTestNames(getTest(assertion));
    const snapshotState = getSnapshotClient().getSnapshotState(testNames.filepath);
    const rawSnapshotFile = await snapshotState.environment.resolveRawPath(testNames.filepath, options.filepath);
    const rawSnapshotContent = await snapshotState.environment.readSnapshotFile(rawSnapshotFile);
    const assertionName = getAssertionName(assertion);
    return getSnapshotClient().match({
        received: options.received,
        message: options.hint,
        rawSnapshot: {
            file: rawSnapshotFile,
            content: rawSnapshotContent ?? void 0
        },
        assertionName,
        ...testNames
    });
}
function assertMatchResult(result, customMessage) {
    if (!result.pass) {
        const errorMessage = (customMessage ? `${customMessage}: ` : "") + result.message();
        throw Object.assign(new Error(errorMessage), {
            actual: result.actual,
            expected: result.expected,
            diffOptions: {
                expand: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])().config.snapshotOptions.expand
            },
            __vitest_error_context__: {
                meta: result.meta
            }
        });
    }
}
/**
* Composable snapshot matcher helpers for building custom snapshot matchers
* with `expect.extend`.
*
* @experimental
* @see https://vitest.dev/guide/snapshot.html#custom-snapshot-matchers
*/ const Snapshots = {
    /**
	* Composable for building custom snapshot matchers via `expect.extend`.
	* Call with `this` bound to the matcher state. Returns `{ pass, message }`
	* compatible with the custom matcher return contract.
	*
	* @example
	* ```ts
	* import { Snapshots } from 'vitest/runtime'
	*
	* expect.extend({
	*   toMatchTrimmedSnapshot(received: string) {
	*     return Snapshots.toMatchSnapshot.call(this, received.slice(0, 10))
	*   },
	* })
	* ```
	*
	* @experimental
	* @see https://vitest.dev/guide/snapshot.html#custom-snapshot-matchers
	*/ toMatchSnapshot (received, propertiesOrHint, hint) {
        return toMatchSnapshotImpl({
            assertion: this.assertion,
            received,
            ...normalizeArguments(propertiesOrHint, hint)
        });
    },
    /**
	* Composable for building custom inline snapshot matchers via `expect.extend`.
	* Call with `this` bound to the matcher state. Returns `{ pass, message }`
	* compatible with the custom matcher return contract.
	*
	* @example
	* ```ts
	* import { Snapshots } from 'vitest/runtime'
	*
	* expect.extend({
	*   toMatchTrimmedInlineSnapshot(received: string, inlineSnapshot?: string) {
	*     return Snapshots.toMatchInlineSnapshot.call(this, received.slice(0, 10), inlineSnapshot)
	*   },
	* })
	* ```
	*
	* @experimental
	* @see https://vitest.dev/guide/snapshot.html#custom-snapshot-matchers
	*/ toMatchInlineSnapshot (received, propertiesOrInlineSnapshot, inlineSnapshotOrHint, hint) {
        return toMatchSnapshotImpl({
            assertion: this.assertion,
            received,
            isInline: true,
            ...normalizeInlineArguments(propertiesOrInlineSnapshot, inlineSnapshotOrHint, hint)
        });
    },
    /**
	* Composable for building custom file snapshot matchers via `expect.extend`.
	* Call with `this` bound to the matcher state. Returns a `Promise<{ pass, message }>`
	* compatible with the custom matcher return contract.
	*
	* @example
	* ```ts
	* import { Snapshots } from 'vitest/runtime'
	*
	* expect.extend({
	*   async toMatchTrimmedFileSnapshot(received: string, file: string) {
	*     return Snapshots.toMatchFileSnapshot.call(this, received.slice(0, 10), file)
	*   },
	* })
	* ```
	*
	* @experimental
	* @see https://vitest.dev/guide/snapshot.html#custom-snapshot-matchers
	*/ toMatchFileSnapshot (received, filepath, hint) {
        return toMatchFileSnapshotImpl({
            assertion: this.assertion,
            received,
            filepath,
            hint
        });
    },
    /**
	* Composable for building custom domain-based snapshot matchers via `expect.extend`.
	*
	* Call this from a matcher and pass the domain adapter that defines capture,
	* rendering, parsing, and semantic matching behavior.
	*
	* @experimental
	*/ toMatchDomainSnapshot (domain, received) {
        return toMatchDomainSnapshotImpl({
            assertion: this.assertion,
            adapter: domain,
            received
        });
    },
    /**
	* Composable for building custom domain-based inline snapshot matchers via `expect.extend`.
	*
	* Call this from a matcher and pass the domain adapter that defines capture,
	* rendering, parsing, and semantic matching behavior.
	*
	* @experimental
	*/ toMatchDomainInlineSnapshot (domain, received, inlineSnapshot) {
        return toMatchDomainSnapshotImpl({
            assertion: this.assertion,
            adapter: domain,
            received,
            isInline: true,
            inlineSnapshot
        });
    }
};
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.use(JestExtend);
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.use(JestChaiExpect);
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.use(ChaiStyleAssertions);
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.use(SnapshotPlugin);
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.use(JestAsymmetricMatchers);
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.use(MockPlugin);
function createExpect(test) {
    const expect = (value, message)=>{
        const { assertionCalls } = getState(expect);
        setState({
            assertionCalls: assertionCalls + 1
        }, expect);
        const assert = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.expect(value, message);
        const _test = test || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])();
        if (_test) // @ts-expect-error internal
        return assert.withTest(_test);
        else return assert;
    };
    Object.assign(expect, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.expect);
    Object.assign(expect, globalThis[ASYMMETRIC_MATCHERS_OBJECT]);
    expect.getState = ()=>getState(expect);
    expect.setState = (state)=>setState(state, expect);
    // @ts-expect-error global is not typed
    const globalState = getState(globalThis[GLOBAL_EXPECT]) || {};
    setState({
        // this should also add "snapshotState" that is added conditionally
        ...globalState,
        assertionCalls: 0,
        isExpectingAssertions: false,
        isExpectingAssertionsError: null,
        expectedAssertionsNumber: null,
        expectedAssertionsNumberErrorGen: null,
        get testPath () {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])().filepath;
        },
        currentTestName: test ? test.fullTestName ?? "" : globalState.currentTestName
    }, expect);
    expect.assert = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.assert;
    // @ts-expect-error untyped
    expect.extend = (matchers)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.expect.extend(expect, matchers);
    expect.addEqualityTesters = (customTesters)=>addCustomEqualityTesters(customTesters);
    expect.soft = (...args)=>{
        // @ts-expect-error private soft access
        return expect(...args).withContext({
            soft: true
        });
    };
    expect.poll = createExpectPoll(expect, !!test);
    expect.unreachable = (message)=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.assert.fail(`expected${message ? ` "${message}" ` : " "}not to be reached`);
    };
    function assertions(expected) {
        const errorGen = ()=>/* @__PURE__ */ new Error(`expected number of assertions to be ${expected}, but got ${expect.getState().assertionCalls}`);
        if (Error.captureStackTrace) Error.captureStackTrace(errorGen(), assertions);
        expect.setState({
            expectedAssertionsNumber: expected,
            expectedAssertionsNumberErrorGen: errorGen
        });
    }
    function hasAssertions() {
        const error = /* @__PURE__ */ new Error("expected any number of assertion, but got none");
        if (Error.captureStackTrace) Error.captureStackTrace(error, hasAssertions);
        expect.setState({
            isExpectingAssertions: true,
            isExpectingAssertionsError: error
        });
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.addMethod(expect, "assertions", assertions);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.util.addMethod(expect, "hasAssertions", hasAssertions);
    return expect;
}
const globalExpect = createExpect();
globalExpect.extend(customMatchers);
globalExpect.extend(benchMatchers);
Object.defineProperty(globalThis, GLOBAL_EXPECT, {
    value: globalExpect,
    writable: true,
    configurable: true
});
const assert = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.assert;
const should = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__.should;
/**
* Gives access to injected context provided from the main thread.
* This usually returns a value provided by `globalSetup` or an external library.
*/ function inject(key) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])().providedContext[key];
}
const now = globalThis.performance ? globalThis.performance.now.bind(globalThis.performance) : Date.now;
/**
* The built-in benchmark provider, backed by tinybench. Selected when
* `benchmark.provider` is not configured.
*/ function createDefaultBenchmarkProvider(config) {
    let benchIdx = 0;
    return {
        async run ({ test, options, registrations }) {
            const currentIndex = ++benchIdx;
            const tinybench = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tinybench$40$6$2e$2$2e$5$2f$node_modules$2f$tinybench$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bench"]({
                signal: test.context.signal,
                name: `${test.fullTestName} ${currentIndex}`,
                retainSamples: config.benchmark.retainSamples,
                ...options,
                now
            });
            for (const { name, fn, fnOpts } of registrations)tinybench.add(name, fn, fnOpts);
            await tinybench.run();
            const errors = tinybench.tasks.filter((task)=>task.result.state === "errored").map((task)=>task.result.error);
            if (errors.length === 1) throw errors[0];
            if (errors.length > 1) throw new AggregateError(errors, "Some benchmarks failed");
            return tinybench.tasks.map(toBenchResult);
        }
    };
}
function toBenchResult(task) {
    const result = task.result;
    if (result.state !== "completed") throw new Error(`task "${task.name}" did not complete: received "${result.state}"`);
    return {
        ...result,
        name: task.name
    };
}
const kRegistration = Symbol("registration");
const kFromSource = Symbol("fromSource");
const kPerProject = Symbol("perProject");
const kWriteResult = Symbol("writeResult");
const kFinalize = Symbol("finalize");
let cachedProvider;
async function loadProviderModule(provider, moduleRunner) {
    let mod;
    try {
        mod = await moduleRunner.import(provider);
    } catch (error) {
        throw new Error(`Failed to load benchmark provider from "${provider}".`, {
            cause: error
        });
    }
    if (mod.default == null) throw new Error(`Benchmark provider loaded from "${provider}" did not have a default export.`);
    return mod.default;
}
/**
* Resolves the benchmark provider for the current worker, importing a custom
* provider module on first use. The result is cached for the lifetime of the
* worker so a custom provider is imported at most once.
*/ function resolveBenchmarkProvider(config, moduleRunner) {
    if (!cachedProvider) {
        const provider = config.benchmark.provider;
        cachedProvider = !provider ? Promise.resolve(createDefaultBenchmarkProvider(config)) : loadProviderModule(provider, moduleRunner);
    }
    return cachedProvider;
}
function isFromRegistration(reg) {
    return kFromSource in reg;
}
function substitutePath(template, projectName) {
    return template.replace(/\$\{projectName\}/g, projectName ?? "");
}
function createBench(test, config, moduleRunner) {
    const pending = /* @__PURE__ */ new Set();
    const resolveTemplate = (template)=>substitutePath(template, config.benchmark.projectName);
    const resolveFromSource = async (source)=>{
        if (typeof source === "function") return source();
        const resolved = resolveTemplate(source);
        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rpc$2e$CNYWPa97$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])().readBenchmarkResult(resolved);
        if (data == null) throw new Error(`\`bench.from()\` could not find a result file at "${resolved}". Run the source benchmark first to create it.`);
        return data;
    };
    const taskFromBaseline = (name, data)=>({
            name,
            latency: data.latency,
            throughput: data.throughput,
            period: data.period,
            totalTime: data.totalTime,
            rank: 0,
            fromStore: true
        });
    const createCompareStorage = (results, fromResults)=>{
        return {
            get (name) {
                const stored = fromResults?.get(name);
                if (stored) return stored;
                const result = results.get(name);
                if (!result) throw new Error(`task "${name}" was not defined`);
                return result;
            }
        };
    };
    const serializeBenchmark = (results, name, taskMeta, fromTasks)=>{
        const tasks = results.map((result)=>({
                name: result.name,
                latency: result.latency,
                throughput: result.throughput,
                period: result.period,
                totalTime: result.totalTime,
                rank: 0,
                ...taskMeta?.get(result.name)
            }));
        if (fromTasks) tasks.push(...fromTasks);
        tasks.sort((a, b)=>a.latency.mean - b.latency.mean);
        tasks.forEach((task, idx)=>{
            task.rank = idx + 1;
        });
        return {
            name,
            tasks
        };
    };
    const recordBenchmark = async (results, name, taskMeta, fromTasks)=>{
        const serializedBenchmark = serializeBenchmark(results, name, taskMeta, fromTasks);
        test.benchmarks.push(serializedBenchmark);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rpc$2e$CNYWPa97$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])().onTestBenchmark(test.id, serializedBenchmark);
    };
    const writeResultArtifact = async (template, result)=>{
        const resolved = resolveTemplate(template);
        const data = {
            latency: result.latency,
            throughput: result.throughput,
            period: result.period,
            totalTime: result.totalTime
        };
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rpc$2e$CNYWPa97$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])().writeBenchmarkResult(resolved, data);
    };
    const groupName = (options)=>options?.name ?? test.fullTestName;
    const runGroup = async (registrations, options)=>{
        const workerState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])();
        const getterTracker = workerState.getterTracker;
        getterTracker?.resetInvocations();
        try {
            const results = await (await resolveBenchmarkProvider(config, moduleRunner)).run({
                test,
                config: config.benchmark,
                registrations,
                options
            });
            const byName = /* @__PURE__ */ new Map();
            for (const result of results)byName.set(result.name, result);
            return byName;
        } finally{
            const excessiveInvocations = config.benchmark.suppressExportGetterWarnings ? void 0 : getterTracker?.getExcessiveInvocations();
            if (excessiveInvocations?.length) {
                const entries = excessiveInvocations.map(({ moduleId, exportName })=>`  - ${formatModuleId(moduleId, workerState.config.root)} > ${exportName}`).join("\n");
                console.warn([
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].yellow(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold("Benchmark Warning")),
                    `Benchmark ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold(`"${groupName(options)}"`)} accessed module export getters too many times.`,
                    "",
                    "This can make results unreliable because export getters add overhead.",
                    "See https://vitest.dev/guide/benchmarking#module-runner-overhead",
                    "",
                    "Tracked exports:",
                    entries
                ].join("\n"));
            }
        }
    };
    const runSingle = async (name, fn, fnOpts, options, meta, writeResult)=>{
        const result = (await runGroup([
            {
                name,
                fn,
                fnOpts
            }
        ], options)).get(name);
        if (!result) throw new Error(`benchmark provider did not return a result for "${name}"`);
        await recordBenchmark([
            result
        ], groupName(options), meta ? /* @__PURE__ */ new Map([
            [
                name,
                meta
            ]
        ]) : void 0);
        if (writeResult) await writeResultArtifact(writeResult, result);
        return result;
    };
    const runFrom = async (name, source)=>{
        const data = await resolveFromSource(source);
        const benchmark = {
            name: test.fullTestName,
            tasks: [
                {
                    ...taskFromBaseline(name, data),
                    rank: 1
                }
            ]
        };
        test.benchmarks.push(benchmark);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rpc$2e$CNYWPa97$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])().onTestBenchmark(test.id, benchmark);
        return data;
    };
    const bench = (nameOrFunction, a, b)=>{
        validateBenchmarkProject(config);
        const { fn, fnOpts, writeResult, perProject } = normalizeBenchArgs(a, b);
        const name = typeof nameOrFunction === "function" ? nameOrFunction.name || "<anonymous>" : nameOrFunction;
        const meta = perProject ? {
            perProject: true
        } : void 0;
        const registration = {
            [kRegistration]: true,
            name,
            fn,
            fnOpts,
            run: (options)=>{
                pending.delete(registration);
                return runSingle(name, fn, fnOpts, options, meta, writeResult);
            }
        };
        if (perProject) registration[kPerProject] = true;
        if (writeResult) registration[kWriteResult] = writeResult;
        pending.add(registration);
        return registration;
    };
    bench.from = (nameOrFunction, source)=>{
        validateBenchmarkProject(config);
        if (typeof nameOrFunction !== "string" && typeof nameOrFunction !== "function") throw new TypeError("`bench.from()` requires a name (string or named function) as its first argument.");
        if (typeof source !== "string" && typeof source !== "function") throw new TypeError("`bench.from()` expects a string path or a function returning the result data as its second argument.");
        const name = typeof nameOrFunction === "function" ? nameOrFunction.name || "<anonymous>" : nameOrFunction;
        const registration = {
            [kRegistration]: true,
            [kFromSource]: source,
            name,
            run: ()=>{
                pending.delete(registration);
                return runFrom(name, source);
            }
        };
        pending.add(registration);
        return registration;
    };
    bench.compare = async (...args)=>{
        validateBenchmarkProject(config);
        // extract optional trailing BenchRunOptions argument
        const lastArg = args.at(-1);
        const benchOptions = lastArg != null && typeof lastArg === "object" && !(kRegistration in lastArg) ? args.pop() : void 0;
        const registrations = args;
        // Mark every passed-in registration as consumed before validation so a
        // throwing `bench.compare()` (wrong arity, wrong shape) doesn't also
        // trigger the unrun-bench warning — the user's intent was to consume them.
        for (const reg of registrations)if (reg != null && typeof reg === "object" && kRegistration in reg) pending.delete(reg);
        if (registrations.length < 2) throw new SyntaxError(`\`bench.compare()\` requires at least 2 benchmarks, received ${registrations.length} instead. ${registrations.length === 1 ? "Consider calling `bench().run()`. " : "Define benchmarks by calling `bench()`. "}See https://vitest.dev/guide/benchmarking#comparing-benchmarks`);
        for (const reg of registrations)if (reg == null || typeof reg !== "object" || !(kRegistration in reg)) throw new SyntaxError("`bench.compare()` expects every argument to be the return value of `bench` or `bench.from`.");
        const runnable = [];
        const fromEntries = [];
        for (const reg of registrations)if (isFromRegistration(reg)) fromEntries.push(reg);
        else runnable.push(reg);
        const taskMeta = /* @__PURE__ */ new Map();
        for (const reg of runnable)if (reg[kPerProject]) taskMeta.set(reg.name, {
            perProject: true
        });
        const fromResults = /* @__PURE__ */ new Map();
        const fromTasks = [];
        if (fromEntries.length > 0) {
            const resolved = await Promise.all(fromEntries.map(async (reg)=>{
                return {
                    reg,
                    data: await resolveFromSource(reg[kFromSource])
                };
            }));
            for (const { reg, data } of resolved){
                fromResults.set(reg.name, data);
                fromTasks.push(taskFromBaseline(reg.name, data));
            }
        }
        let results = /* @__PURE__ */ new Map();
        if (runnable.length > 0) results = await runGroup(runnable.map((reg)=>({
                name: reg.name,
                fn: reg.fn,
                fnOpts: reg.fnOpts
            })), benchOptions);
        await recordBenchmark(Array.from(results.values()), groupName(benchOptions), taskMeta, fromTasks);
        // write artifacts for every runnable registration that requested it. We
        // do this after recording so a write failure can't be confused with a
        // benchmark failure in the reporter output.
        await Promise.all(runnable.filter((reg)=>reg[kWriteResult] != null).map((reg)=>{
            const result = results.get(reg.name);
            return writeResultArtifact(reg[kWriteResult], result);
        }));
        return createCompareStorage(results, fromResults);
    };
    bench[kFinalize] = ()=>{
        if (pending.size === 0) return;
        const names = Array.from(pending, (reg)=>`"${reg.name}"`).join(", ");
        pending.clear();
        console.warn([
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].yellow(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold("Benchmark Warning")),
            `Test ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].bold(`"${test.fullTestName}"`)} registered benchmarks that never ran: ${names}.`,
            "",
            "Call `.run()` on the registration, or pass it to `bench.compare()`.",
            "See https://vitest.dev/guide/benchmarking#defining-a-benchmark"
        ].join("\n"));
    };
    return bench;
}
function formatModuleId(moduleId, root) {
    if (!root || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(moduleId)) return moduleId;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(root, moduleId);
}
function normalizeBenchArgs(a, b) {
    if (typeof a === "function") {
        if (b !== void 0) throw new TypeError("`bench()` does not accept options as the third argument. Pass options as the second argument instead: `bench(name, options, fn)`.");
        return {
            fn: a,
            fnOpts: void 0,
            writeResult: void 0,
            perProject: false
        };
    }
    if (typeof b !== "function") throw new TypeError("`bench()` expects a benchmark function. Call `bench(name, fn)` or `bench(name, options, fn)`.");
    // Strip vitest-specific fields only when present so we don't allocate a new
    // object — preserving referential identity matters: users inspect
    // `registration.fnOpts` and the provider sees the same object the caller
    // passed in.
    if (a.writeResult === void 0 && a.perProject === void 0) return {
        fn: b,
        fnOpts: a,
        writeResult: void 0,
        perProject: false
    };
    const { writeResult, perProject, ...fnOpts } = a;
    return {
        fn: b,
        fnOpts: Object.keys(fnOpts).length > 0 ? fnOpts : void 0,
        writeResult,
        perProject: perProject ?? false
    };
}
function validateBenchmarkProject(config) {
    if (!config.benchmark.enabled) throw new Error("Cannot use the `bench` test-context fixture within a regular test run. Benchmarks are inherently flaky, so Vitest runs them in a dedicated project based on the `benchmark.include` pattern (default `**/*.{bench,benchmark}.?(c|m)[jt]s?(x)`). Move this code to a file matched by `benchmark.include`, and make sure `bench` is destructured from the test context (`test('...', async ({ bench }) => { ... })`) — it is not a top-level export of `vitest`. See https://vitest.dev/guide/benchmarking#stability");
}
class TestRunner {
    config;
    snapshotClient = getSnapshotClient();
    workerState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])();
    moduleRunner;
    cancelRun = false;
    assertionsErrors = /* @__PURE__ */ new WeakMap();
    benchInstances = /* @__PURE__ */ new WeakMap();
    pool = this.workerState.ctx.pool;
    /**
	* @internal
	*/ _otel;
    viteEnvironment;
    viteModuleRunner;
    constructor(config){
        this.config = config;
        const environment = this.workerState.environment;
        this.viteEnvironment = environment.viteEnvironment || environment.name;
        this.viteModuleRunner = config.experimental.viteModuleRunner;
        // vm pools downgrade worker-scoped fixtures to file scope, so the hook has
        // nothing to tear down there; registering it anyway would keep the
        // listener, an in-context closure, alive for the lifetime of the worker
        if (this.pool !== "vmThreads" && this.pool !== "vmForks") this.onCleanupWorkerContext = (listener)=>this.workerState.onCleanup(listener);
    }
    importFile(filepath, source) {
        return this._otel.$(`vitest.module.import_${source === "setup" ? "setup" : "spec"}`, {
            attributes: {
                "code.file.path": filepath
            }
        }, ()=>{
            if (!this.viteModuleRunner) filepath = `${filepath}?vitest=${Date.now()}`;
            const options = this.viteModuleRunner ? {
                invalidate: true
            } : void 0;
            return this.moduleRunner.import(filepath, options);
        });
    }
    onCollectStart(file) {
        this.workerState.current = file;
    }
    onCleanupWorkerContext;
    onAfterRunFiles(_files) {
        this.snapshotClient.clear();
        this.workerState.current = void 0;
    }
    async onAfterRunSuite(suite) {
        if (this.config.logHeapUsage && typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] !== "undefined") suite.result.heap = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memoryUsage().heapUsed;
        if (suite.mode !== "skip" && "filepath" in suite) {
            // mark snapshots in skipped tests as not obsolete
            for (const test of (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTests"])(suite))if (test.mode === "skip") {
                const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNames"])(test).slice(1).join(" > ");
                this.snapshotClient.skipTest(suite.file.filepath, name);
            }
            this.snapshotClient.getSnapshotState(suite.file.filepath).getSnapshotFiles().forEach((file)=>this.workerState.dependencies?.add(file));
            const result = await this.snapshotClient.finish(suite.file.filepath);
            if (this.workerState.config.snapshotOptions.updateSnapshot === "none" && result.unchecked) {
                let message = `Obsolete snapshots found when no snapshot update is expected.\n`;
                for (const key of result.uncheckedKeys)message += `· ${key}\n`;
                suite.result.errors ??= [];
                suite.result.errors.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(new Error(message)));
                suite.result.state = "fail";
            }
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$rpc$2e$CNYWPa97$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])().snapshotSaved(result);
        }
        this.workerState.current = suite.suite || suite.file;
    }
    onAfterRunTask(test) {
        if (this.config.logHeapUsage && typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] !== "undefined") test.result.heap = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memoryUsage().heapUsed;
        this.workerState.current = test.suite || test.file;
    }
    cancel(_reason) {
        this.cancelRun = true;
    }
    injectValue(key) {
        // inject has a very limiting type controlled by ProvidedContext
        // some tests override it which causes the build to fail
        return inject(key);
    }
    async onBeforeRunTask(test) {
        if (this.cancelRun) test.mode = "skip";
        if (test.mode !== "run" && test.mode !== "queued") return;
        this.workerState.current = test;
    }
    async onBeforeRunSuite(suite) {
        if (this.cancelRun) suite.mode = "skip";
        // initialize snapshot state before running file suite
        if (suite.mode !== "skip" && "filepath" in suite) await this.snapshotClient.setup(suite.file.filepath, this.workerState.config.snapshotOptions);
        this.workerState.current = suite;
    }
    onBeforeTryTask(test, options) {
        if (this.config.experimental.traceTimeline && test.type === "test") startTraceAttempt(test, options);
        clearModuleMocks(this.config);
        this.snapshotClient.clearTest(test.file.filepath, test.id);
        const assertionState = {
            assertionCalls: 0,
            isExpectingAssertions: false,
            isExpectingAssertionsError: null,
            expectedAssertionsNumber: null,
            expectedAssertionsNumberErrorGen: null
        };
        setState({
            ...assertionState,
            currentTestName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTestName"])(test),
            snapshotState: this.snapshotClient.getSnapshotState(test.file.filepath)
        }, globalThis[GLOBAL_EXPECT]);
        if (test.type === "test" && test.context._local) setState(assertionState, test.context.expect);
    }
    async onAfterRetryTask(test, _options) {
        if (this.config.experimental.traceTimeline) await finishTraceAttempt(test);
    }
    onAfterTryTask(test) {
        this.benchInstances.get(test)?.[kFinalize]();
        const { assertionCalls, expectedAssertionsNumber, expectedAssertionsNumberErrorGen, isExpectingAssertions, isExpectingAssertionsError } = test.context._local ? test.context.expect.getState() : getState(globalThis[GLOBAL_EXPECT]);
        if (expectedAssertionsNumber !== null && assertionCalls !== expectedAssertionsNumber) throw expectedAssertionsNumberErrorGen();
        if (isExpectingAssertions === true && assertionCalls === 0) throw isExpectingAssertionsError;
        if (this.config.expect.requireAssertions && assertionCalls === 0) throw this.assertionsErrors.get(test);
    }
    extendTaskContext(context) {
        // create error during the test initialization so we have a nice stack trace
        if (this.config.expect.requireAssertions) this.assertionsErrors.set(context.task, /* @__PURE__ */ new Error("expected any number of assertion, but got none"));
        let _expect;
        Object.defineProperty(context, "expect", {
            get () {
                if (!_expect) _expect = createExpect(context.task);
                return _expect;
            }
        });
        Object.defineProperty(context, "_local", {
            get () {
                return _expect != null;
            }
        });
        let _bench;
        const runnerConfig = this.config;
        const benchInstances = this.benchInstances;
        const moduleRunner = this.moduleRunner;
        Object.defineProperty(context, "bench", {
            get () {
                if (!_bench) {
                    _bench = createBench(context.task, runnerConfig, moduleRunner);
                    benchInstances.set(context.task, _bench);
                }
                return _bench;
            }
        });
        return context;
    }
    getImportDurations() {
        const { limit } = this.config.experimental.importDurations;
        // skip sorting if limit is 0
        if (limit === 0) return {};
        // Sort by duration descending and keep top entries
        const sortedEntries = [
            ...this.workerState.moduleExecutionInfo?.entries() || []
        ].sort(([, a], [, b])=>b.duration - a.duration).slice(0, limit);
        const importDurations = {};
        for (const [filepath, { duration, selfTime, external, importer }] of sortedEntries)importDurations[(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"])(filepath)] = {
            selfTime,
            totalTime: duration,
            external,
            importer
        };
        return importDurations;
    }
    getModuleFetchDuration() {
        return this.workerState.durations.fetch;
    }
    trace = (name, attributes, cb)=>{
        const options = typeof attributes === "object" ? {
            attributes
        } : {};
        return this._otel.$(`vitest.test.runner.${name}`, options, cb || attributes);
    };
    __setTraces(traces) {
        this._otel = traces;
    }
    static createTaskCollector = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"];
    static getCurrentSuite = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"];
    static getCurrentTest = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"];
    static createChainable = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"];
    static getSuiteHooks = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["j"];
    static getTestFn = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"];
    static setSuiteHooks = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["j"];
    static setTestFn = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["k"];
    static matchesTags = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["m"];
    static createFileTask = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFileTask"];
}
function clearModuleMocks(config) {
    const { clearMocks, mockReset, restoreMocks, unstubEnvs, unstubGlobals } = config;
    if (restoreMocks) vi.restoreAllMocks();
    if (mockReset) vi.resetAllMocks();
    if (clearMocks) vi.clearAllMocks();
    if (unstubEnvs) vi.unstubAllEnvs();
    if (unstubGlobals) vi.unstubAllGlobals();
}
const assertType = function assertType() {};
var index = /*#__PURE__*/ Object.freeze({
    __proto__: null,
    EvaluatedModules: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$CAmut2NG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["V"],
    Snapshots: Snapshots,
    TestRunner: TestRunner,
    afterAll: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["l"],
    afterEach: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["n"],
    aroundAll: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["o"],
    aroundEach: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["q"],
    assert: assert,
    assertType: assertType,
    beforeAll: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"],
    beforeEach: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"],
    chai: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$chai$40$6$2e$3$2e$0$2f$node_modules$2f$chai$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__,
    createExpect: createExpect,
    describe: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["v"],
    expect: globalExpect,
    expectTypeOf: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$expect$2d$type$40$1$2e$4$2e$0$2f$node_modules$2f$expect$2d$type$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expectTypeOf"],
    inject: inject,
    it: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["w"],
    onTestFailed: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"],
    onTestFinished: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"],
    recordArtifact: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"],
    should: should,
    suite: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["z"],
    test: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["A"],
    vi: vi,
    vitest: vitest
});
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.D5jWOaqm.js [app-client] (ecmascript) <export g as expect>",((__turbopack_context__) => {


__turbopack_context__.s([
    "expect",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$D5jWOaqm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$D5jWOaqm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.D5jWOaqm.js [app-client] (ecmascript)");
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.Or9psEGe.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "a",
    ()=>commonjsGlobal,
    "c",
    ()=>createDOMElementFilter,
    "f",
    ()=>format,
    "g",
    ()=>getDefaultExportFromCjs,
    "p",
    ()=>plugins
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/tinyrainbow.Do8I1XRG.js [app-client] (ecmascript)");
;
function _mergeNamespaces(n, m) {
    m.forEach(function(e) {
        e && typeof e !== 'string' && !Array.isArray(e) && Object.keys(e).forEach(function(k) {
            if (k !== 'default' && !(k in n)) {
                var d = Object.getOwnPropertyDescriptor(e, k);
                Object.defineProperty(n, k, d.get ? d : {
                    enumerable: true,
                    get: function() {
                        return e[k];
                    }
                });
            }
        });
    });
    return Object.freeze(n);
}
function getKeysOfEnumerableProperties(object, compareKeys) {
    const rawKeys = Object.keys(object);
    const keys = compareKeys === null ? rawKeys : rawKeys.sort(compareKeys);
    if (Object.getOwnPropertySymbols) {
        for (const symbol of Object.getOwnPropertySymbols(object))if (Object.getOwnPropertyDescriptor(object, symbol).enumerable) keys.push(symbol);
    }
    return keys;
}
/**
* Return entries (for example, of a map)
* with spacing, indentation, and comma
* without surrounding punctuation (for example, braces)
*/ function printIteratorEntries(iterator, config, indentation, depth, refs, printer, separator = ": ", length) {
    let result = "";
    let width = 0;
    let current = iterator.next();
    if (!current.done) {
        result += config.spacingOuter;
        const indentationNext = indentation + config.indent;
        while(!current.done){
            result += indentationNext;
            if (width++ === config.maxWidth) {
                result += typeof length === "number" ? `…(${length - width + 1})` : "…";
                break;
            }
            const name = printer(current.value[0], config, indentationNext, depth, refs);
            const value = printer(current.value[1], config, indentationNext, depth, refs);
            result += name + separator + value;
            current = iterator.next();
            if (!current.done) result += `,${config.spacingInner}`;
            else if (!config.min) result += ",";
        }
        result += config.spacingOuter + indentation;
    }
    return result;
}
/**
* Return values (for example, of a set)
* with spacing, indentation, and comma
* without surrounding punctuation (braces or brackets)
*/ function printIteratorValues(iterator, config, indentation, depth, refs, printer, length) {
    let result = "";
    let width = 0;
    let current = iterator.next();
    if (!current.done) {
        result += config.spacingOuter;
        const indentationNext = indentation + config.indent;
        while(!current.done){
            result += indentationNext;
            if (width++ === config.maxWidth) {
                result += typeof length === "number" ? `…(${length - width + 1})` : "…";
                break;
            }
            result += printer(current.value, config, indentationNext, depth, refs);
            current = iterator.next();
            if (!current.done) result += `,${config.spacingInner}`;
            else if (!config.min) result += ",";
        }
        result += config.spacingOuter + indentation;
    }
    return result;
}
/**
* Return items (for example, of an array)
* with spacing, indentation, and comma
* without surrounding punctuation (for example, brackets)
*/ function printListItems(list, config, indentation, depth, refs, printer) {
    let result = "";
    list = list instanceof ArrayBuffer ? new DataView(list) : list;
    const isDataView = (l)=>l instanceof DataView;
    const length = isDataView(list) ? list.byteLength : list.length;
    if (length > 0) {
        result += config.spacingOuter;
        const indentationNext = indentation + config.indent;
        for(let i = 0; i < length; i++){
            result += indentationNext;
            if (i === config.maxWidth) {
                result += `…(${length - i})`;
                break;
            }
            if (isDataView(list) || i in list) result += printer(isDataView(list) ? list.getInt8(i) : list[i], config, indentationNext, depth, refs);
            if (i < length - 1) result += `,${config.spacingInner}`;
            else if (!config.min) result += ",";
        }
        result += config.spacingOuter + indentation;
    }
    return result;
}
/**
* Return properties of an object
* with spacing, indentation, and comma
* without surrounding punctuation (for example, braces)
*/ function printObjectProperties(val, config, indentation, depth, refs, printer, compareKeysOverride = config.compareKeys) {
    let result = "";
    const keys = getKeysOfEnumerableProperties(val, compareKeysOverride);
    if (keys.length > 0) {
        result += config.spacingOuter;
        const indentationNext = indentation + config.indent;
        for(let i = 0; i < keys.length; i++){
            result += indentationNext;
            if (i === config.maxWidth) {
                result += `…(${keys.length - i})`;
                break;
            }
            const key = keys[i];
            const name = !config.quoteKeys && isUnquotableKey(key) ? key : printer(key, config, indentationNext, depth, refs);
            const value = printer(val[key], config, indentationNext, depth, refs);
            result += `${name}: ${value}`;
            if (i < keys.length - 1) result += `,${config.spacingInner}`;
            else if (!config.min) result += ",";
        }
        result += config.spacingOuter + indentation;
    }
    return result;
}
// https://github.com/nodejs/node/blob/61102cdbb3d59155ad5bb4fc9419627a31e63f7a/lib/internal/util/inspect.js#L249
// /^[a-zA-Z_][a-zA-Z_0-9]*$/
const keyStrRegExp = /^[a-z_]\w*$/i;
function isUnquotableKey(key) {
    return typeof key === "string" && key !== "__proto__" && keyStrRegExp.test(key);
}
const asymmetricMatcher = typeof Symbol === "function" && Symbol.for ? Symbol.for("jest.asymmetricMatcher") : 1267621;
const SPACE$2 = " ";
const serialize$5 = (val, config, indentation, depth, refs, printer)=>{
    const stringedValue = val.toString();
    if (stringedValue === "ArrayContaining" || stringedValue === "ArrayNotContaining") {
        if (++depth > config.maxDepth) return `[${stringedValue}]`;
        return `${stringedValue + SPACE$2}[${printListItems(val.sample, config, indentation, depth, refs, printer)}]`;
    }
    if (stringedValue === "ObjectContaining" || stringedValue === "ObjectNotContaining") {
        if (++depth > config.maxDepth) return `[${stringedValue}]`;
        return `${stringedValue + SPACE$2}{${printObjectProperties(val.sample, config, indentation, depth, refs, printer)}}`;
    }
    if (stringedValue === "StringMatching" || stringedValue === "StringNotMatching") return stringedValue + SPACE$2 + printer(val.sample, config, indentation, depth, refs);
    if (stringedValue === "StringContaining" || stringedValue === "StringNotContaining") return stringedValue + SPACE$2 + printer(val.sample, config, indentation, depth, refs);
    if (typeof val.toAsymmetricMatcher !== "function") throw new TypeError(`Asymmetric matcher ${val.constructor.name} does not implement toAsymmetricMatcher()`);
    return val.toAsymmetricMatcher().replaceAll("\n", `\n${indentation}`);
};
const test$5 = (val)=>val && val.$$typeof === asymmetricMatcher;
const plugin$5 = {
    serialize: serialize$5,
    test: test$5
};
const SPACE$1 = " ";
const OBJECT_NAMES = /* @__PURE__ */ new Set([
    "DOMStringMap",
    "NamedNodeMap"
]);
const ARRAY_REGEXP = /^(?:HTML\w*Collection|NodeList)$/;
function testName(name) {
    return OBJECT_NAMES.has(name) || ARRAY_REGEXP.test(name);
}
const test$4 = (val)=>val && val.constructor && !!val.constructor.name && testName(val.constructor.name);
function isNamedNodeMap(collection) {
    return collection.constructor.name === "NamedNodeMap";
}
const serialize$4 = (collection, config, indentation, depth, refs, printer)=>{
    const name = collection.constructor.name;
    if (++depth > config.maxDepth) return `[${name}]`;
    return (config.min ? "" : name + SPACE$1) + (OBJECT_NAMES.has(name) ? `{${printObjectProperties(isNamedNodeMap(collection) ? [
        ...collection
    ].reduce((props, attribute)=>{
        props[attribute.name] = attribute.value;
        return props;
    }, {}) : {
        ...collection
    }, config, indentation, depth, refs, printer)}}` : `[${printListItems([
        ...collection
    ], config, indentation, depth, refs, printer)}]`);
};
const plugin$4 = {
    serialize: serialize$4,
    test: test$4
};
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/ function escapeHTML(str) {
    return str.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
// Return empty string if keys is empty.
function printProps(keys, props, config, indentation, depth, refs, printer) {
    const indentationNext = indentation + config.indent;
    const colors = config.colors;
    return keys.map((key)=>{
        const value = props[key];
        // hidden injected value that should not be printed
        if (typeof value === "string" && value[0] === "_" && value.startsWith("__vitest_") && /__vitest_\d+__/.test(value)) return "";
        let printed = printer(value, config, indentationNext, depth, refs);
        if (typeof value !== "string") {
            if (printed.includes("\n")) printed = config.spacingOuter + indentationNext + printed + config.spacingOuter + indentation;
            printed = `{${printed}}`;
        }
        return `${config.spacingInner + indentation + colors.prop.open + key + colors.prop.close}=${colors.value.open}${printed}${colors.value.close}`;
    }).join("");
}
// Return empty string if children is empty.
function printChildren(children, config, indentation, depth, refs, printer) {
    return children.map((child)=>config.spacingOuter + indentation + (typeof child === "string" ? printText(child, config) : printer(child, config, indentation, depth, refs))).join("");
}
function printShadowRoot(children, config, indentation, depth, refs, printer) {
    if (config.printShadowRoot === false) return "";
    return [
        `${config.spacingOuter + indentation}#shadow-root`,
        printChildren(children, config, indentation + config.indent, depth, refs, printer)
    ].join("");
}
function printText(text, config) {
    const contentColor = config.colors.content;
    return contentColor.open + escapeHTML(text) + contentColor.close;
}
function printComment(comment, config) {
    const commentColor = config.colors.comment;
    return `${commentColor.open}<!--${escapeHTML(comment)}-->${commentColor.close}`;
}
// Separate the functions to format props, children, and element,
// so a plugin could override a particular function, if needed.
// Too bad, so sad: the traditional (but unnecessary) space
// in a self-closing tagColor requires a second test of printedProps.
function printElement(type, printedProps, printedChildren, config, indentation) {
    const tagColor = config.colors.tag;
    return `${tagColor.open}<${type}${printedProps && tagColor.close + printedProps + config.spacingOuter + indentation + tagColor.open}${printedChildren ? `>${tagColor.close}${printedChildren}${config.spacingOuter}${indentation}${tagColor.open}</${type}` : `${printedProps && !config.min ? "" : " "}/`}>${tagColor.close}`;
}
function printElementAsLeaf(type, config) {
    const tagColor = config.colors.tag;
    return `${tagColor.open}<${type}${tagColor.close} …${tagColor.open} />${tagColor.close}`;
}
const ELEMENT_NODE = 1;
const TEXT_NODE = 3;
const COMMENT_NODE = 8;
const FRAGMENT_NODE = 11;
const ELEMENT_REGEXP = /^(?:(?:HTML|SVG)\w*)?Element$/;
function testHasAttribute(val) {
    try {
        return typeof val.hasAttribute === "function" && val.hasAttribute("is");
    } catch  {
        return false;
    }
}
function testNode(val) {
    const constructorName = val.constructor.name;
    const { nodeType, tagName } = val;
    const isCustomElement = typeof tagName === "string" && tagName.includes("-") || testHasAttribute(val);
    return nodeType === ELEMENT_NODE && (ELEMENT_REGEXP.test(constructorName) || isCustomElement) || nodeType === TEXT_NODE && constructorName === "Text" || nodeType === COMMENT_NODE && constructorName === "Comment" || nodeType === FRAGMENT_NODE && constructorName === "DocumentFragment";
}
const test$3 = (val)=>val?.constructor?.name && testNode(val);
function nodeIsText(node) {
    return node.nodeType === TEXT_NODE;
}
function nodeIsComment(node) {
    return node.nodeType === COMMENT_NODE;
}
function nodeIsFragment(node) {
    return node.nodeType === FRAGMENT_NODE;
}
function filterChildren(children, filterNode) {
    // Filter out text nodes that only contain whitespace to prevent empty lines
    // This is done regardless of whether a filterNode is provided
    let filtered = children.filter((node)=>{
        // Filter out text nodes that are only whitespace
        if (node.nodeType === TEXT_NODE) // Keep text nodes that have non-whitespace content
        return (node.data || "").trim().length > 0;
        return true;
    });
    // Apply additional user-provided filter if specified
    if (filterNode) filtered = filtered.filter(filterNode);
    return filtered;
}
function serializeDOM(node, config, indentation, depth, refs, printer, filterNode) {
    if (nodeIsText(node)) return printText(node.data, config);
    if (nodeIsComment(node)) return printComment(node.data, config);
    const type = nodeIsFragment(node) ? "DocumentFragment" : node.tagName.toLowerCase();
    if (++depth > config.maxDepth) return printElementAsLeaf(type, config);
    const children = Array.prototype.slice.call(node.childNodes || node.children);
    const shadowChildren = nodeIsFragment(node) || !node.shadowRoot ? [] : Array.prototype.slice.call(node.shadowRoot.children);
    const resolvedChildren = filterNode ? filterChildren(children, filterNode) : children;
    const resolvedShadowChildren = filterNode ? filterChildren(shadowChildren, filterNode) : shadowChildren;
    return printElement(type, printProps(nodeIsFragment(node) ? [] : Array.from(node.attributes, (attr)=>attr.name).sort(), nodeIsFragment(node) ? {} : [
        ...node.attributes
    ].reduce((props, attribute)=>{
        props[attribute.name] = attribute.value;
        return props;
    }, {}), config, indentation + config.indent, depth, refs, printer), (resolvedShadowChildren.length > 0 ? printShadowRoot(resolvedShadowChildren, config, indentation + config.indent, depth, refs, printer) : "") + printChildren(resolvedChildren, config, indentation + config.indent, depth, refs, printer), config, indentation);
}
const serialize$3 = (node, config, indentation, depth, refs, printer)=>serializeDOM(node, config, indentation, depth, refs, printer);
function createDOMElementFilter(filterNode) {
    return {
        test: test$3,
        serialize: (node, config, indentation, depth, refs, printer)=>serializeDOM(node, config, indentation, depth, refs, printer, filterNode)
    };
}
const plugin$3 = {
    serialize: serialize$3,
    test: test$3
};
// SENTINEL constants are from https://github.com/immutable-js/immutable-js
const IS_ITERABLE_SENTINEL = "@@__IMMUTABLE_ITERABLE__@@";
const IS_LIST_SENTINEL = "@@__IMMUTABLE_LIST__@@";
const IS_KEYED_SENTINEL = "@@__IMMUTABLE_KEYED__@@";
const IS_MAP_SENTINEL = "@@__IMMUTABLE_MAP__@@";
const IS_ORDERED_SENTINEL = "@@__IMMUTABLE_ORDERED__@@";
const IS_RECORD_SENTINEL = "@@__IMMUTABLE_RECORD__@@";
const IS_SEQ_SENTINEL = "@@__IMMUTABLE_SEQ__@@";
const IS_SET_SENTINEL = "@@__IMMUTABLE_SET__@@";
const IS_STACK_SENTINEL = "@@__IMMUTABLE_STACK__@@";
const getImmutableName = (name)=>`Immutable.${name}`;
const printAsLeaf = (name)=>`[${name}]`;
const SPACE = " ";
const LAZY = "…";
function printImmutableEntries(val, config, indentation, depth, refs, printer, type) {
    return ++depth > config.maxDepth ? printAsLeaf(getImmutableName(type)) : `${getImmutableName(type) + SPACE}{${printIteratorEntries(val.entries(), config, indentation, depth, refs, printer)}}`;
}
// Record has an entries method because it is a collection in immutable v3.
// Return an iterator for Immutable Record from version v3 or v4.
function getRecordEntries(val) {
    let i = 0;
    return {
        next () {
            if (i < val._keys.length) {
                const key = val._keys[i++];
                return {
                    done: false,
                    value: [
                        key,
                        val.get(key)
                    ]
                };
            }
            return {
                done: true,
                value: void 0
            };
        }
    };
}
function printImmutableRecord(val, config, indentation, depth, refs, printer) {
    // _name property is defined only for an Immutable Record instance
    // which was constructed with a second optional descriptive name arg
    const name = getImmutableName(val._name || "Record");
    return ++depth > config.maxDepth ? printAsLeaf(name) : `${name + SPACE}{${printIteratorEntries(getRecordEntries(val), config, indentation, depth, refs, printer)}}`;
}
function printImmutableSeq(val, config, indentation, depth, refs, printer) {
    const name = getImmutableName("Seq");
    if (++depth > config.maxDepth) return printAsLeaf(name);
    if (val[IS_KEYED_SENTINEL]) return `${name + SPACE}{${// from Immutable collection of entries or from ECMAScript object
    val._iter || val._object ? printIteratorEntries(val.entries(), config, indentation, depth, refs, printer) : LAZY}}`;
    return `${name + SPACE}[${val._iter || val._array || val._collection || val._iterable ? printIteratorValues(val.values(), config, indentation, depth, refs, printer) : LAZY}]`;
}
function printImmutableValues(val, config, indentation, depth, refs, printer, type) {
    return ++depth > config.maxDepth ? printAsLeaf(getImmutableName(type)) : `${getImmutableName(type) + SPACE}[${printIteratorValues(val.values(), config, indentation, depth, refs, printer)}]`;
}
const serialize$2 = (val, config, indentation, depth, refs, printer)=>{
    if (val[IS_MAP_SENTINEL]) return printImmutableEntries(val, config, indentation, depth, refs, printer, val[IS_ORDERED_SENTINEL] ? "OrderedMap" : "Map");
    if (val[IS_LIST_SENTINEL]) return printImmutableValues(val, config, indentation, depth, refs, printer, "List");
    if (val[IS_SET_SENTINEL]) return printImmutableValues(val, config, indentation, depth, refs, printer, val[IS_ORDERED_SENTINEL] ? "OrderedSet" : "Set");
    if (val[IS_STACK_SENTINEL]) return printImmutableValues(val, config, indentation, depth, refs, printer, "Stack");
    if (val[IS_SEQ_SENTINEL]) return printImmutableSeq(val, config, indentation, depth, refs, printer);
    // For compatibility with immutable v3 and v4, let record be the default.
    return printImmutableRecord(val, config, indentation, depth, refs, printer);
};
// Explicitly comparing sentinel properties to true avoids false positive
// when mock identity-obj-proxy returns the key as the value for any key.
const test$2 = (val)=>val && (val[IS_ITERABLE_SENTINEL] === true || val[IS_RECORD_SENTINEL] === true);
const plugin$2 = {
    serialize: serialize$2,
    test: test$2
};
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : ("TURBOPACK compile-time truthy", 1) ? /*TURBOPACK member replacement*/ __turbopack_context__.g : "TURBOPACK unreachable";
function getDefaultExportFromCjs(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
var reactIs$1 = {
    exports: {}
};
var reactIs_production = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var hasRequiredReactIs_production;
function requireReactIs_production() {
    if (hasRequiredReactIs_production) return reactIs_production;
    hasRequiredReactIs_production = 1;
    var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
    function typeOf(object) {
        if ("object" === typeof object && null !== object) {
            var $$typeof = object.$$typeof;
            switch($$typeof){
                case REACT_ELEMENT_TYPE:
                    switch(object = object.type, object){
                        case REACT_FRAGMENT_TYPE:
                        case REACT_PROFILER_TYPE:
                        case REACT_STRICT_MODE_TYPE:
                        case REACT_SUSPENSE_TYPE:
                        case REACT_SUSPENSE_LIST_TYPE:
                        case REACT_VIEW_TRANSITION_TYPE:
                            return object;
                        default:
                            switch(object = object && object.$$typeof, object){
                                case REACT_CONTEXT_TYPE:
                                case REACT_FORWARD_REF_TYPE:
                                case REACT_LAZY_TYPE:
                                case REACT_MEMO_TYPE:
                                    return object;
                                case REACT_CONSUMER_TYPE:
                                    return object;
                                default:
                                    return $$typeof;
                            }
                    }
                case REACT_PORTAL_TYPE:
                    return $$typeof;
            }
        }
    }
    reactIs_production.ContextConsumer = REACT_CONSUMER_TYPE;
    reactIs_production.ContextProvider = REACT_CONTEXT_TYPE;
    reactIs_production.Element = REACT_ELEMENT_TYPE;
    reactIs_production.ForwardRef = REACT_FORWARD_REF_TYPE;
    reactIs_production.Fragment = REACT_FRAGMENT_TYPE;
    reactIs_production.Lazy = REACT_LAZY_TYPE;
    reactIs_production.Memo = REACT_MEMO_TYPE;
    reactIs_production.Portal = REACT_PORTAL_TYPE;
    reactIs_production.Profiler = REACT_PROFILER_TYPE;
    reactIs_production.StrictMode = REACT_STRICT_MODE_TYPE;
    reactIs_production.Suspense = REACT_SUSPENSE_TYPE;
    reactIs_production.SuspenseList = REACT_SUSPENSE_LIST_TYPE;
    reactIs_production.isContextConsumer = function(object) {
        return typeOf(object) === REACT_CONSUMER_TYPE;
    };
    reactIs_production.isContextProvider = function(object) {
        return typeOf(object) === REACT_CONTEXT_TYPE;
    };
    reactIs_production.isElement = function(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    };
    reactIs_production.isForwardRef = function(object) {
        return typeOf(object) === REACT_FORWARD_REF_TYPE;
    };
    reactIs_production.isFragment = function(object) {
        return typeOf(object) === REACT_FRAGMENT_TYPE;
    };
    reactIs_production.isLazy = function(object) {
        return typeOf(object) === REACT_LAZY_TYPE;
    };
    reactIs_production.isMemo = function(object) {
        return typeOf(object) === REACT_MEMO_TYPE;
    };
    reactIs_production.isPortal = function(object) {
        return typeOf(object) === REACT_PORTAL_TYPE;
    };
    reactIs_production.isProfiler = function(object) {
        return typeOf(object) === REACT_PROFILER_TYPE;
    };
    reactIs_production.isStrictMode = function(object) {
        return typeOf(object) === REACT_STRICT_MODE_TYPE;
    };
    reactIs_production.isSuspense = function(object) {
        return typeOf(object) === REACT_SUSPENSE_TYPE;
    };
    reactIs_production.isSuspenseList = function(object) {
        return typeOf(object) === REACT_SUSPENSE_LIST_TYPE;
    };
    reactIs_production.isValidElementType = function(type) {
        return "string" === typeof type || "function" === typeof type || type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || type === REACT_VIEW_TRANSITION_TYPE || "object" === typeof type && null !== type && (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_CONSUMER_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || type.$$typeof === REACT_CLIENT_REFERENCE || void 0 !== type.getModuleId) ? true : false;
    };
    reactIs_production.typeOf = typeOf;
    return reactIs_production;
}
var reactIs_development$1 = {};
/**
 * @license React
 * react-is.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var hasRequiredReactIs_development$1;
function requireReactIs_development$1() {
    if (hasRequiredReactIs_development$1) return reactIs_development$1;
    hasRequiredReactIs_development$1 = 1;
    "production" !== ("TURBOPACK compile-time value", "development") && function() {
        function typeOf(object) {
            if ("object" === typeof object && null !== object) {
                var $$typeof = object.$$typeof;
                switch($$typeof){
                    case REACT_ELEMENT_TYPE:
                        switch(object = object.type, object){
                            case REACT_FRAGMENT_TYPE:
                            case REACT_PROFILER_TYPE:
                            case REACT_STRICT_MODE_TYPE:
                            case REACT_SUSPENSE_TYPE:
                            case REACT_SUSPENSE_LIST_TYPE:
                            case REACT_VIEW_TRANSITION_TYPE:
                                return object;
                            default:
                                switch(object = object && object.$$typeof, object){
                                    case REACT_CONTEXT_TYPE:
                                    case REACT_FORWARD_REF_TYPE:
                                    case REACT_LAZY_TYPE:
                                    case REACT_MEMO_TYPE:
                                        return object;
                                    case REACT_CONSUMER_TYPE:
                                        return object;
                                    default:
                                        return $$typeof;
                                }
                        }
                    case REACT_PORTAL_TYPE:
                        return $$typeof;
                }
            }
        }
        var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
        reactIs_development$1.ContextConsumer = REACT_CONSUMER_TYPE;
        reactIs_development$1.ContextProvider = REACT_CONTEXT_TYPE;
        reactIs_development$1.Element = REACT_ELEMENT_TYPE;
        reactIs_development$1.ForwardRef = REACT_FORWARD_REF_TYPE;
        reactIs_development$1.Fragment = REACT_FRAGMENT_TYPE;
        reactIs_development$1.Lazy = REACT_LAZY_TYPE;
        reactIs_development$1.Memo = REACT_MEMO_TYPE;
        reactIs_development$1.Portal = REACT_PORTAL_TYPE;
        reactIs_development$1.Profiler = REACT_PROFILER_TYPE;
        reactIs_development$1.StrictMode = REACT_STRICT_MODE_TYPE;
        reactIs_development$1.Suspense = REACT_SUSPENSE_TYPE;
        reactIs_development$1.SuspenseList = REACT_SUSPENSE_LIST_TYPE;
        reactIs_development$1.isContextConsumer = function(object) {
            return typeOf(object) === REACT_CONSUMER_TYPE;
        };
        reactIs_development$1.isContextProvider = function(object) {
            return typeOf(object) === REACT_CONTEXT_TYPE;
        };
        reactIs_development$1.isElement = function(object) {
            return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
        };
        reactIs_development$1.isForwardRef = function(object) {
            return typeOf(object) === REACT_FORWARD_REF_TYPE;
        };
        reactIs_development$1.isFragment = function(object) {
            return typeOf(object) === REACT_FRAGMENT_TYPE;
        };
        reactIs_development$1.isLazy = function(object) {
            return typeOf(object) === REACT_LAZY_TYPE;
        };
        reactIs_development$1.isMemo = function(object) {
            return typeOf(object) === REACT_MEMO_TYPE;
        };
        reactIs_development$1.isPortal = function(object) {
            return typeOf(object) === REACT_PORTAL_TYPE;
        };
        reactIs_development$1.isProfiler = function(object) {
            return typeOf(object) === REACT_PROFILER_TYPE;
        };
        reactIs_development$1.isStrictMode = function(object) {
            return typeOf(object) === REACT_STRICT_MODE_TYPE;
        };
        reactIs_development$1.isSuspense = function(object) {
            return typeOf(object) === REACT_SUSPENSE_TYPE;
        };
        reactIs_development$1.isSuspenseList = function(object) {
            return typeOf(object) === REACT_SUSPENSE_LIST_TYPE;
        };
        reactIs_development$1.isValidElementType = function(type) {
            return "string" === typeof type || "function" === typeof type || type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || type === REACT_VIEW_TRANSITION_TYPE || "object" === typeof type && null !== type && (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_CONSUMER_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || type.$$typeof === REACT_CLIENT_REFERENCE || void 0 !== type.getModuleId) ? true : false;
        };
        reactIs_development$1.typeOf = typeOf;
    }();
    return reactIs_development$1;
}
var hasRequiredReactIs$1;
function requireReactIs$1() {
    if (hasRequiredReactIs$1) return reactIs$1.exports;
    hasRequiredReactIs$1 = 1;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        reactIs$1.exports = requireReactIs_development$1();
    }
    return reactIs$1.exports;
}
var reactIsExports$1 = requireReactIs$1();
var index$1 = /*@__PURE__*/ getDefaultExportFromCjs(reactIsExports$1);
var ReactIs19 = /*#__PURE__*/ _mergeNamespaces({
    __proto__: null,
    default: index$1
}, [
    reactIsExports$1
]);
var reactIs = {
    exports: {}
};
var reactIs_production_min = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var hasRequiredReactIs_production_min;
function requireReactIs_production_min() {
    if (hasRequiredReactIs_production_min) return reactIs_production_min;
    hasRequiredReactIs_production_min = 1;
    var b = Symbol.for("react.element"), c = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), e = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), g = Symbol.for("react.provider"), h = Symbol.for("react.context"), k = Symbol.for("react.server_context"), l = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), n = Symbol.for("react.suspense_list"), p = Symbol.for("react.memo"), q = Symbol.for("react.lazy"), t = Symbol.for("react.offscreen"), u;
    u = Symbol.for("react.module.reference");
    function v(a) {
        if ("object" === typeof a && null !== a) {
            var r = a.$$typeof;
            switch(r){
                case b:
                    switch(a = a.type, a){
                        case d:
                        case f:
                        case e:
                        case m:
                        case n:
                            return a;
                        default:
                            switch(a = a && a.$$typeof, a){
                                case k:
                                case h:
                                case l:
                                case q:
                                case p:
                                case g:
                                    return a;
                                default:
                                    return r;
                            }
                    }
                case c:
                    return r;
            }
        }
    }
    reactIs_production_min.ContextConsumer = h;
    reactIs_production_min.ContextProvider = g;
    reactIs_production_min.Element = b;
    reactIs_production_min.ForwardRef = l;
    reactIs_production_min.Fragment = d;
    reactIs_production_min.Lazy = q;
    reactIs_production_min.Memo = p;
    reactIs_production_min.Portal = c;
    reactIs_production_min.Profiler = f;
    reactIs_production_min.StrictMode = e;
    reactIs_production_min.Suspense = m;
    reactIs_production_min.SuspenseList = n;
    reactIs_production_min.isAsyncMode = function() {
        return false;
    };
    reactIs_production_min.isConcurrentMode = function() {
        return false;
    };
    reactIs_production_min.isContextConsumer = function(a) {
        return v(a) === h;
    };
    reactIs_production_min.isContextProvider = function(a) {
        return v(a) === g;
    };
    reactIs_production_min.isElement = function(a) {
        return "object" === typeof a && null !== a && a.$$typeof === b;
    };
    reactIs_production_min.isForwardRef = function(a) {
        return v(a) === l;
    };
    reactIs_production_min.isFragment = function(a) {
        return v(a) === d;
    };
    reactIs_production_min.isLazy = function(a) {
        return v(a) === q;
    };
    reactIs_production_min.isMemo = function(a) {
        return v(a) === p;
    };
    reactIs_production_min.isPortal = function(a) {
        return v(a) === c;
    };
    reactIs_production_min.isProfiler = function(a) {
        return v(a) === f;
    };
    reactIs_production_min.isStrictMode = function(a) {
        return v(a) === e;
    };
    reactIs_production_min.isSuspense = function(a) {
        return v(a) === m;
    };
    reactIs_production_min.isSuspenseList = function(a) {
        return v(a) === n;
    };
    reactIs_production_min.isValidElementType = function(a) {
        return "string" === typeof a || "function" === typeof a || a === d || a === f || a === e || a === m || a === n || a === t || "object" === typeof a && null !== a && (a.$$typeof === q || a.$$typeof === p || a.$$typeof === g || a.$$typeof === h || a.$$typeof === l || a.$$typeof === u || void 0 !== a.getModuleId) ? true : false;
    };
    reactIs_production_min.typeOf = v;
    return reactIs_production_min;
}
var reactIs_development = {};
/**
 * @license React
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var hasRequiredReactIs_development;
function requireReactIs_development() {
    if (hasRequiredReactIs_development) return reactIs_development;
    hasRequiredReactIs_development = 1;
    if ("TURBOPACK compile-time truthy", 1) {
        (function() {
            // ATTENTION
            // When adding new symbols to this file,
            // Please consider also adding to 'react-devtools-shared/src/backend/ReactSymbols'
            // The Symbol used to tag the ReactElement-like types.
            var REACT_ELEMENT_TYPE = Symbol.for('react.element');
            var REACT_PORTAL_TYPE = Symbol.for('react.portal');
            var REACT_FRAGMENT_TYPE = Symbol.for('react.fragment');
            var REACT_STRICT_MODE_TYPE = Symbol.for('react.strict_mode');
            var REACT_PROFILER_TYPE = Symbol.for('react.profiler');
            var REACT_PROVIDER_TYPE = Symbol.for('react.provider');
            var REACT_CONTEXT_TYPE = Symbol.for('react.context');
            var REACT_SERVER_CONTEXT_TYPE = Symbol.for('react.server_context');
            var REACT_FORWARD_REF_TYPE = Symbol.for('react.forward_ref');
            var REACT_SUSPENSE_TYPE = Symbol.for('react.suspense');
            var REACT_SUSPENSE_LIST_TYPE = Symbol.for('react.suspense_list');
            var REACT_MEMO_TYPE = Symbol.for('react.memo');
            var REACT_LAZY_TYPE = Symbol.for('react.lazy');
            var REACT_OFFSCREEN_TYPE = Symbol.for('react.offscreen');
            // -----------------------------------------------------------------------------
            var enableScopeAPI = false; // Experimental Create Event Handle API.
            var enableCacheElement = false;
            var enableTransitionTracing = false; // No known bugs, but needs performance testing
            var enableLegacyHidden = false; // Enables unstable_avoidThisFallback feature in Fiber
            // stuff. Intended to enable React core members to more easily debug scheduling
            // issues in DEV builds.
            var enableDebugTracing = false; // Track which Fiber(s) schedule render work.
            var REACT_MODULE_REFERENCE;
            {
                REACT_MODULE_REFERENCE = Symbol.for('react.module.reference');
            }
            function isValidElementType(type) {
                if (typeof type === 'string' || typeof type === 'function') {
                    return true;
                } // Note: typeof might be other than 'symbol' or 'number' (e.g. if it's a polyfill).
                if (type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || enableDebugTracing || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || enableLegacyHidden || type === REACT_OFFSCREEN_TYPE || enableScopeAPI || enableCacheElement || enableTransitionTracing) {
                    return true;
                }
                if (typeof type === 'object' && type !== null) {
                    if (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || // This needs to include all possible module reference object
                    // types supported by any Flight configuration anywhere since
                    // we don't know which Flight build this will end up being used
                    // with.
                    type.$$typeof === REACT_MODULE_REFERENCE || type.getModuleId !== undefined) {
                        return true;
                    }
                }
                return false;
            }
            function typeOf(object) {
                if (typeof object === 'object' && object !== null) {
                    var $$typeof = object.$$typeof;
                    switch($$typeof){
                        case REACT_ELEMENT_TYPE:
                            var type = object.type;
                            switch(type){
                                case REACT_FRAGMENT_TYPE:
                                case REACT_PROFILER_TYPE:
                                case REACT_STRICT_MODE_TYPE:
                                case REACT_SUSPENSE_TYPE:
                                case REACT_SUSPENSE_LIST_TYPE:
                                    return type;
                                default:
                                    var $$typeofType = type && type.$$typeof;
                                    switch($$typeofType){
                                        case REACT_SERVER_CONTEXT_TYPE:
                                        case REACT_CONTEXT_TYPE:
                                        case REACT_FORWARD_REF_TYPE:
                                        case REACT_LAZY_TYPE:
                                        case REACT_MEMO_TYPE:
                                        case REACT_PROVIDER_TYPE:
                                            return $$typeofType;
                                        default:
                                            return $$typeof;
                                    }
                            }
                        case REACT_PORTAL_TYPE:
                            return $$typeof;
                    }
                }
                return undefined;
            }
            var ContextConsumer = REACT_CONTEXT_TYPE;
            var ContextProvider = REACT_PROVIDER_TYPE;
            var Element = REACT_ELEMENT_TYPE;
            var ForwardRef = REACT_FORWARD_REF_TYPE;
            var Fragment = REACT_FRAGMENT_TYPE;
            var Lazy = REACT_LAZY_TYPE;
            var Memo = REACT_MEMO_TYPE;
            var Portal = REACT_PORTAL_TYPE;
            var Profiler = REACT_PROFILER_TYPE;
            var StrictMode = REACT_STRICT_MODE_TYPE;
            var Suspense = REACT_SUSPENSE_TYPE;
            var SuspenseList = REACT_SUSPENSE_LIST_TYPE;
            var hasWarnedAboutDeprecatedIsAsyncMode = false;
            var hasWarnedAboutDeprecatedIsConcurrentMode = false; // AsyncMode should be deprecated
            function isAsyncMode(object) {
                {
                    if (!hasWarnedAboutDeprecatedIsAsyncMode) {
                        hasWarnedAboutDeprecatedIsAsyncMode = true; // Using console['warn'] to evade Babel and ESLint
                        console['warn']('The ReactIs.isAsyncMode() alias has been deprecated, ' + 'and will be removed in React 18+.');
                    }
                }
                return false;
            }
            function isConcurrentMode(object) {
                {
                    if (!hasWarnedAboutDeprecatedIsConcurrentMode) {
                        hasWarnedAboutDeprecatedIsConcurrentMode = true; // Using console['warn'] to evade Babel and ESLint
                        console['warn']('The ReactIs.isConcurrentMode() alias has been deprecated, ' + 'and will be removed in React 18+.');
                    }
                }
                return false;
            }
            function isContextConsumer(object) {
                return typeOf(object) === REACT_CONTEXT_TYPE;
            }
            function isContextProvider(object) {
                return typeOf(object) === REACT_PROVIDER_TYPE;
            }
            function isElement(object) {
                return typeof object === 'object' && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
            }
            function isForwardRef(object) {
                return typeOf(object) === REACT_FORWARD_REF_TYPE;
            }
            function isFragment(object) {
                return typeOf(object) === REACT_FRAGMENT_TYPE;
            }
            function isLazy(object) {
                return typeOf(object) === REACT_LAZY_TYPE;
            }
            function isMemo(object) {
                return typeOf(object) === REACT_MEMO_TYPE;
            }
            function isPortal(object) {
                return typeOf(object) === REACT_PORTAL_TYPE;
            }
            function isProfiler(object) {
                return typeOf(object) === REACT_PROFILER_TYPE;
            }
            function isStrictMode(object) {
                return typeOf(object) === REACT_STRICT_MODE_TYPE;
            }
            function isSuspense(object) {
                return typeOf(object) === REACT_SUSPENSE_TYPE;
            }
            function isSuspenseList(object) {
                return typeOf(object) === REACT_SUSPENSE_LIST_TYPE;
            }
            reactIs_development.ContextConsumer = ContextConsumer;
            reactIs_development.ContextProvider = ContextProvider;
            reactIs_development.Element = Element;
            reactIs_development.ForwardRef = ForwardRef;
            reactIs_development.Fragment = Fragment;
            reactIs_development.Lazy = Lazy;
            reactIs_development.Memo = Memo;
            reactIs_development.Portal = Portal;
            reactIs_development.Profiler = Profiler;
            reactIs_development.StrictMode = StrictMode;
            reactIs_development.Suspense = Suspense;
            reactIs_development.SuspenseList = SuspenseList;
            reactIs_development.isAsyncMode = isAsyncMode;
            reactIs_development.isConcurrentMode = isConcurrentMode;
            reactIs_development.isContextConsumer = isContextConsumer;
            reactIs_development.isContextProvider = isContextProvider;
            reactIs_development.isElement = isElement;
            reactIs_development.isForwardRef = isForwardRef;
            reactIs_development.isFragment = isFragment;
            reactIs_development.isLazy = isLazy;
            reactIs_development.isMemo = isMemo;
            reactIs_development.isPortal = isPortal;
            reactIs_development.isProfiler = isProfiler;
            reactIs_development.isStrictMode = isStrictMode;
            reactIs_development.isSuspense = isSuspense;
            reactIs_development.isSuspenseList = isSuspenseList;
            reactIs_development.isValidElementType = isValidElementType;
            reactIs_development.typeOf = typeOf;
        })();
    }
    return reactIs_development;
}
var hasRequiredReactIs;
function requireReactIs() {
    if (hasRequiredReactIs) return reactIs.exports;
    hasRequiredReactIs = 1;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        reactIs.exports = requireReactIs_development();
    }
    return reactIs.exports;
}
var reactIsExports = requireReactIs();
var index = /*@__PURE__*/ getDefaultExportFromCjs(reactIsExports);
var ReactIs18 = /*#__PURE__*/ _mergeNamespaces({
    __proto__: null,
    default: index
}, [
    reactIsExports
]);
const ReactIs = Object.fromEntries([
    "isAsyncMode",
    "isConcurrentMode",
    "isContextConsumer",
    "isContextProvider",
    "isElement",
    "isForwardRef",
    "isFragment",
    "isLazy",
    "isMemo",
    "isPortal",
    "isProfiler",
    "isStrictMode",
    "isSuspense",
    "isSuspenseList",
    "isValidElementType"
].map((m)=>[
        m,
        (v)=>ReactIs18[m](v) || ReactIs19[m](v)
    ]));
// Given element.props.children, or subtree during recursive traversal,
// return flattened array of children.
function getChildren(arg, children = []) {
    if (Array.isArray(arg)) for (const item of arg)getChildren(item, children);
    else if (arg != null && arg !== false && arg !== "") children.push(arg);
    return children;
}
function getType(element) {
    const type = element.type;
    if (typeof type === "string") return type;
    if (typeof type === "function") return type.displayName || type.name || "Unknown";
    if (ReactIs.isFragment(element)) return "React.Fragment";
    if (ReactIs.isSuspense(element)) return "React.Suspense";
    if (typeof type === "object" && type !== null) {
        if (ReactIs.isContextProvider(element)) return "Context.Provider";
        if (ReactIs.isContextConsumer(element)) return "Context.Consumer";
        if (ReactIs.isForwardRef(element)) {
            if (type.displayName) return type.displayName;
            const functionName = type.render.displayName || type.render.name || "";
            return functionName === "" ? "ForwardRef" : `ForwardRef(${functionName})`;
        }
        if (ReactIs.isMemo(element)) {
            const functionName = type.displayName || type.type.displayName || type.type.name || "";
            return functionName === "" ? "Memo" : `Memo(${functionName})`;
        }
    }
    return "UNDEFINED";
}
function getPropKeys$1(element) {
    const { props } = element;
    return Object.keys(props).filter((key)=>key !== "children" && props[key] !== void 0).sort();
}
const serialize$1 = (element, config, indentation, depth, refs, printer)=>++depth > config.maxDepth ? printElementAsLeaf(getType(element), config) : printElement(getType(element), printProps(getPropKeys$1(element), element.props, config, indentation + config.indent, depth, refs, printer), printChildren(getChildren(element.props.children), config, indentation + config.indent, depth, refs, printer), config, indentation);
const test$1 = (val)=>val != null && ReactIs.isElement(val);
const plugin$1 = {
    serialize: serialize$1,
    test: test$1
};
const testSymbol = typeof Symbol === "function" && Symbol.for ? Symbol.for("react.test.json") : 245830487;
function getPropKeys(object) {
    const { props } = object;
    return props ? Object.keys(props).filter((key)=>props[key] !== void 0).sort() : [];
}
const serialize = (object, config, indentation, depth, refs, printer)=>++depth > config.maxDepth ? printElementAsLeaf(object.type, config) : printElement(object.type, object.props ? printProps(getPropKeys(object), object.props, config, indentation + config.indent, depth, refs, printer) : "", object.children ? printChildren(object.children, config, indentation + config.indent, depth, refs, printer) : "", config, indentation);
const test = (val)=>val && val.$$typeof === testSymbol;
const plugin = {
    serialize,
    test
};
const toString = Object.prototype.toString;
const toISOString = Date.prototype.toISOString;
const errorToString = Error.prototype.toString;
const regExpToString = RegExp.prototype.toString;
/**
* Explicitly comparing typeof constructor to function avoids undefined as name
* when mock identity-obj-proxy returns the key as the value for any key.
*/ function getConstructorName(val) {
    return typeof val.constructor === "function" && val.constructor.name || "Object";
}
/** Is val is equal to global window object? Works even if it does not exist :) */ function isWindow(val) {
    return typeof window !== "undefined" && val === window;
}
const SYMBOL_REGEXP = /^Symbol\((.*)\)(.*)$/;
const NEWLINE_REGEXP = /\n/g;
class PrettyFormatPluginError extends Error {
    constructor(message, stack){
        super(message);
        this.stack = stack;
        this.name = this.constructor.name;
    }
}
function isToStringedArrayType(toStringed) {
    return toStringed === "[object Array]" || toStringed === "[object ArrayBuffer]" || toStringed === "[object DataView]" || toStringed === "[object Float32Array]" || toStringed === "[object Float64Array]" || toStringed === "[object Int8Array]" || toStringed === "[object Int16Array]" || toStringed === "[object Int32Array]" || toStringed === "[object Uint8Array]" || toStringed === "[object Uint8ClampedArray]" || toStringed === "[object Uint16Array]" || toStringed === "[object Uint32Array]";
}
function printNumber(val) {
    return Object.is(val, -0) ? "-0" : String(val);
}
function printBigInt(val) {
    return String(`${val}n`);
}
function printFunction(val, printFunctionName) {
    if (!printFunctionName) return "[Function]";
    return `[Function ${val.name || "anonymous"}]`;
}
function printSymbol(val) {
    return Symbol.prototype.toString.call(val).replace(SYMBOL_REGEXP, "Symbol($1)");
}
function printError(val) {
    return `[${errorToString.call(val)}]`;
}
/**
* The first port of call for printing an object, handles most of the
* data-types in JS.
*/ function printBasicValue(val, printFunctionName, escapeRegex, escapeString, singleQuote) {
    if (val === true || val === false) return `${val}`;
    if (val === void 0) return "undefined";
    if (val === null) return "null";
    const typeOf = typeof val;
    if (typeOf === "number") return printNumber(val);
    if (typeOf === "bigint") return printBigInt(val);
    if (typeOf === "string") {
        const q = singleQuote ? "'" : "\"";
        if (escapeString) {
            // escape quote in each case, e.g.
            //   it's me -> 'it\'s me'
            //   say "hi" -> "say \"hi\""
            const escapePattern = singleQuote ? /['\\]/g : /["\\]/g;
            return `${q}${val.replaceAll(escapePattern, "\\$&")}${q}`;
        }
        return `${q}${val}${q}`;
    }
    if (typeOf === "function") return printFunction(val, printFunctionName);
    if (typeOf === "symbol") return printSymbol(val);
    const toStringed = toString.call(val);
    if (toStringed === "[object WeakMap]") return "WeakMap {}";
    if (toStringed === "[object WeakSet]") return "WeakSet {}";
    if (toStringed === "[object Function]" || toStringed === "[object GeneratorFunction]") return printFunction(val, printFunctionName);
    if (toStringed === "[object Symbol]") return printSymbol(val);
    if (toStringed === "[object Date]") return Number.isNaN(+val) ? "Date { NaN }" : toISOString.call(val);
    if (toStringed === "[object Error]") return printError(val);
    if (toStringed === "[object RegExp]") {
        if (escapeRegex) // https://github.com/benjamingr/RegExp.escape/blob/main/polyfill.js
        return regExpToString.call(val).replaceAll(/[$()*+.?[\\\]^{|}]/g, "\\$&");
        return regExpToString.call(val);
    }
    if (val instanceof Error) return printError(val);
    return null;
}
/**
* Handles more complex objects ( such as objects with circular references.
* maps and sets etc )
*/ function printComplexValue(val, config, indentation, depth, refs, hasCalledToJSON) {
    if (refs.includes(val)) return "[Circular]";
    refs = [
        ...refs
    ];
    refs.push(val);
    const hitMaxDepth = ++depth > config.maxDepth;
    const min = config.min;
    if (config.callToJSON && !hitMaxDepth && val.toJSON && typeof val.toJSON === "function" && !hasCalledToJSON) return printer(val.toJSON(), config, indentation, depth, refs, true);
    const toStringed = toString.call(val);
    if (toStringed === "[object Arguments]") return hitMaxDepth ? "[Arguments]" : `${min ? "" : "Arguments "}[${printListItems(val, config, indentation, depth, refs, printer)}]`;
    if (isToStringedArrayType(toStringed)) return hitMaxDepth ? `[${val.constructor.name}]` : `${!config.printBasicPrototype && val.constructor.name === "Array" ? "" : `${val.constructor.name} `}[${printListItems(val, config, indentation, depth, refs, printer)}]`;
    if (toStringed === "[object Map]") return hitMaxDepth ? "[Map]" : `Map {${printIteratorEntries(val.entries(), config, indentation, depth, refs, printer, " => ", val.size)}}`;
    if (toStringed === "[object Set]") return hitMaxDepth ? "[Set]" : `Set {${printIteratorValues(val.values(), config, indentation, depth, refs, printer, val.size)}}`;
    // Avoid failure to serialize global window object in jsdom test environment.
    // For example, not even relevant if window is prop of React element.
    return hitMaxDepth || isWindow(val) ? `[${getConstructorName(val)}]` : `${!config.printBasicPrototype && getConstructorName(val) === "Object" ? "" : `${getConstructorName(val)} `}{${printObjectProperties(val, config, indentation, depth, refs, printer)}}`;
}
const ErrorPlugin = {
    test: (val)=>val && val instanceof Error,
    serialize (val, config, indentation, depth, refs, printer) {
        if (refs.includes(val)) return "[Circular]";
        refs = [
            ...refs,
            val
        ];
        const hitMaxDepth = ++depth > config.maxDepth;
        const { message, cause, ...rest } = val;
        const entries = {
            message,
            ...typeof cause !== "undefined" ? {
                cause
            } : {},
            ...val instanceof AggregateError ? {
                errors: val.errors
            } : {},
            ...rest
        };
        const name = val.name !== "Error" ? val.name : getConstructorName(val);
        return hitMaxDepth ? `[${name}]` : `${name} {${printObjectProperties(entries, config, indentation, depth, refs, printer, null)}}`;
    }
};
function isNewPlugin(plugin) {
    return plugin.serialize != null;
}
function printPlugin(plugin, val, config, indentation, depth, refs) {
    let printed;
    try {
        printed = isNewPlugin(plugin) ? plugin.serialize(val, config, indentation, depth, refs, printer) : plugin.print(val, (valChild)=>printer(valChild, config, indentation, depth, refs), (str)=>{
            const indentationNext = indentation + config.indent;
            return indentationNext + str.replaceAll(NEWLINE_REGEXP, `\n${indentationNext}`);
        }, {
            edgeSpacing: config.spacingOuter,
            min: config.min,
            spacing: config.spacingInner
        }, config.colors);
    } catch (error) {
        throw new PrettyFormatPluginError(error.message, error.stack);
    }
    if (typeof printed !== "string") throw new TypeError(`pretty-format: Plugin must return type "string" but instead returned "${typeof printed}".`);
    return printed;
}
function findPlugin(plugins, val) {
    for (const plugin of plugins)try {
        if (plugin.test(val)) return plugin;
    } catch (error) {
        throw new PrettyFormatPluginError(error.message, error.stack);
    }
    return null;
}
function printer(val, config, indentation, depth, refs, hasCalledToJSON) {
    let result;
    const plugin = findPlugin(config.plugins, val);
    if (plugin !== null) result = printPlugin(plugin, val, config, indentation, depth, refs);
    else {
        const basicResult = printBasicValue(val, config.printFunctionName, config.escapeRegex, config.escapeString, config.singleQuote);
        if (basicResult !== null) result = basicResult;
        else result = printComplexValue(val, config, indentation, depth, refs, hasCalledToJSON);
    }
    // Per-depth output budget (inspired by Node's util.inspect).
    // Each depth level tracks output independently, so nested results
    // don't inflate a single counter (which would undercount by ~Nx for
    // N levels of nesting). Nodes at the same depth produce disjoint spans
    // in the output string, so each bucket accurately reflects output at
    // that level. Total output is bounded by maxDepth × maxOutputLength.
    config._outputLengthPerDepth[depth] ??= 0;
    config._outputLengthPerDepth[depth] += result.length;
    if (config._outputLengthPerDepth[depth] > config.maxOutputLength) config.maxDepth = 0;
    return result;
}
const DEFAULT_THEME = {
    comment: "gray",
    content: "reset",
    prop: "yellow",
    tag: "cyan",
    value: "green"
};
const DEFAULT_THEME_KEYS = Object.keys(DEFAULT_THEME);
const DEFAULT_OPTIONS = {
    callToJSON: true,
    compareKeys: void 0,
    escapeRegex: false,
    escapeString: true,
    highlight: false,
    indent: 2,
    maxDepth: Number.POSITIVE_INFINITY,
    // Practical default hard-limit to avoid too long string being generated
    // (Node's limit is buffer.constants.MAX_STRING_LENGTH ~ 512MB)
    maxOutputLength: 1e6,
    maxWidth: Number.POSITIVE_INFINITY,
    min: false,
    plugins: [],
    printBasicPrototype: true,
    printFunctionName: true,
    printShadowRoot: true,
    theme: DEFAULT_THEME,
    singleQuote: false,
    quoteKeys: true,
    spacingInner: "\n",
    spacingOuter: "\n"
};
function validateOptions(options) {
    for (const key of Object.keys(options))if (!Object.hasOwn(DEFAULT_OPTIONS, key)) throw new Error(`pretty-format: Unknown option "${key}".`);
    if (options.min && options.indent !== void 0 && options.indent !== 0) throw new Error("pretty-format: Options \"min\" and \"indent\" cannot be used together.");
}
function getColorsHighlight() {
    return DEFAULT_THEME_KEYS.reduce((colors, key)=>{
        const value = DEFAULT_THEME[key];
        const color = value && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"][value];
        if (color && typeof color.close === "string" && typeof color.open === "string") colors[key] = color;
        else throw new Error(`pretty-format: Option "theme" has a key "${key}" whose value "${value}" is undefined in ansi-styles.`);
        return colors;
    }, Object.create(null));
}
function getColorsEmpty() {
    return DEFAULT_THEME_KEYS.reduce((colors, key)=>{
        colors[key] = {
            close: "",
            open: ""
        };
        return colors;
    }, Object.create(null));
}
function getPrintFunctionName(options) {
    return options?.printFunctionName ?? DEFAULT_OPTIONS.printFunctionName;
}
function getEscapeRegex(options) {
    return options?.escapeRegex ?? DEFAULT_OPTIONS.escapeRegex;
}
function getEscapeString(options) {
    return options?.escapeString ?? DEFAULT_OPTIONS.escapeString;
}
function getConfig(options) {
    return {
        callToJSON: options?.callToJSON ?? DEFAULT_OPTIONS.callToJSON,
        colors: options?.highlight ? getColorsHighlight() : getColorsEmpty(),
        compareKeys: typeof options?.compareKeys === "function" || options?.compareKeys === null ? options.compareKeys : DEFAULT_OPTIONS.compareKeys,
        escapeRegex: getEscapeRegex(options),
        escapeString: getEscapeString(options),
        indent: options?.min ? "" : createIndent(options?.indent ?? DEFAULT_OPTIONS.indent),
        maxDepth: options?.maxDepth ?? DEFAULT_OPTIONS.maxDepth,
        maxWidth: options?.maxWidth ?? DEFAULT_OPTIONS.maxWidth,
        min: options?.min ?? DEFAULT_OPTIONS.min,
        plugins: options?.plugins ?? DEFAULT_OPTIONS.plugins,
        printBasicPrototype: options?.printBasicPrototype ?? !options?.min,
        printFunctionName: getPrintFunctionName(options),
        printShadowRoot: options?.printShadowRoot ?? true,
        spacingInner: options?.spacingInner ?? (options?.min ? " " : "\n"),
        spacingOuter: options?.spacingOuter ?? (options?.min ? "" : "\n"),
        singleQuote: options?.singleQuote ?? DEFAULT_OPTIONS.singleQuote,
        quoteKeys: options?.quoteKeys ?? DEFAULT_OPTIONS.quoteKeys,
        maxOutputLength: options?.maxOutputLength ?? DEFAULT_OPTIONS.maxOutputLength,
        _outputLengthPerDepth: []
    };
}
function createIndent(indent) {
    return Array.from({
        length: indent + 1
    }).join(" ");
}
/**
* Returns a presentation string of your `val` object
* @param val any potential JavaScript object
* @param options Custom settings
*/ function format(val, options) {
    if (options) validateOptions(options);
    const config = getConfig(options);
    const plugin = findPlugin(config.plugins, val);
    if (plugin !== null) return printPlugin(plugin, val, config, "", 0, []);
    const basicResult = printBasicValue(val, config.printFunctionName, config.escapeRegex, config.escapeString, config.singleQuote);
    if (basicResult !== null) return basicResult;
    return printComplexValue(val, config, "", 0, []);
}
const plugins = {
    AsymmetricMatcher: plugin$5,
    DOMCollection: plugin$4,
    DOMElement: plugin$3,
    Immutable: plugin$2,
    ReactElement: plugin$1,
    ReactTestComponent: plugin,
    Error: ErrorPlugin
};
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/offset.Dy-5Fdfn.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "l",
    ()=>lineSplitRE,
    "o",
    ()=>offsetToLineNumber,
    "p",
    ()=>positionToOffset
]);
const lineSplitRE = /\r?\n/;
function positionToOffset(source, lineNumber, columnNumber) {
    const lines = source.split(lineSplitRE);
    const nl = /\r\n/.test(source) ? 2 : 1;
    let start = 0;
    if (lineNumber > lines.length) return source.length;
    for(let i = 0; i < lineNumber - 1; i++)start += lines[i].length + nl;
    return start + columnNumber;
}
function offsetToLineNumber(source, offset) {
    if (offset > source.length) throw new Error(`offset is longer than source length! offset ${offset} > length ${source.length}`);
    const lines = source.split(lineSplitRE);
    const nl = /\r\n/.test(source) ? 2 : 1;
    let counted = 0;
    let line = 0;
    for(; line < lines.length; line++){
        const lineLength = lines[line].length + nl;
        if (counted + lineLength >= offset) break;
        counted += lineLength;
    }
    return line + 1;
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/pathe.M-eThtNZ.zq3TM4NT.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "A",
    ()=>unique,
    "B",
    ()=>objectAttr,
    "C",
    ()=>CSS_LANGS_RE,
    "D",
    ()=>noop,
    "E",
    ()=>createSimpleStackTrace,
    "F",
    ()=>sanitizeFilePath,
    "G",
    ()=>deepMerge,
    "H",
    ()=>withTrailingSlash,
    "I",
    ()=>wrapId,
    "J",
    ()=>isExternalUrl,
    "K",
    ()=>KNOWN_ASSET_TYPES,
    "L",
    ()=>unwrapId,
    "a",
    ()=>relative,
    "b",
    ()=>basename,
    "c",
    ()=>cleanUrl,
    "d",
    ()=>dirname,
    "e",
    ()=>createDefer,
    "f",
    ()=>isObject,
    "g",
    ()=>getType,
    "h",
    ()=>getCallLastIndex,
    "i",
    ()=>isAbsolute,
    "j",
    ()=>join,
    "k",
    ()=>extname,
    "l",
    ()=>KNOWN_ASSET_RE,
    "m",
    ()=>splitFileAndPostfix,
    "n",
    ()=>normalize,
    "o",
    ()=>isBareImport,
    "p",
    ()=>isPrimitive,
    "q",
    ()=>notNullish,
    "r",
    ()=>resolve,
    "s",
    ()=>slash,
    "t",
    ()=>toArray,
    "u",
    ()=>deepClone,
    "v",
    ()=>getOwnProperties,
    "w",
    ()=>filterOutComments,
    "x",
    ()=>ordinal,
    "y",
    ()=>assertTypes,
    "z",
    ()=>isNegativeNaN
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// TODO: this is all copy pasted from Vite - can they expose a module that exports only constants?
const KNOWN_ASSET_TYPES = [
    "apng",
    "bmp",
    "png",
    "jpe?g",
    "jfif",
    "pjpeg",
    "pjp",
    "gif",
    "svg",
    "ico",
    "webp",
    "avif",
    "mp4",
    "webm",
    "ogg",
    "mp3",
    "wav",
    "flac",
    "aac",
    "woff2?",
    "eot",
    "ttf",
    "otf",
    "webmanifest",
    "pdf",
    "txt"
];
const KNOWN_ASSET_RE = new RegExp(`\\.(${KNOWN_ASSET_TYPES.join("|")})$`);
const CSS_LANGS_RE = /\.(css|less|sass|scss|styl|stylus|pcss|postcss|sss)(?:$|\?)/;
/**
* Prefix for resolved Ids that are not valid browser import specifiers
*/ const VALID_ID_PREFIX = `/@id/`;
/**
* Plugins that use 'virtual modules' (e.g. for helper functions), prefix the
* module ID with `\0`, a convention from the rollup ecosystem.
* This prevents other plugins from trying to process the id (like node resolution),
* and core features like sourcemaps can use this info to differentiate between
* virtual modules and regular files.
* `\0` is not a permitted char in import URLs so we have to replace them during
* import analysis. The id will be decoded back before entering the plugins pipeline.
* These encoded virtual ids are also prefixed by the VALID_ID_PREFIX, so virtual
* modules in the browser end up encoded as `/@id/__x00__{id}`
*/ const NULL_BYTE_PLACEHOLDER = `__x00__`;
/**
* Get original stacktrace without source map support the most performant way.
* - Create only 1 stack frame.
* - Rewrite prepareStackTrace to bypass "support-stack-trace" (usually takes ~250ms).
*/ function createSimpleStackTrace(options) {
    const { message = "$$stack trace error", stackTraceLimit = 1 } = options || {};
    const limit = Error.stackTraceLimit;
    const prepareStackTrace = Error.prepareStackTrace;
    Error.stackTraceLimit = stackTraceLimit;
    Error.prepareStackTrace = (e)=>e.stack;
    const stackTrace = new Error(message).stack || "";
    Error.prepareStackTrace = prepareStackTrace;
    Error.stackTraceLimit = limit;
    return stackTrace;
}
function notNullish(v) {
    return v != null;
}
function assertTypes(value, name, types) {
    const receivedType = typeof value;
    if (!types.includes(receivedType)) throw new TypeError(`${name} value must be ${types.join(" or ")}, received "${receivedType}"`);
}
function isPrimitive(value) {
    return value === null || typeof value !== "function" && typeof value !== "object";
}
function slash(path) {
    return path.replace(/\\/g, "/");
}
const postfixRE = /[?#].*$/;
function cleanUrl(url) {
    return url.replace(postfixRE, "");
}
function splitFileAndPostfix(path) {
    const file = cleanUrl(path);
    return {
        file,
        postfix: path.slice(file.length)
    };
}
const externalRE = /^(?:[a-z]+:)?\/\//;
const isExternalUrl = (url)=>externalRE.test(url);
/**
* Prepend `/@id/` and replace null byte so the id is URL-safe.
* This is prepended to resolved ids that are not valid browser
* import specifiers by the importAnalysis plugin.
*/ function wrapId(id) {
    return id.startsWith(VALID_ID_PREFIX) ? id : VALID_ID_PREFIX + id.replace("\0", NULL_BYTE_PLACEHOLDER);
}
/**
* Undo {@link wrapId}'s `/@id/` and null byte replacements.
*/ function unwrapId(id) {
    return id.startsWith(VALID_ID_PREFIX) ? id.slice(VALID_ID_PREFIX.length).replace(NULL_BYTE_PLACEHOLDER, "\0") : id;
}
function withTrailingSlash(path) {
    if (path.at(-1) !== "/") return `${path}/`;
    return path;
}
function filterOutComments(s) {
    const result = [];
    let commentState = "none";
    for(let i = 0; i < s.length; ++i)if (commentState === "singleline") {
        if (s[i] === "\n") commentState = "none";
    } else if (commentState === "multiline") {
        if (s[i - 1] === "*" && s[i] === "/") commentState = "none";
    } else if (commentState === "none") {
        if (s[i] === "/" && s[i + 1] === "/") commentState = "singleline";
        else if (s[i] === "/" && s[i + 1] === "*") {
            commentState = "multiline";
            i += 2;
        } else result.push(s[i]);
    }
    return result.join("");
}
const bareImportRE = /^(?![a-z]:)[\w@](?!.*:\/\/)/i;
function isBareImport(id) {
    return bareImportRE.test(id);
}
function toArray(array) {
    array ??= [];
    if (Array.isArray(array)) return array;
    return [
        array
    ];
}
function isObject(item) {
    return item != null && typeof item === "object" && !Array.isArray(item);
}
function isFinalObj(obj) {
    return obj === Object.prototype || obj === Function.prototype || obj === RegExp.prototype;
}
function getType(value) {
    return Object.prototype.toString.apply(value).slice(8, -1);
}
function collectOwnProperties(obj, collector) {
    const collect = typeof collector === "function" ? collector : (key)=>collector.add(key);
    Object.getOwnPropertyNames(obj).forEach(collect);
    Object.getOwnPropertySymbols(obj).forEach(collect);
}
function getOwnProperties(obj) {
    const ownProps = /* @__PURE__ */ new Set();
    if (isFinalObj(obj)) return [];
    collectOwnProperties(obj, ownProps);
    return Array.from(ownProps);
}
const defaultCloneOptions = {
    forceWritable: false
};
function deepClone(val, options = defaultCloneOptions) {
    return clone(val, /* @__PURE__ */ new WeakMap(), options);
}
function clone(val, seen, options = defaultCloneOptions) {
    let k, out;
    if (seen.has(val)) return seen.get(val);
    if (Array.isArray(val)) {
        out = Array.from({
            length: k = val.length
        });
        seen.set(val, out);
        while(k--)out[k] = clone(val[k], seen, options);
        return out;
    }
    if (Object.prototype.toString.call(val) === "[object Object]") {
        out = Object.create(Object.getPrototypeOf(val));
        seen.set(val, out);
        // we don't need properties from prototype
        const props = getOwnProperties(val);
        for (const k of props){
            const descriptor = Object.getOwnPropertyDescriptor(val, k);
            if (!descriptor) continue;
            const cloned = clone(val[k], seen, options);
            if (options.forceWritable) Object.defineProperty(out, k, {
                enumerable: descriptor.enumerable,
                configurable: true,
                writable: true,
                value: cloned
            });
            else if ("get" in descriptor) Object.defineProperty(out, k, {
                ...descriptor,
                get () {
                    return cloned;
                }
            });
            else Object.defineProperty(out, k, {
                ...descriptor,
                value: cloned
            });
        }
        return out;
    }
    return val;
}
function noop() {}
function objectAttr(source, path, defaultValue = void 0) {
    // a[3].b -> a.3.b
    const paths = path.replace(/\[(\d+)\]/g, ".$1").split(".");
    let result = source;
    for (const p of paths){
        result = new Object(result)[p];
        if (result === void 0) return defaultValue;
    }
    return result;
}
function createDefer() {
    let resolve = null;
    let reject = null;
    const p = new Promise((_resolve, _reject)=>{
        resolve = _resolve;
        reject = _reject;
    });
    p.resolve = resolve;
    p.reject = reject;
    return p;
}
/**
* If code starts with a function call, will return its last index, respecting arguments.
* This will return 25 - last ending character of toMatch ")"
* Also works with callbacks
* ```
* toMatch({ test: '123' });
* toBeAliased('123')
* ```
*/ function getCallLastIndex(code) {
    let charIndex = -1;
    let inString = null;
    let startedBracers = 0;
    let endedBracers = 0;
    let beforeChar = null;
    while(charIndex <= code.length){
        beforeChar = code[charIndex];
        charIndex++;
        const char = code[charIndex];
        if ((char === "\"" || char === "'" || char === "`") && beforeChar !== "\\") {
            if (inString === char) inString = null;
            else if (!inString) inString = char;
        }
        if (!inString) {
            if (char === "(") startedBracers++;
            if (char === ")") endedBracers++;
        }
        if (startedBracers && endedBracers && startedBracers === endedBracers) return charIndex;
    }
    return null;
}
function isNegativeNaN(val) {
    if (!Number.isNaN(val)) return false;
    const f64 = /* @__PURE__ */ new Float64Array(1);
    f64[0] = val;
    return new Uint32Array(f64.buffer)[1] >>> 31 === 1;
}
function toString(v) {
    return Object.prototype.toString.call(v);
}
function isPlainObject(val) {
    return toString(val) === "[object Object]" && (!val.constructor || val.constructor.name === "Object");
}
function isMergeableObject(item) {
    return isPlainObject(item) && !Array.isArray(item);
}
function ordinal(i) {
    const j = i % 10;
    const k = i % 100;
    if (j === 1 && k !== 11) return `${i}st`;
    if (j === 2 && k !== 12) return `${i}nd`;
    if (j === 3 && k !== 13) return `${i}rd`;
    return `${i}th`;
}
/**
* Deep merge :P
*
* Will merge objects only if they are plain
*
* Do not merge types - it is very expensive and usually it's better to case a type here
*/ function deepMerge(target, ...sources) {
    if (!sources.length) return target;
    const source = sources.shift();
    if (source === void 0) return target;
    if (isMergeableObject(target) && isMergeableObject(source)) Object.keys(source).forEach((key)=>{
        if (key === "__proto__" || key === "constructor" || key === "prototype") return;
        const _source = source;
        if (isMergeableObject(_source[key])) {
            if (!target[key]) target[key] = {};
            deepMerge(target[key], _source[key]);
        } else target[key] = _source[key];
    });
    return deepMerge(target, ...sources);
}
function unique(array) {
    return Array.from(new Set(array));
}
function sanitizeFilePath(s) {
    // oxlint-disable-next-line no-control-regex
    return s.replace(/[\x00-\x2C\x2E\x2F\x3A-\x40\x5B-\x60\x7B-\x7F]+/g, "-");
}
const _DRIVE_LETTER_START_RE = /^[A-Za-z]:\//;
function normalizeWindowsPath(input = "") {
    if (!input) {
        return input;
    }
    return input.replace(/\\/g, "/").replace(_DRIVE_LETTER_START_RE, (r)=>r.toUpperCase());
}
const _UNC_REGEX = /^[/\\]{2}/;
const _IS_ABSOLUTE_RE = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/;
const _DRIVE_LETTER_RE = /^[A-Za-z]:$/;
const _ROOT_FOLDER_RE = /^\/([A-Za-z]:)?$/;
const _EXTNAME_RE = /.(\.[^./]+|\.)$/;
const normalize = function(path) {
    if (path.length === 0) {
        return ".";
    }
    path = normalizeWindowsPath(path);
    const isUNCPath = path.match(_UNC_REGEX);
    const isPathAbsolute = isAbsolute(path);
    const trailingSeparator = path[path.length - 1] === "/";
    path = normalizeString(path, !isPathAbsolute);
    if (path.length === 0) {
        if (isPathAbsolute) {
            return "/";
        }
        return trailingSeparator ? "./" : ".";
    }
    if (trailingSeparator) {
        path += "/";
    }
    if (_DRIVE_LETTER_RE.test(path)) {
        path += "/";
    }
    if (isUNCPath) {
        if (!isPathAbsolute) {
            return `//./${path}`;
        }
        return `//${path}`;
    }
    return isPathAbsolute && !isAbsolute(path) ? `/${path}` : path;
};
const join = function(...segments) {
    let path = "";
    for (const seg of segments){
        if (!seg) {
            continue;
        }
        if (path.length > 0) {
            const pathTrailing = path[path.length - 1] === "/";
            const segLeading = seg[0] === "/";
            const both = pathTrailing && segLeading;
            if (both) {
                path += seg.slice(1);
            } else {
                path += pathTrailing || segLeading ? seg : `/${seg}`;
            }
        } else {
            path += seg;
        }
    }
    return normalize(path);
};
function cwd() {
    if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] !== "undefined" && typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cwd === "function") {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cwd().replace(/\\/g, "/");
    }
    return "/";
}
const resolve = function(...arguments_) {
    arguments_ = arguments_.map((argument)=>normalizeWindowsPath(argument));
    let resolvedPath = "";
    let resolvedAbsolute = false;
    for(let index = arguments_.length - 1; index >= -1 && !resolvedAbsolute; index--){
        const path = index >= 0 ? arguments_[index] : cwd();
        if (!path || path.length === 0) {
            continue;
        }
        resolvedPath = `${path}/${resolvedPath}`;
        resolvedAbsolute = isAbsolute(path);
    }
    resolvedPath = normalizeString(resolvedPath, !resolvedAbsolute);
    if (resolvedAbsolute && !isAbsolute(resolvedPath)) {
        return `/${resolvedPath}`;
    }
    return resolvedPath.length > 0 ? resolvedPath : ".";
};
function normalizeString(path, allowAboveRoot) {
    let res = "";
    let lastSegmentLength = 0;
    let lastSlash = -1;
    let dots = 0;
    let char = null;
    for(let index = 0; index <= path.length; ++index){
        if (index < path.length) {
            char = path[index];
        } else if (char === "/") {
            break;
        } else {
            char = "/";
        }
        if (char === "/") {
            if (lastSlash === index - 1 || dots === 1) ;
            else if (dots === 2) {
                if (res.length < 2 || lastSegmentLength !== 2 || res[res.length - 1] !== "." || res[res.length - 2] !== ".") {
                    if (res.length > 2) {
                        const lastSlashIndex = res.lastIndexOf("/");
                        if (lastSlashIndex === -1) {
                            res = "";
                            lastSegmentLength = 0;
                        } else {
                            res = res.slice(0, lastSlashIndex);
                            lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
                        }
                        lastSlash = index;
                        dots = 0;
                        continue;
                    } else if (res.length > 0) {
                        res = "";
                        lastSegmentLength = 0;
                        lastSlash = index;
                        dots = 0;
                        continue;
                    }
                }
                if (allowAboveRoot) {
                    res += res.length > 0 ? "/.." : "..";
                    lastSegmentLength = 2;
                }
            } else {
                if (res.length > 0) {
                    res += `/${path.slice(lastSlash + 1, index)}`;
                } else {
                    res = path.slice(lastSlash + 1, index);
                }
                lastSegmentLength = index - lastSlash - 1;
            }
            lastSlash = index;
            dots = 0;
        } else if (char === "." && dots !== -1) {
            ++dots;
        } else {
            dots = -1;
        }
    }
    return res;
}
const isAbsolute = function(p) {
    return _IS_ABSOLUTE_RE.test(p);
};
const extname = function(p) {
    if (p === "..") return "";
    const match = _EXTNAME_RE.exec(normalizeWindowsPath(p));
    return match && match[1] || "";
};
const relative = function(from, to) {
    const _from = resolve(from).replace(_ROOT_FOLDER_RE, "$1").split("/");
    const _to = resolve(to).replace(_ROOT_FOLDER_RE, "$1").split("/");
    if (_to[0][1] === ":" && _from[0][1] === ":" && _from[0] !== _to[0]) {
        return _to.join("/");
    }
    const _fromCopy = [
        ..._from
    ];
    for (const segment of _fromCopy){
        if (_to[0] !== segment) {
            break;
        }
        _from.shift();
        _to.shift();
    }
    return [
        ..._from.map(()=>".."),
        ..._to
    ].join("/");
};
const dirname = function(p) {
    const segments = normalizeWindowsPath(p).replace(/\/$/, "").split("/").slice(0, -1);
    if (segments.length === 1 && _DRIVE_LETTER_RE.test(segments[0])) {
        segments[0] += "/";
    }
    return segments.join("/") || (isAbsolute(p) ? "/" : ".");
};
const basename = function(p, extension) {
    const segments = normalizeWindowsPath(p).split("/");
    let lastSegment = "";
    for(let i = segments.length - 1; i >= 0; i--){
        const val = segments[i];
        if (val) {
            lastSegment = val;
            break;
        }
    }
    return extension && lastSegment.endsWith(extension) ? lastSegment.slice(0, -extension.length) : lastSegment;
};
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/plugins.BPruPOR8.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "a",
    ()=>addSerializer,
    "g",
    ()=>getSerializers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.Or9psEGe.js [app-client] (ecmascript)");
;
const serialize = (val, config, indentation, depth, refs, printer)=>{
    // Serialize a non-default name, even if config.printFunctionName is false.
    const name = val.getMockName();
    const nameString = name === "vi.fn()" ? "" : ` ${name}`;
    let callsString = "";
    if (val.mock.calls.length !== 0) {
        const indentationNext = indentation + config.indent;
        callsString = ` {${config.spacingOuter}${indentationNext}"calls": ${printer(val.mock.calls, config, indentationNext, depth, refs)}${config.min ? ", " : ","}${config.spacingOuter}${indentationNext}"results": ${printer(val.mock.results, config, indentationNext, depth, refs)}${config.min ? "" : ","}${config.spacingOuter}${indentation}}`;
    }
    return `[MockFunction${nameString}]${callsString}`;
};
const test = (val)=>val && !!val._isMockFunction;
const plugin = {
    serialize,
    test
};
const { DOMCollection, DOMElement, Immutable, ReactElement, ReactTestComponent, AsymmetricMatcher } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"];
let PLUGINS = [
    ReactTestComponent,
    ReactElement,
    DOMElement,
    DOMCollection,
    Immutable,
    AsymmetricMatcher,
    plugin
];
function addSerializer(plugin) {
    PLUGINS = [
        plugin
    ].concat(PLUGINS);
}
function getSerializers() {
    return PLUGINS;
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/rawSnapshot.DvoRLRNr.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "C",
    ()=>CounterMap,
    "D",
    ()=>DefaultMap,
    "a",
    ()=>saveInlineSnapshots,
    "b",
    ()=>saveRawSnapshots,
    "c",
    ()=>serialize,
    "d",
    ()=>addExtraLineBreaks,
    "e",
    ()=>evaluateSnapshotFile,
    "f",
    ()=>deepMergeSnapshot,
    "g",
    ()=>stripSnapshotIndentation,
    "k",
    ()=>keyToTestName,
    "n",
    ()=>normalizeNewlines,
    "r",
    ()=>removeExtraLineBreaks,
    "s",
    ()=>saveSnapshotFile,
    "t",
    ()=>testNameToKey
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/pathe.M-eThtNZ.zq3TM4NT.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$offset$2e$Dy$2d$5Fdfn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/offset.Dy-5Fdfn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.Or9psEGe.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$plugins$2e$BPruPOR8$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/plugins.BPruPOR8.js [app-client] (ecmascript)");
;
;
;
;
var naturalCompare$1 = {
    exports: {}
};
var hasRequiredNaturalCompare;
function requireNaturalCompare() {
    if (hasRequiredNaturalCompare) return naturalCompare$1.exports;
    hasRequiredNaturalCompare = 1;
    /*
	 * @version    1.4.0
	 * @date       2015-10-26
	 * @stability  3 - Stable
	 * @author     Lauri Rooden (https://github.com/litejs/natural-compare-lite)
	 * @license    MIT License
	 */ var naturalCompare = function(a, b) {
        var i, codeA, codeB = 1, posA = 0, posB = 0, alphabet = String.alphabet;
        function getCode(str, pos, code) {
            if (code) {
                for(i = pos; code = getCode(str, i), code < 76 && code > 65;)++i;
                return +str.slice(pos - 1, i);
            }
            code = alphabet && alphabet.indexOf(str.charAt(pos));
            return code > -1 ? code + 76 : (code = str.charCodeAt(pos) || 0, code < 45 || code > 127) ? code : code < 46 ? 65 // -
             : code < 48 ? code - 1 : code < 58 ? code + 18 // 0-9
             : code < 65 ? code - 11 : code < 91 ? code + 11 // A-Z
             : code < 97 ? code - 37 : code < 123 ? code + 5 // a-z
             : code - 63;
        }
        if ((a += "") != (b += "")) for(; codeB;){
            codeA = getCode(a, posA++);
            codeB = getCode(b, posB++);
            if (codeA < 76 && codeB < 76 && codeA > 66 && codeB > 66) {
                codeA = getCode(a, posA, posA);
                codeB = getCode(b, posB, posA = i);
                posB = i;
            }
            if (codeA != codeB) return codeA < codeB ? -1 : 1;
        }
        return 0;
    };
    try {
        naturalCompare$1.exports = naturalCompare;
    } catch (e) {
        String.naturalCompare = naturalCompare;
    }
    return naturalCompare$1.exports;
}
var naturalCompareExports = requireNaturalCompare();
var naturalCompare = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(naturalCompareExports);
// TODO: rewrite and clean up
function testNameToKey(testName, count) {
    return `${testName} ${count}`;
}
function keyToTestName(key) {
    if (!/ \d+$/.test(key)) throw new Error("Snapshot keys must end with a number.");
    return key.replace(/ \d+$/, "");
}
// Evaluate a snapshot file's content into its snapshot key/value pairs.
function evaluateSnapshotFile(filepath, content) {
    const data = Object.create(null);
    try {
        new Function("exports", content)(data);
    } catch (cause) {
        throw new Error(`Invalid snapshot file, please manually fix or delete it: ${filepath}`, {
            cause
        });
    }
    return data;
}
// Add extra line breaks at beginning and end of multiline snapshot
// to make the content easier to read.
function addExtraLineBreaks(string) {
    return string.includes("\n") ? `\n${string}\n` : string;
}
// Remove extra line breaks at beginning and end of multiline snapshot.
// Instead of trim, which can remove additional newlines or spaces
// at beginning or end of the content from a custom serializer.
function removeExtraLineBreaks(string) {
    return string.length > 2 && string[0] === "\n" && string.endsWith("\n") ? string.slice(1, -1) : string;
}
// export const removeLinesBeforeExternalMatcherTrap = (stack: string): string => {
//   const lines = stack.split('\n')
//   for (let i = 0; i < lines.length; i += 1) {
//     // It's a function name specified in `packages/expect/src/index.ts`
//     // for external custom matchers.
//     if (lines[i].includes('__EXTERNAL_MATCHER_TRAP__'))
//       return lines.slice(i + 1).join('\n')
//   }
//   return stack
// }
const escapeRegex = true;
const printFunctionName = false;
function serialize(val, indent = 2, formatOverrides = {}) {
    return normalizeNewlines((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(val, {
        escapeRegex,
        indent,
        plugins: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$plugins$2e$BPruPOR8$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(),
        printFunctionName,
        ...formatOverrides
    }));
}
function escapeBacktickString(str) {
    // a raw CR inside a template literal is read back as LF
    return str.replace(/`|\\|\$\{/g, "\\$&").replace(/\r/g, "\\r");
}
function printBacktickString(str) {
    return `\`${escapeBacktickString(str)}\``;
}
function normalizeNewlines(string) {
    return string.replace(/\r\n|\r/g, "\n");
}
async function saveSnapshotFile(environment, snapshotData, snapshotPath) {
    const snapshots = Object.keys(snapshotData).sort(naturalCompare).map((key)=>`exports[${printBacktickString(key)}] = ${printBacktickString(normalizeNewlines(snapshotData[key]))};`);
    const content = `${environment.getHeader()}\n\n${snapshots.join("\n\n")}\n`;
    const oldContent = await environment.readSnapshotFile(snapshotPath);
    if (oldContent != null && oldContent === content) return;
    await environment.saveSnapshotFile(snapshotPath, content);
}
function deepMergeArray(target = [], source = []) {
    const mergedOutput = Array.from(target);
    source.forEach((sourceElement, index)=>{
        const targetElement = mergedOutput[index];
        if (Array.isArray(target[index])) mergedOutput[index] = deepMergeArray(target[index], sourceElement);
        else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(targetElement)) mergedOutput[index] = deepMergeSnapshot(target[index], sourceElement);
        else // Source does not exist in target or target is primitive and cannot be deep merged
        mergedOutput[index] = sourceElement;
    });
    return mergedOutput;
}
/**
* Deep merge, but considers asymmetric matchers. Unlike base util's deep merge,
* will merge any object-like instance.
* Compatible with Jest's snapshot matcher. Should not be used outside of snapshot.
*
* @example
* ```ts
* toMatchSnapshot({
*   name: expect.stringContaining('text')
* })
* ```
*/ function deepMergeSnapshot(target, source) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(target) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(source)) {
        const mergedOutput = {
            ...target
        };
        Object.keys(source).forEach((key)=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(source[key]) && !source[key].$$typeof) {
                if (!(key in target)) Object.assign(mergedOutput, {
                    [key]: source[key]
                });
                else mergedOutput[key] = deepMergeSnapshot(target[key], source[key]);
            } else if (Array.isArray(source[key])) mergedOutput[key] = deepMergeArray(target[key], source[key]);
            else Object.assign(mergedOutput, {
                [key]: source[key]
            });
        });
        return mergedOutput;
    } else if (Array.isArray(target) && Array.isArray(source)) return deepMergeArray(target, source);
    return target;
}
class DefaultMap extends Map {
    defaultFn;
    constructor(defaultFn, entries){
        super(entries);
        this.defaultFn = defaultFn;
    }
    get(key) {
        if (!this.has(key)) this.set(key, this.defaultFn(key));
        return super.get(key);
    }
}
class CounterMap extends DefaultMap {
    constructor(){
        super(()=>0);
    }
    // compat for jest-image-snapshot https://github.com/vitest-dev/vitest/issues/7322
    // `valueOf` and `Snapshot.added` setter allows
    //   snapshotState.added = snapshotState.added + 1
    // to function as
    //   snapshotState.added.total_ = snapshotState.added.total() + 1
    _total;
    valueOf() {
        return this._total = this.total();
    }
    increment(key) {
        if (typeof this._total !== "undefined") this._total++;
        this.set(key, this.get(key) + 1);
    }
    total() {
        if (typeof this._total !== "undefined") return this._total;
        let total = 0;
        for (const x of this.values())total += x;
        return total;
    }
}
/* @__NO_SIDE_EFFECTS__ */ function memo(fn) {
    const cache = /* @__PURE__ */ new Map();
    return (arg)=>{
        if (!cache.has(arg)) cache.set(arg, fn(arg));
        return cache.get(arg);
    };
}
async function saveInlineSnapshots(environment, snapshots) {
    const MagicString = (await __turbopack_context__.A("[project]/node_modules/.pnpm/magic-string@1.4.5/node_modules/magic-string/dist/index.mjs [app-client] (ecmascript, async loader)")).default;
    const files = new Set(snapshots.map((i)=>i.file));
    await Promise.all(Array.from(files).map(async (file)=>{
        const snaps = snapshots.filter((i)=>i.file === file);
        const code = await environment.readSnapshotFile(file);
        if (code == null) throw new Error(`cannot read ${file} when saving inline snapshot`);
        const s = new MagicString(code);
        for (const snap of snaps)replaceInlineSnap(code, s, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$offset$2e$Dy$2d$5Fdfn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])(code, snap.line, snap.column), snap.snapshot, snap.assertionName);
        const transformed = s.toString();
        if (transformed !== code) await environment.saveSnapshotFile(file, transformed);
    }));
}
const defaultStartObjectRegex = /(?:toMatchInlineSnapshot|toThrowErrorMatchingInlineSnapshot)\s*\(\s*(?:\/\*[\s\S]*\*\/\s*|\/\/.*(?:[\n\r\u2028\u2029]\s*|[\t\v\f \xA0\u1680\u2000-\u200A\u202F\u205F\u3000\uFEFF]))*\{/;
function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
const buildStartObjectRegex = memo((assertionName)=>{
    const replaced = defaultStartObjectRegex.source.replace("toMatchInlineSnapshot|toThrowErrorMatchingInlineSnapshot", escapeRegExp(assertionName));
    return new RegExp(replaced);
});
function replaceObjectSnap(code, s, index, newSnap, assertionName) {
    let _code = code.slice(index);
    const startMatch = (assertionName ? buildStartObjectRegex(assertionName) : defaultStartObjectRegex).exec(_code);
    if (!startMatch) return false;
    _code = _code.slice(startMatch.index);
    let callEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["h"])(_code);
    if (callEnd === null) return false;
    callEnd += index + startMatch.index;
    const shapeEnd = getObjectShapeEndIndex(code, index + startMatch.index + startMatch[0].length);
    const snap = `, ${prepareSnapString(newSnap, code, index)}`;
    if (shapeEnd === callEnd) // toMatchInlineSnapshot({ foo: expect.any(String) })
    s.appendLeft(callEnd, snap);
    else // toMatchInlineSnapshot({ foo: expect.any(String) }, ``)
    s.overwrite(shapeEnd, callEnd, snap);
    return true;
}
function getObjectShapeEndIndex(code, index) {
    let startBraces = 1;
    let endBraces = 0;
    while(startBraces !== endBraces && index < code.length){
        const s = code[index++];
        if (s === "{") startBraces++;
        else if (s === "}") endBraces++;
    }
    return index;
}
function prepareSnapString(snap, source, index) {
    const lineNumber = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$offset$2e$Dy$2d$5Fdfn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["o"])(source, index);
    const indent = source.split(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$offset$2e$Dy$2d$5Fdfn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["l"])[lineNumber - 1].match(/^\s*/)[0] || "";
    const indentNext = indent.includes("	") ? `${indent}\t` : `${indent}  `;
    const lines = snap.trim().replace(/\\/g, "\\\\").split(/\n/g);
    const isOneline = lines.length <= 1;
    const quote = "`";
    if (isOneline) return `${quote}${lines.join("\n").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")}${quote}`;
    return `${quote}\n${lines.map((i)=>i ? indentNext + i : "").join("\n").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")}\n${indent}${quote}`;
}
const defaultMethodNames = [
    "toMatchInlineSnapshot",
    "toThrowErrorMatchingInlineSnapshot"
];
// on webkit, the line number is at the end of the method, not at the start
function getCodeStartingAtIndex(code, index, methodNames) {
    for (const name of methodNames){
        const adjusted = index - name.length;
        if (adjusted >= 0 && code.slice(adjusted, index) === name) return {
            code: code.slice(adjusted),
            index: adjusted
        };
    }
    return {
        code: code.slice(index),
        index
    };
}
const defaultStartRegex = /(?:toMatchInlineSnapshot|toThrowErrorMatchingInlineSnapshot)\s*\(\s*(?:\/\*[\s\S]*\*\/\s*|\/\/.*(?:[\n\r\u2028\u2029]\s*|[\t\v\f \xA0\u1680\u2000-\u200A\u202F\u205F\u3000\uFEFF]))*[\w$]*(['"`)])/;
const buildStartRegex = memo((assertionName)=>{
    const replaced = defaultStartRegex.source.replace("toMatchInlineSnapshot|toThrowErrorMatchingInlineSnapshot", escapeRegExp(assertionName));
    return new RegExp(replaced);
});
function replaceInlineSnap(code, s, currentIndex, newSnap, assertionName) {
    const { code: codeStartingAtIndex, index } = getCodeStartingAtIndex(code, currentIndex, assertionName ? [
        assertionName
    ] : defaultMethodNames);
    const startMatch = (assertionName ? buildStartRegex(assertionName) : defaultStartRegex).exec(codeStartingAtIndex);
    const firstKeywordMatch = (assertionName ? new RegExp(escapeRegExp(assertionName)) : /toMatchInlineSnapshot|toThrowErrorMatchingInlineSnapshot/).exec(codeStartingAtIndex);
    if (!startMatch || startMatch.index !== firstKeywordMatch?.index) return replaceObjectSnap(code, s, index, newSnap, assertionName);
    const quote = startMatch[1];
    const startIndex = index + startMatch.index + startMatch[0].length;
    const snapString = prepareSnapString(newSnap, code, index);
    if (quote === ")") {
        s.appendRight(startIndex - 1, snapString);
        return true;
    }
    const endMatch = new RegExp(`(?:^|[^\\\\])${quote}`).exec(code.slice(startIndex));
    if (!endMatch) return false;
    const endIndex = startIndex + endMatch.index + endMatch[0].length;
    s.overwrite(startIndex - 1, endIndex, snapString);
    return true;
}
const INDENTATION_REGEX = /^([^\S\n]*)\S/m;
function stripSnapshotIndentation(inlineSnapshot) {
    // Find indentation if exists.
    const match = inlineSnapshot.match(INDENTATION_REGEX);
    if (!match || !match[1]) // No indentation.
    return inlineSnapshot;
    const indentation = match[1];
    const lines = inlineSnapshot.split(/\n/g);
    if (lines.length <= 2) // Must be at least 3 lines.
    return inlineSnapshot;
    if (lines[0].trim() !== "" || lines.at(-1)?.trim() !== "") // If not blank first and last lines, abort.
    return inlineSnapshot;
    for(let i = 1; i < lines.length - 1; i++)if (lines[i] !== "") {
        if (lines[i].indexOf(indentation) !== 0) // All lines except first and last should either be blank or have the same
        // indent as the first line (or more). If this isn't the case we don't
        // want to touch the snapshot at all.
        return inlineSnapshot;
        lines[i] = lines[i].substring(indentation.length);
    }
    // Last line is a special case because it won't have the same indent as others
    // but may still have been given some indent to line up.
    lines[lines.length - 1] = "";
    // Return inline snapshot, now at indent 0.
    inlineSnapshot = lines.join("\n");
    return inlineSnapshot;
}
async function saveRawSnapshots(environment, snapshots) {
    await Promise.all(snapshots.map(async (snap)=>{
        if (!snap.readonly) await environment.saveSnapshotFile(snap.file, snap.snapshot);
    }));
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/rpc.CNYWPa97.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "a",
    ()=>rpcDone,
    "c",
    ()=>createRuntimeRpc,
    "o",
    ()=>onCancel,
    "r",
    ()=>rpc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/source-map.DPHGMWvM.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$CAmut2NG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.CAmut2NG.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/utils.DYj33du9.js [app-client] (ecmascript)");
;
;
;
const { get } = Reflect;
const globalProcess = globalThis.process;
function withSafeTimers(fn) {
    const { setTimeout, clearTimeout, nextTick, setImmediate, clearImmediate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
    const currentSetTimeout = globalThis.setTimeout;
    const currentClearTimeout = globalThis.clearTimeout;
    const currentSetImmediate = globalThis.setImmediate;
    const currentClearImmediate = globalThis.clearImmediate;
    const currentNextTick = globalProcess?.nextTick;
    try {
        globalThis.setTimeout = setTimeout;
        globalThis.clearTimeout = clearTimeout;
        if (setImmediate) globalThis.setImmediate = setImmediate;
        if (clearImmediate) globalThis.clearImmediate = clearImmediate;
        if (globalProcess && nextTick) globalProcess.nextTick = nextTick;
        return fn();
    } finally{
        globalThis.setTimeout = currentSetTimeout;
        globalThis.clearTimeout = currentClearTimeout;
        globalThis.setImmediate = currentSetImmediate;
        globalThis.clearImmediate = currentClearImmediate;
        if (globalProcess && nextTick) nextTick(()=>{
            globalProcess.nextTick = currentNextTick;
        });
    }
}
const promises = /* @__PURE__ */ new Set();
async function rpcDone() {
    if (!promises.size) return;
    const awaitable = Array.from(promises);
    return Promise.all(awaitable);
}
const onCancelCallbacks = [];
function onCancel(callback) {
    onCancelCallbacks.push(callback);
    return ()=>{
        const index = onCancelCallbacks.indexOf(callback);
        if (index !== -1) onCancelCallbacks.splice(index, 1);
    };
}
function createRuntimeRpc(options) {
    return createSafeRpc((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$CAmut2NG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])({
        async onCancel (reason) {
            await Promise.all(onCancelCallbacks.map((fn)=>fn(reason)));
        }
    }, {
        eventNames: [
            "onCancel"
        ],
        timeout: -1,
        ...options
    }));
}
function createSafeRpc(rpc) {
    return new Proxy(rpc, {
        get (target, p, handler) {
            // keep $rejectPendingCalls as sync function
            if (p === "$rejectPendingCalls") return rpc.$rejectPendingCalls;
            const sendCall = get(target, p, handler);
            const safeSendCall = (...args)=>withSafeTimers(async ()=>{
                    const result = sendCall(...args);
                    promises.add(result);
                    try {
                        return await result;
                    } finally{
                        promises.delete(result);
                    }
                });
            safeSendCall.asEvent = sendCall.asEvent;
            return safeSendCall;
        }
    });
}
function rpc() {
    const { rpc } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$utils$2e$DYj33du9$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])();
    return rpc;
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/run.zBhXlcZQ.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "A",
    ()=>test,
    "B",
    ()=>limitConcurrency,
    "C",
    ()=>createTagsFilter,
    "D",
    ()=>validateTags,
    "E",
    ()=>shuffle,
    "T",
    ()=>TestSyntaxError,
    "a",
    ()=>processError,
    "b",
    ()=>printDiffOrStringify,
    "c",
    ()=>getCurrentTest,
    "d",
    ()=>diff,
    "e",
    ()=>recordArtifact,
    "f",
    ()=>createTaskCollector,
    "g",
    ()=>getRunningTests,
    "h",
    ()=>getCurrentSuite,
    "i",
    ()=>createChainable,
    "j",
    ()=>getHooks,
    "k",
    ()=>getFn,
    "l",
    ()=>afterAll,
    "m",
    ()=>matchesTags,
    "n",
    ()=>afterEach,
    "o",
    ()=>aroundAll,
    "p",
    ()=>publicCollect,
    "q",
    ()=>aroundEach,
    "r",
    ()=>replaceAsymmetricMatcher,
    "s",
    ()=>startTests,
    "t",
    ()=>beforeAll,
    "u",
    ()=>beforeEach,
    "v",
    ()=>describe,
    "w",
    ()=>it,
    "x",
    ()=>onTestFailed,
    "y",
    ()=>onTestFinished,
    "z",
    ()=>suite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.Or9psEGe.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/tinyrainbow.Do8I1XRG.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/display.Cj2h2zsY.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/pathe.M-eThtNZ.zq3TM4NT.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/source-map.DPHGMWvM.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/task-utils.js [app-client] (ecmascript)");
;
;
;
;
;
;
const RealDate = Date;
function random(seed) {
    const x = Math.sin(seed++) * 1e4;
    return x - Math.floor(x);
}
function shuffle(array, seed = RealDate.now()) {
    let length = array.length;
    while(length){
        const index = Math.floor(random(seed) * length--);
        const previous = array[length];
        array[length] = array[index];
        array[index] = previous;
        ++seed;
    }
    return array;
}
/**
* Diff Match and Patch
* Copyright 2018 The diff-match-patch Authors.
* https://github.com/google/diff-match-patch
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/ /**
* @fileoverview Computes the difference between two texts to create a patch.
* Applies the patch onto another text, allowing for errors.
* @author fraser@google.com (Neil Fraser)
*/ /**
* CHANGES by pedrottimark to diff_match_patch_uncompressed.ts file:
*
* 1. Delete anything not needed to use diff_cleanupSemantic method
* 2. Convert from prototype properties to var declarations
* 3. Convert Diff to class from constructor and prototype
* 4. Add type annotations for arguments and return values
* 5. Add exports
*/ /**
* The data structure representing a diff is an array of tuples:
* [[DIFF_DELETE, 'Hello'], [DIFF_INSERT, 'Goodbye'], [DIFF_EQUAL, ' world.']]
* which means: delete 'Hello', add 'Goodbye' and keep ' world.'
*/ const DIFF_DELETE = -1;
const DIFF_INSERT = 1;
const DIFF_EQUAL = 0;
/**
* Class representing one diff tuple.
* Attempts to look like a two-element array (which is what this used to be).
* @param {number} op Operation, one of: DIFF_DELETE, DIFF_INSERT, DIFF_EQUAL.
* @param {string} text Text to be deleted, inserted, or retained.
* @constructor
*/ class Diff {
    0;
    1;
    constructor(op, text){
        this[0] = op;
        this[1] = text;
    }
}
/**
* Determine the common prefix of two strings.
* @param {string} text1 First string.
* @param {string} text2 Second string.
* @return {number} The number of characters common to the start of each
*     string.
*/ function diff_commonPrefix(text1, text2) {
    // Quick check for common null cases.
    if (!text1 || !text2 || text1.charAt(0) !== text2.charAt(0)) return 0;
    // Binary search.
    // Performance analysis: https://neil.fraser.name/news/2007/10/09/
    let pointermin = 0;
    let pointermax = Math.min(text1.length, text2.length);
    let pointermid = pointermax;
    let pointerstart = 0;
    while(pointermin < pointermid){
        if (text1.substring(pointerstart, pointermid) === text2.substring(pointerstart, pointermid)) {
            pointermin = pointermid;
            pointerstart = pointermin;
        } else pointermax = pointermid;
        pointermid = Math.floor((pointermax - pointermin) / 2 + pointermin);
    }
    return pointermid;
}
/**
* Determine the common suffix of two strings.
* @param {string} text1 First string.
* @param {string} text2 Second string.
* @return {number} The number of characters common to the end of each string.
*/ function diff_commonSuffix(text1, text2) {
    // Quick check for common null cases.
    if (!text1 || !text2 || text1.charAt(text1.length - 1) !== text2.charAt(text2.length - 1)) return 0;
    // Binary search.
    // Performance analysis: https://neil.fraser.name/news/2007/10/09/
    let pointermin = 0;
    let pointermax = Math.min(text1.length, text2.length);
    let pointermid = pointermax;
    let pointerend = 0;
    while(pointermin < pointermid){
        if (text1.substring(text1.length - pointermid, text1.length - pointerend) === text2.substring(text2.length - pointermid, text2.length - pointerend)) {
            pointermin = pointermid;
            pointerend = pointermin;
        } else pointermax = pointermid;
        pointermid = Math.floor((pointermax - pointermin) / 2 + pointermin);
    }
    return pointermid;
}
/**
* Determine if the suffix of one string is the prefix of another.
* @param {string} text1 First string.
* @param {string} text2 Second string.
* @return {number} The number of characters common to the end of the first
*     string and the start of the second string.
* @private
*/ function diff_commonOverlap_(text1, text2) {
    // Cache the text lengths to prevent multiple calls.
    const text1_length = text1.length;
    const text2_length = text2.length;
    // Eliminate the null case.
    if (text1_length === 0 || text2_length === 0) return 0;
    // Truncate the longer string.
    if (text1_length > text2_length) text1 = text1.substring(text1_length - text2_length);
    else if (text1_length < text2_length) text2 = text2.substring(0, text1_length);
    const text_length = Math.min(text1_length, text2_length);
    // Quick check for the worst case.
    if (text1 === text2) return text_length;
    // Start by looking for a single character match
    // and increase length until no match is found.
    // Performance analysis: https://neil.fraser.name/news/2010/11/04/
    let best = 0;
    let length = 1;
    while(true){
        const pattern = text1.substring(text_length - length);
        const found = text2.indexOf(pattern);
        if (found === -1) return best;
        length += found;
        if (found === 0 || text1.substring(text_length - length) === text2.substring(0, length)) {
            best = length;
            length++;
        }
    }
}
/**
* Reduce the number of edits by eliminating semantically trivial equalities.
* @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
*/ function diff_cleanupSemantic(diffs) {
    let changes = false;
    const equalities = [];
    let equalitiesLength = 0;
    /** @type {?string} */ let lastEquality = null;
    // Always equal to diffs[equalities[equalitiesLength - 1]][1]
    let pointer = 0;
    // Number of characters that changed prior to the equality.
    let length_insertions1 = 0;
    let length_deletions1 = 0;
    // Number of characters that changed after the equality.
    let length_insertions2 = 0;
    let length_deletions2 = 0;
    while(pointer < diffs.length){
        if (diffs[pointer][0] === DIFF_EQUAL) {
            // Equality found.
            equalities[equalitiesLength++] = pointer;
            length_insertions1 = length_insertions2;
            length_deletions1 = length_deletions2;
            length_insertions2 = 0;
            length_deletions2 = 0;
            lastEquality = diffs[pointer][1];
        } else {
            // An insertion or deletion.
            if (diffs[pointer][0] === DIFF_INSERT) length_insertions2 += diffs[pointer][1].length;
            else length_deletions2 += diffs[pointer][1].length;
            // Eliminate an equality that is smaller or equal to the edits on both
            // sides of it.
            if (lastEquality && lastEquality.length <= Math.max(length_insertions1, length_deletions1) && lastEquality.length <= Math.max(length_insertions2, length_deletions2)) {
                // Duplicate record.
                diffs.splice(equalities[equalitiesLength - 1], 0, new Diff(DIFF_DELETE, lastEquality));
                // Change second copy to insert.
                diffs[equalities[equalitiesLength - 1] + 1][0] = DIFF_INSERT;
                // Throw away the equality we just deleted.
                equalitiesLength--;
                // Throw away the previous equality (it needs to be reevaluated).
                equalitiesLength--;
                pointer = equalitiesLength > 0 ? equalities[equalitiesLength - 1] : -1;
                length_insertions1 = 0;
                length_deletions1 = 0;
                length_insertions2 = 0;
                length_deletions2 = 0;
                lastEquality = null;
                changes = true;
            }
        }
        pointer++;
    }
    // Normalize the diff.
    if (changes) diff_cleanupMerge(diffs);
    diff_cleanupSemanticLossless(diffs);
    // Find any overlaps between deletions and insertions.
    // e.g: <del>abcxxx</del><ins>xxxdef</ins>
    //   -> <del>abc</del>xxx<ins>def</ins>
    // e.g: <del>xxxabc</del><ins>defxxx</ins>
    //   -> <ins>def</ins>xxx<del>abc</del>
    // Only extract an overlap if it is as big as the edit ahead or behind it.
    pointer = 1;
    while(pointer < diffs.length){
        if (diffs[pointer - 1][0] === DIFF_DELETE && diffs[pointer][0] === DIFF_INSERT) {
            const deletion = diffs[pointer - 1][1];
            const insertion = diffs[pointer][1];
            const overlap_length1 = diff_commonOverlap_(deletion, insertion);
            const overlap_length2 = diff_commonOverlap_(insertion, deletion);
            if (overlap_length1 >= overlap_length2) {
                if (overlap_length1 >= deletion.length / 2 || overlap_length1 >= insertion.length / 2) {
                    // Overlap found.  Insert an equality and trim the surrounding edits.
                    diffs.splice(pointer, 0, new Diff(DIFF_EQUAL, insertion.substring(0, overlap_length1)));
                    diffs[pointer - 1][1] = deletion.substring(0, deletion.length - overlap_length1);
                    diffs[pointer + 1][1] = insertion.substring(overlap_length1);
                    pointer++;
                }
            } else if (overlap_length2 >= deletion.length / 2 || overlap_length2 >= insertion.length / 2) {
                // Reverse overlap found.
                // Insert an equality and swap and trim the surrounding edits.
                diffs.splice(pointer, 0, new Diff(DIFF_EQUAL, deletion.substring(0, overlap_length2)));
                diffs[pointer - 1][0] = DIFF_INSERT;
                diffs[pointer - 1][1] = insertion.substring(0, insertion.length - overlap_length2);
                diffs[pointer + 1][0] = DIFF_DELETE;
                diffs[pointer + 1][1] = deletion.substring(overlap_length2);
                pointer++;
            }
            pointer++;
        }
        pointer++;
    }
}
// Define some regex patterns for matching boundaries.
const nonAlphaNumericRegex_ = /[^a-z0-9]/i;
const whitespaceRegex_ = /\s/;
const linebreakRegex_ = /[\r\n]/;
const blanklineEndRegex_ = /\n\r?\n$/;
const blanklineStartRegex_ = /^\r?\n\r?\n/;
/**
* Look for single edits surrounded on both sides by equalities
* which can be shifted sideways to align the edit to a word boundary.
* e.g: The c<ins>at c</ins>ame. -> The <ins>cat </ins>came.
* @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
*/ function diff_cleanupSemanticLossless(diffs) {
    let pointer = 1;
    // Intentionally ignore the first and last element (don't need checking).
    while(pointer < diffs.length - 1){
        if (diffs[pointer - 1][0] === DIFF_EQUAL && diffs[pointer + 1][0] === DIFF_EQUAL) {
            // This is a single edit surrounded by equalities.
            let equality1 = diffs[pointer - 1][1];
            let edit = diffs[pointer][1];
            let equality2 = diffs[pointer + 1][1];
            // First, shift the edit as far left as possible.
            const commonOffset = diff_commonSuffix(equality1, edit);
            if (commonOffset) {
                const commonString = edit.substring(edit.length - commonOffset);
                equality1 = equality1.substring(0, equality1.length - commonOffset);
                edit = commonString + edit.substring(0, edit.length - commonOffset);
                equality2 = commonString + equality2;
            }
            // Second, step character by character right, looking for the best fit.
            let bestEquality1 = equality1;
            let bestEdit = edit;
            let bestEquality2 = equality2;
            let bestScore = diff_cleanupSemanticScore_(equality1, edit) + diff_cleanupSemanticScore_(edit, equality2);
            while(edit.charAt(0) === equality2.charAt(0)){
                equality1 += edit.charAt(0);
                edit = edit.substring(1) + equality2.charAt(0);
                equality2 = equality2.substring(1);
                const score = diff_cleanupSemanticScore_(equality1, edit) + diff_cleanupSemanticScore_(edit, equality2);
                // The >= encourages trailing rather than leading whitespace on edits.
                if (score >= bestScore) {
                    bestScore = score;
                    bestEquality1 = equality1;
                    bestEdit = edit;
                    bestEquality2 = equality2;
                }
            }
            if (diffs[pointer - 1][1] !== bestEquality1) {
                // We have an improvement, save it back to the diff.
                if (bestEquality1) diffs[pointer - 1][1] = bestEquality1;
                else {
                    diffs.splice(pointer - 1, 1);
                    pointer--;
                }
                diffs[pointer][1] = bestEdit;
                if (bestEquality2) diffs[pointer + 1][1] = bestEquality2;
                else {
                    diffs.splice(pointer + 1, 1);
                    pointer--;
                }
            }
        }
        pointer++;
    }
}
/**
* Reorder and merge like edit sections.  Merge equalities.
* Any edit section can move as long as it doesn't cross an equality.
* @param {!Array.<!diff_match_patch.Diff>} diffs Array of diff tuples.
*/ function diff_cleanupMerge(diffs) {
    // Add a dummy entry at the end.
    diffs.push(new Diff(DIFF_EQUAL, ""));
    let pointer = 0;
    let count_delete = 0;
    let count_insert = 0;
    let text_delete = "";
    let text_insert = "";
    let commonlength;
    while(pointer < diffs.length)switch(diffs[pointer][0]){
        case DIFF_INSERT:
            count_insert++;
            text_insert += diffs[pointer][1];
            pointer++;
            break;
        case DIFF_DELETE:
            count_delete++;
            text_delete += diffs[pointer][1];
            pointer++;
            break;
        case DIFF_EQUAL:
            // Upon reaching an equality, check for prior redundancies.
            if (count_delete + count_insert > 1) {
                if (count_delete !== 0 && count_insert !== 0) {
                    // Factor out any common prefixes.
                    commonlength = diff_commonPrefix(text_insert, text_delete);
                    if (commonlength !== 0) {
                        if (pointer - count_delete - count_insert > 0 && diffs[pointer - count_delete - count_insert - 1][0] === DIFF_EQUAL) diffs[pointer - count_delete - count_insert - 1][1] += text_insert.substring(0, commonlength);
                        else {
                            diffs.splice(0, 0, new Diff(DIFF_EQUAL, text_insert.substring(0, commonlength)));
                            pointer++;
                        }
                        text_insert = text_insert.substring(commonlength);
                        text_delete = text_delete.substring(commonlength);
                    }
                    // Factor out any common suffixes.
                    commonlength = diff_commonSuffix(text_insert, text_delete);
                    if (commonlength !== 0) {
                        diffs[pointer][1] = text_insert.substring(text_insert.length - commonlength) + diffs[pointer][1];
                        text_insert = text_insert.substring(0, text_insert.length - commonlength);
                        text_delete = text_delete.substring(0, text_delete.length - commonlength);
                    }
                }
                // Delete the offending records and add the merged ones.
                pointer -= count_delete + count_insert;
                diffs.splice(pointer, count_delete + count_insert);
                if (text_delete.length) {
                    diffs.splice(pointer, 0, new Diff(DIFF_DELETE, text_delete));
                    pointer++;
                }
                if (text_insert.length) {
                    diffs.splice(pointer, 0, new Diff(DIFF_INSERT, text_insert));
                    pointer++;
                }
                pointer++;
            } else if (pointer !== 0 && diffs[pointer - 1][0] === DIFF_EQUAL) {
                // Merge this equality with the previous one.
                diffs[pointer - 1][1] += diffs[pointer][1];
                diffs.splice(pointer, 1);
            } else pointer++;
            count_insert = 0;
            count_delete = 0;
            text_delete = "";
            text_insert = "";
    }
    if (diffs.at(-1)?.[1] === "") diffs.pop();
    // Second pass: look for single edits surrounded on both sides by equalities
    // which can be shifted sideways to eliminate an equality.
    // e.g: A<ins>BA</ins>C -> <ins>AB</ins>AC
    let changes = false;
    pointer = 1;
    // Intentionally ignore the first and last element (don't need checking).
    while(pointer < diffs.length - 1){
        if (diffs[pointer - 1][0] === DIFF_EQUAL && diffs[pointer + 1][0] === DIFF_EQUAL) {
            // This is a single edit surrounded by equalities.
            if (diffs[pointer][1].substring(diffs[pointer][1].length - diffs[pointer - 1][1].length) === diffs[pointer - 1][1]) {
                // Shift the edit over the previous equality.
                diffs[pointer][1] = diffs[pointer - 1][1] + diffs[pointer][1].substring(0, diffs[pointer][1].length - diffs[pointer - 1][1].length);
                diffs[pointer + 1][1] = diffs[pointer - 1][1] + diffs[pointer + 1][1];
                diffs.splice(pointer - 1, 1);
                changes = true;
            } else if (diffs[pointer][1].substring(0, diffs[pointer + 1][1].length) === diffs[pointer + 1][1]) {
                // Shift the edit over the next equality.
                diffs[pointer - 1][1] += diffs[pointer + 1][1];
                diffs[pointer][1] = diffs[pointer][1].substring(diffs[pointer + 1][1].length) + diffs[pointer + 1][1];
                diffs.splice(pointer + 1, 1);
                changes = true;
            }
        }
        pointer++;
    }
    // If shifts were made, the diff needs reordering and another shift sweep.
    if (changes) diff_cleanupMerge(diffs);
}
/**
* Given two strings, compute a score representing whether the internal
* boundary falls on logical boundaries.
* Scores range from 6 (best) to 0 (worst).
* Closure, but does not reference any external variables.
* @param {string} one First string.
* @param {string} two Second string.
* @return {number} The score.
* @private
*/ function diff_cleanupSemanticScore_(one, two) {
    if (!one || !two) // Edges are the best.
    return 6;
    // Each port of this function behaves slightly differently due to
    // subtle differences in each language's definition of things like
    // 'whitespace'.  Since this function's purpose is largely cosmetic,
    // the choice has been made to use each language's native features
    // rather than force total conformity.
    const char1 = one.charAt(one.length - 1);
    const char2 = two.charAt(0);
    const nonAlphaNumeric1 = char1.match(nonAlphaNumericRegex_);
    const nonAlphaNumeric2 = char2.match(nonAlphaNumericRegex_);
    const whitespace1 = nonAlphaNumeric1 && char1.match(whitespaceRegex_);
    const whitespace2 = nonAlphaNumeric2 && char2.match(whitespaceRegex_);
    const lineBreak1 = whitespace1 && char1.match(linebreakRegex_);
    const lineBreak2 = whitespace2 && char2.match(linebreakRegex_);
    const blankLine1 = lineBreak1 && one.match(blanklineEndRegex_);
    const blankLine2 = lineBreak2 && two.match(blanklineStartRegex_);
    if (blankLine1 || blankLine2) // Five points for blank lines.
    return 5;
    else if (lineBreak1 || lineBreak2) // Four points for line breaks.
    return 4;
    else if (nonAlphaNumeric1 && !whitespace1 && whitespace2) // Three points for end of sentences.
    return 3;
    else if (whitespace1 || whitespace2) // Two points for whitespace.
    return 2;
    else if (nonAlphaNumeric1 || nonAlphaNumeric2) // One point for non-alphanumeric.
    return 1;
    return 0;
}
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/ const NO_DIFF_MESSAGE = "Compared values have no visual difference.";
const SIMILAR_MESSAGE = "Compared values serialize to the same structure.\nPrinting internal object structure without calling `toJSON` instead.";
function formatTrailingSpaces(line, trailingSpaceFormatter) {
    return line.replace(/\s+$/, (match)=>trailingSpaceFormatter(match));
}
function printDiffLine(line, isFirstOrLast, color, indicator, trailingSpaceFormatter, emptyFirstOrLastLinePlaceholder) {
    return line.length !== 0 ? color(`${indicator} ${formatTrailingSpaces(line, trailingSpaceFormatter)}`) : indicator !== " " ? color(indicator) : isFirstOrLast && emptyFirstOrLastLinePlaceholder.length !== 0 ? color(`${indicator} ${emptyFirstOrLastLinePlaceholder}`) : "";
}
function printDeleteLine(line, isFirstOrLast, { aColor, aIndicator, changeLineTrailingSpaceColor, emptyFirstOrLastLinePlaceholder }) {
    return printDiffLine(line, isFirstOrLast, aColor, aIndicator, changeLineTrailingSpaceColor, emptyFirstOrLastLinePlaceholder);
}
function printInsertLine(line, isFirstOrLast, { bColor, bIndicator, changeLineTrailingSpaceColor, emptyFirstOrLastLinePlaceholder }) {
    return printDiffLine(line, isFirstOrLast, bColor, bIndicator, changeLineTrailingSpaceColor, emptyFirstOrLastLinePlaceholder);
}
function printCommonLine(line, isFirstOrLast, { commonColor, commonIndicator, commonLineTrailingSpaceColor, emptyFirstOrLastLinePlaceholder }) {
    return printDiffLine(line, isFirstOrLast, commonColor, commonIndicator, commonLineTrailingSpaceColor, emptyFirstOrLastLinePlaceholder);
}
// In GNU diff format, indexes are one-based instead of zero-based.
function createPatchMark(aStart, aEnd, bStart, bEnd, { patchColor }) {
    return patchColor(`@@ -${aStart + 1},${aEnd - aStart} +${bStart + 1},${bEnd - bStart} @@`);
}
// jest --no-expand
//
// Given array of aligned strings with inverse highlight formatting,
// return joined lines with diff formatting (and patch marks, if needed).
function joinAlignedDiffsNoExpand(diffs, options) {
    const iLength = diffs.length;
    const nContextLines = options.contextLines;
    const nContextLines2 = nContextLines + nContextLines;
    // First pass: count output lines and see if it has patches.
    let jLength = iLength;
    let hasExcessAtStartOrEnd = false;
    let nExcessesBetweenChanges = 0;
    let i = 0;
    while(i !== iLength){
        const iStart = i;
        while(i !== iLength && diffs[i][0] === DIFF_EQUAL)i += 1;
        if (iStart !== i) {
            if (iStart === 0) {
                // at start
                if (i > nContextLines) {
                    jLength -= i - nContextLines;
                    hasExcessAtStartOrEnd = true;
                }
            } else if (i === iLength) {
                // at end
                const n = i - iStart;
                if (n > nContextLines) {
                    jLength -= n - nContextLines;
                    hasExcessAtStartOrEnd = true;
                }
            } else {
                // between changes
                const n = i - iStart;
                if (n > nContextLines2) {
                    jLength -= n - nContextLines2;
                    nExcessesBetweenChanges += 1;
                }
            }
        }
        while(i !== iLength && diffs[i][0] !== DIFF_EQUAL)i += 1;
    }
    const hasPatch = nExcessesBetweenChanges !== 0 || hasExcessAtStartOrEnd;
    if (nExcessesBetweenChanges !== 0) jLength += nExcessesBetweenChanges + 1;
    else if (hasExcessAtStartOrEnd) jLength += 1;
    const jLast = jLength - 1;
    const lines = [];
    let jPatchMark = 0;
    if (hasPatch) lines.push("");
    // Indexes of expected or received lines in current patch:
    let aStart = 0;
    let bStart = 0;
    let aEnd = 0;
    let bEnd = 0;
    const pushCommonLine = (line)=>{
        const j = lines.length;
        lines.push(printCommonLine(line, j === 0 || j === jLast, options));
        aEnd += 1;
        bEnd += 1;
    };
    const pushDeleteLine = (line)=>{
        const j = lines.length;
        lines.push(printDeleteLine(line, j === 0 || j === jLast, options));
        aEnd += 1;
    };
    const pushInsertLine = (line)=>{
        const j = lines.length;
        lines.push(printInsertLine(line, j === 0 || j === jLast, options));
        bEnd += 1;
    };
    // Second pass: push lines with diff formatting (and patch marks, if needed).
    i = 0;
    while(i !== iLength){
        let iStart = i;
        while(i !== iLength && diffs[i][0] === DIFF_EQUAL)i += 1;
        if (iStart !== i) {
            if (iStart === 0) {
                // at beginning
                if (i > nContextLines) {
                    iStart = i - nContextLines;
                    aStart = iStart;
                    bStart = iStart;
                    aEnd = aStart;
                    bEnd = bStart;
                }
                for(let iCommon = iStart; iCommon !== i; iCommon += 1)pushCommonLine(diffs[iCommon][1]);
            } else if (i === iLength) {
                // at end
                const iEnd = i - iStart > nContextLines ? iStart + nContextLines : i;
                for(let iCommon = iStart; iCommon !== iEnd; iCommon += 1)pushCommonLine(diffs[iCommon][1]);
            } else {
                // between changes
                const nCommon = i - iStart;
                if (nCommon > nContextLines2) {
                    const iEnd = iStart + nContextLines;
                    for(let iCommon = iStart; iCommon !== iEnd; iCommon += 1)pushCommonLine(diffs[iCommon][1]);
                    lines[jPatchMark] = createPatchMark(aStart, aEnd, bStart, bEnd, options);
                    jPatchMark = lines.length;
                    lines.push("");
                    const nOmit = nCommon - nContextLines2;
                    aStart = aEnd + nOmit;
                    bStart = bEnd + nOmit;
                    aEnd = aStart;
                    bEnd = bStart;
                    for(let iCommon = i - nContextLines; iCommon !== i; iCommon += 1)pushCommonLine(diffs[iCommon][1]);
                } else for(let iCommon = iStart; iCommon !== i; iCommon += 1)pushCommonLine(diffs[iCommon][1]);
            }
        }
        while(i !== iLength && diffs[i][0] === DIFF_DELETE){
            pushDeleteLine(diffs[i][1]);
            i += 1;
        }
        while(i !== iLength && diffs[i][0] === DIFF_INSERT){
            pushInsertLine(diffs[i][1]);
            i += 1;
        }
    }
    if (hasPatch) lines[jPatchMark] = createPatchMark(aStart, aEnd, bStart, bEnd, options);
    return lines.join("\n");
}
// jest --expand
//
// Given array of aligned strings with inverse highlight formatting,
// return joined lines with diff formatting.
function joinAlignedDiffsExpand(diffs, options) {
    return diffs.map((diff, i, diffs)=>{
        const line = diff[1];
        const isFirstOrLast = i === 0 || i === diffs.length - 1;
        switch(diff[0]){
            case DIFF_DELETE:
                return printDeleteLine(line, isFirstOrLast, options);
            case DIFF_INSERT:
                return printInsertLine(line, isFirstOrLast, options);
            default:
                return printCommonLine(line, isFirstOrLast, options);
        }
    }).join("\n");
}
const noColor = (string)=>string;
const DIFF_CONTEXT_DEFAULT = 5;
const DIFF_TRUNCATE_THRESHOLD_DEFAULT = 0;
function getDefaultOptions() {
    return {
        aAnnotation: "Expected",
        aColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].green,
        aIndicator: "-",
        bAnnotation: "Received",
        bColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].red,
        bIndicator: "+",
        changeColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].inverse,
        changeLineTrailingSpaceColor: noColor,
        commonColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].dim,
        commonIndicator: " ",
        commonLineTrailingSpaceColor: noColor,
        compareKeys: void 0,
        contextLines: DIFF_CONTEXT_DEFAULT,
        emptyFirstOrLastLinePlaceholder: "",
        expand: false,
        includeChangeCounts: false,
        omitAnnotationLines: false,
        patchColor: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].yellow,
        printBasicPrototype: false,
        truncateThreshold: DIFF_TRUNCATE_THRESHOLD_DEFAULT,
        truncateAnnotation: "... Diff result is truncated",
        truncateAnnotationColor: noColor
    };
}
function getCompareKeys(compareKeys) {
    return compareKeys && typeof compareKeys === "function" ? compareKeys : void 0;
}
function getContextLines(contextLines) {
    return typeof contextLines === "number" && Number.isSafeInteger(contextLines) && contextLines >= 0 ? contextLines : DIFF_CONTEXT_DEFAULT;
}
// Pure function returns options with all properties.
function normalizeDiffOptions(options = {}) {
    return {
        ...getDefaultOptions(),
        ...options,
        compareKeys: getCompareKeys(options.compareKeys),
        contextLines: getContextLines(options.contextLines)
    };
}
function isEmptyString(lines) {
    return lines.length === 1 && lines[0].length === 0;
}
function countChanges(diffs) {
    let a = 0;
    let b = 0;
    diffs.forEach((diff)=>{
        switch(diff[0]){
            case DIFF_DELETE:
                a += 1;
                break;
            case DIFF_INSERT:
                b += 1;
        }
    });
    return {
        a,
        b
    };
}
function printAnnotation({ aAnnotation, aColor, aIndicator, bAnnotation, bColor, bIndicator, includeChangeCounts, omitAnnotationLines }, changeCounts) {
    if (omitAnnotationLines) return "";
    let aRest = "";
    let bRest = "";
    if (includeChangeCounts) {
        const aCount = String(changeCounts.a);
        const bCount = String(changeCounts.b);
        // Padding right aligns the ends of the annotations.
        const baAnnotationLengthDiff = bAnnotation.length - aAnnotation.length;
        const aAnnotationPadding = " ".repeat(Math.max(0, baAnnotationLengthDiff));
        const bAnnotationPadding = " ".repeat(Math.max(0, -baAnnotationLengthDiff));
        // Padding left aligns the ends of the counts.
        const baCountLengthDiff = bCount.length - aCount.length;
        const aCountPadding = " ".repeat(Math.max(0, baCountLengthDiff));
        const bCountPadding = " ".repeat(Math.max(0, -baCountLengthDiff));
        aRest = `${aAnnotationPadding}  ${aIndicator} ${aCountPadding}${aCount}`;
        bRest = `${bAnnotationPadding}  ${bIndicator} ${bCountPadding}${bCount}`;
    }
    const a = `${aIndicator} ${aAnnotation}${aRest}`;
    const b = `${bIndicator} ${bAnnotation}${bRest}`;
    return `${aColor(a)}\n${bColor(b)}\n\n`;
}
function printDiffLines(diffs, truncated, options) {
    return printAnnotation(options, countChanges(diffs)) + (options.expand ? joinAlignedDiffsExpand(diffs, options) : joinAlignedDiffsNoExpand(diffs, options)) + (truncated ? options.truncateAnnotationColor(`\n${options.truncateAnnotation}`) : "");
}
// Compare two arrays of strings line-by-line. Format as comparison lines.
function diffLinesUnified(aLines, bLines, options) {
    const normalizedOptions = normalizeDiffOptions(options);
    const [diffs, truncated] = diffLinesRaw(isEmptyString(aLines) ? [] : aLines, isEmptyString(bLines) ? [] : bLines, normalizedOptions);
    return printDiffLines(diffs, truncated, normalizedOptions);
}
// Given two pairs of arrays of strings:
// Compare the pair of comparison arrays line-by-line.
// Format the corresponding lines in the pair of displayable arrays.
function diffLinesUnified2(aLinesDisplay, bLinesDisplay, aLinesCompare, bLinesCompare, options) {
    if (isEmptyString(aLinesDisplay) && isEmptyString(aLinesCompare)) {
        aLinesDisplay = [];
        aLinesCompare = [];
    }
    if (isEmptyString(bLinesDisplay) && isEmptyString(bLinesCompare)) {
        bLinesDisplay = [];
        bLinesCompare = [];
    }
    if (aLinesDisplay.length !== aLinesCompare.length || bLinesDisplay.length !== bLinesCompare.length) // Fall back to diff of display lines.
    return diffLinesUnified(aLinesDisplay, bLinesDisplay, options);
    const [diffs, truncated] = diffLinesRaw(aLinesCompare, bLinesCompare, options);
    // Replace comparison lines with displayable lines.
    let aIndex = 0;
    let bIndex = 0;
    diffs.forEach((diff)=>{
        switch(diff[0]){
            case DIFF_DELETE:
                diff[1] = aLinesDisplay[aIndex];
                aIndex += 1;
                break;
            case DIFF_INSERT:
                diff[1] = bLinesDisplay[bIndex];
                bIndex += 1;
                break;
            default:
                diff[1] = bLinesDisplay[bIndex];
                aIndex += 1;
                bIndex += 1;
        }
    });
    return printDiffLines(diffs, truncated, normalizeDiffOptions(options));
}
// Compare two arrays of strings line-by-line.
function diffLinesRaw(aLines, bLines, options) {
    const truncate = options?.truncateThreshold ?? false;
    const truncateThreshold = Math.max(Math.floor(options?.truncateThreshold ?? 0), 0);
    const aLength = truncate ? Math.min(aLines.length, truncateThreshold) : aLines.length;
    const bLength = truncate ? Math.min(bLines.length, truncateThreshold) : bLines.length;
    const truncated = aLength !== aLines.length || bLength !== bLines.length;
    const isCommon = (aIndex, bIndex)=>aLines[aIndex] === bLines[bIndex];
    const diffs = [];
    let aIndex = 0;
    let bIndex = 0;
    const foundSubsequence = (nCommon, aCommon, bCommon)=>{
        for(; aIndex !== aCommon; aIndex += 1)diffs.push(new Diff(DIFF_DELETE, aLines[aIndex]));
        for(; bIndex !== bCommon; bIndex += 1)diffs.push(new Diff(DIFF_INSERT, bLines[bIndex]));
        for(; nCommon !== 0; nCommon -= 1, aIndex += 1, bIndex += 1)diffs.push(new Diff(DIFF_EQUAL, bLines[bIndex]));
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"])(aLength, bLength, isCommon, foundSubsequence);
    // After the last common subsequence, push remaining change items.
    for(; aIndex !== aLength; aIndex += 1)diffs.push(new Diff(DIFF_DELETE, aLines[aIndex]));
    for(; bIndex !== bLength; bIndex += 1)diffs.push(new Diff(DIFF_INSERT, bLines[bIndex]));
    return [
        diffs,
        truncated
    ];
}
// get the type of a value with handling the edge cases like `typeof []`
// and `typeof null`
function getType(value) {
    if (value === void 0) return "undefined";
    else if (value === null) return "null";
    else if (Array.isArray(value)) return "array";
    else if (typeof value === "boolean") return "boolean";
    else if (typeof value === "function") return "function";
    else if (typeof value === "number") return "number";
    else if (typeof value === "string") return "string";
    else if (typeof value === "bigint") return "bigint";
    else if (typeof value === "object") {
        if (value != null) {
            if (value.constructor === RegExp) return "regexp";
            else if (value.constructor === Map) return "map";
            else if (value.constructor === Set) return "set";
            else if (value.constructor === Date) return "date";
        }
        return "object";
    } else if (typeof value === "symbol") return "symbol";
    throw new Error(`value of unknown type: ${value}`);
}
// platforms compatible
function getNewLineSymbol(string) {
    return string.includes("\r\n") ? "\r\n" : "\n";
}
function diffStrings(a, b, options) {
    const truncate = options?.truncateThreshold ?? false;
    const truncateThreshold = Math.max(Math.floor(options?.truncateThreshold ?? 0), 0);
    let aLength = a.length;
    let bLength = b.length;
    if (truncate) {
        const aMultipleLines = a.includes("\n");
        const bMultipleLines = b.includes("\n");
        const aNewLineSymbol = getNewLineSymbol(a);
        const bNewLineSymbol = getNewLineSymbol(b);
        // multiple-lines string expects a newline to be appended at the end
        const _a = aMultipleLines ? `${a.split(aNewLineSymbol, truncateThreshold).join(aNewLineSymbol)}\n` : a;
        const _b = bMultipleLines ? `${b.split(bNewLineSymbol, truncateThreshold).join(bNewLineSymbol)}\n` : b;
        aLength = _a.length;
        bLength = _b.length;
    }
    const truncated = aLength !== a.length || bLength !== b.length;
    const isCommon = (aIndex, bIndex)=>a[aIndex] === b[bIndex];
    let aIndex = 0;
    let bIndex = 0;
    const diffs = [];
    const foundSubsequence = (nCommon, aCommon, bCommon)=>{
        if (aIndex !== aCommon) diffs.push(new Diff(DIFF_DELETE, a.slice(aIndex, aCommon)));
        if (bIndex !== bCommon) diffs.push(new Diff(DIFF_INSERT, b.slice(bIndex, bCommon)));
        aIndex = aCommon + nCommon;
        bIndex = bCommon + nCommon;
        diffs.push(new Diff(DIFF_EQUAL, b.slice(bCommon, bIndex)));
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["d"])(aLength, bLength, isCommon, foundSubsequence);
    // After the last common subsequence, push remaining change items.
    if (aIndex !== aLength) diffs.push(new Diff(DIFF_DELETE, a.slice(aIndex)));
    if (bIndex !== bLength) diffs.push(new Diff(DIFF_INSERT, b.slice(bIndex)));
    return [
        diffs,
        truncated
    ];
}
// Given change op and array of diffs, return concatenated string:
// * include common strings
// * include change strings which have argument op with changeColor
// * exclude change strings which have opposite op
function concatenateRelevantDiffs(op, diffs, changeColor) {
    return diffs.reduce((reduced, diff)=>reduced + (diff[0] === DIFF_EQUAL ? diff[1] : diff[0] === op && diff[1].length !== 0 ? changeColor(diff[1]) : ""), "");
}
// Encapsulate change lines until either a common newline or the end.
class ChangeBuffer {
    op;
    line;
    lines;
    changeColor;
    constructor(op, changeColor){
        this.op = op;
        this.line = [];
        this.lines = [];
        this.changeColor = changeColor;
    }
    pushSubstring(substring) {
        this.pushDiff(new Diff(this.op, substring));
    }
    pushLine() {
        // Assume call only if line has at least one diff,
        // therefore an empty line must have a diff which has an empty string.
        // If line has multiple diffs, then assume it has a common diff,
        // therefore change diffs have change color;
        // otherwise then it has line color only.
        this.lines.push(this.line.length !== 1 ? new Diff(this.op, concatenateRelevantDiffs(this.op, this.line, this.changeColor)) : this.line[0][0] === this.op ? this.line[0] : new Diff(this.op, this.line[0][1]));
        this.line.length = 0;
    }
    isLineEmpty() {
        return this.line.length === 0;
    }
    // Minor input to buffer.
    pushDiff(diff) {
        this.line.push(diff);
    }
    // Main input to buffer.
    align(diff) {
        const string = diff[1];
        if (string.includes("\n")) {
            const substrings = string.split("\n");
            const iLast = substrings.length - 1;
            substrings.forEach((substring, i)=>{
                if (i < iLast) {
                    // The first substring completes the current change line.
                    // A middle substring is a change line.
                    this.pushSubstring(substring);
                    this.pushLine();
                } else if (substring.length !== 0) // The last substring starts a change line, if it is not empty.
                // Important: This non-empty condition also automatically omits
                // the newline appended to the end of expected and received strings.
                this.pushSubstring(substring);
            });
        } else // Append non-multiline string to current change line.
        this.pushDiff(diff);
    }
    // Output from buffer.
    moveLinesTo(lines) {
        if (!this.isLineEmpty()) this.pushLine();
        lines.push(...this.lines);
        this.lines.length = 0;
    }
}
// Encapsulate common and change lines.
class CommonBuffer {
    deleteBuffer;
    insertBuffer;
    lines;
    constructor(deleteBuffer, insertBuffer){
        this.deleteBuffer = deleteBuffer;
        this.insertBuffer = insertBuffer;
        this.lines = [];
    }
    pushDiffCommonLine(diff) {
        this.lines.push(diff);
    }
    pushDiffChangeLines(diff) {
        const isDiffEmpty = diff[1].length === 0;
        // An empty diff string is redundant, unless a change line is empty.
        if (!isDiffEmpty || this.deleteBuffer.isLineEmpty()) this.deleteBuffer.pushDiff(diff);
        if (!isDiffEmpty || this.insertBuffer.isLineEmpty()) this.insertBuffer.pushDiff(diff);
    }
    flushChangeLines() {
        this.deleteBuffer.moveLinesTo(this.lines);
        this.insertBuffer.moveLinesTo(this.lines);
    }
    // Input to buffer.
    align(diff) {
        const op = diff[0];
        const string = diff[1];
        if (string.includes("\n")) {
            const substrings = string.split("\n");
            const iLast = substrings.length - 1;
            substrings.forEach((substring, i)=>{
                if (i === 0) {
                    const subdiff = new Diff(op, substring);
                    if (this.deleteBuffer.isLineEmpty() && this.insertBuffer.isLineEmpty()) {
                        // If both current change lines are empty,
                        // then the first substring is a common line.
                        this.flushChangeLines();
                        this.pushDiffCommonLine(subdiff);
                    } else {
                        // If either current change line is non-empty,
                        // then the first substring completes the change lines.
                        this.pushDiffChangeLines(subdiff);
                        this.flushChangeLines();
                    }
                } else if (i < iLast) // A middle substring is a common line.
                this.pushDiffCommonLine(new Diff(op, substring));
                else if (substring.length !== 0) // The last substring starts a change line, if it is not empty.
                // Important: This non-empty condition also automatically omits
                // the newline appended to the end of expected and received strings.
                this.pushDiffChangeLines(new Diff(op, substring));
            });
        } else // Append non-multiline string to current change lines.
        // Important: It cannot be at the end following empty change lines,
        // because newline appended to the end of expected and received strings.
        this.pushDiffChangeLines(diff);
    }
    // Output from buffer.
    getLines() {
        this.flushChangeLines();
        return this.lines;
    }
}
// Given diffs from expected and received strings,
// return new array of diffs split or joined into lines.
//
// To correctly align a change line at the end, the algorithm:
// * assumes that a newline was appended to the strings
// * omits the last newline from the output array
//
// Assume the function is not called:
// * if either expected or received is empty string
// * if neither expected nor received is multiline string
function getAlignedDiffs(diffs, changeColor) {
    const deleteBuffer = new ChangeBuffer(DIFF_DELETE, changeColor);
    const insertBuffer = new ChangeBuffer(DIFF_INSERT, changeColor);
    const commonBuffer = new CommonBuffer(deleteBuffer, insertBuffer);
    diffs.forEach((diff)=>{
        switch(diff[0]){
            case DIFF_DELETE:
                deleteBuffer.align(diff);
                break;
            case DIFF_INSERT:
                insertBuffer.align(diff);
                break;
            default:
                commonBuffer.align(diff);
        }
    });
    return commonBuffer.getLines();
}
function hasCommonDiff(diffs, isMultiline) {
    if (isMultiline) {
        // Important: Ignore common newline that was appended to multiline strings!
        const iLast = diffs.length - 1;
        return diffs.some((diff, i)=>diff[0] === DIFF_EQUAL && (i !== iLast || diff[1] !== "\n"));
    }
    return diffs.some((diff)=>diff[0] === DIFF_EQUAL);
}
// Compare two strings character-by-character.
// Format as comparison lines in which changed substrings have inverse colors.
function diffStringsUnified(a, b, options) {
    if (a !== b && a.length !== 0 && b.length !== 0) {
        const isMultiline = a.includes("\n") || b.includes("\n");
        // getAlignedDiffs assumes that a newline was appended to the strings.
        const [diffs, truncated] = diffStringsRaw(isMultiline ? `${a}\n` : a, isMultiline ? `${b}\n` : b, true, options);
        if (hasCommonDiff(diffs, isMultiline)) {
            const optionsNormalized = normalizeDiffOptions(options);
            const lines = getAlignedDiffs(diffs, optionsNormalized.changeColor);
            return printDiffLines(lines, truncated, optionsNormalized);
        }
    }
    // Fall back to line-by-line diff.
    return diffLinesUnified(a.split("\n"), b.split("\n"), options);
}
// Compare two strings character-by-character.
// Optionally clean up small common substrings, also known as chaff.
function diffStringsRaw(a, b, cleanup, options) {
    const [diffs, truncated] = diffStrings(a, b, options);
    diff_cleanupSemantic(diffs);
    return [
        diffs,
        truncated
    ];
}
function getCommonMessage(message, options) {
    const { commonColor } = normalizeDiffOptions(options);
    return commonColor(message);
}
const { AsymmetricMatcher, DOMCollection, DOMElement, Immutable, ReactElement, ReactTestComponent } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"];
const PLUGINS = [
    ReactTestComponent,
    ReactElement,
    DOMElement,
    DOMCollection,
    Immutable,
    AsymmetricMatcher,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"].Error
];
const FORMAT_OPTIONS = {
    maxDepth: 20,
    plugins: PLUGINS
};
const FALLBACK_FORMAT_OPTIONS = {
    callToJSON: false,
    maxDepth: 8,
    plugins: PLUGINS
};
const DEFAULT_MEMORIZE = (_, v)=>v;
// Generate a string that will highlight the difference between two values
// with green and red. (similar to how github does code diffing)
/**
* @param a Expected value
* @param b Received value
* @param options Diff options
* @returns {string | null} a string diff
*/ function diff(a, b, options, memorize = DEFAULT_MEMORIZE) {
    if (Object.is(a, b)) return "";
    const aType = getType(a);
    let expectedType = aType;
    let omitDifference = false;
    if (aType === "object" && typeof a.asymmetricMatch === "function") {
        if (a.$$typeof !== Symbol.for("jest.asymmetricMatcher")) // Do not know expected type of user-defined asymmetric matcher.
        return;
        if (typeof a.getExpectedType !== "function") // For example, expect.anything() matches either null or undefined
        return;
        expectedType = a.getExpectedType();
        // Primitive types boolean and number omit difference below.
        // For example, omit difference for expect.stringMatching(regexp)
        omitDifference = expectedType === "string";
    }
    if (expectedType !== getType(b)) {
        const { aAnnotation, aColor, aIndicator, bAnnotation, bColor, bIndicator } = normalizeDiffOptions(options);
        const formatOptions = getFormatOptions(FALLBACK_FORMAT_OPTIONS, options);
        let aDisplay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(a, formatOptions);
        let bDisplay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(b, formatOptions);
        // even if prettyFormat prints successfully big objects,
        // large string can choke later on (concatenation? RPC?),
        // so truncate it to a reasonable length here.
        // (For example, playwright's ElementHandle can become about 200_000_000 length string)
        const MAX_LENGTH = 1e5;
        function truncate(s) {
            return s.length <= MAX_LENGTH ? s : `${s.slice(0, MAX_LENGTH)}...`;
        }
        aDisplay = memorize("expected", truncate(aDisplay));
        bDisplay = memorize("actual", truncate(bDisplay));
        return `${`${aColor(`${aIndicator} ${aAnnotation}:`)}\n${aDisplay}`}\n\n${`${bColor(`${bIndicator} ${bAnnotation}:`)}\n${bDisplay}`}`;
    }
    if (omitDifference) return;
    switch(aType){
        case "string":
            return diffLinesUnified(a.split("\n"), b.split("\n"), options);
        case "boolean":
        case "number":
            return comparePrimitive(a, b, options, memorize);
        case "map":
            return compareObjects(sortMap(a), sortMap(b), options, memorize);
        case "set":
            return compareObjects(sortSet(a), sortSet(b), options, memorize);
        default:
            return compareObjects(a, b, options, memorize);
    }
}
function createMemorize(memory) {
    return (pointer, stringifiedValue)=>{
        memory[pointer] = stringifiedValue;
        return stringifiedValue;
    };
}
function comparePrimitive(a, b, options, memorize = DEFAULT_MEMORIZE) {
    const aFormat = memorize("expected", (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(a, FORMAT_OPTIONS));
    const bFormat = memorize("actual", (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(b, FORMAT_OPTIONS));
    return aFormat === bFormat ? "" : diffLinesUnified(aFormat.split("\n"), bFormat.split("\n"), options);
}
function sortMap(map) {
    return new Map(Array.from(map.entries()).sort());
}
function sortSet(set) {
    return new Set(Array.from(set.values()).sort());
}
function compareObjects(a, b, options, memorize = DEFAULT_MEMORIZE) {
    let difference;
    let hasThrown = false;
    try {
        difference = getObjectsDifference(a, b, getFormatOptions(FORMAT_OPTIONS, options), options, memorize);
    } catch  {
        hasThrown = true;
    }
    const noDiffMessage = getCommonMessage(NO_DIFF_MESSAGE, options);
    // If the comparison yields no results, compare again but this time
    // without calling `toJSON`. It's also possible that toJSON might throw.
    if (difference === void 0 || difference === noDiffMessage) {
        difference = getObjectsDifference(a, b, getFormatOptions(FALLBACK_FORMAT_OPTIONS, options), options, memorize);
        if (difference !== noDiffMessage && !hasThrown) difference = `${getCommonMessage(SIMILAR_MESSAGE, options)}\n\n${difference}`;
    }
    return difference;
}
function getDefaultFormatOptions(options) {
    return getFormatOptions(FORMAT_OPTIONS, options);
}
function getFormatOptions(formatOptions, options) {
    const { compareKeys, printBasicPrototype, maxDepth } = normalizeDiffOptions(options);
    return {
        ...formatOptions,
        compareKeys,
        printBasicPrototype,
        maxDepth: maxDepth ?? formatOptions.maxDepth
    };
}
function getObjectsDifference(a, b, formatOptions, options, memorize = DEFAULT_MEMORIZE) {
    const formatOptionsZeroIndent = {
        ...formatOptions,
        indent: 0
    };
    const aCompare = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(a, formatOptionsZeroIndent);
    const bCompare = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(b, formatOptionsZeroIndent);
    if (aCompare === bCompare) return getCommonMessage(NO_DIFF_MESSAGE, options);
    else {
        const aDisplay = memorize("expected", (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(a, formatOptions));
        const bDisplay = memorize("actual", (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(b, formatOptions));
        return diffLinesUnified2(aDisplay.split("\n"), bDisplay.split("\n"), aCompare.split("\n"), bCompare.split("\n"), options);
    }
}
const MAX_DIFF_STRING_LENGTH = 2e4;
function isAsymmetricMatcher(data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(data) === "Object" && typeof data.asymmetricMatch === "function";
}
function isReplaceable(obj1, obj2) {
    const obj1Type = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(obj1);
    return obj1Type === (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(obj2) && (obj1Type === "Object" || obj1Type === "Array");
}
function printDiffOrStringify(received, expected, options, memory) {
    const { aAnnotation, bAnnotation } = normalizeDiffOptions(options);
    if (typeof expected === "string" && typeof received === "string" && expected.length > 0 && received.length > 0 && expected.length <= MAX_DIFF_STRING_LENGTH && received.length <= MAX_DIFF_STRING_LENGTH && expected !== received) {
        if (expected.includes("\n") || received.includes("\n")) return diffStringsUnified(expected, received, options);
        const [diffs] = diffStringsRaw(expected, received);
        const hasCommonDiff = diffs.some((diff)=>diff[0] === DIFF_EQUAL);
        const printLabel = getLabelPrinter(aAnnotation, bAnnotation);
        return `${printLabel(aAnnotation) + printExpected(getCommonAndChangedSubstrings(diffs, DIFF_DELETE, hasCommonDiff))}\n${printLabel(bAnnotation) + printReceived(getCommonAndChangedSubstrings(diffs, DIFF_INSERT, hasCommonDiff))}`;
    }
    // if (isLineDiffable(expected, received)) {
    const clonedExpected = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(expected, {
        forceWritable: true
    });
    const { replacedExpected, replacedActual } = replaceAsymmetricMatcher((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["u"])(received, {
        forceWritable: true
    }), clonedExpected);
    return diff(replacedExpected, replacedActual, options, memory ? createMemorize(memory) : DEFAULT_MEMORIZE);
// }
// const printLabel = getLabelPrinter(aAnnotation, bAnnotation)
// const expectedLine = printLabel(aAnnotation) + printExpected(expected)
// const receivedLine
//   = printLabel(bAnnotation)
//   + (stringify(expected) === stringify(received)
//     ? 'serializes to the same string'
//     : printReceived(received))
// return `${expectedLine}\n${receivedLine}`
}
function replaceAsymmetricMatcher(actual, expected, actualReplaced = /* @__PURE__ */ new WeakSet(), expectedReplaced = /* @__PURE__ */ new WeakSet()) {
    // handle asymmetric Error.cause diff
    if (actual instanceof Error && expected instanceof Error && typeof actual.cause !== "undefined" && typeof expected.cause === "undefined") {
        delete actual.cause;
        return {
            replacedActual: actual,
            replacedExpected: expected
        };
    }
    if (isAsymmetricMatcher(expected)) {
        const sample = unwrapContainingMatcher(expected, actual);
        if (sample === void 0) return {
            replacedActual: actual,
            replacedExpected: expected
        };
        return replaceAsymmetricMatcher(actual, sample, actualReplaced, expectedReplaced);
    }
    if (isAsymmetricMatcher(actual)) {
        const sample = unwrapContainingMatcher(actual, expected);
        if (sample === void 0) return {
            replacedActual: actual,
            replacedExpected: expected
        };
        return replaceAsymmetricMatcher(sample, expected, actualReplaced, expectedReplaced);
    }
    if (actual === expected || !isReplaceable(actual, expected)) return {
        replacedActual: actual,
        replacedExpected: expected
    };
    if (actualReplaced.has(actual) || expectedReplaced.has(expected)) return {
        replacedActual: actual,
        replacedExpected: expected
    };
    actualReplaced.add(actual);
    expectedReplaced.add(expected);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["v"])(expected).forEach((key)=>{
        const expectedValue = expected[key];
        const actualValue = actual[key];
        if (isAsymmetricMatcher(expectedValue)) {
            if (expectedValue.asymmetricMatch(actualValue)) {
                // When matcher matches, replace expected with actual value
                // so they appear the same in the diff
                expected[key] = actualValue;
                return;
            }
        } else if (isAsymmetricMatcher(actualValue)) {
            if (actualValue.asymmetricMatch(expectedValue)) {
                actual[key] = expectedValue;
                return;
            }
        } else if (!isReplaceable(actualValue, expectedValue)) return;
        const replaced = replaceAsymmetricMatcher(actualValue, expectedValue, actualReplaced, expectedReplaced);
        if (replaced.replacedActual !== actualValue) actual[key] = replaced.replacedActual;
        if (replaced.replacedExpected !== expectedValue) expected[key] = replaced.replacedExpected;
    });
    return {
        replacedActual: actual,
        replacedExpected: expected
    };
}
function isContainingMatcher(value) {
    if (!isAsymmetricMatcher(value)) return false;
    const name = value.toString();
    return name === "ObjectContaining" || name === "ArrayContaining";
}
// Show a failed ObjectContaining/ArrayContaining as the plain value it checks,
// so the diff points at the mismatched entries
function unwrapContainingMatcher(matcher, other) {
    // a matching matcher fails only with `.not`, keep it as is
    if (!isContainingMatcher(matcher) || matcher.asymmetricMatch(other)) return;
    const sample = matcher.sample;
    if (matcher.toString() === "ArrayContaining") return Array.isArray(sample) && Array.isArray(other) ? fillArrayContaining(matcher, sample, other) : void 0;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(sample) === "Object" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(other) === "Object") {
        // keys that the matcher does not check are taken from the other side
        const filled = Object.create(Object.getPrototypeOf(other), Object.getOwnPropertyDescriptors(other));
        return Object.defineProperties(filled, Object.getOwnPropertyDescriptors(sample));
    }
}
// Keep the other array in its order and add the items that it misses
function fillArrayContaining(matcher, sample, other) {
    // check one item with the same equality as the matcher
    const includes = (array, item)=>Object.create(matcher, {
            sample: {
                value: [
                    item
                ]
            }
        }).asymmetricMatch(array);
    const found = [];
    const missing = [];
    for (const item of sample)if (includes(other, item)) found.push(item);
    else missing.push(item);
    const unmatched = other.map((_, index)=>index).filter((index)=>!includes(found, other[index]));
    const filled = [
        ...other
    ];
    for (const item of missing){
        // put an object in place of an unmatched object to show the difference inside it
        const position = unmatched.findIndex((index)=>isDiffableInside(item, other[index]));
        if (position === -1) filled.push(item);
        else filled[unmatched.splice(position, 1)[0]] = item;
    }
    return filled;
}
function isDiffableInside(expected, actual) {
    if (isAsymmetricMatcher(expected)) return isContainingMatcher(expected) && isReplaceable(actual, expected.sample);
    return isReplaceable(actual, expected);
}
function getLabelPrinter(...strings) {
    const maxLength = strings.reduce((max, string)=>string.length > max ? string.length : max, 0);
    return (string)=>`${string}: ${" ".repeat(maxLength - string.length)}`;
}
const SPACE_SYMBOL = "·";
function replaceTrailingSpaces(text) {
    return text.replace(/\s+$/gm, (spaces)=>SPACE_SYMBOL.repeat(spaces.length));
}
function printReceived(object) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].red(replaceTrailingSpaces((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(object)));
}
function printExpected(value) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].green(replaceTrailingSpaces((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["s"])(value)));
}
function getCommonAndChangedSubstrings(diffs, op, hasCommonDiff) {
    return diffs.reduce((reduced, diff)=>reduced + (diff[0] === DIFF_EQUAL ? diff[1] : diff[0] === op ? hasCommonDiff ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$tinyrainbow$2e$Do8I1XRG$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$"].inverse(diff[1]) : diff[1] : ""), "");
}
function processError(_err, diffOptions, seen = /* @__PURE__ */ new WeakSet()) {
    if (!_err || typeof _err !== "object") return {
        message: String(_err)
    };
    const err = _err;
    if (err.showDiff || err.showDiff === void 0 && err.expected !== void 0 && err.actual !== void 0) {
        const options = {
            ...diffOptions,
            ...err.diffOptions
        };
        err.diff = printDiffOrStringify(err.actual, err.expected, options, err);
        err.expected = prettifyValue(err.expected, options);
        err.actual = prettifyValue(err.actual, options);
    }
    // some Error implementations may not allow rewriting cause
    // in most cases, the assignment will lead to "err.cause = err.cause"
    try {
        if (!seen.has(err) && typeof err.cause === "object") {
            seen.add(err);
            err.cause = processError(err.cause, diffOptions, seen);
        }
    } catch  {}
    try {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(err);
    } catch (e) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["b"])(/* @__PURE__ */ new Error(`Failed to fully serialize error: ${e?.message}\nInner error message: ${err?.message}`));
    }
}
function prettifyValue(value, options) {
    if (typeof value !== "string") return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(value, getDefaultFormatOptions(options));
    return value;
}
/**
* Return a function for running multiple async operations with limited concurrency.
*/ function limitConcurrency(concurrency = Infinity) {
    // The number of currently active + pending tasks.
    let count = 0;
    // The head and tail of the pending task queue, built using a singly linked list.
    // Both head and tail are initially undefined, signifying an empty queue.
    // They both become undefined again whenever there are no pending tasks.
    let head;
    let tail;
    // A bookkeeping function executed whenever a task has been run to completion.
    const finish = ()=>{
        count--;
        // Check if there are further pending tasks in the queue.
        if (head) {
            // Allow the next pending task to run and pop it from the queue.
            head[0]();
            head = head[1];
            // The head may now be undefined if there are no further pending tasks.
            // In that case, set tail to undefined as well.
            tail = head && tail;
        }
    };
    const acquire = ()=>{
        let released = false;
        const release = ()=>{
            if (!released) {
                released = true;
                finish();
            }
        };
        if (count++ < concurrency) return release;
        return new Promise((resolve)=>{
            if (tail) // There are pending tasks, so append to the queue.
            tail = tail[1] = [
                ()=>resolve(release)
            ];
            else // No other pending tasks, initialize the queue with a new tail and head.
            head = tail = [
                ()=>resolve(release)
            ];
        });
    };
    const limiterFn = (func, ...args)=>{
        function run(release) {
            try {
                const result = func(...args);
                if (result instanceof Promise) return result.finally(release);
                release();
                return Promise.resolve(result);
            } catch (error) {
                release();
                return Promise.reject(error);
            }
        }
        const release = acquire();
        return release instanceof Promise ? release.then(run) : run(release);
    };
    return Object.assign(limiterFn, {
        acquire
    });
}
class PendingError extends Error {
    message;
    note;
    code = "VITEST_PENDING";
    taskId;
    constructor(message, task, note){
        super(message);
        this.message = message;
        this.note = note;
        this.taskId = task.id;
    }
}
class TestRunAbortError extends Error {
    name = "TestRunAbortError";
    reason;
    constructor(message, reason){
        super(message);
        this.reason = reason;
    }
}
class TestTimeoutError extends Error {
    name = "TestTimeoutError";
}
class HookTimeoutError extends Error {
    name = "HookTimeoutError";
}
class FixtureDependencyError extends Error {
    name = "FixtureDependencyError";
}
class FixtureAccessError extends Error {
    name = "FixtureAccessError";
}
class FixtureParseError extends Error {
    name = "FixtureParseError";
}
class AroundHookSetupError extends Error {
    name = "AroundHookSetupError";
}
class AroundHookTeardownError extends Error {
    name = "AroundHookTeardownError";
}
class AroundHookMultipleCallsError extends Error {
    name = "AroundHookMultipleCallsError";
}
// `test.fails` doesn't flip the test result when this error is thrown
class TestSyntaxError extends Error {
    name = "TestSyntaxError";
    constructor(message){
        super(message);
        // use custom property so this survives when the error
        // is serialized on `packages/expect` side (e.g. for `expect.soft`)
        // and the runner can still detect it during `test.fails` handling
        Object.defineProperty(this, "__vitest_test_syntax_error__", {
            value: true,
            enumerable: false
        });
    }
}
// use WeakMap here to make the Test and Suite object serializable
const fnMap = /* @__PURE__ */ new WeakMap();
const testFixtureMap = /* @__PURE__ */ new WeakMap();
const hooksMap = /* @__PURE__ */ new WeakMap();
function setFn(key, fn) {
    fnMap.set(key, fn);
}
function getFn(key) {
    return fnMap.get(key);
}
function setTestFixture(key, fixture) {
    testFixtureMap.set(key, fixture);
}
function getTestFixtures(key) {
    return testFixtureMap.get(key);
}
function setHooks(key, hooks) {
    hooksMap.set(key, hooks);
}
function getHooks(key) {
    return hooksMap.get(key);
}
const FIXTURE_STACK_TRACE_KEY = Symbol.for("VITEST_FIXTURE_STACK_TRACE");
class TestFixtures {
    _suiteContexts;
    _overrides = /* @__PURE__ */ new WeakMap();
    _registrations;
    static _definitions = [];
    static _builtinFixtures = [
        "task",
        "signal",
        "onTestFailed",
        "onTestFinished",
        "skip",
        "annotate",
        "bench"
    ];
    static _fixtureOptionKeys = [
        "auto",
        "injected",
        "scope"
    ];
    static _fixtureScopes = [
        "test",
        "file",
        "worker"
    ];
    static _workerContextSuite = {
        type: "worker"
    };
    static clearDefinitions() {
        TestFixtures._definitions.length = 0;
    }
    static getWorkerContexts() {
        return TestFixtures._definitions.map((f)=>f.getWorkerContext());
    }
    static getFileContexts(file) {
        return TestFixtures._definitions.map((f)=>f.getFileContext(file));
    }
    static isFixtureOptions(obj) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(obj) && Object.keys(obj).some((key)=>TestFixtures._fixtureOptionKeys.includes(key));
    }
    constructor(registrations){
        this._registrations = registrations ?? /* @__PURE__ */ new Map();
        this._suiteContexts = /* @__PURE__ */ new WeakMap();
        TestFixtures._definitions.push(this);
    }
    extend(runner, userFixtures) {
        const { suite } = getCurrentSuite();
        const isTopLevel = !suite || suite.file === suite;
        const registrations = this.parseUserFixtures(runner, userFixtures, isTopLevel);
        return new TestFixtures(registrations);
    }
    get(suite) {
        let currentSuite = suite;
        while(currentSuite){
            const overrides = this._overrides.get(currentSuite);
            // return the closest override
            if (overrides) return overrides;
            if (currentSuite === currentSuite.file) break;
            currentSuite = currentSuite.suite || currentSuite.file;
        }
        return this._registrations;
    }
    override(runner, userFixtures) {
        const { suite: currentSuite, file } = getCurrentSuite();
        const suite = currentSuite || file;
        const isTopLevel = !currentSuite || currentSuite.file === currentSuite;
        // Create a copy of the closest parent's registrations to avoid modifying them
        // For chained calls, this.get(suite) returns this suite's overrides; for first call, returns parent's
        const suiteRegistrations = new Map(this.get(suite));
        const registrations = this.parseUserFixtures(runner, userFixtures, isTopLevel, suiteRegistrations);
        // If defined in top-level, just override all registrations
        // We don't support overriding suite-level fixtures anyway (it will throw an error)
        if (isTopLevel) this._registrations = registrations;
        else this._overrides.set(suite, registrations);
    }
    getFileContext(file) {
        if (!this._suiteContexts.has(file)) this._suiteContexts.set(file, Object.create(null));
        return this._suiteContexts.get(file);
    }
    getWorkerContext() {
        if (!this._suiteContexts.has(TestFixtures._workerContextSuite)) this._suiteContexts.set(TestFixtures._workerContextSuite, Object.create(null));
        return this._suiteContexts.get(TestFixtures._workerContextSuite);
    }
    parseUserFixtures(runner, userFixtures, supportNonTest, registrations = new Map(this._registrations)) {
        const errors = [];
        Object.entries(userFixtures).forEach(([name, fn])=>{
            let options;
            let value;
            let _options;
            if (Array.isArray(fn) && fn.length >= 2 && TestFixtures.isFixtureOptions(fn[1])) {
                _options = fn[1];
                options = {
                    auto: _options.auto ?? false,
                    scope: _options.scope ?? "test",
                    injected: _options.injected ?? false
                };
                value = options.injected ? runner.injectValue?.(name) ?? fn[0] : fn[0];
            } else value = fn;
            const parent = registrations.get(name);
            if (parent && options) {
                if (parent.scope !== options.scope) errors.push(new FixtureDependencyError(`The "${name}" fixture was already registered with a "${options.scope}" scope.`));
                if (parent.auto !== options.auto) errors.push(new FixtureDependencyError(`The "${name}" fixture was already registered as { auto: ${options.auto} }.`));
            } else if (parent) options = {
                auto: parent.auto,
                scope: parent.scope,
                injected: parent.injected
            };
            else if (!options) options = {
                auto: false,
                injected: false,
                scope: "test"
            };
            if (options.scope && !TestFixtures._fixtureScopes.includes(options.scope)) errors.push(new FixtureDependencyError(`The "${name}" fixture has unknown scope "${options.scope}".`));
            if (!supportNonTest && options.scope !== "test") errors.push(new FixtureDependencyError(`The "${name}" fixture cannot be defined with a ${options.scope} scope${!_options?.scope && parent?.scope ? " (inherited from the base fixture)" : ""} inside the describe block. Define it at the top level of the file instead.`));
            const deps = isFixtureFunction(value) ? getUsedProps(value) : /* @__PURE__ */ new Set();
            const item = {
                name,
                value,
                auto: options.auto ?? false,
                injected: options.injected ?? false,
                scope: options.scope ?? "test",
                deps,
                parent
            };
            if (isFixtureFunction(value)) Object.assign(value, {
                [FIXTURE_STACK_TRACE_KEY]: /* @__PURE__ */ new Error("STACK_TRACE_ERROR")
            });
            registrations.set(name, item);
            if (item.scope === "worker" && (runner.pool === "vmThreads" || runner.pool === "vmForks")) item.scope = "file";
        });
        // validate fixture dependency scopes
        for (const fixture of registrations.values())for (const depName of fixture.deps){
            if (TestFixtures._builtinFixtures.includes(depName)) continue;
            const dep = registrations.get(depName);
            if (!dep) {
                errors.push(new FixtureDependencyError(`The "${fixture.name}" fixture depends on unknown fixture "${depName}".`));
                continue;
            }
            if (depName === fixture.name && !fixture.parent) {
                errors.push(new FixtureDependencyError(`The "${fixture.name}" fixture depends on itself, but does not have a base implementation.`));
                continue;
            }
            if (TestFixtures._fixtureScopes.indexOf(fixture.scope) > TestFixtures._fixtureScopes.indexOf(dep.scope)) {
                errors.push(new FixtureDependencyError(`The ${fixture.scope} "${fixture.name}" fixture cannot depend on a ${dep.scope} fixture "${dep.name}".`));
                continue;
            }
        }
        if (errors.length === 1) throw errors[0];
        else if (errors.length > 1) throw new AggregateError(errors, "Cannot resolve user fixtures. See errors for more information.");
        return registrations;
    }
}
const cleanupFnArrayMap = /* @__PURE__ */ new WeakMap();
async function callFixtureCleanup(context) {
    const cleanupFnArray = cleanupFnArrayMap.get(context) ?? [];
    cleanupFnArrayMap.delete(context);
    await runFixtureCleanups(cleanupFnArray);
}
// one context at a time, so that teardowns do not overlap and keep their order on every run
async function callFixtureCleanups(contexts) {
    await runFixtureCleanups(contexts.map((context)=>()=>callFixtureCleanup(context)));
}
/**
* Returns the current number of cleanup functions registered for the context.
* This can be used as a checkpoint to later clean up only fixtures added after this point.
*/ function getFixtureCleanupCount(context) {
    return cleanupFnArrayMap.get(context)?.length ?? 0;
}
/**
* Cleans up only fixtures that were added after the given checkpoint index.
* This is used by aroundEach to clean up fixtures created inside runTest()
* while preserving fixtures that were created for aroundEach itself.
*/ async function callFixtureCleanupFrom(context, fromIndex) {
    const cleanupFnArray = cleanupFnArrayMap.get(context);
    if (!cleanupFnArray || cleanupFnArray.length <= fromIndex) return;
    await runFixtureCleanups(cleanupFnArray.splice(fromIndex));
}
async function runFixtureCleanups(cleanups) {
    const errors = [];
    for (const cleanup of cleanups.reverse())try {
        await cleanup();
    } catch (error) {
        errors.push(error);
    }
    if (errors.length === 1) throw errors[0];
    if (errors.length > 1) throw new AggregateError(errors, "Multiple fixture teardowns failed.");
}
const contextHasFixturesCache = /* @__PURE__ */ new WeakMap();
function withFixtures(fn, options) {
    const collector = getCurrentSuite();
    const suite = options?.suite || collector.suite || collector.file;
    return async (hookContext)=>{
        const context = hookContext || options?.context;
        if (!context) {
            if (options?.suiteHook) validateSuiteHook(fn, options.suiteHook, options.stackTraceError);
            return fn({});
        }
        const fixtures = options?.fixtures || getTestFixtures(context);
        if (!fixtures) return fn(context);
        const registrations = fixtures.get(suite);
        if (!registrations.size) return fn(context);
        const usedFixtures = [];
        const usedProps = getUsedProps(fn);
        for (const fixture of registrations.values())if (isAutoFixture(fixture, options) || usedProps.has(fixture.name)) usedFixtures.push(fixture);
        if (!usedFixtures.length) return fn(context);
        if (!cleanupFnArrayMap.has(context)) cleanupFnArrayMap.set(context, []);
        const cleanupFnArray = cleanupFnArrayMap.get(context);
        const pendingFixtures = resolveDeps(usedFixtures, registrations);
        if (!pendingFixtures.length) return fn(context);
        // Check if suite-level hook is trying to access test-scoped fixtures
        // Suite hooks (beforeAll/afterAll/aroundAll) can only access file/worker scoped fixtures
        if (options?.suiteHook) {
            const testScopedFixtures = pendingFixtures.filter((f)=>f.scope === "test");
            if (testScopedFixtures.length > 0) {
                const fixtureNames = testScopedFixtures.map((f)=>`"${f.name}"`).join(", ");
                const error = new FixtureDependencyError(`Test-scoped fixtures cannot be used inside ${options.suiteHook} hook. The following fixtures are test-scoped: ${fixtureNames}. Use { scope: 'file' } or { scope: 'worker' } fixtures instead, or move the logic to ${{
                    aroundAll: "aroundEach",
                    beforeAll: "beforeEach",
                    afterAll: "afterEach"
                }[options.suiteHook]} hook.`);
                // Use stack trace from hook registration for better error location
                if (options.stackTraceError?.stack) error.stack = error.message + options.stackTraceError.stack.replace(options.stackTraceError.message, "");
                throw error;
            }
        }
        if (!contextHasFixturesCache.has(context)) contextHasFixturesCache.set(context, /* @__PURE__ */ new WeakSet());
        const cachedFixtures = contextHasFixturesCache.get(context);
        for (const fixture of pendingFixtures)if (fixture.scope === "test") {
            // fixture could be already initialized during "before" hook
            // we can't check "fixture.name" in context because context may
            // access the parent fixture ({ a: ({ a }) => {} })
            if (cachedFixtures.has(fixture)) continue;
            cachedFixtures.add(fixture);
            try {
                context[fixture.name] = await resolveTestFixtureValue(fixture, context, cleanupFnArray);
            } catch (error) {
                cachedFixtures.delete(fixture);
                throw error;
            }
            cleanupFnArray.push(()=>{
                cachedFixtures.delete(fixture);
            });
        } else {
            const resolvedValue = await resolveScopeFixtureValue(fixtures, suite, fixture);
            context[fixture.name] = resolvedValue;
        }
        return fn(context);
    };
}
function isAutoFixture(fixture, options) {
    if (!fixture.auto) return false;
    // suite hook doesn't automatically trigger unused test-scoped fixtures.
    if (options?.suiteHook && fixture.scope === "test") return false;
    return true;
}
function isFixtureFunction(value) {
    return typeof value === "function";
}
function resolveTestFixtureValue(fixture, context, cleanupFnArray) {
    if (!isFixtureFunction(fixture.value)) return fixture.value;
    return resolveFixtureFunction(fixture.value, fixture.name, context, cleanupFnArray);
}
const scopedFixturePromiseCache = /* @__PURE__ */ new WeakMap();
async function resolveScopeFixtureValue(fixtures, suite, fixture) {
    const workerContext = fixtures.getWorkerContext();
    const fileContext = fixtures.getFileContext(suite.file);
    const fixtureContext = fixture.scope === "worker" ? workerContext : fileContext;
    if (!isFixtureFunction(fixture.value)) {
        fixtureContext[fixture.name] = fixture.value;
        return fixture.value;
    }
    if (fixture.name in fixtureContext) return fixtureContext[fixture.name];
    if (scopedFixturePromiseCache.has(fixture)) return scopedFixturePromiseCache.get(fixture);
    if (!cleanupFnArrayMap.has(fixtureContext)) cleanupFnArrayMap.set(fixtureContext, []);
    const cleanupFnFileArray = cleanupFnArrayMap.get(fixtureContext);
    const promise = resolveFixtureFunction(fixture.value, fixture.name, fixture.scope === "file" ? {
        ...workerContext,
        ...fileContext
    } : fixtureContext, cleanupFnFileArray).then((value)=>{
        fixtureContext[fixture.name] = value;
        return value;
    }).finally(()=>{
        scopedFixturePromiseCache.delete(fixture);
    });
    scopedFixturePromiseCache.set(fixture, promise);
    return promise;
}
async function resolveFixtureFunction(fixtureFn, fixtureName, context, cleanupFnArray) {
    // wait for `use` call to extract fixture value
    const useFnArgPromise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])();
    const stackTraceError = FIXTURE_STACK_TRACE_KEY in fixtureFn && fixtureFn[FIXTURE_STACK_TRACE_KEY] instanceof Error ? fixtureFn[FIXTURE_STACK_TRACE_KEY] : void 0;
    let isUseFnArgResolved = false;
    const fixtureReturn = fixtureFn(context, async (useFnArg)=>{
        // extract `use` argument
        isUseFnArgResolved = true;
        useFnArgPromise.resolve(useFnArg);
        // suspend fixture teardown by holding off `useReturnPromise` resolution until cleanup
        const useReturnPromise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["e"])();
        cleanupFnArray.push(async ()=>{
            // start teardown by resolving `use` Promise
            useReturnPromise.resolve();
            // wait for finishing teardown
            await fixtureReturn;
        });
        await useReturnPromise;
    }).then(()=>{
        // fixture returned without calling use()
        if (!isUseFnArgResolved) {
            const error = /* @__PURE__ */ new Error(`Fixture "${fixtureName}" returned without calling "use". Make sure to call "use" in every code path of the fixture function.`);
            if (stackTraceError?.stack) error.stack = error.message + stackTraceError.stack.replace(stackTraceError.message, "");
            useFnArgPromise.reject(error);
        }
    }).catch((e)=>{
        // treat fixture setup error as test failure
        if (!isUseFnArgResolved) {
            useFnArgPromise.reject(e);
            return;
        }
        // otherwise re-throw to avoid silencing error during cleanup
        throw e;
    });
    return useFnArgPromise;
}
function resolveDeps(usedFixtures, registrations, depSet = /* @__PURE__ */ new Set(), pendingFixtures = []) {
    usedFixtures.forEach((fixture)=>{
        if (pendingFixtures.includes(fixture)) return;
        if (!isFixtureFunction(fixture.value) || !fixture.deps) {
            pendingFixtures.push(fixture);
            return;
        }
        if (depSet.has(fixture)) {
            if (fixture.parent) fixture = fixture.parent;
            else throw new Error(`Circular fixture dependency detected: ${fixture.name} <- ${[
                ...depSet
            ].reverse().map((d)=>d.name).join(" <- ")}`);
        }
        depSet.add(fixture);
        resolveDeps(Array.from(fixture.deps, (n)=>n === fixture.name ? fixture.parent : registrations.get(n)).filter((n)=>!!n), registrations, depSet, pendingFixtures);
        pendingFixtures.push(fixture);
        depSet.clear();
    });
    return pendingFixtures;
}
function validateSuiteHook(fn, hook, suiteError) {
    const usedProps = getUsedProps(fn, {
        sourceError: suiteError,
        suiteHook: hook
    });
    if (usedProps.size) {
        const error = new FixtureAccessError(`The ${hook} hook uses fixtures "${[
            ...usedProps
        ].join("\", \"")}", but has no access to context. Did you forget to call it as "test.${hook}()" instead of "${hook}()"?\nIf you used internal "suite" task as the first argument previously, access it in the second argument instead. See https://vitest.dev/guide/test-context#suite-level-hooks`);
        if (suiteError) error.stack = suiteError.stack?.replace(suiteError.message, error.message);
        throw error;
    }
}
const kPropsSymbol = Symbol("$vitest:fixture-props");
const kPropNamesSymbol = Symbol("$vitest:fixture-prop-names");
function configureProps(fn, options) {
    Object.defineProperty(fn, kPropsSymbol, {
        value: options,
        enumerable: false
    });
}
function memoProps(fn, props) {
    fn[kPropNamesSymbol] = props;
    return props;
}
function getUsedProps(fn, { sourceError, suiteHook } = {}) {
    if (kPropNamesSymbol in fn) return fn[kPropNamesSymbol];
    const { index: fixturesIndex = 0, original: implementation = fn } = kPropsSymbol in fn ? fn[kPropsSymbol] : {};
    let fnString = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["w"])(implementation.toString());
    // match lowered async function and strip it off
    // example code on esbuild-try https://esbuild.github.io/try/#YgAwLjI0LjAALS1zdXBwb3J0ZWQ6YXN5bmMtYXdhaXQ9ZmFsc2UAZQBlbnRyeS50cwBjb25zdCBvID0gewogIGYxOiBhc3luYyAoKSA9PiB7fSwKICBmMjogYXN5bmMgKGEpID0+IHt9LAogIGYzOiBhc3luYyAoYSwgYikgPT4ge30sCiAgZjQ6IGFzeW5jIGZ1bmN0aW9uKGEpIHt9LAogIGY1OiBhc3luYyBmdW5jdGlvbiBmZihhKSB7fSwKICBhc3luYyBmNihhKSB7fSwKCiAgZzE6IGFzeW5jICgpID0+IHt9LAogIGcyOiBhc3luYyAoeyBhIH0pID0+IHt9LAogIGczOiBhc3luYyAoeyBhIH0sIGIpID0+IHt9LAogIGc0OiBhc3luYyBmdW5jdGlvbiAoeyBhIH0pIHt9LAogIGc1OiBhc3luYyBmdW5jdGlvbiBnZyh7IGEgfSkge30sCiAgYXN5bmMgZzYoeyBhIH0pIHt9LAoKICBoMTogYXN5bmMgKCkgPT4ge30sCiAgLy8gY29tbWVudCBiZXR3ZWVuCiAgaDI6IGFzeW5jIChhKSA9PiB7fSwKfQ
    //   __async(this, null, function*
    //   __async(this, arguments, function*
    //   __async(this, [_0, _1], function*
    if (/__async\((?:this|null), (?:null|arguments|\[[_0-9, ]*\]), function\*/.test(fnString)) fnString = fnString.split(/__async\((?:this|null),/)[1];
    const match = fnString.match(/[^(]*\(([^)]*)/);
    if (!match) return memoProps(fn, /* @__PURE__ */ new Set());
    const args = splitByComma(match[1]);
    if (!args.length) return memoProps(fn, /* @__PURE__ */ new Set());
    const fixturesArgument = args[fixturesIndex];
    if (!fixturesArgument) return memoProps(fn, /* @__PURE__ */ new Set());
    if (!(fixturesArgument[0] === "{" && fixturesArgument.endsWith("}"))) {
        const ordinalArgument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"])(fixturesIndex + 1);
        const error = new FixtureParseError(`The ${ordinalArgument} argument inside a fixture must use object destructuring pattern, e.g. ({ task } => {}). Instead, received "${fixturesArgument}".${suiteHook ? ` If you used internal "suite" task as the ${ordinalArgument} argument previously, access it in the ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["x"])(fixturesIndex + 2)} argument instead.` : ""}`);
        if (sourceError) error.stack = sourceError.stack?.replace(sourceError.message, error.message);
        throw error;
    }
    const props = splitByComma(fixturesArgument.slice(1, -1).replace(/\s/g, "")).map((prop)=>{
        return prop.replace(/:.*|=.*/g, "");
    });
    const last = props.at(-1);
    if (last && last.startsWith("...")) {
        const error = new FixtureParseError(`Rest parameters are not supported in fixtures, received "${last}".`);
        if (sourceError) error.stack = sourceError.stack?.replace(sourceError.message, error.message);
        throw error;
    }
    return memoProps(fn, new Set(props));
}
function splitByComma(s) {
    const result = [];
    const stack = [];
    let start = 0;
    for(let i = 0; i < s.length; i++)if (s[i] === "{" || s[i] === "[") stack.push(s[i] === "{" ? "}" : "]");
    else if (s[i] === stack.at(-1)) stack.pop();
    else if (!stack.length && s[i] === ",") {
        const token = s.substring(start, i).trim();
        if (token) result.push(token);
        start = i + 1;
    }
    const lastToken = s.substring(start).trim();
    if (lastToken) result.push(lastToken);
    return result;
}
let _test;
function setCurrentTest(test) {
    _test = test;
}
function getCurrentTest() {
    return _test;
}
const tests = /* @__PURE__ */ new Set();
function addRunningTest(test) {
    tests.add(test);
    return ()=>{
        tests.delete(test);
    };
}
function getRunningTests() {
    return tests;
}
const kChainableContext = Symbol("kChainableContext");
function getChainableContext(chainable) {
    return chainable?.[kChainableContext];
}
function createChainable(keys, fn, context) {
    function create(context) {
        const chain = function(...args) {
            return fn.apply(context, args);
        };
        Object.assign(chain, fn);
        Object.defineProperty(chain, kChainableContext, {
            value: {
                withContext: ()=>chain.bind(context),
                extendContext: (ctx)=>create({
                        ...context,
                        ...ctx
                    }),
                getFixtures: ()=>context.fixtures,
                setContext: (key, value)=>{
                    context[key] = value;
                },
                mergeContext: (ctx)=>{
                    Object.assign(context, ctx);
                }
            },
            enumerable: false
        });
        for (const key of keys)Object.defineProperty(chain, key, {
            get () {
                return create({
                    ...context,
                    [key]: true
                });
            }
        });
        return chain;
    }
    const chain = create(context ?? {});
    Object.defineProperty(chain, "fn", {
        value: fn,
        enumerable: false
    });
    return chain;
}
function getDefaultHookTimeout() {
    return getRunner().config.hookTimeout;
}
const CLEANUP_TIMEOUT_KEY = Symbol.for("VITEST_CLEANUP_TIMEOUT");
const CLEANUP_STACK_TRACE_KEY = Symbol.for("VITEST_CLEANUP_STACK_TRACE");
const AROUND_TIMEOUT_KEY = Symbol.for("VITEST_AROUND_TIMEOUT");
const AROUND_STACK_TRACE_KEY = Symbol.for("VITEST_AROUND_STACK_TRACE");
function getBeforeHookCleanupCallback(hook, result, context) {
    if (typeof result === "function") {
        const timeout = CLEANUP_TIMEOUT_KEY in hook && typeof hook[CLEANUP_TIMEOUT_KEY] === "number" ? hook[CLEANUP_TIMEOUT_KEY] : getDefaultHookTimeout();
        const stackTraceError = CLEANUP_STACK_TRACE_KEY in hook && hook[CLEANUP_STACK_TRACE_KEY] instanceof Error ? hook[CLEANUP_STACK_TRACE_KEY] : void 0;
        return withTimeout(result, timeout, true, stackTraceError, (_, error)=>{
            if (context) abortContextSignal(context, error);
        });
    }
}
/**
* Registers a callback function to be executed once before all tests within the current suite.
* This hook is useful for scenarios where you need to perform setup operations that are common to all tests in a suite, such as initializing a database connection or setting up a test environment.
*
* **Note:** The `beforeAll` hooks are executed in the order they are defined one after another. You can configure this by changing the `sequence.hooks` option in the config file.
*
* @param {Function} fn - The callback function to be executed before all tests.
* @param {number} [timeout] - Optional timeout in milliseconds for the hook. If not provided, the default hook timeout from the runner's configuration is used.
* @returns {void}
* @example
* ```ts
* // Example of using beforeAll to set up a database connection
* beforeAll(async () => {
*   await database.connect();
* });
* ```
*/ function beforeAll(fn, timeout = getDefaultHookTimeout()) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(fn, "\"beforeAll\" callback", [
        "function"
    ]);
    const stackTraceError = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
    const context = getChainableContext(this);
    return getCurrentSuite().on("beforeAll", Object.assign(withTimeout(withSuiteFixtures("beforeAll", fn, context, stackTraceError), timeout, true, stackTraceError), {
        [CLEANUP_TIMEOUT_KEY]: timeout,
        [CLEANUP_STACK_TRACE_KEY]: stackTraceError
    }));
}
/**
* Registers a callback function to be executed once after all tests within the current suite have completed.
* This hook is useful for scenarios where you need to perform cleanup operations after all tests in a suite have run, such as closing database connections or cleaning up temporary files.
*
* **Note:** The `afterAll` hooks are running in reverse order of their registration. You can configure this by changing the `sequence.hooks` option in the config file.
*
* @param {Function} fn - The callback function to be executed after all tests.
* @param {number} [timeout] - Optional timeout in milliseconds for the hook. If not provided, the default hook timeout from the runner's configuration is used.
* @returns {void}
* @example
* ```ts
* // Example of using afterAll to close a database connection
* afterAll(async () => {
*   await database.disconnect();
* });
* ```
*/ function afterAll(fn, timeout) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(fn, "\"afterAll\" callback", [
        "function"
    ]);
    const context = getChainableContext(this);
    const stackTraceError = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
    return getCurrentSuite().on("afterAll", withTimeout(withSuiteFixtures("afterAll", fn, context, stackTraceError), timeout ?? getDefaultHookTimeout(), true, stackTraceError));
}
/**
* Registers a callback function to be executed before each test within the current suite.
* This hook is useful for scenarios where you need to reset or reinitialize the test environment before each test runs, such as resetting database states, clearing caches, or reinitializing variables.
*
* **Note:** The `beforeEach` hooks are executed in the order they are defined one after another. You can configure this by changing the `sequence.hooks` option in the config file.
*
* @param {Function} fn - The callback function to be executed before each test. This function receives an `TestContext` parameter if additional test context is needed.
* @param {number} [timeout] - Optional timeout in milliseconds for the hook. If not provided, the default hook timeout from the runner's configuration is used.
* @returns {void}
* @example
* ```ts
* // Example of using beforeEach to reset a database state
* beforeEach(async () => {
*   await database.reset();
* });
* ```
*/ function beforeEach(fn, timeout = getDefaultHookTimeout()) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(fn, "\"beforeEach\" callback", [
        "function"
    ]);
    const stackTraceError = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
    const wrapper = (context, suite)=>{
        return withFixtures(fn, {
            suite
        })(context);
    };
    return getCurrentSuite().on("beforeEach", Object.assign(withTimeout(wrapper, timeout ?? getDefaultHookTimeout(), true, stackTraceError, abortIfTimeout), {
        [CLEANUP_TIMEOUT_KEY]: timeout,
        [CLEANUP_STACK_TRACE_KEY]: stackTraceError
    }));
}
/**
* Registers a callback function to be executed after each test within the current suite has completed.
* This hook is useful for scenarios where you need to clean up or reset the test environment after each test runs, such as deleting temporary files, clearing test-specific database entries, or resetting mocked functions.
*
* **Note:** The `afterEach` hooks are running in reverse order of their registration. You can configure this by changing the `sequence.hooks` option in the config file.
*
* @param {Function} fn - The callback function to be executed after each test. This function receives an `TestContext` parameter if additional test context is needed.
* @param {number} [timeout] - Optional timeout in milliseconds for the hook. If not provided, the default hook timeout from the runner's configuration is used.
* @returns {void}
* @example
* ```ts
* // Example of using afterEach to delete temporary files created during a test
* afterEach(async () => {
*   await fileSystem.deleteTempFiles();
* });
* ```
*/ function afterEach(fn, timeout) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(fn, "\"afterEach\" callback", [
        "function"
    ]);
    const wrapper = (context, suite)=>{
        return withFixtures(fn, {
            suite
        })(context);
    };
    return getCurrentSuite().on("afterEach", withTimeout(wrapper, timeout ?? getDefaultHookTimeout(), true, /* @__PURE__ */ new Error("STACK_TRACE_ERROR"), abortIfTimeout));
}
/**
* Registers a callback function to be executed when a test fails within the current suite.
* This function allows for custom actions to be performed in response to test failures, such as logging, cleanup, or additional diagnostics.
*
* **Note:** The `onTestFailed` hooks are running in reverse order of their registration. You can configure this by changing the `sequence.hooks` option in the config file.
*
* @param {Function} fn - The callback function to be executed upon a test failure. The function receives the test result (including errors).
* @param {number} [timeout] - Optional timeout in milliseconds for the hook. If not provided, the default hook timeout from the runner's configuration is used.
* @throws {Error} Throws an error if the function is not called within a test.
* @returns {void}
* @example
* ```ts
* // Example of using onTestFailed to log failure details
* onTestFailed(({ errors }) => {
*   console.log(`Test failed: ${test.name}`, errors);
* });
* ```
*/ const onTestFailed = createTestHook("onTestFailed", (test, handler, timeout)=>{
    test.onFailed ||= [];
    test.onFailed.push(withTimeout(handler, timeout ?? getDefaultHookTimeout(), true, /* @__PURE__ */ new Error("STACK_TRACE_ERROR"), abortIfTimeout));
});
/**
* Registers a callback function to be executed when the current test finishes, regardless of the outcome (pass or fail).
* This function is ideal for performing actions that should occur after every test execution, such as cleanup, logging, or resetting shared resources.
*
* This hook is useful if you have access to a resource in the test itself and you want to clean it up after the test finishes. It is a more compact way to clean up resources than using the combination of `beforeEach` and `afterEach`.
*
* **Note:** The `onTestFinished` hooks are running in reverse order of their registration. You can configure this by changing the `sequence.hooks` option in the config file.
*
* **Note:** The `onTestFinished` hook is not called if the test is canceled with a dynamic `ctx.skip()` call.
*
* @param {Function} fn - The callback function to be executed after a test finishes. The function can receive parameters providing details about the completed test, including its success or failure status.
* @param {number} [timeout] - Optional timeout in milliseconds for the hook. If not provided, the default hook timeout from the runner's configuration is used.
* @throws {Error} Throws an error if the function is not called within a test.
* @returns {void}
* @example
* ```ts
* // Example of using onTestFinished for cleanup
* const db = await connectToDatabase();
* onTestFinished(async () => {
*   await db.disconnect();
* });
* ```
*/ const onTestFinished = createTestHook("onTestFinished", (test, handler, timeout)=>{
    test.onFinished ||= [];
    test.onFinished.push(withTimeout(handler, timeout ?? getDefaultHookTimeout(), true, /* @__PURE__ */ new Error("STACK_TRACE_ERROR"), abortIfTimeout));
});
/**
* Registers a callback function that wraps around all tests within the current suite.
* The callback receives a `runSuite` function that must be called to run the suite's tests.
* This hook is useful for scenarios where you need to wrap an entire suite in a context
* (e.g., starting a server, opening a database connection that all tests share).
*
* **Note:** When multiple `aroundAll` hooks are registered, they are nested inside each other.
* The first registered hook is the outermost wrapper.
*
* @param {Function} fn - The callback function that wraps the suite. Must call `runSuite()` to run the tests.
* @param {number} [timeout] - Optional timeout in milliseconds for the hook. If not provided, the default hook timeout from the runner's configuration is used.
* @returns {void}
* @example
* ```ts
* // Example of using aroundAll to wrap suite in a tracing span
* aroundAll(async (runSuite) => {
*   await tracer.trace('test-suite', runSuite);
* });
* ```
* @example
* ```ts
* // Example of using aroundAll with fixtures
* aroundAll(async (runSuite, { db }) => {
*   await db.transaction(() => runSuite());
* });
* ```
*/ function aroundAll(fn, timeout) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(fn, "\"aroundAll\" callback", [
        "function"
    ]);
    const stackTraceError = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
    const resolvedTimeout = timeout ?? getDefaultHookTimeout();
    const context = getChainableContext(this);
    return getCurrentSuite().on("aroundAll", Object.assign(withSuiteFixtures("aroundAll", fn, context, stackTraceError, 1), {
        [AROUND_TIMEOUT_KEY]: resolvedTimeout,
        [AROUND_STACK_TRACE_KEY]: stackTraceError
    }));
}
/**
* Registers a callback function that wraps around each test within the current suite.
* The callback receives a `runTest` function that must be called to run the test.
* This hook is useful for scenarios where you need to wrap tests in a context (e.g., database transactions).
*
* **Note:** When multiple `aroundEach` hooks are registered, they are nested inside each other.
* The first registered hook is the outermost wrapper.
*
* @param {Function} fn - The callback function that wraps the test. Must call `runTest()` to run the test.
* @param {number} [timeout] - Optional timeout in milliseconds for the hook. If not provided, the default hook timeout from the runner's configuration is used.
* @returns {void}
* @example
* ```ts
* // Example of using aroundEach to wrap tests in a database transaction
* aroundEach(async (runTest) => {
*   await database.transaction(() => runTest());
* });
* ```
* @example
* ```ts
* // Example of using aroundEach with fixtures
* aroundEach(async (runTest, { db }) => {
*   await db.transaction(() => runTest());
* });
* ```
*/ function aroundEach(fn, timeout) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(fn, "\"aroundEach\" callback", [
        "function"
    ]);
    const stackTraceError = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
    const resolvedTimeout = timeout ?? getDefaultHookTimeout();
    const wrapper = (runTest, context, suite)=>{
        const innerFn = (ctx)=>fn(runTest, ctx, suite);
        configureProps(innerFn, {
            index: 1,
            original: fn
        });
        return withFixtures(innerFn, {
            suite
        })(context);
    };
    return getCurrentSuite().on("aroundEach", Object.assign(wrapper, {
        [AROUND_TIMEOUT_KEY]: resolvedTimeout,
        [AROUND_STACK_TRACE_KEY]: stackTraceError
    }));
}
function withSuiteFixtures(suiteHook, fn, context, stackTraceError, contextIndex = 0) {
    return (...args)=>{
        const suite = args.at(-1);
        const prefix = args.slice(0, -1);
        const wrapper = (ctx)=>fn(...prefix, ctx, suite);
        configureProps(wrapper, {
            index: contextIndex,
            original: fn
        });
        const fixtures = context?.getFixtures();
        const fileContext = fixtures?.getFileContext(suite.file);
        return withFixtures(wrapper, {
            suiteHook,
            fixtures,
            context: fileContext,
            stackTraceError
        })();
    };
}
function getAroundHookTimeout(hook) {
    return AROUND_TIMEOUT_KEY in hook && typeof hook[AROUND_TIMEOUT_KEY] === "number" ? hook[AROUND_TIMEOUT_KEY] : getDefaultHookTimeout();
}
function getAroundHookStackTrace(hook) {
    return AROUND_STACK_TRACE_KEY in hook && hook[AROUND_STACK_TRACE_KEY] instanceof Error ? hook[AROUND_STACK_TRACE_KEY] : void 0;
}
function createTestHook(name, handler) {
    return (fn, timeout)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["y"])(fn, `"${name}" callback`, [
            "function"
        ]);
        const current = getCurrentTest();
        if (!current) throw new Error(`Hook ${name}() can only be called inside a test`);
        return handler(current, fn, timeout);
    };
}
function findTestFileStackTrace(testFilePath, error) {
    let stack;
    try {
        stack = error.stack;
    } catch  {
        // accessing `.stack` runs `Error.prepareStackTrace`, which can throw
        // if the test froze `Object.prototype` (see vitest-dev/vscode#798)
        return;
    }
    if (!stack) return;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])(stack, {
        ignoreStackEntries: []
    }).find((stack)=>stack.file === testFilePath);
}
const filterMap = /* @__PURE__ */ new WeakMap();
/**
* @experimental
*/ function matchesTags(testTags) {
    const runner = getRunner();
    const tagsFilter = runner._currentSpecification?.testTagsFilter ?? runner.config.tagsFilter;
    if (!tagsFilter) return true;
    let tagsFilterPredicate = filterMap.get(tagsFilter);
    if (!tagsFilterPredicate) {
        tagsFilterPredicate = createTagsFilter(tagsFilter, runner.config.tags);
        filterMap.set(tagsFilter, tagsFilterPredicate);
    }
    return tagsFilterPredicate(testTags);
}
function validateTags(config, tags) {
    if (!config.strictTags) return;
    const availableTags = new Set(config.tags.map((tag)=>tag.name));
    for (const tag of tags)if (!availableTags.has(tag)) throw createNoTagsError(config.tags, tag);
}
function createNoTagsError(availableTags, tag, prefix = "tag") {
    if (!availableTags.length) throw new Error(`The Vitest config doesn't define any "tags", cannot apply "${tag}" ${prefix} for this test. See: https://vitest.dev/guide/test-tags`);
    throw new Error(`The ${prefix} "${tag}" is not defined in the configuration. Available tags are:\n${availableTags.map((t)=>`- ${t.name}${t.description ? `: ${t.description}` : ""}`).join("\n")}`);
}
function createTagsFilter(tagsExpr, availableTags) {
    const matchers = tagsExpr.map((expr)=>parseTagsExpression(expr, availableTags));
    return (testTags)=>{
        return matchers.every((matcher)=>matcher(testTags));
    };
}
function parseTagsExpression(expr, availableTags) {
    const tokens = tokenize(expr);
    const stream = new TokenStream(tokens, expr);
    const ast = parseOrExpression(stream, availableTags);
    if (stream.peek().type !== "EOF") throw new Error(`Invalid tags expression: unexpected "${formatToken(stream.peek())}" in "${expr}"`);
    return (tags)=>evaluateNode(ast, tags);
}
function formatToken(token) {
    switch(token.type){
        case "TAG":
            return token.value;
        default:
            return formatTokenType(token.type);
    }
}
function tokenize(expr) {
    const tokens = [];
    let i = 0;
    while(i < expr.length){
        if (expr[i] === " " || expr[i] === "	") {
            i++;
            continue;
        }
        if (expr[i] === "(") {
            tokens.push({
                type: "LPAREN"
            });
            i++;
            continue;
        }
        if (expr[i] === ")") {
            tokens.push({
                type: "RPAREN"
            });
            i++;
            continue;
        }
        if (expr[i] === "!") {
            tokens.push({
                type: "NOT"
            });
            i++;
            continue;
        }
        if (expr.slice(i, i + 2) === "&&") {
            tokens.push({
                type: "AND"
            });
            i += 2;
            continue;
        }
        if (expr.slice(i, i + 2) === "||") {
            tokens.push({
                type: "OR"
            });
            i += 2;
            continue;
        }
        if (/^and(?:\s|\)|$)/i.test(expr.slice(i))) {
            tokens.push({
                type: "AND"
            });
            i += 3;
            continue;
        }
        if (/^or(?:\s|\)|$)/i.test(expr.slice(i))) {
            tokens.push({
                type: "OR"
            });
            i += 2;
            continue;
        }
        if (/^not\s/i.test(expr.slice(i))) {
            tokens.push({
                type: "NOT"
            });
            i += 3;
            continue;
        }
        let tag = "";
        while(i < expr.length && expr[i] !== " " && expr[i] !== "	" && expr[i] !== "(" && expr[i] !== ")" && expr[i] !== "!" && expr[i] !== "&" && expr[i] !== "|"){
            const remaining = expr.slice(i);
            // Only treat and/or/not as operators if we're at the start of a tag (after whitespace)
            // This allows tags like "demand", "editor", "cannot" to work correctly
            if (tag === "" && (/^and(?:\s|\)|$)/i.test(remaining) || /^or(?:\s|\)|$)/i.test(remaining) || /^not\s/i.test(remaining))) break;
            tag += expr[i];
            i++;
        }
        if (tag) tokens.push({
            type: "TAG",
            value: tag
        });
    }
    tokens.push({
        type: "EOF"
    });
    return tokens;
}
class TokenStream {
    tokens;
    expr;
    pos = 0;
    constructor(tokens, expr){
        this.tokens = tokens;
        this.expr = expr;
    }
    peek() {
        return this.tokens[this.pos];
    }
    next() {
        return this.tokens[this.pos++];
    }
    expect(type) {
        const token = this.next();
        if (token.type !== type) {
            if (type === "RPAREN" && token.type === "EOF") throw new Error(`Invalid tags expression: missing closing ")" in "${this.expr}"`);
            throw new Error(`Invalid tags expression: expected "${formatTokenType(type)}" but got "${formatToken(token)}" in "${this.expr}"`);
        }
        return token;
    }
    unexpectedToken() {
        const token = this.peek();
        if (token.type === "EOF") throw new Error(`Invalid tags expression: unexpected end of expression in "${this.expr}"`);
        throw new Error(`Invalid tags expression: unexpected "${formatToken(token)}" in "${this.expr}"`);
    }
}
function formatTokenType(type) {
    switch(type){
        case "TAG":
            return "tag";
        case "AND":
            return "and";
        case "OR":
            return "or";
        case "NOT":
            return "not";
        case "LPAREN":
            return "(";
        case "RPAREN":
            return ")";
        case "EOF":
            return "end of expression";
    }
}
function parseOrExpression(stream, availableTags) {
    let left = parseAndExpression(stream, availableTags);
    while(stream.peek().type === "OR"){
        stream.next();
        const right = parseAndExpression(stream, availableTags);
        left = {
            type: "or",
            left,
            right
        };
    }
    return left;
}
function parseAndExpression(stream, availableTags) {
    let left = parseUnaryExpression(stream, availableTags);
    while(stream.peek().type === "AND"){
        stream.next();
        const right = parseUnaryExpression(stream, availableTags);
        left = {
            type: "and",
            left,
            right
        };
    }
    return left;
}
function parseUnaryExpression(stream, availableTags) {
    if (stream.peek().type === "NOT") {
        stream.next();
        return {
            type: "not",
            operand: parseUnaryExpression(stream, availableTags)
        };
    }
    return parsePrimaryExpression(stream, availableTags);
}
function parsePrimaryExpression(stream, availableTags) {
    const token = stream.peek();
    if (token.type === "LPAREN") {
        stream.next();
        const expr = parseOrExpression(stream, availableTags);
        stream.expect("RPAREN");
        return expr;
    }
    if (token.type === "TAG") {
        stream.next();
        const tagValue = token.value;
        return {
            type: "tag",
            value: tagValue,
            pattern: resolveTagPattern(tagValue, availableTags)
        };
    }
    stream.unexpectedToken();
}
function createWildcardRegex(pattern) {
    return new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`);
}
function resolveTagPattern(tagPattern, availableTags) {
    if (tagPattern.includes("*")) {
        const regex = createWildcardRegex(tagPattern);
        if (!availableTags.some((tag)=>regex.test(tag.name))) throw createNoTagsError(availableTags, tagPattern, "tag pattern");
        return regex;
    }
    if (!availableTags.length || !availableTags.some((tag)=>tag.name === tagPattern)) throw createNoTagsError(availableTags, tagPattern, "tag pattern");
    return null;
}
function evaluateNode(node, tags) {
    switch(node.type){
        case "tag":
            if (node.pattern) return tags.some((tag)=>node.pattern.test(tag));
            return tags.includes(node.value);
        case "not":
            return !evaluateNode(node.operand, tags);
        case "and":
            return evaluateNode(node.left, tags) && evaluateNode(node.right, tags);
        case "or":
            return evaluateNode(node.left, tags) || evaluateNode(node.right, tags);
    }
}
/**
* Creates a suite of tests, allowing for grouping and hierarchical organization of tests.
* Suites can contain both tests and other suites, enabling complex test structures.
*
* @param {string} name - The name of the suite, used for identification and reporting.
* @param {Function} fn - A function that defines the tests and suites within this suite.
* @example
* ```ts
* // Define a suite with two tests
* suite('Math operations', () => {
*   test('should add two numbers', () => {
*     expect(add(1, 2)).toBe(3);
*   });
*
*   test('should subtract two numbers', () => {
*     expect(subtract(5, 2)).toBe(3);
*   });
* });
* ```
* @example
* ```ts
* // Define nested suites
* suite('String operations', () => {
*   suite('Trimming', () => {
*     test('should trim whitespace from start and end', () => {
*       expect('  hello  '.trim()).toBe('hello');
*     });
*   });
*
*   suite('Concatenation', () => {
*     test('should concatenate two strings', () => {
*       expect('hello' + ' ' + 'world').toBe('hello world');
*     });
*   });
* });
* ```
*/ const suite = createSuite();
/**
* Defines a test case with a given name and test function. The test function can optionally be configured with test options.
*
* @param {string | Function} name - The name of the test or a function that will be used as a test name.
* @param {TestOptions | TestFunction} [optionsOrFn] - Optional. The test options or the test function if no explicit name is provided.
* @param {number | TestOptions | TestFunction} [optionsOrTest] - Optional. The test function or options, depending on the previous parameters.
* @throws {Error} If called inside another test function.
* @example
* ```ts
* // Define a simple test
* test('should add two numbers', () => {
*   expect(add(1, 2)).toBe(3);
* });
* ```
* @example
* ```ts
* // Define a test with options
* test('should subtract two numbers', { retry: 3 }, () => {
*   expect(subtract(5, 2)).toBe(3);
* });
* ```
*/ const test = createTest(function(name, optionsOrFn, optionsOrTest) {
    if (getCurrentTest()) throw new Error("Calling the test function inside another test function is not allowed. Please put it inside \"describe\" or \"suite\" so it can be properly collected.");
    getCurrentSuite().test.fn.call(this, formatName(name), optionsOrFn, optionsOrTest);
});
/**
* Creates a suite of tests, allowing for grouping and hierarchical organization of tests.
* Suites can contain both tests and other suites, enabling complex test structures.
*
* @param {string} name - The name of the suite, used for identification and reporting.
* @param {Function} fn - A function that defines the tests and suites within this suite.
* @example
* ```ts
* // Define a suite with two tests
* describe('Math operations', () => {
*   test('should add two numbers', () => {
*     expect(add(1, 2)).toBe(3);
*   });
*
*   test('should subtract two numbers', () => {
*     expect(subtract(5, 2)).toBe(3);
*   });
* });
* ```
* @example
* ```ts
* // Define nested suites
* describe('String operations', () => {
*   describe('Trimming', () => {
*     test('should trim whitespace from start and end', () => {
*       expect('  hello  '.trim()).toBe('hello');
*     });
*   });
*
*   describe('Concatenation', () => {
*     test('should concatenate two strings', () => {
*       expect('hello' + ' ' + 'world').toBe('hello world');
*     });
*   });
* });
* ```
*/ const describe = suite;
/**
* Defines a test case with a given name and test function. The test function can optionally be configured with test options.
*
* @param {string | Function} name - The name of the test or a function that will be used as a test name.
* @param {TestOptions | TestFunction} [optionsOrFn] - Optional. The test options or the test function if no explicit name is provided.
* @param {number | TestOptions | TestFunction} [optionsOrTest] - Optional. The test function or options, depending on the previous parameters.
* @throws {Error} If called inside another test function.
* @example
* ```ts
* // Define a simple test
* it('adds two numbers', () => {
*   expect(add(1, 2)).toBe(3);
* });
* ```
* @example
* ```ts
* // Define a test with options
* it('subtracts two numbers', { retry: 3 }, () => {
*   expect(subtract(5, 2)).toBe(3);
* });
* ```
*/ const it = test;
let runner;
let defaultSuite;
let currentTestFilepath;
function assert(condition, message) {
    if (!condition) throw new Error(`Vitest failed to find ${message}. One of the following is possible:
- "vitest" is imported directly without running "vitest" command
- "vitest" is imported inside "globalSetup" (to fix this, use "setupFiles" instead, because "globalSetup" runs in a different context)
- "vitest" is imported inside Vite / Vitest config file
- Otherwise, it might be a Vitest bug. Please report it to https://github.com/vitest-dev/vitest/issues
`);
}
function getDefaultSuite() {
    assert(defaultSuite, "the default suite");
    return defaultSuite;
}
function getRunner() {
    assert(runner, "the runner");
    return runner;
}
function createDefaultSuite(runner) {
    const config = runner.config.sequence;
    const options = {};
    if (config.concurrent != null) options.concurrent = config.concurrent;
    const collector = suite("", options, ()=>{});
    // no parent suite for top-level tests
    delete collector.suite;
    return collector;
}
function clearCollectorContext(file, currentRunner) {
    currentTestFilepath = file.filepath;
    runner = currentRunner;
    if (!defaultSuite) defaultSuite = createDefaultSuite(currentRunner);
    defaultSuite.file = file;
    collectorContext.tasks.length = 0;
    defaultSuite.clear();
    collectorContext.currentSuite = defaultSuite;
}
function getCurrentSuite() {
    const currentSuite = collectorContext.currentSuite || defaultSuite;
    assert(currentSuite, "the current suite");
    return currentSuite;
}
function createSuiteHooks() {
    return {
        beforeAll: [],
        afterAll: [],
        beforeEach: [],
        afterEach: [],
        aroundEach: [],
        aroundAll: []
    };
}
const POSITIVE_INFINITY = Number.POSITIVE_INFINITY;
function assignDefined(target, source) {
    for(const key in source)if (source[key] !== void 0) target[key] = source[key];
    return target;
}
function parseArguments(optionsOrFn, timeoutOrTest) {
    if (timeoutOrTest != null && typeof timeoutOrTest === "object") throw new TypeError(`Signature "test(name, fn, { ... })" was deprecated in Vitest 3 and removed in Vitest 4. Please, provide options as a second argument instead.`);
    let options = {};
    let fn;
    // it('', () => {}, 1000)
    if (typeof timeoutOrTest === "number") options = {
        timeout: timeoutOrTest
    };
    else if (typeof optionsOrFn === "object") options = optionsOrFn;
    if (typeof optionsOrFn === "function") {
        if (typeof timeoutOrTest === "function") throw new TypeError("Cannot use two functions as arguments. Please use the second argument for options.");
        fn = optionsOrFn;
    } else if (typeof timeoutOrTest === "function") fn = timeoutOrTest;
    return {
        options,
        handler: fn
    };
}
// implementations
function createSuiteCollector(name, factory = ()=>{}, mode, each, suiteOptions) {
    const tasks = [];
    let suite;
    initSuite(true);
    const task = function(name = "", options = {}) {
        const currentSuite = collectorContext.currentSuite?.suite;
        const parentTags = (currentSuite ?? collectorContext.currentSuite?.file)?.tags || [];
        const testTags = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["A"])([
            ...parentTags,
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(options.tags)
        ]);
        const tagsOptions = testTags.map((tag)=>{
            const tagDefinition = runner.config.tags?.find((t)=>t.name === tag);
            if (!tagDefinition && runner.config.strictTags) throw createNoTagsError(runner.config.tags, tag);
            return tagDefinition;
        }).filter((r)=>r != null).sort((tag1, tag2)=>(tag2.priority ?? POSITIVE_INFINITY) - (tag1.priority ?? POSITIVE_INFINITY)).reduce((acc, tag)=>{
            const { name, description, priority, meta, ...options } = tag;
            assignDefined(acc, options);
            if (meta) acc.meta = Object.assign(acc.meta ?? Object.create(null), meta);
            return acc;
        }, {});
        const testOwnMeta = options.meta;
        const parentOptions = collectorContext.currentSuite?.options;
        options = assignDefined({
            ...parentOptions,
            ...tagsOptions
        }, options);
        const timeout = options.timeout ?? runner.config.testTimeout;
        // TODO: should this be `parentTask.meta`?
        // currently we don't inherit
        //   file.meta -> task.meta
        //   file.meta -> suite.meta (see initSuite)
        // but we do inherit
        //   suite.meta -> task.meta
        //   suite.meta -> suite.meta
        // and also
        //   file.tags -> task.tags
        //   file.tags -> suite.tags
        //   suite.tags -> suite.tags
        //   suite.tags -> task.tags
        const parentMeta = currentSuite?.meta;
        const tagMeta = tagsOptions.meta;
        const testMeta = Object.create(null);
        if (tagMeta) Object.assign(testMeta, tagMeta);
        if (parentMeta) Object.assign(testMeta, parentMeta);
        if (testOwnMeta) Object.assign(testMeta, testOwnMeta);
        const task = {
            id: "",
            name,
            fullName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTaskName"])([
                currentSuite?.fullName ?? collectorContext.currentSuite?.file?.fullName,
                name
            ]),
            fullTestName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTaskName"])([
                currentSuite?.fullTestName,
                name
            ]),
            suite: currentSuite,
            each: options.each,
            fails: options.fails,
            context: void 0,
            type: "test",
            file: currentSuite?.file ?? collectorContext.currentSuite?.file,
            timeout,
            retry: options.retry ?? runner.config.retry,
            repeats: options.repeats ?? runner.config.repeats,
            mode: options.only ? "only" : options.skip ? "skip" : options.todo ? "todo" : "run",
            meta: testMeta,
            annotations: [],
            artifacts: [],
            benchmarks: [],
            tags: testTags
        };
        const handler = options.handler;
        if (task.mode === "run" && !handler) task.mode = "todo";
        if (options.concurrent ?? runner.config.sequence.concurrent) task.concurrent = true;
        task.shuffle = suiteOptions?.shuffle;
        const context = createTestContext(task, runner);
        // create test context
        Object.defineProperty(task, "context", {
            value: context,
            enumerable: false
        });
        setTestFixture(context, options.fixtures ?? new TestFixtures());
        const limit = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        const stackTraceError = /* @__PURE__ */ new Error("STACK_TRACE_ERROR");
        Error.stackTraceLimit = limit;
        if (handler) setFn(task, withTimeout(withCancel(withAwaitAsyncAssertions(withFixtures(handler, {
            context
        }), task), context), timeout, false, stackTraceError, (_, error)=>abortIfTimeout([
                context
            ], error)));
        if (runner.config.includeTaskLocation) {
            const stack = findTestFileStackTrace(currentTestFilepath, stackTraceError);
            if (stack) task.location = {
                line: stack.line,
                column: stack.column
            };
        }
        tasks.push(task);
        return task;
    };
    const test = createTest(function(name, optionsOrFn, timeoutOrTest) {
        const { options, handler } = parseArguments(optionsOrFn, timeoutOrTest);
        const concurrent = this.concurrent ?? options?.concurrent;
        if (concurrent != null) options.concurrent = concurrent;
        const test = task(formatName(name), {
            ...assignDefined({
                ...this
            }, options),
            handler
        });
        test.type = "test";
    });
    const collector = {
        type: "collector",
        name,
        mode,
        suite,
        options: suiteOptions,
        test,
        file: suite.file,
        tasks,
        collect,
        task,
        clear,
        on: addHook
    };
    function addHook(name, ...fn) {
        getHooks(suite)[name].push(...fn);
    }
    function initSuite(includeLocation) {
        if (typeof suiteOptions === "number") suiteOptions = {
            timeout: suiteOptions
        };
        const currentSuite = collectorContext.currentSuite?.suite;
        const parentTask = currentSuite ?? collectorContext.currentSuite?.file;
        const suiteTags = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(suiteOptions?.tags);
        validateTags(runner.config, suiteTags);
        suite = {
            id: "",
            type: "suite",
            name,
            fullName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTaskName"])([
                currentSuite?.fullName ?? collectorContext.currentSuite?.file?.fullName,
                name
            ]),
            fullTestName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTaskName"])([
                currentSuite?.fullTestName,
                name
            ]),
            suite: currentSuite,
            mode,
            each,
            file: currentSuite?.file ?? collectorContext.currentSuite?.file,
            shuffle: suiteOptions?.shuffle,
            tasks: [],
            meta: suiteOptions?.meta ?? Object.create(null),
            concurrent: suiteOptions?.concurrent,
            tags: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["A"])([
                ...parentTask?.tags || [],
                ...suiteTags
            ])
        };
        if (runner && includeLocation && runner.config.includeTaskLocation) {
            const limit = Error.stackTraceLimit;
            Error.stackTraceLimit = 15;
            const error = /* @__PURE__ */ new Error("stacktrace");
            Error.stackTraceLimit = limit;
            const stack = findTestFileStackTrace(currentTestFilepath, error);
            if (stack) suite.location = {
                line: stack.line,
                column: stack.column
            };
        }
        setHooks(suite, createSuiteHooks());
    }
    function clear() {
        tasks.length = 0;
        initSuite(false);
    }
    async function collect(file) {
        if (!file) throw new TypeError("File is required to collect tasks.");
        if (factory) await runWithSuite(collector, ()=>factory(test));
        const allChildren = [];
        let containsOnly = false;
        let containsTest = false;
        for (const i of tasks){
            const child = i.type === "collector" ? await i.collect(file) : i;
            allChildren.push(child);
            if (child.mode === "only" || child.type === "suite" && child.containsOnly) containsOnly = true;
            if (child.type === "test" || child.type === "suite" && child.containsTest) containsTest = true;
        }
        suite.tasks = allChildren;
        suite.containsOnly = containsOnly;
        suite.containsTest = containsTest;
        return suite;
    }
    collectTask(collector);
    return collector;
}
function withAwaitAsyncAssertions(fn, task) {
    return async (...args)=>{
        const fnResult = await fn(...args);
        // some async expect will be added to this array, in case user forget to await them
        if (task.promises) {
            const errors = (await Promise.allSettled(task.promises)).map((r)=>r.status === "rejected" ? r.reason : void 0).filter(Boolean);
            if (errors.length) throw errors;
        }
        return fnResult;
    };
}
function createSuite() {
    function suiteFn(name, factoryOrOptions, optionsOrFactory) {
        if (getCurrentTest()) throw new Error("Calling the suite function inside test function is not allowed. It can be only called at the top level or inside another suite function.");
        const currentSuite = collectorContext.currentSuite || defaultSuite;
        let { options, handler: factory } = parseArguments(factoryOrOptions, optionsOrFactory);
        const { meta: parentMeta, ...parentOptions } = currentSuite?.options || {};
        // inherit options from current suite
        options = assignDefined({
            ...parentOptions
        }, options);
        const shuffle = this.shuffle ?? options.shuffle ?? currentSuite?.options?.shuffle ?? runner?.config.sequence.shuffle;
        if (shuffle != null) options.shuffle = shuffle;
        let mode = this.only ?? options.only ? "only" : this.skip ?? options.skip ? "skip" : this.todo ?? options.todo ? "todo" : "run";
        // passed as test(name), assume it's a "todo"
        if (mode === "run" && !factory) mode = "todo";
        const concurrent = this.concurrent ?? options.concurrent;
        if (concurrent != null) options.concurrent = concurrent;
        if (parentMeta) options.meta = Object.assign(Object.create(null), parentMeta, options.meta);
        return createSuiteCollector(formatName(name), factory, mode, this.each, options);
    }
    suiteFn.each = function(cases, ...args) {
        const context = getChainableContext(this);
        const suite = context.withContext();
        context.setContext("each", true);
        if (Array.isArray(cases) && args.length) cases = formatTemplateString(cases, args);
        return (name, optionsOrFn, fnOrOptions)=>{
            const _name = formatName(name);
            const arrayOnlyCases = cases.every(Array.isArray);
            const { options, handler } = parseArguments(optionsOrFn, fnOrOptions);
            const fnFirst = typeof optionsOrFn === "function";
            cases.forEach((i, idx)=>{
                const items = Array.isArray(i) ? i : [
                    i
                ];
                if (fnFirst) {
                    if (arrayOnlyCases) suite(formatTitle(_name, items, idx), handler ? ()=>handler(...items) : void 0, options.timeout);
                    else suite(formatTitle(_name, items, idx), handler ? ()=>handler(i) : void 0, options.timeout);
                } else if (arrayOnlyCases) suite(formatTitle(_name, items, idx), options, handler ? ()=>handler(...items) : void 0);
                else suite(formatTitle(_name, items, idx), options, handler ? ()=>handler(i) : void 0);
            });
            context.setContext("each", void 0);
        };
    };
    suiteFn.for = function(cases, ...args) {
        const suite = getChainableContext(this).withContext();
        if (Array.isArray(cases) && args.length) cases = formatTemplateString(cases, args);
        return (name, optionsOrFn, fnOrOptions)=>{
            const name_ = formatName(name);
            const { options, handler } = parseArguments(optionsOrFn, fnOrOptions);
            cases.forEach((item, idx)=>{
                suite(formatTitle(name_, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(item), idx), options, handler ? ()=>handler(item) : void 0);
            });
        };
    };
    suiteFn.skipIf = (condition)=>condition ? suite.skip : suite;
    suiteFn.runIf = (condition)=>condition ? suite : suite.skip;
    return createChainable([
        "concurrent",
        "shuffle",
        "skip",
        "only",
        "todo"
    ], suiteFn);
}
function createTaskCollector(fn) {
    const taskFn = fn;
    taskFn.each = function(cases, ...args) {
        const context = getChainableContext(this);
        const test = context.withContext();
        context.setContext("each", true);
        if (Array.isArray(cases) && args.length) cases = formatTemplateString(cases, args);
        return (name, optionsOrFn, fnOrOptions)=>{
            const _name = formatName(name);
            const arrayOnlyCases = cases.every(Array.isArray);
            const { options, handler } = parseArguments(optionsOrFn, fnOrOptions);
            const fnFirst = typeof optionsOrFn === "function";
            cases.forEach((i, idx)=>{
                const items = Array.isArray(i) ? i : [
                    i
                ];
                if (fnFirst) {
                    if (arrayOnlyCases) test(formatTitle(_name, items, idx), handler ? ()=>handler(...items) : void 0, options.timeout);
                    else test(formatTitle(_name, items, idx), handler ? ()=>handler(i) : void 0, options.timeout);
                } else if (arrayOnlyCases) test(formatTitle(_name, items, idx), options, handler ? ()=>handler(...items) : void 0);
                else test(formatTitle(_name, items, idx), options, handler ? ()=>handler(i) : void 0);
            });
            context.setContext("each", void 0);
        };
    };
    taskFn.for = function(cases, ...args) {
        const test = getChainableContext(this).withContext();
        if (Array.isArray(cases) && args.length) cases = formatTemplateString(cases, args);
        return (name, optionsOrFn, fnOrOptions)=>{
            const _name = formatName(name);
            const { options, handler } = parseArguments(optionsOrFn, fnOrOptions);
            cases.forEach((item, idx)=>{
                // monkey-patch handler to allow parsing fixture
                const handlerWrapper = handler ? (ctx)=>handler(item, ctx) : void 0;
                if (handlerWrapper) configureProps(handlerWrapper, {
                    index: 1,
                    original: handler
                });
                test(formatTitle(_name, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(item), idx), options, handlerWrapper);
            });
        };
    };
    taskFn.skipIf = function(condition) {
        return getChainableContext(this).extendContext({
            skip: !!condition
        });
    };
    taskFn.runIf = function(condition) {
        return getChainableContext(this).extendContext({
            skip: !condition
        });
    };
    /**
	* Parse builder pattern arguments into a fixtures object.
	* Handles both builder pattern (name, options?, value) and object syntax.
	*/ function parseBuilderFixtures(fixturesOrName, optionsOrFn, maybeFn) {
        // Object syntax: just return as-is
        if (typeof fixturesOrName !== "string") return fixturesOrName;
        const fixtureName = fixturesOrName;
        let fixtureOptions;
        let fixtureValue;
        if (maybeFn !== void 0) {
            // (name, options, value) or (name, options, fn)
            fixtureOptions = optionsOrFn;
            fixtureValue = maybeFn;
        } else if (optionsOrFn !== null && typeof optionsOrFn === "object" && !Array.isArray(optionsOrFn) && TestFixtures.isFixtureOptions(optionsOrFn)) {
            // (name, options) with no value - treat as empty object fixture
            fixtureOptions = optionsOrFn;
            fixtureValue = {};
        } else {
            // (name, value) or (name, fn)
            fixtureOptions = void 0;
            fixtureValue = optionsOrFn;
        }
        // Function value: wrap with onCleanup pattern
        if (typeof fixtureValue === "function") {
            const builderFn = fixtureValue;
            // Wrap builder pattern function (returns value) to use() pattern
            const fixture = async (ctx, use)=>{
                let cleanup;
                const onCleanup = (fn)=>{
                    if (cleanup !== void 0) throw new Error("onCleanup can only be called once per fixture. Define separate fixtures if you need multiple cleanup functions.");
                    cleanup = fn;
                };
                await use(await builderFn(ctx, {
                    onCleanup
                }));
                if (cleanup) await cleanup();
            };
            configureProps(fixture, {
                original: builderFn
            });
            if (fixtureOptions) return {
                [fixtureName]: [
                    fixture,
                    fixtureOptions
                ]
            };
            return {
                [fixtureName]: fixture
            };
        }
        // Non-function value: use directly
        if (fixtureOptions) return {
            [fixtureName]: [
                fixtureValue,
                fixtureOptions
            ]
        };
        return {
            [fixtureName]: fixtureValue
        };
    }
    taskFn.override = function(fixturesOrName, optionsOrFn, maybeFn) {
        const userFixtures = parseBuilderFixtures(fixturesOrName, optionsOrFn, maybeFn);
        getChainableContext(this).getFixtures().override(runner, userFixtures);
        return this;
    };
    taskFn.scoped = function(fixtures) {
        console.warn(`test.scoped() is deprecated and will be removed in future versions. Please use test.override() instead.`);
        return this.override(fixtures);
    };
    taskFn.extend = function(fixturesOrName, optionsOrFn, maybeFn) {
        const userFixtures = parseBuilderFixtures(fixturesOrName, optionsOrFn, maybeFn);
        const fixtures = getChainableContext(this).getFixtures().extend(runner, userFixtures);
        const _test = createTest(function(name, optionsOrFn, optionsOrTest) {
            fn.call(this, formatName(name), optionsOrFn, optionsOrTest);
        });
        getChainableContext(_test).mergeContext({
            fixtures
        });
        return _test;
    };
    taskFn.describe = suite;
    taskFn.suite = suite;
    taskFn.beforeEach = beforeEach;
    taskFn.afterEach = afterEach;
    taskFn.beforeAll = beforeAll;
    taskFn.afterAll = afterAll;
    taskFn.aroundEach = aroundEach;
    taskFn.aroundAll = aroundAll;
    return createChainable([
        "concurrent",
        "skip",
        "only",
        "todo",
        "fails"
    ], taskFn, {
        fixtures: new TestFixtures()
    });
}
function createTest(fn) {
    return createTaskCollector(fn);
}
function formatName(name) {
    return typeof name === "string" ? name : typeof name === "function" ? name.name || "<anonymous>" : String(name);
}
function formatTitle(template, items, idx) {
    if (template.includes("%#") || template.includes("%$")) // '%#' match index of the test case
    template = template.replace(/%%/g, "__vitest_escaped_%__").replace(/%#/g, `${idx}`).replace(/%\$/g, `${idx + 1}`).replace(/__vitest_escaped_%__/g, "%%");
    const count = template.split("%").length - 1;
    if (template.includes("%f")) (template.match(/%f/g) || []).forEach((_, i)=>{
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["z"])(items[i]) || Object.is(items[i], -0)) {
            // Replace the i-th occurrence of '%f' with '-%f'
            let occurrence = 0;
            template = template.replace(/%f/g, (match)=>{
                occurrence++;
                return occurrence === i + 1 ? "-%f" : match;
            });
        }
    });
    const inspectOptions = {
        truncate: runner.config.taskTitleValueFormatTruncate
    };
    const isObjectItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])(items[0]);
    function formatAttribute(s) {
        return s.replace(/\$([$\p{ID_Continue}.]+)/gu, (_, key)=>{
            const isArrayKey = /^\d+$/.test(key);
            if (!isObjectItem && !isArrayKey) return `$${key}`;
            const arrayElement = isArrayKey ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["B"])(items, key) : void 0;
            const value = isObjectItem ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["B"])(items[0], key, arrayElement) : arrayElement;
            // print string without quotes
            if (typeof value === "string") return inspectOptions.truncate ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(value, inspectOptions.truncate) : value;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["i"])(value, inspectOptions);
        });
    }
    let output = "";
    let i = 0;
    handleRegexMatch(template, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"], // format "%"
    (match)=>{
        if (i < count) output += (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$display$2e$Cj2h2zsY$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["f"])([
            match[0],
            items[i++]
        ], inspectOptions);
        else output += match[0];
    }, // format "$"
    (nonMatch)=>{
        output += formatAttribute(nonMatch);
    });
    return output;
}
// based on https://github.com/unocss/unocss/blob/2e74b31625bbe3b9c8351570749aa2d3f799d919/packages/autocomplete/src/parse.ts#L11
function handleRegexMatch(input, regex, onMatch, onNonMatch) {
    let lastIndex = 0;
    for (const m of input.matchAll(regex)){
        if (lastIndex < m.index) onNonMatch(input.slice(lastIndex, m.index));
        onMatch(m);
        lastIndex = m.index + m[0].length;
    }
    if (lastIndex < input.length) onNonMatch(input.slice(lastIndex));
}
function formatTemplateString(cases, args) {
    const header = cases.join("").trim().replace(/ /g, "").split("\n").map((i)=>i.split("|"))[0];
    const res = [];
    for(let i = 0; i < Math.floor(args.length / header.length); i++){
        const oneCase = {};
        for(let j = 0; j < header.length; j++)oneCase[header[j]] = args[i * header.length + j];
        res.push(oneCase);
    }
    return res;
}
/**
* @experimental
* @advanced
*
* Records a custom test artifact during test execution.
*
* This function allows you to attach structured data, files, or metadata to a test.
*
* Vitest automatically injects the source location where the artifact was created and manages any attachments you include.
*
* **Note:** artifacts must be recorded before the task is reported. Any artifacts recorded after that will not be included in the task.
*
* @param task - The test task context, typically accessed via `this.task` in custom matchers or `context.task` in tests
* @param artifact - The artifact to record. Must extend {@linkcode TestArtifactBase}
*
* @returns A promise that resolves to the recorded artifact with location injected
*
* @throws {Error} If the test runner doesn't support artifacts
*
* @example
* ```ts
* // In a custom assertion
* async function toHaveValidSchema(this: MatcherState, actual: unknown) {
*   const validation = validateSchema(actual)
*
*   await recordArtifact(this.task, {
*     type: 'my-plugin:schema-validation',
*     passed: validation.valid,
*     errors: validation.errors,
*   })
*
*   return { pass: validation.valid, message: () => '...' }
* }
* ```
*/ async function recordArtifact(task, artifact) {
    const runner = getRunner();
    const stack = findTestFileStackTrace(task.file.filepath, /* @__PURE__ */ new Error("STACK_TRACE"));
    if (stack) {
        artifact.location = {
            file: stack.file,
            line: stack.line,
            column: stack.column
        };
        if (artifact.type === "internal:annotation") artifact.annotation.location = artifact.location;
    }
    if (Array.isArray(artifact.attachments)) for (const attachment of artifact.attachments)manageArtifactAttachment(attachment);
    // annotations won't resolve as artifacts for backwards compatibility until next major
    if (artifact.type === "internal:annotation") return artifact;
    if (!runner.onTestArtifactRecord) throw new Error(`Test runner doesn't support test artifacts.`);
    await finishSendTasksUpdate(runner);
    const resolvedArtifact = await runner.onTestArtifactRecord(task, artifact);
    task.artifacts.push(resolvedArtifact);
    return resolvedArtifact;
}
const table = [];
for(let i = 65; i < 91; i++)table.push(String.fromCharCode(i));
for(let i = 97; i < 123; i++)table.push(String.fromCharCode(i));
for(let i = 0; i < 10; i++)table.push(i.toString(10));
table.push("+", "/");
function encodeUint8Array(bytes) {
    let base64 = "";
    const len = bytes.byteLength;
    for(let i = 0; i < len; i += 3)if (len === i + 1) {
        // last 1 byte
        const a = (bytes[i] & 252) >> 2;
        const b = (bytes[i] & 3) << 4;
        base64 += table[a];
        base64 += table[b];
        base64 += "==";
    } else if (len === i + 2) {
        // last 2 bytes
        const a = (bytes[i] & 252) >> 2;
        const b = (bytes[i] & 3) << 4 | (bytes[i + 1] & 240) >> 4;
        const c = (bytes[i + 1] & 15) << 2;
        base64 += table[a];
        base64 += table[b];
        base64 += table[c];
        base64 += "=";
    } else {
        const a = (bytes[i] & 252) >> 2;
        const b = (bytes[i] & 3) << 4 | (bytes[i + 1] & 240) >> 4;
        const c = (bytes[i + 1] & 15) << 2 | (bytes[i + 2] & 192) >> 6;
        const d = bytes[i + 2] & 63;
        base64 += table[a];
        base64 += table[b];
        base64 += table[c];
        base64 += table[d];
    }
    return base64;
}
/**
* Records an async operation associated with a test task.
*
* This function tracks promises that should be awaited before a test completes.
* The promise is automatically removed from the test's promise list once it settles.
*/ function recordAsyncOperation(test, promise) {
    // if promise is explicitly awaited, remove it from the list
    promise = promise.finally(()=>{
        if (!test.promises) return;
        const index = test.promises.indexOf(promise);
        if (index !== -1) test.promises.splice(index, 1);
    });
    // record promise
    if (!test.promises) test.promises = [];
    test.promises.push(promise);
    return promise;
}
/**
* Validates and prepares a test attachment for serialization.
*
* This function ensures attachments have either `body` or `path` set (but not both), and converts `Uint8Array` bodies to base64-encoded strings for easier serialization.
*
* @param attachment - The attachment to validate and prepare
*
* @throws {TypeError} If neither `body` nor `path` is provided
* @throws {TypeError} If both `body` and `path` are provided
*/ function manageArtifactAttachment(attachment) {
    if (attachment.body == null && !attachment.path) throw new TypeError(`Test attachment requires "body" or "path" to be set. Both are missing.`);
    if (attachment.body && attachment.path) throw new TypeError(`Test attachment requires only one of "body" or "path" to be set. Both are specified.`);
    if (attachment.path && attachment.bodyEncoding) throw new TypeError(`Test attachment with "path" should not have "bodyEncoding" specified.`);
    // convert to a string so it's easier to serialise
    if (attachment.body instanceof Uint8Array) attachment.body = encodeUint8Array(attachment.body);
    if (attachment.body != null) attachment.bodyEncoding ??= "base64";
}
const now$2 = globalThis.performance ? globalThis.performance.now.bind(globalThis.performance) : Date.now;
// makes an operation deadline derived from the task fire before the task timer
const DERIVED_BUFFER = 100;
// how long the task timer waits for a tracked operation past that operation's own deadline
const SETTLE_GRACE = 500;
class TaskDeadline {
    startTime = now$2();
    endTime;
    timer;
    operations = /* @__PURE__ */ new Set();
    constructor(timeout, onTimeout){
        this.endTime = this.startTime + timeout;
        const { setTimeout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
        this.timer = setTimeout(onTimeout, timeout);
        // `unref` might not exist in browser
        this.timer.unref?.();
    }
    remaining() {
        return this.endTime - now$2();
    }
    exceeded() {
        return now$2() >= this.endTime;
    }
    clear() {
        const { clearTimeout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
        clearTimeout(this.timer);
    }
    /** timeout for an operation that must fail before the task does */ derive() {
        return Math.max(Math.floor(this.remaining()) - DERIVED_BUFFER, 1);
    }
    /** Registers an operation with its own timeout; see `settle`. */ track(name, promise, timeout, source) {
        const operation = {
            name,
            source,
            promise,
            endTime: now$2() + timeout
        };
        this.operations.add(operation);
        promise.finally(()=>this.operations.delete(operation)).catch(()=>{});
        return promise;
    }
    /**
	* Waits for the operations that were due before the task, if possible.
	*/ settle() {
        if (!this.operations.size) return;
        const operations = [
            ...this.operations
        ];
        const pending = ()=>operations.filter((operation)=>this.operations.has(operation));
        const due = operations.filter((operation)=>operation.endTime <= this.endTime);
        if (!due.length) // return operations whose timeout is larger than task for a better stack trace
        return Promise.resolve(operations);
        const { setTimeout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
        const waitUntil = Math.max(...due.map((operation)=>operation.endTime)) + SETTLE_GRACE;
        return Promise.race([
            Promise.all(due.map((operation)=>operation.promise)).then(pending),
            new Promise((resolve)=>setTimeout(()=>{
                    resolve(pending());
                // the grace may already be in the past
                }, Math.max(waitUntil - now$2(), 0)))
        ]);
    }
}
const collectorContext = {
    tasks: [],
    currentSuite: null
};
function collectTask(task) {
    collectorContext.currentSuite?.tasks.push(task);
}
async function runWithSuite(suite, fn) {
    const prev = collectorContext.currentSuite;
    collectorContext.currentSuite = suite;
    await fn();
    collectorContext.currentSuite = prev;
}
function withTimeout(fn, timeout, isHook = false, stackTraceError, onTimeout) {
    if (timeout <= 0 || timeout === Number.POSITIVE_INFINITY) return fn;
    // this function name is used to filter error in test/e2e/test/fails.test.ts
    return function runWithTimeout(...args) {
        const runner = getRunner();
        const previousDeadline = runner._deadline;
        return new Promise((resolve_, reject_)=>{
            let settled = false;
            const deadline = new TaskDeadline(timeout, ()=>{
                // an operation derived a shorter deadline from this one,
                // so its error describes the failure better than a generic timeout
                const pending = deadline.settle();
                if (pending) {
                    pending.then(rejectTimeoutError, reject);
                    return;
                }
                rejectTimeoutError();
            });
            runner._deadline = deadline;
            function rejectTimeoutError(pending) {
                if (settled) return;
                settled = true;
                const error = makeTimeoutError(isHook, timeout, stackTraceError, pending);
                onTimeout?.(args, error);
                reject_(error);
            }
            function resolve(result) {
                runner._deadline = previousDeadline;
                deadline.clear();
                // if test/hook took too long in microtask, setTimeout won't be triggered,
                // but we still need to fail the test, see
                // https://github.com/vitest-dev/vitest/issues/2920
                if (deadline.exceeded()) {
                    rejectTimeoutError();
                    return;
                }
                settled = true;
                resolve_(result);
            }
            function reject(error) {
                if (settled) return;
                settled = true;
                runner._deadline = previousDeadline;
                deadline.clear();
                reject_(error);
            }
            // sync test/hook will be caught by try/catch
            try {
                const result = fn(...args);
                // the result is a thenable, we don't wrap this in Promise.resolve
                // to avoid creating new promises
                if (typeof result === "object" && result != null && typeof result.then === "function") result.then(resolve, reject);
                else resolve(result);
            } // user sync test/hook throws an error
            catch (error) {
                reject(error);
            }
        });
    };
}
function withCancel(fn, context) {
    return function runWithCancel(...args) {
        const signal = context.signal;
        return new Promise((resolve, reject)=>{
            const onAbort = ()=>reject(signal.reason);
            signal.addEventListener("abort", onAbort, {
                once: true
            });
            const cleanup = ()=>signal.removeEventListener("abort", onAbort);
            try {
                const result = fn(...args);
                if (typeof result === "object" && result != null && typeof result.then === "function") result.then((value)=>{
                    cleanup();
                    resolve(value);
                }, (error)=>{
                    cleanup();
                    reject(error);
                });
                else {
                    cleanup();
                    resolve(result);
                }
            } catch (error) {
                cleanup();
                reject(error);
            }
        });
    };
}
const abortControllers = /* @__PURE__ */ new WeakMap();
function abortIfTimeout([context], error) {
    if (context) abortContextSignal(context, error);
}
function abortContextSignal(context, error) {
    abortControllers.get(context)?.abort(error);
}
function resetContextSignal(context) {
    // the next attempt of a cancelled run starts aborted
    if (abortControllers.get(context)?.signal.reason instanceof TestRunAbortError) return;
    const abortController = new AbortController();
    abortControllers.set(context, abortController);
    context.signal = abortController.signal;
}
function createTestContext(test, runner) {
    const context = function() {
        throw new Error("done() callback is deprecated, use promise instead");
    };
    resetContextSignal(context);
    context.task = test;
    context.skip = (condition, note)=>{
        if (condition === false) // do nothing
        return;
        test.result ??= {
            state: "skip"
        };
        test.result.pending = true;
        throw new PendingError("test is skipped; abort execution", test, typeof condition === "string" ? condition : note);
    };
    context.annotate = (message, type, attachment)=>{
        if (test.result && test.result.state !== "run") throw new Error(`Cannot annotate tests outside of the test run. The test "${test.name}" finished running with the "${test.result.state}" state already.`);
        const annotation = {
            message,
            type: typeof type === "object" || type === void 0 ? "notice" : type
        };
        const annotationAttachment = typeof type === "object" ? type : attachment;
        if (annotationAttachment) {
            annotation.attachment = annotationAttachment;
            manageArtifactAttachment(annotation.attachment);
        }
        return recordAsyncOperation(test, recordArtifact(test, {
            type: "internal:annotation",
            annotation
        }).then(async ({ annotation })=>{
            if (!runner.onTestAnnotate) throw new Error(`Test runner doesn't support test annotations.`);
            await finishSendTasksUpdate(runner);
            const resolvedAnnotation = await runner.onTestAnnotate(test, annotation);
            test.annotations.push(resolvedAnnotation);
            return resolvedAnnotation;
        }));
    };
    context.onTestFailed = (handler, timeout)=>{
        test.onFailed ||= [];
        test.onFailed.push(withTimeout(handler, timeout ?? runner.config.hookTimeout, true, /* @__PURE__ */ new Error("STACK_TRACE_ERROR"), (_, error)=>abortContextSignal(context, error)));
    };
    context.onTestFinished = (handler, timeout)=>{
        test.onFinished ||= [];
        test.onFinished.push(withTimeout(handler, timeout ?? runner.config.hookTimeout, true, /* @__PURE__ */ new Error("STACK_TRACE_ERROR"), (_, error)=>abortContextSignal(context, error)));
    };
    return runner.extendTaskContext?.(context) || context;
}
function makeTimeoutError(isHook, timeout, stackTraceError, pending) {
    const waiting = pending?.length ? ` while waiting for ${pending.map((operation)=>operation.name).join(", ")}` : "";
    // point at the action the task is stuck on rather than at the task itself
    const lastOperationSource = pending?.at(-1)?.source;
    if (lastOperationSource) stackTraceError = lastOperationSource;
    const message = `${isHook ? "Hook" : "Test"} timed out in ${timeout}ms${waiting}.\nIf this is a long-running ${isHook ? "hook" : "test"}, pass a timeout value as the last argument or configure it globally with "${isHook ? "hookTimeout" : "testTimeout"}".`;
    const error = isHook ? new HookTimeoutError(message) : new TestTimeoutError(message);
    if (stackTraceError?.stack) error.stack = stackTraceError.stack.replace(`${stackTraceError.name}: ${stackTraceError.message}`, `${error.name}: ${error.message}`);
    return error;
}
async function runSetupFiles(config, files, runner) {
    if (config.sequence.setupFiles === "parallel") await Promise.all(files.map(async (fsPath)=>{
        await runner.importFile(fsPath, "setup");
    }));
    else for (const fsPath of files)await runner.importFile(fsPath, "setup");
}
const now$1 = globalThis.performance ? globalThis.performance.now.bind(globalThis.performance) : Date.now;
async function collectTests(specs, runner) {
    const files = [];
    const config = runner.config;
    const $ = runner.trace;
    let defaultTagsFilter;
    for (const spec of specs){
        const filepath = typeof spec === "string" ? spec : spec.filepath;
        await $("collect_spec", {
            "code.file.path": filepath
        }, async ()=>{
            runner._currentSpecification = typeof spec === "string" ? {
                filepath: spec
            } : spec;
            const testLocations = typeof spec === "string" ? void 0 : spec.testLocations;
            const testNamePattern = typeof spec === "string" ? void 0 : spec.testNamePattern;
            const testIds = typeof spec === "string" ? void 0 : spec.testIds;
            const testNames = typeof spec === "string" ? void 0 : spec.testNames;
            const testTagsFilter = typeof spec === "object" && spec.testTagsFilter ? createTagsFilter(spec.testTagsFilter, config.tags) : void 0;
            const fileTags = typeof spec === "string" ? [] : spec.fileTags || [];
            const file = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFileTask"])(filepath, config.root, config.name, runner.pool, runner.viteEnvironment, {
                __vitest_label__: config.mergeReportsLabel
            });
            file.tags = fileTags;
            file.shuffle = config.sequence.shuffle;
            try {
                validateTags(runner.config, fileTags);
                runner.onCollectStart?.(file);
                clearCollectorContext(file, runner);
                const setupFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(config.setupFiles);
                const fetchBeforeSetup = runner.getModuleFetchDuration?.();
                if (setupFiles.length) {
                    const setupStart = now$1();
                    await runSetupFiles(config, setupFiles, runner);
                    file.setupDuration = now$1() - setupStart;
                } else file.setupDuration = 0;
                const fetchBeforeCollect = runner.getModuleFetchDuration?.();
                if (fetchBeforeSetup != null && fetchBeforeCollect != null) file.setupFetchDuration = fetchBeforeCollect - fetchBeforeSetup;
                const collectStart = now$1();
                await runner.importFile(filepath, "collect");
                const durations = runner.getImportDurations?.();
                if (durations) file.importDurations = durations;
                const defaultTasks = await getDefaultSuite().collect(file);
                const fileHooks = createSuiteHooks();
                mergeHooks(fileHooks, getHooks(defaultTasks));
                for (const c of [
                    ...defaultTasks.tasks,
                    ...collectorContext.tasks
                ])if (c.type === "test" || c.type === "suite") file.tasks.push(c);
                else if (c.type === "collector") {
                    const suite = await c.collect(file);
                    if (suite.name || suite.tasks.length) {
                        mergeHooks(fileHooks, getHooks(suite));
                        file.tasks.push(suite);
                    }
                }
                setHooks(file, fileHooks);
                file.collectDuration = now$1() - collectStart;
                const fetchAfterCollect = runner.getModuleFetchDuration?.();
                if (fetchBeforeCollect != null && fetchAfterCollect != null) file.collectFetchDuration = fetchAfterCollect - fetchBeforeCollect;
            } catch (e) {
                file.result = {
                    state: "fail",
                    errors: e instanceof AggregateError ? e.errors.map((e)=>processError(e, runner.config._diffOptions)) : [
                        processError(e, runner.config._diffOptions)
                    ]
                };
                const durations = runner.getImportDurations?.();
                if (durations) file.importDurations = durations;
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateSuiteHash"])(file);
            // the file's children are assembled here (not in a suite collector), so
            // roll up the collection-time flags for the file itself
            file.containsOnly = file.tasks.some((t)=>t.mode === "only" || t.type === "suite" && t.containsOnly);
            file.containsTest = file.tasks.some((t)=>t.type === "test" || t.type === "suite" && t.containsTest);
            const hasOnlyTasks = file.containsOnly;
            if (!testTagsFilter && !defaultTagsFilter && config.tagsFilter) defaultTagsFilter = createTagsFilter(config.tagsFilter, config.tags);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["interpretTaskModes"])(file, testNamePattern ?? config.testNamePattern, testLocations, testIds, testNames, testTagsFilter ?? defaultTagsFilter, hasOnlyTasks, false, config.allowOnly);
            if (file.mode === "queued") file.mode = "run";
            files.push(file);
        });
    }
    return files;
}
function mergeHooks(baseHooks, hooks) {
    for(const _key in hooks){
        const key = _key;
        baseHooks[key].push(...hooks[key]);
    }
    return baseHooks;
}
/**
* Partition in tasks groups by consecutive concurrent
*/ function partitionSuiteChildren(suite) {
    let tasksGroup = [];
    const tasksGroups = [];
    for (const c of suite.tasks)if (tasksGroup.length === 0 || c.concurrent === tasksGroup[0].concurrent) tasksGroup.push(c);
    else {
        tasksGroups.push(tasksGroup);
        tasksGroup = [
            c
        ];
    }
    if (tasksGroup.length > 0) tasksGroups.push(tasksGroup);
    return tasksGroups;
}
const now = globalThis.performance ? globalThis.performance.now.bind(globalThis.performance) : Date.now;
const unixNow = Date.now;
const { clearTimeout, setTimeout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$source$2d$map$2e$DPHGMWvM$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])();
let limitMaxConcurrency;
let limitTestConcurrency;
/**
* Normalizes retry configuration to extract individual values.
* Handles both number and object forms.
*/ function getRetryCount(retry) {
    if (retry === void 0) return 0;
    if (typeof retry === "number") return retry;
    return retry.count ?? 0;
}
function getRetryDelay(retry) {
    if (retry === void 0) return 0;
    if (typeof retry === "number") return 0;
    return retry.delay ?? 0;
}
function getRetryCondition(retry) {
    if (retry === void 0) return;
    if (typeof retry === "number") return;
    return retry.condition;
}
function updateSuiteHookState(task, name, state, runner) {
    if (!task.result) task.result = {
        state: "run"
    };
    if (!task.result.hooks) task.result.hooks = {};
    const suiteHooks = task.result.hooks;
    if (suiteHooks) {
        suiteHooks[name] = state;
        let event = state === "run" ? "before-hook-start" : "before-hook-end";
        if (name === "afterAll" || name === "afterEach") event = state === "run" ? "after-hook-start" : "after-hook-end";
        updateTask(event, task, runner);
    }
}
function getSuiteHooks(suite, name, sequence) {
    const hooks = getHooks(suite)[name];
    if (sequence === "stack" && (name === "afterAll" || name === "afterEach")) return hooks.slice().reverse();
    return hooks;
}
async function callTestHooks(runner, test, hooks, sequence) {
    if (sequence === "stack") hooks = hooks.slice().reverse();
    if (!hooks.length) return;
    const context = test.context;
    const onTestFailed = test.context.onTestFailed;
    const onTestFinished = test.context.onTestFinished;
    context.onTestFailed = ()=>{
        throw new Error(`Cannot call "onTestFailed" inside a test hook.`);
    };
    context.onTestFinished = ()=>{
        throw new Error(`Cannot call "onTestFinished" inside a test hook.`);
    };
    if (sequence === "parallel") try {
        await Promise.all(hooks.map((fn)=>limitMaxConcurrency(()=>fn(test.context))));
    } catch (e) {
        failTask(test.result, e, runner.config._diffOptions);
    }
    else for (const fn of hooks)try {
        await limitMaxConcurrency(()=>fn(test.context));
    } catch (e) {
        failTask(test.result, e, runner.config._diffOptions);
    }
    context.onTestFailed = onTestFailed;
    context.onTestFinished = onTestFinished;
}
async function callSuiteHook(suite, currentTask, name, runner, args, cleanups = []) {
    const sequence = runner.config.sequence.hooks;
    // stop at file level
    const parentSuite = "filepath" in suite ? null : suite.suite || suite.file;
    if (name === "beforeEach" && parentSuite) await callSuiteHook(parentSuite, currentTask, name, runner, args, cleanups);
    const hooks = getSuiteHooks(suite, name, sequence);
    if (hooks.length > 0) updateSuiteHookState(currentTask, name, "run", runner);
    async function runHook(hook) {
        return limitMaxConcurrency(async ()=>{
            return getBeforeHookCleanupCallback(hook, await hook(...args), name === "beforeEach" ? args[0] : void 0);
        });
    }
    if (sequence === "parallel") {
        const results = await Promise.allSettled(hooks.map((hook)=>runHook(hook)));
        // hooks can reject with the same `signal.reason`
        const errors = /* @__PURE__ */ new Set();
        for (const result of results)if (result.status === "fulfilled") cleanups.push(result.value);
        else errors.add(result.reason);
        if (errors.size === 1) throw [
            ...errors
        ][0];
        if (errors.size > 1) throw new AggregateError([
            ...errors
        ], `Multiple "${name}" hooks failed.`);
    } else for (const hook of hooks)cleanups.push(await runHook(hook));
    if (hooks.length > 0) updateSuiteHookState(currentTask, name, "pass", runner);
    if (name === "afterEach" && parentSuite) await callSuiteHook(parentSuite, currentTask, name, runner, args);
}
function getAroundEachHooks(suite) {
    const hooks = [];
    const parentSuite = "filepath" in suite ? null : suite.suite || suite.file;
    if (parentSuite) hooks.push(...getAroundEachHooks(parentSuite));
    hooks.push(...getHooks(suite).aroundEach);
    return hooks;
}
function getAroundAllHooks(suite) {
    return getHooks(suite).aroundAll;
}
function makeAroundHookTimeoutError(hookName, phase, timeout, stackTraceError) {
    const message = `The ${phase} phase of "${hookName}" hook timed out after ${timeout}ms.`;
    const error = new (phase === "setup" ? AroundHookSetupError : AroundHookTeardownError)(message);
    if (stackTraceError?.stack) error.stack = stackTraceError.stack.replace(stackTraceError.message, error.message);
    return error;
}
async function callAroundHooks(runInner, options) {
    const { hooks, hookName, callbackName, onTimeout, invokeHook } = options;
    if (!hooks.length) {
        await runInner();
        return;
    }
    const hookErrors = [];
    const createTimeoutPromise = (timeout, phase, stackTraceError)=>{
        let timer;
        let timedout = false;
        const promise = new Promise((_, reject)=>{
            if (timeout > 0 && timeout !== Number.POSITIVE_INFINITY) {
                timer = setTimeout(()=>{
                    timedout = true;
                    const error = makeAroundHookTimeoutError(hookName, phase, timeout, stackTraceError);
                    onTimeout?.(error);
                    reject(error);
                }, timeout);
                timer.unref?.();
            }
        });
        const clear = ()=>{
            if (timer) {
                clearTimeout(timer);
                timer = void 0;
            }
        };
        return {
            promise,
            clear,
            isTimedOut: ()=>timedout
        };
    };
    const runNextHook = async (index)=>{
        if (index >= hooks.length) return runInner();
        const hook = hooks[index];
        const timeout = getAroundHookTimeout(hook);
        const stackTraceError = getAroundHookStackTrace(hook);
        let useCalled = false;
        let setupTimeout;
        let teardownTimeout;
        let setupLimitConcurrencyRelease;
        let teardownLimitConcurrencyRelease;
        // Promise that resolves when use() is called (setup phase complete)
        let resolveUseCalled;
        const useCalledPromise = new Promise((resolve)=>{
            resolveUseCalled = resolve;
        });
        // Promise that resolves when use() returns (inner hooks complete, teardown phase starts)
        let resolveUseReturned;
        const useReturnedPromise = new Promise((resolve)=>{
            resolveUseReturned = resolve;
        });
        // Promise that resolves when hook completes
        let resolveHookComplete;
        let rejectHookComplete;
        const hookCompletePromise = new Promise((resolve, reject)=>{
            resolveHookComplete = resolve;
            rejectHookComplete = reject;
        });
        const use = async ()=>{
            // shouldn't continue to next (runTest/Suite or inner aroundEach/All) when aroundEach/All setup timed out.
            if (setupTimeout.isTimedOut()) // we can throw any error to bail out.
            // this error is not seen by end users since `runNextHook` already rejected with timeout error
            // and this error is caught by `rejectHookComplete`.
            throw new Error("__VITEST_INTERNAL_AROUND_HOOK_ABORT__");
            if (useCalled) throw new AroundHookMultipleCallsError(`The \`${callbackName}\` callback was called multiple times in the \`${hookName}\` hook. The callback can only be called once per hook.`);
            useCalled = true;
            resolveUseCalled();
            // Setup phase completed - clear setup timer
            setupTimeout.clear();
            setupLimitConcurrencyRelease?.();
            // Run inner hooks - don't time this against our teardown timeout
            await runNextHook(index + 1).catch((e)=>hookErrors.push(e));
            teardownLimitConcurrencyRelease = await limitMaxConcurrency.acquire();
            // Start teardown timer after inner hooks complete - only times this hook's teardown code
            teardownTimeout = createTimeoutPromise(timeout, "teardown", stackTraceError);
            // Signal that use() is returning (teardown phase starting)
            resolveUseReturned();
        };
        setupLimitConcurrencyRelease = await limitMaxConcurrency.acquire();
        // Start setup timeout
        setupTimeout = createTimeoutPromise(timeout, "setup", stackTraceError);
        (async ()=>{
            try {
                await invokeHook(hook, use);
                if (!useCalled) throw new AroundHookSetupError(`The \`${callbackName}\` callback was not called in the \`${hookName}\` hook. Make sure to call \`${callbackName}\` to run the ${hookName === "aroundEach" ? "test" : "suite"}.`);
                resolveHookComplete();
            } catch (error) {
                rejectHookComplete(error);
            } finally{
                setupLimitConcurrencyRelease?.();
                teardownLimitConcurrencyRelease?.();
            }
        })();
        // Wait for either: use() to be called OR hook to complete (error) OR setup timeout
        try {
            await Promise.race([
                useCalledPromise,
                hookCompletePromise,
                setupTimeout.promise
            ]);
        } finally{
            setupLimitConcurrencyRelease?.();
            setupTimeout.clear();
        }
        // Wait for use() to return (inner hooks complete) OR hook to complete (error during inner hooks)
        await Promise.race([
            useReturnedPromise,
            hookCompletePromise
        ]);
        // Now teardownTimeout is guaranteed to be set
        // Wait for hook to complete (teardown) OR teardown timeout
        try {
            await Promise.race([
                hookCompletePromise,
                teardownTimeout?.promise
            ]);
        } finally{
            teardownLimitConcurrencyRelease?.();
            teardownTimeout?.clear();
        }
    };
    await runNextHook(0).catch((e)=>hookErrors.push(e));
    if (hookErrors.length > 0) throw hookErrors;
}
async function callAroundAllHooks(suite, runSuiteInner) {
    await callAroundHooks(runSuiteInner, {
        hooks: getAroundAllHooks(suite),
        hookName: "aroundAll",
        callbackName: "runSuite()",
        invokeHook: (hook, use)=>hook(use, suite)
    });
}
async function callAroundEachHooks(suite, test, runTest) {
    await callAroundHooks(// Take checkpoint right before runTest - at this point all aroundEach fixtures
    // have been resolved, so we can correctly identify which fixtures belong to
    // aroundEach (before checkpoint) vs inside runTest (after checkpoint)
    ()=>runTest(getFixtureCleanupCount(test.context)), {
        hooks: getAroundEachHooks(suite),
        hookName: "aroundEach",
        callbackName: "runTest()",
        onTimeout: (error)=>abortContextSignal(test.context, error),
        invokeHook: (hook, use)=>hook(use, test.context, suite)
    });
}
const packs = /* @__PURE__ */ new Map();
const eventsPacks = [];
const pendingTasksUpdates = [];
function sendTasksUpdate(runner) {
    if (packs.size) {
        const taskPacks = Array.from(packs).map(([id, task])=>{
            return [
                id,
                task[0],
                task[1]
            ];
        });
        const p = runner.onTaskUpdate?.(taskPacks, eventsPacks);
        if (p) {
            pendingTasksUpdates.push(p);
            // remove successful promise to not grow array indefinitely,
            // but keep rejections so finishSendTasksUpdate can handle them
            p.then(()=>pendingTasksUpdates.splice(pendingTasksUpdates.indexOf(p), 1), ()=>{});
        }
        eventsPacks.length = 0;
        packs.clear();
    }
}
async function finishSendTasksUpdate(runner) {
    sendTasksUpdate(runner);
    await Promise.all(pendingTasksUpdates);
}
function throttle(fn, ms) {
    let last = 0;
    let pendingCall;
    return function call(...args) {
        const now = unixNow();
        if (now - last > ms) {
            last = now;
            clearTimeout(pendingCall);
            pendingCall = void 0;
            return fn.apply(this, args);
        }
        // Make sure fn is still called even if there are no further calls
        pendingCall ??= setTimeout(()=>{
            pendingCall = void 0;
            call.apply(this, args);
        }, ms);
    };
}
// throttle based on summary reporter's DURATION_UPDATE_INTERVAL_MS
const sendTasksUpdateThrottled = throttle(sendTasksUpdate, 100);
function updateTask(event, task, runner) {
    eventsPacks.push([
        task.id,
        event,
        void 0
    ]);
    packs.set(task.id, [
        task.result,
        task.meta
    ]);
    sendTasksUpdateThrottled(runner);
}
async function callCleanupHooks(runner, cleanups) {
    const sequence = runner.config.sequence.hooks;
    if (sequence === "stack") cleanups = cleanups.slice().reverse();
    if (sequence === "parallel") await Promise.all(cleanups.map(async (fn)=>{
        if (typeof fn !== "function") return;
        await limitMaxConcurrency(()=>fn());
    }));
    else for (const fn of cleanups){
        if (typeof fn !== "function") continue;
        await limitMaxConcurrency(()=>fn());
    }
}
/**
* Determines if a test should be retried based on its retryCondition configuration
*/ function passesRetryCondition(test, errors) {
    const condition = getRetryCondition(test.retry);
    const error = errors?.at(-1);
    if (error == null) return false;
    if (!condition) return true;
    if (condition instanceof RegExp) return condition.test(error.message || "");
    else if (typeof condition === "function") return condition(error);
    return false;
}
async function runTest(test, runner) {
    await runner.onBeforeRunTask?.(test);
    if (test.mode !== "run" && test.mode !== "queued") {
        updateTask("test-prepare", test, runner);
        updateTask("test-finished", test, runner);
        return;
    }
    if (test.result?.state === "fail") {
        // should not be possible to get here, I think this is just copy pasted from suite
        // TODO: maybe someone fails tests in `beforeAll` hooks?
        // https://github.com/vitest-dev/vitest/pull/7069
        updateTask("test-failed-early", test, runner);
        return;
    }
    const start = now();
    test.result = {
        state: "run",
        startTime: unixNow(),
        retryCount: 0,
        attempts: []
    };
    updateTask("test-prepare", test, runner);
    const cleanupRunningTest = addRunningTest(test);
    setCurrentTest(test);
    const suite = test.suite || test.file;
    const $ = runner.trace;
    const repeats = test.repeats ?? 0;
    let hasFailedRepeat = false;
    for(let repeatCount = 0; repeatCount <= repeats; repeatCount++){
        // Force widening to TaskState because TypeScript cannot track mutations made by hooks and the test.
        test.result.state = "run";
        const retry = getRetryCount(test.retry);
        for(let retryCount = 0; retryCount <= retry; retryCount++){
            if (retryCount > 0 || repeatCount > 0) resetContextSignal(test.context);
            const attemptStart = now();
            const attemptStartTime = unixNow();
            const attemptErrorsStart = test.result.errors?.length ?? 0;
            const recordAttempt = (state)=>{
                const errors = test.result.errors?.slice(attemptErrorsStart);
                test.result.attempts.push({
                    state,
                    errors: errors?.length ? errors : void 0,
                    duration: now() - attemptStart,
                    startTime: attemptStartTime,
                    retryIndex: retryCount,
                    repeatIndex: repeatCount
                });
            };
            const beforeEachCleanups = [];
            // fixtureCheckpoint is passed by callAroundEachHooks - it represents the count
            // of fixture cleanup functions AFTER all aroundEach fixtures have been resolved
            // but BEFORE the test runs. This allows us to clean up only fixtures created
            // inside runTest while preserving aroundEach fixtures for teardown.
            await callAroundEachHooks(suite, test, async (fixtureCheckpoint)=>{
                try {
                    await runner.onBeforeTryTask?.(test, {
                        retry: retryCount,
                        repeats: repeatCount
                    });
                    test.result.repeatCount = repeatCount;
                    await $("test.beforeEach", ()=>callSuiteHook(suite, test, "beforeEach", runner, [
                            test.context,
                            suite
                        ], beforeEachCleanups));
                    if (runner.runTask) await $("test.callback", ()=>limitMaxConcurrency(()=>runner.runTask(test)));
                    else {
                        const fn = getFn(test);
                        if (!fn) throw new Error("Test function is not found. Did you add it using `setFn`?");
                        await $("test.callback", ()=>limitMaxConcurrency(()=>fn()));
                    }
                    await runner.onAfterTryTask?.(test, {
                        retry: retryCount,
                        repeats: repeatCount
                    });
                    if (test.result.state !== "fail") test.result.state = "pass";
                } catch (e) {
                    failTask(test.result, e, runner.config._diffOptions);
                }
                try {
                    await runner.onTaskFinished?.(test);
                } catch (e) {
                    failTask(test.result, e, runner.config._diffOptions);
                }
                try {
                    await $("test.afterEach", ()=>callSuiteHook(suite, test, "afterEach", runner, [
                            test.context,
                            suite
                        ]));
                    if (beforeEachCleanups.length) await $("test.cleanup", ()=>callCleanupHooks(runner, beforeEachCleanups));
                    // Only clean up fixtures created inside runTest (after the checkpoint)
                    // Fixtures created for aroundEach will be cleaned up after aroundEach teardown
                    await callFixtureCleanupFrom(test.context, fixtureCheckpoint);
                } catch (e) {
                    failTask(test.result, e, runner.config._diffOptions);
                }
                if (test.onFinished?.length) await $("test.onFinished", ()=>callTestHooks(runner, test, test.onFinished, "stack"));
                if (test.result.state === "fail" && test.onFailed?.length) await $("test.onFailed", ()=>callTestHooks(runner, test, test.onFailed, runner.config.sequence.hooks));
                test.onFailed = void 0;
                test.onFinished = void 0;
                await runner.onAfterRetryTask?.(test, {
                    retry: retryCount,
                    repeats: repeatCount
                });
            }).catch((error)=>{
                failTask(test.result, error, runner.config._diffOptions);
            });
            // Clean up fixtures that were created for aroundEach (before the checkpoint)
            // This runs after aroundEach teardown has completed
            try {
                await callFixtureCleanup(test.context);
            } catch (e) {
                failTask(test.result, e, runner.config._diffOptions);
            }
            // skipped with new PendingError
            if (test.result?.pending || test.result?.state === "skip") {
                recordAttempt("skip");
                test.mode = "skip";
                test.result = {
                    state: "skip",
                    note: test.result?.note,
                    pending: true,
                    duration: now() - start,
                    attempts: test.result.attempts
                };
                updateTask("test-finished", test, runner);
                setCurrentTest(void 0);
                cleanupRunningTest();
                return;
            }
            // if test is marked to be failed, flip the result unless `TestSyntaxError` is present
            if (test.fails) {
                if (test.result.state === "pass") {
                    const error = processError(/* @__PURE__ */ new Error("Expect test to fail"));
                    test.result.state = "fail";
                    test.result.errors ??= [];
                    test.result.errors.push(error);
                } else if (!test.result.errors?.slice(attemptErrorsStart).some((e)=>e.__vitest_test_syntax_error__)) {
                    test.result.state = "pass";
                    test.result.errors?.splice(attemptErrorsStart);
                    if (!test.result.errors?.length) test.result.errors = void 0;
                }
            }
            recordAttempt(test.result.state === "pass" ? "pass" : "fail");
            if (test.result.state === "pass") break;
            if (retryCount < retry) {
                if (!passesRetryCondition(test, test.result.errors)) break;
                test.result.state = "run";
                test.result.retryCount = (test.result.retryCount ?? 0) + 1;
                const delay = getRetryDelay(test.retry);
                if (delay > 0) await new Promise((resolve)=>setTimeout(resolve, delay));
            }
            // update retry info
            updateTask("test-retried", test, runner);
        }
        if (test.result.state === "fail") hasFailedRepeat = true;
    }
    if (hasFailedRepeat) test.result.state = "fail";
    cleanupRunningTest();
    setCurrentTest(void 0);
    test.result.duration = now() - start;
    await runner.onAfterRunTask?.(test);
    updateTask("test-finished", test, runner);
}
function failTask(result, err, diffOptions) {
    if (err instanceof PendingError) {
        result.state = "skip";
        result.note = err.note;
        result.pending = true;
        return;
    }
    if (err instanceof TestRunAbortError) {
        result.state = "skip";
        result.note = err.message;
        return;
    }
    result.state = "fail";
    const errors = Array.isArray(err) ? err : [
        err
    ];
    for (const e of errors){
        const errors = e instanceof AggregateError ? e.errors.map((e)=>processError(e, diffOptions)) : [
            processError(e, diffOptions)
        ];
        result.errors ??= [];
        result.errors.push(...errors);
    }
}
function markTasksAsSkipped(suite, runner) {
    suite.tasks.forEach((t)=>{
        t.mode = "skip";
        t.result = {
            ...t.result,
            state: "skip"
        };
        updateTask("test-finished", t, runner);
        if (t.type === "suite") markTasksAsSkipped(t, runner);
    });
}
function markPendingTasksAsSkipped(suite, runner, note) {
    suite.tasks.forEach((t)=>{
        if (!t.result || t.result.state === "run") {
            t.mode = "skip";
            t.result = {
                ...t.result,
                state: "skip",
                note
            };
            updateTask("test-cancel", t, runner);
        }
        if (t.type === "suite") markPendingTasksAsSkipped(t, runner, note);
    });
}
async function runSuite(suite, runner) {
    await runner.onBeforeRunSuite?.(suite);
    if (suite.result?.state === "fail") {
        markTasksAsSkipped(suite, runner);
        // failed during collection
        updateTask("suite-failed-early", suite, runner);
        return;
    }
    const start = now();
    const mode = suite.mode;
    suite.result = {
        state: mode === "skip" || mode === "todo" ? mode : "run",
        startTime: unixNow()
    };
    const $ = runner.trace;
    updateTask("suite-prepare", suite, runner);
    const beforeAllCleanups = [];
    if (suite.mode === "skip") {
        suite.result.state = "skip";
        updateTask("suite-finished", suite, runner);
    } else if (suite.mode === "todo") {
        suite.result.state = "todo";
        updateTask("suite-finished", suite, runner);
    } else {
        let suiteRan = false;
        try {
            await callAroundAllHooks(suite, async ()=>{
                suiteRan = true;
                try {
                    // beforeAll
                    try {
                        await $("suite.beforeAll", ()=>callSuiteHook(suite, suite, "beforeAll", runner, [
                                suite
                            ], beforeAllCleanups));
                    } catch (e) {
                        failTask(suite.result, e, runner.config._diffOptions);
                        markTasksAsSkipped(suite, runner);
                        return;
                    }
                    // run suite children
                    if (runner.runSuite) await runner.runSuite(suite);
                    else for (let tasksGroup of partitionSuiteChildren(suite))if (tasksGroup[0].concurrent === true) {
                        const groupLimiter = limitConcurrency(runner.config.maxConcurrency);
                        await Promise.all(tasksGroup.map((c)=>groupLimiter(()=>runSuiteChild(c, runner))));
                    } else {
                        const { sequence } = runner.config;
                        if (suite.shuffle) {
                            // run describe block independently from tests
                            const suites = tasksGroup.filter((group)=>group.type === "suite");
                            const tests = tasksGroup.filter((group)=>group.type === "test");
                            tasksGroup = shuffle([
                                suites,
                                tests
                            ], sequence.seed).flatMap((group)=>shuffle(group, sequence.seed));
                        }
                        for (const c of tasksGroup)await runSuiteChild(c, runner);
                    }
                } finally{
                    // afterAll runs even if beforeAll or suite children fail
                    try {
                        await $("suite.afterAll", ()=>callSuiteHook(suite, suite, "afterAll", runner, [
                                suite
                            ]));
                        if (beforeAllCleanups.length) await $("suite.cleanup", ()=>callCleanupHooks(runner, beforeAllCleanups));
                        if (suite.file === suite) await callFixtureCleanups(TestFixtures.getFileContexts(suite.file));
                    } catch (e) {
                        failTask(suite.result, e, runner.config._diffOptions);
                    }
                }
            });
        } catch (e) {
            // mark tasks as skipped if aroundAll failed before the suite callback was executed
            if (!suiteRan) markTasksAsSkipped(suite, runner);
            failTask(suite.result, e, runner.config._diffOptions);
        }
        if (suite.mode === "run" || suite.mode === "queued") {
            if (!runner.config.passWithNoTests && !suite.containsTest) {
                suite.result.state = "fail";
                if (!suite.result.errors?.length) {
                    const error = processError(/* @__PURE__ */ new Error(`No test found in suite ${suite.name}`));
                    suite.result.errors = [
                        error
                    ];
                }
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$task$2d$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasFailed"])(suite)) suite.result.state = "fail";
            else suite.result.state = "pass";
        }
        suite.result.duration = now() - start;
        await runner.onAfterRunSuite?.(suite);
        updateTask("suite-finished", suite, runner);
    }
}
async function runSuiteChild(c, runner) {
    const $ = runner.trace;
    if (c.type === "test") return $("run.test", {
        "vitest.test.id": c.id,
        "vitest.test.name": c.name,
        "vitest.test.mode": c.mode,
        "vitest.test.timeout": c.timeout,
        "code.file.path": c.file.filepath,
        "code.line.number": c.location?.line,
        "code.column.number": c.location?.column
    }, ()=>limitTestConcurrency(()=>runTest(c, runner)));
    else if (c.type === "suite") return $("run.suite", {
        "vitest.suite.id": c.id,
        "vitest.suite.name": c.name,
        "vitest.suite.mode": c.mode,
        "code.file.path": c.file.filepath,
        "code.line.number": c.location?.line,
        "code.column.number": c.location?.column
    }, ()=>runSuite(c, runner));
}
async function runFiles(files, runner) {
    limitMaxConcurrency ??= limitConcurrency(runner.config.maxConcurrency);
    limitTestConcurrency ??= limitConcurrency(runner.config.maxConcurrency);
    for (const file of files){
        if (!file.tasks.length && !runner.config.passWithNoTests) {
            if (!file.result?.errors?.length) file.result = {
                state: "fail",
                errors: [
                    processError(/* @__PURE__ */ new Error(`No test suite found in file ${file.filepath}`))
                ]
            };
        }
        await runner.trace("run.spec", {
            "code.file.path": file.filepath,
            "vitest.suite.tasks.length": file.tasks.length
        }, ()=>runSuite(file, runner));
    }
}
const workerRunners = /* @__PURE__ */ new WeakSet();
function defaultTrace(_, attributes, cb) {
    if (typeof attributes === "function") return attributes();
    return cb();
}
async function startTests(specs, runner) {
    runner.trace ??= defaultTrace;
    const cancel = runner.cancel?.bind(runner);
    // Ideally, we need to have an event listener for this, but only have a runner here.
    // Adding another onCancel felt wrong (maybe it needs to be refactored)
    runner.cancel = (reason)=>{
        // We intentionally create only one error since there is only one test run that can be cancelled
        const error = new TestRunAbortError("The test run was aborted by the user.", reason);
        getRunningTests().forEach((test)=>{
            abortContextSignal(test.context, error);
            markPendingTasksAsSkipped(test.file, runner, error.message);
        });
        return cancel?.(reason);
    };
    if (!workerRunners.has(runner)) {
        runner.onCleanupWorkerContext?.(async ()=>{
            await callFixtureCleanups(Array.from(TestFixtures.getWorkerContexts())).finally(()=>{
                TestFixtures.clearDefinitions();
            });
        });
        workerRunners.add(runner);
    }
    try {
        const paths = specs.map((f)=>typeof f === "string" ? f : f.filepath);
        await runner.onBeforeCollect?.(paths);
        const files = await collectTests(specs, runner);
        await runner.onCollected?.(files);
        await runner.onBeforeRunFiles?.(files);
        await runFiles(files, runner);
        await runner.onAfterRunFiles?.(files);
        await finishSendTasksUpdate(runner);
        return files;
    } finally{
        runner.cancel = cancel;
    }
}
async function publicCollect(specs, runner) {
    runner.trace ??= defaultTrace;
    const paths = specs.map((f)=>typeof f === "string" ? f : f.filepath);
    await runner.onBeforeCollect?.(paths);
    const files = await collectTests(specs, runner);
    await runner.onCollected?.(files);
    return files;
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/run.zBhXlcZQ.js [app-client] (ecmascript) <export v as describe>",((__turbopack_context__) => {


__turbopack_context__.s([
    "describe",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["v"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/run.zBhXlcZQ.js [app-client] (ecmascript)");
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/run.zBhXlcZQ.js [app-client] (ecmascript) <export w as it>",((__turbopack_context__) => {


__turbopack_context__.s([
    "it",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["w"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$run$2e$zBhXlcZQ$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/run.zBhXlcZQ.js [app-client] (ecmascript)");
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/source-map.DPHGMWvM.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "D",
    ()=>DecodedMap,
    "T",
    ()=>TraceMap,
    "a",
    ()=>getSafeTimers,
    "b",
    ()=>serializeValue,
    "c",
    ()=>createStackString,
    "d",
    ()=>diffSequences,
    "e",
    ()=>parseErrorStacktrace,
    "f",
    ()=>parseSingleStack,
    "g",
    ()=>getOriginalPosition,
    "h",
    ()=>delay,
    "i",
    ()=>generatedPositionFor,
    "j",
    ()=>eachMapping,
    "k",
    ()=>stackIgnorePatterns,
    "o",
    ()=>originalPositionFor,
    "p",
    ()=>parseStacktrace,
    "s",
    ()=>setSafeTimers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$buffer$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/buffer/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/index.Or9psEGe.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/pathe.M-eThtNZ.zq3TM4NT.js [app-client] (ecmascript)");
;
;
var build = {};
var hasRequiredBuild;
function requireBuild() {
    if (hasRequiredBuild) return build;
    hasRequiredBuild = 1;
    Object.defineProperty(build, '__esModule', {
        value: true
    });
    build.default = diffSequence;
    /**
	 * Copyright (c) Meta Platforms, Inc. and affiliates.
	 *
	 * This source code is licensed under the MIT license found in the
	 * LICENSE file in the root directory of this source tree.
	 *
	 */ // This diff-sequences package implements the linear space variation in
    // An O(ND) Difference Algorithm and Its Variations by Eugene W. Myers
    // Relationship in notation between Myers paper and this package:
    // A is a
    // N is aLength, aEnd - aStart, and so on
    // x is aIndex, aFirst, aLast, and so on
    // B is b
    // M is bLength, bEnd - bStart, and so on
    // y is bIndex, bFirst, bLast, and so on
    // Δ = N - M is negative of baDeltaLength = bLength - aLength
    // D is d
    // k is kF
    // k + Δ is kF = kR - baDeltaLength
    // V is aIndexesF or aIndexesR (see comment below about Indexes type)
    // index intervals [1, N] and [1, M] are [0, aLength) and [0, bLength)
    // starting point in forward direction (0, 0) is (-1, -1)
    // starting point in reverse direction (N + 1, M + 1) is (aLength, bLength)
    // The “edit graph” for sequences a and b corresponds to items:
    // in a on the horizontal axis
    // in b on the vertical axis
    //
    // Given a-coordinate of a point in a diagonal, you can compute b-coordinate.
    //
    // Forward diagonals kF:
    // zero diagonal intersects top left corner
    // positive diagonals intersect top edge
    // negative diagonals insersect left edge
    //
    // Reverse diagonals kR:
    // zero diagonal intersects bottom right corner
    // positive diagonals intersect right edge
    // negative diagonals intersect bottom edge
    // The graph contains a directed acyclic graph of edges:
    // horizontal: delete an item from a
    // vertical: insert an item from b
    // diagonal: common item in a and b
    //
    // The algorithm solves dual problems in the graph analogy:
    // Find longest common subsequence: path with maximum number of diagonal edges
    // Find shortest edit script: path with minimum number of non-diagonal edges
    // Input callback function compares items at indexes in the sequences.
    // Output callback function receives the number of adjacent items
    // and starting indexes of each common subsequence.
    // Either original functions or wrapped to swap indexes if graph is transposed.
    // Indexes in sequence a of last point of forward or reverse paths in graph.
    // Myers algorithm indexes by diagonal k which for negative is bad deopt in V8.
    // This package indexes by iF and iR which are greater than or equal to zero.
    // and also updates the index arrays in place to cut memory in half.
    // kF = 2 * iF - d
    // kR = d - 2 * iR
    // Division of index intervals in sequences a and b at the middle change.
    // Invariant: intervals do not have common items at the start or end.
    const pkg = 'diff-sequences'; // for error messages
    const NOT_YET_SET = 0; // small int instead of undefined to avoid deopt in V8
    // Return the number of common items that follow in forward direction.
    // The length of what Myers paper calls a “snake” in a forward path.
    const countCommonItemsF = (aIndex, aEnd, bIndex, bEnd, isCommon)=>{
        let nCommon = 0;
        while(aIndex < aEnd && bIndex < bEnd && isCommon(aIndex, bIndex)){
            aIndex += 1;
            bIndex += 1;
            nCommon += 1;
        }
        return nCommon;
    };
    // Return the number of common items that precede in reverse direction.
    // The length of what Myers paper calls a “snake” in a reverse path.
    const countCommonItemsR = (aStart, aIndex, bStart, bIndex, isCommon)=>{
        let nCommon = 0;
        while(aStart <= aIndex && bStart <= bIndex && isCommon(aIndex, bIndex)){
            aIndex -= 1;
            bIndex -= 1;
            nCommon += 1;
        }
        return nCommon;
    };
    // A simple function to extend forward paths from (d - 1) to d changes
    // when forward and reverse paths cannot yet overlap.
    const extendPathsF = (d, aEnd, bEnd, bF, isCommon, aIndexesF, iMaxF // return the value because optimization might decrease it
    )=>{
        // Unroll the first iteration.
        let iF = 0;
        let kF = -d; // kF = 2 * iF - d
        let aFirst = aIndexesF[iF]; // in first iteration always insert
        let aIndexPrev1 = aFirst; // prev value of [iF - 1] in next iteration
        aIndexesF[iF] += countCommonItemsF(aFirst + 1, aEnd, bF + aFirst - kF + 1, bEnd, isCommon);
        // Optimization: skip diagonals in which paths cannot ever overlap.
        const nF = d < iMaxF ? d : iMaxF;
        // The diagonals kF are odd when d is odd and even when d is even.
        for(iF += 1, kF += 2; iF <= nF; iF += 1, kF += 2){
            // To get first point of path segment, move one change in forward direction
            // from last point of previous path segment in an adjacent diagonal.
            // In last possible iteration when iF === d and kF === d always delete.
            if (iF !== d && aIndexPrev1 < aIndexesF[iF]) {
                aFirst = aIndexesF[iF]; // vertical to insert from b
            } else {
                aFirst = aIndexPrev1 + 1; // horizontal to delete from a
                if (aEnd <= aFirst) {
                    // Optimization: delete moved past right of graph.
                    return iF - 1;
                }
            }
            // To get last point of path segment, move along diagonal of common items.
            aIndexPrev1 = aIndexesF[iF];
            aIndexesF[iF] = aFirst + countCommonItemsF(aFirst + 1, aEnd, bF + aFirst - kF + 1, bEnd, isCommon);
        }
        return iMaxF;
    };
    // A simple function to extend reverse paths from (d - 1) to d changes
    // when reverse and forward paths cannot yet overlap.
    const extendPathsR = (d, aStart, bStart, bR, isCommon, aIndexesR, iMaxR // return the value because optimization might decrease it
    )=>{
        // Unroll the first iteration.
        let iR = 0;
        let kR = d; // kR = d - 2 * iR
        let aFirst = aIndexesR[iR]; // in first iteration always insert
        let aIndexPrev1 = aFirst; // prev value of [iR - 1] in next iteration
        aIndexesR[iR] -= countCommonItemsR(aStart, aFirst - 1, bStart, bR + aFirst - kR - 1, isCommon);
        // Optimization: skip diagonals in which paths cannot ever overlap.
        const nR = d < iMaxR ? d : iMaxR;
        // The diagonals kR are odd when d is odd and even when d is even.
        for(iR += 1, kR -= 2; iR <= nR; iR += 1, kR -= 2){
            // To get first point of path segment, move one change in reverse direction
            // from last point of previous path segment in an adjacent diagonal.
            // In last possible iteration when iR === d and kR === -d always delete.
            if (iR !== d && aIndexesR[iR] < aIndexPrev1) {
                aFirst = aIndexesR[iR]; // vertical to insert from b
            } else {
                aFirst = aIndexPrev1 - 1; // horizontal to delete from a
                if (aFirst < aStart) {
                    // Optimization: delete moved past left of graph.
                    return iR - 1;
                }
            }
            // To get last point of path segment, move along diagonal of common items.
            aIndexPrev1 = aIndexesR[iR];
            aIndexesR[iR] = aFirst - countCommonItemsR(aStart, aFirst - 1, bStart, bR + aFirst - kR - 1, isCommon);
        }
        return iMaxR;
    };
    // A complete function to extend forward paths from (d - 1) to d changes.
    // Return true if a path overlaps reverse path of (d - 1) changes in its diagonal.
    const extendOverlappablePathsF = (d, aStart, aEnd, bStart, bEnd, isCommon, aIndexesF, iMaxF, aIndexesR, iMaxR, division // update prop values if return true
    )=>{
        const bF = bStart - aStart; // bIndex = bF + aIndex - kF
        const aLength = aEnd - aStart;
        const bLength = bEnd - bStart;
        const baDeltaLength = bLength - aLength; // kF = kR - baDeltaLength
        // Range of diagonals in which forward and reverse paths might overlap.
        const kMinOverlapF = -baDeltaLength - (d - 1); // -(d - 1) <= kR
        const kMaxOverlapF = -baDeltaLength + (d - 1); // kR <= (d - 1)
        let aIndexPrev1 = NOT_YET_SET; // prev value of [iF - 1] in next iteration
        // Optimization: skip diagonals in which paths cannot ever overlap.
        const nF = d < iMaxF ? d : iMaxF;
        // The diagonals kF = 2 * iF - d are odd when d is odd and even when d is even.
        for(let iF = 0, kF = -d; iF <= nF; iF += 1, kF += 2){
            // To get first point of path segment, move one change in forward direction
            // from last point of previous path segment in an adjacent diagonal.
            // In first iteration when iF === 0 and kF === -d always insert.
            // In last possible iteration when iF === d and kF === d always delete.
            const insert = iF === 0 || iF !== d && aIndexPrev1 < aIndexesF[iF];
            const aLastPrev = insert ? aIndexesF[iF] : aIndexPrev1;
            const aFirst = insert ? aLastPrev // vertical to insert from b
             : aLastPrev + 1; // horizontal to delete from a
            // To get last point of path segment, move along diagonal of common items.
            const bFirst = bF + aFirst - kF;
            const nCommonF = countCommonItemsF(aFirst + 1, aEnd, bFirst + 1, bEnd, isCommon);
            const aLast = aFirst + nCommonF;
            aIndexPrev1 = aIndexesF[iF];
            aIndexesF[iF] = aLast;
            if (kMinOverlapF <= kF && kF <= kMaxOverlapF) {
                // Solve for iR of reverse path with (d - 1) changes in diagonal kF:
                // kR = kF + baDeltaLength
                // kR = (d - 1) - 2 * iR
                const iR = (d - 1 - (kF + baDeltaLength)) / 2;
                // If this forward path overlaps the reverse path in this diagonal,
                // then this is the middle change of the index intervals.
                if (iR <= iMaxR && aIndexesR[iR] - 1 <= aLast) {
                    // Unlike the Myers algorithm which finds only the middle “snake”
                    // this package can find two common subsequences per division.
                    // Last point of previous path segment is on an adjacent diagonal.
                    const bLastPrev = bF + aLastPrev - (insert ? kF + 1 : kF - 1);
                    // Because of invariant that intervals preceding the middle change
                    // cannot have common items at the end,
                    // move in reverse direction along a diagonal of common items.
                    const nCommonR = countCommonItemsR(aStart, aLastPrev, bStart, bLastPrev, isCommon);
                    const aIndexPrevFirst = aLastPrev - nCommonR;
                    const bIndexPrevFirst = bLastPrev - nCommonR;
                    const aEndPreceding = aIndexPrevFirst + 1;
                    const bEndPreceding = bIndexPrevFirst + 1;
                    division.nChangePreceding = d - 1;
                    if (d - 1 === aEndPreceding + bEndPreceding - aStart - bStart) {
                        // Optimization: number of preceding changes in forward direction
                        // is equal to number of items in preceding interval,
                        // therefore it cannot contain any common items.
                        division.aEndPreceding = aStart;
                        division.bEndPreceding = bStart;
                    } else {
                        division.aEndPreceding = aEndPreceding;
                        division.bEndPreceding = bEndPreceding;
                    }
                    division.nCommonPreceding = nCommonR;
                    if (nCommonR !== 0) {
                        division.aCommonPreceding = aEndPreceding;
                        division.bCommonPreceding = bEndPreceding;
                    }
                    division.nCommonFollowing = nCommonF;
                    if (nCommonF !== 0) {
                        division.aCommonFollowing = aFirst + 1;
                        division.bCommonFollowing = bFirst + 1;
                    }
                    const aStartFollowing = aLast + 1;
                    const bStartFollowing = bFirst + nCommonF + 1;
                    division.nChangeFollowing = d - 1;
                    if (d - 1 === aEnd + bEnd - aStartFollowing - bStartFollowing) {
                        // Optimization: number of changes in reverse direction
                        // is equal to number of items in following interval,
                        // therefore it cannot contain any common items.
                        division.aStartFollowing = aEnd;
                        division.bStartFollowing = bEnd;
                    } else {
                        division.aStartFollowing = aStartFollowing;
                        division.bStartFollowing = bStartFollowing;
                    }
                    return true;
                }
            }
        }
        return false;
    };
    // A complete function to extend reverse paths from (d - 1) to d changes.
    // Return true if a path overlaps forward path of d changes in its diagonal.
    const extendOverlappablePathsR = (d, aStart, aEnd, bStart, bEnd, isCommon, aIndexesF, iMaxF, aIndexesR, iMaxR, division // update prop values if return true
    )=>{
        const bR = bEnd - aEnd; // bIndex = bR + aIndex - kR
        const aLength = aEnd - aStart;
        const bLength = bEnd - bStart;
        const baDeltaLength = bLength - aLength; // kR = kF + baDeltaLength
        // Range of diagonals in which forward and reverse paths might overlap.
        const kMinOverlapR = baDeltaLength - d; // -d <= kF
        const kMaxOverlapR = baDeltaLength + d; // kF <= d
        let aIndexPrev1 = NOT_YET_SET; // prev value of [iR - 1] in next iteration
        // Optimization: skip diagonals in which paths cannot ever overlap.
        const nR = d < iMaxR ? d : iMaxR;
        // The diagonals kR = d - 2 * iR are odd when d is odd and even when d is even.
        for(let iR = 0, kR = d; iR <= nR; iR += 1, kR -= 2){
            // To get first point of path segment, move one change in reverse direction
            // from last point of previous path segment in an adjacent diagonal.
            // In first iteration when iR === 0 and kR === d always insert.
            // In last possible iteration when iR === d and kR === -d always delete.
            const insert = iR === 0 || iR !== d && aIndexesR[iR] < aIndexPrev1;
            const aLastPrev = insert ? aIndexesR[iR] : aIndexPrev1;
            const aFirst = insert ? aLastPrev // vertical to insert from b
             : aLastPrev - 1; // horizontal to delete from a
            // To get last point of path segment, move along diagonal of common items.
            const bFirst = bR + aFirst - kR;
            const nCommonR = countCommonItemsR(aStart, aFirst - 1, bStart, bFirst - 1, isCommon);
            const aLast = aFirst - nCommonR;
            aIndexPrev1 = aIndexesR[iR];
            aIndexesR[iR] = aLast;
            if (kMinOverlapR <= kR && kR <= kMaxOverlapR) {
                // Solve for iF of forward path with d changes in diagonal kR:
                // kF = kR - baDeltaLength
                // kF = 2 * iF - d
                const iF = (d + (kR - baDeltaLength)) / 2;
                // If this reverse path overlaps the forward path in this diagonal,
                // then this is a middle change of the index intervals.
                if (iF <= iMaxF && aLast - 1 <= aIndexesF[iF]) {
                    const bLast = bFirst - nCommonR;
                    division.nChangePreceding = d;
                    if (d === aLast + bLast - aStart - bStart) {
                        // Optimization: number of changes in reverse direction
                        // is equal to number of items in preceding interval,
                        // therefore it cannot contain any common items.
                        division.aEndPreceding = aStart;
                        division.bEndPreceding = bStart;
                    } else {
                        division.aEndPreceding = aLast;
                        division.bEndPreceding = bLast;
                    }
                    division.nCommonPreceding = nCommonR;
                    if (nCommonR !== 0) {
                        // The last point of reverse path segment is start of common subsequence.
                        division.aCommonPreceding = aLast;
                        division.bCommonPreceding = bLast;
                    }
                    division.nChangeFollowing = d - 1;
                    if (d === 1) {
                        // There is no previous path segment.
                        division.nCommonFollowing = 0;
                        division.aStartFollowing = aEnd;
                        division.bStartFollowing = bEnd;
                    } else {
                        // Unlike the Myers algorithm which finds only the middle “snake”
                        // this package can find two common subsequences per division.
                        // Last point of previous path segment is on an adjacent diagonal.
                        const bLastPrev = bR + aLastPrev - (insert ? kR - 1 : kR + 1);
                        // Because of invariant that intervals following the middle change
                        // cannot have common items at the start,
                        // move in forward direction along a diagonal of common items.
                        const nCommonF = countCommonItemsF(aLastPrev, aEnd, bLastPrev, bEnd, isCommon);
                        division.nCommonFollowing = nCommonF;
                        if (nCommonF !== 0) {
                            // The last point of reverse path segment is start of common subsequence.
                            division.aCommonFollowing = aLastPrev;
                            division.bCommonFollowing = bLastPrev;
                        }
                        const aStartFollowing = aLastPrev + nCommonF; // aFirstPrev
                        const bStartFollowing = bLastPrev + nCommonF; // bFirstPrev
                        if (d - 1 === aEnd + bEnd - aStartFollowing - bStartFollowing) {
                            // Optimization: number of changes in forward direction
                            // is equal to number of items in following interval,
                            // therefore it cannot contain any common items.
                            division.aStartFollowing = aEnd;
                            division.bStartFollowing = bEnd;
                        } else {
                            division.aStartFollowing = aStartFollowing;
                            division.bStartFollowing = bStartFollowing;
                        }
                    }
                    return true;
                }
            }
        }
        return false;
    };
    // Given index intervals and input function to compare items at indexes,
    // divide at the middle change.
    //
    // DO NOT CALL if start === end, because interval cannot contain common items
    // and because this function will throw the “no overlap” error.
    const divide = (nChange, aStart, aEnd, bStart, bEnd, isCommon, aIndexesF, aIndexesR, division // output
    )=>{
        const bF = bStart - aStart; // bIndex = bF + aIndex - kF
        const bR = bEnd - aEnd; // bIndex = bR + aIndex - kR
        const aLength = aEnd - aStart;
        const bLength = bEnd - bStart;
        // Because graph has square or portrait orientation,
        // length difference is minimum number of items to insert from b.
        // Corresponding forward and reverse diagonals in graph
        // depend on length difference of the sequences:
        // kF = kR - baDeltaLength
        // kR = kF + baDeltaLength
        const baDeltaLength = bLength - aLength;
        // Optimization: max diagonal in graph intersects corner of shorter side.
        let iMaxF = aLength;
        let iMaxR = aLength;
        // Initialize no changes yet in forward or reverse direction:
        aIndexesF[0] = aStart - 1; // at open start of interval, outside closed start
        aIndexesR[0] = aEnd; // at open end of interval
        if (baDeltaLength % 2 === 0) {
            // The number of changes in paths is 2 * d if length difference is even.
            const dMin = (nChange || baDeltaLength) / 2;
            const dMax = (aLength + bLength) / 2;
            for(let d = 1; d <= dMax; d += 1){
                iMaxF = extendPathsF(d, aEnd, bEnd, bF, isCommon, aIndexesF, iMaxF);
                if (d < dMin) {
                    iMaxR = extendPathsR(d, aStart, bStart, bR, isCommon, aIndexesR, iMaxR);
                } else if (// If a reverse path overlaps a forward path in the same diagonal,
                // return a division of the index intervals at the middle change.
                extendOverlappablePathsR(d, aStart, aEnd, bStart, bEnd, isCommon, aIndexesF, iMaxF, aIndexesR, iMaxR, division)) {
                    return;
                }
            }
        } else {
            // The number of changes in paths is 2 * d - 1 if length difference is odd.
            const dMin = ((nChange || baDeltaLength) + 1) / 2;
            const dMax = (aLength + bLength + 1) / 2;
            // Unroll first half iteration so loop extends the relevant pairs of paths.
            // Because of invariant that intervals have no common items at start or end,
            // and limitation not to call divide with empty intervals,
            // therefore it cannot be called if a forward path with one change
            // would overlap a reverse path with no changes, even if dMin === 1.
            let d = 1;
            iMaxF = extendPathsF(d, aEnd, bEnd, bF, isCommon, aIndexesF, iMaxF);
            for(d += 1; d <= dMax; d += 1){
                iMaxR = extendPathsR(d - 1, aStart, bStart, bR, isCommon, aIndexesR, iMaxR);
                if (d < dMin) {
                    iMaxF = extendPathsF(d, aEnd, bEnd, bF, isCommon, aIndexesF, iMaxF);
                } else if (// If a forward path overlaps a reverse path in the same diagonal,
                // return a division of the index intervals at the middle change.
                extendOverlappablePathsF(d, aStart, aEnd, bStart, bEnd, isCommon, aIndexesF, iMaxF, aIndexesR, iMaxR, division)) {
                    return;
                }
            }
        }
        /* istanbul ignore next */ throw new Error(`${pkg}: no overlap aStart=${aStart} aEnd=${aEnd} bStart=${bStart} bEnd=${bEnd}`);
    };
    // Given index intervals and input function to compare items at indexes,
    // return by output function the number of adjacent items and starting indexes
    // of each common subsequence. Divide and conquer with only linear space.
    //
    // The index intervals are half open [start, end) like array slice method.
    // DO NOT CALL if start === end, because interval cannot contain common items
    // and because divide function will throw the “no overlap” error.
    const findSubsequences = (nChange, aStart, aEnd, bStart, bEnd, transposed, callbacks, aIndexesF, aIndexesR, division // temporary memory, not input nor output
    )=>{
        if (bEnd - bStart < aEnd - aStart) {
            // Transpose graph so it has portrait instead of landscape orientation.
            // Always compare shorter to longer sequence for consistency and optimization.
            transposed = !transposed;
            if (transposed && callbacks.length === 1) {
                // Lazily wrap callback functions to swap args if graph is transposed.
                const { foundSubsequence, isCommon } = callbacks[0];
                callbacks[1] = {
                    foundSubsequence: (nCommon, bCommon, aCommon)=>{
                        foundSubsequence(nCommon, aCommon, bCommon);
                    },
                    isCommon: (bIndex, aIndex)=>isCommon(aIndex, bIndex)
                };
            }
            const tStart = aStart;
            const tEnd = aEnd;
            aStart = bStart;
            aEnd = bEnd;
            bStart = tStart;
            bEnd = tEnd;
        }
        const { foundSubsequence, isCommon } = callbacks[transposed ? 1 : 0];
        // Divide the index intervals at the middle change.
        divide(nChange, aStart, aEnd, bStart, bEnd, isCommon, aIndexesF, aIndexesR, division);
        const { nChangePreceding, aEndPreceding, bEndPreceding, nCommonPreceding, aCommonPreceding, bCommonPreceding, nCommonFollowing, aCommonFollowing, bCommonFollowing, nChangeFollowing, aStartFollowing, bStartFollowing } = division;
        // Unless either index interval is empty, they might contain common items.
        if (aStart < aEndPreceding && bStart < bEndPreceding) {
            // Recursely find and return common subsequences preceding the division.
            findSubsequences(nChangePreceding, aStart, aEndPreceding, bStart, bEndPreceding, transposed, callbacks, aIndexesF, aIndexesR, division);
        }
        // Return common subsequences that are adjacent to the middle change.
        if (nCommonPreceding !== 0) {
            foundSubsequence(nCommonPreceding, aCommonPreceding, bCommonPreceding);
        }
        if (nCommonFollowing !== 0) {
            foundSubsequence(nCommonFollowing, aCommonFollowing, bCommonFollowing);
        }
        // Unless either index interval is empty, they might contain common items.
        if (aStartFollowing < aEnd && bStartFollowing < bEnd) {
            // Recursely find and return common subsequences following the division.
            findSubsequences(nChangeFollowing, aStartFollowing, aEnd, bStartFollowing, bEnd, transposed, callbacks, aIndexesF, aIndexesR, division);
        }
    };
    const validateLength = (name, arg)=>{
        if (typeof arg !== 'number') {
            throw new TypeError(`${pkg}: ${name} typeof ${typeof arg} is not a number`);
        }
        if (!Number.isSafeInteger(arg)) {
            throw new RangeError(`${pkg}: ${name} value ${arg} is not a safe integer`);
        }
        if (arg < 0) {
            throw new RangeError(`${pkg}: ${name} value ${arg} is a negative integer`);
        }
    };
    const validateCallback = (name, arg)=>{
        const type = typeof arg;
        if (type !== 'function') {
            throw new TypeError(`${pkg}: ${name} typeof ${type} is not a function`);
        }
    };
    // Compare items in two sequences to find a longest common subsequence.
    // Given lengths of sequences and input function to compare items at indexes,
    // return by output function the number of adjacent items and starting indexes
    // of each common subsequence.
    function diffSequence(aLength, bLength, isCommon, foundSubsequence) {
        validateLength('aLength', aLength);
        validateLength('bLength', bLength);
        validateCallback('isCommon', isCommon);
        validateCallback('foundSubsequence', foundSubsequence);
        // Count common items from the start in the forward direction.
        const nCommonF = countCommonItemsF(0, aLength, 0, bLength, isCommon);
        if (nCommonF !== 0) {
            foundSubsequence(nCommonF, 0, 0);
        }
        // Unless both sequences consist of common items only,
        // find common items in the half-trimmed index intervals.
        if (aLength !== nCommonF || bLength !== nCommonF) {
            // Invariant: intervals do not have common items at the start.
            // The start of an index interval is closed like array slice method.
            const aStart = nCommonF;
            const bStart = nCommonF;
            // Count common items from the end in the reverse direction.
            const nCommonR = countCommonItemsR(aStart, aLength - 1, bStart, bLength - 1, isCommon);
            // Invariant: intervals do not have common items at the end.
            // The end of an index interval is open like array slice method.
            const aEnd = aLength - nCommonR;
            const bEnd = bLength - nCommonR;
            // Unless one sequence consists of common items only,
            // therefore the other trimmed index interval consists of changes only,
            // find common items in the trimmed index intervals.
            const nCommonFR = nCommonF + nCommonR;
            if (aLength !== nCommonFR && bLength !== nCommonFR) {
                const nChange = 0; // number of change items is not yet known
                const transposed = false; // call the original unwrapped functions
                const callbacks = [
                    {
                        foundSubsequence,
                        isCommon
                    }
                ];
                // Indexes in sequence a of last points in furthest reaching paths
                // from outside the start at top left in the forward direction:
                const aIndexesF = [
                    NOT_YET_SET
                ];
                // from the end at bottom right in the reverse direction:
                const aIndexesR = [
                    NOT_YET_SET
                ];
                // Initialize one object as output of all calls to divide function.
                const division = {
                    aCommonFollowing: NOT_YET_SET,
                    aCommonPreceding: NOT_YET_SET,
                    aEndPreceding: NOT_YET_SET,
                    aStartFollowing: NOT_YET_SET,
                    bCommonFollowing: NOT_YET_SET,
                    bCommonPreceding: NOT_YET_SET,
                    bEndPreceding: NOT_YET_SET,
                    bStartFollowing: NOT_YET_SET,
                    nChangeFollowing: NOT_YET_SET,
                    nChangePreceding: NOT_YET_SET,
                    nCommonFollowing: NOT_YET_SET,
                    nCommonPreceding: NOT_YET_SET
                };
                // Find and return common subsequences in the trimmed index intervals.
                findSubsequences(nChange, aStart, aEnd, bStart, bEnd, transposed, callbacks, aIndexesF, aIndexesR, division);
            }
            if (nCommonR !== 0) {
                foundSubsequence(nCommonR, aEnd, bEnd);
            }
        }
    }
    return build;
}
var buildExports = requireBuild();
var diffSequences = /*@__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$index$2e$Or9psEGe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["g"])(buildExports);
const IS_RECORD_SYMBOL = "@@__IMMUTABLE_RECORD__@@";
const IS_COLLECTION_SYMBOL = "@@__IMMUTABLE_ITERABLE__@@";
function isImmutable(v) {
    return v && (v[IS_COLLECTION_SYMBOL] || v[IS_RECORD_SYMBOL]);
}
const OBJECT_PROTO = Object.getPrototypeOf({});
function getUnserializableMessage(err) {
    if (err instanceof Error) return `<unserializable>: ${err.message}`;
    if (typeof err === "string") return `<unserializable>: ${err}`;
    return "<unserializable>";
}
// https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm
function serializeValue(val, seen = /* @__PURE__ */ new WeakMap()) {
    if (!val || typeof val === "string") return val;
    if (val instanceof Error && "toJSON" in val && typeof val.toJSON === "function") {
        const jsonValue = val.toJSON();
        if (jsonValue && jsonValue !== val && typeof jsonValue === "object") {
            if (typeof val.message === "string") safe(()=>jsonValue.message ??= normalizeErrorMessage(val.message));
            if (typeof val.stack === "string") safe(()=>jsonValue.stack ??= val.stack);
            if (typeof val.name === "string") safe(()=>jsonValue.name ??= val.name);
            if (val.cause != null) safe(()=>jsonValue.cause ??= serializeValue(val.cause, seen));
        }
        return serializeValue(jsonValue, seen);
    }
    if (typeof val === "function") return `Function<${val.name || "anonymous"}>`;
    if (typeof val === "symbol") return val.toString();
    if (typeof val !== "object") return val;
    if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$buffer$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Buffer"] !== "undefined" && val instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$buffer$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Buffer"]) return `<Buffer(${val.length}) ...>`;
    if (typeof Uint8Array !== "undefined" && val instanceof Uint8Array) return `<Uint8Array(${val.length}) ...>`;
    // cannot serialize immutables as immutables
    if (isImmutable(val)) return serializeValue(val.toJSON(), seen);
    if (val instanceof Promise || val.constructor && val.constructor.prototype === "AsyncFunction") return "Promise";
    if (typeof Element !== "undefined" && val instanceof Element) return val.tagName;
    if (typeof val.toJSON === "function") return serializeValue(val.toJSON(), seen);
    if (seen.has(val)) return seen.get(val);
    if (Array.isArray(val)) {
        // oxlint-disable-next-line unicorn/no-new-array -- we need to keep sparse arrays ([1,,3])
        const clone = new Array(val.length);
        seen.set(val, clone);
        val.forEach((e, i)=>{
            try {
                clone[i] = serializeValue(e, seen);
            } catch (err) {
                clone[i] = getUnserializableMessage(err);
            }
        });
        return clone;
    } else {
        // Objects with `Error` constructors appear to cause problems during worker communication
        // using `MessagePort`, so the serialized error object is being recreated as plain object.
        const clone = Object.create(null);
        seen.set(val, clone);
        let obj = val;
        while(obj && obj !== OBJECT_PROTO){
            Object.getOwnPropertyNames(obj).forEach((key)=>{
                if (key in clone) return;
                try {
                    clone[key] = serializeValue(val[key], seen);
                } catch (err) {
                    // delete in case it has a setter from prototype that might throw
                    delete clone[key];
                    clone[key] = getUnserializableMessage(err);
                }
            });
            obj = Object.getPrototypeOf(obj);
        }
        if (val instanceof Error) safe(()=>clone.message = normalizeErrorMessage(val.message));
        return clone;
    }
}
function safe(fn) {
    try {
        return fn();
    } catch  {}
}
function normalizeErrorMessage(message) {
    return message.replace(/\(0\s?,\s?__vite_ssr_import_\d+__.(\w+)\)/g, "$1").replace(/__(vite_ssr_import|vi_import)_\d+__\./g, "").replace(/getByTestId('__vitest_\d+__')/g, "page");
}
const SAFE_TIMERS_SYMBOL = Symbol("vitest:SAFE_TIMERS");
function getSafeTimers() {
    const { setTimeout: safeSetTimeout, setInterval: safeSetInterval, clearInterval: safeClearInterval, clearTimeout: safeClearTimeout, setImmediate: safeSetImmediate, clearImmediate: safeClearImmediate, queueMicrotask: safeQueueMicrotask } = globalThis[SAFE_TIMERS_SYMBOL] || globalThis;
    const { nextTick: safeNextTick } = globalThis[SAFE_TIMERS_SYMBOL] || globalThis.process || {};
    return {
        nextTick: safeNextTick,
        setTimeout: safeSetTimeout,
        setInterval: safeSetInterval,
        clearInterval: safeClearInterval,
        clearTimeout: safeClearTimeout,
        setImmediate: safeSetImmediate,
        clearImmediate: safeClearImmediate,
        queueMicrotask: safeQueueMicrotask
    };
}
function setSafeTimers() {
    const { setTimeout: safeSetTimeout, setInterval: safeSetInterval, clearInterval: safeClearInterval, clearTimeout: safeClearTimeout, setImmediate: safeSetImmediate, clearImmediate: safeClearImmediate, queueMicrotask: safeQueueMicrotask } = globalThis;
    const { nextTick: safeNextTick } = globalThis.process || {};
    globalThis[SAFE_TIMERS_SYMBOL] = {
        nextTick: safeNextTick,
        setTimeout: safeSetTimeout,
        setInterval: safeSetInterval,
        clearInterval: safeClearInterval,
        clearTimeout: safeClearTimeout,
        setImmediate: safeSetImmediate,
        clearImmediate: safeClearImmediate,
        queueMicrotask: safeQueueMicrotask
    };
}
/**
* Returns a promise that resolves after the specified duration.
*
* @param timeout - Delay in milliseconds
* @param scheduler - Timer function to use, defaults to `setTimeout`. Useful for mocked timers.
*
* @example
* await delay(100)
*
* @example
* // With mocked timers
* const { setTimeout } = getSafeTimers()
* await delay(100, setTimeout)
*/ function delay(timeout, scheduler = setTimeout) {
    return new Promise((resolve)=>scheduler(resolve, timeout));
}
// src/vlq.ts
var comma = ",".charCodeAt(0);
var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var intToChar = new Uint8Array(64);
var charToInt = new Uint8Array(128);
for(let i = 0; i < chars.length; i++){
    const c = chars.charCodeAt(i);
    intToChar[i] = c;
    charToInt[c] = i;
}
function decodeInteger(reader) {
    let value = 0;
    let shift = 0;
    let integer = 0;
    do {
        const c = reader.next();
        integer = charToInt[c];
        value |= (integer & 31) << shift;
        shift += 5;
    }while (integer & 32)
    return value;
}
function decodeSign(num) {
    return num & 1 ? -2147483648 | -(num >>> 1) : num >>> 1;
}
function hasMoreVlq(reader, max) {
    if (reader.pos >= max) return false;
    return reader.peek() !== comma;
}
var StringReader = class {
    constructor(buffer){
        this.pos = 0;
        this.buffer = buffer;
    }
    next() {
        return this.buffer.charCodeAt(this.pos++);
    }
    peek() {
        return this.buffer.charCodeAt(this.pos);
    }
    indexOf(char) {
        const { buffer, pos } = this;
        const idx = buffer.indexOf(char, pos);
        return idx === -1 ? buffer.length : idx;
    }
};
// src/sourcemap-codec.ts
function decode(mappings) {
    const { length } = mappings;
    const reader = new StringReader(mappings);
    const decoded = [];
    let genColumn = 0;
    let sourcesIndex = 0;
    let sourceLine = 0;
    let sourceColumn = 0;
    let namesIndex = 0;
    do {
        const semi = reader.indexOf(";");
        const line = [];
        let sorted = true;
        let lastCol = 0;
        genColumn = 0;
        while(reader.pos < semi){
            let seg;
            genColumn += decodeSign(decodeInteger(reader));
            if (genColumn < lastCol) sorted = false;
            lastCol = genColumn;
            if (hasMoreVlq(reader, semi)) {
                sourcesIndex += decodeSign(decodeInteger(reader));
                sourceLine += decodeSign(decodeInteger(reader));
                sourceColumn += decodeSign(decodeInteger(reader));
                if (hasMoreVlq(reader, semi)) {
                    namesIndex += decodeSign(decodeInteger(reader));
                    seg = [
                        genColumn,
                        sourcesIndex,
                        sourceLine,
                        sourceColumn,
                        namesIndex
                    ];
                } else {
                    seg = [
                        genColumn,
                        sourcesIndex,
                        sourceLine,
                        sourceColumn
                    ];
                }
            } else {
                seg = [
                    genColumn
                ];
            }
            line.push(seg);
            reader.pos++;
        }
        if (!sorted) sort(line);
        decoded.push(line);
        reader.pos = semi + 1;
    }while (reader.pos <= length)
    return decoded;
}
function sort(line) {
    line.sort(sortComparator$1);
}
function sortComparator$1(a, b) {
    return a[0] - b[0];
}
// Matches the scheme of a URL, eg "http://"
const schemeRegex = /^[\w+.-]+:\/\//;
/**
 * Matches the parts of a URL:
 * 1. Scheme, including ":", guaranteed.
 * 2. User/password, including "@", optional.
 * 3. Host, guaranteed.
 * 4. Port, including ":", optional.
 * 5. Path, including "/", optional.
 * 6. Query, including "?", optional.
 * 7. Hash, including "#", optional.
 */ const urlRegex = /^([\w+.-]+:)\/\/([^@/#?]*@)?([^:/#?]*)(:\d+)?(\/[^#?]*)?(\?[^#]*)?(#.*)?/;
/**
 * File URLs are weird. They dont' need the regular `//` in the scheme, they may or may not start
 * with a leading `/`, they can have a domain (but only if they don't start with a Windows drive).
 *
 * 1. Host, optional.
 * 2. Path, which may include "/", guaranteed.
 * 3. Query, including "?", optional.
 * 4. Hash, including "#", optional.
 */ const fileRegex = /^file:(?:\/\/((?![a-z]:)[^/#?]*)?)?(\/?[^#?]*)(\?[^#]*)?(#.*)?/i;
function isAbsoluteUrl(input) {
    return schemeRegex.test(input);
}
function isSchemeRelativeUrl(input) {
    return input.startsWith('//');
}
function isAbsolutePath(input) {
    return input.startsWith('/');
}
function isFileUrl(input) {
    return input.startsWith('file:');
}
function isRelative(input) {
    return /^[.?#]/.test(input);
}
function parseAbsoluteUrl(input) {
    const match = urlRegex.exec(input);
    return makeUrl(match[1], match[2] || '', match[3], match[4] || '', match[5] || '/', match[6] || '', match[7] || '');
}
function parseFileUrl(input) {
    const match = fileRegex.exec(input);
    const path = match[2];
    return makeUrl('file:', '', match[1] || '', '', isAbsolutePath(path) ? path : '/' + path, match[3] || '', match[4] || '');
}
function makeUrl(scheme, user, host, port, path, query, hash) {
    return {
        scheme,
        user,
        host,
        port,
        path,
        query,
        hash,
        type: 7 /* Absolute */ 
    };
}
function parseUrl(input) {
    if (isSchemeRelativeUrl(input)) {
        const url = parseAbsoluteUrl('http:' + input);
        url.scheme = '';
        url.type = 6 /* SchemeRelative */ ;
        return url;
    }
    if (isAbsolutePath(input)) {
        const url = parseAbsoluteUrl('http://foo.com' + input);
        url.scheme = '';
        url.host = '';
        url.type = 5 /* AbsolutePath */ ;
        return url;
    }
    if (isFileUrl(input)) return parseFileUrl(input);
    if (isAbsoluteUrl(input)) return parseAbsoluteUrl(input);
    const url = parseAbsoluteUrl('http://foo.com/' + input);
    url.scheme = '';
    url.host = '';
    url.type = input ? input.startsWith('?') ? 3 /* Query */  : input.startsWith('#') ? 2 /* Hash */  : 4 /* RelativePath */  : 1 /* Empty */ ;
    return url;
}
function stripPathFilename(path) {
    // If a path ends with a parent directory "..", then it's a relative path with excess parent
    // paths. It's not a file, so we can't strip it.
    if (path.endsWith('/..')) return path;
    const index = path.lastIndexOf('/');
    return path.slice(0, index + 1);
}
function mergePaths(url, base) {
    normalizePath(base, base.type);
    // If the path is just a "/", then it was an empty path to begin with (remember, we're a relative
    // path).
    if (url.path === '/') {
        url.path = base.path;
    } else {
        // Resolution happens relative to the base path's directory, not the file.
        url.path = stripPathFilename(base.path) + url.path;
    }
}
/**
 * The path can have empty directories "//", unneeded parents "foo/..", or current directory
 * "foo/.". We need to normalize to a standard representation.
 */ function normalizePath(url, type) {
    const rel = type <= 4 /* RelativePath */ ;
    const pieces = url.path.split('/');
    // We need to preserve the first piece always, so that we output a leading slash. The item at
    // pieces[0] is an empty string.
    let pointer = 1;
    // Positive is the number of real directories we've output, used for popping a parent directory.
    // Eg, "foo/bar/.." will have a positive 2, and we can decrement to be left with just "foo".
    let positive = 0;
    // We need to keep a trailing slash if we encounter an empty directory (eg, splitting "foo/" will
    // generate `["foo", ""]` pieces). And, if we pop a parent directory. But once we encounter a
    // real directory, we won't need to append, unless the other conditions happen again.
    let addTrailingSlash = false;
    for(let i = 1; i < pieces.length; i++){
        const piece = pieces[i];
        // An empty directory, could be a trailing slash, or just a double "//" in the path.
        if (!piece) {
            addTrailingSlash = true;
            continue;
        }
        // If we encounter a real directory, then we don't need to append anymore.
        addTrailingSlash = false;
        // A current directory, which we can always drop.
        if (piece === '.') continue;
        // A parent directory, we need to see if there are any real directories we can pop. Else, we
        // have an excess of parents, and we'll need to keep the "..".
        if (piece === '..') {
            if (positive) {
                addTrailingSlash = true;
                positive--;
                pointer--;
            } else if (rel) {
                // If we're in a relativePath, then we need to keep the excess parents. Else, in an absolute
                // URL, protocol relative URL, or an absolute path, we don't need to keep excess.
                pieces[pointer++] = piece;
            }
            continue;
        }
        // We've encountered a real directory. Move it to the next insertion pointer, which accounts for
        // any popped or dropped directories.
        pieces[pointer++] = piece;
        positive++;
    }
    let path = '';
    for(let i = 1; i < pointer; i++){
        path += '/' + pieces[i];
    }
    if (!path || addTrailingSlash && !path.endsWith('/..')) {
        path += '/';
    }
    url.path = path;
}
/**
 * Attempts to resolve `input` URL/path relative to `base`.
 */ function resolve(input, base) {
    if (!input && !base) return '';
    const url = parseUrl(input);
    let inputType = url.type;
    if (base && inputType !== 7 /* Absolute */ ) {
        const baseUrl = parseUrl(base);
        const baseType = baseUrl.type;
        switch(inputType){
            case 1 /* Empty */ :
                url.hash = baseUrl.hash;
            // fall through
            case 2 /* Hash */ :
                url.query = baseUrl.query;
            // fall through
            case 3 /* Query */ :
            case 4 /* RelativePath */ :
                mergePaths(url, baseUrl);
            // fall through
            case 5 /* AbsolutePath */ :
                // The host, user, and port are joined, you can't copy one without the others.
                url.user = baseUrl.user;
                url.host = baseUrl.host;
                url.port = baseUrl.port;
            // fall through
            case 6 /* SchemeRelative */ :
                // The input doesn't have a schema at least, so we need to copy at least that over.
                url.scheme = baseUrl.scheme;
        }
        if (baseType > inputType) inputType = baseType;
    }
    normalizePath(url, inputType);
    const queryHash = url.query + url.hash;
    switch(inputType){
        // This is impossible, because of the empty checks at the start of the function.
        // case UrlType.Empty:
        case 2 /* Hash */ :
        case 3 /* Query */ :
            return queryHash;
        case 4 /* RelativePath */ :
            {
                // The first char is always a "/", and we need it to be relative.
                const path = url.path.slice(1);
                if (!path) return queryHash || '.';
                if (isRelative(base || input) && !isRelative(path)) {
                    // If base started with a leading ".", or there is no base and input started with a ".",
                    // then we need to ensure that the relative path starts with a ".". We don't know if
                    // relative starts with a "..", though, so check before prepending.
                    return './' + path + queryHash;
                }
                return path + queryHash;
            }
        case 5 /* AbsolutePath */ :
            return url.path + queryHash;
        default:
            return url.scheme + '//' + url.user + url.host + url.port + url.path + queryHash;
    }
}
// src/trace-mapping.ts
// src/strip-filename.ts
function stripFilename(path) {
    if (!path) return "";
    const index = path.lastIndexOf("/");
    return path.slice(0, index + 1);
}
// src/resolve.ts
function resolver(mapUrl, sourceRoot) {
    const from = stripFilename(mapUrl);
    const prefix = sourceRoot ? sourceRoot + "/" : "";
    return (source)=>resolve(prefix + (source || ""), from);
}
// src/sourcemap-segment.ts
var COLUMN = 0;
var SOURCES_INDEX = 1;
var SOURCE_LINE = 2;
var SOURCE_COLUMN = 3;
var NAMES_INDEX = 4;
var REV_GENERATED_LINE = 1;
var REV_GENERATED_COLUMN = 2;
// src/sort.ts
function maybeSort(mappings, owned) {
    const unsortedIndex = nextUnsortedSegmentLine(mappings, 0);
    if (unsortedIndex === mappings.length) return mappings;
    if (!owned) mappings = mappings.slice();
    for(let i = unsortedIndex; i < mappings.length; i = nextUnsortedSegmentLine(mappings, i + 1)){
        mappings[i] = sortSegments(mappings[i], owned);
    }
    return mappings;
}
function nextUnsortedSegmentLine(mappings, start) {
    for(let i = start; i < mappings.length; i++){
        if (!isSorted(mappings[i])) return i;
    }
    return mappings.length;
}
function isSorted(line) {
    for(let j = 1; j < line.length; j++){
        if (line[j][COLUMN] < line[j - 1][COLUMN]) {
            return false;
        }
    }
    return true;
}
function sortSegments(line, owned) {
    if (!owned) line = line.slice();
    return line.sort(sortComparator);
}
function sortComparator(a, b) {
    return a[COLUMN] - b[COLUMN];
}
// src/by-source.ts
function buildBySources(decoded, memos) {
    const sources = memos.map(()=>[]);
    for(let i = 0; i < decoded.length; i++){
        const line = decoded[i];
        for(let j = 0; j < line.length; j++){
            const seg = line[j];
            if (seg.length === 1) continue;
            const sourceIndex2 = seg[SOURCES_INDEX];
            const sourceLine = seg[SOURCE_LINE];
            const sourceColumn = seg[SOURCE_COLUMN];
            const source = sources[sourceIndex2];
            const segs = source[sourceLine] || (source[sourceLine] = []);
            segs.push([
                sourceColumn,
                i,
                seg[COLUMN]
            ]);
        }
    }
    for(let i = 0; i < sources.length; i++){
        const source = sources[i];
        for(let j = 0; j < source.length; j++){
            const line = source[j];
            if (line) line.sort(sortComparator);
        }
    }
    return sources;
}
// src/binary-search.ts
var found = false;
function binarySearch(haystack, needle, low, high) {
    while(low <= high){
        const mid = low + (high - low >> 1);
        const cmp = haystack[mid][COLUMN] - needle;
        if (cmp === 0) {
            found = true;
            return mid;
        }
        if (cmp < 0) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    found = false;
    return low - 1;
}
function upperBound(haystack, needle, index) {
    for(let i = index + 1; i < haystack.length; index = i++){
        if (haystack[i][COLUMN] !== needle) break;
    }
    return index;
}
function lowerBound(haystack, needle, index) {
    for(let i = index - 1; i >= 0; index = i--){
        if (haystack[i][COLUMN] !== needle) break;
    }
    return index;
}
function memoizedState$1() {
    return {
        lastKey: -1,
        lastNeedle: -1,
        lastIndex: -1
    };
}
function memoizedBinarySearch(haystack, needle, state, key) {
    const { lastKey, lastNeedle, lastIndex } = state;
    let low = 0;
    let high = haystack.length - 1;
    if (key === lastKey) {
        if (needle === lastNeedle) {
            found = lastIndex !== -1 && haystack[lastIndex][COLUMN] === needle;
            return lastIndex;
        }
        if (needle >= lastNeedle) {
            low = lastIndex === -1 ? 0 : lastIndex;
        } else {
            high = lastIndex;
        }
    }
    state.lastKey = key;
    state.lastNeedle = needle;
    return state.lastIndex = binarySearch(haystack, needle, low, high);
}
// src/types.ts
function parse(map) {
    return typeof map === "string" ? JSON.parse(map) : map;
}
// src/trace-mapping.ts
var LINE_GTR_ZERO = "`line` must be greater than 0 (lines start at line 1)";
var COL_GTR_EQ_ZERO = "`column` must be greater than or equal to 0 (columns start at column 0)";
var LEAST_UPPER_BOUND = -1;
var GREATEST_LOWER_BOUND = 1;
var TraceMap = class {
    constructor(map, mapUrl){
        const isString = typeof map === "string";
        if (!isString && map._decodedMemo) return map;
        const parsed = parse(map);
        const { version, file, names, sourceRoot, sources, sourcesContent } = parsed;
        this.version = version;
        this.file = file;
        this.names = names || [];
        this.sourceRoot = sourceRoot;
        this.sources = sources;
        this.sourcesContent = sourcesContent;
        this.ignoreList = parsed.ignoreList || parsed.x_google_ignoreList || void 0;
        const resolve = resolver(mapUrl, sourceRoot);
        this.resolvedSources = sources.map(resolve);
        const { mappings } = parsed;
        if (typeof mappings === "string") {
            this._encoded = mappings;
            this._decoded = void 0;
        } else if (Array.isArray(mappings)) {
            this._encoded = void 0;
            this._decoded = maybeSort(mappings, isString);
        } else if (parsed.sections) {
            throw new Error(`TraceMap passed sectioned source map, please use FlattenMap export instead`);
        } else {
            throw new Error(`invalid source map: ${JSON.stringify(parsed)}`);
        }
        this._decodedMemo = memoizedState$1();
        this._bySources = void 0;
        this._bySourceMemos = void 0;
    }
};
function cast(map) {
    return map;
}
function decodedMappings(map) {
    var _a;
    return (_a = cast(map))._decoded || (_a._decoded = decode(cast(map)._encoded));
}
function originalPositionFor(map, needle) {
    let { line, column, bias } = needle;
    line--;
    if (line < 0) throw new Error(LINE_GTR_ZERO);
    if (column < 0) throw new Error(COL_GTR_EQ_ZERO);
    const decoded = decodedMappings(map);
    if (line >= decoded.length) return OMapping(null, null, null, null);
    const segments = decoded[line];
    const index = traceSegmentInternal(segments, cast(map)._decodedMemo, line, column, bias || GREATEST_LOWER_BOUND);
    if (index === -1) return OMapping(null, null, null, null);
    const segment = segments[index];
    if (segment.length === 1) return OMapping(null, null, null, null);
    const { names, resolvedSources } = map;
    return OMapping(resolvedSources[segment[SOURCES_INDEX]], segment[SOURCE_LINE] + 1, segment[SOURCE_COLUMN], segment.length === 5 ? names[segment[NAMES_INDEX]] : null);
}
function generatedPositionFor(map, needle) {
    const { source, line, column, bias } = needle;
    return generatedPosition(map, source, line, column, bias || GREATEST_LOWER_BOUND, false);
}
function eachMapping(map, cb) {
    const decoded = decodedMappings(map);
    const { names, resolvedSources } = map;
    for(let i = 0; i < decoded.length; i++){
        const line = decoded[i];
        for(let j = 0; j < line.length; j++){
            const seg = line[j];
            const generatedLine = i + 1;
            const generatedColumn = seg[0];
            let source = null;
            let originalLine = null;
            let originalColumn = null;
            let name = null;
            if (seg.length !== 1) {
                source = resolvedSources[seg[1]];
                originalLine = seg[2] + 1;
                originalColumn = seg[3];
            }
            if (seg.length === 5) name = names[seg[4]];
            cb({
                generatedLine,
                generatedColumn,
                source,
                originalLine,
                originalColumn,
                name
            });
        }
    }
}
function OMapping(source, line, column, name) {
    return {
        source,
        line,
        column,
        name
    };
}
function GMapping(line, column) {
    return {
        line,
        column
    };
}
function traceSegmentInternal(segments, memo, line, column, bias) {
    let index = memoizedBinarySearch(segments, column, memo, line);
    if (found) {
        index = (bias === LEAST_UPPER_BOUND ? upperBound : lowerBound)(segments, column, index);
    } else if (bias === LEAST_UPPER_BOUND) index++;
    if (index === -1 || index === segments.length) return -1;
    return index;
}
function generatedPosition(map, source, line, column, bias, all) {
    var _a, _b;
    line--;
    if (line < 0) throw new Error(LINE_GTR_ZERO);
    if (column < 0) throw new Error(COL_GTR_EQ_ZERO);
    const { sources, resolvedSources } = map;
    let sourceIndex2 = sources.indexOf(source);
    if (sourceIndex2 === -1) sourceIndex2 = resolvedSources.indexOf(source);
    if (sourceIndex2 === -1) return all ? [] : GMapping(null, null);
    const bySourceMemos = (_a = cast(map))._bySourceMemos || (_a._bySourceMemos = sources.map(memoizedState$1));
    const generated = (_b = cast(map))._bySources || (_b._bySources = buildBySources(decodedMappings(map), bySourceMemos));
    const segments = generated[sourceIndex2][line];
    if (segments == null) return all ? [] : GMapping(null, null);
    const memo = bySourceMemos[sourceIndex2];
    const index = traceSegmentInternal(segments, memo, line, column, bias);
    if (index === -1) return GMapping(null, null);
    const segment = segments[index];
    return GMapping(segment[REV_GENERATED_LINE] + 1, segment[REV_GENERATED_COLUMN]);
}
const CHROME_IE_STACK_REGEXP = /^\s*at .*(?:\S:\d+|\(native\))/m;
const SAFARI_NATIVE_CODE_REGEXP = /^(?:eval@)?(?:\[native code\])?$/;
const stackIgnorePatterns = [
    "node:internal",
    /\/packages\/\w+\/dist\//,
    /\/@vitest\/\w+\/dist\//,
    "/vitest/dist/",
    "/vitest/src/",
    "/packages/expect/src/",
    "/packages/snapshot/src/",
    "/node_modules/chai/",
    "/node_modules/tinyspy/",
    "/vite/dist/node/module-runner",
    "/rolldown-vite/dist/node/module-runner",
    "/deps/chunk-",
    "/deps/@vitest",
    "/deps/loupe",
    "/deps/chai",
    "/browser-playwright/dist/locators.js",
    "/browser-webdriverio/dist/locators.js",
    "/browser-preview/dist/locators.js",
    /node:\w+/,
    /__vitest_test__/,
    /__vitest_browser__/,
    "/@id/__x00__vitest/browser",
    /\/deps\/vitest_/,
    "/deps/vitest.js"
];
const NOW_LENGTH = Date.now().toString().length;
const REGEXP_VITEST = new RegExp(`vitest=\\d{${NOW_LENGTH}}`);
function extractLocation(urlLike) {
    // Fail-fast but return locations like "(native)"
    if (!urlLike.includes(":")) return [
        urlLike
    ];
    const parts = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(urlLike.replace(/^\(|\)$/g, ""));
    if (!parts) return [
        urlLike
    ];
    let url = parts[1];
    if (url.startsWith("async ")) url = url.slice(6);
    if (url.startsWith("http:") || url.startsWith("https:")) {
        const urlObj = new URL(url);
        urlObj.searchParams.delete("import");
        urlObj.searchParams.delete("browserv");
        url = tryDecode(urlObj.pathname, decodeURI) + urlObj.hash + urlObj.search;
    }
    if (url.startsWith("/@fs/")) {
        const isWindows = /^\/@fs\/[a-zA-Z]:\//.test(url);
        url = url.slice(isWindows ? 5 : 4);
    }
    if (url.includes("vitest=")) url = url.replace(REGEXP_VITEST, "").replace(/[?&]$/, "");
    return [
        url,
        parts[2] || void 0,
        parts[3] || void 0
    ];
}
function tryDecode(value, decode) {
    try {
        return decode(value);
    } catch  {
        return value;
    }
}
function parseSingleFFOrSafariStack(raw) {
    let line = raw.trim();
    if (SAFARI_NATIVE_CODE_REGEXP.test(line)) return null;
    if (line.includes(" > eval")) line = line.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1");
    // Early return for lines that don't look like Firefox/Safari stack traces
    // Firefox/Safari stack traces must contain '@' and should have location info after it
    if (!line.includes("@")) return null;
    // Find the correct @ that separates function name from location
    // For cases like '@https://@fs/path' or 'functionName@https://@fs/path'
    // we need to find the first @ that precedes a valid location (containing :)
    let atIndex = -1;
    let locationPart = "";
    let functionName;
    // Try each @ from left to right to find the one that gives us a valid location
    for(let i = 0; i < line.length; i++)if (line[i] === "@") {
        const candidateLocation = line.slice(i + 1);
        // Minimum length 3 for valid location: 1 for filename + 1 for colon + 1 for line number (e.g., "a:1")
        if (candidateLocation.includes(":") && candidateLocation.length >= 3) {
            atIndex = i;
            locationPart = candidateLocation;
            functionName = i > 0 ? line.slice(0, i) : void 0;
            break;
        }
    }
    // Validate we found a valid location with minimum length (filename:line format)
    if (atIndex === -1 || !locationPart.includes(":") || locationPart.length < 3) return null;
    const [url, lineNumber, columnNumber] = extractLocation(locationPart);
    if (!url || !lineNumber || !columnNumber) return null;
    return {
        file: url,
        method: functionName || "",
        line: Number.parseInt(lineNumber),
        column: Number.parseInt(columnNumber)
    };
}
function parseSingleStack(raw) {
    const line = raw.trim();
    if (!CHROME_IE_STACK_REGEXP.test(line)) return parseSingleFFOrSafariStack(line);
    return parseSingleV8Stack(line);
}
// Based on https://github.com/stacktracejs/error-stack-parser
// Credit to stacktracejs
function parseSingleV8Stack(raw) {
    let line = raw.trim();
    if (!CHROME_IE_STACK_REGEXP.test(line)) return null;
    if (line.includes("(eval ")) line = line.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(,.*$)/g, "");
    let sanitizedLine = line.replace(/^\s+/, "").replace(/\(eval code/g, "(").replace(/^.*?\s+/, "");
    // capture and preserve the parenthesized location "(/foo/my bar.js:12:87)" in
    // case it has spaces in it, as the string is split on \s+ later on
    const location = sanitizedLine.match(/ (\(.+\)$)/);
    // remove the parenthesized location from the line, if it was matched
    sanitizedLine = location ? sanitizedLine.replace(location[0], "") : sanitizedLine;
    // if a location was matched, pass it to extractLocation() otherwise pass all sanitizedLine
    // because this line doesn't have function name
    const [url, lineNumber, columnNumber] = extractLocation(location ? location[1] : sanitizedLine);
    let method = location && sanitizedLine || "";
    let file = url && [
        "eval",
        "<anonymous>"
    ].includes(url) ? void 0 : url;
    if (!file || !lineNumber || !columnNumber) return null;
    if (method.startsWith("async ")) method = method.slice(6);
    if (file.startsWith("file://")) // pathToFileURL also encodes "#" and "?", which decodeURI keeps
    file = tryDecode(file.slice(7), decodeURIComponent);
    // normalize Windows path (\ -> /)
    file = file.startsWith("node:") || file.startsWith("internal:") ? file : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])(file);
    if (method) method = method.replace(/\(0\s?,\s?__vite_ssr_import_\d+__.(\w+)\)/g, "$1").replace(/__(vite_ssr_import|vi_import)_\d+__\./g, "").replace(/(Object\.)?__vite_ssr_export_default__\s?/g, "");
    return {
        method,
        file,
        line: Number.parseInt(lineNumber),
        column: Number.parseInt(columnNumber)
    };
}
function createStackString(stacks) {
    return stacks.map((stack)=>{
        const line = `${stack.file}:${stack.line}:${stack.column}`;
        if (stack.method) return `    at ${stack.method}(${line})`;
        return `    at ${line}`;
    }).join("\n");
}
function parseStacktrace(stack, options = {}) {
    const { ignoreStackEntries = stackIgnorePatterns } = options;
    let stacks = !CHROME_IE_STACK_REGEXP.test(stack) ? parseFFOrSafariStackTrace(stack) : parseV8Stacktrace(stack);
    // remove vi.defineHelper's internal stacks
    const helperIndex = stacks.findLastIndex((s)=>s.method.includes("__VITEST_HELPER__"));
    if (helperIndex >= 0) stacks = stacks.slice(helperIndex + 1);
    if (options.firstOnly) {
        for (const stack of stacks){
            const mapped = mapStackFrame(stack, options, ignoreStackEntries);
            if (mapped) return [
                mapped
            ];
        }
        return [];
    }
    return stacks.map((stack)=>mapStackFrame(stack, options, ignoreStackEntries)).filter((s)=>s != null);
}
function mapStackFrame(stack, options, ignoreStackEntries) {
    if (options.getUrlId) stack.file = options.getUrlId(stack.file);
    const map = options.getSourceMap?.(stack.file);
    if (!map || typeof map !== "object" || !map.version) return shouldFilter(ignoreStackEntries, stack.file) ? null : stack;
    const traceMap = new DecodedMap(map, stack.file);
    if (stack.line <= 0 || stack.column <= 0) return stack;
    const position = getOriginalPosition(traceMap, {
        line: stack.line,
        // stacktrace's column is 1-indexed, but sourcemap's one is 0-indexed
        column: stack.column - 1
    });
    if (!position) return stack;
    const { line, column, source, name } = position;
    let file = source || stack.file;
    if (/\/\w:\//.test(file)) file = file.slice(1);
    if (shouldFilter(ignoreStackEntries, file)) return null;
    if (line != null && column != null) return {
        line,
        column: column + 1,
        file,
        method: name || stack.method
    };
    return stack;
}
function shouldFilter(ignoreStackEntries, file) {
    return ignoreStackEntries.some((p)=>file.match(p));
}
function parseFFOrSafariStackTrace(stack) {
    return stack.split("\n").map((line)=>parseSingleFFOrSafariStack(line)).filter(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["q"]);
}
function parseV8Stacktrace(stack) {
    return stack.split("\n").map((line)=>parseSingleV8Stack(line)).filter(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["q"]);
}
function parseErrorStacktrace(e, options = {}) {
    if (!e || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["p"])(e)) return [];
    if ("stacks" in e && e.stacks) return e.stacks;
    const stackStr = e.stack || "";
    // if "stack" property was overwritten at runtime to be something else,
    // ignore the value because we don't know how to process it
    let stackFrames = typeof stackStr === "string" ? parseStacktrace(stackStr, options) : [];
    if (!stackFrames.length) {
        const e_ = e;
        if (e_.fileName != null && e_.lineNumber != null && e_.columnNumber != null) stackFrames = parseStacktrace(`${e_.fileName}:${e_.lineNumber}:${e_.columnNumber}`, options);
        if (e_.sourceURL != null && e_.line != null && e_._column != null) stackFrames = parseStacktrace(`${e_.sourceURL}:${e_.line}:${e_.column}`, options);
    }
    if (options.frameFilter) stackFrames = stackFrames.filter((f)=>options.frameFilter(e, f) !== false);
    e.stacks = stackFrames;
    return stackFrames;
}
class DecodedMap {
    map;
    _encoded;
    _decoded;
    _decodedMemo;
    url;
    file;
    version;
    names = [];
    resolvedSources;
    constructor(map, from){
        this.map = map;
        const { mappings, names, sources } = map;
        this.version = map.version;
        this.names = names || [];
        this._encoded = mappings || "";
        this._decodedMemo = memoizedState();
        this.url = from;
        this.file = from;
        this.resolvedSources = (sources || []).map((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["r"])(from, "..", s || ""));
    }
}
function memoizedState() {
    return {
        lastKey: -1,
        lastNeedle: -1,
        lastIndex: -1
    };
}
function getOriginalPosition(map, needle) {
    const result = originalPositionFor(map, needle);
    if (result.column == null) return null;
    return result;
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/spy.BO0hTE3G.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "a",
    ()=>spyOn,
    "b",
    ()=>resetAllMocks,
    "c",
    ()=>clearAllMocks,
    "d",
    ()=>createMockInstance,
    "f",
    ()=>fn,
    "i",
    ()=>isMockFunction,
    "r",
    ()=>restoreAllMocks,
    "s",
    ()=>spyModule
]);
// Tests can spy on these globals, and mocks call them internally.
// `Promise` is not here because zone.js replaces it after Vitest loads.
const { bind, call } = Function.prototype;
const uncurryThis = bind.bind(call);
const ReflectApply = Reflect.apply;
const ReflectConstruct = Reflect.construct;
const ReflectDeleteProperty = Reflect.deleteProperty;
const ReflectOwnKeys = Reflect.ownKeys;
const ObjectDefineProperty = Object.defineProperty;
const ObjectGetOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
const ObjectGetPrototypeOf = Object.getPrototypeOf;
const ObjectSetPrototypeOf = Object.setPrototypeOf;
const WeakRef = globalThis.WeakRef;
const ArrayPrototypeAt = uncurryThis(Array.prototype.at);
const ArrayPrototypePush = uncurryThis(Array.prototype.push);
const ArrayPrototypeShift = uncurryThis(Array.prototype.shift);
const SetPrototypeAdd = uncurryThis(Set.prototype.add);
const SetPrototypeClear = uncurryThis(Set.prototype.clear);
const SetPrototypeDelete = uncurryThis(Set.prototype.delete);
const SetPrototypeHas = uncurryThis(Set.prototype.has);
const WeakMapPrototypeGet = uncurryThis(WeakMap.prototype.get);
const WeakMapPrototypeSet = uncurryThis(WeakMap.prototype.set);
const WeakRefPrototypeDeref = uncurryThis(WeakRef.prototype.deref);
const FinalizationRegistryPrototypeRegister = uncurryThis(FinalizationRegistry.prototype.register);
const StringPrototypeIncludes = uncurryThis(String.prototype.includes);
function isMockFunction(fn) {
    return typeof fn === "function" && "_isMockFunction" in fn && fn._isMockFunction === true;
}
const MOCK_RESTORE = /* @__PURE__ */ new Set();
// Jest keeps the state in a separate WeakMap which is good for memory,
// but it makes the state slower to access and return different values
// if you stored it before calling `mockClear` where it will be recreated
const DIRTY_MOCK_STATES = /* @__PURE__ */ new Set();
// Mocks whose implementation, once-queue or name changed since their last
// `mockReset()`, so `resetAllMocks()` only visits mocks that are not already reset
const DIRTY_MOCK_CONFIGS = /* @__PURE__ */ new Set();
const MOCK_REFS = /* @__PURE__ */ new WeakMap();
const MOCK_FINALIZER = new FinalizationRegistry((ref)=>{
    SetPrototypeDelete(DIRTY_MOCK_STATES, ref);
    SetPrototypeDelete(DIRTY_MOCK_CONFIGS, ref);
});
const MOCK_CONFIGS = /* @__PURE__ */ new WeakMap();
const MOCKS_BY_STATE = /* @__PURE__ */ new WeakMap();
function markDirty(set, mock) {
    let ref = WeakMapPrototypeGet(MOCK_REFS, mock);
    if (!ref) {
        ref = new WeakRef(mock);
        WeakMapPrototypeSet(MOCK_REFS, mock, ref);
        FinalizationRegistryPrototypeRegister(MOCK_FINALIZER, mock, ref);
    }
    SetPrototypeAdd(set, ref);
}
function unmarkDirty(set, mock) {
    const ref = WeakMapPrototypeGet(MOCK_REFS, mock);
    if (ref) SetPrototypeDelete(set, ref);
}
function forEachDirty(set, fn) {
    for (const ref of set){
        const mock = WeakRefPrototypeDeref(ref);
        if (mock) fn(mock);
        else SetPrototypeDelete(set, ref);
    }
}
function createMockInstance(options = {}) {
    const { originalImplementation, restore, mockImplementation, resetToMockImplementation, resetToMockName } = options;
    if (restore) SetPrototypeAdd(MOCK_RESTORE, restore);
    const config = getDefaultConfig(originalImplementation);
    const state = getDefaultState();
    const mock = createMock({
        config,
        state,
        ...options
    });
    const mockLength = (mockImplementation || originalImplementation)?.length ?? 0;
    ObjectDefineProperty(mock, "length", {
        writable: true,
        enumerable: false,
        value: mockLength,
        configurable: true
    });
    // inherit the default name so it appears in snapshots and logs
    // this is used by `vi.spyOn()` for better debugging.
    // when `vi.fn()` is called, we just use the default string
    if (resetToMockName) config.mockName = mock.name || "vi.fn()";
    WeakMapPrototypeSet(MOCK_CONFIGS, mock, config);
    WeakMapPrototypeSet(MOCKS_BY_STATE, state, mock);
    mock._isMockFunction = true;
    mock.getMockImplementation = ()=>{
        // Jest only returns `config.mockImplementation` here,
        // but we think it makes sense to return what the next function will be called
        return config.onceMockImplementations[0] || config.mockImplementation;
    };
    // keep the prototype chain in sync with the implementation the next
    // construction will use, so it is correct before any `new` call.
    // automocked classes are skipped: their methods are pre-mocked
    // on `mock.prototype`
    const updateMockPrototype = ()=>{
        if (!options.prototypeMembers?.length) reparentMockPrototype(mock, config.onceMockImplementations[0] || config.mockImplementation || originalImplementation);
    };
    ObjectDefineProperty(mock, "mock", {
        configurable: false,
        enumerable: true,
        writable: false,
        value: state
    });
    mock.mockImplementation = function mockImplementation(implementation) {
        markDirty(DIRTY_MOCK_CONFIGS, mock);
        config.mockImplementation = implementation;
        updateMockPrototype();
        return mock;
    };
    mock.mockImplementationOnce = function mockImplementationOnce(implementation) {
        markDirty(DIRTY_MOCK_CONFIGS, mock);
        ArrayPrototypePush(config.onceMockImplementations, implementation);
        updateMockPrototype();
        return mock;
    };
    mock.withImplementation = function withImplementation(implementation, callback) {
        markDirty(DIRTY_MOCK_CONFIGS, mock);
        const previousImplementation = config.mockImplementation;
        const previousOnceImplementations = config.onceMockImplementations;
        const reset = ()=>{
            config.mockImplementation = previousImplementation;
            config.onceMockImplementations = previousOnceImplementations;
            markDirty(DIRTY_MOCK_CONFIGS, mock);
            updateMockPrototype();
        };
        config.mockImplementation = implementation;
        config.onceMockImplementations = [];
        updateMockPrototype();
        const returnValue = callback();
        if (typeof returnValue === "object" && typeof returnValue?.then === "function") return returnValue.then(()=>{
            reset();
            return mock;
        });
        else reset();
        return mock;
    };
    mock.mockReturnThis = function mockReturnThis() {
        return mock.mockImplementation(function() {
            return this;
        });
    };
    mock.mockReturnValue = function mockReturnValue(value) {
        return mock.mockImplementation(function() {
            if (new.target) throwConstructorError("mockReturnValue");
            return value;
        });
    };
    mock.mockReturnValueOnce = function mockReturnValueOnce(value) {
        return mock.mockImplementationOnce(function() {
            if (new.target) throwConstructorError("mockReturnValueOnce");
            return value;
        });
    };
    mock.mockThrow = function mockThrow(value) {
        // oxlint-disable-next-line prefer-arrow-callback
        return mock.mockImplementation(function() {
            throw value;
        });
    };
    mock.mockThrowOnce = function mockThrowOnce(value) {
        // oxlint-disable-next-line prefer-arrow-callback
        return mock.mockImplementationOnce(function() {
            throw value;
        });
    };
    mock.mockResolvedValue = function mockResolvedValue(value) {
        return mock.mockImplementation(function() {
            if (new.target) throwConstructorError("mockResolvedValue");
            return Promise.resolve(value);
        });
    };
    mock.mockResolvedValueOnce = function mockResolvedValueOnce(value) {
        return mock.mockImplementationOnce(function() {
            if (new.target) throwConstructorError("mockResolvedValueOnce");
            return Promise.resolve(value);
        });
    };
    mock.mockRejectedValue = function mockRejectedValue(value) {
        return mock.mockImplementation(function() {
            if (new.target) throwConstructorError("mockRejectedValue");
            return Promise.reject(value);
        });
    };
    mock.mockRejectedValueOnce = function mockRejectedValueOnce(value) {
        return mock.mockImplementationOnce(function() {
            if (new.target) throwConstructorError("mockRejectedValueOnce");
            return Promise.reject(value);
        });
    };
    mock.mockClear = function mockClear() {
        state.calls = [];
        state.contexts = [];
        state.instances = [];
        state.invocationCallOrder = [];
        state.results = [];
        state.settledResults = [];
        unmarkDirty(DIRTY_MOCK_STATES, mock);
        return mock;
    };
    mock.mockReset = function mockReset() {
        mock.mockClear();
        config.mockImplementation = resetToMockImplementation ? mockImplementation : void 0;
        config.mockName = resetToMockName ? mock.name || "vi.fn()" : "vi.fn()";
        config.onceMockImplementations = [];
        unmarkDirty(DIRTY_MOCK_CONFIGS, mock);
        updateMockPrototype();
        return mock;
    };
    mock.mockRestore = function mockRestore() {
        mock.mockReset();
        return restore?.();
    };
    mock.mockName = function mockName(name) {
        if (typeof name === "string") {
            markDirty(DIRTY_MOCK_CONFIGS, mock);
            config.mockName = name;
        }
        return mock;
    };
    mock.getMockName = function getMockName() {
        return config.mockName || "vi.fn()";
    };
    if (Symbol.dispose) mock[Symbol.dispose] = ()=>mock.mockRestore();
    if (mockImplementation) mock.mockImplementation(mockImplementation);
    else // vi.spyOn() has no mock implementation, chain the original one
    updateMockPrototype();
    return mock;
}
function fn(originalImplementation) {
    // if the function is already a mock, just return the same function,
    // similarly to how vi.spyOn() works
    if (originalImplementation != null && isMockFunction(originalImplementation)) return originalImplementation;
    return createMockInstance({
        // we pass this down so getMockImplementation() always returns the value
        mockImplementation: originalImplementation,
        // special case so that .mockReset() resets the value to
        // the the originalImplementation instead of () => undefined
        resetToMockImplementation: true
    });
}
function spyOn(object, key, accessor) {
    assert(object != null, "The vi.spyOn() function could not find an object to spy upon. The first argument must be defined.");
    assert(typeof object === "object" || typeof object === "function", "Vitest cannot spy on a primitive value.");
    const [originalDescriptorObject, originalDescriptor] = getDescriptor(object, key) || [];
    assert(originalDescriptor || key in object, `The property "${String(key)}" is not defined on the ${typeof object}.`);
    let accessType = accessor || "value";
    let ssr = false;
    // vite ssr support - actual function is stored inside a getter
    if (accessType === "value" && originalDescriptor && originalDescriptor.value == null && originalDescriptor.get) {
        accessType = "get";
        ssr = true;
    }
    let original;
    if (originalDescriptor) {
        original = originalDescriptor[accessType];
        // weird Proxy edge case where descriptor's value is undefined,
        // but there's still a value on the object when called
        // https://github.com/vitest-dev/vitest/issues/9439
        if (original == null && accessType === "value") original = object[key];
    } else if (accessType !== "value") original = ()=>object[key];
    else original = object[key];
    const originalImplementation = ssr && original ? original() : original;
    const originalType = typeof originalImplementation;
    assert(// allow only functions
    originalType === "function" || accessType !== "value" && original == null, `vi.spyOn() can only spy on a function. Received ${originalType}.`);
    if (isMockFunction(originalImplementation)) return originalImplementation;
    const reassign = (cb)=>{
        const { value, ...desc } = originalDescriptor || {
            configurable: true,
            writable: true
        };
        if (accessType !== "value") delete desc.writable;
        desc[accessType] = cb;
        ObjectDefineProperty(object, key, desc);
    };
    const restore = ()=>{
        // if method is defined on the prototype, we can just remove it from
        // the current object instead of redefining a copy of it
        if (originalDescriptorObject !== object) ReflectDeleteProperty(object, key);
        else if (originalDescriptor && !original) ObjectDefineProperty(object, key, originalDescriptor);
        else reassign(original);
    };
    const mock = createMockInstance({
        restore,
        originalImplementation,
        resetToMockName: true
    });
    try {
        reassign(ssr ? ()=>mock : mock);
    } catch (error) {
        if (error instanceof TypeError && Symbol.toStringTag && object[Symbol.toStringTag] === "Module" && (StringPrototypeIncludes(error.message, "Cannot redefine property") || StringPrototypeIncludes(error.message, "Cannot replace module namespace") || StringPrototypeIncludes(error.message, "can't redefine non-configurable property"))) throw new TypeError(`Cannot spy on export "${String(key)}". Module namespace is not configurable in ESM. See: https://vitest.dev/guide/mocking/modules#mocking-a-module`, {
            cause: error
        });
        throw error;
    }
    return mock;
}
function getDescriptor(obj, method) {
    const objDescriptor = ObjectGetOwnPropertyDescriptor(obj, method);
    if (objDescriptor) return [
        obj,
        objDescriptor
    ];
    let currentProto = ObjectGetPrototypeOf(obj);
    while(currentProto !== null){
        const descriptor = ObjectGetOwnPropertyDescriptor(currentProto, method);
        if (descriptor) return [
            currentProto,
            descriptor
        ];
        currentProto = ObjectGetPrototypeOf(currentProto);
    }
}
function assert(condition, message) {
    if (!condition) throw new Error(message);
}
let invocationCallCounter = 1;
function createMock({ state, config, name: mockName, prototypeState, prototypeConfig, keepMembersImplementation, mockImplementation, prototypeMembers = [] }) {
    const original = config.mockOriginal;
    const pseudoOriginal = mockImplementation;
    const name = mockName || original?.name || "Mock";
    const noopImplementation = function() {};
    const prototypeMock = prototypeState && WeakMapPrototypeGet(MOCKS_BY_STATE, prototypeState);
    const namedObject = {
        // to keep the name of the function intact
        [name]: function(...args) {
            markDirty(DIRTY_MOCK_STATES, namedObject[name]);
            if (prototypeMock) markDirty(DIRTY_MOCK_STATES, prototypeMock);
            registerCalls(args, state, prototypeState);
            registerInvocationOrder(invocationCallCounter++, state, prototypeState);
            const result = {
                type: "incomplete",
                value: void 0
            };
            const settledResult = {
                type: "incomplete",
                value: void 0
            };
            registerResult(result, state, prototypeState);
            registerSettledResult(settledResult, state, prototypeState);
            const context = new.target ? void 0 : this;
            const [instanceIndex, instancePrototypeIndex] = registerInstance(context, state, prototypeState);
            const [contextIndex, contextPrototypeIndex] = registerContext(context, state, prototypeState);
            const implementation = ArrayPrototypeShift(config.onceMockImplementations) || config.mockImplementation || prototypeConfig && ArrayPrototypeShift(prototypeConfig.onceMockImplementations) || prototypeConfig?.mockImplementation || original || noopImplementation;
            let returnValue;
            let thrownValue;
            let didThrow = false;
            try {
                if (new.target) {
                    // the prototype chain is already prepared when the implementation
                    // is registered, but a consumed `mockImplementationOnce` can change
                    // which implementation this construction uses
                    if (prototypeMembers.length === 0) reparentMockPrototype(// oxlint-disable-next-line typescript/no-use-before-define
                    mock, implementation === noopImplementation ? void 0 : implementation);
                    returnValue = ReflectConstruct(implementation, args, new.target);
                    // jest calls this before the implementation, but we have to resolve this _after_
                    // because we cannot do it before the `Reflect.construct` called the custom implementation.
                    // fortunately, the constructor is always an empty function because `prototypeMethods`
                    // are only used by the automocker, so this doesn't matter
                    for (const prop of prototypeMembers){
                        const prototypeMock = returnValue[prop];
                        // the method was overridden because of inheritance, ignore it
                        // oxlint-disable-next-line typescript/no-use-before-define
                        if (prototypeMock !== mock.prototype[prop]) continue;
                        const isMock = isMockFunction(prototypeMock);
                        const prototypeState = isMock ? prototypeMock.mock : void 0;
                        const prototypeConfig = isMock ? WeakMapPrototypeGet(MOCK_CONFIGS, prototypeMock) : void 0;
                        returnValue[prop] = createMockInstance({
                            originalImplementation: keepMembersImplementation ? prototypeConfig?.mockOriginal : void 0,
                            prototypeState,
                            prototypeConfig,
                            keepMembersImplementation
                        });
                    }
                } else returnValue = ReflectApply(implementation, this, args);
            } catch (error) {
                thrownValue = error;
                didThrow = true;
                if (error instanceof TypeError && StringPrototypeIncludes(error.message, "is not a constructor")) console.warn(`[vitest] The ${namedObject[name].getMockName()} mock did not use 'function' or 'class' in its implementation, see https://vitest.dev/api/vi#vi-spyon for examples.`);
                throw error;
            } finally{
                if (didThrow) {
                    result.type = "throw";
                    result.value = thrownValue;
                    settledResult.type = "rejected";
                    settledResult.value = thrownValue;
                } else {
                    result.type = "return";
                    result.value = returnValue;
                    if (new.target) {
                        state.contexts[contextIndex - 1] = returnValue;
                        state.instances[instanceIndex - 1] = returnValue;
                        if (contextPrototypeIndex != null && prototypeState) prototypeState.contexts[contextPrototypeIndex - 1] = returnValue;
                        if (instancePrototypeIndex != null && prototypeState) prototypeState.instances[instancePrototypeIndex - 1] = returnValue;
                    }
                    if (returnValue instanceof Promise) returnValue.then((settledValue)=>{
                        settledResult.type = "fulfilled";
                        settledResult.value = settledValue;
                    }, (rejectedValue)=>{
                        settledResult.type = "rejected";
                        settledResult.value = rejectedValue;
                    });
                    else {
                        settledResult.type = "fulfilled";
                        settledResult.value = returnValue;
                    }
                }
            }
            return returnValue;
        }
    };
    const mock = namedObject[name];
    const copyPropertiesFrom = original || pseudoOriginal;
    if (copyPropertiesFrom) copyOriginalStaticProperties(mock, copyPropertiesFrom);
    return mock;
}
// puts the implementation's prototype behind `mock.prototype` so instances
// see prototype methods both during and after construction, while properties
// assigned on `mock.prototype` still shadow them
function reparentMockPrototype(mock, implementation) {
    const mockPrototype = mock.prototype;
    if (mockPrototype == null) return;
    // an implementation without a usable prototype (reset mock, arrow or bound
    // function) reverts the chain to `Object.prototype`, the parent every mock
    // is created with
    const parent = implementation?.prototype ?? Object.prototype;
    if (mockPrototype !== parent && ObjectGetPrototypeOf(mockPrototype) !== parent) ObjectSetPrototypeOf(mockPrototype, parent);
}
function registerCalls(args, state, prototypeState) {
    ArrayPrototypePush(state.calls, args);
    if (prototypeState) ArrayPrototypePush(prototypeState.calls, args);
}
function registerInvocationOrder(order, state, prototypeState) {
    ArrayPrototypePush(state.invocationCallOrder, order);
    if (prototypeState) ArrayPrototypePush(prototypeState.invocationCallOrder, order);
}
function registerResult(result, state, prototypeState) {
    ArrayPrototypePush(state.results, result);
    if (prototypeState) ArrayPrototypePush(prototypeState.results, result);
}
function registerSettledResult(result, state, prototypeState) {
    ArrayPrototypePush(state.settledResults, result);
    if (prototypeState) ArrayPrototypePush(prototypeState.settledResults, result);
}
function registerInstance(instance, state, prototypeState) {
    return [
        ArrayPrototypePush(state.instances, instance),
        prototypeState && ArrayPrototypePush(prototypeState.instances, instance)
    ];
}
function registerContext(context, state, prototypeState) {
    return [
        ArrayPrototypePush(state.contexts, context),
        prototypeState && ArrayPrototypePush(prototypeState.contexts, context)
    ];
}
function copyOriginalStaticProperties(mock, original) {
    const { properties, descriptors } = getAllProperties(original);
    for (const key of properties){
        const descriptor = descriptors[key];
        if (getDescriptor(mock, key)) continue;
        ObjectDefineProperty(mock, key, descriptor);
    }
}
const ignoreProperties = /* @__PURE__ */ new Set([
    "length",
    "name",
    "prototype",
    Symbol.for("nodejs.util.promisify.custom")
]);
function getAllProperties(original) {
    const properties = [];
    const descriptors = {};
    while(original && original !== Object.prototype && original !== Function.prototype){
        for (const prop of ReflectOwnKeys(original)){
            if (descriptors[prop] || SetPrototypeHas(ignoreProperties, prop)) continue;
            ArrayPrototypePush(properties, prop);
            descriptors[prop] = ObjectGetOwnPropertyDescriptor(original, prop);
        }
        original = ObjectGetPrototypeOf(original);
    }
    return {
        properties,
        descriptors
    };
}
function getDefaultConfig(original) {
    return {
        mockImplementation: void 0,
        mockOriginal: original,
        mockName: "vi.fn()",
        onceMockImplementations: []
    };
}
function getDefaultState() {
    const state = {
        calls: [],
        contexts: [],
        instances: [],
        invocationCallOrder: [],
        settledResults: [],
        results: [],
        get lastCall () {
            return ArrayPrototypeAt(state.calls, -1);
        }
    };
    return state;
}
function restoreAllMocks() {
    for (const restore of MOCK_RESTORE)restore();
    SetPrototypeClear(MOCK_RESTORE);
}
function clearAllMocks() {
    forEachDirty(DIRTY_MOCK_STATES, (mock)=>mock.mockClear());
}
function resetAllMocks() {
    // `mockReset()` removes the mock from both sets, so a mock present in both
    // is visited once.
    forEachDirty(DIRTY_MOCK_STATES, (mock)=>mock.mockReset());
    forEachDirty(DIRTY_MOCK_CONFIGS, (mock)=>mock.mockReset());
}
function throwConstructorError(shorthand) {
    throw new TypeError(`Cannot use \`${shorthand}\` when called with \`new\`. Use \`mockImplementation\` with a \`class\` keyword instead. See https://vitest.dev/api/mock#class-support for more information.`);
}
var spyModule = /*#__PURE__*/ Object.freeze({
    __proto__: null,
    clearAllMocks: clearAllMocks,
    createMockInstance: createMockInstance,
    fn: fn,
    isMockFunction: isMockFunction,
    resetAllMocks: resetAllMocks,
    restoreAllMocks: restoreAllMocks,
    spyOn: spyOn
});
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/tinyrainbow.Do8I1XRG.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "$",
    ()=>$,
    "w",
    ()=>w
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// src/index.ts
var d = (e)=>String(e);
d.open = d.close = "";
var i = ()=>d, t = "\x1B[39m", o = "\x1B[49m", F = (e, r, a, n, l)=>{
    let m = "", g = 0;
    do m += e.substring(g, n) + a, g = n + l, n = e.indexOf(r, g);
    while (~n)
    return m + e.substring(g);
}, u = (e, r, a = e, n = e.length)=>{
    let l = r.length, m = (g)=>{
        let s = g + "", x = s.indexOf(r, n);
        return ~x ? e + F(s, r, a, x, l) + r : e + s + r;
    };
    return m.open = e, m.close = r, m;
}, B = (e, r)=>u(e, r, e, 5), c = (e)=>{
    let r = e.charCodeAt(0) === 35 ? e.slice(1) : e, a = parseInt(r, 16) || 0;
    return r.length < 6 ? `${(a >> 8 & 15) * 17};${(a >> 4 & 15) * 17};${(a & 15) * 17}` : `${a >> 16 & 255};${a >> 8 & 255};${a & 255}`;
};
function y(e) {
    let r = e ? u : i;
    return {
        isColorSupported: e,
        reset: r("\x1B[0m", "\x1B[0m"),
        bold: r("\x1B[1m", "\x1B[22m", "\x1B[22m\x1B[1m"),
        dim: r("\x1B[2m", "\x1B[22m", "\x1B[22m\x1B[2m"),
        italic: r("\x1B[3m", "\x1B[23m"),
        underline: r("\x1B[4m", "\x1B[24m"),
        inverse: r("\x1B[7m", "\x1B[27m"),
        hidden: r("\x1B[8m", "\x1B[28m"),
        strikethrough: r("\x1B[9m", "\x1B[29m"),
        black: r("\x1B[30m", t),
        red: r("\x1B[31m", t),
        green: r("\x1B[32m", t),
        yellow: r("\x1B[33m", t),
        blue: r("\x1B[34m", t),
        magenta: r("\x1B[35m", t),
        cyan: r("\x1B[36m", t),
        white: r("\x1B[37m", t),
        gray: r("\x1B[90m", t),
        bgBlack: r("\x1B[40m", o),
        bgRed: r("\x1B[41m", o),
        bgGreen: r("\x1B[42m", o),
        bgYellow: r("\x1B[43m", o),
        bgBlue: r("\x1B[44m", o),
        bgMagenta: r("\x1B[45m", o),
        bgCyan: r("\x1B[46m", o),
        bgWhite: r("\x1B[47m", o),
        blackBright: r("\x1B[90m", t),
        redBright: r("\x1B[91m", t),
        greenBright: r("\x1B[92m", t),
        yellowBright: r("\x1B[93m", t),
        blueBright: r("\x1B[94m", t),
        magentaBright: r("\x1B[95m", t),
        cyanBright: r("\x1B[96m", t),
        whiteBright: r("\x1B[97m", t),
        bgBlackBright: r("\x1B[100m", o),
        bgRedBright: r("\x1B[101m", o),
        bgGreenBright: r("\x1B[102m", o),
        bgYellowBright: r("\x1B[103m", o),
        bgBlueBright: r("\x1B[104m", o),
        bgMagentaBright: r("\x1B[105m", o),
        bgCyanBright: r("\x1B[106m", o),
        bgWhiteBright: r("\x1B[107m", o),
        rgb: e ? (n, l, m)=>B(`\x1B[38;2;${n};${l};${m}m`, t) : i,
        bgRgb: e ? (n, l, m)=>B(`\x1B[48;2;${n};${l};${m}m`, o) : i,
        hex: e ? (n)=>B(`\x1B[38;2;${c(n)}m`, t) : i,
        bgHex: e ? (n)=>B(`\x1B[48;2;${c(n)}m`, o) : i
    };
}
function f() {
    return y(false);
}
function C() {
    let e = typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] != "undefined" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : void 0, r = (e == null ? void 0 : e.env) || {}, a = r.FORCE_TTY !== "false", n = (e == null ? void 0 : e.argv) || [];
    return !("NO_COLOR" in r || n.includes("--no-color")) && ("FORCE_COLOR" in r || n.includes("--color") || (e == null ? void 0 : e.platform) === "win32" || a && r.TERM !== "dumb" || "CI" in r) || typeof window != "undefined" && !!window.chrome;
}
function h({ force: e } = {}) {
    let r = e || C();
    return y(r);
}
var b = h();
function w() {
    Object.assign(b, f());
}
var $ = b;
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/utils.DYj33du9.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "E",
    ()=>EnvironmentTeardownError,
    "a",
    ()=>getSafeWorkerState,
    "g",
    ()=>getWorkerState,
    "i",
    ()=>isChildProcess,
    "p",
    ()=>provideWorkerState,
    "r",
    ()=>resetModules
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const NAME_WORKER_STATE = "__vitest_worker__";
class EnvironmentTeardownError extends Error {
    name = "EnvironmentTeardownError";
}
function getWorkerState() {
    // @ts-expect-error untyped global
    const workerState = globalThis[NAME_WORKER_STATE];
    if (!workerState) throw new Error("Vitest failed to access its internal state.\n\nOne of the following is possible:\n- \"vitest\" is imported directly without running \"vitest\" command\n- \"vitest\" is imported inside \"globalSetup\" (to fix this, use \"setupFiles\" instead, because \"globalSetup\" runs in a different context)\n- \"vitest\" is imported inside Vite / Vitest config file\n- Otherwise, it might be a Vitest bug. Please report it to https://github.com/vitest-dev/vitest/issues\n");
    return workerState;
}
function getSafeWorkerState() {
    // @ts-expect-error untyped global
    return globalThis[NAME_WORKER_STATE];
}
function provideWorkerState(context, state) {
    Object.defineProperty(context, NAME_WORKER_STATE, {
        value: state,
        configurable: true,
        writable: true,
        enumerable: false
    });
    return state;
}
function isChildProcess() {
    return typeof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] !== "undefined" && !!__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].send;
}
function resetModules(modules, resetMocks = false) {
    const skipPaths = [
        /\/vitest\/dist\//,
        /vitest-virtual-\w+\/dist/,
        /@vitest\/dist/,
        ...!resetMocks ? [
            /^mock:/
        ] : []
    ];
    modules.idToModuleMap.forEach((node, path)=>{
        if (skipPaths.some((re)=>re.test(path))) return;
        node.promise = void 0;
        node.exports = void 0;
        node.evaluated = false;
        node.importers.clear();
    });
}
;
}),"[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/task-utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "calculateSuiteHash",
    ()=>calculateSuiteHash,
    "convertTasksToEvents",
    ()=>convertTasksToEvents,
    "createFileTask",
    ()=>createFileTask,
    "createTaskName",
    ()=>createTaskName,
    "generateFileHash",
    ()=>generateFileHash,
    "generateHash",
    ()=>generateHash,
    "getFullName",
    ()=>getFullName,
    "getNames",
    ()=>getNames,
    "getSuites",
    ()=>getSuites,
    "getTasks",
    ()=>getTasks,
    "getTestName",
    ()=>getTestName,
    "getTests",
    ()=>getTests,
    "hasFailed",
    ()=>hasFailed,
    "hasFailedSnapshot",
    ()=>hasFailedSnapshot,
    "interpretTaskModes",
    ()=>interpretTaskModes,
    "isSnapshotMatchError",
    ()=>isSnapshotMatchError,
    "isTestCase",
    ()=>isTestCase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vitest@5.1.2_vite@6.4.6_jiti@2.7.0_lightningcss@1.33.0_/node_modules/vitest/dist/chunks/pathe.M-eThtNZ.zq3TM4NT.js [app-client] (ecmascript)");
;
/* @__NO_SIDE_EFFECTS__ */ function isTestCase(s) {
    return s.type === "test";
}
/* @__NO_SIDE_EFFECTS__ */ function getTests(suite) {
    const tests = [];
    const arraySuites = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(suite);
    for (const s of arraySuites)if (/* @__PURE__ */ isTestCase(s)) tests.push(s);
    else for (const task of s.tasks)if (/* @__PURE__ */ isTestCase(task)) tests.push(task);
    else {
        const taskTests = /* @__PURE__ */ getTests(task);
        for (const test of taskTests)tests.push(test);
    }
    return tests;
}
/* @__NO_SIDE_EFFECTS__ */ function getTasks(tasks = []) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(tasks).flatMap((s)=>/* @__PURE__ */ isTestCase(s) ? [
            s
        ] : [
            s,
            .../* @__PURE__ */ getTasks(s.tasks)
        ]);
}
/* @__NO_SIDE_EFFECTS__ */ function getSuites(suite) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(suite).flatMap((s)=>s.type === "suite" ? [
            s,
            .../* @__PURE__ */ getSuites(s.tasks)
        ] : []);
}
/* @__NO_SIDE_EFFECTS__ */ function hasFailed(suite) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(suite).some((s)=>s.result?.state === "fail" || s.type === "suite" && /* @__PURE__ */ hasFailed(s.tasks));
}
/* @__NO_SIDE_EFFECTS__ */ function getNames(task) {
    const names = [
        task.name
    ];
    let current = task;
    while(current?.suite){
        current = current.suite;
        if (current?.name) names.unshift(current.name);
    }
    if (current !== task.file) names.unshift(task.file.name);
    return names;
}
/* @__NO_SIDE_EFFECTS__ */ function getFullName(task, separator = " > ") {
    return (/* @__PURE__ */ getNames(task)).join(separator);
}
/* @__NO_SIDE_EFFECTS__ */ function getTestName(task, separator = " > ") {
    return (/* @__PURE__ */ getNames(task)).slice(1).join(separator);
}
/* @__NO_SIDE_EFFECTS__ */ function createTaskName(names, separator = " > ") {
    return names.filter((name)=>name !== void 0).join(separator);
}
/* @__NO_SIDE_EFFECTS__ */ function isSnapshotMatchError(error) {
    return typeof error?.message === "string" && /Snapshot .* mismatched/.test(error.message);
}
/* @__NO_SIDE_EFFECTS__ */ function hasFailedSnapshot(suite) {
    return (/* @__PURE__ */ getTests(suite)).some((s)=>{
        return s.result?.errors?.some(isSnapshotMatchError);
    });
}
/* @__NO_SIDE_EFFECTS__ */ function convertTasksToEvents(file, onTask) {
    const packs = [];
    const events = [];
    function visit(suite) {
        onTask?.(suite);
        packs.push([
            suite.id,
            suite.result,
            suite.meta
        ]);
        events.push([
            suite.id,
            "suite-prepare",
            void 0
        ]);
        suite.tasks.forEach((task)=>{
            if (task.type === "suite") visit(task);
            else {
                onTask?.(task);
                if (suite.mode !== "skip" && suite.mode !== "todo") {
                    packs.push([
                        task.id,
                        task.result,
                        task.meta
                    ]);
                    events.push([
                        task.id,
                        "test-prepare",
                        void 0
                    ]);
                    task.annotations.forEach((annotation)=>{
                        events.push([
                            task.id,
                            "test-annotation",
                            {
                                annotation
                            }
                        ]);
                    });
                    task.artifacts.forEach((artifact)=>{
                        events.push([
                            task.id,
                            "test-artifact",
                            {
                                artifact
                            }
                        ]);
                    });
                    events.push([
                        task.id,
                        "test-finished",
                        void 0
                    ]);
                }
            }
        });
        events.push([
            suite.id,
            "suite-finished",
            void 0
        ]);
    }
    visit(file);
    return {
        packs,
        events
    };
}
/* @__NO_SIDE_EFFECTS__ */ function createFileTask(filepath, root, projectName, pool, viteEnvironment, meta) {
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vitest$40$5$2e$1$2e$2_vite$40$6$2e$4$2e$6_jiti$40$2$2e$7$2e$0_lightningcss$40$1$2e$33$2e$0_$2f$node_modules$2f$vitest$2f$dist$2f$chunks$2f$pathe$2e$M$2d$eThtNZ$2e$zq3TM4NT$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["a"])(root, filepath);
    // this can be called outside of the test run, so worker might not be there
    // @ts-expect-error injected global
    const workerState = globalThis.__vitest_worker__;
    const file = {
        id: /* @__PURE__ */ generateFileHash(path, projectName, meta),
        name: path,
        fullName: path,
        type: "suite",
        mode: "queued",
        filepath,
        tasks: [],
        meta: Object.assign(Object.create(null), meta),
        projectName,
        file: void 0,
        pool,
        viteEnvironment,
        concurrencyId: workerState?.ctx.concurrencyId ?? 0,
        workerId: workerState?.ctx.workerId ?? 0
    };
    file.file = file;
    return file;
}
/**
* Generate a unique ID for a file based on its path and project name
* @param file File relative to the root of the project to keep ID the same between different machines
* @param projectName The name of the test project
*/ /* @__NO_SIDE_EFFECTS__ */ function generateFileHash(file, projectName, meta) {
    return /* @__PURE__ */ generateHash([
        file,
        projectName || "",
        meta?.typecheck ? "__typecheck__" : "",
        meta?.__vitest_label__ || ""
    ].join("\0"));
}
/* @__NO_SIDE_EFFECTS__ */ function generateHash(str) {
    let hash = 0;
    if (str.length === 0) return `${hash}`;
    for(let i = 0; i < str.length; i++){
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash;
    }
    return `${hash}`;
}
function calculateSuiteHash(parent) {
    parent.tasks.forEach((t, idx)=>{
        t.id = `${parent.id}_${idx}`;
        if (t.type === "suite") calculateSuiteHash(t);
    });
}
/**
* If any tasks been marked as `only`, mark all other tasks as `skip`.
*/ function interpretTaskModes(file, namePattern, testLocations, testIds, testNames, testTagsFilter, onlyMode, parentIsOnly, allowOnly) {
    const matchedLocations = [];
    const testLocationsSet = testLocations !== void 0 && testLocations.length !== 0 ? new Set(testLocations) : void 0;
    const testIdsSet = testIds ? new Set(testIds) : void 0;
    const testNamesSet = testNames ? new Set(testNames) : void 0;
    const traverseSuite = (suite, parentIsOnly, parentMatchedWithLocation)=>{
        const suiteIsOnly = parentIsOnly || suite.mode === "only";
        // Check if any tasks in this suite have `.only` - if so, only those should run.
        // `containsOnly` is computed during collection (in the runtime/AST collectors).
        const hasSomeTasksOnly = !!(onlyMode && suite.containsOnly);
        suite.tasks.forEach((t)=>{
            // Check if either the parent suite or the task itself are marked as included
            // If there are tasks with `.only` in this suite, only include those (not all tasks from describe.only)
            const includeTask = hasSomeTasksOnly ? t.mode === "only" || t.type === "suite" && !!t.containsOnly : suiteIsOnly || t.mode === "only";
            if (onlyMode) {
                if (t.type === "suite" && (includeTask || t.containsOnly)) {
                    // Don't skip this suite
                    if (t.mode === "only") {
                        checkAllowOnly(t, allowOnly);
                        t.mode = "run";
                    }
                } else if (t.mode === "run" && !includeTask) t.mode = "skip";
                else if (t.mode === "only") {
                    checkAllowOnly(t, allowOnly);
                    t.mode = "run";
                }
            }
            let hasLocationMatch = parentMatchedWithLocation;
            // Match test location against provided locations, only run if present
            // in `testLocations`. Note: if `includeTaskLocation` is not enabled,
            // all test will be skipped.
            if (testLocationsSet !== void 0) {
                if (t.location && testLocationsSet.has(t.location.line)) {
                    t.mode = "run";
                    matchedLocations.push(t.location.line);
                    hasLocationMatch = true;
                } else if (parentMatchedWithLocation) t.mode = "run";
                else if (t.type === "test") t.mode = "skip";
            }
            if (t.type === "test") {
                // oxlint-disable-next-line unicorn/prefer-regexp-test -- namePattern can be a string
                if (namePattern && !t.fullTestName.match(namePattern)) t.mode = "skip";
                if (testIdsSet && !testIdsSet.has(t.id)) t.mode = "skip";
                if (testNamesSet && !testNamesSet.has(t.fullTestName)) t.mode = "skip";
                if (testTagsFilter && !testTagsFilter(t.tags || [])) t.mode = "skip";
            } else if (t.type === "suite") {
                if (t.mode === "skip") skipAllTasks(t);
                else if (t.mode === "todo") todoAllTasks(t);
                else traverseSuite(t, includeTask, hasLocationMatch);
            }
        });
        // if all subtasks are skipped, mark as skip
        if (suite.mode === "run" || suite.mode === "queued") {
            if (suite.tasks.length && suite.tasks.every((i)=>i.mode !== "run" && i.mode !== "queued")) suite.mode = "skip";
        }
    };
    traverseSuite(file, parentIsOnly, false);
    const nonMatching = testLocations?.filter((loc)=>!matchedLocations.includes(loc));
    if (nonMatching && nonMatching.length !== 0) {
        const message = nonMatching.length === 1 ? `line ${nonMatching[0]}` : `lines ${nonMatching.join(", ")}`;
        if (file.result === void 0) file.result = {
            state: "fail",
            errors: []
        };
        if (file.result.errors === void 0) file.result.errors = [];
        const error = /* @__PURE__ */ new Error(`No test found in ${file.name} in ${message}`);
        file.result.errors.push({
            name: error.name,
            message: error.message,
            stack: error.stack
        });
    }
}
function skipAllTasks(suite) {
    suite.tasks.forEach((t)=>{
        if (t.mode === "run" || t.mode === "queued") {
            t.mode = "skip";
            if (t.type === "suite") skipAllTasks(t);
        }
    });
}
function todoAllTasks(suite) {
    suite.tasks.forEach((t)=>{
        if (t.mode === "run" || t.mode === "queued") {
            t.mode = "todo";
            if (t.type === "suite") todoAllTasks(t);
        }
    });
}
function checkAllowOnly(task, allowOnly) {
    if (allowOnly) return;
    const error = /* @__PURE__ */ new Error("[Vitest] Unexpected .only modifier. Remove it or pass --allowOnly argument to bypass this error");
    task.result = {
        state: "fail",
        errors: [
            {
                name: error.name,
                message: error.message,
                stack: error.stack
            }
        ]
    };
}
;
})]);})()

//# sourceMappingURL=1-o8_vitest_dist_1x-ump5-db5j2._.js.map