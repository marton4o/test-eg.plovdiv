import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as news, f as newsCategories, p as notices } from "./router-BhMU25m0.mjs";
import { t as PageHero } from "./page-hero-D9JM_BAc.mjs";
import { n as SiteShell, r as cn } from "./site-shell-ChkBXOHm.mjs";
import { t as NewsCard } from "./news-card-BETX3063.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/novini-AKm3kdHA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function NewsPage() {
	const [category, setCategory] = (0, import_react.useState)("Всички");
	const items = (0, import_react.useMemo)(() => {
		return [...category === "Всички" ? news : news.filter((item) => item.category === category)].sort((a, b) => b.sort.localeCompare(a.sort));
	}, [category]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "Новини и събития",
			title: "Какво се случва в гимназията",
			lede: "Заглавията са от публикациите на училището. Където има документ, връзката води към файла на eg-plovdiv.com."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-10 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2 overflow-x-auto pb-2",
					role: "toolbar",
					"aria-label": "Категории новини",
					children: newsCategories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": category === item,
						onClick: () => setCategory(item),
						className: cn("h-10 shrink-0 rounded-full px-4 text-sm font-semibold", category === item ? "bg-navy text-on-navy" : "border border-line bg-card text-ink"),
						children: item
					}, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-4 md:grid-cols-2",
					children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsCard, { item }, item.id))
				}),
				items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-muted",
					children: "Няма новини в тази категория."
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-ink",
					children: "Съобщения"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-4 lg:grid-cols-3",
					children: notices.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-card border border-line bg-paper p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-muted",
								children: item.dateLabel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-display text-2xl text-ink",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: item.summary
							})
						]
					}, item.id))
				})]
			})
		})
	] });
}
//#endregion
export { NewsPage as component };
