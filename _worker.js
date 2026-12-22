// src/utils/rssParser.ts
var e = "https://anchor.fm/s/10511e0a8/podcast/rss", t = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: "\"",
	apos: "'",
	nbsp: " ",
	ndash: "–",
	mdash: "—",
	hellip: "…",
	laquo: "«",
	raquo: "»",
	ldquo: "“",
	rdquo: "”",
	lsquo: "‘",
	rsquo: "’"
};
function n(e) {
	return e.replace(/&#x([0-9a-fA-F]+);/g, (e, t) => {
		let n = Number.parseInt(t, 16);
		return Number.isFinite(n) ? String.fromCodePoint(n) : "";
	}).replace(/&#(\d+);/g, (e, t) => {
		let n = Number.parseInt(t, 10);
		return Number.isFinite(n) ? String.fromCodePoint(n) : "";
	}).replace(/&([a-zA-Z]+);/g, (e, n) => {
		let r = n.toLowerCase();
		return r in t ? t[r] : e;
	});
}
function r(e) {
	if (!e) return "";
	let t = n(e.trim());
	try {
		let e = new URL(t);
		return e.protocol === "https:" || e.protocol === "http:" ? e.toString() : "";
	} catch {
		return "";
	}
}
function i(e) {
	return e ? n(n(e).replace(/<\s*(script|style)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "").replace(/<\s*br\s*\/?>/gi, "\n").replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi, "\n\n").replace(/<[^>]*>/g, "")).replace(/\r\n/g, "\n").split(/\n{2,}/).map((e) => e.replace(/\s+/g, " ").trim()).filter((e) => e.length > 0) : [];
}
function a(e) {
	if (!e) return 0;
	let t = e.trim();
	if (/^\d+$/.test(t)) return Number.parseInt(t, 10);
	let n = t.split(":").map((e) => Number.parseInt(e, 10));
	return n.some((e) => Number.isNaN(e) || e < 0) ? 0 : n.length === 3 ? n[0] * 3600 + n[1] * 60 + n[2] : n.length === 2 ? n[0] * 60 + n[1] : 0;
}
function o(e) {
	return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function s(e) {
	switch (o(e)) {
		case "pelicula":
		case "peliculas":
		case "cine":
		case "film":
		case "movie":
		case "movies": return "Películas";
		case "serie":
		case "series": return "Series";
		case "documental":
		case "documentales": return "Documentales";
		case "historia":
		case "historias": return "Historia";
		case "biografia":
		case "biografias":
		case "bio": return "Biografías";
		case "espiritualidad":
		case "espiritualidades":
		case "espiritual": return "Espiritualidad";
		case "estudio":
		case "estudios":
		case "curso":
		case "cursos":
		case "clase":
		case "clases":
		case "aprendizaje": return "Estudio";
		case "libro":
		case "libros": return "Libros";
		default: return null;
	}
}
function c(e) {
	let t = e.trim();
	if (!t) return {
		category: null,
		cleanTitle: ""
	};
	let n = t.match(/^\s*\[([^\]]{3,20})\]\s*(?:[-–—:|]\s*)?(.+)$/u);
	if (n) {
		let e = s(n[1]), t = n[2].trim();
		if (e && t) return {
			category: e,
			cleanTitle: t
		};
	}
	let r = t.match(/^\s*([\p{L}]{3,20})\s*[-–—|:]\s*(.+)$/u);
	if (r) {
		let e = s(r[1]), t = r[2].trim();
		if (e && t) return {
			category: e,
			cleanTitle: t
		};
	}
	return {
		category: null,
		cleanTitle: t
	};
}
function l(e) {
	let t = null, n = [];
	for (let r of e) {
		let e = r;
		e = e.replace(/Categor[ií]a\s*:\s*([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/giu, (e, n) => {
			let r = s(n);
			return r ? (t ||= r, " ") : e;
		}), e = e.replace(/(^|\s)#([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/gu, (e, n, r) => {
			let i = s(r);
			return i ? (t ||= i, n) : e;
		});
		let i = e.replace(/\s{2,}/g, " ").trim();
		i && n.push(i);
	}
	return {
		category: t,
		cleanParagraphs: n
	};
}
function u(e) {
	let t, n = [];
	for (let r of e) {
		let e = r;
		e = e.replace(/(^|\|\s*)Saga\s*:\s*([^\n\r|]{2,80}?)(?=$|\s*\||\n|\r)/giu, (e, n, r) => {
			let i = r.trim().replace(/[.,;:]+$/, "").trim();
			return i.length >= 2 ? (t ||= i, n.includes("|") ? " " : "") : e;
		}), e = e.replace(/(^|\s)#saga:([^\s.,;!?()[\]|]{2,80})/giu, (e, n, r) => {
			let i = r.replace(/_/g, " ").replace(/\s{2,}/g, " ").trim();
			return i.length >= 2 ? (t ||= i, n) : e;
		});
		let i = e.replace(/\s*\|\s*$/g, "").replace(/^\s*\|\s*/g, "").replace(/\s{2,}/g, " ").trim();
		i && n.push(i);
	}
	return {
		sagaTitle: t,
		cleanedParagraphs: n
	};
}
function d(e, t) {
	let n = c(e).category;
	if (n) return n;
	let r = l([t]).category;
	if (r) return r;
	let i = (e) => ` ${o(e)} `, a = i(e), s = i(`${e} ${t}`), u = [
		"avengers",
		"doomsday",
		"battleworld",
		"star wars",
		"skywalker",
		"anakin",
		"darth vader",
		"conclave",
		"codigo da vinci",
		"pelicula",
		"cine",
		"marvel",
		"batman",
		"spider-man",
		"inception",
		"interstellar",
		"matrix",
		"el padrino",
		"tarantino",
		"nolan",
		"scorsese",
		"oscar"
	], d = [
		"serie",
		"temporada",
		"netflix",
		"hbo",
		"breaking bad",
		"game of thrones",
		"juego de tronos",
		"stranger things",
		"the last of us",
		"black mirror",
		"succession",
		"peaky blinders",
		"anime"
	], f = [
		"padre rico",
		"kiyosaki",
		"toque de midas",
		"ventaja del ganador",
		"genio financiero",
		"emprend",
		"ventas",
		"negocio",
		"marketing",
		"libro",
		"novela",
		"conciencia",
		"filosofia",
		"habitos",
		"estoicismo",
		"finanzas",
		"riqueza",
		"dinero",
		"activos",
		"liderazgo",
		"productividad"
	], p = [
		"putin",
		"trump",
		"machado",
		"maria corina",
		"maquiavelo",
		"biografia",
		"vida de",
		"retrato de",
		"elon musk",
		"steve jobs",
		"zuckerberg",
		"einstein",
		"tesla",
		"napoleon",
		"bolivar",
		"cleopatra"
	], m = [
		"redes sociales",
		"dilema de las redes",
		"cambridge analytica",
		"documental",
		"cartel de los soles",
		"narcotrafico",
		"abusos sexuales",
		"corrupcion",
		"operacion guacamaya",
		"viaje del cosmos",
		"cosmos",
		"despues de la muerte",
		"stack overflow",
		"glosario tecnologico",
		"prompt",
		"inteligencia artificial",
		" ia ",
		" ia:",
		"para ia",
		"uso de ia",
		"ciberseguridad",
		"algoritm"
	], h = [
		"neolitico",
		"sedentarismo",
		"historia",
		"brexit",
		"caudillismo",
		"crimenes de guerra",
		"guerra",
		"imperio",
		"revolucion",
		"siglo",
		"civilizacion",
		"lucifer en el cristianismo",
		"edad media",
		"antigua roma"
	], g = [
		"espiritualidad",
		"espiritual",
		"meditacion",
		"mindfulness",
		"despertar espiritual",
		"conciencia plena",
		"budismo",
		"zen",
		"kabbalah",
		"cabala",
		"biblia",
		"evangelio",
		"oracion",
		"estoicismo",
		"chakras",
		"karma",
		"dharma",
		"iluminacion espiritual",
		"teologia",
		"sagrado",
		"eckhart tolle",
		"deepak chopra",
		"el poder del ahora",
		"un curso de milagros"
	], _ = [
		"estudio",
		"tecnicas de estudio",
		"aprender ",
		"aprende ",
		"curso de",
		"clase de",
		"matematicas",
		"algebra",
		"calculo",
		"geometria",
		"estadistica",
		"programacion",
		"python",
		"javascript",
		"typescript",
		"excel",
		"ingles",
		"idiomas",
		"gramatica",
		"contabilidad",
		"oratoria",
		"lectura rapida",
		"mnemotecnia"
	];
	return u.some((e) => a.includes(e)) ? "Películas" : d.some((e) => a.includes(e)) ? "Series" : g.some((e) => a.includes(e)) ? "Espiritualidad" : _.some((e) => a.includes(e)) ? "Estudio" : f.some((e) => a.includes(e)) ? "Libros" : p.some((e) => a.includes(e)) ? "Biografías" : m.some((e) => a.includes(e)) ? "Documentales" : h.some((e) => a.includes(e)) ? "Historia" : u.some((e) => s.includes(e)) ? "Películas" : d.some((e) => s.includes(e)) ? "Series" : g.some((e) => s.includes(e)) ? "Espiritualidad" : _.some((e) => s.includes(e)) ? "Estudio" : f.some((e) => s.includes(e)) ? "Libros" : p.some((e) => s.includes(e)) ? "Biografías" : m.some((e) => s.includes(e)) ? "Documentales" : h.some((e) => s.includes(e)) ? "Historia" : "Libros";
}
function f(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${n}>`, "i"), i = e.match(r);
	return i ? function(e) {
		let t = e.trim(), n = t.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
		return n ? n[1] : t;
	}(i[1]).trim() : "";
}
function p(e, t, n) {
	let r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = RegExp(`<${r}[^>]*\\b${i}=["']([^"']+)["'][^>]*\\/?>`, "i"), o = e.match(a);
	return o ? o[1].trim() : "";
}
function m(t, o = e) {
	let s = t.match(/<channel>([\s\S]*?)<\/channel>/i), m = s ? s[1] : t, h = m.search(/<item[\s>]/i), g = h >= 0 ? m.slice(0, h) : m, _ = n(f(g, "title") || "EnResumido"), v = i(f(g, "description") || f(g, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", y = r(p(g, "itunes:image", "href")) || r(f(g, "url")), b = {
		title: _,
		description: v,
		author: n(f(g, "itunes:author") || f(g, "author") || "EnResumido"),
		language: f(g, "language") || "es",
		link: r(f(g, "link")),
		imageUrl: y,
		feedUrl: o,
		lastUpdated: f(g, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, x = [...m.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], S = x.length, C = [];
	return x.forEach((e, t) => {
		let o = e[1], s = n(f(o, "title")), m = r(p(o, "enclosure", "url"));
		if (!s || !m) return;
		let h = p(o, "enclosure", "type") || "audio/mp4", g = Number.parseInt(p(o, "enclosure", "length") || "0", 10), _ = i(f(o, "description") || f(o, "itunes:summary")), { category: v, cleanTitle: x } = c(s), { category: w, cleanParagraphs: T } = l(_), { sagaTitle: E, cleanedParagraphs: D } = u(T), O = D.join(" "), k = v ?? w ?? d(x, O), A = n(f(o, "guid")) || `ep-${t + 1}`, j = f(o, "pubDate"), M = j ? Date.parse(j) : NaN, N = Number.isNaN(M) ? 0 : M, ee = a(f(o, "itunes:duration")), te = r(p(o, "itunes:image", "href")) || y, ne = r(f(o, "link")), re = n(f(o, "dc:creator") || b.author || "EnResumido");
		C.push({
			id: A,
			editionNumber: S - t,
			title: x,
			summary: O,
			paragraphs: D.length > 0 ? D : [O || "Resumen en audio de EnResumido."],
			audioUrl: m,
			audioType: h,
			audioBytes: Number.isFinite(g) ? g : 0,
			imageUrl: te,
			episodeUrl: ne,
			pubDate: j,
			pubTimestamp: N,
			durationSeconds: ee,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(ee),
			author: re,
			category: k,
			...E ? { sagaTitle: E } : {}
		});
	}), {
		channel: b,
		episodes: C,
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
function h(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\s+/g, " ").trim();
	return t.length < 2 ? null : t.slice(0, 180);
}
var g = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/)\S+/gi, _ = /\b(hijueputa|hpta|malparid[oa]s?|gonorrea|pirobo|carechimba|marica|maric[oó]n|put[oa]s?|pendej[oa]s?|cabr[oó]n(?:es)?|verga|chinga(?:r|da|do)?|coño|joder|mierda|est[uú]pid[oa]s?|idiota|imb[eé]cil|zorra|fuck(?:ing|er)?|bitch|asshole|motherfucker|shit)\b/gi;
function v(e) {
	let t = h(e);
	if (!t) return null;
	let n = t.replace(g, "[enlace bloqueado]").trim();
	return n === "[enlace bloqueado]" || n.length < 2 ? null : n.replace(_, "***").slice(0, 180);
}
var y = [
	"🔥",
	"🤯",
	"🧠",
	"❤️",
	"😂",
	"👏"
], b = /^[A-Z2-9]{6,12}$/;
new Set(y);
function x(e) {
	if (!e) return null;
	let t = e.trim().toUpperCase();
	return b.test(t) ? t : null;
}
// src/utils/safety.ts
var S = "v1.0-2026", C = 2592e6, w = 5184e6, T = 24e4, E = [
	{
		id: "profanity",
		label: "Groserías o insultos",
		description: "Lenguaje ofensivo, vulgar o faltas de respeto.",
		highPriority: !1
	},
	{
		id: "harassment",
		label: "Acoso o mala actitud",
		description: "Hostigamiento, burlas, intimidación o conducta tóxica.",
		highPriority: !0
	},
	{
		id: "sexual",
		label: "Contenido sexual / inapropiado",
		description: "Comentarios sexuales explícitos o conducta no permitida.",
		highPriority: !0
	},
	{
		id: "spam",
		label: "Spam o ruido molesto",
		description: "Interrupciones constantes, publicidad o ruido intencional.",
		highPriority: !1
	},
	{
		id: "underage",
		label: "Sospecha de menor de 18 años",
		description: "Esta persona parece ser menor de edad en una sala +18.",
		highPriority: !0
	},
	{
		id: "other",
		label: "Otro motivo",
		description: "Cualquier otra conducta que afecte la convivencia.",
		highPriority: !1
	}
], D = new Set(E.map((e) => e.id));
function O(e, t, n, r = /* @__PURE__ */ new Date()) {
	if (!Number.isInteger(e) || !Number.isInteger(t) || !Number.isInteger(n)) return null;
	let i = r.getUTCFullYear();
	if (e < 1900 || e > i || t < 1 || t > 12 || n < 1 || n > 31) return null;
	let a = new Date(Date.UTC(e, t - 1, n));
	if (a.getUTCFullYear() !== e || a.getUTCMonth() !== t - 1 || a.getUTCDate() !== n || a.getTime() > r.getTime()) return null;
	let o = i - e, s = r.getUTCMonth() + 1, c = r.getUTCDate();
	return (s < t || s === t && c < n) && --o, o >= 0 && o <= 130 ? o : null;
}
function k(e) {
	let t = Math.max(0, Math.floor(e.prevStrikeCount || 0));
	if (e.uniqueReportersInWindow < 10) return {
		triggered: !1,
		strikeCount: t,
		permanent: !1,
		voiceBannedUntil: null,
		durationLabel: null
	};
	let n = t + 1;
	return n === 1 ? {
		triggered: !0,
		strikeCount: 1,
		permanent: !1,
		voiceBannedUntil: e.nowMs + C,
		durationLabel: "30 días"
	} : n === 2 ? {
		triggered: !0,
		strikeCount: 2,
		permanent: !1,
		voiceBannedUntil: e.nowMs + w,
		durationLabel: "60 días"
	} : {
		triggered: !0,
		strikeCount: n,
		permanent: !0,
		voiceBannedUntil: null,
		durationLabel: "permanente"
	};
}
function A(e, t = Date.now()) {
	return e ? !!(e.permanent || typeof e.voiceBannedUntil == "number" && e.voiceBannedUntil > t) : !1;
}
function j(e, t = Date.now()) {
	if (!e) return "";
	if (e.permanent) return "permanente";
	if (typeof e.voiceBannedUntil != "number" || e.voiceBannedUntil <= t) return "";
	let n = e.voiceBannedUntil - t, r = Math.ceil(n / 864e5);
	return r <= 1 ? "menos de 1 día" : `${r} días`;
}
// src/utils/loyalty.ts
var M = 255, N = /^[\p{L}\p{N}._\- ]{3,24}$/u, ee = /^\d{4}$/, te = [
	{
		stars: 0,
		min: 0,
		nextAt: 1,
		levelName: "Nuevo oyente"
	},
	{
		stars: 1,
		min: 1,
		nextAt: 3,
		levelName: "Lector Curioso"
	},
	{
		stars: 2,
		min: 3,
		nextAt: 6,
		levelName: "Oyente Constante"
	},
	{
		stars: 3,
		min: 6,
		nextAt: 10,
		levelName: "Lector Frecuente"
	},
	{
		stars: 4,
		min: 10,
		nextAt: 15,
		levelName: "Erudito del Audio"
	},
	{
		stars: 5,
		min: 15,
		nextAt: null,
		levelName: "Maestro EnResumido"
	}
];
function ne(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = te[0];
	for (let e of te) t >= e.min && (n = e);
	if (n.nextAt === null) return {
		points: t,
		stars: n.stars,
		maxStars: 5,
		levelName: n.levelName,
		nextStarAt: null,
		progressPercent: 100
	};
	let r = Math.max(1, n.nextAt - n.min), i = Math.max(0, Math.min(100, Math.round((t - n.min) / r * 100)));
	return {
		points: t,
		stars: n.stars,
		maxStars: 5,
		levelName: n.levelName,
		nextStarAt: n.nextAt,
		progressPercent: i
	};
}
function re(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function ie(e) {
	let t = re(e);
	return N.test(t);
}
function ae(e) {
	let t = re(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = re(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function oe(e) {
	return `u.${ae(e)}@enresumido.app`;
}
function se(e) {
	return typeof e == "string" && ee.test(e);
}
function P(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function ce(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function le(e) {
	if (!e) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e.split(",")) {
		let e = n.trim();
		if (e) {
			if (e.includes("-")) {
				let [n, r] = e.split("-"), i = Number.parseInt(n, 10), a = Number.parseInt(r, 10);
				if (Number.isInteger(i) && Number.isInteger(a) && i > 0 && a >= i) {
					let e = Math.min(a, i + 5e3);
					for (let n = i; n <= e; n += 1) t.add(n);
				}
			} else {
				let n = Number.parseInt(e, 10);
				Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
			}
		}
	}
	return [...t].sort((e, t) => e - t);
}
function ue(e, t, n) {
	return `v1|L:${ce(e)}|S:${ce(t)}|D:${ce(n)}`;
}
function de(e) {
	let t = P(e.listened), n = P(e.saved), r = P(e.downloaded), i = ue(t, n, r);
	for (; i.length > M;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = ue(t, n, r);
	}
	return i.slice(0, M);
}
function et(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = le(t.slice(2)) : t.startsWith("S:") ? r = le(t.slice(2)) : t.startsWith("D:") && (i = le(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function tt(e, t) {
	return P([...e, ...t]);
}
// server/authCrypto.ts
var nt = new TextEncoder(), rt = new TextDecoder(), it = 1e5, at = 4, ot = 18, st = "enresumido_session", ct = `__Host-${st}`, lt = 2592e3;
function ut(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function dt(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function en(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function tn(e, t) {
	let n = await crypto.subtle.importKey("raw", nt.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: it,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function nn(e) {
	let t = new Uint8Array(at);
	crypto.getRandomValues(t);
	let n = await tn(e, t);
	return `v1:${ut(t)}:${ut(n)}`;
}
async function rn(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = dt(n[1]), r = dt(n[2]);
		return t.length !== at || r.length !== ot ? !1 : en(await tn(e, t), r);
	} catch {
		return !1;
	}
}
function an(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function on(e) {
	return crypto.subtle.importKey("raw", nt.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function sn(e, t) {
	let n = ut(nt.encode(JSON.stringify(e))), r = await on(t), i = await crypto.subtle.sign("HMAC", r, nt.encode(n));
	return `${n}.${ut(new Uint8Array(i))}`;
}
async function cn(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await on(t);
		if (!en(dt(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, nt.encode(e))))) return null;
		let a = JSON.parse(rt.decode(dt(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function ln(e, t) {
	let n = e.split(";");
	for (let e of n) {
		let n = e.indexOf("=");
		if (!(n <= 0) && e.slice(0, n).trim() === t) {
			let t = e.slice(n + 1).trim();
			try {
				return decodeURIComponent(t);
			} catch {
				return t;
			}
		}
	}
	return null;
}
function un(e, t) {
	return e ? t ? ln(e, t) : ln(e, "__Host-enresumido_session") ?? ln(e, "enresumido_session") : null;
}
function dn(e, t) {
	let n = [
		`${t ? ct : st}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${lt}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function er(e) {
	let t = [`${st}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${ct}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var tr = "https://api.loyverse.com/v1.0", nr = 1e4, rr = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, F = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function ir(e) {
	let t = e?.trim();
	if (!t) throw new F(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function ar(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function or(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new F(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !rr.test(n)) throw new F(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = ar(e.id, 128), a = ar(e.phone_number, 32), o = ar(e.note, 255), s = ar(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function sr(e) {
	return e === 401 || e === 403 ? new F(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new F(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new F(400, "Los datos enviados no son válidos.") : new F(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function cr(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(nr)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new F(504, "Tiempo de espera agotado al conectar con el servidor.") : new F(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function lr(e, t, n = fetch) {
	let r = ir(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !rr.test(i)) throw new F(400, "El correo electrónico no tiene un formato válido.");
	let a = await cr(n, `${tr}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw sr(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function ur(e, t, n = fetch) {
	let r = ir(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new F(400, "Identificador de cliente inválido.");
	let a = await cr(n, `${tr}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw sr(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function dr(e, t, n = fetch) {
	let r = ir(e), i = or(t), a = await cr(n, `${tr}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw sr(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new F(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
var ei = new Set([
	{
		id: "fire",
		emoji: "🔥",
		label: "Brutal"
	},
	{
		id: "mindblown",
		emoji: "🤯",
		label: "Qué giro"
	},
	{
		id: "insight",
		emoji: "🧠",
		label: "Gran dato"
	},
	{
		id: "loved",
		emoji: "❤️",
		label: "Me encantó"
	}
].map((e) => e.id));
function ti(e) {
	return typeof e == "string" && ei.has(e);
}
var ni = /* @__PURE__ */ new Set(["miguel", "enresumido"]);
function I(e) {
	return e ? ni.has(e.trim().toLowerCase()) : !1;
}
var ri = [
	{
		question: "¿Qué película, serie o libro te voló la cabeza y merece un audio resumen ya?",
		subtitle: "Comparte el título y por qué te dejó pensando. La comunidad toma nota."
	},
	{
		question: "¿Cuál ha sido el giro final más inesperado que escuchaste en EnResumido?",
		subtitle: "Cuéntanos sin spoilers grandes qué resumen te dejó con la boca abierta."
	},
	{
		question: "Si solo pudieras recomendar UN audio de la biblioteca a un amigo hoy, ¿cuál sería?",
		subtitle: "Arma tu recomendación en una o dos líneas para los nuevos oyentes."
	},
	{
		question: "¿En qué momento del día sueles escuchar tus resúmenes: tráfico, gimnasio o antes de dormir?",
		subtitle: "Queremos conocer el ritual de escucha de la comunidad."
	},
	{
		question: "¿Qué villano de película o serie crees que en realidad tenía parte de razón?",
		subtitle: "Debate abierto y respetuoso. Defiende tu postura."
	},
	{
		question: "¿Prefieres resúmenes de historias reales (historia/documentales) o de ficción (películas/series)?",
		subtitle: "Dinos qué vibra quieres escuchar más en los próximos estrenos."
	},
	{
		question: "¿Qué enseñanza de un libro o biografía te ayudó de verdad en tu vida diaria?",
		subtitle: "Un buen dato compartido puede cambiarle la semana a otro oyente."
	},
	{
		question: "¿Cuál es esa historia infravalorada que casi nadie conoce pero tú recomiendas a ciegas?",
		subtitle: "Buscamos joyas ocultas para descubrir juntos esta semana."
	}
];
function ii(e) {
	let t = new Date(e), n = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())), r = n.getUTCDay() || 7;
	n.setUTCDate(n.getUTCDate() + 4 - r);
	let i = new Date(Date.UTC(n.getUTCFullYear(), 0, 1)), a = Math.ceil(((n.getTime() - i.getTime()) / 864e5 + 1) / 7);
	return {
		year: n.getUTCFullYear(),
		week: a
	};
}
function ai(e = Date.now()) {
	let { year: t, week: n } = ii(e), r = String(n).padStart(2, "0"), i = ri[(t * 53 + n) % ri.length] ?? ri[0];
	return {
		topicId: `week-${t}-${r}`,
		question: i.question,
		subtitle: i.subtitle
	};
}
// src/utils/pixelAvatar.ts
function oi(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function si(e) {
	return typeof e == "string" && /^[A-Za-z0-9_-]{3,48}$/.test(e.trim());
}
function L(e) {
	return `px_${oi((e || "oyente").trim()).toString(36).padStart(7, "0")}`;
}
// server/socialStore.ts
function ci(e, t, n) {
	let r = t ? Math.max(0, Math.floor(t.strikeCount || 0)) : 0, i = !!t?.permanent, a = t?.voiceBannedUntil ?? null, o = t?.reason ?? "", s = A({
		permanent: i,
		voiceBannedUntil: a
	}, n);
	return e && !e.isAdult ? {
		ageVerified: !0,
		isAdult: !1,
		termsVersion: e.termsVersion,
		acceptedAt: e.acceptedAt,
		canUseVoice: !1,
		blockedReason: "underage",
		strikeCount: r,
		permanent: i,
		voiceBannedUntil: a,
		sanctionReason: o
	} : i ? {
		ageVerified: !!e,
		isAdult: !!e?.isAdult,
		termsVersion: e?.termsVersion ?? null,
		acceptedAt: e?.acceptedAt ?? null,
		canUseVoice: !1,
		blockedReason: "sanctioned-permanent",
		strikeCount: r,
		permanent: !0,
		voiceBannedUntil: null,
		sanctionReason: o
	} : s ? {
		ageVerified: !!e,
		isAdult: !!e?.isAdult,
		termsVersion: e?.termsVersion ?? null,
		acceptedAt: e?.acceptedAt ?? null,
		canUseVoice: !1,
		blockedReason: "sanctioned-temp",
		strikeCount: r,
		permanent: !1,
		voiceBannedUntil: a,
		sanctionReason: o
	} : e ? {
		ageVerified: !0,
		isAdult: !0,
		termsVersion: e.termsVersion,
		acceptedAt: e.acceptedAt,
		canUseVoice: !0,
		blockedReason: null,
		strikeCount: r,
		permanent: !1,
		voiceBannedUntil: null,
		sanctionReason: o
	} : {
		ageVerified: !1,
		isAdult: !1,
		termsVersion: null,
		acceptedAt: null,
		canUseVoice: !1,
		blockedReason: "needs-verification",
		strikeCount: r,
		permanent: !1,
		voiceBannedUntil: null,
		sanctionReason: o
	};
}
var li = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Espiritualidad",
	"Estudio",
	"Libros"
]);
function ui(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var di = 3, ea = 4.2, ta = 80, na = 8192, R = 36e4, ra = 18e5, ia = 216e5, aa = 2592e5;
function oa(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 8 || t.length > 80 ? null : /^[A-Za-z0-9_-]+$/.test(t) ? t : null;
}
function sa(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return si(t) ? t : null;
}
function ca(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length > 90 ? null : t;
}
function la(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 240 ? null : t;
}
function ua(e) {
	let t = new Date(e);
	return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`;
}
function da(e, t, n) {
	let r = ua(n), i = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
	if (!t || t === r) return {
		streakDays: Math.max(1, i),
		listenDay: r
	};
	let a = Date.parse(`${t}T00:00:00Z`), o = Date.parse(`${r}T00:00:00Z`), s = Math.round((o - a) / 864e5);
	return s === 1 ? {
		streakDays: i + 1,
		listenDay: r
	} : s < 0 ? {
		streakDays: Math.max(1, i),
		listenDay: t
	} : {
		streakDays: 1,
		listenDay: r
	};
}
function eo(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + di * ea) / (n + di) * 100) / 100
	};
}
function z(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function B(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 140) : "";
}
function to(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > na) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function no(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function ro(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length < 2 || t.length > 180 ? null : t;
}
function io(e) {
	if (typeof e != "number" || !Number.isFinite(e)) return null;
	let t = Math.floor(e);
	return t < 0 || t > 86400 ? null : t;
}
function ao(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) typeof n == "string" && li.has(n) && !t.includes(n) && t.push(n);
	return t;
}
function oo(e) {
	if (!e) return [];
	try {
		return ao(JSON.parse(e));
	} catch {
		return [];
	}
}
function so(e, t) {
	let n = ui(e).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(), r = ui(t).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
	if (r.length < 4 || n.length < 4) return !1;
	if (n.includes(r) || r.length >= 6 && r.includes(n)) return !0;
	let i = r.split(" ").filter((e) => e.length >= 4);
	if (i.length === 0) return !1;
	let a = new Set(n.split(" ")), o = 0;
	for (let e of i) a.has(e) && (o += 1);
	return i.length >= 2 && o === i.length;
}
function co(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!li.has(n)) return { error: "Selecciona una categoría válida." };
	let r = typeof e.note == "string" ? e.note.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim() : "";
	return r.length > 160 ? { error: "La nota opcional no puede superar los 160 caracteres." } : {
		title: t,
		category: n,
		note: r
	};
}
function V() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function lo(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(V(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${ta})`).run();
		} catch {}
	}
	async function n(t, n) {
		let [r, i] = await Promise.all([e.prepare("SELECT is_adult, terms_version, accepted_at FROM user_safety_consents WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null), e.prepare("SELECT strike_count, voice_banned_until, permanent, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null)]);
		return ci(r ? {
			isAdult: Number(r.is_adult) === 1,
			termsVersion: r.terms_version,
			acceptedAt: Number(r.accepted_at)
		} : null, i ? {
			strikeCount: Number(i.strike_count ?? 0),
			voiceBannedUntil: i.voice_banned_until === null ? null : Number(i.voice_banned_until),
			permanent: Number(i.permanent) === 1,
			reason: i.reason || ""
		} : null, n);
	}
	return {
		async getSocialSummary(t) {
			let r = Date.now() - R, [i, a, o, s, c, l, u, d, f, p, m, h, g] = await Promise.all([
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_likes GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_comments GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_recommendations GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings GROUP BY episode_id").all(),
				t ? e.prepare("SELECT episode_id FROM episode_likes WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id FROM episode_recommendations WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id, rating FROM episode_ratings WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(r).all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, avatar_seed FROM community_profiles LIMIT 500").all().catch(() => ({ results: [] })),
				e.prepare("SELECT episode_id, reaction, COUNT(*) AS cnt FROM episode_reactions GROUP BY episode_id, reaction").all().catch(() => ({ results: [] })),
				t ? e.prepare("SELECT episode_id, reaction FROM episode_reactions WHERE user_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT following_id FROM user_follows WHERE follower_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT favorite_user_id FROM user_favorites WHERE user_id = ? ORDER BY created_at DESC").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })
			]), _ = {};
			for (let e of i.results ?? []) e.episode_id && Number(e.cnt) > 0 && (_[e.episode_id] = Number(e.cnt));
			let v = {};
			for (let e of a.results ?? []) e.episode_id && Number(e.cnt) > 0 && (v[e.episode_id] = Number(e.cnt));
			let y = {};
			for (let e of o.results ?? []) e.episode_id && Number(e.cnt) > 0 && (y[e.episode_id] = Number(e.cnt));
			let b = {};
			for (let e of s.results ?? []) {
				let t = Number(e.cnt ?? 0);
				e.episode_id && t > 0 && (b[e.episode_id] = eo(Number(e.total ?? 0), t));
			}
			let x = [];
			for (let e of c.results ?? []) e.episode_id && x.push(e.episode_id);
			let S = [];
			for (let e of l.results ?? []) e.episode_id && S.push(e.episode_id);
			let C = {};
			for (let e of u.results ?? []) e.episode_id && Number(e.rating) >= 1 && Number(e.rating) <= 5 && (C[e.episode_id] = Number(e.rating));
			let w = {};
			for (let e of d.results ?? []) e.episode_id && Number(e.cnt) > 0 && (w[e.episode_id] = Number(e.cnt));
			let T = {};
			for (let e of f.results ?? []) e.user_id && e.avatar_seed && (T[e.user_id] = e.avatar_seed);
			let E = {};
			for (let e of p.results ?? []) if (e.episode_id && ti(e.reaction) && Number(e.cnt) > 0) {
				let t = E[e.episode_id] ?? {};
				t[e.reaction] = Number(e.cnt), E[e.episode_id] = t;
			}
			let D = {};
			for (let e of m.results ?? []) if (e.episode_id && ti(e.reaction)) {
				let t = D[e.episode_id] ?? [];
				t.includes(e.reaction) || t.push(e.reaction), D[e.episode_id] = t;
			}
			let O = [];
			for (let e of h.results ?? []) e.following_id && O.push(e.following_id);
			let k = [];
			for (let e of g.results ?? []) e.favorite_user_id && k.push(e.favorite_user_id);
			let A = [], j = [], M = null;
			if (t) {
				let [r, i, a] = await Promise.all([
					e.prepare("SELECT blocked_id FROM user_blocks WHERE blocker_id = ?").bind(t).all().catch(() => ({ results: [] })),
					e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ? UNION SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all().catch(() => ({ results: [] })),
					n(t, Date.now()).catch(() => null)
				]);
				A = (r.results ?? []).map((e) => e.blocked_id).filter(Boolean), j = (i.results ?? []).map((e) => e.other_id).filter(Boolean), M = a;
			}
			let N = await this.listRecentViralEpisodeIds(Date.now()).catch(() => []);
			return {
				likesByEpisode: _,
				commentsByEpisode: v,
				recommendationsByEpisode: y,
				ratingsByEpisode: b,
				likedEpisodeIds: x,
				recommendedEpisodeIds: S,
				myRatingsByEpisode: C,
				liveListenersByEpisode: w,
				avatarByUserId: T,
				registeredCount: (f.results ?? []).length,
				reactionsByEpisode: E,
				myReactionsByEpisode: D,
				followingIds: O,
				favoriteUserIds: k,
				blockedUserIds: A,
				hiddenUserIds: j,
				safety: M,
				viralEpisodeIds: N
			};
		},
		async toggleEpisodeLike(n, r, i, a) {
			let o = await e.prepare("SELECT 1 AS found FROM episode_likes WHERE episode_id = ? AND user_id = ? LIMIT 1").bind(n, r).first(), s;
			o ? (await e.prepare("DELETE FROM episode_likes WHERE episode_id = ? AND user_id = ?").bind(n, r).run(), s = !1) : (await e.prepare("INSERT OR IGNORE INTO episode_likes (episode_id, user_id, created_at) VALUES (?, ?, ?)").bind(n, r, Date.now()).run(), s = !0, i && await t({
				eventType: "like",
				episodeId: n,
				episodeTitle: a ?? "",
				userId: r,
				username: i
			}));
			let c = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_likes WHERE episode_id = ?").bind(n).first();
			return {
				episodeId: n,
				liked: s,
				count: Number(c?.cnt ?? 0)
			};
		},
		async toggleEpisodeRecommendation(n, r, i, a) {
			let o = await e.prepare("SELECT 1 AS found FROM episode_recommendations WHERE episode_id = ? AND user_id = ? LIMIT 1").bind(n, r).first(), s;
			o ? (await e.prepare("DELETE FROM episode_recommendations WHERE episode_id = ? AND user_id = ?").bind(n, r).run(), s = !1) : (await e.prepare("INSERT OR IGNORE INTO episode_recommendations (episode_id, user_id, created_at) VALUES (?, ?, ?)").bind(n, r, Date.now()).run(), s = !0, await t({
				eventType: "recommend",
				episodeId: n,
				episodeTitle: a,
				userId: r,
				username: i
			}));
			let c = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_recommendations WHERE episode_id = ?").bind(n).first();
			return {
				episodeId: n,
				recommended: s,
				count: Number(c?.cnt ?? 0)
			};
		},
		async rateEpisode(n, r, i, a, o) {
			let s = Date.now();
			await e.prepare("INSERT INTO episode_ratings (episode_id, user_id, rating, updated_at)\n           VALUES (?, ?, ?, ?)\n           ON CONFLICT(episode_id, user_id) DO UPDATE SET rating = excluded.rating, updated_at = excluded.updated_at").bind(n, r, a, s).run();
			let c = await e.prepare("SELECT SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings WHERE episode_id = ?").bind(n).first();
			return a >= 4 && await t({
				eventType: "rating",
				episodeId: n,
				episodeTitle: o,
				userId: r,
				username: i,
				rating: a
			}), {
				episodeId: n,
				rating: a,
				stats: eo(Number(c?.total ?? a), Number(c?.cnt ?? 1))
			};
		},
		async listRecentActivity(t = 20) {
			let n = Math.max(1, Math.min(40, Math.floor(t)));
			return ((await e.prepare("SELECT id, event_type, episode_id, episode_title, username, rating, created_at FROM social_activity ORDER BY created_at DESC LIMIT ?").bind(n).all()).results ?? []).map((e) => ({
				id: e.id,
				eventType: e.event_type,
				episodeId: e.episode_id,
				episodeTitle: e.episode_title,
				username: e.username,
				rating: e.rating === null || e.rating === void 0 ? null : Number(e.rating),
				createdAt: Number(e.created_at)
			}));
		},
		async getUserTasteProfile(t) {
			return (await e.prepare("SELECT profile_json FROM user_taste_profiles WHERE user_id = ? LIMIT 1").bind(t).first())?.profile_json ?? null;
		},
		async saveUserTasteProfile(t, n) {
			await e.prepare("INSERT INTO user_taste_profiles (user_id, profile_json, updated_at)\n           VALUES (?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET profile_json = excluded.profile_json, updated_at = excluded.updated_at").bind(t, n, Date.now()).run();
		},
		async listEpisodeComments(t, n = 80) {
			let r = Math.max(1, Math.min(120, Math.floor(n)));
			return ((await e.prepare("SELECT id, episode_id, user_id, username, body, parent_id, created_at FROM episode_comments WHERE episode_id = ? ORDER BY created_at DESC LIMIT ?").bind(t, r).all()).results ?? []).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				body: e.body,
				parentId: e.parent_id ?? null,
				createdAt: Number(e.created_at)
			}));
		},
		async addEpisodeComment({ episodeId: n, userId: r, username: i, body: a, episodeTitle: o, parentId: s = null }) {
			let c = null, l = null;
			if (s && typeof s == "string" && s.trim()) {
				let t = await e.prepare("SELECT id, user_id, parent_id FROM episode_comments WHERE id = ? AND episode_id = ? LIMIT 1").bind(s.trim(), n).first();
				t && (c = t.parent_id || t.id, l = t.user_id);
			}
			let u = V(), d = Date.now();
			await e.prepare("INSERT INTO episode_comments (id, episode_id, user_id, username, body, parent_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(u, n, r, i, a, c, d).run(), await t({
				eventType: "comment",
				episodeId: n,
				episodeTitle: o ?? "",
				userId: r,
				username: i
			});
			let f = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_comments WHERE episode_id = ?").bind(n).first();
			return {
				comment: {
					id: u,
					episodeId: n,
					userId: r,
					username: i,
					body: a,
					parentId: c,
					createdAt: d
				},
				totalCount: Number(f?.cnt ?? 1),
				parentAuthorId: l
			};
		},
		async deleteEpisodeComment(t, n) {
			let r = await e.prepare("SELECT episode_id FROM episode_comments WHERE id = ? AND user_id = ? LIMIT 1").bind(t, n).first();
			if (!r) return {
				deleted: !1,
				episodeId: null
			};
			let i = await e.prepare("DELETE FROM episode_comments WHERE id = ? AND user_id = ?").bind(t, n).run();
			return {
				deleted: Number(i.meta?.changes ?? 0) > 0 || i.success !== !1,
				episodeId: r.episode_id
			};
		},
		async listTopicRequests(t, n = 60) {
			let r = Math.max(1, Math.min(100, Math.floor(n))), i = await e.prepare("SELECT\n             r.id,\n             r.title,\n             r.category,\n             r.note,\n             r.user_id,\n             r.username,\n             r.created_at,\n             r.fulfilled_episode_id,\n             COUNT(v.user_id) AS vote_count\n           FROM topic_requests r\n           LEFT JOIN topic_votes v ON v.request_id = r.id\n           GROUP BY r.id\n           ORDER BY vote_count DESC, r.created_at DESC\n           LIMIT ?").bind(r).all(), a = /* @__PURE__ */ new Set();
			if (t) {
				let n = await e.prepare("SELECT request_id FROM topic_votes WHERE user_id = ?").bind(t).all();
				for (let e of n.results ?? []) e.request_id && a.add(e.request_id);
			}
			return (i.results ?? []).map((e) => ({
				id: e.id,
				title: e.title,
				category: li.has(e.category) ? e.category : "Libros",
				note: e.note || "",
				userId: e.user_id,
				username: e.username,
				createdAt: Number(e.created_at),
				voteCount: Number(e.vote_count ?? 0),
				votedByMe: a.has(e.id),
				fulfilledEpisodeId: e.fulfilled_episode_id ?? null
			}));
		},
		async createTopicRequest({ title: t, category: n, note: r, userId: i, username: a }) {
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = ui(t);
			for (let e of o.results ?? []) if (ui(e.title) === s) return { duplicate: !0 };
			let c = V(), l = Date.now();
			return await e.prepare("INSERT INTO topic_requests (id, title, category, note, user_id, username, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(c, t, n, r, i, a, l).run(), await e.prepare("INSERT OR IGNORE INTO topic_votes (request_id, user_id, created_at) VALUES (?, ?, ?)").bind(c, i, l).run(), {
				duplicate: !1,
				request: {
					id: c,
					title: t,
					category: n,
					note: r,
					userId: i,
					username: a,
					createdAt: l,
					voteCount: 1,
					votedByMe: !0,
					fulfilledEpisodeId: null
				}
			};
		},
		async toggleTopicVote(t, n) {
			if (!await e.prepare("SELECT id FROM topic_requests WHERE id = ? LIMIT 1").bind(t).first()) return null;
			let r = await e.prepare("SELECT 1 AS found FROM topic_votes WHERE request_id = ? AND user_id = ? LIMIT 1").bind(t, n).first(), i;
			r ? (await e.prepare("DELETE FROM topic_votes WHERE request_id = ? AND user_id = ?").bind(t, n).run(), i = !1) : (await e.prepare("INSERT OR IGNORE INTO topic_votes (request_id, user_id, created_at) VALUES (?, ?, ?)").bind(t, n, Date.now()).run(), i = !0);
			let a = await e.prepare("SELECT COUNT(*) AS cnt FROM topic_votes WHERE request_id = ?").bind(t).first();
			return {
				requestId: t,
				voted: i,
				voteCount: Number(a?.cnt ?? 0)
			};
		},
		async deleteTopicRequest(t, n) {
			return await e.prepare("SELECT id FROM topic_requests WHERE id = ? AND user_id = ? LIMIT 1").bind(t, n).first() ? (await e.prepare("DELETE FROM topic_votes WHERE request_id = ?").bind(t).run(), await e.prepare("DELETE FROM topic_requests WHERE id = ? AND user_id = ?").bind(t, n).run(), { deleted: !0 }) : { deleted: !1 };
		},
		async upsertPushSubscription({ endpoint: t, p256dh: n, auth: r, userId: i, username: a }) {
			let o = Date.now();
			await e.prepare("INSERT INTO push_subscriptions (endpoint, p256dh, auth, user_id, username, created_at, updated_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(endpoint) DO UPDATE SET\n             p256dh = excluded.p256dh,\n             auth = excluded.auth,\n             user_id = COALESCE(excluded.user_id, push_subscriptions.user_id),\n             username = COALESCE(excluded.username, push_subscriptions.username),\n             updated_at = excluded.updated_at").bind(t, n, r, i, a, o, o).run();
		},
		async deletePushSubscription(t) {
			let n = await e.prepare("DELETE FROM push_subscriptions WHERE endpoint = ?").bind(t).run();
			return { deleted: Number(n.meta?.changes ?? 0) > 0 };
		},
		async getPushSubscriptionByEndpoint(t) {
			let n = await e.prepare("SELECT endpoint, p256dh, auth, user_id, username, categories_json, social_enabled, created_at, updated_at FROM push_subscriptions WHERE endpoint = ? LIMIT 1").bind(t).first();
			return n ? {
				endpoint: n.endpoint,
				p256dh: n.p256dh,
				auth: n.auth,
				userId: n.user_id,
				username: n.username,
				categories: oo(n.categories_json),
				socialEnabled: n.social_enabled !== 0,
				createdAt: Number(n.created_at),
				updatedAt: Number(n.updated_at)
			} : null;
		},
		async listPushSubscriptions(t = 500) {
			let n = Math.max(1, Math.min(2e3, Math.floor(t)));
			return ((await e.prepare("SELECT endpoint, p256dh, auth, user_id, username, categories_json, social_enabled, created_at, updated_at FROM push_subscriptions ORDER BY updated_at DESC LIMIT ?").bind(n).all()).results ?? []).map((e) => ({
				endpoint: e.endpoint,
				p256dh: e.p256dh,
				auth: e.auth,
				userId: e.user_id,
				username: e.username,
				categories: oo(e.categories_json),
				socialEnabled: e.social_enabled !== 0,
				createdAt: Number(e.created_at),
				updatedAt: Number(e.updated_at)
			}));
		},
		async listPushSubscriptionsByUserIds(t) {
			let n = Array.from(new Set(t.filter((e) => typeof e == "string" && e.trim())));
			if (n.length === 0) return [];
			let r = n.slice(0, 20), i = r.map(() => "?").join(",");
			return ((await e.prepare(`SELECT endpoint, p256dh, auth, user_id, username, categories_json, social_enabled, created_at, updated_at
           FROM push_subscriptions
           WHERE user_id IN (${i})`).bind(...r).all()).results ?? []).map((e) => ({
				endpoint: e.endpoint,
				p256dh: e.p256dh,
				auth: e.auth,
				userId: e.user_id,
				username: e.username,
				categories: oo(e.categories_json),
				socialEnabled: e.social_enabled !== 0,
				createdAt: Number(e.created_at),
				updatedAt: Number(e.updated_at)
			}));
		},
		async getTopicRequestById(t) {
			let n = await e.prepare("SELECT r.id, r.title, r.category, r.note, r.user_id, r.username, r.created_at, r.fulfilled_episode_id, COUNT(v.user_id) AS vote_count\n           FROM topic_requests r\n           LEFT JOIN topic_votes v ON v.request_id = r.id\n           WHERE r.id = ?\n           GROUP BY r.id\n           LIMIT 1").bind(t).first();
			return n ? {
				id: n.id,
				title: n.title,
				category: n.category,
				note: n.note,
				userId: n.user_id,
				username: n.username,
				createdAt: Number(n.created_at),
				voteCount: Number(n.vote_count ?? 0),
				votedByMe: !1,
				fulfilledEpisodeId: n.fulfilled_episode_id ?? null
			} : null;
		},
		async listRecentEpisodeCommenterIds(t, n, r = 5) {
			let i = Math.max(1, Math.min(20, Math.floor(r)));
			return ((await e.prepare("SELECT DISTINCT user_id\n           FROM episode_comments\n           WHERE episode_id = ? AND user_id != ?\n           ORDER BY created_at DESC\n           LIMIT ?").bind(t, n, i).all()).results ?? []).map((e) => e.user_id).filter(Boolean);
		},
		async getKnownPushEpisodeIds() {
			let t = await e.prepare("SELECT value FROM push_feed_state WHERE key = ? LIMIT 1").bind("known_episode_ids").first();
			if (!t?.value) return null;
			try {
				let e = JSON.parse(t.value);
				return Array.isArray(e) ? e.filter((e) => typeof e == "string") : null;
			} catch {
				return null;
			}
		},
		async setKnownPushEpisodeIds(t) {
			let n = Array.from(new Set(t)).slice(0, 500);
			await e.prepare("INSERT INTO push_feed_state (key, value, updated_at)\n           VALUES (?, ?, ?)\n           ON CONFLICT(key) DO UPDATE SET\n             value = excluded.value,\n             updated_at = excluded.updated_at").bind("known_episode_ids", JSON.stringify(n), Date.now()).run();
		},
		async updatePushPreferences(t, { categories: n, socialEnabled: r }) {
			let i = await e.prepare("UPDATE push_subscriptions SET categories_json = ?, social_enabled = ?, updated_at = ? WHERE endpoint = ?").bind(JSON.stringify(n), +!!r, Date.now(), t).run();
			return Number(i.meta?.changes ?? 0) > 0;
		},
		async listPublicEpisodeNotes(t, n = 50) {
			let r = Math.max(1, Math.min(100, Math.floor(n)));
			return ((await e.prepare("SELECT id, episode_id, user_id, username, timestamp_seconds, body, created_at\n           FROM public_episode_notes\n           WHERE episode_id = ?\n           ORDER BY timestamp_seconds ASC, created_at DESC\n           LIMIT ?").bind(t, r).all()).results ?? []).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				timestampSeconds: Number(e.timestamp_seconds),
				body: e.body,
				createdAt: Number(e.created_at)
			}));
		},
		async addPublicEpisodeNote({ episodeId: t, userId: n, username: r, timestampSeconds: i, body: a }) {
			let o = V(), s = Date.now();
			return await e.prepare("INSERT INTO public_episode_notes (id, episode_id, user_id, username, timestamp_seconds, body, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?)").bind(o, t, n, r, i, a, s).run(), {
				id: o,
				episodeId: t,
				userId: n,
				username: r,
				timestampSeconds: i,
				body: a,
				createdAt: s
			};
		},
		async deletePublicEpisodeNote(t, n) {
			let r = await e.prepare("SELECT episode_id FROM public_episode_notes WHERE id = ? AND user_id = ? LIMIT 1").bind(t, n).first();
			if (!r) return {
				deleted: !1,
				episodeId: null
			};
			let i = await e.prepare("DELETE FROM public_episode_notes WHERE id = ? AND user_id = ?").bind(t, n).run();
			return {
				deleted: Number(i.meta?.changes ?? 0) > 0 || i.success !== !1,
				episodeId: r.episode_id
			};
		},
		async getPublicUserStats({ userId: t, username: n }) {
			let r = t?.trim() || null, i = n?.trim() || "";
			if (!r && i) {
				let t = i.toLowerCase(), n = await e.prepare("SELECT user_id, username FROM episode_comments WHERE LOWER(username) = ? LIMIT 1").bind(t).first() || await e.prepare("SELECT user_id, username FROM topic_requests WHERE LOWER(username) = ? LIMIT 1").bind(t).first() || await e.prepare("SELECT user_id, username FROM social_activity WHERE LOWER(username) = ? LIMIT 1").bind(t).first() || await e.prepare("SELECT user_id, username FROM public_episode_notes WHERE LOWER(username) = ? LIMIT 1").bind(t).first();
				n && (r = n.user_id, i = n.username);
			}
			if (!r && !i) return null;
			if (r && !i && (i = (await e.prepare("SELECT username FROM episode_comments WHERE user_id = ? ORDER BY created_at DESC LIMIT 1").bind(r).first() || await e.prepare("SELECT username FROM social_activity WHERE user_id = ? ORDER BY created_at DESC LIMIT 1").bind(r).first())?.username || "Oyente"), !r) return {
				userId: null,
				username: i,
				recommendedEpisodeIds: [],
				commentsCount: 0,
				likesCount: 0,
				requestsCount: 0,
				notesCount: 0
			};
			let [a, o, s, c, l] = await Promise.all([
				e.prepare("SELECT episode_id FROM episode_recommendations WHERE user_id = ? ORDER BY created_at DESC LIMIT 12").bind(r).all(),
				e.prepare("SELECT COUNT(*) AS cnt FROM episode_comments WHERE user_id = ?").bind(r).first(),
				e.prepare("SELECT COUNT(*) AS cnt FROM episode_likes WHERE user_id = ?").bind(r).first(),
				e.prepare("SELECT COUNT(*) AS cnt FROM topic_requests WHERE user_id = ?").bind(r).first(),
				e.prepare("SELECT COUNT(*) AS cnt FROM public_episode_notes WHERE user_id = ?").bind(r).first()
			]);
			return {
				userId: r,
				username: i,
				recommendedEpisodeIds: (a.results ?? []).map((e) => e.episode_id),
				commentsCount: Number(o?.cnt ?? 0),
				likesCount: Number(s?.cnt ?? 0),
				requestsCount: Number(c?.cnt ?? 0),
				notesCount: Number(l?.cnt ?? 0)
			};
		},
		async listOpenTopicRequests() {
			return ((await e.prepare("SELECT id, title, category FROM topic_requests WHERE fulfilled_episode_id IS NULL ORDER BY created_at DESC LIMIT 100").all()).results ?? []).map((e) => ({
				id: e.id,
				title: e.title,
				category: li.has(e.category) ? e.category : "Libros"
			}));
		},
		async markTopicRequestFulfilled(t, n) {
			await e.prepare("UPDATE topic_requests SET fulfilled_episode_id = ? WHERE id = ?").bind(n, t).run();
		},
		async listTopicRequestVoterIds(t) {
			return ((await e.prepare("SELECT user_id FROM topic_votes WHERE request_id = ? LIMIT 100").bind(t).all()).results ?? []).map((e) => e.user_id).filter(Boolean);
		},
		async setLiveListener({ sessionKey: t, episodeId: n, active: r, nowMs: i }) {
			let a = i ?? Date.now(), o = a - R;
			try {
				if (r && n ? await e.prepare("INSERT INTO episode_live_listeners (session_key, episode_id, updated_at)\n               VALUES (?, ?, ?)\n               ON CONFLICT(session_key) DO UPDATE SET\n                 episode_id = excluded.episode_id,\n                 updated_at = excluded.updated_at").bind(t, n, a).run() : await e.prepare("DELETE FROM episode_live_listeners WHERE session_key = ?").bind(t).run(), Math.random() < .2 && await e.prepare("DELETE FROM episode_live_listeners WHERE updated_at < ?").bind(o).run(), !n) return {
					episodeId: null,
					liveCount: 0
				};
				let i = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_live_listeners WHERE episode_id = ? AND updated_at >= ?").bind(n, o).first();
				return {
					episodeId: n,
					liveCount: Number(i?.cnt ?? 0)
				};
			} catch {
				return {
					episodeId: n,
					liveCount: 0
				};
			}
		},
		async getLiveListenersByEpisode(t) {
			let n = (t ?? Date.now()) - R;
			try {
				let t = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all(), r = {};
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (r[e.episode_id] = Number(e.cnt));
				return r;
			} catch {
				return {};
			}
		},
		async upsertCommunityProfile({ userId: t, username: n, avatarSeed: r, currentEpisodeId: i, currentEpisodeTitle: a, markActive: o = !0, nowMs: s }) {
			let c = s ?? Date.now(), l = r && si(r) ? r.trim() : L(t || n), u = n.trim().slice(0, 40) || "Oyente", d = i !== void 0, f = d ? i : null, p = d && a ? a.slice(0, 140) : null;
			try {
				if (d) {
					let n = 1, r = ua(c);
					if (o && f) try {
						let i = await e.prepare("SELECT streak_days, last_listen_day FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first(), a = da(Number(i?.streak_days ?? 0), i?.last_listen_day ?? null, c);
						n = a.streakDays, r = a.listenDay;
					} catch {}
					try {
						await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at, streak_days, last_listen_day)\n                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\n                 ON CONFLICT(user_id) DO UPDATE SET\n                   username = excluded.username,\n                   current_episode_id = excluded.current_episode_id,\n                   current_episode_title = excluded.current_episode_title,\n                   last_active_at = excluded.last_active_at,\n                   streak_days = CASE WHEN ? = 1 THEN excluded.streak_days ELSE community_profiles.streak_days END,\n                   last_listen_day = CASE WHEN ? = 1 THEN excluded.last_listen_day ELSE community_profiles.last_listen_day END").bind(t, u, l, f, p, c, c, n, r, o && f ? 1 : 0, o && f ? 1 : 0).run();
					} catch {
						await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at)\n                 VALUES (?, ?, ?, ?, ?, ?, ?)\n                 ON CONFLICT(user_id) DO UPDATE SET\n                   username = excluded.username,\n                   current_episode_id = excluded.current_episode_id,\n                   current_episode_title = excluded.current_episode_title,\n                   last_active_at = excluded.last_active_at").bind(t, u, l, f, p, c, c).run();
					}
				} else await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, last_active_at, created_at)\n               VALUES (?, ?, ?, ?, ?)\n               ON CONFLICT(user_id) DO UPDATE SET\n                 username = excluded.username,\n                 last_active_at = CASE WHEN ? = 1 THEN excluded.last_active_at ELSE community_profiles.last_active_at END").bind(t, u, l, c, c, +!!o).run();
				let n = null;
				try {
					n = await e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at, bio, favorite_episode_id, streak_days, last_listen_day FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first();
				} catch {
					n = await e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first();
				}
				if (n) return {
					userId: n.user_id,
					username: n.username,
					avatarSeed: n.avatar_seed,
					currentEpisodeId: n.current_episode_id,
					currentEpisodeTitle: n.current_episode_title,
					lastActiveAt: Number(n.last_active_at),
					createdAt: Number(n.created_at),
					bio: n.bio ?? "",
					favoriteEpisodeId: n.favorite_episode_id ?? null,
					streakDays: Number(n.streak_days ?? 0),
					lastListenDay: n.last_listen_day ?? null
				};
			} catch {}
			return {
				userId: t,
				username: u,
				avatarSeed: l,
				currentEpisodeId: f,
				currentEpisodeTitle: p,
				lastActiveAt: c,
				createdAt: c,
				bio: "",
				favoriteEpisodeId: null,
				streakDays: 0,
				lastListenDay: null
			};
		},
		async updateUserAvatar(t, n, r) {
			let i = Date.now(), a = n.trim().slice(0, 40) || "Oyente";
			return await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, last_active_at, created_at)\n           VALUES (?, ?, ?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET\n             username = excluded.username,\n             avatar_seed = excluded.avatar_seed,\n             last_active_at = excluded.last_active_at").bind(t, a, r, i, i).run(), r;
		},
		async listCommunityListeners(t = 50, n) {
			let r = n ?? Date.now(), i = Math.max(1, Math.min(200, Math.floor(t))), a = r - R;
			try {
				let [t, n] = await Promise.all([e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first(), e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, bio, streak_days\n               FROM community_profiles\n               ORDER BY last_active_at DESC\n               LIMIT ?").bind(i).all().catch(() => e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at\n                   FROM community_profiles\n                   ORDER BY last_active_at DESC\n                   LIMIT ?").bind(i).all())]), r = (n.results ?? []).map((e) => {
					let t = Number(e.last_active_at);
					return {
						userId: e.user_id,
						username: e.username,
						avatarSeed: e.avatar_seed || L(e.user_id),
						currentEpisodeId: e.current_episode_id,
						currentEpisodeTitle: e.current_episode_title,
						isListeningNow: !!(e.current_episode_id && t >= a),
						lastActiveAt: t,
						streakDays: Number(e.streak_days ?? 0),
						bio: e.bio ?? "",
						isHost: I(e.username)
					};
				});
				return r.sort((e, t) => Number(t.isListeningNow) - Number(e.isListeningNow) || t.lastActiveAt - e.lastActiveAt), {
					totalRegistered: Number(t?.cnt ?? r.length),
					listeners: r
				};
			} catch {
				return {
					totalRegistered: 0,
					listeners: []
				};
			}
		},
		async getCommunityProfile({ userId: t, username: n }) {
			try {
				let r = null;
				return t?.trim() ? r = await e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at, bio, favorite_episode_id, streak_days, last_listen_day FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t.trim()).first().catch(() => e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t.trim()).first()) : n?.trim() && (r = await e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at, bio, favorite_episode_id, streak_days, last_listen_day FROM community_profiles WHERE LOWER(username) = ? LIMIT 1").bind(n.trim().toLowerCase()).first().catch(() => e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at FROM community_profiles WHERE LOWER(username) = ? LIMIT 1").bind(n.trim().toLowerCase()).first())), r ? {
					userId: r.user_id,
					username: r.username,
					avatarSeed: r.avatar_seed,
					currentEpisodeId: r.current_episode_id,
					currentEpisodeTitle: r.current_episode_title,
					lastActiveAt: Number(r.last_active_at),
					createdAt: Number(r.created_at),
					bio: r.bio ?? "",
					favoriteEpisodeId: r.favorite_episode_id ?? null,
					streakDays: Number(r.streak_days ?? 0),
					lastListenDay: r.last_listen_day ?? null
				} : null;
			} catch {
				return null;
			}
		},
		async toggleEpisodeReaction(n, r, i, a, o) {
			let s = await e.prepare("SELECT 1 AS found FROM episode_reactions WHERE episode_id = ? AND user_id = ? AND reaction = ? LIMIT 1").bind(n, r, a).first(), c;
			s ? (await e.prepare("DELETE FROM episode_reactions WHERE episode_id = ? AND user_id = ? AND reaction = ?").bind(n, r, a).run(), c = !1) : (await e.prepare("INSERT OR IGNORE INTO episode_reactions (episode_id, user_id, reaction, created_at) VALUES (?, ?, ?, ?)").bind(n, r, a, Date.now()).run(), c = !0, i && o && await t({
				eventType: "like",
				episodeId: n,
				episodeTitle: o,
				userId: r,
				username: i
			}));
			let l = await e.prepare("SELECT reaction, COUNT(*) AS cnt FROM episode_reactions WHERE episode_id = ? GROUP BY reaction").bind(n).all(), u = {};
			for (let e of l.results ?? []) ti(e.reaction) && Number(e.cnt) > 0 && (u[e.reaction] = Number(e.cnt));
			return {
				episodeId: n,
				reaction: a,
				reacted: c,
				counts: u
			};
		},
		async toggleUserFollow(t, n) {
			let r = await e.prepare("SELECT 1 AS found FROM user_follows WHERE follower_id = ? AND following_id = ? LIMIT 1").bind(t, n).first(), i;
			r ? (await e.prepare("DELETE FROM user_follows WHERE follower_id = ? AND following_id = ?").bind(t, n).run(), i = !1) : (await e.prepare("INSERT OR IGNORE INTO user_follows (follower_id, following_id, created_at) VALUES (?, ?, ?)").bind(t, n, Date.now()).run(), i = !0);
			let a = await e.prepare("SELECT COUNT(*) AS cnt FROM user_follows WHERE following_id = ?").bind(n).first();
			return {
				targetUserId: n,
				following: i,
				followersCount: Number(a?.cnt ?? 0)
			};
		},
		async getFollowCounts(t, n) {
			try {
				let [r, i, a] = await Promise.all([
					e.prepare("SELECT COUNT(*) AS cnt FROM user_follows WHERE following_id = ?").bind(t).first(),
					e.prepare("SELECT COUNT(*) AS cnt FROM user_follows WHERE follower_id = ?").bind(t).first(),
					n && n !== t ? e.prepare("SELECT 1 AS found FROM user_follows WHERE follower_id = ? AND following_id = ? LIMIT 1").bind(n, t).first() : Promise.resolve(null)
				]);
				return {
					followersCount: Number(r?.cnt ?? 0),
					followingCount: Number(i?.cnt ?? 0),
					isFollowedByMe: !!a
				};
			} catch {
				return {
					followersCount: 0,
					followingCount: 0,
					isFollowedByMe: !1
				};
			}
		},
		async listFollowerIds(t, n = 15) {
			let r = Math.max(1, Math.min(50, Math.floor(n)));
			try {
				return ((await e.prepare("SELECT follower_id FROM user_follows WHERE following_id = ? LIMIT ?").bind(t, r).all()).results ?? []).map((e) => e.follower_id).filter(Boolean);
			} catch {
				return [];
			}
		},
		async updateProfileMeta(t, n, { bio: r, favoriteEpisodeId: i }) {
			let a = Date.now(), o = n.trim().slice(0, 40) || "Oyente", s = L(t || o);
			return await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, last_active_at, created_at, bio, favorite_episode_id)\n           VALUES (?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET\n             username = excluded.username,\n             bio = excluded.bio,\n             favorite_episode_id = excluded.favorite_episode_id").bind(t, o, s, a, a, r, i).run(), {
				bio: r,
				favoriteEpisodeId: i
			};
		},
		async listClubDebateReplies(t, n = 40) {
			let r = Math.max(1, Math.min(100, Math.floor(n)));
			try {
				let [n, i] = await Promise.all([e.prepare("SELECT id, topic_id, user_id, username, body, created_at FROM club_debate_replies WHERE topic_id = ? ORDER BY created_at DESC LIMIT ?").bind(t, r).all(), e.prepare("SELECT user_id, avatar_seed FROM community_profiles LIMIT 500").all().catch(() => ({ results: [] }))]), a = /* @__PURE__ */ new Map();
				for (let e of i.results ?? []) e.user_id && e.avatar_seed && a.set(e.user_id, e.avatar_seed);
				return (n.results ?? []).map((e) => ({
					id: e.id,
					topicId: e.topic_id,
					userId: e.user_id,
					username: e.username,
					avatarSeed: a.get(e.user_id) || L(e.user_id || e.username),
					isHost: I(e.username),
					body: e.body,
					createdAt: Number(e.created_at)
				}));
			} catch {
				return [];
			}
		},
		async addClubDebateReply({ topicId: t, userId: n, username: r, body: i }) {
			let a = V(), o = Date.now();
			return await e.prepare("INSERT INTO club_debate_replies (id, topic_id, user_id, username, body, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(a, t, n, r, i, o).run(), {
				id: a,
				topicId: t,
				userId: n,
				username: r,
				avatarSeed: (await e.prepare("SELECT avatar_seed FROM community_profiles WHERE user_id = ? LIMIT 1").bind(n).first().catch(() => null))?.avatar_seed || L(n || r),
				isHost: I(r),
				body: i,
				createdAt: o
			};
		},
		async deleteClubDebateReply(t, n) {
			let r = await e.prepare("DELETE FROM club_debate_replies WHERE id = ? AND user_id = ?").bind(t, n).run();
			return { deleted: Number(r.meta?.changes ?? 0) > 0 };
		},
		async getCommunityHubData(t, n, r) {
			let i = r ?? Date.now(), a = ai(i), o = i - R, [s, c, l, u, d, f, p, m, h, g, _] = await Promise.all([
				e.prepare("SELECT id, topic_id, user_id, username, body, created_at FROM club_debate_replies WHERE topic_id = ? ORDER BY created_at DESC LIMIT 30").bind(a.topicId).all().catch(() => ({ results: [] })),
				e.prepare("SELECT id, episode_id, user_id, username, body, created_at FROM episode_comments ORDER BY created_at DESC LIMIT 40").all().catch(() => ({ results: [] })),
				e.prepare("SELECT id, episode_id, user_id, username, timestamp_seconds, body, created_at FROM public_episode_notes ORDER BY created_at DESC LIMIT 30").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, last_active_at, streak_days FROM community_profiles LIMIT 200").all().catch(() => e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, last_active_at FROM community_profiles LIMIT 200").all().catch(() => ({ results: [] }))),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM episode_comments GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM episode_recommendations GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM public_episode_notes GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM episode_reactions GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM episode_likes GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM club_debate_replies GROUP BY user_id").all().catch(() => ({ results: [] })),
				t ? e.prepare("SELECT following_id FROM user_follows WHERE follower_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })
			]), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map();
			for (let e of u.results ?? []) {
				let t = Number(e.last_active_at ?? 0), n = e.avatar_seed || L(e.user_id || e.username);
				v.set(e.user_id, n), y.set(e.user_id, {
					username: e.username,
					avatarSeed: n,
					streakDays: Number(e.streak_days ?? 0),
					lastActiveAt: t,
					isListeningNow: !!(e.current_episode_id && t >= o)
				});
			}
			let b = (e) => {
				let t = /* @__PURE__ */ new Map();
				for (let n of e ?? []) n.user_id && t.set(n.user_id, Number(n.cnt ?? 0));
				return t;
			}, x = b(d.results), S = b(f.results), C = b(p.results), w = b(m.results), T = b(h.results), E = b(g.results), D = [];
			for (let [e, t] of y.entries()) {
				let n = x.get(e) ?? 0, r = S.get(e) ?? 0, i = C.get(e) ?? 0, a = w.get(e) ?? 0, o = T.get(e) ?? 0, s = E.get(e) ?? 0, c = n * 3 + r * 3 + i * 2 + a + o + s * 2 + t.streakDays * 2;
				D.push({
					userId: e,
					username: t.username,
					avatarSeed: t.avatarSeed,
					isHost: I(t.username),
					score: c,
					streakDays: t.streakDays,
					commentsCount: n,
					recommendationsCount: r,
					notesCount: i,
					isListeningNow: t.isListeningNow
				});
			}
			D.sort((e, t) => {
				if (t.score !== e.score) return t.score - e.score;
				let n = y.get(e.userId)?.lastActiveAt ?? 0;
				return (y.get(t.userId)?.lastActiveAt ?? 0) - n;
			});
			let O = (_.results ?? []).map((e) => e.following_id).filter(Boolean), k = new Set(O);
			t && k.add(t);
			let A = (e) => n !== "following" || !!t && k.has(e), j = (c.results ?? []).filter((e) => A(e.user_id)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || L(e.user_id || e.username),
				isHost: I(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			})), M = (l.results ?? []).filter((e) => A(e.user_id)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || L(e.user_id || e.username),
				isHost: I(e.username),
				timestampSeconds: Number(e.timestamp_seconds),
				body: e.body,
				createdAt: Number(e.created_at)
			})), N = (s.results ?? []).map((e) => ({
				id: e.id,
				topicId: e.topic_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || L(e.user_id || e.username),
				isHost: I(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			}));
			return {
				debate: {
					...a,
					replies: N
				},
				podium: D.slice(0, 5),
				recentComments: j,
				recentNotes: M,
				followingIds: O,
				filter: n
			};
		},
		async toggleFavoriteUser(t, n) {
			return await e.prepare("SELECT 1 AS found FROM user_favorites WHERE user_id = ? AND favorite_user_id = ? LIMIT 1").bind(t, n).first() ? (await e.prepare("DELETE FROM user_favorites WHERE user_id = ? AND favorite_user_id = ?").bind(t, n).run(), {
				targetUserId: n,
				favorited: !1
			}) : (await e.prepare("INSERT OR IGNORE INTO user_favorites (user_id, favorite_user_id, created_at) VALUES (?, ?, ?)").bind(t, n, Date.now()).run(), {
				targetUserId: n,
				favorited: !0
			});
		},
		async isFavoriteUser(t, n) {
			try {
				return !!await e.prepare("SELECT 1 AS found FROM user_favorites WHERE user_id = ? AND favorite_user_id = ? LIMIT 1").bind(t, n).first();
			} catch {
				return !1;
			}
		},
		async createRoomInvite(t) {
			let n = t.nowMs ?? Date.now(), r = await e.prepare("SELECT id FROM room_invites\n           WHERE room_id = ? AND from_user_id = ? AND to_user_id = ? AND status = 'pending'\n           LIMIT 1").bind(t.roomId, t.fromUserId, t.toUserId).first();
			if (r?.id) return await e.prepare("UPDATE room_invites\n             SET episode_id = ?, episode_title = ?, from_username = ?, from_avatar_seed = ?, created_at = ?\n             WHERE id = ?").bind(t.episodeId, t.episodeTitle, t.fromUsername, t.fromAvatarSeed, n, r.id).run(), {
				id: r.id,
				roomId: t.roomId,
				episodeId: t.episodeId,
				episodeTitle: t.episodeTitle,
				fromUserId: t.fromUserId,
				fromUsername: t.fromUsername,
				fromAvatarSeed: t.fromAvatarSeed,
				toUserId: t.toUserId,
				status: "pending",
				createdAt: n,
				respondedAt: null
			};
			let i = V();
			return await e.prepare("INSERT INTO room_invites\n           (id, room_id, episode_id, episode_title, from_user_id, from_username, from_avatar_seed, to_user_id, status, created_at, responded_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, NULL)").bind(i, t.roomId, t.episodeId, t.episodeTitle, t.fromUserId, t.fromUsername, t.fromAvatarSeed, t.toUserId, n).run(), {
				id: i,
				roomId: t.roomId,
				episodeId: t.episodeId,
				episodeTitle: t.episodeTitle,
				fromUserId: t.fromUserId,
				fromUsername: t.fromUsername,
				fromAvatarSeed: t.fromAvatarSeed,
				toUserId: t.toUserId,
				status: "pending",
				createdAt: n,
				respondedAt: null
			};
		},
		async listPendingRoomInvites(t, n) {
			let r = (n ?? Date.now()) - ra;
			try {
				return ((await e.prepare("SELECT id, room_id, episode_id, episode_title, from_user_id, from_username, from_avatar_seed, to_user_id, status, created_at, responded_at\n             FROM room_invites\n             WHERE to_user_id = ? AND status = 'pending' AND created_at >= ?\n             ORDER BY created_at DESC\n             LIMIT 10").bind(t, r).all()).results ?? []).map((e) => ({
					id: e.id,
					roomId: e.room_id,
					episodeId: e.episode_id,
					episodeTitle: e.episode_title,
					fromUserId: e.from_user_id,
					fromUsername: e.from_username,
					fromAvatarSeed: e.from_avatar_seed || L(e.from_user_id || e.from_username),
					toUserId: e.to_user_id,
					status: "pending",
					createdAt: Number(e.created_at),
					respondedAt: e.responded_at === null ? null : Number(e.responded_at)
				}));
			} catch {
				return [];
			}
		},
		async respondRoomInvite(t, n, r, i) {
			let a = i ?? Date.now(), o = await e.prepare("SELECT id, room_id, episode_id, episode_title, from_user_id, from_username, from_avatar_seed, to_user_id, status, created_at, responded_at\n           FROM room_invites\n           WHERE id = ? AND to_user_id = ?\n           LIMIT 1").bind(t, n).first();
			return o ? (await e.prepare("UPDATE room_invites SET status = ?, responded_at = ? WHERE id = ? AND to_user_id = ?").bind(r, a, t, n).run(), {
				id: o.id,
				roomId: o.room_id,
				episodeId: o.episode_id,
				episodeTitle: o.episode_title,
				fromUserId: o.from_user_id,
				fromUsername: o.from_username,
				fromAvatarSeed: o.from_avatar_seed || L(o.from_user_id || o.from_username),
				toUserId: o.to_user_id,
				status: r,
				createdAt: Number(o.created_at),
				respondedAt: a
			}) : null;
		},
		async getUserSafetyStatus(e, t) {
			return n(e, t ?? Date.now());
		},
		async saveSafetyConsent(t) {
			let r = t.nowMs ?? Date.now(), i = await e.prepare("SELECT is_adult FROM user_safety_consents WHERE user_id = ? LIMIT 1").bind(t.userId).first().catch(() => null);
			return i && Number(i.is_adult) === 0 ? {
				ok: !1,
				error: "Esta cuenta quedó registrada como menor de 18 años y no puede acceder a salas de voz."
			} : (await e.prepare("INSERT INTO user_safety_consents\n           (user_id, is_adult, birth_year, birth_month, birth_day, terms_version, accepted_at, ip_hash, user_agent)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET\n             terms_version = excluded.terms_version,\n             accepted_at = excluded.accepted_at,\n             ip_hash = excluded.ip_hash,\n             user_agent = excluded.user_agent").bind(t.userId, +!!t.isAdult, t.birthYear, t.birthMonth, t.birthDay, t.termsVersion, r, t.ipHash, t.userAgent.slice(0, 220)).run(), {
				ok: !0,
				safety: await n(t.userId, r)
			});
		},
		async blockUser(t, n, r = "") {
			t && n && t !== n && await e.prepare("INSERT OR IGNORE INTO user_blocks (blocker_id, blocked_id, reason, created_at)\n           VALUES (?, ?, ?, ?)").bind(t, n, r.slice(0, 80), Date.now()).run();
		},
		async unblockUser(t, n) {
			await e.prepare("DELETE FROM user_blocks WHERE blocker_id = ? AND blocked_id = ?").bind(t, n).run();
		},
		async listBlockedUsers(t) {
			try {
				return ((await e.prepare("SELECT b.blocked_id, b.created_at, p.username, p.avatar_seed\n             FROM user_blocks b\n             LEFT JOIN community_profiles p ON p.user_id = b.blocked_id\n             WHERE b.blocker_id = ?\n             ORDER BY b.created_at DESC\n             LIMIT 100").bind(t).all()).results ?? []).map((e) => ({
					userId: e.blocked_id,
					username: e.username || "Usuario bloqueado",
					avatarSeed: e.avatar_seed || L(e.blocked_id),
					createdAt: Number(e.created_at)
				}));
			} catch {
				return [];
			}
		},
		async listHiddenUserIds(t) {
			try {
				return ((await e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ?\n             UNION\n             SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all()).results ?? []).map((e) => e.other_id).filter(Boolean);
			} catch {
				return [];
			}
		},
		async isBlockedBetween(t, n) {
			if (!t || !n) return !1;
			try {
				return !!await e.prepare("SELECT 1 AS found FROM user_blocks\n             WHERE (blocker_id = ? AND blocked_id = ?) OR (blocker_id = ? AND blocked_id = ?)\n             LIMIT 1").bind(t, n, n, t).first();
			} catch {
				return !1;
			}
		},
		async createUserReport(t) {
			let r = t.nowMs ?? Date.now(), i = V();
			await e.prepare("INSERT INTO user_reports\n           (id, reporter_id, reporter_username, reported_user_id, reported_username, reason, details, room_id, episode_id, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(i, t.reporterId, t.reporterUsername, t.reportedUserId, t.reportedUsername, t.reason, t.details, t.roomId, t.episodeId, r).run(), await e.prepare("INSERT OR IGNORE INTO user_blocks (blocker_id, blocked_id, reason, created_at)\n           VALUES (?, ?, ?, ?)").bind(t.reporterId, t.reportedUserId, `report:${t.reason}`, r).run();
			let a = await e.prepare("SELECT strike_count, last_sanction_at, permanent, voice_banned_until, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t.reportedUserId).first().catch(() => null), o = Number(a?.last_sanction_at ?? 0), [s, c] = await Promise.all([e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ? AND created_at > ?").bind(t.reportedUserId, o).first(), e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ?").bind(t.reportedUserId).first()]), l = Number(s?.cnt ?? 1), u = Number(c?.cnt ?? l), d = k({
				prevStrikeCount: Number(a?.strike_count ?? 0),
				uniqueReportersInWindow: l,
				nowMs: r
			});
			if (d.triggered) {
				let n = `Modo Solo automático (${d.durationLabel}) por acumulación de ${l} reportes de usuarios distintos.`;
				await e.prepare("INSERT INTO user_sanctions\n             (user_id, strike_count, voice_banned_until, permanent, last_sanction_at, reason, updated_at)\n             VALUES (?, ?, ?, ?, ?, ?, ?)\n             ON CONFLICT(user_id) DO UPDATE SET\n               strike_count = excluded.strike_count,\n               voice_banned_until = excluded.voice_banned_until,\n               permanent = excluded.permanent,\n               last_sanction_at = excluded.last_sanction_at,\n               reason = excluded.reason,\n               updated_at = excluded.updated_at").bind(t.reportedUserId, d.strikeCount, d.voiceBannedUntil, +!!d.permanent, r, n, r).run();
			}
			let f = await n(t.reportedUserId, r);
			return {
				reportId: i,
				autoBlocked: !0,
				uniqueReportersInWindow: l,
				totalUniqueReporters: u,
				sanctionTriggered: d.triggered,
				sanctionDurationLabel: d.durationLabel,
				safety: f
			};
		},
		async listRecentReportsForAdmin(t = 50) {
			let n = Math.max(1, Math.min(100, Math.floor(t)));
			try {
				let [t, r, i] = await Promise.all([
					e.prepare("SELECT id, reporter_id, reporter_username, reported_user_id, reported_username, reason, details, room_id, episode_id, created_at\n               FROM user_reports\n               ORDER BY created_at DESC\n               LIMIT ?").bind(n).all(),
					e.prepare("SELECT reported_user_id, COUNT(DISTINCT reporter_id) AS cnt FROM user_reports GROUP BY reported_user_id").all(),
					e.prepare("SELECT user_id, strike_count, permanent, voice_banned_until, reason FROM user_sanctions").all()
				]), a = /* @__PURE__ */ new Map();
				for (let e of r.results ?? []) a.set(e.reported_user_id, Number(e.cnt ?? 0));
				let o = /* @__PURE__ */ new Map();
				for (let e of i.results ?? []) o.set(e.user_id, {
					strikeCount: Number(e.strike_count ?? 0),
					permanent: Number(e.permanent) === 1,
					voiceBannedUntil: e.voice_banned_until === null ? null : Number(e.voice_banned_until),
					reason: e.reason || ""
				});
				return (t.results ?? []).map((e) => ({
					id: e.id,
					reporterId: e.reporter_id,
					reporterUsername: e.reporter_username,
					reportedUserId: e.reported_user_id,
					reportedUsername: e.reported_username,
					reason: e.reason,
					details: e.details || "",
					roomId: e.room_id,
					episodeId: e.episode_id,
					createdAt: Number(e.created_at),
					uniqueReportsCount: a.get(e.reported_user_id) ?? 1,
					sanction: o.get(e.reported_user_id) ?? null
				}));
			} catch {
				return [];
			}
		},
		async applyAdminSanction(t, r, i, a) {
			let o = a ?? Date.now();
			if (r === "clear") return await e.prepare("DELETE FROM user_sanctions WHERE user_id = ?").bind(t).run(), n(t, o);
			let s = r === "solo-30d" ? 1 : r === "solo-60d" ? 2 : 3, c = +(r === "permanent"), l = r === "solo-30d" ? o + C : r === "solo-60d" ? o + w : null;
			return await e.prepare("INSERT INTO user_sanctions\n           (user_id, strike_count, voice_banned_until, permanent, last_sanction_at, reason, updated_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET\n             strike_count = excluded.strike_count,\n             voice_banned_until = excluded.voice_banned_until,\n             permanent = excluded.permanent,\n             last_sanction_at = excluded.last_sanction_at,\n             reason = excluded.reason,\n             updated_at = excluded.updated_at").bind(t, s, l, c, o, i.slice(0, 180), o).run(), n(t, o);
		},
		async upsertPublicRoom(t) {
			let n = t.nowMs ?? Date.now(), r = Math.max(1, Math.min(50, Math.floor(t.peerCount || 1)));
			return await e.prepare("INSERT INTO active_public_rooms\n           (room_id, host_user_id, host_username, host_avatar_seed, episode_id, episode_title, topic, peer_count, max_peers, is_locked, created_at, updated_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(room_id) DO UPDATE SET\n             host_user_id = excluded.host_user_id,\n             host_username = excluded.host_username,\n             host_avatar_seed = excluded.host_avatar_seed,\n             episode_id = excluded.episode_id,\n             episode_title = excluded.episode_title,\n             topic = excluded.topic,\n             peer_count = excluded.peer_count,\n             max_peers = excluded.max_peers,\n             is_locked = excluded.is_locked,\n             updated_at = excluded.updated_at").bind(t.roomId, t.hostUserId, t.hostUsername, t.hostAvatarSeed, t.episodeId, t.episodeTitle, t.topic, r, 50, +!!t.isLocked, n, n).run(), {
				roomId: t.roomId,
				hostUserId: t.hostUserId,
				hostUsername: t.hostUsername,
				hostAvatarSeed: t.hostAvatarSeed,
				episodeId: t.episodeId,
				episodeTitle: t.episodeTitle,
				topic: t.topic,
				peerCount: r,
				maxPeers: 50,
				isLocked: t.isLocked,
				createdAt: n,
				updatedAt: n
			};
		},
		async closePublicRoom(t, n) {
			await e.prepare("DELETE FROM active_public_rooms WHERE room_id = ? AND host_user_id = ?").bind(t, n).run();
		},
		async listActivePublicRooms(t, n) {
			let r = (n ?? Date.now()) - T;
			try {
				let [n, i] = await Promise.all([e.prepare("SELECT room_id, host_user_id, host_username, host_avatar_seed, episode_id, episode_title, topic, peer_count, max_peers, is_locked, created_at, updated_at\n               FROM active_public_rooms\n               WHERE updated_at >= ? AND is_locked = 0 AND peer_count < max_peers\n               ORDER BY updated_at DESC\n               LIMIT 30").bind(r).all(), t ? e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ?\n                   UNION\n                   SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })]), a = new Set((i.results ?? []).map((e) => e.other_id));
				return (n.results ?? []).filter((e) => !a.has(e.host_user_id)).map((e) => ({
					roomId: e.room_id,
					hostUserId: e.host_user_id,
					hostUsername: e.host_username,
					hostAvatarSeed: e.host_avatar_seed || L(e.host_user_id || e.host_username),
					episodeId: e.episode_id,
					episodeTitle: e.episode_title,
					topic: e.topic || "",
					peerCount: Number(e.peer_count ?? 1),
					maxPeers: Number(e.max_peers ?? 50),
					isLocked: Number(e.is_locked) === 1,
					createdAt: Number(e.created_at),
					updatedAt: Number(e.updated_at)
				}));
			} catch {
				return [];
			}
		},
		async evaluateAndRecordViralEpisode({ episodeId: t, episodeTitle: n, nowMs: r }) {
			let i = r ?? Date.now(), a = i - ia;
			try {
				let [r, o] = await Promise.all([e.prepare("SELECT COUNT(DISTINCT user_id) AS cnt FROM (\n                 SELECT user_id FROM episode_likes WHERE episode_id = ? AND created_at >= ?\n                 UNION\n                 SELECT user_id FROM episode_recommendations WHERE episode_id = ? AND created_at >= ?\n               )").bind(t, a, t, a).first(), e.prepare("SELECT value, updated_at FROM push_feed_state WHERE key = ? LIMIT 1").bind(`viral:${t}`).first()]), s = Number(r?.cnt ?? 0);
				if (s < 5) return {
					triggered: !1,
					recentUniqueCount: s,
					excludeUserIds: []
				};
				let c = Number(o?.updated_at ?? o?.value ?? 0);
				return c > 0 && i - c < 6048e5 ? {
					triggered: !1,
					recentUniqueCount: s,
					excludeUserIds: []
				} : (await e.prepare("INSERT INTO push_feed_state (key, value, updated_at)\n             VALUES (?, ?, ?)\n             ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at").bind(`viral:${t}`, String(i), i).run(), await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at)\n             VALUES (?, 'viral', ?, ?, 'system:viral', 'Comunidad', ?, ?)").bind(`viral-${t}-${i}`, t, (n || "").slice(0, 180), s, i).run().catch(() => void 0), {
					triggered: !0,
					recentUniqueCount: s,
					excludeUserIds: ((await e.prepare("SELECT DISTINCT user_id FROM (\n               SELECT user_id FROM episode_likes WHERE episode_id = ?\n               UNION\n               SELECT user_id FROM episode_recommendations WHERE episode_id = ?\n             )").bind(t, t).all()).results ?? []).map((e) => e.user_id).filter(Boolean)
				});
			} catch {
				return {
					triggered: !1,
					recentUniqueCount: 0,
					excludeUserIds: []
				};
			}
		},
		async listRecentViralEpisodeIds(t) {
			let n = (t ?? Date.now()) - aa;
			try {
				return ((await e.prepare("SELECT key, updated_at FROM push_feed_state\n             WHERE key LIKE 'viral:%' AND updated_at >= ?\n             ORDER BY updated_at DESC\n             LIMIT 20").bind(n).all()).results ?? []).map((e) => e.key.slice(6)).filter(Boolean);
			} catch {
				return [];
			}
		},
		async getListenerRankings(e, t = 10, n) {
			let r = Math.max(1, Math.min(50, Math.floor(t))), i = (await this.getCommunityHubData(e, "all", n)).podium, a = i.slice(0, r), o = null;
			if (e) {
				let t = i.findIndex((t) => t.userId === e);
				if (t >= 0) {
					let e = i[t], n = t > 0 ? i[t - 1] : null;
					o = {
						rank: t + 1,
						totalRanked: i.length,
						score: e.score,
						streakDays: e.streakDays,
						nextRankScore: n ? n.score : null,
						nextRankUsername: n ? n.username : null
					};
				} else o = {
					rank: i.length + 1,
					totalRanked: i.length + 1,
					score: 0,
					streakDays: 0,
					nextRankScore: i.length > 0 ? i[i.length - 1].score : null,
					nextRankUsername: i.length > 0 ? i[i.length - 1].username : null
				};
			}
			return {
				podium: a,
				myRank: o
			};
		}
	};
}
// server/webPush.ts
var uo = 1e4, es = 43200, ts = 2048, ns = new TextEncoder();
function rs(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function is(e) {
	let t = e.trim();
	if (!t || /[^A-Za-z0-9\-_=]/.test(t)) throw Error("Invalid base64url string");
	let n = t.replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = atob(r), a = new Uint8Array(i.length);
	for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
	return a;
}
function as(...e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function H(e) {
	let t = new Uint8Array(e.byteLength);
	return t.set(e), t.buffer;
}
function os(e) {
	let t = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!t) return !1;
	let n = t.slice(1).map((e) => Number.parseInt(e, 10));
	if (n.some((e) => e < 0 || e > 255)) return !0;
	let [r, i] = n;
	return r === 0 || r === 10 || r === 127 || r === 169 && i === 254 || r === 172 && i >= 16 && i <= 31 || r === 192 && i === 168 || r === 100 && i >= 64 && i <= 127;
}
function ss(e) {
	if (typeof e != "string") return !1;
	let t = e.trim(), n;
	if (!t || t.length > ts) return !1;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	if (n.protocol !== "https:" || n.username || n.password || n.port && n.port !== "443") return !1;
	let r = n.hostname.toLowerCase();
	return !(!r || !r.includes(".") || r.startsWith("[") || r.includes(":") || r === "localhost" || r.endsWith(".localhost") || r.endsWith(".local") || r.endsWith(".internal") || os(r));
}
function cs(e, t) {
	if (typeof e != "string" || typeof t != "string") return !1;
	try {
		let n = is(e), r = is(t);
		return n.length === 65 && n[0] === 4 && r.length === 16;
	} catch {
		return !1;
	}
}
async function ls(e) {
	let t = is(e.publicKey);
	if (t.length !== 65 || t[0] !== 4) throw Error("Invalid VAPID public key length");
	let n = rs(t.slice(1, 33)), r = rs(t.slice(33, 65));
	return crypto.subtle.importKey("jwk", {
		kty: "EC",
		crv: "P-256",
		x: n,
		y: r,
		d: e.privateKey.trim(),
		ext: !0
	}, {
		name: "ECDSA",
		namedCurve: "P-256"
	}, !1, ["sign"]);
}
async function us(e, t, n = Math.floor(Date.now() / 1e3)) {
	let r = new URL(e).origin, i = `${rs(ns.encode(JSON.stringify({
		typ: "JWT",
		alg: "ES256"
	})))}.${rs(ns.encode(JSON.stringify({
		aud: r,
		exp: n + es,
		sub: t.subject
	})))}`, a = await ls(t);
	return `vapid t=${i}.${rs(new Uint8Array(await crypto.subtle.sign({
		name: "ECDSA",
		hash: "SHA-256"
	}, a, H(ns.encode(i)))))}, k=${t.publicKey.trim()}`;
}
async function ds(e, t, n, r) {
	let i = await crypto.subtle.importKey("raw", H(t), "HKDF", !1, ["deriveBits"]), a = await crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: H(e),
		info: H(n)
	}, i, r * 8);
	return new Uint8Array(a);
}
async function ec(e, t, n) {
	let r = is(t), i = is(n);
	if (r.length !== 65 || r[0] !== 4) throw Error("Invalid subscriber p256dh key");
	if (i.length !== 16) throw Error("Invalid subscriber auth secret");
	let a = await crypto.subtle.importKey("raw", H(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !1, []), o = await crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveBits"]), s = new Uint8Array(await crypto.subtle.exportKey("raw", o.publicKey)), c = await ds(i, new Uint8Array(await crypto.subtle.deriveBits({
		name: "ECDH",
		public: a
	}, o.privateKey, 256)), as(ns.encode("WebPush: info\0"), r, s), 32), l = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), u = ns.encode("Content-Encoding: aes128gcm\0"), d = ns.encode("Content-Encoding: nonce\0"), f = await ds(l, c, u, 16), p = await ds(l, c, d, 12), m = await crypto.subtle.importKey("raw", H(f), "AES-GCM", !1, ["encrypt"]), h = as(ns.encode(e), new Uint8Array([2])), g = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: H(p),
		tagLength: 128
	}, m, H(h))), _ = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(_.buffer).setUint32(0, 4096, !1), as(l, _, new Uint8Array([s.length]), s, g);
}
async function tc(e, t, n) {
	if (!ss(e.endpoint) || !cs(e.p256dh, e.auth)) return {
		ok: !1,
		status: 400,
		gone: !0
	};
	let r = await ec(JSON.stringify(t), e.p256dh, e.auth), i = await us(e.endpoint, n), a = new AbortController(), o = setTimeout(() => a.abort(), uo);
	try {
		let t = await fetch(e.endpoint, {
			method: "POST",
			headers: {
				Authorization: i,
				"Content-Encoding": "aes128gcm",
				"Content-Type": "application/octet-stream",
				TTL: "86400",
				Urgency: "high"
			},
			body: H(r),
			signal: a.signal
		}), n = t.status;
		return {
			ok: t.ok,
			status: n,
			gone: n === 404 || n === 410
		};
	} catch {
		return {
			ok: !1,
			status: 0,
			gone: !1
		};
	} finally {
		clearTimeout(o);
	}
}
// server/apiRouter.ts
var nc = 3e4, rc = 15, ic = 5, ac = 6e5, oc = 1e4, sc = 2e4, cc = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", lc = "entry.385648377", uc = "https://docs.google.com/forms/d/e/1FAIpQLSf3TzxRcUJpiq05w6cjx1M29V9aOkTOdrA55vOR3QpednA4rw/formResponse", dc = {
	type: "entry.260124546",
	title: "entry.400551896",
	creator: "entry.1010226234"
}, el = {
	Libros: "Libro",
	Películas: "Pelicula",
	Series: "Serie",
	Documentales: "Documental",
	Biografías: "Biografia",
	Historia: "Otro",
	Espiritualidad: "Otro",
	Estudio: "Otro"
};
function tl(e) {
	let t = new URLSearchParams(), n = el[e.category] ?? "Otro", r = e.title.trim(), i = e.category === "Historia" || e.category === "Espiritualidad" || e.category === "Estudio" ? `${r} [${e.category}]` : r, a = e.note.trim(), o = e.username.trim() || "Invitado", s = a ? `${a} | Usuario: @${o}` : `Usuario: @${o}`;
	return t.set(dc.type, n), t.set(dc.title, i), t.set(dc.creator, s), t;
}
async function nl(e) {
	try {
		let t = tl(e);
		return (await fetch(uc, {
			method: "POST",
			headers: {
				"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
				"User-Agent": "EnResumidoRequests/1.0"
			},
			body: t.toString(),
			signal: AbortSignal.timeout(8e3)
		})).ok;
	} catch {
		return !1;
	}
}
var rl = 15, il = 3e5, al = 12e3, ol = /bot\b|crawler|spider|slurp|ahrefs|semrush|mj12bot|dotbot|bingpreview|bytespider|petalbot|gptbot|claudebot|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|headlesschrome|lighthouse|pagespeed|phantomjs|puppeteer|playwright/i;
function sl(e) {
	return !!e && ol.test(e);
}
var cl = 8, ll = 6e5, ul = 20, dl = 6e4, eu = 500, tu = 16384, nu = null, ru = 0, U = /* @__PURE__ */ new Map(), iu = /* @__PURE__ */ new Map(), au = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new Map(), su = function() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = [], s = /* @__PURE__ */ new Map(), c = [], l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), v = [], y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = [], S = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), D = [];
	function O(e, t) {
		return ci(y.get(e) ?? null, S.get(e) ?? null, t);
	}
	function A(e) {
		let t = /* @__PURE__ */ new Set(), n = b.get(e);
		if (n) for (let e of n) t.add(e);
		for (let [n, r] of b) r.has(e) && t.add(n);
		return t;
	}
	let j = null;
	function M(e) {
		let t = e - R, n = {};
		for (let [e, r] of p) r.updatedAt < t ? p.delete(e) : n[r.episodeId] = (n[r.episodeId] ?? 0) + 1;
		return n;
	}
	function N(e) {
		o.unshift({
			...e,
			id: V(),
			createdAt: Date.now()
		}), o.length > ta && (o.length = ta);
	}
	return {
		async getSocialSummary(t) {
			let r = {}, o = [];
			for (let [n, i] of e) i.size > 0 && (r[n] = i.size), t && i.has(t) && o.push(n);
			let s = {}, l = [];
			for (let [e, r] of n) r.size > 0 && (s[e] = r.size), t && r.has(t) && l.push(e);
			let u = {}, d = {};
			for (let [e, n] of a) {
				if (n.size === 0) continue;
				let r = 0;
				for (let [i, a] of n) r += a, t && i === t && (d[e] = a);
				u[e] = eo(r, n.size);
			}
			let f = {};
			for (let e of c) f[e.episodeId] = (f[e.episodeId] ?? 0) + 1;
			let p = {};
			for (let [e, t] of m) p[e] = t.avatarSeed;
			let v = {}, y = {};
			for (let [e, n] of h) {
				let r = {};
				for (let [i, a] of n) if (a.size > 0 && (r[i] = a.size), t && a.has(t)) {
					let t = y[e] ?? [];
					t.includes(i) || t.push(i), y[e] = t;
				}
				Object.keys(r).length > 0 && (v[e] = r);
			}
			let x = t ? Array.from(g.get(t) ?? []) : [], S = t ? Array.from(_.get(t) ?? []) : [], C = t ? Array.from(b.get(t) ?? []) : [], w = t ? Array.from(A(t)) : [], T = t ? O(t, Date.now()) : null, E = Date.now() - aa, D = Array.from(i.entries()).filter(([, e]) => e >= E).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
			return {
				likesByEpisode: r,
				commentsByEpisode: f,
				recommendationsByEpisode: s,
				ratingsByEpisode: u,
				likedEpisodeIds: o,
				recommendedEpisodeIds: l,
				myRatingsByEpisode: d,
				liveListenersByEpisode: M(Date.now()),
				avatarByUserId: p,
				registeredCount: m.size,
				reactionsByEpisode: v,
				myReactionsByEpisode: y,
				followingIds: x,
				favoriteUserIds: S,
				blockedUserIds: C,
				hiddenUserIds: w,
				safety: T,
				viralEpisodeIds: D
			};
		},
		async toggleEpisodeLike(n, r, i, a) {
			let o = e.get(n);
			o || (o = /* @__PURE__ */ new Set(), e.set(n, o));
			let s = t.get(n), c;
			return s || (s = /* @__PURE__ */ new Map(), t.set(n, s)), o.has(r) ? (o.delete(r), s.delete(r), c = !1) : (o.add(r), s.set(r, Date.now()), c = !0, i && N({
				eventType: "like",
				episodeId: n,
				episodeTitle: a ?? "",
				username: i,
				rating: null
			})), {
				episodeId: n,
				liked: c,
				count: o.size
			};
		},
		async toggleEpisodeRecommendation(e, t, i, a) {
			let o = n.get(e);
			o || (o = /* @__PURE__ */ new Set(), n.set(e, o));
			let s = r.get(e), c;
			return s || (s = /* @__PURE__ */ new Map(), r.set(e, s)), o.has(t) ? (o.delete(t), s.delete(t), c = !1) : (o.add(t), s.set(t, Date.now()), c = !0, N({
				eventType: "recommend",
				episodeId: e,
				episodeTitle: a,
				username: i,
				rating: null
			})), {
				episodeId: e,
				recommended: c,
				count: o.size
			};
		},
		async rateEpisode(e, t, n, r, i) {
			let o = a.get(e);
			o || (o = /* @__PURE__ */ new Map(), a.set(e, o)), o.set(t, r);
			let s = 0;
			for (let e of o.values()) s += e;
			return r >= 4 && N({
				eventType: "rating",
				episodeId: e,
				episodeTitle: i,
				username: n,
				rating: r
			}), {
				episodeId: e,
				rating: r,
				stats: eo(s, o.size)
			};
		},
		async listRecentActivity(e = 20) {
			return o.slice(0, Math.max(1, Math.min(40, Math.floor(e))));
		},
		async getUserTasteProfile(e) {
			return s.get(e) ?? null;
		},
		async saveUserTasteProfile(e, t) {
			s.set(e, t);
		},
		async listEpisodeComments(e, t = 50) {
			return c.filter((t) => t.episodeId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addEpisodeComment({ episodeId: e, userId: t, username: n, body: r, episodeTitle: i, parentId: a = null }) {
			let o = null, s = null;
			if (a) {
				let t = c.find((t) => t.id === a && t.episodeId === e);
				t && (o = t.parentId || t.id, s = t.userId);
			}
			let l = {
				id: V(),
				episodeId: e,
				userId: t,
				username: n,
				body: r,
				parentId: o,
				createdAt: Date.now()
			};
			return c.push(l), N({
				eventType: "comment",
				episodeId: e,
				episodeTitle: i ?? "",
				username: n,
				rating: null
			}), {
				comment: l,
				totalCount: c.filter((t) => t.episodeId === e).length,
				parentAuthorId: s
			};
		},
		async deleteEpisodeComment(e, t) {
			let n = c.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = c.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async listTopicRequests(e, t = 60) {
			let n = [];
			for (let t of l.values()) {
				let r = u.get(t.id);
				n.push({
					...t,
					voteCount: r ? r.size : 0,
					votedByMe: !!(e && r?.has(e))
				});
			}
			return n.sort((e, t) => t.voteCount - e.voteCount || t.createdAt - e.createdAt), n.slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async createTopicRequest({ title: e, category: t, note: n, userId: r, username: i }) {
			let a = ui(e);
			for (let e of l.values()) if (ui(e.title) === a) return { duplicate: !0 };
			let o = V(), s = {
				id: o,
				title: e,
				category: t,
				note: n,
				userId: r,
				username: i,
				createdAt: Date.now(),
				fulfilledEpisodeId: null
			};
			return l.set(o, s), u.set(o, /* @__PURE__ */ new Set([r])), {
				duplicate: !1,
				request: {
					...s,
					voteCount: 1,
					votedByMe: !0,
					fulfilledEpisodeId: null
				}
			};
		},
		async toggleTopicVote(e, t) {
			if (!l.has(e)) return null;
			let n = u.get(e), r;
			return n || (n = /* @__PURE__ */ new Set(), u.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				requestId: e,
				voted: r,
				voteCount: n.size
			};
		},
		async deleteTopicRequest(e, t) {
			let n = l.get(e);
			return !n || n.userId !== t ? { deleted: !1 } : (l.delete(e), u.delete(e), { deleted: !0 });
		},
		async upsertPushSubscription({ endpoint: e, p256dh: t, auth: n, userId: r, username: i }) {
			let a = Date.now(), o = d.get(e);
			d.set(e, {
				endpoint: e,
				p256dh: t,
				auth: n,
				userId: r ?? o?.userId ?? null,
				username: i ?? o?.username ?? null,
				categories: o?.categories ?? [],
				socialEnabled: o?.socialEnabled ?? !0,
				createdAt: o?.createdAt ?? a,
				updatedAt: a
			});
		},
		async deletePushSubscription(e) {
			return { deleted: d.delete(e) };
		},
		async getPushSubscriptionByEndpoint(e) {
			return d.get(e) ?? null;
		},
		async listPushSubscriptions(e = 500) {
			return Array.from(d.values()).sort((e, t) => t.updatedAt - e.updatedAt).slice(0, Math.max(1, Math.min(2e3, Math.floor(e))));
		},
		async listPushSubscriptionsByUserIds(e) {
			let t = new Set(e.filter(Boolean));
			return t.size === 0 ? [] : Array.from(d.values()).filter((e) => e.userId && t.has(e.userId));
		},
		async getTopicRequestById(e) {
			let t = l.get(e);
			if (!t) return null;
			let n = u.get(t.id);
			return {
				...t,
				voteCount: n ? n.size : 0,
				votedByMe: !1
			};
		},
		async listRecentEpisodeCommenterIds(e, t, n = 5) {
			let r = /* @__PURE__ */ new Set(), i = [];
			for (let a = c.length - 1; a >= 0 && i.length < n; --a) {
				let n = c[a];
				n.episodeId !== e || n.userId === t || r.has(n.userId) || (r.add(n.userId), i.push(n.userId));
			}
			return i;
		},
		async getKnownPushEpisodeIds() {
			return j ? [...j] : null;
		},
		async setKnownPushEpisodeIds(e) {
			j = Array.from(new Set(e)).slice(0, 500);
		},
		async updatePushPreferences(e, { categories: t, socialEnabled: n }) {
			let r = d.get(e);
			return r ? (r.categories = [...t], r.socialEnabled = n, r.updatedAt = Date.now(), !0) : !1;
		},
		async listPublicEpisodeNotes(e, t = 50) {
			return f.filter((t) => t.episodeId === e).sort((e, t) => e.timestampSeconds - t.timestampSeconds || t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addPublicEpisodeNote({ episodeId: e, userId: t, username: n, timestampSeconds: r, body: i }) {
			let a = {
				id: V(),
				episodeId: e,
				userId: t,
				username: n,
				timestampSeconds: r,
				body: i,
				createdAt: Date.now()
			};
			return f.push(a), a;
		},
		async deletePublicEpisodeNote(e, t) {
			let n = f.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = f.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async getPublicUserStats({ userId: t, username: r }) {
			let i = t?.trim() || null, a = r?.trim() || "";
			if (!i && a) {
				let e = a.toLowerCase(), t = c.find((t) => t.username.toLowerCase() === e), n = Array.from(l.values()).find((t) => t.username.toLowerCase() === e), r = f.find((t) => t.username.toLowerCase() === e), o = t ?? n ?? r;
				o && (i = o.userId, a = o.username);
			}
			if (!i && !a) return null;
			if (!i) return {
				userId: null,
				username: a,
				recommendedEpisodeIds: [],
				commentsCount: 0,
				likesCount: 0,
				requestsCount: 0,
				notesCount: 0
			};
			a ||= c.find((e) => e.userId === i)?.username || "Oyente";
			let o = [];
			for (let [e, t] of n) t.has(i) && o.push(e);
			let s = 0;
			for (let t of e.values()) t.has(i) && (s += 1);
			return {
				userId: i,
				username: a,
				recommendedEpisodeIds: o,
				commentsCount: c.filter((e) => e.userId === i).length,
				likesCount: s,
				requestsCount: Array.from(l.values()).filter((e) => e.userId === i).length,
				notesCount: f.filter((e) => e.userId === i).length
			};
		},
		async listOpenTopicRequests() {
			return Array.from(l.values()).filter((e) => !e.fulfilledEpisodeId).map((e) => ({
				id: e.id,
				title: e.title,
				category: e.category
			}));
		},
		async markTopicRequestFulfilled(e, t) {
			let n = l.get(e);
			n && (n.fulfilledEpisodeId = t);
		},
		async listTopicRequestVoterIds(e) {
			return Array.from(u.get(e) ?? []);
		},
		async setLiveListener({ sessionKey: e, episodeId: t, active: n, nowMs: r }) {
			let i = r ?? Date.now();
			n && t ? p.set(e, {
				episodeId: t,
				updatedAt: i
			}) : p.delete(e);
			let a = M(i);
			return t ? {
				episodeId: t,
				liveCount: a[t] ?? 0
			} : {
				episodeId: null,
				liveCount: 0
			};
		},
		async getLiveListenersByEpisode(e) {
			return M(e ?? Date.now());
		},
		async upsertCommunityProfile({ userId: e, username: t, avatarSeed: n, currentEpisodeId: r, currentEpisodeTitle: i, markActive: a = !0, nowMs: o }) {
			let s = o ?? Date.now(), c = m.get(e), l = c?.avatarSeed ?? (n && si(n) ? n.trim() : L(e || t)), u = r === void 0 ? c?.currentEpisodeId ?? null : r, d = c?.streakDays ?? 0, f = c?.lastListenDay ?? null;
			if (r !== void 0 && r && a) {
				let e = da(d, f, s);
				d = e.streakDays, f = e.listenDay;
			}
			let p = {
				userId: e,
				username: t.trim().slice(0, 40) || "Oyente",
				avatarSeed: l,
				currentEpisodeId: u,
				currentEpisodeTitle: r === void 0 ? c?.currentEpisodeTitle ?? null : i ? i.slice(0, 140) : null,
				lastActiveAt: a ? s : c?.lastActiveAt ?? s,
				createdAt: c?.createdAt ?? s,
				bio: c?.bio ?? "",
				favoriteEpisodeId: c?.favoriteEpisodeId ?? null,
				streakDays: d,
				lastListenDay: f
			};
			return m.set(e, p), p;
		},
		async updateUserAvatar(e, t, n) {
			let r = Date.now(), i = m.get(e);
			return m.set(e, {
				userId: e,
				username: t.trim().slice(0, 40) || i?.username || "Oyente",
				avatarSeed: n,
				currentEpisodeId: i?.currentEpisodeId ?? null,
				currentEpisodeTitle: i?.currentEpisodeTitle ?? null,
				lastActiveAt: r,
				createdAt: i?.createdAt ?? r,
				bio: i?.bio ?? "",
				favoriteEpisodeId: i?.favoriteEpisodeId ?? null,
				streakDays: i?.streakDays ?? 0,
				lastListenDay: i?.lastListenDay ?? null
			}), n;
		},
		async listCommunityListeners(e = 50, t) {
			let n = (t ?? Date.now()) - R, r = Array.from(m.values()).map((e) => ({
				userId: e.userId,
				username: e.username,
				avatarSeed: e.avatarSeed,
				currentEpisodeId: e.currentEpisodeId,
				currentEpisodeTitle: e.currentEpisodeTitle,
				isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= n),
				lastActiveAt: e.lastActiveAt,
				streakDays: e.streakDays,
				bio: e.bio,
				isHost: I(e.username)
			})).sort((e, t) => Number(t.isListeningNow) - Number(e.isListeningNow) || t.lastActiveAt - e.lastActiveAt).slice(0, Math.max(1, Math.min(200, Math.floor(e))));
			return {
				totalRegistered: m.size,
				listeners: r
			};
		},
		async getCommunityProfile({ userId: e, username: t }) {
			if (e?.trim()) return m.get(e.trim()) ?? null;
			if (t?.trim()) {
				let e = t.trim().toLowerCase();
				for (let t of m.values()) if (t.username.toLowerCase() === e) return t;
			}
			return null;
		},
		async toggleEpisodeReaction(e, t, n, r, i) {
			let a = h.get(e);
			a || (a = /* @__PURE__ */ new Map(), h.set(e, a));
			let o = a.get(r), s;
			o || (o = /* @__PURE__ */ new Set(), a.set(r, o)), o.has(t) ? (o.delete(t), s = !1) : (o.add(t), s = !0, n && i && N({
				eventType: "like",
				episodeId: e,
				episodeTitle: i,
				username: n,
				rating: null
			}));
			let c = {};
			for (let [e, t] of a) t.size > 0 && (c[e] = t.size);
			return {
				episodeId: e,
				reaction: r,
				reacted: s,
				counts: c
			};
		},
		async toggleUserFollow(e, t) {
			let n = g.get(e), r;
			n || (n = /* @__PURE__ */ new Set(), g.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0);
			let i = 0;
			for (let e of g.values()) e.has(t) && (i += 1);
			return {
				targetUserId: t,
				following: r,
				followersCount: i
			};
		},
		async getFollowCounts(e, t) {
			let n = 0;
			for (let t of g.values()) t.has(e) && (n += 1);
			let r = g.get(e)?.size ?? 0, i = !!(t && t !== e && g.get(t)?.has(e));
			return {
				followersCount: n,
				followingCount: r,
				isFollowedByMe: i
			};
		},
		async listFollowerIds(e, t = 15) {
			let n = [];
			for (let [r, i] of g) if (i.has(e) && (n.push(r), n.length >= t)) break;
			return n;
		},
		async updateProfileMeta(e, t, { bio: n, favoriteEpisodeId: r }) {
			let i = Date.now(), a = m.get(e);
			return m.set(e, {
				userId: e,
				username: t.trim().slice(0, 40) || a?.username || "Oyente",
				avatarSeed: a?.avatarSeed ?? L(e || t),
				currentEpisodeId: a?.currentEpisodeId ?? null,
				currentEpisodeTitle: a?.currentEpisodeTitle ?? null,
				lastActiveAt: a?.lastActiveAt ?? i,
				createdAt: a?.createdAt ?? i,
				bio: n,
				favoriteEpisodeId: r,
				streakDays: a?.streakDays ?? 0,
				lastListenDay: a?.lastListenDay ?? null
			}), {
				bio: n,
				favoriteEpisodeId: r
			};
		},
		async listClubDebateReplies(e, t = 40) {
			return D.filter((t) => t.topicId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addClubDebateReply({ topicId: e, userId: t, username: n, body: r }) {
			let i = m.get(t), a = {
				id: V(),
				topicId: e,
				userId: t,
				username: n,
				avatarSeed: i?.avatarSeed || L(t || n),
				isHost: I(n),
				body: r,
				createdAt: Date.now()
			};
			return D.unshift(a), a;
		},
		async deleteClubDebateReply(e, t) {
			let n = D.findIndex((n) => n.id === e && n.userId === t);
			return n === -1 ? { deleted: !1 } : (D.splice(n, 1), { deleted: !0 });
		},
		async getCommunityHubData(t, r, i) {
			let a = i ?? Date.now(), o = ai(a), s = a - R, l = t ? Array.from(g.get(t) ?? []) : [], u = new Set(l);
			t && u.add(t);
			let d = (e) => r !== "following" || !!t && u.has(e), p = (e, t) => m.get(e)?.avatarSeed || L(e || t), _ = [];
			for (let t of m.values()) {
				let r = c.filter((e) => e.userId === t.userId).length, i = 0;
				for (let e of n.values()) e.has(t.userId) && (i += 1);
				let a = f.filter((e) => e.userId === t.userId).length, o = 0;
				for (let e of h.values()) for (let n of e.values()) n.has(t.userId) && (o += 1);
				let l = 0;
				for (let n of e.values()) n.has(t.userId) && (l += 1);
				let u = D.filter((e) => e.userId === t.userId).length, d = r * 3 + i * 3 + a * 2 + o + l + u * 2 + t.streakDays * 2;
				_.push({
					userId: t.userId,
					username: t.username,
					avatarSeed: t.avatarSeed,
					isHost: I(t.username),
					score: d,
					streakDays: t.streakDays,
					commentsCount: r,
					recommendationsCount: i,
					notesCount: a,
					isListeningNow: !!(t.currentEpisodeId && t.lastActiveAt >= s)
				});
			}
			_.sort((e, t) => {
				if (t.score !== e.score) return t.score - e.score;
				let n = m.get(e.userId)?.lastActiveAt ?? 0;
				return (m.get(t.userId)?.lastActiveAt ?? 0) - n;
			});
			let v = c.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => d(e.userId)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: p(e.userId, e.username),
				isHost: I(e.username),
				body: e.body,
				createdAt: e.createdAt
			})), y = f.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => d(e.userId)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: p(e.userId, e.username),
				isHost: I(e.username),
				timestampSeconds: e.timestampSeconds,
				body: e.body,
				createdAt: e.createdAt
			})), b = D.filter((e) => e.topicId === o.topicId).sort((e, t) => t.createdAt - e.createdAt).slice(0, 30).map((e) => ({
				...e,
				avatarSeed: p(e.userId, e.username),
				isHost: I(e.username)
			}));
			return {
				debate: {
					...o,
					replies: b
				},
				podium: _.slice(0, 5),
				recentComments: v,
				recentNotes: y,
				followingIds: l,
				filter: r
			};
		},
		async toggleFavoriteUser(e, t) {
			let n = _.get(e);
			return n || (n = /* @__PURE__ */ new Set(), _.set(e, n)), n.has(t) ? (n.delete(t), {
				targetUserId: t,
				favorited: !1
			}) : (n.add(t), {
				targetUserId: t,
				favorited: !0
			});
		},
		async isFavoriteUser(e, t) {
			return !!_.get(e)?.has(t);
		},
		async createRoomInvite(e) {
			let t = e.nowMs ?? Date.now(), n = v.find((t) => t.roomId === e.roomId && t.fromUserId === e.fromUserId && t.toUserId === e.toUserId && t.status === "pending");
			if (n) return n.episodeId = e.episodeId, n.episodeTitle = e.episodeTitle, n.fromUsername = e.fromUsername, n.fromAvatarSeed = e.fromAvatarSeed, n.createdAt = t, { ...n };
			let r = {
				id: V(),
				roomId: e.roomId,
				episodeId: e.episodeId,
				episodeTitle: e.episodeTitle,
				fromUserId: e.fromUserId,
				fromUsername: e.fromUsername,
				fromAvatarSeed: e.fromAvatarSeed,
				toUserId: e.toUserId,
				status: "pending",
				createdAt: t,
				respondedAt: null
			};
			return v.unshift(r), { ...r };
		},
		async listPendingRoomInvites(e, t) {
			let n = (t ?? Date.now()) - ra;
			return v.filter((t) => t.toUserId === e && t.status === "pending" && t.createdAt >= n).sort((e, t) => t.createdAt - e.createdAt).slice(0, 10).map((e) => ({ ...e }));
		},
		async respondRoomInvite(e, t, n, r) {
			let i = r ?? Date.now(), a = v.find((n) => n.id === e && n.toUserId === t);
			return a ? (a.status = n, a.respondedAt = i, { ...a }) : null;
		},
		async getUserSafetyStatus(e, t) {
			return O(e, t ?? Date.now());
		},
		async saveSafetyConsent(e) {
			let t = e.nowMs ?? Date.now(), n = y.get(e.userId);
			return n && !n.isAdult ? {
				ok: !1,
				error: "Esta cuenta quedó registrada como menor de 18 años y no puede acceder a salas de voz."
			} : (y.set(e.userId, {
				isAdult: n ? n.isAdult : e.isAdult,
				birthYear: n ? n.birthYear : e.birthYear,
				birthMonth: n ? n.birthMonth : e.birthMonth,
				birthDay: n ? n.birthDay : e.birthDay,
				termsVersion: e.termsVersion,
				acceptedAt: t,
				ipHash: e.ipHash,
				userAgent: e.userAgent
			}), {
				ok: !0,
				safety: O(e.userId, t)
			});
		},
		async blockUser(e, t) {
			if (!e || !t || e === t) return;
			let n = b.get(e);
			n || (n = /* @__PURE__ */ new Set(), b.set(e, n)), n.add(t);
		},
		async unblockUser(e, t) {
			b.get(e)?.delete(t);
		},
		async listBlockedUsers(e) {
			return Array.from(b.get(e) ?? []).map((e) => {
				let t = m.get(e);
				return {
					userId: e,
					username: t?.username || "Usuario bloqueado",
					avatarSeed: t?.avatarSeed || L(e),
					createdAt: Date.now()
				};
			});
		},
		async listHiddenUserIds(e) {
			return Array.from(A(e));
		},
		async isBlockedBetween(e, t) {
			return !!(b.get(e)?.has(t) || b.get(t)?.has(e));
		},
		async createUserReport(e) {
			let t = e.nowMs ?? Date.now(), n = V();
			x.unshift({
				id: n,
				reporterId: e.reporterId,
				reporterUsername: e.reporterUsername,
				reportedUserId: e.reportedUserId,
				reportedUsername: e.reportedUsername,
				reason: e.reason,
				details: e.details,
				roomId: e.roomId,
				episodeId: e.episodeId,
				createdAt: t
			});
			let r = b.get(e.reporterId);
			r || (r = /* @__PURE__ */ new Set(), b.set(e.reporterId, r)), r.add(e.reportedUserId);
			let i = S.get(e.reportedUserId), a = i?.lastSanctionAt ?? 0, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
			for (let t of x) t.reportedUserId === e.reportedUserId && (s.add(t.reporterId), t.createdAt > a && o.add(t.reporterId));
			let c = k({
				prevStrikeCount: i?.strikeCount ?? 0,
				uniqueReportersInWindow: o.size,
				nowMs: t
			});
			return c.triggered && S.set(e.reportedUserId, {
				strikeCount: c.strikeCount,
				voiceBannedUntil: c.voiceBannedUntil,
				permanent: c.permanent,
				lastSanctionAt: t,
				reason: `Modo Solo automático (${c.durationLabel}) por acumulación de ${o.size} reportes de usuarios distintos.`,
				updatedAt: t
			}), {
				reportId: n,
				autoBlocked: !0,
				uniqueReportersInWindow: o.size,
				totalUniqueReporters: s.size,
				sanctionTriggered: c.triggered,
				sanctionDurationLabel: c.durationLabel,
				safety: O(e.reportedUserId, t)
			};
		},
		async listRecentReportsForAdmin(e = 50) {
			return x.slice(0, Math.max(1, Math.min(100, e))).map((e) => {
				let t = new Set(x.filter((t) => t.reportedUserId === e.reportedUserId).map((e) => e.reporterId)).size, n = S.get(e.reportedUserId) ?? null;
				return {
					...e,
					uniqueReportsCount: t,
					sanction: n ? {
						strikeCount: n.strikeCount,
						permanent: n.permanent,
						voiceBannedUntil: n.voiceBannedUntil,
						reason: n.reason
					} : null
				};
			});
		},
		async applyAdminSanction(e, t, n, r) {
			let i = r ?? Date.now();
			return t === "clear" ? (S.delete(e), O(e, i)) : (S.set(e, {
				strikeCount: t === "solo-30d" ? 1 : t === "solo-60d" ? 2 : 3,
				voiceBannedUntil: t === "solo-30d" ? i + C : t === "solo-60d" ? i + w : null,
				permanent: t === "permanent",
				lastSanctionAt: i,
				reason: n.slice(0, 180),
				updatedAt: i
			}), O(e, i));
		},
		async upsertPublicRoom(e) {
			let t = e.nowMs ?? Date.now(), n = E.get(e.roomId), r = {
				roomId: e.roomId,
				hostUserId: e.hostUserId,
				hostUsername: e.hostUsername,
				hostAvatarSeed: e.hostAvatarSeed,
				episodeId: e.episodeId,
				episodeTitle: e.episodeTitle,
				topic: e.topic,
				peerCount: Math.max(1, Math.min(50, Math.floor(e.peerCount || 1))),
				maxPeers: 50,
				isLocked: e.isLocked,
				createdAt: n?.createdAt ?? t,
				updatedAt: t
			};
			return E.set(e.roomId, r), { ...r };
		},
		async closePublicRoom(e, t) {
			let n = E.get(e);
			n && n.hostUserId === t && E.delete(e);
		},
		async listActivePublicRooms(e, t) {
			let n = (t ?? Date.now()) - T, r = e ? A(e) : /* @__PURE__ */ new Set(), i = [];
			for (let [e, t] of E) t.updatedAt < n ? E.delete(e) : t.isLocked || t.peerCount >= t.maxPeers || r.has(t.hostUserId) || i.push({ ...t });
			return i.sort((e, t) => t.updatedAt - e.updatedAt), i.slice(0, 30);
		},
		async evaluateAndRecordViralEpisode({ episodeId: a, episodeTitle: o, nowMs: s }) {
			let c = s ?? Date.now(), l = c - ia, u = /* @__PURE__ */ new Set(), d = t.get(a);
			if (d) for (let [e, t] of d) t >= l && u.add(e);
			let f = r.get(a);
			if (f) for (let [e, t] of f) t >= l && u.add(e);
			let p = u.size;
			if (p < 5) return {
				triggered: !1,
				recentUniqueCount: p,
				excludeUserIds: []
			};
			let m = i.get(a) ?? 0;
			if (m > 0 && c - m < 6048e5) return {
				triggered: !1,
				recentUniqueCount: p,
				excludeUserIds: []
			};
			i.set(a, c), N({
				eventType: "viral",
				episodeId: a,
				episodeTitle: o || "",
				username: "Comunidad",
				rating: p
			});
			let h = /* @__PURE__ */ new Set();
			for (let t of e.get(a) ?? []) h.add(t);
			for (let e of n.get(a) ?? []) h.add(e);
			return {
				triggered: !0,
				recentUniqueCount: p,
				excludeUserIds: Array.from(h)
			};
		},
		async listRecentViralEpisodeIds(e) {
			let t = (e ?? Date.now()) - aa;
			return Array.from(i.entries()).filter(([, e]) => e >= t).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
		},
		async getListenerRankings(e, t = 10, n) {
			let r = Math.max(1, Math.min(50, Math.floor(t))), i = (await this.getCommunityHubData(e, "all", n)).podium, a = i.slice(0, r), o = null;
			if (e) {
				let t = i.findIndex((t) => t.userId === e);
				if (t >= 0) {
					let e = i[t], n = t > 0 ? i[t - 1] : null;
					o = {
						rank: t + 1,
						totalRanked: i.length,
						score: e.score,
						streakDays: e.streakDays,
						nextRankScore: n ? n.score : null,
						nextRankUsername: n ? n.username : null
					};
				} else o = {
					rank: i.length + 1,
					totalRanked: i.length + 1,
					score: 0,
					streakDays: 0,
					nextRankScore: i.length > 0 ? i[i.length - 1].score : null,
					nextRankUsername: i.length > 0 ? i[i.length - 1].username : null
				};
			}
			return {
				podium: a,
				myRank: o
			};
		}
	};
}();
function cu(e, t) {
	let n = Date.now();
	if (ou.size > eu) for (let [e, t] of ou) t.resetAt <= n && ou.delete(e);
	let r = ou.get(e);
	return !r || r.resetAt <= n ? (ou.set(e, {
		count: 1,
		resetAt: n + ac
	}), !0) : r.count >= t ? !1 : (r.count += 1, !0);
}
function W(e) {
	let t = e.VAPID_PUBLIC_KEY?.trim() || "", n = e.VAPID_PRIVATE_KEY?.trim() || "";
	return !t || !n ? null : {
		publicKey: t,
		privateKey: n,
		subject: e.VAPID_SUBJECT?.trim() || "mailto:hola@enresumido.com"
	};
}
async function lu(e, t) {
	let n = W(e);
	if (!n) return {
		checked: !1,
		added: 0,
		sent: 0,
		removed: 0
	};
	let r = K(e), i = t ?? await ud(!0), a = i.episodes.map((e) => e.id);
	if (a.length === 0) return {
		checked: !0,
		added: 0,
		sent: 0,
		removed: 0
	};
	let o = await r.getKnownPushEpisodeIds();
	if (o === null) return await r.setKnownPushEpisodeIds(a), {
		checked: !0,
		added: 0,
		sent: 0,
		removed: 0
	};
	let s = new Set(o), c = i.episodes.filter((e) => !s.has(e.id));
	if (c.length === 0) return {
		checked: !0,
		added: 0,
		sent: 0,
		removed: 0
	};
	await r.setKnownPushEpisodeIds(Array.from(/* @__PURE__ */ new Set([...a, ...o])));
	let l = await r.listPushSubscriptions(1e3), u = 0, d = 0;
	if (l.length > 0) for (let e = 0; e < l.length; e += 20) {
		let t = l.slice(e, e + 20), i = await Promise.all(t.map(async (e) => {
			let t = e.categories.length === 0 ? c : c.filter((t) => e.categories.includes(t.category));
			if (t.length === 0) return {
				ok: !1,
				status: 0,
				gone: !1
			};
			let i = t[0], a = await tc(e, {
				title: t.length === 1 ? "¡Nuevo audio disponible!" : `${t.length} nuevos audios en EnResumido`,
				body: t.length === 1 ? i.title : `${i.title} y ${t.length - 1} más ya están disponibles.`,
				url: `/?ep=${encodeURIComponent(i.id)}`,
				episodeId: i.id,
				tag: `er-new-${i.id}`
			}, n);
			return a.gone && await r.deletePushSubscription(e.endpoint), a;
		}));
		for (let e of i) e.ok && (u += 1), e.gone && (d += 1);
	}
	try {
		let t = await r.listOpenTopicRequests();
		for (let n of c) for (let i of t) if (so(n.title, i.title)) {
			await r.markTopicRequestFulfilled(i.id, n.id);
			let t = await r.listTopicRequestVoterIds(i.id);
			t.length > 0 && await G(e, t, {
				title: "¡Tu pedido ya está disponible!",
				body: `«${n.title}» ya fue publicado en EnResumido.`,
				url: `/?ep=${encodeURIComponent(n.id)}`,
				episodeId: n.id,
				tag: `er-fulfilled-${i.id}`
			});
		}
	} catch {}
	return {
		checked: !0,
		added: c.length,
		sent: u,
		removed: d
	};
}
async function G(e, t, n) {
	let r = W(e);
	if (!r || t.length === 0) return;
	let i = K(e), a = (await i.listPushSubscriptionsByUserIds(t)).filter((e) => e.socialEnabled !== !1);
	a.length !== 0 && await Promise.all(a.map(async (e) => {
		(await tc(e, n, r)).gone && await i.deletePushSubscription(e.endpoint);
	}));
}
async function uu(e, t, n, r) {
	let i = await t.evaluateAndRecordViralEpisode({
		episodeId: n,
		episodeTitle: r
	});
	if (!i.triggered) return {
		viralTriggered: !1,
		sent: 0
	};
	let a = W(e);
	if (!a) return {
		viralTriggered: !0,
		sent: 0
	};
	let o = new Set(i.excludeUserIds), s = (await t.listPushSubscriptions(1e3)).filter((e) => e.socialEnabled !== !1 && (!e.userId || !o.has(e.userId))), c = 0;
	for (let e = 0; e < s.length; e += 20) {
		let o = s.slice(e, e + 20), l = await Promise.all(o.map(async (e) => {
			let o = await tc(e, {
				title: "🔥 ¡Se volvió viral en EnResumido!",
				body: `${i.recentUniqueCount} oyentes están recomendando «${r || "este resumen"}». ¡Escúchalo ahora!`,
				url: `/?ep=${encodeURIComponent(n)}`,
				episodeId: n,
				tag: `er-viral-${n}`
			}, a);
			return o.gone && await t.deletePushSubscription(e.endpoint), o;
		}));
		for (let e of l) e.ok && (c += 1);
	}
	return {
		viralTriggered: !0,
		sent: c
	};
}
function du(e) {
	return e.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/cfk_[A-Za-z0-9_-]{12,}/g, "[REDACTED_CF_KEY]").replace(/(__Host-)?enresumido_session=[^;\s"']+/gi, "$1enresumido_session=[REDACTED]").replace(/("pin"\s*:\s*)"[^"]*"/gi, "$1\"[REDACTED]\"").replace(/\b(pin=)[^&\s]+/gi, "$1[REDACTED]");
}
function ed(e) {
	let t = Date.now();
	if (au.size > eu) for (let [e, n] of au) n.resetAt <= t && au.delete(e);
	let n = au.get(e);
	return !n || n.resetAt <= t ? (au.set(e, {
		count: 1,
		resetAt: t + il
	}), !0) : n.count >= rl ? !1 : (n.count += 1, !0);
}
function td(e, t) {
	let n = (e, t = 2e3) => typeof e == "string" ? du(e).trim().slice(0, t) : "", r = t.cf ?? {}, i = String(r.country ?? t.headers.get("cf-ipcountry") ?? "desconocido"), a = String(r.city ?? "desconocida"), o = String(r.region ?? ""), s = String(r.colo ?? "desconocido"), c = String(r.asOrganization ?? "desconocida"), l = r.asn ? `AS${String(r.asn)}` : "", u = t.headers.get("cf-ray") ?? "n/a", d = n(e.type, 60) || "unknown", f = n(e.message, 2e3), p = n(e.stack, 3500), m = n(e.username, 60) || "Invitado", h = n(e.url, 500) || "n/a", g = n(e.clientTime, 80) || "n/a", _ = n(e.timezone, 80) || "n/a", v = n(e.userAgent ?? t.headers.get("user-agent"), 400) || "n/a", y = n(e.viewport, 60) || "n/a", b = typeof e.dpr == "number" ? String(e.dpr) : "n/a", x = e.pwaStandalone === !0 ? "Sí (App instalada)" : "No (Navegador)", S = e.online === !1 ? "Offline" : "Online", C = n(e.swState, 160) || "n/a", w = e.connection && typeof e.connection == "object" ? du(JSON.stringify(e.connection)).slice(0, 300) : "n/a", T = e.extra && typeof e.extra == "object" ? du(JSON.stringify(e.extra, null, 2)).slice(0, 1800) : "", E = Array.isArray(e.breadcrumbs) ? e.breadcrumbs.slice(-20).map((e) => du(String(e)).slice(0, 220)).join("\n") : "", D = [
		"=== REPORTE DE BUG ENRESUMIDO ===",
		`[TIPO DE BUG]: ${d}`,
		`[MENSAJE]: ${f}`,
		"",
		"[FECHA Y HORA]",
		`- Servidor (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
		`- Cliente: ${g} (TZ: ${_})`,
		"",
		"[UBICACIÓN Y OPERADORA (Cloudflare)]",
		`- País / Ciudad: ${i} / ${a}${o ? ` (${o})` : ""}`,
		`- Operadora (ISP): ${c}${l ? ` (${l})` : ""}`,
		`- Nodo CDN: ${s} | CF-Ray: ${u}`,
		"",
		"[USUARIO Y RUTA]",
		`- Usuario: ${m}`,
		`- URL: ${h}`,
		`- Modo PWA: ${x}`,
		"",
		"[DISPOSITIVO Y RED]",
		`- User-Agent: ${v}`,
		`- Pantalla: ${y} (DPR: ${b})`,
		`- Estado: ${S} | Red: ${w}`,
		`- Service Worker: ${C}`
	];
	return p && D.push("", "[STACK TRACE]", p), T && D.push("", "[DETALLE TÉCNICO EXTRA]", T), E && D.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", E), D.join("\n").slice(0, al);
}
function K(e) {
	return e.DB ? lo(e.DB) : su;
}
function nd(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function q(e, t = 200, n) {
	let r = nd({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function rd(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function id(e, t, n, r) {
	if (!(r === "POST" || r === "DELETE" || n.startsWith("/api/account/") || n === "/api/stream")) return !1;
	let i = e.headers.get("sec-fetch-site")?.trim().toLowerCase(), a = e.headers.get("sec-fetch-mode")?.trim().toLowerCase();
	if (n === "/api/stream") return !!(a === "navigate" || i && i !== "same-origin");
	if (i && i !== "same-origin" && i !== "none") return !0;
	if (r === "POST" || r === "DELETE") {
		let n = e.headers.get("origin")?.trim();
		if (n && n !== t.origin) return !0;
	}
	return !1;
}
function J(e) {
	let t = e.headers.get("cf-connecting-ip");
	if (t) return t.trim();
	let n = e.headers.get("x-forwarded-for");
	return n ? n.split(",")[0].trim() : "local";
}
function ad(e) {
	if (!(U.size <= eu)) {
		for (let [t, n] of U) n.resetAt <= e && U.delete(t);
		if (U.size > eu) {
			let e = U.size - eu, t = 0;
			for (let n of U.keys()) if (U.delete(n), (t += 1) >= e) break;
		}
	}
}
function od(e) {
	let t = Date.now();
	ad(t);
	let n = U.get(e);
	return !n || n.resetAt <= t ? (U.set(e, {
		count: 1,
		resetAt: t + ll
	}), !0) : n.count >= cl ? !1 : (n.count += 1, !0);
}
function sd(e) {
	U.delete(e);
}
function Y(e) {
	let t = Date.now();
	if (iu.size > eu) for (let [e, n] of iu) n.resetAt <= t && iu.delete(e);
	let n = iu.get(e);
	return !n || n.resetAt <= t ? (iu.set(e, {
		count: 1,
		resetAt: t + dl
	}), !0) : n.count >= ul ? !1 : (n.count += 1, !0);
}
async function X(e, t) {
	let n = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!n) return null;
	let r = un(e.headers.get("cookie"));
	if (!r) return null;
	let i = await cn(r, an(n, t.SESSION_SECRET));
	return i ? {
		userId: i.cid,
		username: i.name
	} : null;
}
function cd(e) {
	let t = et(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: ne(r),
		history: t
	};
}
function ld(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: P(t.listened),
		saved: P(t.saved),
		downloaded: P(t.downloaded)
	};
}
async function Z(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > tu) return null;
		let n = await e.text();
		if (n.length > tu) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function ud(t = !1) {
	let n = Date.now();
	if (!t && nu && n - ru < nc) return nu;
	try {
		let r = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		t && (r["Cache-Control"] = "no-cache", r.Pragma = "no-cache");
		let i = await fetch(e, {
			headers: r,
			signal: AbortSignal.timeout(oc)
		});
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = m(await i.text(), e);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return nu = a, ru = n, a;
	} catch (e) {
		if (nu) return nu;
		throw e;
	}
}
async function dd(e, t, n) {
	let r = new URL(e.url), { pathname: i } = r, a = e.method.toUpperCase(), o = t.LOYVERSE_API_TOKEN?.trim() || "", s = rd(e, r);
	if (id(e, r, i, a)) return q({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (i === "/api/health" && a === "GET") return q({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!o,
			socialDb: !!t.DB,
			pushConfigured: !!W(t)
		}
	});
	if (i === "/api/push/public-key" && a === "GET") {
		let e = W(t);
		return new Response(JSON.stringify({
			enabled: !!e,
			publicKey: e ? e.publicKey : null
		}), {
			status: 200,
			headers: new Headers({
				"Content-Type": "application/json; charset=utf-8",
				"Cache-Control": "public, max-age=300",
				"X-Content-Type-Options": "nosniff",
				"Referrer-Policy": "strict-origin-when-cross-origin",
				"Cross-Origin-Resource-Policy": "same-origin"
			})
		});
	}
	if (i === "/api/push/subscribe" && a === "POST") {
		if (!cu(`sub:${J(e)}`, rc)) return q({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		if (!W(t)) return q({ error: "Notificaciones push no configuradas." }, 503);
		let n = await Z(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "", i = n?.keys && typeof n.keys == "object" ? n.keys : null, a = typeof i?.p256dh == "string" ? i.p256dh.trim() : "", o = typeof i?.auth == "string" ? i.auth.trim() : "";
		if (!ss(r) || !cs(a, o)) return q({ error: "Suscripción de notificaciones inválida." }, 400);
		let s = await X(e, t);
		return await K(t).upsertPushSubscription({
			endpoint: r,
			p256dh: a,
			auth: o,
			userId: s?.userId ?? null,
			username: s?.username ?? null
		}), q({
			ok: !0,
			subscribed: !0
		});
	}
	if (i === "/api/push/unsubscribe" && a === "POST") {
		if (!cu(`unsub:${J(e)}`, rc)) return q({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		let n = await Z(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		return ss(r) ? (await K(t).deletePushSubscription(r), q({
			ok: !0,
			subscribed: !1
		})) : q({ error: "Dirección de suscripción inválida." }, 400);
	}
	if (i === "/api/push/preferences" && a === "GET") {
		let e = r.searchParams.get("endpoint")?.trim() || "";
		if (!ss(e)) return q({ error: "Dirección inválida." }, 400);
		let n = await K(t).getPushSubscriptionByEndpoint(e);
		return q(n ? {
			categories: n.categories ?? [],
			socialEnabled: n.socialEnabled !== !1
		} : {
			categories: [],
			socialEnabled: !0
		});
	}
	if (i === "/api/push/preferences" && a === "POST") {
		if (!cu(`prefs:${J(e)}`, rc)) return q({ error: "Demasiados cambios seguidos. Espera un momento." }, 429);
		let n = await Z(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		if (!ss(r)) return q({ error: "Dirección de suscripción inválida." }, 400);
		let i = ao(n?.categories), a = n?.socialEnabled !== !1;
		return await K(t).updatePushPreferences(r, {
			categories: i,
			socialEnabled: a
		}) ? q({
			ok: !0,
			categories: i,
			socialEnabled: a
		}) : q({ error: "Dispositivo no suscrito." }, 404);
	}
	if (i === "/api/push/test" && a === "POST") {
		if (!cu(`test:${J(e)}`, ic)) return q({ error: "Espera unos minutos antes de enviar otra prueba." }, 429);
		let n = W(t);
		if (!n) return q({ error: "Notificaciones push no configuradas." }, 503);
		let r = await Z(e), i = typeof r?.endpoint == "string" ? r.endpoint.trim() : "";
		if (!ss(i)) return q({ error: "Dirección de suscripción inválida." }, 400);
		let a = K(t), o = await a.getPushSubscriptionByEndpoint(i);
		if (!o) return q({ error: "Este dispositivo aún no está suscrito." }, 404);
		let s = await tc(o, {
			title: "Notificaciones activas en EnResumido",
			body: "Te avisaremos apenas se publique un nuevo audio, aunque la app esté cerrada.",
			url: "/",
			tag: "er-test-push"
		}, n);
		return s.gone ? (await a.deletePushSubscription(i), q({
			ok: !1,
			gone: !0,
			error: "Tu suscripción expiró. Vuelve a activarla."
		}, 410)) : q({
			ok: s.ok,
			status: s.status
		}, s.ok ? 200 : 502);
	}
	if (i === "/api/telemetry/bug" && a === "POST") {
		if (sl(e.headers.get("User-Agent") ?? "")) return q({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		if (!ed(`bug:${J(e)}`)) return q({ error: "Límite de reportes alcanzado." }, 429);
		let n = await Z(e);
		if (!n) return q({ error: "Reporte inválido." }, 400);
		if (typeof n.userAgent == "string" && sl(n.userAgent)) return q({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		let r = typeof n.type == "string" ? n.type.trim() : "", i = typeof n.message == "string" ? n.message.trim() : "";
		if (!r || r.length > 60 || !i || i.length > 2e3) return q({ error: "Faltan campos obligatorios del reporte." }, 400);
		let a = td(n, e), o = !1;
		if (t.DISABLE_BUG_FORWARDING) o = !0;
		else try {
			let e = new URLSearchParams();
			e.set(lc, a), o = (await fetch(cc, {
				method: "POST",
				headers: {
					"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
					"User-Agent": "EnResumidoTelemetry/1.0"
				},
				body: e.toString(),
				signal: AbortSignal.timeout(8e3)
			})).ok;
		} catch {
			o = !1;
		}
		return q({
			ok: !0,
			forwarded: o,
			...t.DISABLE_BUG_FORWARDING ? { preview: a } : {}
		});
	}
	if (i === "/api/feed" && a === "GET") {
		let e = r.searchParams.get("refresh") === "1", i = globalThis.caches?.default, a = new Request(new URL("/api/feed?v=2", r.origin).toString(), { method: "GET" });
		if (!e && i) try {
			let e = await i.match(a);
			if (e) return e;
		} catch {}
		try {
			let r = await ud(e);
			e && t.DB && W(t) && n?.waitUntil && n.waitUntil(lu(t, r).catch(() => void 0));
			let o = {
				...r,
				channel: {
					...r.channel,
					link: "",
					feedUrl: ""
				},
				episodes: r.episodes.map((e) => ({
					...e,
					episodeUrl: ""
				}))
			}, s = new Response(JSON.stringify(o), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=60, s-maxage=120, stale-while-revalidate=300",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (i) try {
				await i.put(a, s.clone());
			} catch {}
			return s;
		} catch {
			return q({ error: "No se pudo cargar el catálogo de EnResumido. Inténtalo de nuevo." }, 502);
		}
	}
	if (i === "/api/stream" && a === "GET") {
		if (o) {
			let n = an(o, t.SESSION_SECRET), r = un(e.headers.get("cookie"));
			if (!(r && await cn(r, n))) return q({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let n = r.searchParams.get("id")?.trim();
		if (!n) return q({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await ud(!1)).episodes.find((e) => e.id === n);
			if (!e) return q({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(sc)
			});
			if (!t.ok || !t.body) return q({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let r = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return q({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = nd({
				"Content-Type": r || e.audioType || "audio/mp4",
				"Content-Disposition": "inline",
				"Cache-Control": "private, no-store"
			}), a = t.headers.get("content-length");
			return a && i.set("Content-Length", a), new Response(t.body, {
				status: 200,
				headers: i
			});
		} catch {
			return q({ error: "Error al preparar el audio para escucha offline." }, 502);
		}
	}
	if (i === "/api/auth/logout" && a === "POST") return q({ ok: !0 }, 200, {
		setCookies: er(s),
		clearSiteData: !0
	});
	if (i === "/api/bootstrap" && a === "GET") {
		let n = K(t), i = r.searchParams.get("scope") === "public", a = globalThis.caches?.default, o = new Request(new URL("/api/bootstrap?scope=public&v=1", r.origin).toString(), { method: "GET" });
		if (i && a) try {
			let e = await a.match(o);
			if (e) return e;
		} catch {}
		let s = async () => {
			let [e, t, r, i, a] = await Promise.all([
				n.getSocialSummary(null),
				n.listCommunityListeners(60),
				n.listActivePublicRooms(null),
				n.listRecentActivity(20),
				n.getListenerRankings(null, 10)
			]);
			return {
				scope: "public",
				summary: e,
				community: t,
				publicRooms: r,
				leaderboard: a,
				activity: {
					events: i,
					liveListenersByEpisode: e.liveListenersByEpisode ?? {},
					serverTime: Date.now()
				}
			};
		};
		if (i) {
			let e = await s(), t = new Response(JSON.stringify(e), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (a) try {
				await a.put(o, t.clone());
			} catch {}
			return t;
		}
		let c = await X(e, t);
		if (!c) return q(await s());
		let [l, u, d, f, p, m, h, g] = await Promise.all([
			n.getSocialSummary(c.userId),
			n.listCommunityListeners(60),
			n.listActivePublicRooms(c.userId),
			n.listRecentActivity(20),
			n.listPendingRoomInvites(c.userId),
			n.listBlockedUsers(c.userId),
			n.getUserTasteProfile(c.userId),
			n.getListenerRankings(c.userId, 10)
		]), _ = l.safety?.blockedReason === "underage" ? [] : d, v = null;
		if (h) try {
			v = JSON.parse(h);
		} catch {
			v = null;
		}
		return q({
			scope: "user",
			summary: l,
			community: u,
			publicRooms: _,
			leaderboard: g,
			activity: {
				events: f,
				liveListenersByEpisode: l.liveListenersByEpisode ?? {},
				serverTime: Date.now()
			},
			pendingRoomInvites: p,
			blockedUsers: m,
			isAdmin: I(c.username),
			tasteProfile: v
		});
	}
	if (i.startsWith("/api/social/")) {
		let s = K(t), c = J(e);
		if (i === "/api/social/summary" && a === "GET") {
			let n = await X(e, t);
			return q(await s.getSocialSummary(n?.userId ?? null));
		}
		if (i === "/api/social/listening" && a === "GET") {
			let e = globalThis.caches?.default, t = new Request(new URL("/api/social/listening?v=1", r.origin).toString(), { method: "GET" });
			if (e) try {
				let n = await e.match(t);
				if (n) return n;
			} catch {}
			let n = await s.getLiveListenersByEpisode(), i = new Response(JSON.stringify({ liveListenersByEpisode: n }), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=10, s-maxage=10",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (e) try {
				await e.put(t, i.clone());
			} catch {}
			return i;
		}
		if (i === "/api/social/listening" && a === "POST") {
			let n = await Z(e), r = oa(n?.sessionKey);
			if (!r) return q({ error: "Sesión de escucha inválida." }, 400);
			if (!Y(`listen:${r.slice(0, 24)}:${c}`)) return q({ error: "Demasiadas actualizaciones de escucha." }, 429);
			let i = n?.active === !0, a = n?.episodeId, o = a == null || a === "" ? null : z(a);
			if (i && !o) return q({ error: "Episodio inválido." }, 400);
			let l = await s.setLiveListener({
				sessionKey: r,
				episodeId: o,
				active: i
			}), u = n?.updateProfile !== !1;
			if (i && o && u) {
				let r = await X(e, t);
				if (r) {
					let e = B(n?.episodeTitle) || null;
					await s.upsertCommunityProfile({
						userId: r.userId,
						username: r.username,
						currentEpisodeId: o,
						currentEpisodeTitle: e,
						markActive: !0
					}).catch(() => void 0);
				}
			}
			return q({
				ok: !0,
				...l
			});
		}
		if (i === "/api/social/community" && a === "GET") {
			let e = globalThis.caches?.default, t = new Request(new URL("/api/social/community?v=1", r.origin).toString(), { method: "GET" });
			if (e) try {
				let n = await e.match(t);
				if (n) return n;
			} catch {}
			let n = await s.listCommunityListeners(60), i = new Response(JSON.stringify(n), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (e) try {
				await e.put(t, i.clone());
			} catch {}
			return i;
		}
		if (i === "/api/social/avatar" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para cambiar tu foto de perfil." }, 401);
			if (!Y(`avatar:${n.userId}:${c}`)) return q({ error: "Espera unos segundos antes de volver a cambiar tu avatar." }, 429);
			let r = sa((await Z(e))?.avatarSeed);
			return r ? q({
				ok: !0,
				avatarSeed: await s.updateUserAvatar(n.userId, n.username, r)
			}) : q({ error: "Semilla de avatar inválida." }, 400);
		}
		if (i === "/api/social/likes" && a === "POST") {
			let r = await X(e, t);
			if (!r) return q({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!Y(`like:${r.userId}:${c}`)) return q({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await Z(e), a = z(i?.episodeId);
			if (!a) return q({ error: "Episodio inválido." }, 400);
			let o = B(i?.episodeTitle), l = await s.toggleEpisodeLike(a, r.userId, r.username, o);
			if (l.liked) {
				let e = uu(t, s, a, o).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				n?.waitUntil ? n.waitUntil(e) : await e;
			}
			return q(l);
		}
		if (i === "/api/social/recommendations" && a === "POST") {
			let r = await X(e, t);
			if (!r) return q({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!Y(`rec:${r.userId}:${c}`)) return q({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await Z(e), a = z(i?.episodeId);
			if (!a) return q({ error: "Episodio inválido." }, 400);
			let o = B(i?.episodeTitle), l = await s.toggleEpisodeRecommendation(a, r.userId, r.username, o);
			if (l.recommended) {
				let e = uu(t, s, a, o).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				n?.waitUntil ? n.waitUntil(e) : await e;
			}
			return l.recommended && n?.waitUntil && W(t) && n.waitUntil((async () => {
				let e = (await s.listFollowerIds(r.userId, 10)).filter((e) => e !== r.userId);
				e.length > 0 && await G(t, e, {
					title: `${r.username} recomendó un audio`,
					body: o || "Descubre su nueva recomendación en EnResumido.",
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-rec-${a}`
				});
			})().catch(() => void 0)), q(l);
		}
		if (i === "/api/social/reactions" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para reaccionar a este audio." }, 401);
			if (!Y(`react:${n.userId}:${c}`)) return q({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let r = await Z(e), i = z(r?.episodeId), a = function(e) {
				return ti(e) ? e : null;
			}(r?.reaction);
			if (!i) return q({ error: "Episodio inválido." }, 400);
			if (!a) return q({ error: "Reacción inválida." }, 400);
			let o = B(r?.episodeTitle);
			return q(await s.toggleEpisodeReaction(i, n.userId, n.username, a, o));
		}
		if (i === "/api/social/follow" && a === "POST") {
			let r = await X(e, t);
			if (!r) return q({ error: "Inicia sesión para seguir a otros oyentes." }, 401);
			if (!Y(`follow:${r.userId}:${c}`)) return q({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await Z(e), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a || a.length > 120) return q({ error: "Usuario inválido." }, 400);
			if (a === r.userId) return q({ error: "No puedes seguirte a ti mismo." }, 400);
			let o = await s.toggleUserFollow(r.userId, a);
			return o.following && n?.waitUntil && W(t) && n.waitUntil(G(t, [a], {
				title: "¡Nuevo seguidor en EnResumido!",
				body: `${r.username} comenzó a seguirte.`,
				url: "/?tab=community",
				tag: `er-follow-${r.userId}`
			}).catch(() => void 0)), q(o);
		}
		if (i === "/api/social/favorites/users" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para guardar oyentes favoritos." }, 401);
			if (!Y(`favuser:${n.userId}:${c}`)) return q({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await Z(e), i = typeof r?.targetUserId == "string" ? r.targetUserId.trim() : "";
			return !i || i.length > 120 ? q({ error: "Usuario inválido." }, 400) : i === n.userId ? q({ error: "No puedes agregarte a ti mismo a favoritos." }, 400) : q(await s.toggleFavoriteUser(n.userId, i));
		}
		if (i === "/api/social/profile-meta" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para editar tu perfil." }, 401);
			if (!Y(`meta:${n.userId}:${c}`)) return q({ error: "Espera unos segundos antes de guardar de nuevo." }, 429);
			let r = await Z(e), i = ca(r?.bio === void 0 || r?.bio === null ? "" : r.bio);
			if (i === null) return q({ error: "La biografía no puede superar los 90 caracteres." }, 400);
			let a = r?.favoriteEpisodeId, o = a == null || a === "" ? null : z(a);
			return a != null && a !== "" && !o ? q({ error: "Audio favorito inválido." }, 400) : q({
				ok: !0,
				...await s.updateProfileMeta(n.userId, n.username, {
					bio: i,
					favoriteEpisodeId: o
				})
			});
		}
		if (i === "/api/social/hub" && a === "GET") {
			let n = await X(e, t), i = r.searchParams.get("filter") === "following" ? "following" : "all";
			return q(await s.getCommunityHubData(n?.userId ?? null, i));
		}
		if (i === "/api/social/debate" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para participar en el debate." }, 401);
			if (!Y(`debate:${n.userId}:${c}`)) return q({ error: "Espera unos segundos antes de publicar otra respuesta." }, 429);
			let r = la((await Z(e))?.body);
			if (!r) return q({ error: "Escribe entre 2 y 240 caracteres." }, 400);
			let { topicId: i } = ai();
			return q({ reply: await s.addClubDebateReply({
				topicId: i,
				userId: n.userId,
				username: n.username,
				body: r
			}) }, 201);
		}
		if (i === "/api/social/debate" && a === "DELETE") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para eliminar tu respuesta." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return q({ error: "Falta el ID de la respuesta." }, 400);
			let a = await s.deleteClubDebateReply(i, n.userId);
			return a.deleted ? q(a) : q({ error: "No se pudo eliminar la respuesta." }, 404);
		}
		if (i === "/api/social/ratings" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!Y(`rate:${n.userId}:${c}`)) return q({ error: "Espera un momento antes de volver a valorar." }, 429);
			let r = await Z(e), i = z(r?.episodeId), a = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(r?.rating);
			if (!i) return q({ error: "Episodio inválido." }, 400);
			if (a === null) return q({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let o = B(r?.episodeTitle);
			return q(await s.rateEpisode(i, n.userId, n.username, a, o));
		}
		if (i === "/api/social/activity" && a === "GET") {
			let e = globalThis.caches?.default, t = new Request(new URL("/api/social/activity?v=2", r.origin).toString(), { method: "GET" });
			if (e) try {
				let n = await e.match(t);
				if (n) return n;
			} catch {}
			let [n, i] = await Promise.all([s.listRecentActivity(20), s.getLiveListenersByEpisode()]), a = JSON.stringify({
				events: n,
				liveListenersByEpisode: i,
				serverTime: Date.now()
			}), o = new Response(a, {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (e) try {
				await e.put(t, o.clone());
			} catch {}
			return o;
		}
		if (i === "/api/social/comments" && a === "GET") {
			let e = z(r.searchParams.get("episodeId"));
			return e ? q({ comments: await s.listEpisodeComments(e, 50) }) : q({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/comments" && a === "POST") {
			let r = await X(e, t);
			if (!r) return q({ error: "Inicia sesión para comentar." }, 401);
			if (!Y(`comment:${r.userId}:${c}`)) return q({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let i = await Z(e), a = z(i?.episodeId), o = no(i?.body), l = typeof i?.parentId == "string" ? i.parentId.trim().slice(0, 120) : null;
			if (!a) return q({ error: "Episodio inválido." }, 400);
			if (!o) return q({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let u = B(i?.episodeTitle), d = await s.addEpisodeComment({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				body: o,
				episodeTitle: u,
				parentId: l
			});
			return n?.waitUntil && W(t) && n.waitUntil((async () => {
				let e = o.length > 90 ? `${o.slice(0, 87)}...` : o, n = /* @__PURE__ */ new Set();
				d.parentAuthorId && d.parentAuthorId !== r.userId && (n.add(d.parentAuthorId), await G(t, [d.parentAuthorId], {
					title: `${r.username} respondió a tu comentario`,
					body: e,
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-reply-${a}`
				}));
				let i = (await s.listRecentEpisodeCommenterIds(a, r.userId, 5)).filter((e) => !n.has(e));
				if (i.length > 0) {
					await G(t, i, {
						title: u ? `Nuevo comentario en ${u}` : "Nuevo comentario en EnResumido",
						body: `${r.username}: ${e}`,
						url: `/?ep=${encodeURIComponent(a)}`,
						episodeId: a,
						tag: `er-comment-${a}`
					});
					for (let e of i) n.add(e);
				}
				let c = (await s.listFollowerIds(r.userId, 10)).filter((e) => e !== r.userId && !n.has(e));
				c.length > 0 && await G(t, c, {
					title: `${r.username} comentó en EnResumido`,
					body: e,
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-fcomment-${a}`
				});
			})().catch(() => void 0)), q(d, 201);
		}
		if (i === "/api/social/notes" && a === "GET") {
			let e = z(r.searchParams.get("episodeId"));
			return e ? q({ notes: await s.listPublicEpisodeNotes(e, 60) }) : q({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/notes" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para compartir una nota." }, 401);
			if (!Y(`note:${n.userId}:${c}`)) return q({ error: "Espera unos segundos antes de compartir otra nota." }, 429);
			let r = await Z(e), i = z(r?.episodeId), a = io(r?.timestampSeconds), o = ro(r?.body);
			return i ? a === null ? q({ error: "Minuto inválido." }, 400) : o ? q({ note: await s.addPublicEpisodeNote({
				episodeId: i,
				userId: n.userId,
				username: n.username,
				timestampSeconds: a,
				body: o
			}) }, 201) : q({ error: "Escribe entre 2 y 180 caracteres." }, 400) : q({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/notes" && a === "DELETE") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para eliminar tu nota." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return q({ error: "Falta el ID de la nota." }, 400);
			let a = await s.deletePublicEpisodeNote(i, n.userId);
			return a.deleted ? q(a) : q({ error: "No se pudo eliminar la nota." }, 404);
		}
		if (i === "/api/social/profile" && a === "GET") {
			let n = r.searchParams.get("userId")?.trim() || null, i = r.searchParams.get("username")?.trim() || null;
			if (!n && !i) return q({ error: "Especifica un usuario." }, 400);
			let [a, c, l] = await Promise.all([
				s.getPublicUserStats({
					userId: n,
					username: i
				}),
				s.getCommunityProfile({
					userId: n,
					username: i
				}),
				X(e, t)
			]);
			if (!a && !c) return q({ error: "Perfil no encontrado." }, 404);
			let u = c?.userId ?? a?.userId ?? null, d = c?.username ?? a?.username ?? i ?? "Oyente", f = a?.commentsCount ?? 0, p = a?.likesCount ?? 0, m = a?.requestsCount ?? 0, h = a?.notesCount ?? 0, g = a?.recommendedEpisodeIds ?? [], [_, v] = u ? await Promise.all([s.getFollowCounts(u, l?.userId ?? null), l?.userId && l.userId !== u ? s.isFavoriteUser(l.userId, u) : Promise.resolve(!1)]) : [{
				followersCount: 0,
				followingCount: 0,
				isFollowedByMe: !1
			}, !1], y = f + g.length, b = [];
			if (u && o) try {
				let e = await ur(o, u);
				if (e) {
					let t = et(e.note);
					b = t.listened.slice(-12).reverse();
					let n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length;
					y = Math.max(n, t.listened.length);
				}
			} catch {}
			let x = ne(y), S = !!(c?.currentEpisodeId && c.lastActiveAt >= Date.now() - 36e4);
			return q({ profile: {
				userId: u,
				username: d,
				avatarSeed: c?.avatarSeed || L(u || d),
				stars: x.stars,
				label: x.levelName,
				totalPoints: y,
				currentEpisodeId: c?.currentEpisodeId ?? null,
				currentEpisodeTitle: c?.currentEpisodeTitle ?? null,
				isListeningNow: S,
				listenedEpisodeEditions: b,
				recommendedEpisodeIds: g,
				commentsCount: f,
				likesCount: p,
				requestsCount: m,
				notesCount: h,
				bio: c?.bio ?? "",
				favoriteEpisodeId: c?.favoriteEpisodeId ?? null,
				streakDays: c?.streakDays ?? 0,
				followersCount: _.followersCount,
				followingCount: _.followingCount,
				isFollowedByMe: _.isFollowedByMe,
				isFavoriteByMe: v,
				isHost: I(d)
			} });
		}
		if (i === "/api/social/comments" && a === "DELETE") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return q({ error: "Falta el ID del comentario." }, 400);
			let a = await s.deleteEpisodeComment(i, n.userId);
			return a.deleted ? q(a) : q({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (i === "/api/social/requests" && a === "GET") {
			let n = await X(e, t);
			return q({ requests: await s.listTopicRequests(n?.userId ?? null, 60) });
		}
		if (i === "/api/social/requests" && a === "POST") {
			let r = await X(e, t);
			if (!r) return q({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!Y(`request:${r.userId}:${c}`)) return q({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let i = await Z(e);
			if (!i) return q({ error: "Solicitud inválida." }, 400);
			let a = co(i);
			if ("error" in a) return q({ error: a.error }, 400);
			let o = await s.createTopicRequest({
				...a,
				userId: r.userId,
				username: r.username
			});
			if (o.duplicate) return q({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409);
			if (!t.DISABLE_BUG_FORWARDING) {
				let e = nl({
					title: a.title,
					category: a.category,
					note: a.note,
					username: r.username
				});
				n?.waitUntil ? n.waitUntil(e.catch(() => void 0)) : await e;
			}
			return q({ request: o.request }, 201);
		}
		if (i === "/api/social/requests/vote" && a === "POST") {
			let r = await X(e, t);
			if (!r) return q({ error: "Inicia sesión para votar." }, 401);
			if (!Y(`vote:${r.userId}:${c}`)) return q({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let i = await Z(e), a = typeof i?.requestId == "string" ? i.requestId.trim() : "";
			if (!a) return q({ error: "Pedido inválido." }, 400);
			let o = await s.toggleTopicVote(a, r.userId);
			return o ? (o.voted && n?.waitUntil && W(t) && n.waitUntil((async () => {
				let e = await s.getTopicRequestById(a);
				e && e.userId !== r.userId && await G(t, [e.userId], {
					title: "¡Apoyaron tu pedido!",
					body: `${r.username} votó por «${e.title}» (${o.voteCount} ${o.voteCount === 1 ? "voto" : "votos"})`,
					url: "/?tab=requests",
					tag: `er-vote-${a}`
				});
			})().catch(() => void 0)), q(o)) : q({ error: "El pedido ya no existe." }, 404);
		}
		if (i === "/api/social/requests" && a === "DELETE") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return q({ error: "Falta el ID del pedido." }, 400);
			let a = await s.deleteTopicRequest(i, n.userId);
			return a.deleted ? q(a) : q({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return q({ error: "Ruta social no encontrada." }, 404);
	}
	function c(e) {
		return e.blockedReason === "underage" ? "Las salas de voz están reservadas exclusivamente para mayores de 18 años. Puedes seguir escuchando audios solo." : e.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo permanente y no puede crear ni entrar a salas de voz." : e.blockedReason === "sanctioned-temp" ? `Tu cuenta está en Modo Solo temporal (${j(e) || "activo"}). Puedes seguir escuchando audios por tu cuenta.` : "Debes confirmar que eres mayor de 18 años y aceptar las normas antes de usar salas de voz.";
	}
	async function l(e) {
		try {
			let t = new URLSearchParams();
			return t.set(lc, e), (await fetch(cc, {
				method: "POST",
				headers: {
					"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
					"User-Agent": "EnResumidoSafety/1.0"
				},
				body: t.toString(),
				signal: AbortSignal.timeout(8e3)
			})).ok;
		} catch {
			return !1;
		}
	}
	if (i.startsWith("/api/rooms/")) {
		let o = K(t), s = J(e);
		if (i === "/api/rooms/invite" && a === "POST") {
			let r = await X(e, t);
			if (!r) return q({ error: "Inicia sesión para invitar oyentes." }, 401);
			if (!Y(`roominv:${r.userId}:${s}`)) return q({ error: "Espera un momento antes de enviar más invitaciones." }, 429);
			let i = await Z(e), a = x(typeof i?.roomId == "string" ? i.roomId : null), l = z(i?.episodeId), u = B(i?.episodeTitle), d = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a) return q({ error: "Código de sala inválido." }, 400);
			if (!l) return q({ error: "Episodio inválido." }, 400);
			if (!d || d.length > 120) return q({ error: "Usuario destino inválido." }, 400);
			if (d === r.userId) return q({ error: "No puedes invitarte a ti mismo." }, 400);
			let f = await o.getUserSafetyStatus(r.userId);
			if (!f.canUseVoice) return q({
				error: c(f),
				blockedReason: f.blockedReason
			}, 403);
			if (await o.isBlockedBetween(r.userId, d)) return q({ error: "No puedes invitar a este usuario." }, 403);
			let p = await o.getUserSafetyStatus(d);
			if (p.blockedReason === "underage" || p.blockedReason === "sanctioned-temp" || p.blockedReason === "sanctioned-permanent") return q({ error: "Este oyente no tiene habilitadas las salas de voz en este momento." }, 403);
			let m = (await o.getCommunityProfile({ userId: r.userId }).catch(() => null))?.avatarSeed || L(r.userId || r.username), h = await o.createRoomInvite({
				roomId: a,
				episodeId: l,
				episodeTitle: u || "un resumen",
				fromUserId: r.userId,
				fromUsername: r.username,
				fromAvatarSeed: m,
				toUserId: d
			}), g = (await o.listPushSubscriptionsByUserIds([d])).filter((e) => e.socialEnabled !== !1).length > 0;
			if (g && W(t)) {
				let e = G(t, [d], {
					title: "🎧 Te invitaron a escuchar juntos",
					body: `${r.username} quiere escuchar «${u || "un resumen"}» contigo en vivo.`,
					url: `/?ep=${encodeURIComponent(l)}&room=${encodeURIComponent(a)}&inv=${encodeURIComponent(h.id)}`,
					episodeId: l,
					tag: `er-room-${a}`
				}).catch(() => void 0);
				n?.waitUntil ? n.waitUntil(e) : await e;
			}
			return q({
				ok: !0,
				invite: h,
				targetHasPush: g
			}, 201);
		}
		if (i === "/api/rooms/invites" && a === "GET") {
			let n = await X(e, t);
			return n ? q({ invites: await o.listPendingRoomInvites(n.userId) }) : q({ error: "Inicia sesión para ver tus invitaciones." }, 401);
		}
		if (i === "/api/rooms/invites/respond" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para responder a la invitación." }, 401);
			if (!Y(`roomresp:${n.userId}:${s}`)) return q({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await Z(e), i = typeof r?.inviteId == "string" ? r.inviteId.trim() : "", a = r?.action === "accept" || r?.action === "decline" ? r.action : null;
			if (!i || i.length > 80) return q({ error: "Invitación inválida." }, 400);
			if (!a) return q({ error: "Acción inválida." }, 400);
			let c = a === "accept" ? "accepted" : "declined", l = await o.respondRoomInvite(i, n.userId, c);
			return l ? q({
				ok: !0,
				invite: l
			}) : q({ error: "Invitación no encontrada." }, 404);
		}
		if (i === "/api/rooms/public" && a === "GET") {
			let n = await X(e, t);
			if (n) return (await o.getUserSafetyStatus(n.userId)).blockedReason === "underage" ? q({ rooms: [] }) : q({ rooms: await o.listActivePublicRooms(n.userId) });
			let r = await o.listActivePublicRooms(null);
			return new Response(JSON.stringify({ rooms: r }), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=20, s-maxage=30, stale-while-revalidate=60",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
		}
		if (i === "/api/rooms/public" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para abrir una sala pública." }, 401);
			if (!Y(`pubroom:${n.userId}:${s}`)) return q({ error: "Demasiadas actualizaciones. Espera un momento." }, 429);
			let r = await o.getUserSafetyStatus(n.userId);
			if (!r.canUseVoice) return q({
				error: c(r),
				blockedReason: r.blockedReason
			}, 403);
			let i = await Z(e), a = x(typeof i?.roomId == "string" ? i.roomId : null), l = z(i?.episodeId), u = B(i?.episodeTitle), d = function(e) {
				return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 70) : "";
			}(i?.topic), f = Number.isFinite(Number(i?.peerCount)) ? Number(i?.peerCount) : 1, p = !!i?.isLocked;
			if (!a || !l) return q({ error: "Datos de sala inválidos." }, 400);
			let m = (await o.getCommunityProfile({ userId: n.userId }).catch(() => null))?.avatarSeed || L(n.userId || n.username);
			return q({
				ok: !0,
				room: await o.upsertPublicRoom({
					roomId: a,
					hostUserId: n.userId,
					hostUsername: n.username,
					hostAvatarSeed: m,
					episodeId: l,
					episodeTitle: u || "EnResumido",
					topic: d,
					peerCount: f,
					isLocked: p
				})
			});
		}
		if (i === "/api/rooms/public" && a === "DELETE") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para cerrar tu sala." }, 401);
			let i = x(r.searchParams.get("roomId"));
			return i ? (await o.closePublicRoom(i, n.userId), q({ ok: !0 })) : q({ error: "Código de sala inválido." }, 400);
		}
		if (i === "/api/rooms/chat-notify" && a === "POST") {
			let r = await X(e, t);
			if (!r) return q({ error: "Inicia sesión para enviar avisos de sala." }, 401);
			if (!Y(`roomchat:${r.userId}:${s}`)) return q({ error: "Demasiados avisos seguidos. Espera un momento." }, 429);
			let i = await o.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return q({
				error: c(i),
				blockedReason: i.blockedReason
			}, 403);
			let a = await Z(e), l = x(typeof a?.roomId == "string" ? a.roomId : null);
			if (!l) return q({ error: "Código de sala inválido." }, 400);
			let u = z(a?.episodeId) ?? "", d = B(a?.episodeTitle) || "tu sala en vivo", f = v(a?.messagePreview);
			if (!f) return q({ error: "Mensaje inválido." }, 400);
			let p = f.length > 110 ? `${f.slice(0, 107).trimEnd()}...` : f, m = Array.isArray(a?.recipientUserIds) ? a.recipientUserIds : [], h = [], g = /* @__PURE__ */ new Set();
			for (let e of m) {
				if (typeof e != "string") continue;
				let t = e.trim();
				if (!(!t || t.length > 120 || t === r.userId || g.has(t)) && (g.add(t), h.push(t), h.length >= 50)) break;
			}
			if (h.length === 0) return q({
				ok: !0,
				notified: 0
			});
			let _ = (await Promise.all(h.map(async (e) => await o.isBlockedBetween(r.userId, e) ? null : e))).filter((e) => !!e);
			if (_.length > 0 && W(t)) {
				let e = u ? `/?ep=${encodeURIComponent(u)}&room=${encodeURIComponent(l)}` : `/?room=${encodeURIComponent(l)}`, i = G(t, _, {
					title: `💬 ${r.username} en Sala ${l}`,
					body: `«${p}» · ${d}`,
					url: e,
					episodeId: u || void 0,
					tag: `er-room-chat-${l}`
				}).catch(() => void 0);
				n?.waitUntil ? n.waitUntil(i) : await i;
			}
			return q({
				ok: !0,
				notified: _.length
			});
		}
		return q({ error: "Ruta de sala no encontrada." }, 404);
	}
	if (i.startsWith("/api/safety/")) {
		let r = K(t), o = J(e);
		if (i === "/api/safety/status" && a === "GET") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para ver tu estado de seguridad." }, 401);
			let [i, a] = await Promise.all([r.getUserSafetyStatus(n.userId), r.listBlockedUsers(n.userId)]);
			return q({
				safety: i,
				blockedUsers: a,
				isAdmin: I(n.username)
			});
		}
		if (i === "/api/safety/consent" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para verificar tu edad." }, 401);
			if (!Y(`consent:${n.userId}:${o}`)) return q({ error: "Espera un momento antes de volver a intentar." }, 429);
			let i = await Z(e), a = Number(i?.birthYear), s = Number(i?.birthMonth), c = Number(i?.birthDay), l = !!i?.acceptTerms, u = O(a, s, c);
			if (u === null) return q({ error: "Ingresa una fecha de nacimiento válida." }, 400);
			let d = u >= 18;
			if (d && !l) return q({ error: "Debes confirmar tu mayoría de edad y aceptar las normas de convivencia." }, 400);
			let f = await async function(e, t) {
				try {
					let n = new TextEncoder().encode(`${e}|${t.slice(0, 16)}`), r = await crypto.subtle.digest("SHA-256", n);
					return Array.from(new Uint8Array(r)).map((e) => e.toString(16).padStart(2, "0")).join("").slice(0, 32);
				} catch {
					return "";
				}
			}(o, an(t.LOYVERSE_API_TOKEN || "enresumido")), p = e.headers.get("User-Agent") ?? "", m = await r.saveSafetyConsent({
				userId: n.userId,
				isAdult: d,
				birthYear: a,
				birthMonth: s,
				birthDay: c,
				termsVersion: S,
				ipHash: f,
				userAgent: p
			});
			return m.ok ? q({
				ok: !0,
				safety: m.safety
			}) : q({ error: m.error }, 403);
		}
		if (i === "/api/safety/block" && a === "POST") {
			let n = await X(e, t);
			if (!n) return q({ error: "Inicia sesión para bloquear usuarios." }, 401);
			if (!Y(`block:${n.userId}:${o}`)) return q({ error: "Espera un momento antes de continuar." }, 429);
			let i = await Z(e), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "", s = i?.action === "unblock" ? "unblock" : "block", c = typeof i?.reason == "string" ? i.reason.trim().slice(0, 80) : "";
			return !a || a.length > 120 ? q({ error: "Usuario inválido." }, 400) : a === n.userId ? q({ error: "No puedes bloquearte a ti mismo." }, 400) : s === "unblock" ? (await r.unblockUser(n.userId, a), q({
				ok: !0,
				blocked: !1
			})) : (await r.blockUser(n.userId, a, c), q({
				ok: !0,
				blocked: !0
			}));
		}
		if (i === "/api/safety/report" && a === "POST") {
			let i = await X(e, t);
			if (!i) return q({ error: "Inicia sesión para reportar usuarios." }, 401);
			if (!Y(`report:${i.userId}:${o}`)) return q({ error: "Demasiados reportes seguidos. Espera un momento." }, 429);
			let a = await Z(e), s = typeof a?.targetUserId == "string" ? a.targetUserId.trim() : "", c = typeof a?.targetUsername == "string" ? a.targetUsername.replace(/\s+/g, " ").trim().slice(0, 40) : "Oyente", u = a?.reason, d = function(e) {
				return typeof e == "string" ? e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim().slice(0, 240) : "";
			}(a?.details), f = x(typeof a?.roomId == "string" ? a.roomId : null), p = z(a?.episodeId);
			if (!s || s.length > 120) return q({ error: "Usuario a reportar inválido." }, 400);
			if (s === i.userId) return q({ error: "No puedes reportarte a ti mismo." }, 400);
			if (!function(e) {
				return typeof e == "string" && D.has(e);
			}(u)) return q({ error: "Selecciona un motivo de reporte válido." }, 400);
			let m = await r.createUserReport({
				reporterId: i.userId,
				reporterUsername: i.username,
				reportedUserId: s,
				reportedUsername: c || "Oyente",
				reason: u,
				details: d,
				roomId: f,
				episodeId: p
			}), h = function(e) {
				let t = function(e) {
					return !!E.find((t) => t.id === e)?.highPriority;
				}(e.reasonId) ? "[PRIORIDAD ALTA - MENOR DE 18 / GRAVE]" : "[REPORTE DE ABUSO +18]", n = e.request.cf ?? {}, r = typeof n.country == "string" ? n.country : "N/A", i = typeof n.city == "string" ? n.city : "N/A";
				return [
					`=== ${t} ===`,
					`Report ID: ${e.reportId}`,
					`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
					`Reportado: @${e.reportedUsername} (ID: ${e.reportedUserId})`,
					`Reporta: @${e.reporterUsername} (ID: ${e.reporterId})`,
					`Motivo: ${function(e) {
						return E.find((t) => t.id === e)?.label ?? "Otro motivo";
					}(e.reasonId)} (${e.reasonId})`,
					`Detalles: ${e.details ? du(e.details) : "(sin nota adicional)"}`,
					`Sala: ${e.roomId || "N/A"} | Episodio: ${e.episodeId || "N/A"}`,
					`Reportes únicos en ventana: ${e.uniqueReportersInWindow}/10 (Histórico: ${e.totalUniqueReporters})`,
					`Sanción automática: ${e.sanctionTriggered ? `ACTIVADA → Modo Solo (${e.sanctionDurationLabel})` : "Aún no alcanzada"}`,
					"Auto-ocultado: Sí (bloqueo automático aplicado al reportar)",
					`País/Ciudad CF: ${r} / ${i}`
				].join("\n");
			}({
				reportId: m.reportId,
				reporterUsername: i.username,
				reporterId: i.userId,
				reportedUsername: c || "Oyente",
				reportedUserId: s,
				reasonId: u,
				details: d,
				roomId: f,
				episodeId: p,
				uniqueReportersInWindow: m.uniqueReportersInWindow,
				totalUniqueReporters: m.totalUniqueReporters,
				sanctionTriggered: m.sanctionTriggered,
				sanctionDurationLabel: m.sanctionDurationLabel,
				request: e
			}), g = !1;
			return t.DISABLE_BUG_FORWARDING ? g = !0 : n?.waitUntil ? (n.waitUntil(l(h).then(() => void 0)), g = !0) : g = await l(h), q({
				ok: !0,
				reportId: m.reportId,
				autoBlocked: m.autoBlocked,
				uniqueReportersInWindow: m.uniqueReportersInWindow,
				sanctionTriggered: m.sanctionTriggered,
				sanctionDurationLabel: m.sanctionDurationLabel,
				forwarded: g,
				...t.DISABLE_BUG_FORWARDING ? { preview: h } : {}
			}, 201);
		}
		return q({ error: "Ruta de seguridad no encontrada." }, 404);
	}
	if (i.startsWith("/api/admin/")) {
		let n = await X(e, t);
		if (!n) return q({ error: "Autenticación requerida." }, 401);
		if (!I(n.username)) return q({ error: "Acceso exclusivo para administración." }, 403);
		let r = K(t);
		if (i === "/api/admin/reports" && a === "GET") return q({ reports: await r.listRecentReportsForAdmin(60) });
		if (i === "/api/admin/sanction" && a === "POST") {
			let t = await Z(e), n = typeof t?.targetUserId == "string" ? t.targetUserId.trim() : "", i = t?.mode, a = typeof t?.reason == "string" && t.reason.trim() ? t.reason.trim().slice(0, 180) : "Acción de moderación manual";
			return !n || n.length > 120 ? q({ error: "Usuario inválido." }, 400) : i !== "solo-30d" && i !== "solo-60d" && i !== "permanent" && i !== "clear" ? q({ error: "Modo de sanción inválido." }, 400) : q({
				ok: !0,
				safety: await r.applyAdminSanction(n, i, a)
			});
		}
		return q({ error: "Ruta de administración no encontrada." }, 404);
	}
	if (i === "/api/account/taste") {
		let n = await X(e, t);
		if (!n) return q({ error: "Inicia sesión para sincronizar tus gustos." }, 401);
		let r = K(t);
		if (a === "GET") {
			let e = await r.getUserTasteProfile(n.userId);
			return q({ profile: e ? JSON.parse(e) : null });
		}
		if (a === "POST") {
			let t = J(e);
			if (!Y(`taste:${n.userId}:${t}`)) return q({ error: "Demasiadas sincronizaciones seguidas." }, 429);
			let i = to((await Z(e))?.profile);
			return i ? (await r.saveUserTasteProfile(n.userId, i), q({ ok: !0 })) : q({ error: "Perfil de gustos inválido." }, 400);
		}
		return q({ error: "Método no permitido." }, 405);
	}
	if (!o) return i.startsWith("/api/auth/") || i.startsWith("/api/account/") ? q({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : q({ error: "Ruta API no encontrada." }, 404);
	let u = an(o, t.SESSION_SECRET);
	try {
		if (i === "/api/auth/continue" && a === "POST") {
			let n = await Z(e);
			if (!n) return q({ error: "Solicitud inválida." }, 400);
			let r = re(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!ie(r)) return q({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!se(i)) return q({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = ae(r), c = `cont:${J(e)}:${a}`;
			if (!od(c)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = oe(r), d = await lr(o, l);
			if (d) {
				if (!await rn(i, d.customer_code)) return q({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${r.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				sd(c);
				let e = await sn({
					cid: d.id,
					u: a,
					name: d.name,
					exp: Date.now() + lt * 1e3
				}, u);
				return await K(t).upsertCommunityProfile({
					userId: d.id,
					username: d.name
				}).catch(() => void 0), q({
					user: cd(d),
					created: !1
				}, 200, { setCookie: dn(e, s) });
			}
			let f = ld(n.initialHistory), p = await dr(o, {
				name: r,
				email: l,
				customer_code: await nn(i),
				note: de(f),
				total_points: f.listened.length
			});
			sd(c);
			let m = await sn({
				cid: p.id,
				u: a,
				name: p.name,
				exp: Date.now() + lt * 1e3
			}, u);
			return await K(t).upsertCommunityProfile({
				userId: p.id,
				username: p.name
			}).catch(() => void 0), q({
				user: cd(p),
				created: !0
			}, 201, { setCookie: dn(m, s) });
		}
		if (i === "/api/auth/register" && a === "POST") {
			let n = await Z(e);
			if (!n) return q({ error: "Solicitud inválida." }, 400);
			let r = re(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!ie(r)) return q({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!se(i)) return q({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = ae(r), c = `reg:${J(e)}:${a}`;
			if (!od(c)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = oe(r);
			if (await lr(o, l)) return q({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let d = ld(n.initialHistory), f = await dr(o, {
				name: r,
				email: l,
				customer_code: await nn(i),
				note: de(d),
				total_points: d.listened.length
			});
			sd(c);
			let p = await sn({
				cid: f.id,
				u: a,
				name: f.name,
				exp: Date.now() + lt * 1e3
			}, u);
			return await K(t).upsertCommunityProfile({
				userId: f.id,
				username: f.name
			}).catch(() => void 0), q({ user: cd(f) }, 201, { setCookie: dn(p, s) });
		}
		if (i === "/api/auth/login" && a === "POST") {
			let n = await Z(e);
			if (!n) return q({ error: "Solicitud inválida." }, 400);
			let r = re(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!ie(r) || !se(i)) return q({ error: "Usuario o clave incorrectos." }, 401);
			let a = ae(r), c = `login:${J(e)}:${a}`;
			if (!od(c)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = await lr(o, oe(r)), d = l ? await rn(i, l.customer_code) : !1;
			if (!l || !d) return q({ error: "Usuario o clave incorrectos." }, 401);
			sd(c);
			let f = await sn({
				cid: l.id,
				u: a,
				name: l.name,
				exp: Date.now() + lt * 1e3
			}, u);
			return await K(t).upsertCommunityProfile({
				userId: l.id,
				username: l.name
			}).catch(() => void 0), q({ user: cd(l) }, 200, { setCookie: dn(f, s) });
		}
		if (i === "/api/account/me" && a === "GET") {
			let n = un(e.headers.get("cookie"));
			if (!n) return q({
				authenticated: !1,
				user: null
			});
			let r = await cn(n, u);
			if (!r) return q({
				authenticated: !1,
				user: null
			}, 200, { setCookies: er(s) });
			let i = await ur(o, r.cid);
			return i ? (await K(t).upsertCommunityProfile({
				userId: i.id,
				username: i.name,
				markActive: !1
			}).catch(() => void 0), q({
				authenticated: !0,
				user: cd(i)
			})) : q({
				authenticated: !1,
				user: null
			}, 200, { setCookies: er(s) });
		}
		if (i === "/api/account/sync" && a === "POST") {
			let n = un(e.headers.get("cookie")), r = n ? await cn(n, u) : null;
			if (!r) return q({ error: "Sesión no válida o expirada." }, 401);
			let i = await Z(e);
			if (!i) return q({ error: "Solicitud inválida." }, 400);
			let a = await ur(o, r.cid);
			if (!a) return q({ error: "La cuenta ya no existe." }, 401, { setCookies: er(s) });
			let c = et(a.note), l = Array.isArray(i.listened) ? tt(c.listened, P(i.listened)) : c.listened, d = Array.isArray(i.downloaded) ? tt(c.downloaded, P(i.downloaded)) : c.downloaded, f = Array.isArray(i.saved) ? P(i.saved) : c.saved, p = +(i.incrementPoints === 1), m = typeof a.total_points == "number" && Number.isFinite(a.total_points) ? Math.max(0, Math.round(a.total_points)) : c.listened.length, h = Math.max(m + p, l.length), g = de({
				listened: l,
				saved: f,
				downloaded: d
			}), _ = await dr(o, {
				id: a.id,
				name: a.name,
				email: a.email || oe(a.name),
				customer_code: a.customer_code,
				note: g,
				total_points: h
			});
			return await K(t).upsertCommunityProfile({
				userId: _.id,
				username: _.name
			}).catch(() => void 0), q({ user: cd(_) });
		}
		return q({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof F ? q({ error: e.message }, e.status) : q({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// src/utils/audioUtils.ts
function ef(e) {
	if (!Number.isFinite(e) || e < 0) return "00:00";
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = String(r).padStart(2, "0"), o = String(i).padStart(2, "0");
	return n > 0 ? `${n}:${a}:${o}` : `${a}:${o}`;
}
// server/ogRenderer.ts
function Q(e) {
	return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
}
function tf(e, t) {
	let n = e?.trim() || "";
	return /^https?:\/\//i.test(n) ? `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=600&h=600&fit=cover&output=jpg&q=82&we` : `${t.replace(/\/$/, "")}/pwa-512.png`;
}
function nf(e) {
	if (!e) return null;
	let t = e.trim();
	if (!/^\d+$/.test(t)) return null;
	let n = Number.parseInt(t, 10);
	return !Number.isFinite(n) || n < 1 || n > 86400 ? null : n;
}
function rf(e, t) {
	return e.replace(t, "");
}
function af(e, t, n, r, i) {
	let a = n.replace(/\/$/, ""), o = typeof r == "number" && Number.isFinite(r) && r >= 1 ? Math.floor(r) : null, s = x(i), c = s ? `Escucha conmigo: ${t.title} · EnResumido` : `${t.title} — EnResumido`, l = (t.summary || "").replace(/\s+/g, " ").trim(), u = l.length > 140 ? `${l.slice(0, 137).trimEnd()}...` : l, d = o ? ` · Desde ${ef(o)}` : "", f = s ? "Únete a mi sala en vivo para escuchar y comentar este resumen juntos con chat y reacciones en tiempo real." : u ? `${t.durationFormatted} · ${t.category}${d} — ${u}` : `${t.durationFormatted} · ${t.category}${d} · Escúchalo en EnResumido`, p = tf(t.imageUrl, a), m = p.includes("output=jpg"), h = `${a}/?ep=${encodeURIComponent(t.id)}${o ? `&t=${o}` : ""}${s ? `&room=${encodeURIComponent(s)}` : ""}`, g = Q(c), _ = Q(f), v = Q(p), y = Q(h), b = e.replace(/<title>[\s\S]*?<\/title>/i, `<title>${g}</title>`);
	b = rf(b, /<meta\s+name="description"[^>]*\/?>\s*/gi), b = rf(b, /<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi), b = rf(b, /<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi);
	let S = [
		`<meta name="description" content="${_}" />`,
		"<meta property=\"og:type\" content=\"article\" />",
		"<meta property=\"og:site_name\" content=\"EnResumido\" />",
		`<meta property="og:url" content="${y}" />`,
		`<meta property="og:title" content="${g}" />`,
		`<meta property="og:description" content="${_}" />`,
		`<meta property="og:image" content="${v}" />`,
		"<meta property=\"og:image:width\" content=\"600\" />",
		"<meta property=\"og:image:height\" content=\"600\" />",
		`<meta property="og:image:type" content="${m ? "image/jpeg" : "image/png"}" />`,
		"<meta name=\"twitter:card\" content=\"summary_large_image\" />",
		`<meta name="twitter:title" content="${g}" />`,
		`<meta name="twitter:description" content="${_}" />`,
		`<meta name="twitter:image" content="${v}" />`
	].join("\n    ");
	return /<\/head>/i.test(b) && (b = b.replace(/<\/head>/i, `    ${S}
  </head>`)), b;
}
function of(e, t, n) {
	let r = n.replace(/\/$/, ""), i = `${t.title} (${t.badgeLabel}) — EnResumido`, a = (t.episodes[0]?.summary || "").replace(/\s+/g, " ").trim(), o = a.length > 140 ? `${a.slice(0, 137).trimEnd()}...` : a, s = o ? `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} — ${o}` : `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} · Escúchala en EnResumido`, c = tf(t.coverUrl, r), l = c.includes("output=jpg"), u = `${r}/?saga=${encodeURIComponent(t.id)}`, d = Q(i), f = Q(s), p = Q(c), m = Q(u), h = e.replace(/<title>[\s\S]*?<\/title>/i, `<title>${d}</title>`);
	h = rf(h, /<meta\s+name="description"[^>]*\/?>\s*/gi), h = rf(h, /<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi), h = rf(h, /<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi);
	let g = [
		`<meta name="description" content="${f}" />`,
		"<meta property=\"og:type\" content=\"article\" />",
		"<meta property=\"og:site_name\" content=\"EnResumido\" />",
		`<meta property="og:url" content="${m}" />`,
		`<meta property="og:title" content="${d}" />`,
		`<meta property="og:description" content="${f}" />`,
		`<meta property="og:image" content="${p}" />`,
		"<meta property=\"og:image:width\" content=\"600\" />",
		"<meta property=\"og:image:height\" content=\"600\" />",
		`<meta property="og:image:type" content="${l ? "image/jpeg" : "image/png"}" />`,
		"<meta name=\"twitter:card\" content=\"summary_large_image\" />",
		`<meta name="twitter:title" content="${d}" />`,
		`<meta name="twitter:description" content="${f}" />`,
		`<meta name="twitter:image" content="${p}" />`
	].join("\n    ");
	return /<\/head>/i.test(h) && (h = h.replace(/<\/head>/i, `    ${g}
  </head>`)), h;
}
// src/utils/sagaGrouping.ts
var sf = /* @__PURE__ */ new Set([
	"el",
	"la",
	"los",
	"las",
	"un",
	"una",
	"unos",
	"unas",
	"de",
	"del",
	"resumen",
	"historia",
	"libro",
	"pelicula",
	"serie",
	"documental",
	"curso",
	"guia",
	"parte",
	"capitulo",
	"episodio",
	"nivel",
	"temporada",
	"vol",
	"volumen"
]), cf = /\s*\((\d{4})\)\s*$/, lf = /^(.+?)(?::|\s+[—–-]\s+)(.+)$/, uf = /\s+(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(?:\d+|[ivx]+)\s*$/iu, df = /\s+(?:principiante|b[aá]sico|inicial|intermedio|avanzado|experto|introducci[oó]n)\s*$/iu, ep = /\b(?:principiante|b[aá]sico|intermedio|avanzado|nivel)\b/iu, tp = {
	i: 1,
	ii: 2,
	iii: 3,
	iv: 4,
	v: 5,
	vi: 6,
	vii: 7,
	viii: 8,
	ix: 9,
	x: 10,
	xi: 11,
	xii: 12
};
function $(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
function np(e) {
	return e.replace(cf, "").trim();
}
function rp(e) {
	let t = e.match(cf);
	if (!t) return null;
	let n = Number.parseInt(t[1], 10);
	return Number.isFinite(n) ? n : null;
}
function ip(e) {
	let t = e.trim();
	if (t.length < 4) return !1;
	let n = $(t);
	return !(n.length < 4 || sf.has(n));
}
function ap(e) {
	let t = np(e), n = $(t), r = t.match(lf);
	if (r) {
		let e = r[1].trim();
		if (ip(e)) return {
			noYear: t,
			baseKey: n,
			candidateRoot: e,
			candidateKey: $(e)
		};
	}
	let i = t;
	return uf.test(i) ? i = i.replace(uf, "").trim() : df.test(i) && (i = i.replace(df, "").trim()), i.length < t.length && ip(i) ? {
		noYear: t,
		baseKey: n,
		candidateRoot: i,
		candidateKey: $(i)
	} : {
		noYear: t,
		baseKey: n,
		candidateRoot: null,
		candidateKey: null
	};
}
function op(e) {
	let t = $(e);
	return /\b(?:principiante|basico|inicial|introduccion|fundamentos)\b/.test(t) ? 1 : /\b(?:intermedio|medio)\b/.test(t) ? 2 : /\b(?:avanzado|experto|pro)\b/.test(t) ? 3 : /\b(?:master|maestria)\b/.test(t) ? 4 : null;
}
function sp(e) {
	let t = e.toLowerCase().trim();
	if (/^\d+$/.test(t)) {
		let e = Number.parseInt(t, 10);
		return Number.isFinite(e) ? e : null;
	}
	return tp[t] ?? null;
}
function cp(e) {
	let t = e.match(/\b(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(\d+|[ivx]+)\b/iu);
	if (t) return sp(t[1]);
	let n = e.match(/#\s*(\d+)\b/);
	if (n) return sp(n[1]);
	let r = e.match(/\b(ii|iii|iv|v|vi|vii|viii|ix|x)\s*$/iu);
	return r ? sp(r[1]) : null;
}
function lp(e, t) {
	let n = e.trim(), r = t.trim();
	if (!r) return n;
	let i = np(n), a = rp(n), o = a ? ` (${a})` : "", s = $(i), c = $(r);
	if (s === c) return o.trim();
	let l = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), u = RegExp(`^${l}(?:\\s*(?::|[—–-])\\s*|\\s+)(.*)$`, "iu"), d = i.match(u);
	if (d) {
		let e = d[1].trim();
		return e ? `${e}${o}` : o.trim();
	}
	let f = i.match(lf);
	if (f && $(f[1]) === c) {
		let e = f[2].trim();
		return e ? `${e}${o}` : o.trim();
	}
	return n;
}
function up(e, t) {
	let n = np(lp(e.title, t)), r = np(e.title), i = $(r) === $(t) && cp(r) === null && op(r) === null, a = op(n) ?? op(r), o = cp(n) ?? cp(r), s = rp(e.title) ?? 9999;
	return a === null ? i ? {
		group: 0,
		rank: 0,
		year: s,
		pubTimestamp: e.pubTimestamp || 0,
		editionNumber: e.editionNumber || 0
	} : o === null ? {
		group: 3,
		rank: 0,
		year: s,
		pubTimestamp: e.pubTimestamp || 0,
		editionNumber: e.editionNumber || 0
	} : {
		group: 2,
		rank: o,
		year: s,
		pubTimestamp: e.pubTimestamp || 0,
		editionNumber: e.editionNumber || 0
	} : {
		group: 1,
		rank: a,
		year: s,
		pubTimestamp: e.pubTimestamp || 0,
		editionNumber: e.editionNumber || 0
	};
}
function dp(e, t) {
	return [...e].sort((e, n) => {
		let r = up(e, t), i = up(n, t);
		return r.group === i.group ? r.rank === i.rank ? r.year === i.year ? r.pubTimestamp === i.pubTimestamp ? r.editionNumber - i.editionNumber : r.pubTimestamp - i.pubTimestamp : r.year - i.year : r.rank - i.rank : r.group - i.group;
	});
}
function em(e) {
	let t = Math.max(1, Math.round(Math.max(0, e) / 60));
	if (t >= 60) {
		let e = Math.floor(t / 60), n = t % 60;
		return n > 0 ? `${e}h ${n}m` : `${e}h`;
	}
	return `${t} min`;
}
function tm(e, t) {
	let n = t.length;
	return e === "Estudio" && t.some((e) => ep.test(e.title)) ? `${n} niveles` : e === "Películas" ? `${n} películas` : e === "Series" ? `${n} episodios` : `${n} partes`;
}
function nm(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.category);
		e ? e.push(n) : t.set(n.category, [n]);
	}
	let n = [];
	for (let [e, r] of t.entries()) {
		let t = /* @__PURE__ */ new Map(), i = r.map((e) => {
			let n = e.sagaTitle?.trim() || null, r = n ? $(n) : null, i = ap(e.title);
			return n && r ? t.set(r, n) : i.candidateRoot && i.candidateKey && !t.has(i.candidateKey) && t.set(i.candidateKey, i.candidateRoot), {
				ep: e,
				explicitRoot: n,
				explicitKey: r,
				...i
			};
		}), a = /* @__PURE__ */ new Map();
		for (let e of i) {
			let n = null, r = null;
			if (e.explicitKey && e.explicitRoot ? (n = e.explicitKey, r = t.get(e.explicitKey) ?? e.explicitRoot) : e.baseKey && t.has(e.baseKey) ? (n = e.baseKey, r = t.get(e.baseKey) ?? e.noYear) : e.candidateKey && e.candidateRoot && (n = e.candidateKey, r = t.get(e.candidateKey) ?? e.candidateRoot), !n || !r) continue;
			let i = a.get(n);
			i ? i.members.push(e.ep) : a.set(n, {
				title: r,
				members: [e.ep]
			});
		}
		for (let [t, r] of a.entries()) {
			if (r.members.length < 2) continue;
			let i = dp(r.members, r.title), a = i.reduce((e, t) => e + (Number.isFinite(t.durationSeconds) ? t.durationSeconds : 0), 0), o = i.reduce((e, t) => Math.max(e, t.pubTimestamp || 0), 0), s = i[0].imageUrl;
			n.push({
				id: `${$(e)}::${t}`,
				title: r.title,
				category: e,
				episodes: i,
				coverUrl: s,
				totalDurationSeconds: a,
				totalDurationLabel: em(a),
				badgeLabel: tm(e, i),
				latestPubTimestamp: o
			});
		}
	}
	return n;
}
// server/worker.ts
var rm = { async fetch(e, t, n) {
	let r = new URL(e.url);
	if (r.pathname.startsWith("/api/")) return dd(e, t, n);
	let i = r.searchParams.get("ep")?.trim(), a = r.searchParams.get("saga")?.trim();
	if (e.method === "GET" && (i || a) && (r.pathname === "/" || r.pathname === "/index.html")) {
		let n = await t.ASSETS.fetch(e), o = (n.headers.get("content-type") || "").toLowerCase();
		if (n.status === 200 && o.includes("text/html")) try {
			let e = await ud(!1);
			if (i) {
				let t = e.episodes.find((e) => e.id === i);
				if (t) {
					let e = await n.text(), i = nf(r.searchParams.get("t")), a = r.searchParams.get("room"), o = af(e, t, r.origin, i, a), s = new Headers(n.headers);
					return s.set("Content-Type", "text/html; charset=utf-8"), s.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(o, {
						status: 200,
						headers: s
					});
				}
			} else if (a) {
				let t = nm(e.episodes).find((e) => e.id === a);
				if (t) {
					let e = of(await n.text(), t, r.origin), i = new Headers(n.headers);
					return i.set("Content-Type", "text/html; charset=utf-8"), i.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e, {
						status: 200,
						headers: i
					});
				}
			}
		} catch {}
		return n;
	}
	return t.ASSETS.fetch(e);
} };
export { rm as default };
