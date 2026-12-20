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
		let m = f(o, "enclosure", "type") || "audio/mp4", h = Number.parseInt(f(o, "enclosure", "length") || "0", 10), ee = i(d(o, "description") || d(o, "itunes:summary")), { category: g, cleanTitle: v } = c(s), { category: x, cleanParagraphs: S } = l(ee), C = S.join(" "), w = g ?? x ?? u(v, C), T = n(d(o, "guid")) || `ep-${t + 1}`, E = d(o, "pubDate"), D = E ? Date.parse(E) : NaN, O = Number.isNaN(D) ? 0 : D, k = a(d(o, "itunes:duration")), ne = r(f(o, "itunes:image", "href")) || te, re = r(d(o, "link")), A = n(d(o, "dc:creator") || _.author || "EnResumido");
		b.push({
			id: T,
			editionNumber: y - t,
			title: v,
			summary: C,
			paragraphs: S.length > 0 ? S : [C || "Resumen en audio de EnResumido."],
			audioUrl: p,
			audioType: m,
			audioBytes: Number.isFinite(h) ? h : 0,
			imageUrl: ne,
			episodeUrl: re,
			pubDate: E,
			pubTimestamp: O,
			durationSeconds: k,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(k),
			author: A,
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
function T(e, t, n) {
	return `v1|L:${C(e)}|S:${C(t)}|D:${C(n)}`;
}
function E(e) {
	let t = S(e.listened), n = S(e.saved), r = S(e.downloaded), i = T(t, n, r);
	for (; i.length > m;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = T(t, n, r);
	}
	return i.slice(0, m);
}
function D(e) {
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
function O(e, t) {
	return S([...e, ...t]);
}
// server/authCrypto.ts
var k = new TextEncoder(), ne = new TextDecoder(), re = 1e5, A = 4, ie = 18, j = "enresumido_session", ae = `__Host-${j}`, M = 2592e3;
function N(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function P(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function oe(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function se(e, t) {
	let n = await crypto.subtle.importKey("raw", k.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: re,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function ce(e) {
	let t = new Uint8Array(A);
	crypto.getRandomValues(t);
	let n = await se(e, t);
	return `v1:${N(t)}:${N(n)}`;
}
async function le(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = P(n[1]), r = P(n[2]);
		return t.length !== A || r.length !== ie ? !1 : oe(await se(e, t), r);
	} catch {
		return !1;
	}
}
function ue(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function de(e) {
	return crypto.subtle.importKey("raw", k.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function F(e, t) {
	let n = N(k.encode(JSON.stringify(e))), r = await de(t), i = await crypto.subtle.sign("HMAC", r, k.encode(n));
	return `${n}.${N(new Uint8Array(i))}`;
}
async function I(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await de(t);
		if (!oe(P(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, k.encode(e))))) return null;
		let a = JSON.parse(ne.decode(P(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function L(e, t) {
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
function R(e, t) {
	return e ? t ? L(e, t) : L(e, "__Host-enresumido_session") ?? L(e, "enresumido_session") : null;
}
function z(e, t) {
	let n = [
		`${t ? ae : j}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${M}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function B(e) {
	let t = [`${j}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${ae}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var V = "https://api.loyverse.com/v1.0", et = 1e4, tt = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, H = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function U(e) {
	let t = e?.trim();
	if (!t) throw new H(503, "El token de Loyverse no está configurado en el servidor.");
	return t;
}
function W(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function nt(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new H(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !tt.test(n)) throw new H(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = W(e.id, 128), a = W(e.phone_number, 32), o = W(e.note, 255), s = W(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function G(e) {
	return e === 401 || e === 403 ? new H(502, "Error de autorización con el servicio de Loyverse.") : e === 429 ? new H(429, "Demasiadas solicitudes a Loyverse. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new H(400, "Loyverse rechazó los datos enviados.") : new H(502, "No se pudo completar la operación con Loyverse.");
}
async function K(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(et)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new H(504, "Tiempo de espera agotado al contactar Loyverse.") : new H(502, "No se pudo conectar con el servicio de Loyverse.");
	}
}
async function q(e, t, n = fetch) {
	let r = U(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !tt.test(i)) throw new H(400, "El correo electrónico no tiene un formato válido.");
	let a = await K(n, `${V}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw G(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function rt(e, t, n = fetch) {
	let r = U(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new H(400, "Identificador de cliente inválido.");
	let a = await K(n, `${V}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw G(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function it(e, t, n = fetch) {
	let r = U(e), i = nt(t), a = await K(n, `${V}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw G(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new H(502, "Loyverse devolvió una respuesta incompleta.");
	return o;
}
// server/apiRouter.ts
var at = 6e4, ot = 1e4, st = 2e4, ct = 8, lt = 6e5, ut = 500, dt = 16384, J = null, en = 0, Y = /* @__PURE__ */ new Map();
function tn(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function X(e, t = 200, n) {
	let r = tn({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function nn(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function rn(e, t, n, r) {
	if (!(r === "POST" || n.startsWith("/api/account/") || n === "/api/stream")) return !1;
	let i = e.headers.get("sec-fetch-site")?.trim().toLowerCase(), a = e.headers.get("sec-fetch-mode")?.trim().toLowerCase();
	if (n === "/api/stream") return !!(a === "navigate" || i && i !== "same-origin");
	if (i && i !== "same-origin" && i !== "none") return !0;
	if (r === "POST") {
		let n = e.headers.get("origin")?.trim();
		if (n && n !== t.origin) return !0;
	}
	return !1;
}
function an(e) {
	let t = e.headers.get("cf-connecting-ip");
	if (t) return t.trim();
	let n = e.headers.get("x-forwarded-for");
	return n ? n.split(",")[0].trim() : "local";
}
function on(e) {
	if (!(Y.size <= ut)) {
		for (let [t, n] of Y) n.resetAt <= e && Y.delete(t);
		if (Y.size > ut) {
			let e = Y.size - ut, t = 0;
			for (let n of Y.keys()) if (Y.delete(n), (t += 1) >= e) break;
		}
	}
}
function sn(e) {
	let t = Date.now();
	on(t);
	let n = Y.get(e);
	return !n || n.resetAt <= t ? (Y.set(e, {
		count: 1,
		resetAt: t + lt
	}), !0) : n.count >= ct ? !1 : (n.count += 1, !0);
}
function Z(e) {
	Y.delete(e);
}
function Q(e) {
	let t = D(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: te(r),
		history: t
	};
}
function cn(e) {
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
		if (t && Number.parseInt(t, 10) > dt) return null;
		let n = await e.text();
		if (n.length > dt) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function ln(t = !1) {
	let n = Date.now();
	if (!t && J && n - en < at) return J;
	try {
		let r = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		t && (r["Cache-Control"] = "no-cache", r.Pragma = "no-cache");
		let i = await fetch(e, {
			headers: r,
			signal: AbortSignal.timeout(ot)
		});
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = p(await i.text(), e);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return J = a, en = n, a;
	} catch (e) {
		if (J) return J;
		throw e;
	}
}
async function un(e, t) {
	let n = new URL(e.url), { pathname: r } = n, i = e.method.toUpperCase(), a = t.LOYVERSE_API_TOKEN?.trim() || "", o = nn(e, n);
	if (rn(e, n, r, i)) return X({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (r === "/api/health" && i === "GET") return X({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!a
		}
	});
	if (r === "/api/feed" && i === "GET") {
		let e = n.searchParams.get("refresh") === "1", t = globalThis.caches?.default, r = new Request(new URL("/api/feed", n.origin).toString(), { method: "GET" });
		if (!e && t) try {
			let e = await t.match(r);
			if (e) return e;
		} catch {}
		try {
			let n = await ln(e), i = X({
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
			return X({ error: "No se pudo cargar el catálogo de EnResumido desde el feed RSS." }, 502);
		}
	}
	if (r === "/api/stream" && i === "GET") {
		if (a) {
			let n = ue(a, t.SESSION_SECRET), r = R(e.headers.get("cookie"));
			if (!(r && await I(r, n))) return X({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let r = n.searchParams.get("id")?.trim();
		if (!r) return X({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await ln(!1)).episodes.find((e) => e.id === r);
			if (!e) return X({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(st)
			});
			if (!t.ok || !t.body) return X({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let n = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (n && !n.startsWith("audio/") && n !== "application/octet-stream") return X({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = tn({
				"Content-Type": n || e.audioType || "audio/mp4",
				"Content-Disposition": "inline",
				"Cache-Control": "private, no-store"
			}), a = t.headers.get("content-length");
			return a && i.set("Content-Length", a), new Response(t.body, {
				status: 200,
				headers: i
			});
		} catch {
			return X({ error: "Error al preparar el audio para escucha offline." }, 502);
		}
	}
	if (r === "/api/auth/logout" && i === "POST") return X({ ok: !0 }, 200, {
		setCookies: B(o),
		clearSiteData: !0
	});
	if (!a) return r.startsWith("/api/auth/") || r.startsWith("/api/account/") ? X({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : X({ error: "Ruta API no encontrada." }, 404);
	let s = ue(a, t.SESSION_SECRET);
	try {
		if (r === "/api/auth/continue" && i === "POST") {
			let t = await $(e);
			if (!t) return X({ error: "Solicitud inválida." }, 400);
			let n = _(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!v(n)) return X({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!x(r)) return X({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = y(n), c = `cont:${an(e)}:${i}`;
			if (!sn(c)) return X({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = b(n), u = await q(a, l);
			if (u) {
				if (!await le(r, u.customer_code)) return X({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${n.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				Z(c);
				let e = await F({
					cid: u.id,
					u: i,
					name: u.name,
					exp: Date.now() + M * 1e3
				}, s);
				return X({
					user: Q(u),
					created: !1
				}, 200, { setCookie: z(e, o) });
			}
			let d = cn(t.initialHistory), f = await it(a, {
				name: n,
				email: l,
				customer_code: await ce(r),
				note: E(d),
				total_points: d.listened.length
			});
			Z(c);
			let p = await F({
				cid: f.id,
				u: i,
				name: f.name,
				exp: Date.now() + M * 1e3
			}, s);
			return X({
				user: Q(f),
				created: !0
			}, 201, { setCookie: z(p, o) });
		}
		if (r === "/api/auth/register" && i === "POST") {
			let t = await $(e);
			if (!t) return X({ error: "Solicitud inválida." }, 400);
			let n = _(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!v(n)) return X({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!x(r)) return X({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = y(n), c = `reg:${an(e)}:${i}`;
			if (!sn(c)) return X({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = b(n);
			if (await q(a, l)) return X({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let u = cn(t.initialHistory), d = await it(a, {
				name: n,
				email: l,
				customer_code: await ce(r),
				note: E(u),
				total_points: u.listened.length
			});
			Z(c);
			let f = await F({
				cid: d.id,
				u: i,
				name: d.name,
				exp: Date.now() + M * 1e3
			}, s);
			return X({ user: Q(d) }, 201, { setCookie: z(f, o) });
		}
		if (r === "/api/auth/login" && i === "POST") {
			let t = await $(e);
			if (!t) return X({ error: "Solicitud inválida." }, 400);
			let n = _(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!v(n) || !x(r)) return X({ error: "Usuario o clave incorrectos." }, 401);
			let i = y(n), c = `login:${an(e)}:${i}`;
			if (!sn(c)) return X({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = await q(a, b(n)), u = l ? await le(r, l.customer_code) : !1;
			if (!l || !u) return X({ error: "Usuario o clave incorrectos." }, 401);
			Z(c);
			let d = await F({
				cid: l.id,
				u: i,
				name: l.name,
				exp: Date.now() + M * 1e3
			}, s);
			return X({ user: Q(l) }, 200, { setCookie: z(d, o) });
		}
		if (r === "/api/account/me" && i === "GET") {
			let t = R(e.headers.get("cookie"));
			if (!t) return X({
				authenticated: !1,
				user: null
			});
			let n = await I(t, s);
			if (!n) return X({
				authenticated: !1,
				user: null
			}, 200, { setCookies: B(o) });
			let r = await rt(a, n.cid);
			return r ? X({
				authenticated: !0,
				user: Q(r)
			}) : X({
				authenticated: !1,
				user: null
			}, 200, { setCookies: B(o) });
		}
		if (r === "/api/account/sync" && i === "POST") {
			let t = R(e.headers.get("cookie")), n = t ? await I(t, s) : null;
			if (!n) return X({ error: "Sesión no válida o expirada." }, 401);
			let r = await $(e);
			if (!r) return X({ error: "Solicitud inválida." }, 400);
			let i = await rt(a, n.cid);
			if (!i) return X({ error: "La cuenta ya no existe." }, 401, { setCookies: B(o) });
			let c = D(i.note), l = Array.isArray(r.listened) ? O(c.listened, S(r.listened)) : c.listened, u = Array.isArray(r.downloaded) ? O(c.downloaded, S(r.downloaded)) : c.downloaded, d = Array.isArray(r.saved) ? S(r.saved) : c.saved, f = +(r.incrementPoints === 1), p = typeof i.total_points == "number" && Number.isFinite(i.total_points) ? Math.max(0, Math.round(i.total_points)) : c.listened.length, m = Math.max(p + f, l.length), h = E({
				listened: l,
				saved: d,
				downloaded: u
			});
			return X({ user: Q(await it(a, {
				id: i.id,
				name: i.name,
				email: i.email || b(i.name),
				customer_code: i.customer_code,
				note: h,
				total_points: m
			})) });
		}
		return X({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof H ? X({ error: e.message }, e.status) : X({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var dn = { async fetch(e, t) {
	return new URL(e.url).pathname.startsWith("/api/") ? un(e, t) : t.ASSETS.fetch(e);
} };
export { dn as default };
