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
async function M(e) {
	return crypto.subtle.importKey("raw", D.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function N(e, t) {
	let n = A(D.encode(JSON.stringify(e))), r = await M(t), i = await crypto.subtle.sign("HMAC", r, D.encode(n));
	return `${n}.${A(new Uint8Array(i))}`;
}
async function le(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await M(t);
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
function ue(e, t) {
	return e ? t ? P(e, t) : P(e, "__Host-enresumido_session") ?? P(e, "enresumido_session") : null;
}
function de(e, t) {
	let n = [
		`${t ? ie : O}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${k}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function F(e) {
	let t = [`${O}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${ie}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var I = "https://api.loyverse.com/v1.0", et = 1e4, L = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, R = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function z(e) {
	let t = e?.trim();
	if (!t) throw new R(503, "El token de Loyverse no está configurado en el servidor.");
	return t;
}
function B(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function tt(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new R(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !L.test(n)) throw new R(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = B(e.id, 128), a = B(e.phone_number, 32), o = B(e.note, 255), s = B(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function V(e) {
	return e === 401 || e === 403 ? new R(502, "Error de autorización con el servicio de Loyverse.") : e === 429 ? new R(429, "Demasiadas solicitudes a Loyverse. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new R(400, "Loyverse rechazó los datos enviados.") : new R(502, "No se pudo completar la operación con Loyverse.");
}
async function H(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(et)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new R(504, "Tiempo de espera agotado al contactar Loyverse.") : new R(502, "No se pudo conectar con el servicio de Loyverse.");
	}
}
async function U(e, t, n = fetch) {
	let r = z(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !L.test(i)) throw new R(400, "El correo electrónico no tiene un formato válido.");
	let a = await H(n, `${I}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw V(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function W(e, t, n = fetch) {
	let r = z(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new R(400, "Identificador de cliente inválido.");
	let a = await H(n, `${I}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw V(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function G(e, t, n = fetch) {
	let r = z(e), i = tt(t), a = await H(n, `${I}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw V(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new R(502, "Loyverse devolvió una respuesta incompleta.");
	return o;
}
// server/apiRouter.ts
var nt = 3e5, rt = 1e4, it = 2e4, at = 8, ot = 6e5, K = 500, st = 16384, q = null, ct = 0, J = /* @__PURE__ */ new Map();
function lt(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function Y(e, t = 200, n) {
	let r = lt({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function ut(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function dt(e, t, n, r) {
	if (!(r === "POST" || n.startsWith("/api/account/") || n === "/api/download")) return !1;
	let i = e.headers.get("sec-fetch-site")?.trim().toLowerCase();
	if (i && i !== "same-origin" && i !== "none") return !0;
	if (r === "POST") {
		let n = e.headers.get("origin")?.trim();
		if (n && n !== t.origin) return !0;
	}
	return !1;
}
function en(e) {
	let t = e.headers.get("cf-connecting-ip");
	if (t) return t.trim();
	let n = e.headers.get("x-forwarded-for");
	return n ? n.split(",")[0].trim() : "local";
}
function tn(e) {
	if (!(J.size <= K)) {
		for (let [t, n] of J) n.resetAt <= e && J.delete(t);
		if (J.size > K) {
			let e = J.size - K, t = 0;
			for (let n of J.keys()) if (J.delete(n), (t += 1) >= e) break;
		}
	}
}
function X(e) {
	let t = Date.now();
	tn(t);
	let n = J.get(e);
	return !n || n.resetAt <= t ? (J.set(e, {
		count: 1,
		resetAt: t + ot
	}), !0) : n.count >= at ? !1 : (n.count += 1, !0);
}
function nn(e) {
	J.delete(e);
}
function Z(e) {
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
async function Q(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > st) return null;
		let n = await e.text();
		if (n.length > st) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function $(t = !1) {
	let n = Date.now();
	if (!t && q && n - ct < nt) return q;
	try {
		let t = await fetch(e, {
			headers: {
				Accept: "application/rss+xml, application/xml, text/xml",
				"User-Agent": "EnResumidoWebApp/1.0"
			},
			signal: AbortSignal.timeout(rt)
		});
		if (!t.ok) throw Error(`RSS upstream returned HTTP ${t.status}`);
		let r = l(await t.text(), e);
		if (r.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return q = r, ct = n, r;
	} catch (e) {
		if (q) return q;
		throw e;
	}
}
function an(e, t, n) {
	let r = e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64) || "enresumido-audio", i = "m4a", a = t.toLowerCase(), o = n.toLowerCase();
	return a.includes(".mp3") || o.includes("mpeg") ? i = "mp3" : a.includes(".wav") || o.includes("wav") ? i = "wav" : (a.includes(".ogg") || o.includes("ogg")) && (i = "ogg"), `${r}.${i}`;
}
async function on(e, t) {
	let n = new URL(e.url), { pathname: r } = n, i = e.method.toUpperCase(), a = t.LOYVERSE_API_TOKEN?.trim() || "", o = ut(e, n);
	if (dt(e, n, r, i)) return Y({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (r === "/api/health" && i === "GET") return Y({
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
			let n = Y(await $(e), 200, { cacheControl: "public, max-age=120, s-maxage=300" });
			if (t) try {
				await t.put(r, n.clone());
			} catch {}
			return n;
		} catch {
			return Y({ error: "No se pudo cargar el catálogo de EnResumido desde el feed RSS." }, 502);
		}
	}
	if (r === "/api/download" && i === "GET") {
		let e = n.searchParams.get("id")?.trim();
		if (!e) return Y({ error: "Falta el identificador del episodio." }, 400);
		try {
			let t = (await $(!1)).episodes.find((t) => t.id === e);
			if (!t) return Y({ error: "Episodio no encontrado en el catálogo." }, 404);
			let n = await fetch(t.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(it)
			});
			if (!n.ok || !n.body) return Y({ error: "No se pudo descargar el audio desde el origen." }, 502);
			let r = (n.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return Y({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = an(t.title, t.audioUrl, t.audioType), a = lt({
				"Content-Type": r || t.audioType || "audio/mp4",
				"Content-Disposition": `attachment; filename="${i}"`,
				"Content-Security-Policy": "default-src 'none'; sandbox",
				"Cache-Control": "private, max-age=3600"
			}), o = n.headers.get("content-length");
			return o && a.set("Content-Length", o), new Response(n.body, {
				status: 200,
				headers: a
			});
		} catch {
			return Y({ error: "Error al preparar la descarga del audio." }, 502);
		}
	}
	if (r === "/api/auth/logout" && i === "POST") return Y({ ok: !0 }, 200, {
		setCookies: F(o),
		clearSiteData: !0
	});
	if (!a) return r.startsWith("/api/auth/") || r.startsWith("/api/account/") ? Y({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : Y({ error: "Ruta API no encontrada." }, 404);
	let s = function(e, t) {
		let n = t?.trim();
		return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
	}(a, t.SESSION_SECRET);
	try {
		if (r === "/api/auth/register" && i === "POST") {
			let t = await Q(e);
			if (!t) return Y({ error: "Solicitud inválida." }, 400);
			let n = h(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!g(n)) return Y({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!y(r)) return Y({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = _(n), c = `reg:${en(e)}:${i}`;
			if (!X(c)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = v(n);
			if (await U(a, l)) return Y({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let u = rn(t.initialHistory), d = await G(a, {
				name: n,
				email: l,
				customer_code: await se(r),
				note: w(u),
				total_points: u.listened.length
			});
			nn(c);
			let f = await N({
				cid: d.id,
				u: i,
				name: d.name,
				exp: Date.now() + k * 1e3
			}, s);
			return Y({ user: Z(d) }, 201, { setCookie: de(f, o) });
		}
		if (r === "/api/auth/login" && i === "POST") {
			let t = await Q(e);
			if (!t) return Y({ error: "Solicitud inválida." }, 400);
			let n = h(String(t.username ?? "")), r = typeof t.pin == "string" ? t.pin.trim() : "";
			if (!g(n) || !y(r)) return Y({ error: "Usuario o clave incorrectos." }, 401);
			let i = _(n), c = `login:${en(e)}:${i}`;
			if (!X(c)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = await U(a, v(n)), u = l ? await ce(r, l.customer_code) : !1;
			if (!l || !u) return Y({ error: "Usuario o clave incorrectos." }, 401);
			nn(c);
			let d = await N({
				cid: l.id,
				u: i,
				name: l.name,
				exp: Date.now() + k * 1e3
			}, s);
			return Y({ user: Z(l) }, 200, { setCookie: de(d, o) });
		}
		if (r === "/api/account/me" && i === "GET") {
			let t = ue(e.headers.get("cookie"));
			if (!t) return Y({
				authenticated: !1,
				user: null
			});
			let n = await le(t, s);
			if (!n) return Y({
				authenticated: !1,
				user: null
			}, 200, { setCookies: F(o) });
			let r = await W(a, n.cid);
			return r ? Y({
				authenticated: !0,
				user: Z(r)
			}) : Y({
				authenticated: !1,
				user: null
			}, 200, { setCookies: F(o) });
		}
		if (r === "/api/account/sync" && i === "POST") {
			let t = ue(e.headers.get("cookie")), n = t ? await le(t, s) : null;
			if (!n) return Y({ error: "Sesión no válida o expirada." }, 401);
			let r = await Q(e);
			if (!r) return Y({ error: "Solicitud inválida." }, 400);
			let i = await W(a, n.cid);
			if (!i) return Y({ error: "La cuenta ya no existe." }, 401, { setCookies: F(o) });
			let c = T(i.note), l = Array.isArray(r.listened) ? E(c.listened, b(r.listened)) : c.listened, u = Array.isArray(r.downloaded) ? E(c.downloaded, b(r.downloaded)) : c.downloaded, d = Array.isArray(r.saved) ? b(r.saved) : c.saved, f = +(r.incrementPoints === 1), p = typeof i.total_points == "number" && Number.isFinite(i.total_points) ? Math.max(0, Math.round(i.total_points)) : c.listened.length, m = Math.max(p + f, l.length), h = w({
				listened: l,
				saved: d,
				downloaded: u
			});
			return Y({ user: Z(await G(a, {
				id: i.id,
				name: i.name,
				email: i.email || v(i.name),
				customer_code: i.customer_code,
				note: h,
				total_points: m
			})) });
		}
		return Y({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof R ? Y({ error: e.message }, e.status) : Y({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var sn = { async fetch(e, t) {
	return new URL(e.url).pathname.startsWith("/api/") ? on(e, t) : t.ASSETS.fetch(e);
} };
export { sn as default };
