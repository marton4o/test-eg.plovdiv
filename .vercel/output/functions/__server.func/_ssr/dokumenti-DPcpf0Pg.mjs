import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as documents } from "./router-BhMU25m0.mjs";
import { t as PageHero } from "./page-hero-D9JM_BAc.mjs";
import { n as SiteShell } from "./site-shell-ChkBXOHm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dokumenti-DPcpf0Pg.js
var import_jsx_runtime = require_jsx_runtime();
function DocumentsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "Документи",
		title: "Правилници, планове и списъци",
		lede: "Файловете се отварят от архива на eg-plovdiv.com. Годината е посочена там, където документът не е за текущата учебна година."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6",
		children: documents.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-labelledby": group.id,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: group.id,
				className: "font-display text-3xl text-ink",
				children: group.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 divide-y divide-line rounded-card border border-line bg-card",
				children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: item.href,
					target: "_blank",
					rel: "noreferrer",
					className: "flex flex-col gap-2 px-5 py-4 hover:bg-paper sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold text-ink",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-muted",
						children: item.note
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 text-xs font-semibold tracking-widest text-ink uppercase",
						children: item.meta
					})]
				}) }, item.title))
			})]
		}, group.id))
	})] });
}
//#endregion
export { DocumentsPage as component };
