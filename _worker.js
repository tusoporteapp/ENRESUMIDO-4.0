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
	let s = t.match(/<channel>([\s\S]*?)<\/channel>/i), p = s ? s[1] : t, m = p.search(/<item[\s>]/i), h = m >= 0 ? p.slice(0, m) : p, g = n(d(h, "title") || "EnResumido"), _ = i(d(h, "description") || d(h, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", v = r(f(h, "itunes:image", "href")) || r(d(h, "url")), y = {
		title: g,
		description: _,
		author: n(d(h, "itunes:author") || d(h, "author") || "EnResumido"),
		language: d(h, "language") || "es",
		link: r(d(h, "link")),
		imageUrl: v,
		feedUrl: o,
		lastUpdated: d(h, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, b = [...p.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], x = b.length, S = [];
	return b.forEach((e, t) => {
		let o = e[1], s = n(d(o, "title")), p = r(f(o, "enclosure", "url"));
		if (!s || !p) return;
		let m = f(o, "enclosure", "type") || "audio/mp4", h = Number.parseInt(f(o, "enclosure", "length") || "0", 10), g = i(d(o, "description") || d(o, "itunes:summary")), { category: _, cleanTitle: b } = c(s), { category: C, cleanParagraphs: w } = l(g), T = w.join(" "), E = _ ?? C ?? u(b, T), D = n(d(o, "guid")) || `ep-${t + 1}`, O = d(o, "pubDate"), ee = O ? Date.parse(O) : NaN, te = Number.isNaN(ee) ? 0 : ee, k = a(d(o, "itunes:duration")), ne = r(f(o, "itunes:image", "href")) || v, re = r(d(o, "link")), ie = n(d(o, "dc:creator") || y.author || "EnResumido");
		S.push({
			id: D,
			editionNumber: x - t,
			title: b,
			summary: T,
			paragraphs: w.length > 0 ? w : [T || "Resumen en audio de EnResumido."],
			audioUrl: p,
			audioType: m,
			audioBytes: Number.isFinite(h) ? h : 0,
			imageUrl: ne,
			episodeUrl: re,
			pubDate: O,
			pubTimestamp: te,
			durationSeconds: k,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(k),
			author: ie,
			category: E
		});
	}), {
		channel: y,
		episodes: S,
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
// src/utils/loyalty.ts
var m = 255, h = /^[\p{L}\p{N}._\- ]{3,24}$/u, g = /^\d{4}$/, _ = [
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
function v(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = _[0];
	for (let e of _) t >= e.min && (n = e);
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
function y(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function b(e) {
	let t = y(e);
	return h.test(t);
}
function x(e) {
	let t = y(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = y(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function S(e) {
	return `u.${x(e)}@enresumido.app`;
}
function C(e) {
	return typeof e == "string" && g.test(e);
}
function w(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function T(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function E(e) {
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
function D(e, t, n) {
	return `v1|L:${T(e)}|S:${T(t)}|D:${T(n)}`;
}
function O(e) {
	let t = w(e.listened), n = w(e.saved), r = w(e.downloaded), i = D(t, n, r);
	for (; i.length > m;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = D(t, n, r);
	}
	return i.slice(0, m);
}
function ee(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = E(t.slice(2)) : t.startsWith("S:") ? r = E(t.slice(2)) : t.startsWith("D:") && (i = E(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function te(e, t) {
	return w([...e, ...t]);
}
// server/authCrypto.ts
var k = new TextEncoder(), ne = new TextDecoder(), re = 1e5, ie = 4, ae = 18, oe = "enresumido_session", se = `__Host-${oe}`, A = 2592e3;
function ce(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function le(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function ue(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function de(e, t) {
	let n = await crypto.subtle.importKey("raw", k.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: re,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function et(e) {
	let t = new Uint8Array(ie);
	crypto.getRandomValues(t);
	let n = await de(e, t);
	return `v1:${ce(t)}:${ce(n)}`;
}
async function tt(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = le(n[1]), r = le(n[2]);
		return t.length !== ie || r.length !== ae ? !1 : ue(await de(e, t), r);
	} catch {
		return !1;
	}
}
function nt(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function rt(e) {
	return crypto.subtle.importKey("raw", k.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function it(e, t) {
	let n = ce(k.encode(JSON.stringify(e))), r = await rt(t), i = await crypto.subtle.sign("HMAC", r, k.encode(n));
	return `${n}.${ce(new Uint8Array(i))}`;
}
async function at(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await rt(t);
		if (!ue(le(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, k.encode(e))))) return null;
		let a = JSON.parse(ne.decode(le(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function ot(e, t) {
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
function st(e, t) {
	return e ? t ? ot(e, t) : ot(e, "__Host-enresumido_session") ?? ot(e, "enresumido_session") : null;
}
function ct(e, t) {
	let n = [
		`${t ? se : oe}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${A}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function lt(e) {
	let t = [`${oe}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${se}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var ut = "https://api.loyverse.com/v1.0", dt = 1e4, en = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, j = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function tn(e) {
	let t = e?.trim();
	if (!t) throw new j(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function nn(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function rn(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new j(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !en.test(n)) throw new j(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = nn(e.id, 128), a = nn(e.phone_number, 32), o = nn(e.note, 255), s = nn(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function an(e) {
	return e === 401 || e === 403 ? new j(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new j(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new j(400, "Los datos enviados no son válidos.") : new j(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function on(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(dt)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new j(504, "Tiempo de espera agotado al conectar con el servidor.") : new j(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function sn(e, t, n = fetch) {
	let r = tn(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !en.test(i)) throw new j(400, "El correo electrónico no tiene un formato válido.");
	let a = await on(n, `${ut}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw an(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function cn(e, t, n = fetch) {
	let r = tn(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new j(400, "Identificador de cliente inválido.");
	let a = await on(n, `${ut}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw an(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function ln(e, t, n = fetch) {
	let r = tn(e), i = rn(t), a = await on(n, `${ut}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw an(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new j(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
// src/utils/pixelAvatar.ts
function un(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function dn(e) {
	return typeof e == "string" && /^[A-Za-z0-9_-]{3,48}$/.test(e.trim());
}
function er(e) {
	return `px_${un((e || "oyente").trim()).toString(36).padStart(7, "0")}`;
}
// server/socialStore.ts
var tr = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Libros"
]);
function M(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var nr = 3, rr = 4.2, ir = 80, ar = 8192, N = 9e4;
function or(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 8 || t.length > 80 ? null : /^[A-Za-z0-9_-]+$/.test(t) ? t : null;
}
function sr(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return dn(t) ? t : null;
}
function cr(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + nr * rr) / (n + nr) * 100) / 100
	};
}
function P(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function F(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 140) : "";
}
function lr(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > ar) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function ur(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function dr(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length < 2 || t.length > 180 ? null : t;
}
function ei(e) {
	if (typeof e != "number" || !Number.isFinite(e)) return null;
	let t = Math.floor(e);
	return t < 0 || t > 86400 ? null : t;
}
function ti(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) typeof n == "string" && tr.has(n) && !t.includes(n) && t.push(n);
	return t;
}
function ni(e) {
	if (!e) return [];
	try {
		return ti(JSON.parse(e));
	} catch {
		return [];
	}
}
function ri(e, t) {
	let n = M(e).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(), r = M(t).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
	if (r.length < 4 || n.length < 4) return !1;
	if (n.includes(r) || r.length >= 6 && r.includes(n)) return !0;
	let i = r.split(" ").filter((e) => e.length >= 4);
	if (i.length === 0) return !1;
	let a = new Set(n.split(" ")), o = 0;
	for (let e of i) a.has(e) && (o += 1);
	return i.length >= 2 && o === i.length;
}
function ii(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!tr.has(n)) return { error: "Selecciona una categoría válida." };
	let r = typeof e.note == "string" ? e.note.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim() : "";
	return r.length > 160 ? { error: "La nota opcional no puede superar los 160 caracteres." } : {
		title: t,
		category: n,
		note: r
	};
}
function I() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function ai(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(I(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${ir})`).run();
		} catch {}
	}
	return {
		async getSocialSummary(t) {
			let n = Date.now() - N, [r, i, a, o, s, c, l, u, d] = await Promise.all([
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_likes GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_comments GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_recommendations GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings GROUP BY episode_id").all(),
				t ? e.prepare("SELECT episode_id FROM episode_likes WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id FROM episode_recommendations WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id, rating FROM episode_ratings WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, avatar_seed FROM community_profiles LIMIT 500").all().catch(() => ({ results: [] }))
			]), f = {};
			for (let e of r.results ?? []) e.episode_id && Number(e.cnt) > 0 && (f[e.episode_id] = Number(e.cnt));
			let p = {};
			for (let e of i.results ?? []) e.episode_id && Number(e.cnt) > 0 && (p[e.episode_id] = Number(e.cnt));
			let m = {};
			for (let e of a.results ?? []) e.episode_id && Number(e.cnt) > 0 && (m[e.episode_id] = Number(e.cnt));
			let h = {};
			for (let e of o.results ?? []) {
				let t = Number(e.cnt ?? 0);
				e.episode_id && t > 0 && (h[e.episode_id] = cr(Number(e.total ?? 0), t));
			}
			let g = [];
			for (let e of s.results ?? []) e.episode_id && g.push(e.episode_id);
			let _ = [];
			for (let e of c.results ?? []) e.episode_id && _.push(e.episode_id);
			let v = {};
			for (let e of l.results ?? []) e.episode_id && Number(e.rating) >= 1 && Number(e.rating) <= 5 && (v[e.episode_id] = Number(e.rating));
			let y = {};
			for (let e of u.results ?? []) e.episode_id && Number(e.cnt) > 0 && (y[e.episode_id] = Number(e.cnt));
			let b = {};
			for (let e of d.results ?? []) e.user_id && e.avatar_seed && (b[e.user_id] = e.avatar_seed);
			return {
				likesByEpisode: f,
				commentsByEpisode: p,
				recommendationsByEpisode: m,
				ratingsByEpisode: h,
				likedEpisodeIds: g,
				recommendedEpisodeIds: _,
				myRatingsByEpisode: v,
				liveListenersByEpisode: y,
				avatarByUserId: b,
				registeredCount: (d.results ?? []).length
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
				stats: cr(Number(c?.total ?? a), Number(c?.cnt ?? 1))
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
			let u = I(), d = Date.now();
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
				category: tr.has(e.category) ? e.category : "Libros",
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
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = M(t);
			for (let e of o.results ?? []) if (M(e.title) === s) return { duplicate: !0 };
			let c = I(), l = Date.now();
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
				categories: ni(n.categories_json),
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
				categories: ni(e.categories_json),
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
				categories: ni(e.categories_json),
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
			let o = I(), s = Date.now();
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
				category: tr.has(e.category) ? e.category : "Libros"
			}));
		},
		async markTopicRequestFulfilled(t, n) {
			await e.prepare("UPDATE topic_requests SET fulfilled_episode_id = ? WHERE id = ?").bind(n, t).run();
		},
		async listTopicRequestVoterIds(t) {
			return ((await e.prepare("SELECT user_id FROM topic_votes WHERE request_id = ? LIMIT 100").bind(t).all()).results ?? []).map((e) => e.user_id).filter(Boolean);
		},
		async setLiveListener({ sessionKey: t, episodeId: n, active: r, nowMs: i }) {
			let a = i ?? Date.now(), o = a - N;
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
			let n = (t ?? Date.now()) - N;
			try {
				let t = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all(), r = {};
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (r[e.episode_id] = Number(e.cnt));
				return r;
			} catch {
				return {};
			}
		},
		async upsertCommunityProfile({ userId: t, username: n, avatarSeed: r, currentEpisodeId: i, currentEpisodeTitle: a, markActive: o = !0, nowMs: s }) {
			let c = s ?? Date.now(), l = r && dn(r) ? r.trim() : er(t || n), u = n.trim().slice(0, 40) || "Oyente", d = i !== void 0, f = d ? i : null, p = d && a ? a.slice(0, 140) : null;
			try {
				d ? await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at)\n               VALUES (?, ?, ?, ?, ?, ?, ?)\n               ON CONFLICT(user_id) DO UPDATE SET\n                 username = excluded.username,\n                 current_episode_id = excluded.current_episode_id,\n                 current_episode_title = excluded.current_episode_title,\n                 last_active_at = excluded.last_active_at").bind(t, u, l, f, p, c, c).run() : await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, last_active_at, created_at)\n               VALUES (?, ?, ?, ?, ?)\n               ON CONFLICT(user_id) DO UPDATE SET\n                 username = excluded.username,\n                 last_active_at = CASE WHEN ? = 1 THEN excluded.last_active_at ELSE community_profiles.last_active_at END").bind(t, u, l, c, c, +!!o).run();
				let n = await e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first();
				if (n) return {
					userId: n.user_id,
					username: n.username,
					avatarSeed: n.avatar_seed,
					currentEpisodeId: n.current_episode_id,
					currentEpisodeTitle: n.current_episode_title,
					lastActiveAt: Number(n.last_active_at),
					createdAt: Number(n.created_at)
				};
			} catch {}
			return {
				userId: t,
				username: u,
				avatarSeed: l,
				currentEpisodeId: f,
				currentEpisodeTitle: p,
				lastActiveAt: c,
				createdAt: c
			};
		},
		async updateUserAvatar(t, n, r) {
			let i = Date.now(), a = n.trim().slice(0, 40) || "Oyente";
			return await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, last_active_at, created_at)\n           VALUES (?, ?, ?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET\n             username = excluded.username,\n             avatar_seed = excluded.avatar_seed,\n             last_active_at = excluded.last_active_at").bind(t, a, r, i, i).run(), r;
		},
		async listCommunityListeners(t = 50, n) {
			let r = n ?? Date.now(), i = Math.max(1, Math.min(200, Math.floor(t))), a = r - N;
			try {
				let [t, n] = await Promise.all([e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first(), e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at\n               FROM community_profiles\n               ORDER BY last_active_at DESC\n               LIMIT ?").bind(i).all()]), r = (n.results ?? []).map((e) => {
					let t = Number(e.last_active_at);
					return {
						userId: e.user_id,
						username: e.username,
						avatarSeed: e.avatar_seed || er(e.user_id),
						currentEpisodeId: e.current_episode_id,
						currentEpisodeTitle: e.current_episode_title,
						isListeningNow: !!(e.current_episode_id && t >= a),
						lastActiveAt: t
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
				return t?.trim() ? r = await e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t.trim()).first() : n?.trim() && (r = await e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at FROM community_profiles WHERE LOWER(username) = ? LIMIT 1").bind(n.trim().toLowerCase()).first()), r ? {
					userId: r.user_id,
					username: r.username,
					avatarSeed: r.avatar_seed,
					currentEpisodeId: r.current_episode_id,
					currentEpisodeTitle: r.current_episode_title,
					lastActiveAt: Number(r.last_active_at),
					createdAt: Number(r.created_at)
				} : null;
			} catch {
				return null;
			}
		}
	};
}
// server/webPush.ts
var oi = 1e4, si = 43200, ci = 2048, L = new TextEncoder();
function li(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function ui(e) {
	let t = e.trim();
	if (!t || /[^A-Za-z0-9\-_=]/.test(t)) throw Error("Invalid base64url string");
	let n = t.replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = atob(r), a = new Uint8Array(i.length);
	for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
	return a;
}
function di(...e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function R(e) {
	let t = new Uint8Array(e.byteLength);
	return t.set(e), t.buffer;
}
function ea(e) {
	let t = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!t) return !1;
	let n = t.slice(1).map((e) => Number.parseInt(e, 10));
	if (n.some((e) => e < 0 || e > 255)) return !0;
	let [r, i] = n;
	return r === 0 || r === 10 || r === 127 || r === 169 && i === 254 || r === 172 && i >= 16 && i <= 31 || r === 192 && i === 168 || r === 100 && i >= 64 && i <= 127;
}
function z(e) {
	if (typeof e != "string") return !1;
	let t = e.trim(), n;
	if (!t || t.length > ci) return !1;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	if (n.protocol !== "https:" || n.username || n.password || n.port && n.port !== "443") return !1;
	let r = n.hostname.toLowerCase();
	return !(!r || !r.includes(".") || r.startsWith("[") || r.includes(":") || r === "localhost" || r.endsWith(".localhost") || r.endsWith(".local") || r.endsWith(".internal") || ea(r));
}
function ta(e, t) {
	if (typeof e != "string" || typeof t != "string") return !1;
	try {
		let n = ui(e), r = ui(t);
		return n.length === 65 && n[0] === 4 && r.length === 16;
	} catch {
		return !1;
	}
}
async function na(e) {
	let t = ui(e.publicKey);
	if (t.length !== 65 || t[0] !== 4) throw Error("Invalid VAPID public key length");
	let n = li(t.slice(1, 33)), r = li(t.slice(33, 65));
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
async function ra(e, t, n = Math.floor(Date.now() / 1e3)) {
	let r = new URL(e).origin, i = `${li(L.encode(JSON.stringify({
		typ: "JWT",
		alg: "ES256"
	})))}.${li(L.encode(JSON.stringify({
		aud: r,
		exp: n + si,
		sub: t.subject
	})))}`, a = await na(t);
	return `vapid t=${i}.${li(new Uint8Array(await crypto.subtle.sign({
		name: "ECDSA",
		hash: "SHA-256"
	}, a, R(L.encode(i)))))}, k=${t.publicKey.trim()}`;
}
async function ia(e, t, n, r) {
	let i = await crypto.subtle.importKey("raw", R(t), "HKDF", !1, ["deriveBits"]), a = await crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: R(e),
		info: R(n)
	}, i, r * 8);
	return new Uint8Array(a);
}
async function aa(e, t, n) {
	let r = ui(t), i = ui(n);
	if (r.length !== 65 || r[0] !== 4) throw Error("Invalid subscriber p256dh key");
	if (i.length !== 16) throw Error("Invalid subscriber auth secret");
	let a = await crypto.subtle.importKey("raw", R(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !1, []), o = await crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveBits"]), s = new Uint8Array(await crypto.subtle.exportKey("raw", o.publicKey)), c = await ia(i, new Uint8Array(await crypto.subtle.deriveBits({
		name: "ECDH",
		public: a
	}, o.privateKey, 256)), di(L.encode("WebPush: info\0"), r, s), 32), l = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), u = L.encode("Content-Encoding: aes128gcm\0"), d = L.encode("Content-Encoding: nonce\0"), f = await ia(l, c, u, 16), p = await ia(l, c, d, 12), m = await crypto.subtle.importKey("raw", R(f), "AES-GCM", !1, ["encrypt"]), h = di(L.encode(e), new Uint8Array([2])), g = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: R(p),
		tagLength: 128
	}, m, R(h))), _ = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(_.buffer).setUint32(0, 4096, !1), di(l, _, new Uint8Array([s.length]), s, g);
}
async function oa(e, t, n) {
	if (!z(e.endpoint) || !ta(e.p256dh, e.auth)) return {
		ok: !1,
		status: 400,
		gone: !0
	};
	let r = await aa(JSON.stringify(t), e.p256dh, e.auth), i = await ra(e.endpoint, n), a = new AbortController(), o = setTimeout(() => a.abort(), oi);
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
			body: R(r),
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
var sa = 3e4, ca = 15, la = 5, ua = 6e5, da = 1e4, eo = 2e4, to = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", no = "entry.385648377", ro = 15, io = 3e5, ao = 12e3, oo = 8, so = 6e5, co = 20, lo = 6e4, B = 500, uo = 16384, V = null, es = 0, H = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Map(), ts = function() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = /* @__PURE__ */ new Map(), a = [], o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = [], u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = null;
	function p(e) {
		let t = e - N, n = {};
		for (let [e, r] of u) r.updatedAt < t ? u.delete(e) : n[r.episodeId] = (n[r.episodeId] ?? 0) + 1;
		return n;
	}
	function m(e) {
		r.unshift({
			...e,
			id: I(),
			createdAt: Date.now()
		}), r.length > ir && (r.length = ir);
	}
	return {
		async getSocialSummary(r) {
			let i = {}, o = [];
			for (let [t, n] of e) n.size > 0 && (i[t] = n.size), r && n.has(r) && o.push(t);
			let s = {}, c = [];
			for (let [e, n] of t) n.size > 0 && (s[e] = n.size), r && n.has(r) && c.push(e);
			let l = {}, u = {};
			for (let [e, t] of n) {
				if (t.size === 0) continue;
				let n = 0;
				for (let [i, a] of t) n += a, r && i === r && (u[e] = a);
				l[e] = cr(n, t.size);
			}
			let f = {};
			for (let e of a) f[e.episodeId] = (f[e.episodeId] ?? 0) + 1;
			let m = {};
			for (let [e, t] of d) m[e] = t.avatarSeed;
			return {
				likesByEpisode: i,
				commentsByEpisode: f,
				recommendationsByEpisode: s,
				ratingsByEpisode: l,
				likedEpisodeIds: o,
				recommendedEpisodeIds: c,
				myRatingsByEpisode: u,
				liveListenersByEpisode: p(Date.now()),
				avatarByUserId: m,
				registeredCount: d.size
			};
		},
		async toggleEpisodeLike(t, n, r, i) {
			let a = e.get(t), o;
			return a || (a = /* @__PURE__ */ new Set(), e.set(t, a)), a.has(n) ? (a.delete(n), o = !1) : (a.add(n), o = !0, r && m({
				eventType: "like",
				episodeId: t,
				episodeTitle: i ?? "",
				username: r,
				rating: null
			})), {
				episodeId: t,
				liked: o,
				count: a.size
			};
		},
		async toggleEpisodeRecommendation(e, n, r, i) {
			let a = t.get(e), o;
			return a || (a = /* @__PURE__ */ new Set(), t.set(e, a)), a.has(n) ? (a.delete(n), o = !1) : (a.add(n), o = !0, m({
				eventType: "recommend",
				episodeId: e,
				episodeTitle: i,
				username: r,
				rating: null
			})), {
				episodeId: e,
				recommended: o,
				count: a.size
			};
		},
		async rateEpisode(e, t, r, i, a) {
			let o = n.get(e);
			o || (o = /* @__PURE__ */ new Map(), n.set(e, o)), o.set(t, i);
			let s = 0;
			for (let e of o.values()) s += e;
			return i >= 4 && m({
				eventType: "rating",
				episodeId: e,
				episodeTitle: a,
				username: r,
				rating: i
			}), {
				episodeId: e,
				rating: i,
				stats: cr(s, o.size)
			};
		},
		async listRecentActivity(e = 20) {
			return r.slice(0, Math.max(1, Math.min(40, Math.floor(e))));
		},
		async getUserTasteProfile(e) {
			return i.get(e) ?? null;
		},
		async saveUserTasteProfile(e, t) {
			i.set(e, t);
		},
		async listEpisodeComments(e, t = 50) {
			return a.filter((t) => t.episodeId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addEpisodeComment({ episodeId: e, userId: t, username: n, body: r, episodeTitle: i, parentId: o = null }) {
			let s = null, c = null;
			if (o) {
				let t = a.find((t) => t.id === o && t.episodeId === e);
				t && (s = t.parentId || t.id, c = t.userId);
			}
			let l = {
				id: I(),
				episodeId: e,
				userId: t,
				username: n,
				body: r,
				parentId: s,
				createdAt: Date.now()
			};
			return a.push(l), m({
				eventType: "comment",
				episodeId: e,
				episodeTitle: i ?? "",
				username: n,
				rating: null
			}), {
				comment: l,
				totalCount: a.filter((t) => t.episodeId === e).length,
				parentAuthorId: c
			};
		},
		async deleteEpisodeComment(e, t) {
			let n = a.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = a.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async listTopicRequests(e, t = 60) {
			let n = [];
			for (let t of o.values()) {
				let r = s.get(t.id);
				n.push({
					...t,
					voteCount: r ? r.size : 0,
					votedByMe: !!(e && r?.has(e))
				});
			}
			return n.sort((e, t) => t.voteCount - e.voteCount || t.createdAt - e.createdAt), n.slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async createTopicRequest({ title: e, category: t, note: n, userId: r, username: i }) {
			let a = M(e);
			for (let e of o.values()) if (M(e.title) === a) return { duplicate: !0 };
			let c = I(), l = {
				id: c,
				title: e,
				category: t,
				note: n,
				userId: r,
				username: i,
				createdAt: Date.now(),
				fulfilledEpisodeId: null
			};
			return o.set(c, l), s.set(c, /* @__PURE__ */ new Set([r])), {
				duplicate: !1,
				request: {
					...l,
					voteCount: 1,
					votedByMe: !0,
					fulfilledEpisodeId: null
				}
			};
		},
		async toggleTopicVote(e, t) {
			if (!o.has(e)) return null;
			let n = s.get(e), r;
			return n || (n = /* @__PURE__ */ new Set(), s.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				requestId: e,
				voted: r,
				voteCount: n.size
			};
		},
		async deleteTopicRequest(e, t) {
			let n = o.get(e);
			return !n || n.userId !== t ? { deleted: !1 } : (o.delete(e), s.delete(e), { deleted: !0 });
		},
		async upsertPushSubscription({ endpoint: e, p256dh: t, auth: n, userId: r, username: i }) {
			let a = Date.now(), o = c.get(e);
			c.set(e, {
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
			return { deleted: c.delete(e) };
		},
		async getPushSubscriptionByEndpoint(e) {
			return c.get(e) ?? null;
		},
		async listPushSubscriptions(e = 500) {
			return Array.from(c.values()).sort((e, t) => t.updatedAt - e.updatedAt).slice(0, Math.max(1, Math.min(2e3, Math.floor(e))));
		},
		async listPushSubscriptionsByUserIds(e) {
			let t = new Set(e.filter(Boolean));
			return t.size === 0 ? [] : Array.from(c.values()).filter((e) => e.userId && t.has(e.userId));
		},
		async getTopicRequestById(e) {
			let t = o.get(e);
			if (!t) return null;
			let n = s.get(t.id);
			return {
				...t,
				voteCount: n ? n.size : 0,
				votedByMe: !1
			};
		},
		async listRecentEpisodeCommenterIds(e, t, n = 5) {
			let r = /* @__PURE__ */ new Set(), i = [];
			for (let o = a.length - 1; o >= 0 && i.length < n; --o) {
				let n = a[o];
				n.episodeId !== e || n.userId === t || r.has(n.userId) || (r.add(n.userId), i.push(n.userId));
			}
			return i;
		},
		async getKnownPushEpisodeIds() {
			return f ? [...f] : null;
		},
		async setKnownPushEpisodeIds(e) {
			f = Array.from(new Set(e)).slice(0, 500);
		},
		async updatePushPreferences(e, { categories: t, socialEnabled: n }) {
			let r = c.get(e);
			return r ? (r.categories = [...t], r.socialEnabled = n, r.updatedAt = Date.now(), !0) : !1;
		},
		async listPublicEpisodeNotes(e, t = 50) {
			return l.filter((t) => t.episodeId === e).sort((e, t) => e.timestampSeconds - t.timestampSeconds || t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addPublicEpisodeNote({ episodeId: e, userId: t, username: n, timestampSeconds: r, body: i }) {
			let a = {
				id: I(),
				episodeId: e,
				userId: t,
				username: n,
				timestampSeconds: r,
				body: i,
				createdAt: Date.now()
			};
			return l.push(a), a;
		},
		async deletePublicEpisodeNote(e, t) {
			let n = l.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = l.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async getPublicUserStats({ userId: n, username: r }) {
			let i = n?.trim() || null, s = r?.trim() || "";
			if (!i && s) {
				let e = s.toLowerCase(), t = a.find((t) => t.username.toLowerCase() === e), n = Array.from(o.values()).find((t) => t.username.toLowerCase() === e), r = l.find((t) => t.username.toLowerCase() === e), c = t ?? n ?? r;
				c && (i = c.userId, s = c.username);
			}
			if (!i && !s) return null;
			if (!i) return {
				userId: null,
				username: s,
				recommendedEpisodeIds: [],
				commentsCount: 0,
				likesCount: 0,
				requestsCount: 0,
				notesCount: 0
			};
			s ||= a.find((e) => e.userId === i)?.username || "Oyente";
			let c = [];
			for (let [e, n] of t) n.has(i) && c.push(e);
			let u = 0;
			for (let t of e.values()) t.has(i) && (u += 1);
			return {
				userId: i,
				username: s,
				recommendedEpisodeIds: c,
				commentsCount: a.filter((e) => e.userId === i).length,
				likesCount: u,
				requestsCount: Array.from(o.values()).filter((e) => e.userId === i).length,
				notesCount: l.filter((e) => e.userId === i).length
			};
		},
		async listOpenTopicRequests() {
			return Array.from(o.values()).filter((e) => !e.fulfilledEpisodeId).map((e) => ({
				id: e.id,
				title: e.title,
				category: e.category
			}));
		},
		async markTopicRequestFulfilled(e, t) {
			let n = o.get(e);
			n && (n.fulfilledEpisodeId = t);
		},
		async listTopicRequestVoterIds(e) {
			return Array.from(s.get(e) ?? []);
		},
		async setLiveListener({ sessionKey: e, episodeId: t, active: n, nowMs: r }) {
			let i = r ?? Date.now();
			n && t ? u.set(e, {
				episodeId: t,
				updatedAt: i
			}) : u.delete(e);
			let a = p(i);
			return t ? {
				episodeId: t,
				liveCount: a[t] ?? 0
			} : {
				episodeId: null,
				liveCount: 0
			};
		},
		async getLiveListenersByEpisode(e) {
			return p(e ?? Date.now());
		},
		async upsertCommunityProfile({ userId: e, username: t, avatarSeed: n, currentEpisodeId: r, currentEpisodeTitle: i, markActive: a = !0, nowMs: o }) {
			let s = o ?? Date.now(), c = d.get(e), l = c?.avatarSeed ?? (n && dn(n) ? n.trim() : er(e || t)), u = {
				userId: e,
				username: t.trim().slice(0, 40) || "Oyente",
				avatarSeed: l,
				currentEpisodeId: r === void 0 ? c?.currentEpisodeId ?? null : r,
				currentEpisodeTitle: r === void 0 ? c?.currentEpisodeTitle ?? null : i ? i.slice(0, 140) : null,
				lastActiveAt: a ? s : c?.lastActiveAt ?? s,
				createdAt: c?.createdAt ?? s
			};
			return d.set(e, u), u;
		},
		async updateUserAvatar(e, t, n) {
			let r = Date.now(), i = d.get(e);
			return d.set(e, {
				userId: e,
				username: t.trim().slice(0, 40) || i?.username || "Oyente",
				avatarSeed: n,
				currentEpisodeId: i?.currentEpisodeId ?? null,
				currentEpisodeTitle: i?.currentEpisodeTitle ?? null,
				lastActiveAt: r,
				createdAt: i?.createdAt ?? r
			}), n;
		},
		async listCommunityListeners(e = 50, t) {
			let n = (t ?? Date.now()) - N, r = Array.from(d.values()).map((e) => ({
				userId: e.userId,
				username: e.username,
				avatarSeed: e.avatarSeed,
				currentEpisodeId: e.currentEpisodeId,
				currentEpisodeTitle: e.currentEpisodeTitle,
				isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= n),
				lastActiveAt: e.lastActiveAt
			})).sort((e, t) => Number(t.isListeningNow) - Number(e.isListeningNow) || t.lastActiveAt - e.lastActiveAt).slice(0, Math.max(1, Math.min(200, Math.floor(e))));
			return {
				totalRegistered: d.size,
				listeners: r
			};
		},
		async getCommunityProfile({ userId: e, username: t }) {
			if (e?.trim()) return d.get(e.trim()) ?? null;
			if (t?.trim()) {
				let e = t.trim().toLowerCase();
				for (let t of d.values()) if (t.username.toLowerCase() === e) return t;
			}
			return null;
		}
	};
}();
function ns(e, t) {
	let n = Date.now();
	if (G.size > B) for (let [e, t] of G) t.resetAt <= n && G.delete(e);
	let r = G.get(e);
	return !r || r.resetAt <= n ? (G.set(e, {
		count: 1,
		resetAt: n + ua
	}), !0) : r.count >= t ? !1 : (r.count += 1, !0);
}
function K(e) {
	let t = e.VAPID_PUBLIC_KEY?.trim() || "", n = e.VAPID_PRIVATE_KEY?.trim() || "";
	return !t || !n ? null : {
		publicKey: t,
		privateKey: n,
		subject: e.VAPID_SUBJECT?.trim() || "mailto:hola@enresumido.com"
	};
}
async function rs(e, t) {
	let n = K(e);
	if (!n) return {
		checked: !1,
		added: 0,
		sent: 0,
		removed: 0
	};
	let r = q(e), i = t ?? await rc(!0), a = i.episodes.map((e) => e.id);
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
			let i = t[0], a = await oa(e, {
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
		for (let n of c) for (let i of t) if (ri(n.title, i.title)) {
			await r.markTopicRequestFulfilled(i.id, n.id);
			let t = await r.listTopicRequestVoterIds(i.id);
			t.length > 0 && await is(e, t, {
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
async function is(e, t, n) {
	let r = K(e);
	if (!r || t.length === 0) return;
	let i = q(e), a = (await i.listPushSubscriptionsByUserIds(t)).filter((e) => e.socialEnabled !== !1);
	a.length !== 0 && await Promise.all(a.map(async (e) => {
		(await oa(e, n, r)).gone && await i.deletePushSubscription(e.endpoint);
	}));
}
function as(e) {
	return e.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/cfk_[A-Za-z0-9_-]{12,}/g, "[REDACTED_CF_KEY]").replace(/(__Host-)?enresumido_session=[^;\s"']+/gi, "$1enresumido_session=[REDACTED]").replace(/("pin"\s*:\s*)"[^"]*"/gi, "$1\"[REDACTED]\"").replace(/\b(pin=)[^&\s]+/gi, "$1[REDACTED]");
}
function os(e) {
	let t = Date.now();
	if (W.size > B) for (let [e, n] of W) n.resetAt <= t && W.delete(e);
	let n = W.get(e);
	return !n || n.resetAt <= t ? (W.set(e, {
		count: 1,
		resetAt: t + io
	}), !0) : n.count >= ro ? !1 : (n.count += 1, !0);
}
function ss(e, t) {
	let n = (e, t = 2e3) => typeof e == "string" ? as(e).trim().slice(0, t) : "", r = t.cf ?? {}, i = String(r.country ?? t.headers.get("cf-ipcountry") ?? "desconocido"), a = String(r.city ?? "desconocida"), o = String(r.region ?? ""), s = String(r.colo ?? "desconocido"), c = String(r.asOrganization ?? "desconocida"), l = r.asn ? `AS${String(r.asn)}` : "", u = t.headers.get("cf-ray") ?? "n/a", d = n(e.type, 60) || "unknown", f = n(e.message, 2e3), p = n(e.stack, 3500), m = n(e.username, 60) || "Invitado", h = n(e.url, 500) || "n/a", g = n(e.clientTime, 80) || "n/a", _ = n(e.timezone, 80) || "n/a", v = n(e.userAgent ?? t.headers.get("user-agent"), 400) || "n/a", y = n(e.viewport, 60) || "n/a", b = typeof e.dpr == "number" ? String(e.dpr) : "n/a", x = e.pwaStandalone === !0 ? "Sí (App instalada)" : "No (Navegador)", S = e.online === !1 ? "Offline" : "Online", C = n(e.swState, 160) || "n/a", w = e.connection && typeof e.connection == "object" ? as(JSON.stringify(e.connection)).slice(0, 300) : "n/a", T = e.extra && typeof e.extra == "object" ? as(JSON.stringify(e.extra, null, 2)).slice(0, 1800) : "", E = Array.isArray(e.breadcrumbs) ? e.breadcrumbs.slice(-20).map((e) => as(String(e)).slice(0, 220)).join("\n") : "", D = [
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
	return p && D.push("", "[STACK TRACE]", p), T && D.push("", "[DETALLE TÉCNICO EXTRA]", T), E && D.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", E), D.join("\n").slice(0, ao);
}
function q(e) {
	return e.DB ? ai(e.DB) : ts;
}
function cs(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function J(e, t = 200, n) {
	let r = cs({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function ls(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function us(e, t, n, r) {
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
function Y(e) {
	let t = e.headers.get("cf-connecting-ip");
	if (t) return t.trim();
	let n = e.headers.get("x-forwarded-for");
	return n ? n.split(",")[0].trim() : "local";
}
function ds(e) {
	if (!(H.size <= B)) {
		for (let [t, n] of H) n.resetAt <= e && H.delete(t);
		if (H.size > B) {
			let e = H.size - B, t = 0;
			for (let n of H.keys()) if (H.delete(n), (t += 1) >= e) break;
		}
	}
}
function ec(e) {
	let t = Date.now();
	ds(t);
	let n = H.get(e);
	return !n || n.resetAt <= t ? (H.set(e, {
		count: 1,
		resetAt: t + so
	}), !0) : n.count >= oo ? !1 : (n.count += 1, !0);
}
function tc(e) {
	H.delete(e);
}
function X(e) {
	let t = Date.now();
	if (U.size > B) for (let [e, n] of U) n.resetAt <= t && U.delete(e);
	let n = U.get(e);
	return !n || n.resetAt <= t ? (U.set(e, {
		count: 1,
		resetAt: t + lo
	}), !0) : n.count >= co ? !1 : (n.count += 1, !0);
}
async function Z(e, t) {
	let n = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!n) return null;
	let r = st(e.headers.get("cookie"));
	if (!r) return null;
	let i = await at(r, nt(n, t.SESSION_SECRET));
	return i ? {
		userId: i.cid,
		username: i.name
	} : null;
}
function Q(e) {
	let t = ee(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: v(r),
		history: t
	};
}
function nc(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: w(t.listened),
		saved: w(t.saved),
		downloaded: w(t.downloaded)
	};
}
async function $(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > uo) return null;
		let n = await e.text();
		if (n.length > uo) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function rc(t = !1) {
	let n = Date.now();
	if (!t && V && n - es < sa) return V;
	try {
		let r = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		t && (r["Cache-Control"] = "no-cache", r.Pragma = "no-cache");
		let i = await fetch(e, {
			headers: r,
			signal: AbortSignal.timeout(da)
		});
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = p(await i.text(), e);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return V = a, es = n, a;
	} catch (e) {
		if (V) return V;
		throw e;
	}
}
async function ic(e, t, n) {
	let r = new URL(e.url), { pathname: i } = r, a = e.method.toUpperCase(), o = t.LOYVERSE_API_TOKEN?.trim() || "", s = ls(e, r);
	if (us(e, r, i, a)) return J({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (i === "/api/health" && a === "GET") return J({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!o,
			socialDb: !!t.DB,
			pushConfigured: !!K(t)
		}
	});
	if (i === "/api/push/public-key" && a === "GET") {
		let e = K(t);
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
		if (!ns(`sub:${Y(e)}`, ca)) return J({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		if (!K(t)) return J({ error: "Notificaciones push no configuradas." }, 503);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "", i = n?.keys && typeof n.keys == "object" ? n.keys : null, a = typeof i?.p256dh == "string" ? i.p256dh.trim() : "", o = typeof i?.auth == "string" ? i.auth.trim() : "";
		if (!z(r) || !ta(a, o)) return J({ error: "Suscripción de notificaciones inválida." }, 400);
		let s = await Z(e, t);
		return await q(t).upsertPushSubscription({
			endpoint: r,
			p256dh: a,
			auth: o,
			userId: s?.userId ?? null,
			username: s?.username ?? null
		}), J({
			ok: !0,
			subscribed: !0
		});
	}
	if (i === "/api/push/unsubscribe" && a === "POST") {
		if (!ns(`unsub:${Y(e)}`, ca)) return J({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		return z(r) ? (await q(t).deletePushSubscription(r), J({
			ok: !0,
			subscribed: !1
		})) : J({ error: "Dirección de suscripción inválida." }, 400);
	}
	if (i === "/api/push/preferences" && a === "GET") {
		let e = r.searchParams.get("endpoint")?.trim() || "";
		if (!z(e)) return J({ error: "Dirección inválida." }, 400);
		let n = await q(t).getPushSubscriptionByEndpoint(e);
		return J(n ? {
			categories: n.categories ?? [],
			socialEnabled: n.socialEnabled !== !1
		} : {
			categories: [],
			socialEnabled: !0
		});
	}
	if (i === "/api/push/preferences" && a === "POST") {
		if (!ns(`prefs:${Y(e)}`, ca)) return J({ error: "Demasiados cambios seguidos. Espera un momento." }, 429);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		if (!z(r)) return J({ error: "Dirección de suscripción inválida." }, 400);
		let i = ti(n?.categories), a = n?.socialEnabled !== !1;
		return await q(t).updatePushPreferences(r, {
			categories: i,
			socialEnabled: a
		}) ? J({
			ok: !0,
			categories: i,
			socialEnabled: a
		}) : J({ error: "Dispositivo no suscrito." }, 404);
	}
	if (i === "/api/push/test" && a === "POST") {
		if (!ns(`test:${Y(e)}`, la)) return J({ error: "Espera unos minutos antes de enviar otra prueba." }, 429);
		let n = K(t);
		if (!n) return J({ error: "Notificaciones push no configuradas." }, 503);
		let r = await $(e), i = typeof r?.endpoint == "string" ? r.endpoint.trim() : "";
		if (!z(i)) return J({ error: "Dirección de suscripción inválida." }, 400);
		let a = q(t), o = await a.getPushSubscriptionByEndpoint(i);
		if (!o) return J({ error: "Este dispositivo aún no está suscrito." }, 404);
		let s = await oa(o, {
			title: "Notificaciones activas en EnResumido",
			body: "Te avisaremos apenas se publique un nuevo audio, aunque la app esté cerrada.",
			url: "/",
			tag: "er-test-push"
		}, n);
		return s.gone ? (await a.deletePushSubscription(i), J({
			ok: !1,
			gone: !0,
			error: "Tu suscripción expiró. Vuelve a activarla."
		}, 410)) : J({
			ok: s.ok,
			status: s.status
		}, s.ok ? 200 : 502);
	}
	if (i === "/api/telemetry/bug" && a === "POST") {
		if (!os(`bug:${Y(e)}`)) return J({ error: "Límite de reportes alcanzado." }, 429);
		let n = await $(e);
		if (!n) return J({ error: "Reporte inválido." }, 400);
		let r = typeof n.type == "string" ? n.type.trim() : "", i = typeof n.message == "string" ? n.message.trim() : "";
		if (!r || r.length > 60 || !i || i.length > 2e3) return J({ error: "Faltan campos obligatorios del reporte." }, 400);
		let a = ss(n, e), o = !1;
		if (t.DISABLE_BUG_FORWARDING) o = !0;
		else try {
			let e = new URLSearchParams();
			e.set(no, a), o = (await fetch(to, {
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
		return J({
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
			let r = await rc(e);
			e && t.DB && K(t) && n?.waitUntil && n.waitUntil(rs(t, r).catch(() => void 0));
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
					"Cache-Control": "public, max-age=15, s-maxage=30, stale-while-revalidate=120",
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
			return J({ error: "No se pudo cargar el catálogo de EnResumido. Inténtalo de nuevo." }, 502);
		}
	}
	if (i === "/api/stream" && a === "GET") {
		if (o) {
			let n = nt(o, t.SESSION_SECRET), r = st(e.headers.get("cookie"));
			if (!(r && await at(r, n))) return J({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let n = r.searchParams.get("id")?.trim();
		if (!n) return J({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await rc(!1)).episodes.find((e) => e.id === n);
			if (!e) return J({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(eo)
			});
			if (!t.ok || !t.body) return J({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let r = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return J({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = cs({
				"Content-Type": r || e.audioType || "audio/mp4",
				"Content-Disposition": "inline",
				"Cache-Control": "private, no-store"
			}), a = t.headers.get("content-length");
			return a && i.set("Content-Length", a), new Response(t.body, {
				status: 200,
				headers: i
			});
		} catch {
			return J({ error: "Error al preparar el audio para escucha offline." }, 502);
		}
	}
	if (i === "/api/auth/logout" && a === "POST") return J({ ok: !0 }, 200, {
		setCookies: lt(s),
		clearSiteData: !0
	});
	if (i.startsWith("/api/social/")) {
		let s = q(t), c = Y(e);
		if (i === "/api/social/summary" && a === "GET") {
			let n = await Z(e, t);
			return J(await s.getSocialSummary(n?.userId ?? null));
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
			let n = await $(e), r = or(n?.sessionKey);
			if (!r) return J({ error: "Sesión de escucha inválida." }, 400);
			if (!X(`listen:${r.slice(0, 24)}:${c}`)) return J({ error: "Demasiadas actualizaciones de escucha." }, 429);
			let i = n?.active === !0, a = n?.episodeId, o = a == null || a === "" ? null : P(a);
			if (i && !o) return J({ error: "Episodio inválido." }, 400);
			let l = await s.setLiveListener({
				sessionKey: r,
				episodeId: o,
				active: i
			});
			if (i && o) {
				let r = await Z(e, t);
				if (r) {
					let e = F(n?.episodeTitle) || null;
					await s.upsertCommunityProfile({
						userId: r.userId,
						username: r.username,
						currentEpisodeId: o,
						currentEpisodeTitle: e,
						markActive: !0
					}).catch(() => void 0);
				}
			}
			return J({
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
					"Cache-Control": "public, max-age=15, s-maxage=15",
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
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para cambiar tu foto de perfil." }, 401);
			if (!X(`avatar:${n.userId}:${c}`)) return J({ error: "Espera unos segundos antes de volver a cambiar tu avatar." }, 429);
			let r = sr((await $(e))?.avatarSeed);
			return r ? J({
				ok: !0,
				avatarSeed: await s.updateUserAvatar(n.userId, n.username, r)
			}) : J({ error: "Semilla de avatar inválida." }, 400);
		}
		if (i === "/api/social/likes" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!X(`like:${n.userId}:${c}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = P(r?.episodeId);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			let a = F(r?.episodeTitle);
			return J(await s.toggleEpisodeLike(i, n.userId, n.username, a));
		}
		if (i === "/api/social/recommendations" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!X(`rec:${n.userId}:${c}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = P(r?.episodeId);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			let a = F(r?.episodeTitle);
			return J(await s.toggleEpisodeRecommendation(i, n.userId, n.username, a));
		}
		if (i === "/api/social/ratings" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!X(`rate:${n.userId}:${c}`)) return J({ error: "Espera un momento antes de volver a valorar." }, 429);
			let r = await $(e), i = P(r?.episodeId), a = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(r?.rating);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			if (a === null) return J({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let o = F(r?.episodeTitle);
			return J(await s.rateEpisode(i, n.userId, n.username, a, o));
		}
		if (i === "/api/social/activity" && a === "GET") {
			let e = globalThis.caches?.default, t = new Request(new URL("/api/social/activity?v=1", r.origin).toString(), { method: "GET" });
			if (e) try {
				let n = await e.match(t);
				if (n) return n;
			} catch {}
			let n = await s.listRecentActivity(20), i = JSON.stringify({
				events: n,
				serverTime: Date.now()
			}), a = new Response(i, {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=15, s-maxage=15",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (e) try {
				await e.put(t, a.clone());
			} catch {}
			return a;
		}
		if (i === "/api/social/comments" && a === "GET") {
			let e = P(r.searchParams.get("episodeId"));
			return e ? J({ comments: await s.listEpisodeComments(e, 50) }) : J({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/comments" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para comentar." }, 401);
			if (!X(`comment:${r.userId}:${c}`)) return J({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let i = await $(e), a = P(i?.episodeId), o = ur(i?.body), l = typeof i?.parentId == "string" ? i.parentId.trim().slice(0, 120) : null;
			if (!a) return J({ error: "Episodio inválido." }, 400);
			if (!o) return J({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let u = F(i?.episodeTitle), d = await s.addEpisodeComment({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				body: o,
				episodeTitle: u,
				parentId: l
			});
			return n?.waitUntil && K(t) && n.waitUntil((async () => {
				let e = o.length > 90 ? `${o.slice(0, 87)}...` : o, n = /* @__PURE__ */ new Set();
				d.parentAuthorId && d.parentAuthorId !== r.userId && (n.add(d.parentAuthorId), await is(t, [d.parentAuthorId], {
					title: `${r.username} respondió a tu comentario`,
					body: e,
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-reply-${a}`
				}));
				let i = (await s.listRecentEpisodeCommenterIds(a, r.userId, 5)).filter((e) => !n.has(e));
				i.length > 0 && await is(t, i, {
					title: u ? `Nuevo comentario en ${u}` : "Nuevo comentario en EnResumido",
					body: `${r.username}: ${e}`,
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-comment-${a}`
				});
			})().catch(() => void 0)), J(d, 201);
		}
		if (i === "/api/social/notes" && a === "GET") {
			let e = P(r.searchParams.get("episodeId"));
			return e ? J({ notes: await s.listPublicEpisodeNotes(e, 60) }) : J({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/notes" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para compartir una nota." }, 401);
			if (!X(`note:${n.userId}:${c}`)) return J({ error: "Espera unos segundos antes de compartir otra nota." }, 429);
			let r = await $(e), i = P(r?.episodeId), a = ei(r?.timestampSeconds), o = dr(r?.body);
			return i ? a === null ? J({ error: "Minuto inválido." }, 400) : o ? J({ note: await s.addPublicEpisodeNote({
				episodeId: i,
				userId: n.userId,
				username: n.username,
				timestampSeconds: a,
				body: o
			}) }, 201) : J({ error: "Escribe entre 2 y 180 caracteres." }, 400) : J({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/notes" && a === "DELETE") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para eliminar tu nota." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return J({ error: "Falta el ID de la nota." }, 400);
			let a = await s.deletePublicEpisodeNote(i, n.userId);
			return a.deleted ? J(a) : J({ error: "No se pudo eliminar la nota." }, 404);
		}
		if (i === "/api/social/profile" && a === "GET") {
			let e = r.searchParams.get("userId")?.trim() || null, t = r.searchParams.get("username")?.trim() || null;
			if (!e && !t) return J({ error: "Especifica un usuario." }, 400);
			let [n, i] = await Promise.all([s.getPublicUserStats({
				userId: e,
				username: t
			}), s.getCommunityProfile({
				userId: e,
				username: t
			})]);
			if (!n && !i) return J({ error: "Perfil no encontrado." }, 404);
			let a = i?.userId ?? n?.userId ?? null, c = i?.username ?? n?.username ?? t ?? "Oyente", l = n?.commentsCount ?? 0, u = n?.likesCount ?? 0, d = n?.requestsCount ?? 0, f = n?.notesCount ?? 0, p = n?.recommendedEpisodeIds ?? [], m = l + p.length, h = [];
			if (a && o) try {
				let e = await cn(o, a);
				if (e) {
					let t = ee(e.note);
					h = t.listened.slice(-12).reverse();
					let n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length;
					m = Math.max(n, t.listened.length);
				}
			} catch {}
			let g = v(m), _ = !!(i?.currentEpisodeId && i.lastActiveAt >= Date.now() - 9e4);
			return J({ profile: {
				userId: a,
				username: c,
				avatarSeed: i?.avatarSeed || er(a || c),
				stars: g.stars,
				label: g.levelName,
				totalPoints: m,
				currentEpisodeId: i?.currentEpisodeId ?? null,
				currentEpisodeTitle: i?.currentEpisodeTitle ?? null,
				isListeningNow: _,
				listenedEpisodeEditions: h,
				recommendedEpisodeIds: p,
				commentsCount: l,
				likesCount: u,
				requestsCount: d,
				notesCount: f
			} });
		}
		if (i === "/api/social/comments" && a === "DELETE") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return J({ error: "Falta el ID del comentario." }, 400);
			let a = await s.deleteEpisodeComment(i, n.userId);
			return a.deleted ? J(a) : J({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (i === "/api/social/requests" && a === "GET") {
			let n = await Z(e, t);
			return J({ requests: await s.listTopicRequests(n?.userId ?? null, 60) });
		}
		if (i === "/api/social/requests" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!X(`request:${n.userId}:${c}`)) return J({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let r = await $(e);
			if (!r) return J({ error: "Solicitud inválida." }, 400);
			let i = ii(r);
			if ("error" in i) return J({ error: i.error }, 400);
			let a = await s.createTopicRequest({
				...i,
				userId: n.userId,
				username: n.username
			});
			return a.duplicate ? J({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409) : J({ request: a.request }, 201);
		}
		if (i === "/api/social/requests/vote" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para votar." }, 401);
			if (!X(`vote:${r.userId}:${c}`)) return J({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let i = await $(e), a = typeof i?.requestId == "string" ? i.requestId.trim() : "";
			if (!a) return J({ error: "Pedido inválido." }, 400);
			let o = await s.toggleTopicVote(a, r.userId);
			return o ? (o.voted && n?.waitUntil && K(t) && n.waitUntil((async () => {
				let e = await s.getTopicRequestById(a);
				e && e.userId !== r.userId && await is(t, [e.userId], {
					title: "¡Apoyaron tu pedido!",
					body: `${r.username} votó por «${e.title}» (${o.voteCount} ${o.voteCount === 1 ? "voto" : "votos"})`,
					url: "/?tab=requests",
					tag: `er-vote-${a}`
				});
			})().catch(() => void 0)), J(o)) : J({ error: "El pedido ya no existe." }, 404);
		}
		if (i === "/api/social/requests" && a === "DELETE") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return J({ error: "Falta el ID del pedido." }, 400);
			let a = await s.deleteTopicRequest(i, n.userId);
			return a.deleted ? J(a) : J({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return J({ error: "Ruta social no encontrada." }, 404);
	}
	if (i === "/api/account/taste") {
		let n = await Z(e, t);
		if (!n) return J({ error: "Inicia sesión para sincronizar tus gustos." }, 401);
		let r = q(t);
		if (a === "GET") {
			let e = await r.getUserTasteProfile(n.userId);
			return J({ profile: e ? JSON.parse(e) : null });
		}
		if (a === "POST") {
			let t = Y(e);
			if (!X(`taste:${n.userId}:${t}`)) return J({ error: "Demasiadas sincronizaciones seguidas." }, 429);
			let i = lr((await $(e))?.profile);
			return i ? (await r.saveUserTasteProfile(n.userId, i), J({ ok: !0 })) : J({ error: "Perfil de gustos inválido." }, 400);
		}
		return J({ error: "Método no permitido." }, 405);
	}
	if (!o) return i.startsWith("/api/auth/") || i.startsWith("/api/account/") ? J({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : J({ error: "Ruta API no encontrada." }, 404);
	let c = nt(o, t.SESSION_SECRET);
	try {
		if (i === "/api/auth/continue" && a === "POST") {
			let n = await $(e);
			if (!n) return J({ error: "Solicitud inválida." }, 400);
			let r = y(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!b(r)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!C(i)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = x(r), l = `cont:${Y(e)}:${a}`;
			if (!ec(l)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let u = S(r), d = await sn(o, u);
			if (d) {
				if (!await tt(i, d.customer_code)) return J({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${r.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				tc(l);
				let e = await it({
					cid: d.id,
					u: a,
					name: d.name,
					exp: Date.now() + A * 1e3
				}, c);
				return await q(t).upsertCommunityProfile({
					userId: d.id,
					username: d.name
				}).catch(() => void 0), J({
					user: Q(d),
					created: !1
				}, 200, { setCookie: ct(e, s) });
			}
			let f = nc(n.initialHistory), p = await ln(o, {
				name: r,
				email: u,
				customer_code: await et(i),
				note: O(f),
				total_points: f.listened.length
			});
			tc(l);
			let m = await it({
				cid: p.id,
				u: a,
				name: p.name,
				exp: Date.now() + A * 1e3
			}, c);
			return await q(t).upsertCommunityProfile({
				userId: p.id,
				username: p.name
			}).catch(() => void 0), J({
				user: Q(p),
				created: !0
			}, 201, { setCookie: ct(m, s) });
		}
		if (i === "/api/auth/register" && a === "POST") {
			let n = await $(e);
			if (!n) return J({ error: "Solicitud inválida." }, 400);
			let r = y(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!b(r)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!C(i)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = x(r), l = `reg:${Y(e)}:${a}`;
			if (!ec(l)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let u = S(r);
			if (await sn(o, u)) return J({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let d = nc(n.initialHistory), f = await ln(o, {
				name: r,
				email: u,
				customer_code: await et(i),
				note: O(d),
				total_points: d.listened.length
			});
			tc(l);
			let p = await it({
				cid: f.id,
				u: a,
				name: f.name,
				exp: Date.now() + A * 1e3
			}, c);
			return await q(t).upsertCommunityProfile({
				userId: f.id,
				username: f.name
			}).catch(() => void 0), J({ user: Q(f) }, 201, { setCookie: ct(p, s) });
		}
		if (i === "/api/auth/login" && a === "POST") {
			let n = await $(e);
			if (!n) return J({ error: "Solicitud inválida." }, 400);
			let r = y(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!b(r) || !C(i)) return J({ error: "Usuario o clave incorrectos." }, 401);
			let a = x(r), l = `login:${Y(e)}:${a}`;
			if (!ec(l)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let u = await sn(o, S(r)), d = u ? await tt(i, u.customer_code) : !1;
			if (!u || !d) return J({ error: "Usuario o clave incorrectos." }, 401);
			tc(l);
			let f = await it({
				cid: u.id,
				u: a,
				name: u.name,
				exp: Date.now() + A * 1e3
			}, c);
			return await q(t).upsertCommunityProfile({
				userId: u.id,
				username: u.name
			}).catch(() => void 0), J({ user: Q(u) }, 200, { setCookie: ct(f, s) });
		}
		if (i === "/api/account/me" && a === "GET") {
			let n = st(e.headers.get("cookie"));
			if (!n) return J({
				authenticated: !1,
				user: null
			});
			let r = await at(n, c);
			if (!r) return J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: lt(s) });
			let i = await cn(o, r.cid);
			return i ? (await q(t).upsertCommunityProfile({
				userId: i.id,
				username: i.name,
				markActive: !1
			}).catch(() => void 0), J({
				authenticated: !0,
				user: Q(i)
			})) : J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: lt(s) });
		}
		if (i === "/api/account/sync" && a === "POST") {
			let n = st(e.headers.get("cookie")), r = n ? await at(n, c) : null;
			if (!r) return J({ error: "Sesión no válida o expirada." }, 401);
			let i = await $(e);
			if (!i) return J({ error: "Solicitud inválida." }, 400);
			let a = await cn(o, r.cid);
			if (!a) return J({ error: "La cuenta ya no existe." }, 401, { setCookies: lt(s) });
			let l = ee(a.note), u = Array.isArray(i.listened) ? te(l.listened, w(i.listened)) : l.listened, d = Array.isArray(i.downloaded) ? te(l.downloaded, w(i.downloaded)) : l.downloaded, f = Array.isArray(i.saved) ? w(i.saved) : l.saved, p = +(i.incrementPoints === 1), m = typeof a.total_points == "number" && Number.isFinite(a.total_points) ? Math.max(0, Math.round(a.total_points)) : l.listened.length, h = Math.max(m + p, u.length), g = O({
				listened: u,
				saved: f,
				downloaded: d
			}), _ = await ln(o, {
				id: a.id,
				name: a.name,
				email: a.email || S(a.name),
				customer_code: a.customer_code,
				note: g,
				total_points: h
			});
			return await q(t).upsertCommunityProfile({
				userId: _.id,
				username: _.name
			}).catch(() => void 0), J({ user: Q(_) });
		}
		return J({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof j ? J({ error: e.message }, e.status) : J({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// src/utils/audioUtils.ts
function ac(e) {
	if (!Number.isFinite(e) || e < 0) return "00:00";
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = String(r).padStart(2, "0"), o = String(i).padStart(2, "0");
	return n > 0 ? `${n}:${a}:${o}` : `${a}:${o}`;
}
// server/ogRenderer.ts
function oc(e) {
	return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
}
function sc(e) {
	if (!e) return null;
	let t = e.trim();
	if (!/^\d+$/.test(t)) return null;
	let n = Number.parseInt(t, 10);
	return !Number.isFinite(n) || n < 1 || n > 86400 ? null : n;
}
function cc(e, t) {
	return e.replace(t, "");
}
function lc(e, t, n, r) {
	let i = n.replace(/\/$/, ""), a = typeof r == "number" && Number.isFinite(r) && r >= 1 ? Math.floor(r) : null, o = `${t.title} — EnResumido`, s = (t.summary || "").replace(/\s+/g, " ").trim(), c = s.length > 140 ? `${s.slice(0, 137).trimEnd()}...` : s, l = a ? ` · Desde ${ac(a)}` : "", u = c ? `${t.durationFormatted} · ${t.category}${l} — ${c}` : `${t.durationFormatted} · ${t.category}${l} · Escúchalo en EnResumido`, d = function(e, t) {
		let n = e?.trim() || "";
		return /^https?:\/\//i.test(n) ? `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=600&h=600&fit=cover&output=jpg&q=82&we` : `${t.replace(/\/$/, "")}/pwa-512.png`;
	}(t.imageUrl, i), f = d.includes("output=jpg"), p = `${i}/?ep=${encodeURIComponent(t.id)}${a ? `&t=${a}` : ""}`, m = oc(o), h = oc(u), g = oc(d), _ = oc(p), v = e.replace(/<title>[\s\S]*?<\/title>/i, `<title>${m}</title>`);
	v = cc(v, /<meta\s+name="description"[^>]*\/?>\s*/gi), v = cc(v, /<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi), v = cc(v, /<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi);
	let y = [
		`<meta name="description" content="${h}" />`,
		"<meta property=\"og:type\" content=\"article\" />",
		"<meta property=\"og:site_name\" content=\"EnResumido\" />",
		`<meta property="og:url" content="${_}" />`,
		`<meta property="og:title" content="${m}" />`,
		`<meta property="og:description" content="${h}" />`,
		`<meta property="og:image" content="${g}" />`,
		"<meta property=\"og:image:width\" content=\"600\" />",
		"<meta property=\"og:image:height\" content=\"600\" />",
		`<meta property="og:image:type" content="${f ? "image/jpeg" : "image/png"}" />`,
		"<meta name=\"twitter:card\" content=\"summary_large_image\" />",
		`<meta name="twitter:title" content="${m}" />`,
		`<meta name="twitter:description" content="${h}" />`,
		`<meta name="twitter:image" content="${g}" />`
	].join("\n    ");
	return /<\/head>/i.test(v) && (v = v.replace(/<\/head>/i, `    ${y}
  </head>`)), v;
}
// server/worker.ts
var uc = { async fetch(e, t, n) {
	let r = new URL(e.url);
	if (r.pathname.startsWith("/api/")) return ic(e, t, n);
	let i = r.searchParams.get("ep")?.trim();
	if (e.method === "GET" && i && (r.pathname === "/" || r.pathname === "/index.html")) {
		let n = await t.ASSETS.fetch(e), a = (n.headers.get("content-type") || "").toLowerCase();
		if (n.status === 200 && a.includes("text/html")) try {
			let e = (await rc(!1)).episodes.find((e) => e.id === i);
			if (e) {
				let t = await n.text(), i = sc(r.searchParams.get("t")), a = lc(t, e, r.origin, i), o = new Headers(n.headers);
				return o.set("Content-Type", "text/html; charset=utf-8"), o.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(a, {
					status: 200,
					headers: o
				});
			}
		} catch {}
		return n;
	}
	return t.ASSETS.fetch(e);
} };
export { uc as default };
