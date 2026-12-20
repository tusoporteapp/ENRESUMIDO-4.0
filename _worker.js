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
function o(e, t) {
	let n = (e) => ` ${e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")} `, r = n(e), i = n(`${e} ${t}`), a = [
		"redes sociales",
		"prompt",
		"stack overflow",
		"tecnolog",
		"algoritm",
		"glosario tecnologico",
		"cambridge analytica",
		" ia ",
		" ia:",
		"para ia",
		"uso de ia",
		"inteligencia artificial",
		"software",
		"internet",
		"ciberseguridad",
		"blockchain",
		"cripto",
		"robot",
		"chatgpt",
		"llm"
	], o = [
		"ventas",
		"emprend",
		"negocio",
		"financier",
		"kiyosaki",
		"padre rico",
		"activos",
		"ganador",
		"toque de midas",
		"marketing",
		"economia",
		"inversion",
		"finanzas",
		"empresa",
		"liderazgo",
		"productividad",
		"dinero",
		"riqueza",
		"startup",
		"mercado"
	], s = /* @__PURE__ */ "venezuela.venezolano.chavez.caracas.putin.trump.brexit.guerra.conclave.papa.neolitico.sedentarismo.maquiavelo.cartel.machado.elecciones.politica.caudillismo.guacamaya.historia.imperio.revolucion.geopolitic.conflicto.dictadura.democracia.siglo".split(".");
	return a.some((e) => r.includes(e)) ? "Tecnología e IA" : o.some((e) => r.includes(e)) ? "Negocios y Finanzas" : s.some((e) => r.includes(e)) ? "Historia y Geopolítica" : a.some((e) => i.includes(e)) ? "Tecnología e IA" : s.some((e) => i.includes(e)) ? "Historia y Geopolítica" : o.some((e) => i.includes(e)) ? "Negocios y Finanzas" : "Cultura y Pensamiento";
}
function s(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${n}>`, "i"), i = e.match(r);
	return i ? function(e) {
		let t = e.trim(), n = t.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
		return n ? n[1] : t;
	}(i[1]).trim() : "";
}
function c(e, t, n) {
	let r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = RegExp(`<${r}[^>]*\\b${i}=["']([^"']+)["'][^>]*\\/?>`, "i"), o = e.match(a);
	return o ? o[1].trim() : "";
}
function l(t, l = e) {
	let u = t.match(/<channel>([\s\S]*?)<\/channel>/i), d = u ? u[1] : t, f = d.search(/<item[\s>]/i), p = f >= 0 ? d.slice(0, f) : d, m = n(s(p, "title") || "EnResumido"), h = i(s(p, "description") || s(p, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", g = r(c(p, "itunes:image", "href")) || r(s(p, "url")), _ = {
		title: m,
		description: h,
		author: n(s(p, "itunes:author") || s(p, "author") || "EnResumido"),
		language: s(p, "language") || "es",
		link: r(s(p, "link")),
		imageUrl: g,
		feedUrl: l,
		lastUpdated: s(p, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, v = [...d.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], y = v.length, b = [];
	return v.forEach((e, t) => {
		let l = e[1], u = n(s(l, "title")), d = r(c(l, "enclosure", "url"));
		if (!u || !d) return;
		let f = c(l, "enclosure", "type") || "audio/mp4", p = Number.parseInt(c(l, "enclosure", "length") || "0", 10), m = i(s(l, "description") || s(l, "itunes:summary")), h = m.join(" "), v = n(s(l, "guid")) || `ep-${t + 1}`, x = s(l, "pubDate"), S = x ? Date.parse(x) : NaN, C = Number.isNaN(S) ? 0 : S, w = a(s(l, "itunes:duration")), T = r(c(l, "itunes:image", "href")) || g, E = r(s(l, "link")), D = n(s(l, "dc:creator") || _.author || "EnResumido");
		b.push({
			id: v,
			editionNumber: y - t,
			title: u,
			summary: h,
			paragraphs: m.length > 0 ? m : [h || "Resumen en audio de EnResumido."],
			audioUrl: d,
			audioType: f,
			audioBytes: Number.isFinite(p) ? p : 0,
			imageUrl: T,
			episodeUrl: E,
			pubDate: x,
			pubTimestamp: C,
			durationSeconds: w,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(w),
			author: D,
			category: o(u, h)
		});
	}), {
		channel: _,
		episodes: b,
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
// src/utils/loyalty.ts
var u = 255, d = /^[\p{L}\p{N}._\- ]{3,24}$/u, f = /^\d{4}$/, p = [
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
function m(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = p[0];
	for (let e of p) t >= e.min && (n = e);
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
function h(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function g(e) {
	let t = h(e);
	return d.test(t);
}
function _(e) {
	let t = h(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = h(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function v(e) {
	return `u.${_(e)}@enresumido.app`;
}
function y(e) {
	return typeof e == "string" && f.test(e);
}
function b(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function x(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function S(e) {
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
function C(e, t, n) {
	return `v1|L:${x(e)}|S:${x(t)}|D:${x(n)}`;
}
function w(e) {
	let t = b(e.listened), n = b(e.saved), r = b(e.downloaded), i = C(t, n, r);
	for (; i.length > u;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = C(t, n, r);
	}
	return i.slice(0, u);
}
function T(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = S(t.slice(2)) : t.startsWith("S:") ? r = S(t.slice(2)) : t.startsWith("D:") && (i = S(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function E(e, t) {
	return b([...e, ...t]);
}
// server/authCrypto.ts
var D = new TextEncoder(), ee = new TextDecoder(), te = 1e5, ne = 4, re = 18, O = "enresumido_session", ie = `__Host-${O}`, k = 2592e3;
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
function ae(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function oe(e, t) {
	let n = await crypto.subtle.importKey("raw", D.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: te,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function se(e) {
	let t = new Uint8Array(ne);
	crypto.getRandomValues(t);
	let n = await oe(e, t);
	return `v1:${A(t)}:${A(n)}`;
}
async function ce(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = j(n[1]), r = j(n[2]);
		return t.length !== ne || r.length !== re ? !1 : ae(await oe(e, t), r);
	} catch {
		return !1;
	}
}
function le(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function ue(e) {
	return crypto.subtle.importKey("raw", D.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function M(e, t) {
	let n = A(D.encode(JSON.stringify(e))), r = await ue(t), i = await crypto.subtle.sign("HMAC", r, D.encode(n));
	return `${n}.${A(new Uint8Array(i))}`;
}
async function N(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await ue(t);
		if (!ae(j(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, D.encode(e))))) return null;
		let a = JSON.parse(ee.decode(j(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function P(e, t) {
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
function F(e, t) {
	return e ? t ? P(e, t) : P(e, "__Host-enresumido_session") ?? P(e, "enresumido_session") : null;
}
function I(e, t) {
	let n = [
		`${t ? ie : O}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${k}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function L(e) {
	let t = [`${O}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${ie}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var R = "https://api.loyverse.com/v1.0", de = 1e4, et = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, z = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function B(e) {
	let t = e?.trim();
	if (!t) throw new z(503, "El token de Loyverse no está configurado en el servidor.");
	return t;
}
function V(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function tt(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new z(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !et.test(n)) throw new z(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = V(e.id, 128), a = V(e.phone_number, 32), o = V(e.note, 255), s = V(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function H(e) {
	return e === 401 || e === 403 ? new z(502, "Error de autorización con el servicio de Loyverse.") : e === 429 ? new z(429, "Demasiadas solicitudes a Loyverse. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new z(400, "Loyverse rechazó los datos enviados.") : new z(502, "No se pudo completar la operación con Loyverse.");
}
async function U(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(de)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new z(504, "Tiempo de espera agotado al contactar Loyverse.") : new z(502, "No se pudo conectar con el servicio de Loyverse.");
	}
}
async function W(e, t, n = fetch) {
	let r = B(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !et.test(i)) throw new z(400, "El correo electrónico no tiene un formato válido.");
	let a = await U(n, `${R}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw H(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function nt(e, t, n = fetch) {
	let r = B(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new z(400, "Identificador de cliente inválido.");
	let a = await U(n, `${R}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw H(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function rt(e, t, n = fetch) {
	let r = B(e), i = tt(t), a = await U(n, `${R}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw H(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new z(502, "Loyverse devolvió una respuesta incompleta.");
	return o;
}
// server/apiRouter.ts
var it = 6e4, at = 1e4, ot = 2e4, st = 8, ct = 6e5, G = 500, lt = 16384, K = null, ut = 0, q = /* @__PURE__ */ new Map();
function dt(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function J(e, t = 200, n) {
	let r = dt({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function en(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function tn(e, t, n, r) {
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
function Y(e) {
	let t = e.headers.get("cf-connecting-ip");
	if (t) return t.trim();
	let n = e.headers.get("x-forwarded-for");
	return n ? n.split(",")[0].trim() : "local";
}
function nn(e) {
	if (!(q.size <= G)) {
		for (let [t, n] of q) n.resetAt <= e && q.delete(t);
		if (q.size > G) {
			let e = q.size - G, t = 0;
			for (let n of q.keys()) if (q.delete(n), (t += 1) >= e) break;
		}
	}
}
function X(e) {
	let t = Date.now();
	nn(t);
	let n = q.get(e);
	return !n || n.resetAt <= t ? (q.set(e, {
		count: 1,
		resetAt: t + ct
	}), !0) : n.count >= st ? !1 : (n.count += 1, !0);
}
function Z(e) {
	q.delete(e);
}
function Q(e) {
	let t = T(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: m(r),
		history: t
	};
}
function rn(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: b(t.listened),
		saved: b(t.saved),
		downloaded: b(t.downloaded)
	};
}
async function $(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > lt) return null;
		let n = await e.text();
		if (n.length > lt) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function an(t = !1) {
	let n = Date.now();
	if (!t && K && n - ut < it) return K;
	try {
		let r = {
			Accept: "application/rss+xml, application/xml, text/xml",
			"User-Agent": "EnResumidoWebApp/1.0"
		};
		t && (r["Cache-Control"] = "no-cache", r.Pragma = "no-cache");
		let i = await fetch(e, {
			headers: r,
			signal: AbortSignal.timeout(at)
		});
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = l(await i.text(), e);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return K = a, ut = n, a;
	} catch (e) {
		if (K) return K;
		throw e;
	}
}
async function on(e, t) {
	let n = new URL(e.url), { pathname: r } = n, i = e.method.toUpperCase(), a = t.LOYVERSE_API_TOKEN?.trim() || "", o = en(e, n);
	if (tn(e, n, r, i)) return J({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (r === "/api/health" && i === "GET") return J({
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
			let n = await an(e), i = J({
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
			return J({ error: "No se pudo cargar el catálogo de EnResumido desde el feed RSS." }, 502);
		}
	}
	if (r === "/api/stream" && i === "GET") {
		if (a) {
			let n = le(a, t.SESSION_SECRET), r = F(e.headers.get("cookie"));
			if (!(r && await N(r, n))) return J({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let r = n.searchParams.get("id")?.trim();
		if (!r) return J({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await an(!1)).episodes.find((e) => e.id === r);
			if (!e) return J({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(ot)
			});
			if (!t.ok || !t.body) return J({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let n = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (n && !n.startsWith("audio/") && n !== "application/octet-stream") return J({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = dt({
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
		setCookies: L(o),
		clearSiteData: !0
	});
	if (!a) return r.startsWith("/api/auth/") || r.startsWith("/api/account/") ? J({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : J({ error: "Ruta API no encontrada." }, 404);
	let s = le(a, t.SESSION_SECRET);
	try {
		if (r === "/api/auth/continue" && i === "POST") {
			let t = await $(e);
			if (!t) return J({ error: "Solicitud inválida." }, 400);
			let n = h(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!g(n)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!y(r)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = _(n), c = `cont:${Y(e)}:${i}`;
			if (!X(c)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = v(n), u = await W(a, l);
			if (u) {
				if (!await ce(r, u.customer_code)) return J({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${n.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				Z(c);
				let e = await M({
					cid: u.id,
					u: i,
					name: u.name,
					exp: Date.now() + k * 1e3
				}, s);
				return J({
					user: Q(u),
					created: !1
				}, 200, { setCookie: I(e, o) });
			}
			let d = rn(t.initialHistory), f = await rt(a, {
				name: n,
				email: l,
				customer_code: await se(r),
				note: w(d),
				total_points: d.listened.length
			});
			Z(c);
			let p = await M({
				cid: f.id,
				u: i,
				name: f.name,
				exp: Date.now() + k * 1e3
			}, s);
			return J({
				user: Q(f),
				created: !0
			}, 201, { setCookie: I(p, o) });
		}
		if (r === "/api/auth/register" && i === "POST") {
			let t = await $(e);
			if (!t) return J({ error: "Solicitud inválida." }, 400);
			let n = h(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!g(n)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!y(r)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = _(n), c = `reg:${Y(e)}:${i}`;
			if (!X(c)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = v(n);
			if (await W(a, l)) return J({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let u = rn(t.initialHistory), d = await rt(a, {
				name: n,
				email: l,
				customer_code: await se(r),
				note: w(u),
				total_points: u.listened.length
			});
			Z(c);
			let f = await M({
				cid: d.id,
				u: i,
				name: d.name,
				exp: Date.now() + k * 1e3
			}, s);
			return J({ user: Q(d) }, 201, { setCookie: I(f, o) });
		}
		if (r === "/api/auth/login" && i === "POST") {
			let t = await $(e);
			if (!t) return J({ error: "Solicitud inválida." }, 400);
			let n = h(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!g(n) || !y(r)) return J({ error: "Usuario o clave incorrectos." }, 401);
			let i = _(n), c = `login:${Y(e)}:${i}`;
			if (!X(c)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = await W(a, v(n)), u = l ? await ce(r, l.customer_code) : !1;
			if (!l || !u) return J({ error: "Usuario o clave incorrectos." }, 401);
			Z(c);
			let d = await M({
				cid: l.id,
				u: i,
				name: l.name,
				exp: Date.now() + k * 1e3
			}, s);
			return J({ user: Q(l) }, 200, { setCookie: I(d, o) });
		}
		if (r === "/api/account/me" && i === "GET") {
			let t = F(e.headers.get("cookie"));
			if (!t) return J({
				authenticated: !1,
				user: null
			});
			let n = await N(t, s);
			if (!n) return J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: L(o) });
			let r = await nt(a, n.cid);
			return r ? J({
				authenticated: !0,
				user: Q(r)
			}) : J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: L(o) });
		}
		if (r === "/api/account/sync" && i === "POST") {
			let t = F(e.headers.get("cookie")), n = t ? await N(t, s) : null;
			if (!n) return J({ error: "Sesión no válida o expirada." }, 401);
			let r = await $(e);
			if (!r) return J({ error: "Solicitud inválida." }, 400);
			let i = await nt(a, n.cid);
			if (!i) return J({ error: "La cuenta ya no existe." }, 401, { setCookies: L(o) });
			let c = T(i.note), l = Array.isArray(r.listened) ? E(c.listened, b(r.listened)) : c.listened, u = Array.isArray(r.downloaded) ? E(c.downloaded, b(r.downloaded)) : c.downloaded, d = Array.isArray(r.saved) ? b(r.saved) : c.saved, f = +(r.incrementPoints === 1), p = typeof i.total_points == "number" && Number.isFinite(i.total_points) ? Math.max(0, Math.round(i.total_points)) : c.listened.length, m = Math.max(p + f, l.length), h = w({
				listened: l,
				saved: d,
				downloaded: u
			});
			return J({ user: Q(await rt(a, {
				id: i.id,
				name: i.name,
				email: i.email || v(i.name),
				customer_code: i.customer_code,
				note: h,
				total_points: m
			})) });
		}
		return J({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof z ? J({ error: e.message }, e.status) : J({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var sn = { async fetch(e, t) {
	return new URL(e.url).pathname.startsWith("/api/") ? on(e, t) : t.ASSETS.fetch(e);
} };
export { sn as default };
