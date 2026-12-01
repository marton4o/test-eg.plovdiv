import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news-card-BETX3063.js
var import_jsx_runtime = require_jsx_runtime();
function NewsCard({ item }) {
	const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full bg-paper px-2.5 py-1 font-semibold text-ink",
				children: item.category
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
				className: "text-muted",
				children: item.dateLabel
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-4 font-display text-2xl leading-snug text-ink",
			children: item.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: item.summary
		}),
		item.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm font-semibold text-ink",
			children: "Отвори документа"
		}) : null
	] });
	const className = "flex h-full flex-col rounded-card border border-line bg-card p-5 shadow-sm transition-colors hover:border-gold";
	if (item.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: item.href,
		className,
		target: "_blank",
		rel: "noreferrer",
		children: body
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className,
		children: body
	});
}
//#endregion
export { NewsCard as t };
