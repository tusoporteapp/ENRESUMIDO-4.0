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
		let m = f(o, "enclosure", "type") || "audio/mp4", h = Number.parseInt(f(o, "enclosure", "length") || "0", 10), g = i(d(o, "description") || d(o, "itunes:summary")), { category: _, cleanTitle: b } = c(s), { category: C, cleanParagraphs: w } = l(g), T = w.join(" "), E = _ ?? C ?? u(b, T), D = n(d(o, "guid")) || `ep-${t + 1}`, O = d(o, "pubDate"), k = O ? Date.parse(O) : NaN, ee = Number.isNaN(k) ? 0 : k, A = a(d(o, "itunes:duration")), te = r(f(o, "itunes:image", "href")) || v, ne = r(d(o, "link")), re = n(d(o, "dc:creator") || y.author || "EnResumido");
		S.push({
			id: D,
			editionNumber: x - t,
			title: b,
			summary: T,
			paragraphs: w.length > 0 ? w : [T || "Resumen en audio de EnResumido."],
			audioUrl: p,
			audioType: m,
			audioBytes: Number.isFinite(h) ? h : 0,
			imageUrl: te,
			episodeUrl: ne,
			pubDate: O,
			pubTimestamp: ee,
			durationSeconds: A,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(A),
			author: re,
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
function k(e) {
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
function ee(e, t) {
	return w([...e, ...t]);
}
// server/authCrypto.ts
var A = new TextEncoder(), te = new TextDecoder(), ne = 1e5, re = 4, ie = 18, ae = "enresumido_session", oe = `__Host-${ae}`, j = 2592e3;
function M(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function se(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function ce(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function le(e, t) {
	let n = await crypto.subtle.importKey("raw", A.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: ne,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function ue(e) {
	let t = new Uint8Array(re);
	crypto.getRandomValues(t);
	let n = await le(e, t);
	return `v1:${M(t)}:${M(n)}`;
}
async function de(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = se(n[1]), r = se(n[2]);
		return t.length !== re || r.length !== ie ? !1 : ce(await le(e, t), r);
	} catch {
		return !1;
	}
}
function et(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function tt(e) {
	return crypto.subtle.importKey("raw", A.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function nt(e, t) {
	let n = M(A.encode(JSON.stringify(e))), r = await tt(t), i = await crypto.subtle.sign("HMAC", r, A.encode(n));
	return `${n}.${M(new Uint8Array(i))}`;
}
async function rt(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await tt(t);
		if (!ce(se(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, A.encode(e))))) return null;
		let a = JSON.parse(te.decode(se(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function it(e, t) {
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
function at(e, t) {
	return e ? t ? it(e, t) : it(e, "__Host-enresumido_session") ?? it(e, "enresumido_session") : null;
}
function N(e, t) {
	let n = [
		`${t ? oe : ae}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${j}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function P(e) {
	let t = [`${ae}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${oe}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var ot = "https://api.loyverse.com/v1.0", st = 1e4, ct = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, F = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function lt(e) {
	let t = e?.trim();
	if (!t) throw new F(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function I(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function ut(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new F(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !ct.test(n)) throw new F(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = I(e.id, 128), a = I(e.phone_number, 32), o = I(e.note, 255), s = I(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function dt(e) {
	return e === 401 || e === 403 ? new F(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new F(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new F(400, "Los datos enviados no son válidos.") : new F(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function en(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(st)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new F(504, "Tiempo de espera agotado al conectar con el servidor.") : new F(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function tn(e, t, n = fetch) {
	let r = lt(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !ct.test(i)) throw new F(400, "El correo electrónico no tiene un formato válido.");
	let a = await en(n, `${ot}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw dt(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function nn(e, t, n = fetch) {
	let r = lt(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new F(400, "Identificador de cliente inválido.");
	let a = await en(n, `${ot}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw dt(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function rn(e, t, n = fetch) {
	let r = lt(e), i = ut(t), a = await en(n, `${ot}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw dt(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new F(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
// server/socialStore.ts
var an = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Libros"
]);
function L(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var on = 3, sn = 4.2, cn = 80, ln = 8192;
function R(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + on * sn) / (n + on) * 100) / 100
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
function un(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > ln) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function dn(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function er(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!an.has(n)) return { error: "Selecciona una categoría válida." };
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
function tr(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(V(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${cn})`).run();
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
				e.episode_id && t > 0 && (f[e.episode_id] = R(Number(e.total ?? 0), t));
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
				stats: R(Number(c?.total ?? a), Number(c?.cnt ?? 1))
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
			let s = V(), c = Date.now();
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
				category: an.has(e.category) ? e.category : "Libros",
				note: e.note || "",
				userId: e.user_id,
				username: e.username,
				createdAt: Number(e.created_at),
				voteCount: Number(e.vote_count ?? 0),
				votedByMe: a.has(e.id)
			}));
		},
		async createTopicRequest({ title: t, category: n, note: r, userId: i, username: a }) {
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = L(t);
			for (let e of o.results ?? []) if (L(e.title) === s) return { duplicate: !0 };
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
var nr = 6e4, rr = 1e4, ir = 2e4, ar = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", or = "entry.385648377", sr = 15, cr = 3e5, lr = 12e3, ur = 8, dr = 6e5, ei = 20, ti = 6e4, H = 500, ni = 16384, U = null, ri = 0, W = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Map(), K = /* @__PURE__ */ new Map(), ii = function() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = /* @__PURE__ */ new Map(), a = [], o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
	function c(e) {
		r.unshift({
			...e,
			id: V(),
			createdAt: Date.now()
		}), r.length > cn && (r.length = cn);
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
				l[e] = R(n, t.size);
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
			return a || (a = /* @__PURE__ */ new Set(), e.set(t, a)), a.has(n) ? (a.delete(n), o = !1) : (a.add(n), o = !0, r && c({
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
			return a || (a = /* @__PURE__ */ new Set(), t.set(e, a)), a.has(n) ? (a.delete(n), o = !1) : (a.add(n), o = !0, c({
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
			return i >= 4 && c({
				eventType: "rating",
				episodeId: e,
				episodeTitle: a,
				username: r,
				rating: i
			}), {
				episodeId: e,
				rating: i,
				stats: R(s, o.size)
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
				id: V(),
				episodeId: e,
				userId: t,
				username: n,
				body: r,
				createdAt: Date.now()
			};
			return a.push(o), c({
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
			let a = L(e);
			for (let e of o.values()) if (L(e.title) === a) return { duplicate: !0 };
			let c = V(), l = {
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
		}
	};
}();
function q(e) {
	return e.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/cfk_[A-Za-z0-9_-]{12,}/g, "[REDACTED_CF_KEY]").replace(/(__Host-)?enresumido_session=[^;\s"']+/gi, "$1enresumido_session=[REDACTED]").replace(/("pin"\s*:\s*)"[^"]*"/gi, "$1\"[REDACTED]\"").replace(/\b(pin=)[^&\s]+/gi, "$1[REDACTED]");
}
function ai(e) {
	let t = Date.now();
	if (K.size > H) for (let [e, n] of K) n.resetAt <= t && K.delete(e);
	let n = K.get(e);
	return !n || n.resetAt <= t ? (K.set(e, {
		count: 1,
		resetAt: t + cr
	}), !0) : n.count >= sr ? !1 : (n.count += 1, !0);
}
function oi(e, t) {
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
	return p && D.push("", "[STACK TRACE]", p), T && D.push("", "[DETALLE TÉCNICO EXTRA]", T), E && D.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", E), D.join("\n").slice(0, lr);
}
function si(e) {
	return e.DB ? tr(e.DB) : ii;
}
function ci(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function J(e, t = 200, n) {
	let r = ci({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function li(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function ui(e, t, n, r) {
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
function di(e) {
	if (!(W.size <= H)) {
		for (let [t, n] of W) n.resetAt <= e && W.delete(t);
		if (W.size > H) {
			let e = W.size - H, t = 0;
			for (let n of W.keys()) if (W.delete(n), (t += 1) >= e) break;
		}
	}
}
function ea(e) {
	let t = Date.now();
	di(t);
	let n = W.get(e);
	return !n || n.resetAt <= t ? (W.set(e, {
		count: 1,
		resetAt: t + dr
	}), !0) : n.count >= ur ? !1 : (n.count += 1, !0);
}
function ta(e) {
	W.delete(e);
}
function X(e) {
	let t = Date.now();
	if (G.size > H) for (let [e, n] of G) n.resetAt <= t && G.delete(e);
	let n = G.get(e);
	return !n || n.resetAt <= t ? (G.set(e, {
		count: 1,
		resetAt: t + ti
	}), !0) : n.count >= ei ? !1 : (n.count += 1, !0);
}
async function Z(e, t) {
	let n = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!n) return null;
	let r = at(e.headers.get("cookie"));
	if (!r) return null;
	let i = await rt(r, et(n, t.SESSION_SECRET));
	return i ? {
		userId: i.cid,
		username: i.name
	} : null;
}
function Q(e) {
	let t = k(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: v(r),
		history: t
	};
}
function na(e) {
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
		if (t && Number.parseInt(t, 10) > ni) return null;
		let n = await e.text();
		if (n.length > ni) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function ra(t = !1) {
	let n = Date.now();
	if (!t && U && n - ri < nr) return U;
	try {
		let r = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		t && (r["Cache-Control"] = "no-cache", r.Pragma = "no-cache");
		let i = await fetch(e, {
			headers: r,
			signal: AbortSignal.timeout(rr)
		});
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = p(await i.text(), e);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return U = a, ri = n, a;
	} catch (e) {
		if (U) return U;
		throw e;
	}
}
async function ia(e, t) {
	let n = new URL(e.url), { pathname: r } = n, i = e.method.toUpperCase(), a = t.LOYVERSE_API_TOKEN?.trim() || "", o = li(e, n);
	if (ui(e, n, r, i)) return J({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (r === "/api/health" && i === "GET") return J({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!a,
			socialDb: !!t.DB
		}
	});
	if (r === "/api/telemetry/bug" && i === "POST") {
		if (!ai(`bug:${Y(e)}`)) return J({ error: "Límite de reportes alcanzado." }, 429);
		let n = await $(e);
		if (!n) return J({ error: "Reporte inválido." }, 400);
		let r = typeof n.type == "string" ? n.type.trim() : "", i = typeof n.message == "string" ? n.message.trim() : "";
		if (!r || r.length > 60 || !i || i.length > 2e3) return J({ error: "Faltan campos obligatorios del reporte." }, 400);
		let a = oi(n, e), o = !1;
		if (t.DISABLE_BUG_FORWARDING) o = !0;
		else try {
			let e = new URLSearchParams();
			e.set(or, a), o = (await fetch(ar, {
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
	if (r === "/api/feed" && i === "GET") {
		let e = n.searchParams.get("refresh") === "1", t = globalThis.caches?.default, r = new Request(new URL("/api/feed?v=2", n.origin).toString(), { method: "GET" });
		if (!e && t) try {
			let e = await t.match(r);
			if (e) return e;
		} catch {}
		try {
			let n = await ra(e), i = {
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
			}, a = new Response(JSON.stringify(i), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=60, s-maxage=120, stale-while-revalidate=300",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (t) try {
				await t.put(r, a.clone());
			} catch {}
			return a;
		} catch {
			return J({ error: "No se pudo cargar el catálogo de EnResumido. Inténtalo de nuevo." }, 502);
		}
	}
	if (r === "/api/stream" && i === "GET") {
		if (a) {
			let n = et(a, t.SESSION_SECRET), r = at(e.headers.get("cookie"));
			if (!(r && await rt(r, n))) return J({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let r = n.searchParams.get("id")?.trim();
		if (!r) return J({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await ra(!1)).episodes.find((e) => e.id === r);
			if (!e) return J({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(ir)
			});
			if (!t.ok || !t.body) return J({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let n = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (n && !n.startsWith("audio/") && n !== "application/octet-stream") return J({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = ci({
				"Content-Type": n || e.audioType || "audio/mp4",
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
	if (r === "/api/auth/logout" && i === "POST") return J({ ok: !0 }, 200, {
		setCookies: P(o),
		clearSiteData: !0
	});
	if (r.startsWith("/api/social/")) {
		let a = si(t), o = Y(e);
		if (r === "/api/social/summary" && i === "GET") {
			let n = await Z(e, t);
			return J(await a.getSocialSummary(n?.userId ?? null));
		}
		if (r === "/api/social/likes" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!X(`like:${n.userId}:${o}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = z(r?.episodeId);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			let s = B(r?.episodeTitle);
			return J(await a.toggleEpisodeLike(i, n.userId, n.username, s));
		}
		if (r === "/api/social/recommendations" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!X(`rec:${n.userId}:${o}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = z(r?.episodeId);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			let s = B(r?.episodeTitle);
			return J(await a.toggleEpisodeRecommendation(i, n.userId, n.username, s));
		}
		if (r === "/api/social/ratings" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!X(`rate:${n.userId}:${o}`)) return J({ error: "Espera un momento antes de volver a valorar." }, 429);
			let r = await $(e), i = z(r?.episodeId), s = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(r?.rating);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			if (s === null) return J({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let c = B(r?.episodeTitle);
			return J(await a.rateEpisode(i, n.userId, n.username, s, c));
		}
		if (r === "/api/social/activity" && i === "GET") {
			let e = globalThis.caches?.default, t = new Request(new URL("/api/social/activity?v=1", n.origin).toString(), { method: "GET" });
			if (e) try {
				let n = await e.match(t);
				if (n) return n;
			} catch {}
			let r = await a.listRecentActivity(20), i = JSON.stringify({
				events: r,
				serverTime: Date.now()
			}), o = new Response(i, {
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
		if (r === "/api/social/comments" && i === "GET") {
			let e = z(n.searchParams.get("episodeId"));
			return e ? J({ comments: await a.listEpisodeComments(e, 50) }) : J({ error: "Episodio inválido." }, 400);
		}
		if (r === "/api/social/comments" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para comentar." }, 401);
			if (!X(`comment:${n.userId}:${o}`)) return J({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let r = await $(e), i = z(r?.episodeId), s = dn(r?.body);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			if (!s) return J({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let c = B(r?.episodeTitle);
			return J(await a.addEpisodeComment({
				episodeId: i,
				userId: n.userId,
				username: n.username,
				body: s,
				episodeTitle: c
			}), 201);
		}
		if (r === "/api/social/comments" && i === "DELETE") {
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let i = n.searchParams.get("id")?.trim();
			if (!i) return J({ error: "Falta el ID del comentario." }, 400);
			let o = await a.deleteEpisodeComment(i, r.userId);
			return o.deleted ? J(o) : J({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (r === "/api/social/requests" && i === "GET") {
			let n = await Z(e, t);
			return J({ requests: await a.listTopicRequests(n?.userId ?? null, 60) });
		}
		if (r === "/api/social/requests" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!X(`request:${n.userId}:${o}`)) return J({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let r = await $(e);
			if (!r) return J({ error: "Solicitud inválida." }, 400);
			let i = er(r);
			if ("error" in i) return J({ error: i.error }, 400);
			let s = await a.createTopicRequest({
				...i,
				userId: n.userId,
				username: n.username
			});
			return s.duplicate ? J({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409) : J({ request: s.request }, 201);
		}
		if (r === "/api/social/requests/vote" && i === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para votar." }, 401);
			if (!X(`vote:${n.userId}:${o}`)) return J({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let r = await $(e), i = typeof r?.requestId == "string" ? r.requestId.trim() : "";
			if (!i) return J({ error: "Pedido inválido." }, 400);
			let s = await a.toggleTopicVote(i, n.userId);
			return s ? J(s) : J({ error: "El pedido ya no existe." }, 404);
		}
		if (r === "/api/social/requests" && i === "DELETE") {
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let i = n.searchParams.get("id")?.trim();
			if (!i) return J({ error: "Falta el ID del pedido." }, 400);
			let o = await a.deleteTopicRequest(i, r.userId);
			return o.deleted ? J(o) : J({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return J({ error: "Ruta social no encontrada." }, 404);
	}
	if (r === "/api/account/taste") {
		let n = await Z(e, t);
		if (!n) return J({ error: "Inicia sesión para sincronizar tus gustos." }, 401);
		let r = si(t);
		if (i === "GET") {
			let e = await r.getUserTasteProfile(n.userId);
			return J({ profile: e ? JSON.parse(e) : null });
		}
		if (i === "POST") {
			let t = Y(e);
			if (!X(`taste:${n.userId}:${t}`)) return J({ error: "Demasiadas sincronizaciones seguidas." }, 429);
			let i = un((await $(e))?.profile);
			return i ? (await r.saveUserTasteProfile(n.userId, i), J({ ok: !0 })) : J({ error: "Perfil de gustos inválido." }, 400);
		}
		return J({ error: "Método no permitido." }, 405);
	}
	if (!a) return r.startsWith("/api/auth/") || r.startsWith("/api/account/") ? J({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : J({ error: "Ruta API no encontrada." }, 404);
	let s = et(a, t.SESSION_SECRET);
	try {
		if (r === "/api/auth/continue" && i === "POST") {
			let t = await $(e);
			if (!t) return J({ error: "Solicitud inválida." }, 400);
			let n = y(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!b(n)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!C(r)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = x(n), c = `cont:${Y(e)}:${i}`;
			if (!ea(c)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = S(n), u = await tn(a, l);
			if (u) {
				if (!await de(r, u.customer_code)) return J({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${n.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				ta(c);
				let e = await nt({
					cid: u.id,
					u: i,
					name: u.name,
					exp: Date.now() + j * 1e3
				}, s);
				return J({
					user: Q(u),
					created: !1
				}, 200, { setCookie: N(e, o) });
			}
			let d = na(t.initialHistory), f = await rn(a, {
				name: n,
				email: l,
				customer_code: await ue(r),
				note: O(d),
				total_points: d.listened.length
			});
			ta(c);
			let p = await nt({
				cid: f.id,
				u: i,
				name: f.name,
				exp: Date.now() + j * 1e3
			}, s);
			return J({
				user: Q(f),
				created: !0
			}, 201, { setCookie: N(p, o) });
		}
		if (r === "/api/auth/register" && i === "POST") {
			let t = await $(e);
			if (!t) return J({ error: "Solicitud inválida." }, 400);
			let n = y(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!b(n)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!C(r)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = x(n), c = `reg:${Y(e)}:${i}`;
			if (!ea(c)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = S(n);
			if (await tn(a, l)) return J({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let u = na(t.initialHistory), d = await rn(a, {
				name: n,
				email: l,
				customer_code: await ue(r),
				note: O(u),
				total_points: u.listened.length
			});
			ta(c);
			let f = await nt({
				cid: d.id,
				u: i,
				name: d.name,
				exp: Date.now() + j * 1e3
			}, s);
			return J({ user: Q(d) }, 201, { setCookie: N(f, o) });
		}
		if (r === "/api/auth/login" && i === "POST") {
			let t = await $(e);
			if (!t) return J({ error: "Solicitud inválida." }, 400);
			let n = y(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!b(n) || !C(r)) return J({ error: "Usuario o clave incorrectos." }, 401);
			let i = x(n), c = `login:${Y(e)}:${i}`;
			if (!ea(c)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = await tn(a, S(n)), u = l ? await de(r, l.customer_code) : !1;
			if (!l || !u) return J({ error: "Usuario o clave incorrectos." }, 401);
			ta(c);
			let d = await nt({
				cid: l.id,
				u: i,
				name: l.name,
				exp: Date.now() + j * 1e3
			}, s);
			return J({ user: Q(l) }, 200, { setCookie: N(d, o) });
		}
		if (r === "/api/account/me" && i === "GET") {
			let t = at(e.headers.get("cookie"));
			if (!t) return J({
				authenticated: !1,
				user: null
			});
			let n = await rt(t, s);
			if (!n) return J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: P(o) });
			let r = await nn(a, n.cid);
			return r ? J({
				authenticated: !0,
				user: Q(r)
			}) : J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: P(o) });
		}
		if (r === "/api/account/sync" && i === "POST") {
			let t = at(e.headers.get("cookie")), n = t ? await rt(t, s) : null;
			if (!n) return J({ error: "Sesión no válida o expirada." }, 401);
			let r = await $(e);
			if (!r) return J({ error: "Solicitud inválida." }, 400);
			let i = await nn(a, n.cid);
			if (!i) return J({ error: "La cuenta ya no existe." }, 401, { setCookies: P(o) });
			let c = k(i.note), l = Array.isArray(r.listened) ? ee(c.listened, w(r.listened)) : c.listened, u = Array.isArray(r.downloaded) ? ee(c.downloaded, w(r.downloaded)) : c.downloaded, d = Array.isArray(r.saved) ? w(r.saved) : c.saved, f = +(r.incrementPoints === 1), p = typeof i.total_points == "number" && Number.isFinite(i.total_points) ? Math.max(0, Math.round(i.total_points)) : c.listened.length, m = Math.max(p + f, l.length), h = O({
				listened: l,
				saved: d,
				downloaded: u
			});
			return J({ user: Q(await rn(a, {
				id: i.id,
				name: i.name,
				email: i.email || S(i.name),
				customer_code: i.customer_code,
				note: h,
				total_points: m
			})) });
		}
		return J({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof F ? J({ error: e.message }, e.status) : J({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var aa = { async fetch(e, t) {
	return new URL(e.url).pathname.startsWith("/api/") ? ia(e, t) : t.ASSETS.fetch(e);
} };
export { aa as default };
