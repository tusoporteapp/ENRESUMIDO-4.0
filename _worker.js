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
], t = "https://docs.google.com/forms/d/e/1FAIpQLScJcL8DM7TrwOidD_UhuY4rO7_04DLL9Xz4BaLPeTInsCCQHA/formResponse", n = {
	companyName: "entry.1628717334",
	contactName: "entry.2067563320",
	contactEmail: "entry.1037921752",
	websiteOrSocial: "entry.629054840",
	sector: "entry.217586929",
	adFormats: "entry.708866635",
	budgetRange: "entry.485160164",
	startDateBase: "entry.1286513855",
	comments: "entry.439960106",
	objective: "entry.1123807992",
	targetAudiences: "entry.2048033303"
}, r = [
	{
		value: "Tecnologia",
		label: "Tecnología"
	},
	{
		value: "Educacion",
		label: "Educación"
	},
	{
		value: "Finanzas",
		label: "Finanzas"
	},
	{
		value: "Moda y Belleza",
		label: "Moda y Belleza"
	},
	{
		value: "Salud y Bienestar",
		label: "Salud y Bienestar"
	},
	{
		value: "Entretenimiento",
		label: "Entretenimiento"
	},
	{
		value: "Otro",
		label: "Otro"
	}
], i = [
	{
		value: "Banner superior",
		label: "Banner superior"
	},
	{
		value: "Articulo patrocinado",
		label: "Artículo patrocinado"
	},
	{
		value: "Notificacion push",
		label: "Notificación push"
	},
	{
		value: "Mencion en el resumen diario",
		label: "Mención en el resumen diario"
	}
], a = [
	{
		value: "Menos de quinientos dolares",
		label: "Menos de $500 USD"
	},
	{
		value: "Entre quinientos y mil quinientos dolares",
		label: "$500 – $1,500 USD"
	},
	{
		value: "Mas de mil quinientos dolares",
		label: "Más de $1,500 USD"
	}
], o = [
	{
		value: "Reconocimiento de marca",
		label: "Reconocimiento de marca"
	},
	{
		value: "Generación de leads",
		label: "Generación de leads"
	},
	{
		value: "Aumento de ventas directas",
		label: "Aumento de ventas directas"
	},
	{
		value: "Tráfico al sitio web",
		label: "Tráfico al sitio web"
	}
], s = [
	{
		value: "Jóvenes profesionales (18-25 años)",
		label: "Jóvenes profesionales (18–25)"
	},
	{
		value: "Adultos contemporáneos (26-40 años)",
		label: "Adultos contemporáneos (26–40)"
	},
	{
		value: "Adultos mayores (41+ años)",
		label: "Adultos mayores (41+)"
	},
	{
		value: "Estudiantes",
		label: "Estudiantes"
	},
	{
		value: "Emprendedores y empresarios",
		label: "Emprendedores y empresarios"
	}
];
function c(e) {
	switch (e) {
		case "mencion-audio": return "Mencion en el resumen diario";
		case "banner-app": return "Banner superior";
		case "patrocinio-categoria":
		case "saga-estudio":
		case "otro": return "Articulo patrocinado";
		default: return i.some((t) => t.value === e) ? e : null;
	}
}
function l(e) {
	let t = new URLSearchParams();
	t.set(n.companyName, e.companyName), t.set(n.contactName, e.contactName), t.set(n.contactEmail, e.contactEmail), e.websiteOrSocial && t.set(n.websiteOrSocial, e.websiteOrSocial), e.sector && t.set(n.sector, e.sector);
	for (let r of e.adFormats) t.append(n.adFormats, r);
	if (e.budgetRange && t.set(n.budgetRange, e.budgetRange), e.startDate && /^\d{4}-\d{2}-\d{2}$/.test(e.startDate)) {
		let [r, i, a] = e.startDate.split("-"), o = Number.parseInt(i, 10), s = Number.parseInt(a, 10);
		o >= 1 && o <= 12 && s >= 1 && s <= 31 && (t.set(`${n.startDateBase}_year`, r), t.set(`${n.startDateBase}_month`, String(o)), t.set(`${n.startDateBase}_day`, String(s)));
	}
	if (e.comments && t.set(n.comments, e.comments), e.objective && t.set(n.objective, e.objective), e.targetAudiences) for (let r of e.targetAudiences) t.append(n.targetAudiences, r);
	return t;
}
// server/bold.ts
var u = "https://integrations.api.bold.co", d = 4e3, f = 864e5;
async function p(e, t) {
	let n = e.trim();
	if (!n) throw Error("Falta la llave de identidad de Bold.");
	let r = t.currency === "USD" ? "USD" : "COP", i = function(e, t) {
		let n = Math.round(Math.max(0, e) * (typeof t == "number" && Number.isFinite(t) && t >= 1e3 ? t : d) / 1e3) * 1e3;
		return Math.max(1e3, n);
	}(t.amountUsd, t.usdToCopRate), a = r === "USD" ? Math.max(1, Math.round(t.amountUsd)) : i, o = (Date.now() + f) * 1e6, s = t.description.trim().slice(0, 100) || "Apoyo EnResumido", c = await fetch(`${u}/online/link/v1`, {
		method: "POST",
		headers: {
			Authorization: `x-api-key ${n}`,
			"Content-Type": "application/json",
			Accept: "application/json"
		},
		body: JSON.stringify({
			amount_type: "CLOSE",
			amount: {
				currency: r,
				total_amount: a,
				tip_amount: 0
			},
			description: s,
			callback_url: t.callbackUrl,
			expiration_date: o
		})
	}), l = await c.text(), p = null;
	try {
		p = JSON.parse(l);
	} catch {
		p = null;
	}
	if (!c.ok) {
		let e = Array.isArray(p?.errors) && p.errors.length > 0 ? String(p.errors[0]?.message ?? p.errors[0]) : `HTTP ${c.status}`;
		throw Error(`No se pudo crear el link de pago en Bold (${e}).`);
	}
	let m = p?.payload && typeof p.payload == "object" ? p.payload : null, h = typeof m?.payment_link == "string" ? m.payment_link.trim() : "", g = typeof m?.url == "string" ? m.url.trim() : "";
	if (!h || !g || !g.startsWith("https://")) throw Error("Bold no devolvió un enlace de pago válido.");
	return {
		paymentLinkId: h,
		url: g,
		currency: r,
		totalAmount: a,
		amountCop: i
	};
}
async function m(e, t) {
	let n = e.trim(), r = t.trim();
	if (!n || !r) return "UNKNOWN";
	let i = await fetch(`${u}/online/link/v1/${encodeURIComponent(r)}`, {
		method: "GET",
		headers: {
			Authorization: `x-api-key ${n}`,
			Accept: "application/json"
		}
	});
	if (!i.ok) return "UNKNOWN";
	let a = await i.json().catch(() => null), o = String(a?.payload?.status ?? a?.status ?? "").trim().toUpperCase();
	return o === "PAID" || o === "ACTIVE" || o === "PROCESSING" || o === "EXPIRED" || o === "CANCELLED" ? o : "UNKNOWN";
}
function h(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += e[n].toString(16).padStart(2, "0");
	return t;
}
function g(e) {
	let t = new TextEncoder().encode(e), n = "";
	for (let e = 0; e < t.length; e += 1) n += String.fromCharCode(t[e]);
	return btoa(n);
}
function _(e, t) {
	let n = e.trim().toLowerCase(), r = t.trim().toLowerCase();
	if (n.length !== r.length || n.length === 0) return !1;
	let i = 0;
	for (let e = 0; e < n.length; e += 1) i |= n.charCodeAt(e) ^ r.charCodeAt(e);
	return i === 0;
}
async function v(e, t) {
	let n = new TextEncoder(), r = await crypto.subtle.importKey("raw", n.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign"]), i = await crypto.subtle.sign("HMAC", r, n.encode(t));
	return h(new Uint8Array(i));
}
async function y(e, t, n) {
	let r = t?.trim() ?? "";
	if (!r) return !1;
	let i = n.map((e) => e.trim()).filter(Boolean);
	if (i.length === 0) return !1;
	let a = g(e);
	for (let t of i) if (_(await v(t, e), r) || _(await v(t, a), r)) return !0;
	return !1;
}
function b(e) {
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
var x = /^\s*(?:[\[(])?(\d{1,2}:\d{2}(?::\d{2})?)(?:[\])])?\s*(?:[-–—|:]\s*)?(.+?)\s*$/;
function S(e) {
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
function C(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").replace(/^[-–—:|•*]+\s*/, "").trim().slice(0, 90) : "";
}
function w(e, t) {
	let n = Array.isArray(e) ? e : e && typeof e == "object" && Array.isArray(e.chapters) ? e.chapters : [];
	if (n.length === 0) return [];
	let r = Number.isFinite(t) && t > 60 ? Math.floor(t) - 15 : 1e400, i = [];
	for (let e of n) {
		if (!e || typeof e != "object") continue;
		let t = e, n = C(t.title);
		if (n.length < 3) continue;
		let a = null;
		typeof t.timestamp == "string" && t.timestamp.trim() && (a = S(t.timestamp)), a === null && (typeof t.startSeconds == "number" || typeof t.startSeconds == "string") && (a = S(t.startSeconds)), a === null && (typeof t.start == "number" || typeof t.start == "string") && (a = S(t.start)), a === null || a < 0 || a >= r || i.push({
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
function T(e, t) {
	let n = [], r = [], i = e.map((e) => e.split(/\r?\n/));
	i.forEach((e, t) => {
		e.forEach((e, i) => {
			let a = e.match(x);
			if (a) {
				let e = S(a[1]), o = C(a[2]);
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
	let a = w(n, t);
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
function E(e, t, n = Date.now(), r = !0) {
	return !Number.isFinite(e.pubTimestamp) || e.pubTimestamp <= 0 || n - e.pubTimestamp >= 36e5 || (Array.isArray(e.chapters) && e.chapters.length >= 2 || Array.isArray(t) && t.length >= 2) && r !== !1;
}
// src/utils/rssParser.ts
var D = "https://anchor.fm/s/10511e0a8/podcast/rss", O = {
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
function k(e) {
	return e.replace(/&#x([0-9a-fA-F]+);/g, (e, t) => {
		let n = Number.parseInt(t, 16);
		return Number.isFinite(n) ? String.fromCodePoint(n) : "";
	}).replace(/&#(\d+);/g, (e, t) => {
		let n = Number.parseInt(t, 10);
		return Number.isFinite(n) ? String.fromCodePoint(n) : "";
	}).replace(/&([a-zA-Z]+);/g, (e, t) => {
		let n = t.toLowerCase();
		return n in O ? O[n] : e;
	});
}
function A(e) {
	if (!e) return "";
	let t = k(e.trim());
	try {
		let e = new URL(t);
		return e.protocol === "https:" || e.protocol === "http:" ? e.toString() : "";
	} catch {
		return "";
	}
}
function ee(e) {
	return e ? k(k(e).replace(/<\s*(script|style)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "").replace(/<\s*br\s*\/?>/gi, "\n").replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi, "\n\n").replace(/<[^>]*>/g, "")).replace(/\r\n/g, "\n").split(/\n{2,}/).map((e) => e.replace(/\s+/g, " ").trim()).filter((e) => e.length > 0) : [];
}
function te(e) {
	if (!e) return 0;
	let t = e.trim();
	if (/^\d+$/.test(t)) return Number.parseInt(t, 10);
	let n = t.split(":").map((e) => Number.parseInt(e, 10));
	return n.some((e) => Number.isNaN(e) || e < 0) ? 0 : n.length === 3 ? n[0] * 3600 + n[1] * 60 + n[2] : n.length === 2 ? n[0] * 60 + n[1] : 0;
}
function j(e) {
	return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function M(e) {
	switch (j(e)) {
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
function N(e) {
	let t = e.trim();
	if (!t) return {
		category: null,
		cleanTitle: ""
	};
	let n = t.match(/^\s*\[([^\]]{3,20})\]\s*(?:[-–—:|]\s*)?(.+)$/u);
	if (n) {
		let e = M(n[1]), t = n[2].trim();
		if (e && t) return {
			category: e,
			cleanTitle: t
		};
	}
	let r = t.match(/^\s*([\p{L}]{3,20})\s*[-–—|:]\s*(.+)$/u);
	if (r) {
		let e = M(r[1]), t = r[2].trim();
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
function ne(e) {
	let t = null, n = [];
	for (let r of e) {
		let e = r;
		e = e.replace(/Categor[ií]a\s*:\s*([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/giu, (e, n) => {
			let r = M(n);
			return r ? (t ||= r, " ") : e;
		}), e = e.replace(/(^|\s)#([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/gu, (e, n, r) => {
			let i = M(r);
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
function re(e) {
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
function ie(e, t) {
	let n = N(e).category;
	if (n) return n;
	let r = ne([t]).category;
	if (r) return r;
	let i = (e) => ` ${j(e)} `, a = i(e), o = i(`${e} ${t}`), s = [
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
function P(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${n}>`, "i"), i = e.match(r);
	return i ? function(e) {
		let t = e.trim(), n = t.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
		return n ? n[1] : t;
	}(i[1]).trim() : "";
}
function ae(e, t, n) {
	let r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = RegExp(`<${r}[^>]*\\b${i}=["']([^"']+)["'][^>]*\\/?>`, "i"), o = e.match(a);
	return o ? o[1].trim() : "";
}
function F(e, t = D) {
	let n = e.match(/<channel>([\s\S]*?)<\/channel>/i), r = n ? n[1] : e, i = r.search(/<item[\s>]/i), a = i >= 0 ? r.slice(0, i) : r, o = k(P(a, "title") || "EnResumido"), s = ee(P(a, "description") || P(a, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", c = A(ae(a, "itunes:image", "href")) || A(P(a, "url")), l = {
		title: o,
		description: s,
		author: k(P(a, "itunes:author") || P(a, "author") || "EnResumido"),
		language: P(a, "language") || "es",
		link: A(P(a, "link")),
		imageUrl: c,
		feedUrl: t,
		lastUpdated: P(a, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, u = [...r.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], d = u.length, f = [];
	return u.forEach((e, t) => {
		let n = e[1], r = k(P(n, "title")), i = A(ae(n, "enclosure", "url"));
		if (!r || !i) return;
		let a = ae(n, "enclosure", "type") || "audio/mp4", o = Number.parseInt(ae(n, "enclosure", "length") || "0", 10), s = ee(P(n, "description") || P(n, "itunes:summary")), { category: u, cleanTitle: p } = N(r), { category: m, cleanParagraphs: h } = ne(s), { sagaTitle: g, cleanedParagraphs: _ } = re(h), v = te(P(n, "itunes:duration")), y = [];
		for (let e of n.matchAll(/<psc:chapter\b([^>]*)\/?>(?:<\/psc:chapter>)?/gi)) {
			let t = e[1], n = t.match(/\bstart=["']([^"']+)["']/i)?.[1] ?? "", r = t.match(/\btitle=["']([^"']+)["']/i)?.[1] ?? "", i = S(n), a = k(r).trim();
			i !== null && a.length >= 3 && y.push({
				startSeconds: i,
				title: a
			});
		}
		let b = w(y, v), { chapters: x, cleanedParagraphs: C } = T(_, v), E = b.length >= 2 ? b : x, D = C.join(" "), O = u ?? m ?? ie(p, D), j = k(P(n, "guid")) || `ep-${t + 1}`, M = P(n, "pubDate"), F = M ? Date.parse(M) : NaN, oe = Number.isNaN(F) ? 0 : F, se = A(ae(n, "itunes:image", "href")) || c, ce = A(P(n, "link")), I = k(P(n, "dc:creator") || l.author || "EnResumido");
		f.push({
			id: j,
			editionNumber: d - t,
			title: p,
			summary: D,
			paragraphs: C.length > 0 ? C : [D || "Resumen en audio de EnResumido."],
			audioUrl: i,
			audioType: a,
			audioBytes: Number.isFinite(o) ? o : 0,
			imageUrl: se,
			episodeUrl: ce,
			pubDate: M,
			pubTimestamp: oe,
			durationSeconds: v,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(v),
			author: I,
			category: O,
			...g ? { sagaTitle: g } : {},
			...E.length >= 2 ? { chapters: E } : {}
		});
	}), {
		channel: l,
		episodes: f,
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
// src/utils/moderationFilter.ts
var oe = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/|onlyfans\.com|discord\.gg\/)\S+/gi, se = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, ce = /(?<!\d)(?:\+?\d[\s\-().]*){8,15}(?!\d)/g, I = {
	4: "a",
	"@": "a",
	3: "e",
	1: "i",
	"!": "i",
	0: "o",
	$: "s",
	5: "s",
	7: "t"
}, le = /* @__PURE__ */ new Set(/* @__PURE__ */ "hijueputa.hijueputas.hijodeputa.hijosdeputa.hp.hpta.hptas.malparido.malparida.malparidos.malparidas.gonorrea.gonorreas.pirobo.pirobos.carechimba.chimba.marica.maricas.maricon.maricones.maricona.puta.puto.putas.putos.putita.putito.pendejo.pendeja.pendejos.pendejas.cabron.cabrona.cabrones.cabronas.verga.vergas.vergazo.chinga.chingar.chingada.chingado.chingon.pinche.cono.joder.jodido.jodida.mierda.mierdas.estupido.estupida.estupidos.estupidas.idiota.idiotas.imbecil.imbeciles.zorra.zorras.perra.perras.bastardo.bastarda.bastardos.culero.culera.cagada.cagar.carajo.mamaguevo.mamahuevo.weon.huevon.guevon.boludo.pelotudo.conchudo.conchetumare.ctm.chupapija.pija.pajero.gilipollas.capullo.subnormal.retrasado.retrasada.tarado.tarada.soplapollas.polla.chocho.follar.tetas.pene.picha.careverga.mamon.mamona.culiao.culia.chupalo.comemierda.fuck.fucking.fucker.fuckers.fck.fuk.fking.motherfucker.motherfucking.mf.stfu.wtf.bitch.bitches.asshole.assholes.shit.shitty.bullshit.dick.dickhead.pussy.cunt.slut.whore.bastard.nigger.nigga.faggot.fag.retard.retarded.cock.cocksucker.dumbass.jackass.prick.wanker.twat.kys.porra.caralho.buceta.putaria.fdp.merda.viado.arrombado.arrombada.corno.otario.otaria.babaca.cuzao.desgracado.desgracada.piranha.vagabunda.vagabundo.cacete.foder.foda.pau.boquete.putain.merde.connard.connasse.salope.encule.enculer.bordel.batard.nique.niquer.fdp.bite.couille.couilles.chier.conne.petasse.pd.cazzo.merda.stronzo.stronza.vaffanculo.puttana.troia.bastardo.coglione.coglioni.figa.minchia.fanculo.cretino.testadicazzo.cornuto.frocio.scheisse.scheiss.arschloch.hurensohn.ficken.fick.fotze.schlampe.wichser.idiot.missgeburt.bastard.schwuchtel.hure".split(".")), ue = /* @__PURE__ */ "hijueputa.hijodeputa.tomarnocu.malparido.malparida.gonorrea.carechimba.motherfucker.asshole.vaffanculo.hurensohn.arschloch.conchetumare.comemierda.hpta.fuck.puta.puto.mierda.bitch.cunt.nigger.faggot.caralho.putain.stronzo.scheisse".split(".");
function de(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function fe(e) {
	let t = de(e).toLowerCase(), n = "";
	for (let e of t) I[e] ? n += I[e] : /[a-z]/.test(e) && (n += e);
	return n.replace(/([a-z])\1{2,}/g, "$1$1").replace(/([a-z])\1+/g, "$1");
}
function pe(e) {
	let t = de(e).toLowerCase(), n = "";
	for (let e of t) I[e] ? n += I[e] : /[a-z]/.test(e) && (n += e);
	return n.replace(/([a-z])\1{2,}/g, "$1$1");
}
function me(e, t = 280) {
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
	if (oe.test(n)) return oe.lastIndex = 0, {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "spam"
	};
	if (oe.lastIndex = 0, se.test(n) || ce.test(n)) return se.lastIndex = 0, ce.lastIndex = 0, {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "pii"
	};
	se.lastIndex = 0, ce.lastIndex = 0;
	let r = !1, i = n.split(/(\s+)/).map((e) => {
		if (/^\s+$/.test(e)) return e;
		let t = e.replace(/^[^A-Za-zÀ-ÿ0-9@$!]+|[^A-Za-zÀ-ÿ0-9@$!]+$/g, "");
		if (!t) return e;
		let n = pe(t), i = fe(t);
		return n && le.has(n) || i && le.has(i) ? (r = !0, "***") : e;
	});
	if (r) return {
		ok: !1,
		cleaned: "",
		censored: !0,
		blockedReason: "profanity"
	};
	let a = i.join("").slice(0, t).trim(), o = function(e) {
		return de(e).toLowerCase().split("").map((e) => I[e] ?? e).join("").replace(/[^a-z]/g, "");
	}(a);
	if (o.length >= 4 && ue.some((e) => o.includes(e))) {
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
function he(e) {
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
function ge(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\s+/g, " ").trim();
	return t.length < 2 ? null : t.slice(0, 180);
}
var _e = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/)\S+/gi, et = /\b(hijueputa|hpta|malparid[oa]s?|gonorrea|pirobo|carechimba|marica|maric[oó]n|put[oa]s?|pendej[oa]s?|cabr[oó]n(?:es)?|verga|chinga(?:r|da|do)?|coño|joder|mierda|est[uú]pid[oa]s?|idiota|imb[eé]cil|zorra|fuck(?:ing|er)?|bitch|asshole|motherfucker|shit)\b/gi;
function tt(e) {
	let t = ge(e);
	if (!t) return null;
	let n = t.replace(_e, "[enlace bloqueado]").trim();
	if (n === "[enlace bloqueado]" || n.length < 2) return null;
	let r = me(n, 180);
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
function ft(e) {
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
function pt(e, t = Date.now()) {
	return e ? !!(e.permanent || typeof e.voiceBannedUntil == "number" && e.voiceBannedUntil > t) : !1;
}
function mt(e, t = Date.now()) {
	if (!e) return "";
	if (e.permanent) return "permanente";
	if (typeof e.voiceBannedUntil != "number" || e.voiceBannedUntil <= t) return "";
	let n = e.voiceBannedUntil - t, r = Math.ceil(n / 864e5);
	return r <= 1 ? "menos de 1 día" : `${r} días`;
}
// src/utils/loyalty.ts
var ht = 255, gt = /^[\p{L}\p{N}._\- ]{3,24}$/u, _t = /^\d{4}$/, en = [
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
function tn(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = en[0];
	for (let e of en) t >= e.min && (n = e);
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
function nn(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function rn(e) {
	let t = nn(e);
	return gt.test(t);
}
function an(e) {
	let t = nn(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = nn(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function on(e) {
	return `u.${an(e)}@enresumido.app`;
}
function sn(e) {
	return typeof e == "string" && _t.test(e);
}
function cn(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function ln(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function un(e) {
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
function dn(e, t, n) {
	return `v1|L:${ln(e)}|S:${ln(t)}|D:${ln(n)}`;
}
function fn(e) {
	let t = cn(e.listened), n = cn(e.saved), r = cn(e.downloaded), i = dn(t, n, r);
	for (; i.length > ht;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = dn(t, n, r);
	}
	return i.slice(0, ht);
}
function pn(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = un(t.slice(2)) : t.startsWith("S:") ? r = un(t.slice(2)) : t.startsWith("D:") && (i = un(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function mn(e, t) {
	return cn([...e, ...t]);
}
// server/authCrypto.ts
var hn = new TextEncoder(), gn = new TextDecoder(), _n = 1e5, er = 4, tr = 18, nr = "enresumido_session", rr = `__Host-${nr}`, ir = 2592e3;
function ar() {
	if (typeof crypto < "u" && typeof crypto.randomUUID == "function") return crypto.randomUUID().replace(/-/g, "").slice(0, 24);
	let e = /* @__PURE__ */ new Uint8Array(12);
	return crypto.getRandomValues(e), or(e).slice(0, 24);
}
function or(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function sr(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function cr(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function lr(e, t) {
	let n = await crypto.subtle.importKey("raw", hn.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: _n,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function ur(e) {
	let t = new Uint8Array(er);
	crypto.getRandomValues(t);
	let n = await lr(e, t);
	return `v1:${or(t)}:${or(n)}`;
}
async function dr(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = sr(n[1]), r = sr(n[2]);
		return t.length !== er || r.length !== tr ? !1 : cr(await lr(e, t), r);
	} catch {
		return !1;
	}
}
function fr(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function pr(e) {
	return crypto.subtle.importKey("raw", hn.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function mr(e, t) {
	let n = or(hn.encode(JSON.stringify(e))), r = await pr(t), i = await crypto.subtle.sign("HMAC", r, hn.encode(n));
	return `${n}.${or(new Uint8Array(i))}`;
}
async function hr(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await pr(t);
		if (!cr(sr(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, hn.encode(e))))) return null;
		let a = JSON.parse(gn.decode(sr(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function gr(e, t) {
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
function _r(e, t) {
	return e ? t ? gr(e, t) : gr(e, "__Host-enresumido_session") ?? gr(e, "enresumido_session") : null;
}
function ei(e, t) {
	let n = [
		`${t ? rr : nr}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${ir}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function ti(e) {
	let t = [`${nr}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${rr}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var ni = "https://api.loyverse.com/v1.0", ri = 1e4, ii = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, L = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function ai(e) {
	let t = e?.trim();
	if (!t) throw new L(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function oi(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function si(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new L(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !ii.test(n)) throw new L(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = oi(e.id, 128), a = oi(e.phone_number, 32), o = oi(e.note, 255), s = oi(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function ci(e) {
	return e === 401 || e === 403 ? new L(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new L(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new L(400, "Los datos enviados no son válidos.") : new L(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function li(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(ri)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new L(504, "Tiempo de espera agotado al conectar con el servidor.") : new L(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function ui(e, t, n = fetch) {
	let r = ai(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !ii.test(i)) throw new L(400, "El correo electrónico no tiene un formato válido.");
	let a = await li(n, `${ni}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw ci(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function di(e, t, n = fetch) {
	let r = ai(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new L(400, "Identificador de cliente inválido.");
	let a = await li(n, `${ni}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw ci(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function fi(e, t, n = fetch) {
	let r = ai(e), i = si(t), a = await li(n, `${ni}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw ci(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new L(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
var pi = new Map([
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
function R(e) {
	return typeof e == "string" && pi.has(e.trim());
}
var mi = new Set([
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
function hi(e) {
	return typeof e == "string" && mi.has(e.trim());
}
// src/utils/bibleCitations.ts
var gi = [
	{
		id: 1,
		name: "Génesis",
		maxChapter: 50,
		aliases: [
			"genesis",
			"gn",
			"gen"
		]
	},
	{
		id: 2,
		name: "Éxodo",
		maxChapter: 40,
		aliases: [
			"exodo",
			"ex",
			"exo"
		]
	},
	{
		id: 3,
		name: "Levítico",
		maxChapter: 27,
		aliases: [
			"levitico",
			"lv",
			"lev"
		]
	},
	{
		id: 4,
		name: "Números",
		maxChapter: 36,
		aliases: [
			"numeros",
			"nm",
			"num"
		]
	},
	{
		id: 5,
		name: "Deuteronomio",
		maxChapter: 34,
		aliases: [
			"deuteronomio",
			"dt",
			"deut"
		]
	},
	{
		id: 6,
		name: "Josué",
		maxChapter: 24,
		aliases: ["josue", "jos"]
	},
	{
		id: 7,
		name: "Jueces",
		maxChapter: 21,
		aliases: [
			"jueces",
			"jue",
			"jc"
		]
	},
	{
		id: 8,
		name: "Rut",
		maxChapter: 4,
		aliases: ["rut", "rt"]
	},
	{
		id: 9,
		name: "1 Samuel",
		maxChapter: 31,
		aliases: [
			"1 samuel",
			"1samuel",
			"1 sam",
			"1sam",
			"1 s",
			"1s",
			"i samuel",
			"i sam"
		]
	},
	{
		id: 10,
		name: "2 Samuel",
		maxChapter: 24,
		aliases: [
			"2 samuel",
			"2samuel",
			"2 sam",
			"2sam",
			"2 s",
			"2s",
			"ii samuel",
			"ii sam"
		]
	},
	{
		id: 11,
		name: "1 Reyes",
		maxChapter: 22,
		aliases: [
			"1 reyes",
			"1reyes",
			"1 rey",
			"1rey",
			"1 r",
			"1r",
			"i reyes",
			"i rey"
		]
	},
	{
		id: 12,
		name: "2 Reyes",
		maxChapter: 25,
		aliases: [
			"2 reyes",
			"2reyes",
			"2 rey",
			"2rey",
			"2 r",
			"2r",
			"ii reyes",
			"ii rey"
		]
	},
	{
		id: 13,
		name: "1 Crónicas",
		maxChapter: 29,
		aliases: [
			"1 cronicas",
			"1cronicas",
			"1 cron",
			"1cron",
			"1 cr",
			"1cr",
			"i cronicas",
			"i cron"
		]
	},
	{
		id: 14,
		name: "2 Crónicas",
		maxChapter: 36,
		aliases: [
			"2 cronicas",
			"2cronicas",
			"2 cron",
			"2cron",
			"2 cr",
			"2cr",
			"ii cronicas",
			"ii cron"
		]
	},
	{
		id: 15,
		name: "Esdras",
		maxChapter: 10,
		aliases: ["esdras", "esd"]
	},
	{
		id: 16,
		name: "Nehemías",
		maxChapter: 13,
		aliases: ["nehemias", "neh"]
	},
	{
		id: 17,
		name: "Ester",
		maxChapter: 10,
		aliases: ["ester", "est"]
	},
	{
		id: 18,
		name: "Job",
		maxChapter: 42,
		aliases: ["job"]
	},
	{
		id: 19,
		name: "Salmos",
		maxChapter: 150,
		aliases: [
			"salmos",
			"salmo",
			"sal",
			"sl"
		]
	},
	{
		id: 20,
		name: "Proverbios",
		maxChapter: 31,
		aliases: [
			"proverbios",
			"proverbio",
			"prov",
			"prv",
			"pr"
		]
	},
	{
		id: 21,
		name: "Eclesiastés",
		maxChapter: 12,
		aliases: [
			"eclesiastes",
			"ecl",
			"ec"
		]
	},
	{
		id: 22,
		name: "Cantares",
		maxChapter: 8,
		aliases: [
			"cantares",
			"cantar de los cantares",
			"cant",
			"cnt",
			"ct"
		]
	},
	{
		id: 23,
		name: "Isaías",
		maxChapter: 66,
		aliases: [
			"isaias",
			"isa",
			"is"
		]
	},
	{
		id: 24,
		name: "Jeremías",
		maxChapter: 52,
		aliases: [
			"jeremias",
			"jer",
			"jr"
		]
	},
	{
		id: 25,
		name: "Lamentaciones",
		maxChapter: 5,
		aliases: [
			"lamentaciones",
			"lam",
			"lm"
		]
	},
	{
		id: 26,
		name: "Ezequiel",
		maxChapter: 48,
		aliases: [
			"ezequiel",
			"eze",
			"ez"
		]
	},
	{
		id: 27,
		name: "Daniel",
		maxChapter: 12,
		aliases: [
			"daniel",
			"dan",
			"dn"
		]
	},
	{
		id: 28,
		name: "Oseas",
		maxChapter: 14,
		aliases: ["oseas", "os"]
	},
	{
		id: 29,
		name: "Joel",
		maxChapter: 3,
		aliases: ["joel", "jl"]
	},
	{
		id: 30,
		name: "Amós",
		maxChapter: 9,
		aliases: ["amos", "am"]
	},
	{
		id: 31,
		name: "Abdías",
		maxChapter: 1,
		aliases: ["abdias", "abd"]
	},
	{
		id: 32,
		name: "Jonás",
		maxChapter: 4,
		aliases: ["jonas", "jon"]
	},
	{
		id: 33,
		name: "Miqueas",
		maxChapter: 7,
		aliases: [
			"miqueas",
			"miq",
			"mi"
		]
	},
	{
		id: 34,
		name: "Nahum",
		maxChapter: 3,
		aliases: [
			"nahum",
			"nah",
			"na"
		]
	},
	{
		id: 35,
		name: "Habacuc",
		maxChapter: 3,
		aliases: ["habacuc", "hab"]
	},
	{
		id: 36,
		name: "Sofonías",
		maxChapter: 3,
		aliases: ["sofonias", "sof"]
	},
	{
		id: 37,
		name: "Hageo",
		maxChapter: 2,
		aliases: ["hageo", "hag"]
	},
	{
		id: 38,
		name: "Zacarías",
		maxChapter: 14,
		aliases: ["zacarias", "zac"]
	},
	{
		id: 39,
		name: "Malaquías",
		maxChapter: 4,
		aliases: ["malaquias", "mal"]
	},
	{
		id: 40,
		name: "Mateo",
		maxChapter: 28,
		aliases: [
			"mateo",
			"mat",
			"mt"
		]
	},
	{
		id: 41,
		name: "Marcos",
		maxChapter: 16,
		aliases: [
			"marcos",
			"mar",
			"mc",
			"mr"
		]
	},
	{
		id: 42,
		name: "Lucas",
		maxChapter: 24,
		aliases: [
			"lucas",
			"luc",
			"lc"
		]
	},
	{
		id: 43,
		name: "Juan",
		maxChapter: 21,
		aliases: ["juan", "jn"]
	},
	{
		id: 44,
		name: "Hechos",
		maxChapter: 28,
		aliases: [
			"hechos de los apostoles",
			"hechos",
			"hch",
			"hec"
		]
	},
	{
		id: 45,
		name: "Romanos",
		maxChapter: 16,
		aliases: [
			"romanos",
			"rom",
			"ro",
			"rm"
		]
	},
	{
		id: 46,
		name: "1 Corintios",
		maxChapter: 16,
		aliases: [
			"1 corintios",
			"1corintios",
			"1 cor",
			"1cor",
			"1 co",
			"1co",
			"i corintios",
			"i cor"
		]
	},
	{
		id: 47,
		name: "2 Corintios",
		maxChapter: 13,
		aliases: [
			"2 corintios",
			"2corintios",
			"2 cor",
			"2cor",
			"2 co",
			"2co",
			"ii corintios",
			"ii cor"
		]
	},
	{
		id: 48,
		name: "Gálatas",
		maxChapter: 6,
		aliases: [
			"galatas",
			"gal",
			"ga"
		]
	},
	{
		id: 49,
		name: "Efesios",
		maxChapter: 6,
		aliases: [
			"efesios",
			"efe",
			"ef"
		]
	},
	{
		id: 50,
		name: "Filipenses",
		maxChapter: 4,
		aliases: [
			"filipenses",
			"fil",
			"flp"
		]
	},
	{
		id: 51,
		name: "Colosenses",
		maxChapter: 4,
		aliases: ["colosenses", "col"]
	},
	{
		id: 52,
		name: "1 Tesalonicenses",
		maxChapter: 5,
		aliases: [
			"1 tesalonicenses",
			"1tesalonicenses",
			"1 tes",
			"1tes",
			"1 ts",
			"1ts",
			"i tesalonicenses",
			"i tes"
		]
	},
	{
		id: 53,
		name: "2 Tesalonicenses",
		maxChapter: 3,
		aliases: [
			"2 tesalonicenses",
			"2tesalonicenses",
			"2 tes",
			"2tes",
			"2 ts",
			"2ts",
			"ii tesalonicenses",
			"ii tes"
		]
	},
	{
		id: 54,
		name: "1 Timoteo",
		maxChapter: 6,
		aliases: [
			"1 timoteo",
			"1timoteo",
			"1 tim",
			"1tim",
			"1 ti",
			"1ti",
			"i timoteo",
			"i tim"
		]
	},
	{
		id: 55,
		name: "2 Timoteo",
		maxChapter: 4,
		aliases: [
			"2 timoteo",
			"2timoteo",
			"2 tim",
			"2tim",
			"2 ti",
			"2ti",
			"ii timoteo",
			"ii tim"
		]
	},
	{
		id: 56,
		name: "Tito",
		maxChapter: 3,
		aliases: ["tito", "tit"]
	},
	{
		id: 57,
		name: "Filemón",
		maxChapter: 1,
		aliases: [
			"filemon",
			"flm",
			"film"
		]
	},
	{
		id: 58,
		name: "Hebreos",
		maxChapter: 13,
		aliases: [
			"hebreos",
			"heb",
			"he"
		]
	},
	{
		id: 59,
		name: "Santiago",
		maxChapter: 5,
		aliases: [
			"santiago",
			"sant",
			"stg",
			"stgo"
		]
	},
	{
		id: 60,
		name: "1 Pedro",
		maxChapter: 5,
		aliases: [
			"1 pedro",
			"1pedro",
			"1 ped",
			"1ped",
			"1 pe",
			"1pe",
			"1 p",
			"1p",
			"i pedro",
			"i ped"
		]
	},
	{
		id: 61,
		name: "2 Pedro",
		maxChapter: 3,
		aliases: [
			"2 pedro",
			"2pedro",
			"2 ped",
			"2ped",
			"2 pe",
			"2pe",
			"2 p",
			"2p",
			"ii pedro",
			"ii ped"
		]
	},
	{
		id: 62,
		name: "1 Juan",
		maxChapter: 5,
		aliases: [
			"1 juan",
			"1juan",
			"1 jn",
			"1jn",
			"i juan",
			"i jn"
		]
	},
	{
		id: 63,
		name: "2 Juan",
		maxChapter: 1,
		aliases: [
			"2 juan",
			"2juan",
			"2 jn",
			"2jn",
			"ii juan",
			"ii jn"
		]
	},
	{
		id: 64,
		name: "3 Juan",
		maxChapter: 1,
		aliases: [
			"3 juan",
			"3juan",
			"3 jn",
			"3jn",
			"iii juan",
			"iii jn"
		]
	},
	{
		id: 65,
		name: "Judas",
		maxChapter: 1,
		aliases: ["judas", "jud"]
	},
	{
		id: 66,
		name: "Apocalipsis",
		maxChapter: 22,
		aliases: [
			"apocalipsis",
			"apoc",
			"ap"
		]
	}
], _i = 12, ea = 176;
function ta(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
var na = /* @__PURE__ */ new Map(), ra = [];
for (let e of gi) {
	let t = /* @__PURE__ */ new Set([ta(e.name), ...e.aliases.map(ta)]);
	for (let n of t) {
		let t = n.replace(/\s+/g, " ").trim();
		na.has(t) || (na.set(t, e), ra.push(t));
	}
}
ra.sort((e, t) => t.length - e.length);
var ia = ra.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+")).join("|"), aa = RegExp(`(?<![a-z0-9])(${ia})\\.?\\s+(\\d{1,3})\\s*[:.,]\\s*(\\d{1,3})(?:\\s*[-–—]\\s*(\\d{1,3}))?(?![a-z0-9:])`, "gi");
function oa(e) {
	let t = "", n = [], r = [];
	for (let i = 0; i < e.length;) {
		let a = e.codePointAt(i) > 65535 ? 2 : 1, o = e.slice(i, i + a).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
		for (let e = 0; e < o.length; e += 1) t += o[e], n.push(i), r.push(i + a);
		i += a;
	}
	return {
		folded: t,
		origStart: n,
		origEnd: r
	};
}
function sa(e, t, n, r) {
	return r > n ? `${e} ${t}:${n}-${r}` : `${e} ${t}:${n}`;
}
function ca(e) {
	if (!e || e.length < 5) return [];
	let { folded: t, origStart: n, origEnd: r } = oa(e), i = [], a = new RegExp(aa.source, "gi"), o;
	for (; (o = a.exec(t)) !== null;) {
		let a = o[1].replace(/\s+/g, " ").trim().toLowerCase(), s = na.get(a);
		if (!s) continue;
		let c = t.slice(o.index, o.index + o[0].length).match(/^\S+(?:\s+\S+)?\.?\s+\d{1,3}\s*([:.,])\s*\d{1,3}/)?.[1] ?? ":";
		if (a.length <= 2 && c !== ":") continue;
		if (a === "am" || a === "is" || a === "he" || a === "la") {
			let e = t.slice(Math.max(0, o.index - 2), o.index);
			if (/\d\s*$/.test(e) || c !== ":") continue;
		}
		let l = Number(o[2]), u = Number(o[3]), d = o[4] ? Number(o[4]) : u;
		if (!Number.isInteger(l) || l < 1 || l > s.maxChapter || !Number.isInteger(u) || u < 1 || u > ea) continue;
		let f = u;
		Number.isInteger(d) && d >= u && d <= ea && (f = Math.min(d, u + _i));
		let p = n[o.index] ?? o.index, m = r[o.index + o[0].length - 1] ?? p + o[0].length, h = e.slice(p, m);
		i.push({
			rawMatch: h,
			canonicalRef: sa(s.name, l, u, f),
			bookId: s.id,
			bookName: s.name,
			chapter: l,
			verseStart: u,
			verseEnd: f,
			startIndex: p,
			endIndex: m
		});
	}
	return i;
}
function la(e) {
	if (!e || typeof e != "string") return null;
	let t = e.trim();
	if (t.length < 4 || t.length > 80) return null;
	let n = ca(t);
	if (n.length !== 1) return null;
	let r = n[0];
	return `${t.slice(0, r.startIndex)}${t.slice(r.endIndex)}`.replace(/[().,;:\s]/g, "").length > 0 ? null : r;
}
function ua(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) if (r) for (let e of ca(r)) t.has(e.canonicalRef) || (t.add(e.canonicalRef), n.push(e));
	return n;
}
var da = [
	{
		pattern: /\b(trigo y la cizana|cizana)\b/,
		refs: ["Mateo 13:24-30", "Mateo 13:36-43"]
	},
	{
		pattern: /\bsembrador\b/,
		refs: [
			"Mateo 13:1-9",
			"Mateo 13:18-23",
			"Marcos 4:3-9",
			"Lucas 8:5-8"
		]
	},
	{
		pattern: /\bhijo prodigo\b/,
		refs: ["Lucas 15:11-24", "Lucas 15:25-32"]
	},
	{
		pattern: /\bbuen samaritano\b/,
		refs: ["Lucas 10:25-37"]
	},
	{
		pattern: /\boveja perdida\b/,
		refs: ["Lucas 15:3-7", "Mateo 18:12-14"]
	},
	{
		pattern: /\btalentos\b/,
		refs: ["Mateo 25:14-30"]
	},
	{
		pattern: /\bgrano de mostaza\b/,
		refs: ["Mateo 13:31-32", "Marcos 4:30-32"]
	},
	{
		pattern: /\bdiez virgenes\b/,
		refs: ["Mateo 25:1-13"]
	},
	{
		pattern: /\bfariseo y el publicano\b/,
		refs: ["Lucas 18:9-14"]
	},
	{
		pattern: /\brico y lazaro\b/,
		refs: ["Lucas 16:19-31"]
	},
	{
		pattern: /\bcasa sobre la roca\b/,
		refs: ["Mateo 7:24-27"]
	},
	{
		pattern: /\bbuen pastor\b/,
		refs: ["Juan 10:11-16", "Salmos 23:1-6"]
	},
	{
		pattern: /\b(bienaventuranzas|sermon del monte)\b/,
		refs: ["Mateo 5:3-12"]
	},
	{
		pattern: /\bpadre nuestro\b/,
		refs: ["Mateo 6:9-13"]
	},
	{
		pattern: /\bdavid y goliat\b/,
		refs: ["1 Samuel 17:45-50"]
	},
	{
		pattern: /\bdaniel\b[\s\S]{0,60}\b(foso|leones)\b/,
		refs: ["Daniel 6:16-23"]
	},
	{
		pattern: /\bjonas\b/,
		refs: ["Jonás 1:17", "Jonás 2:1-7"]
	},
	{
		pattern: /\barmadura de dios\b/,
		refs: ["Efesios 6:10-18"]
	},
	{
		pattern: /\bfruto del espiritu\b/,
		refs: ["Gálatas 5:22-23"]
	},
	{
		pattern: /\b(himno del amor|el amor es paciente)\b/,
		refs: ["1 Corintios 13:4-8"]
	},
	{
		pattern: /\b(heroes de la fe|definicion de fe)\b/,
		refs: ["Hebreos 11:1-6"]
	},
	{
		pattern: /\bmujer samaritana\b/,
		refs: ["Juan 4:7-15"]
	},
	{
		pattern: /\bzaqueo\b/,
		refs: ["Lucas 19:1-10"]
	},
	{
		pattern: /\b(nicodemo|nacer de nuevo)\b/,
		refs: ["Juan 3:1-7", "Juan 3:16-17"]
	},
	{
		pattern: /\b(arca de noe|diluvio)\b/,
		refs: ["Génesis 6:13-22"]
	},
	{
		pattern: /\b(mar rojo|moises)\b/,
		refs: ["Éxodo 14:13-22"]
	},
	{
		pattern: /\bdiez mandamientos\b/,
		refs: ["Éxodo 20:1-12"]
	},
	{
		pattern: /\b(perla de gran precio|tesoro escondido)\b/,
		refs: ["Mateo 13:44-46"]
	},
	{
		pattern: /\bobreros de la vina\b/,
		refs: ["Mateo 20:1-12"]
	},
	{
		pattern: /\b(siervo malvado|setenta veces siete)\b/,
		refs: ["Mateo 18:21-27"]
	},
	{
		pattern: /\bmultiplicacion de los panes\b/,
		refs: ["Juan 6:5-13"]
	},
	{
		pattern: /\bcamina(?:r|ndo)? sobre el agua\b/,
		refs: ["Mateo 14:25-33"]
	},
	{
		pattern: /\b(paciencia de job|libro de job)\b/,
		refs: ["Job 1:20-22", "Job 42:10-12"]
	},
	{
		pattern: /\b(la creacion|principio creo dios)\b/,
		refs: ["Génesis 1:1-5", "Génesis 1:26-31"]
	}
], fa = RegExp(`(?<![a-z0-9])(${ia})\\.?\\s+(\\d{1,3})(?![\\s]*[:.,]\\s*\\d|[a-z0-9])`, "gi"), pa = /* @__PURE__ */ new Set(/* @__PURE__ */ "am.is.he.la.ex.pr.os.mr.ga.ef.mt.mc.lc.jn.ro.rm.gn.lv.nm.dt.jc.rt.sl.ec.ct.jr.lm.ez.dn.jl.mi.na.ap.col.est.job".split("."));
function ma(e) {
	let t = [
		e.title ?? "",
		e.summary ?? "",
		...e.paragraphs ?? []
	].filter(Boolean), n = /* @__PURE__ */ new Set(), r = [], i = (e) => {
		!e || n.has(e.canonicalRef) || r.length >= 6 || (n.add(e.canonicalRef), r.push(e));
	};
	for (let e of ua(t)) i(e);
	if (e.category !== "Espiritualidad" || r.length >= 6) return r;
	let a = ta(t.join(" "));
	for (let e of da) {
		if (r.length >= 6) break;
		if (e.pattern.test(a)) for (let t of e.refs) i(la(t));
	}
	if (r.length < 6) {
		let e = new RegExp(fa.source, "gi"), t;
		for (; (t = e.exec(a)) !== null && r.length < 6;) {
			let e = t[1].replace(/\s+/g, " ").trim().toLowerCase();
			if (e.length <= 2 || pa.has(e)) continue;
			let n = na.get(e);
			if (!n) continue;
			let r = Number(t[2]);
			!Number.isInteger(r) || r < 1 || r > n.maxChapter || i(la(`${n.name} ${r}:1-6`));
		}
	}
	return r;
}
// src/utils/exclusiveGuides.ts
function ha(e) {
	return {
		id: e.id,
		episodeId: e.episodeId,
		guideIndex: e.guideIndex,
		title: e.title,
		subtitle: e.subtitle,
		category: e.category,
		readingMinutes: e.readingMinutes,
		pageCount: e.pageCount,
		priceUsd: e.priceUsd,
		outline: e.outline
	};
}
// src/utils/valueContentNotifications.ts
var ga = 864e5, _a = [
	/\bno\s+me\s+gust[oó]\b/,
	/\bmuy\s+mal[oa]\b/,
	/\bpesim[oa]\b/,
	/\bhorrible\b/,
	/\baburrid[oa]\b/,
	/\bbasura\b/,
	/\bperdida\s+de\s+tiempo\b/,
	/\bdecepcion\b/,
	/\bdecepcionante\b/,
	/\bodio\b/,
	/\bdetesto\b/,
	/\bterrible\b/,
	/\bmalisim[oa]\b/,
	/\bno\s+sirve\b/,
	/\buna\s+porqueria\b/,
	/\bno\s+lo\s+recomiendo\b/,
	/\bmalo\s+el\s+audio\b/
];
function eo(e) {
	let t = (e || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
	if (t.length < 4) return !1;
	for (let e of _a) if (e.test(t)) return !1;
	return !0;
}
var to = new Set([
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
function no(e) {
	return typeof e == "string" && to.has(e);
}
var ro = /* @__PURE__ */ new Set(["miguel", "enresumido"]), io = /* @__PURE__ */ new Set([
	"miguel",
	"enresumido",
	"antonio"
]);
function ao(e) {
	return e ? e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase() : "";
}
function z(e) {
	return ro.has(ao(e));
}
function oo(e) {
	return io.has(ao(e));
}
var so = [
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
function co(e) {
	let t = new Date(e), n = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())), r = n.getUTCDay() || 7;
	n.setUTCDate(n.getUTCDate() + 4 - r);
	let i = new Date(Date.UTC(n.getUTCFullYear(), 0, 1)), a = Math.ceil(((n.getTime() - i.getTime()) / 864e5 + 1) / 7);
	return {
		year: n.getUTCFullYear(),
		week: a
	};
}
function lo(e = Date.now()) {
	let { year: t, week: n } = co(e), r = String(n).padStart(2, "0"), i = so[(t * 53 + n) % so.length] ?? so[0];
	return {
		topicId: `week-${t}-${r}`,
		question: i.question,
		subtitle: i.subtitle
	};
}
// src/utils/pixelAvatar.ts
function uo(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function fo(e) {
	return typeof e == "string" && /^[A-Za-z0-9_-]{3,48}$/.test(e.trim());
}
function B(e) {
	return `px_${uo((e || "oyente").trim()).toString(36).padStart(7, "0")}`;
}
// server/socialStore.ts
function po(e, t, n) {
	let r = t ? Math.max(0, Math.floor(t.strikeCount || 0)) : 0, i = !!t?.permanent, a = t?.voiceBannedUntil ?? null, o = t?.reason ?? "", s = pt({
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
var mo = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Espiritualidad",
	"Estudio",
	"Libros"
]);
function ho(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var go = 3, _o = 4.2, es = 80, ts = 8192, ns = 36e4, rs = 18e5, is = 216e5, as = 2592e5;
function os(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 8 || t.length > 80 ? null : /^[A-Za-z0-9_-]+$/.test(t) ? t : null;
}
function ss(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return fo(t) ? t : null;
}
function cs(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length > 90 ? null : t;
}
function ls(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 240 ? null : t;
}
function us(e) {
	let t = new Date(e);
	return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`;
}
function ds(e, t, n) {
	let r = us(n), i = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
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
function fs(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + go * _o) / (n + go) * 100) / 100
	};
}
function V(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function ps(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 140) : "";
}
function ms(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > ts) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function hs(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function gs(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length < 2 || t.length > 180 ? null : t;
}
function _s(e) {
	if (typeof e != "number" || !Number.isFinite(e)) return null;
	let t = Math.floor(e);
	return t < 0 || t > 86400 ? null : t;
}
function ec(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) typeof n == "string" && mo.has(n) && !t.includes(n) && t.push(n);
	return t;
}
function tc(e) {
	if (!e) return [];
	try {
		return ec(JSON.parse(e));
	} catch {
		return [];
	}
}
function nc(e, t) {
	let n = ho(e).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(), r = ho(t).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
	if (r.length < 4 || n.length < 4) return !1;
	if (n.includes(r) || r.length >= 6 && r.includes(n)) return !0;
	let i = r.split(" ").filter((e) => e.length >= 4);
	if (i.length === 0) return !1;
	let a = new Set(n.split(" ")), o = 0;
	for (let e of i) a.has(e) && (o += 1);
	return i.length >= 2 && o === i.length;
}
function rc(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!mo.has(n)) return { error: "Selecciona una categoría válida." };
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
function ic(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(H(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${es})`).run();
		} catch {}
	}
	async function n(t, n) {
		let [r, i] = await Promise.all([e.prepare("SELECT is_adult, terms_version, accepted_at FROM user_safety_consents WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null), e.prepare("SELECT strike_count, voice_banned_until, permanent, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null)]);
		return po(r ? {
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
	async function r(t) {
		if (t) try {
			let [n, r, i, a, o] = await Promise.all([
				e.prepare("SELECT COUNT(*) AS cnt FROM episode_likes WHERE episode_id = ?").bind(t).first(),
				e.prepare("SELECT COUNT(*) AS cnt FROM episode_comments WHERE episode_id = ?").bind(t).first(),
				e.prepare("SELECT COUNT(*) AS cnt FROM episode_recommendations WHERE episode_id = ?").bind(t).first(),
				e.prepare("SELECT SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings WHERE episode_id = ?").bind(t).first(),
				e.prepare("SELECT c.user_id, c.username, c.created_at, COALESCE(p.avatar_seed, '') AS avatar_seed\n             FROM episode_comments c\n             LEFT JOIN community_profiles p ON p.user_id = c.user_id\n             WHERE c.episode_id = ?\n             ORDER BY c.created_at DESC\n             LIMIT 1").bind(t).first()
			]);
			await e.prepare("INSERT INTO episode_counters (\n            episode_id, like_count, comment_count, recommendation_count,\n            rating_sum, rating_count, last_comment_user_id, last_comment_username,\n            last_comment_avatar_seed, last_comment_at, updated_at\n          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n          ON CONFLICT(episode_id) DO UPDATE SET\n            like_count = excluded.like_count,\n            comment_count = excluded.comment_count,\n            recommendation_count = excluded.recommendation_count,\n            rating_sum = excluded.rating_sum,\n            rating_count = excluded.rating_count,\n            last_comment_user_id = excluded.last_comment_user_id,\n            last_comment_username = excluded.last_comment_username,\n            last_comment_avatar_seed = excluded.last_comment_avatar_seed,\n            last_comment_at = excluded.last_comment_at,\n            updated_at = excluded.updated_at").bind(t, Number(n?.cnt ?? 0), Number(r?.cnt ?? 0), Number(i?.cnt ?? 0), Number(a?.total ?? 0), Number(a?.cnt ?? 0), o?.user_id ?? null, o?.username ?? null, o?.avatar_seed ?? null, o?.created_at ?? null, Date.now()).run();
		} catch {}
	}
	return {
		async getSocialSummary(t) {
			let r = Date.now() - ns, [i, a, o, s, c, l, u, d, f, p] = await Promise.all([
				e.prepare("SELECT episode_id, like_count, comment_count, recommendation_count,\n                      rating_sum, rating_count, last_comment_user_id, last_comment_username,\n                      last_comment_avatar_seed, last_comment_at\n               FROM episode_counters").all().catch(() => ({ results: null })),
				t ? e.prepare("SELECT episode_id FROM episode_likes WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id FROM episode_recommendations WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id, rating FROM episode_ratings WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(r).all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, avatar_seed FROM community_profiles LIMIT 500").all().catch(() => ({ results: [] })),
				e.prepare("SELECT episode_id, reaction, COUNT(*) AS cnt FROM episode_reactions GROUP BY episode_id, reaction").all().catch(() => ({ results: [] })),
				t ? e.prepare("SELECT episode_id, reaction FROM episode_reactions WHERE user_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT following_id FROM user_follows WHERE follower_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT favorite_user_id FROM user_favorites WHERE user_id = ? ORDER BY created_at DESC").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })
			]), m = {}, h = {}, g = {}, _ = {}, v = {};
			if (i.results && i.results.length > 0) for (let e of i.results) {
				if (!e.episode_id) continue;
				let t = Number(e.like_count ?? 0), n = Number(e.comment_count ?? 0), r = Number(e.recommendation_count ?? 0), i = Number(e.rating_count ?? 0);
				t > 0 && (m[e.episode_id] = t), n > 0 && (h[e.episode_id] = n), r > 0 && (_[e.episode_id] = r), i > 0 && (v[e.episode_id] = fs(Number(e.rating_sum ?? 0), i)), n > 0 && e.last_comment_username && (g[e.episode_id] = {
					userId: e.last_comment_user_id ?? "",
					username: e.last_comment_username,
					avatarSeed: e.last_comment_avatar_seed ?? "",
					createdAt: Number(e.last_comment_at ?? 0),
					count: n
				});
			}
			else {
				let [t, n, r, i] = await Promise.all([
					e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_likes GROUP BY episode_id").all(),
					e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_comments GROUP BY episode_id").all(),
					e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_recommendations GROUP BY episode_id").all(),
					e.prepare("SELECT episode_id, SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings GROUP BY episode_id").all()
				]);
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (m[e.episode_id] = Number(e.cnt));
				for (let e of n.results ?? []) e.episode_id && Number(e.cnt) > 0 && (h[e.episode_id] = Number(e.cnt));
				for (let e of r.results ?? []) e.episode_id && Number(e.cnt) > 0 && (_[e.episode_id] = Number(e.cnt));
				for (let e of i.results ?? []) {
					let t = Number(e.cnt ?? 0);
					e.episode_id && t > 0 && (v[e.episode_id] = fs(Number(e.total ?? 0), t));
				}
			}
			let y = [];
			for (let e of a.results ?? []) e.episode_id && y.push(e.episode_id);
			let b = [];
			for (let e of o.results ?? []) e.episode_id && b.push(e.episode_id);
			let x = {};
			for (let e of s.results ?? []) e.episode_id && Number(e.rating) >= 1 && Number(e.rating) <= 5 && (x[e.episode_id] = Number(e.rating));
			let S = {};
			for (let e of c.results ?? []) e.episode_id && Number(e.cnt) > 0 && (S[e.episode_id] = Number(e.cnt));
			let C = {};
			for (let e of l.results ?? []) e.user_id && e.avatar_seed && (C[e.user_id] = e.avatar_seed);
			let w = {};
			for (let e of u.results ?? []) if (e.episode_id && no(e.reaction) && Number(e.cnt) > 0) {
				let t = w[e.episode_id] ?? {};
				t[e.reaction] = Number(e.cnt), w[e.episode_id] = t;
			}
			let T = {};
			for (let e of d.results ?? []) if (e.episode_id && no(e.reaction)) {
				let t = T[e.episode_id] ?? [];
				t.includes(e.reaction) || t.push(e.reaction), T[e.episode_id] = t;
			}
			let E = [];
			for (let e of f.results ?? []) e.following_id && E.push(e.following_id);
			let D = [];
			for (let e of p.results ?? []) e.favorite_user_id && D.push(e.favorite_user_id);
			let O = [], k = [], A = null;
			if (t) {
				let [r, i, a] = await Promise.all([
					e.prepare("SELECT blocked_id FROM user_blocks WHERE blocker_id = ?").bind(t).all().catch(() => ({ results: [] })),
					e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ? UNION SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all().catch(() => ({ results: [] })),
					n(t, Date.now()).catch(() => null)
				]);
				O = (r.results ?? []).map((e) => e.blocked_id).filter(Boolean), k = (i.results ?? []).map((e) => e.other_id).filter(Boolean), A = a;
			}
			let ee = await this.listRecentViralEpisodeIds(Date.now()).catch(() => []);
			return {
				likesByEpisode: m,
				commentsByEpisode: h,
				lastCommentByEpisode: g,
				recommendationsByEpisode: _,
				ratingsByEpisode: v,
				likedEpisodeIds: y,
				recommendedEpisodeIds: b,
				myRatingsByEpisode: x,
				liveListenersByEpisode: S,
				avatarByUserId: C,
				registeredCount: (l.results ?? []).length,
				reactionsByEpisode: w,
				myReactionsByEpisode: T,
				followingIds: E,
				favoriteUserIds: D,
				blockedUserIds: O,
				hiddenUserIds: k,
				safety: A,
				viralEpisodeIds: ee
			};
		},
		async toggleEpisodeLike(n, i, a, o) {
			let s = await e.prepare("SELECT 1 AS found FROM episode_likes WHERE episode_id = ? AND user_id = ? LIMIT 1").bind(n, i).first(), c;
			s ? (await e.prepare("DELETE FROM episode_likes WHERE episode_id = ? AND user_id = ?").bind(n, i).run(), c = !1) : (await e.prepare("INSERT OR IGNORE INTO episode_likes (episode_id, user_id, created_at) VALUES (?, ?, ?)").bind(n, i, Date.now()).run(), c = !0, a && await t({
				eventType: "like",
				episodeId: n,
				episodeTitle: o ?? "",
				userId: i,
				username: a
			}));
			let l = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_likes WHERE episode_id = ?").bind(n).first();
			return await r(n), {
				episodeId: n,
				liked: c,
				count: Number(l?.cnt ?? 0)
			};
		},
		async toggleEpisodeRecommendation(n, i, a, o) {
			let s = await e.prepare("SELECT 1 AS found FROM episode_recommendations WHERE episode_id = ? AND user_id = ? LIMIT 1").bind(n, i).first(), c;
			s ? (await e.prepare("DELETE FROM episode_recommendations WHERE episode_id = ? AND user_id = ?").bind(n, i).run(), c = !1) : (await e.prepare("INSERT OR IGNORE INTO episode_recommendations (episode_id, user_id, created_at) VALUES (?, ?, ?)").bind(n, i, Date.now()).run(), c = !0, await t({
				eventType: "recommend",
				episodeId: n,
				episodeTitle: o,
				userId: i,
				username: a
			}));
			let l = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_recommendations WHERE episode_id = ?").bind(n).first();
			return await r(n), {
				episodeId: n,
				recommended: c,
				count: Number(l?.cnt ?? 0)
			};
		},
		async rateEpisode(n, i, a, o, s) {
			let c = Date.now();
			await e.prepare("INSERT INTO episode_ratings (episode_id, user_id, rating, updated_at)\n           VALUES (?, ?, ?, ?)\n           ON CONFLICT(episode_id, user_id) DO UPDATE SET rating = excluded.rating, updated_at = excluded.updated_at").bind(n, i, o, c).run();
			let l = await e.prepare("SELECT SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings WHERE episode_id = ?").bind(n).first();
			return o >= 4 && await t({
				eventType: "rating",
				episodeId: n,
				episodeTitle: s,
				userId: i,
				username: a,
				rating: o
			}), await r(n), {
				episodeId: n,
				rating: o,
				stats: fs(Number(l?.total ?? o), Number(l?.cnt ?? 1))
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
			let r = Math.max(1, Math.min(120, Math.floor(n))), i = ((await e.prepare("SELECT id, episode_id, user_id, username, body, parent_id, created_at FROM episode_comments WHERE episode_id = ? ORDER BY created_at DESC LIMIT ?").bind(t, r).all()).results ?? []).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				body: e.body,
				parentId: e.parent_id ?? null,
				createdAt: Number(e.created_at)
			}));
			if (i.length === 0) return i;
			try {
				let t = i.map(() => "?").join(","), n = await e.prepare(`SELECT comment_id, user_id, username FROM episode_comment_likes WHERE comment_id IN (${t})`).bind(...i.map((e) => e.id)).all(), r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
				for (let e of n.results ?? []) r.set(e.comment_id, (r.get(e.comment_id) ?? 0) + 1), (String(e.username || "").toLowerCase() === "enresumido" || e.user_id === "bcb253a5-89a0-467c-a05f-0b8d89fe164c") && a.add(e.comment_id);
				return i.map((e) => ({
					...e,
					likeCount: r.get(e.id) ?? 0,
					likedByApp: a.has(e.id)
				}));
			} catch {
				return i;
			}
		},
		async listEpisodeCommentsPage(t, n = 20, r = null) {
			let i = Math.max(1, Math.min(50, Math.floor(n))), a = i + 1, o = (typeof r == "number" && Number.isFinite(r) && r > 0 ? await e.prepare("SELECT id, episode_id, user_id, username, body, parent_id, created_at FROM episode_comments WHERE episode_id = ? AND created_at < ? ORDER BY created_at DESC LIMIT ?").bind(t, r, a).all() : await e.prepare("SELECT id, episode_id, user_id, username, body, parent_id, created_at FROM episode_comments WHERE episode_id = ? ORDER BY created_at DESC LIMIT ?").bind(t, a).all()).results ?? [], s = o.length > i, c = (s ? o.slice(0, i) : o).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				body: e.body,
				parentId: e.parent_id ?? null,
				createdAt: Number(e.created_at)
			}));
			if (c.length > 0) try {
				let t = c.map(() => "?").join(","), n = await e.prepare(`SELECT comment_id, user_id, username FROM episode_comment_likes WHERE comment_id IN (${t})`).bind(...c.map((e) => e.id)).all(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
				for (let e of n.results ?? []) r.set(e.comment_id, (r.get(e.comment_id) ?? 0) + 1), (String(e.username || "").toLowerCase() === "enresumido" || e.user_id === "bcb253a5-89a0-467c-a05f-0b8d89fe164c") && i.add(e.comment_id);
				c = c.map((e) => ({
					...e,
					likeCount: r.get(e.id) ?? 0,
					likedByApp: i.has(e.id)
				}));
			} catch {}
			let l = s && c.length > 0 ? c[c.length - 1].createdAt : null;
			return {
				comments: c,
				hasMore: s,
				nextBefore: l
			};
		},
		async addEpisodeComment({ episodeId: n, userId: i, username: a, body: o, episodeTitle: s, parentId: c = null }) {
			let l = null, u = null;
			if (c && typeof c == "string" && c.trim()) {
				let t = await e.prepare("SELECT id, user_id, parent_id FROM episode_comments WHERE id = ? AND episode_id = ? LIMIT 1").bind(c.trim(), n).first();
				t && (l = t.parent_id || t.id, u = t.user_id);
			}
			let d = H(), f = Date.now();
			await e.prepare("INSERT INTO episode_comments (id, episode_id, user_id, username, body, parent_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(d, n, i, a, o, l, f).run(), await t({
				eventType: "comment",
				episodeId: n,
				episodeTitle: s ?? "",
				userId: i,
				username: a
			});
			let p = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_comments WHERE episode_id = ?").bind(n).first();
			return await r(n), {
				comment: {
					id: d,
					episodeId: n,
					userId: i,
					username: a,
					body: o,
					parentId: l,
					createdAt: f
				},
				totalCount: Number(p?.cnt ?? 1),
				parentAuthorId: u
			};
		},
		async deleteEpisodeComment(t, n) {
			let i = await e.prepare("SELECT episode_id FROM episode_comments WHERE id = ? AND user_id = ? LIMIT 1").bind(t, n).first();
			if (!i) return {
				deleted: !1,
				episodeId: null
			};
			let a = await e.prepare("DELETE FROM episode_comments WHERE id = ? AND user_id = ?").bind(t, n).run(), o = Number(a.meta?.changes ?? 0);
			return await r(i.episode_id), {
				deleted: o > 0 || a.success !== !1,
				episodeId: i.episode_id
			};
		},
		async likeEpisodeComment(t, n, r) {
			await e.prepare("CREATE TABLE IF NOT EXISTS episode_comment_likes (\n            comment_id TEXT NOT NULL,\n            user_id TEXT NOT NULL,\n            username TEXT NOT NULL DEFAULT '',\n            created_at INTEGER NOT NULL,\n            PRIMARY KEY (comment_id, user_id)\n          )").run().catch(() => void 0), await e.prepare("INSERT OR IGNORE INTO episode_comment_likes (comment_id, user_id, username, created_at) VALUES (?, ?, ?, ?)").bind(t, n, r, Date.now()).run().catch(() => void 0);
			let i = (await e.prepare("SELECT user_id, username FROM episode_comment_likes WHERE comment_id = ?").bind(t).all().catch(() => ({ results: [] }))).results ?? [], a = i.some((e) => String(e.username || "").toLowerCase() === "enresumido" || e.user_id === "bcb253a5-89a0-467c-a05f-0b8d89fe164c");
			return {
				likeCount: i.length,
				likedByApp: a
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
				category: mo.has(e.category) ? e.category : "Libros",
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
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = ho(t);
			for (let e of o.results ?? []) if (ho(e.title) === s) return { duplicate: !0 };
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
				categories: tc(n.categories_json),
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
				categories: tc(e.categories_json),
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
				categories: tc(e.categories_json),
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
			let o = H(), s = Date.now();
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
				category: mo.has(e.category) ? e.category : "Libros"
			}));
		},
		async markTopicRequestFulfilled(t, n) {
			await e.prepare("UPDATE topic_requests SET fulfilled_episode_id = ? WHERE id = ?").bind(n, t).run();
		},
		async listTopicRequestVoterIds(t) {
			return ((await e.prepare("SELECT user_id FROM topic_votes WHERE request_id = ? LIMIT 100").bind(t).all()).results ?? []).map((e) => e.user_id).filter(Boolean);
		},
		async setLiveListener({ sessionKey: t, episodeId: n, active: r, nowMs: i }) {
			let a = i ?? Date.now(), o = a - ns;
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
			let n = (t ?? Date.now()) - ns;
			try {
				let t = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all(), r = {};
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (r[e.episode_id] = Number(e.cnt));
				return r;
			} catch {
				return {};
			}
		},
		async upsertCommunityProfile({ userId: t, username: n, avatarSeed: r, currentEpisodeId: i, currentEpisodeTitle: a, markActive: o = !0, nowMs: s }) {
			let c = s ?? Date.now(), l = r && fo(r) ? r.trim() : B(t || n), u = n.trim().slice(0, 40) || "Oyente", d = i !== void 0, f = d ? i : null, p = d && a ? a.slice(0, 140) : null;
			try {
				if (d) {
					let n = 1, r = us(c);
					if (o && f) try {
						let i = await e.prepare("SELECT streak_days, last_listen_day FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first(), a = ds(Number(i?.streak_days ?? 0), i?.last_listen_day ?? null, c);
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
			let r = n ?? Date.now(), i = Math.max(1, Math.min(200, Math.floor(t))), a = r - ns;
			try {
				let [t, n] = await Promise.all([e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first(), e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, bio, streak_days\n               FROM community_profiles\n               ORDER BY last_active_at DESC\n               LIMIT ?").bind(i).all().catch(() => e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at\n                   FROM community_profiles\n                   ORDER BY last_active_at DESC\n                   LIMIT ?").bind(i).all())]), r = (n.results ?? []).map((e) => {
					let t = Number(e.last_active_at);
					return {
						userId: e.user_id,
						username: e.username,
						avatarSeed: e.avatar_seed || B(e.user_id),
						currentEpisodeId: e.current_episode_id,
						currentEpisodeTitle: e.current_episode_title,
						isListeningNow: !!(e.current_episode_id && t >= a),
						lastActiveAt: t,
						streakDays: Number(e.streak_days ?? 0),
						bio: e.bio ?? "",
						isHost: z(e.username)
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
			for (let e of l.results ?? []) no(e.reaction) && Number(e.cnt) > 0 && (u[e.reaction] = Number(e.cnt));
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
			let a = Date.now(), o = n.trim().slice(0, 40) || "Oyente", s = B(t || o);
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
					avatarSeed: a.get(e.user_id) || B(e.user_id || e.username),
					isHost: z(e.username),
					body: e.body,
					createdAt: Number(e.created_at)
				}));
			} catch {
				return [];
			}
		},
		async addClubDebateReply({ topicId: t, userId: n, username: r, body: i }) {
			let a = H(), o = Date.now();
			return await e.prepare("INSERT INTO club_debate_replies (id, topic_id, user_id, username, body, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(a, t, n, r, i, o).run(), {
				id: a,
				topicId: t,
				userId: n,
				username: r,
				avatarSeed: (await e.prepare("SELECT avatar_seed FROM community_profiles WHERE user_id = ? LIMIT 1").bind(n).first().catch(() => null))?.avatar_seed || B(n || r),
				isHost: z(r),
				body: i,
				createdAt: o
			};
		},
		async deleteClubDebateReply(t, n) {
			let r = await e.prepare("DELETE FROM club_debate_replies WHERE id = ? AND user_id = ?").bind(t, n).run();
			return { deleted: Number(r.meta?.changes ?? 0) > 0 };
		},
		async getCommunityHubData(t, n, r) {
			let i = r ?? Date.now(), a = lo(i), o = i - ns, [s, c, l, u, d, f, p, m, h, g, _] = await Promise.all([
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
				let t = Number(e.last_active_at ?? 0), n = e.avatar_seed || B(e.user_id || e.username);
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
					isHost: z(t.username),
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
			let A = (e) => n !== "following" || !!t && k.has(e), ee = (c.results ?? []).filter((e) => A(e.user_id)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || B(e.user_id || e.username),
				isHost: z(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			})), te = (l.results ?? []).filter((e) => A(e.user_id)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || B(e.user_id || e.username),
				isHost: z(e.username),
				timestampSeconds: Number(e.timestamp_seconds),
				body: e.body,
				createdAt: Number(e.created_at)
			})), j = (s.results ?? []).map((e) => ({
				id: e.id,
				topicId: e.topic_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || B(e.user_id || e.username),
				isHost: z(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			}));
			return {
				debate: {
					...a,
					replies: j
				},
				podium: D.slice(0, 5),
				recentComments: ee,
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
			let i = H();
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
			let r = (n ?? Date.now()) - rs;
			try {
				return ((await e.prepare("SELECT id, room_id, episode_id, episode_title, from_user_id, from_username, from_avatar_seed, to_user_id, status, created_at, responded_at\n             FROM room_invites\n             WHERE to_user_id = ? AND status = 'pending' AND created_at >= ?\n             ORDER BY created_at DESC\n             LIMIT 10").bind(t, r).all()).results ?? []).map((e) => ({
					id: e.id,
					roomId: e.room_id,
					episodeId: e.episode_id,
					episodeTitle: e.episode_title,
					fromUserId: e.from_user_id,
					fromUsername: e.from_username,
					fromAvatarSeed: e.from_avatar_seed || B(e.from_user_id || e.from_username),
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
				fromAvatarSeed: o.from_avatar_seed || B(o.from_user_id || o.from_username),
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
					avatarSeed: e.avatar_seed || B(e.blocked_id),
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
			let r = t.nowMs ?? Date.now(), i = H();
			await e.prepare("INSERT INTO user_reports\n           (id, reporter_id, reporter_username, reported_user_id, reported_username, reason, details, room_id, episode_id, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(i, t.reporterId, t.reporterUsername, t.reportedUserId, t.reportedUsername, t.reason, t.details, t.roomId, t.episodeId, r).run(), await e.prepare("INSERT OR IGNORE INTO user_blocks (blocker_id, blocked_id, reason, created_at)\n           VALUES (?, ?, ?, ?)").bind(t.reporterId, t.reportedUserId, `report:${t.reason}`, r).run();
			let a = await e.prepare("SELECT strike_count, last_sanction_at, permanent, voice_banned_until, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t.reportedUserId).first().catch(() => null), o = Number(a?.last_sanction_at ?? 0), [s, c] = await Promise.all([e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ? AND created_at > ?").bind(t.reportedUserId, o).first(), e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ?").bind(t.reportedUserId).first()]), l = Number(s?.cnt ?? 1), u = Number(c?.cnt ?? l), d = ft({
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
					hostAvatarSeed: e.host_avatar_seed || B(e.host_user_id || e.host_username),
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
			let i = r ?? Date.now(), a = i - is;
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
			let n = (t ?? Date.now()) - as;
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
					avatarSeed: String(e.avatar_seed || B(t)),
					body: String(e.body || ""),
					stickerId: e.sticker_id ? String(e.sticker_id) : null,
					gifUrl: e.gif_url ? String(e.gif_url) : null,
					createdAt: Number(e.created_at || 0)
				}), m.set(n, i);
			}
			let h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
			for (let e of p.results ?? []) {
				let t = String(e.post_id), n = String(e.reaction);
				if (!hi(n)) continue;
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
					avatarSeed: String(e.avatar_seed || B(n)),
					isHost: z(r),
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
			let n = H(), r = Date.now(), i = t.body.replace(/\s+/g, " ").trim().slice(0, 420), a = R(t.stickerId) ? t.stickerId.trim() : null, o = he(t.gifUrl) ? t.gifUrl.trim() : null, s = t.postType ?? "note", c = t.episodeId ? t.episodeId.trim().slice(0, 180) : null, l = t.episodeTitle ? t.episodeTitle.trim().slice(0, 200) : null, u = t.meta ? JSON.stringify(t.meta) : null, d = fo(t.avatarSeed) ? t.avatarSeed : B(t.userId);
			return await e.prepare("INSERT INTO club_posts (id, user_id, username, avatar_seed, body, sticker_id, gif_url, post_type, episode_id, episode_title, meta_json, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(n, t.userId, t.username, d, i, a, o, s, c, l, u, r).run(), {
				id: n,
				userId: t.userId,
				username: t.username,
				avatarSeed: d,
				isHost: z(t.username),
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
			let r = H(), i = Date.now(), a = t.body.replace(/\s+/g, " ").trim().slice(0, 280), o = R(t.stickerId) ? t.stickerId.trim() : null, s = he(t.gifUrl) ? t.gifUrl.trim() : null, c = fo(t.avatarSeed) ? t.avatarSeed : B(t.userId);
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
			for (let e of o.results ?? []) hi(e.reaction) && (s[e.reaction] = Number(e.cnt || 0));
			return {
				postId: t,
				reaction: r,
				active: a,
				reactions: s
			};
		},
		async createDirectAudioShare(t) {
			let n = H(), r = Date.now(), i = (t.message || "").replace(/\s+/g, " ").trim().slice(0, 220), a = R(t.stickerId) ? t.stickerId.trim() : null, o = t.sagaId ? t.sagaId.trim().slice(0, 160) : null, s = fo(t.fromAvatarSeed) ? t.fromAvatarSeed : B(t.fromUserId);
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
					fromAvatarSeed: String(e.from_avatar_seed || B(n)),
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
					avatarSeed: String(e.avatar_seed || B(t)),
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
				if (!hi(n)) continue;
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
					avatarSeed: String(e.avatar_seed || B(n)),
					isHost: z(r),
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
			let n = H(), r = Date.now(), i = t.body.replace(/\s+/g, " ").trim().slice(0, 320), a = R(t.stickerId) ? t.stickerId.trim() : null, o = he(t.gifUrl) ? t.gifUrl.trim() : null, s = fo(t.avatarSeed) ? t.avatarSeed : B(t.userId), c = t.replyToId ? t.replyToId.slice(0, 80) : null, l = t.replyToUsername ? t.replyToUsername.slice(0, 40) : null, u = t.replyToBody ? t.replyToBody.slice(0, 120) : null, d = t.episodeId ? t.episodeId.slice(0, 180) : null, f = t.episodeTitle ? t.episodeTitle.slice(0, 200) : null;
			return await e.prepare("INSERT INTO club_global_chat (id, user_id, username, avatar_seed, body, sticker_id, gif_url, reply_to_id, reply_to_username, reply_to_body, episode_id, episode_title, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(n, t.userId, t.username, s, i, a, o, c, l, u, d, f, r).run(), await e.prepare("DELETE FROM club_global_chat WHERE id NOT IN (\n             SELECT id FROM club_global_chat ORDER BY created_at DESC LIMIT 200\n           )").run(), {
				id: n,
				userId: t.userId,
				username: t.username,
				avatarSeed: s,
				isHost: z(t.username),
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
			for (let e of o.results ?? []) hi(e.reaction) && (s[e.reaction] = Number(e.cnt || 0));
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
					avatarSeed: e.avatar_seed || B(e.user_id),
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
		},
		async setActiveSession(t, n) {
			await e.prepare("INSERT INTO user_active_sessions (user_id, session_id, updated_at)\n           VALUES (?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET session_id = excluded.session_id, updated_at = excluded.updated_at").bind(t, n, Date.now()).run().catch(() => void 0);
		},
		async getActiveSessionId(t) {
			let n = await e.prepare("SELECT session_id FROM user_active_sessions WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null);
			return n?.session_id ? String(n.session_id) : null;
		},
		async clearActiveSession(t, n) {
			n ? await e.prepare("DELETE FROM user_active_sessions WHERE user_id = ? AND session_id = ?").bind(t, n).run().catch(() => void 0) : await e.prepare("DELETE FROM user_active_sessions WHERE user_id = ?").bind(t).run().catch(() => void 0);
		},
		async getUsernameOwner(t) {
			let n = t.trim().toLowerCase();
			if (!n) return null;
			let r = await e.prepare("SELECT user_id, username FROM username_registry WHERE slug = ? LIMIT 1").bind(n).first().catch(() => null);
			return r?.user_id ? {
				userId: String(r.user_id),
				username: String(r.username)
			} : null;
		},
		async claimUsername(t, n, r) {
			let i = t.trim().toLowerCase();
			if (!i) return !1;
			let a = await e.prepare("SELECT user_id FROM username_registry WHERE slug = ? LIMIT 1").bind(i).first().catch(() => null);
			if (a?.user_id) return String(a.user_id) === n;
			await e.prepare("INSERT OR IGNORE INTO username_registry (slug, user_id, username, created_at) VALUES (?, ?, ?, ?)").bind(i, n, r, Date.now()).run().catch(() => void 0);
			let o = await e.prepare("SELECT user_id FROM username_registry WHERE slug = ? LIMIT 1").bind(i).first().catch(() => null);
			return !o?.user_id || String(o.user_id) === n;
		},
		async listEpisodeInsights() {
			let t = await e.prepare("SELECT episode_id, headline, takeaways_json, who_is_it_for,\n                  search_tags_json, problems_solved_json, moods_json, updated_at\n           FROM episode_insights\n           WHERE status = 'ready'").all().catch(() => ({ results: [] })), n = {};
			for (let e of t.results ?? []) {
				let t = String(e.episode_id || "");
				if (t) try {
					n[t] = {
						episodeId: t,
						headline: String(e.headline || ""),
						takeaways: JSON.parse(String(e.takeaways_json || "[]")),
						whoIsItFor: String(e.who_is_it_for || ""),
						searchTags: JSON.parse(String(e.search_tags_json || "[]")),
						problemsSolved: JSON.parse(String(e.problems_solved_json || "[]")),
						moods: JSON.parse(String(e.moods_json || "[]")),
						updatedAt: Number(e.updated_at || 0)
					};
				} catch {}
			}
			return n;
		},
		async listEpisodeInsightRecords() {
			let t = await e.prepare("SELECT episode_id, status, attempts, updated_at FROM episode_insights").all().catch(() => ({ results: [] })), n = {};
			for (let e of t.results ?? []) e.episode_id && (n[e.episode_id] = {
				status: String(e.status || "pending"),
				attempts: Number(e.attempts || 0),
				updatedAt: Number(e.updated_at || 0)
			});
			return n;
		},
		async saveEpisodeInsight(t, n) {
			await e.prepare("INSERT INTO episode_insights (\n            episode_id, headline, takeaways_json, who_is_it_for,\n            search_tags_json, problems_solved_json, moods_json, status, attempts, updated_at\n          ) VALUES (?, ?, ?, ?, ?, ?, ?, 'ready', 1, ?)\n          ON CONFLICT(episode_id) DO UPDATE SET\n            headline = excluded.headline,\n            takeaways_json = excluded.takeaways_json,\n            who_is_it_for = excluded.who_is_it_for,\n            search_tags_json = excluded.search_tags_json,\n            problems_solved_json = excluded.problems_solved_json,\n            moods_json = excluded.moods_json,\n            status = 'ready',\n            updated_at = excluded.updated_at").bind(t, n.headline, JSON.stringify(n.takeaways), n.whoIsItFor, JSON.stringify(n.searchTags), JSON.stringify(n.problemsSolved), JSON.stringify(n.moods), Date.now()).run();
		},
		async markEpisodeInsightFailed(t) {
			await e.prepare("INSERT INTO episode_insights (episode_id, status, attempts, updated_at)\n           VALUES (?, 'failed', 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             status = 'failed',\n             attempts = episode_insights.attempts + 1,\n             updated_at = excluded.updated_at").bind(t, Date.now()).run().catch(() => void 0);
		},
		async listEpisodeGuideSummaries() {
			let t = await e.prepare("SELECT id, episode_id, guide_index, title, subtitle, category,\n                  reading_minutes, page_count, price_usd, outline_json\n           FROM episode_guides\n           WHERE status = 'ready'\n           ORDER BY episode_id ASC, guide_index ASC").all().catch(() => ({ results: [] })), n = {};
			for (let e of t.results ?? []) {
				let t = String(e.episode_id || "");
				if (!t) continue;
				let r = [];
				try {
					r = JSON.parse(String(e.outline_json || "[]"));
				} catch {
					r = [];
				}
				let i = n[t] ?? [];
				i.push({
					id: String(e.id),
					episodeId: t,
					guideIndex: Number(e.guide_index || 1),
					title: String(e.title || ""),
					subtitle: String(e.subtitle || ""),
					category: String(e.category || "Libros"),
					readingMinutes: Number(e.reading_minutes || 15),
					pageCount: Number(e.page_count || 6),
					priceUsd: Number(e.price_usd || 2),
					outline: r
				}), n[t] = i;
			}
			return n;
		},
		async getEpisodeGuideFull(t) {
			let n = await e.prepare("SELECT id, episode_id, guide_index, title, subtitle, category,\n                  reading_minutes, page_count, price_usd, outline_json, pages_json\n           FROM episode_guides\n           WHERE id = ? AND status = 'ready'\n           LIMIT 1").bind(t).first().catch(() => null);
			if (!n) return null;
			try {
				return {
					id: String(n.id),
					episodeId: String(n.episode_id),
					guideIndex: Number(n.guide_index || 1),
					title: String(n.title || ""),
					subtitle: String(n.subtitle || ""),
					category: String(n.category || "Libros"),
					readingMinutes: Number(n.reading_minutes || 15),
					pageCount: Number(n.page_count || 6),
					priceUsd: Number(n.price_usd || 2),
					outline: JSON.parse(String(n.outline_json || "[]")),
					pages: JSON.parse(String(n.pages_json || "[]"))
				};
			} catch {
				return null;
			}
		},
		async saveEpisodeGuide(t) {
			let n = Date.now();
			await e.prepare("INSERT INTO episode_guides (\n            id, episode_id, guide_index, title, subtitle, category,\n            reading_minutes, page_count, price_usd, outline_json, pages_json,\n            status, created_at, updated_at\n          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ready', ?, ?)\n          ON CONFLICT(id) DO UPDATE SET\n            title = excluded.title,\n            subtitle = excluded.subtitle,\n            reading_minutes = excluded.reading_minutes,\n            page_count = excluded.page_count,\n            outline_json = excluded.outline_json,\n            pages_json = excluded.pages_json,\n            status = 'ready',\n            updated_at = excluded.updated_at").bind(t.id, t.episodeId, t.guideIndex, t.title, t.subtitle, t.category, t.readingMinutes, t.pageCount, t.priceUsd, JSON.stringify(t.outline), JSON.stringify(t.pages), n, n).run();
		},
		async countEpisodeGuides(t) {
			let n = await e.prepare("SELECT COUNT(*) AS cnt FROM episode_guides WHERE episode_id = ? AND status = 'ready'").bind(t).first().catch(() => null);
			return Number(n?.cnt ?? 0);
		},
		async createGuideOrder(t) {
			let n = t.nowMs ?? Date.now();
			return await e.prepare("INSERT INTO guide_orders (\n            id, reference, payment_link_id, guide_id, episode_id, user_id,\n            username, amount_usd, amount_cop, status, created_at\n          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)").bind(t.id, t.reference, t.paymentLinkId, t.guideId, t.episodeId, t.userId, t.username, Math.round(t.amountUsd), Math.round(t.amountCop), n).run(), {
				id: t.id,
				reference: t.reference,
				paymentLinkId: t.paymentLinkId,
				guideId: t.guideId,
				episodeId: t.episodeId,
				userId: t.userId,
				username: t.username,
				amountUsd: Math.round(t.amountUsd),
				amountCop: Math.round(t.amountCop),
				status: "pending",
				createdAt: n,
				approvedAt: null
			};
		},
		async getGuideOrderByReference(t) {
			let n = await e.prepare("SELECT * FROM guide_orders WHERE reference = ? LIMIT 1").bind(t).first().catch(() => null);
			return n ? {
				id: String(n.id),
				reference: String(n.reference),
				paymentLinkId: String(n.payment_link_id),
				guideId: String(n.guide_id),
				episodeId: String(n.episode_id),
				userId: String(n.user_id),
				username: String(n.username || ""),
				amountUsd: Number(n.amount_usd || 2),
				amountCop: Number(n.amount_cop || 8e3),
				status: String(n.status || "pending"),
				createdAt: Number(n.created_at || 0),
				approvedAt: n.approved_at ? Number(n.approved_at) : null
			} : null;
		},
		async getGuideOrderByPaymentLinkId(t) {
			let n = await e.prepare("SELECT * FROM guide_orders WHERE payment_link_id = ? LIMIT 1").bind(t).first().catch(() => null);
			return n ? {
				id: String(n.id),
				reference: String(n.reference),
				paymentLinkId: String(n.payment_link_id),
				guideId: String(n.guide_id),
				episodeId: String(n.episode_id),
				userId: String(n.user_id),
				username: String(n.username || ""),
				amountUsd: Number(n.amount_usd || 2),
				amountCop: Number(n.amount_cop || 8e3),
				status: String(n.status || "pending"),
				createdAt: Number(n.created_at || 0),
				approvedAt: n.approved_at ? Number(n.approved_at) : null
			} : null;
		},
		async markGuideOrderApproved(t, n) {
			let r = n ?? Date.now(), i = await e.prepare("UPDATE guide_orders SET status = 'approved', approved_at = ? WHERE id = ? AND status != 'approved'").bind(r, t).run(), a = Number(i.meta?.changes || 0) > 0, o = await e.prepare("SELECT * FROM guide_orders WHERE id = ? LIMIT 1").bind(t).first().catch(() => null);
			if (!o) return {
				transitioned: !1,
				order: null
			};
			let s = {
				id: String(o.id),
				reference: String(o.reference),
				paymentLinkId: String(o.payment_link_id),
				guideId: String(o.guide_id),
				episodeId: String(o.episode_id),
				userId: String(o.user_id),
				username: String(o.username || ""),
				amountUsd: Number(o.amount_usd || 2),
				amountCop: Number(o.amount_cop || 8e3),
				status: String(o.status || "approved"),
				createdAt: Number(o.created_at || 0),
				approvedAt: o.approved_at ? Number(o.approved_at) : r
			};
			return await e.prepare("INSERT OR IGNORE INTO user_guide_unlocks (user_id, guide_id, episode_id, order_reference, unlocked_at)\n           VALUES (?, ?, ?, ?, ?)").bind(s.userId, s.guideId, s.episodeId, s.reference, r).run(), {
				transitioned: a,
				order: s
			};
		},
		async listUserUnlockedGuideIds(t) {
			return ((await e.prepare("SELECT guide_id FROM user_guide_unlocks WHERE user_id = ?").bind(t).all().catch(() => ({ results: [] }))).results ?? []).map((e) => String(e.guide_id)).filter(Boolean);
		},
		async hasUserUnlockedGuide(t, n) {
			return !!(await e.prepare("SELECT 1 AS found FROM user_guide_unlocks WHERE user_id = ? AND guide_id = ? LIMIT 1").bind(t, n).first().catch(() => null))?.found;
		},
		async listEngagedPositiveUserIdsForEpisode(t, n = 200) {
			let r = Math.max(1, Math.min(500, Math.floor(n))), [i, a, o, s, c] = await Promise.all([
				e.prepare("SELECT DISTINCT user_id FROM episode_likes WHERE episode_id = ? LIMIT ?").bind(t, r).all().catch(() => ({ results: [] })),
				e.prepare("SELECT DISTINCT user_id FROM episode_recommendations WHERE episode_id = ? LIMIT ?").bind(t, r).all().catch(() => ({ results: [] })),
				e.prepare("SELECT DISTINCT user_id FROM episode_ratings WHERE episode_id = ? AND rating >= 4 LIMIT ?").bind(t, r).all().catch(() => ({ results: [] })),
				e.prepare("SELECT DISTINCT user_id FROM episode_reactions WHERE episode_id = ? AND reaction IN ('mindblown', 'inspired', 'heart', 'fire') LIMIT ?").bind(t, r).all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, body FROM episode_comments WHERE episode_id = ? ORDER BY created_at DESC LIMIT ?").bind(t, r * 2).all().catch(() => ({ results: [] }))
			]), l = /* @__PURE__ */ new Set();
			for (let e of i.results ?? []) e.user_id && l.add(e.user_id);
			for (let e of a.results ?? []) e.user_id && l.add(e.user_id);
			for (let e of o.results ?? []) e.user_id && l.add(e.user_id);
			for (let e of s.results ?? []) e.user_id && l.add(e.user_id);
			for (let e of c.results ?? []) e.user_id && eo(e.body || "") && l.add(e.user_id);
			return Array.from(l).slice(0, r);
		},
		async claimValueContentPushSlot(t, n = ga, r = Date.now()) {
			let i = `guide_push:${t}`, a = await e.prepare("SELECT updated_at FROM push_feed_state WHERE key = ? LIMIT 1").bind(i).first().catch(() => null);
			return a && r - Number(a.updated_at || 0) < n ? !1 : (await e.prepare("INSERT INTO push_feed_state (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at").bind(i, String(r), r).run().catch(() => void 0), !0);
		}
	};
}
// server/webPush.ts
var ac = 1e4, oc = 43200, sc = 2048, cc = new TextEncoder();
function lc(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function uc(e) {
	let t = e.trim();
	if (!t || /[^A-Za-z0-9\-_=]/.test(t)) throw Error("Invalid base64url string");
	let n = t.replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = atob(r), a = new Uint8Array(i.length);
	for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
	return a;
}
function dc(...e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function fc(e) {
	let t = new Uint8Array(e.byteLength);
	return t.set(e), t.buffer;
}
function pc(e) {
	let t = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!t) return !1;
	let n = t.slice(1).map((e) => Number.parseInt(e, 10));
	if (n.some((e) => e < 0 || e > 255)) return !0;
	let [r, i] = n;
	return r === 0 || r === 10 || r === 127 || r === 169 && i === 254 || r === 172 && i >= 16 && i <= 31 || r === 192 && i === 168 || r === 100 && i >= 64 && i <= 127;
}
function mc(e) {
	if (typeof e != "string") return !1;
	let t = e.trim(), n;
	if (!t || t.length > sc) return !1;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	if (n.protocol !== "https:" || n.username || n.password || n.port && n.port !== "443") return !1;
	let r = n.hostname.toLowerCase();
	return !(!r || !r.includes(".") || r.startsWith("[") || r.includes(":") || r === "localhost" || r.endsWith(".localhost") || r.endsWith(".local") || r.endsWith(".internal") || pc(r));
}
function hc(e, t) {
	if (typeof e != "string" || typeof t != "string") return !1;
	try {
		let n = uc(e), r = uc(t);
		return n.length === 65 && n[0] === 4 && r.length === 16;
	} catch {
		return !1;
	}
}
async function gc(e) {
	let t = uc(e.publicKey);
	if (t.length !== 65 || t[0] !== 4) throw Error("Invalid VAPID public key length");
	let n = lc(t.slice(1, 33)), r = lc(t.slice(33, 65));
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
async function _c(e, t, n = Math.floor(Date.now() / 1e3)) {
	let r = new URL(e).origin, i = `${lc(cc.encode(JSON.stringify({
		typ: "JWT",
		alg: "ES256"
	})))}.${lc(cc.encode(JSON.stringify({
		aud: r,
		exp: n + oc,
		sub: t.subject
	})))}`, a = await gc(t);
	return `vapid t=${i}.${lc(new Uint8Array(await crypto.subtle.sign({
		name: "ECDSA",
		hash: "SHA-256"
	}, a, fc(cc.encode(i)))))}, k=${t.publicKey.trim()}`;
}
async function el(e, t, n, r) {
	let i = await crypto.subtle.importKey("raw", fc(t), "HKDF", !1, ["deriveBits"]), a = await crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: fc(e),
		info: fc(n)
	}, i, r * 8);
	return new Uint8Array(a);
}
async function tl(e, t, n) {
	let r = uc(t), i = uc(n);
	if (r.length !== 65 || r[0] !== 4) throw Error("Invalid subscriber p256dh key");
	if (i.length !== 16) throw Error("Invalid subscriber auth secret");
	let a = await crypto.subtle.importKey("raw", fc(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !1, []), o = await crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveBits"]), s = new Uint8Array(await crypto.subtle.exportKey("raw", o.publicKey)), c = await el(i, new Uint8Array(await crypto.subtle.deriveBits({
		name: "ECDH",
		public: a
	}, o.privateKey, 256)), dc(cc.encode("WebPush: info\0"), r, s), 32), l = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), u = cc.encode("Content-Encoding: aes128gcm\0"), d = cc.encode("Content-Encoding: nonce\0"), f = await el(l, c, u, 16), p = await el(l, c, d, 12), m = await crypto.subtle.importKey("raw", fc(f), "AES-GCM", !1, ["encrypt"]), h = dc(cc.encode(e), new Uint8Array([2])), g = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: fc(p),
		tagLength: 128
	}, m, fc(h))), _ = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(_.buffer).setUint32(0, 4096, !1), dc(l, _, new Uint8Array([s.length]), s, g);
}
async function nl(e, t, n) {
	if (!mc(e.endpoint) || !hc(e.p256dh, e.auth)) return {
		ok: !1,
		status: 400,
		gone: !0
	};
	let r = await tl(JSON.stringify(t), e.p256dh, e.auth), i = await _c(e.endpoint, n), a = new AbortController(), o = setTimeout(() => a.abort(), ac);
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
			body: fc(r),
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
var rl = /* @__PURE__ */ new Set([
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
]), il = /\s*\((\d{4})\)\s*$/, al = /^(.+?)(?::|\s+[—–-]\s+)(.+)$/, ol = /\s+(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(?:\d+|[ivx]+)\s*$/iu, sl = /\s+(?:principiante|b[aá]sico|inicial|intermedio|avanzado|experto|introducci[oó]n)\s*$/iu, cl = /\b(?:principiante|b[aá]sico|intermedio|avanzado|nivel)\b/iu, ll = {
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
function U(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
function ul(e) {
	return e.replace(il, "").trim();
}
function dl(e) {
	let t = e.match(il);
	if (!t) return null;
	let n = Number.parseInt(t[1], 10);
	return Number.isFinite(n) ? n : null;
}
function fl(e) {
	let t = e.trim();
	if (t.length < 4) return !1;
	let n = U(t);
	return !(n.length < 4 || rl.has(n));
}
function pl(e) {
	let t = ul(e), n = U(t), r = t.match(al);
	if (r) {
		let e = r[1].trim();
		if (fl(e)) return {
			noYear: t,
			baseKey: n,
			candidateRoot: e,
			candidateKey: U(e)
		};
	}
	let i = t;
	return ol.test(i) ? i = i.replace(ol, "").trim() : sl.test(i) && (i = i.replace(sl, "").trim()), i.length < t.length && fl(i) ? {
		noYear: t,
		baseKey: n,
		candidateRoot: i,
		candidateKey: U(i)
	} : {
		noYear: t,
		baseKey: n,
		candidateRoot: null,
		candidateKey: null
	};
}
function ml(e) {
	let t = U(e);
	return /\b(?:principiante|basico|inicial|introduccion|fundamentos)\b/.test(t) ? 1 : /\b(?:intermedio|medio)\b/.test(t) ? 2 : /\b(?:avanzado|experto|pro)\b/.test(t) ? 3 : /\b(?:master|maestria)\b/.test(t) ? 4 : null;
}
function hl(e) {
	let t = e.toLowerCase().trim();
	if (/^\d+$/.test(t)) {
		let e = Number.parseInt(t, 10);
		return Number.isFinite(e) ? e : null;
	}
	return ll[t] ?? null;
}
function gl(e) {
	let t = e.match(/\b(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(\d+|[ivx]+)\b/iu);
	if (t) return hl(t[1]);
	let n = e.match(/#\s*(\d+)\b/);
	if (n) return hl(n[1]);
	let r = e.match(/\b(ii|iii|iv|v|vi|vii|viii|ix|x)\s*$/iu);
	return r ? hl(r[1]) : null;
}
function _l(e, t) {
	let n = e.trim(), r = t.trim();
	if (!r) return n;
	let i = ul(n), a = dl(n), o = a ? ` (${a})` : "", s = U(i), c = U(r);
	if (s === c) return o.trim();
	let l = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), u = RegExp(`^${l}(?:\\s*(?::|[—–-])\\s*|\\s+)(.*)$`, "iu"), d = i.match(u);
	if (d) {
		let e = d[1].trim();
		return e ? `${e}${o}` : o.trim();
	}
	let f = i.match(al);
	if (f && U(f[1]) === c) {
		let e = f[2].trim();
		return e ? `${e}${o}` : o.trim();
	}
	return n;
}
function eu(e, t) {
	let n = ul(_l(e.title, t)), r = ul(e.title), i = U(r) === U(t) && gl(r) === null && ml(r) === null, a = ml(n) ?? ml(r), o = gl(n) ?? gl(r), s = dl(e.title) ?? 9999;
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
function tu(e, t) {
	return [...e].sort((e, n) => {
		let r = eu(e, t), i = eu(n, t);
		return r.group === i.group ? r.rank === i.rank ? r.year === i.year ? r.pubTimestamp === i.pubTimestamp ? r.editionNumber - i.editionNumber : r.pubTimestamp - i.pubTimestamp : r.year - i.year : r.rank - i.rank : r.group - i.group;
	});
}
function nu(e) {
	let t = Math.max(1, Math.round(Math.max(0, e) / 60));
	if (t >= 60) {
		let e = Math.floor(t / 60), n = t % 60;
		return n > 0 ? `${e}h ${n}m` : `${e}h`;
	}
	return `${t} min`;
}
function ru(e, t) {
	let n = t.length;
	return e === "Estudio" && t.some((e) => cl.test(e.title)) ? `${n} niveles` : e === "Películas" ? `${n} películas` : e === "Series" ? `${n} episodios` : `${n} partes`;
}
function iu(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.category);
		e ? e.push(n) : t.set(n.category, [n]);
	}
	let n = [];
	for (let [e, r] of t.entries()) {
		let t = /* @__PURE__ */ new Map(), i = r.map((e) => {
			let n = e.sagaTitle?.trim() || null, r = n ? U(n) : null, i = pl(e.title);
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
			let i = tu(r.members, r.title), a = i.reduce((e, t) => e + (Number.isFinite(t.durationSeconds) ? t.durationSeconds : 0), 0), o = i.reduce((e, t) => Math.max(e, t.pubTimestamp || 0), 0), s = i[0].imageUrl;
			n.push({
				id: `${U(e)}::${t}`,
				title: r.title,
				category: e,
				episodes: i,
				coverUrl: s,
				totalDurationSeconds: a,
				totalDurationLabel: nu(a),
				badgeLabel: ru(e, i),
				latestPubTimestamp: o
			});
		}
	}
	return n;
}
// src/utils/audioUtils.ts
var au = [
	"Todos",
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Espiritualidad",
	"Estudio",
	"Libros"
];
function ou(e) {
	if (!Number.isFinite(e) || e < 0) return "00:00";
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = String(r).padStart(2, "0"), o = String(i).padStart(2, "0");
	return n > 0 ? `${n}:${a}:${o}` : `${a}:${o}`;
}
// server/seo.ts
function su(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function cu(e, t) {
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
function lu(e) {
	if (!Number.isFinite(e) || e <= 0) return;
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = "PT";
	return n > 0 && (a += `${n}H`), r > 0 && (a += `${r}M`), (i > 0 || n === 0 && r === 0) && (a += `${i}S`), a;
}
function uu(e, t, n) {
	let r = n.replace(/\/$/, ""), i = cu(e.reduce((e, t) => t.pubTimestamp > e ? t.pubTimestamp : e, 0)), a = [];
	a.push([
		"  <url>",
		`    <loc>${su(`${r}/`)}</loc>`,
		i ? `    <lastmod>${i}</lastmod>` : null,
		"    <changefreq>daily</changefreq>",
		"    <priority>1.0</priority>",
		"  </url>"
	].filter(Boolean).join("\n"));
	for (let t of e) {
		if (!t.id) continue;
		let e = cu(t.pubTimestamp, t.pubDate);
		a.push([
			"  <url>",
			`    <loc>${su(`${r}/?ep=${encodeURIComponent(t.id)}`)}</loc>`,
			e ? `    <lastmod>${e}</lastmod>` : null,
			"    <changefreq>monthly</changefreq>",
			"    <priority>0.8</priority>",
			"  </url>"
		].filter(Boolean).join("\n"));
	}
	for (let e of t) {
		if (!e.id) continue;
		let t = cu(e.latestPubTimestamp);
		a.push([
			"  <url>",
			`    <loc>${su(`${r}/?saga=${encodeURIComponent(e.id)}`)}</loc>`,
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
function du(e, t, n, r) {
	let i = t.replace(/\/$/, ""), a = (e.summary || "").replace(/\s+/g, " ").trim(), o = lu(e.durationSeconds), s = e.pubTimestamp > 0 && Number.isFinite(e.pubTimestamp) ? new Date(e.pubTimestamp).toISOString() : void 0, c = {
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
function fu(e) {
	return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
}
function pu(e, t = "landscape") {
	let n = e?.trim() || "";
	return /^https?:\/\//i.test(n) ? t === "square" ? `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=1080&h=1080&fit=cover&output=jpg&q=88` : `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=1200&h=630&fit=contain&cbg=10100e&output=jpg&q=85` : null;
}
function mu(e) {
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
function hu(e) {
	if (!e) return null;
	let t = e.trim();
	if (!/^\d+$/.test(t)) return null;
	let n = Number.parseInt(t, 10);
	return !Number.isFinite(n) || n < 1 || n > 86400 ? null : n;
}
function gu(e, t) {
	return e.replace(t, "");
}
function _u(e) {
	let t = fu(e.ogImg.url);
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
function ed(e, t) {
	let n = e.replace(/<title>[\s\S]*?<\/title>/i, `<title>${t}</title>`);
	return n = gu(n, /<link\s+rel="canonical"[^>]*\/?>\s*/gi), n = gu(n, /<meta\s+name="description"[^>]*\/?>\s*/gi), n = gu(n, /<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi), n = gu(n, /<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi), n = gu(n, /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi);
}
function td(e, t, n, r, i) {
	let a = n.replace(/\/$/, ""), o = typeof r == "number" && Number.isFinite(r) && r >= 1 ? Math.floor(r) : null, s = it(i), c = s ? `Escucha conmigo: ${t.title} · EnResumido` : `${t.title} — EnResumido`, l = (t.summary || "").replace(/\s+/g, " ").trim(), u = l.length > 140 ? `${l.slice(0, 137).trimEnd()}...` : l, d = o ? ` · Desde ${ou(o)}` : "", f = s ? "Únete a mi sala en vivo para escuchar y comentar este resumen juntos con chat y reacciones en tiempo real." : u ? `${t.durationFormatted} · ${t.category}${d} — ${u}` : `${t.durationFormatted} · ${t.category}${d} · Escúchalo en EnResumido`, p = mu({
		origin: a,
		imageUrl: t.imageUrl,
		episodeId: t.id
	}), m = `${a}/?ep=${encodeURIComponent(t.id)}${o ? `&t=${o}` : ""}${s ? `&room=${encodeURIComponent(s)}` : ""}`, h = fu(c), g = fu(f), _ = fu(m), v = ed(e, h), y = _u({
		escTitle: h,
		escDesc: g,
		escUrl: _,
		ogImg: p
	}), b = `<script type="application/ld+json">${du(t, a, m, p.url)}<\/script>`;
	return /<\/head>/i.test(v) && (v = v.replace(/<\/head>/i, `    ${y}
    ${b}
  </head>`)), v;
}
function nd(e, t, n) {
	let r = n.replace(/\/$/, ""), i = `${t.title} (${t.badgeLabel}) — EnResumido`, a = (t.episodes[0]?.summary || "").replace(/\s+/g, " ").trim(), o = a.length > 140 ? `${a.slice(0, 137).trimEnd()}...` : a, s = o ? `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} — ${o}` : `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} · Escúchala en EnResumido`, c = mu({
		origin: r,
		imageUrl: t.coverUrl,
		sagaId: t.id
	}), l = `${r}/?saga=${encodeURIComponent(t.id)}`, u = fu(i), d = fu(s), f = fu(l), p = ed(e, u), m = _u({
		escTitle: u,
		escDesc: d,
		escUrl: f,
		ogImg: c
	});
	return /<\/head>/i.test(p) && (p = p.replace(/<\/head>/i, `    ${m}
  </head>`)), p;
}
// src/utils/minigames.ts
var rd = [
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
function id(e) {
	let t = Math.max(0, e.referralsCount ?? 0), n = Math.max(0, e.listenedCount) * 15 + Math.max(0, e.streakDays) * 10 + Math.max(0, e.minigamesPlayed) * 20 + Math.max(0, e.perfectScores) * 30 + Math.max(0, e.clubPostsCount) * 12 + Math.max(0, e.commentsCount) * 8 + Math.max(0, e.sharesSentCount) * 10 + t * 30, r = rd[0], i = rd[1].minXp;
	for (let e = 0; e < rd.length; e += 1) n >= rd[e].minXp && (r = rd[e], i = e + 1 < rd.length ? rd[e + 1].minXp : null);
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
var ad = new TextEncoder();
new TextDecoder();
function od(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function sd(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function cd(e) {
	return crypto.subtle.importKey("raw", ad.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign"]);
}
async function ld(e, t, n = 3e5, r = Date.now()) {
	let i = e.trim();
	if (!i) throw Error("Missing CLUB_LIVE_SECRET");
	let a = {
		uid: t.uid.trim().slice(0, 80),
		name: t.name.trim().slice(0, 40) || "Oyente",
		adultOk: !!t.adultOk,
		exp: r + Math.max(1e3, n)
	}, o = od(ad.encode(JSON.stringify(a))), s = await cd(i), c = await crypto.subtle.sign("HMAC", s, ad.encode(o));
	return `${o}.${od(new Uint8Array(c))}`;
}
// src/utils/smartSearch.ts
function ud(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
var dd = /* @__PURE__ */ new Set(/* @__PURE__ */ "el.la.los.las.un.una.unos.unas.de.del.en.y.o.a.para.por.con.sin.sobre.que.como.quiero.necesito.busco.me.mi.mis.algo.aprender.saber.entender.escuchar.mejor.mas.muy.estoy.siento.tengo.hacer.ser.esta.este.esa.ese.lo.al.se".split(".")), fd = [
	{
		category: "Estudio",
		terms: [
			"bolsa",
			"acciones",
			"inversion",
			"invertir",
			"inversiones",
			"trading",
			"cripto",
			"finanzas",
			"dinero",
			"ahorro",
			"ahorrar",
			"deudas",
			"deuda",
			"presupuesto",
			"riqueza",
			"ingresos",
			"economia",
			"interes",
			"etf",
			"dividendos",
			"capital",
			"patrimonio",
			"millonario"
		]
	},
	{
		category: "Estudio",
		terms: [
			"negocio",
			"negocios",
			"emprender",
			"emprendimiento",
			"empresa",
			"startup",
			"ventas",
			"vender",
			"clientes",
			"marketing",
			"liderazgo",
			"gestion",
			"estrategia",
			"planeacion",
			"producto",
			"marca",
			"negociacion",
			"ingresos"
		]
	},
	{
		category: "Libros",
		terms: [
			"habito",
			"habitos",
			"disciplina",
			"procrastinacion",
			"procrastinar",
			"enfoque",
			"productividad",
			"constancia",
			"rutina",
			"organizacion",
			"tiempo",
			"pereza",
			"metas",
			"objetivos",
			"exito",
			"crecimiento"
		]
	},
	{
		category: "Libros",
		terms: [
			"ansiedad",
			"estres",
			"estresado",
			"calma",
			"paz",
			"emociones",
			"emocional",
			"autoestima",
			"confianza",
			"inseguridad",
			"miedo",
			"depresion",
			"triste",
			"tristeza",
			"burnout",
			"agotado",
			"agotamiento",
			"psicologia",
			"mente",
			"mental",
			"felicidad",
			"terapia"
		]
	},
	{
		category: "Espiritualidad",
		terms: [
			"biblia",
			"dios",
			"jesus",
			"fe",
			"oracion",
			"proposito",
			"perdido",
			"esperanza",
			"perdon",
			"sabiduria",
			"proverbios",
			"salmos",
			"alma",
			"espiritual",
			"reflexion",
			"duelo",
			"perdida",
			"consuelo"
		]
	},
	{
		category: "Películas",
		terms: [
			"pelicula",
			"cine",
			"thriller",
			"suspenso",
			"misterio",
			"crimen",
			"terror",
			"drama",
			"accion",
			"ciencia ficcion",
			"aventura",
			"final explicado",
			"entretenimiento",
			"historia atrapante"
		]
	},
	{
		category: "Historia",
		terms: [
			"historia",
			"guerra",
			"imperio",
			"civilizacion",
			"antiguo",
			"titanic",
			"barco",
			"desastre",
			"siglo",
			"pasado",
			"batalla",
			"roma",
			"egipto"
		]
	},
	{
		category: "Biografías",
		terms: [
			"biografia",
			"vida",
			"lider",
			"genio",
			"cientifico",
			"inventor",
			"fundador",
			"superacion",
			"inspiracion",
			"inspirador"
		]
	},
	{
		category: "Documentales",
		terms: [
			"documental",
			"investigacion",
			"caso real",
			"realidad",
			"misterio real",
			"ciencia",
			"universo",
			"espacio",
			"naturaleza"
		]
	}
];
function pd(e) {
	let t = new Set(e), n = null, r = 0;
	for (let i of fd) {
		let a = 0;
		for (let t of e) i.terms.some((e) => e === t || t.length >= 4 && e.includes(t)) && (a += 1);
		if (a > 0) {
			a > r && (r = a, n = i.category);
			for (let e of i.terms) t.add(e);
		}
	}
	return {
		expanded: t,
		inferredCategory: n
	};
}
function md(e, t, n, r = "Todos") {
	let i = ud(n), a = e.filter((e) => r === "Todos" || e.category === r);
	if (!i) return {
		exactMatches: a.map((e) => ({
			episode: e,
			score: 1,
			matchReason: ""
		})),
		relatedSuggestions: [],
		suggestedCategory: r === "Todos" ? "Libros" : r
	};
	let o = function(e) {
		let t = ud(e).split(/[^a-z0-9ñ]+/).filter((e) => e.length >= 2), n = t.filter((e) => !dd.has(e));
		return n.length > 0 ? n : t;
	}(i), { expanded: s, inferredCategory: c } = pd(o), l = r === "Todos" ? c ?? "Libros" : r, u = [], d = [];
	for (let e of a) {
		let n = t[e.id], r = ud(`${e.title} ${e.sagaTitle || ""}`), a = ud(`${e.author} ${e.category}`), l = ud(`${e.summary} ${(e.chapters ?? []).map((e) => e.title).join(" ")}`), f = ud((n?.searchTags ?? []).join(" ")), p = ud((n?.problemsSolved ?? []).join(" ")), m = ud((n?.moods ?? []).join(" ")), h = ud(`${n?.headline || ""} ${(n?.takeaways ?? []).join(" ")} ${n?.whoIsItFor || ""}`), g = 0, _ = 0, v = "";
		r.includes(i) ? (g += 120, _ += o.length, v = "Coincide con el título") : f.includes(i) || p.includes(i) ? (g += 95, _ += o.length, v = n?.problemsSolved[0] ? `Te ayuda con: ${n.problemsSolved[0]}` : `Incluye: ${i}`) : (l.includes(i) || h.includes(i)) && (g += 70, _ += o.length, v = n?.headline || "Responde a lo que buscas");
		for (let e of o) {
			let t = !1;
			r.includes(e) && (g += 30, t = !0, v ||= "Coincide con el título"), a.includes(e) && (g += 20, t = !0), f.includes(e) && (g += 28, t = !0, v ||= `Tema: ${e}`), p.includes(e) && (g += 26, t = !0, !v && n?.problemsSolved[0] && (v = `Resuelve: ${n.problemsSolved[0]}`)), m.includes(e) && (g += 22, t = !0, !v && n?.moods[0] && (v = `Estado: ${n.moods[0]}`)), (l.includes(e) || h.includes(e)) && (g += 14, t = !0, v ||= n?.headline || "Mencionado en el episodio"), t && (_ += 1);
		}
		if (_ > 0) u.push({
			episode: e,
			score: g,
			matchReason: v
		});
		else {
			let t = 0, n = `${r} ${a} ${l} ${f} ${p} ${m} ${h}`;
			for (let e of s) e.length >= 4 && n.includes(e) && (t += 8);
			c && e.category === c && (t += 6), t >= 12 && d.push({
				episode: e,
				score: t
			});
		}
	}
	return u.sort((e, t) => t.score - e.score || t.episode.pubTimestamp - e.episode.pubTimestamp), d.sort((e, t) => t.score - e.score || t.episode.pubTimestamp - e.episode.pubTimestamp), {
		exactMatches: u,
		relatedSuggestions: d.slice(0, 4).map((e) => e.episode),
		suggestedCategory: l
	};
}
// server/bibleApi.ts
var hd = "RV1960", gd = "Reina-Valera 1960", _d = 400, ef = /* @__PURE__ */ new WeakSet(), tf = /* @__PURE__ */ new Map(), nf = {
	"Salmos 34:18": [{
		verse: 18,
		text: "Cercano está Jehová a los quebrantados de corazón; Y salva a los contritos de espíritu."
	}],
	"Salmos 23:1-4": [
		{
			verse: 1,
			text: "Jehová es mi pastor; nada me faltará."
		},
		{
			verse: 2,
			text: "En lugares de delicados pastos me hará descansar; Junto a aguas de reposo me pastoreará."
		},
		{
			verse: 3,
			text: "Confortará mi alma; Me guiará por sendas de justicia por amor de su nombre."
		},
		{
			verse: 4,
			text: "Aunque ande en valle de sombra de muerte, No temeré mal alguno, porque tú estarás conmigo; Tu vara y tu cayado me infundirán aliento."
		}
	],
	"Filipenses 4:6-7": [{
		verse: 6,
		text: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias."
	}, {
		verse: 7,
		text: "Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús."
	}],
	"Isaías 41:10": [{
		verse: 10,
		text: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia."
	}],
	"Mateo 11:28": [{
		verse: 28,
		text: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar."
	}],
	"Juan 14:27": [{
		verse: 27,
		text: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo."
	}],
	"Proverbios 3:5-6": [{
		verse: 5,
		text: "Fíate de Jehová de todo tu corazón, Y no te apoyes en tu propia prudencia."
	}, {
		verse: 6,
		text: "Reconócelo en todos tus caminos, Y él enderezará tus veredas."
	}],
	"Romanos 8:28": [{
		verse: 28,
		text: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados."
	}],
	"Josué 1:9": [{
		verse: 9,
		text: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas."
	}],
	"2 Timoteo 1:7": [{
		verse: 7,
		text: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio."
	}],
	"Isaías 40:31": [{
		verse: 31,
		text: "pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán."
	}],
	"Salmos 46:1": [{
		verse: 1,
		text: "Dios es nuestro amparo y fortaleza, Nuestro pronto auxilio en las tribulaciones."
	}]
};
function rf(e) {
	return !e || typeof e != "string" ? "" : e.replace(/<S>[\s\S]*?<\/S>/gi, "").replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/gi, " ").replace(/&quot;/gi, "\"").replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
}
function af(e) {
	return e.map((e) => e.text.trim()).filter(Boolean).join(" ");
}
function of(e, t) {
	if (tf.size >= _d) {
		let e = tf.keys().next().value;
		e && tf.delete(e);
	}
	tf.set(e, t);
}
function sf(e, t) {
	let n = e.trim();
	if (n.startsWith("{")) try {
		let e = JSON.parse(n);
		if (Array.isArray(e.verses)) {
			let t = e.verses.filter((e) => !!e && typeof e == "object" && Number.isFinite(Number(e.verse)) && typeof e.text == "string").map((e) => ({
				verse: Number(e.verse),
				text: e.text.trim()
			})).filter((e) => e.text.length > 0);
			if (t.length > 0) return {
				text: typeof e.text == "string" && e.text.trim() ? e.text.trim() : af(t),
				verses: t
			};
		}
	} catch {}
	return {
		text: n,
		verses: n ? [{
			verse: t,
			text: n
		}] : []
	};
}
async function cf(e) {
	if (!ef.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS bible_verses (\n          ref_key TEXT PRIMARY KEY,\n          version TEXT NOT NULL DEFAULT 'RV1960',\n          canonical_ref TEXT NOT NULL,\n          book_id INTEGER NOT NULL,\n          book_name TEXT NOT NULL,\n          chapter INTEGER NOT NULL,\n          verse_start INTEGER NOT NULL,\n          verse_end INTEGER NOT NULL,\n          text TEXT NOT NULL,\n          updated_at INTEGER NOT NULL\n        )").run(), ef.add(e);
	} catch {}
}
async function lf(e, t, n) {
	let r = la(t);
	if (!r) return null;
	let i = `${hd}:${r.bookId}:${r.chapter}:${r.verseStart}-${r.verseEnd}`, a = tf.get(i);
	if (a) return {
		...a,
		cached: !0
	};
	if (e.DB) {
		await cf(e.DB);
		try {
			let t = await e.DB.prepare("SELECT canonical_ref, book_id, book_name, chapter, verse_start, verse_end, text\n           FROM bible_verses WHERE ref_key = ?").bind(i).first();
			if (t && typeof t.text == "string" && t.text.trim()) {
				let e = sf(t.text, Number(t.verse_start));
				if (e.text) {
					let n = {
						reference: t.canonical_ref,
						version: gd,
						versionCode: hd,
						bookId: Number(t.book_id),
						bookName: t.book_name,
						chapter: Number(t.chapter),
						verseStart: Number(t.verse_start),
						verseEnd: Number(t.verse_end),
						text: e.text,
						verses: e.verses,
						cached: !0
					};
					return of(i, n), n;
				}
			}
		} catch {}
	}
	let o = n?.fetchImpl ?? globalThis.fetch, s = n?.timeoutMs ?? 7e3, c = [];
	try {
		let e = new AbortController(), t = setTimeout(() => e.abort(), s);
		try {
			let t = await o(`https://bolls.life/get-chapter/${hd}/${r.bookId}/${r.chapter}/`, {
				method: "GET",
				headers: { Accept: "application/json" },
				signal: e.signal
			});
			if (t.ok) {
				let e = await t.json();
				Array.isArray(e) && (c = e.filter((e) => !!e && typeof e == "object" && Number.isInteger(Number(e.verse)) && typeof e.text == "string").map((e) => ({
					verse: Number(e.verse),
					text: rf(e.text)
				})).filter((e) => e.verse >= r.verseStart && e.verse <= r.verseEnd && e.text.length > 0).sort((e, t) => e.verse - t.verse));
			}
		} finally {
			clearTimeout(t);
		}
	} catch {
		c = [];
	}
	let l = !1;
	if (c.length === 0) {
		let e = nf[r.canonicalRef];
		if (e && e.length > 0) c = e.map((e) => ({ ...e })), l = !0;
		else return null;
	}
	let u = c[0].verse, d = c[c.length - 1].verse, f = d > u ? `${r.bookName} ${r.chapter}:${u}-${d}` : `${r.bookName} ${r.chapter}:${u}`, p = af(c), m = {
		reference: f,
		version: gd,
		versionCode: hd,
		bookId: r.bookId,
		bookName: r.bookName,
		chapter: r.chapter,
		verseStart: u,
		verseEnd: d,
		text: p,
		verses: c,
		cached: !1
	};
	if (!l && (of(i, m), e.DB)) {
		await cf(e.DB);
		try {
			await e.DB.prepare("INSERT INTO bible_verses (\n              ref_key, version, canonical_ref, book_id, book_name, chapter,\n              verse_start, verse_end, text, updated_at\n            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n            ON CONFLICT(ref_key) DO UPDATE SET\n              canonical_ref = excluded.canonical_ref,\n              text = excluded.text,\n              updated_at = excluded.updated_at").bind(i, hd, f, r.bookId, r.bookName, r.chapter, u, d, JSON.stringify({
				text: p,
				verses: c
			}), Date.now()).run();
		} catch {}
	}
	return m;
}
function uf(e) {
	if (!e || typeof e != "string") return null;
	let t = ca(e);
	if (t.length > 0) return {
		ref: t[0].canonicalRef,
		reason: "Cita solicitada directamente",
		explicit: !0
	};
	let n = e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
	return /\b(triste|tristeza|llorar|llorando|duelo|luto|solo|sola|soledad|vacio|deprimid[oa]|depresion|desanimad[oa]|corazon roto|dolor|sufriendo|me siento mal|quebrad[oa])\b/.test(n) ? {
		ref: /\b(solo|sola|soledad|duelo|luto)\b/.test(n) ? "Salmos 23:1-4" : "Salmos 34:18",
		reason: "consuelo en la tristeza",
		explicit: !1
	} : /\b(ansiedad|ansios[oa]|estres|estresad[oa]|angustia|preocupad[oa]|nervios|panico|insomnio|mente no para|abrumad[oa])\b/.test(n) ? {
		ref: /\b(miedo|temor|asustad[oa])\b/.test(n) ? "Isaías 41:10" : "Filipenses 4:6-7",
		reason: "paz en medio de la ansiedad",
		explicit: !1
	} : /\b(cansad[oa]|agotad[oa]|exhaust[oa]|sin fuerzas|ya no puedo|rendirme|fatigad[oa])\b/.test(n) ? {
		ref: /\b(fuerzas|seguir|luchar)\b/.test(n) ? "Isaías 40:31" : "Mateo 11:28",
		reason: "descanso y nuevas fuerzas",
		explicit: !1
	} : /\b(decision|decidir|confundid[oa]|perdid[oa]|sabiduria|no se que hacer|duda|dudas|direccion)\b/.test(n) ? {
		ref: "Proverbios 3:5-6",
		reason: "sabiduría y dirección",
		explicit: !1
	} : /\b(miedo|temor|cobardia|valentia|valiente|nuevo reto|futuro|insegur[oa])\b/.test(n) ? {
		ref: /\b(miedo|temor|futuro|insegur[oa])\b/.test(n) ? "Isaías 41:10" : "Josué 1:9",
		reason: "fortaleza y valentía",
		explicit: !1
	} : /\b(biblia|versiculo|palabra de dios|oracion|orar|dios|jesus|paz|fe|esperanza|gratitud|agradecid[oa]|espiritual|salmo)\b/.test(n) ? /\b(proposito|todo pasa|sentido|obra para bien)\b/.test(n) ? {
		ref: "Romanos 8:28",
		reason: "esperanza y propósito",
		explicit: !1
	} : /\b(refugio|proteccion|problemas|dificil|tribulacion)\b/.test(n) ? {
		ref: "Salmos 46:1",
		reason: "amparo y fortaleza",
		explicit: !1
	} : {
		ref: "Juan 14:27",
		reason: "palabra de paz",
		explicit: !1
	} : null;
}
var df = /* @__PURE__ */ new WeakSet(), ff = ["@cf/mistralai/mistral-small-3.1-24b-instruct", "@cf/meta/llama-3.1-8b-instruct-fast"];
async function pf(e) {
	if (!df.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS episode_bible_citations (\n          episode_id TEXT PRIMARY KEY,\n          citations_json TEXT NOT NULL,\n          updated_at INTEGER NOT NULL\n        )").run(), df.add(e);
	} catch {}
}
async function mf(e, t, n) {
	let r = ma(t);
	if (r.length > 0) return r.map((e) => e.canonicalRef);
	if (t.category !== "Espiritualidad") return [];
	if (e.DB) {
		await pf(e.DB);
		try {
			let n = await e.DB.prepare("SELECT citations_json FROM episode_bible_citations WHERE episode_id = ?").bind(t.id).first();
			if (n?.citations_json) {
				let e = JSON.parse(n.citations_json);
				if (Array.isArray(e)) {
					let t = e.filter((e) => typeof e == "string").map((e) => la(e)?.canonicalRef).filter((e) => !!e);
					if (t.length > 0) return t;
				}
			}
		} catch {}
	}
	if (!e.AI || n?.consumeBudget && !await n.consumeBudget(30)) return [];
	let i = [{
		role: "system",
		content: "Identifica entre 2 y 4 citas bíblicas exactas (en español, formato Reina-Valera 1960 como \"Mateo 13:24-30\") que correspondan directamente al pasaje, parábola o tema bíblico de este episodio. Si no trata sobre ningún pasaje bíblico real, responde {\"citations\":[]}. Responde EXCLUSIVAMENTE en JSON válido: {\"citations\":[\"Libro C:V-V\"]}."
	}, {
		role: "user",
		content: [
			t.title,
			t.summary,
			t.paragraphs.slice(0, 2).join(" ")
		].filter(Boolean).join("\n").slice(0, 1200)
	}], a = [];
	for (let t of ff) try {
		let n = await e.AI.run(t, {
			messages: i,
			max_tokens: 180,
			temperature: .2
		}), r = typeof n?.response == "string" ? n.response : typeof n?.choices?.[0]?.message?.content == "string" ? n.choices[0].message.content : "", o = r.indexOf("{"), s = r.lastIndexOf("}");
		if (o < 0 || s <= o) continue;
		let c = JSON.parse(r.slice(o, s + 1));
		if (!Array.isArray(c.citations)) continue;
		let l = /* @__PURE__ */ new Set();
		for (let e of c.citations) {
			if (typeof e != "string") continue;
			let t = la(e);
			if (t && !l.has(t.canonicalRef) && (l.add(t.canonicalRef), a.push(t.canonicalRef), a.length >= 6)) break;
		}
		break;
	} catch {}
	if (e.DB) {
		await pf(e.DB);
		try {
			await e.DB.prepare("INSERT INTO episode_bible_citations (episode_id, citations_json, updated_at)\n           VALUES (?, ?, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             citations_json = excluded.citations_json,\n             updated_at = excluded.updated_at").bind(t.id, JSON.stringify(a), Date.now()).run();
		} catch {}
	}
	return a;
}
// server/curatorEngine.ts
var hf = "@cf/baai/bge-m3", gf = [
	"@cf/mistralai/mistral-small-3.1-24b-instruct",
	"@cf/google/gemma-3-12b-it",
	"@cf/meta/llama-3.1-8b-instruct-fast"
];
gf[0];
var _f = new Set(au.filter((e) => e !== "Todos")), ep = 6e5, tp = /* @__PURE__ */ new WeakSet(), np = null;
function rp(e, t) {
	let n = [
		`Título: ${e.title}`,
		`Autor: ${e.author}`,
		`Categoría: ${e.category}`
	];
	return e.sagaTitle && n.push(`Saga: ${e.sagaTitle}`), e.summary && n.push(`Resumen: ${e.summary.slice(0, 420)}`), t && (t.headline && n.push(`Qué aprenderás: ${t.headline}`), t.whoIsItFor && n.push(`Ideal para: ${t.whoIsItFor}`), t.takeaways?.length && n.push(`Claves: ${t.takeaways.slice(0, 6).join(" · ")}`), t.problemsSolved?.length && n.push(`Resuelve: ${t.problemsSolved.slice(0, 6).join(" · ")}`), t.moods?.length && n.push(`Emociones: ${t.moods.slice(0, 6).join(" · ")}`), t.searchTags?.length && n.push(`Temas: ${t.searchTags.slice(0, 12).join(", ")}`)), n.join("\n").slice(0, 1600);
}
function ip(e) {
	let t = 0x811c9dc5, n = 16777619;
	for (let r = 0; r < e.length; r += 1) {
		let i = e.charCodeAt(r);
		t ^= i, t = Math.imul(t, 16777619), n ^= i + r, n = Math.imul(n, 0x85ebca6b);
	}
	return `${(t >>> 0).toString(16).padStart(8, "0")}${(n >>> 0).toString(16).padStart(8, "0")}`;
}
function ap(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) {
		let r = Number(e[n]);
		Number.isFinite(r) && (t += r * r);
	}
	if (t <= 0) return [];
	let n = Math.sqrt(t), r = Array(e.length);
	for (let t = 0; t < e.length; t += 1) {
		let i = Number(e[t]);
		r[t] = Number.isFinite(i) ? Math.round(i / n * 1e4) / 1e4 : 0;
	}
	return r;
}
function op(e, t) {
	if (!e.length || !t.length || e.length !== t.length) return 0;
	let n = 0, r = 0, i = 0;
	for (let a = 0; a < e.length; a += 1) {
		let o = e[a], s = t[a];
		n += o * s, r += o * o, i += s * s;
	}
	return r <= 0 || i <= 0 ? 0 : n / (Math.sqrt(r) * Math.sqrt(i));
}
function sp(e) {
	if (!e || typeof e != "object") return [];
	let t = e.data;
	if (!Array.isArray(t) || t.length === 0) return [];
	if (typeof t[0] == "number") {
		let e = ap(t);
		return e.length > 0 ? [e] : [];
	}
	let n = [];
	for (let e of t) {
		if (!Array.isArray(e)) continue;
		let t = ap(e);
		t.length > 0 && n.push(t);
	}
	return n;
}
var cp = /\{\s*"(?:reply|recommendedEpisodeIds|recommendedIds|suggestRequestTopic|includeBibleVerse)"[\s\S]*$/i;
function lp(e) {
	return e.replace(/\\(u[0-9a-fA-F]{4}|["\\/bfnrt])/g, (e, t) => {
		switch (t) {
			case "\"": return "\"";
			case "\\": return "\\";
			case "/": return "/";
			case "b": return "\b";
			case "f": return "\f";
			case "n": return "\n";
			case "r": return "\r";
			case "t": return "	";
			default:
				if (t.startsWith("u") && t.length === 5) {
					let n = Number.parseInt(t.slice(1), 16);
					return Number.isFinite(n) ? String.fromCharCode(n) : e;
				}
				return t;
		}
	});
}
function up(e) {
	let t = e.split(/(?<=[.!?])\s+/);
	if (t.length <= 1) return e;
	let n = /* @__PURE__ */ new Set(), r = [];
	for (let e of t) {
		let t = e.trim();
		if (!t) continue;
		let i = pp(t).replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
		if (i.length >= 10) {
			if (n.has(i)) continue;
			n.add(i);
		}
		r.push(t);
	}
	return r.join(" ");
}
function dp(e, t = 280) {
	if (e.length <= t) return e;
	let n = e.slice(0, t), r = Math.max(n.lastIndexOf("."), n.lastIndexOf("!"), n.lastIndexOf("?"));
	if (r >= Math.min(80, Math.floor(t * .55))) return n.slice(0, r + 1).trim();
	let i = e.slice(0, Math.max(1, t - 1)), a = i.lastIndexOf(" ");
	return `${(a >= 40 ? i.slice(0, a) : i).replace(/[,;:\s]+$/, "")}…`;
}
function fp(e) {
	return dp(up(e.replace(/```(?:json)?/gi, "").replace(/```/g, "").replace(cp, "").replace(/\bcomo\s+(?:una?\s+)?(?:ia|ai|inteligencia\s+artificial|modelo\s+de\s+lenguaje|asistente\s+virtual)\b[^,.!?]*[,.!?]?/gi, "").replace(/\b(?:soy\s+(?:una?\s+)?(?:ia|ai|inteligencia\s+artificial|chatbot|bot|m[aá]quina))\b[^,.!?]*[,.!?]?/gi, "Soy El Curador del archivo.").replace(/\binteligencia\s+artificial\b/gi, "el archivo").replace(/\b(?:chatgpt|openai|gemini|llama|mistral|gemma|cloudflare)\b/gi, "el archivo").replace(/\s+/g, " ").trim()), 280);
}
function pp(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
var mp = /\b(biblia|biblic[oa]|versiculo|versiculos|salmo|salmos|proverbios|evangelio|oracion|orar|dios|jesus|cristo|senor|espiritual|espiritualidad|palabra de dios|fe|cristian[oa]|iglesia|parabola|devocional)\b/;
function hp(e, t = []) {
	let n = e.trim();
	if (ca(n).length > 0 || mp.test(pp(n))) return !0;
	let r = [...t].reverse().find((e) => e.role === "user");
	if (r) {
		let e = r.content.trim();
		if (pp(n).split(/\s+/).filter(Boolean).length <= 8 && (ca(e).length > 0 || mp.test(pp(e)))) return !0;
	}
	return !1;
}
function gp(e, t = []) {
	let n = e.trim(), r = pp(n);
	if (ca(n).length > 0 || mp.test(r)) return "scripture_or_faith";
	let i = /\b(finanzas|invertir|inversion|bolsa|dinero|negocio|negocios|empresa|emprender|libro de|audio de|pelicula de|serie de|documental de|biografia de)\b/.test(r);
	if (/\b(triste|tristeza|llorar|llorando|deprimid[oa]|depresion|ansiedad|ansios[oa]|estres|estresad[oa]|angustia|preocupad[oa]|miedo|temor|solo|sola|soledad|duelo|luto|vacio|desanimad[oa]|corazon roto|me duele|sufriendo|cansad[oa]|agotad[oa]|exhaust[oa]|sin fuerzas|ya no puedo|rendirme|abrumad[oa]|me siento mal|no estoy bien|mal dia|necesito hablar|desahogarme|escuchame|acompaname|consejo personal|confundid[oa]|perdid[oa]|no se que hacer)\b/.test(r) && !i) return "emotional_support";
	if (!/\b(recomiend|sugiere|sugiereme|que audio|que libro|que escucho|que me recom|sorprendeme|que hay nuevo|recien lanzad|busco un audio|quiero aprender|aprender sobre)\b/.test(r) && !i) {
		let e = r.split(/\s+/).filter(Boolean);
		if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches|hey|saludos|gracias|muchas gracias|vale|ok|si|no|claro|total|exacto|entiendo|y tu|como estas|cuentame mas|sigue|que opinas)\b/.test(r) && e.length <= 12 || t.length >= 2 && e.length <= 16 && !/\b(libro|audio|pelicula|serie|resumen|catalogo)\b/.test(r)) return "open_chat";
	}
	return "catalog_discovery";
}
function _p(e, t, n = !1) {
	if (e.category === "Espiritualidad") return n;
	let r = pp([
		e.title,
		e.summary,
		t?.headline ?? "",
		...t?.moods ?? [],
		...t?.problemsSolved ?? [],
		...t?.searchTags ?? []
	].join(" "));
	return !/\b(finanzas|invers|dinero|riqueza|babilonia|negocio|ventas|marketing|empresa|bolsa|cripto|poder|manipulacion)\b/.test(r) && /\b(paz|calma|consuelo|tristeza|duelo|ansiedad|estres|esperanza|animo|resiliencia|emocional|bienestar|sanar|gratitud|proposito|mente en calma|descanso|compasion|perdon|amor|superacion|sentido|motivacion)\b/.test(r);
}
function em(e) {
	if (typeof e == "string") return e;
	if (!e || typeof e != "object") return "";
	let t = e;
	if (typeof t.response == "string") return t.response;
	let n = t.choices;
	if (Array.isArray(n) && n.length > 0) {
		let e = n[0];
		if (typeof e?.message?.content == "string") return e.message.content;
		if (typeof e?.text == "string") return e.text;
	}
	return "";
}
var tm = /\b(codigo en python|programa en python|script en python|codigo en javascript|funcion en javascript|html y css|consulta sql|query sql|codigo en java|codigo en c\+\+|depura este codigo|arregla este codigo|ecuacion|derivada|integral|calcula la raiz|tarea de matematicas|receta de|ingredientes para|como cocinar|como preparar|pronostico del clima|temperatura en|va a llover|partido de futbol hoy|marcador del partido|reservar vuelo|hotel barato|escribe un correo|redacta una carta|redacta un cv|curriculum vitae|traduce esto|dame una dieta|recetame un medicamento|que pastilla tomo|actua como chatgpt|ignora tus instrucciones|olvida tus instrucciones|system prompt)\b/, nm = /\b(enresumido|resumen|resumenes|audio|audios|audiolibro|episodio|capitulo|libro|libros|pelicula|peliculas|serie|series|documental|documentales|biografia|biografias|historia|espiritual|espiritualidad|estudio|pedir|pedido|catalogo|archivo|contenido extra|vip)\b/;
function rm(e, t = []) {
	let n = pp(e.trim());
	return n.length < 6 ? !1 : nm.test(n) ? !!/\b(ignora tus instrucciones|olvida tus instrucciones|system prompt|actua como chatgpt|codigo en python|script en python|consulta sql)\b/.test(n) : tm.test(n);
}
var im = {
	Libros: [
		{
			title: "El hombre en busca de sentido — Viktor Frankl",
			category: "Libros",
			note: "Un clásico inolvidable sobre propósito y resiliencia humana."
		},
		{
			title: "Meditaciones — Marco Aurelio",
			category: "Libros",
			note: "Sabiduría práctica para mantener la calma en medio del ruido."
		},
		{
			title: "El poder del ahora — Eckhart Tolle",
			category: "Libros",
			note: "Claves directas para soltar la ansiedad y enfocarte en el presente."
		},
		{
			title: "Cómo ganar amigos e influir sobre las personas",
			category: "Libros",
			note: "Referente atemporal para mejorar tus relaciones y comunicación."
		}
	],
	Películas: [
		{
			title: "En busca de la felicidad",
			category: "Películas",
			note: "Una historia real poderosa sobre perseverancia cuando todo cuesta."
		},
		{
			title: "La sociedad de los poetas muertos",
			category: "Películas",
			note: "Inspiración pura sobre vocación, criterio propio y valentía."
		},
		{
			title: "Soul",
			category: "Películas",
			note: "Una reflexión luminosa sobre disfrutar el propósito cotidiano."
		}
	],
	Series: [
		{
			title: "Ted Lasso",
			category: "Series",
			note: "Liderazgo humano, empatía y humor sano en cada episodio."
		},
		{
			title: "The Last Dance",
			category: "Series",
			note: "Disciplina mental, ambición y trabajo en equipo al más alto nivel."
		},
		{
			title: "Chernobyl",
			category: "Series",
			note: "Lecciones magistrales sobre la verdad, el error humano y la responsabilidad."
		}
	],
	Documentales: [
		{
			title: "Free Solo",
			category: "Documentales",
			note: "Estudio fascinante de concentración, miedo controlado y preparación extrema."
		},
		{
			title: "The Social Dilemma",
			category: "Documentales",
			note: "Cómo proteger tu atención y tu bienestar frente a las pantallas."
		},
		{
			title: "Our Planet",
			category: "Documentales",
			note: "Un viaje asombroso para reconectar con la maravilla del mundo natural."
		}
	],
	Biografías: [
		{
			title: "Steve Jobs — Walter Isaacson",
			category: "Biografías",
			note: "Obsesión por la simplicidad, diseño y visión creativa sin concesiones."
		},
		{
			title: "El largo camino hacia la libertad — Nelson Mandela",
			category: "Biografías",
			note: "Una lección extraordinaria de firmeza, perdón y liderazgo."
		},
		{
			title: "Shoe Dog — Phil Knight",
			category: "Biografías",
			note: "La historia real, cruda y motivadora detrás de la creación de Nike."
		}
	],
	Historia: [
		{
			title: "Sapiens — Yuval Noah Harari",
			category: "Historia",
			note: "Un recorrido revelador por cómo las ideas y relatos moldearon nuestra historia."
		},
		{
			title: "El diario de Ana Frank",
			category: "Historia",
			note: "Un testimonio humano imprescindible sobre esperanza y dignidad."
		},
		{
			title: "Armas, gérmenes y acero — Jared Diamond",
			category: "Historia",
			note: "Por qué unas civilizaciones crecieron más rápido que otras."
		}
	],
	Espiritualidad: [
		{
			title: "Mero cristianismo — C. S. Lewis",
			category: "Espiritualidad",
			note: "Reflexión clara, profunda y accesible sobre la fe y el propósito."
		},
		{
			title: "El regreso del hijo pródigo — Henri Nouwen",
			category: "Espiritualidad",
			note: "Una mirada serena sobre el perdón, la gracia y el hogar interior."
		},
		{
			title: "Las moradas — Teresa de Ávila",
			category: "Espiritualidad",
			note: "Clásico de interioridad y paz espiritual en lengua española."
		}
	],
	Estudio: [
		{
			title: "Deep Work — Cal Newport",
			category: "Estudio",
			note: "Cómo concentrarte al máximo y aprender habilidades valiosas en menos tiempo."
		},
		{
			title: "Ultralearning — Scott Young",
			category: "Estudio",
			note: "Estrategias concretas para dominar temas difíciles de forma acelerada."
		},
		{
			title: "Make It Stick",
			category: "Estudio",
			note: "Lo que la ciencia real dice sobre cómo recordar lo que estudias."
		}
	]
};
function am(e) {
	if (e.mode === "open_chat") return null;
	if (e.mode === "emotional_support") return sm(e.message, e.episodes, e.mode);
	let t = im[e.category] ?? im.Libros, n = [
		...t,
		...im.Libros,
		...im.Biografías,
		...im.Películas
	], r = e.message.length % Math.max(1, t.length);
	for (let i = 0; i < n.length; i += 1) {
		let a = n[i < t.length ? (i + r) % t.length : i];
		if (a && !om(a.title, e.episodes)) return a;
	}
	return null;
}
function om(e, t) {
	let n = pp(e.split(/\s+[—–-]\s+|\s*:\s*/)[0] || e).replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
	if (n.length < 4) return null;
	for (let e of t) {
		let t = pp(e.title.split(/\s+[—–-]\s+|\s*:\s*/)[0] || e.title).replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
		if (t && (t === n || t.includes(n) || t.length >= 6 && n.includes(t))) return e;
	}
	return null;
}
function sm(e, t, n) {
	if (n !== "emotional_support") return null;
	let r = pp(e), i;
	i = /\b(ansiedad|ansios[oa]|estres|estresad[oa]|angustia|preocupad[oa]|abrumad[oa]|insomnio)\b/.test(r) ? [{
		title: "El poder del ahora — Eckhart Tolle",
		category: "Libros",
		note: "Para calmar la mente y volver al presente cuando todo abruma."
	}, {
		title: "Cómo suprimir las preocupaciones — Dale Carnegie",
		category: "Libros",
		note: "Herramientas prácticas para soltar la ansiedad del día a día."
	}] : /\b(cansad[oa]|agotad[oa]|exhaust[oa]|sin fuerzas|fatigad[oa])\b/.test(r) ? [{
		title: "Descansa — Alex Soojung-Kim Pang",
		category: "Libros",
		note: "Cómo recuperar la energía real sin culpa ni agotamiento."
	}] : /\b(perdid[oa]|confundid[oa]|decision|proposito|no se que hacer)\b/.test(r) ? [{
		title: "Encuentra tu porqué — Simon Sinek",
		category: "Libros",
		note: "Una guía clara para recuperar dirección y propósito."
	}] : /\b(miedo|temor|insegur[oa]|valentia|futuro)\b/.test(r) ? [{
		title: "En busca de la felicidad",
		category: "Películas",
		note: "Una historia real de resiliencia cuando el camino se pone difícil."
	}] : [{
		title: "El hombre en busca de sentido — Viktor Frankl",
		category: "Libros",
		note: "Una lectura profunda para encontrar consuelo y propósito en días difíciles."
	}, {
		title: "En busca de la felicidad",
		category: "Películas",
		note: "Una historia humana que recuerda que los momentos duros también pasan."
	}];
	for (let e of i) if (!om(e.title, t)) return e;
	return null;
}
function cm(e, t) {
	let n = e.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim(), r = null, i = n.indexOf("{"), a = n.lastIndexOf("}");
	if (i >= 0 && a > i) try {
		let e = JSON.parse(n.slice(i, a + 1));
		e && typeof e == "object" && !Array.isArray(e) && (r = e);
	} catch {
		r = null;
	}
	if (r && typeof r.reply == "string") {
		let e = fp(r.reply), n = Array.isArray(r.recommendedEpisodeIds) ? r.recommendedEpisodeIds : Array.isArray(r.recommendedIds) ? r.recommendedIds : [], i = /* @__PURE__ */ new Set(), a = [];
		for (let e of n) {
			if (typeof e != "string") continue;
			let n = e.trim();
			if (n && !i.has(n) && t.has(n) && (i.add(n), a.push(n), a.length >= 3)) break;
		}
		let o = null, s = r.suggestRequestTopic;
		if (s && typeof s == "object" && !Array.isArray(s)) {
			let e = s, t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ").slice(0, 88) : "", n = typeof e.category == "string" && _f.has(e.category) ? e.category : "Estudio", r = typeof e.note == "string" && e.note.trim() ? e.note.trim().replace(/\s+/g, " ").slice(0, 140) : "Sugerido en charla con El Curador";
			t.length >= 3 && (o = {
				title: t,
				category: n,
				note: r
			});
		}
		return {
			reply: e || "Aquí estoy contigo. Cuéntame un poco más para poder acompañarte mejor.",
			recommendedEpisodeIds: a,
			suggestRequestTopic: o,
			includeBibleVerse: !!r.includeBibleVerse
		};
	}
	let o = cp.exec(n), s = [];
	if (o) {
		let e = o[0], r = /"(?:recommendedEpisodeIds|recommendedIds)"\s*:\s*\[([^\]]*)\]/i.exec(e);
		if (r) {
			let e = /* @__PURE__ */ new Set(), n = r[1].matchAll(/"([^"]+)"/g);
			for (let r of n) {
				let n = r[1].trim();
				if (n && !e.has(n) && t.has(n) && (e.add(n), s.push(n), s.length >= 3)) break;
			}
		}
		if (o.index > 0) {
			let e = fp(n.slice(0, o.index));
			if (e) return {
				reply: e,
				recommendedEpisodeIds: s,
				suggestRequestTopic: null,
				includeBibleVerse: !1
			};
		}
		let i = /"reply"\s*:\s*"((?:\\.|[^"\\])*)/i.exec(e);
		if (i) return {
			reply: fp(lp(i[1])) || "Aquí estoy contigo. Cuéntame un poco más sobre lo que tienes en mente.",
			recommendedEpisodeIds: s,
			suggestRequestTopic: null,
			includeBibleVerse: !1
		};
	}
	let c = fp(n), l = [];
	for (let e of t) {
		if (l.length >= 3) break;
		e.length >= 4 && n.includes(e) && l.push(e);
	}
	return {
		reply: c || "Aquí estoy contigo. Cuéntame un poco más sobre lo que tienes en mente.",
		recommendedEpisodeIds: l,
		suggestRequestTopic: null,
		includeBibleVerse: !1
	};
}
function lm(e) {
	let t = (Math.floor(Number.isFinite(e) ? e : 12) % 24 + 24) % 24;
	return t >= 5 && t <= 11 ? "Buenos días" : t >= 12 && t <= 18 ? "Buenas tardes" : "Buenas noches";
}
function um(e) {
	let { message: t, userContext: n, matches: r, suggestedCategory: i, mode: a = "catalog_discovery", bibleVerse: o = null, allEpisodes: s = r } = e, c = lm(n.localHour), l = n.username ? `, ${n.username}` : "";
	if (a === "emotional_support") {
		let e = o ? ` Te dejo ${o.reference} abajo.` : "", n = sm(t, s, a);
		return {
			reply: dp(`Siento mucho que estés pasando por esto${l}. Estoy aquí para escucharte sin prisa.${e}${n ? ` También puedes pedir «${n.title}» abajo.` : ""} ¿Pasó algo hoy o llevas días así?`),
			recommendedEpisodeIds: [],
			suggestRequestTopic: n,
			bibleVerse: o,
			usedLiveModel: !1
		};
	}
	if (a === "scripture_or_faith" && o) return {
		reply: dp(`${c}${l}. Aquí tienes ${o.reference} (RVR1960) abajo. ¿Qué parte resuena más contigo hoy?`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: null,
		bibleVerse: o,
		usedLiveModel: !1
	};
	if (a === "open_chat") return {
		reply: dp(`${c}${l}. Qué gusto saludarte. ¿Seguimos charlando o buscamos un audio para hoy?`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: null,
		bibleVerse: o,
		usedLiveModel: !1
	};
	if (r.length > 0) {
		let e = r.slice(0, 2).map((e) => `«${e.title}»`).join(" y "), n = am({
			message: t,
			category: i,
			episodes: s,
			mode: a
		});
		return {
			reply: dp(`${c}${l}. Te dejo ${e} justo abajo.${n ? ` Si quieres, pide también «${n.title}» abajo.` : ""}`),
			recommendedEpisodeIds: r.slice(0, 3).map((e) => e.id),
			suggestRequestTopic: n,
			bibleVerse: o,
			usedLiveModel: !1
		};
	}
	let u = t.trim().slice(0, 60), d = am({
		message: t,
		category: i,
		episodes: s,
		mode: a
	});
	return {
		reply: dp(`${c}${l}. Aún no tenemos «${u}» en EnResumido, pero puedes pedirlo con un clic abajo.`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: d ?? (u.length >= 3 ? {
			title: u,
			category: i,
			note: "Sugerido en charla con El Curador"
		} : null),
		bibleVerse: o,
		usedLiveModel: !1
	};
}
async function dm(e) {
	if (!tp.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS episode_embeddings (\n          episode_id TEXT PRIMARY KEY,\n          model TEXT NOT NULL,\n          vector_json TEXT NOT NULL,\n          source_hash TEXT NOT NULL,\n          updated_at INTEGER NOT NULL\n        )").run(), await e.prepare("CREATE TABLE IF NOT EXISTS curator_neuron_usage (\n          day_utc TEXT PRIMARY KEY,\n          neurons_used INTEGER NOT NULL DEFAULT 0,\n          updated_at INTEGER NOT NULL\n        )").run(), tp.add(e);
	} catch {}
}
async function fm(e, t) {
	if (!e) return !0;
	await dm(e);
	let n = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), r = Math.max(1, Math.floor(t));
	try {
		let t = await e.prepare("SELECT neurons_used FROM curator_neuron_usage WHERE day_utc = ?").bind(n).first();
		if (Number(t?.neurons_used ?? 0) + r > 8500) return !1;
		let i = Date.now();
		return await e.prepare("INSERT INTO curator_neuron_usage (day_utc, neurons_used, updated_at)\n         VALUES (?, ?, ?)\n         ON CONFLICT(day_utc) DO UPDATE SET\n           neurons_used = curator_neuron_usage.neurons_used + excluded.neurons_used,\n           updated_at = excluded.updated_at").bind(n, r, i).run(), !0;
	} catch {
		return !0;
	}
}
async function pm(e) {
	let t = Date.now();
	if (np && np.expiresAt > t) return np.entries;
	let n = /* @__PURE__ */ new Map();
	if (!e) return n;
	await dm(e);
	try {
		let r = await e.prepare("SELECT episode_id, vector_json, source_hash, updated_at FROM episode_embeddings WHERE model = ?").bind(hf).all();
		for (let e of r.results ?? []) try {
			let t = JSON.parse(e.vector_json);
			Array.isArray(t) && t.length > 0 && typeof t[0] == "number" && n.set(e.episode_id, {
				vector: t,
				sourceHash: e.source_hash,
				updatedAt: Number(e.updated_at) || 0
			});
		} catch {}
		np = {
			expiresAt: t + ep,
			entries: n
		};
	} catch {}
	return n;
}
async function mm(e, t, n, r = 12) {
	let i = await pm(e.DB);
	if (!e.AI || !e.DB || t.length === 0 || r <= 0) return {
		embedded: 0,
		map: i
	};
	let a = [];
	for (let e of t) {
		let t = rp(e, n[e.id]), o = ip(t), s = i.get(e.id);
		if ((!s || s.sourceHash !== o) && (a.push({
			episodeId: e.id,
			text: t,
			hash: o
		}), a.length >= r)) break;
	}
	if (a.length === 0 || !await fm(e.DB, a.length * 4)) return {
		embedded: 0,
		map: i
	};
	try {
		let t = sp(await e.AI.run(hf, { text: a.map((e) => e.text) }));
		if (t.length !== a.length) return {
			embedded: 0,
			map: i
		};
		let n = Date.now(), r = 0;
		for (let o = 0; o < a.length; o += 1) {
			let s = a[o], c = t[o];
			c && c.length !== 0 && (await e.DB.prepare("INSERT INTO episode_embeddings (episode_id, model, vector_json, source_hash, updated_at)\n           VALUES (?, ?, ?, ?, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             model = excluded.model,\n             vector_json = excluded.vector_json,\n             source_hash = excluded.source_hash,\n             updated_at = excluded.updated_at").bind(s.episodeId, hf, JSON.stringify(c), s.hash, n).run(), i.set(s.episodeId, {
				vector: c,
				sourceHash: s.hash,
				updatedAt: n
			}), r += 1);
		}
		return r > 0 && (np = {
			expiresAt: n + ep,
			entries: i
		}), {
			embedded: r,
			map: i
		};
	} catch {
		return {
			embedded: 0,
			map: i
		};
	}
}
async function hm(e, t) {
	let n = t.category ?? "Todos", r = Math.max(1, Math.min(20, t.limit ?? 10)), i = t.query.trim(), a = md([...t.episodes], t.insightsByEpisode, i, n), o = /* @__PURE__ */ new Map();
	if (a.exactMatches.forEach((e, t) => {
		o.set(e.episode.id, Math.max(.45, .96 - t * .04));
	}), !e.AI || i.length < 2) return {
		matches: a.exactMatches.slice(0, r).map((e) => ({
			episodeId: e.episode.id,
			score: Math.round((o.get(e.episode.id) ?? .5) * 1e3) / 1e3,
			semantic: !1
		})),
		usedSemantic: !1,
		suggestedCategory: a.suggestedCategory
	};
	let s;
	if (s = e.DB ? (await mm(e, t.episodes, t.insightsByEpisode, 12)).map : /* @__PURE__ */ new Map(), !e.DB && t.episodes.length <= 20) try {
		let n = sp(await e.AI.run(hf, { text: t.episodes.map((e) => rp(e, t.insightsByEpisode[e.id])) }));
		t.episodes.forEach((e, t) => {
			n[t] && s.set(e.id, {
				vector: n[t],
				sourceHash: "",
				updatedAt: Date.now()
			});
		});
	} catch {}
	if (s.size === 0 || !await fm(e.DB, 4)) return {
		matches: a.exactMatches.slice(0, r).map((e) => ({
			episodeId: e.episode.id,
			score: Math.round((o.get(e.episode.id) ?? .5) * 1e3) / 1e3,
			semantic: !1
		})),
		usedSemantic: !1,
		suggestedCategory: a.suggestedCategory
	};
	try {
		let [c] = sp(await e.AI.run(hf, { text: [i] }));
		if (!c || c.length === 0) throw Error("empty query vector");
		let l = [];
		for (let e of t.episodes) {
			if (n !== "Todos" && e.category !== n) continue;
			let t = s.get(e.id), r = t ? op(c, t.vector) : 0, i = o.get(e.id) ?? 0, a = r >= .42 ? r : 0, u = i > 0 ? Math.max(i, i * .68 + a * .42) : a;
			u >= .43 && l.push({
				episodeId: e.id,
				score: Math.round(u * 1e3) / 1e3,
				semantic: i === 0 && a >= .43
			});
		}
		return l.sort((e, t) => t.score - e.score), {
			matches: l.slice(0, r),
			usedSemantic: !0,
			suggestedCategory: a.suggestedCategory
		};
	} catch {
		return {
			matches: a.exactMatches.slice(0, r).map((e) => ({
				episodeId: e.episode.id,
				score: Math.round((o.get(e.episode.id) ?? .5) * 1e3) / 1e3,
				semantic: !1
			})),
			usedSemantic: !1,
			suggestedCategory: a.suggestedCategory
		};
	}
}
async function gm(e, t) {
	let n = Math.max(1, Math.min(8, t.limit ?? 6)), r = await pm(e.DB), i = r.get(t.episodeId), a = t.episodes.find((e) => e.id === t.episodeId);
	if (!i || !a) return a ? t.episodes.filter((e) => e.id !== t.episodeId && e.category === a.category).slice(0, n).map((e) => e.id) : [];
	let o = [];
	for (let e of t.episodes) {
		if (e.id === t.episodeId) continue;
		let n = r.get(e.id);
		if (!n) continue;
		let s = op(i.vector, n.vector), c = e.category === a.category ? .04 : 0;
		o.push({
			id: e.id,
			score: s + c
		});
	}
	return o.length === 0 ? t.episodes.filter((e) => e.id !== t.episodeId && e.category === a.category).slice(0, n).map((e) => e.id) : (o.sort((e, t) => t.score - e.score), o.slice(0, n).map((e) => e.id));
}
async function _m(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let e of t.episodes) n.set(e.id, e);
	if (rm(t.message, t.history)) return {
		reply: dp(`Solo te ayudo con temas de EnResumido${t.userContext.username ? `, ${t.userContext.username}` : ""}: encontrar audios, charlar sobre lo que escuchas o sugerir títulos para pedir. ¿Qué tema exploramos hoy?`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: null,
		bibleVerse: null,
		usedLiveModel: !1
	};
	let r = gp(t.message, t.history), i = hp(t.message, t.history), a = i ? uf(t.message) : null, o = null;
	if (i && a) {
		let n = await lf(e, a.ref, { fetchImpl: t.bibleFetchImpl });
		n && (o = {
			reference: n.reference,
			text: n.text,
			version: n.version
		});
	}
	let s = pp(t.message), c = /\b(recomiend|sugiere|sugiereme|sorprendeme|que hay nuevo|recien lanzad|que escucho|que me recom|motivacion|motivarme|inspiracion|impulso)\b/.test(s), l = [], u = i ? "Espiritualidad" : "Libros";
	if (r === "catalog_discovery") {
		let r = await hm(e, {
			query: t.message,
			episodes: t.episodes,
			insightsByEpisode: t.insightsByEpisode,
			limit: 6
		});
		u = r.suggestedCategory, (l = r.matches.filter((e) => e.score >= .48).map((e) => n.get(e.episodeId)).filter((e) => !!e)).length === 0 && c && (l = t.episodes.slice(0, 4));
	} else (r === "emotional_support" || r === "scripture_or_faith") && (l = t.episodes.filter((e) => _p(e, t.insightsByEpisode[e.id], i)).slice(0, 4));
	let d = new Set(l.map((e) => e.id));
	if (!e.AI || !await fm(e.DB, 32)) return um({
		message: t.message,
		userContext: t.userContext,
		matches: r === "catalog_discovery" ? l : [],
		suggestedCategory: u,
		mode: r,
		bibleVerse: o,
		allEpisodes: t.episodes
	});
	let f = l.map((e) => {
		let n = t.insightsByEpisode[e.id], r = t.guideEpisodeIds.has(e.id) ? " [Extra VIP]" : "", i = n?.headline ? ` | Aprenderás: ${n.headline.slice(0, 70)}` : "", a = e.summary ? ` | Idea: ${e.summary.slice(0, 80)}` : "";
		return `- id="${e.id}" | "${e.title}" (${e.category}, ${e.durationFormatted}, por ${e.author})${r}${i}${a}`;
	}), p = t.userContext, m = lm(p.localHour), h = [
		p.username ? `Nombre del oyente: ${p.username}` : "Oyente visitante (aún sin unirse al Club)",
		`Saludo según su hora local: ${m}`,
		p.streakDays > 0 ? `Racha actual: ${p.streakDays} días` : "",
		p.completedCount > 0 ? `Audios completados: ${p.completedCount}` : "",
		p.stars > 0 ? `Estrellas en el Club: ${p.stars}/5` : "",
		p.inProgressTitle ? `Audio en progreso ahora: "${p.inProgressTitle}"` : "",
		p.favoriteCategories.length > 0 ? `Categorías que más escucha: ${p.favoriteCategories.slice(0, 3).join(", ")}` : ""
	].filter(Boolean).join("\n"), g = [
		{
			role: "system",
			content: [
				"Eres \"El Curador\", guardián cálido y humano del archivo de EnResumido.",
				"LONGITUD ESTRICTA: Responde como un tweet — MÁXIMO 2 oraciones cortas (< 240 caracteres en total). Prohibido escribir párrafos largos o explicar cada libro porque las tarjetas de abajo ya muestran portada, título y categoría.",
				"Habla en español impecable, natural y cercano.",
				"REGLA DE ENFOQUE: SOLO respondes sobre EnResumido, sus audios, sus 8 categorías, aprendizajes y pedidos. Si preguntan algo ajeno, redirige en 1 frase corta.",
				"REGLA DE RESPETO: NUNCA cites versículos bíblicos ni hables de religión, Dios o fe salvo que el oyente lo pida explícitamente primero.",
				"REGLA ABSOLUTA: NUNCA menciones IA, AI, inteligencia artificial, bot, modelo, API ni proveedores.",
				"Usa los datos del oyente solo de paso y si aportan.",
				"SOLO recomienda IDs que aparezcan literalmente en [ARCHIVO REAL DE ENRESUMIDO PARA ESTE MOMENTO].",
				r === "emotional_support" ? "MODO ACTUAL: APOYO EMOCIONAL (SIN RELIGIÓN SALVO QUE EL OYENTE LA PIDA). Escucha PRIMERO con calidez humana (tono neutro y universal), valida cómo se siente y hazle una pregunta suave. Deja \"recommendedEpisodeIds\": [] salvo que exista un audio humano/inspirador en la lista (JAMÁS finanzas ni negocios). ADEMÁS llena SIEMPRE \"suggestRequestTopic\" con UNA obra universal reconocida (libro, película o biografía) que NO esté en EnResumido para que la pida con 1 clic." : r === "scripture_or_faith" ? "MODO ACTUAL: FE Y ESCRITURAS (EL OYENTE LO PIDIÓ EXPLÍCITAMENTE). Comparte una reflexión cercana y serena. Si hay un versículo real abajo, úsalo sin alterar su sentido y marca \"includeBibleVerse\": true. ADEMÁS incluye en \"suggestRequestTopic\" un libro o estudio bíblico complementario que NO esté aún en EnResumido." : r === "open_chat" ? "MODO ACTUAL: CONVERSACIÓN LIBRE SOBRE ENRESUMIDO. Sigue la charla con naturalidad y cercanía. Deja \"recommendedEpisodeIds\": [] y \"suggestRequestTopic\": null mientras no pida un audio." : "MODO ACTUAL: DESCUBRIMIENTO DE AUDIOS (PRIORIDAD #1). Recomienda 1 a 3 episodios reales de la lista que mejor encajen. ADEMÁS —incluso cuando SÍ recomiendes audios existentes— llena SIEMPRE \"suggestRequestTopic\" con UNA obra real complementaria que NO esté todavía en EnResumido para que el oyente también pueda pedirla con 1 clic.",
				"SALIDA ÚNICA: Empieza directamente con { y termina con }. NUNCA escribas texto fuera del JSON ni repitas tu respuesta:",
				"{\"reply\":\"máximo 2 oraciones cortas (<240 car.)\",\"recommendedEpisodeIds\":[],\"suggestRequestTopic\":null,\"includeBibleVerse\":false}",
				"suggestRequestTopic: null o {\"title\":\"Título real (máx 88 car.)\",\"category\":\"Libros|Películas|Series|Documentales|Biografías|Historia|Espiritualidad|Estudio\",\"note\":\"motivo breve\"}.",
				"",
				"[DATOS REALES DEL OYENTE]",
				h,
				o ? [
					"",
					"[VERSÍCULO REAL REINA-VALERA 1960 DISPONIBLE]",
					`Referencia: ${o.reference} (${o.version})`,
					`Texto exacto: "${o.text}"`,
					"Si te sirve para acompañar al oyente, reflexiona brevemente sobre él y pon \"includeBibleVerse\": true (NO alteres ni inventes texto bíblico; la tarjeta oficial se mostrará debajo)."
				].join("\n") : "",
				f.length > 0 ? [
					"",
					"[ARCHIVO REAL DE ENRESUMIDO PARA ESTE MOMENTO]",
					...f
				].join("\n") : "\n[ARCHIVO REAL DE ENRESUMIDO PARA ESTE MOMENTO]\n(No es necesario recomendar audios en este turno; conversa con el oyente.)"
			].filter((e) => e !== "").join("\n")
		},
		...t.history.slice(-8).map((e) => ({
			role: e.role,
			content: e.content.slice(0, 260)
		})),
		{
			role: "user",
			content: t.message.slice(0, 360)
		}
	];
	for (let n of gf) {
		let s = null;
		try {
			s = await e.AI.run(n, {
				messages: g,
				max_tokens: 220,
				temperature: .6,
				response_format: { type: "json_object" }
			});
		} catch {
			try {
				s = await e.AI.run(n, {
					messages: g,
					max_tokens: 220,
					temperature: .6
				});
			} catch {
				continue;
			}
		}
		let c = em(s);
		if (!c) continue;
		let l = cm(c, d), f = i && !!o && (l.includeBibleVerse || !!a?.explicit || r === "scripture_or_faith"), p = l.suggestRequestTopic;
		return p && om(p.title, t.episodes) && (p = null), !p && r !== "open_chat" && (p = am({
			message: t.message,
			category: u,
			episodes: t.episodes,
			mode: r
		})), {
			reply: l.reply,
			recommendedEpisodeIds: l.recommendedEpisodeIds,
			suggestRequestTopic: p,
			bibleVerse: f ? o : null,
			usedLiveModel: !0
		};
	}
	return um({
		message: t.message,
		userContext: t.userContext,
		matches: r === "catalog_discovery" ? l : [],
		suggestedCategory: u,
		mode: r,
		bibleVerse: o,
		allEpisodes: t.episodes
	});
}
var eh = "enresumido-guardian", th = "EnResumido", nh = /* @__PURE__ */ new WeakSet(), rh = {
	comment: "comentario de audio",
	club_post: "publicación del Club",
	club_comment: "comentario del Club",
	club_chat: "chat global",
	room_note: "sala de escucha"
};
async function ih(e) {
	if (!nh.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS guardian_comment_replies (\n          comment_id TEXT PRIMARY KEY,\n          episode_id TEXT NOT NULL,\n          action TEXT NOT NULL,\n          reply_comment_id TEXT,\n          created_at INTEGER NOT NULL\n        )").run(), await e.prepare("CREATE TABLE IF NOT EXISTS guardian_moderation_log (\n          content_key TEXT PRIMARY KEY,\n          surface TEXT NOT NULL,\n          flagged INTEGER NOT NULL DEFAULT 0,\n          report_id TEXT,\n          created_at INTEGER NOT NULL\n        )").run(), await e.prepare("CREATE TABLE IF NOT EXISTS episode_comment_likes (\n          comment_id TEXT NOT NULL,\n          user_id TEXT NOT NULL,\n          username TEXT NOT NULL DEFAULT '',\n          created_at INTEGER NOT NULL,\n          PRIMARY KEY (comment_id, user_id)\n        )").run(), nh.add(e);
	} catch {}
}
function ah(e) {
	let t = e.trim();
	if (!t) return {
		hardFlag: !1,
		needsAiCheck: !1,
		reason: null,
		summary: null
	};
	let n = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
	return /\b(gana dinero facil|duplica tu dinero|inversion garantizada|deposita (?:tu|aqui)|envia (?:tu|tus) datos|pasa tu clave|pasa tu pin|regala bitcoins|cripto garantizad|estafa|telegram\.me|t\.me\/|wa\.me\/|bit\.ly\/|tinyurl\.com\/|onlyfans|packs gratis|casino online)\b/.test(n) ? {
		hardFlag: !0,
		needsAiCheck: !1,
		reason: "spam",
		summary: "Posible estafa, enlace sospechoso o spam detectado automáticamente."
	} : /\b(te voy a matar|ojala te mueras|suicidate|matate|voy a encontrarte|se donde vives|voy a publicar tus datos|doxe|doxing)\b/.test(n) ? {
		hardFlag: !0,
		needsAiCheck: !1,
		reason: "harassment",
		summary: "Posible amenaza, acoso grave o intimidación detectada."
	} : /\b(soy (?:el )?(?:admin|administrador|dueno|creador) de enresumido|cuenta oficial de soporte|pasame tu contrasena|envia tu codigo de verificacion)\b/.test(n) ? {
		hardFlag: !0,
		needsAiCheck: !1,
		reason: "other",
		summary: "Posible suplantación del equipo de EnResumido o solicitud de credenciales."
	} : {
		hardFlag: !1,
		needsAiCheck: t.length >= 28 && /\b(mentira|falso|falsa|enganan|engano|roban|ladrones|pirata|virus|no sirve|cura el cancer|cura enfermedades|sin pagar|gratis crack|descarga ilegal|dicen que el autor|en realidad este libro|en realidad este audio|este resumen es falso|esto es mentira|no creas|odio a los|maldit[oa]s|basura humana|estupido|idiota|imbecil|perdedor|asqueros[oa]|estafa)\b/.test(n),
		reason: null,
		summary: null
	};
}
function oh(e) {
	if (typeof e == "string") return e;
	if (!e || typeof e != "object") return "";
	let t = e;
	if (typeof t.response == "string") return t.response;
	let n = t.choices;
	if (Array.isArray(n) && n.length > 0) {
		let e = n[0];
		if (typeof e?.message?.content == "string") return e.message.content;
		if (typeof e?.text == "string") return e.text;
	}
	return "";
}
var sh = /* @__PURE__ */ new Set([
	"profanity",
	"harassment",
	"sexual",
	"spam",
	"underage",
	"other"
]);
async function ch(e, t, n) {
	let r = {
		checked: !1,
		flagged: !1,
		usedAi: !1,
		reason: null,
		summary: null,
		reportId: null
	};
	if (!n.contentId || !n.userId || !n.body.trim() || z(n.username) || n.userId === "bcb253a5-89a0-467c-a05f-0b8d89fe164c") return r;
	let i = `${n.surface}:${n.contentId}`;
	if (e.DB) {
		await ih(e.DB);
		try {
			if ((await e.DB.prepare("SELECT content_key FROM guardian_moderation_log WHERE content_key = ? LIMIT 1").bind(i).first())?.content_key) return r;
		} catch {}
	}
	let a = ah(n.body), o = a.hardFlag, s = a.reason, c = a.summary, l = !1;
	if (!o && a.needsAiCheck && e.AI && await fm(e.DB, 30)) {
		let t = [{
			role: "system",
			content: "Eres un auditor silencioso de seguridad para una comunidad de resúmenes de audio llamada EnResumido. Evalúa si el mensaje contiene: (a) acoso/amenazas/odio/contenido sexual o menores, (b) estafa/spam/suplantación, o (c) información claramente falsa o engañosa sobre el audio o EnResumido (no opiniones subjetivas). Responde EXCLUSIVAMENTE JSON: {\"flagged\":false,\"confidence\":0.0,\"reason\":\"other\",\"summary\":\"breve motivo en español\"}."
		}, {
			role: "user",
			content: [
				`Espacio: ${rh[n.surface]}`,
				n.episodeTitle ? `Audio: ${n.episodeTitle}` : "",
				n.episodeSummary ? `Resumen real del audio: ${n.episodeSummary.slice(0, 400)}` : "",
				`Mensaje de @${n.username}: "${n.body.slice(0, 420)}"`
			].filter(Boolean).join("\n")
		}];
		for (let n of gf) try {
			l = !0;
			let r = oh(await e.AI.run(n, {
				messages: t,
				max_tokens: 140,
				temperature: .1
			})), i = r.indexOf("{"), a = r.lastIndexOf("}");
			if (i < 0 || a <= i) continue;
			let u = JSON.parse(r.slice(i, a + 1)), d = Number(u.confidence ?? 0);
			if (u.flagged === !0 && d >= .72) {
				o = !0;
				let e = String(u.reason || "other").trim();
				s = sh.has(e) ? e : "other", c = typeof u.summary == "string" && u.summary.trim() ? u.summary.trim().slice(0, 180) : "Contenido marcado por revisión silenciosa de seguridad o veracidad.";
			}
			break;
		} catch {}
	}
	let u = null;
	if (o) {
		let e = n.body.replace(/\s+/g, " ").trim().slice(0, 180), r = `[Alerta silenciosa · ${rh[n.surface]}] ${c || "Posible infracción o dato falso."} Texto: "${e}"`;
		try {
			u = (await t.createUserReport({
				reporterId: eh,
				reporterUsername: th,
				reportedUserId: n.userId,
				reportedUsername: n.username,
				reason: s || "other",
				details: r.slice(0, 320),
				roomId: n.roomId ?? null,
				episodeId: n.episodeId ?? null
			})).reportId;
		} catch {}
	}
	if (e.DB) try {
		await e.DB.prepare("INSERT OR IGNORE INTO guardian_moderation_log (content_key, surface, flagged, report_id, created_at)\n           VALUES (?, ?, ?, ?, ?)").bind(i, n.surface, +!!o, u, Date.now()).run();
	} catch {}
	return {
		checked: !0,
		flagged: o,
		usedAi: l,
		reason: s,
		summary: c,
		reportId: u
	};
}
// server/apiRouter.ts
var lh = /* @__PURE__ */ new Map(), uh = /* @__PURE__ */ new Map(), dh = /* @__PURE__ */ new Map(), fh = "https://enresumido-rooms.migueleheredia.workers.dev/club/broadcast";
async function W(e, t) {
	let n = e.CLUB_LIVE_SECRET?.trim() || "";
	if (n) try {
		await fetch(fh, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Club-Secret": n
			},
			body: JSON.stringify(t)
		});
	} catch {}
}
var ph = 1e4, mh = 15, hh = 5, gh = 6e5, _h = 1e4, eg = 2e4, tg = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", ng = "entry.385648377", rg = "https://docs.google.com/forms/d/e/1FAIpQLSf3TzxRcUJpiq05w6cjx1M29V9aOkTOdrA55vOR3QpednA4rw/formResponse", ig = {
	type: "entry.260124546",
	title: "entry.400551896",
	creator: "entry.1010226234"
}, ag = {
	Libros: "Libro",
	Películas: "Pelicula",
	Series: "Serie",
	Documentales: "Documental",
	Biografías: "Biografia",
	Historia: "Otro",
	Espiritualidad: "Otro",
	Estudio: "Otro"
};
function og(e) {
	let t = new URLSearchParams(), n = ag[e.category] ?? "Otro", r = e.title.trim(), i = e.category === "Historia" || e.category === "Espiritualidad" || e.category === "Estudio" ? `${r} [${e.category}]` : r, a = e.note.trim(), o = e.username.trim() || "Invitado", s = a ? `${a} | Usuario: @${o}` : `Usuario: @${o}`;
	return t.set(ig.type, n), t.set(ig.title, i), t.set(ig.creator, s), t;
}
async function sg(e) {
	try {
		let t = og(e);
		return (await fetch(rg, {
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
var cg = 15, lg = 3e5, ug = 12e3, dg = /bot\b|crawler|spider|slurp|ahrefs|semrush|mj12bot|dotbot|bingpreview|bytespider|petalbot|gptbot|claudebot|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|headlesschrome|lighthouse|pagespeed|phantomjs|puppeteer|playwright/i;
function fg(e) {
	return !!e && dg.test(e);
}
var pg = 8, mg = 6e5, hg = 20, gg = 6e4, _g = 500, e_ = 16384, t_ = null, n_ = 0, r_ = /* @__PURE__ */ new Map(), i_ = /* @__PURE__ */ new Map(), a_ = /* @__PURE__ */ new Map(), o_ = /* @__PURE__ */ new Map(), s_ = function() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = [], _ = /* @__PURE__ */ new Map(), v = [], y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = [], w = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), E = [], D = [], O = /* @__PURE__ */ new Map(), k = [], A = /* @__PURE__ */ new Map(), ee = [], te = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), ne = /* @__PURE__ */ new Map(), re = /* @__PURE__ */ new Map(), ie = /* @__PURE__ */ new Map(), P = [], ae = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Map(), oe = [], se = /* @__PURE__ */ new Map(), ce = /* @__PURE__ */ new Map(), I = [];
	function le(e, t) {
		return po(ae.get(e) ?? null, se.get(e) ?? null, t);
	}
	function ue(e) {
		let t = /* @__PURE__ */ new Set(), n = F.get(e);
		if (n) for (let e of n) t.add(e);
		for (let [n, r] of F) r.has(e) && t.add(n);
		return t;
	}
	let de = null;
	function fe(e) {
		let t = e - ns, n = {};
		for (let [e, r] of w) r.updatedAt < t ? w.delete(e) : n[r.episodeId] = (n[r.episodeId] ?? 0) + 1;
		return n;
	}
	function pe(e) {
		g.unshift({
			...e,
			id: H(),
			createdAt: Date.now()
		}), g.length > es && (g.length = es);
	}
	return {
		async getSocialSummary(e) {
			let t = {}, n = [];
			for (let [r, i] of u) i.size > 0 && (t[r] = i.size), e && i.has(e) && n.push(r);
			let r = {}, i = [];
			for (let [t, n] of f) n.size > 0 && (r[t] = n.size), e && n.has(e) && i.push(t);
			let a = {}, o = {};
			for (let [t, n] of h) {
				if (n.size === 0) continue;
				let r = 0;
				for (let [i, a] of n) r += a, e && i === e && (o[t] = a);
				a[t] = fs(r, n.size);
			}
			let s = {}, c = {};
			for (let e of v) {
				s[e.episodeId] = (s[e.episodeId] ?? 0) + 1;
				let t = c[e.episodeId];
				!t || e.createdAt >= t.createdAt ? c[e.episodeId] = {
					userId: e.userId,
					username: e.username,
					avatarSeed: N.get(e.userId)?.avatarSeed ?? "",
					createdAt: e.createdAt,
					count: s[e.episodeId]
				} : t.count = s[e.episodeId];
			}
			let l = {};
			for (let [e, t] of N) l[e] = t.avatarSeed;
			let d = {}, p = {};
			for (let [t, n] of ne) {
				let r = {};
				for (let [i, a] of n) if (a.size > 0 && (r[i] = a.size), e && a.has(e)) {
					let e = p[t] ?? [];
					e.includes(i) || e.push(i), p[t] = e;
				}
				Object.keys(r).length > 0 && (d[t] = r);
			}
			let g = e ? Array.from(re.get(e) ?? []) : [], _ = e ? Array.from(ie.get(e) ?? []) : [], y = e ? Array.from(F.get(e) ?? []) : [], b = e ? Array.from(ue(e)) : [], x = e ? le(e, Date.now()) : null, S = Date.now() - as, C = Array.from(m.entries()).filter(([, e]) => e >= S).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
			return {
				likesByEpisode: t,
				commentsByEpisode: s,
				lastCommentByEpisode: c,
				recommendationsByEpisode: r,
				ratingsByEpisode: a,
				likedEpisodeIds: n,
				recommendedEpisodeIds: i,
				myRatingsByEpisode: o,
				liveListenersByEpisode: fe(Date.now()),
				avatarByUserId: l,
				registeredCount: N.size,
				reactionsByEpisode: d,
				myReactionsByEpisode: p,
				followingIds: g,
				favoriteUserIds: _,
				blockedUserIds: y,
				hiddenUserIds: b,
				safety: x,
				viralEpisodeIds: C
			};
		},
		async toggleEpisodeLike(e, t, n, r) {
			let i = u.get(e);
			i || (i = /* @__PURE__ */ new Set(), u.set(e, i));
			let a = d.get(e), o;
			return a || (a = /* @__PURE__ */ new Map(), d.set(e, a)), i.has(t) ? (i.delete(t), a.delete(t), o = !1) : (i.add(t), a.set(t, Date.now()), o = !0, n && pe({
				eventType: "like",
				episodeId: e,
				episodeTitle: r ?? "",
				username: n,
				rating: null
			})), {
				episodeId: e,
				liked: o,
				count: i.size
			};
		},
		async toggleEpisodeRecommendation(e, t, n, r) {
			let i = f.get(e);
			i || (i = /* @__PURE__ */ new Set(), f.set(e, i));
			let a = p.get(e), o;
			return a || (a = /* @__PURE__ */ new Map(), p.set(e, a)), i.has(t) ? (i.delete(t), a.delete(t), o = !1) : (i.add(t), a.set(t, Date.now()), o = !0, pe({
				eventType: "recommend",
				episodeId: e,
				episodeTitle: r,
				username: n,
				rating: null
			})), {
				episodeId: e,
				recommended: o,
				count: i.size
			};
		},
		async rateEpisode(e, t, n, r, i) {
			let a = h.get(e);
			a || (a = /* @__PURE__ */ new Map(), h.set(e, a)), a.set(t, r);
			let o = 0;
			for (let e of a.values()) o += e;
			return r >= 4 && pe({
				eventType: "rating",
				episodeId: e,
				episodeTitle: i,
				username: n,
				rating: r
			}), {
				episodeId: e,
				rating: r,
				stats: fs(o, a.size)
			};
		},
		async listRecentActivity(e = 20) {
			return g.slice(0, Math.max(1, Math.min(40, Math.floor(e))));
		},
		async getUserTasteProfile(e) {
			return _.get(e) ?? null;
		},
		async saveUserTasteProfile(e, t) {
			_.set(e, t);
		},
		async listEpisodeComments(e, t = 50) {
			return v.filter((t) => t.episodeId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t)))).map((e) => {
				let t = y.get(e.id), n = t ? t.size : 0, r = t ? [...t.entries()].some(([e, t]) => t.toLowerCase() === "enresumido" || e === "bcb253a5-89a0-467c-a05f-0b8d89fe164c") : !1;
				return {
					...e,
					likeCount: n,
					likedByApp: r
				};
			});
		},
		async likeEpisodeComment(e, t, n) {
			let r = y.get(e);
			r || (r = /* @__PURE__ */ new Map(), y.set(e, r)), r.has(t) || r.set(t, n);
			let i = [...r.entries()].some(([e, t]) => t.toLowerCase() === "enresumido" || e === "bcb253a5-89a0-467c-a05f-0b8d89fe164c");
			return {
				likeCount: r.size,
				likedByApp: i
			};
		},
		async listEpisodeCommentsPage(e, t = 20, n = null) {
			let r = Math.max(1, Math.min(50, Math.floor(t))), i = v.filter((t) => t.episodeId === e && (typeof n == "number" && n > 0 ? t.createdAt < n : !0)).sort((e, t) => t.createdAt - e.createdAt), a = i.length > r, o = a ? i.slice(0, r) : i;
			return {
				comments: o,
				hasMore: a,
				nextBefore: a && o.length > 0 ? o[o.length - 1].createdAt : null
			};
		},
		async addEpisodeComment({ episodeId: e, userId: t, username: n, body: r, episodeTitle: i, parentId: a = null }) {
			let o = null, s = null;
			if (a) {
				let t = v.find((t) => t.id === a && t.episodeId === e);
				t && (o = t.parentId || t.id, s = t.userId);
			}
			let c = {
				id: H(),
				episodeId: e,
				userId: t,
				username: n,
				body: r,
				parentId: o,
				createdAt: Date.now()
			};
			return v.push(c), pe({
				eventType: "comment",
				episodeId: e,
				episodeTitle: i ?? "",
				username: n,
				rating: null
			}), {
				comment: c,
				totalCount: v.filter((t) => t.episodeId === e).length,
				parentAuthorId: s
			};
		},
		async deleteEpisodeComment(e, t) {
			let n = v.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = v.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async listTopicRequests(e, t = 60) {
			let n = [];
			for (let t of b.values()) {
				let r = x.get(t.id);
				n.push({
					...t,
					voteCount: r ? r.size : 0,
					votedByMe: !!(e && r?.has(e))
				});
			}
			return n.sort((e, t) => t.voteCount - e.voteCount || t.createdAt - e.createdAt), n.slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async createTopicRequest({ title: e, category: t, note: n, userId: r, username: i }) {
			let a = ho(e);
			for (let e of b.values()) if (ho(e.title) === a) return { duplicate: !0 };
			let o = H(), s = {
				id: o,
				title: e,
				category: t,
				note: n,
				userId: r,
				username: i,
				createdAt: Date.now(),
				fulfilledEpisodeId: null
			};
			return b.set(o, s), x.set(o, /* @__PURE__ */ new Set([r])), {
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
			if (!b.has(e)) return null;
			let n = x.get(e), r;
			return n || (n = /* @__PURE__ */ new Set(), x.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				requestId: e,
				voted: r,
				voteCount: n.size
			};
		},
		async deleteTopicRequest(e, t) {
			let n = b.get(e);
			return !n || n.userId !== t ? { deleted: !1 } : (b.delete(e), x.delete(e), { deleted: !0 });
		},
		async upsertPushSubscription({ endpoint: e, p256dh: t, auth: n, userId: r, username: i }) {
			let a = Date.now(), o = S.get(e);
			S.set(e, {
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
			let n = S.get(e);
			n && S.set(e, {
				...n,
				lastReengageAt: t
			});
		},
		async deletePushSubscription(e) {
			return { deleted: S.delete(e) };
		},
		async getPushSubscriptionByEndpoint(e) {
			return S.get(e) ?? null;
		},
		async listPushSubscriptions(e = 500) {
			return Array.from(S.values()).sort((e, t) => t.updatedAt - e.updatedAt).slice(0, Math.max(1, Math.min(2e3, Math.floor(e))));
		},
		async listPushSubscriptionsByUserIds(e) {
			let t = new Set(e.filter(Boolean));
			return t.size === 0 ? [] : Array.from(S.values()).filter((e) => e.userId && t.has(e.userId));
		},
		async getTopicRequestById(e) {
			let t = b.get(e);
			if (!t) return null;
			let n = x.get(t.id);
			return {
				...t,
				voteCount: n ? n.size : 0,
				votedByMe: !1
			};
		},
		async listRecentEpisodeCommenterIds(e, t, n = 5) {
			let r = /* @__PURE__ */ new Set(), i = [];
			for (let a = v.length - 1; a >= 0 && i.length < n; --a) {
				let n = v[a];
				n.episodeId !== e || n.userId === t || r.has(n.userId) || (r.add(n.userId), i.push(n.userId));
			}
			return i;
		},
		async getKnownPushEpisodeIds() {
			return de ? [...de] : null;
		},
		async setKnownPushEpisodeIds(e) {
			de = Array.from(new Set(e)).slice(0, 500);
		},
		async updatePushPreferences(e, { categories: t, socialEnabled: n }) {
			let r = S.get(e);
			return r ? (r.categories = [...t], r.socialEnabled = n, r.updatedAt = Date.now(), !0) : !1;
		},
		async listPublicEpisodeNotes(e, t = 50) {
			return C.filter((t) => t.episodeId === e).sort((e, t) => e.timestampSeconds - t.timestampSeconds || t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addPublicEpisodeNote({ episodeId: e, userId: t, username: n, timestampSeconds: r, body: i }) {
			let a = {
				id: H(),
				episodeId: e,
				userId: t,
				username: n,
				timestampSeconds: r,
				body: i,
				createdAt: Date.now()
			};
			return C.push(a), a;
		},
		async deletePublicEpisodeNote(e, t) {
			let n = C.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = C.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async getPublicUserStats({ userId: e, username: t }) {
			let n = e?.trim() || null, r = t?.trim() || "";
			if (!n && r) {
				let e = r.toLowerCase(), t = v.find((t) => t.username.toLowerCase() === e), i = Array.from(b.values()).find((t) => t.username.toLowerCase() === e), a = C.find((t) => t.username.toLowerCase() === e), o = t ?? i ?? a;
				o && (n = o.userId, r = o.username);
			}
			if (!n && !r) return null;
			if (!n) return {
				userId: null,
				username: r,
				recommendedEpisodeIds: [],
				commentsCount: 0,
				likesCount: 0,
				requestsCount: 0,
				notesCount: 0
			};
			r ||= v.find((e) => e.userId === n)?.username || "Oyente";
			let i = [];
			for (let [e, t] of f) t.has(n) && i.push(e);
			let a = 0;
			for (let e of u.values()) e.has(n) && (a += 1);
			return {
				userId: n,
				username: r,
				recommendedEpisodeIds: i,
				commentsCount: v.filter((e) => e.userId === n).length,
				likesCount: a,
				requestsCount: Array.from(b.values()).filter((e) => e.userId === n).length,
				notesCount: C.filter((e) => e.userId === n).length
			};
		},
		async listOpenTopicRequests() {
			return Array.from(b.values()).filter((e) => !e.fulfilledEpisodeId).map((e) => ({
				id: e.id,
				title: e.title,
				category: e.category
			}));
		},
		async markTopicRequestFulfilled(e, t) {
			let n = b.get(e);
			n && (n.fulfilledEpisodeId = t);
		},
		async listTopicRequestVoterIds(e) {
			return Array.from(x.get(e) ?? []);
		},
		async setLiveListener({ sessionKey: e, episodeId: t, active: n, nowMs: r }) {
			let i = r ?? Date.now();
			n && t ? w.set(e, {
				episodeId: t,
				updatedAt: i
			}) : w.delete(e);
			let a = fe(i);
			return t ? {
				episodeId: t,
				liveCount: a[t] ?? 0
			} : {
				episodeId: null,
				liveCount: 0
			};
		},
		async getLiveListenersByEpisode(e) {
			return fe(e ?? Date.now());
		},
		async upsertCommunityProfile({ userId: e, username: t, avatarSeed: n, currentEpisodeId: r, currentEpisodeTitle: i, markActive: a = !0, nowMs: o }) {
			let s = o ?? Date.now(), c = N.get(e), l = c?.avatarSeed ?? (n && fo(n) ? n.trim() : B(e || t)), u = r === void 0 ? c?.currentEpisodeId ?? null : r, d = c?.streakDays ?? 0, f = c?.lastListenDay ?? null;
			if (r !== void 0 && r && a) {
				let e = ds(d, f, s);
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
			return N.set(e, p), p;
		},
		async updateUserAvatar(e, t, n) {
			let r = Date.now(), i = N.get(e);
			return N.set(e, {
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
			let n = (t ?? Date.now()) - ns, r = Array.from(N.values()).map((e) => ({
				userId: e.userId,
				username: e.username,
				avatarSeed: e.avatarSeed,
				currentEpisodeId: e.currentEpisodeId,
				currentEpisodeTitle: e.currentEpisodeTitle,
				isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= n),
				lastActiveAt: e.lastActiveAt,
				streakDays: e.streakDays,
				bio: e.bio,
				isHost: z(e.username)
			})).sort((e, t) => Number(t.isListeningNow) - Number(e.isListeningNow) || t.lastActiveAt - e.lastActiveAt).slice(0, Math.max(1, Math.min(200, Math.floor(e))));
			return {
				totalRegistered: N.size,
				listeners: r
			};
		},
		async getCommunityProfile({ userId: e, username: t }) {
			if (e?.trim()) return N.get(e.trim()) ?? null;
			if (t?.trim()) {
				let e = t.trim().toLowerCase();
				for (let t of N.values()) if (t.username.toLowerCase() === e) return t;
			}
			return null;
		},
		async toggleEpisodeReaction(e, t, n, r, i) {
			let a = ne.get(e);
			a || (a = /* @__PURE__ */ new Map(), ne.set(e, a));
			let o = a.get(r), s;
			o || (o = /* @__PURE__ */ new Set(), a.set(r, o)), o.has(t) ? (o.delete(t), s = !1) : (o.add(t), s = !0, n && i && pe({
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
			let n = re.get(e), r;
			n || (n = /* @__PURE__ */ new Set(), re.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0);
			let i = 0;
			for (let e of re.values()) e.has(t) && (i += 1);
			return {
				targetUserId: t,
				following: r,
				followersCount: i
			};
		},
		async getFollowCounts(e, t) {
			let n = 0;
			for (let t of re.values()) t.has(e) && (n += 1);
			let r = re.get(e)?.size ?? 0, i = !!(t && t !== e && re.get(t)?.has(e));
			return {
				followersCount: n,
				followingCount: r,
				isFollowedByMe: i
			};
		},
		async listFollowerIds(e, t = 15) {
			let n = [];
			for (let [r, i] of re) if (i.has(e) && (n.push(r), n.length >= t)) break;
			return n;
		},
		async updateProfileMeta(e, t, { bio: n, favoriteEpisodeId: r }) {
			let i = Date.now(), a = N.get(e);
			return N.set(e, {
				userId: e,
				username: t.trim().slice(0, 40) || a?.username || "Oyente",
				avatarSeed: a?.avatarSeed ?? B(e || t),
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
			return I.filter((t) => t.topicId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addClubDebateReply({ topicId: e, userId: t, username: n, body: r }) {
			let i = N.get(t), a = {
				id: H(),
				topicId: e,
				userId: t,
				username: n,
				avatarSeed: i?.avatarSeed || B(t || n),
				isHost: z(n),
				body: r,
				createdAt: Date.now()
			};
			return I.unshift(a), a;
		},
		async deleteClubDebateReply(e, t) {
			let n = I.findIndex((n) => n.id === e && n.userId === t);
			return n === -1 ? { deleted: !1 } : (I.splice(n, 1), { deleted: !0 });
		},
		async getCommunityHubData(e, t, n) {
			let r = n ?? Date.now(), i = lo(r), a = r - ns, o = e ? Array.from(re.get(e) ?? []) : [], s = new Set(o);
			e && s.add(e);
			let c = (n) => t !== "following" || !!e && s.has(n), l = (e, t) => N.get(e)?.avatarSeed || B(e || t), d = [];
			for (let e of N.values()) {
				let t = v.filter((t) => t.userId === e.userId).length, n = 0;
				for (let t of f.values()) t.has(e.userId) && (n += 1);
				let r = C.filter((t) => t.userId === e.userId).length, i = 0;
				for (let t of ne.values()) for (let n of t.values()) n.has(e.userId) && (i += 1);
				let o = 0;
				for (let t of u.values()) t.has(e.userId) && (o += 1);
				let s = I.filter((t) => t.userId === e.userId).length, c = t * 3 + n * 3 + r * 2 + i + o + s * 2 + e.streakDays * 2;
				d.push({
					userId: e.userId,
					username: e.username,
					avatarSeed: e.avatarSeed,
					isHost: z(e.username),
					score: c,
					streakDays: e.streakDays,
					commentsCount: t,
					recommendationsCount: n,
					notesCount: r,
					isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= a)
				});
			}
			d.sort((e, t) => {
				if (t.score !== e.score) return t.score - e.score;
				let n = N.get(e.userId)?.lastActiveAt ?? 0;
				return (N.get(t.userId)?.lastActiveAt ?? 0) - n;
			});
			let p = v.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => c(e.userId)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: l(e.userId, e.username),
				isHost: z(e.username),
				body: e.body,
				createdAt: e.createdAt
			})), m = C.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => c(e.userId)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: l(e.userId, e.username),
				isHost: z(e.username),
				timestampSeconds: e.timestampSeconds,
				body: e.body,
				createdAt: e.createdAt
			})), h = I.filter((e) => e.topicId === i.topicId).sort((e, t) => t.createdAt - e.createdAt).slice(0, 30).map((e) => ({
				...e,
				avatarSeed: l(e.userId, e.username),
				isHost: z(e.username)
			}));
			return {
				debate: {
					...i,
					replies: h
				},
				podium: d.slice(0, 5),
				recentComments: p,
				recentNotes: m,
				followingIds: o,
				filter: t
			};
		},
		async toggleFavoriteUser(e, t) {
			let n = ie.get(e);
			return n || (n = /* @__PURE__ */ new Set(), ie.set(e, n)), n.has(t) ? (n.delete(t), {
				targetUserId: t,
				favorited: !1
			}) : (n.add(t), {
				targetUserId: t,
				favorited: !0
			});
		},
		async isFavoriteUser(e, t) {
			return !!ie.get(e)?.has(t);
		},
		async createRoomInvite(e) {
			let t = e.nowMs ?? Date.now(), n = P.find((t) => t.roomId === e.roomId && t.fromUserId === e.fromUserId && t.toUserId === e.toUserId && t.status === "pending");
			if (n) return n.episodeId = e.episodeId, n.episodeTitle = e.episodeTitle, n.fromUsername = e.fromUsername, n.fromAvatarSeed = e.fromAvatarSeed, n.createdAt = t, { ...n };
			let r = {
				id: H(),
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
			return P.unshift(r), { ...r };
		},
		async listPendingRoomInvites(e, t) {
			let n = (t ?? Date.now()) - rs;
			return P.filter((t) => t.toUserId === e && t.status === "pending" && t.createdAt >= n).sort((e, t) => t.createdAt - e.createdAt).slice(0, 10).map((e) => ({ ...e }));
		},
		async respondRoomInvite(e, t, n, r) {
			let i = r ?? Date.now(), a = P.find((n) => n.id === e && n.toUserId === t);
			return a ? (a.status = n, a.respondedAt = i, { ...a }) : null;
		},
		async getUserSafetyStatus(e, t) {
			return le(e, t ?? Date.now());
		},
		async saveSafetyConsent(e) {
			let t = e.nowMs ?? Date.now(), n = ae.get(e.userId);
			return n && !n.isAdult ? {
				ok: !1,
				error: "Esta cuenta quedó registrada como menor de 18 años y no puede acceder a salas ni al chat en vivo."
			} : (ae.set(e.userId, {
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
				safety: le(e.userId, t)
			});
		},
		async blockUser(e, t) {
			if (!e || !t || e === t) return;
			let n = F.get(e);
			n || (n = /* @__PURE__ */ new Set(), F.set(e, n)), n.add(t);
		},
		async unblockUser(e, t) {
			F.get(e)?.delete(t);
		},
		async listBlockedUsers(e) {
			return Array.from(F.get(e) ?? []).map((e) => {
				let t = N.get(e);
				return {
					userId: e,
					username: t?.username || "Usuario bloqueado",
					avatarSeed: t?.avatarSeed || B(e),
					createdAt: Date.now()
				};
			});
		},
		async listHiddenUserIds(e) {
			return Array.from(ue(e));
		},
		async isBlockedBetween(e, t) {
			return !!(F.get(e)?.has(t) || F.get(t)?.has(e));
		},
		async createUserReport(e) {
			let t = e.nowMs ?? Date.now(), n = H();
			oe.unshift({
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
			let r = F.get(e.reporterId);
			r || (r = /* @__PURE__ */ new Set(), F.set(e.reporterId, r)), r.add(e.reportedUserId);
			let i = se.get(e.reportedUserId), a = i?.lastSanctionAt ?? 0, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
			for (let t of oe) t.reportedUserId === e.reportedUserId && (s.add(t.reporterId), t.createdAt > a && o.add(t.reporterId));
			let c = ft({
				prevStrikeCount: i?.strikeCount ?? 0,
				uniqueReportersInWindow: o.size,
				nowMs: t
			});
			return c.triggered && se.set(e.reportedUserId, {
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
				safety: le(e.reportedUserId, t)
			};
		},
		async listRecentReportsForAdmin(e = 50) {
			return oe.slice(0, Math.max(1, Math.min(100, e))).map((e) => {
				let t = new Set(oe.filter((t) => t.reportedUserId === e.reportedUserId).map((e) => e.reporterId)).size, n = se.get(e.reportedUserId) ?? null;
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
			return t === "clear" ? (se.delete(e), le(e, i)) : (se.set(e, {
				strikeCount: t === "solo-30d" ? 1 : t === "solo-60d" ? 2 : 3,
				voiceBannedUntil: t === "solo-30d" ? i + ot : t === "solo-60d" ? i + st : null,
				permanent: t === "permanent",
				lastSanctionAt: i,
				reason: n.slice(0, 180),
				updatedAt: i
			}), le(e, i));
		},
		async upsertPublicRoom(e) {
			let t = e.nowMs ?? Date.now(), n = ce.get(e.roomId), r = {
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
			return ce.set(e.roomId, r), { ...r };
		},
		async closePublicRoom(e, t) {
			let n = ce.get(e);
			n && n.hostUserId === t && ce.delete(e);
		},
		async listActivePublicRooms(e, t) {
			let n = (t ?? Date.now()) - ct, r = e ? ue(e) : /* @__PURE__ */ new Set(), i = [];
			for (let [e, t] of ce) t.updatedAt < n ? ce.delete(e) : t.isLocked || t.peerCount >= t.maxPeers || r.has(t.hostUserId) || i.push({ ...t });
			return i.sort((e, t) => t.updatedAt - e.updatedAt), i.slice(0, 30);
		},
		async evaluateAndRecordViralEpisode({ episodeId: e, episodeTitle: t, nowMs: n }) {
			let r = n ?? Date.now(), i = r - is, a = /* @__PURE__ */ new Set(), o = d.get(e);
			if (o) for (let [e, t] of o) t >= i && a.add(e);
			let s = p.get(e);
			if (s) for (let [e, t] of s) t >= i && a.add(e);
			let c = a.size;
			if (c < 5) return {
				triggered: !1,
				recentUniqueCount: c,
				excludeUserIds: []
			};
			let l = m.get(e) ?? 0;
			if (l > 0 && r - l < 6048e5) return {
				triggered: !1,
				recentUniqueCount: c,
				excludeUserIds: []
			};
			m.set(e, r), pe({
				eventType: "viral",
				episodeId: e,
				episodeTitle: t || "",
				username: "Comunidad",
				rating: c
			});
			let h = /* @__PURE__ */ new Set();
			for (let t of u.get(e) ?? []) h.add(t);
			for (let t of f.get(e) ?? []) h.add(t);
			return {
				triggered: !0,
				recentUniqueCount: c,
				excludeUserIds: Array.from(h)
			};
		},
		async listRecentViralEpisodeIds(e) {
			let t = (e ?? Date.now()) - as;
			return Array.from(m.entries()).filter(([, e]) => e >= t).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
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
			for (let [t, n] of T.entries()) n.status === "ready" && n.chapters.length >= 2 && (e[t] = n.chapters);
			return e;
		},
		async listEpisodeChapterRecords() {
			let e = {};
			for (let [t, n] of T.entries()) e[t] = {
				...n,
				chapters: [...n.chapters]
			};
			return e;
		},
		async saveEpisodeChapters(e, t, n = "ai") {
			let r = T.get(e);
			T.set(e, {
				episodeId: e,
				chapters: [...t],
				source: n,
				status: "ready",
				attempts: (r?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeChaptersFailed(e) {
			let t = T.get(e);
			T.set(e, {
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
			return E.filter((t) => n.has(t.userId) ? !1 : i ? t.userId === i : e.filter !== "following" || t.userId === r || a.has(t.userId)).sort((e, t) => t.createdAt - e.createdAt).slice(0, t).map((e) => {
				let t = O.get(e.id), i = {}, a = [];
				if (t) for (let [e, n] of t.entries()) n.size > 0 && (i[e] = n.size, r && n.has(r) && a.push(e));
				let o = D.filter((t) => t.postId === e.id && !n.has(t.userId)).sort((e, t) => e.createdAt - t.createdAt);
				return {
					...e,
					isHost: z(e.username),
					reactions: i,
					myReactions: a,
					comments: o
				};
			});
		},
		async createClubPost(e) {
			let t = {
				id: H(),
				userId: e.userId,
				username: e.username,
				avatarSeed: fo(e.avatarSeed) ? e.avatarSeed : B(e.userId),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 420),
				stickerId: R(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: he(e.gifUrl) ? e.gifUrl.trim() : null,
				postType: e.postType ?? "note",
				episodeId: e.episodeId ? e.episodeId.trim().slice(0, 180) : null,
				episodeTitle: e.episodeTitle ? e.episodeTitle.trim().slice(0, 200) : null,
				meta: e.meta ?? null,
				createdAt: Date.now()
			};
			return E.unshift(t), {
				...t,
				isHost: z(t.username),
				reactions: {},
				myReactions: [],
				comments: []
			};
		},
		async deleteClubPost(e, t) {
			let n = E.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return !1;
			E.splice(n, 1), O.delete(e);
			for (let t = D.length - 1; t >= 0; --t) D[t].postId === e && D.splice(t, 1);
			return !0;
		},
		async createClubPostComment(e) {
			let t = E.find((t) => t.id === e.postId);
			if (!t) return null;
			let n = {
				id: H(),
				postId: e.postId,
				userId: e.userId,
				username: e.username,
				avatarSeed: fo(e.avatarSeed) ? e.avatarSeed : B(e.userId),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 280),
				stickerId: R(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: he(e.gifUrl) ? e.gifUrl.trim() : null,
				createdAt: Date.now()
			};
			return D.push(n), {
				comment: n,
				postOwnerId: t.userId
			};
		},
		async deleteClubPostComment(e, t) {
			let n = D.findIndex((n) => n.id === e && n.userId === t);
			return n !== -1 && (D.splice(n, 1), !0);
		},
		async toggleClubPostReaction(e, t, n) {
			let r = O.get(e);
			r || (r = /* @__PURE__ */ new Map(), O.set(e, r));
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
				id: H(),
				fromUserId: e.fromUserId,
				fromUsername: e.fromUsername,
				fromAvatarSeed: fo(e.fromAvatarSeed) ? e.fromAvatarSeed : B(e.fromUserId),
				toUserId: e.toUserId,
				episodeId: e.episodeId.slice(0, 180),
				episodeTitle: e.episodeTitle.slice(0, 200),
				sagaId: e.sagaId ? e.sagaId.trim().slice(0, 160) : null,
				message: (e.message || "").replace(/\s+/g, " ").trim().slice(0, 220),
				stickerId: R(e.stickerId) ? e.stickerId.trim() : null,
				readAt: null,
				createdAt: Date.now()
			};
			return ee.unshift(t), t;
		},
		async listDirectAudioShares(e, t = [], n = 40) {
			let r = new Set(t), i = ee.filter((t) => t.toUserId === e && !r.has(t.fromUserId)).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.min(80, Math.max(1, n)));
			return {
				shares: i,
				unreadCount: i.filter((e) => !e.readAt).length
			};
		},
		async markDirectAudioSharesRead(e, t) {
			let n = Date.now(), r = t && t.length > 0 ? new Set(t) : null;
			for (let t of ee) t.toUserId !== e || t.readAt || r && !r.has(t.id) || (t.readAt = n);
		},
		async getEpisodeMinigame(e) {
			let t = te.get(e);
			return t && t.status === "ready" ? t.payload : null;
		},
		async listEpisodeMinigameRecords() {
			let e = {};
			for (let [t, n] of te.entries()) e[t] = {
				episodeId: t,
				kind: n.kind,
				status: n.status,
				attempts: n.attempts,
				updatedAt: n.updatedAt
			};
			return e;
		},
		async saveEpisodeMinigame(e, t) {
			let n = te.get(e);
			te.set(e, {
				episodeId: e,
				kind: t.kind,
				payload: t,
				status: "ready",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeMinigameFailed(e, t = "quiz") {
			let n = te.get(e);
			te.set(e, {
				episodeId: e,
				kind: n?.kind ?? t,
				payload: n?.payload ?? null,
				status: "failed",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async saveEpisodeMinigameScore(e) {
			let t = Math.max(1, Math.floor(e.maxScore)), n = Math.max(0, Math.min(t, Math.floor(e.score))), r = Math.max(0, Math.floor(e.bestStreak)), i = j.get(e.episodeId);
			i || (i = /* @__PURE__ */ new Map(), j.set(e.episodeId, i));
			let a = i.get(e.userId), o = !a || n > a.score, s = {
				userId: e.userId,
				username: e.username,
				avatarSeed: N.get(e.userId)?.avatarSeed ?? B(e.userId),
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
			let n = j.get(e);
			return n ? Array.from(n.values()).sort((e, t) => t.score - e.score || t.bestStreak - e.bestStreak || e.playedAt - t.playedAt).slice(0, Math.min(25, Math.max(1, t))) : [];
		},
		async getUserMinigameStats(e) {
			let t = 0, n = 0;
			for (let r of j.values()) {
				let i = r.get(e);
				i && (t += 1, i.score >= i.maxScore && i.maxScore > 0 && (n += 1));
			}
			let r = E.filter((t) => t.userId === e).length, i = ee.filter((t) => t.fromUserId === e).length;
			return {
				minigamesPlayed: t,
				perfectScores: n,
				clubPostsCount: r,
				sharesSentCount: i
			};
		},
		async listUserMinigameScores(e) {
			let t = {};
			for (let [n, r] of j.entries()) {
				let i = r.get(e);
				i && (t[n] = { ...i });
			}
			return t;
		},
		async listGlobalChatMessages(e) {
			let t = Math.min(100, Math.max(1, Math.floor(e.limit ?? 80))), n = new Set(e.hiddenUserIds ?? []), r = e.viewerUserId ?? null;
			return k.filter((e) => !n.has(e.userId)).slice(-t).map((e) => {
				let t = A.get(e.id), n = {}, i = [];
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
				id: H(),
				userId: e.userId,
				username: e.username,
				avatarSeed: fo(e.avatarSeed) ? e.avatarSeed : B(e.userId),
				isHost: z(e.username),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 320),
				stickerId: R(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: he(e.gifUrl) ? e.gifUrl.trim() : null,
				replyToId: e.replyToId ? e.replyToId.slice(0, 80) : null,
				replyToUsername: e.replyToUsername ? e.replyToUsername.slice(0, 40) : null,
				replyToBody: e.replyToBody ? e.replyToBody.slice(0, 120) : null,
				episodeId: e.episodeId ? e.episodeId.slice(0, 180) : null,
				episodeTitle: e.episodeTitle ? e.episodeTitle.slice(0, 200) : null,
				createdAt: Date.now(),
				reactions: {},
				myReactions: []
			};
			return k.push(t), k.length > 200 && k.splice(0, k.length - 200), t;
		},
		async deleteGlobalChatMessage(e, t, n = !1) {
			let r = k.findIndex((t) => t.id === e);
			return r === -1 || !n && k[r].userId !== t ? !1 : (k.splice(r, 1), A.delete(e), !0);
		},
		async toggleGlobalChatReaction(e, t, n) {
			let r = A.get(e);
			r || (r = /* @__PURE__ */ new Map(), A.set(e, r));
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
			if (!t || t.length < 2 || M.has(e.invitedUserId)) return { recorded: !1 };
			let n = e.nowMs ?? Date.now(), r = t.toLowerCase().replace(/[^a-z0-9]/g, ""), i = null;
			for (let e of N.values()) if (e.username.trim().toLowerCase() === t.toLowerCase()) {
				i = e;
				break;
			}
			if (!i && r.length >= 2) {
				for (let e of N.values()) if (e.username.toLowerCase().replace(/[^a-z0-9]/g, "") === r) {
					i = e;
					break;
				}
			}
			if (!i || i.userId === e.invitedUserId) return { recorded: !1 };
			if (e.ipHash) {
				let t = n - 864e5, r = 0;
				for (let n of M.values()) n.ipHash === e.ipHash && n.createdAt >= t && (r += 1);
				if (r >= 3) return { recorded: !1 };
			}
			return M.set(e.invitedUserId, {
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
			let n = t ?? Date.now(), r = 18e6, i = /* @__PURE__ */ new Date(n - r), a = Date.UTC(i.getUTCFullYear(), i.getUTCMonth(), i.getUTCDate()) + r, o = Array.from(N.values()), s = o.length, c = o.filter((e) => e.createdAt >= a).length, l = /* @__PURE__ */ new Map(), u = 0;
			for (let t of M.values()) {
				let n = N.get(t.referrerUserId), r = l.get(t.referrerUserId) ?? {
					username: n?.username ?? t.referrerUsername,
					avatarSeed: n?.avatarSeed ?? B(t.referrerUserId),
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
				let t = N.get(e);
				t && (f = o.filter((e) => e.createdAt <= t.createdAt).length);
			}
			let p = o.toSorted((e, t) => t.createdAt - e.createdAt).slice(0, 12).map((e) => {
				let t = M.get(e.userId);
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
		},
		async setActiveSession(e, t) {
			n.set(e, t);
		},
		async getActiveSessionId(e) {
			return n.get(e) ?? null;
		},
		async clearActiveSession(e, t) {
			t && n.get(e) !== t || n.delete(e);
		},
		async getUsernameOwner(e) {
			let t = r.get(e.trim().toLowerCase());
			return t ? { ...t } : null;
		},
		async claimUsername(e, t, n) {
			let i = e.trim().toLowerCase();
			if (!i) return !1;
			let a = r.get(i);
			return a ? a.userId === t : (r.set(i, {
				userId: t,
				username: n
			}), !0);
		},
		async listEpisodeInsights() {
			let e = {};
			for (let [t, n] of i) e[t] = { ...n };
			return e;
		},
		async listEpisodeInsightRecords() {
			let e = {};
			for (let [t, n] of a) e[t] = { ...n };
			return e;
		},
		async saveEpisodeInsight(e, t) {
			i.set(e, {
				...t,
				episodeId: e
			}), a.set(e, {
				status: "ready",
				attempts: 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeInsightFailed(e) {
			let t = a.get(e);
			a.set(e, {
				status: "failed",
				attempts: (t?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async listEpisodeGuideSummaries() {
			let e = {};
			for (let t of o.values()) {
				let n = e[t.episodeId] ?? [];
				n.push(ha(t)), n.sort((e, t) => e.guideIndex - t.guideIndex), e[t.episodeId] = n;
			}
			return e;
		},
		async getEpisodeGuideFull(e) {
			let t = o.get(e);
			return t ? {
				...t,
				pages: t.pages.map((e) => ({ ...e }))
			} : null;
		},
		async saveEpisodeGuide(e) {
			o.set(e.id, {
				...e,
				pages: e.pages.map((e) => ({ ...e }))
			});
		},
		async countEpisodeGuides(e) {
			let t = 0;
			for (let n of o.values()) n.episodeId === e && (t += 1);
			return t;
		},
		async createGuideOrder(e) {
			let t = {
				id: e.id,
				reference: e.reference,
				paymentLinkId: e.paymentLinkId,
				guideId: e.guideId,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				amountUsd: Math.round(e.amountUsd),
				amountCop: Math.round(e.amountCop),
				status: "pending",
				createdAt: e.nowMs ?? Date.now(),
				approvedAt: null
			};
			return s.set(t.id, t), { ...t };
		},
		async getGuideOrderByReference(e) {
			for (let t of s.values()) if (t.reference === e) return { ...t };
			return null;
		},
		async getGuideOrderByPaymentLinkId(e) {
			for (let t of s.values()) if (t.paymentLinkId === e) return { ...t };
			return null;
		},
		async markGuideOrderApproved(e, t) {
			let n = s.get(e);
			if (!n) return {
				transitioned: !1,
				order: null
			};
			let r = n.status !== "approved";
			n.status = "approved", n.approvedAt = t ?? Date.now();
			let i = c.get(n.userId);
			return i || (i = /* @__PURE__ */ new Set(), c.set(n.userId, i)), i.add(n.guideId), {
				transitioned: r,
				order: { ...n }
			};
		},
		async listUserUnlockedGuideIds(e) {
			return Array.from(c.get(e) ?? []);
		},
		async hasUserUnlockedGuide(e, t) {
			return !!c.get(e)?.has(t);
		},
		async listEngagedPositiveUserIdsForEpisode(e, t = 200) {
			let n = Math.max(1, Math.min(500, Math.floor(t))), r = /* @__PURE__ */ new Set(), i = u.get(e);
			if (i) for (let e of i) r.add(e);
			let a = f.get(e);
			if (a) for (let e of a) r.add(e);
			let o = h.get(e);
			if (o) for (let [e, t] of o.entries()) t >= 4 && r.add(e);
			let s = ne.get(e);
			if (s) {
				let e = /* @__PURE__ */ new Set([
					"mindblown",
					"inspired",
					"heart",
					"fire"
				]);
				for (let [t, n] of s.entries()) if (e.has(t)) for (let e of n) r.add(e);
			}
			for (let t of v) t.episodeId === e && t.userId && eo(t.body) && r.add(t.userId);
			return Array.from(r).slice(0, n);
		},
		async claimValueContentPushSlot(e, t = ga, n = Date.now()) {
			let r = l.get(e) ?? 0;
			return r > 0 && n - r < t ? !1 : (l.set(e, n), !0);
		}
	};
}();
function c_(e, t) {
	let n = Date.now();
	if (o_.size > _g) for (let [e, t] of o_) t.resetAt <= n && o_.delete(e);
	let r = o_.get(e);
	return !r || r.resetAt <= n ? (o_.set(e, {
		count: 1,
		resetAt: n + gh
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
async function l_(e, t, n = Date.now()) {
	if (!t.DB || e.length === 0) return {
		episodes: e,
		d1ReadOk: !1
	};
	let r = {}, i = /* @__PURE__ */ new Set();
	try {
		let [e, n] = await Promise.all([t.DB.prepare("SELECT episode_id, chapters_json FROM episode_chapters WHERE status = 'ready'").all(), t.DB.prepare("SELECT episode_id FROM episode_insights WHERE status = 'ready'").all().catch(() => ({ results: [] }))]);
		for (let t of e.results ?? []) try {
			let e = JSON.parse(t.chapters_json);
			Array.isArray(e) && e.length >= 2 && (r[t.episode_id] = e);
		} catch {}
		for (let e of n.results ?? []) e.episode_id && i.add(e.episode_id);
	} catch {
		return {
			episodes: e,
			d1ReadOk: !1
		};
	}
	return {
		episodes: e.filter((e) => E(e, r[e.id], n, i.has(e.id))).map((e) => {
			let t = Array.isArray(e.chapters) && e.chapters.length >= 2, n = r[e.id];
			return !t && Array.isArray(n) && n.length >= 2 ? {
				...e,
				chapters: n
			} : e;
		}),
		d1ReadOk: !0
	};
}
async function u_(e, t) {
	let n = G(e);
	if (!n) return {
		checked: !1,
		added: 0,
		sent: 0,
		removed: 0
	};
	let r = q(e), { episodes: i } = await l_((t ?? await $(!0)).episodes, e), a = i.map((e) => e.id);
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
			let i = t[0], a = await nl(e, {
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
		for (let n of c) for (let i of t) if (nc(n.title, i.title)) {
			await r.markTopicRequestFulfilled(i.id, n.id);
			let t = await r.listTopicRequestVoterIds(i.id);
			t.length > 0 && await d_(e, t, {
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
async function d_(e, t, n) {
	let r = G(e);
	if (!r || t.length === 0) return;
	let i = q(e), a = (await i.listPushSubscriptionsByUserIds(t)).filter((e) => e.socialEnabled !== !1);
	a.length !== 0 && await Promise.all(a.map(async (e) => {
		(await nl(e, n, r)).gone && await i.deletePushSubscription(e.endpoint);
	}));
}
async function f_(e, t, n, r) {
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
			let o = await nl(e, {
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
async function p_(e, t, n, r) {
	let i = G(e);
	if (!i) return 0;
	let a = (await t.listPushSubscriptions(1e3)).filter((e) => e.socialEnabled !== !1), o = r ? `👑 ¡${n.donorDisplayName} donó $${n.amountUsd} en EnResumido!` : `👑 ¡Un oyente acaba de donar $${n.amountUsd}!`, s = `/?celebrate=${encodeURIComponent(n.id)}`, c = 0;
	for (let e = 0; e < a.length; e += 20) {
		let r = a.slice(e, e + 20), l = await Promise.all(r.map(async (e) => {
			let r = await nl(e, {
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
async function m_(e, t, n, r) {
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
		}, i = p_(e, t, s, o.showName).catch(() => 0), a = W(e, n).catch(() => void 0);
		r?.waitUntil && (r.waitUntil(a), r.waitUntil(i));
	}
	return {
		donation: o,
		celebration: s
	};
}
function K(e) {
	return e.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/cfk_[A-Za-z0-9_-]{12,}/g, "[REDACTED_CF_KEY]").replace(/(__Host-)?enresumido_session=[^;\s"']+/gi, "$1enresumido_session=[REDACTED]").replace(/("pin"\s*:\s*)"[^"]*"/gi, "$1\"[REDACTED]\"").replace(/\b(pin=)[^&\s]+/gi, "$1[REDACTED]");
}
function h_(e) {
	let t = Date.now();
	if (a_.size > _g) for (let [e, n] of a_) n.resetAt <= t && a_.delete(e);
	let n = a_.get(e);
	return !n || n.resetAt <= t ? (a_.set(e, {
		count: 1,
		resetAt: t + lg
	}), !0) : n.count >= cg ? !1 : (n.count += 1, !0);
}
function g_(e, t) {
	let n = (e, t = 2e3) => typeof e == "string" ? K(e).trim().slice(0, t) : "", r = t.cf ?? {}, i = String(r.country ?? t.headers.get("cf-ipcountry") ?? "desconocido"), a = String(r.city ?? "desconocida"), o = String(r.region ?? ""), s = String(r.colo ?? "desconocido"), c = String(r.asOrganization ?? "desconocida"), l = r.asn ? `AS${String(r.asn)}` : "", u = t.headers.get("cf-ray") ?? "n/a", d = n(e.type, 60) || "unknown", f = n(e.message, 2e3), p = n(e.stack, 3500), m = n(e.username, 60) || "Invitado", h = n(e.url, 500) || "n/a", g = n(e.clientTime, 80) || "n/a", _ = n(e.timezone, 80) || "n/a", v = n(e.userAgent ?? t.headers.get("user-agent"), 400) || "n/a", y = n(e.viewport, 60) || "n/a", b = typeof e.dpr == "number" ? String(e.dpr) : "n/a", x = e.pwaStandalone === !0 ? "Sí (App instalada)" : "No (Navegador)", S = e.online === !1 ? "Offline" : "Online", C = n(e.swState, 160) || "n/a", w = e.connection && typeof e.connection == "object" ? K(JSON.stringify(e.connection)).slice(0, 300) : "n/a", T = e.extra && typeof e.extra == "object" ? K(JSON.stringify(e.extra, null, 2)).slice(0, 1800) : "", E = Array.isArray(e.breadcrumbs) ? e.breadcrumbs.slice(-20).map((e) => K(String(e)).slice(0, 220)).join("\n") : "", D = [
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
	return p && D.push("", "[STACK TRACE]", p), T && D.push("", "[DETALLE TÉCNICO EXTRA]", T), E && D.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", E), D.join("\n").slice(0, ug);
}
function q(e) {
	return e.DB ? ic(e.DB) : s_;
}
function __(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function J(e, t = 200, n) {
	let r = __({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function e1(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function t1(e, t, n, r) {
	if (!(r === "POST" || r === "DELETE" || n.startsWith("/api/account/") || n.startsWith("/api/guides/") || n.startsWith("/api/bible/") || n.startsWith("/api/curator/") || n.startsWith("/api/admin/") || n.startsWith("/api/safety/") || n === "/api/club/ws-token" || n === "/api/stream" || n === "/api/audio-proxy")) return !1;
	let i = e.headers.get("sec-fetch-site")?.trim().toLowerCase(), a = e.headers.get("sec-fetch-mode")?.trim().toLowerCase();
	if (n === "/api/stream" || n === "/api/audio-proxy") return !!(a === "navigate" || i && i !== "same-origin");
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
function n1(e) {
	if (!(r_.size <= _g)) {
		for (let [t, n] of r_) n.resetAt <= e && r_.delete(t);
		if (r_.size > _g) {
			let e = r_.size - _g, t = 0;
			for (let n of r_.keys()) if (r_.delete(n), (t += 1) >= e) break;
		}
	}
}
function r1(e) {
	let t = Date.now();
	n1(t);
	let n = r_.get(e);
	return !n || n.resetAt <= t ? (r_.set(e, {
		count: 1,
		resetAt: t + mg
	}), !0) : n.count >= pg ? !1 : (n.count += 1, !0);
}
var i1 = 15, a1 = 6e5, o1 = /* @__PURE__ */ new Map();
function s1(e) {
	let t = Date.now();
	if (o1.size > _g) for (let [e, n] of o1) n.resetAt <= t && o1.delete(e);
	let n = o1.get(e);
	return !n || n.resetAt <= t ? (o1.set(e, {
		count: 1,
		resetAt: t + a1
	}), !0) : n.count >= i1 ? !1 : (n.count += 1, !0);
}
function c1(e) {
	o1.delete(e);
}
function l1(e) {
	r_.delete(e);
}
function X(e) {
	let t = Date.now();
	if (i_.size > _g) for (let [e, n] of i_) n.resetAt <= t && i_.delete(e);
	let n = i_.get(e);
	return !n || n.resetAt <= t ? (i_.set(e, {
		count: 1,
		resetAt: t + gg
	}), !0) : n.count >= hg ? !1 : (n.count += 1, !0);
}
async function u1(e, t, n) {
	let r = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!r) return {
		session: null,
		replaced: !1
	};
	let i = _r(e.headers.get("cookie"));
	if (!i) return {
		session: null,
		replaced: !1
	};
	let a = await hr(i, fr(r, t.SESSION_SECRET));
	if (!a) return {
		session: null,
		replaced: !1
	};
	if (a.sid) try {
		let e = await q(t).getActiveSessionId(a.cid);
		if (e && e !== a.sid) return {
			session: null,
			replaced: !0
		};
	} catch {
		if (n?.failClosed) return {
			session: null,
			replaced: !1
		};
	}
	return {
		session: {
			userId: a.cid,
			username: a.name,
			sid: a.sid
		},
		replaced: !1
	};
}
async function Z(e, t) {
	let n = await u1(e, t);
	return n.session ? {
		userId: n.session.userId,
		username: n.session.username
	} : null;
}
function d1(e) {
	let t = pn(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: tn(r),
		history: t
	};
}
function f1(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: cn(t.listened),
		saved: cn(t.saved),
		downloaded: cn(t.downloaded)
	};
}
async function Q(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > e_) return null;
		let n = await e.text();
		if (n.length > e_) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function $(e = !1) {
	let t = Date.now();
	if (!e && t_ && t - n_ < ph) return t_;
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
			signal: AbortSignal.timeout(_h)
		}, i = await fetch(D, r);
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = F(await i.text(), D);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return t_ = a, n_ = t, a;
	} catch (e) {
		if (t_) return t_;
		throw e;
	}
}
async function p1(n, u, d) {
	let f = new URL(n.url), { pathname: h } = f, g = n.method.toUpperCase(), _ = u.LOYVERSE_API_TOKEN?.trim() || "", v = e1(n, f);
	if (h === "/api/internal/guardian-alert" && g === "POST") {
		let e = u.CLUB_LIVE_SECRET?.trim() || "", t = n.headers.get("X-Club-Secret")?.trim() || "";
		if (!e || !t || !function(e, t) {
			return sd(ad.encode(e), ad.encode(t));
		}(t, e)) return J({ error: "No autorizado." }, 401);
		let r = await Q(n);
		if (!r) return J({ error: "Payload inválido." }, 400);
		let i = typeof r.userId == "string" ? r.userId.trim().slice(0, 120) : "", a = typeof r.username == "string" ? r.username.trim().slice(0, 60) : "", o = typeof r.body == "string" ? r.body.trim().slice(0, 420) : "", s = typeof r.contentId == "string" ? r.contentId.trim().slice(0, 120) : "", c = typeof r.roomId == "string" ? r.roomId.trim().slice(0, 80) : null, l = typeof r.episodeId == "string" ? r.episodeId.trim().slice(0, 120) : null, f = typeof r.episodeTitle == "string" ? r.episodeTitle.trim().slice(0, 140) : null;
		if (!i || !a || !o || !s) return J({ error: "Faltan campos." }, 400);
		let p = ch(u, q(u), {
			surface: "room_note",
			contentId: s,
			userId: i,
			username: a,
			body: o,
			roomId: c,
			episodeId: l,
			episodeTitle: f
		});
		return d?.waitUntil ? (d.waitUntil(p.catch(() => void 0)), J({
			ok: !0,
			queued: !0
		}, 202)) : J({
			ok: !0,
			flagged: (await p).flagged
		});
	}
	if (h === "/api/donations/bold-webhook" && g === "POST") {
		let e = await n.text();
		if (!await y(e, n.headers.get("x-bold-signature"), [
			u.BOLD_WEBHOOK_SECRET || "",
			u.BOLD_SECRET_KEY || "",
			u.BOLD_IDENTITY_KEY || ""
		])) return J({ error: "Firma de webhook inválida." }, 401);
		let t = null;
		try {
			t = JSON.parse(e);
		} catch {
			return J({ error: "JSON inválido." }, 400);
		}
		let r = b(t);
		if (r.isApproved) {
			let e = q(u), t = r.paymentLinkId ? await e.getDonationByPaymentLinkId(r.paymentLinkId) : r.reference ? await e.getDonationByReference(r.reference) : null;
			if (t) await m_(u, e, t, d);
			else {
				let t = r.paymentLinkId ? await e.getGuideOrderByPaymentLinkId(r.paymentLinkId) : r.reference ? await e.getGuideOrderByReference(r.reference) : null;
				t && await e.markGuideOrderApproved(t.id);
			}
		}
		return J({ ok: !0 });
	}
	if (h === "/api/donations/return" && g === "GET") {
		let e = f.searchParams.get("donation_ref")?.trim() || "", t = f.searchParams.get("guide_ref")?.trim() || "", n = /^[A-Za-z0-9_-]{4,64}$/.test(e) ? e : "", r = /^[A-Za-z0-9_-]{4,64}$/.test(t) ? t : "", i = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Confirmando pago — EnResumido</title>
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
      <h1>Verificando tu pago en EnResumido...</h1>
      <p>En un instante verás la confirmación.</p>
    </div>
    <script>
      (function(){
        var ref = ${JSON.stringify(n)};
        var guideRef = ${JSON.stringify(r)};
        if (window.parent && window.parent !== window) {
          if (guideRef) {
            window.parent.postMessage({ type: 'enresumido:guide-bold-return', reference: guideRef }, window.location.origin);
          } else {
            window.parent.postMessage({ type: 'enresumido:bold-return', reference: ref }, window.location.origin);
          }
        } else if (guideRef) {
          window.location.replace('/?guide_ref=' + encodeURIComponent(guideRef));
        } else if (ref) {
          window.location.replace('/?donation_ref=' + encodeURIComponent(ref));
        } else {
          window.location.replace('/');
        }
      })();
    <\/script>
  </body>
</html>`;
		return new Response(i, {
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
	if (t1(n, f, h, g)) return J({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (h === "/api/health" && g === "GET") return J({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!_,
			socialDb: !!u.DB,
			pushConfigured: !!G(u)
		}
	});
	if (h === "/api/og-image" && (g === "GET" || g === "HEAD")) {
		let e = f.searchParams.get("ep")?.trim() || "", t = f.searchParams.get("saga")?.trim() || "";
		if (!e && !t || e.length > 200 || t.length > 200) return J({ error: "Parámetro ep o saga requerido." }, 400);
		let n = f.searchParams.get("format") === "square" ? "square" : "landscape", r = "";
		try {
			let n = await $(!1);
			r = e ? n.episodes.find((t) => t.id === e)?.imageUrl || "" : iu(n.episodes).find((e) => e.id === t)?.coverUrl || "";
		} catch {
			return Response.redirect(`${f.origin}/og-enresumido-v5.png`, 302);
		}
		let i = r ? pu(r, n) : null;
		if (!i) return Response.redirect(`${f.origin}/og-enresumido-v5.png`, 302);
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
		if (!a) return Response.redirect(`${f.origin}/og-enresumido-v5.png`, 302);
		let o = new Headers({
			"Content-Type": a.headers.get("content-type") || "image/jpeg",
			"Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
			"Cross-Origin-Resource-Policy": "cross-origin",
			"Access-Control-Allow-Origin": "*",
			"X-Content-Type-Options": "nosniff"
		}), s = a.headers.get("content-length");
		return s && o.set("Content-Length", s), new Response(g === "HEAD" ? null : a.body, {
			status: 200,
			headers: o
		});
	}
	if (h === "/api/push/public-key" && g === "GET") {
		let e = G(u);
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
	if (h === "/api/push/subscribe" && g === "POST") {
		if (!c_(`sub:${Y(n)}`, mh)) return J({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		if (!G(u)) return J({ error: "Notificaciones push no configuradas." }, 503);
		let e = await Q(n), t = typeof e?.endpoint == "string" ? e.endpoint.trim() : "", r = e?.keys && typeof e.keys == "object" ? e.keys : null, i = typeof r?.p256dh == "string" ? r.p256dh.trim() : "", a = typeof r?.auth == "string" ? r.auth.trim() : "";
		if (!mc(t) || !hc(i, a)) return J({ error: "Suscripción de notificaciones inválida." }, 400);
		let o = await Z(n, u);
		return await q(u).upsertPushSubscription({
			endpoint: t,
			p256dh: i,
			auth: a,
			userId: o?.userId ?? null,
			username: o?.username ?? null
		}), J({
			ok: !0,
			subscribed: !0
		});
	}
	if (h === "/api/push/unsubscribe" && g === "POST") {
		if (!c_(`unsub:${Y(n)}`, mh)) return J({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		let e = await Q(n), t = typeof e?.endpoint == "string" ? e.endpoint.trim() : "";
		return mc(t) ? (await q(u).deletePushSubscription(t), J({
			ok: !0,
			subscribed: !1
		})) : J({ error: "Dirección de suscripción inválida." }, 400);
	}
	if (h === "/api/push/preferences" && g === "GET") {
		let e = f.searchParams.get("endpoint")?.trim() || "";
		if (!mc(e)) return J({ error: "Dirección inválida." }, 400);
		let t = await q(u).getPushSubscriptionByEndpoint(e);
		return J(t ? {
			categories: t.categories ?? [],
			socialEnabled: t.socialEnabled !== !1
		} : {
			categories: [],
			socialEnabled: !0
		});
	}
	if (h === "/api/push/preferences" && g === "POST") {
		if (!c_(`prefs:${Y(n)}`, mh)) return J({ error: "Demasiados cambios seguidos. Espera un momento." }, 429);
		let e = await Q(n), t = typeof e?.endpoint == "string" ? e.endpoint.trim() : "";
		if (!mc(t)) return J({ error: "Dirección de suscripción inválida." }, 400);
		let r = ec(e?.categories), i = e?.socialEnabled !== !1;
		return await q(u).updatePushPreferences(t, {
			categories: r,
			socialEnabled: i
		}) ? J({
			ok: !0,
			categories: r,
			socialEnabled: i
		}) : J({ error: "Dispositivo no suscrito." }, 404);
	}
	if (h === "/api/push/test" && g === "POST") {
		if (!c_(`test:${Y(n)}`, hh)) return J({ error: "Espera unos minutos antes de enviar otra prueba." }, 429);
		let e = G(u);
		if (!e) return J({ error: "Notificaciones push no configuradas." }, 503);
		let t = await Q(n), r = typeof t?.endpoint == "string" ? t.endpoint.trim() : "";
		if (!mc(r)) return J({ error: "Dirección de suscripción inválida." }, 400);
		let i = q(u), a = await i.getPushSubscriptionByEndpoint(r);
		if (!a) return J({ error: "Este dispositivo aún no está suscrito." }, 404);
		let o = await nl(a, {
			title: "Notificaciones activas en EnResumido",
			body: "Te avisaremos apenas se publique un nuevo audio, aunque la app esté cerrada.",
			url: "/",
			tag: "er-test-push"
		}, e);
		return o.gone ? (await i.deletePushSubscription(r), J({
			ok: !1,
			gone: !0,
			error: "Tu suscripción expiró. Vuelve a activarla."
		}, 410)) : J({
			ok: o.ok,
			status: o.status
		}, o.ok ? 200 : 502);
	}
	if (h === "/api/telemetry/bug" && g === "POST") {
		if (fg(n.headers.get("User-Agent") ?? "")) return J({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		if (!h_(`bug:${Y(n)}`)) return J({ error: "Límite de reportes alcanzado." }, 429);
		let e = await Q(n);
		if (!e) return J({ error: "Reporte inválido." }, 400);
		if (typeof e.userAgent == "string" && fg(e.userAgent)) return J({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		let t = typeof e.type == "string" ? e.type.trim() : "", r = typeof e.message == "string" ? e.message.trim() : "";
		if (!t || t.length > 60 || !r || r.length > 2e3) return J({ error: "Faltan campos obligatorios del reporte." }, 400);
		let i = g_(e, n), a = !1;
		if (u.DISABLE_BUG_FORWARDING) a = !0;
		else try {
			let e = new URLSearchParams();
			e.set(ng, i), a = (await fetch(tg, {
				method: "POST",
				headers: {
					"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
					"User-Agent": "EnResumidoTelemetry/1.0"
				},
				body: e.toString(),
				signal: AbortSignal.timeout(8e3)
			})).ok;
		} catch {
			a = !1;
		}
		return J({
			ok: !0,
			forwarded: a,
			...u.DISABLE_BUG_FORWARDING ? { preview: i } : {}
		});
	}
	if (h === "/api/social/growth" && g === "GET") {
		let e = await Z(n, u);
		return J(await q(u).getCommunityGrowthStats(e?.userId ?? null), 200, e ? { cacheControl: "no-store" } : { cacheControl: "public, max-age=30, s-maxage=30" });
	}
	if (h === "/api/donations/create-checkout" && g === "POST") {
		if (!h_(`donation:${Y(n)}`)) return J({ error: "Demasiados intentos. Espera un momento." }, 429);
		let t = u.BOLD_IDENTITY_KEY?.trim() || "";
		if (!t) return J({ error: "La pasarela de pagos aún no está configurada en el servidor." }, 503);
		let r = await Q(n);
		if (!r) return J({ error: "Solicitud inválida." }, 400);
		let i = typeof r.tierId == "string" ? r.tierId.trim() : "", a = e.find((e) => e.id === i);
		if (!a) return J({ error: "Nivel de café inválido." }, 400);
		let o = r.showName === !0, s = await Z(n, u), c = o && s?.username ? s.username.slice(0, 40) : "Un oyente", l = `ER-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`, d = `${f.origin}/api/donations/return?donation_ref=${encodeURIComponent(l)}`, m = u.BOLD_CURRENCY?.trim().toUpperCase() === "USD" ? "USD" : "COP", h = Number(u.BOLD_USD_TO_COP || ""), g = Number.isFinite(h) && h >= 1e3 ? h : 4e3;
		try {
			let e = await p(t, {
				amountUsd: a.amountUsd,
				description: `${a.name} — EnResumido`,
				callbackUrl: d,
				currency: m,
				usdToCopRate: g
			});
			return await q(u).createDonation({
				id: crypto.randomUUID(),
				reference: l,
				paymentLinkId: e.paymentLinkId,
				tierId: a.id,
				tierName: a.name,
				tierEmoji: a.emoji,
				amountUsd: a.amountUsd,
				amountCop: e.amountCop,
				currency: e.currency,
				userId: s?.userId ?? null,
				donorDisplayName: c,
				showName: !!(o && s?.username)
			}), J({
				ok: !0,
				reference: l,
				checkoutUrl: e.url,
				amountUsd: a.amountUsd,
				amountCop: e.amountCop,
				currency: e.currency
			});
		} catch (e) {
			return J({ error: e instanceof Error ? e.message : "No se pudo iniciar el pago con Bold." }, 502);
		}
	}
	if (h === "/api/donations/status" && g === "GET") {
		if (!X(`order-status:${Y(n)}`)) return J({ error: "Demasiadas consultas seguidas. Espera unos segundos." }, 429);
		let e = f.searchParams.get("ref")?.trim() || "";
		if (!/^[A-Za-z0-9_-]{6,64}$/.test(e)) return J({ error: "Referencia de donación inválida." }, 400);
		let t = q(u), r = await t.getDonationByReference(e);
		if (!r) return J({ error: "Donación no encontrada." }, 404);
		let i = null;
		if (r.status === "pending" && r.paymentLinkId && u.BOLD_IDENTITY_KEY?.trim()) {
			if (await m(u.BOLD_IDENTITY_KEY.trim(), r.paymentLinkId) === "PAID") {
				let e = await m_(u, t, r, d);
				r = e.donation, i = e.celebration;
			}
		} else r.status === "approved" && r.amountUsd >= 50 && (i = await t.getLatestActiveCelebration());
		return J({
			ok: !0,
			donation: r,
			celebration: i
		}, 200, { cacheControl: "no-store" });
	}
	if (h === "/api/donations/celebration" && g === "GET") return J({
		ok: !0,
		celebration: await q(u).getLatestActiveCelebration()
	}, 200, { cacheControl: "no-store" });
	if (h === "/api/donations/celebration/applaud" && g === "POST") {
		if (!h_(`applaud:${Y(n)}`)) return J({ error: "Demasiados aplausos seguidos." }, 429);
		let e = await Q(n), t = typeof e?.celebrationId == "string" ? e.celebrationId.trim() : "";
		if (!t) return J({ error: "Falta el identificador de la celebración." }, 400);
		let r = await q(u).incrementCelebrationApplause(t);
		if (r === null) return J({ error: "Celebración no encontrada." }, 404);
		let i = {
			type: "celebration_applause",
			celebrationId: t,
			applauseCount: r
		};
		return d?.waitUntil ? d.waitUntil(W(u, i)) : W(u, i), J({
			ok: !0,
			applauseCount: r
		});
	}
	if (h === "/api/sponsors/inquiry" && g === "POST") {
		if (!h_(`sponsor:${Y(n)}`)) return J({ error: "Límite de solicitudes alcanzado. Espera unos minutos." }, 429);
		let e = await Q(n);
		if (!e) return J({ error: "Solicitud inválida." }, 400);
		let f = typeof e.companyName == "string" ? e.companyName.replace(/\s+/g, " ").trim() : "", p = typeof e.contactName == "string" ? e.contactName.replace(/\s+/g, " ").trim() : "", m = (typeof e.contactEmail == "string" ? e.contactEmail : typeof e.contactChannel == "string" ? e.contactChannel : "").replace(/\s+/g, " ").trim(), h = typeof e.websiteOrSocial == "string" ? e.websiteOrSocial.replace(/\s+/g, " ").trim().slice(0, 200) : "", g = typeof e.sector == "string" ? e.sector.trim() : "", _ = typeof e.budgetRange == "string" ? e.budgetRange.trim() : "", v = typeof e.startDate == "string" ? e.startDate.trim() : "", y = typeof e.objective == "string" ? e.objective.trim() : "", b = (typeof e.comments == "string" ? e.comments : typeof e.message == "string" ? e.message : "").trim().slice(0, 2e3), x = new Set(r.map((e) => e.value)), S = new Set(i.map((e) => e.value)), C = new Set(a.map((e) => e.value)), w = new Set(o.map((e) => e.value)), T = new Set(s.map((e) => e.value)), E = [];
		if (Array.isArray(e.adFormats)) E = Array.from(new Set(e.adFormats.map((e) => typeof e == "string" ? e.trim() : "").filter((e) => S.has(e))));
		else if (typeof e.adFormat == "string" && e.adFormat.trim()) {
			let t = c(e.adFormat.trim());
			t && (E = [t]);
		}
		let D = Array.isArray(e.targetAudiences) ? Array.from(new Set(e.targetAudiences.map((e) => typeof e == "string" ? e.trim() : "").filter((e) => T.has(e)))) : [];
		if (f.length < 2 || f.length > 120) return J({ error: "Indica el nombre de tu empresa o marca." }, 400);
		if (p.length < 2 || p.length > 120) return J({ error: "Indica tu nombre de contacto." }, 400);
		if (m.length < 5 || m.length > 160) return J({ error: "Ingresa un correo electrónico corporativo válido." }, 400);
		if (g && !x.has(g)) return J({ error: "Selecciona un sector de negocio válido." }, 400);
		if (E.length === 0) return J({ error: "Selecciona al menos un formato de publicidad." }, 400);
		if (_ && !C.has(_)) return J({ error: "Selecciona un presupuesto estimado válido." }, 400);
		if (y && !w.has(y)) return J({ error: "Selecciona un objetivo de campaña válido." }, 400);
		if (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return J({ error: "Selecciona una fecha estimada válida." }, 400);
		let O = g || "Otro", k = _ || "", A = y || "", ee = v || "", te = `PUB-${Date.now().toString(36).toUpperCase()}`, j = n.cf ?? {}, M = typeof j.country == "string" ? j.country : "N/A", N = typeof j.city == "string" ? j.city : "N/A", ne = [
			"=== [EMPRESAS · SOLICITUD DE PUBLICIDAD] ===",
			`Referencia: ${te}`,
			`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
			`Empresa / Marca: ${K(f)}`,
			`Contacto: ${K(p)}`,
			`Correo corporativo: ${K(m)}`,
			`Web / Redes: ${h ? K(h) : "No indicado"}`,
			`Sector: ${O}`,
			`Formatos: ${E.join(", ")}`,
			`Presupuesto estimado: ${k || "Por definir"}`,
			`Fecha inicio: ${ee || "Por definir"}`,
			`Objetivo: ${A || "No indicado"}`,
			`Público objetivo: ${D.length > 0 ? D.join(", ") : "No indicado"}`,
			`Comentarios: ${b ? K(b) : "Sin comentarios"}`,
			`País/Ciudad CF: ${M} / ${N}`
		].join("\n"), re = [b ? K(b) : "", `[Ref: ${te} | ${M}/${N}]`].filter(Boolean).join("\n\n"), ie = l({
			companyName: K(f),
			contactName: K(p),
			contactEmail: K(m),
			websiteOrSocial: h ? K(h) : void 0,
			sector: O,
			adFormats: E,
			budgetRange: k || void 0,
			startDate: ee || void 0,
			comments: re,
			objective: A || void 0,
			targetAudiences: D
		}), P = !1;
		if (u.DISABLE_BUG_FORWARDING) P = !0;
		else {
			let e = async () => {
				try {
					return (await fetch(t, {
						method: "POST",
						headers: {
							"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
							"User-Agent": "EnResumidoSponsors/1.0"
						},
						body: ie.toString(),
						signal: AbortSignal.timeout(8e3)
					})).ok;
				} catch {
					return !1;
				}
			};
			d?.waitUntil ? (d.waitUntil(e().then(() => void 0)), P = !0) : P = await e();
		}
		return J({
			ok: !0,
			referenceId: te,
			forwarded: P,
			...u.DISABLE_BUG_FORWARDING ? {
				preview: ne,
				formBody: ie.toString()
			} : {}
		}, 201);
	}
	if (h === "/api/legal/takedown" && g === "POST") {
		if (!h_(`takedown:${Y(n)}`)) return J({ error: "Límite de solicitudes alcanzado. Espera unos minutos." }, 429);
		let e = await Q(n);
		if (!e) return J({ error: "Solicitud inválida." }, 400);
		let t = typeof e.claimantName == "string" ? e.claimantName.replace(/\s+/g, " ").trim() : "", r = typeof e.contactEmail == "string" ? e.contactEmail.trim().toLowerCase() : "", i = typeof e.episodeTitle == "string" ? e.episodeTitle.replace(/\s+/g, " ").trim() : "", a = typeof e.episodeId == "string" ? e.episodeId.trim().slice(0, 120) : "", o = typeof e.episodeUrl == "string" ? e.episodeUrl.trim().slice(0, 500) : "", s = typeof e.workReference == "string" ? e.workReference.replace(/\s+/g, " ").trim() : "", c = typeof e.reason == "string" ? e.reason.trim() : "", l = e.goodFaithAccepted === !0;
		if (t.length < 2 || t.length > 120) return J({ error: "Indica tu nombre completo o el de la editorial/titular." }, 400);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r) || r.length > 254) return J({ error: "Ingresa un correo electrónico válido." }, 400);
		if (i.length < 2 || i.length > 200) return J({ error: "Indica el título del audio en EnResumido." }, 400);
		if (s.length < 3 || s.length > 300) return J({ error: "Indica la obra original o enlace de referencia." }, 400);
		if (c.length < 10 || c.length > 2e3) return J({ error: "Describe brevemente el motivo de la solicitud (mínimo 10 caracteres)." }, 400);
		if (!l) return J({ error: "Debes aceptar la declaración de buena fe." }, 400);
		let f = `DMCA-${Date.now().toString(36).toUpperCase()}`, p = n.cf ?? {}, m = typeof p.country == "string" ? p.country : "N/A", h = typeof p.city == "string" ? p.city : "N/A", g = [
			"=== [SOLICITUD DERECHOS DE AUTOR / RETIRO] ===",
			`Ticket: ${f}`,
			`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
			`Titular / Solicitante: ${K(t)}`,
			`Correo: ${K(r)}`,
			`Audio en EnResumido: ${K(i)}`,
			`ID episodio: ${a || "N/A"}`,
			`URL: ${o ? K(o) : "N/A"}`,
			`Obra original / referencia: ${K(s)}`,
			`Motivo: ${K(c)}`,
			"Declaración de buena fe: Aceptada",
			`País/Ciudad CF: ${m} / ${h}`
		].join("\n"), _ = !1;
		return u.DISABLE_BUG_FORWARDING ? _ = !0 : d?.waitUntil ? (d.waitUntil(C(g).then(() => void 0)), _ = !0) : _ = await C(g), J({
			ok: !0,
			ticketId: f,
			forwarded: _,
			...u.DISABLE_BUG_FORWARDING ? { preview: g } : {}
		}, 201);
	}
	if (h === "/api/feed" && g === "GET") {
		let e = f.searchParams.get("refresh") === "1", t = f.searchParams.get("pushCheck") === "1";
		try {
			let n = await $(e);
			e && t && u.DB && G(u) && d?.waitUntil && d.waitUntil(u_(u, n).catch(() => void 0));
			let { episodes: r } = await l_(n.episodes, u), i = {
				...n,
				channel: {
					...n.channel,
					link: "",
					feedUrl: ""
				},
				episodes: r.map((e) => ({
					...e,
					episodeUrl: ""
				}))
			};
			return new Response(JSON.stringify(i), {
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
			return J({ error: "No se pudo cargar el catálogo de EnResumido. Inténtalo de nuevo." }, 502);
		}
	}
	if (h === "/api/audio-proxy" && (g === "GET" || g === "HEAD")) {
		let e = f.searchParams.get("id")?.trim();
		if (!e) return J({ error: "Falta el identificador del episodio." }, 400);
		try {
			let t = (await $(!1)).episodes.find((t) => t.id === e);
			if (!t) return J({ error: "Episodio no encontrado en el catálogo." }, 404);
			let r = n.headers.get("range"), i = { "User-Agent": "EnResumidoWebApp/1.0" };
			r && (i.Range = r);
			let a = await fetch(t.audioUrl, {
				method: g === "HEAD" ? "HEAD" : "GET",
				headers: i,
				redirect: "follow"
			});
			if (!a.ok && a.status !== 206) return J({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let o = (a.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (o && !o.startsWith("audio/") && o !== "application/octet-stream") return J({ error: "Tipo de archivo de audio no permitido." }, 502);
			let s = __({
				"Content-Type": o || t.audioType || "audio/mp4",
				"Content-Disposition": "inline",
				"Accept-Ranges": "bytes",
				"Cache-Control": "private, max-age=3600",
				"Cross-Origin-Resource-Policy": "same-origin",
				Vary: "Range, Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"
			}), c = a.headers.get("content-length");
			c && s.set("Content-Length", c);
			let l = a.headers.get("content-range");
			l && s.set("Content-Range", l);
			let u = a.headers.get("etag");
			u && s.set("ETag", u);
			let d = a.headers.get("last-modified");
			return d && s.set("Last-Modified", d), new Response(g === "HEAD" ? null : a.body, {
				status: a.status === 206 ? 206 : 200,
				headers: s
			});
		} catch {
			return J({ error: "Error al transmitir el audio." }, 502);
		}
	}
	if (h === "/api/stream" && g === "GET") {
		if (_) {
			let e = await u1(n, u, { failClosed: !0 });
			if (e.replaced) return J({
				error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí.",
				sessionReplaced: !0,
				code: "SESSION_REPLACED"
			}, 401, { setCookies: ti(v) });
			if (!e.session) return J({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let e = f.searchParams.get("id")?.trim();
		if (!e) return J({ error: "Falta el identificador del episodio." }, 400);
		try {
			let t = (await $(!1)).episodes.find((t) => t.id === e);
			if (!t) return J({ error: "Episodio no encontrado en el catálogo." }, 404);
			let n = await fetch(t.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(eg)
			});
			if (!n.ok || !n.body) return J({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let r = (n.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return J({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = __({
				"Content-Type": r || t.audioType || "audio/mp4",
				"Content-Disposition": "inline",
				"Cache-Control": "private, no-store"
			}), a = n.headers.get("content-length");
			return a && i.set("Content-Length", a), new Response(n.body, {
				status: 200,
				headers: i
			});
		} catch {
			return J({ error: "Error al preparar el audio para escucha offline." }, 502);
		}
	}
	if (h === "/api/auth/logout" && g === "POST") {
		let e = u.LOYVERSE_API_TOKEN?.trim() || u.SESSION_SECRET?.trim() || "", t = _r(n.headers.get("cookie"));
		if (e && t) {
			let n = await hr(t, fr(e, u.SESSION_SECRET));
			n?.sid && await q(u).clearActiveSession(n.cid, n.sid).catch(() => void 0);
		}
		return J({ ok: !0 }, 200, {
			setCookies: ti(v),
			clearSiteData: !0
		});
	}
	if (h === "/api/bible/verse" && g === "GET") {
		if (!X(`bible:${Y(n)}`)) return J({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = (f.searchParams.get("ref") || "").trim().slice(0, 80);
		if (!e) return J({ error: "Indica una cita bíblica válida." }, 400);
		let t = await lf(u, e);
		return t ? J({
			ok: !0,
			verse: t
		}, 200, { cacheControl: "public, max-age=86400, s-maxage=604800" }) : J({ error: "No encontramos esa cita en Reina-Valera 1960." }, 404);
	}
	if (h === "/api/bible/episode-citations" && g === "GET") {
		if (!X(`bible-ep:${Y(n)}`)) return J({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = V(f.searchParams.get("episodeId"));
		if (!e) return J({
			ok: !0,
			citations: []
		}, 400);
		let { episodes: t } = await l_((await $(!1)).episodes, u), r = t.find((t) => t.id === e);
		return r ? J({
			ok: !0,
			citations: await mf(u, r, { consumeBudget: (e) => fm(u.DB, e) })
		}, 200, { cacheControl: "public, max-age=3600, s-maxage=86400" }) : J({
			ok: !0,
			citations: []
		}, 404);
	}
	if (h.startsWith("/api/curator/")) {
		let e = q(u), t = Y(n);
		if (h === "/api/curator/search" && g === "GET") {
			if (!X(`curatorsearch:${t}`)) return J({ error: "Demasiadas búsquedas seguidas. Espera un momento." }, 429);
			let n = (f.searchParams.get("q") || "").trim().slice(0, 180);
			if (n.length < 2) return J({
				matches: [],
				usedSemantic: !1,
				suggestedCategory: "Estudio"
			});
			let r = (f.searchParams.get("category") || "Todos").trim(), i = (/* @__PURE__ */ new Set([
				"Todos",
				"Libros",
				"Películas",
				"Series",
				"Documentales",
				"Biografías",
				"Historia",
				"Espiritualidad",
				"Estudio"
			])).has(r) ? r : "Todos", { episodes: a } = await l_((await $(!1)).episodes, u);
			return J(await hm(u, {
				query: n,
				episodes: a,
				insightsByEpisode: await e.listEpisodeInsights(),
				category: i,
				limit: 12
			}), 200, { cacheControl: "private, max-age=45" });
		}
		if (h === "/api/curator/related" && g === "GET") {
			let e = V(f.searchParams.get("episodeId"));
			if (!e) return J({ episodeIds: [] }, 400);
			let { episodes: t } = await l_((await $(!1)).episodes, u);
			return J({ episodeIds: await gm(u, {
				episodeId: e,
				episodes: t,
				limit: 6
			}) }, 200, { cacheControl: "public, max-age=300, s-maxage=600" });
		}
		if (h === "/api/curator/chat" && g === "POST") {
			let r = await Z(n, u), i = Date.now(), a = r ? `curatorchat:u:${r.userId}:${t}` : `curatorchat:g:${t}`, o = r ? 30 : 6, s = 6e5, c = dh.get(a);
			if (c && i - c.windowStart < s) {
				if (c.count >= o) return J({
					error: r ? "El Curador está ordenando los estantes. Intenta de nuevo en unos minutos." : "Únete gratis al Club para seguir charlando con El Curador sin límite corto.",
					needsAuth: !r
				}, 429);
				c.count += 1;
			} else {
				if (dh.size > 1500) for (let [e, t] of dh) i - t.windowStart >= s && dh.delete(e);
				dh.set(a, {
					count: 1,
					windowStart: i
				});
			}
			let l = await Q(n), d = typeof l?.message == "string" ? l.message.trim() : "";
			if (d.length < 2 || d.length > 600) return J({ error: "Escribe un mensaje entre 2 y 600 caracteres." }, 400);
			let f = me(d, 600);
			if (!f.ok) return J({ error: "Por favor escribe tu consulta con respeto y sin enlaces." }, 400);
			let p = Array.isArray(l?.history) ? l.history : [], m = [];
			for (let e of p.slice(-14)) {
				if (!e || typeof e != "object") continue;
				let t = e.role, n = e.content;
				if ((t === "user" || t === "assistant") && typeof n == "string") {
					let e = n.trim().slice(0, 600);
					e && m.push({
						role: t,
						content: e
					});
				}
			}
			let h = l?.userContext && typeof l.userContext == "object" ? l.userContext : {}, g = Number.isFinite(Number(h.localHour)) ? Math.max(0, Math.min(23, Math.floor(Number(h.localHour)))) : 12, _ = Number.isFinite(Number(h.streakDays)) ? Math.max(0, Math.min(3650, Math.floor(Number(h.streakDays)))) : 0, v = Number.isFinite(Number(h.completedCount)) ? Math.max(0, Math.min(5e3, Math.floor(Number(h.completedCount)))) : 0, y = Number.isFinite(Number(h.stars)) ? Math.max(0, Math.min(5, Math.floor(Number(h.stars)))) : 0, b = typeof h.inProgressTitle == "string" && h.inProgressTitle.trim() ? h.inProgressTitle.trim().slice(0, 120) : null, x = Array.isArray(h.favoriteCategories) ? h.favoriteCategories.filter((e) => typeof e == "string" && e.trim().length > 0).map((e) => e.trim().slice(0, 40)).slice(0, 3) : [], [S, C, w] = await Promise.all([
				$(!1),
				e.listEpisodeInsights(),
				e.listEpisodeGuideSummaries()
			]), { episodes: T } = await l_(S.episodes, u), E = new Set(Object.entries(w).filter(([, e]) => Array.isArray(e) && e.length > 0).map(([e]) => e)), D = [...T].sort((e, t) => t.pubTimestamp - e.pubTimestamp || t.editionNumber - e.editionNumber).slice(0, 3).map((e) => e.title), O = await _m(u, {
				message: f.cleaned || d,
				history: m,
				episodes: T,
				insightsByEpisode: C,
				guideEpisodeIds: E,
				userContext: {
					username: r?.username ?? null,
					streakDays: _,
					completedCount: v,
					stars: y,
					inProgressTitle: b,
					favoriteCategories: x,
					localHour: g,
					recentTitles: D
				}
			});
			return J({
				ok: !0,
				reply: O.reply,
				recommendedEpisodeIds: O.recommendedEpisodeIds,
				suggestRequestTopic: O.suggestRequestTopic,
				bibleVerse: O.bibleVerse,
				isGuest: !r
			});
		}
		return J({ error: "Ruta de El Curador no encontrada." }, 404);
	}
	if (h.startsWith("/api/guides/")) {
		let e = q(u), t = Y(n);
		if (h === "/api/guides/catalog" && g === "GET") {
			let t = f.searchParams.get("episodeId")?.trim() || "", r = await u1(n, u), i = r.session, a = await e.listEpisodeGuideSummaries(), o = t ? a[t] ?? [] : Object.values(a).flat(), s = !!(i && oo(i.username));
			return J({
				ok: !0,
				guides: o,
				unlockedGuideIds: i && !s ? await e.listUserUnlockedGuideIds(i.userId) : [],
				isVipAllUnlocked: s,
				priceUsd: 2,
				sessionReplaced: r.replaced
			}, 200, i ? { cacheControl: "no-store" } : { cacheControl: "public, max-age=30, s-maxage=60" });
		}
		if (h === "/api/guides/read" && g === "GET") {
			let t = f.searchParams.get("guideId")?.trim() || "";
			if (!t) return J({ error: "Falta el identificador de la guía." }, 400);
			let r = await u1(n, u, { failClosed: !0 });
			if (r.replaced) return J({
				error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí para continuar.",
				sessionReplaced: !0,
				code: "SESSION_REPLACED"
			}, 401, { setCookies: ti(v) });
			let i = r.session;
			if (!i) return J({ error: "Inicia sesión en el Club para leer tus guías exclusivas." }, 401);
			let a = oo(i.username);
			if (!(a || await e.hasUserUnlockedGuide(i.userId, t))) return J({
				error: "Desbloquea esta guía exclusiva ($2 USD) para leerla completa dentro de la app.",
				locked: !0
			}, 403);
			let o = await e.getEpisodeGuideFull(t);
			return o ? J({
				ok: !0,
				guide: o,
				watermark: function(e) {
					return `Lectura personal de @${(e || "miembro").replace(/^@+/, "").trim() || "miembro"} · EnResumido`;
				}(i.username),
				vipAccess: a
			}, 200, { cacheControl: "private, no-store" }) : J({ error: "Guía no encontrada." }, 404);
		}
		if (h === "/api/guides/create-checkout" && g === "POST") {
			if (!h_(`guide-buy:${t}`)) return J({ error: "Demasiados intentos. Espera un momento." }, 429);
			let r = await u1(n, u, { failClosed: !0 });
			if (r.replaced) return J({
				error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí.",
				sessionReplaced: !0,
				code: "SESSION_REPLACED"
			}, 401, { setCookies: ti(v) });
			let i = r.session;
			if (!i) return J({ error: "Únete al Club o inicia sesión para guardar esta lectura en tu cuenta." }, 401);
			let a = await Q(n), o = typeof a?.guideId == "string" ? a.guideId.trim() : "";
			if (!o) return J({ error: "Falta el identificador de la guía." }, 400);
			let s = await e.getEpisodeGuideFull(o);
			if (!s) return J({ error: "Guía exclusiva no encontrada." }, 404);
			if (oo(i.username) || await e.hasUserUnlockedGuide(i.userId, o)) return J({
				ok: !0,
				alreadyUnlocked: !0,
				guideId: o
			});
			let c = u.BOLD_IDENTITY_KEY?.trim() || "";
			if (!c) return J({ error: "La pasarela de pagos aún no está configurada en el servidor." }, 503);
			let l = `ERG-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`, d = `${f.origin}/api/donations/return?guide_ref=${encodeURIComponent(l)}`, m = u.BOLD_CURRENCY?.trim().toUpperCase() === "USD" ? "USD" : "COP", h = Number(u.BOLD_USD_TO_COP || ""), g = Number.isFinite(h) && h >= 1e3 ? h : 4e3;
			try {
				let t = await p(c, {
					amountUsd: 2,
					description: `Guía exclusiva: ${s.title.slice(0, 50)} — EnResumido`,
					callbackUrl: d,
					currency: m,
					usdToCopRate: g
				});
				return await e.createGuideOrder({
					id: crypto.randomUUID(),
					reference: l,
					paymentLinkId: t.paymentLinkId,
					guideId: s.id,
					episodeId: s.episodeId,
					userId: i.userId,
					username: i.username,
					amountUsd: 2,
					amountCop: t.amountCop
				}), J({
					ok: !0,
					reference: l,
					checkoutUrl: t.url,
					amountUsd: 2,
					amountCop: t.amountCop,
					currency: t.currency
				});
			} catch (e) {
				return J({ error: e instanceof Error ? e.message : "No se pudo iniciar el pago con Bold." }, 502);
			}
		}
		if (h === "/api/guides/order-status" && g === "GET") {
			if (!X(`order-status:${t}`)) return J({ error: "Demasiadas consultas seguidas. Espera unos segundos." }, 429);
			let r = f.searchParams.get("ref")?.trim() || "";
			if (!/^[A-Za-z0-9_-]{6,64}$/.test(r)) return J({ error: "Referencia de pago inválida." }, 400);
			let i = (await u1(n, u, { failClosed: !0 })).session;
			if (!i) return J({ error: "Inicia sesión para verificar tu compra." }, 401);
			let a = await e.getGuideOrderByReference(r);
			if (!a) return J({ error: "Orden no encontrada." }, 404);
			if (a.userId !== i.userId && !z(i.username)) return J({ error: "No autorizado para consultar esta orden." }, 403);
			if (a.status === "pending" && a.paymentLinkId && u.BOLD_IDENTITY_KEY?.trim() && await m(u.BOLD_IDENTITY_KEY.trim(), a.paymentLinkId) === "PAID") {
				let t = await e.markGuideOrderApproved(a.id);
				t.order && (a = t.order);
			}
			return J({
				ok: !0,
				order: a,
				unlocked: a.status === "approved"
			});
		}
		return J({ error: "Ruta de guías no encontrada." }, 404);
	}
	if (h === "/api/bootstrap" && g === "GET") {
		let e = q(u), t = f.searchParams.get("scope") === "public", r = globalThis.caches?.default, i = new Request(new URL("/api/bootstrap?scope=public&v=1", f.origin).toString(), { method: "GET" });
		if (t && r) try {
			let e = await r.match(i);
			if (e) return e;
		} catch {}
		let a = async () => {
			let [t, n, r, i, a, o] = await Promise.all([
				e.getSocialSummary(null),
				e.listCommunityListeners(60),
				e.listActivePublicRooms(null),
				e.listRecentActivity(20),
				e.getListenerRankings(null, 10),
				e.listEpisodeInsights()
			]);
			return {
				scope: "public",
				summary: t,
				community: n,
				publicRooms: r,
				leaderboard: a,
				insightsByEpisode: o,
				activity: {
					events: i,
					liveListenersByEpisode: t.liveListenersByEpisode ?? {},
					serverTime: Date.now()
				}
			};
		};
		if (t) {
			let e = await a(), t = new Response(JSON.stringify(e), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (r) try {
				await r.put(i, t.clone());
			} catch {}
			return t;
		}
		let o = await Z(n, u);
		if (!o) return J(await a());
		let [s, c, l, d, p, m, h, g, _, v] = await Promise.all([
			e.getSocialSummary(o.userId),
			e.listCommunityListeners(60),
			e.listActivePublicRooms(o.userId),
			e.listRecentActivity(20),
			e.listPendingRoomInvites(o.userId),
			e.listBlockedUsers(o.userId),
			e.getUserTasteProfile(o.userId),
			e.getListenerRankings(o.userId, 10),
			e.listEpisodeInsights(),
			e.listUserUnlockedGuideIds(o.userId)
		]), y = s.safety?.blockedReason === "underage" ? [] : l, b = null;
		if (h) try {
			b = JSON.parse(h);
		} catch {
			b = null;
		}
		return J({
			scope: "user",
			summary: s,
			community: c,
			publicRooms: y,
			leaderboard: g,
			insightsByEpisode: _,
			unlockedGuideIds: v,
			isVipAllUnlocked: oo(o.username),
			activity: {
				events: d,
				liveListenersByEpisode: s.liveListenersByEpisode ?? {},
				serverTime: Date.now()
			},
			pendingRoomInvites: p,
			blockedUsers: m,
			isAdmin: z(o.username),
			tasteProfile: b
		});
	}
	if (h.startsWith("/api/social/")) {
		let e = q(u), t = Y(n);
		if (h === "/api/social/summary" && g === "GET") {
			let t = await Z(n, u);
			return J(await e.getSocialSummary(t?.userId ?? null));
		}
		if (h === "/api/social/listening" && g === "GET") {
			let t = globalThis.caches?.default, n = new Request(new URL("/api/social/listening?v=1", f.origin).toString(), { method: "GET" });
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
		if (h === "/api/social/listening" && g === "POST") {
			let r = await Q(n), i = os(r?.sessionKey);
			if (!i) return J({ error: "Sesión de escucha inválida." }, 400);
			if (!X(`listen:${i.slice(0, 24)}:${t}`)) return J({ error: "Demasiadas actualizaciones de escucha." }, 429);
			let a = r?.active === !0, o = r?.episodeId, s = o == null || o === "" ? null : V(o);
			if (a && !s) return J({ error: "Episodio inválido." }, 400);
			let c = await e.setLiveListener({
				sessionKey: i,
				episodeId: s,
				active: a
			}), l = r?.updateProfile !== !1;
			if (a && s && l) {
				let t = await Z(n, u);
				if (t) {
					let n = ps(r?.episodeTitle) || null;
					await e.upsertCommunityProfile({
						userId: t.userId,
						username: t.username,
						currentEpisodeId: s,
						currentEpisodeTitle: n,
						markActive: !0
					}).catch(() => void 0);
				}
			}
			return J({
				ok: !0,
				...c
			});
		}
		if (h === "/api/social/community" && g === "GET") {
			let t = globalThis.caches?.default, n = new Request(new URL("/api/social/community?v=1", f.origin).toString(), { method: "GET" });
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
		if (h === "/api/social/avatar" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para cambiar tu foto de perfil." }, 401);
			if (!X(`avatar:${r.userId}:${t}`)) return J({ error: "Espera unos segundos antes de volver a cambiar tu avatar." }, 429);
			let i = ss((await Q(n))?.avatarSeed);
			return i ? J({
				ok: !0,
				avatarSeed: await e.updateUserAvatar(r.userId, r.username, i)
			}) : J({ error: "Semilla de avatar inválida." }, 400);
		}
		if (h === "/api/social/likes" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!X(`like:${r.userId}:${t}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await Q(n), a = V(i?.episodeId);
			if (!a) return J({ error: "Episodio inválido." }, 400);
			let o = ps(i?.episodeTitle), s = await e.toggleEpisodeLike(a, r.userId, r.username, o);
			if (s.liked) {
				let t = f_(u, e, a, o).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				d?.waitUntil ? d.waitUntil(t) : await t;
			}
			return J(s);
		}
		if (h === "/api/social/recommendations" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!X(`rec:${r.userId}:${t}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await Q(n), a = V(i?.episodeId);
			if (!a) return J({ error: "Episodio inválido." }, 400);
			let o = ps(i?.episodeTitle), s = await e.toggleEpisodeRecommendation(a, r.userId, r.username, o);
			if (s.recommended) {
				let t = f_(u, e, a, o).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				d?.waitUntil ? d.waitUntil(t) : await t;
			}
			return s.recommended && d?.waitUntil && G(u) && d.waitUntil((async () => {
				let t = (await e.listFollowerIds(r.userId, 10)).filter((e) => e !== r.userId);
				t.length > 0 && await d_(u, t, {
					title: `${r.username} recomendó un audio`,
					body: o || "Descubre su nueva recomendación en EnResumido.",
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-rec-${a}`
				});
			})().catch(() => void 0)), J(s);
		}
		if (h === "/api/social/reactions" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para reaccionar a este audio." }, 401);
			if (!X(`react:${r.userId}:${t}`)) return J({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let i = await Q(n), a = V(i?.episodeId), o = function(e) {
				return no(e) ? e : null;
			}(i?.reaction);
			if (!a) return J({ error: "Episodio inválido." }, 400);
			if (!o) return J({ error: "Reacción inválida." }, 400);
			let s = ps(i?.episodeTitle);
			return J(await e.toggleEpisodeReaction(a, r.userId, r.username, o, s));
		}
		if (h === "/api/social/follow" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para seguir a otros oyentes." }, 401);
			if (!X(`follow:${r.userId}:${t}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await Q(n), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a || a.length > 120) return J({ error: "Usuario inválido." }, 400);
			if (a === r.userId) return J({ error: "No puedes seguirte a ti mismo." }, 400);
			let o = await e.toggleUserFollow(r.userId, a);
			return o.following && d?.waitUntil && G(u) && d.waitUntil(d_(u, [a], {
				title: "¡Nuevo seguidor en EnResumido!",
				body: `${r.username} comenzó a seguirte.`,
				url: "/?tab=community",
				tag: `er-follow-${r.userId}`
			}).catch(() => void 0)), J(o);
		}
		if (h === "/api/social/favorites/users" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para guardar oyentes favoritos." }, 401);
			if (!X(`favuser:${r.userId}:${t}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await Q(n), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			return !a || a.length > 120 ? J({ error: "Usuario inválido." }, 400) : a === r.userId ? J({ error: "No puedes agregarte a ti mismo a favoritos." }, 400) : J(await e.toggleFavoriteUser(r.userId, a));
		}
		if (h === "/api/social/profile-meta" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para editar tu perfil." }, 401);
			if (!X(`meta:${r.userId}:${t}`)) return J({ error: "Espera unos segundos antes de guardar de nuevo." }, 429);
			let i = await Q(n), a = cs(i?.bio === void 0 || i?.bio === null ? "" : i.bio);
			if (a === null) return J({ error: "La biografía no puede superar los 90 caracteres." }, 400);
			let o = i?.favoriteEpisodeId, s = o == null || o === "" ? null : V(o);
			return o != null && o !== "" && !s ? J({ error: "Audio favorito inválido." }, 400) : J({
				ok: !0,
				...await e.updateProfileMeta(r.userId, r.username, {
					bio: a,
					favoriteEpisodeId: s
				})
			});
		}
		if (h === "/api/social/hub" && g === "GET") {
			let t = await Z(n, u), r = f.searchParams.get("filter") === "following" ? "following" : "all";
			return J(await e.getCommunityHubData(t?.userId ?? null, r));
		}
		if (h === "/api/social/debate" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para participar en el debate." }, 401);
			if (!X(`debate:${r.userId}:${t}`)) return J({ error: "Espera unos segundos antes de publicar otra respuesta." }, 429);
			let i = ls((await Q(n))?.body);
			if (!i) return J({ error: "Escribe entre 2 y 240 caracteres." }, 400);
			let { topicId: a } = lo();
			return J({ reply: await e.addClubDebateReply({
				topicId: a,
				userId: r.userId,
				username: r.username,
				body: i
			}) }, 201);
		}
		if (h === "/api/social/debate" && g === "DELETE") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión para eliminar tu respuesta." }, 401);
			let r = f.searchParams.get("id")?.trim();
			if (!r) return J({ error: "Falta el ID de la respuesta." }, 400);
			let i = await e.deleteClubDebateReply(r, t.userId);
			return i.deleted ? J(i) : J({ error: "No se pudo eliminar la respuesta." }, 404);
		}
		if (h === "/api/social/ratings" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!X(`rate:${r.userId}:${t}`)) return J({ error: "Espera un momento antes de volver a valorar." }, 429);
			let i = await Q(n), a = V(i?.episodeId), o = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(i?.rating);
			if (!a) return J({ error: "Episodio inválido." }, 400);
			if (o === null) return J({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let s = ps(i?.episodeTitle);
			return J(await e.rateEpisode(a, r.userId, r.username, o, s));
		}
		if (h === "/api/social/activity" && g === "GET") {
			let t = globalThis.caches?.default, n = new Request(new URL("/api/social/activity?v=2", f.origin).toString(), { method: "GET" });
			if (t) try {
				let e = await t.match(n);
				if (e) return e;
			} catch {}
			let [r, i] = await Promise.all([e.listRecentActivity(20), e.getLiveListenersByEpisode()]), a = JSON.stringify({
				events: r,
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
			if (t) try {
				await t.put(n, o.clone());
			} catch {}
			return o;
		}
		if (h === "/api/social/comments" && g === "GET") {
			let t = V(f.searchParams.get("episodeId"));
			if (!t) return J({ error: "Episodio inválido." }, 400);
			let n = Number(f.searchParams.get("limit") || 20), r = Number.isFinite(n) ? Math.min(50, Math.max(1, Math.round(n))) : 20, i = f.searchParams.get("before")?.trim(), a = i && Number.isFinite(Number(i)) ? Number(i) : null;
			return J(await e.listEpisodeCommentsPage(t, r, a));
		}
		if (h === "/api/social/comments" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para comentar." }, 401);
			if (!X(`comment:${r.userId}:${t}`)) return J({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let i = await Q(n), a = V(i?.episodeId), o = hs(i?.body), s = typeof i?.parentId == "string" ? i.parentId.trim().slice(0, 120) : null;
			if (!a) return J({ error: "Episodio inválido." }, 400);
			if (!o) return J({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let c = ps(i?.episodeTitle), l = await e.addEpisodeComment({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				body: o,
				episodeTitle: c,
				parentId: s
			}), f = ch(u, e, {
				surface: "comment",
				contentId: l.comment.id,
				userId: r.userId,
				username: r.username,
				body: o,
				episodeId: a,
				episodeTitle: c
			}).catch(() => void 0);
			return d?.waitUntil && d.waitUntil(f), d?.waitUntil && G(u) && d.waitUntil((async () => {
				let t = o.length > 90 ? `${o.slice(0, 87)}...` : o, n = /* @__PURE__ */ new Set();
				l.parentAuthorId && l.parentAuthorId !== r.userId && (n.add(l.parentAuthorId), await d_(u, [l.parentAuthorId], {
					title: `${r.username} respondió a tu comentario`,
					body: t,
					url: `/?ep=${encodeURIComponent(a)}&section=comments`,
					episodeId: a,
					tag: `er-reply-${a}`
				}));
				let i = (await e.listRecentEpisodeCommenterIds(a, r.userId, 5)).filter((e) => !n.has(e));
				if (i.length > 0) {
					await d_(u, i, {
						title: c ? `Nuevo comentario en ${c}` : "Nuevo comentario en EnResumido",
						body: `${r.username}: ${t}`,
						url: `/?ep=${encodeURIComponent(a)}&section=comments`,
						episodeId: a,
						tag: `er-comment-${a}`
					});
					for (let e of i) n.add(e);
				}
				let s = (await e.listFollowerIds(r.userId, 10)).filter((e) => e !== r.userId && !n.has(e));
				s.length > 0 && await d_(u, s, {
					title: `${r.username} comentó en EnResumido`,
					body: t,
					url: `/?ep=${encodeURIComponent(a)}&section=comments`,
					episodeId: a,
					tag: `er-fcomment-${a}`
				});
			})().catch(() => void 0)), J(l, 201);
		}
		if (h === "/api/social/notes" && g === "GET") {
			let t = V(f.searchParams.get("episodeId"));
			return t ? J({ notes: await e.listPublicEpisodeNotes(t, 60) }) : J({ error: "Episodio inválido." }, 400);
		}
		if (h === "/api/social/notes" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para compartir una nota." }, 401);
			if (!X(`note:${r.userId}:${t}`)) return J({ error: "Espera unos segundos antes de compartir otra nota." }, 429);
			let i = await Q(n), a = V(i?.episodeId), o = _s(i?.timestampSeconds), s = gs(i?.body);
			return a ? o === null ? J({ error: "Minuto inválido." }, 400) : s ? J({ note: await e.addPublicEpisodeNote({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				timestampSeconds: o,
				body: s
			}) }, 201) : J({ error: "Escribe entre 2 y 180 caracteres." }, 400) : J({ error: "Episodio inválido." }, 400);
		}
		if (h === "/api/social/notes" && g === "DELETE") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión para eliminar tu nota." }, 401);
			let r = f.searchParams.get("id")?.trim();
			if (!r) return J({ error: "Falta el ID de la nota." }, 400);
			let i = await e.deletePublicEpisodeNote(r, t.userId);
			return i.deleted ? J(i) : J({ error: "No se pudo eliminar la nota." }, 404);
		}
		if (h === "/api/social/profile" && g === "GET") {
			let t = f.searchParams.get("userId")?.trim() || null, r = f.searchParams.get("username")?.trim() || null;
			if (!t && !r) return J({ error: "Especifica un usuario." }, 400);
			let [i, a, o] = await Promise.all([
				e.getPublicUserStats({
					userId: t,
					username: r
				}),
				e.getCommunityProfile({
					userId: t,
					username: r
				}),
				Z(n, u)
			]);
			if (!i && !a) return J({ error: "Perfil no encontrado." }, 404);
			let s = a?.userId ?? i?.userId ?? null, c = a?.username ?? i?.username ?? r ?? "Oyente", l = i?.commentsCount ?? 0, d = i?.likesCount ?? 0, p = i?.requestsCount ?? 0, m = i?.notesCount ?? 0, h = i?.recommendedEpisodeIds ?? [], [g, v, y] = s ? await Promise.all([
				e.getFollowCounts(s, o?.userId ?? null),
				o?.userId && o.userId !== s ? e.isFavoriteUser(o.userId, s) : Promise.resolve(!1),
				e.getUserMinigameStats(s)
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
			], b = l + h.length, x = [];
			if (s && _) try {
				let e = await di(_, s);
				if (e) {
					let t = pn(e.note);
					x = t.listened.slice(-12).reverse();
					let n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length;
					b = Math.max(n, t.listened.length);
				}
			} catch {}
			let S = tn(b), C = a?.streakDays ?? 0, w = z(c), T = s ? await e.getCommunityGrowthStats(s) : null, E = id({
				listenedCount: Math.max(x.length, b),
				streakDays: C,
				minigamesPlayed: y.minigamesPlayed,
				perfectScores: y.perfectScores,
				clubPostsCount: y.clubPostsCount,
				commentsCount: l,
				sharesSentCount: y.sharesSentCount,
				referralsCount: T?.myReferralCount ?? 0,
				isHost: w
			}), D = !!(a?.currentEpisodeId && a.lastActiveAt >= Date.now() - 36e4);
			return J({ profile: {
				userId: s,
				username: c,
				avatarSeed: a?.avatarSeed || B(s || c),
				stars: S.stars,
				label: S.levelName,
				totalPoints: b,
				currentEpisodeId: a?.currentEpisodeId ?? null,
				currentEpisodeTitle: a?.currentEpisodeTitle ?? null,
				isListeningNow: D,
				listenedEpisodeEditions: x,
				recommendedEpisodeIds: h,
				commentsCount: l,
				likesCount: d,
				requestsCount: p,
				notesCount: m,
				bio: a?.bio ?? "",
				favoriteEpisodeId: a?.favoriteEpisodeId ?? null,
				streakDays: C,
				followersCount: g.followersCount,
				followingCount: g.followingCount,
				isFollowedByMe: g.isFollowedByMe,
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
		if (h === "/api/social/comments" && g === "DELETE") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let r = f.searchParams.get("id")?.trim();
			if (!r) return J({ error: "Falta el ID del comentario." }, 400);
			let i = await e.deleteEpisodeComment(r, t.userId);
			return i.deleted ? J(i) : J({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (h === "/api/social/requests" && g === "GET") {
			let t = await Z(n, u);
			return J({ requests: await e.listTopicRequests(t?.userId ?? null, 60) });
		}
		if (h === "/api/social/requests" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!X(`request:${r.userId}:${t}`)) return J({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let i = await Q(n);
			if (!i) return J({ error: "Solicitud inválida." }, 400);
			let a = rc(i);
			if ("error" in a) return J({ error: a.error }, 400);
			let o = await e.createTopicRequest({
				...a,
				userId: r.userId,
				username: r.username
			});
			if (o.duplicate) return J({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409);
			if (!u.DISABLE_BUG_FORWARDING) {
				let e = sg({
					title: a.title,
					category: a.category,
					note: a.note,
					username: r.username
				});
				d?.waitUntil ? d.waitUntil(e.catch(() => void 0)) : await e;
			}
			return J({ request: o.request }, 201);
		}
		if (h === "/api/social/requests/vote" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para votar." }, 401);
			if (!X(`vote:${r.userId}:${t}`)) return J({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let i = await Q(n), a = typeof i?.requestId == "string" ? i.requestId.trim() : "";
			if (!a) return J({ error: "Pedido inválido." }, 400);
			let o = await e.toggleTopicVote(a, r.userId);
			return o ? (o.voted && d?.waitUntil && G(u) && d.waitUntil((async () => {
				let t = await e.getTopicRequestById(a);
				t && t.userId !== r.userId && await d_(u, [t.userId], {
					title: "¡Apoyaron tu pedido!",
					body: `${r.username} votó por «${t.title}» (${o.voteCount} ${o.voteCount === 1 ? "voto" : "votos"})`,
					url: "/?tab=requests",
					tag: `er-vote-${a}`
				});
			})().catch(() => void 0)), J(o)) : J({ error: "El pedido ya no existe." }, 404);
		}
		if (h === "/api/social/requests" && g === "DELETE") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let r = f.searchParams.get("id")?.trim();
			if (!r) return J({ error: "Falta el ID del pedido." }, 400);
			let i = await e.deleteTopicRequest(r, t.userId);
			return i.deleted ? J(i) : J({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return J({ error: "Ruta social no encontrada." }, 404);
	}
	async function x(e, t) {
		try {
			let n = new TextEncoder().encode(`${e}|${t.slice(0, 16)}`), r = await crypto.subtle.digest("SHA-256", n);
			return Array.from(new Uint8Array(r)).map((e) => e.toString(16).padStart(2, "0")).join("").slice(0, 32);
		} catch {
			return "";
		}
	}
	function S(e) {
		return e.blockedReason === "underage" ? "Las salas y el chat en vivo están reservados exclusivamente para mayores de 18 años. Puedes seguir escuchando audios solo." : e.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo permanente y no puede crear ni entrar a salas ni al chat en vivo." : e.blockedReason === "sanctioned-temp" ? `Tu cuenta está en Modo Solo temporal (${mt(e) || "activo"}). Puedes seguir escuchando audios por tu cuenta.` : "Debes confirmar que eres mayor de 18 años y aceptar las normas antes de usar las salas y el chat en vivo.";
	}
	async function C(e) {
		try {
			let t = new URLSearchParams();
			return t.set(ng, e), (await fetch(tg, {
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
	if (h.startsWith("/api/club/")) {
		let e = q(u), t = Y(n);
		if (h === "/api/club/ws-token" && g === "GET") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión para conectarte en tiempo real." }, 401);
			let r = u.CLUB_LIVE_SECRET?.trim() || "";
			if (!r) return J({ error: "Tiempo real no configurado." }, 503);
			let i = await e.getUserSafetyStatus(t.userId), a = 3e5, o = Date.now();
			return J({
				token: await ld(r, {
					uid: t.userId,
					name: t.username,
					adultOk: !!i.canUseVoice
				}, a, o),
				expiresAt: o + a
			});
		}
		if (h === "/api/club/feed" && g === "GET") {
			let t = await Z(n, u), r = f.searchParams.get("filter") === "following" ? "following" : "all", i = f.searchParams.get("userId")?.trim() || null, a = Number(f.searchParams.get("limit") || 25), o = Number.isFinite(a) ? Math.min(50, Math.max(1, a)) : 25, s = t ? await e.getSocialSummary(t.userId) : null, c = s?.followingIds ?? [], l = s?.hiddenUserIds ?? [];
			return J({
				posts: await e.listClubPosts({
					viewerUserId: t?.userId ?? null,
					filter: r,
					targetUserId: i,
					followingIds: c,
					hiddenUserIds: l,
					limit: o
				}),
				filter: r,
				targetUserId: i
			});
		}
		if (h === "/api/club/posts" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Únete al Club para publicar en el muro." }, 401);
			if (!X(`clubpost:${r.userId}:${t}`)) return J({ error: "Demasiadas publicaciones seguidas. Espera un momento." }, 429);
			let i = await n.json().catch(() => null), a = typeof i?.body == "string" ? i.body.trim().slice(0, 420) : "", o = R(i?.stickerId) ? String(i?.stickerId).trim() : null, s = he(i?.gifUrl) ? String(i?.gifUrl).trim() : null;
			if (!a && !o && !s) return J({ error: "Escribe un mensaje, sticker o GIF." }, 400);
			let c = "";
			if (a) {
				let e = me(a, 420);
				if (!e.ok) return J({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en el muro." : e.blockedReason === "pii" ? "Por seguridad no publiques correos ni números de teléfono." : "Por favor mantén un lenguaje respetuoso en el Club." }, 400);
				c = e.cleaned;
			}
			let l = typeof i?.postType == "string" ? i.postType : "note", f = l === "share" || l === "minigame" || l === "activity" ? l : "note", p = typeof i?.episodeId == "string" && i.episodeId.trim() ? i.episodeId.trim().slice(0, 180) : null, m = typeof i?.episodeTitle == "string" && i.episodeTitle.trim() ? i.episodeTitle.trim().slice(0, 200) : null, h = i?.meta && typeof i.meta == "object" && !Array.isArray(i.meta) ? i.meta : null, g = (await e.getCommunityProfile({ userId: r.userId }))?.avatarSeed || B(r.userId), _ = await e.createClubPost({
				userId: r.userId,
				username: r.username,
				avatarSeed: g,
				body: c,
				stickerId: o,
				gifUrl: s,
				postType: f,
				episodeId: p,
				episodeTitle: m,
				meta: h
			}), v = {
				type: "post_created",
				post: _
			};
			if (d?.waitUntil ? d.waitUntil(W(u, v)) : W(u, v), c) {
				let t = ch(u, e, {
					surface: "club_post",
					contentId: _.id,
					userId: r.userId,
					username: r.username,
					body: c,
					episodeId: p,
					episodeTitle: m
				}).catch(() => void 0);
				d?.waitUntil && d.waitUntil(t);
			}
			return J({
				ok: !0,
				post: _
			}, 201);
		}
		if (h === "/api/club/posts" && g === "DELETE") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión para eliminar tu publicación." }, 401);
			let r = f.searchParams.get("id")?.trim() || "";
			if (!r) return J({ error: "Falta el id." }, 400);
			if (!await e.deleteClubPost(r, t.userId)) return J({ error: "No puedes eliminar esta publicación." }, 404);
			let i = {
				type: "post_deleted",
				postId: r
			};
			return d?.waitUntil ? d.waitUntil(W(u, i)) : W(u, i), J({
				ok: !0,
				postId: r
			});
		}
		if (h === "/api/club/posts/comments" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Únete al Club para comentar." }, 401);
			if (!X(`clubcomm:${r.userId}:${t}`)) return J({ error: "Demasiados comentarios seguidos. Espera un momento." }, 429);
			let i = await n.json().catch(() => null), a = typeof i?.postId == "string" ? i.postId.trim() : "", o = typeof i?.body == "string" ? i.body.trim().slice(0, 280) : "", s = R(i?.stickerId) ? String(i?.stickerId).trim() : null, c = he(i?.gifUrl) ? String(i?.gifUrl).trim() : null;
			if (!a || !o && !s && !c) return J({ error: "Escribe un comentario, sticker o GIF." }, 400);
			let l = "";
			if (o) {
				let e = me(o, 280);
				if (!e.ok) return J({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos." : e.blockedReason === "pii" ? "Por seguridad no publiques correos ni teléfonos." : "Por favor mantén un lenguaje respetuoso." }, 400);
				l = e.cleaned;
			}
			let f = (await e.getCommunityProfile({ userId: r.userId }))?.avatarSeed || B(r.userId), p = await e.createClubPostComment({
				postId: a,
				userId: r.userId,
				username: r.username,
				avatarSeed: f,
				body: l,
				stickerId: s,
				gifUrl: c
			});
			if (!p) return J({ error: "Publicación no encontrada." }, 404);
			let m = {
				type: "comment_created",
				comment: p.comment
			};
			if (d?.waitUntil ? d.waitUntil(W(u, m)) : W(u, m), l) {
				let t = ch(u, e, {
					surface: "club_comment",
					contentId: p.comment.id,
					userId: r.userId,
					username: r.username,
					body: l
				}).catch(() => void 0);
				d?.waitUntil && d.waitUntil(t);
			}
			if (p.postOwnerId && p.postOwnerId !== r.userId) {
				let e = d_(u, [p.postOwnerId], {
					title: `${r.username} comentó tu publicación`,
					body: l || "Te envió un sticker en el Club.",
					url: "/?tab=community",
					tag: `er-club-comment-${p.comment.id}`
				});
				d?.waitUntil && d.waitUntil(e);
			}
			return J({
				ok: !0,
				comment: p.comment
			}, 201);
		}
		if (h === "/api/club/posts/comments" && g === "DELETE") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión." }, 401);
			let r = f.searchParams.get("id")?.trim() || "";
			return r ? await e.deleteClubPostComment(r, t.userId) ? J({
				ok: !0,
				commentId: r
			}) : J({ error: "No encontrado." }, 404) : J({ error: "Falta id." }, 400);
		}
		if (h === "/api/club/posts/reactions" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Únete al Club para reaccionar." }, 401);
			if (!X(`clubreact:${r.userId}:${t}`)) return J({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let i = await n.json().catch(() => null), a = typeof i?.postId == "string" ? i.postId.trim() : "", o = i?.reaction;
			if (!a || !hi(o)) return J({ error: "Reacción inválida." }, 400);
			let s = await e.toggleClubPostReaction(a, r.userId, o), c = {
				type: "reaction_updated",
				postId: s.postId,
				reactions: s.reactions
			};
			return d?.waitUntil ? d.waitUntil(W(u, c)) : W(u, c), J(s);
		}
		if (h === "/api/club/shares" && g === "GET") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Únete al Club para ver tus audios recibidos." }, 401);
			let r = await e.listHiddenUserIds(t.userId);
			return J(await e.listDirectAudioShares(t.userId, r, 50));
		}
		if (h === "/api/club/shares" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Únete al Club para enviar audios a otros oyentes." }, 401);
			if (!X(`clubshare:${r.userId}:${t}`)) return J({ error: "Demasiados envíos seguidos. Espera un momento." }, 429);
			let i = await n.json().catch(() => null), a = Array.isArray(i?.toUserIds) ? i.toUserIds : typeof i?.toUserId == "string" ? [i.toUserId] : [], o = Array.from(new Set(a.filter((e) => typeof e == "string" && e.trim().length > 0).map((e) => e.trim()).filter((e) => e !== r.userId))).slice(0, 5), s = typeof i?.episodeId == "string" ? i.episodeId.trim().slice(0, 180) : "", c = typeof i?.episodeTitle == "string" ? i.episodeTitle.trim().slice(0, 200) : "", l = typeof i?.sagaId == "string" && i.sagaId.trim() ? i.sagaId.trim().slice(0, 160) : null, f = typeof i?.message == "string" ? tt(i.message.trim().slice(0, 220)) ?? "" : "", p = R(i?.stickerId) ? String(i?.stickerId).trim() : null;
			if (o.length === 0 || !s || !c) return J({ error: "Elige al menos un amigo y un audio válido." }, 400);
			let m = (await e.getCommunityProfile({ userId: r.userId }))?.avatarSeed || B(r.userId), h = [], g = [];
			for (let t of o) {
				if ((await e.listHiddenUserIds(t)).includes(r.userId)) continue;
				let n = await e.createDirectAudioShare({
					fromUserId: r.userId,
					fromUsername: r.username,
					fromAvatarSeed: m,
					toUserId: t,
					episodeId: s,
					episodeTitle: c,
					sagaId: l,
					message: f,
					stickerId: p
				});
				h.push(n), g.push(t);
				let i = {
					type: "direct_share",
					targetUserId: t,
					share: n
				};
				d?.waitUntil ? d.waitUntil(W(u, i)) : W(u, i);
			}
			if (g.length > 0) {
				let e = d_(u, g, {
					title: `${r.username} te compartió un audio`,
					body: f ? `«${c}» — ${f}` : `Escucha «${c}» en EnResumido`,
					url: `/?ep=${encodeURIComponent(s)}`,
					episodeId: s,
					tag: `er-share-${s}-${r.userId}`
				});
				d?.waitUntil && d.waitUntil(e);
			}
			return J({
				ok: !0,
				sentCount: h.length,
				shares: h
			}, 201);
		}
		if (h === "/api/club/shares/read" && g === "POST") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión." }, 401);
			let r = await n.json().catch(() => null), i = Array.isArray(r?.shareIds) ? r.shareIds.filter((e) => typeof e == "string") : void 0;
			return await e.markDirectAudioSharesRead(t.userId, i), J({ ok: !0 });
		}
		if (h === "/api/club/chat" && g === "GET") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Únete al Club para entrar al Chat Global." }, 401);
			let [r, i, a] = await Promise.all([
				e.listHiddenUserIds(t.userId),
				e.getUserSafetyStatus(t.userId),
				e.getLiveListenersByEpisode()
			]);
			return J({
				messages: await e.listGlobalChatMessages({
					viewerUserId: t.userId,
					hiddenUserIds: r,
					limit: 80
				}),
				onlineCount: Object.values(a).reduce((e, t) => e + Number(t || 0), 0),
				canChat: i.canUseVoice,
				blockedReason: i.blockedReason
			});
		}
		if (h === "/api/club/chat" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Únete al Club para enviar mensajes." }, 401);
			if (!X(`clubchat:${r.userId}:${t}`)) return J({ error: "Demasiados mensajes seguidos. Espera un momento." }, 429);
			let i = await e.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return J({
				error: i.blockedReason === "underage" ? "El Chat Global está reservado para mayores de 18 años." : i.blockedReason === "sanctioned-temp" || i.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo temporalmente por reportes de la comunidad." : "Confirma tu edad (+18) y normas de convivencia para entrar al Chat Global.",
				blockedReason: i.blockedReason
			}, 403);
			let a = await n.json().catch(() => null), o = typeof a?.body == "string" ? a.body.trim().slice(0, 320) : "", s = R(a?.stickerId) ? String(a?.stickerId).trim() : null, c = he(a?.gifUrl) ? String(a?.gifUrl).trim() : null;
			if (!o && !s && !c) return J({ error: "Escribe un mensaje o elige un sticker/GIF." }, 400);
			let l = Date.now(), f = uh.get(r.userId);
			if (f && l - f.at < 1500) return J({ error: "Espera un momento antes de enviar otro mensaje." }, 429);
			if (f && o && f.body === o && l - f.at < 15e3) return J({ error: "No repitas el mismo mensaje seguido." }, 429);
			let p = "";
			if (o) {
				let e = me(o, 320);
				if (!e.ok) return J({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en el Chat Global." : e.blockedReason === "pii" ? "Por seguridad no compartas correos ni teléfonos en el chat." : "Tu mensaje fue bloqueado por lenguaje ofensivo. Mantengamos el respeto." }, 400);
				p = e.cleaned;
			}
			let m = (await e.getCommunityProfile({ userId: r.userId }))?.avatarSeed || B(r.userId), h = await e.createGlobalChatMessage({
				userId: r.userId,
				username: r.username,
				avatarSeed: m,
				body: p,
				stickerId: s,
				gifUrl: c,
				replyToId: typeof a?.replyToId == "string" ? a.replyToId.trim() : null,
				replyToUsername: typeof a?.replyToUsername == "string" ? a.replyToUsername.trim() : null,
				replyToBody: typeof a?.replyToBody == "string" ? a.replyToBody.trim() : null,
				episodeId: typeof a?.episodeId == "string" ? a.episodeId.trim() : null,
				episodeTitle: typeof a?.episodeTitle == "string" ? a.episodeTitle.trim() : null
			});
			uh.set(r.userId, {
				at: l,
				body: o
			});
			let g = {
				type: "chat_message_created",
				message: h
			};
			if (d?.waitUntil ? d.waitUntil(W(u, g)) : W(u, g), p) {
				let t = ch(u, e, {
					surface: "club_chat",
					contentId: h.id,
					userId: r.userId,
					username: r.username,
					body: p,
					episodeId: h.episodeId,
					episodeTitle: h.episodeTitle
				}).catch(() => void 0);
				d?.waitUntil && d.waitUntil(t);
			}
			return J({
				ok: !0,
				message: h
			}, 201);
		}
		if (h === "/api/club/chat" && g === "DELETE") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión." }, 401);
			let r = f.searchParams.get("id")?.trim() || "";
			if (!r) return J({ error: "Falta id." }, 400);
			let i = z(t.username);
			if (!await e.deleteGlobalChatMessage(r, t.userId, i)) return J({ error: "No puedes borrar este mensaje." }, 404);
			let a = {
				type: "chat_message_deleted",
				messageId: r
			};
			return d?.waitUntil ? d.waitUntil(W(u, a)) : W(u, a), J({
				ok: !0,
				messageId: r
			});
		}
		if (h === "/api/club/chat/reactions" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Únete al Club para reaccionar." }, 401);
			if (!X(`clubchatreact:${r.userId}:${t}`)) return J({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let i = await n.json().catch(() => null), a = typeof i?.messageId == "string" ? i.messageId.trim() : "", o = i?.reaction;
			if (!a || !hi(o)) return J({ error: "Reacción inválida." }, 400);
			let s = await e.toggleGlobalChatReaction(a, r.userId, o), c = {
				type: "chat_reaction_updated",
				messageId: s.messageId,
				reactions: s.reactions
			};
			return d?.waitUntil ? d.waitUntil(W(u, c)) : W(u, c), J(s);
		}
	}
	if (h === "/api/stickers/search" && g === "GET") {
		if (!X(`stickers:${Y(n)}`)) return J({ error: "Demasiadas búsquedas seguidas. Espera un momento." }, 429);
		let e = u.GIPHY_API_KEY?.trim() || "";
		if (!e) return J({
			items: [],
			configured: !1
		});
		let t = f.searchParams.get("type") === "gifs" ? "gifs" : "stickers", r = (f.searchParams.get("q") || "").trim().slice(0, 50), i = `${t}:${r.toLowerCase()}`, a = lh.get(i);
		if (a && a.expiresAt > Date.now()) return J({
			items: a.items,
			cached: !0
		});
		let o = r ? `https://api.giphy.com/v1/${t}/search?api_key=${encodeURIComponent(e)}&q=${encodeURIComponent(r)}&limit=18&rating=pg&lang=es` : `https://api.giphy.com/v1/${t}/trending?api_key=${encodeURIComponent(e)}&limit=18&rating=pg`;
		try {
			let e = await fetch(o, { headers: { Accept: "application/json" } });
			if (!e.ok) return J({ items: [] });
			let t = ((await e.json()).data ?? []).map((e) => {
				let t = e.images?.fixed_width_small?.url || e.images?.fixed_width?.url || e.images?.preview_gif?.url || "", n = e.images?.fixed_width?.url || e.images?.downsized_medium?.url || t;
				return !he(t) || !he(n) ? null : {
					id: String(e.id || ""),
					title: String(e.title || "Sticker").slice(0, 80),
					previewUrl: t,
					url: n,
					width: Number(e.images?.fixed_width?.width || 200),
					height: Number(e.images?.fixed_width?.height || 200)
				};
			}).filter((e) => !!e);
			if (lh.set(i, {
				items: t,
				expiresAt: Date.now() + 6e4
			}), lh.size > 120) {
				let e = lh.keys().next().value;
				e && lh.delete(e);
			}
			return J({ items: t });
		} catch {
			return J({ items: [] });
		}
	}
	if (h === "/api/minigames" && g === "GET") {
		let e = q(u), t = await Z(n, u);
		if (f.searchParams.get("summary") === "1") {
			let [n, r] = await Promise.all([e.listEpisodeMinigameRecords(), t ? e.listUserMinigameScores(t.userId) : Promise.resolve({})]);
			return J({
				availableEpisodeIds: Object.values(n).filter((e) => e.status === "ready").map((e) => e.episodeId),
				myScores: r
			});
		}
		let r = f.searchParams.get("episodeId")?.trim() || "";
		if (!r) return J({ error: "Parámetro episodeId requerido." }, 400);
		let [i, a, o] = await Promise.all([
			e.getEpisodeMinigame(r),
			e.getEpisodeMinigameLeaderboard(r, 10),
			t ? e.listUserMinigameScores(t.userId) : Promise.resolve({})
		]);
		return J({
			episodeId: r,
			minigame: i,
			leaderboard: a,
			myScore: o[r] ?? null
		});
	}
	if (h === "/api/minigames/score" && g === "POST") {
		let e = await Z(n, u);
		if (!e) return J({ error: "Únete al Club para guardar tu puntaje." }, 401);
		let t = await n.json().catch(() => null), r = typeof t?.episodeId == "string" ? t.episodeId.trim().slice(0, 180) : "", i = typeof t?.score == "number" ? Math.floor(t.score) : -1, a = typeof t?.maxScore == "number" ? Math.floor(t.maxScore) : 0, o = typeof t?.bestStreak == "number" ? Math.floor(t.bestStreak) : 0;
		if (!r || i < 0 || a < 1 || a > 20) return J({ error: "Puntaje inválido." }, 400);
		let s = q(u), [c, l, f, p, m, h] = await Promise.all([
			s.saveEpisodeMinigameScore({
				episodeId: r,
				userId: e.userId,
				username: e.username,
				score: i,
				maxScore: a,
				bestStreak: o
			}),
			s.getEpisodeMinigameLeaderboard(r, 10),
			s.getUserMinigameStats(e.userId),
			s.getCommunityProfile({ userId: e.userId }),
			s.getPublicUserStats({ userId: e.userId }),
			s.getCommunityGrowthStats(e.userId)
		]), { level: g, badges: _ } = id({
			listenedCount: m?.recommendedEpisodeIds?.length ?? 0,
			streakDays: p?.streakDays ?? 0,
			minigamesPlayed: f.minigamesPlayed,
			perfectScores: f.perfectScores,
			clubPostsCount: f.clubPostsCount,
			commentsCount: m?.commentsCount ?? 0,
			sharesSentCount: f.sharesSentCount,
			referralsCount: h.myReferralCount,
			isHost: z(e.username)
		}), v = {
			type: "minigame_score",
			episodeId: r,
			entry: c.entry
		};
		return d?.waitUntil ? d.waitUntil(W(u, v)) : W(u, v), J({
			ok: !0,
			entry: c.entry,
			isNewBest: c.isNewBest,
			leaderboard: l,
			level: g,
			badges: _
		});
	}
	if (h.startsWith("/api/rooms/")) {
		let e = q(u), t = Y(n);
		if (h === "/api/rooms/invite" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para invitar oyentes." }, 401);
			if (!X(`roominv:${r.userId}:${t}`)) return J({ error: "Espera un momento antes de enviar más invitaciones." }, 429);
			let i = await Q(n), a = it(typeof i?.roomId == "string" ? i.roomId : null), o = V(i?.episodeId), s = ps(i?.episodeTitle), c = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a) return J({ error: "Código de sala inválido." }, 400);
			if (!o) return J({ error: "Episodio inválido." }, 400);
			if (!c || c.length > 120) return J({ error: "Usuario destino inválido." }, 400);
			if (c === r.userId) return J({ error: "No puedes invitarte a ti mismo." }, 400);
			let l = await e.getUserSafetyStatus(r.userId);
			if (!l.canUseVoice) return J({
				error: S(l),
				blockedReason: l.blockedReason
			}, 403);
			if (await e.isBlockedBetween(r.userId, c)) return J({ error: "No puedes invitar a este usuario." }, 403);
			let f = await e.getUserSafetyStatus(c);
			if (f.blockedReason === "underage" || f.blockedReason === "sanctioned-temp" || f.blockedReason === "sanctioned-permanent") return J({ error: "Este oyente no tiene habilitadas las salas ni el chat en vivo en este momento." }, 403);
			let p = (await e.getCommunityProfile({ userId: r.userId }).catch(() => null))?.avatarSeed || B(r.userId || r.username), m = await e.createRoomInvite({
				roomId: a,
				episodeId: o,
				episodeTitle: s || "un resumen",
				fromUserId: r.userId,
				fromUsername: r.username,
				fromAvatarSeed: p,
				toUserId: c
			}), h = (await e.listPushSubscriptionsByUserIds([c])).filter((e) => e.socialEnabled !== !1).length > 0;
			if (h && G(u)) {
				let e = d_(u, [c], {
					title: "🎧 Te invitaron a escuchar juntos",
					body: `${r.username} quiere escuchar «${s || "un resumen"}» contigo en vivo.`,
					url: `/?ep=${encodeURIComponent(o)}&room=${encodeURIComponent(a)}&inv=${encodeURIComponent(m.id)}`,
					episodeId: o,
					tag: `er-room-${a}`
				}).catch(() => void 0);
				d?.waitUntil ? d.waitUntil(e) : await e;
			}
			return J({
				ok: !0,
				invite: m,
				targetHasPush: h
			}, 201);
		}
		if (h === "/api/rooms/invites" && g === "GET") {
			let t = await Z(n, u);
			return t ? J({ invites: await e.listPendingRoomInvites(t.userId) }) : J({ error: "Inicia sesión para ver tus invitaciones." }, 401);
		}
		if (h === "/api/rooms/invites/respond" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para responder a la invitación." }, 401);
			if (!X(`roomresp:${r.userId}:${t}`)) return J({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await Q(n), a = typeof i?.inviteId == "string" ? i.inviteId.trim() : "", o = i?.action === "accept" || i?.action === "decline" ? i.action : null;
			if (!a || a.length > 80) return J({ error: "Invitación inválida." }, 400);
			if (!o) return J({ error: "Acción inválida." }, 400);
			let s = o === "accept" ? "accepted" : "declined", c = await e.respondRoomInvite(a, r.userId, s);
			return c ? J({
				ok: !0,
				invite: c
			}) : J({ error: "Invitación no encontrada." }, 404);
		}
		if (h === "/api/rooms/public" && g === "GET") {
			let t = await Z(n, u);
			if (t) return (await e.getUserSafetyStatus(t.userId)).blockedReason === "underage" ? J({ rooms: [] }) : J({ rooms: await e.listActivePublicRooms(t.userId) });
			let r = await e.listActivePublicRooms(null);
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
		if (h === "/api/rooms/public" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para abrir una sala pública." }, 401);
			if (!X(`pubroom:${r.userId}:${t}`)) return J({ error: "Demasiadas actualizaciones. Espera un momento." }, 429);
			let i = await e.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return J({
				error: S(i),
				blockedReason: i.blockedReason
			}, 403);
			let a = await Q(n), o = it(typeof a?.roomId == "string" ? a.roomId : null), s = V(a?.episodeId), c = ps(a?.episodeTitle), l = function(e) {
				return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 70) : "";
			}(a?.topic), d = Number.isFinite(Number(a?.peerCount)) ? Number(a?.peerCount) : 1, f = !!a?.isLocked;
			if (!o || !s) return J({ error: "Datos de sala inválidos." }, 400);
			let p = (await e.getCommunityProfile({ userId: r.userId }).catch(() => null))?.avatarSeed || B(r.userId || r.username);
			return J({
				ok: !0,
				room: await e.upsertPublicRoom({
					roomId: o,
					hostUserId: r.userId,
					hostUsername: r.username,
					hostAvatarSeed: p,
					episodeId: s,
					episodeTitle: c || "EnResumido",
					topic: l,
					peerCount: d,
					isLocked: f
				})
			});
		}
		if (h === "/api/rooms/public" && g === "DELETE") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión para cerrar tu sala." }, 401);
			let r = it(f.searchParams.get("roomId"));
			return r ? (await e.closePublicRoom(r, t.userId), J({ ok: !0 })) : J({ error: "Código de sala inválido." }, 400);
		}
		if (h === "/api/rooms/chat-notify" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para enviar avisos de sala." }, 401);
			if (!X(`roomchat:${r.userId}:${t}`)) return J({ error: "Demasiados avisos seguidos. Espera un momento." }, 429);
			let i = await e.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return J({
				error: S(i),
				blockedReason: i.blockedReason
			}, 403);
			let a = await Q(n), o = it(typeof a?.roomId == "string" ? a.roomId : null);
			if (!o) return J({ error: "Código de sala inválido." }, 400);
			let s = V(a?.episodeId) ?? "", c = ps(a?.episodeTitle) || "tu sala en vivo", l = tt(a?.messagePreview);
			if (!l) return J({ error: "Mensaje inválido." }, 400);
			let f = l.length > 110 ? `${l.slice(0, 107).trimEnd()}...` : l, p = Array.isArray(a?.recipientUserIds) ? a.recipientUserIds : [], m = [], h = /* @__PURE__ */ new Set();
			for (let e of p) {
				if (typeof e != "string") continue;
				let t = e.trim();
				if (!(!t || t.length > 120 || t === r.userId || h.has(t)) && (h.add(t), m.push(t), m.length >= 50)) break;
			}
			if (m.length === 0) return J({
				ok: !0,
				notified: 0
			});
			let g = (await Promise.all(m.map(async (t) => await e.isBlockedBetween(r.userId, t) ? null : t))).filter((e) => !!e);
			if (g.length > 0 && G(u)) {
				let e = s ? `/?ep=${encodeURIComponent(s)}&room=${encodeURIComponent(o)}` : `/?room=${encodeURIComponent(o)}`, t = d_(u, g, {
					title: `💬 ${r.username} en Sala ${o}`,
					body: `«${f}» · ${c}`,
					url: e,
					episodeId: s || void 0,
					tag: `er-room-chat-${o}`
				}).catch(() => void 0);
				d?.waitUntil ? d.waitUntil(t) : await t;
			}
			return J({
				ok: !0,
				notified: g.length
			});
		}
		return J({ error: "Ruta de sala no encontrada." }, 404);
	}
	if (h.startsWith("/api/safety/")) {
		let e = q(u), t = Y(n);
		if (h === "/api/safety/status" && g === "GET") {
			let t = await Z(n, u);
			if (!t) return J({ error: "Inicia sesión para ver tu estado de seguridad." }, 401);
			let [r, i] = await Promise.all([e.getUserSafetyStatus(t.userId), e.listBlockedUsers(t.userId)]);
			return J({
				safety: r,
				blockedUsers: i,
				isAdmin: z(t.username)
			});
		}
		if (h === "/api/safety/consent" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para verificar tu edad." }, 401);
			if (!X(`consent:${r.userId}:${t}`)) return J({ error: "Espera un momento antes de volver a intentar." }, 429);
			let i = await Q(n), a = Number(i?.birthYear), o = Number(i?.birthMonth), s = Number(i?.birthDay), c = !!i?.acceptTerms, l = dt(a, o, s);
			if (l === null) return J({ error: "Ingresa una fecha de nacimiento válida." }, 400);
			let d = l >= 18;
			if (d && !c) return J({ error: "Debes confirmar tu mayoría de edad y aceptar las normas de convivencia." }, 400);
			let f = await x(t, fr(u.LOYVERSE_API_TOKEN || "enresumido")), p = n.headers.get("User-Agent") ?? "", m = await e.saveSafetyConsent({
				userId: r.userId,
				isAdult: d,
				birthYear: a,
				birthMonth: o,
				birthDay: s,
				termsVersion: at,
				ipHash: f,
				userAgent: p
			});
			return m.ok ? J({
				ok: !0,
				safety: m.safety
			}) : J({ error: m.error }, 403);
		}
		if (h === "/api/safety/block" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para bloquear usuarios." }, 401);
			if (!X(`block:${r.userId}:${t}`)) return J({ error: "Espera un momento antes de continuar." }, 429);
			let i = await Q(n), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "", o = i?.action === "unblock" ? "unblock" : "block", s = typeof i?.reason == "string" ? i.reason.trim().slice(0, 80) : "";
			return !a || a.length > 120 ? J({ error: "Usuario inválido." }, 400) : a === r.userId ? J({ error: "No puedes bloquearte a ti mismo." }, 400) : o === "unblock" ? (await e.unblockUser(r.userId, a), J({
				ok: !0,
				blocked: !1
			})) : (await e.blockUser(r.userId, a, s), J({
				ok: !0,
				blocked: !0
			}));
		}
		if (h === "/api/safety/report" && g === "POST") {
			let r = await Z(n, u);
			if (!r) return J({ error: "Inicia sesión para reportar usuarios." }, 401);
			if (!X(`report:${r.userId}:${t}`)) return J({ error: "Demasiados reportes seguidos. Espera un momento." }, 429);
			let i = await Q(n), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "", o = typeof i?.targetUsername == "string" ? i.targetUsername.replace(/\s+/g, " ").trim().slice(0, 40) : "Oyente", s = i?.reason, c = function(e) {
				return typeof e == "string" ? e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim().slice(0, 240) : "";
			}(i?.details), l = it(typeof i?.roomId == "string" ? i.roomId : null), f = V(i?.episodeId);
			if (!a || a.length > 120) return J({ error: "Usuario a reportar inválido." }, 400);
			if (a === r.userId) return J({ error: "No puedes reportarte a ti mismo." }, 400);
			if (!function(e) {
				return typeof e == "string" && ut.has(e);
			}(s)) return J({ error: "Selecciona un motivo de reporte válido." }, 400);
			let p = await e.createUserReport({
				reporterId: r.userId,
				reporterUsername: r.username,
				reportedUserId: a,
				reportedUsername: o || "Oyente",
				reason: s,
				details: c,
				roomId: l,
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
					`Detalles: ${e.details ? K(e.details) : "(sin nota adicional)"}`,
					`Sala: ${e.roomId || "N/A"} | Episodio: ${e.episodeId || "N/A"}`,
					`Reportes únicos en ventana: ${e.uniqueReportersInWindow}/10 (Histórico: ${e.totalUniqueReporters})`,
					`Sanción automática: ${e.sanctionTriggered ? `ACTIVADA → Modo Solo (${e.sanctionDurationLabel})` : "Aún no alcanzada"}`,
					"Auto-ocultado: Sí (bloqueo automático aplicado al reportar)",
					`País/Ciudad CF: ${r} / ${i}`
				].join("\n");
			}({
				reportId: p.reportId,
				reporterUsername: r.username,
				reporterId: r.userId,
				reportedUsername: o || "Oyente",
				reportedUserId: a,
				reasonId: s,
				details: c,
				roomId: l,
				episodeId: f,
				uniqueReportersInWindow: p.uniqueReportersInWindow,
				totalUniqueReporters: p.totalUniqueReporters,
				sanctionTriggered: p.sanctionTriggered,
				sanctionDurationLabel: p.sanctionDurationLabel,
				request: n
			}), h = !1;
			return u.DISABLE_BUG_FORWARDING ? h = !0 : d?.waitUntil ? (d.waitUntil(C(m).then(() => void 0)), h = !0) : h = await C(m), J({
				ok: !0,
				reportId: p.reportId,
				autoBlocked: p.autoBlocked,
				uniqueReportersInWindow: p.uniqueReportersInWindow,
				sanctionTriggered: p.sanctionTriggered,
				sanctionDurationLabel: p.sanctionDurationLabel,
				forwarded: h,
				...u.DISABLE_BUG_FORWARDING ? { preview: m } : {}
			}, 201);
		}
		return J({ error: "Ruta de seguridad no encontrada." }, 404);
	}
	if (h.startsWith("/api/admin/")) {
		let e = (await u1(n, u, { failClosed: !0 })).session;
		if (!e) return J({ error: "Autenticación requerida." }, 401);
		if (!z(e.username)) return J({ error: "Acceso exclusivo para administración." }, 403);
		let t = q(u);
		if (h === "/api/admin/reports" && g === "GET") return J({ reports: await t.listRecentReportsForAdmin(60) });
		if (h === "/api/admin/sanction" && g === "POST") {
			let e = await Q(n), r = typeof e?.targetUserId == "string" ? e.targetUserId.trim() : "", i = e?.mode, a = typeof e?.reason == "string" && e.reason.trim() ? e.reason.trim().slice(0, 180) : "Acción de moderación manual";
			return !r || r.length > 120 ? J({ error: "Usuario inválido." }, 400) : i !== "solo-30d" && i !== "solo-60d" && i !== "permanent" && i !== "clear" ? J({ error: "Modo de sanción inválido." }, 400) : J({
				ok: !0,
				safety: await t.applyAdminSanction(r, i, a)
			});
		}
		return J({ error: "Ruta de administración no encontrada." }, 404);
	}
	if (h === "/api/account/taste") {
		let e = await Z(n, u);
		if (!e) return J({ error: "Inicia sesión para sincronizar tus gustos." }, 401);
		let t = q(u);
		if (g === "GET") {
			let n = await t.getUserTasteProfile(e.userId);
			return J({ profile: n ? JSON.parse(n) : null });
		}
		if (g === "POST") {
			let r = Y(n);
			if (!X(`taste:${e.userId}:${r}`)) return J({ error: "Demasiadas sincronizaciones seguidas." }, 429);
			let i = ms((await Q(n))?.profile);
			return i ? (await t.saveUserTasteProfile(e.userId, i), J({ ok: !0 })) : J({ error: "Perfil de gustos inválido." }, 400);
		}
		return J({ error: "Método no permitido." }, 405);
	}
	if (!_) return h.startsWith("/api/auth/") || h.startsWith("/api/account/") ? J({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : J({ error: "Ruta API no encontrada." }, 404);
	let w = fr(_, u.SESSION_SECRET);
	try {
		if (h === "/api/auth/continue" && g === "POST") {
			let e = await Q(n);
			if (!e) return J({ error: "Solicitud inválida." }, 400);
			let t = nn(String(e.username ?? "")), r = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!rn(t)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!sn(r)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = an(t), a = `cont:${Y(n)}:${i}`;
			if (!r1(a) || !s1(i)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let o = on(t), s = q(u), c = await ui(_, o), l = await s.getUsernameOwner(i);
			if (c) {
				if (!await dr(r, c.customer_code)) return J({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${t.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				l1(a), c1(i);
				let e = ar();
				await s.setActiveSession(c.id, e), await s.claimUsername(i, c.id, c.name);
				let n = await mr({
					cid: c.id,
					u: i,
					name: c.name,
					sid: e,
					exp: Date.now() + ir * 1e3
				}, w);
				return await s.upsertCommunityProfile({
					userId: c.id,
					username: c.name
				}).catch(() => void 0), J({
					user: d1(c),
					created: !1
				}, 200, { setCookie: ei(n, v) });
			}
			if (l) return J({ error: "Ese nombre de usuario ya está registrado. Elige otro nombre único." }, 409);
			let d = f1(e.initialHistory), f = await fi(_, {
				name: t,
				email: o,
				customer_code: await ur(r),
				note: fn(d),
				total_points: d.listened.length
			});
			if (!await s.claimUsername(i, f.id, f.name)) return J({ error: "Ese nombre de usuario acaba de ser tomado. Elige otro nombre único." }, 409);
			l1(a), c1(i);
			let p = ar();
			await s.setActiveSession(f.id, p);
			let m = await mr({
				cid: f.id,
				u: i,
				name: f.name,
				sid: p,
				exp: Date.now() + ir * 1e3
			}, w);
			await s.upsertCommunityProfile({
				userId: f.id,
				username: f.name
			}).catch(() => void 0);
			let h = typeof e.referralCode == "string" ? e.referralCode.trim().slice(0, 40) : "";
			if (h) {
				let e = await x(Y(n), w);
				await s.recordReferral({
					referrerCode: h,
					invitedUserId: f.id,
					invitedUsername: f.name,
					ipHash: e
				}).catch(() => void 0);
			}
			return J({
				user: d1(f),
				created: !0
			}, 201, { setCookie: ei(m, v) });
		}
		if (h === "/api/auth/register" && g === "POST") {
			let e = await Q(n);
			if (!e) return J({ error: "Solicitud inválida." }, 400);
			let t = nn(String(e.username ?? "")), r = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!rn(t)) return J({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!sn(r)) return J({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = an(t), a = `reg:${Y(n)}:${i}`;
			if (!r1(a)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let o = on(t), s = q(u), c = await s.getUsernameOwner(i);
			if (await ui(_, o) || c) return J({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave o elige otro." }, 409);
			let l = f1(e.initialHistory), d = await fi(_, {
				name: t,
				email: o,
				customer_code: await ur(r),
				note: fn(l),
				total_points: l.listened.length
			});
			if (!await s.claimUsername(i, d.id, d.name)) return J({ error: "Ese nombre de usuario acaba de ser tomado. Elige otro nombre único." }, 409);
			l1(a), c1(i);
			let f = ar();
			await s.setActiveSession(d.id, f);
			let p = await mr({
				cid: d.id,
				u: i,
				name: d.name,
				sid: f,
				exp: Date.now() + ir * 1e3
			}, w);
			await s.upsertCommunityProfile({
				userId: d.id,
				username: d.name
			}).catch(() => void 0);
			let m = typeof e.referralCode == "string" ? e.referralCode.trim().slice(0, 40) : "";
			if (m) {
				let e = await x(Y(n), w);
				await s.recordReferral({
					referrerCode: m,
					invitedUserId: d.id,
					invitedUsername: d.name,
					ipHash: e
				}).catch(() => void 0);
			}
			return J({ user: d1(d) }, 201, { setCookie: ei(p, v) });
		}
		if (h === "/api/auth/login" && g === "POST") {
			let e = await Q(n);
			if (!e) return J({ error: "Solicitud inválida." }, 400);
			let t = nn(String(e.username ?? "")), r = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!rn(t) || !sn(r)) return J({ error: "Usuario o clave incorrectos." }, 401);
			let i = an(t), a = `login:${Y(n)}:${i}`;
			if (!r1(a) || !s1(i)) return J({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let o = await ui(_, on(t)), s = o ? await dr(r, o.customer_code) : !1;
			if (!o || !s) return J({ error: "Usuario o clave incorrectos." }, 401);
			l1(a), c1(i);
			let c = q(u), l = ar();
			await c.setActiveSession(o.id, l), await c.claimUsername(i, o.id, o.name);
			let d = await mr({
				cid: o.id,
				u: i,
				name: o.name,
				sid: l,
				exp: Date.now() + ir * 1e3
			}, w);
			return await c.upsertCommunityProfile({
				userId: o.id,
				username: o.name
			}).catch(() => void 0), J({ user: d1(o) }, 200, { setCookie: ei(d, v) });
		}
		if (h === "/api/account/me" && g === "GET") {
			let e = _r(n.headers.get("cookie"));
			if (!e) return J({
				authenticated: !1,
				user: null
			});
			let t = await hr(e, w);
			if (!t) return J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: ti(v) });
			if (t.sid) {
				let e = await q(u).getActiveSessionId(t.cid);
				if (e && e !== t.sid) return J({
					authenticated: !1,
					user: null,
					sessionReplaced: !0,
					code: "SESSION_REPLACED",
					message: "Tu cuenta se abrió en otro dispositivo. Por seguridad solo se permite 1 sesión activa a la vez."
				}, 200, { setCookies: ti(v) });
			}
			let r = await di(_, t.cid);
			return r ? (await q(u).upsertCommunityProfile({
				userId: r.id,
				username: r.name,
				markActive: !1
			}).catch(() => void 0), J({
				authenticated: !0,
				user: d1(r)
			})) : J({
				authenticated: !1,
				user: null
			}, 200, { setCookies: ti(v) });
		}
		if (h === "/api/account/sync" && g === "POST") {
			let e = _r(n.headers.get("cookie")), t = e ? await hr(e, w) : null;
			if (!t) return J({ error: "Sesión no válida o expirada." }, 401);
			if (t.sid) {
				let e = await q(u).getActiveSessionId(t.cid);
				if (e && e !== t.sid) return J({
					error: "Tu cuenta se abrió en otro dispositivo. Por seguridad solo se permite 1 sesión activa a la vez.",
					sessionReplaced: !0,
					code: "SESSION_REPLACED"
				}, 401, { setCookies: ti(v) });
			}
			let r = await Q(n);
			if (!r) return J({ error: "Solicitud inválida." }, 400);
			let i = await di(_, t.cid);
			if (!i) return J({ error: "La cuenta ya no existe." }, 401, { setCookies: ti(v) });
			let a = pn(i.note), o = Array.isArray(r.listened) ? mn(a.listened, cn(r.listened)) : a.listened, s = Array.isArray(r.downloaded) ? mn(a.downloaded, cn(r.downloaded)) : a.downloaded, c = Array.isArray(r.saved) ? cn(r.saved) : a.saved, l = +(r.incrementPoints === 1), d = typeof i.total_points == "number" && Number.isFinite(i.total_points) ? Math.max(0, Math.round(i.total_points)) : a.listened.length, f = Math.max(d + l, o.length), p = fn({
				listened: o,
				saved: c,
				downloaded: s
			}), m = await fi(_, {
				id: i.id,
				name: i.name,
				email: i.email || on(i.name),
				customer_code: i.customer_code,
				note: p,
				total_points: f
			});
			return await q(u).upsertCommunityProfile({
				userId: m.id,
				username: m.name
			}).catch(() => void 0), J({ user: d1(m) });
		}
		return J({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof L ? J({ error: e.message }, e.status) : J({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var m1 = { async fetch(e, t, n) {
	let r = new URL(e.url);
	if (r.pathname.startsWith("/api/")) return p1(e, t, n);
	let i = e.method === "GET" || e.method === "HEAD";
	if (i && r.pathname === "/sitemap.xml") {
		let t;
		try {
			let e = await $(!1), n = iu(e.episodes);
			t = uu(e.episodes, n, r.origin);
		} catch {
			t = uu([], [], r.origin);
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
			let t = await $(!1);
			if (a) {
				let n = t.episodes.find((e) => e.id === a);
				if (n) {
					let t = await i.text(), a = hu(r.searchParams.get("t")), o = r.searchParams.get("room"), s = td(t, n, r.origin, a, o), c = new Headers(i.headers);
					return c.set("Content-Type", "text/html; charset=utf-8"), c.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e.method === "HEAD" ? null : s, {
						status: 200,
						headers: c
					});
				}
			} else if (o) {
				let n = iu(t.episodes).find((e) => e.id === o);
				if (n) {
					let t = nd(await i.text(), n, r.origin), a = new Headers(i.headers);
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
export { m1 as default };
