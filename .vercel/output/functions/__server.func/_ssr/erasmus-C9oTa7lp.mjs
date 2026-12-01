import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as school, s as erasmusMobilities } from "./router-BhMU25m0.mjs";
import { t as PageHero } from "./page-hero-D9JM_BAc.mjs";
import { n as SiteShell } from "./site-shell-ChkBXOHm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/erasmus-C9oTa7lp.js
var import_jsx_runtime = require_jsx_runtime();
function ErasmusPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "Програма Еразъм+",
			title: "Мобилности и акредитация",
			lede: "Гимназията има акредитация в сектор „Училищно образование“ от 1 януари 2024 до 31 декември 2027 г. По нея се организират обучения на учители и ученически обмени."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-4 px-4 py-14 sm:px-6 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-card bg-navy p-6 text-on-navy lg:col-span-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-gold uppercase",
						children: "Акредитация"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-3xl",
						children: "2024–2027"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-on-navy-muted",
						children: "Номер, цитиран в съобщенията за подбор: 2023-1-BG01-KA120-SCH-000189422. Сертификатът е сред документите на сайта."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-card border border-line bg-card p-6 lg:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-ink",
						children: "Как се кандидатства"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted",
						children: "Всеки поток се обявява отделно — със срок, критерии и информационна среща. За учебната 2026/2027 г. кандидатстването на ученици за поток 3 беше от 8 до 22 септември 2026 г. Резултатите са публикувани. Нов срок не се посочва тук, докато училището не го обяви."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: [
							"Въпроси по документите:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "font-semibold text-ink underline decoration-gold underline-offset-4",
								href: `mailto:${school.erasmusEmail}`,
								children: school.erasmusEmail
							}),
							". Групата във Facebook събира обявите за проектите."
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-ink",
						children: "Къде са били екипите"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-muted",
						children: "Подбор от отразените на сайта мобилности. Пълните текстове са в раздел „Проекти“."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 md:grid-cols-2",
						children: erasmusMobilities.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-card border border-line bg-paper p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-muted",
									children: [
										item.kind,
										" · ",
										item.when
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 font-display text-2xl text-ink",
									children: item.place
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: item.text
								})
							]
						}, `${item.place}-${item.when}`))
					})
				]
			})
		})
	] });
}
//#endregion
export { ErasmusPage as component };
