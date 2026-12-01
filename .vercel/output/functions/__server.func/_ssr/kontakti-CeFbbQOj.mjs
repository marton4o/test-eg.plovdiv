import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as string, r as object } from "../_libs/zod.mjs";
import { a as contactTopics, g as school, m as phones } from "./router-BhMU25m0.mjs";
import { t as PageHero } from "./page-hero-D9JM_BAc.mjs";
import { n as SiteShell, t as Button } from "./site-shell-ChkBXOHm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kontakti-CeFbbQOj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = object({
	name: string().trim().min(2, "Въведете име и фамилия."),
	email: string().trim().email("Въведете валиден имейл."),
	topic: string().min(1, "Изберете тема."),
	message: string().trim().min(10, "Напишете поне едно изречение.")
});
var mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=24.708%2C42.151%2C24.723%2C42.159&layer=mapnik&marker=${school.map.lat}%2C${school.map.lon}`;
function ContactPage() {
	const [fields, setFields] = (0, import_react.useState)({
		name: "",
		email: "",
		topic: contactTopics[0],
		message: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [ready, setReady] = (0, import_react.useState)(null);
	function onSubmit(event) {
		event.preventDefault();
		const parsed = schema.safeParse(fields);
		if (!parsed.success) {
			const next = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (!next[key]) next[key] = issue.message;
			}
			setErrors(next);
			setReady(null);
			return;
		}
		setErrors({});
		const body = `${parsed.data.message}\n\n— ${parsed.data.name}`;
		const href = `mailto:${school.email}?subject=${encodeURIComponent(`[Сайт] ${parsed.data.topic}`)}&body=${encodeURIComponent(body)}`;
		setReady(href);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "Контакти",
			title: "Канцелария и адрес",
			lede: "Работното време не е публикувано на официалния сайт. Обадете се на канцеларията, преди да носите документи."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-ink",
					children: "Телефони"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 divide-y divide-line rounded-card border border-line bg-card",
					children: phones.map((phone) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "px-5 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: phone.role
							}),
							"person" in phone && phone.person ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-ink",
								children: phone.person
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "font-display text-2xl text-ink underline decoration-gold underline-offset-4",
								href: `tel:${phone.tel}`,
								children: phone.number
							})
						]
					}, phone.role))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted",
					children: [
						"Имейл:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "font-semibold text-ink",
							href: `mailto:${school.email}`,
							children: school.email
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Еразъм+:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "font-semibold text-ink",
							href: `mailto:${school.erasmusEmail}`,
							children: school.erasmusEmail
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				className: "rounded-card border border-line bg-card p-5",
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-ink",
						children: "Съобщение"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Формата подготвя писмо до канцеларията. Изпраща се от вашата поща, не от сървъра на сайта."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Име",
								error: errors.name,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: inputClass,
									value: fields.name,
									autoComplete: "name",
									onChange: (e) => setFields({
										...fields,
										name: e.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Имейл",
								error: errors.email,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: inputClass,
									type: "email",
									autoComplete: "email",
									value: fields.email,
									onChange: (e) => setFields({
										...fields,
										email: e.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Тема",
								error: errors.topic,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: inputClass,
									value: fields.topic,
									onChange: (e) => setFields({
										...fields,
										topic: e.target.value
									}),
									children: contactTopics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: topic }, topic))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Съобщение",
								error: errors.message,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: `${inputClass} min-h-32 resize-y`,
									value: fields.message,
									onChange: (e) => setFields({
										...fields,
										message: e.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								children: "Подготви имейла"
							}),
							ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-ink",
								children: [
									"Писмото е готово.",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "font-semibold underline decoration-gold underline-offset-4",
										href: ready,
										children: "Отворете го в пощата си"
									}),
									"."
								]
							}) : null
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-10 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-3xl text-ink",
						children: [
							school.addressLine,
							", ",
							school.city
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 overflow-hidden rounded-card border border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							title: "Карта на Езикова гимназия „Пловдив“",
							src: mapSrc,
							className: "h-80 w-full",
							loading: "lazy"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "font-semibold text-ink underline decoration-gold underline-offset-4",
							href: `https://www.openstreetmap.org/?mlat=${school.map.lat}&mlon=${school.map.lon}#map=17/${school.map.lat}/${school.map.lon}`,
							children: "Отвори в OpenStreetMap"
						})
					})
				]
			})
		})
	] });
}
var inputClass = "w-full rounded-xl border border-line bg-paper px-3 py-3 text-ink outline-none focus-visible:ring-2 focus-visible:ring-gold";
function Field({ label, error, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mb-1 block text-sm font-semibold text-ink",
				children: label
			}),
			children,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm text-ink",
				children: error
			}) : null
		]
	});
}
//#endregion
export { ContactPage as component };
