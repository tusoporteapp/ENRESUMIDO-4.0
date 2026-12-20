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
	let r = t.match(/^\s*([\p{L}]{3,16})\s*[-–—|:]\s*(.+)$/u);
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
		e = e.replace(/Categor[ií]a\s*:\s*([\p{L}]{3,16})(?=$|[\s.,;:!?()[\]])/giu, (e, n) => {
			let r = s(n);
			return r ? (t ||= r, " ") : e;
		}), e = e.replace(/(^|\s)#([\p{L}]{3,16})(?=$|[\s.,;:!?()[\]])/gu, (e, n, r) => {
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
function u(e, t) {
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
	];
	return u.some((e) => a.includes(e)) ? "Películas" : d.some((e) => a.includes(e)) ? "Series" : f.some((e) => a.includes(e)) ? "Libros" : p.some((e) => a.includes(e)) ? "Biografías" : m.some((e) => a.includes(e)) ? "Documentales" : h.some((e) => a.includes(e)) ? "Historia" : u.some((e) => s.includes(e)) ? "Películas" : d.some((e) => s.includes(e)) ? "Series" : f.some((e) => s.includes(e)) ? "Libros" : p.some((e) => s.includes(e)) ? "Biografías" : m.some((e) => s.includes(e)) ? "Documentales" : h.some((e) => s.includes(e)) ? "Historia" : "Libros";
}
function d(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${n}>`, "i"), i = e.match(r);
	return i ? function(e) {
		let t = e.trim(), n = t.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
		return n ? n[1] : t;
	}(i[1]).trim() : "";
}
function f(e, t, n) {
	let r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = RegExp(`<${r}[^>]*\\b${i}=["']([^"']+)["'][^>]*\\/?>`, "i"), o = e.match(a);
	return o ? o[1].trim() : "";
}
function p(t, o = e) {
	let s = t.match(/<channel>([\s\S]*?)<\/channel>/i), p = s ? s[1] : t, m = p.search(/<item[\s>]/i), h = m >= 0 ? p.slice(0, m) : p, ee = n(d(h, "title") || "EnResumido"), g = i(d(h, "description") || d(h, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", te = r(f(h, "itunes:image", "href")) || r(d(h, "url")), _ = {
		title: ee,
		description: g,
		author: n(d(h, "itunes:author") || d(h, "author") || "EnResumido"),
		language: d(h, "language") || "es",
		link: r(d(h, "link")),
		imageUrl: te,
		feedUrl: o,
		lastUpdated: d(h, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, v = [...p.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], y = v.length, b = [];
	return v.forEach((e, t) => {
		let o = e[1], s = n(d(o, "title")), p = r(f(o, "enclosure", "url"));
		if (!s || !p) return;
		let m = f(o, "enclosure", "type") || "audio/mp4", h = Number.parseInt(f(o, "enclosure", "length") || "0", 10), ee = i(d(o, "description") || d(o, "itunes:summary")), { category: g, cleanTitle: v } = c(s), { category: x, cleanParagraphs: S } = l(ee), C = S.join(" "), w = g ?? x ?? u(v, C), ne = n(d(o, "guid")) || `ep-${t + 1}`, T = d(o, "pubDate"), E = T ? Date.parse(T) : NaN, re = Number.isNaN(E) ? 0 : E, D = a(d(o, "itunes:duration")), ie = r(f(o, "itunes:image", "href")) || te, ae = r(d(o, "link")), oe = n(d(o, "dc:creator") || _.author || "EnResumido");
		b.push({
			id: ne,
			editionNumber: y - t,
			title: v,
			summary: C,
			paragraphs: S.length > 0 ? S : [C || "Resumen en audio de EnResumido."],
			audioUrl: p,
			audioType: m,
			audioBytes: Number.isFinite(h) ? h : 0,
			imageUrl: ie,
			episodeUrl: ae,
			pubDate: T,
			pubTimestamp: re,
			durationSeconds: D,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(D),
			author: oe,
			category: w
		});
	}), {
		channel: _,
		episodes: b,
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
// src/utils/loyalty.ts
var m = 255, h = /^[\p{L}\p{N}._\- ]{3,24}$/u, ee = /^\d{4}$/, g = [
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
function te(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = g[0];
	for (let e of g) t >= e.min && (n = e);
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
function _(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function v(e) {
	let t = _(e);
	return h.test(t);
}
function y(e) {
	let t = _(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = _(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function b(e) {
	return `u.${y(e)}@enresumido.app`;
}
function x(e) {
	return typeof e == "string" && ee.test(e);
}
function S(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function C(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function w(e) {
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
function ne(e, t, n) {
	return `v1|L:${C(e)}|S:${C(t)}|D:${C(n)}`;
}
function T(e) {
	let t = S(e.listened), n = S(e.saved), r = S(e.downloaded), i = ne(t, n, r);
	for (; i.length > m;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = ne(t, n, r);
	}
	return i.slice(0, m);
}
function E(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = w(t.slice(2)) : t.startsWith("S:") ? r = w(t.slice(2)) : t.startsWith("D:") && (i = w(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function re(e, t) {
	return S([...e, ...t]);
}
// server/authCrypto.ts
var D = new TextEncoder(), ie = new TextDecoder(), ae = 1e5, oe = 4, se = 18, O = "enresumido_session", ce = `__Host-${O}`, k = 2592e3;
function A(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function j(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function le(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function ue(e, t) {
	let n = await crypto.subtle.importKey("raw", D.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: ae,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function de(e) {
	let t = new Uint8Array(oe);
	crypto.getRandomValues(t);
	let n = await ue(e, t);
	return `v1:${A(t)}:${A(n)}`;
}
async function et(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = j(n[1]), r = j(n[2]);
		return t.length !== oe || r.length !== se ? !1 : le(await ue(e, t), r);
	} catch {
		return !1;
	}
}
function tt(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function nt(e) {
	return crypto.subtle.importKey("raw", D.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function M(e, t) {
	let n = A(D.encode(JSON.stringify(e))), r = await nt(t), i = await crypto.subtle.sign("HMAC", r, D.encode(n));
	return `${n}.${A(new Uint8Array(i))}`;
}
async function N(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await nt(t);
		if (!le(j(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, D.encode(e))))) return null;
		let a = JSON.parse(ie.decode(j(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function rt(e, t) {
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
function P(e, t) {
	return e ? t ? rt(e, t) : rt(e, "__Host-enresumido_session") ?? rt(e, "enresumido_session") : null;
}
function F(e, t) {
	let n = [
		`${t ? ce : O}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${k}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function I(e) {
	let t = [`${O}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${ce}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var it = "https://api.loyverse.com/v1.0", at = 1e4, ot = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, L = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function st(e) {
	let t = e?.trim();
	if (!t) throw new L(503, "El token de Loyverse no está configurado en el servidor.");
	return t;
}
function R(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function ct(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new L(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !ot.test(n)) throw new L(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = R(e.id, 128), a = R(e.phone_number, 32), o = R(e.note, 255), s = R(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function z(e) {
	return e === 401 || e === 403 ? new L(502, "Error de autorización con el servicio de Loyverse.") : e === 429 ? new L(429, "Demasiadas solicitudes a Loyverse. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new L(400, "Loyverse rechazó los datos enviados.") : new L(502, "No se pudo completar la operación con Loyverse.");
}
async function lt(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(at)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new L(504, "Tiempo de espera agotado al contactar Loyverse.") : new L(502, "No se pudo conectar con el servicio de Loyverse.");
	}
}
async function ut(e, t, n = fetch) {
	let r = st(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !ot.test(i)) throw new L(400, "El correo electrónico no tiene un formato válido.");
	let a = await lt(n, `${it}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw z(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function dt(e, t, n = fetch) {
	let r = st(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new L(400, "Identificador de cliente inválido.");
	let a = await lt(n, `${it}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw z(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function B(e, t, n = fetch) {
	let r = st(e), i = ct(t), a = await lt(n, `${it}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw z(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new L(502, "Loyverse devolvió una respuesta incompleta.");
	return o;
}
// server/socialStore.ts
var en = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Libros"
]);
function V(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
function tn(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function nn(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function rn(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!en.has(n)) return { error: "Selecciona una categoría válida." };
	let r = typeof e.note == "string" ? e.note.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim() : "";
	return r.length > 160 ? { error: "La nota opcional no puede superar los 160 caracteres." } : {
		title: t,
		category: n,
		note: r
	};
}
function H() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function an(e) {
	return {
		async getSocialSummary(t) {
			let n = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_likes GROUP BY episode_id").all(), r = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_comments GROUP BY episode_id").all(), i = {};
			for (let e of n.results ?? []) e.episode_id && Number(e.cnt) > 0 && (i[e.episode_id] = Number(e.cnt));
			let a = {};
			for (let e of r.results ?? []) e.episode_id && Number(e.cnt) > 0 && (a[e.episode_id] = Number(e.cnt));
			let o = [];
			if (t) {
				let n = await e.prepare("SELECT episode_id FROM episode_likes WHERE user_id = ?").bind(t).all();
				for (let e of n.results ?? []) e.episode_id && o.push(e.episode_id);
			}
			return {
				likesByEpisode: i,
				commentsByEpisode: a,
				likedEpisodeIds: o
			};
		},
		async toggleEpisodeLike(t, n) {
			let r = await e.prepare("SELECT 1 AS found FROM episode_likes WHERE episode_id = ? AND user_id = ? LIMIT 1").bind(t, n).first(), i;
			r ? (await e.prepare("DELETE FROM episode_likes WHERE episode_id = ? AND user_id = ?").bind(t, n).run(), i = !1) : (await e.prepare("INSERT OR IGNORE INTO episode_likes (episode_id, user_id, created_at) VALUES (?, ?, ?)").bind(t, n, Date.now()).run(), i = !0);
			let a = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_likes WHERE episode_id = ?").bind(t).first();
			return {
				episodeId: t,
				liked: i,
				count: Number(a?.cnt ?? 0)
			};
		},
		async listEpisodeComments(t, n = 50) {
			let r = Math.max(1, Math.min(100, Math.floor(n)));
			return ((await e.prepare("SELECT id, episode_id, user_id, username, body, created_at FROM episode_comments WHERE episode_id = ? ORDER BY created_at DESC LIMIT ?").bind(t, r).all()).results ?? []).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				body: e.body,
				createdAt: Number(e.created_at)
			}));
		},
		async addEpisodeComment({ episodeId: t, userId: n, username: r, body: i }) {
			let a = H(), o = Date.now();
			await e.prepare("INSERT INTO episode_comments (id, episode_id, user_id, username, body, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(a, t, n, r, i, o).run();
			let s = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_comments WHERE episode_id = ?").bind(t).first();
			return {
				comment: {
					id: a,
					episodeId: t,
					userId: n,
					username: r,
					body: i,
					createdAt: o
				},
				totalCount: Number(s?.cnt ?? 1)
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
			let r = Math.max(1, Math.min(100, Math.floor(n))), i = await e.prepare("SELECT\n             r.id,\n             r.title,\n             r.category,\n             r.note,\n             r.user_id,\n             r.username,\n             r.created_at,\n             COUNT(v.user_id) AS vote_count\n           FROM topic_requests r\n           LEFT JOIN topic_votes v ON v.request_id = r.id\n           GROUP BY r.id\n           ORDER BY vote_count DESC, r.created_at DESC\n           LIMIT ?").bind(r).all(), a = /* @__PURE__ */ new Set();
			if (t) {
				let n = await e.prepare("SELECT request_id FROM topic_votes WHERE user_id = ?").bind(t).all();
				for (let e of n.results ?? []) e.request_id && a.add(e.request_id);
			}
			return (i.results ?? []).map((e) => ({
				id: e.id,
				title: e.title,
				category: en.has(e.category) ? e.category : "Libros",
				note: e.note || "",
				userId: e.user_id,
				username: e.username,
				createdAt: Number(e.created_at),
				voteCount: Number(e.vote_count ?? 0),
				votedByMe: a.has(e.id)
			}));
		},
		async createTopicRequest({ title: t, category: n, note: r, userId: i, username: a }) {
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = V(t);
			for (let e of o.results ?? []) if (V(e.title) === s) return { duplicate: !0 };
			let c = H(), l = Date.now();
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
					votedByMe: !0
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
		}
	};
}
// server/apiRouter.ts
var on = 6e4, sn = 1e4, cn = 8e3, ln = 2e4;
function un(e) {
	if (!e) return 360;
	let t = Number.parseInt(e, 10);
	return !Number.isFinite(t) || t <= 0 ? 360 : t <= 180 ? 160 : t <= 420 ? 360 : 560;
}
function dn(e) {
	if (!e) return "1";
	let t = e.trim();
	return /^[a-zA-Z0-9_-]{1,16}$/.test(t) ? t : "1";
}
function er(e, t) {
	return new Headers({
		"Content-Type": e,
		"Cache-Control": t,
		"X-Content-Type-Options": "nosniff",
		"Referrer-Policy": "strict-origin-when-cross-origin",
		"Cross-Origin-Resource-Policy": "same-origin"
	});
}
var tr = 8, nr = 6e5, rr = 20, ir = 6e4, U = 500, ar = 16384, W = null, or = 0, G = /* @__PURE__ */ new Map(), K = /* @__PURE__ */ new Map(), sr = function() {
	let e = /* @__PURE__ */ new Map(), t = [], n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	return {
		async getSocialSummary(n) {
			let r = {}, i = [];
			for (let [t, a] of e) a.size > 0 && (r[t] = a.size), n && a.has(n) && i.push(t);
			let a = {};
			for (let e of t) a[e.episodeId] = (a[e.episodeId] ?? 0) + 1;
			return {
				likesByEpisode: r,
				commentsByEpisode: a,
				likedEpisodeIds: i
			};
		},
		async toggleEpisodeLike(t, n) {
			let r = e.get(t), i;
			return r || (r = /* @__PURE__ */ new Set(), e.set(t, r)), r.has(n) ? (r.delete(n), i = !1) : (r.add(n), i = !0), {
				episodeId: t,
				liked: i,
				count: r.size
			};
		},
		async listEpisodeComments(e, n = 50) {
			return t.filter((t) => t.episodeId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(n))));
		},
		async addEpisodeComment({ episodeId: e, userId: n, username: r, body: i }) {
			let a = {
				id: H(),
				episodeId: e,
				userId: n,
				username: r,
				body: i,
				createdAt: Date.now()
			};
			return t.push(a), {
				comment: a,
				totalCount: t.filter((t) => t.episodeId === e).length
			};
		},
		async deleteEpisodeComment(e, n) {
			let r = t.findIndex((t) => t.id === e && t.userId === n);
			if (r === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [i] = t.splice(r, 1);
			return {
				deleted: !0,
				episodeId: i.episodeId
			};
		},
		async listTopicRequests(e, t = 60) {
			let i = [];
			for (let t of n.values()) {
				let n = r.get(t.id);
				i.push({
					...t,
					voteCount: n ? n.size : 0,
					votedByMe: !!(e && n?.has(e))
				});
			}
			return i.sort((e, t) => t.voteCount - e.voteCount || t.createdAt - e.createdAt), i.slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async createTopicRequest({ title: e, category: t, note: i, userId: a, username: o }) {
			let s = V(e);
			for (let e of n.values()) if (V(e.title) === s) return { duplicate: !0 };
			let c = H(), l = {
				id: c,
				title: e,
				category: t,
				note: i,
				userId: a,
				username: o,
				createdAt: Date.now()
			};
			return n.set(c, l), r.set(c, /* @__PURE__ */ new Set([a])), {
				duplicate: !1,
				request: {
					...l,
					voteCount: 1,
					votedByMe: !0
				}
			};
		},
		async toggleTopicVote(e, t) {
			if (!n.has(e)) return null;
			let i = r.get(e), a;
			return i || (i = /* @__PURE__ */ new Set(), r.set(e, i)), i.has(t) ? (i.delete(t), a = !1) : (i.add(t), a = !0), {
				requestId: e,
				voted: a,
				voteCount: i.size
			};
		},
		async deleteTopicRequest(e, t) {
			let i = n.get(e);
			return !i || i.userId !== t ? { deleted: !1 } : (n.delete(e), r.delete(e), { deleted: !0 });
		}
	};
}();
function cr(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function q(e, t = 200, n) {
	let r = cr({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function lr(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function ur(e, t, n, r) {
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
function dr(e) {
	if (!(G.size <= U)) {
		for (let [t, n] of G) n.resetAt <= e && G.delete(t);
		if (G.size > U) {
			let e = G.size - U, t = 0;
			for (let n of G.keys()) if (G.delete(n), (t += 1) >= e) break;
		}
	}
}
function ei(e) {
	let t = Date.now();
	dr(t);
	let n = G.get(e);
	return !n || n.resetAt <= t ? (G.set(e, {
		count: 1,
		resetAt: t + nr
	}), !0) : n.count >= tr ? !1 : (n.count += 1, !0);
}
function Y(e) {
	G.delete(e);
}
function X(e) {
	let t = Date.now();
	if (K.size > U) for (let [e, n] of K) n.resetAt <= t && K.delete(e);
	let n = K.get(e);
	return !n || n.resetAt <= t ? (K.set(e, {
		count: 1,
		resetAt: t + ir
	}), !0) : n.count >= rr ? !1 : (n.count += 1, !0);
}
async function Z(e, t) {
	let n = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!n) return null;
	let r = P(e.headers.get("cookie"));
	if (!r) return null;
	let i = await N(r, tt(n, t.SESSION_SECRET));
	return i ? {
		userId: i.cid,
		username: i.name
	} : null;
}
function Q(e) {
	let t = E(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: te(r),
		history: t
	};
}
function ti(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: S(t.listened),
		saved: S(t.saved),
		downloaded: S(t.downloaded)
	};
}
async function $(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > ar) return null;
		let n = await e.text();
		if (n.length > ar) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function ni(t = !1) {
	let n = Date.now();
	if (!t && W && n - or < on) return W;
	try {
		let r = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		t && (r["Cache-Control"] = "no-cache", r.Pragma = "no-cache");
		let i = await fetch(e, {
			headers: r,
			signal: AbortSignal.timeout(sn)
		});
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = p(await i.text(), e);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return W = a, or = n, a;
	} catch (e) {
		if (W) return W;
		throw e;
	}
}
async function ri(e, t) {
	let n = new URL(e.url), { pathname: r } = n, i = e.method.toUpperCase(), a = t.LOYVERSE_API_TOKEN?.trim() || "", o = lr(e, n);
	if (ur(e, n, r, i)) return q({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (r === "/api/health" && i === "GET") return q({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!a,
			socialDb: !!t.DB
		}
	});
	if (r === "/api/feed" && i === "GET") {
		let e = n.searchParams.get("refresh") === "1", t = globalThis.caches?.default, r = new Request(new URL("/api/feed?v=2", n.origin).toString(), { method: "GET" });
		if (!e && t) try {
			let e = await t.match(r);
			if (e) return e;
		} catch {}
		try {
			let n = await ni(e), i = q({
				...n,
				channel: {
					...n.channel,
					link: "",
					feedUrl: ""
				},
				episodes: n.episodes.map((e) => ({
					...e,
					episodeUrl: ""
				}))
			}, 200, { cacheControl: "public, max-age=30, s-maxage=60, stale-while-revalidate=60" });
			if (t) try {
				await t.put(r, i.clone());
			} catch {}
			return i;
		} catch {
			return q({ error: "No se pudo cargar el catálogo de EnResumido desde el feed RSS." }, 502);
		}
	}
	if (r === "/api/cover" && i === "GET") {
		let e = n.searchParams.get("id")?.trim() || "";
		if (!e || e.length > 120) return q({ error: "Falta el identificador del episodio." }, 400);
		let t = un(n.searchParams.get("w")), r = dn(n.searchParams.get("v")), i = globalThis.caches?.default, a = new Request(new URL(`/api/cover?id=${encodeURIComponent(e)}&w=${t}&v=${r}`, n.origin).toString(), { method: "GET" });
		if (i) try {
			let e = await i.match(a);
			if (e) return e;
		} catch {}
		try {
			let n = (await ni(!1)).episodes.find((t) => t.id === e);
			if (!n || !n.imageUrl || !n.imageUrl.startsWith("https://")) return q({ error: "Portada no encontrada." }, 404);
			let r = `https://wsrv.nl/?url=${encodeURIComponent(n.imageUrl)}&w=${t}&h=${t}&fit=cover&output=webp&q=80`;
			try {
				let e = await fetch(r, {
					headers: {
						Accept: "image/webp,*/*",
						"User-Agent": "EnResumidoWebApp/1.0"
					},
					signal: AbortSignal.timeout(cn)
				}), t = (e.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
				if (e.ok && e.body && t.startsWith("image/")) {
					let n = new Response(e.body, {
						status: 200,
						headers: er(t, "public, max-age=2592000, s-maxage=2592000, immutable")
					});
					if (i) try {
						await i.put(a, n.clone());
					} catch {}
					return n;
				}
			} catch {}
			let o = await fetch(n.imageUrl, {
				headers: {
					Accept: "image/*,*/*",
					"User-Agent": "EnResumidoWebApp/1.0"
				},
				signal: AbortSignal.timeout(cn)
			}), s = (o.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			return o.ok && o.body && s.startsWith("image/") ? new Response(o.body, {
				status: 200,
				headers: er(s, "public, max-age=300")
			}) : q({ error: "No se pudo cargar la portada." }, 502);
		} catch {
			return q({ error: "No se pudo cargar la portada." }, 502);
		}
	}
	if (r === "/api/stream" && i === "GET") {
		if (a) {
			let n = tt(a, t.SESSION_SECRET), r = P(e.headers.get("cookie"));
			if (!(r && await N(r, n))) return q({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let r = n.searchParams.get("id")?.trim();
		if (!r) return q({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await ni(!1)).episodes.find((e) => e.id === r);
			if (!e) return q({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(ln)
			});
			if (!t.ok || !t.body) return q({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let n = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (n && !n.startsWith("audio/") && n !== "application/octet-stream") return q({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = cr({
				"Content-Type": n || e.audioType || "audio/mp4",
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
	if (r === "/api/auth/logout" && i === "POST") return q({ ok: !0 }, 200, {
		setCookies: I(o),
		clearSiteData: !0
	});
	if (r.startsWith("/api/social/")) {
		let a = function(e) {
			return e.DB ? an(e.DB) : sr;
		}(t), o = J(e);
		if (r === "/api/social/summary" && i === "GET") {
			let n = await Z(e, t);
			return q(await a.getSocialSummary(n?.userId ?? null));
		}
		if (r === "/api/social/likes" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return q({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!X(`like:${n.userId}:${o}`)) return q({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = tn((await $(e))?.episodeId);
			return r ? q(await a.toggleEpisodeLike(r, n.userId)) : q({ error: "Episodio inválido." }, 400);
		}
		if (r === "/api/social/comments" && i === "GET") {
			let e = tn(n.searchParams.get("episodeId"));
			return e ? q({ comments: await a.listEpisodeComments(e, 50) }) : q({ error: "Episodio inválido." }, 400);
		}
		if (r === "/api/social/comments" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return q({ error: "Inicia sesión para comentar." }, 401);
			if (!X(`comment:${n.userId}:${o}`)) return q({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let r = await $(e), i = tn(r?.episodeId), s = nn(r?.body);
			return i ? s ? q(await a.addEpisodeComment({
				episodeId: i,
				userId: n.userId,
				username: n.username,
				body: s
			}), 201) : q({ error: "Escribe entre 2 y 280 caracteres." }, 400) : q({ error: "Episodio inválido." }, 400);
		}
		if (r === "/api/social/comments" && i === "DELETE") {
			let r = await Z(e, t);
			if (!r) return q({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let i = n.searchParams.get("id")?.trim();
			if (!i) return q({ error: "Falta el ID del comentario." }, 400);
			let o = await a.deleteEpisodeComment(i, r.userId);
			return o.deleted ? q(o) : q({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (r === "/api/social/requests" && i === "GET") {
			let n = await Z(e, t);
			return q({ requests: await a.listTopicRequests(n?.userId ?? null, 60) });
		}
		if (r === "/api/social/requests" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return q({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!X(`request:${n.userId}:${o}`)) return q({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let r = await $(e);
			if (!r) return q({ error: "Solicitud inválida." }, 400);
			let i = rn(r);
			if ("error" in i) return q({ error: i.error }, 400);
			let s = await a.createTopicRequest({
				...i,
				userId: n.userId,
				username: n.username
			});
			return s.duplicate ? q({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409) : q({ request: s.request }, 201);
		}
		if (r === "/api/social/requests/vote" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return q({ error: "Inicia sesión para votar." }, 401);
			if (!X(`vote:${n.userId}:${o}`)) return q({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let r = await $(e), i = typeof r?.requestId == "string" ? r.requestId.trim() : "";
			if (!i) return q({ error: "Pedido inválido." }, 400);
			let s = await a.toggleTopicVote(i, n.userId);
			return s ? q(s) : q({ error: "El pedido ya no existe." }, 404);
		}
		if (r === "/api/social/requests" && i === "DELETE") {
			let r = await Z(e, t);
			if (!r) return q({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let i = n.searchParams.get("id")?.trim();
			if (!i) return q({ error: "Falta el ID del pedido." }, 400);
			let o = await a.deleteTopicRequest(i, r.userId);
			return o.deleted ? q(o) : q({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return q({ error: "Ruta social no encontrada." }, 404);
	}
	if (!a) return r.startsWith("/api/auth/") || r.startsWith("/api/account/") ? q({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : q({ error: "Ruta API no encontrada." }, 404);
	let s = tt(a, t.SESSION_SECRET);
	try {
		if (r === "/api/auth/continue" && i === "POST") {
			let t = await $(e);
			if (!t) return q({ error: "Solicitud inválida." }, 400);
			let n = _(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!v(n)) return q({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!x(r)) return q({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = y(n), c = `cont:${J(e)}:${i}`;
			if (!ei(c)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = b(n), u = await ut(a, l);
			if (u) {
				if (!await et(r, u.customer_code)) return q({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${n.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				Y(c);
				let e = await M({
					cid: u.id,
					u: i,
					name: u.name,
					exp: Date.now() + k * 1e3
				}, s);
				return q({
					user: Q(u),
					created: !1
				}, 200, { setCookie: F(e, o) });
			}
			let d = ti(t.initialHistory), f = await B(a, {
				name: n,
				email: l,
				customer_code: await de(r),
				note: T(d),
				total_points: d.listened.length
			});
			Y(c);
			let p = await M({
				cid: f.id,
				u: i,
				name: f.name,
				exp: Date.now() + k * 1e3
			}, s);
			return q({
				user: Q(f),
				created: !0
			}, 201, { setCookie: F(p, o) });
		}
		if (r === "/api/auth/register" && i === "POST") {
			let t = await $(e);
			if (!t) return q({ error: "Solicitud inválida." }, 400);
			let n = _(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!v(n)) return q({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!x(r)) return q({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = y(n), c = `reg:${J(e)}:${i}`;
			if (!ei(c)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = b(n);
			if (await ut(a, l)) return q({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let u = ti(t.initialHistory), d = await B(a, {
				name: n,
				email: l,
				customer_code: await de(r),
				note: T(u),
				total_points: u.listened.length
			});
			Y(c);
			let f = await M({
				cid: d.id,
				u: i,
				name: d.name,
				exp: Date.now() + k * 1e3
			}, s);
			return q({ user: Q(d) }, 201, { setCookie: F(f, o) });
		}
		if (r === "/api/auth/login" && i === "POST") {
			let t = await $(e);
			if (!t) return q({ error: "Solicitud inválida." }, 400);
			let n = _(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!v(n) || !x(r)) return q({ error: "Usuario o clave incorrectos." }, 401);
			let i = y(n), c = `login:${J(e)}:${i}`;
			if (!ei(c)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = await ut(a, b(n)), u = l ? await et(r, l.customer_code) : !1;
			if (!l || !u) return q({ error: "Usuario o clave incorrectos." }, 401);
			Y(c);
			let d = await M({
				cid: l.id,
				u: i,
				name: l.name,
				exp: Date.now() + k * 1e3
			}, s);
			return q({ user: Q(l) }, 200, { setCookie: F(d, o) });
		}
		if (r === "/api/account/me" && i === "GET") {
			let t = P(e.headers.get("cookie"));
			if (!t) return q({
				authenticated: !1,
				user: null
			});
			let n = await N(t, s);
			if (!n) return q({
				authenticated: !1,
				user: null
			}, 200, { setCookies: I(o) });
			let r = await dt(a, n.cid);
			return r ? q({
				authenticated: !0,
				user: Q(r)
			}) : q({
				authenticated: !1,
				user: null
			}, 200, { setCookies: I(o) });
		}
		if (r === "/api/account/sync" && i === "POST") {
			let t = P(e.headers.get("cookie")), n = t ? await N(t, s) : null;
			if (!n) return q({ error: "Sesión no válida o expirada." }, 401);
			let r = await $(e);
			if (!r) return q({ error: "Solicitud inválida." }, 400);
			let i = await dt(a, n.cid);
			if (!i) return q({ error: "La cuenta ya no existe." }, 401, { setCookies: I(o) });
			let c = E(i.note), l = Array.isArray(r.listened) ? re(c.listened, S(r.listened)) : c.listened, u = Array.isArray(r.downloaded) ? re(c.downloaded, S(r.downloaded)) : c.downloaded, d = Array.isArray(r.saved) ? S(r.saved) : c.saved, f = +(r.incrementPoints === 1), p = typeof i.total_points == "number" && Number.isFinite(i.total_points) ? Math.max(0, Math.round(i.total_points)) : c.listened.length, m = Math.max(p + f, l.length), h = T({
				listened: l,
				saved: d,
				downloaded: u
			});
			return q({ user: Q(await B(a, {
				id: i.id,
				name: i.name,
				email: i.email || b(i.name),
				customer_code: i.customer_code,
				note: h,
				total_points: m
			})) });
		}
		return q({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof L ? q({ error: e.message }, e.status) : q({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var ii = { async fetch(e, t) {
	return new URL(e.url).pathname.startsWith("/api/") ? ri(e, t) : t.ASSETS.fetch(e);
} };
export { ii as default };
