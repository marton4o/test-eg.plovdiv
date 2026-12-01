import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, _ as lazyRouteComponent, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BhMU25m0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "Възникна неочаквана грешка. Презаредете страницата.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Нещо се обърка"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var school = {
	name: "Езикова гимназия „Пловдив“",
	shortName: "ЕГ „Пловдив“",
	knownAs: "Английската гимназия",
	founded: 1958,
	addressLine: "бул. „България“ 123",
	postalCode: "4003",
	city: "Пловдив",
	email: "info-1690449@edu.mon.bg",
	erasmusEmail: "eg.plovdiv.projects@gmail.com",
	schoolCode: "1690449",
	eik: "000454750",
	director: "Николай Радев",
	deputies: ["Гинка Димитрова", "Нели Дамянова"],
	facebook: "https://www.facebook.com/UpEgPlovdiv",
	erasmusGroup: "https://www.facebook.com/groups/389923471910013",
	officialSite: "https://www.eg-plovdiv.com/bg",
	galleryArchive: "http://www.eg-plovdiv.com/bg/gallery.php",
	pelsa: "https://alumni.els-plovdiv.com/",
	map: {
		lat: 42.1551606,
		lon: 24.7155007
	},
	vision: "Езикова гимназия „Пловдив“ е водеща профилирана гимназия в България, която се основава на традиции, съвременни тенденции и мисъл за бъдещо развитие в духа на дигиталните технологии, зелената икономика и мултикултурния диалог."
};
var phones = [
	{
		role: "Канцелария",
		number: "032 956 051",
		tel: "+35932956051"
	},
	{
		role: "Директор",
		number: "032 956 020",
		tel: "+35932956020",
		person: school.director
	},
	{
		role: "Заместник-директори",
		number: "032 956 096",
		tel: "+35932956096",
		person: "Гинка Димитрова, Нели Дамянова"
	},
	{
		role: "Счетоводство",
		number: "032 945 343",
		tel: "+35932945343"
	},
	{
		role: "Общежитие I",
		number: "032 953 314",
		tel: "+35932953314"
	},
	{
		role: "Общежитие II",
		number: "032 952 045",
		tel: "+35932952045"
	}
];
var nav = [
	{
		to: "/",
		label: "Начало"
	},
	{
		to: "/za-nas",
		label: "За нас"
	},
	{
		to: "/novini",
		label: "Новини"
	},
	{
		to: "/erasmus",
		label: "Еразъм+"
	},
	{
		to: "/stem",
		label: "STEM"
	},
	{
		to: "/priem",
		label: "Прием"
	},
	{
		to: "/dokumenti",
		label: "Документи"
	},
	{
		to: "/galeria",
		label: "Галерия"
	},
	{
		to: "/kontakti",
		label: "Контакти"
	}
];
var quickLinks = [
	{
		to: "/priem",
		label: "Прием след VII клас",
		text: "Профили, бал и стъпките за записване."
	},
	{
		to: "/erasmus",
		label: "Еразъм+",
		text: "Акредитация 2024–2027 и мобилности."
	},
	{
		to: "/stem",
		label: "STEM среда",
		text: "Проект BG-RRP-1.015 и високотехнологични зали."
	},
	{
		to: "/dokumenti",
		label: "Документи",
		text: "Правилник, списъци и учебна документация."
	},
	{
		to: "http://www.eg-plovdiv.com/bg/students/students-electronic-register.php",
		label: "Електронен дневник",
		text: "Вход през страницата на официалния сайт.",
		external: true
	},
	{
		to: "/kontakti",
		label: "Канцелария",
		text: "Телефони, адрес и форма за съобщение."
	}
];
var highlights = [
	{
		title: "Два езикови профила",
		text: "Първи профилиращ език е английски или немски. Вторият е другият от двата езика."
	},
	{
		title: "От VIII до XII клас",
		text: "Прием след VII клас с национално външно оценяване по български език и литература и по математика."
	},
	{
		title: "Европейски обмен",
		text: "Акредитация по „Еразъм+“ за училищно образование от 1 януари 2024 до 31 декември 2027 г."
	},
	{
		title: "Общежитие",
		text: "Към гимназията има пансион още от основаването. Двете общежития имат отделни телефони."
	}
];
var languages = [
	{
		code: "EN",
		title: "Английски език",
		text: "Първи профилиращ предмет в английските паралелки. Изучава се интензивно през целия курс, от VIII до XII клас. Училището подготвя учениците за сертификати на Cambridge."
	},
	{
		code: "DE",
		title: "Немски език",
		text: "Първи профилиращ предмет в немските паралелки. За английските паралелки немският е втори чужд език и се изучава от IX клас."
	},
	{
		code: "2L",
		title: "Втори чужд език",
		text: "Всяка паралелка изучава и двата езика. Първият е през целия курс, вторият — от IX до XII клас, с по-интензивна подготовка в горните класове."
	},
	{
		code: "FR",
		title: "Френски — само в историята",
		text: "До края на 1991 г. в гимназията има френски паралелки. През 1992 г. те се отделят в самостоятелно училище. Днес ЕГ „Пловдив“ не обявява профили по френски, испански или руски език."
	}
];
var thirdSubjects = [
	"Математика",
	"Информатика",
	"Информационни технологии",
	"История и цивилизации",
	"Биология и здравно образование",
	"Химия и опазване на околната среда"
];
var timeline = [
	{
		year: "1958",
		title: "Английската гимназия",
		text: "На 5 август Министерството на просветата и културата открива в Пловдив Смесена гимназия с преподаване на английски език — първата с такъв профил в Тракия. За първата година са предвидени 75 ученици в 3 паралелки и пансион. На 6 октомври за директор е назначен Любен Христов. Учебната година започва на 15 септември."
	},
	{
		year: "1960",
		title: "Име и патронен празник",
		text: "До пролетта на 1960 г. училището няма име. На 11 май е честван първият патронен празник — гимназията приема името на Георги Кирков и получава училищно знаме."
	},
	{
		year: "1976",
		title: "Сградата на бул. „България“",
		text: "Училището се премества в новопостроената сграда на бул. „България“ № 123, район Северен, където се намира и днес. През зимата на 1977 г. учениците влизат и в новото общежитие до гимназията."
	},
	{
		year: "1982",
		title: "ЮНЕСКО и орден",
		text: "Гимназията е сред асоциираните към ЮНЕСКО училища в страната. На 19 май 1983 г., за 25-годишнината, е наградена с орден „Кирил и Методий“ I степен."
	},
	{
		year: "1992",
		title: "Двата западни езика",
		text: "От 1990 г. се въвежда втори чужд език. През 1992 г. френските паралелки се отделят. В комплекса остават профилите по английски и немски език. Любен Христов ръководи училището до 13 март 1992 г."
	},
	{
		year: "днес",
		title: "ЕГ „Пловдив“",
		text: "Училището е профилирана гимназия с профил „Чужди езици“. Директор е Николай Радев. Общината е финансиращият орган, кодът по НЕИСПУО е 1690449."
	}
];
var news = [
	{
		id: "spisak-2026",
		title: "Списък с новоприети ученици в VIII клас за учебната 2026/2027 г.",
		dateLabel: "3 септември 2026",
		sort: "2026-09-03",
		category: "Прием",
		summary: "Училището публикува списъка на записаните осмокласници. Документът е на официалния сайт.",
		href: "http://www.eg-plovdiv.com/upload/89714652-Spisaci-26-27-03.09.2026.pdf"
	},
	{
		id: "otkrivane-2026",
		title: "Откриване на учебната 2026/2027 година",
		dateLabel: "15 септември 2026",
		sort: "2026-09-15",
		category: "Училищен живот",
		summary: "Първият учебен ден за новата година е обявен за 15 септември 2026 г."
	},
	{
		id: "roditelska-8",
		title: "Родителска среща за новоприетите ученици в VIII клас",
		dateLabel: "10 септември 2026",
		sort: "2026-09-10",
		category: "Прием",
		summary: "Среща с родителите на новоприетите осмокласници преди откриването на учебната година."
	},
	{
		id: "svobodni-mesta",
		title: "Свободни места в IX „к“ и XII „з“ за учебната 2026/2027 г.",
		dateLabel: "учебна 2026/2027",
		sort: "2026-09-01",
		category: "Училищен живот",
		summary: "Гимназията обяви свободни места в IX „к“ клас и в XII „з“ клас. Условията се уточняват в канцеларията."
	},
	{
		id: "florence-june",
		title: "Учене, споделяне и изграждане на междукултурни мостове във Флоренция",
		dateLabel: "1–6 юни 2026",
		sort: "2026-06-06",
		category: "Еразъм+",
		summary: "Двама учители участваха в курс по писане на проекти по КД1 и КД2: анализ на нужди, цели и партньорства.",
		href: "http://www.eg-plovdiv.com/upload/89663288-Florence-Article-BG.pdf"
	},
	{
		id: "austria",
		title: "Успешна ученическа мобилност в Австрия по програма „Еразъм+“",
		dateLabel: "19–25 април 2026",
		sort: "2026-04-25",
		category: "Еразъм+",
		summary: "Десет ученици от IX и XI клас посетиха Линц, Перг, Залцбург и Виена, с часове в HAK/HAS Perg и посещение на мемориала Маутхаузен.",
		href: "http://www.eg-plovdiv.com/upload/84143340-Austria-Erasmus.pdf"
	},
	{
		id: "zgorzelec",
		title: "Ученическа мобилност в Zgorzelec/Görlitz",
		dateLabel: "юни 2026",
		sort: "2026-06-20",
		category: "Еразъм+",
		summary: "Ученици работиха по физика, езици и астрономия на границата между Полша и Германия и посетиха Дрезден.",
		href: "http://www.eg-plovdiv.com/upload/89643423-Zgorzelec-Erasmus.pdf"
	},
	{
		id: "berlin-cbl",
		title: "Еразъм+ обучение в Берлин на тема „Case-based Learning“",
		dateLabel: "23–28 март 2026",
		sort: "2026-03-28",
		category: "Еразъм+",
		summary: "Учители разгледаха обучение чрез случаи и разработиха учебни проекти, сред които „Ако я нямаше глаголицата“.",
		href: "http://www.eg-plovdiv.com/upload/89663014-89649646-prezentaciia-eraziem-berlin-mart-2026-PDF1.pdf"
	},
	{
		id: "split-clil",
		title: "Вдъхновение от Сплит за физическо възпитание по метода CLIL",
		dateLabel: "публикувано на сайта",
		sort: "2026-05-01",
		category: "Еразъм+",
		summary: "Учители от гимназията участваха в обучение в Сплит за интегриране на език и спорт. Наученото се пренася в часовете по физическо възпитание.",
		href: "http://www.eg-plovdiv.com/upload/89663337-CLIL-Erasmus.pdf"
	},
	{
		id: "catalonia",
		title: "Европейско вдъхновение в Каталуния",
		dateLabel: "публикувано на сайта",
		sort: "2025-06-01",
		category: "Еразъм+",
		summary: "Обучение с практически занятия по роботика и програмиране във Vic и посещения в Барселона и Жирона.",
		href: "http://www.eg-plovdiv.com/upload/89204689-Statiia-Catalonia.pdf"
	},
	{
		id: "berlin-stem",
		title: "ИКТ инструменти за STEM обучението — курс в Берлин",
		dateLabel: "25 август – 1 септември 2024",
		sort: "2024-09-01",
		category: "STEM",
		summary: "Шестима учители се запознаха с инструменти като PhET, Scratch, Tinkercad и работа с данни, с идея да ги включат в STEM уроците."
	},
	{
		id: "stem-event",
		title: "Публично представяне на проекта „Училищна STEM среда“",
		dateLabel: "29 април 2025, 14:30 ч.",
		sort: "2025-04-29",
		category: "STEM",
		summary: "Информационното събитие се проведе в сградата на ЕГ „Пловдив“ и представи проекта BG-RRP-1.015."
	}
];
var notices = [
	{
		id: "podbor-uchenici",
		title: "Резултати от подбора на ученици за мобилности по „Еразъм+“ — поток 3",
		dateLabel: "учебна 2026/2027",
		summary: "Публикувани са резултатите от подбора за третия поток. Кандидатстването за този поток беше с краен срок 22 септември 2026 г."
	},
	{
		id: "podbor-uchiteli",
		title: "Резултати от подбора на учители — поток 3",
		dateLabel: "проект 2026-1-BG01-KA121-SCH-000416098",
		summary: "Подбор на учители за обучение и за придружаване на ученически мобилности по акредитация № 2023-1-BG01-KA120-SCH-000189422."
	},
	{
		id: "zapisvane-2026",
		title: "Записване в VIII клас за учебната 2026/2027 г.",
		dateLabel: "22 и 23 юли 2026",
		summary: "Училището публикува указание към седмокласниците и родителите за дните на записване след класирането. Срокът е изтекъл; следващият прием се обявява с новия план-прием."
	}
];
var erasmusMobilities = [
	{
		place: "Австрия",
		when: "19–25 април 2026",
		kind: "Ученическа мобилност",
		text: "Линц, Перг, Залцбург и Виена. Часове в партньорско училище и културна програма."
	},
	{
		place: "Zgorzelec / Görlitz",
		when: "юни 2026",
		kind: "Ученическа мобилност",
		text: "Работа по природни науки и езици на полско-германската граница, с посещение в Дрезден."
	},
	{
		place: "Флоренция",
		when: "1–6 юни 2026",
		kind: "Обучение на учители",
		text: "Курс по подготовката на проектни предложения за КД1 и КД2."
	},
	{
		place: "Берлин",
		when: "23–28 март 2026",
		kind: "Обучение на учители",
		text: "„Case-based Learning“ — обучение чрез случаи и проектна работа."
	},
	{
		place: "Сплит",
		when: "курс по CLIL",
		kind: "Обучение на учители",
		text: "Физическо възпитание и език по метода CLIL, с идеята методите да влязат в часовете у дома."
	},
	{
		place: "Каталуния",
		when: "Vic, Барселона, Жирона",
		kind: "Обучение на учители",
		text: "Роботика, програмиране и партньорство с Institut del Voltreganès."
	},
	{
		place: "Берлин",
		when: "25 август – 1 септември 2024",
		kind: "STEM и ИКТ",
		text: "Умения на XXI век и дигитални инструменти за природо-математическите предмети."
	},
	{
		place: "Флоренция",
		when: "14–19 октомври 2024",
		kind: "Обучение на учители",
		text: "Гражданско образование: демократичният живот в Европейския съюз, права и задължения."
	}
];
var stemFacts = [
	{
		label: "Проект",
		value: "BG-RRP-1.015"
	},
	{
		label: "Име",
		value: "„Училищна STEM среда“"
	},
	{
		label: "Финансиране",
		value: "504 995,54 лв."
	},
	{
		label: "Начало",
		value: "20 септември 2024"
	},
	{
		label: "Край",
		value: "10 май 2026"
	},
	{
		label: "Документ",
		value: "Публикуван на сайта на училището"
	}
];
var documents = [
	{
		id: "ustrojstvo",
		title: "Устройство и управление",
		items: [
			{
				title: "Правилник за дейността на ЕГ „Пловдив“",
				note: "Визия, прием, права и задължения. Публикуван файл от сайта на училището.",
				href: "http://www.eg-plovdiv.com/upload/85973553-Pravilnik-za-deinostta-na-EG-Plovdiv.pdf",
				meta: "PDF"
			},
			{
				title: "Бюджет",
				note: "Страница с бюджетна информация на официалния сайт.",
				href: "http://www.eg-plovdiv.com/bg/about/budget.php",
				meta: "Сайт"
			},
			{
				title: "Обществени поръчки",
				note: "Профил на купувача и обяви за поръчки.",
				href: "http://www.eg-plovdiv.com/bg/about/public-procurement.php",
				meta: "Сайт"
			}
		]
	},
	{
		id: "priem",
		title: "Прием",
		items: [
			{
				title: "Списък на новоприетите в VIII клас, 2026/2027",
				note: "Файл от 3 септември 2026 г.",
				href: "http://www.eg-plovdiv.com/upload/89714652-Spisaci-26-27-03.09.2026.pdf",
				meta: "PDF"
			},
			{
				title: "Списък на новоприетите в VIII клас, 2025/2026",
				note: "Архивен списък от предходната учебна година.",
				href: "http://www.eg-plovdiv.com/upload/89335112-----VIII----2025-2026-..pdf",
				meta: "PDF"
			},
			{
				title: "Страница „Прием“ на официалния сайт",
				note: "Актуалните срокове и указания се качват там преди всяко класиране.",
				href: "http://www.eg-plovdiv.com/bg/students/students-admissions.php",
				meta: "Сайт"
			}
		]
	},
	{
		id: "uchebna",
		title: "Учебна документация",
		items: [
			{
				title: "Училищен учебен план за 2024/2025 г.",
				note: "Профил „Чужди езици“ — английски, немски и предмет по избор. Планът е за посочената година.",
				href: "http://www.eg-plovdiv.com/upload/88339602-UUP-2024-2025-E-11-.pdf",
				meta: "PDF"
			},
			{
				title: "Държавни зрелостни изпити",
				note: "Информация за ДЗИ на официалния сайт.",
				href: "http://www.eg-plovdiv.com/bg/about/dzi.php",
				meta: "Сайт"
			},
			{
				title: "Езикови дипломи",
				note: "Сертификати и дипломи по чужд език.",
				href: "http://www.eg-plovdiv.com/bg/about/language-certificates.php",
				meta: "Сайт"
			},
			{
				title: "Ваканции и неучебни дни",
				note: "Графикът се обновява за всяка учебна година.",
				href: "http://www.eg-plovdiv.com/bg/students/students-vacations.php",
				meta: "Сайт"
			},
			{
				title: "Стипендии",
				note: "Условия и документи за стипендии.",
				href: "http://www.eg-plovdiv.com/bg/students/students-scholarships.php",
				meta: "Сайт"
			}
		]
	},
	{
		id: "evropa",
		title: "Еразъм+ и STEM",
		items: [
			{
				title: "Сертификат за акредитация по „Еразъм+“",
				note: "Валидност: 1 януари 2024 – 31 декември 2027 г.",
				href: "http://www.eg-plovdiv.com/upload/87238231-ERAZIeM-SERTIFIKAT-AKREDITACIIa-01.01.2024-31.12.2027.pdf",
				meta: "PDF"
			},
			{
				title: "Проекти на училището",
				note: "Хронология на мобилностите и обученията.",
				href: "http://www.eg-plovdiv.com/bg/about/projects.php",
				meta: "Сайт"
			},
			{
				title: "Проект BG-RRP-1.015 „Училищна STEM среда“",
				note: "Описание, финансиране и срок на проекта.",
				href: "http://www.eg-plovdiv.com/upload/89115060-1.pdf",
				meta: "PDF"
			}
		]
	}
];
var albums = [
	{
		id: "dvor",
		category: "Училищен живот",
		title: "Сградата на булеварда",
		place: "бул. „България“ 123",
		year: "от 1976",
		text: "Гимназията и общежитието образуват комплекса в район Северен."
	},
	{
		id: "delta",
		category: "Училищен живот",
		title: "Вестник „Делта Те“",
		place: "училищна редакция",
		year: "традиция",
		text: "Ученическият вестник е част от публичния живот на гимназията."
	},
	{
		id: "parlament",
		category: "Училищен живот",
		title: "Ученически парламент",
		place: "ЕГ „Пловдив“",
		year: "всяка година",
		text: "Парламентът има дейност, членове и устав, публикувани на официалния сайт."
	},
	{
		id: "austria-al",
		category: "Еразъм+",
		title: "Австрия",
		place: "Линц · Перг · Виена",
		year: "2026",
		text: "Ученическа мобилност с часове в партньорско училище."
	},
	{
		id: "florence-al",
		category: "Еразъм+",
		title: "Флоренция",
		place: "Италия",
		year: "2024–2026",
		text: "Обучения за учители по проекти и по гражданско образование."
	},
	{
		id: "border-al",
		category: "Еразъм+",
		title: "Двата бряга",
		place: "Zgorzelec / Görlitz",
		year: "2026",
		text: "Мобилност на границата между Полша и Германия."
	},
	{
		id: "split-al",
		category: "Еразъм+",
		title: "Сплит",
		place: "Хърватия",
		year: "CLIL",
		text: "Физическо възпитание, преподавано заедно с чуждия език."
	},
	{
		id: "stem-al",
		category: "STEM",
		title: "Училищна STEM среда",
		place: "ЕГ „Пловдив“",
		year: "2024–2026",
		text: "Център и високотехнологични стаи по проект BG-RRP-1.015."
	},
	{
		id: "berlin-al",
		category: "STEM",
		title: "Лабораторията в урока",
		place: "Берлин",
		year: "2024",
		text: "Курс за ИКТ инструменти, които учителите пренасят в часовете."
	},
	{
		id: "patron",
		category: "Празници",
		title: "Патронен празник",
		place: "май",
		year: "от 1960",
		text: "Първият патронен празник е на 11 май 1960 г. Майските тържества остават традиция."
	},
	{
		id: "ball",
		category: "Празници",
		title: "Изпращане на зрелостниците",
		place: "аула",
		year: "от 1967",
		text: "Ритуалът започва през 1967 г.: абитуриентите се прощават с училището, знамето и учителите."
	},
	{
		id: "open",
		category: "Празници",
		title: "Първи учебен ден",
		place: "дворът",
		year: "2026",
		text: "Откриване на учебната 2026/2027 година на 15 септември."
	},
	{
		id: "sport",
		category: "Спорт",
		title: "Първата спартакиада",
		place: "двор и зала",
		year: "1958",
		text: "Още през октомври 1958 г. има крос, атлетика и баскетбол. Секциите са част от първата година."
	},
	{
		id: "clil-sport",
		category: "Спорт",
		title: "Спорт и език",
		place: "часовете по ФВС",
		year: "CLIL",
		text: "След обучението в Сплит учителите по физическо възпитание носят CLIL практики в училище."
	}
];
var albumCategories = [
	"Всички",
	"Училищен живот",
	"Еразъм+",
	"STEM",
	"Празници",
	"Спорт"
];
var newsCategories = [
	"Всички",
	"Прием",
	"Еразъм+",
	"STEM",
	"Училищен живот"
];
var admissionSteps = [
	{
		n: "01",
		title: "НВО след VII клас",
		text: "Кандидатите полагат националните изпити по български език и литература и по математика. Документите за изпитите се подават по общия ред, не директно в гимназията."
	},
	{
		n: "02",
		title: "Балообразуване",
		text: "По правилника на училището балът е сбор от удвоената оценка от НВО по български език и литература, удвоената оценка от НВО по математика и оценките по двата предмета от свидетелството за основно образование."
	},
	{
		n: "03",
		title: "Класиране",
		text: "Приемът е по утвърден държавен план-прием за профил „Чужди езици“ — с английски или с немски като първи профилиращ език. Класирането се обявява от РУО – Пловдив."
	},
	{
		n: "04",
		title: "Записване",
		text: "Дните и часовете за записване се публикуват преди всяко класиране. За 2026/2027 г. училището посочи 22 и 23 юли 2026 г. Освободени места след това се попълват без квоти за момчета и момичета."
	}
];
var contactTopics = [
	"Прием",
	"Документи и удостоверения",
	"Еразъм+",
	"STEM",
	"Общежитие",
	"Друго"
];
var styles_default = "/assets/styles-CnfREd-s.css";
var Route$9 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: `${school.name} · ${school.knownAs}` },
			{
				name: "description",
				content: "Официален сайт на Езикова гимназия „Пловдив“ — профили по английски и немски език, прием, новини, Еразъм+ и STEM."
			},
			{
				name: "theme-color",
				content: "#14243e"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "bg",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$8 = () => import("./routes-pCSLbzc1.mjs");
var Route$8 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./dokumenti-DPcpf0Pg.mjs");
var Route$7 = createFileRoute("/dokumenti")({
	head: () => ({ meta: [{ title: `Документи · ${school.shortName}` }, {
		name: "description",
		content: "Правилници, списъци за прием, учебен план, Еразъм+ и STEM документи на ЕГ „Пловдив“."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./erasmus-C9oTa7lp.mjs");
var Route$6 = createFileRoute("/erasmus")({
	head: () => ({ meta: [{ title: `Еразъм+ · ${school.shortName}` }, {
		name: "description",
		content: "Акредитация по програма „Еразъм+“ на Езикова гимназия „Пловдив“ за 2024–2027 г. и проведени мобилности."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./galeria-DvCvUJWu.mjs");
var Route$5 = createFileRoute("/galeria")({
	head: () => ({ meta: [{ title: `Галерия · ${school.shortName}` }, {
		name: "description",
		content: "Тематични албуми на Езикова гимназия „Пловдив“ и връзка към фотоархива."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./kontakti-CeFbbQOj.mjs");
var Route$4 = createFileRoute("/kontakti")({
	head: () => ({ meta: [{ title: `Контакти · ${school.shortName}` }, {
		name: "description",
		content: "Адрес, телефони и имейл на Езикова гимназия „Пловдив“, бул. „България“ 123."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
object({
	name: string().trim().min(2, "Въведете име и фамилия."),
	email: string().trim().email("Въведете валиден имейл."),
	topic: string().min(1, "Изберете тема."),
	message: string().trim().min(10, "Напишете поне едно изречение.")
});
var $$splitComponentImporter$3 = () => import("./novini-AKm3kdHA.mjs");
var Route$3 = createFileRoute("/novini")({
	head: () => ({ meta: [{ title: `Новини и събития · ${school.shortName}` }, {
		name: "description",
		content: "Новини, съобщения и събития на Езикова гимназия „Пловдив“."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./priem-z6YY9mUC.mjs");
var Route$2 = createFileRoute("/priem")({
	head: () => ({ meta: [{ title: `Прием · ${school.shortName}` }, {
		name: "description",
		content: "Прием в VIII клас в Езикова гимназия „Пловдив“: профили по английски и немски, бал и стъпки."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./stem-0FHsrq7v.mjs");
var Route$1 = createFileRoute("/stem")({
	head: () => ({ meta: [{ title: `STEM · ${school.shortName}` }, {
		name: "description",
		content: "Проект BG-RRP-1.015 „Училищна STEM среда“ на Езикова гимназия „Пловдив“."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./za-nas-DkuAJKvb.mjs");
var Route = createFileRoute("/za-nas")({
	head: () => ({ meta: [{ title: `За нас · ${school.shortName}` }, {
		name: "description",
		content: "Профил, история и езикова подготовка на Езикова гимназия „Пловдив“ — английски и немски език от 1958 г."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$8.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$9
	}),
	DokumentiRoute: Route$7.update({
		id: "/dokumenti",
		path: "/dokumenti",
		getParentRoute: () => Route$9
	}),
	ErasmusRoute: Route$6.update({
		id: "/erasmus",
		path: "/erasmus",
		getParentRoute: () => Route$9
	}),
	GaleriaRoute: Route$5.update({
		id: "/galeria",
		path: "/galeria",
		getParentRoute: () => Route$9
	}),
	KontaktiRoute: Route$4.update({
		id: "/kontakti",
		path: "/kontakti",
		getParentRoute: () => Route$9
	}),
	NoviniRoute: Route$3.update({
		id: "/novini",
		path: "/novini",
		getParentRoute: () => Route$9
	}),
	PriemRoute: Route$2.update({
		id: "/priem",
		path: "/priem",
		getParentRoute: () => Route$9
	}),
	StemRoute: Route$1.update({
		id: "/stem",
		path: "/stem",
		getParentRoute: () => Route$9
	}),
	ZaNasRoute: Route.update({
		id: "/za-nas",
		path: "/za-nas",
		getParentRoute: () => Route$9
	})
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { stemFacts as _, contactTopics as a, highlights as c, news as d, newsCategories as f, school as g, quickLinks as h, albums as i, languages as l, phones as m, admissionSteps as n, documents as o, notices as p, albumCategories as r, erasmusMobilities as s, router_exports as t, nav as u, thirdSubjects as v, timeline as y };
