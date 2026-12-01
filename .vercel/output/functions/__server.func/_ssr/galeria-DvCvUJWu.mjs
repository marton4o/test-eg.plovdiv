import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as school, i as albums, r as albumCategories } from "./router-BhMU25m0.mjs";
import { t as PageHero } from "./page-hero-D9JM_BAc.mjs";
import { n as SiteShell, r as cn } from "./site-shell-ChkBXOHm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/galeria-DvCvUJWu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function GalleryPage() {
	const [category, setCategory] = (0, import_react.useState)("Всички");
	const items = (0, import_react.useMemo)(() => category === "Всички" ? albums : albums.filter((item) => item.category === category), [category]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "Галерия",
		title: "Албуми по теми",
		lede: "Тук темите са подредени за преглед. Снимките от събитията са в фотоархива на официалния сайт — тази страница не препубликува лица на ученици."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto",
				role: "toolbar",
				"aria-label": "Категории в галерията",
				children: albumCategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": category === item,
					onClick: () => setCategory(item),
					className: cn("h-10 shrink-0 rounded-full px-4 text-sm font-semibold", category === item ? "bg-navy text-on-navy" : "border border-line bg-card text-ink"),
					children: item
				}, item))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: school.galleryArchive,
				className: "text-sm font-semibold text-ink underline decoration-gold underline-offset-4",
				target: "_blank",
				rel: "noreferrer",
				children: "Фотоархив"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "flex h-full flex-col overflow-hidden rounded-card border border-line bg-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex aspect-video flex-col justify-between bg-navy p-5 text-on-navy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-gold uppercase",
						children: item.category
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-4xl leading-none",
						children: item.year
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-on-navy-muted",
						children: item.place
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-col p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-ink",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: item.text
					})]
				})]
			}) }, item.id))
		})]
	})] });
}
//#endregion
export { GalleryPage as component };
