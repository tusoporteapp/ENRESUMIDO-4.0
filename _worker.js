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
		let m = f(o, "enclosure", "type") || "audio/mp4", h = Number.parseInt(f(o, "enclosure", "length") || "0", 10), g = i(d(o, "description") || d(o, "itunes:summary")), { category: _, cleanTitle: b } = c(s), { category: C, cleanParagraphs: w } = l(g), T = w.join(" "), E = _ ?? C ?? u(b, T), D = n(d(o, "guid")) || `ep-${t + 1}`, O = d(o, "pubDate"), k = O ? Date.parse(O) : NaN, ee = Number.isNaN(k) ? 0 : k, A = a(d(o, "itunes:duration")), te = r(f(o, "itunes:image", "href")) || v, ne = r(d(o, "link")), j = n(d(o, "dc:creator") || y.author || "EnResumido");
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
			author: j,
			category: E
		});
	}), {
		channel: y,
		episodes: S,
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
// src/utils/listenTogether.ts
var m = [
	"🔥",
	"🤯",
	"🧠",
	"❤️",
	"😂"
], h = /^[A-Z2-9]{6,12}$/;
new Set(m);
function g(e) {
	if (!e) return null;
	let t = e.trim().toUpperCase();
	return h.test(t) ? t : null;
}
// src/utils/loyalty.ts
var _ = 255, v = /^[\p{L}\p{N}._\- ]{3,24}$/u, y = /^\d{4}$/, b = [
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
function x(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = b[0];
	for (let e of b) t >= e.min && (n = e);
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
function S(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function C(e) {
	let t = S(e);
	return v.test(t);
}
function w(e) {
	let t = S(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = S(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function T(e) {
	return `u.${w(e)}@enresumido.app`;
}
function E(e) {
	return typeof e == "string" && y.test(e);
}
function D(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function O(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function k(e) {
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
function ee(e, t, n) {
	return `v1|L:${O(e)}|S:${O(t)}|D:${O(n)}`;
}
function A(e) {
	let t = D(e.listened), n = D(e.saved), r = D(e.downloaded), i = ee(t, n, r);
	for (; i.length > _;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = ee(t, n, r);
	}
	return i.slice(0, _);
}
function te(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = k(t.slice(2)) : t.startsWith("S:") ? r = k(t.slice(2)) : t.startsWith("D:") && (i = k(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function ne(e, t) {
	return D([...e, ...t]);
}
// server/authCrypto.ts
var j = new TextEncoder(), re = new TextDecoder(), ie = 1e5, ae = 4, oe = 18, se = "enresumido_session", ce = `__Host-${se}`, le = 2592e3;
function ue(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function de(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function et(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function tt(e, t) {
	let n = await crypto.subtle.importKey("raw", j.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: ie,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function nt(e) {
	let t = new Uint8Array(ae);
	crypto.getRandomValues(t);
	let n = await tt(e, t);
	return `v1:${ue(t)}:${ue(n)}`;
}
async function rt(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = de(n[1]), r = de(n[2]);
		return t.length !== ae || r.length !== oe ? !1 : et(await tt(e, t), r);
	} catch {
		return !1;
	}
}
function it(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function at(e) {
	return crypto.subtle.importKey("raw", j.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function ot(e, t) {
	let n = ue(j.encode(JSON.stringify(e))), r = await at(t), i = await crypto.subtle.sign("HMAC", r, j.encode(n));
	return `${n}.${ue(new Uint8Array(i))}`;
}
async function st(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await at(t);
		if (!et(de(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, j.encode(e))))) return null;
		let a = JSON.parse(re.decode(de(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function ct(e, t) {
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
function lt(e, t) {
	return e ? t ? ct(e, t) : ct(e, "__Host-enresumido_session") ?? ct(e, "enresumido_session") : null;
}
function ut(e, t) {
	let n = [
		`${t ? ce : se}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${le}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function dt(e) {
	let t = [`${se}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${ce}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var en = "https://api.loyverse.com/v1.0", tn = 1e4, nn = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, M = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function rn(e) {
	let t = e?.trim();
	if (!t) throw new M(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function an(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function on(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new M(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !nn.test(n)) throw new M(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = an(e.id, 128), a = an(e.phone_number, 32), o = an(e.note, 255), s = an(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function sn(e) {
	return e === 401 || e === 403 ? new M(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new M(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new M(400, "Los datos enviados no son válidos.") : new M(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function cn(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(tn)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new M(504, "Tiempo de espera agotado al conectar con el servidor.") : new M(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function ln(e, t, n = fetch) {
	let r = rn(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !nn.test(i)) throw new M(400, "El correo electrónico no tiene un formato válido.");
	let a = await cn(n, `${en}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw sn(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function un(e, t, n = fetch) {
	let r = rn(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new M(400, "Identificador de cliente inválido.");
	let a = await cn(n, `${en}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw sn(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function dn(e, t, n = fetch) {
	let r = rn(e), i = on(t), a = await cn(n, `${en}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw sn(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new M(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
var er = new Set([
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
function tr(e) {
	return typeof e == "string" && er.has(e);
}
var nr = /* @__PURE__ */ new Set(["miguel", "enresumido"]);
function N(e) {
	return e ? nr.has(e.trim().toLowerCase()) : !1;
}
var rr = [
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
function ir(e) {
	let t = new Date(e), n = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())), r = n.getUTCDay() || 7;
	n.setUTCDate(n.getUTCDate() + 4 - r);
	let i = new Date(Date.UTC(n.getUTCFullYear(), 0, 1)), a = Math.ceil(((n.getTime() - i.getTime()) / 864e5 + 1) / 7);
	return {
		year: n.getUTCFullYear(),
		week: a
	};
}
function ar(e = Date.now()) {
	let { year: t, week: n } = ir(e), r = String(n).padStart(2, "0"), i = rr[(t * 53 + n) % rr.length] ?? rr[0];
	return {
		topicId: `week-${t}-${r}`,
		question: i.question,
		subtitle: i.subtitle
	};
}
// src/utils/pixelAvatar.ts
function or(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function sr(e) {
	return typeof e == "string" && /^[A-Za-z0-9_-]{3,48}$/.test(e.trim());
}
function P(e) {
	return `px_${or((e || "oyente").trim()).toString(36).padStart(7, "0")}`;
}
// server/socialStore.ts
var cr = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Libros"
]);
function F(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var lr = 3, ur = 4.2, dr = 80, ei = 8192, I = 15e4, ti = 18e5;
function ni(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 8 || t.length > 80 ? null : /^[A-Za-z0-9_-]+$/.test(t) ? t : null;
}
function ri(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return sr(t) ? t : null;
}
function ii(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length > 90 ? null : t;
}
function ai(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 240 ? null : t;
}
function oi(e) {
	let t = new Date(e);
	return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`;
}
function si(e, t, n) {
	let r = oi(n), i = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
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
function ci(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + lr * ur) / (n + lr) * 100) / 100
	};
}
function L(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function R(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 140) : "";
}
function li(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > ei) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function ui(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function di(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length < 2 || t.length > 180 ? null : t;
}
function ea(e) {
	if (typeof e != "number" || !Number.isFinite(e)) return null;
	let t = Math.floor(e);
	return t < 0 || t > 86400 ? null : t;
}
function ta(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) typeof n == "string" && cr.has(n) && !t.includes(n) && t.push(n);
	return t;
}
function na(e) {
	if (!e) return [];
	try {
		return ta(JSON.parse(e));
	} catch {
		return [];
	}
}
function ra(e, t) {
	let n = F(e).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(), r = F(t).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
	if (r.length < 4 || n.length < 4) return !1;
	if (n.includes(r) || r.length >= 6 && r.includes(n)) return !0;
	let i = r.split(" ").filter((e) => e.length >= 4);
	if (i.length === 0) return !1;
	let a = new Set(n.split(" ")), o = 0;
	for (let e of i) a.has(e) && (o += 1);
	return i.length >= 2 && o === i.length;
}
function ia(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!cr.has(n)) return { error: "Selecciona una categoría válida." };
	let r = typeof e.note == "string" ? e.note.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim() : "";
	return r.length > 160 ? { error: "La nota opcional no puede superar los 160 caracteres." } : {
		title: t,
		category: n,
		note: r
	};
}
function z() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function aa(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(z(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${dr})`).run();
		} catch {}
	}
	return {
		async getSocialSummary(t) {
			let n = Date.now() - I, [r, i, a, o, s, c, l, u, d, f, p, m, h] = await Promise.all([
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_likes GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_comments GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_recommendations GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings GROUP BY episode_id").all(),
				t ? e.prepare("SELECT episode_id FROM episode_likes WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id FROM episode_recommendations WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id, rating FROM episode_ratings WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, avatar_seed FROM community_profiles LIMIT 500").all().catch(() => ({ results: [] })),
				e.prepare("SELECT episode_id, reaction, COUNT(*) AS cnt FROM episode_reactions GROUP BY episode_id, reaction").all().catch(() => ({ results: [] })),
				t ? e.prepare("SELECT episode_id, reaction FROM episode_reactions WHERE user_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT following_id FROM user_follows WHERE follower_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT favorite_user_id FROM user_favorites WHERE user_id = ? ORDER BY created_at DESC").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })
			]), g = {};
			for (let e of r.results ?? []) e.episode_id && Number(e.cnt) > 0 && (g[e.episode_id] = Number(e.cnt));
			let _ = {};
			for (let e of i.results ?? []) e.episode_id && Number(e.cnt) > 0 && (_[e.episode_id] = Number(e.cnt));
			let v = {};
			for (let e of a.results ?? []) e.episode_id && Number(e.cnt) > 0 && (v[e.episode_id] = Number(e.cnt));
			let y = {};
			for (let e of o.results ?? []) {
				let t = Number(e.cnt ?? 0);
				e.episode_id && t > 0 && (y[e.episode_id] = ci(Number(e.total ?? 0), t));
			}
			let b = [];
			for (let e of s.results ?? []) e.episode_id && b.push(e.episode_id);
			let x = [];
			for (let e of c.results ?? []) e.episode_id && x.push(e.episode_id);
			let S = {};
			for (let e of l.results ?? []) e.episode_id && Number(e.rating) >= 1 && Number(e.rating) <= 5 && (S[e.episode_id] = Number(e.rating));
			let C = {};
			for (let e of u.results ?? []) e.episode_id && Number(e.cnt) > 0 && (C[e.episode_id] = Number(e.cnt));
			let w = {};
			for (let e of d.results ?? []) e.user_id && e.avatar_seed && (w[e.user_id] = e.avatar_seed);
			let T = {};
			for (let e of f.results ?? []) if (e.episode_id && tr(e.reaction) && Number(e.cnt) > 0) {
				let t = T[e.episode_id] ?? {};
				t[e.reaction] = Number(e.cnt), T[e.episode_id] = t;
			}
			let E = {};
			for (let e of p.results ?? []) if (e.episode_id && tr(e.reaction)) {
				let t = E[e.episode_id] ?? [];
				t.includes(e.reaction) || t.push(e.reaction), E[e.episode_id] = t;
			}
			let D = [];
			for (let e of m.results ?? []) e.following_id && D.push(e.following_id);
			let O = [];
			for (let e of h.results ?? []) e.favorite_user_id && O.push(e.favorite_user_id);
			return {
				likesByEpisode: g,
				commentsByEpisode: _,
				recommendationsByEpisode: v,
				ratingsByEpisode: y,
				likedEpisodeIds: b,
				recommendedEpisodeIds: x,
				myRatingsByEpisode: S,
				liveListenersByEpisode: C,
				avatarByUserId: w,
				registeredCount: (d.results ?? []).length,
				reactionsByEpisode: T,
				myReactionsByEpisode: E,
				followingIds: D,
				favoriteUserIds: O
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
				stats: ci(Number(c?.total ?? a), Number(c?.cnt ?? 1))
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
			let u = z(), d = Date.now();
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
				category: cr.has(e.category) ? e.category : "Libros",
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
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = F(t);
			for (let e of o.results ?? []) if (F(e.title) === s) return { duplicate: !0 };
			let c = z(), l = Date.now();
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
				categories: na(n.categories_json),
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
				categories: na(e.categories_json),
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
				categories: na(e.categories_json),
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
			let o = z(), s = Date.now();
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
				category: cr.has(e.category) ? e.category : "Libros"
			}));
		},
		async markTopicRequestFulfilled(t, n) {
			await e.prepare("UPDATE topic_requests SET fulfilled_episode_id = ? WHERE id = ?").bind(n, t).run();
		},
		async listTopicRequestVoterIds(t) {
			return ((await e.prepare("SELECT user_id FROM topic_votes WHERE request_id = ? LIMIT 100").bind(t).all()).results ?? []).map((e) => e.user_id).filter(Boolean);
		},
		async setLiveListener({ sessionKey: t, episodeId: n, active: r, nowMs: i }) {
			let a = i ?? Date.now(), o = a - I;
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
			let n = (t ?? Date.now()) - I;
			try {
				let t = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all(), r = {};
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (r[e.episode_id] = Number(e.cnt));
				return r;
			} catch {
				return {};
			}
		},
		async upsertCommunityProfile({ userId: t, username: n, avatarSeed: r, currentEpisodeId: i, currentEpisodeTitle: a, markActive: o = !0, nowMs: s }) {
			let c = s ?? Date.now(), l = r && sr(r) ? r.trim() : P(t || n), u = n.trim().slice(0, 40) || "Oyente", d = i !== void 0, f = d ? i : null, p = d && a ? a.slice(0, 140) : null;
			try {
				if (d) {
					let n = 1, r = oi(c);
					if (o && f) try {
						let i = await e.prepare("SELECT streak_days, last_listen_day FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first(), a = si(Number(i?.streak_days ?? 0), i?.last_listen_day ?? null, c);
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
			let r = n ?? Date.now(), i = Math.max(1, Math.min(200, Math.floor(t))), a = r - I;
			try {
				let [t, n] = await Promise.all([e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first(), e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, bio, streak_days\n               FROM community_profiles\n               ORDER BY last_active_at DESC\n               LIMIT ?").bind(i).all().catch(() => e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at\n                   FROM community_profiles\n                   ORDER BY last_active_at DESC\n                   LIMIT ?").bind(i).all())]), r = (n.results ?? []).map((e) => {
					let t = Number(e.last_active_at);
					return {
						userId: e.user_id,
						username: e.username,
						avatarSeed: e.avatar_seed || P(e.user_id),
						currentEpisodeId: e.current_episode_id,
						currentEpisodeTitle: e.current_episode_title,
						isListeningNow: !!(e.current_episode_id && t >= a),
						lastActiveAt: t,
						streakDays: Number(e.streak_days ?? 0),
						bio: e.bio ?? "",
						isHost: N(e.username)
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
			for (let e of l.results ?? []) tr(e.reaction) && Number(e.cnt) > 0 && (u[e.reaction] = Number(e.cnt));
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
			let a = Date.now(), o = n.trim().slice(0, 40) || "Oyente", s = P(t || o);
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
					avatarSeed: a.get(e.user_id) || P(e.user_id || e.username),
					isHost: N(e.username),
					body: e.body,
					createdAt: Number(e.created_at)
				}));
			} catch {
				return [];
			}
		},
		async addClubDebateReply({ topicId: t, userId: n, username: r, body: i }) {
			let a = z(), o = Date.now();
			return await e.prepare("INSERT INTO club_debate_replies (id, topic_id, user_id, username, body, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(a, t, n, r, i, o).run(), {
				id: a,
				topicId: t,
				userId: n,
				username: r,
				avatarSeed: (await e.prepare("SELECT avatar_seed FROM community_profiles WHERE user_id = ? LIMIT 1").bind(n).first().catch(() => null))?.avatar_seed || P(n || r),
				isHost: N(r),
				body: i,
				createdAt: o
			};
		},
		async deleteClubDebateReply(t, n) {
			let r = await e.prepare("DELETE FROM club_debate_replies WHERE id = ? AND user_id = ?").bind(t, n).run();
			return { deleted: Number(r.meta?.changes ?? 0) > 0 };
		},
		async getCommunityHubData(t, n, r) {
			let i = r ?? Date.now(), a = ar(i), o = i - I, [s, c, l, u, d, f, p, m, h, g, _] = await Promise.all([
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
				let t = Number(e.last_active_at ?? 0), n = e.avatar_seed || P(e.user_id || e.username);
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
					isHost: N(t.username),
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
			let ee = (e) => n !== "following" || !!t && k.has(e), A = (c.results ?? []).filter((e) => ee(e.user_id)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || P(e.user_id || e.username),
				isHost: N(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			})), te = (l.results ?? []).filter((e) => ee(e.user_id)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || P(e.user_id || e.username),
				isHost: N(e.username),
				timestampSeconds: Number(e.timestamp_seconds),
				body: e.body,
				createdAt: Number(e.created_at)
			})), ne = (s.results ?? []).map((e) => ({
				id: e.id,
				topicId: e.topic_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || P(e.user_id || e.username),
				isHost: N(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			}));
			return {
				debate: {
					...a,
					replies: ne
				},
				podium: D.slice(0, 5),
				recentComments: A,
				recentNotes: te,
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
			let i = z();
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
			let r = (n ?? Date.now()) - ti;
			try {
				return ((await e.prepare("SELECT id, room_id, episode_id, episode_title, from_user_id, from_username, from_avatar_seed, to_user_id, status, created_at, responded_at\n             FROM room_invites\n             WHERE to_user_id = ? AND status = 'pending' AND created_at >= ?\n             ORDER BY created_at DESC\n             LIMIT 10").bind(t, r).all()).results ?? []).map((e) => ({
					id: e.id,
					roomId: e.room_id,
					episodeId: e.episode_id,
					episodeTitle: e.episode_title,
					fromUserId: e.from_user_id,
					fromUsername: e.from_username,
					fromAvatarSeed: e.from_avatar_seed || P(e.from_user_id || e.from_username),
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
				fromAvatarSeed: o.from_avatar_seed || P(o.from_user_id || o.from_username),
				toUserId: o.to_user_id,
				status: r,
				createdAt: Number(o.created_at),
				respondedAt: a
			}) : null;
		}
	};
}
// server/webPush.ts
var oa = 1e4, sa = 43200, ca = 2048, B = new TextEncoder();
function la(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function ua(e) {
	let t = e.trim();
	if (!t || /[^A-Za-z0-9\-_=]/.test(t)) throw Error("Invalid base64url string");
	let n = t.replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = atob(r), a = new Uint8Array(i.length);
	for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
	return a;
}
function da(...e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function V(e) {
	let t = new Uint8Array(e.byteLength);
	return t.set(e), t.buffer;
}
function eo(e) {
	let t = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!t) return !1;
	let n = t.slice(1).map((e) => Number.parseInt(e, 10));
	if (n.some((e) => e < 0 || e > 255)) return !0;
	let [r, i] = n;
	return r === 0 || r === 10 || r === 127 || r === 169 && i === 254 || r === 172 && i >= 16 && i <= 31 || r === 192 && i === 168 || r === 100 && i >= 64 && i <= 127;
}
function H(e) {
	if (typeof e != "string") return !1;
	let t = e.trim(), n;
	if (!t || t.length > ca) return !1;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	if (n.protocol !== "https:" || n.username || n.password || n.port && n.port !== "443") return !1;
	let r = n.hostname.toLowerCase();
	return !(!r || !r.includes(".") || r.startsWith("[") || r.includes(":") || r === "localhost" || r.endsWith(".localhost") || r.endsWith(".local") || r.endsWith(".internal") || eo(r));
}
function to(e, t) {
	if (typeof e != "string" || typeof t != "string") return !1;
	try {
		let n = ua(e), r = ua(t);
		return n.length === 65 && n[0] === 4 && r.length === 16;
	} catch {
		return !1;
	}
}
async function no(e) {
	let t = ua(e.publicKey);
	if (t.length !== 65 || t[0] !== 4) throw Error("Invalid VAPID public key length");
	let n = la(t.slice(1, 33)), r = la(t.slice(33, 65));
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
async function ro(e, t, n = Math.floor(Date.now() / 1e3)) {
	let r = new URL(e).origin, i = `${la(B.encode(JSON.stringify({
		typ: "JWT",
		alg: "ES256"
	})))}.${la(B.encode(JSON.stringify({
		aud: r,
		exp: n + sa,
		sub: t.subject
	})))}`, a = await no(t);
	return `vapid t=${i}.${la(new Uint8Array(await crypto.subtle.sign({
		name: "ECDSA",
		hash: "SHA-256"
	}, a, V(B.encode(i)))))}, k=${t.publicKey.trim()}`;
}
async function io(e, t, n, r) {
	let i = await crypto.subtle.importKey("raw", V(t), "HKDF", !1, ["deriveBits"]), a = await crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: V(e),
		info: V(n)
	}, i, r * 8);
	return new Uint8Array(a);
}
async function ao(e, t, n) {
	let r = ua(t), i = ua(n);
	if (r.length !== 65 || r[0] !== 4) throw Error("Invalid subscriber p256dh key");
	if (i.length !== 16) throw Error("Invalid subscriber auth secret");
	let a = await crypto.subtle.importKey("raw", V(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !1, []), o = await crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveBits"]), s = new Uint8Array(await crypto.subtle.exportKey("raw", o.publicKey)), c = await io(i, new Uint8Array(await crypto.subtle.deriveBits({
		name: "ECDH",
		public: a
	}, o.privateKey, 256)), da(B.encode("WebPush: info\0"), r, s), 32), l = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), u = B.encode("Content-Encoding: aes128gcm\0"), d = B.encode("Content-Encoding: nonce\0"), f = await io(l, c, u, 16), p = await io(l, c, d, 12), m = await crypto.subtle.importKey("raw", V(f), "AES-GCM", !1, ["encrypt"]), h = da(B.encode(e), new Uint8Array([2])), g = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: V(p),
		tagLength: 128
	}, m, V(h))), _ = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(_.buffer).setUint32(0, 4096, !1), da(l, _, new Uint8Array([s.length]), s, g);
}
async function oo(e, t, n) {
	if (!H(e.endpoint) || !to(e.p256dh, e.auth)) return {
		ok: !1,
		status: 400,
		gone: !0
	};
	let r = await ao(JSON.stringify(t), e.p256dh, e.auth), i = await ro(e.endpoint, n), a = new AbortController(), o = setTimeout(() => a.abort(), oa);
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
			body: V(r),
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
var so = 3e4, co = 15, lo = 5, uo = 6e5, es = 1e4, ts = 2e4, ns = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", rs = "entry.385648377", is = "https://docs.google.com/forms/d/e/1FAIpQLSf3TzxRcUJpiq05w6cjx1M29V9aOkTOdrA55vOR3QpednA4rw/formResponse", as = {
	type: "entry.260124546",
	title: "entry.400551896",
	creator: "entry.1010226234"
}, os = {
	Libros: "Libro",
	Películas: "Pelicula",
	Series: "Serie",
	Documentales: "Documental",
	Biografías: "Biografia",
	Historia: "Otro"
};
function ss(e) {
	let t = new URLSearchParams(), n = os[e.category] ?? "Otro", r = e.title.trim(), i = e.category === "Historia" ? `${r} [Historia]` : r, a = e.note.trim(), o = e.username.trim() || "Invitado", s = a ? `${a} | Usuario: @${o}` : `Usuario: @${o}`;
	return t.set(as.type, n), t.set(as.title, i), t.set(as.creator, s), t;
}
async function cs(e) {
	try {
		let t = ss(e);
		return (await fetch(is, {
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
var ls = 15, us = 3e5, ds = 12e3, ec = /bot\b|crawler|spider|slurp|ahrefs|semrush|mj12bot|dotbot|bingpreview|bytespider|petalbot|gptbot|claudebot|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|headlesschrome|lighthouse|pagespeed|phantomjs|puppeteer|playwright/i;
function tc(e) {
	return !!e && ec.test(e);
}
var nc = 8, rc = 6e5, ic = 20, ac = 6e4, U = 500, oc = 16384, sc = null, cc = 0, W = /* @__PURE__ */ new Map(), lc = /* @__PURE__ */ new Map(), uc = /* @__PURE__ */ new Map(), dc = /* @__PURE__ */ new Map(), el = function() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = /* @__PURE__ */ new Map(), a = [], o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = [], u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = [], g = [], _ = null;
	function v(e) {
		let t = e - I, n = {};
		for (let [e, r] of u) r.updatedAt < t ? u.delete(e) : n[r.episodeId] = (n[r.episodeId] ?? 0) + 1;
		return n;
	}
	function y(e) {
		r.unshift({
			...e,
			id: z(),
			createdAt: Date.now()
		}), r.length > dr && (r.length = dr);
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
				l[e] = ci(n, t.size);
			}
			let h = {};
			for (let e of a) h[e.episodeId] = (h[e.episodeId] ?? 0) + 1;
			let g = {};
			for (let [e, t] of d) g[e] = t.avatarSeed;
			let _ = {}, y = {};
			for (let [e, t] of f) {
				let n = {};
				for (let [i, a] of t) if (a.size > 0 && (n[i] = a.size), r && a.has(r)) {
					let t = y[e] ?? [];
					t.includes(i) || t.push(i), y[e] = t;
				}
				Object.keys(n).length > 0 && (_[e] = n);
			}
			let b = r ? Array.from(p.get(r) ?? []) : [], x = r ? Array.from(m.get(r) ?? []) : [];
			return {
				likesByEpisode: i,
				commentsByEpisode: h,
				recommendationsByEpisode: s,
				ratingsByEpisode: l,
				likedEpisodeIds: o,
				recommendedEpisodeIds: c,
				myRatingsByEpisode: u,
				liveListenersByEpisode: v(Date.now()),
				avatarByUserId: g,
				registeredCount: d.size,
				reactionsByEpisode: _,
				myReactionsByEpisode: y,
				followingIds: b,
				favoriteUserIds: x
			};
		},
		async toggleEpisodeLike(t, n, r, i) {
			let a = e.get(t), o;
			return a || (a = /* @__PURE__ */ new Set(), e.set(t, a)), a.has(n) ? (a.delete(n), o = !1) : (a.add(n), o = !0, r && y({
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
			return a || (a = /* @__PURE__ */ new Set(), t.set(e, a)), a.has(n) ? (a.delete(n), o = !1) : (a.add(n), o = !0, y({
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
			return i >= 4 && y({
				eventType: "rating",
				episodeId: e,
				episodeTitle: a,
				username: r,
				rating: i
			}), {
				episodeId: e,
				rating: i,
				stats: ci(s, o.size)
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
				id: z(),
				episodeId: e,
				userId: t,
				username: n,
				body: r,
				parentId: s,
				createdAt: Date.now()
			};
			return a.push(l), y({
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
			let a = F(e);
			for (let e of o.values()) if (F(e.title) === a) return { duplicate: !0 };
			let c = z(), l = {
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
			return _ ? [..._] : null;
		},
		async setKnownPushEpisodeIds(e) {
			_ = Array.from(new Set(e)).slice(0, 500);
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
				id: z(),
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
			let a = v(i);
			return t ? {
				episodeId: t,
				liveCount: a[t] ?? 0
			} : {
				episodeId: null,
				liveCount: 0
			};
		},
		async getLiveListenersByEpisode(e) {
			return v(e ?? Date.now());
		},
		async upsertCommunityProfile({ userId: e, username: t, avatarSeed: n, currentEpisodeId: r, currentEpisodeTitle: i, markActive: a = !0, nowMs: o }) {
			let s = o ?? Date.now(), c = d.get(e), l = c?.avatarSeed ?? (n && sr(n) ? n.trim() : P(e || t)), u = r === void 0 ? c?.currentEpisodeId ?? null : r, f = c?.streakDays ?? 0, p = c?.lastListenDay ?? null;
			if (r !== void 0 && r && a) {
				let e = si(f, p, s);
				f = e.streakDays, p = e.listenDay;
			}
			let m = {
				userId: e,
				username: t.trim().slice(0, 40) || "Oyente",
				avatarSeed: l,
				currentEpisodeId: u,
				currentEpisodeTitle: r === void 0 ? c?.currentEpisodeTitle ?? null : i ? i.slice(0, 140) : null,
				lastActiveAt: a ? s : c?.lastActiveAt ?? s,
				createdAt: c?.createdAt ?? s,
				bio: c?.bio ?? "",
				favoriteEpisodeId: c?.favoriteEpisodeId ?? null,
				streakDays: f,
				lastListenDay: p
			};
			return d.set(e, m), m;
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
				createdAt: i?.createdAt ?? r,
				bio: i?.bio ?? "",
				favoriteEpisodeId: i?.favoriteEpisodeId ?? null,
				streakDays: i?.streakDays ?? 0,
				lastListenDay: i?.lastListenDay ?? null
			}), n;
		},
		async listCommunityListeners(e = 50, t) {
			let n = (t ?? Date.now()) - I, r = Array.from(d.values()).map((e) => ({
				userId: e.userId,
				username: e.username,
				avatarSeed: e.avatarSeed,
				currentEpisodeId: e.currentEpisodeId,
				currentEpisodeTitle: e.currentEpisodeTitle,
				isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= n),
				lastActiveAt: e.lastActiveAt,
				streakDays: e.streakDays,
				bio: e.bio,
				isHost: N(e.username)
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
		},
		async toggleEpisodeReaction(e, t, n, r, i) {
			let a = f.get(e);
			a || (a = /* @__PURE__ */ new Map(), f.set(e, a));
			let o = a.get(r), s;
			o || (o = /* @__PURE__ */ new Set(), a.set(r, o)), o.has(t) ? (o.delete(t), s = !1) : (o.add(t), s = !0, n && i && y({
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
			let n = p.get(e), r;
			n || (n = /* @__PURE__ */ new Set(), p.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0);
			let i = 0;
			for (let e of p.values()) e.has(t) && (i += 1);
			return {
				targetUserId: t,
				following: r,
				followersCount: i
			};
		},
		async getFollowCounts(e, t) {
			let n = 0;
			for (let t of p.values()) t.has(e) && (n += 1);
			let r = p.get(e)?.size ?? 0, i = !!(t && t !== e && p.get(t)?.has(e));
			return {
				followersCount: n,
				followingCount: r,
				isFollowedByMe: i
			};
		},
		async listFollowerIds(e, t = 15) {
			let n = [];
			for (let [r, i] of p) if (i.has(e) && (n.push(r), n.length >= t)) break;
			return n;
		},
		async updateProfileMeta(e, t, { bio: n, favoriteEpisodeId: r }) {
			let i = Date.now(), a = d.get(e);
			return d.set(e, {
				userId: e,
				username: t.trim().slice(0, 40) || a?.username || "Oyente",
				avatarSeed: a?.avatarSeed ?? P(e || t),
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
			return g.filter((t) => t.topicId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addClubDebateReply({ topicId: e, userId: t, username: n, body: r }) {
			let i = d.get(t), a = {
				id: z(),
				topicId: e,
				userId: t,
				username: n,
				avatarSeed: i?.avatarSeed || P(t || n),
				isHost: N(n),
				body: r,
				createdAt: Date.now()
			};
			return g.unshift(a), a;
		},
		async deleteClubDebateReply(e, t) {
			let n = g.findIndex((n) => n.id === e && n.userId === t);
			return n === -1 ? { deleted: !1 } : (g.splice(n, 1), { deleted: !0 });
		},
		async getCommunityHubData(n, r, i) {
			let o = i ?? Date.now(), s = ar(o), c = o - I, u = n ? Array.from(p.get(n) ?? []) : [], m = new Set(u);
			n && m.add(n);
			let h = (e) => r !== "following" || !!n && m.has(e), _ = (e, t) => d.get(e)?.avatarSeed || P(e || t), v = [];
			for (let n of d.values()) {
				let r = a.filter((e) => e.userId === n.userId).length, i = 0;
				for (let e of t.values()) e.has(n.userId) && (i += 1);
				let o = l.filter((e) => e.userId === n.userId).length, s = 0;
				for (let e of f.values()) for (let t of e.values()) t.has(n.userId) && (s += 1);
				let u = 0;
				for (let t of e.values()) t.has(n.userId) && (u += 1);
				let d = g.filter((e) => e.userId === n.userId).length, p = r * 3 + i * 3 + o * 2 + s + u + d * 2 + n.streakDays * 2;
				v.push({
					userId: n.userId,
					username: n.username,
					avatarSeed: n.avatarSeed,
					isHost: N(n.username),
					score: p,
					streakDays: n.streakDays,
					commentsCount: r,
					recommendationsCount: i,
					notesCount: o,
					isListeningNow: !!(n.currentEpisodeId && n.lastActiveAt >= c)
				});
			}
			v.sort((e, t) => {
				if (t.score !== e.score) return t.score - e.score;
				let n = d.get(e.userId)?.lastActiveAt ?? 0;
				return (d.get(t.userId)?.lastActiveAt ?? 0) - n;
			});
			let y = a.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => h(e.userId)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: _(e.userId, e.username),
				isHost: N(e.username),
				body: e.body,
				createdAt: e.createdAt
			})), b = l.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => h(e.userId)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: _(e.userId, e.username),
				isHost: N(e.username),
				timestampSeconds: e.timestampSeconds,
				body: e.body,
				createdAt: e.createdAt
			})), x = g.filter((e) => e.topicId === s.topicId).sort((e, t) => t.createdAt - e.createdAt).slice(0, 30).map((e) => ({
				...e,
				avatarSeed: _(e.userId, e.username),
				isHost: N(e.username)
			}));
			return {
				debate: {
					...s,
					replies: x
				},
				podium: v.slice(0, 5),
				recentComments: y,
				recentNotes: b,
				followingIds: u,
				filter: r
			};
		},
		async toggleFavoriteUser(e, t) {
			let n = m.get(e);
			return n || (n = /* @__PURE__ */ new Set(), m.set(e, n)), n.has(t) ? (n.delete(t), {
				targetUserId: t,
				favorited: !1
			}) : (n.add(t), {
				targetUserId: t,
				favorited: !0
			});
		},
		async isFavoriteUser(e, t) {
			return !!m.get(e)?.has(t);
		},
		async createRoomInvite(e) {
			let t = e.nowMs ?? Date.now(), n = h.find((t) => t.roomId === e.roomId && t.fromUserId === e.fromUserId && t.toUserId === e.toUserId && t.status === "pending");
			if (n) return n.episodeId = e.episodeId, n.episodeTitle = e.episodeTitle, n.fromUsername = e.fromUsername, n.fromAvatarSeed = e.fromAvatarSeed, n.createdAt = t, { ...n };
			let r = {
				id: z(),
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
			return h.unshift(r), { ...r };
		},
		async listPendingRoomInvites(e, t) {
			let n = (t ?? Date.now()) - ti;
			return h.filter((t) => t.toUserId === e && t.status === "pending" && t.createdAt >= n).sort((e, t) => t.createdAt - e.createdAt).slice(0, 10).map((e) => ({ ...e }));
		},
		async respondRoomInvite(e, t, n, r) {
			let i = r ?? Date.now(), a = h.find((n) => n.id === e && n.toUserId === t);
			return a ? (a.status = n, a.respondedAt = i, { ...a }) : null;
		}
	};
}();
function tl(e, t) {
	let n = Date.now();
	if (dc.size > U) for (let [e, t] of dc) t.resetAt <= n && dc.delete(e);
	let r = dc.get(e);
	return !r || r.resetAt <= n ? (dc.set(e, {
		count: 1,
		resetAt: n + uo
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
async function nl(e, t) {
	let n = G(e);
	if (!n) return {
		checked: !1,
		added: 0,
		sent: 0,
		removed: 0
	};
	let r = q(e), i = t ?? await tu(!0), a = i.episodes.map((e) => e.id);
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
			let i = t[0], a = await oo(e, {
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
		for (let n of c) for (let i of t) if (ra(n.title, i.title)) {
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
	let i = q(e), a = (await i.listPushSubscriptionsByUserIds(t)).filter((e) => e.socialEnabled !== !1);
	a.length !== 0 && await Promise.all(a.map(async (e) => {
		(await oo(e, n, r)).gone && await i.deletePushSubscription(e.endpoint);
	}));
}
function rl(e) {
	return e.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/cfk_[A-Za-z0-9_-]{12,}/g, "[REDACTED_CF_KEY]").replace(/(__Host-)?enresumido_session=[^;\s"']+/gi, "$1enresumido_session=[REDACTED]").replace(/("pin"\s*:\s*)"[^"]*"/gi, "$1\"[REDACTED]\"").replace(/\b(pin=)[^&\s]+/gi, "$1[REDACTED]");
}
function il(e) {
	let t = Date.now();
	if (uc.size > U) for (let [e, n] of uc) n.resetAt <= t && uc.delete(e);
	let n = uc.get(e);
	return !n || n.resetAt <= t ? (uc.set(e, {
		count: 1,
		resetAt: t + us
	}), !0) : n.count >= ls ? !1 : (n.count += 1, !0);
}
function al(e, t) {
	let n = (e, t = 2e3) => typeof e == "string" ? rl(e).trim().slice(0, t) : "", r = t.cf ?? {}, i = String(r.country ?? t.headers.get("cf-ipcountry") ?? "desconocido"), a = String(r.city ?? "desconocida"), o = String(r.region ?? ""), s = String(r.colo ?? "desconocido"), c = String(r.asOrganization ?? "desconocida"), l = r.asn ? `AS${String(r.asn)}` : "", u = t.headers.get("cf-ray") ?? "n/a", d = n(e.type, 60) || "unknown", f = n(e.message, 2e3), p = n(e.stack, 3500), m = n(e.username, 60) || "Invitado", h = n(e.url, 500) || "n/a", g = n(e.clientTime, 80) || "n/a", _ = n(e.timezone, 80) || "n/a", v = n(e.userAgent ?? t.headers.get("user-agent"), 400) || "n/a", y = n(e.viewport, 60) || "n/a", b = typeof e.dpr == "number" ? String(e.dpr) : "n/a", x = e.pwaStandalone === !0 ? "Sí (App instalada)" : "No (Navegador)", S = e.online === !1 ? "Offline" : "Online", C = n(e.swState, 160) || "n/a", w = e.connection && typeof e.connection == "object" ? rl(JSON.stringify(e.connection)).slice(0, 300) : "n/a", T = e.extra && typeof e.extra == "object" ? rl(JSON.stringify(e.extra, null, 2)).slice(0, 1800) : "", E = Array.isArray(e.breadcrumbs) ? e.breadcrumbs.slice(-20).map((e) => rl(String(e)).slice(0, 220)).join("\n") : "", D = [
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
	return p && D.push("", "[STACK TRACE]", p), T && D.push("", "[DETALLE TÉCNICO EXTRA]", T), E && D.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", E), D.join("\n").slice(0, ds);
}
function q(e) {
	return e.DB ? aa(e.DB) : el;
}
function ol(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function J(e, t = 200, n) {
	let r = ol({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function sl(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function cl(e, t, n, r) {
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
function ll(e) {
	if (!(W.size <= U)) {
		for (let [t, n] of W) n.resetAt <= e && W.delete(t);
		if (W.size > U) {
			let e = W.size - U, t = 0;
			for (let n of W.keys()) if (W.delete(n), (t += 1) >= e) break;
		}
	}
}
function ul(e) {
	let t = Date.now();
	ll(t);
	let n = W.get(e);
	return !n || n.resetAt <= t ? (W.set(e, {
		count: 1,
		resetAt: t + rc
	}), !0) : n.count >= nc ? !1 : (n.count += 1, !0);
}
function dl(e) {
	W.delete(e);
}
function X(e) {
	let t = Date.now();
	if (lc.size > U) for (let [e, n] of lc) n.resetAt <= t && lc.delete(e);
	let n = lc.get(e);
	return !n || n.resetAt <= t ? (lc.set(e, {
		count: 1,
		resetAt: t + ac
	}), !0) : n.count >= ic ? !1 : (n.count += 1, !0);
}
async function Z(e, t) {
	let n = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!n) return null;
	let r = lt(e.headers.get("cookie"));
	if (!r) return null;
	let i = await st(r, it(n, t.SESSION_SECRET));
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
		loyalty: x(r),
		history: t
	};
}
function eu(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: D(t.listened),
		saved: D(t.saved),
		downloaded: D(t.downloaded)
	};
}
async function $(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > oc) return null;
		let n = await e.text();
		if (n.length > oc) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function tu(t = !1) {
	let n = Date.now();
	if (!t && sc && n - cc < so) return sc;
	try {
		let r = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		t && (r["Cache-Control"] = "no-cache", r.Pragma = "no-cache");
		let i = await fetch(e, {
			headers: r,
			signal: AbortSignal.timeout(es)
		});
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = p(await i.text(), e);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return sc = a, cc = n, a;
	} catch (e) {
		if (sc) return sc;
		throw e;
	}
}
async function nu(e, t, n) {
	let r = new URL(e.url), { pathname: i } = r, a = e.method.toUpperCase(), o = t.LOYVERSE_API_TOKEN?.trim() || "", s = sl(e, r);
	if (cl(e, r, i, a)) return J({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (i === "/api/health" && a === "GET") return J({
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
		if (!tl(`sub:${Y(e)}`, co)) return J({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		if (!G(t)) return J({ error: "Notificaciones push no configuradas." }, 503);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "", i = n?.keys && typeof n.keys == "object" ? n.keys : null, a = typeof i?.p256dh == "string" ? i.p256dh.trim() : "", o = typeof i?.auth == "string" ? i.auth.trim() : "";
		if (!H(r) || !to(a, o)) return J({ error: "Suscripción de notificaciones inválida." }, 400);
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
		if (!tl(`unsub:${Y(e)}`, co)) return J({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		return H(r) ? (await q(t).deletePushSubscription(r), J({
			ok: !0,
			subscribed: !1
		})) : J({ error: "Dirección de suscripción inválida." }, 400);
	}
	if (i === "/api/push/preferences" && a === "GET") {
		let e = r.searchParams.get("endpoint")?.trim() || "";
		if (!H(e)) return J({ error: "Dirección inválida." }, 400);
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
		if (!tl(`prefs:${Y(e)}`, co)) return J({ error: "Demasiados cambios seguidos. Espera un momento." }, 429);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		if (!H(r)) return J({ error: "Dirección de suscripción inválida." }, 400);
		let i = ta(n?.categories), a = n?.socialEnabled !== !1;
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
		if (!tl(`test:${Y(e)}`, lo)) return J({ error: "Espera unos minutos antes de enviar otra prueba." }, 429);
		let n = G(t);
		if (!n) return J({ error: "Notificaciones push no configuradas." }, 503);
		let r = await $(e), i = typeof r?.endpoint == "string" ? r.endpoint.trim() : "";
		if (!H(i)) return J({ error: "Dirección de suscripción inválida." }, 400);
		let a = q(t), o = await a.getPushSubscriptionByEndpoint(i);
		if (!o) return J({ error: "Este dispositivo aún no está suscrito." }, 404);
		let s = await oo(o, {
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
		if (tc(e.headers.get("User-Agent") ?? "")) return J({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		if (!il(`bug:${Y(e)}`)) return J({ error: "Límite de reportes alcanzado." }, 429);
		let n = await $(e);
		if (!n) return J({ error: "Reporte inválido." }, 400);
		if (typeof n.userAgent == "string" && tc(n.userAgent)) return J({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		let r = typeof n.type == "string" ? n.type.trim() : "", i = typeof n.message == "string" ? n.message.trim() : "";
		if (!r || r.length > 60 || !i || i.length > 2e3) return J({ error: "Faltan campos obligatorios del reporte." }, 400);
		let a = al(n, e), o = !1;
		if (t.DISABLE_BUG_FORWARDING) o = !0;
		else try {
			let e = new URLSearchParams();
			e.set(rs, a), o = (await fetch(ns, {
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
			let r = await tu(e);
			e && t.DB && G(t) && n?.waitUntil && n.waitUntil(nl(t, r).catch(() => void 0));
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
			let n = it(o, t.SESSION_SECRET), r = lt(e.headers.get("cookie"));
			if (!(r && await st(r, n))) return J({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let n = r.searchParams.get("id")?.trim();
		if (!n) return J({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await tu(!1)).episodes.find((e) => e.id === n);
			if (!e) return J({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(ts)
			});
			if (!t.ok || !t.body) return J({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let r = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return J({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = ol({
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
		setCookies: dt(s),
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
			let n = await $(e), r = ni(n?.sessionKey);
			if (!r) return J({ error: "Sesión de escucha inválida." }, 400);
			if (!X(`listen:${r.slice(0, 24)}:${c}`)) return J({ error: "Demasiadas actualizaciones de escucha." }, 429);
			let i = n?.active === !0, a = n?.episodeId, o = a == null || a === "" ? null : L(a);
			if (i && !o) return J({ error: "Episodio inválido." }, 400);
			let l = await s.setLiveListener({
				sessionKey: r,
				episodeId: o,
				active: i
			}), u = n?.updateProfile !== !1;
			if (i && o && u) {
				let r = await Z(e, t);
				if (r) {
					let e = R(n?.episodeTitle) || null;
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
			let r = ri((await $(e))?.avatarSeed);
			return r ? J({
				ok: !0,
				avatarSeed: await s.updateUserAvatar(n.userId, n.username, r)
			}) : J({ error: "Semilla de avatar inválida." }, 400);
		}
		if (i === "/api/social/likes" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!X(`like:${n.userId}:${c}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = L(r?.episodeId);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			let a = R(r?.episodeTitle);
			return J(await s.toggleEpisodeLike(i, n.userId, n.username, a));
		}
		if (i === "/api/social/recommendations" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!X(`rec:${r.userId}:${c}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(e), a = L(i?.episodeId);
			if (!a) return J({ error: "Episodio inválido." }, 400);
			let o = R(i?.episodeTitle), l = await s.toggleEpisodeRecommendation(a, r.userId, r.username, o);
			return l.recommended && n?.waitUntil && G(t) && n.waitUntil((async () => {
				let e = (await s.listFollowerIds(r.userId, 10)).filter((e) => e !== r.userId);
				e.length > 0 && await K(t, e, {
					title: `${r.username} recomendó un audio`,
					body: o || "Descubre su nueva recomendación en EnResumido.",
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-rec-${a}`
				});
			})().catch(() => void 0)), J(l);
		}
		if (i === "/api/social/reactions" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para reaccionar a este audio." }, 401);
			if (!X(`react:${n.userId}:${c}`)) return J({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = L(r?.episodeId), a = function(e) {
				return tr(e) ? e : null;
			}(r?.reaction);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			if (!a) return J({ error: "Reacción inválida." }, 400);
			let o = R(r?.episodeTitle);
			return J(await s.toggleEpisodeReaction(i, n.userId, n.username, a, o));
		}
		if (i === "/api/social/follow" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para seguir a otros oyentes." }, 401);
			if (!X(`follow:${r.userId}:${c}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(e), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a || a.length > 120) return J({ error: "Usuario inválido." }, 400);
			if (a === r.userId) return J({ error: "No puedes seguirte a ti mismo." }, 400);
			let o = await s.toggleUserFollow(r.userId, a);
			return o.following && n?.waitUntil && G(t) && n.waitUntil(K(t, [a], {
				title: "¡Nuevo seguidor en EnResumido!",
				body: `${r.username} comenzó a seguirte.`,
				url: "/?tab=community",
				tag: `er-follow-${r.userId}`
			}).catch(() => void 0)), J(o);
		}
		if (i === "/api/social/favorites/users" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para guardar oyentes favoritos." }, 401);
			if (!X(`favuser:${n.userId}:${c}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = typeof r?.targetUserId == "string" ? r.targetUserId.trim() : "";
			return !i || i.length > 120 ? J({ error: "Usuario inválido." }, 400) : i === n.userId ? J({ error: "No puedes agregarte a ti mismo a favoritos." }, 400) : J(await s.toggleFavoriteUser(n.userId, i));
		}
		if (i === "/api/social/profile-meta" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para editar tu perfil." }, 401);
			if (!X(`meta:${n.userId}:${c}`)) return J({ error: "Espera unos segundos antes de guardar de nuevo." }, 429);
			let r = await $(e), i = ii(r?.bio === void 0 || r?.bio === null ? "" : r.bio);
			if (i === null) return J({ error: "La biografía no puede superar los 90 caracteres." }, 400);
			let a = r?.favoriteEpisodeId, o = a == null || a === "" ? null : L(a);
			return a != null && a !== "" && !o ? J({ error: "Audio favorito inválido." }, 400) : J({
				ok: !0,
				...await s.updateProfileMeta(n.userId, n.username, {
					bio: i,
					favoriteEpisodeId: o
				})
			});
		}
		if (i === "/api/social/hub" && a === "GET") {
			let n = await Z(e, t), i = r.searchParams.get("filter") === "following" ? "following" : "all";
			return J(await s.getCommunityHubData(n?.userId ?? null, i));
		}
		if (i === "/api/social/debate" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para participar en el debate." }, 401);
			if (!X(`debate:${n.userId}:${c}`)) return J({ error: "Espera unos segundos antes de publicar otra respuesta." }, 429);
			let r = ai((await $(e))?.body);
			if (!r) return J({ error: "Escribe entre 2 y 240 caracteres." }, 400);
			let { topicId: i } = ar();
			return J({ reply: await s.addClubDebateReply({
				topicId: i,
				userId: n.userId,
				username: n.username,
				body: r
			}) }, 201);
		}
		if (i === "/api/social/debate" && a === "DELETE") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para eliminar tu respuesta." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return J({ error: "Falta el ID de la respuesta." }, 400);
			let a = await s.deleteClubDebateReply(i, n.userId);
			return a.deleted ? J(a) : J({ error: "No se pudo eliminar la respuesta." }, 404);
		}
		if (i === "/api/social/ratings" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!X(`rate:${n.userId}:${c}`)) return J({ error: "Espera un momento antes de volver a valorar." }, 429);
			let r = await $(e), i = L(r?.episodeId), a = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(r?.rating);
			if (!i) return J({ error: "Episodio inválido." }, 400);
			if (a === null) return J({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let o = R(r?.episodeTitle);
			return J(await s.rateEpisode(i, n.userId, n.username, a, o));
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
			let e = L(r.searchParams.get("episodeId"));
			return e ? J({ comments: await s.listEpisodeComments(e, 50) }) : J({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/comments" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para comentar." }, 401);
			if (!X(`comment:${r.userId}:${c}`)) return J({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let i = await $(e), a = L(i?.episodeId), o = ui(i?.body), l = typeof i?.parentId == "string" ? i.parentId.trim().slice(0, 120) : null;
			if (!a) return J({ error: "Episodio inválido." }, 400);
			if (!o) return J({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let u = R(i?.episodeTitle), d = await s.addEpisodeComment({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				body: o,
				episodeTitle: u,
				parentId: l
			});
			return n?.waitUntil && G(t) && n.waitUntil((async () => {
				let e = o.length > 90 ? `${o.slice(0, 87)}...` : o, n = /* @__PURE__ */ new Set();
				d.parentAuthorId && d.parentAuthorId !== r.userId && (n.add(d.parentAuthorId), await K(t, [d.parentAuthorId], {
					title: `${r.username} respondió a tu comentario`,
					body: e,
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-reply-${a}`
				}));
				let i = (await s.listRecentEpisodeCommenterIds(a, r.userId, 5)).filter((e) => !n.has(e));
				if (i.length > 0) {
					await K(t, i, {
						title: u ? `Nuevo comentario en ${u}` : "Nuevo comentario en EnResumido",
						body: `${r.username}: ${e}`,
						url: `/?ep=${encodeURIComponent(a)}`,
						episodeId: a,
						tag: `er-comment-${a}`
					});
					for (let e of i) n.add(e);
				}
				let c = (await s.listFollowerIds(r.userId, 10)).filter((e) => e !== r.userId && !n.has(e));
				c.length > 0 && await K(t, c, {
					title: `${r.username} comentó en EnResumido`,
					body: e,
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-fcomment-${a}`
				});
			})().catch(() => void 0)), J(d, 201);
		}
		if (i === "/api/social/notes" && a === "GET") {
			let e = L(r.searchParams.get("episodeId"));
			return e ? J({ notes: await s.listPublicEpisodeNotes(e, 60) }) : J({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/notes" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para compartir una nota." }, 401);
			if (!X(`note:${n.userId}:${c}`)) return J({ error: "Espera unos segundos antes de compartir otra nota." }, 429);
			let r = await $(e), i = L(r?.episodeId), a = ea(r?.timestampSeconds), o = di(r?.body);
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
			let n = r.searchParams.get("userId")?.trim() || null, i = r.searchParams.get("username")?.trim() || null;
			if (!n && !i) return J({ error: "Especifica un usuario." }, 400);
			let [a, c, l] = await Promise.all([
				s.getPublicUserStats({
					userId: n,
					username: i
				}),
				s.getCommunityProfile({
					userId: n,
					username: i
				}),
				Z(e, t)
			]);
			if (!a && !c) return J({ error: "Perfil no encontrado." }, 404);
			let u = c?.userId ?? a?.userId ?? null, d = c?.username ?? a?.username ?? i ?? "Oyente", f = a?.commentsCount ?? 0, p = a?.likesCount ?? 0, m = a?.requestsCount ?? 0, h = a?.notesCount ?? 0, g = a?.recommendedEpisodeIds ?? [], [_, v] = u ? await Promise.all([s.getFollowCounts(u, l?.userId ?? null), l?.userId && l.userId !== u ? s.isFavoriteUser(l.userId, u) : Promise.resolve(!1)]) : [{
				followersCount: 0,
				followingCount: 0,
				isFollowedByMe: !1
			}, !1], y = f + g.length, b = [];
			if (u && o) try {
				let e = await un(o, u);
				if (e) {
					let t = te(e.note);
					b = t.listened.slice(-12).reverse();
					let n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length;
					y = Math.max(n, t.listened.length);
				}
			} catch {}
			let S = x(y), C = !!(c?.currentEpisodeId && c.lastActiveAt >= Date.now() - 15e4);
			return J({ profile: {
				userId: u,
				username: d,
				avatarSeed: c?.avatarSeed || P(u || d),
				stars: S.stars,
				label: S.levelName,
				totalPoints: y,
				currentEpisodeId: c?.currentEpisodeId ?? null,
				currentEpisodeTitle: c?.currentEpisodeTitle ?? null,
				isListeningNow: C,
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
				isHost: N(d)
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
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!X(`request:${r.userId}:${c}`)) return J({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let i = await $(e);
			if (!i) return J({ error: "Solicitud inválida." }, 400);
			let a = ia(i);
			if ("error" in a) return J({ error: a.error }, 400);
			let o = await s.createTopicRequest({
				...a,
				userId: r.userId,
				username: r.username
			});
			if (o.duplicate) return J({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409);
			if (!t.DISABLE_BUG_FORWARDING) {
				let e = cs({
					title: a.title,
					category: a.category,
					note: a.note,
					username: r.username
				});
				n?.waitUntil ? n.waitUntil(e.catch(() => void 0)) : await e;
			}
			return J({ request: o.request }, 201);
		}
		if (i === "/api/social/requests/vote" && a === "POST") {
			let r = await Z(e, t);
			if (!r) return J({ error: "Inicia sesión para votar." }, 401);
			if (!X(`vote:${r.userId}:${c}`)) return J({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let i = await $(e), a = typeof i?.requestId == "string" ? i.requestId.trim() : "";
			if (!a) return J({ error: "Pedido inválido." }, 400);
			let o = await s.toggleTopicVote(a, r.userId);
			return o ? (o.voted && n?.waitUntil && G(t) && n.waitUntil((async () => {
				let e = await s.getTopicRequestById(a);
				e && e.userId !== r.userId && await K(t, [e.userId], {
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
	if (i.startsWith("/api/rooms/")) {
		let r = q(t), o = Y(e);
		if (i === "/api/rooms/invite" && a === "POST") {
			let i = await Z(e, t);
			if (!i) return J({ error: "Inicia sesión para invitar oyentes." }, 401);
			if (!X(`roominv:${i.userId}:${o}`)) return J({ error: "Espera un momento antes de enviar más invitaciones." }, 429);
			let a = await $(e), s = g(typeof a?.roomId == "string" ? a.roomId : null), c = L(a?.episodeId), l = R(a?.episodeTitle), u = typeof a?.targetUserId == "string" ? a.targetUserId.trim() : "";
			if (!s) return J({ error: "Código de sala inválido." }, 400);
			if (!c) return J({ error: "Episodio inválido." }, 400);
			if (!u || u.length > 120) return J({ error: "Usuario destino inválido." }, 400);
			if (u === i.userId) return J({ error: "No puedes invitarte a ti mismo." }, 400);
			let d = (await r.getCommunityProfile({ userId: i.userId }).catch(() => null))?.avatarSeed || P(i.userId || i.username), f = await r.createRoomInvite({
				roomId: s,
				episodeId: c,
				episodeTitle: l || "un resumen",
				fromUserId: i.userId,
				fromUsername: i.username,
				fromAvatarSeed: d,
				toUserId: u
			}), p = (await r.listPushSubscriptionsByUserIds([u])).filter((e) => e.socialEnabled !== !1).length > 0;
			if (p && G(t)) {
				let e = K(t, [u], {
					title: "🎧 Te invitaron a escuchar juntos",
					body: `${i.username} quiere escuchar «${l || "un resumen"}» contigo en vivo.`,
					url: `/?ep=${encodeURIComponent(c)}&room=${encodeURIComponent(s)}&inv=${encodeURIComponent(f.id)}`,
					episodeId: c,
					tag: `er-room-${s}`
				}).catch(() => void 0);
				n?.waitUntil ? n.waitUntil(e) : await e;
			}
			return J({
				ok: !0,
				invite: f,
				targetHasPush: p
			}, 201);
		}
		if (i === "/api/rooms/invites" && a === "GET") {
			let n = await Z(e, t);
			return n ? J({ invites: await r.listPendingRoomInvites(n.userId) }) : J({ error: "Inicia sesión para ver tus invitaciones." }, 401);
		}
		if (i === "/api/rooms/invites/respond" && a === "POST") {
			let n = await Z(e, t);
			if (!n) return J({ error: "Inicia sesión para responder a la invitación." }, 401);
			if (!X(`roomresp:${n.userId}:${o}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(e), a = typeof i?.inviteId == "string" ? i.inviteId.trim() : "", s = i?.action === "accept" || i?.action === "decline" ? i.action : null;
			if (!a || a.length > 80) return J({ error: "Invitación inválida." }, 400);
			if (!s) return J({ error: "Acción inválida." }, 400);
			let c = s === "accept" ? "accepted" : "declined", l = await r.respondRoomInvite(a, n.userId, c);
			return l ? J({
				ok: !0,
				invite: l
			}) : J({ error: "Invitación no encontrada." }, 404);
		}
		return J({ error: "Ruta de sala no encontrada." }, 404);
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
			let i = li((await $(e))?.profile);
			return i ? (await r.saveUserTasteProfile(n.userId, i), J({ ok: !0 })) : J({ error: "Perfil de gustos inválido." }, 400);
		}
		return J({ error: "Método no permitido." }, 405);
	}
	if (!o) return i.startsWith("/api/auth/") || i.startsWith("/api/account/") ? J({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : J({ error: "Ruta API no encontrada." }, 404);
	let c = it(o, t.SESSION_SECRET);
	try {
		if (i === "/api/auth/continue" && a === "POST") {
			let n = await $(e);
			if (!n) return J({ error: "Solicitud inválida." }, 400);
			let r = S(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!C(r)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!E(i)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = w(r), l = `cont:${Y(e)}:${a}`;
			if (!ul(l)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let u = T(r), d = await ln(o, u);
			if (d) {
				if (!await rt(i, d.customer_code)) return J({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${r.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				dl(l);
				let e = await ot({
					cid: d.id,
					u: a,
					name: d.name,
					exp: Date.now() + le * 1e3
				}, c);
				return await q(t).upsertCommunityProfile({
					userId: d.id,
					username: d.name
				}).catch(() => void 0), J({
					user: Q(d),
					created: !1
				}, 200, { setCookie: ut(e, s) });
			}
			let f = eu(n.initialHistory), p = await dn(o, {
				name: r,
				email: u,
				customer_code: await nt(i),
				note: A(f),
				total_points: f.listened.length
			});
			dl(l);
			let m = await ot({
				cid: p.id,
				u: a,
				name: p.name,
				exp: Date.now() + le * 1e3
			}, c);
			return await q(t).upsertCommunityProfile({
				userId: p.id,
				username: p.name
			}).catch(() => void 0), J({
				user: Q(p),
				created: !0
			}, 201, { setCookie: ut(m, s) });
		}
		if (i === "/api/auth/register" && a === "POST") {
			let n = await $(e);
			if (!n) return J({ error: "Solicitud inválida." }, 400);
			let r = S(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!C(r)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!E(i)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = w(r), l = `reg:${Y(e)}:${a}`;
			if (!ul(l)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let u = T(r);
			if (await ln(o, u)) return J({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let d = eu(n.initialHistory), f = await dn(o, {
				name: r,
				email: u,
				customer_code: await nt(i),
				note: A(d),
				total_points: d.listened.length
			});
			dl(l);
			let p = await ot({
				cid: f.id,
				u: a,
				name: f.name,
				exp: Date.now() + le * 1e3
			}, c);
			return await q(t).upsertCommunityProfile({
				userId: f.id,
				username: f.name
			}).catch(() => void 0), J({ user: Q(f) }, 201, { setCookie: ut(p, s) });
		}
		if (i === "/api/auth/login" && a === "POST") {
			let n = await $(e);
			if (!n) return J({ error: "Solicitud inválida." }, 400);
			let r = S(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!C(r) || !E(i)) return J({ error: "Usuario o clave incorrectos." }, 401);
			let a = w(r), l = `login:${Y(e)}:${a}`;
			if (!ul(l)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let u = await ln(o, T(r)), d = u ? await rt(i, u.customer_code) : !1;
			if (!u || !d) return J({ error: "Usuario o clave incorrectos." }, 401);
			dl(l);
			let f = await ot({
				cid: u.id,
				u: a,
				name: u.name,
				exp: Date.now() + le * 1e3
			}, c);
			return await q(t).upsertCommunityProfile({
				userId: u.id,
				username: u.name
			}).catch(() => void 0), J({ user: Q(u) }, 200, { setCookie: ut(f, s) });
		}
		if (i === "/api/account/me" && a === "GET") {
			let n = lt(e.headers.get("cookie"));
			if (!n) return J({
				authenticated: !1,
				user: null
			});
			let r = await st(n, c);
			if (!r) return J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: dt(s) });
			let i = await un(o, r.cid);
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
			}, 200, { setCookies: dt(s) });
		}
		if (i === "/api/account/sync" && a === "POST") {
			let n = lt(e.headers.get("cookie")), r = n ? await st(n, c) : null;
			if (!r) return J({ error: "Sesión no válida o expirada." }, 401);
			let i = await $(e);
			if (!i) return J({ error: "Solicitud inválida." }, 400);
			let a = await un(o, r.cid);
			if (!a) return J({ error: "La cuenta ya no existe." }, 401, { setCookies: dt(s) });
			let l = te(a.note), u = Array.isArray(i.listened) ? ne(l.listened, D(i.listened)) : l.listened, d = Array.isArray(i.downloaded) ? ne(l.downloaded, D(i.downloaded)) : l.downloaded, f = Array.isArray(i.saved) ? D(i.saved) : l.saved, p = +(i.incrementPoints === 1), m = typeof a.total_points == "number" && Number.isFinite(a.total_points) ? Math.max(0, Math.round(a.total_points)) : l.listened.length, h = Math.max(m + p, u.length), g = A({
				listened: u,
				saved: f,
				downloaded: d
			}), _ = await dn(o, {
				id: a.id,
				name: a.name,
				email: a.email || T(a.name),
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
		return e instanceof M ? J({ error: e.message }, e.status) : J({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// src/utils/audioUtils.ts
function ru(e) {
	if (!Number.isFinite(e) || e < 0) return "00:00";
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = String(r).padStart(2, "0"), o = String(i).padStart(2, "0");
	return n > 0 ? `${n}:${a}:${o}` : `${a}:${o}`;
}
// server/ogRenderer.ts
function iu(e) {
	return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
}
function au(e) {
	if (!e) return null;
	let t = e.trim();
	if (!/^\d+$/.test(t)) return null;
	let n = Number.parseInt(t, 10);
	return !Number.isFinite(n) || n < 1 || n > 86400 ? null : n;
}
function ou(e, t) {
	return e.replace(t, "");
}
function su(e, t, n, r, i) {
	let a = n.replace(/\/$/, ""), o = typeof r == "number" && Number.isFinite(r) && r >= 1 ? Math.floor(r) : null, s = g(i), c = s ? `Escucha conmigo: ${t.title} · EnResumido` : `${t.title} — EnResumido`, l = (t.summary || "").replace(/\s+/g, " ").trim(), u = l.length > 140 ? `${l.slice(0, 137).trimEnd()}...` : l, d = o ? ` · Desde ${ru(o)}` : "", f = s ? "Únete a mi sala en vivo para escuchar y comentar este resumen juntos con voz en tiempo real." : u ? `${t.durationFormatted} · ${t.category}${d} — ${u}` : `${t.durationFormatted} · ${t.category}${d} · Escúchalo en EnResumido`, p = function(e, t) {
		let n = e?.trim() || "";
		return /^https?:\/\//i.test(n) ? `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=600&h=600&fit=cover&output=jpg&q=82&we` : `${t.replace(/\/$/, "")}/pwa-512.png`;
	}(t.imageUrl, a), m = p.includes("output=jpg"), h = `${a}/?ep=${encodeURIComponent(t.id)}${o ? `&t=${o}` : ""}${s ? `&room=${encodeURIComponent(s)}` : ""}`, _ = iu(c), v = iu(f), y = iu(p), b = iu(h), x = e.replace(/<title>[\s\S]*?<\/title>/i, `<title>${_}</title>`);
	x = ou(x, /<meta\s+name="description"[^>]*\/?>\s*/gi), x = ou(x, /<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi), x = ou(x, /<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi);
	let S = [
		`<meta name="description" content="${v}" />`,
		"<meta property=\"og:type\" content=\"article\" />",
		"<meta property=\"og:site_name\" content=\"EnResumido\" />",
		`<meta property="og:url" content="${b}" />`,
		`<meta property="og:title" content="${_}" />`,
		`<meta property="og:description" content="${v}" />`,
		`<meta property="og:image" content="${y}" />`,
		"<meta property=\"og:image:width\" content=\"600\" />",
		"<meta property=\"og:image:height\" content=\"600\" />",
		`<meta property="og:image:type" content="${m ? "image/jpeg" : "image/png"}" />`,
		"<meta name=\"twitter:card\" content=\"summary_large_image\" />",
		`<meta name="twitter:title" content="${_}" />`,
		`<meta name="twitter:description" content="${v}" />`,
		`<meta name="twitter:image" content="${y}" />`
	].join("\n    ");
	return /<\/head>/i.test(x) && (x = x.replace(/<\/head>/i, `    ${S}
  </head>`)), x;
}
// server/worker.ts
var cu = { async fetch(e, t, n) {
	let r = new URL(e.url);
	if (r.pathname.startsWith("/api/")) return nu(e, t, n);
	let i = r.searchParams.get("ep")?.trim();
	if (e.method === "GET" && i && (r.pathname === "/" || r.pathname === "/index.html")) {
		let n = await t.ASSETS.fetch(e), a = (n.headers.get("content-type") || "").toLowerCase();
		if (n.status === 200 && a.includes("text/html")) try {
			let e = (await tu(!1)).episodes.find((e) => e.id === i);
			if (e) {
				let t = await n.text(), i = au(r.searchParams.get("t")), a = r.searchParams.get("room"), o = su(t, e, r.origin, i, a), s = new Headers(n.headers);
				return s.set("Content-Type", "text/html; charset=utf-8"), s.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(o, {
					status: 200,
					headers: s
				});
			}
		} catch {}
		return n;
	}
	return t.ASSETS.fetch(e);
} };
export { cu as default };
