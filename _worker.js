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
	let s = t.match(/<channel>([\s\S]*?)<\/channel>/i), p = s ? s[1] : t, m = p.search(/<item[\s>]/i), h = m >= 0 ? p.slice(0, m) : p, g = n(d(h, "title") || "EnResumido"), _ = i(d(h, "description") || d(h, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", ee = r(f(h, "itunes:image", "href")) || r(d(h, "url")), v = {
		title: g,
		description: _,
		author: n(d(h, "itunes:author") || d(h, "author") || "EnResumido"),
		language: d(h, "language") || "es",
		link: r(d(h, "link")),
		imageUrl: ee,
		feedUrl: o,
		lastUpdated: d(h, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, y = [...p.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], b = y.length, x = [];
	return y.forEach((e, t) => {
		let o = e[1], s = n(d(o, "title")), p = r(f(o, "enclosure", "url"));
		if (!s || !p) return;
		let m = f(o, "enclosure", "type") || "audio/mp4", h = Number.parseInt(f(o, "enclosure", "length") || "0", 10), g = i(d(o, "description") || d(o, "itunes:summary")), { category: _, cleanTitle: y } = c(s), { category: S, cleanParagraphs: C } = l(g), w = C.join(" "), T = _ ?? S ?? u(y, w), E = n(d(o, "guid")) || `ep-${t + 1}`, D = d(o, "pubDate"), te = D ? Date.parse(D) : NaN, ne = Number.isNaN(te) ? 0 : te, O = a(d(o, "itunes:duration")), re = r(f(o, "itunes:image", "href")) || ee, ie = r(d(o, "link")), ae = n(d(o, "dc:creator") || v.author || "EnResumido");
		x.push({
			id: E,
			editionNumber: b - t,
			title: y,
			summary: w,
			paragraphs: C.length > 0 ? C : [w || "Resumen en audio de EnResumido."],
			audioUrl: p,
			audioType: m,
			audioBytes: Number.isFinite(h) ? h : 0,
			imageUrl: re,
			episodeUrl: ie,
			pubDate: D,
			pubTimestamp: ne,
			durationSeconds: O,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(O),
			author: ae,
			category: T
		});
	}), {
		channel: v,
		episodes: x,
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
function ee(e) {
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
function v(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function y(e) {
	let t = v(e);
	return h.test(t);
}
function b(e) {
	let t = v(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = v(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function x(e) {
	return `u.${b(e)}@enresumido.app`;
}
function S(e) {
	return typeof e == "string" && g.test(e);
}
function C(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function w(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function T(e) {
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
function E(e, t, n) {
	return `v1|L:${w(e)}|S:${w(t)}|D:${w(n)}`;
}
function D(e) {
	let t = C(e.listened), n = C(e.saved), r = C(e.downloaded), i = E(t, n, r);
	for (; i.length > m;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = E(t, n, r);
	}
	return i.slice(0, m);
}
function te(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = T(t.slice(2)) : t.startsWith("S:") ? r = T(t.slice(2)) : t.startsWith("D:") && (i = T(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function ne(e, t) {
	return C([...e, ...t]);
}
// server/authCrypto.ts
var O = new TextEncoder(), re = new TextDecoder(), ie = 1e5, ae = 4, oe = 18, se = "enresumido_session", ce = `__Host-${se}`, k = 2592e3;
function le(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function ue(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function de(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function et(e, t) {
	let n = await crypto.subtle.importKey("raw", O.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: ie,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function tt(e) {
	let t = new Uint8Array(ae);
	crypto.getRandomValues(t);
	let n = await et(e, t);
	return `v1:${le(t)}:${le(n)}`;
}
async function nt(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = ue(n[1]), r = ue(n[2]);
		return t.length !== ae || r.length !== oe ? !1 : de(await et(e, t), r);
	} catch {
		return !1;
	}
}
function rt(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function it(e) {
	return crypto.subtle.importKey("raw", O.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function at(e, t) {
	let n = le(O.encode(JSON.stringify(e))), r = await it(t), i = await crypto.subtle.sign("HMAC", r, O.encode(n));
	return `${n}.${le(new Uint8Array(i))}`;
}
async function ot(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await it(t);
		if (!de(ue(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, O.encode(e))))) return null;
		let a = JSON.parse(re.decode(ue(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function st(e, t) {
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
function ct(e, t) {
	return e ? t ? st(e, t) : st(e, "__Host-enresumido_session") ?? st(e, "enresumido_session") : null;
}
function A(e, t) {
	let n = [
		`${t ? ce : se}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${k}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function j(e) {
	let t = [`${se}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${ce}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var lt = "https://api.loyverse.com/v1.0", ut = 1e4, dt = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, M = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function en(e) {
	let t = e?.trim();
	if (!t) throw new M(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function tn(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function nn(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new M(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !dt.test(n)) throw new M(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = tn(e.id, 128), a = tn(e.phone_number, 32), o = tn(e.note, 255), s = tn(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function rn(e) {
	return e === 401 || e === 403 ? new M(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new M(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new M(400, "Los datos enviados no son válidos.") : new M(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function an(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(ut)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new M(504, "Tiempo de espera agotado al conectar con el servidor.") : new M(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function on(e, t, n = fetch) {
	let r = en(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !dt.test(i)) throw new M(400, "El correo electrónico no tiene un formato válido.");
	let a = await an(n, `${lt}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw rn(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function sn(e, t, n = fetch) {
	let r = en(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new M(400, "Identificador de cliente inválido.");
	let a = await an(n, `${lt}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw rn(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function cn(e, t, n = fetch) {
	let r = en(e), i = nn(t), a = await an(n, `${lt}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw rn(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new M(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
// server/socialStore.ts
var ln = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Libros"
]);
function un(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var dn = 3, er = 4.2, tr = 80, nr = 8192;
function rr(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + dn * er) / (n + dn) * 100) / 100
	};
}
function N(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function ir(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 140) : "";
}
function ar(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > nr) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function or(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function sr(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!ln.has(n)) return { error: "Selecciona una categoría válida." };
	let r = typeof e.note == "string" ? e.note.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim() : "";
	return r.length > 160 ? { error: "La nota opcional no puede superar los 160 caracteres." } : {
		title: t,
		category: n,
		note: r
	};
}
function P() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function cr(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(P(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${tr})`).run();
		} catch {}
	}
	return {
		async getSocialSummary(t) {
			let [n, r, i, a, o, s, c] = await Promise.all([
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_likes GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_comments GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_recommendations GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings GROUP BY episode_id").all(),
				t ? e.prepare("SELECT episode_id FROM episode_likes WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id FROM episode_recommendations WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id, rating FROM episode_ratings WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] })
			]), l = {};
			for (let e of n.results ?? []) e.episode_id && Number(e.cnt) > 0 && (l[e.episode_id] = Number(e.cnt));
			let u = {};
			for (let e of r.results ?? []) e.episode_id && Number(e.cnt) > 0 && (u[e.episode_id] = Number(e.cnt));
			let d = {};
			for (let e of i.results ?? []) e.episode_id && Number(e.cnt) > 0 && (d[e.episode_id] = Number(e.cnt));
			let f = {};
			for (let e of a.results ?? []) {
				let t = Number(e.cnt ?? 0);
				e.episode_id && t > 0 && (f[e.episode_id] = rr(Number(e.total ?? 0), t));
			}
			let p = [];
			for (let e of o.results ?? []) e.episode_id && p.push(e.episode_id);
			let m = [];
			for (let e of s.results ?? []) e.episode_id && m.push(e.episode_id);
			let h = {};
			for (let e of c.results ?? []) e.episode_id && Number(e.rating) >= 1 && Number(e.rating) <= 5 && (h[e.episode_id] = Number(e.rating));
			return {
				likesByEpisode: l,
				commentsByEpisode: u,
				recommendationsByEpisode: d,
				ratingsByEpisode: f,
				likedEpisodeIds: p,
				recommendedEpisodeIds: m,
				myRatingsByEpisode: h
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
				stats: rr(Number(c?.total ?? a), Number(c?.cnt ?? 1))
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
		async addEpisodeComment({ episodeId: n, userId: r, username: i, body: a, episodeTitle: o }) {
			let s = P(), c = Date.now();
			await e.prepare("INSERT INTO episode_comments (id, episode_id, user_id, username, body, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(s, n, r, i, a, c).run(), await t({
				eventType: "comment",
				episodeId: n,
				episodeTitle: o ?? "",
				userId: r,
				username: i
			});
			let l = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_comments WHERE episode_id = ?").bind(n).first();
			return {
				comment: {
					id: s,
					episodeId: n,
					userId: r,
					username: i,
					body: a,
					createdAt: c
				},
				totalCount: Number(l?.cnt ?? 1)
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
				category: ln.has(e.category) ? e.category : "Libros",
				note: e.note || "",
				userId: e.user_id,
				username: e.username,
				createdAt: Number(e.created_at),
				voteCount: Number(e.vote_count ?? 0),
				votedByMe: a.has(e.id)
			}));
		},
		async createTopicRequest({ title: t, category: n, note: r, userId: i, username: a }) {
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = un(t);
			for (let e of o.results ?? []) if (un(e.title) === s) return { duplicate: !0 };
			let c = P(), l = Date.now();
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
			let n = await e.prepare("SELECT endpoint, p256dh, auth, user_id, username, created_at, updated_at FROM push_subscriptions WHERE endpoint = ? LIMIT 1").bind(t).first();
			return n ? {
				endpoint: n.endpoint,
				p256dh: n.p256dh,
				auth: n.auth,
				userId: n.user_id,
				username: n.username,
				createdAt: Number(n.created_at),
				updatedAt: Number(n.updated_at)
			} : null;
		},
		async listPushSubscriptions(t = 500) {
			let n = Math.max(1, Math.min(2e3, Math.floor(t)));
			return ((await e.prepare("SELECT endpoint, p256dh, auth, user_id, username, created_at, updated_at FROM push_subscriptions ORDER BY updated_at DESC LIMIT ?").bind(n).all()).results ?? []).map((e) => ({
				endpoint: e.endpoint,
				p256dh: e.p256dh,
				auth: e.auth,
				userId: e.user_id,
				username: e.username,
				createdAt: Number(e.created_at),
				updatedAt: Number(e.updated_at)
			}));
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
		}
	};
}
// server/webPush.ts
var lr = 1e4, ur = 43200, dr = 2048, F = new TextEncoder();
function I(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function L(e) {
	let t = e.trim();
	if (!t || /[^A-Za-z0-9\-_=]/.test(t)) throw Error("Invalid base64url string");
	let n = t.replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = atob(r), a = new Uint8Array(i.length);
	for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
	return a;
}
function ei(...e) {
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
function ti(e) {
	let t = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!t) return !1;
	let n = t.slice(1).map((e) => Number.parseInt(e, 10));
	if (n.some((e) => e < 0 || e > 255)) return !0;
	let [r, i] = n;
	return r === 0 || r === 10 || r === 127 || r === 169 && i === 254 || r === 172 && i >= 16 && i <= 31 || r === 192 && i === 168 || r === 100 && i >= 64 && i <= 127;
}
function ni(e) {
	if (typeof e != "string") return !1;
	let t = e.trim(), n;
	if (!t || t.length > dr) return !1;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	if (n.protocol !== "https:" || n.username || n.password || n.port && n.port !== "443") return !1;
	let r = n.hostname.toLowerCase();
	return !(!r || !r.includes(".") || r.startsWith("[") || r.includes(":") || r === "localhost" || r.endsWith(".localhost") || r.endsWith(".local") || r.endsWith(".internal") || ti(r));
}
function ri(e, t) {
	if (typeof e != "string" || typeof t != "string") return !1;
	try {
		let n = L(e), r = L(t);
		return n.length === 65 && n[0] === 4 && r.length === 16;
	} catch {
		return !1;
	}
}
async function ii(e) {
	let t = L(e.publicKey);
	if (t.length !== 65 || t[0] !== 4) throw Error("Invalid VAPID public key length");
	let n = I(t.slice(1, 33)), r = I(t.slice(33, 65));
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
async function ai(e, t, n = Math.floor(Date.now() / 1e3)) {
	let r = new URL(e).origin, i = `${I(F.encode(JSON.stringify({
		typ: "JWT",
		alg: "ES256"
	})))}.${I(F.encode(JSON.stringify({
		aud: r,
		exp: n + ur,
		sub: t.subject
	})))}`, a = await ii(t);
	return `vapid t=${i}.${I(new Uint8Array(await crypto.subtle.sign({
		name: "ECDSA",
		hash: "SHA-256"
	}, a, R(F.encode(i)))))}, k=${t.publicKey.trim()}`;
}
async function oi(e, t, n, r) {
	let i = await crypto.subtle.importKey("raw", R(t), "HKDF", !1, ["deriveBits"]), a = await crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: R(e),
		info: R(n)
	}, i, r * 8);
	return new Uint8Array(a);
}
async function si(e, t, n) {
	let r = L(t), i = L(n);
	if (r.length !== 65 || r[0] !== 4) throw Error("Invalid subscriber p256dh key");
	if (i.length !== 16) throw Error("Invalid subscriber auth secret");
	let a = await crypto.subtle.importKey("raw", R(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !1, []), o = await crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveBits"]), s = new Uint8Array(await crypto.subtle.exportKey("raw", o.publicKey)), c = await oi(i, new Uint8Array(await crypto.subtle.deriveBits({
		name: "ECDH",
		public: a
	}, o.privateKey, 256)), ei(F.encode("WebPush: info\0"), r, s), 32), l = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), u = F.encode("Content-Encoding: aes128gcm\0"), d = F.encode("Content-Encoding: nonce\0"), f = await oi(l, c, u, 16), p = await oi(l, c, d, 12), m = await crypto.subtle.importKey("raw", R(f), "AES-GCM", !1, ["encrypt"]), h = ei(F.encode(e), new Uint8Array([2])), g = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: R(p),
		tagLength: 128
	}, m, R(h))), _ = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(_.buffer).setUint32(0, 4096, !1), ei(l, _, new Uint8Array([s.length]), s, g);
}
async function ci(e, t, n) {
	if (!ni(e.endpoint) || !ri(e.p256dh, e.auth)) return {
		ok: !1,
		status: 400,
		gone: !0
	};
	let r = await si(JSON.stringify(t), e.p256dh, e.auth), i = await ai(e.endpoint, n), a = new AbortController(), o = setTimeout(() => a.abort(), lr);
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
var li = 3e4, ui = 15, di = 5, ea = 6e5, ta = 1e4, na = 2e4, ra = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", ia = "entry.385648377", aa = 15, oa = 3e5, sa = 12e3, ca = 8, la = 6e5, ua = 20, da = 6e4, z = 500, eo = 16384, B = null, to = 0, V = /* @__PURE__ */ new Map(), H = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), no = function() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = /* @__PURE__ */ new Map(), a = [], o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = null;
	function u(e) {
		r.unshift({
			...e,
			id: P(),
			createdAt: Date.now()
		}), r.length > tr && (r.length = tr);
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
				l[e] = rr(n, t.size);
			}
			let d = {};
			for (let e of a) d[e.episodeId] = (d[e.episodeId] ?? 0) + 1;
			return {
				likesByEpisode: i,
				commentsByEpisode: d,
				recommendationsByEpisode: s,
				ratingsByEpisode: l,
				likedEpisodeIds: o,
				recommendedEpisodeIds: c,
				myRatingsByEpisode: u
			};
		},
		async toggleEpisodeLike(t, n, r, i) {
			let a = e.get(t), o;
			return a || (a = /* @__PURE__ */ new Set(), e.set(t, a)), a.has(n) ? (a.delete(n), o = !1) : (a.add(n), o = !0, r && u({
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
			return a || (a = /* @__PURE__ */ new Set(), t.set(e, a)), a.has(n) ? (a.delete(n), o = !1) : (a.add(n), o = !0, u({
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
			return i >= 4 && u({
				eventType: "rating",
				episodeId: e,
				episodeTitle: a,
				username: r,
				rating: i
			}), {
				episodeId: e,
				rating: i,
				stats: rr(s, o.size)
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
		async addEpisodeComment({ episodeId: e, userId: t, username: n, body: r, episodeTitle: i }) {
			let o = {
				id: P(),
				episodeId: e,
				userId: t,
				username: n,
				body: r,
				createdAt: Date.now()
			};
			return a.push(o), u({
				eventType: "comment",
				episodeId: e,
				episodeTitle: i ?? "",
				username: n,
				rating: null
			}), {
				comment: o,
				totalCount: a.filter((t) => t.episodeId === e).length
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
			let a = un(e);
			for (let e of o.values()) if (un(e.title) === a) return { duplicate: !0 };
			let c = P(), l = {
				id: c,
				title: e,
				category: t,
				note: n,
				userId: r,
				username: i,
				createdAt: Date.now()
			};
			return o.set(c, l), s.set(c, /* @__PURE__ */ new Set([r])), {
				duplicate: !1,
				request: {
					...l,
					voteCount: 1,
					votedByMe: !0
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
		async getKnownPushEpisodeIds() {
			return l ? [...l] : null;
		},
		async setKnownPushEpisodeIds(e) {
			l = Array.from(new Set(e)).slice(0, 500);
		}
	};
}();
function ro(e, t) {
	let n = Date.now();
	if (W.size > z) for (let [e, t] of W) t.resetAt <= n && W.delete(e);
	let r = W.get(e);
	return !r || r.resetAt <= n ? (W.set(e, {
		count: 1,
		resetAt: n + ea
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
async function io(e, t) {
	let n = G(e);
	if (!n) return {
		checked: !1,
		added: 0,
		sent: 0,
		removed: 0
	};
	let r = K(e), i = t ?? await rs(!0), a = i.episodes.map((e) => e.id);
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
	let l = await r.listPushSubscriptions(1e3);
	if (l.length === 0) return {
		checked: !0,
		added: c.length,
		sent: 0,
		removed: 0
	};
	let u = c[0], d = {
		title: c.length === 1 ? "¡Nuevo audio disponible!" : `${c.length} nuevos audios en EnResumido`,
		body: c.length === 1 ? u.title : `${u.title} y ${c.length - 1} más ya están disponibles.`,
		url: `/?ep=${encodeURIComponent(u.id)}`,
		episodeId: u.id,
		tag: `er-new-${u.id}`
	}, f = 0, p = 0;
	for (let e = 0; e < l.length; e += 20) {
		let t = l.slice(e, e + 20), i = await Promise.all(t.map(async (e) => {
			let t = await ci(e, d, n);
			return t.gone && await r.deletePushSubscription(e.endpoint), t;
		}));
		for (let e of i) e.ok && (f += 1), e.gone && (p += 1);
	}
	return {
		checked: !0,
		added: c.length,
		sent: f,
		removed: p
	};
}
function ao(e) {
	return e.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/cfk_[A-Za-z0-9_-]{12,}/g, "[REDACTED_CF_KEY]").replace(/(__Host-)?enresumido_session=[^;\s"']+/gi, "$1enresumido_session=[REDACTED]").replace(/("pin"\s*:\s*)"[^"]*"/gi, "$1\"[REDACTED]\"").replace(/\b(pin=)[^&\s]+/gi, "$1[REDACTED]");
}
function oo(e) {
	let t = Date.now();
	if (U.size > z) for (let [e, n] of U) n.resetAt <= t && U.delete(e);
	let n = U.get(e);
	return !n || n.resetAt <= t ? (U.set(e, {
		count: 1,
		resetAt: t + oa
	}), !0) : n.count >= aa ? !1 : (n.count += 1, !0);
}
function so(e, t) {
	let n = (e, t = 2e3) => typeof e == "string" ? ao(e).trim().slice(0, t) : "", r = t.cf ?? {}, i = String(r.country ?? t.headers.get("cf-ipcountry") ?? "desconocido"), a = String(r.city ?? "desconocida"), o = String(r.region ?? ""), s = String(r.colo ?? "desconocido"), c = String(r.asOrganization ?? "desconocida"), l = r.asn ? `AS${String(r.asn)}` : "", u = t.headers.get("cf-ray") ?? "n/a", d = n(e.type, 60) || "unknown", f = n(e.message, 2e3), p = n(e.stack, 3500), m = n(e.username, 60) || "Invitado", h = n(e.url, 500) || "n/a", g = n(e.clientTime, 80) || "n/a", _ = n(e.timezone, 80) || "n/a", ee = n(e.userAgent ?? t.headers.get("user-agent"), 400) || "n/a", v = n(e.viewport, 60) || "n/a", y = typeof e.dpr == "number" ? String(e.dpr) : "n/a", b = e.pwaStandalone === !0 ? "Sí (App instalada)" : "No (Navegador)", x = e.online === !1 ? "Offline" : "Online", S = n(e.swState, 160) || "n/a", C = e.connection && typeof e.connection == "object" ? ao(JSON.stringify(e.connection)).slice(0, 300) : "n/a", w = e.extra && typeof e.extra == "object" ? ao(JSON.stringify(e.extra, null, 2)).slice(0, 1800) : "", T = Array.isArray(e.breadcrumbs) ? e.breadcrumbs.slice(-20).map((e) => ao(String(e)).slice(0, 220)).join("\n") : "", E = [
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
		`- Modo PWA: ${b}`,
		"",
		"[DISPOSITIVO Y RED]",
		`- User-Agent: ${ee}`,
		`- Pantalla: ${v} (DPR: ${y})`,
		`- Estado: ${x} | Red: ${C}`,
		`- Service Worker: ${S}`
	];
	return p && E.push("", "[STACK TRACE]", p), w && E.push("", "[DETALLE TÉCNICO EXTRA]", w), T && E.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", T), E.join("\n").slice(0, sa);
}
function K(e) {
	return e.DB ? cr(e.DB) : no;
}
function co(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function q(e, t = 200, n) {
	let r = co({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function lo(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function uo(e, t, n, r) {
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
function es(e) {
	if (!(V.size <= z)) {
		for (let [t, n] of V) n.resetAt <= e && V.delete(t);
		if (V.size > z) {
			let e = V.size - z, t = 0;
			for (let n of V.keys()) if (V.delete(n), (t += 1) >= e) break;
		}
	}
}
function ts(e) {
	let t = Date.now();
	es(t);
	let n = V.get(e);
	return !n || n.resetAt <= t ? (V.set(e, {
		count: 1,
		resetAt: t + la
	}), !0) : n.count >= ca ? !1 : (n.count += 1, !0);
}
function Y(e) {
	V.delete(e);
}
function X(e) {
	let t = Date.now();
	if (H.size > z) for (let [e, n] of H) n.resetAt <= t && H.delete(e);
	let n = H.get(e);
	return !n || n.resetAt <= t ? (H.set(e, {
		count: 1,
		resetAt: t + da
	}), !0) : n.count >= ua ? !1 : (n.count += 1, !0);
}
async function Z(e, t) {
	let n = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!n) return null;
	let r = ct(e.headers.get("cookie"));
	if (!r) return null;
	let i = await ot(r, rt(n, t.SESSION_SECRET));
	return i ? {
		userId: i.cid,
		username: i.name
	} : null;
}
function Q(e) {
	let t = te(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: ee(r),
		history: t
	};
}
function ns(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: C(t.listened),
		saved: C(t.saved),
		downloaded: C(t.downloaded)
	};
}
async function $(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > eo) return null;
		let n = await e.text();
		if (n.length > eo) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function rs(t = !1) {
	let n = Date.now();
	if (!t && B && n - to < li) return B;
	try {
		let r = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		t && (r["Cache-Control"] = "no-cache", r.Pragma = "no-cache");
		let i = await fetch(e, {
			headers: r,
			signal: AbortSignal.timeout(ta)
		});
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = p(await i.text(), e);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return B = a, to = n, a;
	} catch (e) {
		if (B) return B;
		throw e;
	}
}
async function is(e, t, n) {
	let r = new URL(e.url), { pathname: i } = r, a = e.method.toUpperCase(), o = t.LOYVERSE_API_TOKEN?.trim() || "", s = lo(e, r);
	if (uo(e, r, i, a)) return q({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (i === "/api/health" && a === "GET") return q({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!o,
			socialDb: !!t.DB,
			pushConfigured: !!G(t)
		}
	});
	if (i === "/api/push/public-key" && a === "GET") {
		let e = G(t);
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
		if (!ro(`sub:${J(e)}`, ui)) return q({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		if (!G(t)) return q({ error: "Notificaciones push no configuradas." }, 503);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "", i = n?.keys && typeof n.keys == "object" ? n.keys : null, a = typeof i?.p256dh == "string" ? i.p256dh.trim() : "", o = typeof i?.auth == "string" ? i.auth.trim() : "";
		if (!ni(r) || !ri(a, o)) return q({ error: "Suscripción de notificaciones inválida." }, 400);
		let s = await Z(e, t);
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
		if (!ro(`unsub:${J(e)}`, ui)) return q({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		return ni(r) ? (await K(t).deletePushSubscription(r), q({
			ok: !0,
			subscribed: !1
		})) : q({ error: "Dirección de suscripción inválida." }, 400);
	}
	if (i === "/api/push/test" && a === "POST") {
		if (!ro(`test:${J(e)}`, di)) return q({ error: "Espera unos minutos antes de enviar otra prueba." }, 429);
		let n = G(t);
		if (!n) return q({ error: "Notificaciones push no configuradas." }, 503);
		let r = await $(e), i = typeof r?.endpoint == "string" ? r.endpoint.trim() : "";
		if (!ni(i)) return q({ error: "Dirección de suscripción inválida." }, 400);
		let a = K(t), o = await a.getPushSubscriptionByEndpoint(i);
		if (!o) return q({ error: "Este dispositivo aún no está suscrito." }, 404);
		let s = await ci(o, {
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
		if (!oo(`bug:${J(e)}`)) return q({ error: "Límite de reportes alcanzado." }, 429);
		let n = await $(e);
		if (!n) return q({ error: "Reporte inválido." }, 400);
		let r = typeof n.type == "string" ? n.type.trim() : "", i = typeof n.message == "string" ? n.message.trim() : "";
		if (!r || r.length > 60 || !i || i.length > 2e3) return q({ error: "Faltan campos obligatorios del reporte." }, 400);
		let a = so(n, e), o = !1;
		if (t.DISABLE_BUG_FORWARDING) o = !0;
		else try {
			let e = new URLSearchParams();
			e.set(ia, a), o = (await fetch(ra, {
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
			let r = await rs(e);
			e && t.DB && G(t) && n?.waitUntil && n.waitUntil(io(t, r).catch(() => void 0));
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
			return q({ error: "No se pudo cargar el catálogo de EnResumido. Inténtalo de nuevo." }, 502);
		}
	}
	if (i === "/api/stream" && a === "GET") {
		if (o) {
			let n = rt(o, t.SESSION_SECRET), r = ct(e.headers.get("cookie"));
			if (!(r && await ot(r, n))) return q({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let n = r.searchParams.get("id")?.trim();
		if (!n) return q({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await rs(!1)).episodes.find((e) => e.id === n);
			if (!e) return q({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(na)
			});
			if (!t.ok || !t.body) return q({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let r = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return q({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = co({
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
		setCookies: j(s),
		clearSiteData: !0
	});
	if (i.startsWith("/api/social/")) {
		let n = K(t), o = J(e);
		if (i === "/api/social/summary" && a === "GET") {
			let r = await Z(e, t);
			return q(await n.getSocialSummary(r?.userId ?? null));
		}
		if (i === "/api/social/likes" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return q({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!X(`like:${r.userId}:${o}`)) return q({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(e), a = N(i?.episodeId);
			if (!a) return q({ error: "Episodio inválido." }, 400);
			let s = ir(i?.episodeTitle);
			return q(await n.toggleEpisodeLike(a, r.userId, r.username, s));
		}
		if (i === "/api/social/recommendations" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return q({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!X(`rec:${r.userId}:${o}`)) return q({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(e), a = N(i?.episodeId);
			if (!a) return q({ error: "Episodio inválido." }, 400);
			let s = ir(i?.episodeTitle);
			return q(await n.toggleEpisodeRecommendation(a, r.userId, r.username, s));
		}
		if (i === "/api/social/ratings" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return q({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!X(`rate:${r.userId}:${o}`)) return q({ error: "Espera un momento antes de volver a valorar." }, 429);
			let i = await $(e), a = N(i?.episodeId), s = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(i?.rating);
			if (!a) return q({ error: "Episodio inválido." }, 400);
			if (s === null) return q({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let c = ir(i?.episodeTitle);
			return q(await n.rateEpisode(a, r.userId, r.username, s, c));
		}
		if (i === "/api/social/activity" && a === "GET") {
			let e = globalThis.caches?.default, t = new Request(new URL("/api/social/activity?v=1", r.origin).toString(), { method: "GET" });
			if (e) try {
				let n = await e.match(t);
				if (n) return n;
			} catch {}
			let i = await n.listRecentActivity(20), a = JSON.stringify({
				events: i,
				serverTime: Date.now()
			}), o = new Response(a, {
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
				await e.put(t, o.clone());
			} catch {}
			return o;
		}
		if (i === "/api/social/comments" && a === "GET") {
			let e = N(r.searchParams.get("episodeId"));
			return e ? q({ comments: await n.listEpisodeComments(e, 50) }) : q({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/comments" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return q({ error: "Inicia sesión para comentar." }, 401);
			if (!X(`comment:${r.userId}:${o}`)) return q({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let i = await $(e), a = N(i?.episodeId), s = or(i?.body);
			if (!a) return q({ error: "Episodio inválido." }, 400);
			if (!s) return q({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let c = ir(i?.episodeTitle);
			return q(await n.addEpisodeComment({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				body: s,
				episodeTitle: c
			}), 201);
		}
		if (i === "/api/social/comments" && a === "DELETE") {
			let i = await Z(e, t);
			if (!i) return q({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let a = r.searchParams.get("id")?.trim();
			if (!a) return q({ error: "Falta el ID del comentario." }, 400);
			let o = await n.deleteEpisodeComment(a, i.userId);
			return o.deleted ? q(o) : q({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (i === "/api/social/requests" && a === "GET") {
			let r = await Z(e, t);
			return q({ requests: await n.listTopicRequests(r?.userId ?? null, 60) });
		}
		if (i === "/api/social/requests" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return q({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!X(`request:${r.userId}:${o}`)) return q({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let i = await $(e);
			if (!i) return q({ error: "Solicitud inválida." }, 400);
			let a = sr(i);
			if ("error" in a) return q({ error: a.error }, 400);
			let s = await n.createTopicRequest({
				...a,
				userId: r.userId,
				username: r.username
			});
			return s.duplicate ? q({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409) : q({ request: s.request }, 201);
		}
		if (i === "/api/social/requests/vote" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return q({ error: "Inicia sesión para votar." }, 401);
			if (!X(`vote:${r.userId}:${o}`)) return q({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let i = await $(e), a = typeof i?.requestId == "string" ? i.requestId.trim() : "";
			if (!a) return q({ error: "Pedido inválido." }, 400);
			let s = await n.toggleTopicVote(a, r.userId);
			return s ? q(s) : q({ error: "El pedido ya no existe." }, 404);
		}
		if (i === "/api/social/requests" && a === "DELETE") {
			let i = await Z(e, t);
			if (!i) return q({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let a = r.searchParams.get("id")?.trim();
			if (!a) return q({ error: "Falta el ID del pedido." }, 400);
			let o = await n.deleteTopicRequest(a, i.userId);
			return o.deleted ? q(o) : q({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return q({ error: "Ruta social no encontrada." }, 404);
	}
	if (i === "/api/account/taste") {
		let n = await Z(e, t);
		if (!n) return q({ error: "Inicia sesión para sincronizar tus gustos." }, 401);
		let r = K(t);
		if (a === "GET") {
			let e = await r.getUserTasteProfile(n.userId);
			return q({ profile: e ? JSON.parse(e) : null });
		}
		if (a === "POST") {
			let t = J(e);
			if (!X(`taste:${n.userId}:${t}`)) return q({ error: "Demasiadas sincronizaciones seguidas." }, 429);
			let i = ar((await $(e))?.profile);
			return i ? (await r.saveUserTasteProfile(n.userId, i), q({ ok: !0 })) : q({ error: "Perfil de gustos inválido." }, 400);
		}
		return q({ error: "Método no permitido." }, 405);
	}
	if (!o) return i.startsWith("/api/auth/") || i.startsWith("/api/account/") ? q({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : q({ error: "Ruta API no encontrada." }, 404);
	let c = rt(o, t.SESSION_SECRET);
	try {
		if (i === "/api/auth/continue" && a === "POST") {
			let t = await $(e);
			if (!t) return q({ error: "Solicitud inválida." }, 400);
			let n = v(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!y(n)) return q({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!S(r)) return q({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = b(n), a = `cont:${J(e)}:${i}`;
			if (!ts(a)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = x(n), u = await on(o, l);
			if (u) {
				if (!await nt(r, u.customer_code)) return q({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${n.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				Y(a);
				let e = await at({
					cid: u.id,
					u: i,
					name: u.name,
					exp: Date.now() + k * 1e3
				}, c);
				return q({
					user: Q(u),
					created: !1
				}, 200, { setCookie: A(e, s) });
			}
			let d = ns(t.initialHistory), f = await cn(o, {
				name: n,
				email: l,
				customer_code: await tt(r),
				note: D(d),
				total_points: d.listened.length
			});
			Y(a);
			let p = await at({
				cid: f.id,
				u: i,
				name: f.name,
				exp: Date.now() + k * 1e3
			}, c);
			return q({
				user: Q(f),
				created: !0
			}, 201, { setCookie: A(p, s) });
		}
		if (i === "/api/auth/register" && a === "POST") {
			let t = await $(e);
			if (!t) return q({ error: "Solicitud inválida." }, 400);
			let n = v(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!y(n)) return q({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!S(r)) return q({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = b(n), a = `reg:${J(e)}:${i}`;
			if (!ts(a)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = x(n);
			if (await on(o, l)) return q({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let u = ns(t.initialHistory), d = await cn(o, {
				name: n,
				email: l,
				customer_code: await tt(r),
				note: D(u),
				total_points: u.listened.length
			});
			Y(a);
			let f = await at({
				cid: d.id,
				u: i,
				name: d.name,
				exp: Date.now() + k * 1e3
			}, c);
			return q({ user: Q(d) }, 201, { setCookie: A(f, s) });
		}
		if (i === "/api/auth/login" && a === "POST") {
			let t = await $(e);
			if (!t) return q({ error: "Solicitud inválida." }, 400);
			let n = v(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!y(n) || !S(r)) return q({ error: "Usuario o clave incorrectos." }, 401);
			let i = b(n), a = `login:${J(e)}:${i}`;
			if (!ts(a)) return q({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = await on(o, x(n)), u = l ? await nt(r, l.customer_code) : !1;
			if (!l || !u) return q({ error: "Usuario o clave incorrectos." }, 401);
			Y(a);
			let d = await at({
				cid: l.id,
				u: i,
				name: l.name,
				exp: Date.now() + k * 1e3
			}, c);
			return q({ user: Q(l) }, 200, { setCookie: A(d, s) });
		}
		if (i === "/api/account/me" && a === "GET") {
			let t = ct(e.headers.get("cookie"));
			if (!t) return q({
				authenticated: !1,
				user: null
			});
			let n = await ot(t, c);
			if (!n) return q({
				authenticated: !1,
				user: null
			}, 200, { setCookies: j(s) });
			let r = await sn(o, n.cid);
			return r ? q({
				authenticated: !0,
				user: Q(r)
			}) : q({
				authenticated: !1,
				user: null
			}, 200, { setCookies: j(s) });
		}
		if (i === "/api/account/sync" && a === "POST") {
			let t = ct(e.headers.get("cookie")), n = t ? await ot(t, c) : null;
			if (!n) return q({ error: "Sesión no válida o expirada." }, 401);
			let r = await $(e);
			if (!r) return q({ error: "Solicitud inválida." }, 400);
			let i = await sn(o, n.cid);
			if (!i) return q({ error: "La cuenta ya no existe." }, 401, { setCookies: j(s) });
			let a = te(i.note), l = Array.isArray(r.listened) ? ne(a.listened, C(r.listened)) : a.listened, u = Array.isArray(r.downloaded) ? ne(a.downloaded, C(r.downloaded)) : a.downloaded, d = Array.isArray(r.saved) ? C(r.saved) : a.saved, f = +(r.incrementPoints === 1), p = typeof i.total_points == "number" && Number.isFinite(i.total_points) ? Math.max(0, Math.round(i.total_points)) : a.listened.length, m = Math.max(p + f, l.length), h = D({
				listened: l,
				saved: d,
				downloaded: u
			});
			return q({ user: Q(await cn(o, {
				id: i.id,
				name: i.name,
				email: i.email || x(i.name),
				customer_code: i.customer_code,
				note: h,
				total_points: m
			})) });
		}
		return q({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof M ? q({ error: e.message }, e.status) : q({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var as = { async fetch(e, t, n) {
	return new URL(e.url).pathname.startsWith("/api/") ? is(e, t, n) : t.ASSETS.fetch(e);
} };
export { as as default };
