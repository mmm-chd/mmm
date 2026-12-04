(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/apps/web/src/bridge/parse-message.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "parseWorkStateEvent",
    ()=>parseWorkStateEvent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$shared$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/shared/src/index.js [app-client] (ecmascript)");
;
function parseWorkStateEvent(event, { windowRef, origin }) {
    if (!event) return null;
    if (event.source !== windowRef) return null;
    if (event.origin !== origin) return null;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$shared$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isWorkStateMessage"])(event.data) ? event.data : null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/bridge/useWorkState.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useWorkState",
    ()=>useWorkState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$bridge$2f$parse$2d$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/bridge/parse-message.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const INITIAL_WORK = Object.freeze({
    connected: false,
    state: "idle",
    sessionId: null,
    endedAt: null,
    focusSessions: 0
});
function useWorkState() {
    _s();
    const [work, setWork] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_WORK);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useWorkState.useEffect": ()=>{
            function handleMessage(event) {
                const message = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$bridge$2f$parse$2d$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseWorkStateEvent"])(event, {
                    windowRef: window,
                    origin: window.location.origin
                });
                if (!message) return;
                setWork({
                    connected: true,
                    state: message.state,
                    sessionId: message.sessionId,
                    endedAt: message.endedAt ?? null,
                    focusSessions: message.focusSessions ?? 0
                });
            }
            window.addEventListener("message", handleMessage);
            return ({
                "useWorkState.useEffect": ()=>window.removeEventListener("message", handleMessage)
            })["useWorkState.useEffect"];
        }
    }["useWorkState.useEffect"], []);
    return work;
}
_s(useWorkState, "1Uct3y1xTUdrGtb7xFHCw1QuMJA=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/CapNotice.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CapNotice",
    ()=>CapNotice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$PixelBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/PixelBox.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/copy.js [app-client] (ecmascript)");
;
;
;
function CapNotice({ doneLabels }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$PixelBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelBox"], {
        "aria-labelledby": "capped-title",
        className: "space-y-2 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "capped-title",
                className: "font-bold",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].capped.title
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/CapNotice.jsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].capped.body
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/CapNotice.jsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            doneLabels.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-bold",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].capped.doneToday
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/CapNotice.jsx",
                        lineNumber: 14,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: doneLabels.map((label)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: label
                            }, label, false, {
                                fileName: "[project]/apps/web/src/components/CapNotice.jsx",
                                lineNumber: 17,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/CapNotice.jsx",
                        lineNumber: 15,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/CapNotice.jsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/CapNotice.jsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = CapNotice;
var _c;
__turbopack_context__.k.register(_c, "CapNotice");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/EmptyState.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "EmptyState",
    ()=>EmptyState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$PixelBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/PixelBox.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/copy.js [app-client] (ecmascript)");
;
;
;
function EmptyState({ connected }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$PixelBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelBox"], {
        "aria-labelledby": "locked-title",
        className: "space-y-2 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "locked-title",
                className: "font-bold",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].locked.title
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/EmptyState.jsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].locked.body
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/EmptyState.jsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            !connected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs opacity-70",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].locked.noExtension
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/EmptyState.jsx",
                lineNumber: 12,
                columnNumber: 22
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/EmptyState.jsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = EmptyState;
var _c;
__turbopack_context__.k.register(_c, "EmptyState");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/TerrariumApp.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TerrariumApp",
    ()=>TerrariumApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$activities$2f$ActivityList$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/activities/ActivityList.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$CapNotice$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/CapNotice.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$dev$2f$DevPanel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/dev/DevPanel.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/EmptyState.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$jar$2f$Jar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/jar/Jar.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$layout$2f$AppShell$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/layout/AppShell.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$layout$2f$ViewSwitch$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/layout/ViewSwitch.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$shelf$2f$Shelf$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/shelf/Shelf.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$bridge$2f$useWorkState$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/bridge/useWorkState.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$activities$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/activities.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/copy.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$views$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/views.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$gate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/gate.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/session.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/types.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$useTerrarium$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/store/useTerrarium.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
function TerrariumApp() {
    _s();
    const terrarium = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$useTerrarium$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTerrarium"])();
    const work = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$bridge$2f$useWorkState$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkState"])();
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$views$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VIEW"].JAR);
    const gate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$gate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deriveGate"])({
        workState: work.state,
        capReached: terrarium.today.capReached,
        isDemo: terrarium.isDemo
    });
    if (!terrarium.hydrated) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$layout$2f$AppShell$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppShell"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                className: "text-center text-sm",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].loading
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                lineNumber: 35,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
            lineNumber: 34,
            columnNumber: 7
        }, this);
    }
    const sessionId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveSessionId"])(work.sessionId, terrarium.today.day);
    function handleComplete(activityId, note) {
        if (gate !== __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GATE"].OPEN) return;
        terrarium.completeActivity({
            activityId,
            sessionId,
            note
        });
    }
    const doneLabels = terrarium.today.completions.map((completion)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$activities$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getActivity"])(completion.activityId)?.label).filter(Boolean);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$layout$2f$AppShell$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppShell"], {
        isDemo: terrarium.isDemo,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$layout$2f$ViewSwitch$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ViewSwitch"], {
                view: view,
                onChange: setView,
                shelfCount: terrarium.archive.length
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            view === __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$views$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VIEW"].SHELF ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$shelf$2f$Shelf$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shelf"], {
                archive: terrarium.archive
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                lineNumber: 58,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$jar$2f$Jar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Jar"], {
                        month: terrarium.jar.month,
                        plants: terrarium.plants
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, this),
                    gate === __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GATE"].LOCKED && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$EmptyState$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyState"], {
                        connected: work.connected
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                        lineNumber: 63,
                        columnNumber: 36
                    }, this),
                    gate === __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GATE"].OPEN && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$activities$2f$ActivityList$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActivityList"], {
                        doneIds: terrarium.today.doneIds,
                        canDo: terrarium.canDo,
                        onComplete: handleComplete,
                        remaining: terrarium.today.remaining
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                        lineNumber: 66,
                        columnNumber: 13
                    }, this),
                    gate === __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GATE"].CAPPED && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$CapNotice$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CapNotice"], {
                        doneLabels: doneLabels
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                        lineNumber: 74,
                        columnNumber: 36
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                lineNumber: 60,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$dev$2f$DevPanel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DevPanel"], {
                isDemo: terrarium.isDemo,
                workState: work.state,
                connected: work.connected
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/TerrariumApp.jsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
_s(TerrariumApp, "pL3EElEPStldbIsuU5atUYctxWw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$useTerrarium$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTerrarium"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$bridge$2f$useWorkState$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWorkState"]
    ];
});
_c = TerrariumApp;
var _c;
__turbopack_context__.k.register(_c, "TerrariumApp");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/activities/ActivityList.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ActivityList",
    ()=>ActivityList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$PixelBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/PixelBox.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/plant/sprite-contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$activities$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/activities.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/copy.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/growth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$activity$2d$groups$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/activity-groups.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const GROUPS = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$activity$2d$groups$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["groupActivitiesByKind"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$activities$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITIES"]);
_c = GROUPS;
function ActivityItem({ activity, done, enabled, onComplete }) {
    _s();
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const plantName = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES_LABEL"][__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES_BY_KIND"][activity.kind]];
    const noteId = `note-${activity.id}`;
    function handleClick() {
        onComplete(activity.id, note);
        setNote("");
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex flex-col gap-2 border-t-2 border-dashed border-[color:var(--color-ink,#2b2d42)] py-3 first:border-t-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm",
                                children: activity.label
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs opacity-70",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].activity.grows(plantName)
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: !enabled,
                        onClick: handleClick,
                        className: "shrink-0 border-2 border-[color:var(--color-ink,#2b2d42)] px-3 py-1 text-sm enabled:hover:translate-x-px enabled:hover:translate-y-px disabled:opacity-40",
                        children: done ? __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].activity.done : __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].activity.doIt
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            enabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: noteId,
                        className: "sr-only",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].activity.noteLabel(activity.label)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: noteId,
                        type: "text",
                        value: note,
                        maxLength: 140,
                        onChange: (event)=>setNote(event.target.value),
                        placeholder: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].activity.notePlaceholder,
                        className: "w-full border-2 border-dashed border-[color:var(--color-ink,#2b2d42)] bg-transparent px-2 py-1 text-xs"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                lineNumber: 41,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_s(ActivityItem, "l4b83JBpKzh+zvY0jif08W5Oai4=");
_c1 = ActivityItem;
function ActivityList({ doneIds, canDo, onComplete, remaining }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$PixelBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelBox"], {
        "aria-labelledby": "open-title",
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "space-y-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "open-title",
                        className: "font-bold",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].open.title
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].open.body
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold",
                        "aria-live": "polite",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].open.remaining(remaining)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            GROUPS.map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].kind[group.kind],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "mb-1 text-xs font-bold uppercase tracking-wide",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].kind[group.kind]
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            children: group.items.map((activity)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ActivityItem, {
                                    activity: activity,
                                    done: doneIds.includes(activity.id),
                                    enabled: canDo(activity.id),
                                    onComplete: onComplete
                                }, activity.id, false, {
                                    fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                                    lineNumber: 87,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                            lineNumber: 85,
                            columnNumber: 11
                        }, this)
                    ]
                }, group.kind, true, {
                    fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
                    lineNumber: 81,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/activities/ActivityList.jsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
_c2 = ActivityList;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "GROUPS");
__turbopack_context__.k.register(_c1, "ActivityItem");
__turbopack_context__.k.register(_c2, "ActivityList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/dev/DevPanel.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DevPanel",
    ()=>DevPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$shared$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/shared/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$dev$2f$dev$2d$actions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/dev/dev-actions.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$time$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/time.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$storage$2f$schema$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/storage/schema.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$storage$2f$storage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/storage/storage.js [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
const WORK_OPTIONS = [
    "idle",
    "working",
    "ended"
];
/** Load stored state, change it, save it, and reload. Development only. */ async function mutateStored(mutator) {
    const adapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$storage$2f$storage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLocalStorageAdapter"])();
    const state = await adapter.load((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$time$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["monthKey"])(new Date()));
    await adapter.save(mutator(state));
    window.location.reload();
}
function sendWorkState(state) {
    window.postMessage({
        source: __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$shared$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MESSAGE_SOURCE"],
        type: __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$shared$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MESSAGE_TYPE"].WORK_STATE,
        state,
        sessionId: "dev-1",
        ...state === "ended" ? {
            endedAt: Date.now()
        } : {}
    }, window.location.origin);
}
const BUTTON = "border-2 border-[color:var(--color-ink,#2b2d42)] px-2 py-1 disabled:opacity-40";
function DevPanel({ isDemo, workState, connected }) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
        className: "border-2 border-dashed border-[color:var(--color-ink,#2b2d42)] p-2 text-xs",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                className: "cursor-pointer font-bold",
                children: "Panel dev (tidak tampil di produksi)"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Status kerja: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: workState
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                                lineNumber: 51,
                                columnNumber: 25
                            }, this),
                            " ",
                            connected ? "(dari pesan)" : "(belum ada pesan)"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: WORK_OPTIONS.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: BUTTON,
                                onClick: ()=>sendWorkState(option),
                                children: [
                                    "Kirim: ",
                                    option
                                ]
                            }, option, true, {
                                fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                                lineNumber: 57,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: BUTTON,
                                disabled: isDemo,
                                onClick: ()=>mutateStored((state)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$dev$2f$dev$2d$actions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shiftCompletionsBack"])(state, 1)),
                                children: "Mundur 1 hari"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: BUTTON,
                                disabled: isDemo,
                                onClick: ()=>mutateStored((state)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$dev$2f$dev$2d$actions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setPlantPoints"])(state, 0, 5)),
                                children: "Tanaman pertama: 5 poin"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: BUTTON,
                                disabled: isDemo,
                                onClick: ()=>mutateStored((state)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$dev$2f$dev$2d$actions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["moveJarToPreviousMonth"])(state)),
                                children: "Pindahkan jar ke bulan lalu"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: BUTTON,
                                disabled: isDemo,
                                onClick: ()=>mutateStored(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$storage$2f$schema$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createInitialState"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$time$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["monthKey"])(new Date()))),
                                children: "Reset semua data"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    isDemo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Tombol data nonaktif di mode demo (datanya hanya di memori)."
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                        lineNumber: 100,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/dev/DevPanel.jsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
_c = DevPanel;
var _c;
__turbopack_context__.k.register(_c, "DevPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/jar/Jar.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Jar",
    ()=>Jar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$jar$2f$jar$2d$layout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/jar/jar-layout.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$Plant$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/plant/Plant.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/plant/sprite-contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/format.js [app-client] (ecmascript)");
;
;
;
;
;
const INK_BORDER = "border-[color:var(--color-ink,#2b2d42)]";
function Jar({ month, plants, scale = 2, animate = true }) {
    const cell = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID"] * Math.max(1, Math.round(scale));
    const slots = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$jar$2f$jar$2d$layout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildSlots"])(plants);
    const label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMonth"])(month);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-label": `Terrarium ${label}`,
        className: "mx-auto w-fit",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: `mx-auto h-3 w-2/5 border-4 border-b-0 ${INK_BORDER} bg-[color:var(--color-lid,#b08968)]`
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/jar/Jar.jsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: `grid grid-cols-4 gap-1 border-4 ${INK_BORDER} bg-[color:var(--color-glass,#cfe8f0)] p-2 shadow-[4px_4px_0_0_var(--color-ink,#2b2d42)]`,
                children: slots.map((plant, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        style: {
                            width: cell,
                            height: cell
                        },
                        className: "flex items-end justify-center",
                        "aria-hidden": plant ? undefined : "true",
                        children: plant ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$Plant$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Plant"], {
                            species: plant.species,
                            stage: plant.stage,
                            scale: scale,
                            animate: animate,
                            delay: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$jar$2f$jar$2d$layout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["idleDelay"])(index)
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/jar/Jar.jsx",
                            lineNumber: 41,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mb-1 block h-1 w-8 bg-[color:var(--color-soil,#6b4a2f)] opacity-30"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/components/jar/Jar.jsx",
                            lineNumber: 49,
                            columnNumber: 15
                        }, this)
                    }, index, false, {
                        fileName: "[project]/apps/web/src/components/jar/Jar.jsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/jar/Jar.jsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-2 text-center text-sm",
                children: label
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/jar/Jar.jsx",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/jar/Jar.jsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = Jar;
var _c;
__turbopack_context__.k.register(_c, "Jar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/jar/jar-layout.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "JAR_COLUMNS",
    ()=>JAR_COLUMNS,
    "buildSlots",
    ()=>buildSlots,
    "idleDelay",
    ()=>idleDelay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/growth.js [app-client] (ecmascript)");
;
const JAR_COLUMNS = 4;
function buildSlots(plants, total = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JAR_SLOTS"]) {
    const slots = Array.from({
        length: total
    }, ()=>null);
    for (const plant of plants){
        const index = plant.slot;
        if (Number.isInteger(index) && index >= 0 && index < total && slots[index] === null) {
            slots[index] = plant;
        }
    }
    return slots;
}
function idleDelay(slot, period = 2.4) {
    return Number((slot * 0.45 % period).toFixed(2));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/layout/AppShell.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AppShell",
    ()=>AppShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/copy.js [app-client] (ecmascript)");
;
;
function AppShell({ isDemo = false, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "space-y-1 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-xl font-bold",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].appName
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/layout/AppShell.jsx",
                        lineNumber: 11,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].tagline
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/layout/AppShell.jsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this),
                    isDemo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "inline-block border-2 border-dashed border-[color:var(--color-ink,#2b2d42)] px-2 py-0.5 text-xs",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].demoBadge
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/layout/AppShell.jsx",
                        lineNumber: 14,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/layout/AppShell.jsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex flex-1 flex-col gap-6",
                children: children
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/layout/AppShell.jsx",
                lineNumber: 19,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/layout/AppShell.jsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = AppShell;
var _c;
__turbopack_context__.k.register(_c, "AppShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/layout/ViewSwitch.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ViewSwitch",
    ()=>ViewSwitch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/copy.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$views$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/views.js [app-client] (ecmascript)");
;
;
;
const BUTTON = "border-2 border-[color:var(--color-ink,#2b2d42)] px-3 py-1 text-sm aria-pressed:bg-[color:var(--color-ink,#2b2d42)] aria-pressed:text-[color:var(--color-paper,#fff8e7)]";
function ViewSwitch({ view, onChange, shelfCount }) {
    const items = [
        {
            id: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$views$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VIEW"].JAR,
            label: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].nav.jar
        },
        {
            id: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$views$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VIEW"].SHELF,
            label: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].nav.shelf(shelfCount)
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].nav.label,
        className: "flex justify-center gap-2",
        children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-pressed": view === item.id,
                onClick: ()=>onChange(item.id),
                className: BUTTON,
                children: item.label
            }, item.id, false, {
                fileName: "[project]/apps/web/src/components/layout/ViewSwitch.jsx",
                lineNumber: 22,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/layout/ViewSwitch.jsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c = ViewSwitch;
var _c;
__turbopack_context__.k.register(_c, "ViewSwitch");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/plant/Plant.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Plant",
    ()=>Plant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$dummy$2d$sprites$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/plant/dummy-sprites.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/plant/sprite-contract.js [app-client] (ecmascript)");
;
;
;
function Plant({ species, stage, scale = 3, animate = false, delay = 0, className = "" }) {
    const safeStage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clampStage"])(stage);
    const px = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID"] * Math.max(1, Math.round(scale));
    const classes = [
        "plant",
        animate ? "plant--animate" : "",
        className
    ].filter(Boolean).join(" ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$dummy$2d$sprites$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DummySprite"], {
        species: species,
        stage: safeStage,
        className: classes,
        style: {
            width: px,
            height: px,
            "--idle-delay": `${delay}s`
        },
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["describePlant"])(species, safeStage)
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/plant/Plant.jsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c = Plant;
var _c;
__turbopack_context__.k.register(_c, "Plant");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/plant/dummy-shapes.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DUMMY_COLORS",
    ()=>DUMMY_COLORS,
    "cssColor",
    ()=>cssColor,
    "shapesFor",
    ()=>shapesFor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/types.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/plant/sprite-contract.js [app-client] (ecmascript)");
;
;
const DUMMY_COLORS = Object.freeze({
    soil: [
        "--color-soil",
        "#6b4a2f"
    ],
    stem: [
        "--color-stem",
        "#3f7d4e"
    ],
    leaf: [
        "--color-leaf",
        "#5aa469"
    ],
    leafDark: [
        "--color-leaf-dark",
        "#3e7f51"
    ],
    petal: [
        "--color-petal",
        "#f28fad"
    ],
    center: [
        "--color-sun",
        "#f6c945"
    ],
    moss: [
        "--color-moss",
        "#7a9a3c"
    ],
    mossLight: [
        "--color-moss-light",
        "#a2c256"
    ],
    spore: [
        "--color-spore",
        "#f2e8cf"
    ],
    stalk: [
        "--color-stalk",
        "#efe4d0"
    ],
    cap: [
        "--color-cap",
        "#d1495b"
    ],
    spot: [
        "--color-spot",
        "#fff4e6"
    ]
});
function cssColor(name) {
    const entry = DUMMY_COLORS[name];
    return entry ? `var(${entry[0]}, ${entry[1]})` : "currentColor";
}
/**
 * One rectangle on the sprite grid.
 * @typedef {Object} Shape
 * @property {string} part   one of PART
 * @property {number} x
 * @property {number} y
 * @property {number} w
 * @property {number} h
 * @property {string} color  key of DUMMY_COLORS
 */ const r = (part, x, y, w, h, color)=>({
        part,
        x,
        y,
        w,
        h,
        color
    });
const { BASE, STEM, LEAF_L, LEAF_R, TOP } = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PART"];
const SEED_COLOR = Object.freeze({
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].FERN]: "leaf",
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].FLOWER]: "petal",
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].MOSS]: "moss",
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].MUSHROOM]: "cap"
});
function fern(stage) {
    switch(stage){
        case 1:
            return [
                r(STEM, 15, 24, 2, 7, "stem"),
                r(LEAF_L, 12, 25, 3, 2, "leaf"),
                r(LEAF_R, 17, 24, 3, 2, "leaf"),
                r(TOP, 15, 22, 2, 2, "leaf")
            ];
        case 2:
            return [
                r(STEM, 15, 17, 2, 14, "stem"),
                r(LEAF_L, 10, 24, 5, 2, "leaf"),
                r(LEAF_L, 11, 20, 4, 2, "leaf"),
                r(LEAF_R, 17, 22, 5, 2, "leaf"),
                r(LEAF_R, 17, 18, 4, 2, "leaf"),
                r(TOP, 14, 13, 4, 4, "leaf")
            ];
        default:
            return [
                r(STEM, 15, 11, 2, 20, "stem"),
                r(LEAF_L, 8, 26, 7, 2, "leaf"),
                r(LEAF_L, 9, 21, 6, 2, "leaf"),
                r(LEAF_L, 11, 16, 4, 2, "leaf"),
                r(LEAF_R, 17, 24, 7, 2, "leaf"),
                r(LEAF_R, 17, 19, 6, 2, "leaf"),
                r(LEAF_R, 17, 14, 4, 2, "leaf"),
                r(TOP, 14, 7, 4, 4, "leafDark"),
                r(TOP, 15, 5, 2, 2, "leafDark")
            ];
    }
}
function flower(stage) {
    switch(stage){
        case 1:
            return [
                r(STEM, 15, 24, 2, 7, "stem"),
                r(LEAF_L, 12, 26, 3, 2, "leaf"),
                r(LEAF_R, 17, 25, 3, 2, "leaf"),
                r(TOP, 15, 22, 2, 2, "leaf")
            ];
        case 2:
            return [
                r(STEM, 15, 17, 2, 14, "stem"),
                r(LEAF_L, 10, 25, 5, 2, "leaf"),
                r(LEAF_R, 17, 22, 5, 2, "leaf"),
                r(TOP, 14, 14, 4, 3, "leaf"),
                r(TOP, 15, 12, 2, 2, "petal")
            ];
        default:
            return [
                r(STEM, 15, 14, 2, 17, "stem"),
                r(LEAF_L, 9, 26, 6, 2, "leaf"),
                r(LEAF_L, 11, 21, 4, 2, "leaf"),
                r(LEAF_R, 17, 24, 6, 2, "leaf"),
                r(LEAF_R, 17, 19, 4, 2, "leaf"),
                r(TOP, 14, 4, 4, 3, "petal"),
                r(TOP, 14, 11, 4, 3, "petal"),
                r(TOP, 10, 7, 4, 4, "petal"),
                r(TOP, 18, 7, 4, 4, "petal"),
                r(TOP, 14, 7, 4, 4, "center")
            ];
    }
}
// Moss has no stem: STEM is the main body, LEAF_L/LEAF_R are the side clumps.
function moss(stage) {
    switch(stage){
        case 1:
            return [
                r(STEM, 12, 28, 8, 3, "moss"),
                r(LEAF_L, 10, 29, 2, 2, "moss"),
                r(LEAF_R, 20, 29, 2, 2, "moss"),
                r(TOP, 14, 26, 4, 2, "mossLight")
            ];
        case 2:
            return [
                r(STEM, 9, 26, 14, 5, "moss"),
                r(LEAF_L, 7, 28, 2, 3, "moss"),
                r(LEAF_R, 23, 28, 2, 3, "moss"),
                r(TOP, 11, 23, 4, 3, "mossLight"),
                r(TOP, 17, 22, 4, 4, "mossLight")
            ];
        default:
            return [
                r(STEM, 6, 24, 20, 7, "moss"),
                r(LEAF_L, 4, 27, 2, 4, "moss"),
                r(LEAF_R, 26, 27, 2, 4, "moss"),
                r(TOP, 8, 20, 5, 4, "mossLight"),
                r(TOP, 15, 18, 6, 6, "mossLight"),
                r(TOP, 22, 21, 3, 3, "mossLight"),
                r(TOP, 12, 17, 2, 2, "spore"),
                r(TOP, 18, 15, 2, 2, "spore")
            ];
    }
}
// Mushroom: STEM is the stalk, TOP is the cap, LEAF_L/LEAF_R are the cap edges.
function mushroom(stage) {
    switch(stage){
        case 1:
            return [
                r(STEM, 15, 27, 2, 4, "stalk"),
                r(TOP, 13, 25, 6, 3, "cap")
            ];
        case 2:
            return [
                r(STEM, 14, 23, 4, 8, "stalk"),
                r(TOP, 11, 19, 10, 5, "cap"),
                r(LEAF_L, 9, 22, 2, 2, "cap"),
                r(LEAF_R, 21, 22, 2, 2, "cap")
            ];
        default:
            return [
                r(STEM, 14, 20, 4, 11, "stalk"),
                r(TOP, 8, 11, 16, 8, "cap"),
                r(TOP, 10, 9, 12, 2, "cap"),
                r(TOP, 12, 13, 2, 2, "spot"),
                r(TOP, 18, 12, 3, 3, "spot"),
                r(TOP, 15, 16, 2, 2, "spot"),
                r(LEAF_L, 6, 15, 2, 3, "cap"),
                r(LEAF_R, 24, 15, 2, 3, "cap")
            ];
    }
}
const BUILDERS = Object.freeze({
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].FERN]: fern,
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].FLOWER]: flower,
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].MOSS]: moss,
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].MUSHROOM]: mushroom
});
function shapesFor(species, stage) {
    const build = BUILDERS[species];
    if (!build) return [];
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clampStage"])(stage);
    if (s === 0) {
        return [
            r(BASE, 12, 30, 8, 2, "soil"),
            r(BASE, 15, 28, 2, 2, SEED_COLOR[species])
        ];
    }
    return [
        r(BASE, 11, 30, 10, 2, "soil"),
        ...build(s)
    ];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/plant/dummy-sprites.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DummySprite",
    ()=>DummySprite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/plant/sprite-contract.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$dummy$2d$shapes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/plant/dummy-shapes.js [app-client] (ecmascript)");
;
;
;
function DummySprite({ species, stage, className, style, title }) {
    const shapes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$dummy$2d$shapes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shapesFor"])(species, stage);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: `0 0 ${__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID"]} ${__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GRID"]}`,
        className: className,
        style: style,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": title,
        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PART_ORDER"].map((part)=>{
            const items = shapes.filter((shape)=>shape.part === part);
            if (items.length === 0) return null;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$sprite$2d$contract$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PART_CLASS"][part],
                children: items.map((shape, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: shape.x,
                        y: shape.y,
                        width: shape.w,
                        height: shape.h,
                        fill: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$plant$2f$dummy$2d$shapes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cssColor"])(shape.color)
                    }, index, false, {
                        fileName: "[project]/apps/web/src/components/plant/dummy-sprites.jsx",
                        lineNumber: 28,
                        columnNumber: 15
                    }, this))
            }, part, false, {
                fileName: "[project]/apps/web/src/components/plant/dummy-sprites.jsx",
                lineNumber: 26,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/plant/dummy-sprites.jsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_c = DummySprite;
var _c;
__turbopack_context__.k.register(_c, "DummySprite");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/plant/sprite-contract.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ANIMATED_PARTS",
    ()=>ANIMATED_PARTS,
    "GRID",
    ()=>GRID,
    "MAX_STAGE",
    ()=>MAX_STAGE,
    "PART",
    ()=>PART,
    "PART_CLASS",
    ()=>PART_CLASS,
    "PART_ORDER",
    ()=>PART_ORDER,
    "SPECIES_LABEL",
    ()=>SPECIES_LABEL,
    "STAGE_LABEL",
    ()=>STAGE_LABEL,
    "clampStage",
    ()=>clampStage,
    "describePlant",
    ()=>describePlant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/types.js [app-client] (ecmascript)");
;
const GRID = 32;
const MAX_STAGE = 3;
const PART = Object.freeze({
    BASE: "base",
    STEM: "stem",
    LEAF_L: "leaf-l",
    LEAF_R: "leaf-r",
    TOP: "top"
});
const PART_ORDER = Object.freeze([
    PART.BASE,
    PART.STEM,
    PART.LEAF_L,
    PART.LEAF_R,
    PART.TOP
]);
const PART_CLASS = Object.freeze(_c2 = Object.fromEntries(_c1 = PART_ORDER.map(_c = (part)=>[
        part,
        `plant__${part}`
    ])));
_c3 = PART_CLASS;
const ANIMATED_PARTS = Object.freeze([
    PART.LEAF_L,
    PART.LEAF_R,
    PART.TOP
]);
const SPECIES_LABEL = Object.freeze({
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].FERN]: "Pakis",
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].FLOWER]: "Bunga",
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].MOSS]: "Lumut",
    [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPECIES"].MUSHROOM]: "Jamur"
});
const STAGE_LABEL = Object.freeze([
    "biji",
    "tunas",
    "daun",
    "berbunga"
]);
function clampStage(stage) {
    const n = Number(stage);
    if (!Number.isFinite(n)) return 0;
    return Math.min(MAX_STAGE, Math.max(0, Math.trunc(n)));
}
function describePlant(species, stage) {
    return `${SPECIES_LABEL[species] ?? "Tanaman"}, ${STAGE_LABEL[clampStage(stage)]}`;
}
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "PART_CLASS$Object.freeze$Object.fromEntries$PART_ORDER.map");
__turbopack_context__.k.register(_c1, "PART_CLASS$Object.freeze$Object.fromEntries");
__turbopack_context__.k.register(_c2, "PART_CLASS$Object.freeze");
__turbopack_context__.k.register(_c3, "PART_CLASS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/shelf/Shelf.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Shelf",
    ()=>Shelf
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$jar$2f$Jar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/jar/Jar.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$PixelBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/components/ui/PixelBox.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/copy.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$shelf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/shelf.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$selectors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/store/selectors.js [app-client] (ecmascript)");
;
;
;
;
;
;
function Shelf({ archive }) {
    const entries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$shelf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shelfEntries"])(archive);
    if (entries.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$ui$2f$PixelBox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PixelBox"], {
            "aria-labelledby": "shelf-empty-title",
            className: "space-y-2 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "shelf-empty-title",
                    className: "font-bold",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].shelf.empty.title
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].shelf.empty.body
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
            lineNumber: 13,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-labelledby": "shelf-title",
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "space-y-1 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "shelf-title",
                        className: "font-bold",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].shelf.title
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].shelf.body
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "grid grid-cols-1 gap-6 sm:grid-cols-2",
                children: entries.map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "space-y-1 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$components$2f$jar$2f$Jar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Jar"], {
                                month: entry.month,
                                plants: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$selectors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectPlantsWithStage"])(entry),
                                scale: 1,
                                animate: false
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                                lineNumber: 34,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COPY"].shelf.summary(entry.plantCount, entry.bloomedCount)
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                                lineNumber: 40,
                                columnNumber: 13
                            }, this)
                        ]
                    }, `${entry.month}-${index}`, true, {
                        fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/components/shelf/Shelf.jsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c = Shelf;
var _c;
__turbopack_context__.k.register(_c, "Shelf");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/components/ui/PixelBox.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PixelBox",
    ()=>PixelBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const BOX = "border-4 border-[color:var(--color-ink,#2b2d42)] bg-[color:var(--color-paper,#fff8e7)] p-4 shadow-[4px_4px_0_0_var(--color-ink,#2b2d42)]";
function PixelBox({ as: Tag = "section", className = "", children, ...rest }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        className: `${BOX} ${className}`.trim(),
        ...rest,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/web/src/components/ui/PixelBox.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = PixelBox;
var _c;
__turbopack_context__.k.register(_c, "PixelBox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/config/copy.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "COPY",
    ()=>COPY
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/types.js [app-client] (ecmascript)");
;
const COPY = Object.freeze({
    appName: "Terrarium",
    tagline: "Tutup hari kerja pelan-pelan, satu tanaman sekali waktu.",
    loading: "Memuat terrarium…",
    demoBadge: "Mode demo: data contoh, tidak disimpan",
    locked: {
        title: "Belum ada aktivitas hari ini",
        body: "Selesaikan harimu dulu. Begitu waktu kerja selesai, beberapa aktivitas santai akan muncul di sini. Semuanya opsional.",
        noExtension: "Extension belum terdeteksi di halaman ini."
    },
    open: {
        title: "Saatnya melepas layar kerja",
        body: "Pilih yang terasa menyenangkan. Tidak harus semuanya, dan tidak ada yang wajib.",
        remaining: (n)=>`Sisa hari ini: ${n}`
    },
    capped: {
        title: "Cukup untuk hari ini",
        body: "Tanamanmu sudah dirawat. Sisanya bisa menunggu besok.",
        doneToday: "Yang kamu lakukan hari ini:"
    },
    activity: {
        doIt: "Sudah kulakukan",
        done: "Selesai hari ini",
        notePlaceholder: "Catatan singkat (opsional)",
        noteLabel: (label)=>`Catatan untuk ${label}`,
        grows: (plant)=>`menumbuhkan ${plant}`
    },
    kind: {
        [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITY_KIND"].BODY]: "Gerak badan",
        [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITY_KIND"].SOCIAL]: "Terhubung",
        [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITY_KIND"].CALM]: "Tenang",
        [__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITY_KIND"].CREATIVE]: "Kreatif"
    },
    nav: {
        label: "Tampilan",
        jar: "Terrarium",
        shelf: (count)=>`Rak (${count})`
    },
    shelf: {
        title: "Rak terrarium",
        body: "Jar tiap bulan disimpan di sini setelah bulannya selesai.",
        empty: {
            title: "Rak masih kosong",
            body: "Jar bulan ini akan pindah ke rak saat bulan berganti."
        },
        summary: (count, bloomed)=>`${count} tanaman, ${bloomed} berbunga`
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/config/views.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "VIEW",
    ()=>VIEW
]);
const VIEW = Object.freeze({
    JAR: "jar",
    SHELF: "shelf"
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/dev/dev-actions.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "moveJarToPreviousMonth",
    ()=>moveJarToPreviousMonth,
    "previousDay",
    ()=>previousDay,
    "previousMonthKey",
    ()=>previousMonthKey,
    "setPlantPoints",
    ()=>setPlantPoints,
    "shiftCompletionsBack",
    ()=>shiftCompletionsBack
]);
const pad = (n)=>String(n).padStart(2, "0");
function previousDay(day, days = 1) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
    if (!match) return day;
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]) - days);
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function shiftCompletionsBack(state, days = 1) {
    return {
        ...state,
        completions: state.completions.map((c)=>({
                ...c,
                date: previousDay(c.date, days)
            }))
    };
}
function setPlantPoints(state, index, points) {
    const plant = state.jar.plants[index];
    if (!plant) return state;
    const safe = Number.isFinite(points) ? Math.max(0, Math.trunc(points)) : 0;
    const plants = state.jar.plants.map((p, i)=>i === index ? {
            ...p,
            points: safe
        } : p);
    return {
        ...state,
        jar: {
            ...state.jar,
            plants
        }
    };
}
function previousMonthKey(month) {
    const match = /^(\d{4})-(\d{2})$/.exec(month);
    if (!match) return month;
    const date = new Date(Number(match[1]), Number(match[2]) - 2, 1);
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}
function moveJarToPreviousMonth(state) {
    return {
        ...state,
        jar: {
            ...state.jar,
            month: previousMonthKey(state.jar.month)
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/domain/activity-groups.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "KIND_ORDER",
    ()=>KIND_ORDER,
    "groupActivitiesByKind",
    ()=>groupActivitiesByKind
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/types.js [app-client] (ecmascript)");
;
const KIND_ORDER = Object.freeze([
    __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITY_KIND"].BODY,
    __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITY_KIND"].SOCIAL,
    __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITY_KIND"].CALM,
    __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACTIVITY_KIND"].CREATIVE
]);
function groupActivitiesByKind(activities, order = KIND_ORDER) {
    return order.map((kind)=>({
            kind,
            items: activities.filter((a)=>a.kind === kind)
        })).filter((group)=>group.items.length > 0);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/domain/format.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatMonth",
    ()=>formatMonth
]);
const MONTH_NAMES = Object.freeze([
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember"
]);
function formatMonth(month) {
    const match = /^(\d{4})-(\d{2})$/.exec(String(month));
    if (!match) return String(month);
    const name = MONTH_NAMES[Number(match[2]) - 1];
    return name ? `${name} ${match[1]}` : String(month);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/domain/gate.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "deriveGate",
    ()=>deriveGate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$shared$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/shared/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/types.js [app-client] (ecmascript)");
;
;
function deriveGate({ workState, capReached, isDemo }) {
    const workEnded = isDemo || workState === __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$shared$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WORK_STATE"].ENDED;
    if (!workEnded) return __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GATE"].LOCKED;
    return capReached ? __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GATE"].CAPPED : __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GATE"].OPEN;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/domain/session.js [app-client] (ecmascript)",((__turbopack_context__) => {


/**
 * Session id to store with a completion.
 * Uses the extension's session when there is one, otherwise a per-day fallback.
 * @param {string | null | undefined} workSessionId
 * @param {string | null | undefined} day  logical day "YYYY-MM-DD"
 */ __turbopack_context__.s([
    "resolveSessionId",
    ()=>resolveSessionId
]);
function resolveSessionId(workSessionId, day) {
    if (typeof workSessionId === "string" && workSessionId.length > 0) return workSessionId;
    return `web-${day ?? "unknown"}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/domain/shelf.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "shelfEntries",
    ()=>shelfEntries
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/growth.js [app-client] (ecmascript)");
;
function shelfEntries(archive) {
    return [
        ...archive
    ].sort((a, b)=>a.month < b.month ? 1 : a.month > b.month ? -1 : 0).map((jar)=>({
            month: jar.month,
            plants: jar.plants,
            plantCount: jar.plants.length,
            bloomedCount: jar.plants.filter(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isBloomed"]).length
        }));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/store/selectors.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "selectPlantsWithStage",
    ()=>selectPlantsWithStage,
    "selectToday",
    ()=>selectToday
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/config/growth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$daily$2d$cap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/daily-cap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/domain/growth.js [app-client] (ecmascript)");
;
;
;
function selectToday(state) {
    if (!state.hydrated || !state.day) {
        return {
            day: null,
            completions: [],
            doneIds: [],
            capReached: false,
            remaining: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$config$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAILY_CAP"]
        };
    }
    const completions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$daily$2d$cap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["completionsForDay"])(state.data.completions, state.day);
    return {
        day: state.day,
        completions,
        doneIds: completions.map((c)=>c.activityId),
        capReached: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$daily$2d$cap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isCapReached"])(state.data.completions, state.day),
        remaining: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$daily$2d$cap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["remainingForDay"])(state.data.completions, state.day)
    };
}
function selectPlantsWithStage(jar) {
    return jar.plants.map((plant)=>({
            ...plant,
            stage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$domain$2f$growth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stageForPoints"])(plant.points)
        }));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/store/useTerrarium.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useTerrarium",
    ()=>useTerrarium
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.0_@babel+core@7.2_968bcf03b1bb3f81bed4d4245a0e15ad/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$TerrariumProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/store/TerrariumProvider.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$selectors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/store/selectors.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
function useTerrariumContext() {
    _s();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$TerrariumProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TerrariumContext"]);
    if (!ctx) throw new Error("useTerrarium must be used inside <TerrariumProvider>");
    return ctx;
}
_s(useTerrariumContext, "/dMy7t63NXD4eYACoT93CePwGrg=");
function useTerrarium() {
    _s1();
    const { state, completeActivity } = useTerrariumContext();
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useTerrarium.useMemo[today]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$selectors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectToday"])(state)
    }["useTerrarium.useMemo[today]"], [
        state
    ]);
    const plants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useTerrarium.useMemo[plants]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$store$2f$selectors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectPlantsWithStage"])(state.data.jar)
    }["useTerrarium.useMemo[plants]"], [
        state.data.jar
    ]);
    const canDo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$0_$40$babel$2b$core$40$7$2e$2_968bcf03b1bb3f81bed4d4245a0e15ad$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTerrarium.useCallback[canDo]": (activityId)=>!today.capReached && !today.doneIds.includes(activityId)
    }["useTerrarium.useCallback[canDo]"], [
        today
    ]);
    return {
        hydrated: state.hydrated,
        isDemo: state.isDemo,
        jar: state.data.jar,
        plants,
        archive: state.data.archive,
        today,
        canDo,
        completeActivity
    };
}
_s1(useTerrarium, "1EdWRNmMosmjPlCWDklD9MT1U8I=", false, function() {
    return [
        useTerrariumContext
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/packages/shared/src/index.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MESSAGE_SOURCE",
    ()=>MESSAGE_SOURCE,
    "MESSAGE_TYPE",
    ()=>MESSAGE_TYPE,
    "WORK_STATE",
    ()=>WORK_STATE,
    "isWorkStateMessage",
    ()=>isWorkStateMessage
]);
const MESSAGE_SOURCE = "terrarium-ext";
const MESSAGE_TYPE = {
    WORK_STATE: "WORK_STATE"
};
const WORK_STATE = {
    IDLE: "idle",
    WORKING: "working",
    ENDED: "ended"
};
function isWorkStateMessage(message) {
    if (!message || typeof message !== "object") {
        return false;
    }
    if (message.source !== MESSAGE_SOURCE) {
        return false;
    }
    if (message.type !== MESSAGE_TYPE.WORK_STATE) {
        return false;
    }
    if (!Object.values(WORK_STATE).includes(message.state)) {
        return false;
    }
    if (typeof message.sessionId !== "string") {
        return false;
    }
    if (message.endedAt !== undefined && typeof message.endedAt !== "number") {
        return false;
    }
    if (message.focusSessions !== undefined && typeof message.focusSessions !== "number") {
        return false;
    }
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_12smdkp1s1ol7._.js.map