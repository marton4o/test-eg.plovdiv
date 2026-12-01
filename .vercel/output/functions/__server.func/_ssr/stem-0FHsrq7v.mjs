import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as stemFacts } from "./router-BhMU25m0.mjs";
import { t as PageHero } from "./page-hero-D9JM_BAc.mjs";
import { n as SiteShell } from "./site-shell-ChkBXOHm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stem-0FHsrq7v.js
var import_jsx_runtime = require_jsx_runtime();
var pdf = "http://www.eg-plovdiv.com/upload/89115060-1.pdf";
function StemPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "Науки и технологии",
			title: "Училищна STEM среда",
			lede: "По проект BG-RRP-1.015 гимназията изгражда STEM център и високотехнологични класни стаи, за да засили интереса към природните науки и технологиите."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
					children: stemFacts.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-card border border-line bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs font-semibold tracking-widest text-muted uppercase",
							children: fact.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-2 font-display text-2xl text-ink",
							children: fact.value
						})]
					}, fact.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-3xl text-muted",
					children: "Периодът на проекта е 20 септември 2024 – 10 май 2026 г. Финансирането, обявено от училището, е 504 995,54 лв. На 29 април 2025 г. от 14:30 ч. в сградата се проведе публично информационно събитие."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: pdf,
						className: "font-semibold text-ink underline decoration-gold underline-offset-4",
						target: "_blank",
						rel: "noreferrer",
						children: "Описание на проекта (PDF)"
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-ink",
					children: "Какво цели проектът"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: "Обявената цел е нова среда за обучение: STEM център и високотехнологични стаи, в които часовете по природни науки и технологии да станат по-практични. Конкретните доставки и приети зали се отчитат в документите към проекта, не се изброяват тук без акт за приемане."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-ink",
					children: "Подготовка на учителите"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: "Между 25 август и 1 септември 2024 г. учители от гимназията бяха на курс в Берлин за умения на XXI век и ИКТ инструменти в STEM — симулации, програмиране и работа с данни. Идеята е тези инструменти да влязат в редовните уроци."
				})] })]
			})
		})
	] });
}
//#endregion
export { StemPage as component };
