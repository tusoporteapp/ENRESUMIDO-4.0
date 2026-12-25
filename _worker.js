// src/utils/supportConfig.ts
var e = [
	{
		id: "tinto-mananero",
		name: "Tinto Mañanero",
		amountUsd: 1,
		emoji: "☕",
		tagline: "Un sorbito rápido para mantener la app viva.",
		boldUrl: ""
	},
	{
		id: "guayoyo-suave",
		name: "Guayoyo Suave",
		amountUsd: 2,
		emoji: "🥐",
		tagline: "Ligero, cercano y perfecto para empezar el día.",
		boldUrl: ""
	},
	{
		id: "cortado-editorial",
		name: "Cortado Editorial",
		amountUsd: 3,
		emoji: "🍫",
		tagline: "Un impulso para editar el próximo episodio.",
		boldUrl: ""
	},
	{
		id: "cafe-con-leche",
		name: "Café con Leche",
		amountUsd: 5,
		emoji: "🥛",
		tagline: "El favorito de la comunidad para escuchar sin apuro.",
		boldUrl: "",
		popular: !0
	},
	{
		id: "capuchino-club",
		name: "Capuchino del Club",
		amountUsd: 8,
		emoji: "✨",
		tagline: "Ayuda a pagar servidores y mantenerlo 100% gratis.",
		boldUrl: ""
	},
	{
		id: "cold-brew-estudio",
		name: "Cold Brew de Estudio",
		amountUsd: 12,
		emoji: "🧊",
		tagline: "Impulsa nuevos cursos y sagas de Estudio.",
		boldUrl: ""
	},
	{
		id: "mocaccino-episodio",
		name: "Mocaccino de Episodio",
		amountUsd: 18,
		emoji: "🍮",
		tagline: "Apoya la producción de un episodio completo.",
		boldUrl: ""
	},
	{
		id: "bolsa-origen",
		name: "Bolsa de Café de Origen",
		amountUsd: 25,
		emoji: "🫘",
		tagline: "Un aporte grande que sostiene semanas de transmisión.",
		boldUrl: ""
	},
	{
		id: "barista-club",
		name: "Barista del Club",
		amountUsd: 35,
		emoji: "🏆",
		tagline: "Impulso directo para acercarnos a los 10,000 oyentes.",
		boldUrl: ""
	},
	{
		id: "mesa-fundadora",
		name: "Mesa Cafetera Fundadora",
		amountUsd: 50,
		emoji: "👑",
		tagline: "Mecenas oficial de EnResumido para toda Latinoamérica.",
		boldUrl: ""
	}
], t = "https://integrations.api.bold.co", n = 4e3, r = 864e5;
async function i(e, i) {
	let a = e.trim();
	if (!a) throw Error("Falta la llave de identidad de Bold.");
	let o = i.currency === "USD" ? "USD" : "COP", s = function(e, t) {
		let r = Math.round(Math.max(0, e) * (typeof t == "number" && Number.isFinite(t) && t >= 1e3 ? t : n) / 1e3) * 1e3;
		return Math.max(1e3, r);
	}(i.amountUsd, i.usdToCopRate), c = o === "USD" ? Math.max(1, Math.round(i.amountUsd)) : s, l = (Date.now() + r) * 1e6, u = i.description.trim().slice(0, 100) || "Apoyo EnResumido", d = await fetch(`${t}/online/link/v1`, {
		method: "POST",
		headers: {
			Authorization: `x-api-key ${a}`,
			"Content-Type": "application/json",
			Accept: "application/json"
		},
		body: JSON.stringify({
			amount_type: "CLOSE",
			amount: {
				currency: o,
				total_amount: c,
				tip_amount: 0
			},
			description: u,
			callback_url: i.callbackUrl,
			expiration_date: l
		})
	}), f = await d.text(), p = null;
	try {
		p = JSON.parse(f);
	} catch {
		p = null;
	}
	if (!d.ok) {
		let e = Array.isArray(p?.errors) && p.errors.length > 0 ? String(p.errors[0]?.message ?? p.errors[0]) : `HTTP ${d.status}`;
		throw Error(`No se pudo crear el link de pago en Bold (${e}).`);
	}
	let m = p?.payload && typeof p.payload == "object" ? p.payload : null, h = typeof m?.payment_link == "string" ? m.payment_link.trim() : "", g = typeof m?.url == "string" ? m.url.trim() : "";
	if (!h || !g || !g.startsWith("https://")) throw Error("Bold no devolvió un enlace de pago válido.");
	return {
		paymentLinkId: h,
		url: g,
		currency: o,
		totalAmount: c,
		amountCop: s
	};
}
async function a(e, n) {
	let r = e.trim(), i = n.trim();
	if (!r || !i) return "UNKNOWN";
	let a = await fetch(`${t}/online/link/v1/${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Authorization: `x-api-key ${r}`,
			Accept: "application/json"
		}
	});
	if (!a.ok) return "UNKNOWN";
	let o = await a.json().catch(() => null), s = String(o?.payload?.status ?? o?.status ?? "").trim().toUpperCase();
	return s === "PAID" || s === "ACTIVE" || s === "PROCESSING" || s === "EXPIRED" || s === "CANCELLED" ? s : "UNKNOWN";
}
function o(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += e[n].toString(16).padStart(2, "0");
	return t;
}
function s(e) {
	let t = new TextEncoder().encode(e), n = "";
	for (let e = 0; e < t.length; e += 1) n += String.fromCharCode(t[e]);
	return btoa(n);
}
function c(e, t) {
	let n = e.trim().toLowerCase(), r = t.trim().toLowerCase();
	if (n.length !== r.length || n.length === 0) return !1;
	let i = 0;
	for (let e = 0; e < n.length; e += 1) i |= n.charCodeAt(e) ^ r.charCodeAt(e);
	return i === 0;
}
async function l(e, t) {
	let n = new TextEncoder(), r = await crypto.subtle.importKey("raw", n.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign"]), i = await crypto.subtle.sign("HMAC", r, n.encode(t));
	return o(new Uint8Array(i));
}
async function u(e, t, n) {
	let r = t?.trim() ?? "";
	if (!r) return !1;
	let i = n.map((e) => e.trim()).filter(Boolean);
	if (i.length === 0) return !1;
	let a = s(e);
	for (let t of i) if (c(await l(t, e), r) || c(await l(t, a), r)) return !0;
	return !1;
}
function d(e) {
	if (!e || typeof e != "object") return {
		eventType: "",
		paymentLinkId: null,
		reference: null,
		isApproved: !1
	};
	let t = e, n = t.data && typeof t.data == "object" ? t.data : null, r = n?.metadata && typeof n.metadata == "object" ? n.metadata : null, i = t.payload && typeof t.payload == "object" ? t.payload : null, a = String(t.type ?? "").trim().toUpperCase(), o = String(i?.status ?? n?.status ?? "").trim().toUpperCase();
	return {
		eventType: a,
		paymentLinkId: [
			n?.payment_link,
			r?.payment_link,
			i?.payment_link,
			t.payment_link
		].find((e) => typeof e == "string" && e.trim().startsWith("LNK_"))?.trim() ?? null,
		reference: [
			n?.reference,
			r?.reference,
			i?.reference,
			t.subject
		].find((e) => typeof e == "string" && e.trim().length > 0)?.trim() ?? null,
		isApproved: a === "SALE_APPROVED" || o === "PAID"
	};
}
// src/utils/chapters.ts
var f = /^\s*(?:[\[(])?(\d{1,2}:\d{2}(?::\d{2})?)(?:[\])])?\s*(?:[-–—|:]\s*)?(.+?)\s*$/;
function p(e) {
	if (typeof e == "number") return !Number.isFinite(e) || e < 0 ? null : Math.floor(e);
	let t = e.trim();
	if (!t) return null;
	if (/^\d+(?:\.\d+)?$/.test(t)) {
		let e = Number.parseFloat(t);
		return Number.isFinite(e) && e >= 0 ? Math.floor(e) : null;
	}
	let n = t.split(":").map((e) => e.trim());
	if (n.length < 2 || n.length > 3 || !n.every((e) => /^\d{1,2}$/.test(e))) return null;
	let r = n.map((e) => Number.parseInt(e, 10));
	if (n.length === 2) {
		let [e, t] = r;
		return t >= 60 ? null : e * 60 + t;
	}
	let [i, a, o] = r;
	return a >= 60 || o >= 60 ? null : i * 3600 + a * 60 + o;
}
function m(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").replace(/^[-–—:|•*]+\s*/, "").trim().slice(0, 90) : "";
}
function h(e, t) {
	let n = Array.isArray(e) ? e : e && typeof e == "object" && Array.isArray(e.chapters) ? e.chapters : [];
	if (n.length === 0) return [];
	let r = Number.isFinite(t) && t > 60 ? Math.floor(t) - 15 : 1e400, i = [];
	for (let e of n) {
		if (!e || typeof e != "object") continue;
		let t = e, n = m(t.title);
		if (n.length < 3) continue;
		let a = null;
		typeof t.timestamp == "string" && t.timestamp.trim() && (a = p(t.timestamp)), a === null && (typeof t.startSeconds == "number" || typeof t.startSeconds == "string") && (a = p(t.startSeconds)), a === null && (typeof t.start == "number" || typeof t.start == "string") && (a = p(t.start)), a === null || a < 0 || a >= r || i.push({
			startSeconds: a,
			title: n
		});
	}
	if (i.length < 2) return [];
	i.sort((e, t) => e.startSeconds - t.startSeconds);
	let a = [];
	for (let e of i) {
		if (a.length === 0) {
			a.push(e);
			continue;
		}
		let t = a[a.length - 1];
		e.startSeconds - t.startSeconds < 25 || a.push(e);
	}
	if (a.length === 0) return [];
	a[0].startSeconds <= 45 ? a[0] = {
		...a[0],
		startSeconds: 0
	} : a.unshift({
		startSeconds: 0,
		title: "Introducción"
	});
	let o = a.slice(0, 12);
	return o.length >= 2 ? o : [];
}
function g(e, t) {
	let n = [], r = [], i = e.map((e) => e.split(/\r?\n/));
	i.forEach((e, t) => {
		e.forEach((e, i) => {
			let a = e.match(f);
			if (a) {
				let e = p(a[1]), o = m(a[2]);
				if (e !== null && o.length >= 3) {
					n.push({
						startSeconds: e,
						title: o
					}), r.push({
						paraIdx: t,
						lineIdx: i,
						isChapter: !0
					});
					return;
				}
			}
			r.push({
				paraIdx: t,
				lineIdx: i,
				isChapter: !1
			});
		});
	});
	let a = h(n, t);
	if (a.length < 2) return {
		chapters: [],
		cleanedParagraphs: e
	};
	let o = new Set(r.filter((e) => e.isChapter).map((e) => `${e.paraIdx}:${e.lineIdx}`)), s = [];
	return i.forEach((e, t) => {
		let n = e.filter((e, n) => !o.has(`${t}:${n}`)).join("\n").replace(/\s{2,}/g, " ").trim();
		n && s.push(n);
	}), {
		chapters: a,
		cleanedParagraphs: s
	};
}
var _ = 36e5;
function v(e, t, n = Date.now()) {
	return Array.isArray(e.chapters) && e.chapters.length >= 2 || Array.isArray(t) && t.length >= 2 || !Number.isFinite(e.pubTimestamp) || e.pubTimestamp <= 0 ? !0 : n - e.pubTimestamp >= _;
}
// src/utils/rssParser.ts
var y = "https://anchor.fm/s/10511e0a8/podcast/rss", b = {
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
function x(e) {
	return e.replace(/&#x([0-9a-fA-F]+);/g, (e, t) => {
		let n = Number.parseInt(t, 16);
		return Number.isFinite(n) ? String.fromCodePoint(n) : "";
	}).replace(/&#(\d+);/g, (e, t) => {
		let n = Number.parseInt(t, 10);
		return Number.isFinite(n) ? String.fromCodePoint(n) : "";
	}).replace(/&([a-zA-Z]+);/g, (e, t) => {
		let n = t.toLowerCase();
		return n in b ? b[n] : e;
	});
}
function S(e) {
	if (!e) return "";
	let t = x(e.trim());
	try {
		let e = new URL(t);
		return e.protocol === "https:" || e.protocol === "http:" ? e.toString() : "";
	} catch {
		return "";
	}
}
function C(e) {
	return e ? x(x(e).replace(/<\s*(script|style)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "").replace(/<\s*br\s*\/?>/gi, "\n").replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi, "\n\n").replace(/<[^>]*>/g, "")).replace(/\r\n/g, "\n").split(/\n{2,}/).map((e) => e.replace(/\s+/g, " ").trim()).filter((e) => e.length > 0) : [];
}
function w(e) {
	if (!e) return 0;
	let t = e.trim();
	if (/^\d+$/.test(t)) return Number.parseInt(t, 10);
	let n = t.split(":").map((e) => Number.parseInt(e, 10));
	return n.some((e) => Number.isNaN(e) || e < 0) ? 0 : n.length === 3 ? n[0] * 3600 + n[1] * 60 + n[2] : n.length === 2 ? n[0] * 60 + n[1] : 0;
}
function T(e) {
	return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function E(e) {
	switch (T(e)) {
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
function D(e) {
	let t = e.trim();
	if (!t) return {
		category: null,
		cleanTitle: ""
	};
	let n = t.match(/^\s*\[([^\]]{3,20})\]\s*(?:[-–—:|]\s*)?(.+)$/u);
	if (n) {
		let e = E(n[1]), t = n[2].trim();
		if (e && t) return {
			category: e,
			cleanTitle: t
		};
	}
	let r = t.match(/^\s*([\p{L}]{3,20})\s*[-–—|:]\s*(.+)$/u);
	if (r) {
		let e = E(r[1]), t = r[2].trim();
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
function O(e) {
	let t = null, n = [];
	for (let r of e) {
		let e = r;
		e = e.replace(/Categor[ií]a\s*:\s*([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/giu, (e, n) => {
			let r = E(n);
			return r ? (t ||= r, " ") : e;
		}), e = e.replace(/(^|\s)#([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/gu, (e, n, r) => {
			let i = E(r);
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
function ee(e) {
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
function te(e, t) {
	let n = D(e).category;
	if (n) return n;
	let r = O([t]).category;
	if (r) return r;
	let i = (e) => ` ${T(e)} `, a = i(e), o = i(`${e} ${t}`), s = [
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
	], c = [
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
	], l = [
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
	], u = [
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
	], d = [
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
	], f = [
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
	], p = [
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
	], m = [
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
	return s.some((e) => a.includes(e)) ? "Películas" : c.some((e) => a.includes(e)) ? "Series" : p.some((e) => a.includes(e)) ? "Espiritualidad" : m.some((e) => a.includes(e)) ? "Estudio" : l.some((e) => a.includes(e)) ? "Libros" : u.some((e) => a.includes(e)) ? "Biografías" : d.some((e) => a.includes(e)) ? "Documentales" : f.some((e) => a.includes(e)) ? "Historia" : s.some((e) => o.includes(e)) ? "Películas" : c.some((e) => o.includes(e)) ? "Series" : p.some((e) => o.includes(e)) ? "Espiritualidad" : m.some((e) => o.includes(e)) ? "Estudio" : l.some((e) => o.includes(e)) ? "Libros" : u.some((e) => o.includes(e)) ? "Biografías" : d.some((e) => o.includes(e)) ? "Documentales" : f.some((e) => o.includes(e)) ? "Historia" : "Libros";
}
function k(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${n}>`, "i"), i = e.match(r);
	return i ? function(e) {
		let t = e.trim(), n = t.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
		return n ? n[1] : t;
	}(i[1]).trim() : "";
}
function A(e, t, n) {
	let r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = RegExp(`<${r}[^>]*\\b${i}=["']([^"']+)["'][^>]*\\/?>`, "i"), o = e.match(a);
	return o ? o[1].trim() : "";
}
function ne(e, t = y) {
	let n = e.match(/<channel>([\s\S]*?)<\/channel>/i), r = n ? n[1] : e, i = r.search(/<item[\s>]/i), a = i >= 0 ? r.slice(0, i) : r, o = x(k(a, "title") || "EnResumido"), s = C(k(a, "description") || k(a, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", c = S(A(a, "itunes:image", "href")) || S(k(a, "url")), l = {
		title: o,
		description: s,
		author: x(k(a, "itunes:author") || k(a, "author") || "EnResumido"),
		language: k(a, "language") || "es",
		link: S(k(a, "link")),
		imageUrl: c,
		feedUrl: t,
		lastUpdated: k(a, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, u = [...r.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], d = u.length, f = [];
	return u.forEach((e, t) => {
		let n = e[1], r = x(k(n, "title")), i = S(A(n, "enclosure", "url"));
		if (!r || !i) return;
		let a = A(n, "enclosure", "type") || "audio/mp4", o = Number.parseInt(A(n, "enclosure", "length") || "0", 10), s = C(k(n, "description") || k(n, "itunes:summary")), { category: u, cleanTitle: m } = D(r), { category: _, cleanParagraphs: v } = O(s), { sagaTitle: y, cleanedParagraphs: b } = ee(v), T = w(k(n, "itunes:duration")), E = [];
		for (let e of n.matchAll(/<psc:chapter\b([^>]*)\/?>(?:<\/psc:chapter>)?/gi)) {
			let t = e[1], n = t.match(/\bstart=["']([^"']+)["']/i)?.[1] ?? "", r = t.match(/\btitle=["']([^"']+)["']/i)?.[1] ?? "", i = p(n), a = x(r).trim();
			i !== null && a.length >= 3 && E.push({
				startSeconds: i,
				title: a
			});
		}
		let ne = h(E, T), { chapters: re, cleanedParagraphs: j } = g(b, T), M = ne.length >= 2 ? ne : re, N = j.join(" "), ie = u ?? _ ?? te(m, N), ae = x(k(n, "guid")) || `ep-${t + 1}`, oe = k(n, "pubDate"), se = oe ? Date.parse(oe) : NaN, ce = Number.isNaN(se) ? 0 : se, le = S(A(n, "itunes:image", "href")) || c, P = S(k(n, "link")), ue = x(k(n, "dc:creator") || l.author || "EnResumido");
		f.push({
			id: ae,
			editionNumber: d - t,
			title: m,
			summary: N,
			paragraphs: j.length > 0 ? j : [N || "Resumen en audio de EnResumido."],
			audioUrl: i,
			audioType: a,
			audioBytes: Number.isFinite(o) ? o : 0,
			imageUrl: le,
			episodeUrl: P,
			pubDate: oe,
			pubTimestamp: ce,
			durationSeconds: T,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(T),
			author: ue,
			category: ie,
			...y ? { sagaTitle: y } : {},
			...M.length >= 2 ? { chapters: M } : {}
		});
	}), {
		channel: l,
		episodes: f,
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
// src/utils/moderationFilter.ts
var re = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/|onlyfans\.com|discord\.gg\/)\S+/gi, j = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, M = /(?<!\d)(?:\+?\d[\s\-().]*){8,15}(?!\d)/g, N = {
	4: "a",
	"@": "a",
	3: "e",
	1: "i",
	"!": "i",
	0: "o",
	$: "s",
	5: "s",
	7: "t"
}, ie = /* @__PURE__ */ new Set(/* @__PURE__ */ "hijueputa.hijueputas.hijodeputa.hijosdeputa.hp.hpta.hptas.malparido.malparida.malparidos.malparidas.gonorrea.gonorreas.pirobo.pirobos.carechimba.chimba.marica.maricas.maricon.maricones.maricona.puta.puto.putas.putos.putita.putito.pendejo.pendeja.pendejos.pendejas.cabron.cabrona.cabrones.cabronas.verga.vergas.vergazo.chinga.chingar.chingada.chingado.chingon.pinche.cono.joder.jodido.jodida.mierda.mierdas.estupido.estupida.estupidos.estupidas.idiota.idiotas.imbecil.imbeciles.zorra.zorras.perra.perras.bastardo.bastarda.bastardos.culero.culera.cagada.cagar.carajo.mamaguevo.mamahuevo.weon.huevon.guevon.boludo.pelotudo.conchudo.conchetumare.ctm.chupapija.pija.pajero.gilipollas.capullo.subnormal.retrasado.retrasada.tarado.tarada.soplapollas.polla.chocho.follar.tetas.pene.picha.careverga.mamon.mamona.culiao.culia.chupalo.comemierda.fuck.fucking.fucker.fuckers.fck.fuk.fking.motherfucker.motherfucking.mf.stfu.wtf.bitch.bitches.asshole.assholes.shit.shitty.bullshit.dick.dickhead.pussy.cunt.slut.whore.bastard.nigger.nigga.faggot.fag.retard.retarded.cock.cocksucker.dumbass.jackass.prick.wanker.twat.kys.porra.caralho.buceta.putaria.fdp.merda.viado.arrombado.arrombada.corno.otario.otaria.babaca.cuzao.desgracado.desgracada.piranha.vagabunda.vagabundo.cacete.foder.foda.pau.boquete.putain.merde.connard.connasse.salope.encule.enculer.bordel.batard.nique.niquer.fdp.bite.couille.couilles.chier.conne.petasse.pd.cazzo.merda.stronzo.stronza.vaffanculo.puttana.troia.bastardo.coglione.coglioni.figa.minchia.fanculo.cretino.testadicazzo.cornuto.frocio.scheisse.scheiss.arschloch.hurensohn.ficken.fick.fotze.schlampe.wichser.idiot.missgeburt.bastard.schwuchtel.hure".split(".")), ae = /* @__PURE__ */ "hijueputa.hijodeputa.tomarnocu.malparido.malparida.gonorrea.carechimba.motherfucker.asshole.vaffanculo.hurensohn.arschloch.conchetumare.comemierda.hpta.fuck.puta.puto.mierda.bitch.cunt.nigger.faggot.caralho.putain.stronzo.scheisse".split(".");
function oe(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function se(e) {
	let t = oe(e).toLowerCase(), n = "";
	for (let e of t) N[e] ? n += N[e] : /[a-z]/.test(e) && (n += e);
	return n.replace(/([a-z])\1{2,}/g, "$1$1").replace(/([a-z])\1+/g, "$1");
}
function ce(e) {
	let t = oe(e).toLowerCase(), n = "";
	for (let e of t) N[e] ? n += N[e] : /[a-z]/.test(e) && (n += e);
	return n.replace(/([a-z])\1{2,}/g, "$1$1");
}
function le(e, t = 280) {
	if (typeof e != "string") return {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "empty"
	};
	let n = e.replace(/\s+/g, " ").trim();
	if (!n) return {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "empty"
	};
	if (re.test(n)) return re.lastIndex = 0, {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "spam"
	};
	if (re.lastIndex = 0, j.test(n) || M.test(n)) return j.lastIndex = 0, M.lastIndex = 0, {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "pii"
	};
	j.lastIndex = 0, M.lastIndex = 0;
	let r = !1, i = n.split(/(\s+)/).map((e) => {
		if (/^\s+$/.test(e)) return e;
		let t = e.replace(/^[^A-Za-zÀ-ÿ0-9@$!]+|[^A-Za-zÀ-ÿ0-9@$!]+$/g, "");
		if (!t) return e;
		let n = ce(t), i = se(t);
		return n && ie.has(n) || i && ie.has(i) ? (r = !0, "***") : e;
	});
	if (r) return {
		ok: !1,
		cleaned: "",
		censored: !0,
		blockedReason: "profanity"
	};
	let a = i.join("").slice(0, t).trim(), o = function(e) {
		return oe(e).toLowerCase().split("").map((e) => N[e] ?? e).join("").replace(/[^a-z]/g, "");
	}(a);
	if (o.length >= 4 && ae.some((e) => o.includes(e))) {
		let e = a.split(/\s+/).filter((e) => e.replace(/[^A-Za-zÀ-ÿ0-9@$!]/g, "").length <= 2).length >= 3, t = o.includes("tomarnocu") || o.includes("hijodeputa");
		if (e || a.includes(".") || t) return {
			ok: !1,
			cleaned: "",
			censored: !0,
			blockedReason: "profanity"
		};
	}
	return {
		ok: !0,
		cleaned: a,
		censored: r
	};
}
function P(e) {
	if (typeof e != "string") return !1;
	let t = e.trim();
	if (!t || t.length > 360) return !1;
	try {
		let e = new URL(t);
		if (e.protocol !== "https:") return !1;
		let n = e.hostname.toLowerCase();
		return n !== "giphy.com" && !n.endsWith(".giphy.com") ? !1 : /\.(gif|webp|png|jpe?g)$/i.test(e.pathname);
	} catch {
		return !1;
	}
}
function ue(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\s+/g, " ").trim();
	return t.length < 2 ? null : t.slice(0, 180);
}
var de = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/)\S+/gi, et = /\b(hijueputa|hpta|malparid[oa]s?|gonorrea|pirobo|carechimba|marica|maric[oó]n|put[oa]s?|pendej[oa]s?|cabr[oó]n(?:es)?|verga|chinga(?:r|da|do)?|coño|joder|mierda|est[uú]pid[oa]s?|idiota|imb[eé]cil|zorra|fuck(?:ing|er)?|bitch|asshole|motherfucker|shit)\b/gi;
function tt(e) {
	let t = ue(e);
	if (!t) return null;
	let n = t.replace(de, "[enlace bloqueado]").trim();
	if (n === "[enlace bloqueado]" || n.length < 2) return null;
	let r = le(n, 180);
	return r.ok ? r.cleaned.replace(et, "***").slice(0, 180) : n.replace(et, "***").slice(0, 180);
}
var nt = [
	"🔥",
	"🤯",
	"🧠",
	"❤️",
	"😂",
	"👏"
], rt = /^[A-Z2-9]{6,12}$/;
new Set(nt);
function it(e) {
	if (!e) return null;
	let t = e.trim().toUpperCase();
	return rt.test(t) ? t : null;
}
// src/utils/safety.ts
var at = "v1.0-2026", ot = 2592e6, st = 5184e6, ct = 24e4, lt = [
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
], ut = new Set(lt.map((e) => e.id));
function dt(e, t, n, r = /* @__PURE__ */ new Date()) {
	if (!Number.isInteger(e) || !Number.isInteger(t) || !Number.isInteger(n)) return null;
	let i = r.getUTCFullYear();
	if (e < 1900 || e > i || t < 1 || t > 12 || n < 1 || n > 31) return null;
	let a = new Date(Date.UTC(e, t - 1, n));
	if (a.getUTCFullYear() !== e || a.getUTCMonth() !== t - 1 || a.getUTCDate() !== n || a.getTime() > r.getTime()) return null;
	let o = i - e, s = r.getUTCMonth() + 1, c = r.getUTCDate();
	return (s < t || s === t && c < n) && --o, o >= 0 && o <= 130 ? o : null;
}
function en(e) {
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
		voiceBannedUntil: e.nowMs + ot,
		durationLabel: "30 días"
	} : n === 2 ? {
		triggered: !0,
		strikeCount: 2,
		permanent: !1,
		voiceBannedUntil: e.nowMs + st,
		durationLabel: "60 días"
	} : {
		triggered: !0,
		strikeCount: n,
		permanent: !0,
		voiceBannedUntil: null,
		durationLabel: "permanente"
	};
}
function tn(e, t = Date.now()) {
	return e ? !!(e.permanent || typeof e.voiceBannedUntil == "number" && e.voiceBannedUntil > t) : !1;
}
function nn(e, t = Date.now()) {
	if (!e) return "";
	if (e.permanent) return "permanente";
	if (typeof e.voiceBannedUntil != "number" || e.voiceBannedUntil <= t) return "";
	let n = e.voiceBannedUntil - t, r = Math.ceil(n / 864e5);
	return r <= 1 ? "menos de 1 día" : `${r} días`;
}
// src/utils/loyalty.ts
var rn = 255, an = /^[\p{L}\p{N}._\- ]{3,24}$/u, on = /^\d{4}$/, sn = [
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
function cn(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = sn[0];
	for (let e of sn) t >= e.min && (n = e);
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
function ln(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function un(e) {
	let t = ln(e);
	return an.test(t);
}
function dn(e) {
	let t = ln(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = ln(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function er(e) {
	return `u.${dn(e)}@enresumido.app`;
}
function tr(e) {
	return typeof e == "string" && on.test(e);
}
function nr(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function rr(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function ir(e) {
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
function ar(e, t, n) {
	return `v1|L:${rr(e)}|S:${rr(t)}|D:${rr(n)}`;
}
function or(e) {
	let t = nr(e.listened), n = nr(e.saved), r = nr(e.downloaded), i = ar(t, n, r);
	for (; i.length > rn;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = ar(t, n, r);
	}
	return i.slice(0, rn);
}
function sr(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = ir(t.slice(2)) : t.startsWith("S:") ? r = ir(t.slice(2)) : t.startsWith("D:") && (i = ir(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function cr(e, t) {
	return nr([...e, ...t]);
}
// server/authCrypto.ts
var lr = new TextEncoder(), ur = new TextDecoder(), dr = 1e5, ei = 4, ti = 18, ni = "enresumido_session", ri = `__Host-${ni}`, ii = 2592e3;
function ai(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function oi(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function si(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function ci(e, t) {
	let n = await crypto.subtle.importKey("raw", lr.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: dr,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function li(e) {
	let t = new Uint8Array(ei);
	crypto.getRandomValues(t);
	let n = await ci(e, t);
	return `v1:${ai(t)}:${ai(n)}`;
}
async function ui(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = oi(n[1]), r = oi(n[2]);
		return t.length !== ei || r.length !== ti ? !1 : si(await ci(e, t), r);
	} catch {
		return !1;
	}
}
function di(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function ea(e) {
	return crypto.subtle.importKey("raw", lr.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function ta(e, t) {
	let n = ai(lr.encode(JSON.stringify(e))), r = await ea(t), i = await crypto.subtle.sign("HMAC", r, lr.encode(n));
	return `${n}.${ai(new Uint8Array(i))}`;
}
async function na(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await ea(t);
		if (!si(oi(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, lr.encode(e))))) return null;
		let a = JSON.parse(ur.decode(oi(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function ra(e, t) {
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
function ia(e, t) {
	return e ? t ? ra(e, t) : ra(e, "__Host-enresumido_session") ?? ra(e, "enresumido_session") : null;
}
function aa(e, t) {
	let n = [
		`${t ? ri : ni}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${ii}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function oa(e) {
	let t = [`${ni}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${ri}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var sa = "https://api.loyverse.com/v1.0", ca = 1e4, la = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, F = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function ua(e) {
	let t = e?.trim();
	if (!t) throw new F(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function da(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function eo(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new F(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !la.test(n)) throw new F(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = da(e.id, 128), a = da(e.phone_number, 32), o = da(e.note, 255), s = da(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function to(e) {
	return e === 401 || e === 403 ? new F(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new F(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new F(400, "Los datos enviados no son válidos.") : new F(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function no(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(ca)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new F(504, "Tiempo de espera agotado al conectar con el servidor.") : new F(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function ro(e, t, n = fetch) {
	let r = ua(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !la.test(i)) throw new F(400, "El correo electrónico no tiene un formato válido.");
	let a = await no(n, `${sa}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw to(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function io(e, t, n = fetch) {
	let r = ua(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new F(400, "Identificador de cliente inválido.");
	let a = await no(n, `${sa}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw to(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function ao(e, t, n = fetch) {
	let r = ua(e), i = eo(t), a = await no(n, `${sa}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw to(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new F(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
var oo = new Map([
	{
		id: "fuego",
		label: "Brutal",
		bg: "#451a03",
		fg: "#fb923c",
		accent: "#fde047",
		emojiFallback: "🔥",
		anim: "er-stk-pulse"
	},
	{
		id: "mente",
		label: "Wow",
		bg: "#312e81",
		fg: "#c4b5fd",
		accent: "#f472b6",
		emojiFallback: "🤯",
		anim: "er-stk-pop"
	},
	{
		id: "aplauso",
		label: "Bravo",
		bg: "#3f2e09",
		fg: "#facc15",
		accent: "#fb923c",
		emojiFallback: "👏",
		anim: "er-stk-bounce"
	},
	{
		id: "corazon",
		label: "Me encantó",
		bg: "#4c0519",
		fg: "#fb7185",
		accent: "#fda4af",
		emojiFallback: "❤️",
		anim: "er-stk-pulse"
	},
	{
		id: "trofeo",
		label: "Crack",
		bg: "#422006",
		fg: "#fbbf24",
		accent: "#fef08a",
		emojiFallback: "🏆",
		anim: "er-stk-float"
	},
	{
		id: "cafe",
		label: "Buen plan",
		bg: "#2c1810",
		fg: "#d6a479",
		accent: "#f5e6d3",
		emojiFallback: "☕",
		anim: "er-stk-float"
	},
	{
		id: "cine",
		label: "Cine puro",
		bg: "#1e1b2e",
		fg: "#f8fafc",
		accent: "#d9aa63",
		emojiFallback: "🎬",
		anim: "er-stk-wiggle"
	},
	{
		id: "libro",
		label: "Joyita",
		bg: "#142921",
		fg: "#6ee7b7",
		accent: "#fde68a",
		emojiFallback: "📚",
		anim: "er-stk-float"
	},
	{
		id: "rayo",
		label: "Épico",
		bg: "#1e293b",
		fg: "#fde047",
		accent: "#38bdf8",
		emojiFallback: "⚡",
		anim: "er-stk-pop"
	},
	{
		id: "estrella",
		label: "10/10",
		bg: "#3b2f0b",
		fg: "#fde047",
		accent: "#f59e0b",
		emojiFallback: "⭐",
		anim: "er-stk-wiggle"
	},
	{
		id: "risa",
		label: "Me reí",
		bg: "#3b1d0a",
		fg: "#fdba74",
		accent: "#fef08a",
		emojiFallback: "😂",
		anim: "er-stk-bounce"
	},
	{
		id: "lagrima",
		label: "Me tocó",
		bg: "#172554",
		fg: "#93c5fd",
		accent: "#e0f2fe",
		emojiFallback: "🥹",
		anim: "er-stk-pulse"
	},
	{
		id: "cien",
		label: "100/100",
		bg: "#450a0a",
		fg: "#f87171",
		accent: "#fecaca",
		emojiFallback: "💯",
		anim: "er-stk-pop"
	},
	{
		id: "idea",
		label: "Gran idea",
		bg: "#1a2e05",
		fg: "#bef264",
		accent: "#fef08a",
		emojiFallback: "💡",
		anim: "er-stk-pulse"
	},
	{
		id: "corona",
		label: "Leyenda",
		bg: "#3b2a08",
		fg: "#fbbf24",
		accent: "#f43f5e",
		emojiFallback: "👑",
		anim: "er-stk-float"
	},
	{
		id: "saludo",
		label: "Presente",
		bg: "#0c2d48",
		fg: "#7dd3fc",
		accent: "#fde047",
		emojiFallback: "🎧",
		anim: "er-stk-wiggle"
	},
	{
		id: "genial",
		label: "¿Quién más?",
		bg: "#1e293b",
		fg: "#e2e8f0",
		accent: "#fbbf24",
		emojiFallback: "😎",
		anim: "er-stk-bounce"
	},
	{
		id: "sorpresa",
		label: "No puede ser",
		bg: "#3b0764",
		fg: "#e879f9",
		accent: "#f5d0fe",
		emojiFallback: "😱",
		anim: "er-stk-pop"
	},
	{
		id: "abrazo",
		label: "Abrazo",
		bg: "#3f1d2e",
		fg: "#f9a8d4",
		accent: "#fde68a",
		emojiFallback: "🤗",
		anim: "er-stk-wiggle"
	},
	{
		id: "misterio",
		label: "Me atrapó",
		bg: "#0f172a",
		fg: "#a5b4fc",
		accent: "#38bdf8",
		emojiFallback: "🕵️",
		anim: "er-stk-float"
	},
	{
		id: "musica",
		label: "Vibe top",
		bg: "#134e4a",
		fg: "#5eead4",
		accent: "#fef08a",
		emojiFallback: "🎶",
		anim: "er-stk-bounce"
	},
	{
		id: "palomitas",
		label: "Enganchado",
		bg: "#450a0a",
		fg: "#fde047",
		accent: "#fca5a5",
		emojiFallback: "🍿",
		anim: "er-stk-wiggle"
	},
	{
		id: "pensando",
		label: "Profundo",
		bg: "#1f2937",
		fg: "#cbd5e1",
		accent: "#d9aa63",
		emojiFallback: "🤔",
		anim: "er-stk-float"
	},
	{
		id: "victoria",
		label: "¡Lo logré!",
		bg: "#14532d",
		fg: "#86efac",
		accent: "#fde047",
		emojiFallback: "🙌",
		anim: "er-stk-bounce"
	}
].map((e) => [e.id, e]));
function I(e) {
	return typeof e == "string" && oo.has(e.trim());
}
var so = new Set([
	{
		id: "heart",
		emoji: "❤️",
		label: "Me encanta"
	},
	{
		id: "fire",
		emoji: "🔥",
		label: "Brutal"
	},
	{
		id: "mindblown",
		emoji: "🤯",
		label: "Wow"
	},
	{
		id: "clap",
		emoji: "👏",
		label: "Bravo"
	},
	{
		id: "bulb",
		emoji: "💡",
		label: "Gran aporte"
	}
].map((e) => e.id));
function co(e) {
	return typeof e == "string" && so.has(e.trim());
}
var lo = new Set([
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
function uo(e) {
	return typeof e == "string" && lo.has(e);
}
var es = /* @__PURE__ */ new Set(["miguel", "enresumido"]);
function L(e) {
	return e ? es.has(e.trim().toLowerCase()) : !1;
}
var ts = [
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
function ns(e) {
	let t = new Date(e), n = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())), r = n.getUTCDay() || 7;
	n.setUTCDate(n.getUTCDate() + 4 - r);
	let i = new Date(Date.UTC(n.getUTCFullYear(), 0, 1)), a = Math.ceil(((n.getTime() - i.getTime()) / 864e5 + 1) / 7);
	return {
		year: n.getUTCFullYear(),
		week: a
	};
}
function rs(e = Date.now()) {
	let { year: t, week: n } = ns(e), r = String(n).padStart(2, "0"), i = ts[(t * 53 + n) % ts.length] ?? ts[0];
	return {
		topicId: `week-${t}-${r}`,
		question: i.question,
		subtitle: i.subtitle
	};
}
// src/utils/pixelAvatar.ts
function is(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function R(e) {
	return typeof e == "string" && /^[A-Za-z0-9_-]{3,48}$/.test(e.trim());
}
function z(e) {
	return `px_${is((e || "oyente").trim()).toString(36).padStart(7, "0")}`;
}
// server/socialStore.ts
function as(e, t, n) {
	let r = t ? Math.max(0, Math.floor(t.strikeCount || 0)) : 0, i = !!t?.permanent, a = t?.voiceBannedUntil ?? null, o = t?.reason ?? "", s = tn({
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
var os = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Espiritualidad",
	"Estudio",
	"Libros"
]);
function ss(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var cs = 3, ls = 4.2, us = 80, ds = 8192, ec = 36e4, tc = 18e5, nc = 216e5, rc = 2592e5;
function ic(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 8 || t.length > 80 ? null : /^[A-Za-z0-9_-]+$/.test(t) ? t : null;
}
function ac(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return R(t) ? t : null;
}
function oc(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length > 90 ? null : t;
}
function sc(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 240 ? null : t;
}
function cc(e) {
	let t = new Date(e);
	return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`;
}
function lc(e, t, n) {
	let r = cc(n), i = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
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
function uc(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + cs * ls) / (n + cs) * 100) / 100
	};
}
function B(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function dc(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 140) : "";
}
function el(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > ds) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function tl(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function nl(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length < 2 || t.length > 180 ? null : t;
}
function rl(e) {
	if (typeof e != "number" || !Number.isFinite(e)) return null;
	let t = Math.floor(e);
	return t < 0 || t > 86400 ? null : t;
}
function il(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) typeof n == "string" && os.has(n) && !t.includes(n) && t.push(n);
	return t;
}
function al(e) {
	if (!e) return [];
	try {
		return il(JSON.parse(e));
	} catch {
		return [];
	}
}
function ol(e, t) {
	let n = ss(e).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(), r = ss(t).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
	if (r.length < 4 || n.length < 4) return !1;
	if (n.includes(r) || r.length >= 6 && r.includes(n)) return !0;
	let i = r.split(" ").filter((e) => e.length >= 4);
	if (i.length === 0) return !1;
	let a = new Set(n.split(" ")), o = 0;
	for (let e of i) a.has(e) && (o += 1);
	return i.length >= 2 && o === i.length;
}
function sl(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!os.has(n)) return { error: "Selecciona una categoría válida." };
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
function cl(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(V(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${us})`).run();
		} catch {}
	}
	async function n(t, n) {
		let [r, i] = await Promise.all([e.prepare("SELECT is_adult, terms_version, accepted_at FROM user_safety_consents WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null), e.prepare("SELECT strike_count, voice_banned_until, permanent, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null)]);
		return as(r ? {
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
			let r = Date.now() - ec, [i, a, o, s, c, l, u, d, f, p, m, h, g] = await Promise.all([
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
				e.episode_id && t > 0 && (b[e.episode_id] = uc(Number(e.total ?? 0), t));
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
			for (let e of p.results ?? []) if (e.episode_id && uo(e.reaction) && Number(e.cnt) > 0) {
				let t = E[e.episode_id] ?? {};
				t[e.reaction] = Number(e.cnt), E[e.episode_id] = t;
			}
			let D = {};
			for (let e of m.results ?? []) if (e.episode_id && uo(e.reaction)) {
				let t = D[e.episode_id] ?? [];
				t.includes(e.reaction) || t.push(e.reaction), D[e.episode_id] = t;
			}
			let O = [];
			for (let e of h.results ?? []) e.following_id && O.push(e.following_id);
			let ee = [];
			for (let e of g.results ?? []) e.favorite_user_id && ee.push(e.favorite_user_id);
			let te = [], k = [], A = null;
			if (t) {
				let [r, i, a] = await Promise.all([
					e.prepare("SELECT blocked_id FROM user_blocks WHERE blocker_id = ?").bind(t).all().catch(() => ({ results: [] })),
					e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ? UNION SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all().catch(() => ({ results: [] })),
					n(t, Date.now()).catch(() => null)
				]);
				te = (r.results ?? []).map((e) => e.blocked_id).filter(Boolean), k = (i.results ?? []).map((e) => e.other_id).filter(Boolean), A = a;
			}
			let ne = await this.listRecentViralEpisodeIds(Date.now()).catch(() => []);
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
				favoriteUserIds: ee,
				blockedUserIds: te,
				hiddenUserIds: k,
				safety: A,
				viralEpisodeIds: ne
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
				stats: uc(Number(c?.total ?? a), Number(c?.cnt ?? 1))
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
				category: os.has(e.category) ? e.category : "Libros",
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
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = ss(t);
			for (let e of o.results ?? []) if (ss(e.title) === s) return { duplicate: !0 };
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
			let n = await e.prepare("SELECT endpoint, p256dh, auth, user_id, username, categories_json, social_enabled, created_at, updated_at, last_reengage_at FROM push_subscriptions WHERE endpoint = ? LIMIT 1").bind(t).first();
			return n ? {
				endpoint: n.endpoint,
				p256dh: n.p256dh,
				auth: n.auth,
				userId: n.user_id,
				username: n.username,
				categories: al(n.categories_json),
				socialEnabled: n.social_enabled !== 0,
				createdAt: Number(n.created_at),
				updatedAt: Number(n.updated_at),
				lastReengageAt: n.last_reengage_at !== null && n.last_reengage_at !== void 0 ? Number(n.last_reengage_at) : null
			} : null;
		},
		async listPushSubscriptions(t = 500) {
			let n = Math.max(1, Math.min(2e3, Math.floor(t)));
			return ((await e.prepare("SELECT endpoint, p256dh, auth, user_id, username, categories_json, social_enabled, created_at, updated_at, last_reengage_at FROM push_subscriptions ORDER BY updated_at DESC LIMIT ?").bind(n).all()).results ?? []).map((e) => ({
				endpoint: e.endpoint,
				p256dh: e.p256dh,
				auth: e.auth,
				userId: e.user_id,
				username: e.username,
				categories: al(e.categories_json),
				socialEnabled: e.social_enabled !== 0,
				createdAt: Number(e.created_at),
				updatedAt: Number(e.updated_at),
				lastReengageAt: e.last_reengage_at !== null && e.last_reengage_at !== void 0 ? Number(e.last_reengage_at) : null
			}));
		},
		async markPushReengageSent(t, n) {
			await e.prepare("UPDATE push_subscriptions SET last_reengage_at = ? WHERE endpoint = ?").bind(n, t).run();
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
				categories: al(e.categories_json),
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
				category: os.has(e.category) ? e.category : "Libros"
			}));
		},
		async markTopicRequestFulfilled(t, n) {
			await e.prepare("UPDATE topic_requests SET fulfilled_episode_id = ? WHERE id = ?").bind(n, t).run();
		},
		async listTopicRequestVoterIds(t) {
			return ((await e.prepare("SELECT user_id FROM topic_votes WHERE request_id = ? LIMIT 100").bind(t).all()).results ?? []).map((e) => e.user_id).filter(Boolean);
		},
		async setLiveListener({ sessionKey: t, episodeId: n, active: r, nowMs: i }) {
			let a = i ?? Date.now(), o = a - ec;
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
			let n = (t ?? Date.now()) - ec;
			try {
				let t = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all(), r = {};
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (r[e.episode_id] = Number(e.cnt));
				return r;
			} catch {
				return {};
			}
		},
		async upsertCommunityProfile({ userId: t, username: n, avatarSeed: r, currentEpisodeId: i, currentEpisodeTitle: a, markActive: o = !0, nowMs: s }) {
			let c = s ?? Date.now(), l = r && R(r) ? r.trim() : z(t || n), u = n.trim().slice(0, 40) || "Oyente", d = i !== void 0, f = d ? i : null, p = d && a ? a.slice(0, 140) : null;
			try {
				if (d) {
					let n = 1, r = cc(c);
					if (o && f) try {
						let i = await e.prepare("SELECT streak_days, last_listen_day FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first(), a = lc(Number(i?.streak_days ?? 0), i?.last_listen_day ?? null, c);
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
			let r = n ?? Date.now(), i = Math.max(1, Math.min(200, Math.floor(t))), a = r - ec;
			try {
				let [t, n] = await Promise.all([e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first(), e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, bio, streak_days\n               FROM community_profiles\n               ORDER BY last_active_at DESC\n               LIMIT ?").bind(i).all().catch(() => e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at\n                   FROM community_profiles\n                   ORDER BY last_active_at DESC\n                   LIMIT ?").bind(i).all())]), r = (n.results ?? []).map((e) => {
					let t = Number(e.last_active_at);
					return {
						userId: e.user_id,
						username: e.username,
						avatarSeed: e.avatar_seed || z(e.user_id),
						currentEpisodeId: e.current_episode_id,
						currentEpisodeTitle: e.current_episode_title,
						isListeningNow: !!(e.current_episode_id && t >= a),
						lastActiveAt: t,
						streakDays: Number(e.streak_days ?? 0),
						bio: e.bio ?? "",
						isHost: L(e.username)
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
			for (let e of l.results ?? []) uo(e.reaction) && Number(e.cnt) > 0 && (u[e.reaction] = Number(e.cnt));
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
			let a = Date.now(), o = n.trim().slice(0, 40) || "Oyente", s = z(t || o);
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
					avatarSeed: a.get(e.user_id) || z(e.user_id || e.username),
					isHost: L(e.username),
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
				avatarSeed: (await e.prepare("SELECT avatar_seed FROM community_profiles WHERE user_id = ? LIMIT 1").bind(n).first().catch(() => null))?.avatar_seed || z(n || r),
				isHost: L(r),
				body: i,
				createdAt: o
			};
		},
		async deleteClubDebateReply(t, n) {
			let r = await e.prepare("DELETE FROM club_debate_replies WHERE id = ? AND user_id = ?").bind(t, n).run();
			return { deleted: Number(r.meta?.changes ?? 0) > 0 };
		},
		async getCommunityHubData(t, n, r) {
			let i = r ?? Date.now(), a = rs(i), o = i - ec, [s, c, l, u, d, f, p, m, h, g, _] = await Promise.all([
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
				let t = Number(e.last_active_at ?? 0), n = e.avatar_seed || z(e.user_id || e.username);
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
					isHost: L(t.username),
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
			let O = (_.results ?? []).map((e) => e.following_id).filter(Boolean), ee = new Set(O);
			t && ee.add(t);
			let te = (e) => n !== "following" || !!t && ee.has(e), k = (c.results ?? []).filter((e) => te(e.user_id)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || z(e.user_id || e.username),
				isHost: L(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			})), A = (l.results ?? []).filter((e) => te(e.user_id)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || z(e.user_id || e.username),
				isHost: L(e.username),
				timestampSeconds: Number(e.timestamp_seconds),
				body: e.body,
				createdAt: Number(e.created_at)
			})), ne = (s.results ?? []).map((e) => ({
				id: e.id,
				topicId: e.topic_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || z(e.user_id || e.username),
				isHost: L(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			}));
			return {
				debate: {
					...a,
					replies: ne
				},
				podium: D.slice(0, 5),
				recentComments: k,
				recentNotes: A,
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
			let r = (n ?? Date.now()) - tc;
			try {
				return ((await e.prepare("SELECT id, room_id, episode_id, episode_title, from_user_id, from_username, from_avatar_seed, to_user_id, status, created_at, responded_at\n             FROM room_invites\n             WHERE to_user_id = ? AND status = 'pending' AND created_at >= ?\n             ORDER BY created_at DESC\n             LIMIT 10").bind(t, r).all()).results ?? []).map((e) => ({
					id: e.id,
					roomId: e.room_id,
					episodeId: e.episode_id,
					episodeTitle: e.episode_title,
					fromUserId: e.from_user_id,
					fromUsername: e.from_username,
					fromAvatarSeed: e.from_avatar_seed || z(e.from_user_id || e.from_username),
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
				fromAvatarSeed: o.from_avatar_seed || z(o.from_user_id || o.from_username),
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
				error: "Esta cuenta quedó registrada como menor de 18 años y no puede acceder a salas ni al chat en vivo."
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
					avatarSeed: e.avatar_seed || z(e.blocked_id),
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
			let a = await e.prepare("SELECT strike_count, last_sanction_at, permanent, voice_banned_until, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t.reportedUserId).first().catch(() => null), o = Number(a?.last_sanction_at ?? 0), [s, c] = await Promise.all([e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ? AND created_at > ?").bind(t.reportedUserId, o).first(), e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ?").bind(t.reportedUserId).first()]), l = Number(s?.cnt ?? 1), u = Number(c?.cnt ?? l), d = en({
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
			let s = r === "solo-30d" ? 1 : r === "solo-60d" ? 2 : 3, c = +(r === "permanent"), l = r === "solo-30d" ? o + ot : r === "solo-60d" ? o + st : null;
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
			let r = (n ?? Date.now()) - ct;
			try {
				let [n, i] = await Promise.all([e.prepare("SELECT room_id, host_user_id, host_username, host_avatar_seed, episode_id, episode_title, topic, peer_count, max_peers, is_locked, created_at, updated_at\n               FROM active_public_rooms\n               WHERE updated_at >= ? AND is_locked = 0 AND peer_count < max_peers\n               ORDER BY updated_at DESC\n               LIMIT 30").bind(r).all(), t ? e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ?\n                   UNION\n                   SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })]), a = new Set((i.results ?? []).map((e) => e.other_id));
				return (n.results ?? []).filter((e) => !a.has(e.host_user_id)).map((e) => ({
					roomId: e.room_id,
					hostUserId: e.host_user_id,
					hostUsername: e.host_username,
					hostAvatarSeed: e.host_avatar_seed || z(e.host_user_id || e.host_username),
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
			let i = r ?? Date.now(), a = i - nc;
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
			let n = (t ?? Date.now()) - rc;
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
		},
		async getAllEpisodeChapters() {
			let t = {};
			try {
				let n = await e.prepare("SELECT episode_id, chapters_json FROM episode_chapters WHERE status = 'ready'").all();
				for (let e of n.results ?? []) try {
					let n = JSON.parse(e.chapters_json);
					Array.isArray(n) && n.length >= 2 && (t[e.episode_id] = n);
				} catch {}
			} catch {}
			return t;
		},
		async listEpisodeChapterRecords() {
			let t = {};
			try {
				let n = await e.prepare("SELECT episode_id, chapters_json, source, status, attempts, updated_at FROM episode_chapters").all();
				for (let e of n.results ?? []) {
					let n = [];
					try {
						let t = JSON.parse(e.chapters_json);
						Array.isArray(t) && (n = t);
					} catch {
						n = [];
					}
					t[e.episode_id] = {
						episodeId: e.episode_id,
						chapters: n,
						source: e.source || "ai",
						status: e.status === "ready" ? "ready" : "failed",
						attempts: Number(e.attempts ?? 0),
						updatedAt: Number(e.updated_at ?? 0)
					};
				}
			} catch {}
			return t;
		},
		async saveEpisodeChapters(t, n, r = "ai") {
			let i = Date.now();
			await e.prepare("INSERT INTO episode_chapters (episode_id, chapters_json, source, status, attempts, updated_at)\n           VALUES (?, ?, ?, 'ready', 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             chapters_json = excluded.chapters_json,\n             source = excluded.source,\n             status = 'ready',\n             attempts = episode_chapters.attempts + 1,\n             updated_at = excluded.updated_at").bind(t, JSON.stringify(n), r, i).run();
		},
		async markEpisodeChaptersFailed(t) {
			let n = Date.now();
			await e.prepare("INSERT INTO episode_chapters (episode_id, chapters_json, source, status, attempts, updated_at)\n           VALUES (?, '[]', 'ai', 'failed', 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             status = 'failed',\n             attempts = episode_chapters.attempts + 1,\n             updated_at = excluded.updated_at").bind(t, n).run();
		},
		async listClubPosts(t) {
			let n = Math.min(50, Math.max(1, Math.floor(t.limit ?? 25))), r = new Set(t.hiddenUserIds ?? []), i = t.viewerUserId ?? null, a = t.targetUserId ?? null, o = t.followingIds ?? [], s = [];
			if (a) s = (await e.prepare("SELECT id, user_id, username, avatar_seed, body, sticker_id, gif_url, post_type, episode_id, episode_title, meta_json, created_at\n             FROM club_posts\n             WHERE user_id = ?\n             ORDER BY created_at DESC\n             LIMIT ?").bind(a, n).all()).results ?? [];
			else {
				let r = t.filter === "following" ? Math.min(120, n * 3) : n;
				s = (await e.prepare("SELECT id, user_id, username, avatar_seed, body, sticker_id, gif_url, post_type, episode_id, episode_title, meta_json, created_at\n             FROM club_posts\n             ORDER BY created_at DESC\n             LIMIT ?").bind(r).all()).results ?? [];
			}
			let c = new Set(o), l = s.filter((e) => {
				let n = String(e.user_id || "");
				return r.has(n) ? !1 : !a && t.filter === "following" ? n === i || c.has(n) : !0;
			}).slice(0, n);
			if (l.length === 0) return [];
			let u = l.map((e) => String(e.id)), d = u.map(() => "?").join(","), [f, p] = await Promise.all([e.prepare(`SELECT id, post_id, user_id, username, avatar_seed, body, sticker_id, gif_url, created_at
             FROM club_post_comments
             WHERE post_id IN (${d})
             ORDER BY created_at ASC`).bind(...u).all(), e.prepare(`SELECT post_id, user_id, reaction
             FROM club_post_reactions
             WHERE post_id IN (${d})`).bind(...u).all()]), m = /* @__PURE__ */ new Map();
			for (let e of f.results ?? []) {
				let t = String(e.user_id || "");
				if (r.has(t)) continue;
				let n = String(e.post_id), i = m.get(n) ?? [];
				i.push({
					id: String(e.id),
					postId: n,
					userId: t,
					username: String(e.username || "Oyente"),
					avatarSeed: String(e.avatar_seed || z(t)),
					body: String(e.body || ""),
					stickerId: e.sticker_id ? String(e.sticker_id) : null,
					gifUrl: e.gif_url ? String(e.gif_url) : null,
					createdAt: Number(e.created_at || 0)
				}), m.set(n, i);
			}
			let h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
			for (let e of p.results ?? []) {
				let t = String(e.post_id), n = String(e.reaction);
				if (!co(n)) continue;
				let r = h.get(t) ?? {};
				if (r[n] = (r[n] ?? 0) + 1, h.set(t, r), i && String(e.user_id) === i) {
					let e = g.get(t) ?? [];
					e.includes(n) || e.push(n), g.set(t, e);
				}
			}
			return l.map((e) => {
				let t = String(e.id), n = String(e.user_id || ""), r = String(e.username || "Oyente"), i = null;
				if (typeof e.meta_json == "string" && e.meta_json.trim()) try {
					i = JSON.parse(e.meta_json);
				} catch {
					i = null;
				}
				let a = String(e.post_type || "note"), o = a === "share" || a === "minigame" || a === "activity" ? a : "note";
				return {
					id: t,
					userId: n,
					username: r,
					avatarSeed: String(e.avatar_seed || z(n)),
					isHost: L(r),
					body: String(e.body || ""),
					stickerId: e.sticker_id ? String(e.sticker_id) : null,
					gifUrl: e.gif_url ? String(e.gif_url) : null,
					postType: o,
					episodeId: e.episode_id ? String(e.episode_id) : null,
					episodeTitle: e.episode_title ? String(e.episode_title) : null,
					meta: i,
					createdAt: Number(e.created_at || 0),
					reactions: h.get(t) ?? {},
					myReactions: g.get(t) ?? [],
					comments: m.get(t) ?? []
				};
			});
		},
		async createClubPost(t) {
			let n = V(), r = Date.now(), i = t.body.replace(/\s+/g, " ").trim().slice(0, 420), a = I(t.stickerId) ? t.stickerId.trim() : null, o = P(t.gifUrl) ? t.gifUrl.trim() : null, s = t.postType ?? "note", c = t.episodeId ? t.episodeId.trim().slice(0, 180) : null, l = t.episodeTitle ? t.episodeTitle.trim().slice(0, 200) : null, u = t.meta ? JSON.stringify(t.meta) : null, d = R(t.avatarSeed) ? t.avatarSeed : z(t.userId);
			return await e.prepare("INSERT INTO club_posts (id, user_id, username, avatar_seed, body, sticker_id, gif_url, post_type, episode_id, episode_title, meta_json, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(n, t.userId, t.username, d, i, a, o, s, c, l, u, r).run(), {
				id: n,
				userId: t.userId,
				username: t.username,
				avatarSeed: d,
				isHost: L(t.username),
				body: i,
				stickerId: a,
				gifUrl: o,
				postType: s,
				episodeId: c,
				episodeTitle: l,
				meta: t.meta ?? null,
				createdAt: r,
				reactions: {},
				myReactions: [],
				comments: []
			};
		},
		async deleteClubPost(t, n) {
			let r = await e.prepare("SELECT user_id FROM club_posts WHERE id = ?").bind(t).first();
			return !r || r.user_id !== n ? !1 : (await Promise.all([
				e.prepare("DELETE FROM club_posts WHERE id = ?").bind(t).run(),
				e.prepare("DELETE FROM club_post_comments WHERE post_id = ?").bind(t).run(),
				e.prepare("DELETE FROM club_post_reactions WHERE post_id = ?").bind(t).run()
			]), !0);
		},
		async createClubPostComment(t) {
			let n = await e.prepare("SELECT id, user_id FROM club_posts WHERE id = ?").bind(t.postId).first();
			if (!n) return null;
			let r = V(), i = Date.now(), a = t.body.replace(/\s+/g, " ").trim().slice(0, 280), o = I(t.stickerId) ? t.stickerId.trim() : null, s = P(t.gifUrl) ? t.gifUrl.trim() : null, c = R(t.avatarSeed) ? t.avatarSeed : z(t.userId);
			return await e.prepare("INSERT INTO club_post_comments (id, post_id, user_id, username, avatar_seed, body, sticker_id, gif_url, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(r, t.postId, t.userId, t.username, c, a, o, s, i).run(), {
				comment: {
					id: r,
					postId: t.postId,
					userId: t.userId,
					username: t.username,
					avatarSeed: c,
					body: a,
					stickerId: o,
					gifUrl: s,
					createdAt: i
				},
				postOwnerId: n.user_id
			};
		},
		async deleteClubPostComment(t, n) {
			let r = await e.prepare("SELECT user_id FROM club_post_comments WHERE id = ?").bind(t).first();
			return !r || r.user_id !== n ? !1 : (await e.prepare("DELETE FROM club_post_comments WHERE id = ?").bind(t).run(), !0);
		},
		async toggleClubPostReaction(t, n, r) {
			let i = await e.prepare("SELECT 1 AS ok FROM club_post_reactions WHERE post_id = ? AND user_id = ? AND reaction = ?").bind(t, n, r).first(), a = !1;
			i ? (await e.prepare("DELETE FROM club_post_reactions WHERE post_id = ? AND user_id = ? AND reaction = ?").bind(t, n, r).run(), a = !1) : (await e.prepare("INSERT OR IGNORE INTO club_post_reactions (post_id, user_id, reaction, created_at)\n             VALUES (?, ?, ?, ?)").bind(t, n, r, Date.now()).run(), a = !0);
			let o = await e.prepare("SELECT reaction, COUNT(*) AS cnt FROM club_post_reactions WHERE post_id = ? GROUP BY reaction").bind(t).all(), s = {};
			for (let e of o.results ?? []) co(e.reaction) && (s[e.reaction] = Number(e.cnt || 0));
			return {
				postId: t,
				reaction: r,
				active: a,
				reactions: s
			};
		},
		async createDirectAudioShare(t) {
			let n = V(), r = Date.now(), i = (t.message || "").replace(/\s+/g, " ").trim().slice(0, 220), a = I(t.stickerId) ? t.stickerId.trim() : null, o = t.sagaId ? t.sagaId.trim().slice(0, 160) : null, s = R(t.fromAvatarSeed) ? t.fromAvatarSeed : z(t.fromUserId);
			return await e.prepare("INSERT INTO direct_audio_shares (id, from_user_id, from_username, from_avatar_seed, to_user_id, episode_id, episode_title, saga_id, message, sticker_id, read_at, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?)").bind(n, t.fromUserId, t.fromUsername, s, t.toUserId, t.episodeId.slice(0, 180), t.episodeTitle.slice(0, 200), o, i, a, r).run(), {
				id: n,
				fromUserId: t.fromUserId,
				fromUsername: t.fromUsername,
				fromAvatarSeed: s,
				toUserId: t.toUserId,
				episodeId: t.episodeId.slice(0, 180),
				episodeTitle: t.episodeTitle.slice(0, 200),
				sagaId: o,
				message: i,
				stickerId: a,
				readAt: null,
				createdAt: r
			};
		},
		async listDirectAudioShares(t, n = [], r = 40) {
			let i = Math.min(80, Math.max(1, Math.floor(r))), a = await e.prepare("SELECT id, from_user_id, from_username, from_avatar_seed, to_user_id, episode_id, episode_title, saga_id, message, sticker_id, read_at, created_at\n           FROM direct_audio_shares\n           WHERE to_user_id = ?\n           ORDER BY created_at DESC\n           LIMIT ?").bind(t, i).all(), o = new Set(n), s = [], c = 0;
			for (let e of a.results ?? []) {
				let n = String(e.from_user_id || "");
				if (o.has(n)) continue;
				let r = e.read_at !== null && e.read_at !== void 0 ? Number(e.read_at) : null;
				r || (c += 1), s.push({
					id: String(e.id),
					fromUserId: n,
					fromUsername: String(e.from_username || "Oyente"),
					fromAvatarSeed: String(e.from_avatar_seed || z(n)),
					toUserId: String(e.to_user_id || t),
					episodeId: String(e.episode_id || ""),
					episodeTitle: String(e.episode_title || ""),
					sagaId: e.saga_id ? String(e.saga_id) : null,
					message: String(e.message || ""),
					stickerId: e.sticker_id ? String(e.sticker_id) : null,
					readAt: r,
					createdAt: Number(e.created_at || 0)
				});
			}
			return {
				shares: s,
				unreadCount: c
			};
		},
		async markDirectAudioSharesRead(t, n) {
			let r = Date.now();
			if (n && n.length > 0) {
				let i = n.slice(0, 50), a = i.map(() => "?").join(",");
				await e.prepare(`UPDATE direct_audio_shares SET read_at = ? WHERE to_user_id = ? AND read_at IS NULL AND id IN (${a})`).bind(r, t, ...i).run();
			} else await e.prepare("UPDATE direct_audio_shares SET read_at = ? WHERE to_user_id = ? AND read_at IS NULL").bind(r, t).run();
		},
		async getEpisodeMinigame(t) {
			let n = await e.prepare("SELECT payload_json, status FROM episode_minigames WHERE episode_id = ?").bind(t).first();
			if (!n || n.status !== "ready" || !n.payload_json) return null;
			try {
				return JSON.parse(n.payload_json);
			} catch {
				return null;
			}
		},
		async listEpisodeMinigameRecords() {
			let t = await e.prepare("SELECT episode_id, kind, status, attempts, updated_at FROM episode_minigames").all(), n = {};
			for (let e of t.results ?? []) n[e.episode_id] = {
				episodeId: e.episode_id,
				kind: e.kind,
				status: e.status,
				attempts: Number(e.attempts || 0),
				updatedAt: Number(e.updated_at || 0)
			};
			return n;
		},
		async saveEpisodeMinigame(t, n) {
			let r = Date.now();
			await e.prepare("INSERT INTO episode_minigames (episode_id, kind, payload_json, status, attempts, updated_at)\n           VALUES (?, ?, ?, 'ready', 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             kind = excluded.kind,\n             payload_json = excluded.payload_json,\n             status = 'ready',\n             attempts = episode_minigames.attempts + 1,\n             updated_at = excluded.updated_at").bind(t, n.kind, JSON.stringify(n), r).run();
		},
		async markEpisodeMinigameFailed(t, n = "quiz") {
			let r = Date.now();
			await e.prepare("INSERT INTO episode_minigames (episode_id, kind, payload_json, status, attempts, updated_at)\n           VALUES (?, ?, '{}', 'failed', 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             status = 'failed',\n             attempts = episode_minigames.attempts + 1,\n             updated_at = excluded.updated_at").bind(t, n, r).run();
		},
		async saveEpisodeMinigameScore(t) {
			let n = Date.now(), r = await e.prepare("SELECT score, max_score, best_streak FROM episode_minigame_scores WHERE episode_id = ? AND user_id = ?").bind(t.episodeId, t.userId).first(), i = Math.max(1, Math.floor(t.maxScore)), a = Math.max(0, Math.min(i, Math.floor(t.score))), o = Math.max(0, Math.floor(t.bestStreak)), s = !r || a > Number(r.score || 0), c = r ? Math.max(Number(r.score || 0), a) : a, l = r ? Math.max(Number(r.best_streak || 0), o) : o;
			return await e.prepare("INSERT INTO episode_minigame_scores (episode_id, user_id, username, score, max_score, best_streak, played_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(episode_id, user_id) DO UPDATE SET\n             username = excluded.username,\n             score = excluded.score,\n             max_score = excluded.max_score,\n             best_streak = excluded.best_streak,\n             played_at = excluded.played_at").bind(t.episodeId, t.userId, t.username, c, i, l, n).run(), {
				entry: {
					userId: t.userId,
					username: t.username,
					score: c,
					maxScore: i,
					bestStreak: l,
					playedAt: n
				},
				isNewBest: s
			};
		},
		async getEpisodeMinigameLeaderboard(t, n = 10) {
			let r = Math.min(25, Math.max(1, Math.floor(n)));
			return ((await e.prepare("SELECT s.user_id, s.username, s.score, s.max_score, s.best_streak, s.played_at, p.avatar_seed\n           FROM episode_minigame_scores s\n           LEFT JOIN community_profiles p ON p.user_id = s.user_id\n           WHERE s.episode_id = ?\n           ORDER BY s.score DESC, s.best_streak DESC, s.played_at ASC\n           LIMIT ?").bind(t, r).all()).results ?? []).map((e) => {
				let t = String(e.user_id || "");
				return {
					userId: t,
					username: String(e.username || "Oyente"),
					avatarSeed: String(e.avatar_seed || z(t)),
					score: Number(e.score || 0),
					maxScore: Number(e.max_score || 1),
					bestStreak: Number(e.best_streak || 0),
					playedAt: Number(e.played_at || 0)
				};
			});
		},
		async getUserMinigameStats(t) {
			let [n, r, i] = await Promise.all([
				e.prepare("SELECT COUNT(*) AS played, SUM(CASE WHEN score >= max_score AND max_score > 0 THEN 1 ELSE 0 END) AS perfect\n             FROM episode_minigame_scores WHERE user_id = ?").bind(t).first(),
				e.prepare("SELECT COUNT(*) AS cnt FROM club_posts WHERE user_id = ?").bind(t).first(),
				e.prepare("SELECT COUNT(*) AS cnt FROM direct_audio_shares WHERE from_user_id = ?").bind(t).first()
			]);
			return {
				minigamesPlayed: Number(n?.played || 0),
				perfectScores: Number(n?.perfect || 0),
				clubPostsCount: Number(r?.cnt || 0),
				sharesSentCount: Number(i?.cnt || 0)
			};
		},
		async listUserMinigameScores(t) {
			let n = await e.prepare("SELECT episode_id, user_id, username, score, max_score, best_streak, played_at\n           FROM episode_minigame_scores\n           WHERE user_id = ?").bind(t).all(), r = {};
			for (let e of n.results ?? []) {
				let n = String(e.episode_id || "");
				n && (r[n] = {
					userId: String(e.user_id || t),
					username: String(e.username || "Oyente"),
					score: Number(e.score || 0),
					maxScore: Number(e.max_score || 1),
					bestStreak: Number(e.best_streak || 0),
					playedAt: Number(e.played_at || 0)
				});
			}
			return r;
		},
		async listGlobalChatMessages(t) {
			let n = Math.min(100, Math.max(1, Math.floor(t.limit ?? 80))), r = new Set(t.hiddenUserIds ?? []), i = t.viewerUserId ?? null, a = ((await e.prepare("SELECT id, user_id, username, avatar_seed, body, sticker_id, gif_url, reply_to_id, reply_to_username, reply_to_body, episode_id, episode_title, created_at\n           FROM club_global_chat\n           ORDER BY created_at DESC\n           LIMIT ?").bind(n).all()).results ?? []).filter((e) => !r.has(String(e.user_id || ""))).reverse();
			if (a.length === 0) return [];
			let o = a.map((e) => String(e.id)), s = o.map(() => "?").join(","), c = await e.prepare(`SELECT message_id, user_id, reaction
           FROM club_global_chat_reactions
           WHERE message_id IN (${s})`).bind(...o).all(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
			for (let e of c.results ?? []) {
				let t = String(e.message_id), n = String(e.reaction);
				if (!co(n)) continue;
				let r = l.get(t) ?? {};
				if (r[n] = (r[n] ?? 0) + 1, l.set(t, r), i && String(e.user_id) === i) {
					let e = u.get(t) ?? [];
					e.includes(n) || e.push(n), u.set(t, e);
				}
			}
			return a.map((e) => {
				let t = String(e.id), n = String(e.user_id || ""), r = String(e.username || "Oyente");
				return {
					id: t,
					userId: n,
					username: r,
					avatarSeed: String(e.avatar_seed || z(n)),
					isHost: L(r),
					body: String(e.body || ""),
					stickerId: e.sticker_id ? String(e.sticker_id) : null,
					gifUrl: e.gif_url ? String(e.gif_url) : null,
					replyToId: e.reply_to_id ? String(e.reply_to_id) : null,
					replyToUsername: e.reply_to_username ? String(e.reply_to_username) : null,
					replyToBody: e.reply_to_body ? String(e.reply_to_body) : null,
					episodeId: e.episode_id ? String(e.episode_id) : null,
					episodeTitle: e.episode_title ? String(e.episode_title) : null,
					createdAt: Number(e.created_at || 0),
					reactions: l.get(t) ?? {},
					myReactions: u.get(t) ?? []
				};
			});
		},
		async createGlobalChatMessage(t) {
			let n = V(), r = Date.now(), i = t.body.replace(/\s+/g, " ").trim().slice(0, 320), a = I(t.stickerId) ? t.stickerId.trim() : null, o = P(t.gifUrl) ? t.gifUrl.trim() : null, s = R(t.avatarSeed) ? t.avatarSeed : z(t.userId), c = t.replyToId ? t.replyToId.slice(0, 80) : null, l = t.replyToUsername ? t.replyToUsername.slice(0, 40) : null, u = t.replyToBody ? t.replyToBody.slice(0, 120) : null, d = t.episodeId ? t.episodeId.slice(0, 180) : null, f = t.episodeTitle ? t.episodeTitle.slice(0, 200) : null;
			return await e.prepare("INSERT INTO club_global_chat (id, user_id, username, avatar_seed, body, sticker_id, gif_url, reply_to_id, reply_to_username, reply_to_body, episode_id, episode_title, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(n, t.userId, t.username, s, i, a, o, c, l, u, d, f, r).run(), await e.prepare("DELETE FROM club_global_chat WHERE id NOT IN (\n             SELECT id FROM club_global_chat ORDER BY created_at DESC LIMIT 200\n           )").run(), {
				id: n,
				userId: t.userId,
				username: t.username,
				avatarSeed: s,
				isHost: L(t.username),
				body: i,
				stickerId: a,
				gifUrl: o,
				replyToId: c,
				replyToUsername: l,
				replyToBody: u,
				episodeId: d,
				episodeTitle: f,
				createdAt: r,
				reactions: {},
				myReactions: []
			};
		},
		async deleteGlobalChatMessage(t, n, r = !1) {
			let i = await e.prepare("SELECT user_id FROM club_global_chat WHERE id = ?").bind(t).first();
			return !i || !r && i.user_id !== n ? !1 : (await Promise.all([e.prepare("DELETE FROM club_global_chat WHERE id = ?").bind(t).run(), e.prepare("DELETE FROM club_global_chat_reactions WHERE message_id = ?").bind(t).run()]), !0);
		},
		async toggleGlobalChatReaction(t, n, r) {
			let i = await e.prepare("SELECT 1 AS ok FROM club_global_chat_reactions WHERE message_id = ? AND user_id = ? AND reaction = ?").bind(t, n, r).first(), a = !1;
			i ? await e.prepare("DELETE FROM club_global_chat_reactions WHERE message_id = ? AND user_id = ? AND reaction = ?").bind(t, n, r).run() : (await e.prepare("INSERT OR IGNORE INTO club_global_chat_reactions (message_id, user_id, reaction, created_at)\n             VALUES (?, ?, ?, ?)").bind(t, n, r, Date.now()).run(), a = !0);
			let o = await e.prepare("SELECT reaction, COUNT(*) AS cnt FROM club_global_chat_reactions WHERE message_id = ? GROUP BY reaction").bind(t).all(), s = {};
			for (let e of o.results ?? []) co(e.reaction) && (s[e.reaction] = Number(e.cnt || 0));
			return {
				messageId: t,
				reaction: r,
				active: a,
				reactions: s
			};
		},
		async recordReferral(t) {
			let n = t.referrerCode.replace(/\s+/g, " ").trim();
			if (!n || n.length < 2) return { recorded: !1 };
			let r = t.nowMs ?? Date.now();
			try {
				await e.prepare("CREATE TABLE IF NOT EXISTS user_referrals (\n              invited_user_id TEXT PRIMARY KEY,\n              referrer_user_id TEXT NOT NULL,\n              referrer_username TEXT NOT NULL,\n              invited_username TEXT NOT NULL,\n              ip_hash TEXT,\n              created_at INTEGER NOT NULL\n            )").run(), await e.prepare("CREATE INDEX IF NOT EXISTS idx_user_referrals_referrer ON user_referrals (referrer_user_id, created_at DESC)").run(), await e.prepare("CREATE INDEX IF NOT EXISTS idx_user_referrals_ip_time ON user_referrals (ip_hash, created_at DESC)").run();
			} catch {}
			if (await e.prepare("SELECT invited_user_id FROM user_referrals WHERE invited_user_id = ? LIMIT 1").bind(t.invitedUserId).first()) return { recorded: !1 };
			let i = n.toLowerCase().replace(/[^a-z0-9]/g, ""), a = await e.prepare("SELECT user_id, username FROM community_profiles\n           WHERE LOWER(TRIM(username)) = LOWER(?)\n           LIMIT 1").bind(n).first();
			if (!a && i.length >= 2 && (a = ((await e.prepare("SELECT user_id, username FROM community_profiles LIMIT 500").all()).results ?? []).find((e) => e.username.toLowerCase().replace(/[^a-z0-9]/g, "") === i) ?? null), !a || a.user_id === t.invitedUserId) return { recorded: !1 };
			if (t.ipHash) {
				let n = r - 864e5, i = await e.prepare("SELECT COUNT(*) AS cnt FROM user_referrals WHERE ip_hash = ? AND created_at >= ?").bind(t.ipHash, n).first();
				if (Number(i?.cnt || 0) >= 3) return { recorded: !1 };
			}
			return await e.prepare("INSERT OR IGNORE INTO user_referrals\n           (invited_user_id, referrer_user_id, referrer_username, invited_username, ip_hash, created_at)\n           VALUES (?, ?, ?, ?, ?, ?)").bind(t.invitedUserId, a.user_id, a.username, t.invitedUsername, t.ipHash ?? null, r).run(), {
				recorded: !0,
				referrerUserId: a.user_id,
				referrerUsername: a.username
			};
		},
		async getCommunityGrowthStats(t = null, n) {
			let r = n ?? Date.now(), i = 18e6, a = /* @__PURE__ */ new Date(r - i), o = Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate()) + i, s = await e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first().catch(() => ({ cnt: 0 })), c = await e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles WHERE created_at >= ?").bind(o).first().catch(() => ({ cnt: 0 })), l = Number(s?.cnt || 0), u = Number(c?.cnt || 0), d = 0, f = null, p = [], m = [];
			try {
				if (await e.prepare("CREATE TABLE IF NOT EXISTS user_referrals (\n              invited_user_id TEXT PRIMARY KEY,\n              referrer_user_id TEXT NOT NULL,\n              referrer_username TEXT NOT NULL,\n              invited_username TEXT NOT NULL,\n              ip_hash TEXT,\n              created_at INTEGER NOT NULL\n            )").run(), m = ((await e.prepare("SELECT p.username AS username,\n                    p.created_at AS created_at,\n                    r.referrer_username AS invited_by\n             FROM community_profiles p\n             LEFT JOIN user_referrals r ON r.invited_user_id = p.user_id\n             ORDER BY p.created_at DESC\n             LIMIT 12").all()).results ?? []).map((e) => ({
					username: e.username,
					invitedBy: e.invited_by || null,
					createdAt: Number(e.created_at || r)
				})), p = ((await e.prepare("SELECT r.referrer_user_id AS user_id,\n                    r.referrer_username AS username,\n                    p.avatar_seed AS avatar_seed,\n                    COUNT(*) AS cnt\n             FROM user_referrals r\n             LEFT JOIN community_profiles p ON p.user_id = r.referrer_user_id\n             GROUP BY r.referrer_user_id\n             HAVING cnt > 0\n             ORDER BY cnt DESC, MAX(r.created_at) ASC\n             LIMIT 10").all()).results ?? []).map((e) => ({
					userId: e.user_id,
					username: e.username,
					avatarSeed: e.avatar_seed || z(e.user_id),
					referralCount: Number(e.cnt || 0)
				})), t) {
					let n = await e.prepare("SELECT COUNT(*) AS cnt FROM user_referrals WHERE referrer_user_id = ?").bind(t).first();
					d = Number(n?.cnt || 0);
				}
			} catch {}
			if (t) {
				let n = await e.prepare("SELECT created_at FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null);
				if (n) {
					let t = await e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles WHERE created_at <= ?").bind(Number(n.created_at || r)).first().catch(() => null);
					f = t ? Number(t.cnt || 1) : l;
				}
			}
			let h = 1e4;
			return {
				totalRegisteredUsers: l,
				goalUsers: h,
				remainingUsers: Math.max(0, h - l),
				todayNewUsers: u,
				dailyGoal: 5,
				myReferralCount: d,
				myMemberNumber: f,
				topAmbassadors: p,
				recentRegistrations: m
			};
		},
		async createDonation(t) {
			let n = t.nowMs ?? Date.now();
			return await e.prepare("CREATE TABLE IF NOT EXISTS donations (\n            id TEXT PRIMARY KEY,\n            reference TEXT NOT NULL UNIQUE,\n            payment_link_id TEXT NOT NULL,\n            tier_id TEXT NOT NULL,\n            tier_name TEXT NOT NULL,\n            tier_emoji TEXT NOT NULL,\n            amount_usd INTEGER NOT NULL,\n            amount_cop INTEGER NOT NULL,\n            currency TEXT NOT NULL DEFAULT 'COP',\n            status TEXT NOT NULL DEFAULT 'pending',\n            user_id TEXT,\n            donor_display_name TEXT NOT NULL,\n            show_name INTEGER NOT NULL DEFAULT 0,\n            created_at INTEGER NOT NULL,\n            approved_at INTEGER\n          )").run().catch(() => void 0), await e.prepare("INSERT INTO donations (\n            id, reference, payment_link_id, tier_id, tier_name, tier_emoji,\n            amount_usd, amount_cop, currency, status, user_id,\n            donor_display_name, show_name, created_at, approved_at\n          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, NULL)").bind(t.id, t.reference, t.paymentLinkId, t.tierId, t.tierName, t.tierEmoji, Math.round(t.amountUsd), Math.round(t.amountCop), t.currency, t.userId, t.donorDisplayName, +!!t.showName, n).run(), {
				id: t.id,
				reference: t.reference,
				paymentLinkId: t.paymentLinkId,
				tierId: t.tierId,
				tierName: t.tierName,
				tierEmoji: t.tierEmoji,
				amountUsd: Math.round(t.amountUsd),
				amountCop: Math.round(t.amountCop),
				currency: t.currency,
				status: "pending",
				userId: t.userId,
				donorDisplayName: t.donorDisplayName,
				showName: t.showName,
				createdAt: n,
				approvedAt: null
			};
		},
		async getDonationByReference(t) {
			let n = await e.prepare("SELECT * FROM donations WHERE reference = ? LIMIT 1").bind(t).first().catch(() => null);
			return n ? {
				id: String(n.id),
				reference: String(n.reference),
				paymentLinkId: String(n.payment_link_id),
				tierId: String(n.tier_id),
				tierName: String(n.tier_name),
				tierEmoji: String(n.tier_emoji),
				amountUsd: Number(n.amount_usd || 0),
				amountCop: Number(n.amount_cop || 0),
				currency: String(n.currency) === "USD" ? "USD" : "COP",
				status: String(n.status) || "pending",
				userId: n.user_id ? String(n.user_id) : null,
				donorDisplayName: String(n.donor_display_name || "Un oyente"),
				showName: Number(n.show_name || 0) === 1,
				createdAt: Number(n.created_at || 0),
				approvedAt: n.approved_at ? Number(n.approved_at) : null
			} : null;
		},
		async getDonationByPaymentLinkId(t) {
			let n = await e.prepare("SELECT * FROM donations WHERE payment_link_id = ? LIMIT 1").bind(t).first().catch(() => null);
			return n ? {
				id: String(n.id),
				reference: String(n.reference),
				paymentLinkId: String(n.payment_link_id),
				tierId: String(n.tier_id),
				tierName: String(n.tier_name),
				tierEmoji: String(n.tier_emoji),
				amountUsd: Number(n.amount_usd || 0),
				amountCop: Number(n.amount_cop || 0),
				currency: String(n.currency) === "USD" ? "USD" : "COP",
				status: String(n.status) || "pending",
				userId: n.user_id ? String(n.user_id) : null,
				donorDisplayName: String(n.donor_display_name || "Un oyente"),
				showName: Number(n.show_name || 0) === 1,
				createdAt: Number(n.created_at || 0),
				approvedAt: n.approved_at ? Number(n.approved_at) : null
			} : null;
		},
		async markDonationApproved(t, n) {
			let r = n ?? Date.now(), i = await e.prepare("UPDATE donations SET status = 'approved', approved_at = ? WHERE id = ? AND status != 'approved'").bind(r, t).run(), a = Number(i.meta?.changes || 0) > 0, o = await e.prepare("SELECT * FROM donations WHERE id = ? LIMIT 1").bind(t).first().catch(() => null);
			return o ? {
				transitioned: a,
				donation: {
					id: String(o.id),
					reference: String(o.reference),
					paymentLinkId: String(o.payment_link_id),
					tierId: String(o.tier_id),
					tierName: String(o.tier_name),
					tierEmoji: String(o.tier_emoji),
					amountUsd: Number(o.amount_usd || 0),
					amountCop: Number(o.amount_cop || 0),
					currency: String(o.currency) === "USD" ? "USD" : "COP",
					status: String(o.status) || "approved",
					userId: o.user_id ? String(o.user_id) : null,
					donorDisplayName: String(o.donor_display_name || "Un oyente"),
					showName: Number(o.show_name || 0) === 1,
					createdAt: Number(o.created_at || 0),
					approvedAt: o.approved_at ? Number(o.approved_at) : null
				}
			} : {
				transitioned: !1,
				donation: null
			};
		},
		async createGlobalCelebration(t) {
			let n = t.nowMs ?? Date.now(), r = n + (t.ttlMs ?? 864e5);
			await e.prepare("CREATE TABLE IF NOT EXISTS global_celebrations (\n            id TEXT PRIMARY KEY,\n            donation_id TEXT NOT NULL UNIQUE,\n            tier_id TEXT NOT NULL,\n            tier_name TEXT NOT NULL,\n            amount_usd INTEGER NOT NULL,\n            donor_display_name TEXT NOT NULL,\n            applause_count INTEGER NOT NULL DEFAULT 0,\n            created_at INTEGER NOT NULL,\n            expires_at INTEGER NOT NULL\n          )").run().catch(() => void 0), await e.prepare("INSERT OR IGNORE INTO global_celebrations (\n            id, donation_id, tier_id, tier_name, amount_usd,\n            donor_display_name, applause_count, created_at, expires_at\n          ) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)").bind(t.id, t.donationId, t.tierId, t.tierName, Math.round(t.amountUsd), t.donorDisplayName, n, r).run();
			let i = await e.prepare("SELECT * FROM global_celebrations WHERE donation_id = ? LIMIT 1").bind(t.donationId).first();
			return {
				id: String(i?.id ?? t.id),
				donationId: String(i?.donation_id ?? t.donationId),
				tierId: String(i?.tier_id ?? t.tierId),
				tierName: String(i?.tier_name ?? t.tierName),
				amountUsd: Number(i?.amount_usd ?? t.amountUsd),
				donorDisplayName: String(i?.donor_display_name ?? t.donorDisplayName),
				applauseCount: Number(i?.applause_count ?? 0),
				createdAt: Number(i?.created_at ?? n),
				expiresAt: Number(i?.expires_at ?? r)
			};
		},
		async getLatestActiveCelebration(t) {
			let n = t ?? Date.now(), r = await e.prepare("SELECT * FROM global_celebrations WHERE expires_at > ? ORDER BY created_at DESC LIMIT 1").bind(n).first().catch(() => null);
			return r ? {
				id: String(r.id),
				donationId: String(r.donation_id),
				tierId: String(r.tier_id),
				tierName: String(r.tier_name),
				amountUsd: Number(r.amount_usd || 0),
				donorDisplayName: String(r.donor_display_name || "Un oyente"),
				applauseCount: Number(r.applause_count || 0),
				createdAt: Number(r.created_at || 0),
				expiresAt: Number(r.expires_at || 0)
			} : null;
		},
		async incrementCelebrationApplause(t) {
			let n = await e.prepare("UPDATE global_celebrations SET applause_count = applause_count + 1 WHERE id = ?").bind(t).run().catch(() => ({ meta: { changes: 0 } }));
			if (Number(n.meta?.changes || 0) === 0) return null;
			let r = await e.prepare("SELECT applause_count FROM global_celebrations WHERE id = ? LIMIT 1").bind(t).first().catch(() => null);
			return r ? Number(r.applause_count || 0) : null;
		}
	};
}
// server/webPush.ts
var ll = 1e4, ul = 43200, dl = 2048, eu = new TextEncoder();
function tu(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function nu(e) {
	let t = e.trim();
	if (!t || /[^A-Za-z0-9\-_=]/.test(t)) throw Error("Invalid base64url string");
	let n = t.replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = atob(r), a = new Uint8Array(i.length);
	for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
	return a;
}
function ru(...e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function iu(e) {
	let t = new Uint8Array(e.byteLength);
	return t.set(e), t.buffer;
}
function au(e) {
	let t = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!t) return !1;
	let n = t.slice(1).map((e) => Number.parseInt(e, 10));
	if (n.some((e) => e < 0 || e > 255)) return !0;
	let [r, i] = n;
	return r === 0 || r === 10 || r === 127 || r === 169 && i === 254 || r === 172 && i >= 16 && i <= 31 || r === 192 && i === 168 || r === 100 && i >= 64 && i <= 127;
}
function ou(e) {
	if (typeof e != "string") return !1;
	let t = e.trim(), n;
	if (!t || t.length > dl) return !1;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	if (n.protocol !== "https:" || n.username || n.password || n.port && n.port !== "443") return !1;
	let r = n.hostname.toLowerCase();
	return !(!r || !r.includes(".") || r.startsWith("[") || r.includes(":") || r === "localhost" || r.endsWith(".localhost") || r.endsWith(".local") || r.endsWith(".internal") || au(r));
}
function su(e, t) {
	if (typeof e != "string" || typeof t != "string") return !1;
	try {
		let n = nu(e), r = nu(t);
		return n.length === 65 && n[0] === 4 && r.length === 16;
	} catch {
		return !1;
	}
}
async function cu(e) {
	let t = nu(e.publicKey);
	if (t.length !== 65 || t[0] !== 4) throw Error("Invalid VAPID public key length");
	let n = tu(t.slice(1, 33)), r = tu(t.slice(33, 65));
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
async function lu(e, t, n = Math.floor(Date.now() / 1e3)) {
	let r = new URL(e).origin, i = `${tu(eu.encode(JSON.stringify({
		typ: "JWT",
		alg: "ES256"
	})))}.${tu(eu.encode(JSON.stringify({
		aud: r,
		exp: n + ul,
		sub: t.subject
	})))}`, a = await cu(t);
	return `vapid t=${i}.${tu(new Uint8Array(await crypto.subtle.sign({
		name: "ECDSA",
		hash: "SHA-256"
	}, a, iu(eu.encode(i)))))}, k=${t.publicKey.trim()}`;
}
async function uu(e, t, n, r) {
	let i = await crypto.subtle.importKey("raw", iu(t), "HKDF", !1, ["deriveBits"]), a = await crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: iu(e),
		info: iu(n)
	}, i, r * 8);
	return new Uint8Array(a);
}
async function du(e, t, n) {
	let r = nu(t), i = nu(n);
	if (r.length !== 65 || r[0] !== 4) throw Error("Invalid subscriber p256dh key");
	if (i.length !== 16) throw Error("Invalid subscriber auth secret");
	let a = await crypto.subtle.importKey("raw", iu(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !1, []), o = await crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveBits"]), s = new Uint8Array(await crypto.subtle.exportKey("raw", o.publicKey)), c = await uu(i, new Uint8Array(await crypto.subtle.deriveBits({
		name: "ECDH",
		public: a
	}, o.privateKey, 256)), ru(eu.encode("WebPush: info\0"), r, s), 32), l = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), u = eu.encode("Content-Encoding: aes128gcm\0"), d = eu.encode("Content-Encoding: nonce\0"), f = await uu(l, c, u, 16), p = await uu(l, c, d, 12), m = await crypto.subtle.importKey("raw", iu(f), "AES-GCM", !1, ["encrypt"]), h = ru(eu.encode(e), new Uint8Array([2])), g = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: iu(p),
		tagLength: 128
	}, m, iu(h))), _ = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(_.buffer).setUint32(0, 4096, !1), ru(l, _, new Uint8Array([s.length]), s, g);
}
async function ed(e, t, n) {
	if (!ou(e.endpoint) || !su(e.p256dh, e.auth)) return {
		ok: !1,
		status: 400,
		gone: !0
	};
	let r = await du(JSON.stringify(t), e.p256dh, e.auth), i = await lu(e.endpoint, n), a = new AbortController(), o = setTimeout(() => a.abort(), ll);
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
			body: iu(r),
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
// src/utils/sagaGrouping.ts
var td = /* @__PURE__ */ new Set([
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
]), nd = /\s*\((\d{4})\)\s*$/, rd = /^(.+?)(?::|\s+[—–-]\s+)(.+)$/, id = /\s+(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(?:\d+|[ivx]+)\s*$/iu, ad = /\s+(?:principiante|b[aá]sico|inicial|intermedio|avanzado|experto|introducci[oó]n)\s*$/iu, od = /\b(?:principiante|b[aá]sico|intermedio|avanzado|nivel)\b/iu, sd = {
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
function H(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
function cd(e) {
	return e.replace(nd, "").trim();
}
function ld(e) {
	let t = e.match(nd);
	if (!t) return null;
	let n = Number.parseInt(t[1], 10);
	return Number.isFinite(n) ? n : null;
}
function ud(e) {
	let t = e.trim();
	if (t.length < 4) return !1;
	let n = H(t);
	return !(n.length < 4 || td.has(n));
}
function dd(e) {
	let t = cd(e), n = H(t), r = t.match(rd);
	if (r) {
		let e = r[1].trim();
		if (ud(e)) return {
			noYear: t,
			baseKey: n,
			candidateRoot: e,
			candidateKey: H(e)
		};
	}
	let i = t;
	return id.test(i) ? i = i.replace(id, "").trim() : ad.test(i) && (i = i.replace(ad, "").trim()), i.length < t.length && ud(i) ? {
		noYear: t,
		baseKey: n,
		candidateRoot: i,
		candidateKey: H(i)
	} : {
		noYear: t,
		baseKey: n,
		candidateRoot: null,
		candidateKey: null
	};
}
function ef(e) {
	let t = H(e);
	return /\b(?:principiante|basico|inicial|introduccion|fundamentos)\b/.test(t) ? 1 : /\b(?:intermedio|medio)\b/.test(t) ? 2 : /\b(?:avanzado|experto|pro)\b/.test(t) ? 3 : /\b(?:master|maestria)\b/.test(t) ? 4 : null;
}
function tf(e) {
	let t = e.toLowerCase().trim();
	if (/^\d+$/.test(t)) {
		let e = Number.parseInt(t, 10);
		return Number.isFinite(e) ? e : null;
	}
	return sd[t] ?? null;
}
function nf(e) {
	let t = e.match(/\b(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(\d+|[ivx]+)\b/iu);
	if (t) return tf(t[1]);
	let n = e.match(/#\s*(\d+)\b/);
	if (n) return tf(n[1]);
	let r = e.match(/\b(ii|iii|iv|v|vi|vii|viii|ix|x)\s*$/iu);
	return r ? tf(r[1]) : null;
}
function rf(e, t) {
	let n = e.trim(), r = t.trim();
	if (!r) return n;
	let i = cd(n), a = ld(n), o = a ? ` (${a})` : "", s = H(i), c = H(r);
	if (s === c) return o.trim();
	let l = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), u = RegExp(`^${l}(?:\\s*(?::|[—–-])\\s*|\\s+)(.*)$`, "iu"), d = i.match(u);
	if (d) {
		let e = d[1].trim();
		return e ? `${e}${o}` : o.trim();
	}
	let f = i.match(rd);
	if (f && H(f[1]) === c) {
		let e = f[2].trim();
		return e ? `${e}${o}` : o.trim();
	}
	return n;
}
function af(e, t) {
	let n = cd(rf(e.title, t)), r = cd(e.title), i = H(r) === H(t) && nf(r) === null && ef(r) === null, a = ef(n) ?? ef(r), o = nf(n) ?? nf(r), s = ld(e.title) ?? 9999;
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
function of(e, t) {
	return [...e].sort((e, n) => {
		let r = af(e, t), i = af(n, t);
		return r.group === i.group ? r.rank === i.rank ? r.year === i.year ? r.pubTimestamp === i.pubTimestamp ? r.editionNumber - i.editionNumber : r.pubTimestamp - i.pubTimestamp : r.year - i.year : r.rank - i.rank : r.group - i.group;
	});
}
function sf(e) {
	let t = Math.max(1, Math.round(Math.max(0, e) / 60));
	if (t >= 60) {
		let e = Math.floor(t / 60), n = t % 60;
		return n > 0 ? `${e}h ${n}m` : `${e}h`;
	}
	return `${t} min`;
}
function cf(e, t) {
	let n = t.length;
	return e === "Estudio" && t.some((e) => od.test(e.title)) ? `${n} niveles` : e === "Películas" ? `${n} películas` : e === "Series" ? `${n} episodios` : `${n} partes`;
}
function lf(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.category);
		e ? e.push(n) : t.set(n.category, [n]);
	}
	let n = [];
	for (let [e, r] of t.entries()) {
		let t = /* @__PURE__ */ new Map(), i = r.map((e) => {
			let n = e.sagaTitle?.trim() || null, r = n ? H(n) : null, i = dd(e.title);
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
			let i = of(r.members, r.title), a = i.reduce((e, t) => e + (Number.isFinite(t.durationSeconds) ? t.durationSeconds : 0), 0), o = i.reduce((e, t) => Math.max(e, t.pubTimestamp || 0), 0), s = i[0].imageUrl;
			n.push({
				id: `${H(e)}::${t}`,
				title: r.title,
				category: e,
				episodes: i,
				coverUrl: s,
				totalDurationSeconds: a,
				totalDurationLabel: sf(a),
				badgeLabel: cf(e, i),
				latestPubTimestamp: o
			});
		}
	}
	return n;
}
// src/utils/audioUtils.ts
function uf(e) {
	if (!Number.isFinite(e) || e < 0) return "00:00";
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = String(r).padStart(2, "0"), o = String(i).padStart(2, "0");
	return n > 0 ? `${n}:${a}:${o}` : `${a}:${o}`;
}
// server/seo.ts
function df(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function ep(e, t) {
	if (typeof e == "number" && Number.isFinite(e) && e > 0) try {
		return new Date(e).toISOString().slice(0, 10);
	} catch {
		return null;
	}
	if (t) {
		let e = Date.parse(t);
		if (Number.isFinite(e) && e > 0) return new Date(e).toISOString().slice(0, 10);
	}
	return null;
}
function tp(e) {
	if (!Number.isFinite(e) || e <= 0) return;
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = "PT";
	return n > 0 && (a += `${n}H`), r > 0 && (a += `${r}M`), (i > 0 || n === 0 && r === 0) && (a += `${i}S`), a;
}
function np(e, t, n) {
	let r = n.replace(/\/$/, ""), i = ep(e.reduce((e, t) => t.pubTimestamp > e ? t.pubTimestamp : e, 0)), a = [];
	a.push([
		"  <url>",
		`    <loc>${df(`${r}/`)}</loc>`,
		i ? `    <lastmod>${i}</lastmod>` : null,
		"    <changefreq>daily</changefreq>",
		"    <priority>1.0</priority>",
		"  </url>"
	].filter(Boolean).join("\n"));
	for (let t of e) {
		if (!t.id) continue;
		let e = ep(t.pubTimestamp, t.pubDate);
		a.push([
			"  <url>",
			`    <loc>${df(`${r}/?ep=${encodeURIComponent(t.id)}`)}</loc>`,
			e ? `    <lastmod>${e}</lastmod>` : null,
			"    <changefreq>monthly</changefreq>",
			"    <priority>0.8</priority>",
			"  </url>"
		].filter(Boolean).join("\n"));
	}
	for (let e of t) {
		if (!e.id) continue;
		let t = ep(e.latestPubTimestamp);
		a.push([
			"  <url>",
			`    <loc>${df(`${r}/?saga=${encodeURIComponent(e.id)}`)}</loc>`,
			t ? `    <lastmod>${t}</lastmod>` : null,
			"    <changefreq>weekly</changefreq>",
			"    <priority>0.7</priority>",
			"  </url>"
		].filter(Boolean).join("\n"));
	}
	return [
		"<?xml version=\"1.0\" encoding=\"UTF-8\"?>",
		"<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">",
		...a,
		"</urlset>",
		""
	].join("\n");
}
function rp(e, t, n, r) {
	let i = t.replace(/\/$/, ""), a = (e.summary || "").replace(/\s+/g, " ").trim(), o = tp(e.durationSeconds), s = e.pubTimestamp > 0 && Number.isFinite(e.pubTimestamp) ? new Date(e.pubTimestamp).toISOString() : void 0, c = {
		"@context": "https://schema.org",
		"@type": "PodcastEpisode",
		name: e.title,
		url: n,
		description: a || `Resumen completo en audio de ${e.title} (${e.category}) gratis en EnResumido.`,
		image: r || `${i}/og-enresumido-v5.png`,
		inLanguage: "es",
		isAccessibleForFree: !0,
		partOfSeries: {
			"@type": "PodcastSeries",
			name: "EnResumido",
			url: `${i}/`,
			inLanguage: "es",
			image: `${i}/icon-512-v5.png`
		}
	};
	return o && (c.timeRequired = o), s && (c.datePublished = s), e.category && (c.genre = e.category), JSON.stringify(c).replace(/<\//g, "<\\/");
}
// server/ogRenderer.ts
function ip(e) {
	return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
}
function ap(e, t = "landscape") {
	let n = e?.trim() || "";
	return /^https?:\/\//i.test(n) ? t === "square" ? `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=1080&h=1080&fit=cover&output=jpg&q=88` : `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=1200&h=630&fit=contain&cbg=10100e&output=jpg&q=85` : null;
}
function op(e) {
	let t = e.origin.replace(/\/$/, ""), n = e.imageUrl?.trim() || "", r = /^https?:\/\//i.test(n);
	return r && e.episodeId ? {
		url: `${t}/api/og-image?ep=${encodeURIComponent(e.episodeId)}&v=2`,
		width: 1200,
		height: 630,
		mimeType: "image/jpeg"
	} : r && e.sagaId ? {
		url: `${t}/api/og-image?saga=${encodeURIComponent(e.sagaId)}&v=2`,
		width: 1200,
		height: 630,
		mimeType: "image/jpeg"
	} : {
		url: `${t}/og-enresumido-v5.png`,
		width: 1200,
		height: 630,
		mimeType: "image/png"
	};
}
function sp(e) {
	if (!e) return null;
	let t = e.trim();
	if (!/^\d+$/.test(t)) return null;
	let n = Number.parseInt(t, 10);
	return !Number.isFinite(n) || n < 1 || n > 86400 ? null : n;
}
function cp(e, t) {
	return e.replace(t, "");
}
function lp(e) {
	let t = ip(e.ogImg.url);
	return [
		`<link rel="canonical" href="${e.escUrl}" />`,
		`<meta name="description" content="${e.escDesc}" />`,
		"<meta property=\"og:type\" content=\"article\" />",
		"<meta property=\"og:locale\" content=\"es_CO\" />",
		"<meta property=\"og:locale:alternate\" content=\"es_419\" />",
		"<meta property=\"og:site_name\" content=\"EnResumido\" />",
		`<meta property="og:url" content="${e.escUrl}" />`,
		`<meta property="og:title" content="${e.escTitle}" />`,
		`<meta property="og:description" content="${e.escDesc}" />`,
		`<meta property="og:image" content="${t}" />`,
		`<meta property="og:image:secure_url" content="${t}" />`,
		`<meta property="og:image:width" content="${e.ogImg.width}" />`,
		`<meta property="og:image:height" content="${e.ogImg.height}" />`,
		`<meta property="og:image:type" content="${e.ogImg.mimeType}" />`,
		`<meta property="og:image:alt" content="${e.escTitle}" />`,
		"<meta name=\"twitter:card\" content=\"summary_large_image\" />",
		`<meta name="twitter:url" content="${e.escUrl}" />`,
		`<meta name="twitter:title" content="${e.escTitle}" />`,
		`<meta name="twitter:description" content="${e.escDesc}" />`,
		`<meta name="twitter:image" content="${t}" />`,
		`<meta name="twitter:image:alt" content="${e.escTitle}" />`
	].join("\n    ");
}
function up(e, t) {
	let n = e.replace(/<title>[\s\S]*?<\/title>/i, `<title>${t}</title>`);
	return n = cp(n, /<link\s+rel="canonical"[^>]*\/?>\s*/gi), n = cp(n, /<meta\s+name="description"[^>]*\/?>\s*/gi), n = cp(n, /<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi), n = cp(n, /<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi), n = cp(n, /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi);
}
function dp(e, t, n, r, i) {
	let a = n.replace(/\/$/, ""), o = typeof r == "number" && Number.isFinite(r) && r >= 1 ? Math.floor(r) : null, s = it(i), c = s ? `Escucha conmigo: ${t.title} · EnResumido` : `${t.title} — EnResumido`, l = (t.summary || "").replace(/\s+/g, " ").trim(), u = l.length > 140 ? `${l.slice(0, 137).trimEnd()}...` : l, d = o ? ` · Desde ${uf(o)}` : "", f = s ? "Únete a mi sala en vivo para escuchar y comentar este resumen juntos con chat y reacciones en tiempo real." : u ? `${t.durationFormatted} · ${t.category}${d} — ${u}` : `${t.durationFormatted} · ${t.category}${d} · Escúchalo en EnResumido`, p = op({
		origin: a,
		imageUrl: t.imageUrl,
		episodeId: t.id
	}), m = `${a}/?ep=${encodeURIComponent(t.id)}${o ? `&t=${o}` : ""}${s ? `&room=${encodeURIComponent(s)}` : ""}`, h = ip(c), g = ip(f), _ = ip(m), v = up(e, h), y = lp({
		escTitle: h,
		escDesc: g,
		escUrl: _,
		ogImg: p
	}), b = `<script type="application/ld+json">${rp(t, a, m, p.url)}<\/script>`;
	return /<\/head>/i.test(v) && (v = v.replace(/<\/head>/i, `    ${y}
    ${b}
  </head>`)), v;
}
function em(e, t, n) {
	let r = n.replace(/\/$/, ""), i = `${t.title} (${t.badgeLabel}) — EnResumido`, a = (t.episodes[0]?.summary || "").replace(/\s+/g, " ").trim(), o = a.length > 140 ? `${a.slice(0, 137).trimEnd()}...` : a, s = o ? `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} — ${o}` : `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} · Escúchala en EnResumido`, c = op({
		origin: r,
		imageUrl: t.coverUrl,
		sagaId: t.id
	}), l = `${r}/?saga=${encodeURIComponent(t.id)}`, u = ip(i), d = ip(s), f = ip(l), p = up(e, u), m = lp({
		escTitle: u,
		escDesc: d,
		escUrl: f,
		ogImg: c
	});
	return /<\/head>/i.test(p) && (p = p.replace(/<\/head>/i, `    ${m}
  </head>`)), p;
}
// src/utils/minigames.ts
var tm = [
	{
		level: 1,
		title: "Oyente Nuevo",
		minXp: 0
	},
	{
		level: 2,
		title: "Explorador",
		minXp: 60
	},
	{
		level: 3,
		title: "Crítico del Club",
		minXp: 180
	},
	{
		level: 4,
		title: "Sabio del Club",
		minXp: 400
	},
	{
		level: 5,
		title: "Leyenda EnResumido",
		minXp: 750
	}
];
function nm(e) {
	let t = Math.max(0, e.referralsCount ?? 0), n = Math.max(0, e.listenedCount) * 15 + Math.max(0, e.streakDays) * 10 + Math.max(0, e.minigamesPlayed) * 20 + Math.max(0, e.perfectScores) * 30 + Math.max(0, e.clubPostsCount) * 12 + Math.max(0, e.commentsCount) * 8 + Math.max(0, e.sharesSentCount) * 10 + t * 30, r = tm[0], i = tm[1].minXp;
	for (let e = 0; e < tm.length; e += 1) n >= tm[e].minXp && (r = tm[e], i = e + 1 < tm.length ? tm[e + 1].minXp : null);
	let a = i === null ? 100 : Math.max(0, Math.min(100, Math.round((n - r.minXp) / (i - r.minXp) * 100))), o = [];
	return e.isHost && o.push("host"), e.streakDays >= 3 && o.push("racha-3"), e.streakDays >= 7 && o.push("racha-7"), e.perfectScores >= 1 && o.push("perfect-score"), e.minigamesPlayed >= 5 && o.push("player-5"), e.sharesSentCount >= 1 && o.push("sharer"), e.clubPostsCount + e.commentsCount >= 5 && o.push("commenter"), t >= 1 && o.push("ref-1"), t >= 5 && o.push("ref-5"), t >= 15 && o.push("ref-15"), t >= 50 && o.push("ref-50"), t >= 100 && o.push("ref-100"), {
		level: {
			level: r.level,
			title: r.title,
			xp: n,
			nextLevelXp: i,
			progressPercent: a
		},
		badges: o
	};
}
// server/wsToken.ts
var rm = new TextEncoder();
new TextDecoder();
function im(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
async function am(e) {
	return crypto.subtle.importKey("raw", rm.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign"]);
}
async function om(e, t, n = 3e5, r = Date.now()) {
	let i = e.trim();
	if (!i) throw Error("Missing CLUB_LIVE_SECRET");
	let a = {
		uid: t.uid.trim().slice(0, 80),
		name: t.name.trim().slice(0, 40) || "Oyente",
		adultOk: !!t.adultOk,
		exp: r + Math.max(1e3, n)
	}, o = im(rm.encode(JSON.stringify(a))), s = await am(i), c = await crypto.subtle.sign("HMAC", s, rm.encode(o));
	return `${o}.${im(new Uint8Array(c))}`;
}
// server/apiRouter.ts
var sm = /* @__PURE__ */ new Map(), cm = /* @__PURE__ */ new Map(), lm = "https://enresumido-rooms.migueleheredia.workers.dev/club/broadcast";
async function U(e, t) {
	let n = e.CLUB_LIVE_SECRET?.trim() || "";
	if (n) try {
		await fetch(lm, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Club-Secret": n
			},
			body: JSON.stringify(t)
		});
	} catch {}
}
var um = 1e4, dm = 15, eh = 5, th = 6e5, nh = 1e4, rh = 2e4, ih = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", ah = "entry.385648377", oh = ih, sh = ah, ch = "https://docs.google.com/forms/d/e/1FAIpQLSf3TzxRcUJpiq05w6cjx1M29V9aOkTOdrA55vOR3QpednA4rw/formResponse", lh = {
	type: "entry.260124546",
	title: "entry.400551896",
	creator: "entry.1010226234"
}, uh = {
	Libros: "Libro",
	Películas: "Pelicula",
	Series: "Serie",
	Documentales: "Documental",
	Biografías: "Biografia",
	Historia: "Otro",
	Espiritualidad: "Otro",
	Estudio: "Otro"
};
function dh(e) {
	let t = new URLSearchParams(), n = uh[e.category] ?? "Otro", r = e.title.trim(), i = e.category === "Historia" || e.category === "Espiritualidad" || e.category === "Estudio" ? `${r} [${e.category}]` : r, a = e.note.trim(), o = e.username.trim() || "Invitado", s = a ? `${a} | Usuario: @${o}` : `Usuario: @${o}`;
	return t.set(lh.type, n), t.set(lh.title, i), t.set(lh.creator, s), t;
}
async function eg(e) {
	try {
		let t = dh(e);
		return (await fetch(ch, {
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
var tg = 15, ng = 3e5, rg = 12e3, ig = /bot\b|crawler|spider|slurp|ahrefs|semrush|mj12bot|dotbot|bingpreview|bytespider|petalbot|gptbot|claudebot|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|headlesschrome|lighthouse|pagespeed|phantomjs|puppeteer|playwright/i;
function ag(e) {
	return !!e && ig.test(e);
}
var og = 8, sg = 6e5, cg = 20, lg = 6e4, ug = 500, dg = 16384, e_ = null, t_ = 0, W = /* @__PURE__ */ new Map(), n_ = /* @__PURE__ */ new Map(), r_ = /* @__PURE__ */ new Map(), i_ = /* @__PURE__ */ new Map(), a_ = function() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = [], l = /* @__PURE__ */ new Map(), u = [], d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = [], h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = [], v = [], y = /* @__PURE__ */ new Map(), b = [], x = /* @__PURE__ */ new Map(), S = [], C = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), te = [], k = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), ne = [], re = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), M = [];
	function N(e, t) {
		return as(k.get(e) ?? null, re.get(e) ?? null, t);
	}
	function ie(e) {
		let t = /* @__PURE__ */ new Set(), n = A.get(e);
		if (n) for (let e of n) t.add(e);
		for (let [n, r] of A) r.has(e) && t.add(n);
		return t;
	}
	let ae = null;
	function oe(e) {
		let t = e - ec, n = {};
		for (let [e, r] of h) r.updatedAt < t ? h.delete(e) : n[r.episodeId] = (n[r.episodeId] ?? 0) + 1;
		return n;
	}
	function se(e) {
		c.unshift({
			...e,
			id: V(),
			createdAt: Date.now()
		}), c.length > us && (c.length = us);
	}
	return {
		async getSocialSummary(e) {
			let t = {}, r = [];
			for (let [i, a] of n) a.size > 0 && (t[i] = a.size), e && a.has(e) && r.push(i);
			let a = {}, c = [];
			for (let [t, n] of i) n.size > 0 && (a[t] = n.size), e && n.has(e) && c.push(t);
			let l = {}, d = {};
			for (let [t, n] of s) {
				if (n.size === 0) continue;
				let r = 0;
				for (let [i, a] of n) r += a, e && i === e && (d[t] = a);
				l[t] = uc(r, n.size);
			}
			let f = {};
			for (let e of u) f[e.episodeId] = (f[e.episodeId] ?? 0) + 1;
			let p = {};
			for (let [e, t] of E) p[e] = t.avatarSeed;
			let m = {}, h = {};
			for (let [t, n] of D) {
				let r = {};
				for (let [i, a] of n) if (a.size > 0 && (r[i] = a.size), e && a.has(e)) {
					let e = h[t] ?? [];
					e.includes(i) || e.push(i), h[t] = e;
				}
				Object.keys(r).length > 0 && (m[t] = r);
			}
			let g = e ? Array.from(O.get(e) ?? []) : [], _ = e ? Array.from(ee.get(e) ?? []) : [], v = e ? Array.from(A.get(e) ?? []) : [], y = e ? Array.from(ie(e)) : [], b = e ? N(e, Date.now()) : null, x = Date.now() - rc, S = Array.from(o.entries()).filter(([, e]) => e >= x).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
			return {
				likesByEpisode: t,
				commentsByEpisode: f,
				recommendationsByEpisode: a,
				ratingsByEpisode: l,
				likedEpisodeIds: r,
				recommendedEpisodeIds: c,
				myRatingsByEpisode: d,
				liveListenersByEpisode: oe(Date.now()),
				avatarByUserId: p,
				registeredCount: E.size,
				reactionsByEpisode: m,
				myReactionsByEpisode: h,
				followingIds: g,
				favoriteUserIds: _,
				blockedUserIds: v,
				hiddenUserIds: y,
				safety: b,
				viralEpisodeIds: S
			};
		},
		async toggleEpisodeLike(e, t, i, a) {
			let o = n.get(e);
			o || (o = /* @__PURE__ */ new Set(), n.set(e, o));
			let s = r.get(e), c;
			return s || (s = /* @__PURE__ */ new Map(), r.set(e, s)), o.has(t) ? (o.delete(t), s.delete(t), c = !1) : (o.add(t), s.set(t, Date.now()), c = !0, i && se({
				eventType: "like",
				episodeId: e,
				episodeTitle: a ?? "",
				username: i,
				rating: null
			})), {
				episodeId: e,
				liked: c,
				count: o.size
			};
		},
		async toggleEpisodeRecommendation(e, t, n, r) {
			let o = i.get(e);
			o || (o = /* @__PURE__ */ new Set(), i.set(e, o));
			let s = a.get(e), c;
			return s || (s = /* @__PURE__ */ new Map(), a.set(e, s)), o.has(t) ? (o.delete(t), s.delete(t), c = !1) : (o.add(t), s.set(t, Date.now()), c = !0, se({
				eventType: "recommend",
				episodeId: e,
				episodeTitle: r,
				username: n,
				rating: null
			})), {
				episodeId: e,
				recommended: c,
				count: o.size
			};
		},
		async rateEpisode(e, t, n, r, i) {
			let a = s.get(e);
			a || (a = /* @__PURE__ */ new Map(), s.set(e, a)), a.set(t, r);
			let o = 0;
			for (let e of a.values()) o += e;
			return r >= 4 && se({
				eventType: "rating",
				episodeId: e,
				episodeTitle: i,
				username: n,
				rating: r
			}), {
				episodeId: e,
				rating: r,
				stats: uc(o, a.size)
			};
		},
		async listRecentActivity(e = 20) {
			return c.slice(0, Math.max(1, Math.min(40, Math.floor(e))));
		},
		async getUserTasteProfile(e) {
			return l.get(e) ?? null;
		},
		async saveUserTasteProfile(e, t) {
			l.set(e, t);
		},
		async listEpisodeComments(e, t = 50) {
			return u.filter((t) => t.episodeId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addEpisodeComment({ episodeId: e, userId: t, username: n, body: r, episodeTitle: i, parentId: a = null }) {
			let o = null, s = null;
			if (a) {
				let t = u.find((t) => t.id === a && t.episodeId === e);
				t && (o = t.parentId || t.id, s = t.userId);
			}
			let c = {
				id: V(),
				episodeId: e,
				userId: t,
				username: n,
				body: r,
				parentId: o,
				createdAt: Date.now()
			};
			return u.push(c), se({
				eventType: "comment",
				episodeId: e,
				episodeTitle: i ?? "",
				username: n,
				rating: null
			}), {
				comment: c,
				totalCount: u.filter((t) => t.episodeId === e).length,
				parentAuthorId: s
			};
		},
		async deleteEpisodeComment(e, t) {
			let n = u.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = u.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async listTopicRequests(e, t = 60) {
			let n = [];
			for (let t of d.values()) {
				let r = f.get(t.id);
				n.push({
					...t,
					voteCount: r ? r.size : 0,
					votedByMe: !!(e && r?.has(e))
				});
			}
			return n.sort((e, t) => t.voteCount - e.voteCount || t.createdAt - e.createdAt), n.slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async createTopicRequest({ title: e, category: t, note: n, userId: r, username: i }) {
			let a = ss(e);
			for (let e of d.values()) if (ss(e.title) === a) return { duplicate: !0 };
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
			return d.set(o, s), f.set(o, /* @__PURE__ */ new Set([r])), {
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
			if (!d.has(e)) return null;
			let n = f.get(e), r;
			return n || (n = /* @__PURE__ */ new Set(), f.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				requestId: e,
				voted: r,
				voteCount: n.size
			};
		},
		async deleteTopicRequest(e, t) {
			let n = d.get(e);
			return !n || n.userId !== t ? { deleted: !1 } : (d.delete(e), f.delete(e), { deleted: !0 });
		},
		async upsertPushSubscription({ endpoint: e, p256dh: t, auth: n, userId: r, username: i }) {
			let a = Date.now(), o = p.get(e);
			p.set(e, {
				endpoint: e,
				p256dh: t,
				auth: n,
				userId: r ?? o?.userId ?? null,
				username: i ?? o?.username ?? null,
				categories: o?.categories ?? [],
				socialEnabled: o?.socialEnabled ?? !0,
				createdAt: o?.createdAt ?? a,
				updatedAt: a,
				lastReengageAt: o?.lastReengageAt ?? null
			});
		},
		async markPushReengageSent(e, t) {
			let n = p.get(e);
			n && p.set(e, {
				...n,
				lastReengageAt: t
			});
		},
		async deletePushSubscription(e) {
			return { deleted: p.delete(e) };
		},
		async getPushSubscriptionByEndpoint(e) {
			return p.get(e) ?? null;
		},
		async listPushSubscriptions(e = 500) {
			return Array.from(p.values()).sort((e, t) => t.updatedAt - e.updatedAt).slice(0, Math.max(1, Math.min(2e3, Math.floor(e))));
		},
		async listPushSubscriptionsByUserIds(e) {
			let t = new Set(e.filter(Boolean));
			return t.size === 0 ? [] : Array.from(p.values()).filter((e) => e.userId && t.has(e.userId));
		},
		async getTopicRequestById(e) {
			let t = d.get(e);
			if (!t) return null;
			let n = f.get(t.id);
			return {
				...t,
				voteCount: n ? n.size : 0,
				votedByMe: !1
			};
		},
		async listRecentEpisodeCommenterIds(e, t, n = 5) {
			let r = /* @__PURE__ */ new Set(), i = [];
			for (let a = u.length - 1; a >= 0 && i.length < n; --a) {
				let n = u[a];
				n.episodeId !== e || n.userId === t || r.has(n.userId) || (r.add(n.userId), i.push(n.userId));
			}
			return i;
		},
		async getKnownPushEpisodeIds() {
			return ae ? [...ae] : null;
		},
		async setKnownPushEpisodeIds(e) {
			ae = Array.from(new Set(e)).slice(0, 500);
		},
		async updatePushPreferences(e, { categories: t, socialEnabled: n }) {
			let r = p.get(e);
			return r ? (r.categories = [...t], r.socialEnabled = n, r.updatedAt = Date.now(), !0) : !1;
		},
		async listPublicEpisodeNotes(e, t = 50) {
			return m.filter((t) => t.episodeId === e).sort((e, t) => e.timestampSeconds - t.timestampSeconds || t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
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
			return m.push(a), a;
		},
		async deletePublicEpisodeNote(e, t) {
			let n = m.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = m.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async getPublicUserStats({ userId: e, username: t }) {
			let r = e?.trim() || null, a = t?.trim() || "";
			if (!r && a) {
				let e = a.toLowerCase(), t = u.find((t) => t.username.toLowerCase() === e), n = Array.from(d.values()).find((t) => t.username.toLowerCase() === e), i = m.find((t) => t.username.toLowerCase() === e), o = t ?? n ?? i;
				o && (r = o.userId, a = o.username);
			}
			if (!r && !a) return null;
			if (!r) return {
				userId: null,
				username: a,
				recommendedEpisodeIds: [],
				commentsCount: 0,
				likesCount: 0,
				requestsCount: 0,
				notesCount: 0
			};
			a ||= u.find((e) => e.userId === r)?.username || "Oyente";
			let o = [];
			for (let [e, t] of i) t.has(r) && o.push(e);
			let s = 0;
			for (let e of n.values()) e.has(r) && (s += 1);
			return {
				userId: r,
				username: a,
				recommendedEpisodeIds: o,
				commentsCount: u.filter((e) => e.userId === r).length,
				likesCount: s,
				requestsCount: Array.from(d.values()).filter((e) => e.userId === r).length,
				notesCount: m.filter((e) => e.userId === r).length
			};
		},
		async listOpenTopicRequests() {
			return Array.from(d.values()).filter((e) => !e.fulfilledEpisodeId).map((e) => ({
				id: e.id,
				title: e.title,
				category: e.category
			}));
		},
		async markTopicRequestFulfilled(e, t) {
			let n = d.get(e);
			n && (n.fulfilledEpisodeId = t);
		},
		async listTopicRequestVoterIds(e) {
			return Array.from(f.get(e) ?? []);
		},
		async setLiveListener({ sessionKey: e, episodeId: t, active: n, nowMs: r }) {
			let i = r ?? Date.now();
			n && t ? h.set(e, {
				episodeId: t,
				updatedAt: i
			}) : h.delete(e);
			let a = oe(i);
			return t ? {
				episodeId: t,
				liveCount: a[t] ?? 0
			} : {
				episodeId: null,
				liveCount: 0
			};
		},
		async getLiveListenersByEpisode(e) {
			return oe(e ?? Date.now());
		},
		async upsertCommunityProfile({ userId: e, username: t, avatarSeed: n, currentEpisodeId: r, currentEpisodeTitle: i, markActive: a = !0, nowMs: o }) {
			let s = o ?? Date.now(), c = E.get(e), l = c?.avatarSeed ?? (n && R(n) ? n.trim() : z(e || t)), u = r === void 0 ? c?.currentEpisodeId ?? null : r, d = c?.streakDays ?? 0, f = c?.lastListenDay ?? null;
			if (r !== void 0 && r && a) {
				let e = lc(d, f, s);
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
			return E.set(e, p), p;
		},
		async updateUserAvatar(e, t, n) {
			let r = Date.now(), i = E.get(e);
			return E.set(e, {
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
			let n = (t ?? Date.now()) - ec, r = Array.from(E.values()).map((e) => ({
				userId: e.userId,
				username: e.username,
				avatarSeed: e.avatarSeed,
				currentEpisodeId: e.currentEpisodeId,
				currentEpisodeTitle: e.currentEpisodeTitle,
				isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= n),
				lastActiveAt: e.lastActiveAt,
				streakDays: e.streakDays,
				bio: e.bio,
				isHost: L(e.username)
			})).sort((e, t) => Number(t.isListeningNow) - Number(e.isListeningNow) || t.lastActiveAt - e.lastActiveAt).slice(0, Math.max(1, Math.min(200, Math.floor(e))));
			return {
				totalRegistered: E.size,
				listeners: r
			};
		},
		async getCommunityProfile({ userId: e, username: t }) {
			if (e?.trim()) return E.get(e.trim()) ?? null;
			if (t?.trim()) {
				let e = t.trim().toLowerCase();
				for (let t of E.values()) if (t.username.toLowerCase() === e) return t;
			}
			return null;
		},
		async toggleEpisodeReaction(e, t, n, r, i) {
			let a = D.get(e);
			a || (a = /* @__PURE__ */ new Map(), D.set(e, a));
			let o = a.get(r), s;
			o || (o = /* @__PURE__ */ new Set(), a.set(r, o)), o.has(t) ? (o.delete(t), s = !1) : (o.add(t), s = !0, n && i && se({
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
			let n = O.get(e), r;
			n || (n = /* @__PURE__ */ new Set(), O.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0);
			let i = 0;
			for (let e of O.values()) e.has(t) && (i += 1);
			return {
				targetUserId: t,
				following: r,
				followersCount: i
			};
		},
		async getFollowCounts(e, t) {
			let n = 0;
			for (let t of O.values()) t.has(e) && (n += 1);
			let r = O.get(e)?.size ?? 0, i = !!(t && t !== e && O.get(t)?.has(e));
			return {
				followersCount: n,
				followingCount: r,
				isFollowedByMe: i
			};
		},
		async listFollowerIds(e, t = 15) {
			let n = [];
			for (let [r, i] of O) if (i.has(e) && (n.push(r), n.length >= t)) break;
			return n;
		},
		async updateProfileMeta(e, t, { bio: n, favoriteEpisodeId: r }) {
			let i = Date.now(), a = E.get(e);
			return E.set(e, {
				userId: e,
				username: t.trim().slice(0, 40) || a?.username || "Oyente",
				avatarSeed: a?.avatarSeed ?? z(e || t),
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
			return M.filter((t) => t.topicId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addClubDebateReply({ topicId: e, userId: t, username: n, body: r }) {
			let i = E.get(t), a = {
				id: V(),
				topicId: e,
				userId: t,
				username: n,
				avatarSeed: i?.avatarSeed || z(t || n),
				isHost: L(n),
				body: r,
				createdAt: Date.now()
			};
			return M.unshift(a), a;
		},
		async deleteClubDebateReply(e, t) {
			let n = M.findIndex((n) => n.id === e && n.userId === t);
			return n === -1 ? { deleted: !1 } : (M.splice(n, 1), { deleted: !0 });
		},
		async getCommunityHubData(e, t, r) {
			let a = r ?? Date.now(), o = rs(a), s = a - ec, c = e ? Array.from(O.get(e) ?? []) : [], l = new Set(c);
			e && l.add(e);
			let d = (n) => t !== "following" || !!e && l.has(n), f = (e, t) => E.get(e)?.avatarSeed || z(e || t), p = [];
			for (let e of E.values()) {
				let t = u.filter((t) => t.userId === e.userId).length, r = 0;
				for (let t of i.values()) t.has(e.userId) && (r += 1);
				let a = m.filter((t) => t.userId === e.userId).length, o = 0;
				for (let t of D.values()) for (let n of t.values()) n.has(e.userId) && (o += 1);
				let c = 0;
				for (let t of n.values()) t.has(e.userId) && (c += 1);
				let l = M.filter((t) => t.userId === e.userId).length, d = t * 3 + r * 3 + a * 2 + o + c + l * 2 + e.streakDays * 2;
				p.push({
					userId: e.userId,
					username: e.username,
					avatarSeed: e.avatarSeed,
					isHost: L(e.username),
					score: d,
					streakDays: e.streakDays,
					commentsCount: t,
					recommendationsCount: r,
					notesCount: a,
					isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= s)
				});
			}
			p.sort((e, t) => {
				if (t.score !== e.score) return t.score - e.score;
				let n = E.get(e.userId)?.lastActiveAt ?? 0;
				return (E.get(t.userId)?.lastActiveAt ?? 0) - n;
			});
			let h = u.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => d(e.userId)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: f(e.userId, e.username),
				isHost: L(e.username),
				body: e.body,
				createdAt: e.createdAt
			})), g = m.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => d(e.userId)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: f(e.userId, e.username),
				isHost: L(e.username),
				timestampSeconds: e.timestampSeconds,
				body: e.body,
				createdAt: e.createdAt
			})), _ = M.filter((e) => e.topicId === o.topicId).sort((e, t) => t.createdAt - e.createdAt).slice(0, 30).map((e) => ({
				...e,
				avatarSeed: f(e.userId, e.username),
				isHost: L(e.username)
			}));
			return {
				debate: {
					...o,
					replies: _
				},
				podium: p.slice(0, 5),
				recentComments: h,
				recentNotes: g,
				followingIds: c,
				filter: t
			};
		},
		async toggleFavoriteUser(e, t) {
			let n = ee.get(e);
			return n || (n = /* @__PURE__ */ new Set(), ee.set(e, n)), n.has(t) ? (n.delete(t), {
				targetUserId: t,
				favorited: !1
			}) : (n.add(t), {
				targetUserId: t,
				favorited: !0
			});
		},
		async isFavoriteUser(e, t) {
			return !!ee.get(e)?.has(t);
		},
		async createRoomInvite(e) {
			let t = e.nowMs ?? Date.now(), n = te.find((t) => t.roomId === e.roomId && t.fromUserId === e.fromUserId && t.toUserId === e.toUserId && t.status === "pending");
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
			return te.unshift(r), { ...r };
		},
		async listPendingRoomInvites(e, t) {
			let n = (t ?? Date.now()) - tc;
			return te.filter((t) => t.toUserId === e && t.status === "pending" && t.createdAt >= n).sort((e, t) => t.createdAt - e.createdAt).slice(0, 10).map((e) => ({ ...e }));
		},
		async respondRoomInvite(e, t, n, r) {
			let i = r ?? Date.now(), a = te.find((n) => n.id === e && n.toUserId === t);
			return a ? (a.status = n, a.respondedAt = i, { ...a }) : null;
		},
		async getUserSafetyStatus(e, t) {
			return N(e, t ?? Date.now());
		},
		async saveSafetyConsent(e) {
			let t = e.nowMs ?? Date.now(), n = k.get(e.userId);
			return n && !n.isAdult ? {
				ok: !1,
				error: "Esta cuenta quedó registrada como menor de 18 años y no puede acceder a salas ni al chat en vivo."
			} : (k.set(e.userId, {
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
				safety: N(e.userId, t)
			});
		},
		async blockUser(e, t) {
			if (!e || !t || e === t) return;
			let n = A.get(e);
			n || (n = /* @__PURE__ */ new Set(), A.set(e, n)), n.add(t);
		},
		async unblockUser(e, t) {
			A.get(e)?.delete(t);
		},
		async listBlockedUsers(e) {
			return Array.from(A.get(e) ?? []).map((e) => {
				let t = E.get(e);
				return {
					userId: e,
					username: t?.username || "Usuario bloqueado",
					avatarSeed: t?.avatarSeed || z(e),
					createdAt: Date.now()
				};
			});
		},
		async listHiddenUserIds(e) {
			return Array.from(ie(e));
		},
		async isBlockedBetween(e, t) {
			return !!(A.get(e)?.has(t) || A.get(t)?.has(e));
		},
		async createUserReport(e) {
			let t = e.nowMs ?? Date.now(), n = V();
			ne.unshift({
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
			let r = A.get(e.reporterId);
			r || (r = /* @__PURE__ */ new Set(), A.set(e.reporterId, r)), r.add(e.reportedUserId);
			let i = re.get(e.reportedUserId), a = i?.lastSanctionAt ?? 0, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
			for (let t of ne) t.reportedUserId === e.reportedUserId && (s.add(t.reporterId), t.createdAt > a && o.add(t.reporterId));
			let c = en({
				prevStrikeCount: i?.strikeCount ?? 0,
				uniqueReportersInWindow: o.size,
				nowMs: t
			});
			return c.triggered && re.set(e.reportedUserId, {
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
				safety: N(e.reportedUserId, t)
			};
		},
		async listRecentReportsForAdmin(e = 50) {
			return ne.slice(0, Math.max(1, Math.min(100, e))).map((e) => {
				let t = new Set(ne.filter((t) => t.reportedUserId === e.reportedUserId).map((e) => e.reporterId)).size, n = re.get(e.reportedUserId) ?? null;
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
			return t === "clear" ? (re.delete(e), N(e, i)) : (re.set(e, {
				strikeCount: t === "solo-30d" ? 1 : t === "solo-60d" ? 2 : 3,
				voiceBannedUntil: t === "solo-30d" ? i + ot : t === "solo-60d" ? i + st : null,
				permanent: t === "permanent",
				lastSanctionAt: i,
				reason: n.slice(0, 180),
				updatedAt: i
			}), N(e, i));
		},
		async upsertPublicRoom(e) {
			let t = e.nowMs ?? Date.now(), n = j.get(e.roomId), r = {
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
			return j.set(e.roomId, r), { ...r };
		},
		async closePublicRoom(e, t) {
			let n = j.get(e);
			n && n.hostUserId === t && j.delete(e);
		},
		async listActivePublicRooms(e, t) {
			let n = (t ?? Date.now()) - ct, r = e ? ie(e) : /* @__PURE__ */ new Set(), i = [];
			for (let [e, t] of j) t.updatedAt < n ? j.delete(e) : t.isLocked || t.peerCount >= t.maxPeers || r.has(t.hostUserId) || i.push({ ...t });
			return i.sort((e, t) => t.updatedAt - e.updatedAt), i.slice(0, 30);
		},
		async evaluateAndRecordViralEpisode({ episodeId: e, episodeTitle: t, nowMs: s }) {
			let c = s ?? Date.now(), l = c - nc, u = /* @__PURE__ */ new Set(), d = r.get(e);
			if (d) for (let [e, t] of d) t >= l && u.add(e);
			let f = a.get(e);
			if (f) for (let [e, t] of f) t >= l && u.add(e);
			let p = u.size;
			if (p < 5) return {
				triggered: !1,
				recentUniqueCount: p,
				excludeUserIds: []
			};
			let m = o.get(e) ?? 0;
			if (m > 0 && c - m < 6048e5) return {
				triggered: !1,
				recentUniqueCount: p,
				excludeUserIds: []
			};
			o.set(e, c), se({
				eventType: "viral",
				episodeId: e,
				episodeTitle: t || "",
				username: "Comunidad",
				rating: p
			});
			let h = /* @__PURE__ */ new Set();
			for (let t of n.get(e) ?? []) h.add(t);
			for (let t of i.get(e) ?? []) h.add(t);
			return {
				triggered: !0,
				recentUniqueCount: p,
				excludeUserIds: Array.from(h)
			};
		},
		async listRecentViralEpisodeIds(e) {
			let t = (e ?? Date.now()) - rc;
			return Array.from(o.entries()).filter(([, e]) => e >= t).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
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
		},
		async getAllEpisodeChapters() {
			let e = {};
			for (let [t, n] of g.entries()) n.status === "ready" && n.chapters.length >= 2 && (e[t] = n.chapters);
			return e;
		},
		async listEpisodeChapterRecords() {
			let e = {};
			for (let [t, n] of g.entries()) e[t] = {
				...n,
				chapters: [...n.chapters]
			};
			return e;
		},
		async saveEpisodeChapters(e, t, n = "ai") {
			let r = g.get(e);
			g.set(e, {
				episodeId: e,
				chapters: [...t],
				source: n,
				status: "ready",
				attempts: (r?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeChaptersFailed(e) {
			let t = g.get(e);
			g.set(e, {
				episodeId: e,
				chapters: t?.chapters ?? [],
				source: t?.source ?? "ai",
				status: "failed",
				attempts: (t?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async listClubPosts(e) {
			let t = Math.min(50, Math.max(1, Math.floor(e.limit ?? 25))), n = new Set(e.hiddenUserIds ?? []), r = e.viewerUserId ?? null, i = e.targetUserId ?? null, a = new Set(e.followingIds ?? []);
			return _.filter((t) => n.has(t.userId) ? !1 : i ? t.userId === i : e.filter !== "following" || t.userId === r || a.has(t.userId)).sort((e, t) => t.createdAt - e.createdAt).slice(0, t).map((e) => {
				let t = y.get(e.id), i = {}, a = [];
				if (t) for (let [e, n] of t.entries()) n.size > 0 && (i[e] = n.size, r && n.has(r) && a.push(e));
				let o = v.filter((t) => t.postId === e.id && !n.has(t.userId)).sort((e, t) => e.createdAt - t.createdAt);
				return {
					...e,
					isHost: L(e.username),
					reactions: i,
					myReactions: a,
					comments: o
				};
			});
		},
		async createClubPost(e) {
			let t = {
				id: V(),
				userId: e.userId,
				username: e.username,
				avatarSeed: R(e.avatarSeed) ? e.avatarSeed : z(e.userId),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 420),
				stickerId: I(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: P(e.gifUrl) ? e.gifUrl.trim() : null,
				postType: e.postType ?? "note",
				episodeId: e.episodeId ? e.episodeId.trim().slice(0, 180) : null,
				episodeTitle: e.episodeTitle ? e.episodeTitle.trim().slice(0, 200) : null,
				meta: e.meta ?? null,
				createdAt: Date.now()
			};
			return _.unshift(t), {
				...t,
				isHost: L(t.username),
				reactions: {},
				myReactions: [],
				comments: []
			};
		},
		async deleteClubPost(e, t) {
			let n = _.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return !1;
			_.splice(n, 1), y.delete(e);
			for (let t = v.length - 1; t >= 0; --t) v[t].postId === e && v.splice(t, 1);
			return !0;
		},
		async createClubPostComment(e) {
			let t = _.find((t) => t.id === e.postId);
			if (!t) return null;
			let n = {
				id: V(),
				postId: e.postId,
				userId: e.userId,
				username: e.username,
				avatarSeed: R(e.avatarSeed) ? e.avatarSeed : z(e.userId),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 280),
				stickerId: I(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: P(e.gifUrl) ? e.gifUrl.trim() : null,
				createdAt: Date.now()
			};
			return v.push(n), {
				comment: n,
				postOwnerId: t.userId
			};
		},
		async deleteClubPostComment(e, t) {
			let n = v.findIndex((n) => n.id === e && n.userId === t);
			return n !== -1 && (v.splice(n, 1), !0);
		},
		async toggleClubPostReaction(e, t, n) {
			let r = y.get(e);
			r || (r = /* @__PURE__ */ new Map(), y.set(e, r));
			let i = r.get(n);
			i || (i = /* @__PURE__ */ new Set(), r.set(n, i));
			let a = !1;
			i.has(t) ? (i.delete(t), a = !1) : (i.add(t), a = !0);
			let o = {};
			for (let [e, t] of r.entries()) t.size > 0 && (o[e] = t.size);
			return {
				postId: e,
				reaction: n,
				active: a,
				reactions: o
			};
		},
		async createDirectAudioShare(e) {
			let t = {
				id: V(),
				fromUserId: e.fromUserId,
				fromUsername: e.fromUsername,
				fromAvatarSeed: R(e.fromAvatarSeed) ? e.fromAvatarSeed : z(e.fromUserId),
				toUserId: e.toUserId,
				episodeId: e.episodeId.slice(0, 180),
				episodeTitle: e.episodeTitle.slice(0, 200),
				sagaId: e.sagaId ? e.sagaId.trim().slice(0, 160) : null,
				message: (e.message || "").replace(/\s+/g, " ").trim().slice(0, 220),
				stickerId: I(e.stickerId) ? e.stickerId.trim() : null,
				readAt: null,
				createdAt: Date.now()
			};
			return S.unshift(t), t;
		},
		async listDirectAudioShares(e, t = [], n = 40) {
			let r = new Set(t), i = S.filter((t) => t.toUserId === e && !r.has(t.fromUserId)).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.min(80, Math.max(1, n)));
			return {
				shares: i,
				unreadCount: i.filter((e) => !e.readAt).length
			};
		},
		async markDirectAudioSharesRead(e, t) {
			let n = Date.now(), r = t && t.length > 0 ? new Set(t) : null;
			for (let t of S) t.toUserId !== e || t.readAt || r && !r.has(t.id) || (t.readAt = n);
		},
		async getEpisodeMinigame(e) {
			let t = C.get(e);
			return t && t.status === "ready" ? t.payload : null;
		},
		async listEpisodeMinigameRecords() {
			let e = {};
			for (let [t, n] of C.entries()) e[t] = {
				episodeId: t,
				kind: n.kind,
				status: n.status,
				attempts: n.attempts,
				updatedAt: n.updatedAt
			};
			return e;
		},
		async saveEpisodeMinigame(e, t) {
			let n = C.get(e);
			C.set(e, {
				episodeId: e,
				kind: t.kind,
				payload: t,
				status: "ready",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeMinigameFailed(e, t = "quiz") {
			let n = C.get(e);
			C.set(e, {
				episodeId: e,
				kind: n?.kind ?? t,
				payload: n?.payload ?? null,
				status: "failed",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async saveEpisodeMinigameScore(e) {
			let t = Math.max(1, Math.floor(e.maxScore)), n = Math.max(0, Math.min(t, Math.floor(e.score))), r = Math.max(0, Math.floor(e.bestStreak)), i = w.get(e.episodeId);
			i || (i = /* @__PURE__ */ new Map(), w.set(e.episodeId, i));
			let a = i.get(e.userId), o = !a || n > a.score, s = {
				userId: e.userId,
				username: e.username,
				avatarSeed: E.get(e.userId)?.avatarSeed ?? z(e.userId),
				score: a ? Math.max(a.score, n) : n,
				maxScore: t,
				bestStreak: a ? Math.max(a.bestStreak, r) : r,
				playedAt: Date.now()
			};
			return i.set(e.userId, s), {
				entry: s,
				isNewBest: o
			};
		},
		async getEpisodeMinigameLeaderboard(e, t = 10) {
			let n = w.get(e);
			return n ? Array.from(n.values()).sort((e, t) => t.score - e.score || t.bestStreak - e.bestStreak || e.playedAt - t.playedAt).slice(0, Math.min(25, Math.max(1, t))) : [];
		},
		async getUserMinigameStats(e) {
			let t = 0, n = 0;
			for (let r of w.values()) {
				let i = r.get(e);
				i && (t += 1, i.score >= i.maxScore && i.maxScore > 0 && (n += 1));
			}
			let r = _.filter((t) => t.userId === e).length, i = S.filter((t) => t.fromUserId === e).length;
			return {
				minigamesPlayed: t,
				perfectScores: n,
				clubPostsCount: r,
				sharesSentCount: i
			};
		},
		async listUserMinigameScores(e) {
			let t = {};
			for (let [n, r] of w.entries()) {
				let i = r.get(e);
				i && (t[n] = { ...i });
			}
			return t;
		},
		async listGlobalChatMessages(e) {
			let t = Math.min(100, Math.max(1, Math.floor(e.limit ?? 80))), n = new Set(e.hiddenUserIds ?? []), r = e.viewerUserId ?? null;
			return b.filter((e) => !n.has(e.userId)).slice(-t).map((e) => {
				let t = x.get(e.id), n = {}, i = [];
				if (t) for (let [e, a] of t.entries()) a.size > 0 && (n[e] = a.size, r && a.has(r) && i.push(e));
				return {
					...e,
					reactions: n,
					myReactions: i
				};
			});
		},
		async createGlobalChatMessage(e) {
			let t = {
				id: V(),
				userId: e.userId,
				username: e.username,
				avatarSeed: R(e.avatarSeed) ? e.avatarSeed : z(e.userId),
				isHost: L(e.username),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 320),
				stickerId: I(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: P(e.gifUrl) ? e.gifUrl.trim() : null,
				replyToId: e.replyToId ? e.replyToId.slice(0, 80) : null,
				replyToUsername: e.replyToUsername ? e.replyToUsername.slice(0, 40) : null,
				replyToBody: e.replyToBody ? e.replyToBody.slice(0, 120) : null,
				episodeId: e.episodeId ? e.episodeId.slice(0, 180) : null,
				episodeTitle: e.episodeTitle ? e.episodeTitle.slice(0, 200) : null,
				createdAt: Date.now(),
				reactions: {},
				myReactions: []
			};
			return b.push(t), b.length > 200 && b.splice(0, b.length - 200), t;
		},
		async deleteGlobalChatMessage(e, t, n = !1) {
			let r = b.findIndex((t) => t.id === e);
			return r === -1 || !n && b[r].userId !== t ? !1 : (b.splice(r, 1), x.delete(e), !0);
		},
		async toggleGlobalChatReaction(e, t, n) {
			let r = x.get(e);
			r || (r = /* @__PURE__ */ new Map(), x.set(e, r));
			let i = r.get(n);
			i || (i = /* @__PURE__ */ new Set(), r.set(n, i));
			let a = !1;
			i.has(t) ? i.delete(t) : (i.add(t), a = !0);
			let o = {};
			for (let [e, t] of r.entries()) t.size > 0 && (o[e] = t.size);
			return {
				messageId: e,
				reaction: n,
				active: a,
				reactions: o
			};
		},
		async recordReferral(e) {
			let t = e.referrerCode.replace(/\s+/g, " ").trim();
			if (!t || t.length < 2 || T.has(e.invitedUserId)) return { recorded: !1 };
			let n = e.nowMs ?? Date.now(), r = t.toLowerCase().replace(/[^a-z0-9]/g, ""), i = null;
			for (let e of E.values()) if (e.username.trim().toLowerCase() === t.toLowerCase()) {
				i = e;
				break;
			}
			if (!i && r.length >= 2) {
				for (let e of E.values()) if (e.username.toLowerCase().replace(/[^a-z0-9]/g, "") === r) {
					i = e;
					break;
				}
			}
			if (!i || i.userId === e.invitedUserId) return { recorded: !1 };
			if (e.ipHash) {
				let t = n - 864e5, r = 0;
				for (let n of T.values()) n.ipHash === e.ipHash && n.createdAt >= t && (r += 1);
				if (r >= 3) return { recorded: !1 };
			}
			return T.set(e.invitedUserId, {
				invitedUserId: e.invitedUserId,
				referrerUserId: i.userId,
				referrerUsername: i.username,
				invitedUsername: e.invitedUsername,
				ipHash: e.ipHash ?? null,
				createdAt: n
			}), {
				recorded: !0,
				referrerUserId: i.userId,
				referrerUsername: i.username
			};
		},
		async getCommunityGrowthStats(e = null, t) {
			let n = t ?? Date.now(), r = 18e6, i = /* @__PURE__ */ new Date(n - r), a = Date.UTC(i.getUTCFullYear(), i.getUTCMonth(), i.getUTCDate()) + r, o = Array.from(E.values()), s = o.length, c = o.filter((e) => e.createdAt >= a).length, l = /* @__PURE__ */ new Map(), u = 0;
			for (let t of T.values()) {
				let n = E.get(t.referrerUserId), r = l.get(t.referrerUserId) ?? {
					username: n?.username ?? t.referrerUsername,
					avatarSeed: n?.avatarSeed ?? z(t.referrerUserId),
					cnt: 0
				};
				r.cnt += 1, l.set(t.referrerUserId, r), e && t.referrerUserId === e && (u += 1);
			}
			let d = Array.from(l.entries()).map(([e, t]) => ({
				userId: e,
				username: t.username,
				avatarSeed: t.avatarSeed,
				referralCount: t.cnt
			})).sort((e, t) => t.referralCount - e.referralCount).slice(0, 10), f = null;
			if (e) {
				let t = E.get(e);
				t && (f = o.filter((e) => e.createdAt <= t.createdAt).length);
			}
			let p = o.toSorted((e, t) => t.createdAt - e.createdAt).slice(0, 12).map((e) => {
				let t = T.get(e.userId);
				return {
					username: e.username,
					invitedBy: t?.referrerUsername ?? null,
					createdAt: e.createdAt
				};
			}), m = 1e4;
			return {
				totalRegisteredUsers: s,
				goalUsers: m,
				remainingUsers: Math.max(0, m - s),
				todayNewUsers: c,
				dailyGoal: 5,
				myReferralCount: u,
				myMemberNumber: f,
				topAmbassadors: d,
				recentRegistrations: p
			};
		},
		async createDonation(t) {
			let n = {
				id: t.id,
				reference: t.reference,
				paymentLinkId: t.paymentLinkId,
				tierId: t.tierId,
				tierName: t.tierName,
				tierEmoji: t.tierEmoji,
				amountUsd: Math.round(t.amountUsd),
				amountCop: Math.round(t.amountCop),
				currency: t.currency,
				status: "pending",
				userId: t.userId,
				donorDisplayName: t.donorDisplayName,
				showName: t.showName,
				createdAt: t.nowMs ?? Date.now(),
				approvedAt: null
			};
			return e.set(n.id, n), n;
		},
		async getDonationByReference(t) {
			for (let n of e.values()) if (n.reference === t) return { ...n };
			return null;
		},
		async getDonationByPaymentLinkId(t) {
			for (let n of e.values()) if (n.paymentLinkId === t) return { ...n };
			return null;
		},
		async markDonationApproved(t, n) {
			let r = e.get(t);
			if (!r) return {
				transitioned: !1,
				donation: null
			};
			if (r.status === "approved") return {
				transitioned: !1,
				donation: { ...r }
			};
			let i = {
				...r,
				status: "approved",
				approvedAt: n ?? Date.now()
			};
			return e.set(t, i), {
				transitioned: !0,
				donation: { ...i }
			};
		},
		async createGlobalCelebration(e) {
			for (let n of t.values()) if (n.donationId === e.donationId) return { ...n };
			let n = e.nowMs ?? Date.now(), r = {
				id: e.id,
				donationId: e.donationId,
				tierId: e.tierId,
				tierName: e.tierName,
				amountUsd: Math.round(e.amountUsd),
				donorDisplayName: e.donorDisplayName,
				applauseCount: 0,
				createdAt: n,
				expiresAt: n + (e.ttlMs ?? 864e5)
			};
			return t.set(r.id, r), { ...r };
		},
		async getLatestActiveCelebration(e) {
			let n = e ?? Date.now(), r = null;
			for (let e of t.values()) e.expiresAt > n && (!r || e.createdAt > r.createdAt) && (r = e);
			return r ? { ...r } : null;
		},
		async incrementCelebrationApplause(e) {
			let n = t.get(e);
			return n ? (n.applauseCount += 1, n.applauseCount) : null;
		}
	};
}();
function o_(e, t) {
	let n = Date.now();
	if (i_.size > ug) for (let [e, t] of i_) t.resetAt <= n && i_.delete(e);
	let r = i_.get(e);
	return !r || r.resetAt <= n ? (i_.set(e, {
		count: 1,
		resetAt: n + th
	}), !0) : r.count >= t ? !1 : (r.count += 1, !0);
}
function G(e) {
	let t = e.VAPID_PUBLIC_KEY?.trim() || "", n = e.VAPID_PRIVATE_KEY?.trim() || "";
	return !t || !n ? null : {
		publicKey: t,
		privateKey: n,
		subject: e.VAPID_SUBJECT?.trim() || "mailto:hola@enresumido.com"
	};
}
async function s_(e, t, n = Date.now()) {
	if (!t.DB || e.length === 0) return {
		episodes: e,
		d1ReadOk: !1
	};
	let r = {};
	try {
		let e = await t.DB.prepare("SELECT episode_id, chapters_json FROM episode_chapters WHERE status = 'ready'").all();
		for (let t of e.results ?? []) try {
			let e = JSON.parse(t.chapters_json);
			Array.isArray(e) && e.length >= 2 && (r[t.episode_id] = e);
		} catch {}
	} catch {
		return {
			episodes: e,
			d1ReadOk: !1
		};
	}
	return {
		episodes: e.filter((e) => v(e, r[e.id], n)).map((e) => {
			let t = Array.isArray(e.chapters) && e.chapters.length >= 2, n = r[e.id];
			return !t && Array.isArray(n) && n.length >= 2 ? {
				...e,
				chapters: n
			} : e;
		}),
		d1ReadOk: !0
	};
}
async function c_(e, t) {
	let n = G(e);
	if (!n) return {
		checked: !1,
		added: 0,
		sent: 0,
		removed: 0
	};
	let r = J(e), { episodes: i } = await s_((t ?? await u1(!0)).episodes, e), a = i.map((e) => e.id);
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
	let s = new Set(o), c = i.filter((e) => !s.has(e.id));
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
			let i = t[0], a = await ed(e, {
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
		for (let n of c) for (let i of t) if (ol(n.title, i.title)) {
			await r.markTopicRequestFulfilled(i.id, n.id);
			let t = await r.listTopicRequestVoterIds(i.id);
			t.length > 0 && await K(e, t, {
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
async function K(e, t, n) {
	let r = G(e);
	if (!r || t.length === 0) return;
	let i = J(e), a = (await i.listPushSubscriptionsByUserIds(t)).filter((e) => e.socialEnabled !== !1);
	a.length !== 0 && await Promise.all(a.map(async (e) => {
		(await ed(e, n, r)).gone && await i.deletePushSubscription(e.endpoint);
	}));
}
async function l_(e, t, n, r) {
	let i = await t.evaluateAndRecordViralEpisode({
		episodeId: n,
		episodeTitle: r
	});
	if (!i.triggered) return {
		viralTriggered: !1,
		sent: 0
	};
	let a = G(e);
	if (!a) return {
		viralTriggered: !0,
		sent: 0
	};
	let o = new Set(i.excludeUserIds), s = (await t.listPushSubscriptions(1e3)).filter((e) => e.socialEnabled !== !1 && (!e.userId || !o.has(e.userId))), c = 0;
	for (let e = 0; e < s.length; e += 20) {
		let o = s.slice(e, e + 20), l = await Promise.all(o.map(async (e) => {
			let o = await ed(e, {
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
async function u_(e, t, n, r) {
	let i = G(e);
	if (!i) return 0;
	let a = (await t.listPushSubscriptions(1e3)).filter((e) => e.socialEnabled !== !1), o = r ? `👑 ¡${n.donorDisplayName} donó $${n.amountUsd} en EnResumido!` : `👑 ¡Un oyente acaba de donar $${n.amountUsd}!`, s = `/?celebrate=${encodeURIComponent(n.id)}`, c = 0;
	for (let e = 0; e < a.length; e += 20) {
		let r = a.slice(e, e + 20), l = await Promise.all(r.map(async (e) => {
			let r = await ed(e, {
				title: o,
				body: "Gracias a este apoyo increíble, EnResumido sigue 100% gratis para todos. ¡Entra a celebrar con el Club! 🎉",
				url: s,
				tag: `er-mega-donation-${n.id}`
			}, i);
			return r.gone && await t.deletePushSubscription(e.endpoint), r;
		}));
		for (let e of l) e.ok && (c += 1);
	}
	return c;
}
async function d_(e, t, n, r) {
	let { transitioned: i, donation: a } = await t.markDonationApproved(n.id), o = a ?? n;
	if (!i) return {
		donation: o,
		celebration: await t.getLatestActiveCelebration()
	};
	let s = null;
	if (o.amountUsd >= 50) {
		s = await t.createGlobalCelebration({
			id: `cel-${o.id}`,
			donationId: o.id,
			tierId: o.tierId,
			tierName: o.tierName,
			amountUsd: o.amountUsd,
			donorDisplayName: o.donorDisplayName
		});
		let n = {
			type: "donation_celebration",
			celebration: s
		}, i = u_(e, t, s, o.showName).catch(() => 0), a = U(e, n).catch(() => void 0);
		r?.waitUntil && (r.waitUntil(a), r.waitUntil(i));
	}
	return {
		donation: o,
		celebration: s
	};
}
function q(e) {
	return e.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/cfk_[A-Za-z0-9_-]{12,}/g, "[REDACTED_CF_KEY]").replace(/(__Host-)?enresumido_session=[^;\s"']+/gi, "$1enresumido_session=[REDACTED]").replace(/("pin"\s*:\s*)"[^"]*"/gi, "$1\"[REDACTED]\"").replace(/\b(pin=)[^&\s]+/gi, "$1[REDACTED]");
}
function e1(e) {
	let t = Date.now();
	if (r_.size > ug) for (let [e, n] of r_) n.resetAt <= t && r_.delete(e);
	let n = r_.get(e);
	return !n || n.resetAt <= t ? (r_.set(e, {
		count: 1,
		resetAt: t + ng
	}), !0) : n.count >= tg ? !1 : (n.count += 1, !0);
}
function t1(e, t) {
	let n = (e, t = 2e3) => typeof e == "string" ? q(e).trim().slice(0, t) : "", r = t.cf ?? {}, i = String(r.country ?? t.headers.get("cf-ipcountry") ?? "desconocido"), a = String(r.city ?? "desconocida"), o = String(r.region ?? ""), s = String(r.colo ?? "desconocido"), c = String(r.asOrganization ?? "desconocida"), l = r.asn ? `AS${String(r.asn)}` : "", u = t.headers.get("cf-ray") ?? "n/a", d = n(e.type, 60) || "unknown", f = n(e.message, 2e3), p = n(e.stack, 3500), m = n(e.username, 60) || "Invitado", h = n(e.url, 500) || "n/a", g = n(e.clientTime, 80) || "n/a", _ = n(e.timezone, 80) || "n/a", v = n(e.userAgent ?? t.headers.get("user-agent"), 400) || "n/a", y = n(e.viewport, 60) || "n/a", b = typeof e.dpr == "number" ? String(e.dpr) : "n/a", x = e.pwaStandalone === !0 ? "Sí (App instalada)" : "No (Navegador)", S = e.online === !1 ? "Offline" : "Online", C = n(e.swState, 160) || "n/a", w = e.connection && typeof e.connection == "object" ? q(JSON.stringify(e.connection)).slice(0, 300) : "n/a", T = e.extra && typeof e.extra == "object" ? q(JSON.stringify(e.extra, null, 2)).slice(0, 1800) : "", E = Array.isArray(e.breadcrumbs) ? e.breadcrumbs.slice(-20).map((e) => q(String(e)).slice(0, 220)).join("\n") : "", D = [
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
	return p && D.push("", "[STACK TRACE]", p), T && D.push("", "[DETALLE TÉCNICO EXTRA]", T), E && D.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", E), D.join("\n").slice(0, rg);
}
function J(e) {
	return e.DB ? cl(e.DB) : a_;
}
function n1(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function Y(e, t = 200, n) {
	let r = n1({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function r1(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function i1(e, t, n, r) {
	if (!(r === "POST" || r === "DELETE" || n.startsWith("/api/account/") || n === "/api/stream" || n === "/api/audio-proxy")) return !1;
	let i = e.headers.get("sec-fetch-site")?.trim().toLowerCase(), a = e.headers.get("sec-fetch-mode")?.trim().toLowerCase();
	if (n === "/api/stream" || n === "/api/audio-proxy") return !!(a === "navigate" || i && i !== "same-origin");
	if (i && i !== "same-origin" && i !== "none") return !0;
	if (r === "POST" || r === "DELETE") {
		let n = e.headers.get("origin")?.trim();
		if (n && n !== t.origin) return !0;
	}
	return !1;
}
function X(e) {
	let t = e.headers.get("cf-connecting-ip");
	if (t) return t.trim();
	let n = e.headers.get("x-forwarded-for");
	return n ? n.split(",")[0].trim() : "local";
}
function a1(e) {
	if (!(W.size <= ug)) {
		for (let [t, n] of W) n.resetAt <= e && W.delete(t);
		if (W.size > ug) {
			let e = W.size - ug, t = 0;
			for (let n of W.keys()) if (W.delete(n), (t += 1) >= e) break;
		}
	}
}
function o1(e) {
	let t = Date.now();
	a1(t);
	let n = W.get(e);
	return !n || n.resetAt <= t ? (W.set(e, {
		count: 1,
		resetAt: t + sg
	}), !0) : n.count >= og ? !1 : (n.count += 1, !0);
}
function s1(e) {
	W.delete(e);
}
function Z(e) {
	let t = Date.now();
	if (n_.size > ug) for (let [e, n] of n_) n.resetAt <= t && n_.delete(e);
	let n = n_.get(e);
	return !n || n.resetAt <= t ? (n_.set(e, {
		count: 1,
		resetAt: t + lg
	}), !0) : n.count >= cg ? !1 : (n.count += 1, !0);
}
async function Q(e, t) {
	let n = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!n) return null;
	let r = ia(e.headers.get("cookie"));
	if (!r) return null;
	let i = await na(r, di(n, t.SESSION_SECRET));
	return i ? {
		userId: i.cid,
		username: i.name
	} : null;
}
function c1(e) {
	let t = sr(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: cn(r),
		history: t
	};
}
function l1(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: nr(t.listened),
		saved: nr(t.saved),
		downloaded: nr(t.downloaded)
	};
}
async function $(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > dg) return null;
		let n = await e.text();
		if (n.length > dg) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function u1(e = !1) {
	let t = Date.now();
	if (!e && e_ && t - t_ < um) return e_;
	try {
		let n = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		e && (n["Cache-Control"] = "no-cache", n.Pragma = "no-cache");
		let r = {
			headers: n,
			cf: {
				cacheTtl: 0,
				cacheEverything: !1
			},
			signal: AbortSignal.timeout(nh)
		}, i = await fetch(y, r);
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = ne(await i.text(), y);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return e_ = a, t_ = t, a;
	} catch (e) {
		if (e_) return e_;
		throw e;
	}
}
async function d1(t, n, r) {
	let o = new URL(t.url), { pathname: s } = o, c = t.method.toUpperCase(), l = n.LOYVERSE_API_TOKEN?.trim() || "", f = r1(t, o);
	if (s === "/api/donations/bold-webhook" && c === "POST") {
		let e = await t.text();
		if (!await u(e, t.headers.get("x-bold-signature"), [
			n.BOLD_WEBHOOK_SECRET || "",
			n.BOLD_SECRET_KEY || "",
			n.BOLD_IDENTITY_KEY || ""
		])) return Y({ error: "Firma de webhook inválida." }, 401);
		let i = null;
		try {
			i = JSON.parse(e);
		} catch {
			return Y({ error: "JSON inválido." }, 400);
		}
		let a = d(i);
		if (a.isApproved) {
			let e = J(n), t = a.paymentLinkId ? await e.getDonationByPaymentLinkId(a.paymentLinkId) : a.reference ? await e.getDonationByReference(a.reference) : null;
			t && await d_(n, e, t, r);
		}
		return Y({ ok: !0 });
	}
	if (s === "/api/donations/return" && c === "GET") {
		let e = o.searchParams.get("donation_ref")?.trim() || "", t = /^[A-Za-z0-9_-]{4,64}$/.test(e) ? e : "", n = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Confirmando apoyo — EnResumido</title>
    <style>
      body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#fff;color:#1c1c1e;text-align:center;padding:24px}
      .card{max-width:340px}
      .spinner{width:34px;height:34px;border:3px solid #e5e5ea;border-top-color:#a33900;border-radius:50%;margin:0 auto 16px;animation:spin .8s linear infinite}
      @keyframes spin{to{transform:rotate(360deg)}}
      h1{font-size:18px;margin:0 0 8px}
      p{font-size:13px;color:#636366;margin:0}
    </style>
  </head>
  <body>
    <div class="card">
      <div class="spinner" aria-hidden="true"></div>
      <h1>Verificando tu apoyo en EnResumido...</h1>
      <p>En un instante verás la confirmación.</p>
    </div>
    <script>
      (function(){
        var ref = ${JSON.stringify(t)};
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'enresumido:bold-return', reference: ref }, window.location.origin);
        } else if (ref) {
          window.location.replace('/?donation_ref=' + encodeURIComponent(ref));
        } else {
          window.location.replace('/');
        }
      })();
    <\/script>
  </body>
</html>`;
		return new Response(n, {
			status: 200,
			headers: {
				"Content-Type": "text/html; charset=utf-8",
				"Cache-Control": "no-store",
				"X-Frame-Options": "SAMEORIGIN",
				"X-Content-Type-Options": "nosniff",
				"Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'self'"
			}
		});
	}
	if (i1(t, o, s, c)) return Y({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (s === "/api/health" && c === "GET") return Y({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!l,
			socialDb: !!n.DB,
			pushConfigured: !!G(n)
		}
	});
	if (s === "/api/og-image" && (c === "GET" || c === "HEAD")) {
		let e = o.searchParams.get("ep")?.trim() || "", t = o.searchParams.get("saga")?.trim() || "";
		if (!e && !t || e.length > 200 || t.length > 200) return Y({ error: "Parámetro ep o saga requerido." }, 400);
		let n = o.searchParams.get("format") === "square" ? "square" : "landscape", r = "";
		try {
			let n = await u1(!1);
			r = e ? n.episodes.find((t) => t.id === e)?.imageUrl || "" : lf(n.episodes).find((e) => e.id === t)?.coverUrl || "";
		} catch {
			return Response.redirect(`${o.origin}/og-enresumido-v5.png`, 302);
		}
		let i = r ? ap(r, n) : null;
		if (!i) return Response.redirect(`${o.origin}/og-enresumido-v5.png`, 302);
		let a = null;
		try {
			let e = await fetch(i, { headers: { Accept: "image/jpeg,image/*,*/*;q=0.8" } }), t = (e.headers.get("content-type") || "").toLowerCase();
			e.ok && t.startsWith("image/") && (a = e);
		} catch {
			a = null;
		}
		if (!a) try {
			let e = await fetch(r, { headers: { Accept: "image/*,*/*;q=0.8" } }), t = (e.headers.get("content-type") || "").toLowerCase();
			e.ok && t.startsWith("image/") && (a = e);
		} catch {
			a = null;
		}
		if (!a) return Response.redirect(`${o.origin}/og-enresumido-v5.png`, 302);
		let s = new Headers({
			"Content-Type": a.headers.get("content-type") || "image/jpeg",
			"Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
			"Cross-Origin-Resource-Policy": "cross-origin",
			"Access-Control-Allow-Origin": "*",
			"X-Content-Type-Options": "nosniff"
		}), l = a.headers.get("content-length");
		return l && s.set("Content-Length", l), new Response(c === "HEAD" ? null : a.body, {
			status: 200,
			headers: s
		});
	}
	if (s === "/api/push/public-key" && c === "GET") {
		let e = G(n);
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
	if (s === "/api/push/subscribe" && c === "POST") {
		if (!o_(`sub:${X(t)}`, dm)) return Y({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		if (!G(n)) return Y({ error: "Notificaciones push no configuradas." }, 503);
		let e = await $(t), r = typeof e?.endpoint == "string" ? e.endpoint.trim() : "", i = e?.keys && typeof e.keys == "object" ? e.keys : null, a = typeof i?.p256dh == "string" ? i.p256dh.trim() : "", o = typeof i?.auth == "string" ? i.auth.trim() : "";
		if (!ou(r) || !su(a, o)) return Y({ error: "Suscripción de notificaciones inválida." }, 400);
		let s = await Q(t, n);
		return await J(n).upsertPushSubscription({
			endpoint: r,
			p256dh: a,
			auth: o,
			userId: s?.userId ?? null,
			username: s?.username ?? null
		}), Y({
			ok: !0,
			subscribed: !0
		});
	}
	if (s === "/api/push/unsubscribe" && c === "POST") {
		if (!o_(`unsub:${X(t)}`, dm)) return Y({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		let e = await $(t), r = typeof e?.endpoint == "string" ? e.endpoint.trim() : "";
		return ou(r) ? (await J(n).deletePushSubscription(r), Y({
			ok: !0,
			subscribed: !1
		})) : Y({ error: "Dirección de suscripción inválida." }, 400);
	}
	if (s === "/api/push/preferences" && c === "GET") {
		let e = o.searchParams.get("endpoint")?.trim() || "";
		if (!ou(e)) return Y({ error: "Dirección inválida." }, 400);
		let t = await J(n).getPushSubscriptionByEndpoint(e);
		return Y(t ? {
			categories: t.categories ?? [],
			socialEnabled: t.socialEnabled !== !1
		} : {
			categories: [],
			socialEnabled: !0
		});
	}
	if (s === "/api/push/preferences" && c === "POST") {
		if (!o_(`prefs:${X(t)}`, dm)) return Y({ error: "Demasiados cambios seguidos. Espera un momento." }, 429);
		let e = await $(t), r = typeof e?.endpoint == "string" ? e.endpoint.trim() : "";
		if (!ou(r)) return Y({ error: "Dirección de suscripción inválida." }, 400);
		let i = il(e?.categories), a = e?.socialEnabled !== !1;
		return await J(n).updatePushPreferences(r, {
			categories: i,
			socialEnabled: a
		}) ? Y({
			ok: !0,
			categories: i,
			socialEnabled: a
		}) : Y({ error: "Dispositivo no suscrito." }, 404);
	}
	if (s === "/api/push/test" && c === "POST") {
		if (!o_(`test:${X(t)}`, eh)) return Y({ error: "Espera unos minutos antes de enviar otra prueba." }, 429);
		let e = G(n);
		if (!e) return Y({ error: "Notificaciones push no configuradas." }, 503);
		let r = await $(t), i = typeof r?.endpoint == "string" ? r.endpoint.trim() : "";
		if (!ou(i)) return Y({ error: "Dirección de suscripción inválida." }, 400);
		let a = J(n), o = await a.getPushSubscriptionByEndpoint(i);
		if (!o) return Y({ error: "Este dispositivo aún no está suscrito." }, 404);
		let s = await ed(o, {
			title: "Notificaciones activas en EnResumido",
			body: "Te avisaremos apenas se publique un nuevo audio, aunque la app esté cerrada.",
			url: "/",
			tag: "er-test-push"
		}, e);
		return s.gone ? (await a.deletePushSubscription(i), Y({
			ok: !1,
			gone: !0,
			error: "Tu suscripción expiró. Vuelve a activarla."
		}, 410)) : Y({
			ok: s.ok,
			status: s.status
		}, s.ok ? 200 : 502);
	}
	if (s === "/api/telemetry/bug" && c === "POST") {
		if (ag(t.headers.get("User-Agent") ?? "")) return Y({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		if (!e1(`bug:${X(t)}`)) return Y({ error: "Límite de reportes alcanzado." }, 429);
		let e = await $(t);
		if (!e) return Y({ error: "Reporte inválido." }, 400);
		if (typeof e.userAgent == "string" && ag(e.userAgent)) return Y({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		let r = typeof e.type == "string" ? e.type.trim() : "", i = typeof e.message == "string" ? e.message.trim() : "";
		if (!r || r.length > 60 || !i || i.length > 2e3) return Y({ error: "Faltan campos obligatorios del reporte." }, 400);
		let a = t1(e, t), o = !1;
		if (n.DISABLE_BUG_FORWARDING) o = !0;
		else try {
			let e = new URLSearchParams();
			e.set(ah, a), o = (await fetch(ih, {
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
		return Y({
			ok: !0,
			forwarded: o,
			...n.DISABLE_BUG_FORWARDING ? { preview: a } : {}
		});
	}
	if (s === "/api/social/growth" && c === "GET") {
		let e = await Q(t, n);
		return Y(await J(n).getCommunityGrowthStats(e?.userId ?? null), 200, e ? { cacheControl: "no-store" } : { cacheControl: "public, max-age=30, s-maxage=30" });
	}
	if (s === "/api/donations/create-checkout" && c === "POST") {
		if (!e1(`donation:${X(t)}`)) return Y({ error: "Demasiados intentos. Espera un momento." }, 429);
		let r = n.BOLD_IDENTITY_KEY?.trim() || "";
		if (!r) return Y({ error: "La pasarela de pagos aún no está configurada en el servidor." }, 503);
		let a = await $(t);
		if (!a) return Y({ error: "Solicitud inválida." }, 400);
		let s = typeof a.tierId == "string" ? a.tierId.trim() : "", c = e.find((e) => e.id === s);
		if (!c) return Y({ error: "Nivel de café inválido." }, 400);
		let l = a.showName === !0, u = await Q(t, n), d = l && u?.username ? u.username.slice(0, 40) : "Un oyente", f = `ER-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`, p = `${o.origin}/api/donations/return?donation_ref=${encodeURIComponent(f)}`, m = n.BOLD_CURRENCY?.trim().toUpperCase() === "USD" ? "USD" : "COP", h = Number(n.BOLD_USD_TO_COP || ""), g = Number.isFinite(h) && h >= 1e3 ? h : 4e3;
		try {
			let e = await i(r, {
				amountUsd: c.amountUsd,
				description: `${c.name} — EnResumido`,
				callbackUrl: p,
				currency: m,
				usdToCopRate: g
			});
			return await J(n).createDonation({
				id: crypto.randomUUID(),
				reference: f,
				paymentLinkId: e.paymentLinkId,
				tierId: c.id,
				tierName: c.name,
				tierEmoji: c.emoji,
				amountUsd: c.amountUsd,
				amountCop: e.amountCop,
				currency: e.currency,
				userId: u?.userId ?? null,
				donorDisplayName: d,
				showName: !!(l && u?.username)
			}), Y({
				ok: !0,
				reference: f,
				checkoutUrl: e.url,
				amountUsd: c.amountUsd,
				amountCop: e.amountCop,
				currency: e.currency
			});
		} catch (e) {
			return Y({ error: e instanceof Error ? e.message : "No se pudo iniciar el pago con Bold." }, 502);
		}
	}
	if (s === "/api/donations/status" && c === "GET") {
		let e = o.searchParams.get("ref")?.trim() || "";
		if (!e) return Y({ error: "Falta la referencia de la donación." }, 400);
		let t = J(n), i = await t.getDonationByReference(e);
		if (!i) return Y({ error: "Donación no encontrada." }, 404);
		let s = null;
		if (i.status === "pending" && i.paymentLinkId && n.BOLD_IDENTITY_KEY?.trim()) {
			if (await a(n.BOLD_IDENTITY_KEY.trim(), i.paymentLinkId) === "PAID") {
				let e = await d_(n, t, i, r);
				i = e.donation, s = e.celebration;
			}
		} else i.status === "approved" && i.amountUsd >= 50 && (s = await t.getLatestActiveCelebration());
		return Y({
			ok: !0,
			donation: i,
			celebration: s
		}, 200, { cacheControl: "no-store" });
	}
	if (s === "/api/donations/celebration" && c === "GET") return Y({
		ok: !0,
		celebration: await J(n).getLatestActiveCelebration()
	}, 200, { cacheControl: "no-store" });
	if (s === "/api/donations/celebration/applaud" && c === "POST") {
		if (!e1(`applaud:${X(t)}`)) return Y({ error: "Demasiados aplausos seguidos." }, 429);
		let e = await $(t), i = typeof e?.celebrationId == "string" ? e.celebrationId.trim() : "";
		if (!i) return Y({ error: "Falta el identificador de la celebración." }, 400);
		let a = await J(n).incrementCelebrationApplause(i);
		if (a === null) return Y({ error: "Celebración no encontrada." }, 404);
		let o = {
			type: "celebration_applause",
			celebrationId: i,
			applauseCount: a
		};
		return r?.waitUntil ? r.waitUntil(U(n, o)) : U(n, o), Y({
			ok: !0,
			applauseCount: a
		});
	}
	if (s === "/api/sponsors/inquiry" && c === "POST") {
		if (!e1(`sponsor:${X(t)}`)) return Y({ error: "Límite de solicitudes alcanzado. Espera unos minutos." }, 429);
		let e = await $(t);
		if (!e) return Y({ error: "Solicitud inválida." }, 400);
		let i = typeof e.companyName == "string" ? e.companyName.replace(/\s+/g, " ").trim() : "", a = typeof e.contactName == "string" ? e.contactName.replace(/\s+/g, " ").trim() : "", o = typeof e.contactChannel == "string" ? e.contactChannel.replace(/\s+/g, " ").trim() : "", s = typeof e.adFormat == "string" ? e.adFormat.trim() : "", c = typeof e.budgetRange == "string" ? e.budgetRange.replace(/\s+/g, " ").trim().slice(0, 80) : "", l = typeof e.message == "string" ? e.message.trim() : "", u = /* @__PURE__ */ new Set([
			"mencion-audio",
			"patrocinio-categoria",
			"banner-app",
			"saga-estudio",
			"otro"
		]);
		if (i.length < 2 || i.length > 120) return Y({ error: "Indica el nombre de tu empresa o marca." }, 400);
		if (a.length < 2 || a.length > 120) return Y({ error: "Indica tu nombre de contacto." }, 400);
		if (o.length < 5 || o.length > 160) return Y({ error: "Ingresa un correo o WhatsApp de contacto válido." }, 400);
		if (!u.has(s)) return Y({ error: "Selecciona un formato de patrocinio válido." }, 400);
		if (l.length < 10 || l.length > 2e3) return Y({ error: "Cuéntanos brevemente tu campaña (mínimo 10 caracteres)." }, 400);
		let d = `PUB-${Date.now().toString(36).toUpperCase()}`, f = t.cf ?? {}, p = typeof f.country == "string" ? f.country : "N/A", m = typeof f.city == "string" ? f.city : "N/A", h = [
			"=== [EMPRESAS · SOLICITUD DE PUBLICIDAD] ===",
			`Referencia: ${d}`,
			`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
			`Empresa / Marca: ${q(i)}`,
			`Contacto: ${q(a)}`,
			`Correo / WhatsApp: ${q(o)}`,
			`Formato: ${s}`,
			`Presupuesto estimado: ${c ? q(c) : "Por definir"}`,
			`Mensaje: ${q(l)}`,
			`País/Ciudad CF: ${p} / ${m}`
		].join("\n"), g = !1;
		if (n.DISABLE_BUG_FORWARDING) g = !0;
		else {
			let e = async () => {
				try {
					let e = new URLSearchParams();
					return e.set(sh, h), (await fetch(oh, {
						method: "POST",
						headers: {
							"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
							"User-Agent": "EnResumidoSponsors/1.0"
						},
						body: e.toString(),
						signal: AbortSignal.timeout(8e3)
					})).ok;
				} catch {
					return !1;
				}
			};
			r?.waitUntil ? (r.waitUntil(e().then(() => void 0)), g = !0) : g = await e();
		}
		return Y({
			ok: !0,
			referenceId: d,
			forwarded: g,
			...n.DISABLE_BUG_FORWARDING ? { preview: h } : {}
		}, 201);
	}
	if (s === "/api/legal/takedown" && c === "POST") {
		if (!e1(`takedown:${X(t)}`)) return Y({ error: "Límite de solicitudes alcanzado. Espera unos minutos." }, 429);
		let e = await $(t);
		if (!e) return Y({ error: "Solicitud inválida." }, 400);
		let i = typeof e.claimantName == "string" ? e.claimantName.replace(/\s+/g, " ").trim() : "", a = typeof e.contactEmail == "string" ? e.contactEmail.trim().toLowerCase() : "", o = typeof e.episodeTitle == "string" ? e.episodeTitle.replace(/\s+/g, " ").trim() : "", s = typeof e.episodeId == "string" ? e.episodeId.trim().slice(0, 120) : "", c = typeof e.episodeUrl == "string" ? e.episodeUrl.trim().slice(0, 500) : "", l = typeof e.workReference == "string" ? e.workReference.replace(/\s+/g, " ").trim() : "", u = typeof e.reason == "string" ? e.reason.trim() : "", d = e.goodFaithAccepted === !0;
		if (i.length < 2 || i.length > 120) return Y({ error: "Indica tu nombre completo o el de la editorial/titular." }, 400);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a) || a.length > 254) return Y({ error: "Ingresa un correo electrónico válido." }, 400);
		if (o.length < 2 || o.length > 200) return Y({ error: "Indica el título del audio en EnResumido." }, 400);
		if (l.length < 3 || l.length > 300) return Y({ error: "Indica la obra original o enlace de referencia." }, 400);
		if (u.length < 10 || u.length > 2e3) return Y({ error: "Describe brevemente el motivo de la solicitud (mínimo 10 caracteres)." }, 400);
		if (!d) return Y({ error: "Debes aceptar la declaración de buena fe." }, 400);
		let f = `DMCA-${Date.now().toString(36).toUpperCase()}`, p = t.cf ?? {}, m = typeof p.country == "string" ? p.country : "N/A", g = typeof p.city == "string" ? p.city : "N/A", _ = [
			"=== [SOLICITUD DERECHOS DE AUTOR / RETIRO] ===",
			`Ticket: ${f}`,
			`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
			`Titular / Solicitante: ${q(i)}`,
			`Correo: ${q(a)}`,
			`Audio en EnResumido: ${q(o)}`,
			`ID episodio: ${s || "N/A"}`,
			`URL: ${c ? q(c) : "N/A"}`,
			`Obra original / referencia: ${q(l)}`,
			`Motivo: ${q(u)}`,
			"Declaración de buena fe: Aceptada",
			`País/Ciudad CF: ${m} / ${g}`
		].join("\n"), v = !1;
		return n.DISABLE_BUG_FORWARDING ? v = !0 : r?.waitUntil ? (r.waitUntil(h(_).then(() => void 0)), v = !0) : v = await h(_), Y({
			ok: !0,
			ticketId: f,
			forwarded: v,
			...n.DISABLE_BUG_FORWARDING ? { preview: _ } : {}
		}, 201);
	}
	if (s === "/api/feed" && c === "GET") {
		let e = o.searchParams.get("refresh") === "1", t = o.searchParams.get("pushCheck") === "1";
		try {
			let i = await u1(e);
			e && t && n.DB && G(n) && r?.waitUntil && r.waitUntil(c_(n, i).catch(() => void 0));
			let { episodes: a } = await s_(i.episodes, n), o = {
				...i,
				channel: {
					...i.channel,
					link: "",
					feedUrl: ""
				},
				episodes: a.map((e) => ({
					...e,
					episodeUrl: ""
				}))
			};
			return new Response(JSON.stringify(o), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "no-store, no-cache, must-revalidate",
					Pragma: "no-cache",
					Expires: "0",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
		} catch {
			return Y({ error: "No se pudo cargar el catálogo de EnResumido. Inténtalo de nuevo." }, 502);
		}
	}
	if (s === "/api/audio-proxy" && (c === "GET" || c === "HEAD")) {
		let e = o.searchParams.get("id")?.trim();
		if (!e) return Y({ error: "Falta el identificador del episodio." }, 400);
		try {
			let n = (await u1(!1)).episodes.find((t) => t.id === e);
			if (!n) return Y({ error: "Episodio no encontrado en el catálogo." }, 404);
			let r = t.headers.get("range"), i = { "User-Agent": "EnResumidoWebApp/1.0" };
			r && (i.Range = r);
			let a = await fetch(n.audioUrl, {
				method: c === "HEAD" ? "HEAD" : "GET",
				headers: i
			});
			if (!a.ok && a.status !== 206) return Y({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let o = (a.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (o && !o.startsWith("audio/") && o !== "application/octet-stream") return Y({ error: "Tipo de archivo de audio no permitido." }, 502);
			let s = n1({
				"Content-Type": o || n.audioType || "audio/mp4",
				"Content-Disposition": "inline",
				"Accept-Ranges": "bytes",
				"Cache-Control": "private, max-age=3600",
				"Cross-Origin-Resource-Policy": "same-origin"
			}), l = a.headers.get("content-length");
			l && s.set("Content-Length", l);
			let u = a.headers.get("content-range");
			return u && s.set("Content-Range", u), new Response(c === "HEAD" ? null : a.body, {
				status: a.status === 206 ? 206 : 200,
				headers: s
			});
		} catch {
			return Y({ error: "Error al transmitir el audio." }, 502);
		}
	}
	if (s === "/api/stream" && c === "GET") {
		if (l) {
			let e = di(l, n.SESSION_SECRET), r = ia(t.headers.get("cookie"));
			if (!(r && await na(r, e))) return Y({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let e = o.searchParams.get("id")?.trim();
		if (!e) return Y({ error: "Falta el identificador del episodio." }, 400);
		try {
			let t = (await u1(!1)).episodes.find((t) => t.id === e);
			if (!t) return Y({ error: "Episodio no encontrado en el catálogo." }, 404);
			let n = await fetch(t.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(rh)
			});
			if (!n.ok || !n.body) return Y({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let r = (n.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return Y({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = n1({
				"Content-Type": r || t.audioType || "audio/mp4",
				"Content-Disposition": "inline",
				"Cache-Control": "private, no-store"
			}), a = n.headers.get("content-length");
			return a && i.set("Content-Length", a), new Response(n.body, {
				status: 200,
				headers: i
			});
		} catch {
			return Y({ error: "Error al preparar el audio para escucha offline." }, 502);
		}
	}
	if (s === "/api/auth/logout" && c === "POST") return Y({ ok: !0 }, 200, {
		setCookies: oa(f),
		clearSiteData: !0
	});
	if (s === "/api/bootstrap" && c === "GET") {
		let e = J(n), r = o.searchParams.get("scope") === "public", i = globalThis.caches?.default, a = new Request(new URL("/api/bootstrap?scope=public&v=1", o.origin).toString(), { method: "GET" });
		if (r && i) try {
			let e = await i.match(a);
			if (e) return e;
		} catch {}
		let s = async () => {
			let [t, n, r, i, a] = await Promise.all([
				e.getSocialSummary(null),
				e.listCommunityListeners(60),
				e.listActivePublicRooms(null),
				e.listRecentActivity(20),
				e.getListenerRankings(null, 10)
			]);
			return {
				scope: "public",
				summary: t,
				community: n,
				publicRooms: r,
				leaderboard: a,
				activity: {
					events: i,
					liveListenersByEpisode: t.liveListenersByEpisode ?? {},
					serverTime: Date.now()
				}
			};
		};
		if (r) {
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
			if (i) try {
				await i.put(a, t.clone());
			} catch {}
			return t;
		}
		let c = await Q(t, n);
		if (!c) return Y(await s());
		let [l, u, d, f, p, m, h, g] = await Promise.all([
			e.getSocialSummary(c.userId),
			e.listCommunityListeners(60),
			e.listActivePublicRooms(c.userId),
			e.listRecentActivity(20),
			e.listPendingRoomInvites(c.userId),
			e.listBlockedUsers(c.userId),
			e.getUserTasteProfile(c.userId),
			e.getListenerRankings(c.userId, 10)
		]), _ = l.safety?.blockedReason === "underage" ? [] : d, v = null;
		if (h) try {
			v = JSON.parse(h);
		} catch {
			v = null;
		}
		return Y({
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
			isAdmin: L(c.username),
			tasteProfile: v
		});
	}
	if (s.startsWith("/api/social/")) {
		let e = J(n), i = X(t);
		if (s === "/api/social/summary" && c === "GET") {
			let r = await Q(t, n);
			return Y(await e.getSocialSummary(r?.userId ?? null));
		}
		if (s === "/api/social/listening" && c === "GET") {
			let t = globalThis.caches?.default, n = new Request(new URL("/api/social/listening?v=1", o.origin).toString(), { method: "GET" });
			if (t) try {
				let e = await t.match(n);
				if (e) return e;
			} catch {}
			let r = await e.getLiveListenersByEpisode(), i = new Response(JSON.stringify({ liveListenersByEpisode: r }), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=10, s-maxage=10",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (t) try {
				await t.put(n, i.clone());
			} catch {}
			return i;
		}
		if (s === "/api/social/listening" && c === "POST") {
			let r = await $(t), a = ic(r?.sessionKey);
			if (!a) return Y({ error: "Sesión de escucha inválida." }, 400);
			if (!Z(`listen:${a.slice(0, 24)}:${i}`)) return Y({ error: "Demasiadas actualizaciones de escucha." }, 429);
			let o = r?.active === !0, s = r?.episodeId, c = s == null || s === "" ? null : B(s);
			if (o && !c) return Y({ error: "Episodio inválido." }, 400);
			let l = await e.setLiveListener({
				sessionKey: a,
				episodeId: c,
				active: o
			}), u = r?.updateProfile !== !1;
			if (o && c && u) {
				let i = await Q(t, n);
				if (i) {
					let t = dc(r?.episodeTitle) || null;
					await e.upsertCommunityProfile({
						userId: i.userId,
						username: i.username,
						currentEpisodeId: c,
						currentEpisodeTitle: t,
						markActive: !0
					}).catch(() => void 0);
				}
			}
			return Y({
				ok: !0,
				...l
			});
		}
		if (s === "/api/social/community" && c === "GET") {
			let t = globalThis.caches?.default, n = new Request(new URL("/api/social/community?v=1", o.origin).toString(), { method: "GET" });
			if (t) try {
				let e = await t.match(n);
				if (e) return e;
			} catch {}
			let r = await e.listCommunityListeners(60), i = new Response(JSON.stringify(r), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (t) try {
				await t.put(n, i.clone());
			} catch {}
			return i;
		}
		if (s === "/api/social/avatar" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para cambiar tu foto de perfil." }, 401);
			if (!Z(`avatar:${r.userId}:${i}`)) return Y({ error: "Espera unos segundos antes de volver a cambiar tu avatar." }, 429);
			let a = ac((await $(t))?.avatarSeed);
			return a ? Y({
				ok: !0,
				avatarSeed: await e.updateUserAvatar(r.userId, r.username, a)
			}) : Y({ error: "Semilla de avatar inválida." }, 400);
		}
		if (s === "/api/social/likes" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!Z(`like:${a.userId}:${i}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let o = await $(t), s = B(o?.episodeId);
			if (!s) return Y({ error: "Episodio inválido." }, 400);
			let c = dc(o?.episodeTitle), l = await e.toggleEpisodeLike(s, a.userId, a.username, c);
			if (l.liked) {
				let t = l_(n, e, s, c).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				r?.waitUntil ? r.waitUntil(t) : await t;
			}
			return Y(l);
		}
		if (s === "/api/social/recommendations" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!Z(`rec:${a.userId}:${i}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let o = await $(t), s = B(o?.episodeId);
			if (!s) return Y({ error: "Episodio inválido." }, 400);
			let c = dc(o?.episodeTitle), l = await e.toggleEpisodeRecommendation(s, a.userId, a.username, c);
			if (l.recommended) {
				let t = l_(n, e, s, c).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				r?.waitUntil ? r.waitUntil(t) : await t;
			}
			return l.recommended && r?.waitUntil && G(n) && r.waitUntil((async () => {
				let t = (await e.listFollowerIds(a.userId, 10)).filter((e) => e !== a.userId);
				t.length > 0 && await K(n, t, {
					title: `${a.username} recomendó un audio`,
					body: c || "Descubre su nueva recomendación en EnResumido.",
					url: `/?ep=${encodeURIComponent(s)}`,
					episodeId: s,
					tag: `er-rec-${s}`
				});
			})().catch(() => void 0)), Y(l);
		}
		if (s === "/api/social/reactions" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para reaccionar a este audio." }, 401);
			if (!Z(`react:${r.userId}:${i}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let a = await $(t), o = B(a?.episodeId), s = function(e) {
				return uo(e) ? e : null;
			}(a?.reaction);
			if (!o) return Y({ error: "Episodio inválido." }, 400);
			if (!s) return Y({ error: "Reacción inválida." }, 400);
			let c = dc(a?.episodeTitle);
			return Y(await e.toggleEpisodeReaction(o, r.userId, r.username, s, c));
		}
		if (s === "/api/social/follow" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para seguir a otros oyentes." }, 401);
			if (!Z(`follow:${a.userId}:${i}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let o = await $(t), s = typeof o?.targetUserId == "string" ? o.targetUserId.trim() : "";
			if (!s || s.length > 120) return Y({ error: "Usuario inválido." }, 400);
			if (s === a.userId) return Y({ error: "No puedes seguirte a ti mismo." }, 400);
			let c = await e.toggleUserFollow(a.userId, s);
			return c.following && r?.waitUntil && G(n) && r.waitUntil(K(n, [s], {
				title: "¡Nuevo seguidor en EnResumido!",
				body: `${a.username} comenzó a seguirte.`,
				url: "/?tab=community",
				tag: `er-follow-${a.userId}`
			}).catch(() => void 0)), Y(c);
		}
		if (s === "/api/social/favorites/users" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para guardar oyentes favoritos." }, 401);
			if (!Z(`favuser:${r.userId}:${i}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let a = await $(t), o = typeof a?.targetUserId == "string" ? a.targetUserId.trim() : "";
			return !o || o.length > 120 ? Y({ error: "Usuario inválido." }, 400) : o === r.userId ? Y({ error: "No puedes agregarte a ti mismo a favoritos." }, 400) : Y(await e.toggleFavoriteUser(r.userId, o));
		}
		if (s === "/api/social/profile-meta" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para editar tu perfil." }, 401);
			if (!Z(`meta:${r.userId}:${i}`)) return Y({ error: "Espera unos segundos antes de guardar de nuevo." }, 429);
			let a = await $(t), o = oc(a?.bio === void 0 || a?.bio === null ? "" : a.bio);
			if (o === null) return Y({ error: "La biografía no puede superar los 90 caracteres." }, 400);
			let s = a?.favoriteEpisodeId, c = s == null || s === "" ? null : B(s);
			return s != null && s !== "" && !c ? Y({ error: "Audio favorito inválido." }, 400) : Y({
				ok: !0,
				...await e.updateProfileMeta(r.userId, r.username, {
					bio: o,
					favoriteEpisodeId: c
				})
			});
		}
		if (s === "/api/social/hub" && c === "GET") {
			let r = await Q(t, n), i = o.searchParams.get("filter") === "following" ? "following" : "all";
			return Y(await e.getCommunityHubData(r?.userId ?? null, i));
		}
		if (s === "/api/social/debate" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para participar en el debate." }, 401);
			if (!Z(`debate:${r.userId}:${i}`)) return Y({ error: "Espera unos segundos antes de publicar otra respuesta." }, 429);
			let a = sc((await $(t))?.body);
			if (!a) return Y({ error: "Escribe entre 2 y 240 caracteres." }, 400);
			let { topicId: o } = rs();
			return Y({ reply: await e.addClubDebateReply({
				topicId: o,
				userId: r.userId,
				username: r.username,
				body: a
			}) }, 201);
		}
		if (s === "/api/social/debate" && c === "DELETE") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para eliminar tu respuesta." }, 401);
			let i = o.searchParams.get("id")?.trim();
			if (!i) return Y({ error: "Falta el ID de la respuesta." }, 400);
			let a = await e.deleteClubDebateReply(i, r.userId);
			return a.deleted ? Y(a) : Y({ error: "No se pudo eliminar la respuesta." }, 404);
		}
		if (s === "/api/social/ratings" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!Z(`rate:${r.userId}:${i}`)) return Y({ error: "Espera un momento antes de volver a valorar." }, 429);
			let a = await $(t), o = B(a?.episodeId), s = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(a?.rating);
			if (!o) return Y({ error: "Episodio inválido." }, 400);
			if (s === null) return Y({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let c = dc(a?.episodeTitle);
			return Y(await e.rateEpisode(o, r.userId, r.username, s, c));
		}
		if (s === "/api/social/activity" && c === "GET") {
			let t = globalThis.caches?.default, n = new Request(new URL("/api/social/activity?v=2", o.origin).toString(), { method: "GET" });
			if (t) try {
				let e = await t.match(n);
				if (e) return e;
			} catch {}
			let [r, i] = await Promise.all([e.listRecentActivity(20), e.getLiveListenersByEpisode()]), a = JSON.stringify({
				events: r,
				liveListenersByEpisode: i,
				serverTime: Date.now()
			}), s = new Response(a, {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (t) try {
				await t.put(n, s.clone());
			} catch {}
			return s;
		}
		if (s === "/api/social/comments" && c === "GET") {
			let t = B(o.searchParams.get("episodeId"));
			return t ? Y({ comments: await e.listEpisodeComments(t, 50) }) : Y({ error: "Episodio inválido." }, 400);
		}
		if (s === "/api/social/comments" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para comentar." }, 401);
			if (!Z(`comment:${a.userId}:${i}`)) return Y({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let o = await $(t), s = B(o?.episodeId), c = tl(o?.body), l = typeof o?.parentId == "string" ? o.parentId.trim().slice(0, 120) : null;
			if (!s) return Y({ error: "Episodio inválido." }, 400);
			if (!c) return Y({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let u = dc(o?.episodeTitle), d = await e.addEpisodeComment({
				episodeId: s,
				userId: a.userId,
				username: a.username,
				body: c,
				episodeTitle: u,
				parentId: l
			});
			return r?.waitUntil && G(n) && r.waitUntil((async () => {
				let t = c.length > 90 ? `${c.slice(0, 87)}...` : c, r = /* @__PURE__ */ new Set();
				d.parentAuthorId && d.parentAuthorId !== a.userId && (r.add(d.parentAuthorId), await K(n, [d.parentAuthorId], {
					title: `${a.username} respondió a tu comentario`,
					body: t,
					url: `/?ep=${encodeURIComponent(s)}`,
					episodeId: s,
					tag: `er-reply-${s}`
				}));
				let i = (await e.listRecentEpisodeCommenterIds(s, a.userId, 5)).filter((e) => !r.has(e));
				if (i.length > 0) {
					await K(n, i, {
						title: u ? `Nuevo comentario en ${u}` : "Nuevo comentario en EnResumido",
						body: `${a.username}: ${t}`,
						url: `/?ep=${encodeURIComponent(s)}`,
						episodeId: s,
						tag: `er-comment-${s}`
					});
					for (let e of i) r.add(e);
				}
				let o = (await e.listFollowerIds(a.userId, 10)).filter((e) => e !== a.userId && !r.has(e));
				o.length > 0 && await K(n, o, {
					title: `${a.username} comentó en EnResumido`,
					body: t,
					url: `/?ep=${encodeURIComponent(s)}`,
					episodeId: s,
					tag: `er-fcomment-${s}`
				});
			})().catch(() => void 0)), Y(d, 201);
		}
		if (s === "/api/social/notes" && c === "GET") {
			let t = B(o.searchParams.get("episodeId"));
			return t ? Y({ notes: await e.listPublicEpisodeNotes(t, 60) }) : Y({ error: "Episodio inválido." }, 400);
		}
		if (s === "/api/social/notes" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para compartir una nota." }, 401);
			if (!Z(`note:${r.userId}:${i}`)) return Y({ error: "Espera unos segundos antes de compartir otra nota." }, 429);
			let a = await $(t), o = B(a?.episodeId), s = rl(a?.timestampSeconds), c = nl(a?.body);
			return o ? s === null ? Y({ error: "Minuto inválido." }, 400) : c ? Y({ note: await e.addPublicEpisodeNote({
				episodeId: o,
				userId: r.userId,
				username: r.username,
				timestampSeconds: s,
				body: c
			}) }, 201) : Y({ error: "Escribe entre 2 y 180 caracteres." }, 400) : Y({ error: "Episodio inválido." }, 400);
		}
		if (s === "/api/social/notes" && c === "DELETE") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para eliminar tu nota." }, 401);
			let i = o.searchParams.get("id")?.trim();
			if (!i) return Y({ error: "Falta el ID de la nota." }, 400);
			let a = await e.deletePublicEpisodeNote(i, r.userId);
			return a.deleted ? Y(a) : Y({ error: "No se pudo eliminar la nota." }, 404);
		}
		if (s === "/api/social/profile" && c === "GET") {
			let r = o.searchParams.get("userId")?.trim() || null, i = o.searchParams.get("username")?.trim() || null;
			if (!r && !i) return Y({ error: "Especifica un usuario." }, 400);
			let [a, s, c] = await Promise.all([
				e.getPublicUserStats({
					userId: r,
					username: i
				}),
				e.getCommunityProfile({
					userId: r,
					username: i
				}),
				Q(t, n)
			]);
			if (!a && !s) return Y({ error: "Perfil no encontrado." }, 404);
			let u = s?.userId ?? a?.userId ?? null, d = s?.username ?? a?.username ?? i ?? "Oyente", f = a?.commentsCount ?? 0, p = a?.likesCount ?? 0, m = a?.requestsCount ?? 0, h = a?.notesCount ?? 0, g = a?.recommendedEpisodeIds ?? [], [_, v, y] = u ? await Promise.all([
				e.getFollowCounts(u, c?.userId ?? null),
				c?.userId && c.userId !== u ? e.isFavoriteUser(c.userId, u) : Promise.resolve(!1),
				e.getUserMinigameStats(u)
			]) : [
				{
					followersCount: 0,
					followingCount: 0,
					isFollowedByMe: !1
				},
				!1,
				{
					minigamesPlayed: 0,
					perfectScores: 0,
					clubPostsCount: 0,
					sharesSentCount: 0
				}
			], b = f + g.length, x = [];
			if (u && l) try {
				let e = await io(l, u);
				if (e) {
					let t = sr(e.note);
					x = t.listened.slice(-12).reverse();
					let n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length;
					b = Math.max(n, t.listened.length);
				}
			} catch {}
			let S = cn(b), C = s?.streakDays ?? 0, w = L(d), T = u ? await e.getCommunityGrowthStats(u) : null, E = nm({
				listenedCount: Math.max(x.length, b),
				streakDays: C,
				minigamesPlayed: y.minigamesPlayed,
				perfectScores: y.perfectScores,
				clubPostsCount: y.clubPostsCount,
				commentsCount: f,
				sharesSentCount: y.sharesSentCount,
				referralsCount: T?.myReferralCount ?? 0,
				isHost: w
			}), D = !!(s?.currentEpisodeId && s.lastActiveAt >= Date.now() - 36e4);
			return Y({ profile: {
				userId: u,
				username: d,
				avatarSeed: s?.avatarSeed || z(u || d),
				stars: S.stars,
				label: S.levelName,
				totalPoints: b,
				currentEpisodeId: s?.currentEpisodeId ?? null,
				currentEpisodeTitle: s?.currentEpisodeTitle ?? null,
				isListeningNow: D,
				listenedEpisodeEditions: x,
				recommendedEpisodeIds: g,
				commentsCount: f,
				likesCount: p,
				requestsCount: m,
				notesCount: h,
				bio: s?.bio ?? "",
				favoriteEpisodeId: s?.favoriteEpisodeId ?? null,
				streakDays: C,
				followersCount: _.followersCount,
				followingCount: _.followingCount,
				isFollowedByMe: _.isFollowedByMe,
				isFavoriteByMe: v,
				isHost: w,
				levelTitle: E.level.title,
				badges: E.badges,
				minigamesPlayed: y.minigamesPlayed,
				perfectScores: y.perfectScores,
				clubPostsCount: y.clubPostsCount,
				sharesSentCount: y.sharesSentCount
			} });
		}
		if (s === "/api/social/comments" && c === "DELETE") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let i = o.searchParams.get("id")?.trim();
			if (!i) return Y({ error: "Falta el ID del comentario." }, 400);
			let a = await e.deleteEpisodeComment(i, r.userId);
			return a.deleted ? Y(a) : Y({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (s === "/api/social/requests" && c === "GET") {
			let r = await Q(t, n);
			return Y({ requests: await e.listTopicRequests(r?.userId ?? null, 60) });
		}
		if (s === "/api/social/requests" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!Z(`request:${a.userId}:${i}`)) return Y({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let o = await $(t);
			if (!o) return Y({ error: "Solicitud inválida." }, 400);
			let s = sl(o);
			if ("error" in s) return Y({ error: s.error }, 400);
			let c = await e.createTopicRequest({
				...s,
				userId: a.userId,
				username: a.username
			});
			if (c.duplicate) return Y({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409);
			if (!n.DISABLE_BUG_FORWARDING) {
				let e = eg({
					title: s.title,
					category: s.category,
					note: s.note,
					username: a.username
				});
				r?.waitUntil ? r.waitUntil(e.catch(() => void 0)) : await e;
			}
			return Y({ request: c.request }, 201);
		}
		if (s === "/api/social/requests/vote" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para votar." }, 401);
			if (!Z(`vote:${a.userId}:${i}`)) return Y({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let o = await $(t), s = typeof o?.requestId == "string" ? o.requestId.trim() : "";
			if (!s) return Y({ error: "Pedido inválido." }, 400);
			let c = await e.toggleTopicVote(s, a.userId);
			return c ? (c.voted && r?.waitUntil && G(n) && r.waitUntil((async () => {
				let t = await e.getTopicRequestById(s);
				t && t.userId !== a.userId && await K(n, [t.userId], {
					title: "¡Apoyaron tu pedido!",
					body: `${a.username} votó por «${t.title}» (${c.voteCount} ${c.voteCount === 1 ? "voto" : "votos"})`,
					url: "/?tab=requests",
					tag: `er-vote-${s}`
				});
			})().catch(() => void 0)), Y(c)) : Y({ error: "El pedido ya no existe." }, 404);
		}
		if (s === "/api/social/requests" && c === "DELETE") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let i = o.searchParams.get("id")?.trim();
			if (!i) return Y({ error: "Falta el ID del pedido." }, 400);
			let a = await e.deleteTopicRequest(i, r.userId);
			return a.deleted ? Y(a) : Y({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return Y({ error: "Ruta social no encontrada." }, 404);
	}
	async function p(e, t) {
		try {
			let n = new TextEncoder().encode(`${e}|${t.slice(0, 16)}`), r = await crypto.subtle.digest("SHA-256", n);
			return Array.from(new Uint8Array(r)).map((e) => e.toString(16).padStart(2, "0")).join("").slice(0, 32);
		} catch {
			return "";
		}
	}
	function m(e) {
		return e.blockedReason === "underage" ? "Las salas y el chat en vivo están reservados exclusivamente para mayores de 18 años. Puedes seguir escuchando audios solo." : e.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo permanente y no puede crear ni entrar a salas ni al chat en vivo." : e.blockedReason === "sanctioned-temp" ? `Tu cuenta está en Modo Solo temporal (${nn(e) || "activo"}). Puedes seguir escuchando audios por tu cuenta.` : "Debes confirmar que eres mayor de 18 años y aceptar las normas antes de usar las salas y el chat en vivo.";
	}
	async function h(e) {
		try {
			let t = new URLSearchParams();
			return t.set(ah, e), (await fetch(ih, {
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
	if (s.startsWith("/api/club/")) {
		let e = J(n), i = X(t);
		if (s === "/api/club/ws-token" && c === "GET") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para conectarte en tiempo real." }, 401);
			let i = n.CLUB_LIVE_SECRET?.trim() || "";
			if (!i) return Y({ error: "Tiempo real no configurado." }, 503);
			let a = await e.getUserSafetyStatus(r.userId), o = 3e5, s = Date.now();
			return Y({
				token: await om(i, {
					uid: r.userId,
					name: r.username,
					adultOk: !!a.canUseVoice
				}, o, s),
				expiresAt: s + o
			});
		}
		if (s === "/api/club/feed" && c === "GET") {
			let r = await Q(t, n), i = o.searchParams.get("filter") === "following" ? "following" : "all", a = o.searchParams.get("userId")?.trim() || null, s = Number(o.searchParams.get("limit") || 25), c = Number.isFinite(s) ? Math.min(50, Math.max(1, s)) : 25, l = r ? await e.getSocialSummary(r.userId) : null, u = l?.followingIds ?? [], d = l?.hiddenUserIds ?? [];
			return Y({
				posts: await e.listClubPosts({
					viewerUserId: r?.userId ?? null,
					filter: i,
					targetUserId: a,
					followingIds: u,
					hiddenUserIds: d,
					limit: c
				}),
				filter: i,
				targetUserId: a
			});
		}
		if (s === "/api/club/posts" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Únete al Club para publicar en el muro." }, 401);
			if (!Z(`clubpost:${a.userId}:${i}`)) return Y({ error: "Demasiadas publicaciones seguidas. Espera un momento." }, 429);
			let o = await t.json().catch(() => null), s = typeof o?.body == "string" ? o.body.trim().slice(0, 420) : "", c = I(o?.stickerId) ? String(o?.stickerId).trim() : null, l = P(o?.gifUrl) ? String(o?.gifUrl).trim() : null;
			if (!s && !c && !l) return Y({ error: "Escribe un mensaje, sticker o GIF." }, 400);
			let u = "";
			if (s) {
				let e = le(s, 420);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en el muro." : e.blockedReason === "pii" ? "Por seguridad no publiques correos ni números de teléfono." : "Por favor mantén un lenguaje respetuoso en el Club." }, 400);
				u = e.cleaned;
			}
			let d = typeof o?.postType == "string" ? o.postType : "note", f = d === "share" || d === "minigame" || d === "activity" ? d : "note", p = typeof o?.episodeId == "string" && o.episodeId.trim() ? o.episodeId.trim().slice(0, 180) : null, m = typeof o?.episodeTitle == "string" && o.episodeTitle.trim() ? o.episodeTitle.trim().slice(0, 200) : null, h = o?.meta && typeof o.meta == "object" && !Array.isArray(o.meta) ? o.meta : null, g = (await e.getCommunityProfile({ userId: a.userId }))?.avatarSeed || z(a.userId), _ = await e.createClubPost({
				userId: a.userId,
				username: a.username,
				avatarSeed: g,
				body: u,
				stickerId: c,
				gifUrl: l,
				postType: f,
				episodeId: p,
				episodeTitle: m,
				meta: h
			}), v = {
				type: "post_created",
				post: _
			};
			return r?.waitUntil ? r.waitUntil(U(n, v)) : U(n, v), Y({
				ok: !0,
				post: _
			}, 201);
		}
		if (s === "/api/club/posts" && c === "DELETE") {
			let i = await Q(t, n);
			if (!i) return Y({ error: "Inicia sesión para eliminar tu publicación." }, 401);
			let a = o.searchParams.get("id")?.trim() || "";
			if (!a) return Y({ error: "Falta el id." }, 400);
			if (!await e.deleteClubPost(a, i.userId)) return Y({ error: "No puedes eliminar esta publicación." }, 404);
			let s = {
				type: "post_deleted",
				postId: a
			};
			return r?.waitUntil ? r.waitUntil(U(n, s)) : U(n, s), Y({
				ok: !0,
				postId: a
			});
		}
		if (s === "/api/club/posts/comments" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Únete al Club para comentar." }, 401);
			if (!Z(`clubcomm:${a.userId}:${i}`)) return Y({ error: "Demasiados comentarios seguidos. Espera un momento." }, 429);
			let o = await t.json().catch(() => null), s = typeof o?.postId == "string" ? o.postId.trim() : "", c = typeof o?.body == "string" ? o.body.trim().slice(0, 280) : "", l = I(o?.stickerId) ? String(o?.stickerId).trim() : null, u = P(o?.gifUrl) ? String(o?.gifUrl).trim() : null;
			if (!s || !c && !l && !u) return Y({ error: "Escribe un comentario, sticker o GIF." }, 400);
			let d = "";
			if (c) {
				let e = le(c, 280);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos." : e.blockedReason === "pii" ? "Por seguridad no publiques correos ni teléfonos." : "Por favor mantén un lenguaje respetuoso." }, 400);
				d = e.cleaned;
			}
			let f = (await e.getCommunityProfile({ userId: a.userId }))?.avatarSeed || z(a.userId), p = await e.createClubPostComment({
				postId: s,
				userId: a.userId,
				username: a.username,
				avatarSeed: f,
				body: d,
				stickerId: l,
				gifUrl: u
			});
			if (!p) return Y({ error: "Publicación no encontrada." }, 404);
			let m = {
				type: "comment_created",
				comment: p.comment
			};
			if (r?.waitUntil ? r.waitUntil(U(n, m)) : U(n, m), p.postOwnerId && p.postOwnerId !== a.userId) {
				let e = K(n, [p.postOwnerId], {
					title: `${a.username} comentó tu publicación`,
					body: d || "Te envió un sticker en el Club.",
					url: "/?tab=community",
					tag: `er-club-comment-${p.comment.id}`
				});
				r?.waitUntil && r.waitUntil(e);
			}
			return Y({
				ok: !0,
				comment: p.comment
			}, 201);
		}
		if (s === "/api/club/posts/comments" && c === "DELETE") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión." }, 401);
			let i = o.searchParams.get("id")?.trim() || "";
			return i ? await e.deleteClubPostComment(i, r.userId) ? Y({
				ok: !0,
				commentId: i
			}) : Y({ error: "No encontrado." }, 404) : Y({ error: "Falta id." }, 400);
		}
		if (s === "/api/club/posts/reactions" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Únete al Club para reaccionar." }, 401);
			if (!Z(`clubreact:${a.userId}:${i}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let o = await t.json().catch(() => null), s = typeof o?.postId == "string" ? o.postId.trim() : "", c = o?.reaction;
			if (!s || !co(c)) return Y({ error: "Reacción inválida." }, 400);
			let l = await e.toggleClubPostReaction(s, a.userId, c), u = {
				type: "reaction_updated",
				postId: l.postId,
				reactions: l.reactions
			};
			return r?.waitUntil ? r.waitUntil(U(n, u)) : U(n, u), Y(l);
		}
		if (s === "/api/club/shares" && c === "GET") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Únete al Club para ver tus audios recibidos." }, 401);
			let i = await e.listHiddenUserIds(r.userId);
			return Y(await e.listDirectAudioShares(r.userId, i, 50));
		}
		if (s === "/api/club/shares" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Únete al Club para enviar audios a otros oyentes." }, 401);
			if (!Z(`clubshare:${a.userId}:${i}`)) return Y({ error: "Demasiados envíos seguidos. Espera un momento." }, 429);
			let o = await t.json().catch(() => null), s = Array.isArray(o?.toUserIds) ? o.toUserIds : typeof o?.toUserId == "string" ? [o.toUserId] : [], c = Array.from(new Set(s.filter((e) => typeof e == "string" && e.trim().length > 0).map((e) => e.trim()).filter((e) => e !== a.userId))).slice(0, 5), l = typeof o?.episodeId == "string" ? o.episodeId.trim().slice(0, 180) : "", u = typeof o?.episodeTitle == "string" ? o.episodeTitle.trim().slice(0, 200) : "", d = typeof o?.sagaId == "string" && o.sagaId.trim() ? o.sagaId.trim().slice(0, 160) : null, f = typeof o?.message == "string" ? tt(o.message.trim().slice(0, 220)) ?? "" : "", p = I(o?.stickerId) ? String(o?.stickerId).trim() : null;
			if (c.length === 0 || !l || !u) return Y({ error: "Elige al menos un amigo y un audio válido." }, 400);
			let m = (await e.getCommunityProfile({ userId: a.userId }))?.avatarSeed || z(a.userId), h = [], g = [];
			for (let t of c) {
				if ((await e.listHiddenUserIds(t)).includes(a.userId)) continue;
				let i = await e.createDirectAudioShare({
					fromUserId: a.userId,
					fromUsername: a.username,
					fromAvatarSeed: m,
					toUserId: t,
					episodeId: l,
					episodeTitle: u,
					sagaId: d,
					message: f,
					stickerId: p
				});
				h.push(i), g.push(t);
				let o = {
					type: "direct_share",
					targetUserId: t,
					share: i
				};
				r?.waitUntil ? r.waitUntil(U(n, o)) : U(n, o);
			}
			if (g.length > 0) {
				let e = K(n, g, {
					title: `${a.username} te compartió un audio`,
					body: f ? `«${u}» — ${f}` : `Escucha «${u}» en EnResumido`,
					url: `/?ep=${encodeURIComponent(l)}`,
					episodeId: l,
					tag: `er-share-${l}-${a.userId}`
				});
				r?.waitUntil && r.waitUntil(e);
			}
			return Y({
				ok: !0,
				sentCount: h.length,
				shares: h
			}, 201);
		}
		if (s === "/api/club/shares/read" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión." }, 401);
			let i = await t.json().catch(() => null), a = Array.isArray(i?.shareIds) ? i.shareIds.filter((e) => typeof e == "string") : void 0;
			return await e.markDirectAudioSharesRead(r.userId, a), Y({ ok: !0 });
		}
		if (s === "/api/club/chat" && c === "GET") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Únete al Club para entrar al Chat Global." }, 401);
			let [i, a, o] = await Promise.all([
				e.listHiddenUserIds(r.userId),
				e.getUserSafetyStatus(r.userId),
				e.getLiveListenersByEpisode()
			]);
			return Y({
				messages: await e.listGlobalChatMessages({
					viewerUserId: r.userId,
					hiddenUserIds: i,
					limit: 80
				}),
				onlineCount: Object.values(o).reduce((e, t) => e + Number(t || 0), 0),
				canChat: a.canUseVoice,
				blockedReason: a.blockedReason
			});
		}
		if (s === "/api/club/chat" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Únete al Club para enviar mensajes." }, 401);
			if (!Z(`clubchat:${a.userId}:${i}`)) return Y({ error: "Demasiados mensajes seguidos. Espera un momento." }, 429);
			let o = await e.getUserSafetyStatus(a.userId);
			if (!o.canUseVoice) return Y({
				error: o.blockedReason === "underage" ? "El Chat Global está reservado para mayores de 18 años." : o.blockedReason === "sanctioned-temp" || o.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo temporalmente por reportes de la comunidad." : "Confirma tu edad (+18) y normas de convivencia para entrar al Chat Global.",
				blockedReason: o.blockedReason
			}, 403);
			let s = await t.json().catch(() => null), c = typeof s?.body == "string" ? s.body.trim().slice(0, 320) : "", l = I(s?.stickerId) ? String(s?.stickerId).trim() : null, u = P(s?.gifUrl) ? String(s?.gifUrl).trim() : null;
			if (!c && !l && !u) return Y({ error: "Escribe un mensaje o elige un sticker/GIF." }, 400);
			let d = Date.now(), f = cm.get(a.userId);
			if (f && d - f.at < 1500) return Y({ error: "Espera un momento antes de enviar otro mensaje." }, 429);
			if (f && c && f.body === c && d - f.at < 15e3) return Y({ error: "No repitas el mismo mensaje seguido." }, 429);
			let p = "";
			if (c) {
				let e = le(c, 320);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en el Chat Global." : e.blockedReason === "pii" ? "Por seguridad no compartas correos ni teléfonos en el chat." : "Tu mensaje fue bloqueado por lenguaje ofensivo. Mantengamos el respeto." }, 400);
				p = e.cleaned;
			}
			let m = (await e.getCommunityProfile({ userId: a.userId }))?.avatarSeed || z(a.userId), h = await e.createGlobalChatMessage({
				userId: a.userId,
				username: a.username,
				avatarSeed: m,
				body: p,
				stickerId: l,
				gifUrl: u,
				replyToId: typeof s?.replyToId == "string" ? s.replyToId.trim() : null,
				replyToUsername: typeof s?.replyToUsername == "string" ? s.replyToUsername.trim() : null,
				replyToBody: typeof s?.replyToBody == "string" ? s.replyToBody.trim() : null,
				episodeId: typeof s?.episodeId == "string" ? s.episodeId.trim() : null,
				episodeTitle: typeof s?.episodeTitle == "string" ? s.episodeTitle.trim() : null
			});
			cm.set(a.userId, {
				at: d,
				body: c
			});
			let g = {
				type: "chat_message_created",
				message: h
			};
			return r?.waitUntil ? r.waitUntil(U(n, g)) : U(n, g), Y({
				ok: !0,
				message: h
			}, 201);
		}
		if (s === "/api/club/chat" && c === "DELETE") {
			let i = await Q(t, n);
			if (!i) return Y({ error: "Inicia sesión." }, 401);
			let a = o.searchParams.get("id")?.trim() || "";
			if (!a) return Y({ error: "Falta id." }, 400);
			let s = L(i.username);
			if (!await e.deleteGlobalChatMessage(a, i.userId, s)) return Y({ error: "No puedes borrar este mensaje." }, 404);
			let c = {
				type: "chat_message_deleted",
				messageId: a
			};
			return r?.waitUntil ? r.waitUntil(U(n, c)) : U(n, c), Y({
				ok: !0,
				messageId: a
			});
		}
		if (s === "/api/club/chat/reactions" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Únete al Club para reaccionar." }, 401);
			if (!Z(`clubchatreact:${a.userId}:${i}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let o = await t.json().catch(() => null), s = typeof o?.messageId == "string" ? o.messageId.trim() : "", c = o?.reaction;
			if (!s || !co(c)) return Y({ error: "Reacción inválida." }, 400);
			let l = await e.toggleGlobalChatReaction(s, a.userId, c), u = {
				type: "chat_reaction_updated",
				messageId: l.messageId,
				reactions: l.reactions
			};
			return r?.waitUntil ? r.waitUntil(U(n, u)) : U(n, u), Y(l);
		}
	}
	if (s === "/api/stickers/search" && c === "GET") {
		if (!Z(`stickers:${X(t)}`)) return Y({ error: "Demasiadas búsquedas seguidas. Espera un momento." }, 429);
		let e = n.GIPHY_API_KEY?.trim() || "";
		if (!e) return Y({
			items: [],
			configured: !1
		});
		let r = o.searchParams.get("type") === "gifs" ? "gifs" : "stickers", i = (o.searchParams.get("q") || "").trim().slice(0, 50), a = `${r}:${i.toLowerCase()}`, s = sm.get(a);
		if (s && s.expiresAt > Date.now()) return Y({
			items: s.items,
			cached: !0
		});
		let c = i ? `https://api.giphy.com/v1/${r}/search?api_key=${encodeURIComponent(e)}&q=${encodeURIComponent(i)}&limit=18&rating=pg&lang=es` : `https://api.giphy.com/v1/${r}/trending?api_key=${encodeURIComponent(e)}&limit=18&rating=pg`;
		try {
			let e = await fetch(c, { headers: { Accept: "application/json" } });
			if (!e.ok) return Y({ items: [] });
			let t = ((await e.json()).data ?? []).map((e) => {
				let t = e.images?.fixed_width_small?.url || e.images?.fixed_width?.url || e.images?.preview_gif?.url || "", n = e.images?.fixed_width?.url || e.images?.downsized_medium?.url || t;
				return !P(t) || !P(n) ? null : {
					id: String(e.id || ""),
					title: String(e.title || "Sticker").slice(0, 80),
					previewUrl: t,
					url: n,
					width: Number(e.images?.fixed_width?.width || 200),
					height: Number(e.images?.fixed_width?.height || 200)
				};
			}).filter((e) => !!e);
			if (sm.set(a, {
				items: t,
				expiresAt: Date.now() + 6e4
			}), sm.size > 120) {
				let e = sm.keys().next().value;
				e && sm.delete(e);
			}
			return Y({ items: t });
		} catch {
			return Y({ items: [] });
		}
	}
	if (s === "/api/minigames" && c === "GET") {
		let e = J(n), r = await Q(t, n);
		if (o.searchParams.get("summary") === "1") {
			let [t, n] = await Promise.all([e.listEpisodeMinigameRecords(), r ? e.listUserMinigameScores(r.userId) : Promise.resolve({})]);
			return Y({
				availableEpisodeIds: Object.values(t).filter((e) => e.status === "ready").map((e) => e.episodeId),
				myScores: n
			});
		}
		let i = o.searchParams.get("episodeId")?.trim() || "";
		if (!i) return Y({ error: "Parámetro episodeId requerido." }, 400);
		let [a, s, c] = await Promise.all([
			e.getEpisodeMinigame(i),
			e.getEpisodeMinigameLeaderboard(i, 10),
			r ? e.listUserMinigameScores(r.userId) : Promise.resolve({})
		]);
		return Y({
			episodeId: i,
			minigame: a,
			leaderboard: s,
			myScore: c[i] ?? null
		});
	}
	if (s === "/api/minigames/score" && c === "POST") {
		let e = await Q(t, n);
		if (!e) return Y({ error: "Únete al Club para guardar tu puntaje." }, 401);
		let i = await t.json().catch(() => null), a = typeof i?.episodeId == "string" ? i.episodeId.trim().slice(0, 180) : "", o = typeof i?.score == "number" ? Math.floor(i.score) : -1, s = typeof i?.maxScore == "number" ? Math.floor(i.maxScore) : 0, c = typeof i?.bestStreak == "number" ? Math.floor(i.bestStreak) : 0;
		if (!a || o < 0 || s < 1 || s > 20) return Y({ error: "Puntaje inválido." }, 400);
		let l = J(n), [u, d, f, p, m, h] = await Promise.all([
			l.saveEpisodeMinigameScore({
				episodeId: a,
				userId: e.userId,
				username: e.username,
				score: o,
				maxScore: s,
				bestStreak: c
			}),
			l.getEpisodeMinigameLeaderboard(a, 10),
			l.getUserMinigameStats(e.userId),
			l.getCommunityProfile({ userId: e.userId }),
			l.getPublicUserStats({ userId: e.userId }),
			l.getCommunityGrowthStats(e.userId)
		]), { level: g, badges: _ } = nm({
			listenedCount: m?.recommendedEpisodeIds?.length ?? 0,
			streakDays: p?.streakDays ?? 0,
			minigamesPlayed: f.minigamesPlayed,
			perfectScores: f.perfectScores,
			clubPostsCount: f.clubPostsCount,
			commentsCount: m?.commentsCount ?? 0,
			sharesSentCount: f.sharesSentCount,
			referralsCount: h.myReferralCount,
			isHost: L(e.username)
		}), v = {
			type: "minigame_score",
			episodeId: a,
			entry: u.entry
		};
		return r?.waitUntil ? r.waitUntil(U(n, v)) : U(n, v), Y({
			ok: !0,
			entry: u.entry,
			isNewBest: u.isNewBest,
			leaderboard: d,
			level: g,
			badges: _
		});
	}
	if (s.startsWith("/api/rooms/")) {
		let e = J(n), i = X(t);
		if (s === "/api/rooms/invite" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para invitar oyentes." }, 401);
			if (!Z(`roominv:${a.userId}:${i}`)) return Y({ error: "Espera un momento antes de enviar más invitaciones." }, 429);
			let o = await $(t), s = it(typeof o?.roomId == "string" ? o.roomId : null), c = B(o?.episodeId), l = dc(o?.episodeTitle), u = typeof o?.targetUserId == "string" ? o.targetUserId.trim() : "";
			if (!s) return Y({ error: "Código de sala inválido." }, 400);
			if (!c) return Y({ error: "Episodio inválido." }, 400);
			if (!u || u.length > 120) return Y({ error: "Usuario destino inválido." }, 400);
			if (u === a.userId) return Y({ error: "No puedes invitarte a ti mismo." }, 400);
			let d = await e.getUserSafetyStatus(a.userId);
			if (!d.canUseVoice) return Y({
				error: m(d),
				blockedReason: d.blockedReason
			}, 403);
			if (await e.isBlockedBetween(a.userId, u)) return Y({ error: "No puedes invitar a este usuario." }, 403);
			let f = await e.getUserSafetyStatus(u);
			if (f.blockedReason === "underage" || f.blockedReason === "sanctioned-temp" || f.blockedReason === "sanctioned-permanent") return Y({ error: "Este oyente no tiene habilitadas las salas ni el chat en vivo en este momento." }, 403);
			let p = (await e.getCommunityProfile({ userId: a.userId }).catch(() => null))?.avatarSeed || z(a.userId || a.username), h = await e.createRoomInvite({
				roomId: s,
				episodeId: c,
				episodeTitle: l || "un resumen",
				fromUserId: a.userId,
				fromUsername: a.username,
				fromAvatarSeed: p,
				toUserId: u
			}), g = (await e.listPushSubscriptionsByUserIds([u])).filter((e) => e.socialEnabled !== !1).length > 0;
			if (g && G(n)) {
				let e = K(n, [u], {
					title: "🎧 Te invitaron a escuchar juntos",
					body: `${a.username} quiere escuchar «${l || "un resumen"}» contigo en vivo.`,
					url: `/?ep=${encodeURIComponent(c)}&room=${encodeURIComponent(s)}&inv=${encodeURIComponent(h.id)}`,
					episodeId: c,
					tag: `er-room-${s}`
				}).catch(() => void 0);
				r?.waitUntil ? r.waitUntil(e) : await e;
			}
			return Y({
				ok: !0,
				invite: h,
				targetHasPush: g
			}, 201);
		}
		if (s === "/api/rooms/invites" && c === "GET") {
			let r = await Q(t, n);
			return r ? Y({ invites: await e.listPendingRoomInvites(r.userId) }) : Y({ error: "Inicia sesión para ver tus invitaciones." }, 401);
		}
		if (s === "/api/rooms/invites/respond" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para responder a la invitación." }, 401);
			if (!Z(`roomresp:${r.userId}:${i}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let a = await $(t), o = typeof a?.inviteId == "string" ? a.inviteId.trim() : "", s = a?.action === "accept" || a?.action === "decline" ? a.action : null;
			if (!o || o.length > 80) return Y({ error: "Invitación inválida." }, 400);
			if (!s) return Y({ error: "Acción inválida." }, 400);
			let c = s === "accept" ? "accepted" : "declined", l = await e.respondRoomInvite(o, r.userId, c);
			return l ? Y({
				ok: !0,
				invite: l
			}) : Y({ error: "Invitación no encontrada." }, 404);
		}
		if (s === "/api/rooms/public" && c === "GET") {
			let r = await Q(t, n);
			if (r) return (await e.getUserSafetyStatus(r.userId)).blockedReason === "underage" ? Y({ rooms: [] }) : Y({ rooms: await e.listActivePublicRooms(r.userId) });
			let i = await e.listActivePublicRooms(null);
			return new Response(JSON.stringify({ rooms: i }), {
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
		if (s === "/api/rooms/public" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para abrir una sala pública." }, 401);
			if (!Z(`pubroom:${r.userId}:${i}`)) return Y({ error: "Demasiadas actualizaciones. Espera un momento." }, 429);
			let a = await e.getUserSafetyStatus(r.userId);
			if (!a.canUseVoice) return Y({
				error: m(a),
				blockedReason: a.blockedReason
			}, 403);
			let o = await $(t), s = it(typeof o?.roomId == "string" ? o.roomId : null), c = B(o?.episodeId), l = dc(o?.episodeTitle), u = function(e) {
				return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 70) : "";
			}(o?.topic), d = Number.isFinite(Number(o?.peerCount)) ? Number(o?.peerCount) : 1, f = !!o?.isLocked;
			if (!s || !c) return Y({ error: "Datos de sala inválidos." }, 400);
			let p = (await e.getCommunityProfile({ userId: r.userId }).catch(() => null))?.avatarSeed || z(r.userId || r.username);
			return Y({
				ok: !0,
				room: await e.upsertPublicRoom({
					roomId: s,
					hostUserId: r.userId,
					hostUsername: r.username,
					hostAvatarSeed: p,
					episodeId: c,
					episodeTitle: l || "EnResumido",
					topic: u,
					peerCount: d,
					isLocked: f
				})
			});
		}
		if (s === "/api/rooms/public" && c === "DELETE") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para cerrar tu sala." }, 401);
			let i = it(o.searchParams.get("roomId"));
			return i ? (await e.closePublicRoom(i, r.userId), Y({ ok: !0 })) : Y({ error: "Código de sala inválido." }, 400);
		}
		if (s === "/api/rooms/chat-notify" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para enviar avisos de sala." }, 401);
			if (!Z(`roomchat:${a.userId}:${i}`)) return Y({ error: "Demasiados avisos seguidos. Espera un momento." }, 429);
			let o = await e.getUserSafetyStatus(a.userId);
			if (!o.canUseVoice) return Y({
				error: m(o),
				blockedReason: o.blockedReason
			}, 403);
			let s = await $(t), c = it(typeof s?.roomId == "string" ? s.roomId : null);
			if (!c) return Y({ error: "Código de sala inválido." }, 400);
			let l = B(s?.episodeId) ?? "", u = dc(s?.episodeTitle) || "tu sala en vivo", d = tt(s?.messagePreview);
			if (!d) return Y({ error: "Mensaje inválido." }, 400);
			let f = d.length > 110 ? `${d.slice(0, 107).trimEnd()}...` : d, p = Array.isArray(s?.recipientUserIds) ? s.recipientUserIds : [], h = [], g = /* @__PURE__ */ new Set();
			for (let e of p) {
				if (typeof e != "string") continue;
				let t = e.trim();
				if (!(!t || t.length > 120 || t === a.userId || g.has(t)) && (g.add(t), h.push(t), h.length >= 50)) break;
			}
			if (h.length === 0) return Y({
				ok: !0,
				notified: 0
			});
			let _ = (await Promise.all(h.map(async (t) => await e.isBlockedBetween(a.userId, t) ? null : t))).filter((e) => !!e);
			if (_.length > 0 && G(n)) {
				let e = l ? `/?ep=${encodeURIComponent(l)}&room=${encodeURIComponent(c)}` : `/?room=${encodeURIComponent(c)}`, t = K(n, _, {
					title: `💬 ${a.username} en Sala ${c}`,
					body: `«${f}» · ${u}`,
					url: e,
					episodeId: l || void 0,
					tag: `er-room-chat-${c}`
				}).catch(() => void 0);
				r?.waitUntil ? r.waitUntil(t) : await t;
			}
			return Y({
				ok: !0,
				notified: _.length
			});
		}
		return Y({ error: "Ruta de sala no encontrada." }, 404);
	}
	if (s.startsWith("/api/safety/")) {
		let e = J(n), i = X(t);
		if (s === "/api/safety/status" && c === "GET") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para ver tu estado de seguridad." }, 401);
			let [i, a] = await Promise.all([e.getUserSafetyStatus(r.userId), e.listBlockedUsers(r.userId)]);
			return Y({
				safety: i,
				blockedUsers: a,
				isAdmin: L(r.username)
			});
		}
		if (s === "/api/safety/consent" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para verificar tu edad." }, 401);
			if (!Z(`consent:${r.userId}:${i}`)) return Y({ error: "Espera un momento antes de volver a intentar." }, 429);
			let a = await $(t), o = Number(a?.birthYear), s = Number(a?.birthMonth), c = Number(a?.birthDay), l = !!a?.acceptTerms, u = dt(o, s, c);
			if (u === null) return Y({ error: "Ingresa una fecha de nacimiento válida." }, 400);
			let d = u >= 18;
			if (d && !l) return Y({ error: "Debes confirmar tu mayoría de edad y aceptar las normas de convivencia." }, 400);
			let f = await p(i, di(n.LOYVERSE_API_TOKEN || "enresumido")), m = t.headers.get("User-Agent") ?? "", h = await e.saveSafetyConsent({
				userId: r.userId,
				isAdult: d,
				birthYear: o,
				birthMonth: s,
				birthDay: c,
				termsVersion: at,
				ipHash: f,
				userAgent: m
			});
			return h.ok ? Y({
				ok: !0,
				safety: h.safety
			}) : Y({ error: h.error }, 403);
		}
		if (s === "/api/safety/block" && c === "POST") {
			let r = await Q(t, n);
			if (!r) return Y({ error: "Inicia sesión para bloquear usuarios." }, 401);
			if (!Z(`block:${r.userId}:${i}`)) return Y({ error: "Espera un momento antes de continuar." }, 429);
			let a = await $(t), o = typeof a?.targetUserId == "string" ? a.targetUserId.trim() : "", s = a?.action === "unblock" ? "unblock" : "block", c = typeof a?.reason == "string" ? a.reason.trim().slice(0, 80) : "";
			return !o || o.length > 120 ? Y({ error: "Usuario inválido." }, 400) : o === r.userId ? Y({ error: "No puedes bloquearte a ti mismo." }, 400) : s === "unblock" ? (await e.unblockUser(r.userId, o), Y({
				ok: !0,
				blocked: !1
			})) : (await e.blockUser(r.userId, o, c), Y({
				ok: !0,
				blocked: !0
			}));
		}
		if (s === "/api/safety/report" && c === "POST") {
			let a = await Q(t, n);
			if (!a) return Y({ error: "Inicia sesión para reportar usuarios." }, 401);
			if (!Z(`report:${a.userId}:${i}`)) return Y({ error: "Demasiados reportes seguidos. Espera un momento." }, 429);
			let o = await $(t), s = typeof o?.targetUserId == "string" ? o.targetUserId.trim() : "", c = typeof o?.targetUsername == "string" ? o.targetUsername.replace(/\s+/g, " ").trim().slice(0, 40) : "Oyente", l = o?.reason, u = function(e) {
				return typeof e == "string" ? e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim().slice(0, 240) : "";
			}(o?.details), d = it(typeof o?.roomId == "string" ? o.roomId : null), f = B(o?.episodeId);
			if (!s || s.length > 120) return Y({ error: "Usuario a reportar inválido." }, 400);
			if (s === a.userId) return Y({ error: "No puedes reportarte a ti mismo." }, 400);
			if (!function(e) {
				return typeof e == "string" && ut.has(e);
			}(l)) return Y({ error: "Selecciona un motivo de reporte válido." }, 400);
			let p = await e.createUserReport({
				reporterId: a.userId,
				reporterUsername: a.username,
				reportedUserId: s,
				reportedUsername: c || "Oyente",
				reason: l,
				details: u,
				roomId: d,
				episodeId: f
			}), m = function(e) {
				let t = function(e) {
					return !!lt.find((t) => t.id === e)?.highPriority;
				}(e.reasonId) ? "[PRIORIDAD ALTA - MENOR DE 18 / GRAVE]" : "[REPORTE DE ABUSO +18]", n = e.request.cf ?? {}, r = typeof n.country == "string" ? n.country : "N/A", i = typeof n.city == "string" ? n.city : "N/A";
				return [
					`=== ${t} ===`,
					`Report ID: ${e.reportId}`,
					`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
					`Reportado: @${e.reportedUsername} (ID: ${e.reportedUserId})`,
					`Reporta: @${e.reporterUsername} (ID: ${e.reporterId})`,
					`Motivo: ${function(e) {
						return lt.find((t) => t.id === e)?.label ?? "Otro motivo";
					}(e.reasonId)} (${e.reasonId})`,
					`Detalles: ${e.details ? q(e.details) : "(sin nota adicional)"}`,
					`Sala: ${e.roomId || "N/A"} | Episodio: ${e.episodeId || "N/A"}`,
					`Reportes únicos en ventana: ${e.uniqueReportersInWindow}/10 (Histórico: ${e.totalUniqueReporters})`,
					`Sanción automática: ${e.sanctionTriggered ? `ACTIVADA → Modo Solo (${e.sanctionDurationLabel})` : "Aún no alcanzada"}`,
					"Auto-ocultado: Sí (bloqueo automático aplicado al reportar)",
					`País/Ciudad CF: ${r} / ${i}`
				].join("\n");
			}({
				reportId: p.reportId,
				reporterUsername: a.username,
				reporterId: a.userId,
				reportedUsername: c || "Oyente",
				reportedUserId: s,
				reasonId: l,
				details: u,
				roomId: d,
				episodeId: f,
				uniqueReportersInWindow: p.uniqueReportersInWindow,
				totalUniqueReporters: p.totalUniqueReporters,
				sanctionTriggered: p.sanctionTriggered,
				sanctionDurationLabel: p.sanctionDurationLabel,
				request: t
			}), g = !1;
			return n.DISABLE_BUG_FORWARDING ? g = !0 : r?.waitUntil ? (r.waitUntil(h(m).then(() => void 0)), g = !0) : g = await h(m), Y({
				ok: !0,
				reportId: p.reportId,
				autoBlocked: p.autoBlocked,
				uniqueReportersInWindow: p.uniqueReportersInWindow,
				sanctionTriggered: p.sanctionTriggered,
				sanctionDurationLabel: p.sanctionDurationLabel,
				forwarded: g,
				...n.DISABLE_BUG_FORWARDING ? { preview: m } : {}
			}, 201);
		}
		return Y({ error: "Ruta de seguridad no encontrada." }, 404);
	}
	if (s.startsWith("/api/admin/")) {
		let e = await Q(t, n);
		if (!e) return Y({ error: "Autenticación requerida." }, 401);
		if (!L(e.username)) return Y({ error: "Acceso exclusivo para administración." }, 403);
		let r = J(n);
		if (s === "/api/admin/reports" && c === "GET") return Y({ reports: await r.listRecentReportsForAdmin(60) });
		if (s === "/api/admin/sanction" && c === "POST") {
			let e = await $(t), n = typeof e?.targetUserId == "string" ? e.targetUserId.trim() : "", i = e?.mode, a = typeof e?.reason == "string" && e.reason.trim() ? e.reason.trim().slice(0, 180) : "Acción de moderación manual";
			return !n || n.length > 120 ? Y({ error: "Usuario inválido." }, 400) : i !== "solo-30d" && i !== "solo-60d" && i !== "permanent" && i !== "clear" ? Y({ error: "Modo de sanción inválido." }, 400) : Y({
				ok: !0,
				safety: await r.applyAdminSanction(n, i, a)
			});
		}
		return Y({ error: "Ruta de administración no encontrada." }, 404);
	}
	if (s === "/api/account/taste") {
		let e = await Q(t, n);
		if (!e) return Y({ error: "Inicia sesión para sincronizar tus gustos." }, 401);
		let r = J(n);
		if (c === "GET") {
			let t = await r.getUserTasteProfile(e.userId);
			return Y({ profile: t ? JSON.parse(t) : null });
		}
		if (c === "POST") {
			let n = X(t);
			if (!Z(`taste:${e.userId}:${n}`)) return Y({ error: "Demasiadas sincronizaciones seguidas." }, 429);
			let i = el((await $(t))?.profile);
			return i ? (await r.saveUserTasteProfile(e.userId, i), Y({ ok: !0 })) : Y({ error: "Perfil de gustos inválido." }, 400);
		}
		return Y({ error: "Método no permitido." }, 405);
	}
	if (!l) return s.startsWith("/api/auth/") || s.startsWith("/api/account/") ? Y({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : Y({ error: "Ruta API no encontrada." }, 404);
	let g = di(l, n.SESSION_SECRET);
	try {
		if (s === "/api/auth/continue" && c === "POST") {
			let e = await $(t);
			if (!e) return Y({ error: "Solicitud inválida." }, 400);
			let r = ln(String(e.username ?? "")), i = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!un(r)) return Y({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!tr(i)) return Y({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = dn(r), o = `cont:${X(t)}:${a}`;
			if (!o1(o)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let s = er(r), c = await ro(l, s);
			if (c) {
				if (!await ui(i, c.customer_code)) return Y({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${r.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				s1(o);
				let e = await ta({
					cid: c.id,
					u: a,
					name: c.name,
					exp: Date.now() + ii * 1e3
				}, g);
				return await J(n).upsertCommunityProfile({
					userId: c.id,
					username: c.name
				}).catch(() => void 0), Y({
					user: c1(c),
					created: !1
				}, 200, { setCookie: aa(e, f) });
			}
			let u = l1(e.initialHistory), d = await ao(l, {
				name: r,
				email: s,
				customer_code: await li(i),
				note: or(u),
				total_points: u.listened.length
			});
			s1(o);
			let m = await ta({
				cid: d.id,
				u: a,
				name: d.name,
				exp: Date.now() + ii * 1e3
			}, g), h = J(n);
			await h.upsertCommunityProfile({
				userId: d.id,
				username: d.name
			}).catch(() => void 0);
			let _ = typeof e.referralCode == "string" ? e.referralCode.trim().slice(0, 40) : "";
			if (_) {
				let e = await p(X(t), g);
				await h.recordReferral({
					referrerCode: _,
					invitedUserId: d.id,
					invitedUsername: d.name,
					ipHash: e
				}).catch(() => void 0);
			}
			return Y({
				user: c1(d),
				created: !0
			}, 201, { setCookie: aa(m, f) });
		}
		if (s === "/api/auth/register" && c === "POST") {
			let e = await $(t);
			if (!e) return Y({ error: "Solicitud inválida." }, 400);
			let r = ln(String(e.username ?? "")), i = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!un(r)) return Y({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!tr(i)) return Y({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = dn(r), o = `reg:${X(t)}:${a}`;
			if (!o1(o)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let s = er(r);
			if (await ro(l, s)) return Y({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let c = l1(e.initialHistory), u = await ao(l, {
				name: r,
				email: s,
				customer_code: await li(i),
				note: or(c),
				total_points: c.listened.length
			});
			s1(o);
			let d = await ta({
				cid: u.id,
				u: a,
				name: u.name,
				exp: Date.now() + ii * 1e3
			}, g), m = J(n);
			await m.upsertCommunityProfile({
				userId: u.id,
				username: u.name
			}).catch(() => void 0);
			let h = typeof e.referralCode == "string" ? e.referralCode.trim().slice(0, 40) : "";
			if (h) {
				let e = await p(X(t), g);
				await m.recordReferral({
					referrerCode: h,
					invitedUserId: u.id,
					invitedUsername: u.name,
					ipHash: e
				}).catch(() => void 0);
			}
			return Y({ user: c1(u) }, 201, { setCookie: aa(d, f) });
		}
		if (s === "/api/auth/login" && c === "POST") {
			let e = await $(t);
			if (!e) return Y({ error: "Solicitud inválida." }, 400);
			let r = ln(String(e.username ?? "")), i = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!un(r) || !tr(i)) return Y({ error: "Usuario o clave incorrectos." }, 401);
			let a = dn(r), o = `login:${X(t)}:${a}`;
			if (!o1(o)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let s = await ro(l, er(r)), c = s ? await ui(i, s.customer_code) : !1;
			if (!s || !c) return Y({ error: "Usuario o clave incorrectos." }, 401);
			s1(o);
			let u = await ta({
				cid: s.id,
				u: a,
				name: s.name,
				exp: Date.now() + ii * 1e3
			}, g);
			return await J(n).upsertCommunityProfile({
				userId: s.id,
				username: s.name
			}).catch(() => void 0), Y({ user: c1(s) }, 200, { setCookie: aa(u, f) });
		}
		if (s === "/api/account/me" && c === "GET") {
			let e = ia(t.headers.get("cookie"));
			if (!e) return Y({
				authenticated: !1,
				user: null
			});
			let r = await na(e, g);
			if (!r) return Y({
				authenticated: !1,
				user: null
			}, 200, { setCookies: oa(f) });
			let i = await io(l, r.cid);
			return i ? (await J(n).upsertCommunityProfile({
				userId: i.id,
				username: i.name,
				markActive: !1
			}).catch(() => void 0), Y({
				authenticated: !0,
				user: c1(i)
			})) : Y({
				authenticated: !1,
				user: null
			}, 200, { setCookies: oa(f) });
		}
		if (s === "/api/account/sync" && c === "POST") {
			let e = ia(t.headers.get("cookie")), r = e ? await na(e, g) : null;
			if (!r) return Y({ error: "Sesión no válida o expirada." }, 401);
			let i = await $(t);
			if (!i) return Y({ error: "Solicitud inválida." }, 400);
			let a = await io(l, r.cid);
			if (!a) return Y({ error: "La cuenta ya no existe." }, 401, { setCookies: oa(f) });
			let o = sr(a.note), s = Array.isArray(i.listened) ? cr(o.listened, nr(i.listened)) : o.listened, c = Array.isArray(i.downloaded) ? cr(o.downloaded, nr(i.downloaded)) : o.downloaded, u = Array.isArray(i.saved) ? nr(i.saved) : o.saved, d = +(i.incrementPoints === 1), p = typeof a.total_points == "number" && Number.isFinite(a.total_points) ? Math.max(0, Math.round(a.total_points)) : o.listened.length, m = Math.max(p + d, s.length), h = or({
				listened: s,
				saved: u,
				downloaded: c
			}), _ = await ao(l, {
				id: a.id,
				name: a.name,
				email: a.email || er(a.name),
				customer_code: a.customer_code,
				note: h,
				total_points: m
			});
			return await J(n).upsertCommunityProfile({
				userId: _.id,
				username: _.name
			}).catch(() => void 0), Y({ user: c1(_) });
		}
		return Y({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof F ? Y({ error: e.message }, e.status) : Y({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var e0 = { async fetch(e, t, n) {
	let r = new URL(e.url);
	if (r.pathname.startsWith("/api/")) return d1(e, t, n);
	let i = e.method === "GET" || e.method === "HEAD";
	if (i && r.pathname === "/sitemap.xml") {
		let t;
		try {
			let e = await u1(!1), n = lf(e.episodes);
			t = np(e.episodes, n, r.origin);
		} catch {
			t = np([], [], r.origin);
		}
		return new Response(e.method === "HEAD" ? null : t, {
			status: 200,
			headers: {
				"Content-Type": "application/xml; charset=utf-8",
				"Cache-Control": "public, max-age=1800, s-maxage=3600"
			}
		});
	}
	let a = r.searchParams.get("ep")?.trim(), o = r.searchParams.get("saga")?.trim();
	if (i && (a || o) && (r.pathname === "/" || r.pathname === "/index.html")) {
		let n = e.method === "HEAD" ? new Request(e.url, {
			method: "GET",
			headers: e.headers
		}) : e, i = await t.ASSETS.fetch(n), s = (i.headers.get("content-type") || "").toLowerCase();
		if (i.status === 200 && s.includes("text/html")) try {
			let t = await u1(!1);
			if (a) {
				let n = t.episodes.find((e) => e.id === a);
				if (n) {
					let t = await i.text(), a = sp(r.searchParams.get("t")), o = r.searchParams.get("room"), s = dp(t, n, r.origin, a, o), c = new Headers(i.headers);
					return c.set("Content-Type", "text/html; charset=utf-8"), c.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e.method === "HEAD" ? null : s, {
						status: 200,
						headers: c
					});
				}
			} else if (o) {
				let n = lf(t.episodes).find((e) => e.id === o);
				if (n) {
					let t = em(await i.text(), n, r.origin), a = new Headers(i.headers);
					return a.set("Content-Type", "text/html; charset=utf-8"), a.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e.method === "HEAD" ? null : t, {
						status: 200,
						headers: a
					});
				}
			}
		} catch {}
		return e.method === "HEAD" ? new Response(null, {
			status: i.status,
			headers: i.headers
		}) : i;
	}
	return t.ASSETS.fetch(e);
} };
export { e0 as default };
