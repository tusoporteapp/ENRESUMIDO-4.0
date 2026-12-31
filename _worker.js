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
function ee(e) {
	if (!e) return "";
	let t = k(e.trim());
	try {
		let e = new URL(t);
		return e.protocol === "https:" || e.protocol === "http:" ? e.toString() : "";
	} catch {
		return "";
	}
}
function A(e) {
	return e ? k(k(e).replace(/<\s*(script|style)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "").replace(/<\s*br\s*\/?>/gi, "\n").replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi, "\n\n").replace(/<[^>]*>/g, "")).replace(/\r\n/g, "\n").split(/\n{2,}/).map((e) => e.replace(/\s+/g, " ").trim()).filter((e) => e.length > 0) : [];
}
function te(e) {
	if (!e) return 0;
	let t = e.trim();
	if (/^\d+$/.test(t)) return Number.parseInt(t, 10);
	let n = t.split(":").map((e) => Number.parseInt(e, 10));
	return n.some((e) => Number.isNaN(e) || e < 0) ? 0 : n.length === 3 ? n[0] * 3600 + n[1] * 60 + n[2] : n.length === 2 ? n[0] * 60 + n[1] : 0;
}
function ne(e) {
	return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function j(e) {
	switch (ne(e)) {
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
function re(e) {
	let t = e.trim();
	if (!t) return {
		category: null,
		cleanTitle: ""
	};
	let n = t.match(/^\s*\[([^\]]{3,20})\]\s*(?:[-–—:|]\s*)?(.+)$/u);
	if (n) {
		let e = j(n[1]), t = n[2].trim();
		if (e && t) return {
			category: e,
			cleanTitle: t
		};
	}
	let r = t.match(/^\s*([\p{L}]{3,20})\s*[-–—|:]\s*(.+)$/u);
	if (r) {
		let e = j(r[1]), t = r[2].trim();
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
function M(e) {
	let t = null, n = [];
	for (let r of e) {
		let e = r;
		e = e.replace(/Categor[ií]a\s*:\s*([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/giu, (e, n) => {
			let r = j(n);
			return r ? (t ||= r, " ") : e;
		}), e = e.replace(/(^|\s)#([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/gu, (e, n, r) => {
			let i = j(r);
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
function ie(e) {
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
function ae(e, t) {
	let n = re(e).category;
	if (n) return n;
	let r = M([t]).category;
	if (r) return r;
	let i = (e) => ` ${ne(e)} `, a = i(e), o = i(`${e} ${t}`), s = [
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
function N(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${n}>`, "i"), i = e.match(r);
	return i ? function(e) {
		let t = e.trim(), n = t.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
		return n ? n[1] : t;
	}(i[1]).trim() : "";
}
function oe(e, t, n) {
	let r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = RegExp(`<${r}[^>]*\\b${i}=["']([^"']+)["'][^>]*\\/?>`, "i"), o = e.match(a);
	return o ? o[1].trim() : "";
}
function se(e, t = D) {
	let n = e.match(/<channel>([\s\S]*?)<\/channel>/i), r = n ? n[1] : e, i = r.search(/<item[\s>]/i), a = i >= 0 ? r.slice(0, i) : r, o = k(N(a, "title") || "EnResumido"), s = A(N(a, "description") || N(a, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", c = ee(oe(a, "itunes:image", "href")) || ee(N(a, "url")), l = {
		title: o,
		description: s,
		author: k(N(a, "itunes:author") || N(a, "author") || "EnResumido"),
		language: N(a, "language") || "es",
		link: ee(N(a, "link")),
		imageUrl: c,
		feedUrl: t,
		lastUpdated: N(a, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, u = [...r.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], d = u.length, f = [];
	return u.forEach((e, t) => {
		let n = e[1], r = k(N(n, "title")), i = ee(oe(n, "enclosure", "url"));
		if (!r || !i) return;
		let a = oe(n, "enclosure", "type") || "audio/mp4", o = Number.parseInt(oe(n, "enclosure", "length") || "0", 10), s = A(N(n, "description") || N(n, "itunes:summary")), { category: u, cleanTitle: p } = re(r), { category: m, cleanParagraphs: h } = M(s), { sagaTitle: g, cleanedParagraphs: _ } = ie(h), v = te(N(n, "itunes:duration")), y = [];
		for (let e of n.matchAll(/<psc:chapter\b([^>]*)\/?>(?:<\/psc:chapter>)?/gi)) {
			let t = e[1], n = t.match(/\bstart=["']([^"']+)["']/i)?.[1] ?? "", r = t.match(/\btitle=["']([^"']+)["']/i)?.[1] ?? "", i = S(n), a = k(r).trim();
			i !== null && a.length >= 3 && y.push({
				startSeconds: i,
				title: a
			});
		}
		let b = w(y, v), { chapters: x, cleanedParagraphs: C } = T(_, v), E = b.length >= 2 ? b : x, D = C.join(" "), O = u ?? m ?? ae(p, D), ne = k(N(n, "guid")) || `ep-${t + 1}`, j = N(n, "pubDate"), se = j ? Date.parse(j) : NaN, P = Number.isNaN(se) ? 0 : se, ce = ee(oe(n, "itunes:image", "href")) || c, F = ee(N(n, "link")), le = k(N(n, "dc:creator") || l.author || "EnResumido");
		f.push({
			id: ne,
			editionNumber: d - t,
			title: p,
			summary: D,
			paragraphs: C.length > 0 ? C : [D || "Resumen en audio de EnResumido."],
			audioUrl: i,
			audioType: a,
			audioBytes: Number.isFinite(o) ? o : 0,
			imageUrl: ce,
			episodeUrl: F,
			pubDate: j,
			pubTimestamp: P,
			durationSeconds: v,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(v),
			author: le,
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
// src/utils/audioUtils.ts
var P = [
	"Todos",
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Espiritualidad",
	"Estudio",
	"Libros",
	"Blogs"
];
function ce(e) {
	if (!Number.isFinite(e) || e < 0) return "00:00";
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = String(r).padStart(2, "0"), o = String(i).padStart(2, "0");
	return n > 0 ? `${n}:${a}:${o}` : `${a}:${o}`;
}
var F = 12, le = 64, ue = /\b(?:como\s+(?:una?\s+)?)?(?:ia|ai|inteligencia\s+artificial|gemini|chatgpt|openai|modelo\s+de\s+lenguaje|bot|algoritmo)\b/gi;
function de(e, t) {
	return typeof e == "string" ? e.replace(ue, "").replace(/\s+/g, " ").replace(/^[\s.,;:"«»"'—–-]+|[\s,;:"«»"'—–-]+$/g, "").trim().slice(0, t).trim() : "";
}
function fe(e) {
	if (!e || !e.episodeId || !Number.isFinite(e.startSeconds) || !Number.isFinite(e.endSeconds)) return !1;
	let t = e.endSeconds - e.startSeconds;
	return !(t < F || t > le || typeof e.hookTitle != "string" || e.hookTitle.trim().length < 6 || typeof e.quote != "string" || e.quote.trim().length < 12);
}
function pe(e) {
	let t = [e.summary, ...e.paragraphs ?? []];
	for (let e of t) {
		if (typeof e != "string") continue;
		let t = de(e, 220);
		if (t.length < 18) continue;
		let n = t.split(/(?<=[.!?])\s+/)[0] || t, r = n.length > 148 ? `${n.slice(0, 145).replace(/\s+\S*$/, "").trim()}…` : n;
		if (r.length >= 14) return r;
	}
	return "Descubre cómo arranca este resumen en EnResumido.";
}
function me(e, t) {
	let n = Array.isArray(t) ? t.filter(fe) : [];
	return n.length > 0 && n[0].startSeconds < 15 ? [n[0]] : [function(e) {
		let t = Number.isFinite(e.durationSeconds) && e.durationSeconds > 0 ? Math.floor(e.durationSeconds) : 58, n = Math.min(58, Math.max(15, t));
		return {
			episodeId: e.id,
			startSeconds: 0,
			endSeconds: n,
			hookTitle: "Inicio del episodio",
			quote: pe(e),
			updatedAt: 1
		};
	}(e)];
}
// server/clipCaptionsService.ts
var he = 512, ge = 35e5;
function _e(e) {
	if (typeof Buffer < "u") return Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString("base64");
	let t = 8192, n = "";
	for (let r = 0; r < e.byteLength; r += t) {
		let i = e.subarray(r, Math.min(e.byteLength, r + t));
		n += String.fromCharCode(...i);
	}
	return btoa(n);
}
function ve(e) {
	return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9.]/g, "");
}
function ye(e) {
	let t = [];
	for (let n = 0; n < e.length; n += 1) {
		let r = e[n], i = ve(r.word), a = n + 1 < e.length ? ve(e[n + 1].word) : "", o = n + 2 < e.length ? ve(e[n + 2].word) : "", s = n + 3 < e.length ? ve(e[n + 3].word) : "";
		if (i === "vea" && a === "en" && /resumido/.test(o)) {
			let i = /[.!?]$/.test(e[n + 2].word) ? "." : "", a = Number(((r.start + r.end) / 2).toFixed(3));
			t.push({
				word: "ve",
				start: r.start,
				end: a
			}), t.push({
				word: "a",
				start: a,
				end: e[n + 1].end
			}), t.push({
				word: `enresumido.com${i}`,
				start: e[n + 2].start,
				end: e[n + 2].end
			}), n += 2;
		} else if (i === "en" && /^resumidos?$/.test(a) && o === "punto" && /^com\.?$/.test(s)) {
			let i = /[.!?]$/.test(e[n + 3].word) ? "." : "";
			t.push({
				word: `enresumido.com${i}`,
				start: r.start,
				end: e[n + 3].end
			}), n += 3;
		} else if (/^enresumidos?$/.test(i) && a === "punto" && /^com\.?$/.test(o)) {
			let i = /[.!?]$/.test(e[n + 2].word) ? "." : "";
			t.push({
				word: `enresumido.com${i}`,
				start: r.start,
				end: e[n + 2].end
			}), n += 2;
		} else if (i === "en" && /^resumidos?\.com\.?$/.test(a)) {
			let i = /[.!?]$/.test(e[n + 1].word) ? "." : "";
			t.push({
				word: `enresumido.com${i}`,
				start: r.start,
				end: e[n + 1].end
			}), n += 1;
		} else if (/^enresumidos?$/.test(i) && /^\.com\.?$/.test(a)) {
			let i = /[.!?]$/.test(e[n + 1].word) ? "." : "";
			t.push({
				word: `enresumido.com${i}`,
				start: r.start,
				end: e[n + 1].end
			}), n += 1;
		} else if (/^enresumidos?\.com\.?$/.test(i) || /^resumidos?\.com\.?$/.test(i)) {
			let e = /[.!?]$/.test(r.word) ? "." : "";
			t.push({
				word: `enresumido.com${e}`,
				start: r.start,
				end: r.end
			});
		} else t.push({
			word: r.word,
			start: r.start,
			end: r.end
		});
	}
	return t;
}
async function be(e) {
	let t = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(e.apiKey)}`, n = [
		"Transcribe exactamente en español lo que dice el locutor en este audio.",
		"Devuelve únicamente un JSON válido con el arreglo {\"words\":[{\"word\":\"...\",\"start\":0.12,\"end\":0.45}]} usando tiempos aproximados en segundos.",
		"No omitas palabras, no inventes texto y no añadas explicaciones ni bloques markdown.",
		e.initialPrompt ? `Contexto de nombres propios: ${e.initialPrompt.slice(0, 220)}` : ""
	].filter(Boolean).join("\n"), r = await fetch(t, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			contents: [{
				role: "user",
				parts: [{ text: n }, { inlineData: {
					mimeType: "audio/mp4",
					data: _e(e.audioBytes)
				} }]
			}],
			generationConfig: {
				temperature: .1,
				responseMimeType: "application/json"
			}
		})
	});
	if (!r.ok) return {
		words: [],
		duration: 0,
		source: "none"
	};
	let i = (await r.json().catch(() => null))?.candidates?.[0]?.content?.parts?.[0]?.text || "";
	if (!i) return {
		words: [],
		duration: 0,
		source: "none"
	};
	let a = null;
	try {
		a = JSON.parse(i);
	} catch {
		let e = i.indexOf("{"), t = i.lastIndexOf("}");
		if (e >= 0 && t > e) try {
			a = JSON.parse(i.slice(e, t + 1));
		} catch {
			a = null;
		}
	}
	let o = [];
	if (Array.isArray(a?.words)) for (let e of a.words) {
		let t = String(e?.word || "").trim(), n = Number(e?.start), r = Number(e?.end);
		t && Number.isFinite(n) && Number.isFinite(r) && o.push({
			word: t,
			start: Number(Math.max(0, n).toFixed(3)),
			end: Number(Math.max(n + .04, r).toFixed(3))
		});
	}
	if (o.length === 0) return {
		words: [],
		duration: 0,
		source: "none"
	};
	let s = ye(o);
	return {
		words: s,
		duration: Number(s[s.length - 1].end.toFixed(3)),
		source: "gemini"
	};
}
async function xe(e) {
	if (e.audioBytes.byteLength < he || e.audioBytes.byteLength > ge) return {
		words: [],
		duration: 0,
		source: "none"
	};
	if (e.env.AI && typeof e.env.AI.run == "function") try {
		let t = await e.env.AI.run("@cf/openai/whisper-large-v3-turbo", {
			audio: _e(e.audioBytes),
			language: "es",
			task: "transcribe",
			initial_prompt: e.initialPrompt.slice(0, 320)
		}), n = [];
		if (Array.isArray(t?.segments)) {
			for (let e of t.segments) if (Array.isArray(e.words)) for (let t of e.words) {
				let e = String(t.word || "").trim(), r = Number(t.start), i = Number(t.end);
				e && Number.isFinite(r) && Number.isFinite(i) && n.push({
					word: e,
					start: Number(Math.max(0, r).toFixed(3)),
					end: Number(Math.max(r + .04, i).toFixed(3))
				});
			}
		}
		if (n.length === 0 && Array.isArray(t?.words)) for (let e of t.words) {
			let t = String(e.word || "").trim(), r = Number(e.start), i = Number(e.end);
			t && Number.isFinite(r) && Number.isFinite(i) && n.push({
				word: t,
				start: Number(Math.max(0, r).toFixed(3)),
				end: Number(Math.max(r + .04, i).toFixed(3))
			});
		}
		if (n.length > 0) {
			let e = ye(n), r = Number(t?.transcription_info?.duration || 0);
			return {
				words: e,
				duration: Number((Number.isFinite(r) && r > 0 ? r : e[e.length - 1].end).toFixed(3)),
				source: "whisper"
			};
		}
	} catch {}
	let t = (e.env.GEMINI_API_KEY || "").trim();
	if (t) try {
		return await be({
			audioBytes: e.audioBytes,
			initialPrompt: e.initialPrompt,
			apiKey: t
		});
	} catch {
		return {
			words: [],
			duration: 0,
			source: "none"
		};
	}
	return {
		words: [],
		duration: 0,
		source: "none"
	};
}
// server/mp4Slicer.ts
var Se = 2097152, I = 5e6, Ce = 524288, we = 614400, Te = new TextEncoder();
function Ee(e, t) {
	return String.fromCharCode(e[t], e[t + 1], e[t + 2], e[t + 3]);
}
function et(e, t, n) {
	for (let r = 0; r < 4; r += 1) e[t + r] = n.charCodeAt(r) & 255;
}
function L(e, t) {
	let n = new Uint8Array(8 + t.length);
	return new DataView(n.buffer, n.byteOffset, n.byteLength).setUint32(0, n.length, !1), et(n, 4, e), n.set(t, 8), n;
}
function tt(e, t, n, r) {
	let i = new Uint8Array(4 + r.length);
	return i[0] = t & 255, i[1] = n >>> 16 & 255, i[2] = n >>> 8 & 255, i[3] = n & 255, i.set(r, 4), L(e, i);
}
function nt(e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function rt(e, t = 0, n = e.length) {
	let r = [], i = new DataView(e.buffer, e.byteOffset, e.byteLength), a = t;
	for (; a + 8 <= n;) {
		let t = i.getUint32(a, !1), o = Ee(e, a + 4), s = 8;
		if (t === 1) {
			if (a + 16 > n) break;
			let e = i.getBigUint64(a + 8, !1);
			t = Number(e), s = 16;
		} else t === 0 && (t = n - a);
		if (!Number.isFinite(t) || t < s) break;
		let c = a + t;
		if (c > n) {
			r.push({
				type: o,
				offset: a,
				headerSize: s,
				size: t,
				dataOffset: a + s,
				endOffset: c
			});
			break;
		}
		r.push({
			type: o,
			offset: a,
			headerSize: s,
			size: t,
			dataOffset: a + s,
			endOffset: c
		}), a = c;
	}
	return r;
}
function it(e, t, n, r) {
	for (let i of rt(e, t, n)) if (i.type === r && i.endOffset <= n) return i;
	return null;
}
function at(e) {
	let t = it(e, 0, e.length, "moov"), n = t ? t.dataOffset : 0, r = t ? t.endOffset : e.length, i = rt(e, n, r), a = i.find((e) => e.type === "mvhd" && e.endOffset <= r);
	if (!a) throw Error("MP4 moov missing mvhd box");
	for (let t of i) {
		if (t.type !== "trak" || t.endOffset > r) continue;
		let n = it(e, t.dataOffset, t.endOffset, "tkhd"), i = it(e, t.dataOffset, t.endOffset, "mdia");
		if (!n || !i) continue;
		let o = it(e, i.dataOffset, i.endOffset, "hdlr");
		if (!o || o.dataOffset + 12 > o.endOffset || Ee(e, o.dataOffset + 8) !== "soun") continue;
		let s = it(e, i.dataOffset, i.endOffset, "mdhd"), c = it(e, i.dataOffset, i.endOffset, "minf");
		if (!s || !c) continue;
		let l = it(e, c.dataOffset, c.endOffset, "dinf"), u = it(e, c.dataOffset, c.endOffset, "smhd"), d = it(e, c.dataOffset, c.endOffset, "stbl");
		if (!d) continue;
		let f = it(e, d.dataOffset, d.endOffset, "stsd"), p = it(e, d.dataOffset, d.endOffset, "stts"), m = it(e, d.dataOffset, d.endOffset, "stsc"), h = it(e, d.dataOffset, d.endOffset, "stsz"), g = it(e, d.dataOffset, d.endOffset, "stco"), _ = it(e, d.dataOffset, d.endOffset, "co64");
		if (!f || !p || !m || !h || !g && !_) throw Error("MP4 audio stbl missing required sample table box");
		let v = new DataView(e.buffer, e.byteOffset, e.byteLength), y = e[s.dataOffset], b = y === 1 ? v.getUint32(s.dataOffset + 20, !1) : v.getUint32(s.dataOffset + 12, !1), x = y === 1 ? Number(v.getBigUint64(s.dataOffset + 24, !1)) : v.getUint32(s.dataOffset + 16, !1);
		if (!b || b <= 0) throw Error("Invalid audio timescale in mdhd");
		let S = v.getUint32(p.dataOffset + 4, !1), C = [];
		for (let e = 0; e < S; e += 1) {
			let t = p.dataOffset + 8 + e * 8;
			if (t + 8 > p.endOffset) break;
			C.push({
				count: v.getUint32(t, !1),
				delta: v.getUint32(t + 4, !1)
			});
		}
		let w = v.getUint32(m.dataOffset + 4, !1), T = [];
		for (let e = 0; e < w; e += 1) {
			let t = m.dataOffset + 8 + e * 12;
			if (t + 12 > m.endOffset) break;
			T.push({
				firstChunk: v.getUint32(t, !1),
				samplesPerChunk: v.getUint32(t + 4, !1),
				sampleDescriptionIndex: v.getUint32(t + 8, !1)
			});
		}
		let E = [];
		if (g) {
			let e = v.getUint32(g.dataOffset + 4, !1);
			for (let t = 0; t < e; t += 1) {
				let e = g.dataOffset + 8 + t * 4;
				if (e + 4 > g.endOffset) break;
				E.push(v.getUint32(e, !1));
			}
		} else if (_) {
			let e = v.getUint32(_.dataOffset + 4, !1);
			for (let t = 0; t < e; t += 1) {
				let e = _.dataOffset + 8 + t * 8;
				if (e + 8 > _.endOffset) break;
				E.push(Number(v.getBigUint64(e, !1)));
			}
		}
		let D = v.getUint32(h.dataOffset + 4, !1), O = v.getUint32(h.dataOffset + 8, !1), k = Array(O);
		if (D > 0) k.fill(D);
		else for (let e = 0; e < O; e += 1) {
			let t = h.dataOffset + 12 + e * 4;
			if (t + 4 > h.endOffset) throw Error("Truncated stsz sample table");
			k[e] = v.getUint32(t, !1);
		}
		let ee = l ? e.slice(l.offset, l.endOffset) : L("dinf", tt("dref", 0, 0, (() => {
			let e = /* @__PURE__ */ new Uint8Array(16);
			return new DataView(e.buffer).setUint32(0, 1, !1), e.set(tt("url ", 0, 1, /* @__PURE__ */ new Uint8Array()), 4), e;
		})())), A = u ? e.slice(u.offset, u.endOffset) : tt("smhd", 0, 0, /* @__PURE__ */ new Uint8Array(4));
		return {
			mvhdRaw: e.slice(a.offset, a.endOffset),
			tkhdRaw: e.slice(n.offset, n.endOffset),
			mdhdRaw: e.slice(s.offset, s.endOffset),
			hdlrRaw: e.slice(o.offset, o.endOffset),
			dinfRaw: ee,
			smhdRaw: A,
			stsdRaw: e.slice(f.offset, f.endOffset),
			timescale: b,
			durationTicks: x,
			stts: C,
			stsc: T,
			chunkOffsets: E,
			sampleSizes: k,
			sampleCount: O
		};
	}
	throw Error("No audio track (hdlr=soun) found in MP4 moov");
}
function ot(e, t, n, r = I) {
	if (e.sampleCount <= 0 || e.chunkOffsets.length <= 0 || e.stsc.length <= 0) throw Error("Audio track has no samples to slice");
	let i = Math.max(0, t), a = Math.max(i + 1, n), o = Math.floor(i * e.timescale), s = Math.ceil(a * e.timescale), c = 0, l = 0, u = -1, d = -1, f = 0, p = [];
	for (let t of e.stts) {
		if (l >= e.sampleCount) break;
		let n = Math.min(t.count, e.sampleCount - l), r = t.delta, i = c + n * r;
		if (u === -1 && i > o) {
			let e = r > 0 ? Math.floor((o - c) / r) : 0, t = Math.max(0, Math.min(n - 1, e));
			u = l + t, f = c + t * r;
		}
		if (u !== -1) {
			let e = Math.max(l, u) - l, t = n - e, i = c + e * r;
			for (; t > 0;) {
				let e = l + (n - t);
				if (p.push(r), d = e, i += r, --t, i >= s) break;
			}
			if (i >= s) break;
		}
		c = i, l += n;
	}
	if (u === -1 || d < u || p.length === 0) throw Error("Requested clip range is outside audio track bounds");
	let m = [], h = 0, g = 0, _ = 1e400, v = 0, y = 0;
	for (let t = 0; t < e.chunkOffsets.length; t += 1) {
		let n = t + 1;
		for (; g + 1 < e.stsc.length && e.stsc[g + 1].firstChunk <= n;) g += 1;
		let r = e.stsc[g].samplesPerChunk, i = Math.min(e.sampleCount, h + r);
		if (i > u && h <= d) {
			let n = e.chunkOffsets[t];
			for (let t = h; t < i; t += 1) {
				let r = e.sampleSizes[t];
				t >= u && t <= d && (m.push({
					index: t,
					offset: n,
					size: r,
					delta: p[t - u]
				}), n < _ && (_ = n), n + r > v && (v = n + r), y += r), n += r;
			}
		}
		if ((h = i) > d) break;
	}
	if (m.length === 0 || !Number.isFinite(_)) throw Error("Could not resolve sample byte offsets for requested clip");
	let b = v - _;
	if (b <= 0 || b > r || y > r) throw Error(`Clip byte span (${b}) exceeds limit (${r})`);
	let x = 0;
	for (let e of m) x += e.delta;
	return {
		firstSample: u,
		lastSample: d,
		samples: m,
		minByteOffset: _,
		maxByteOffset: v,
		totalPayloadBytes: y,
		durationTicks: x,
		actualStartSeconds: f / e.timescale,
		actualEndSeconds: (f + x) / e.timescale
	};
}
function st(e, t) {
	let n = e.slice(), r = new DataView(n.buffer, n.byteOffset, n.byteLength), i = n[8], a = i === 1 ? r.getUint32(28, !1) : r.getUint32(20, !1), o = Math.max(1, Math.round(t * (a || 1e3)));
	return i === 1 ? r.setBigUint64(32, BigInt(o), !1) : r.setUint32(24, o >>> 0, !1), n;
}
function ct(e) {
	let t = [];
	for (let n of e) {
		let e = t[t.length - 1];
		e && e.delta === n.delta ? e.count += 1 : t.push({
			count: 1,
			delta: n.delta
		});
	}
	let n = new Uint8Array(4 + t.length * 8), r = new DataView(n.buffer, n.byteOffset, n.byteLength);
	r.setUint32(0, t.length, !1);
	for (let e = 0; e < t.length; e += 1) r.setUint32(4 + e * 8, t[e].count, !1), r.setUint32(8 + e * 8, t[e].delta, !1);
	return tt("stts", 0, 0, n);
}
function lt(e) {
	let t = /* @__PURE__ */ new Uint8Array(16), n = new DataView(t.buffer, t.byteOffset, t.byteLength);
	return n.setUint32(0, 1, !1), n.setUint32(4, 1, !1), n.setUint32(8, e, !1), n.setUint32(12, 1, !1), tt("stsc", 0, 0, t);
}
function ut(e) {
	let t = new Uint8Array(8 + e.length * 4), n = new DataView(t.buffer, t.byteOffset, t.byteLength);
	n.setUint32(0, 0, !1), n.setUint32(4, e.length, !1);
	for (let t = 0; t < e.length; t += 1) n.setUint32(8 + t * 4, e[t].size, !1);
	return tt("stsz", 0, 0, t);
}
function dt(e, t) {
	let n = Te.encode(t.trim()), r = new Uint8Array(8 + n.length), i = new DataView(r.buffer, r.byteOffset, r.byteLength);
	return i.setUint32(0, 1, !1), i.setUint32(4, 0, !1), r.set(n, 8), L(e, L("data", r));
}
function ft(e) {
	let t = [];
	e.hookTitle && e.hookTitle.trim() && t.push(dt("©nam", e.hookTitle)), t.push(dt("©ART", "EnResumido")), e.episodeTitle && e.episodeTitle.trim() && t.push(dt("©alb", e.episodeTitle)), e.coverJpegBytes && e.coverJpegBytes.length > 4 && t.push(function(e) {
		let t = new Uint8Array(8 + e.length), n = new DataView(t.buffer, t.byteOffset, t.byteLength);
		return n.setUint32(0, 13, !1), n.setUint32(4, 0, !1), t.set(e, 8), L("covr", L("data", t));
	}(e.coverJpegBytes));
	let n = /* @__PURE__ */ new Uint8Array(25);
	return et(n, 4, "mdir"), et(n, 8, "appl"), L("udta", tt("meta", 0, 0, nt([tt("hdlr", 0, 0, n), L("ilst", nt(t))])));
}
function pt(e) {
	let { layout: t, plan: n, downloadedBytes: r, downloadedBaseOffset: i } = e, a = new Uint8Array(n.totalPayloadBytes), o = 0;
	for (let e of n.samples) {
		let t = e.offset - i, n = t + e.size;
		if (t < 0 || n > r.length) throw Error("Sample bytes outside downloaded range buffer");
		a.set(r.subarray(t, n), o), o += e.size;
	}
	let s = n.durationTicks / t.timescale, c = new DataView(t.mvhdRaw.buffer, t.mvhdRaw.byteOffset, t.mvhdRaw.byteLength), l = t.mvhdRaw[8] === 1 ? c.getUint32(28, !1) : c.getUint32(20, !1), u = function() {
		let e = /* @__PURE__ */ new Uint8Array(20);
		return et(e, 0, "M4A "), et(e, 8, "M4A "), et(e, 12, "mp42"), et(e, 16, "isom"), L("ftyp", e);
	}(), d = st(t.mvhdRaw, s), f = function(e, t, n) {
		let r = e.slice(), i = new DataView(r.buffer, r.byteOffset, r.byteLength), a = r[8], o = Math.max(1, Math.round(n * (t || 1e3)));
		return a === 1 ? i.setBigUint64(36, BigInt(o), !1) : i.setUint32(28, o >>> 0, !1), r;
	}(t.tkhdRaw, l, s), p = function(e, t) {
		let n = e.slice(), r = new DataView(n.buffer, n.byteOffset, n.byteLength), i = n[8], a = Math.max(1, Math.round(t));
		return i === 1 ? r.setBigUint64(32, BigInt(a), !1) : r.setUint32(24, a >>> 0, !1), n;
	}(t.mdhdRaw, n.durationTicks), m = ct(n.samples), h = lt(n.samples.length), g = ut(n.samples), _ = ft({
		hookTitle: e.hookTitle,
		episodeTitle: e.episodeTitle,
		coverJpegBytes: e.coverJpegBytes
	}), v = (e) => {
		let n = function(e) {
			let t = /* @__PURE__ */ new Uint8Array(8), n = new DataView(t.buffer, t.byteOffset, t.byteLength);
			return n.setUint32(0, 1, !1), n.setUint32(4, e >>> 0, !1), tt("stco", 0, 0, t);
		}(e), r = L("stbl", nt([
			t.stsdRaw,
			m,
			h,
			g,
			n
		])), i = L("minf", nt([
			t.smhdRaw,
			t.dinfRaw,
			r
		])), a = L("mdia", nt([
			p,
			t.hdlrRaw,
			i
		])), o = L("trak", nt([f, a]));
		return L("moov", nt([
			d,
			o,
			_
		]));
	}, y = v(0);
	return nt([
		u,
		v(u.length + y.length + 8),
		L("mdat", a)
	]);
}
async function mt(e, t, n, r) {
	let i = await r(e, {
		method: "GET",
		headers: {
			Range: `bytes=${t}-${n}`,
			"User-Agent": "EnResumidoClipSlicer/1.0"
		},
		redirect: "follow"
	});
	if (!i.ok && i.status !== 206) throw Error(`Range request failed with HTTP ${i.status}`);
	let a = await i.arrayBuffer();
	return new Uint8Array(a);
}
async function ht(e, t = fetch, n = Se) {
	let r = await mt(e, 0, 524287, t), i = rt(r, 0, r.length).find((e) => e.type === "moov");
	if (i) {
		if (i.size > n) throw Error(`MP4 moov box too large (${i.size} bytes)`);
		return i.endOffset <= r.length ? r.slice(i.offset, i.endOffset) : mt(e, i.offset, i.offset + i.size - 1, t);
	}
	let a = await t(e, {
		method: "HEAD",
		headers: { "User-Agent": "EnResumidoClipSlicer/1.0" },
		redirect: "follow"
	}), o = Number.parseInt(a.headers.get("content-length") || "", 10);
	if (!Number.isFinite(o) || o <= Ce) throw Error("Could not locate MP4 moov atom");
	let s = await mt(e, Math.max(0, o - we), o - 1, t), c = rt(s, 0, s.length).find((e) => e.type === "moov");
	if (!c || c.endOffset > s.length) throw Error("Could not locate moov atom at end of MP4");
	return s.slice(c.offset, c.endOffset);
}
async function gt(e) {
	let t = e.fetchImpl ?? fetch, n = at(await ht(e.audioUrl, t, e.maxMoovBytes ?? Se)), r = ot(n, e.startSeconds, e.endSeconds, e.maxClipBytes ?? I);
	return {
		bytes: pt({
			layout: n,
			plan: r,
			downloadedBytes: await mt(e.audioUrl, r.minByteOffset, r.maxByteOffset - 1, t),
			downloadedBaseOffset: r.minByteOffset,
			hookTitle: e.hookTitle,
			episodeTitle: e.episodeTitle,
			coverJpegBytes: e.coverJpegBytes
		}),
		actualStartSeconds: r.actualStartSeconds,
		actualEndSeconds: r.actualEndSeconds,
		durationSeconds: r.durationTicks / n.timescale
	};
}
// src/utils/moderationFilter.ts
var _t = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/|onlyfans\.com|discord\.gg\/)\S+/gi, vt = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, yt = /(^|[^\d])((?:\+?\d[\s\-().]*){8,15})(?!\d)/g, bt = {
	4: "a",
	"@": "a",
	3: "e",
	1: "i",
	"!": "i",
	0: "o",
	$: "s",
	5: "s",
	7: "t"
}, xt = /* @__PURE__ */ new Set(/* @__PURE__ */ "hijueputa.hijueputas.hijodeputa.hijosdeputa.hp.hpta.hptas.malparido.malparida.malparidos.malparidas.gonorrea.gonorreas.pirobo.pirobos.carechimba.chimba.marica.maricas.maricon.maricones.maricona.puta.puto.putas.putos.putita.putito.pendejo.pendeja.pendejos.pendejas.cabron.cabrona.cabrones.cabronas.verga.vergas.vergazo.chinga.chingar.chingada.chingado.chingon.pinche.cono.joder.jodido.jodida.mierda.mierdas.estupido.estupida.estupidos.estupidas.idiota.idiotas.imbecil.imbeciles.zorra.zorras.perra.perras.bastardo.bastarda.bastardos.culero.culera.cagada.cagar.carajo.mamaguevo.mamahuevo.weon.huevon.guevon.boludo.pelotudo.conchudo.conchetumare.ctm.chupapija.pija.pajero.gilipollas.capullo.subnormal.retrasado.retrasada.tarado.tarada.soplapollas.polla.chocho.follar.tetas.pene.picha.careverga.mamon.mamona.culiao.culia.chupalo.comemierda.fuck.fucking.fucker.fuckers.fck.fuk.fking.motherfucker.motherfucking.mf.stfu.wtf.bitch.bitches.asshole.assholes.shit.shitty.bullshit.dick.dickhead.pussy.cunt.slut.whore.bastard.nigger.nigga.faggot.fag.retard.retarded.cock.cocksucker.dumbass.jackass.prick.wanker.twat.kys.porra.caralho.buceta.putaria.fdp.merda.viado.arrombado.arrombada.corno.otario.otaria.babaca.cuzao.desgracado.desgracada.piranha.vagabunda.vagabundo.cacete.foder.foda.pau.boquete.putain.merde.connard.connasse.salope.encule.enculer.bordel.batard.nique.niquer.fdp.bite.couille.couilles.chier.conne.petasse.pd.cazzo.merda.stronzo.stronza.vaffanculo.puttana.troia.bastardo.coglione.coglioni.figa.minchia.fanculo.cretino.testadicazzo.cornuto.frocio.scheisse.scheiss.arschloch.hurensohn.ficken.fick.fotze.schlampe.wichser.idiot.missgeburt.bastard.schwuchtel.hure".split(".")), St = /* @__PURE__ */ "hijueputa.hijodeputa.tomarnocu.malparido.malparida.gonorrea.carechimba.motherfucker.asshole.vaffanculo.hurensohn.arschloch.conchetumare.comemierda.hpta.fuck.puta.puto.mierda.bitch.cunt.nigger.faggot.caralho.putain.stronzo.scheisse".split(".");
function Ct(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function wt(e) {
	let t = Ct(e).toLowerCase(), n = "";
	for (let e of t) bt[e] ? n += bt[e] : /[a-z]/.test(e) && (n += e);
	return n.replace(/([a-z])\1{2,}/g, "$1$1").replace(/([a-z])\1+/g, "$1");
}
function Tt(e) {
	let t = Ct(e).toLowerCase(), n = "";
	for (let e of t) bt[e] ? n += bt[e] : /[a-z]/.test(e) && (n += e);
	return n.replace(/([a-z])\1{2,}/g, "$1$1");
}
function Et(e, t = 280) {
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
	if (_t.test(n)) return _t.lastIndex = 0, {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "spam"
	};
	if (_t.lastIndex = 0, vt.test(n) || yt.test(n)) return vt.lastIndex = 0, yt.lastIndex = 0, {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "pii"
	};
	vt.lastIndex = 0, yt.lastIndex = 0;
	let r = !1, i = n.split(/(\s+)/).map((e) => {
		if (/^\s+$/.test(e)) return e;
		let t = e.replace(/^[^A-Za-zÀ-ÿ0-9@$!]+|[^A-Za-zÀ-ÿ0-9@$!]+$/g, "");
		if (!t) return e;
		let n = Tt(t), i = wt(t);
		return n && xt.has(n) || i && xt.has(i) ? (r = !0, "***") : e;
	});
	if (r) return {
		ok: !1,
		cleaned: "",
		censored: !0,
		blockedReason: "profanity"
	};
	let a = i.join("").slice(0, t).trim(), o = function(e) {
		return Ct(e).toLowerCase().split("").map((e) => bt[e] ?? e).join("").replace(/[^a-z]/g, "");
	}(a);
	if (o.length >= 4 && St.some((e) => o.includes(e))) {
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
function en(e) {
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
function tn(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\s+/g, " ").trim();
	return t.length < 2 ? null : t.slice(0, 180);
}
var nn = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/)\S+/gi, rn = /\b(hijueputa|hpta|malparid[oa]s?|gonorrea|pirobo|carechimba|marica|maric[oó]n|put[oa]s?|pendej[oa]s?|cabr[oó]n(?:es)?|verga|chinga(?:r|da|do)?|coño|joder|mierda|est[uú]pid[oa]s?|idiota|imb[eé]cil|zorra|fuck(?:ing|er)?|bitch|asshole|motherfucker|shit)\b/gi;
function an(e) {
	let t = tn(e);
	if (!t) return null;
	let n = t.replace(nn, "[enlace bloqueado]").trim();
	if (n === "[enlace bloqueado]" || n.length < 2) return null;
	let r = Et(n, 180);
	return r.ok ? r.cleaned.replace(rn, "***").slice(0, 180) : n.replace(rn, "***").slice(0, 180);
}
var on = [
	"🔥",
	"🤯",
	"🧠",
	"❤️",
	"😂",
	"👏"
], sn = /^[A-Z2-9]{6,12}$/;
new Set(on);
function cn(e) {
	if (!e) return null;
	let t = e.trim().toUpperCase();
	return sn.test(t) ? t : null;
}
// src/utils/safety.ts
var ln = "v1.0-2026", un = 2592e6, dn = 5184e6, fn = 24e4, pn = [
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
], mn = new Set(pn.map((e) => e.id));
function hn(e, t, n, r = /* @__PURE__ */ new Date()) {
	if (!Number.isInteger(e) || !Number.isInteger(t) || !Number.isInteger(n)) return null;
	let i = r.getUTCFullYear();
	if (e < 1900 || e > i || t < 1 || t > 12 || n < 1 || n > 31) return null;
	let a = new Date(Date.UTC(e, t - 1, n));
	if (a.getUTCFullYear() !== e || a.getUTCMonth() !== t - 1 || a.getUTCDate() !== n || a.getTime() > r.getTime()) return null;
	let o = i - e, s = r.getUTCMonth() + 1, c = r.getUTCDate();
	return (s < t || s === t && c < n) && --o, o >= 0 && o <= 130 ? o : null;
}
function gn(e) {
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
		voiceBannedUntil: e.nowMs + un,
		durationLabel: "30 días"
	} : n === 2 ? {
		triggered: !0,
		strikeCount: 2,
		permanent: !1,
		voiceBannedUntil: e.nowMs + dn,
		durationLabel: "60 días"
	} : {
		triggered: !0,
		strikeCount: n,
		permanent: !0,
		voiceBannedUntil: null,
		durationLabel: "permanente"
	};
}
function _n(e, t = Date.now()) {
	return e ? !!(e.permanent || typeof e.voiceBannedUntil == "number" && e.voiceBannedUntil > t) : !1;
}
function vn(e, t = Date.now()) {
	if (!e) return "";
	if (e.permanent) return "permanente";
	if (typeof e.voiceBannedUntil != "number" || e.voiceBannedUntil <= t) return "";
	let n = e.voiceBannedUntil - t, r = Math.ceil(n / 864e5);
	return r <= 1 ? "menos de 1 día" : `${r} días`;
}
// src/utils/loyalty.ts
var yn = 255, bn = /^[\p{L}\p{N}._\- ]{3,24}$/u, xn = /^\d{4}$/, Sn = [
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
function Cn(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = Sn[0];
	for (let e of Sn) t >= e.min && (n = e);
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
function wn(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function Tn(e) {
	let t = wn(e);
	return bn.test(t);
}
function En(e) {
	let t = wn(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = wn(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function er(e) {
	return `u.${En(e)}@enresumido.app`;
}
function tr(e) {
	return typeof e == "string" && xn.test(e);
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
	for (; i.length > yn;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = ar(t, n, r);
	}
	return i.slice(0, yn);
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
var lr = new TextEncoder(), ur = new TextDecoder(), dr = 1e5, fr = 4, pr = 18, mr = "enresumido_session", hr = `__Host-${mr}`, gr = 2592e3;
function _r() {
	if (typeof crypto < "u" && typeof crypto.randomUUID == "function") return crypto.randomUUID().replace(/-/g, "").slice(0, 24);
	let e = /* @__PURE__ */ new Uint8Array(12);
	return crypto.getRandomValues(e), vr(e).slice(0, 24);
}
function vr(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function yr(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function br(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function xr(e, t) {
	let n = await crypto.subtle.importKey("raw", lr.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: dr,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
function Sr() {
	let e = /* @__PURE__ */ new Uint8Array(9);
	return crypto.getRandomValues(e), `np:${vr(e)}`;
}
function Cr(e) {
	return typeof e == "string" && e.trim().startsWith("v1:");
}
async function wr(e) {
	let t = new Uint8Array(fr);
	crypto.getRandomValues(t);
	let n = await xr(e, t);
	return `v1:${vr(t)}:${vr(n)}`;
}
async function Tr(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = yr(n[1]), r = yr(n[2]);
		return t.length !== fr || r.length !== pr ? !1 : br(await xr(e, t), r);
	} catch {
		return !1;
	}
}
function Er(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function ei(e) {
	return crypto.subtle.importKey("raw", lr.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function ti(e, t) {
	let n = vr(lr.encode(JSON.stringify(e))), r = await ei(t), i = await crypto.subtle.sign("HMAC", r, lr.encode(n));
	return `${n}.${vr(new Uint8Array(i))}`;
}
async function ni(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await ei(t);
		if (!br(yr(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, lr.encode(e))))) return null;
		let a = JSON.parse(ur.decode(yr(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function ri(e, t) {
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
function ii(e, t) {
	return e ? t ? ri(e, t) : ri(e, "__Host-enresumido_session") ?? ri(e, "enresumido_session") : null;
}
function ai(e, t) {
	let n = [
		`${t ? hr : mr}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${gr}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function oi(e) {
	let t = [`${mr}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${hr}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var si = "https://api.loyverse.com/v1.0", ci = 1e4, li = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, ui = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function di(e) {
	let t = e?.trim();
	if (!t) throw new ui(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function fi(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function pi(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new ui(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !li.test(n)) throw new ui(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = fi(e.id, 128), a = fi(e.phone_number, 32), o = fi(e.note, 255), s = fi(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function mi(e) {
	return e === 401 || e === 403 ? new ui(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new ui(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new ui(400, "Los datos enviados no son válidos.") : new ui(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function hi(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(ci)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new ui(504, "Tiempo de espera agotado al conectar con el servidor.") : new ui(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function gi(e, t, n = fetch) {
	let r = di(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !li.test(i)) throw new ui(400, "El correo electrónico no tiene un formato válido.");
	let a = await hi(n, `${si}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw mi(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function _i(e, t, n = fetch) {
	let r = di(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new ui(400, "Identificador de cliente inválido.");
	let a = await hi(n, `${si}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw mi(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function vi(e, t, n = fetch) {
	let r = di(e), i = pi(t), a = await hi(n, `${si}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw mi(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new ui(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
var yi = new Map([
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
function bi(e) {
	return typeof e == "string" && yi.has(e.trim());
}
var xi = new Set([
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
function Si(e) {
	return typeof e == "string" && xi.has(e.trim());
}
// src/utils/episodeTranscripts.ts
var Ci = 24, wi = 220, Ti = 12;
function R(e) {
	return e.replace(/\binteligencia\s+artificial\b/gi, "herramientas digitales").replace(/\bIA\b/g, "").replace(/\bAI\b/g, "").replace(/\s{2,}/g, " ").trim();
}
function Ei(e) {
	if (typeof e != "string") return "";
	let t = R(e.replace(/[\r\n\t]+/g, " "));
	return t.length >= Ti ? t : "";
}
function ea(e) {
	if (!e || typeof e != "string") return [];
	try {
		let t = JSON.parse(e);
		if (!Array.isArray(t)) return [];
		let n = [];
		for (let e of t.slice(0, Ci)) {
			if (!e || typeof e != "object") continue;
			let t = e, r = typeof t.heading == "string" ? R(t.heading).trim() : "", i = (Array.isArray(t.paragraphs) ? t.paragraphs : []).map((e) => Ei(e)).filter((e) => !!e);
			if (!r || i.length === 0) continue;
			let a = typeof t.startSeconds == "number" && Number.isFinite(t.startSeconds) ? Math.max(0, Math.floor(t.startSeconds)) : 0, o = typeof t.pullQuote == "string" ? R(t.pullQuote).slice(0, wi).trim() : "";
			n.push(o ? {
				heading: r,
				startSeconds: a,
				pullQuote: o,
				paragraphs: i
			} : {
				heading: r,
				startSeconds: a,
				paragraphs: i
			});
		}
		return n;
	} catch {
		return [];
	}
}
// src/utils/communityReadings.ts
var ta = /* @__PURE__ */ new Set([
	"python",
	"javascript",
	"html",
	"sql"
]), na = 18, ra = 24, ia = 4, aa = 3, oa = 4, sa = 20, ca = 200;
function la(e) {
	if (!e || typeof e != "object") return;
	let t = e, n = ua(t.imageUrl);
	if (!n) return;
	let r = R(typeof t.caption == "string" ? t.caption : "").replace(/\s+/g, " ").trim().slice(0, 220), i = R(typeof t.credit == "string" ? t.credit : "").replace(/\s+/g, " ").trim().slice(0, 110), a = R(typeof t.alt == "string" ? t.alt : "").replace(/\s+/g, " ").trim().slice(0, 180);
	return {
		imageUrl: n,
		caption: r || "Ilustración de contexto del capítulo.",
		credit: i || "Fuente: Archivo abierto",
		...a ? { alt: a } : {}
	};
}
function ua(e) {
	if (typeof e != "string") return;
	let t = e.trim();
	if (!(!t || t.length > 500) && /^https:\/\//i.test(t)) try {
		let e = new URL(t);
		return e.protocol === "https:" ? e.toString() : void 0;
	} catch {}
}
function da(e) {
	switch (e) {
		case "Películas":
		case "Series": return "slate";
		case "Documentales": return "ocean";
		case "Historia":
		case "Biografías": return "gold";
		case "Espiritualidad": return "plum";
		case "Estudio": return "forest";
		case "Blogs": return "ocean";
		default: return "terracotta";
	}
}
function fa(e) {
	switch (e) {
		case "Películas":
		case "Series": return "film";
		case "Documentales": return "compass";
		case "Historia":
		case "Biografías": return "flame";
		case "Espiritualidad": return "spark";
		case "Estudio": return "owl";
		case "Blogs": return "spark";
		default: return "book";
	}
}
function pa(e) {
	return e.replace(/\([^)]*\)/g, " ").replace(/\[[^\]]*\]/g, " ").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
var ma = /* @__PURE__ */ new Set([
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
	"en",
	"y",
	"o",
	"a",
	"por",
	"para",
	"con",
	"su",
	"sus",
	"al",
	"que"
]), ha = /^(?:\d+|ii|iii|iv|v|vi)$/;
function ga(e) {
	return e.split(/\s+/).filter((e) => (e.length >= 2 || /^\d+$/.test(e)) && !ma.has(e));
}
function _a(e) {
	return e.split(/\s+/).filter((e) => ha.test(e));
}
function va(e, t) {
	if (!e || !t) return !1;
	let n = _a(e), r = _a(t);
	if (n.length !== r.length || n.some((e, t) => e !== r[t])) return !1;
	if (e === t) return !0;
	let i = e.length <= t.length ? e : t, a = e.length <= t.length ? t : e;
	if (i.length < 5 || i.length / a.length < .65) return !1;
	let o = ga(i), s = ga(a);
	if (o.length === 0 || s.length === 0 || o.length === 1 && s.length > 2) return !1;
	let c = new Set(s);
	return o.every((e) => c.has(e));
}
function ya(e) {
	let t = e.trim(), n = "", r = t.match(/^(.*)(?:\s+[—–]\s+|\s+-\s+)([^—–-]+)$/);
	if (r && r[1].trim().length >= 2 && r[2].trim().length >= 2) t = r[1].trim(), n = r[2].trim();
	else {
		let e = t.match(/^(.*\(\d{4}\))\s*:\s*([^:]+)$/);
		e && e[1].trim().length >= 2 && e[2].trim().length >= 2 && (t = e[1].trim(), n = e[2].trim());
	}
	let i = t.replace(/\([^)]*\)/g, " ").replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim(), a = i.indexOf(":"), o = a >= 0 ? i.slice(0, a) : i, s = a >= 0 ? i.slice(a + 1) : "";
	return {
		fullWork: pa(i),
		main: pa(o),
		sub: pa(s),
		author: pa(n)
	};
}
function ba(e, t) {
	let n = ga(e), r = ga(t);
	if (n.length === 0 || r.length === 0) return !1;
	let i = new Set(r);
	return !n.some((e) => i.has(e));
}
function xa(e, t, n) {
	let r = ya(e);
	if (r.fullWork.length < 4 && r.main.length < 4) return null;
	for (let e of t) {
		let t = ya(e.title);
		if ((t.fullWork || t.main) && !(r.author && t.author && ba(r.author, t.author)) && !(r.author && !t.author && t.sub && !r.sub && ga(t.sub).length >= 2 && ba(r.author, t.sub)) && !(t.author && !r.author && r.sub && !t.sub && ga(r.sub).length >= 2 && ba(t.author, r.sub))) {
			if (n && e.category && e.category !== n) {
				if (r.fullWork.length >= 5 && t.fullWork === r.fullWork && ga(r.fullWork).length >= 2) return e;
			} else {
				if (r.fullWork.length >= 4 && va(r.fullWork, t.fullWork)) return e;
				if (r.sub && t.sub) {
					if (va(r.main, t.main) && va(r.sub, t.sub)) return e;
				} else if ((r.sub || t.sub) && ga(r.sub || t.sub).length <= 3 && (ga(r.main).length >= 2 || r.main === t.main) && va(r.main, t.main)) return e;
			}
		}
	}
	return null;
}
function Sa(e) {
	if (typeof e != "string") return "";
	let t = R(e.replace(/[\r\n\t]+/g, " "));
	return t.length >= sa ? t : "";
}
function Ca(e, t) {
	if (typeof e != "string") return "";
	let n = e.replace(/\r\n?/g, "\n").replace(/\t+/g, " ").split("\n").map((e) => e.replace(/[ ]{2,}/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim(), r = R(n).trim();
	if (!r) return "";
	let i = n.split("\n").map((e) => R(e).trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
	return (i.length >= r.length * .8 ? i : r).slice(0, t).trim();
}
function wa(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = typeof t.heading == "string" ? R(t.heading).slice(0, 120).trim() : "";
	if (!n) return null;
	let r = (Array.isArray(t.paragraphs) ? t.paragraphs : []).slice(0, ra).map((e) => Sa(e)).filter((e) => !!e);
	if (r.length === 0) return null;
	let i = typeof t.pullQuote == "string" ? R(t.pullQuote).slice(0, 220).trim() : "", a = typeof t.keyTakeaway == "string" ? R(t.keyTakeaway).slice(0, 280).trim() : "", o = [];
	if (Array.isArray(t.examples)) for (let e of t.examples.slice(0, ia)) {
		if (!e || typeof e != "object") continue;
		let t = e, n = Ca(t.label, 90).replace(/\n+/g, " ").trim(), r = Ca(t.content, 900);
		if (!n || !r) continue;
		let i = Ca(t.explanation, 420), a = Ca(t.speechText, 420), s = typeof t.speechLang == "string" ? t.speechLang.trim().slice(0, 16) : "", c = {
			label: n,
			content: r
		};
		i && (c.explanation = i), a && (c.speechText = a), s && (c.speechLang = s), o.push(c);
	}
	let s = [];
	if (Array.isArray(t.comparisons)) for (let e of t.comparisons.slice(0, aa)) {
		if (!e || typeof e != "object") continue;
		let t = e, n = Ca(t.wrong, 260), r = Ca(t.right, 260);
		if (!n || !r) continue;
		let i = Ca(t.why, 300);
		s.push(i ? {
			wrong: n,
			right: r,
			why: i
		} : {
			wrong: n,
			right: r
		});
	}
	let c = [];
	if (Array.isArray(t.practice)) for (let e of t.practice.slice(0, oa)) {
		if (!e || typeof e != "object") continue;
		let t = e, n = Ca(t.prompt, 420), r = Ca(t.answer, 750);
		if (!n || !r) continue;
		let i = Ca(t.hint, 220), a = {
			prompt: n,
			answer: r
		};
		if (i && (a.hint = i), Array.isArray(t.expectedAnswers)) {
			let e = t.expectedAnswers.slice(0, 6).map((e) => typeof e == "string" ? Ca(e, 220).replace(/\n+/g, " ").trim() : "").filter(Boolean);
			e.length > 0 && (a.expectedAnswers = e);
		}
		typeof t.speechLang == "string" && t.speechLang.trim() && (a.speechLang = t.speechLang.trim().slice(0, 16)), typeof t.codeLang == "string" && ta.has(t.codeLang.trim().toLowerCase()) && (a.codeLang = t.codeLang.trim().toLowerCase()), typeof t.starterCode == "string" && t.starterCode.trim() && (a.starterCode = t.starterCode.replace(/\r\n?/g, "\n").slice(0, 1e3)), typeof t.expectedOutput == "string" && t.expectedOutput.trim() && (a.expectedOutput = t.expectedOutput.replace(/\r\n?/g, "\n").trim().slice(0, 400)), typeof t.numericAnswer == "number" && Number.isFinite(t.numericAnswer) && (a.numericAnswer = t.numericAnswer), typeof t.unit == "string" && t.unit.trim() && (a.unit = t.unit.trim().slice(0, 20)), typeof t.graphExpr == "string" && t.graphExpr.trim() && (a.graphExpr = t.graphExpr.trim().slice(0, 80)), c.push(a);
	}
	let l = {
		heading: n,
		paragraphs: r
	};
	i && (l.pullQuote = i), o.length > 0 && (l.examples = o), s.length > 0 && (l.comparisons = s), c.length > 0 && (l.practice = c), a && (l.keyTakeaway = a);
	let u = la(t.illustration);
	return u && (l.illustration = u), l;
}
function Ta(e) {
	if (!e || typeof e != "string") return [];
	try {
		let t = JSON.parse(e);
		if (!Array.isArray(t)) return [];
		let n = [];
		for (let e of t.slice(0, na)) {
			let t = wa(e);
			t && n.push(t);
		}
		return n;
	} catch {
		return [];
	}
}
function Ea(e, t) {
	let n = Array.isArray(e.sections) ? e.sections : [];
	if (n.length === 0) return null;
	let r = [], i = [];
	for (let e of n) {
		let t = (Array.isArray(e.paragraphs) ? e.paragraphs : []).map((e) => (e || "").trim()).filter((e) => e.length > 0);
		if (e.keyTakeaway && e.keyTakeaway.trim()) {
			let n = e.keyTakeaway.trim();
			t.some((e) => e.includes(n)) || t.push(n);
		}
		if (t.length === 0) continue;
		let n = t.reduce((e, t) => e + t.split(/\s+/).filter(Boolean).length, 0);
		r.push(n), i.push({
			heading: (e.heading || "Capítulo").trim().slice(0, 110),
			...e.pullQuote && e.pullQuote.trim() ? { pullQuote: e.pullQuote.trim().slice(0, 220) } : {},
			paragraphs: t
		});
	}
	if (i.length === 0) return null;
	let a = r.reduce((e, t) => e + t, 0), o = typeof t.durationSeconds == "number" && Number.isFinite(t.durationSeconds) ? Math.max(0, Math.floor(t.durationSeconds)) : 0, s = 0, c = i.map((e, t) => {
		let n = t === 0 || o <= 0 || a <= 0 ? 0 : Math.min(o, Math.floor(s / a * o));
		return s += r[t], {
			heading: e.heading,
			startSeconds: n,
			...e.pullQuote ? { pullQuote: e.pullQuote } : {},
			paragraphs: e.paragraphs
		};
	});
	return {
		episodeId: t.id,
		title: (t.title || e.title || "Lectura del episodio").trim(),
		subtitle: (e.subtitle || "").trim() || "Lectura completa del episodio.",
		readingMinutes: Math.max(1, Math.round(a / ca)),
		wordCount: a,
		sections: c,
		updatedAt: Date.now()
	};
}
// src/utils/topicRedundancy.ts
function eo(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}
var to = /* @__PURE__ */ new Set(/* @__PURE__ */ "hola.buenas.buenos.dias.tardes.noches.quiero.quisiera.necesito.deseo.busco.gustaria.puedo.puedes.podrias.aprender.estudiar.saber.entender.conocer.averiguar.dominar.mejorar.curso.cursos.clase.clases.libro.libros.practico.practica.guia.guias.manual.taller.edicion.completa.completo.desde.cero.hasta.avanzado.avanzada.basico.basica.intermedio.intermedia.principiante.fluidez.real.paso.teoria.ejemplos.ejercicios.solucion.soluciones.resumen.resumenes.audio.audios.tema.temas.sobre.acerca.para.como.cuando.donde.porque.del.las.los.una.uno.unos.unas.con.sin.por.que.mas.muy.mejor.mejores.todo.todos.toda.todas.ensename.ensenar.hablar.leer.escribir.practicar.usar.hacer.conversacion.gramatica.vocabulario.pronunciacion.dialogos.errores.comunes.clave.claves.fundamentos.introduccion.nivel.parte.volumen.esta.este.estos.estas.algo.algun.alguna.recomienda.recomiendame.favor.porfa.enresumido.nuevo.nueva.solo.tambien.realmente.trabajo.diario.vida.cotidiana.profesional.principios.reglas.metodos".split(".")), no = /* @__PURE__ */ new Set([
	"sql",
	"css",
	"seo",
	"php",
	"git",
	"aws",
	"api",
	"vba",
	"c1",
	"b2",
	"c2",
	"b1",
	"a2",
	"ux",
	"ui"
]), ro = /* @__PURE__ */ new Set(/* @__PURE__ */ "entrevistas.entrevista.negocios.business.viajes.viajar.pronunciacion.fonetica.phrasal.condicionales.condicional.toefl.ielts.medico.medicina.legal.juridico.programadores.ventas.ninos.infantil.listening.writing.speaking.academico.corporativo.django.pandas.fastapi.flask.datos.automatizacion.scraping.macros.vba.tablas.dinamicas.derivadas.integrales.matrices.probabilidad.estadistica.vectores.termodinamica.optica.cuantica.organica.inorganica.finanzas.bolsa.inversion.inversiones.cripto.contabilidad.impuestos.marketing.redes.publicidad.seo.b2.c1.c2.verbos.frasales.modales.preposiciones.tiempos.verbales.hotel.aeropuerto.restaurante.turismo.comercial.ejecutivo.emails.correos.presentaciones.negociacion".split(".")), io = /\b(?:desde\s+cero\s+(?:hasta|a)\s+(?:avanzado|fluidez(?:\s+real)?|experto)|de\s+cero\s+a\s+(?:avanzado|fluidez(?:\s+real)?|experto))\b/g, ao = /\b(?:nivel\s+(?:avanzado|experto|b2|c1|c2)|avanzado|avanzada|experto|experta|b2|c1|c2|parte\s+2|parte\s+ii|volumen\s+2|vol\.?\s*2|segunda\s+parte|continuacion|maestria|nivel\s+superior)\b/, oo = /\b(?:nivel\s+(?:intermedio|intermedia|b1)|intermedio|intermedia|b1)\b/;
function so(e) {
	let t = eo(e), n = eo(e.split(/\s+[—–-]\s+|\s*:\s*/)[0] || e).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(), r = t.replace(io, " "), i = ao.test(r) ? "advanced" : oo.test(r) ? "intermediate" : null, a = i === "advanced", o = t.split(/[^a-z0-9]+/).filter(Boolean), s = [], c = [], l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
	for (let e of o) ro.has(e) && !u.has(e) && (u.add(e), c.push(e)), to.has(e) || e.length < 3 && !no.has(e) || l.has(e) || (l.add(e), s.push(e));
	return {
		folded: t,
		baseFolded: n,
		levelTag: i,
		isAdvancedOrContinuation: a,
		coreTokens: s,
		specificAngleTokens: c
	};
}
function co(e, t, n) {
	if (t.has(e)) return !0;
	if (e.length >= 5) {
		let t = e.slice(0, e.length - 1);
		if (n.includes(e) || t.length >= 5 && n.includes(t)) return !0;
	}
	return !1;
}
function lo(e, t) {
	let n = e.trim();
	if (n.length < 3 || t.length === 0) return { redundant: !1 };
	let r = so(n), i = r.coreTokens.filter((e) => !r.specificAngleTokens.includes(e)), a = Array.from(/* @__PURE__ */ new Set([...r.coreTokens, ...r.specificAngleTokens])), o = null;
	for (let e of t) {
		if (!e.title || e.title.trim().length < 3) continue;
		let t = [
			e.title,
			e.subtitle ?? "",
			...e.sectionHeadings ?? []
		].join(" "), n = so(e.title), s = eo(t), c = new Set(s.split(/[^a-z0-9]+/).filter(Boolean)), l = new Set(n.coreTokens);
		if (e.sectionHeadings && e.sectionHeadings.length > 0 && a.length >= 2) {
			let t = i.length === 0 ? a.some((e) => l.has(e) || co(e, c, s)) : i.some((e) => co(e, l, n.folded)), o = r.specificAngleTokens.length > 0 && r.specificAngleTokens.every((e) => co(e, c, s));
			if (t && (o || r.specificAngleTokens.length === 0)) {
				let t = e.sectionHeadings.find((e) => {
					let t = eo(e), n = new Set(t.split(/[^a-z0-9]+/).filter(Boolean));
					return r.specificAngleTokens.length > 0 ? r.specificAngleTokens.some((e) => co(e, n, t)) : a.filter((e) => co(e, n, t)).length >= 2;
				});
				if (t) return {
					redundant: !0,
					matchedTitle: e.title,
					matchedId: e.id,
					matchedHeading: t,
					reason: "covered-in-chapter"
				};
			}
		}
		let u = r.baseFolded.length <= n.baseFolded.length ? r.baseFolded : n.baseFolded, d = r.baseFolded.length <= n.baseFolded.length ? n.baseFolded : r.baseFolded, f = u.split(/\s+/).filter(Boolean).length, p = d.split(/\s+/).filter(Boolean).length, m = u.length >= 4 && (u === d || f >= 2 && d.startsWith(`${u} `) || u.length >= 5 && u.length / Math.max(1, d.length) >= .65 && !(f === 1 && p >= 3) && d.includes(u)), h = i.length > 0 ? i : r.coreTokens, g = !1;
		if (h.length > 0) {
			let e = h.filter((e) => co(e, l, n.folded)).length;
			g = h.length <= 2 ? e === h.length : e / h.length >= .65;
		}
		if (!m && !g) continue;
		let _ = r.specificAngleTokens.filter((e) => !co(e, c, s)), v = !!(r.levelTag && r.levelTag !== n.levelTag);
		if (_.length > 0 || v) o ||= {
			title: e.title,
			id: e.id,
			label: r.levelTag === "intermediate" && v ? "Nivel intermedio" : v ? "Nivel avanzado / continuación" : "Enfoque específico"
		};
		else return {
			redundant: !0,
			matchedTitle: e.title,
			matchedId: e.id,
			reason: "same-topic"
		};
	}
	return o ? {
		redundant: !1,
		isExtensionOf: o
	} : { redundant: !1 };
}
var uo = [
	"portada",
	"economia",
	"tecnologia",
	"mundo",
	"deportes",
	"cultura"
], fo = new Set(uo);
function z(e, t = "es-419", n) {
	let r = `${e}:${t}`;
	return {
		sourceName: n ?? `Diarios de ${e}`,
		url: `https://news.google.com/rss?hl=${encodeURIComponent(t)}&gl=${encodeURIComponent(e)}&ceid=${encodeURIComponent(r)}`
	};
}
function po(e, t, n, r = "es-419") {
	let i = `${e}:${r}`;
	return {
		sourceName: "Diarios verificados",
		url: `https://news.google.com/rss/headlines/section/topic/${t}?hl=${encodeURIComponent(r)}&gl=${encodeURIComponent(e)}&ceid=${encodeURIComponent(i)}`,
		categoryHint: n
	};
}
var mo = [
	{
		code: "CO",
		name: "Colombia",
		flag: "🇨🇴",
		defaultTz: "America/Bogota",
		rssFeeds: [
			{
				sourceName: "El Tiempo",
				url: "https://www.eltiempo.com/rss/colombia.xml",
				categoryHint: "portada"
			},
			{
				sourceName: "El Espectador",
				url: "https://www.elespectador.com/arc/outboundfeeds/rss/category/judicial/",
				categoryHint: "portada"
			},
			{
				sourceName: "Portafolio",
				url: "https://www.portafolio.co/rss/economia.xml",
				categoryHint: "economia"
			},
			z("CO", "es-419", "Prensa Colombia"),
			po("CO", "TECHNOLOGY", "tecnologia"),
			po("CO", "SPORTS", "deportes")
		]
	},
	{
		code: "MX",
		name: "México",
		flag: "🇲🇽",
		defaultTz: "America/Mexico_City",
		rssFeeds: [
			{
				sourceName: "El Universal",
				url: "https://www.eluniversal.com.mx/rss.xml",
				categoryHint: "portada"
			},
			{
				sourceName: "Milenio",
				url: "https://www.milenio.com/rss/portada",
				categoryHint: "portada"
			},
			po("MX", "BUSINESS", "economia"),
			po("MX", "TECHNOLOGY", "tecnologia"),
			po("MX", "SPORTS", "deportes"),
			z("MX", "es-419", "Prensa México")
		]
	},
	{
		code: "ES",
		name: "España",
		flag: "🇪🇸",
		defaultTz: "Europe/Madrid",
		rssFeeds: [
			{
				sourceName: "El País",
				url: "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada",
				categoryHint: "portada"
			},
			{
				sourceName: "ABC",
				url: "https://www.abc.es/rss/2.0/espana/",
				categoryHint: "portada"
			},
			{
				sourceName: "El País Economía",
				url: "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/economia/portada",
				categoryHint: "economia"
			},
			po("ES", "TECHNOLOGY", "tecnologia", "es"),
			po("ES", "SPORTS", "deportes", "es"),
			z("ES", "es", "Prensa España")
		]
	},
	{
		code: "AR",
		name: "Argentina",
		flag: "🇦🇷",
		defaultTz: "America/Argentina/Buenos_Aires",
		rssFeeds: [
			{
				sourceName: "La Nación",
				url: "https://www.lanacion.com.ar/arc/outboundfeeds/rss/?outputType=xml",
				categoryHint: "portada"
			},
			{
				sourceName: "Clarín",
				url: "https://www.clarin.com/rss/lo-ultimo/",
				categoryHint: "portada"
			},
			po("AR", "BUSINESS", "economia"),
			po("AR", "TECHNOLOGY", "tecnologia"),
			po("AR", "SPORTS", "deportes"),
			z("AR", "es-419", "Prensa Argentina")
		]
	},
	{
		code: "CL",
		name: "Chile",
		flag: "🇨🇱",
		defaultTz: "America/Santiago",
		rssFeeds: [
			{
				sourceName: "La Tercera",
				url: "https://www.latercera.com/arc/outboundfeeds/rss/?outputType=xml",
				categoryHint: "portada"
			},
			z("CL", "es-419", "Prensa Chile"),
			po("CL", "BUSINESS", "economia"),
			po("CL", "SPORTS", "deportes")
		]
	},
	{
		code: "PE",
		name: "Perú",
		flag: "🇵🇪",
		defaultTz: "America/Lima",
		rssFeeds: [
			{
				sourceName: "El Comercio",
				url: "https://elcomercio.pe/arcio/rss/",
				categoryHint: "portada"
			},
			z("PE", "es-419", "Prensa Perú"),
			po("PE", "BUSINESS", "economia"),
			po("PE", "SPORTS", "deportes")
		]
	},
	{
		code: "EC",
		name: "Ecuador",
		flag: "🇪🇨",
		defaultTz: "America/Guayaquil",
		rssFeeds: [
			{
				sourceName: "El Universo",
				url: "https://www.eluniverso.com/arc/outboundfeeds/rss/?outputType=xml",
				categoryHint: "portada"
			},
			z("EC", "es-419", "Prensa Ecuador"),
			po("EC", "BUSINESS", "economia")
		]
	},
	{
		code: "VE",
		name: "Venezuela",
		flag: "🇻🇪",
		defaultTz: "America/Caracas",
		rssFeeds: [{
			sourceName: "BBC Mundo",
			url: "https://feeds.bbci.co.uk/mundo/rss.xml",
			categoryHint: "mundo"
		}, z("VE", "es-419", "Prensa Venezuela")]
	},
	{
		code: "US",
		name: "Estados Unidos",
		flag: "🇺🇸",
		defaultTz: "America/New_York",
		rssFeeds: [
			{
				sourceName: "BBC Mundo",
				url: "https://feeds.bbci.co.uk/mundo/rss.xml",
				categoryHint: "mundo"
			},
			{
				sourceName: "DW Español",
				url: "https://rss.dw.com/xml/rss-sp-all",
				categoryHint: "mundo"
			},
			z("US", "es-419", "Prensa EE. UU. (Español)"),
			po("US", "TECHNOLOGY", "tecnologia"),
			po("US", "BUSINESS", "economia")
		]
	},
	{
		code: "UY",
		name: "Uruguay",
		flag: "🇺🇾",
		defaultTz: "America/Montevideo",
		rssFeeds: [z("UY", "es-419", "Prensa Uruguay"), po("UY", "BUSINESS", "economia")]
	},
	{
		code: "CR",
		name: "Costa Rica",
		flag: "🇨🇷",
		defaultTz: "America/Costa_Rica",
		rssFeeds: [z("CR", "es-419", "Prensa Costa Rica")]
	},
	{
		code: "PA",
		name: "Panamá",
		flag: "🇵🇦",
		defaultTz: "America/Panama",
		rssFeeds: [z("PA", "es-419", "Prensa Panamá")]
	},
	{
		code: "DO",
		name: "Rep. Dominicana",
		flag: "🇩🇴",
		defaultTz: "America/Santo_Domingo",
		rssFeeds: [z("DO", "es-419", "Prensa Rep. Dominicana")]
	},
	{
		code: "GT",
		name: "Guatemala",
		flag: "🇬🇹",
		defaultTz: "America/Guatemala",
		rssFeeds: [z("GT", "es-419", "Prensa Guatemala")]
	},
	{
		code: "BO",
		name: "Bolivia",
		flag: "🇧🇴",
		defaultTz: "America/La_Paz",
		rssFeeds: [z("BO", "es-419", "Prensa Bolivia")]
	},
	{
		code: "PY",
		name: "Paraguay",
		flag: "🇵🇾",
		defaultTz: "America/Asuncion",
		rssFeeds: [z("PY", "es-419", "Prensa Paraguay")]
	},
	{
		code: "HN",
		name: "Honduras",
		flag: "🇭🇳",
		defaultTz: "America/Tegucigalpa",
		rssFeeds: [z("HN", "es-419", "Prensa Honduras")]
	},
	{
		code: "SV",
		name: "El Salvador",
		flag: "🇸🇻",
		defaultTz: "America/El_Salvador",
		rssFeeds: [z("SV", "es-419", "Prensa El Salvador")]
	},
	{
		code: "NI",
		name: "Nicaragua",
		flag: "🇳🇮",
		defaultTz: "America/Managua",
		rssFeeds: [z("NI", "es-419", "Prensa Nicaragua")]
	},
	{
		code: "PR",
		name: "Puerto Rico",
		flag: "🇵🇷",
		defaultTz: "America/Puerto_Rico",
		rssFeeds: [z("PR", "es-419", "Prensa Puerto Rico")]
	},
	{
		code: "BR",
		name: "Brasil",
		flag: "🇧🇷",
		defaultTz: "America/Sao_Paulo",
		rssFeeds: [{
			sourceName: "BBC Mundo",
			url: "https://feeds.bbci.co.uk/mundo/rss.xml",
			categoryHint: "mundo"
		}, z("BR", "pt-419", "Prensa Brasil")]
	},
	{
		code: "INTL",
		name: "Internacional",
		flag: "🌍",
		defaultTz: "UTC",
		rssFeeds: [
			{
				sourceName: "BBC Mundo",
				url: "https://feeds.bbci.co.uk/mundo/rss.xml",
				categoryHint: "mundo"
			},
			{
				sourceName: "DW Español",
				url: "https://rss.dw.com/xml/rss-sp-all",
				categoryHint: "mundo"
			},
			{
				sourceName: "El País Internacional",
				url: "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/internacional/portada",
				categoryHint: "mundo"
			}
		]
	}
], ho = /* @__PURE__ */ new Map();
for (let e of mo) ho.set(e.code, e);
function go(e) {
	let t = String(e ?? "").trim().toUpperCase();
	return ho.has(t) ? t : "CO";
}
function _o(e) {
	return ho.get(String(e ?? "").trim().toUpperCase()) ?? ho.get("INTL");
}
function vo(e, t) {
	return `${go(e)}:${t.trim()}`;
}
function yo(e) {
	let t = String(e ?? "").trim().toUpperCase(), n = /^([A-Z]{2,4}):(\d{4}-\d{2}-\d{2})$/.exec(t);
	return !n || !ho.has(n[1]) ? null : {
		countryCode: n[1],
		editionDate: n[2]
	};
}
function bo(e, t = "CO") {
	let n = go(t);
	if (!Array.isArray(e)) return [n];
	let r = [], i = /* @__PURE__ */ new Set();
	for (let t of e) {
		if (typeof t != "string") continue;
		let e = t.trim().toUpperCase();
		if (ho.has(e) && !i.has(e) && (i.add(e), r.push(e), r.length >= 3)) break;
	}
	return r.length > 0 ? r : [n];
}
function xo(e) {
	if (!Array.isArray(e)) return [...uo];
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (typeof r != "string") continue;
		let e = r.trim().toLowerCase();
		if (!fo.has(e)) continue;
		let i = e;
		n.has(i) || (n.add(i), t.push(i));
	}
	return t.length > 0 ? t : [...uo];
}
function So(e, t) {
	let n = Number(e), r = Number(t);
	return {
		notifyHour: Number.isFinite(n) ? Math.max(0, Math.min(23, Math.floor(n))) : 7,
		notifyMinute: Number.isFinite(r) ? Math.max(0, Math.min(59, Math.floor(r))) : 30
	};
}
function Co(e, t = "America/Bogota") {
	let n = typeof e == "string" ? e.trim().slice(0, 64) : "";
	if (n) try {
		return new Intl.DateTimeFormat("en-US", { timeZone: n }), n;
	} catch {}
	return t;
}
function wo(e) {
	let t = _o(e);
	return {
		enabled: !1,
		countries: [t.code],
		categories: [...uo],
		notifyHour: 7,
		notifyMinute: 30,
		timeZone: t.defaultTz,
		lastNotifiedDate: null,
		updatedAt: 0
	};
}
function To(e, t = Date.now()) {
	let n = Co(e, "UTC"), r = new Intl.DateTimeFormat("en-CA", {
		timeZone: n,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hour12: !1
	}).formatToParts(new Date(t)), i = (e) => r.find((t) => t.type === e)?.value ?? "00", a = i("year"), o = i("month"), s = i("day"), c = Number(i("hour")), l = c === 24 ? 0 : c, u = Number(i("minute")), d = `${a}-${o}-${s}`;
	return {
		todayIso: d,
		yesterdayIso: function(e, t) {
			let [n, r, i] = e.split("-").map(Number), a = new Date(Date.UTC(n, (r || 1) - 1, (i || 1) + t));
			return `${a.getUTCFullYear()}-${String(a.getUTCMonth() + 1).padStart(2, "0")}-${String(a.getUTCDate()).padStart(2, "0")}`;
		}(d, -1),
		hour: Number.isFinite(l) ? l : 0,
		minute: Number.isFinite(u) ? u : 0
	};
}
function Eo(e) {
	return e.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (e, t) => String.fromCharCode(Number(t))).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function es(e, t) {
	let n = RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${t}>`, "i").exec(e);
	return n ? Eo(n[1]) : "";
}
function ts(e) {
	try {
		let t = new URL(e.trim());
		return t.protocol !== "https:" && t.protocol !== "http:" ? null : t.toString();
	} catch {
		return null;
	}
}
function ns(e, t, n) {
	if (!e || typeof e != "string") return [];
	let r = [], i = e.match(/<(?:item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
	for (let e of i.slice(0, 24)) {
		let i = es(e, "title");
		if (!i || i.length < 10) continue;
		let a = i, o = es(e, "source") || t, s = /^([\s\S]{15,})\s+-\s+([^-\n]{2,42})$/.exec(i);
		s && (!es(e, "source") || t.startsWith("Prensa ")) && (a = s[1].trim(), es(e, "source") || (o = s[2].trim()));
		let c = es(e, "link");
		if (!c) {
			let t = /<link[^>]*href=["']([^"']+)["']/i.exec(e);
			c = t ? Eo(t[1]) : "";
		}
		let l = ts(c);
		if (!l) continue;
		let u = (es(e, "content:encoded") || es(e, "description") || es(e, "summary")).slice(0, 900), d = es(e, "pubDate") || es(e, "published") || es(e, "updated"), f = d ? Date.parse(d) : NaN;
		r.push({
			title: a.slice(0, 180),
			summary: u,
			sourceName: o.slice(0, 60) || t,
			sourceUrl: l,
			publishedAt: d || void 0,
			publishedMs: Number.isFinite(f) ? f : void 0,
			categoryHint: n
		});
	}
	return r;
}
// src/utils/bibleCitations.ts
var rs = [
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
], is = 12, as = 176;
function os(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
var ss = /* @__PURE__ */ new Map(), cs = [];
for (let e of rs) {
	let t = /* @__PURE__ */ new Set([os(e.name), ...e.aliases.map(os)]);
	for (let n of t) {
		let t = n.replace(/\s+/g, " ").trim();
		ss.has(t) || (ss.set(t, e), cs.push(t));
	}
}
cs.sort((e, t) => t.length - e.length);
var ls = cs.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+")).join("|"), us = RegExp(`(^|[^a-z0-9])(${ls})\\.?\\s+(\\d{1,3})\\s*[:.,]\\s*(\\d{1,3})(?:\\s*[-–—]\\s*(\\d{1,3}))?(?![a-z0-9:])`, "gi");
function ds(e) {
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
function fs(e, t, n, r) {
	return r > n ? `${e} ${t}:${n}-${r}` : `${e} ${t}:${n}`;
}
function ps(e) {
	if (!e || e.length < 5) return [];
	let { folded: t, origStart: n, origEnd: r } = ds(e), i = [], a = new RegExp(us.source, "gi"), o;
	for (; (o = a.exec(t)) !== null;) {
		let a = o[1]?.length ?? 0, s = o.index + a, c = o[0].length - a, l = o[2].replace(/\s+/g, " ").trim().toLowerCase(), u = ss.get(l);
		if (!u) continue;
		let d = t.slice(s, s + c).match(/^\S+(?:\s+\S+)?\.?\s+\d{1,3}\s*([:.,])\s*\d{1,3}/)?.[1] ?? ":";
		if (l.length <= 2 && d !== ":") continue;
		if (l === "am" || l === "is" || l === "he" || l === "la") {
			let e = t.slice(Math.max(0, s - 2), s);
			if (/\d\s*$/.test(e) || d !== ":") continue;
		}
		let f = Number(o[3]), p = Number(o[4]), m = o[5] ? Number(o[5]) : p;
		if (!Number.isInteger(f) || f < 1 || f > u.maxChapter || !Number.isInteger(p) || p < 1 || p > as) continue;
		let h = p;
		Number.isInteger(m) && m >= p && m <= as && (h = Math.min(m, p + is));
		let g = n[s] ?? s, _ = r[s + c - 1] ?? g + c, v = e.slice(g, _);
		i.push({
			rawMatch: v,
			canonicalRef: fs(u.name, f, p, h),
			bookId: u.id,
			bookName: u.name,
			chapter: f,
			verseStart: p,
			verseEnd: h,
			startIndex: g,
			endIndex: _
		});
	}
	return i;
}
function ms(e) {
	if (!e || typeof e != "string") return null;
	let t = e.trim();
	if (t.length < 4 || t.length > 80) return null;
	let n = ps(t);
	if (n.length !== 1) return null;
	let r = n[0];
	return `${t.slice(0, r.startIndex)}${t.slice(r.endIndex)}`.replace(/[().,;:\s]/g, "").length > 0 ? null : r;
}
function hs(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) if (r) for (let e of ps(r)) t.has(e.canonicalRef) || (t.add(e.canonicalRef), n.push(e));
	return n;
}
var gs = [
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
], _s = RegExp(`(^|[^a-z0-9])(${ls})\\.?\\s+(\\d{1,3})(?![\\s]*[:.,]\\s*\\d|[a-z0-9])`, "gi"), vs = /* @__PURE__ */ new Set(/* @__PURE__ */ "am.is.he.la.ex.pr.os.mr.ga.ef.mt.mc.lc.jn.ro.rm.gn.lv.nm.dt.jc.rt.sl.ec.ct.jr.lm.ez.dn.jl.mi.na.ap.col.est.job".split("."));
function ys(e) {
	let t = [
		e.title ?? "",
		e.summary ?? "",
		...e.paragraphs ?? []
	].filter(Boolean), n = /* @__PURE__ */ new Set(), r = [], i = (e) => {
		!e || n.has(e.canonicalRef) || r.length >= 6 || (n.add(e.canonicalRef), r.push(e));
	};
	for (let e of hs(t)) i(e);
	if (e.category !== "Espiritualidad" || r.length >= 6) return r;
	let a = os(t.join(" "));
	for (let e of gs) {
		if (r.length >= 6) break;
		if (e.pattern.test(a)) for (let t of e.refs) i(ms(t));
	}
	if (r.length < 6) {
		let e = new RegExp(_s.source, "gi"), t;
		for (; (t = e.exec(a)) !== null && r.length < 6;) {
			let e = t[2].replace(/\s+/g, " ").trim().toLowerCase();
			if (e.length <= 2 || vs.has(e)) continue;
			let n = ss.get(e);
			if (!n) continue;
			let r = Number(t[3]);
			!Number.isInteger(r) || r < 1 || r > n.maxChapter || i(ms(`${n.name} ${r}:1-6`));
		}
	}
	return r;
}
// src/utils/exclusiveGuides.ts
function bs(e) {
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
var xs = 864e5, Ss = [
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
function Cs(e) {
	let t = (e || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
	if (t.length < 4) return !1;
	for (let e of Ss) if (e.test(t)) return !1;
	return !0;
}
var ws = new Set([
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
function Ts(e) {
	return typeof e == "string" && ws.has(e);
}
var Es = /* @__PURE__ */ new Set(["miguel", "enresumido"]), ec = /* @__PURE__ */ new Set([
	"miguel",
	"enresumido",
	"antonio"
]), tc = [
	"miguel",
	"antonio",
	"enresumido"
], nc = new Set(tc);
function rc(e) {
	return e ? e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase() : "";
}
function B(e) {
	return Es.has(rc(e));
}
function ic(e) {
	return nc.has(rc(e));
}
function ac(e) {
	if (function(e) {
		return ic(e);
	}(e)) return {
		isOfficial: !0,
		shortLabel: "Original de EnResumido",
		compactLabel: "EnResumido",
		bylineLabel: "Original de EnResumido",
		catalogLabel: "Original de EnResumido",
		exploreLabel: "Original de EnResumido",
		coverTag: "ORIGINAL",
		miniCoverTag: "ORIG."
	};
	let t = (e || "Comunidad").trim() || "Comunidad";
	return {
		isOfficial: !1,
		shortLabel: `@${t}`,
		compactLabel: `@${t}`,
		bylineLabel: `Pedido por @${t}`,
		catalogLabel: `Por @${t}`,
		exploreLabel: `Comunidad · @${t}`,
		coverTag: "ED.",
		miniCoverTag: "ED."
	};
}
function oc(e) {
	return ec.has(rc(e));
}
var sc = [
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
function cc(e) {
	let t = new Date(e), n = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())), r = n.getUTCDay() || 7;
	n.setUTCDate(n.getUTCDate() + 4 - r);
	let i = new Date(Date.UTC(n.getUTCFullYear(), 0, 1)), a = Math.ceil(((n.getTime() - i.getTime()) / 864e5 + 1) / 7);
	return {
		year: n.getUTCFullYear(),
		week: a
	};
}
function lc(e = Date.now()) {
	let { year: t, week: n } = cc(e), r = String(n).padStart(2, "0"), i = sc[(t * 53 + n) % sc.length] ?? sc[0];
	return {
		topicId: `week-${t}-${r}`,
		question: i.question,
		subtitle: i.subtitle
	};
}
// src/utils/pixelAvatar.ts
function uc(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function dc(e) {
	return typeof e == "string" && /^[A-Za-z0-9_-]{3,48}$/.test(e.trim());
}
function V(e) {
	return `px_${uc((e || "oyente").trim()).toString(36).padStart(7, "0")}`;
}
// server/socialStore.ts
function fc(e, t, n) {
	let r = t ? Math.max(0, Math.floor(t.strikeCount || 0)) : 0, i = !!t?.permanent, a = t?.voiceBannedUntil ?? null, o = t?.reason ?? "", s = _n({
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
var pc = !1;
async function mc(e) {
	if (!pc) {
		try {
			await e.prepare("ALTER TABLE request_readings ADD COLUMN cover_image_url TEXT").run();
		} catch {}
		pc = !0;
	}
}
var hc = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Espiritualidad",
	"Estudio",
	"Libros",
	"Blogs"
]);
function gc(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var _c = 3, vc = 4.2, yc = 80, bc = 8192, xc = 36e4, Sc = 18e5, Cc = 216e5, wc = 2592e5;
function Tc(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 8 || t.length > 80 ? null : /^[A-Za-z0-9_-]+$/.test(t) ? t : null;
}
function Ec(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return dc(t) ? t : null;
}
function el(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length > 90 ? null : t;
}
function tl(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 240 ? null : t;
}
function nl(e) {
	let t = new Date(e);
	return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`;
}
function rl(e, t, n) {
	let r = nl(n), i = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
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
function il(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + _c * vc) / (n + _c) * 100) / 100
	};
}
function al(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function ol(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 140) : "";
}
function sl(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > bc) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function cl(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function ll(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length < 2 || t.length > 180 ? null : t;
}
function ul(e) {
	if (typeof e != "number" || !Number.isFinite(e)) return null;
	let t = Math.floor(e);
	return t < 0 || t > 86400 ? null : t;
}
function dl(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) typeof n == "string" && hc.has(n) && !t.includes(n) && t.push(n);
	return t;
}
function fl(e) {
	if (!e) return [];
	try {
		return dl(JSON.parse(e));
	} catch {
		return [];
	}
}
function pl(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 160) return { error: "El título debe tener entre 3 y 160 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!hc.has(n)) return { error: "Selecciona una categoría válida." };
	let r = typeof e.note == "string" ? e.note.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim() : "";
	return r.length > 900 ? { error: "La nota opcional no puede superar los 900 caracteres." } : {
		title: t,
		category: n,
		note: r
	};
}
function H() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function ml(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(H(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${yc})`).run();
		} catch {}
	}
	async function n(t, n) {
		let [r, i] = await Promise.all([e.prepare("SELECT is_adult, terms_version, accepted_at FROM user_safety_consents WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null), e.prepare("SELECT strike_count, voice_banned_until, permanent, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null)]);
		return fc(r ? {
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
			let r = Date.now() - xc, [i, a, o, s, c, l, u, d, f, p, m] = await Promise.all([
				e.prepare("SELECT episode_id, like_count, comment_count, recommendation_count,\n                      rating_sum, rating_count, last_comment_user_id, last_comment_username,\n                      last_comment_avatar_seed, last_comment_at\n               FROM episode_counters").all().catch(() => ({ results: null })),
				t ? e.prepare("SELECT episode_id FROM episode_likes WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id FROM episode_recommendations WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id, rating FROM episode_ratings WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(r).all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, avatar_seed FROM community_profiles LIMIT 2000").all().catch(() => ({ results: [] })),
				e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first().catch(() => ({ cnt: 0 })),
				e.prepare("SELECT episode_id, reaction, COUNT(*) AS cnt FROM episode_reactions GROUP BY episode_id, reaction").all().catch(() => ({ results: [] })),
				t ? e.prepare("SELECT episode_id, reaction FROM episode_reactions WHERE user_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT following_id FROM user_follows WHERE follower_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT favorite_user_id FROM user_favorites WHERE user_id = ? ORDER BY created_at DESC").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })
			]), h = {}, g = {}, _ = {}, v = {}, y = {};
			if (i.results && i.results.length > 0) for (let e of i.results) {
				if (!e.episode_id) continue;
				let t = Number(e.like_count ?? 0), n = Number(e.comment_count ?? 0), r = Number(e.recommendation_count ?? 0), i = Number(e.rating_count ?? 0);
				t > 0 && (h[e.episode_id] = t), n > 0 && (g[e.episode_id] = n), r > 0 && (v[e.episode_id] = r), i > 0 && (y[e.episode_id] = il(Number(e.rating_sum ?? 0), i)), n > 0 && e.last_comment_username && (_[e.episode_id] = {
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
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (h[e.episode_id] = Number(e.cnt));
				for (let e of n.results ?? []) e.episode_id && Number(e.cnt) > 0 && (g[e.episode_id] = Number(e.cnt));
				for (let e of r.results ?? []) e.episode_id && Number(e.cnt) > 0 && (v[e.episode_id] = Number(e.cnt));
				for (let e of i.results ?? []) {
					let t = Number(e.cnt ?? 0);
					e.episode_id && t > 0 && (y[e.episode_id] = il(Number(e.total ?? 0), t));
				}
			}
			let b = [];
			for (let e of a.results ?? []) e.episode_id && b.push(e.episode_id);
			let x = [];
			for (let e of o.results ?? []) e.episode_id && x.push(e.episode_id);
			let S = {};
			for (let e of s.results ?? []) e.episode_id && Number(e.rating) >= 1 && Number(e.rating) <= 5 && (S[e.episode_id] = Number(e.rating));
			let C = {};
			for (let e of c.results ?? []) e.episode_id && Number(e.cnt) > 0 && (C[e.episode_id] = Number(e.cnt));
			let w = {};
			for (let e of l.results ?? []) e.user_id && e.avatar_seed && (w[e.user_id] = e.avatar_seed);
			let T = {};
			for (let e of d.results ?? []) if (e.episode_id && Ts(e.reaction) && Number(e.cnt) > 0) {
				let t = T[e.episode_id] ?? {};
				t[e.reaction] = Number(e.cnt), T[e.episode_id] = t;
			}
			let E = {};
			for (let e of f.results ?? []) if (e.episode_id && Ts(e.reaction)) {
				let t = E[e.episode_id] ?? [];
				t.includes(e.reaction) || t.push(e.reaction), E[e.episode_id] = t;
			}
			let D = [];
			for (let e of p.results ?? []) e.following_id && D.push(e.following_id);
			let O = [];
			for (let e of m.results ?? []) e.favorite_user_id && O.push(e.favorite_user_id);
			let k = [], ee = [], A = null;
			if (t) {
				let [r, i, a] = await Promise.all([
					e.prepare("SELECT blocked_id FROM user_blocks WHERE blocker_id = ?").bind(t).all().catch(() => ({ results: [] })),
					e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ? UNION SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all().catch(() => ({ results: [] })),
					n(t, Date.now()).catch(() => null)
				]);
				k = (r.results ?? []).map((e) => e.blocked_id).filter(Boolean), ee = (i.results ?? []).map((e) => e.other_id).filter(Boolean), A = a;
			}
			let te = await this.listRecentViralEpisodeIds(Date.now()).catch(() => []), ne = await this.getLiveListenerProfilesByEpisode(Date.now()).catch(() => ({})), j = await this.countGlobalChatMessages().catch(() => 0), re = await e.prepare("SELECT episode_id, share_count FROM episode_share_counts WHERE share_count > 0").all().catch(() => ({ results: [] })), M = {};
			for (let e of re.results ?? []) {
				let t = Number(e.share_count || 0);
				e.episode_id && t > 0 && (M[e.episode_id] = t);
			}
			return {
				likesByEpisode: h,
				commentsByEpisode: g,
				sharesByEpisode: M,
				lastCommentByEpisode: _,
				recommendationsByEpisode: v,
				ratingsByEpisode: y,
				likedEpisodeIds: b,
				recommendedEpisodeIds: x,
				myRatingsByEpisode: S,
				liveListenersByEpisode: C,
				liveListenerProfilesByEpisode: ne,
				globalChatCount: j,
				avatarByUserId: w,
				registeredCount: Math.max(Number(u?.cnt ?? 0), (l.results ?? []).length),
				reactionsByEpisode: T,
				myReactionsByEpisode: E,
				followingIds: D,
				favoriteUserIds: O,
				blockedUserIds: k,
				hiddenUserIds: ee,
				safety: A,
				viralEpisodeIds: te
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
				stats: il(Number(l?.total ?? o), Number(l?.cnt ?? 1))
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
				let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
				for (let r = 0; r < i.length; r += 80) {
					let a = i.slice(r, r + 80), o = a.map(() => "?").join(","), s = await e.prepare(`SELECT comment_id, user_id, username FROM episode_comment_likes WHERE comment_id IN (${o})`).bind(...a.map((e) => e.id)).all();
					for (let e of s.results ?? []) t.set(e.comment_id, (t.get(e.comment_id) ?? 0) + 1), (String(e.username || "").toLowerCase() === "enresumido" || e.user_id === "bcb253a5-89a0-467c-a05f-0b8d89fe164c") && n.add(e.comment_id);
				}
				return i.map((e) => ({
					...e,
					likeCount: t.get(e.id) ?? 0,
					likedByApp: n.has(e.id)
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
			let r = Math.max(1, Math.min(250, Math.floor(n))), i = await e.prepare("SELECT\n             r.id,\n             r.title,\n             r.category,\n             r.note,\n             r.user_id,\n             r.username,\n             r.created_at,\n             r.fulfilled_episode_id,\n             COUNT(v.user_id) AS vote_count\n           FROM topic_requests r\n           LEFT JOIN topic_votes v ON v.request_id = r.id\n           GROUP BY r.id\n           ORDER BY vote_count DESC, r.created_at DESC\n           LIMIT ?").bind(r).all(), a = /* @__PURE__ */ new Set();
			if (t) {
				let n = await e.prepare("SELECT request_id FROM topic_votes WHERE user_id = ?").bind(t).all();
				for (let e of n.results ?? []) e.request_id && a.add(e.request_id);
			}
			let o = /* @__PURE__ */ new Map(), s = await e.prepare("SELECT request_id, reading_minutes FROM request_readings WHERE status = 'ready'").all().catch(() => ({ results: [] }));
			for (let e of s.results ?? []) e.request_id && o.set(e.request_id, Math.max(1, Number(e.reading_minutes || 1)));
			return (i.results ?? []).map((e) => ({
				id: e.id,
				title: e.title,
				category: hc.has(e.category) ? e.category : "Libros",
				note: e.note || "",
				userId: e.user_id,
				username: e.username,
				createdAt: Number(e.created_at),
				voteCount: Number(e.vote_count ?? 0),
				votedByMe: a.has(e.id),
				fulfilledEpisodeId: e.fulfilled_episode_id ?? null,
				readingId: o.has(e.id) ? e.id : null,
				readingMinutes: o.get(e.id) ?? null
			}));
		},
		async createTopicRequest({ title: t, category: n, note: r, userId: i, username: a }) {
			let o = await e.prepare("SELECT title, category FROM topic_requests").all(), s = gc(t), c = n === "Blogs", l = n === "Estudio", u = [], d = [];
			for (let e of o.results ?? []) {
				if (!e.title) continue;
				let t = hc.has(e.category) ? e.category : "Libros", r = t === "Blogs", i = t === "Estudio";
				if (gc(e.title) === s && (t === n || !c && !r)) return { duplicate: !0 };
				l ? i && u.push({
					title: e.title,
					category: t
				}) : c ? r && d.push({
					id: "",
					title: e.title,
					category: t
				}) : r || d.push({
					id: "",
					title: e.title,
					category: t
				});
			}
			if (l) {
				if (lo(t, u).redundant) return { duplicate: !0 };
			} else if (xa(t, d, n)) return { duplicate: !0 };
			let f = H(), p = Date.now();
			return await e.prepare("INSERT INTO topic_requests (id, title, category, note, user_id, username, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(f, t, n, r, i, a, p).run(), await e.prepare("INSERT OR IGNORE INTO topic_votes (request_id, user_id, created_at) VALUES (?, ?, ?)").bind(f, i, p).run(), {
				duplicate: !1,
				request: {
					id: f,
					title: t,
					category: n,
					note: r,
					userId: i,
					username: a,
					createdAt: p,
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
			return await e.prepare("SELECT id FROM topic_requests WHERE id = ? AND user_id = ? LIMIT 1").bind(t, n).first() ? (await e.prepare("DELETE FROM topic_votes WHERE request_id = ?").bind(t).run(), await e.prepare("DELETE FROM request_readings WHERE request_id = ?").bind(t).run().catch(() => void 0), await e.prepare("DELETE FROM topic_requests WHERE id = ? AND user_id = ?").bind(t, n).run(), { deleted: !0 }) : { deleted: !1 };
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
				categories: fl(n.categories_json),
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
				categories: fl(e.categories_json),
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
			let r = [];
			for (let t = 0; t < n.length; t += 80) {
				let i = n.slice(t, t + 80), a = i.map(() => "?").join(","), o = await e.prepare(`SELECT endpoint, p256dh, auth, user_id, username, categories_json, social_enabled, created_at, updated_at
             FROM push_subscriptions
             WHERE user_id IN (${a})`).bind(...i).all();
				for (let e of o.results ?? []) r.push({
					endpoint: e.endpoint,
					p256dh: e.p256dh,
					auth: e.auth,
					userId: e.user_id,
					username: e.username,
					categories: fl(e.categories_json),
					socialEnabled: e.social_enabled !== 0,
					createdAt: Number(e.created_at),
					updatedAt: Number(e.updated_at)
				});
			}
			return r;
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
			let n = Array.from(new Set(t)).slice(0, 1e4);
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
		async listPendingReadingTopicRequests(t = 120) {
			let n = Math.max(1, Math.min(250, Math.floor(t))), r = await e.prepare("SELECT\n             r.id,\n             r.title,\n             r.category,\n             r.note,\n             r.user_id,\n             r.username,\n             r.created_at,\n             r.fulfilled_episode_id,\n             COUNT(v.user_id) AS vote_count\n           FROM topic_requests r\n           LEFT JOIN topic_votes v ON v.request_id = r.id\n           WHERE r.fulfilled_episode_id IS NULL\n             AND NOT EXISTS (\n               SELECT 1 FROM request_readings rr\n               WHERE rr.request_id = r.id AND rr.status = 'ready' AND rr.word_count >= 750\n             )\n           GROUP BY r.id\n           ORDER BY vote_count DESC, r.created_at ASC\n           LIMIT ?").bind(n).all().catch(() => ({ results: null }));
			return r.results ? r.results.map((e) => ({
				id: e.id,
				title: e.title,
				category: hc.has(e.category) ? e.category : "Libros",
				note: e.note || "",
				userId: e.user_id,
				username: e.username,
				createdAt: Number(e.created_at),
				voteCount: Number(e.vote_count ?? 0),
				votedByMe: !1,
				fulfilledEpisodeId: e.fulfilled_episode_id ?? null
			})) : this.listTopicRequests(null, n);
		},
		async listOpenTopicRequests() {
			return ((await e.prepare("SELECT id, title, category FROM topic_requests WHERE fulfilled_episode_id IS NULL ORDER BY created_at DESC LIMIT 500").all()).results ?? []).map((e) => ({
				id: e.id,
				title: e.title,
				category: hc.has(e.category) ? e.category : "Libros"
			}));
		},
		async markTopicRequestFulfilled(t, n) {
			await e.prepare("UPDATE topic_requests SET fulfilled_episode_id = ? WHERE id = ?").bind(n, t).run();
		},
		async listTopicRequestVoterIds(t) {
			return ((await e.prepare("SELECT user_id FROM topic_votes WHERE request_id = ? LIMIT 100").bind(t).all()).results ?? []).map((e) => e.user_id).filter(Boolean);
		},
		async setLiveListener({ sessionKey: t, episodeId: n, active: r, nowMs: i }) {
			let a = i ?? Date.now(), o = a - xc;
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
			let n = (t ?? Date.now()) - xc;
			try {
				let t = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all(), r = {};
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (r[e.episode_id] = Number(e.cnt));
				return r;
			} catch {
				return {};
			}
		},
		async getLiveListenerProfilesByEpisode(t) {
			let n = (t ?? Date.now()) - xc;
			try {
				let t = await e.prepare("SELECT user_id, username, avatar_seed, current_episode_id\n             FROM community_profiles\n             WHERE current_episode_id IS NOT NULL AND last_active_at >= ?\n             ORDER BY last_active_at DESC\n             LIMIT 200").bind(n).all(), r = {};
				for (let e of t.results ?? []) {
					let t = e.current_episode_id;
					if (!t || !e.user_id) continue;
					let n = r[t] ?? [];
					n.length >= 25 || n.some((t) => t.userId === e.user_id) || (n.push({
						userId: e.user_id,
						username: e.username || "Oyente",
						avatarSeed: e.avatar_seed || V(e.user_id || e.username)
					}), r[t] = n);
				}
				return r;
			} catch {
				return {};
			}
		},
		async upsertCommunityProfile({ userId: t, username: n, avatarSeed: r, currentEpisodeId: i, currentEpisodeTitle: a, markActive: o = !0, nowMs: s }) {
			let c = s ?? Date.now(), l = r && dc(r) ? r.trim() : V(t || n), u = n.trim().slice(0, 40) || "Oyente", d = i !== void 0, f = d ? i : null, p = d && a ? a.slice(0, 140) : null;
			try {
				if (d) {
					let n = 1, r = nl(c);
					if (o && f) try {
						let i = await e.prepare("SELECT streak_days, last_listen_day FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first(), a = rl(Number(i?.streak_days ?? 0), i?.last_listen_day ?? null, c);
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
		async listCommunityListeners(t = 50, n, r) {
			let i = n ?? Date.now(), a = Math.max(1, Math.min(1e3, Math.floor(t))), o = Math.max(0, Math.min(1e4, Math.floor(r?.offset ?? 0))), s = r?.sort === "newest" || r?.sort === "oldest" ? r.sort : "active", c = (r?.query ?? "").trim().toLowerCase().slice(0, 40).replace(/[\\%_]/g, (e) => `\\${e}`), l = c ? "WHERE LOWER(username) LIKE ? ESCAPE '\\'" : "", u = c ? [`%${c}%`] : [], d = s === "newest" ? "ORDER BY COALESCE(NULLIF(created_at, 0), last_active_at) DESC, last_active_at DESC" : s === "oldest" ? "ORDER BY COALESCE(NULLIF(created_at, 0), last_active_at) ASC, last_active_at ASC" : "ORDER BY last_active_at DESC", f = i - xc;
			try {
				let [t, n] = await Promise.all([e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first(), e.prepare(`SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at, created_at, bio, streak_days
               FROM community_profiles
               ${l}
               ${d}
               LIMIT ? OFFSET ?`).bind(...u, a + 1, o).all().catch(() => e.prepare(`SELECT user_id, username, avatar_seed, current_episode_id, current_episode_title, last_active_at
                   FROM community_profiles
                   ${l}
                   ORDER BY last_active_at ${s === "oldest" ? "ASC" : "DESC"}
                   LIMIT ? OFFSET ?`).bind(...u, a + 1, o).all())]), r = n.results ?? [], i = r.length > a, c = r.slice(0, a).map((e) => {
					let t = Number(e.last_active_at || 0), n = Number(e.created_at || 0);
					return {
						userId: e.user_id,
						username: e.username,
						avatarSeed: e.avatar_seed || V(e.user_id),
						currentEpisodeId: e.current_episode_id,
						currentEpisodeTitle: e.current_episode_title,
						isListeningNow: !!(e.current_episode_id && t >= f),
						lastActiveAt: t,
						createdAt: n > 0 ? n : t,
						streakDays: Number(e.streak_days ?? 0),
						bio: e.bio ?? "",
						isHost: B(e.username)
					};
				});
				return s === "active" && c.sort((e, t) => Number(t.isListeningNow) - Number(e.isListeningNow) || t.lastActiveAt - e.lastActiveAt), {
					totalRegistered: Number(t?.cnt ?? c.length),
					listeners: c,
					hasMore: i
				};
			} catch {
				return {
					totalRegistered: 0,
					listeners: [],
					hasMore: !1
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
			for (let e of l.results ?? []) Ts(e.reaction) && Number(e.cnt) > 0 && (u[e.reaction] = Number(e.cnt));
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
			let a = Date.now(), o = n.trim().slice(0, 40) || "Oyente", s = V(t || o);
			return await e.prepare("INSERT INTO community_profiles (user_id, username, avatar_seed, last_active_at, created_at, bio, favorite_episode_id)\n           VALUES (?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET\n             username = excluded.username,\n             bio = excluded.bio,\n             favorite_episode_id = excluded.favorite_episode_id").bind(t, o, s, a, a, r, i).run(), {
				bio: r,
				favoriteEpisodeId: i
			};
		},
		async listClubDebateReplies(t, n = 40) {
			let r = Math.max(1, Math.min(100, Math.floor(n)));
			try {
				let [n, i] = await Promise.all([
					e.prepare("SELECT id, topic_id, user_id, username, body, created_at FROM club_debate_replies WHERE topic_id = ? ORDER BY created_at DESC LIMIT ?").bind(t, r).all(),
					e.prepare("SELECT user_id, avatar_seed FROM community_profiles LIMIT 2000").all().catch(() => ({ results: [] })),
					e.prepare("SELECT COUNT(*) AS cnt FROM community_profiles").first().catch(() => ({ cnt: 0 }))
				]), a = /* @__PURE__ */ new Map();
				for (let e of i.results ?? []) e.user_id && e.avatar_seed && a.set(e.user_id, e.avatar_seed);
				return (n.results ?? []).map((e) => ({
					id: e.id,
					topicId: e.topic_id,
					userId: e.user_id,
					username: e.username,
					avatarSeed: a.get(e.user_id) || V(e.user_id || e.username),
					isHost: B(e.username),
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
				avatarSeed: (await e.prepare("SELECT avatar_seed FROM community_profiles WHERE user_id = ? LIMIT 1").bind(n).first().catch(() => null))?.avatar_seed || V(n || r),
				isHost: B(r),
				body: i,
				createdAt: o
			};
		},
		async deleteClubDebateReply(t, n) {
			let r = await e.prepare("DELETE FROM club_debate_replies WHERE id = ? AND user_id = ?").bind(t, n).run();
			return { deleted: Number(r.meta?.changes ?? 0) > 0 };
		},
		async getCommunityHubData(t, n, r, i = 5) {
			let a = r ?? Date.now(), o = lc(a), s = a - xc, [c, l, u, d, f, p, m, h, g, _, v] = await Promise.all([
				e.prepare("SELECT id, topic_id, user_id, username, body, created_at FROM club_debate_replies WHERE topic_id = ? ORDER BY created_at DESC LIMIT 30").bind(o.topicId).all().catch(() => ({ results: [] })),
				e.prepare("SELECT id, episode_id, user_id, username, body, created_at FROM episode_comments ORDER BY created_at DESC LIMIT 40").all().catch(() => ({ results: [] })),
				e.prepare("SELECT id, episode_id, user_id, username, timestamp_seconds, body, created_at FROM public_episode_notes ORDER BY created_at DESC LIMIT 30").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, last_active_at, streak_days FROM community_profiles ORDER BY last_active_at DESC LIMIT 2000").all().catch(() => e.prepare("SELECT user_id, username, avatar_seed, current_episode_id, last_active_at FROM community_profiles ORDER BY last_active_at DESC LIMIT 2000").all().catch(() => ({ results: [] }))),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM episode_comments GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM episode_recommendations GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM public_episode_notes GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM episode_reactions GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM episode_likes GROUP BY user_id").all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, COUNT(*) AS cnt FROM club_debate_replies GROUP BY user_id").all().catch(() => ({ results: [] })),
				t ? e.prepare("SELECT following_id FROM user_follows WHERE follower_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })
			]), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map();
			for (let e of d.results ?? []) {
				let t = Number(e.last_active_at ?? 0), n = e.avatar_seed || V(e.user_id || e.username);
				y.set(e.user_id, n), b.set(e.user_id, {
					username: e.username,
					avatarSeed: n,
					streakDays: Number(e.streak_days ?? 0),
					lastActiveAt: t,
					isListeningNow: !!(e.current_episode_id && t >= s)
				});
			}
			let x = (e) => {
				let t = /* @__PURE__ */ new Map();
				for (let n of e ?? []) n.user_id && t.set(n.user_id, Number(n.cnt ?? 0));
				return t;
			}, S = x(f.results), C = x(p.results), w = x(m.results), T = x(h.results), E = x(g.results), D = x(_.results), O = [];
			for (let [e, t] of b.entries()) {
				let n = S.get(e) ?? 0, r = C.get(e) ?? 0, i = w.get(e) ?? 0, a = T.get(e) ?? 0, o = E.get(e) ?? 0, s = D.get(e) ?? 0, c = n * 3 + r * 3 + i * 2 + a + o + s * 2 + t.streakDays * 2;
				O.push({
					userId: e,
					username: t.username,
					avatarSeed: t.avatarSeed,
					isHost: B(t.username),
					score: c,
					streakDays: t.streakDays,
					commentsCount: n,
					recommendationsCount: r,
					notesCount: i,
					isListeningNow: t.isListeningNow
				});
			}
			O.sort((e, t) => {
				if (t.score !== e.score) return t.score - e.score;
				let n = b.get(e.userId)?.lastActiveAt ?? 0;
				return (b.get(t.userId)?.lastActiveAt ?? 0) - n;
			});
			let k = (v.results ?? []).map((e) => e.following_id).filter(Boolean), ee = new Set(k);
			t && ee.add(t);
			let A = (e) => n !== "following" || !!t && ee.has(e), te = (l.results ?? []).filter((e) => A(e.user_id)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: y.get(e.user_id) || V(e.user_id || e.username),
				isHost: B(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			})), ne = (u.results ?? []).filter((e) => A(e.user_id)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: y.get(e.user_id) || V(e.user_id || e.username),
				isHost: B(e.username),
				timestampSeconds: Number(e.timestamp_seconds),
				body: e.body,
				createdAt: Number(e.created_at)
			})), j = (c.results ?? []).map((e) => ({
				id: e.id,
				topicId: e.topic_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: y.get(e.user_id) || V(e.user_id || e.username),
				isHost: B(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			}));
			return {
				debate: {
					...o,
					replies: j
				},
				podium: O.slice(0, Math.max(1, Math.min(2e3, Math.floor(i || 5)))),
				recentComments: te,
				recentNotes: ne,
				followingIds: k,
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
			let r = (n ?? Date.now()) - Sc;
			try {
				return ((await e.prepare("SELECT id, room_id, episode_id, episode_title, from_user_id, from_username, from_avatar_seed, to_user_id, status, created_at, responded_at\n             FROM room_invites\n             WHERE to_user_id = ? AND status = 'pending' AND created_at >= ?\n             ORDER BY created_at DESC\n             LIMIT 10").bind(t, r).all()).results ?? []).map((e) => ({
					id: e.id,
					roomId: e.room_id,
					episodeId: e.episode_id,
					episodeTitle: e.episode_title,
					fromUserId: e.from_user_id,
					fromUsername: e.from_username,
					fromAvatarSeed: e.from_avatar_seed || V(e.from_user_id || e.from_username),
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
				fromAvatarSeed: o.from_avatar_seed || V(o.from_user_id || o.from_username),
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
					avatarSeed: e.avatar_seed || V(e.blocked_id),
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
			let a = await e.prepare("SELECT strike_count, last_sanction_at, permanent, voice_banned_until, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t.reportedUserId).first().catch(() => null), o = Number(a?.last_sanction_at ?? 0), [s, c] = await Promise.all([e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ? AND created_at > ?").bind(t.reportedUserId, o).first(), e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ?").bind(t.reportedUserId).first()]), l = Number(s?.cnt ?? 1), u = Number(c?.cnt ?? l), d = gn({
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
			let s = r === "solo-30d" ? 1 : r === "solo-60d" ? 2 : 3, c = +(r === "permanent"), l = r === "solo-30d" ? o + un : r === "solo-60d" ? o + dn : null;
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
			let r = (n ?? Date.now()) - fn;
			try {
				let [n, i] = await Promise.all([e.prepare("SELECT room_id, host_user_id, host_username, host_avatar_seed, episode_id, episode_title, topic, peer_count, max_peers, is_locked, created_at, updated_at\n               FROM active_public_rooms\n               WHERE updated_at >= ? AND is_locked = 0 AND peer_count < max_peers\n               ORDER BY updated_at DESC\n               LIMIT 30").bind(r).all(), t ? e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ?\n                   UNION\n                   SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })]), a = new Set((i.results ?? []).map((e) => e.other_id));
				return (n.results ?? []).filter((e) => !a.has(e.host_user_id)).map((e) => ({
					roomId: e.room_id,
					hostUserId: e.host_user_id,
					hostUsername: e.host_username,
					hostAvatarSeed: e.host_avatar_seed || V(e.host_user_id || e.host_username),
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
			let i = r ?? Date.now(), a = i - Cc;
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
			let n = (t ?? Date.now()) - wc;
			try {
				return ((await e.prepare("SELECT key, updated_at FROM push_feed_state\n             WHERE key LIKE 'viral:%' AND updated_at >= ?\n             ORDER BY updated_at DESC\n             LIMIT 20").bind(n).all()).results ?? []).map((e) => e.key.slice(6)).filter(Boolean);
			} catch {
				return [];
			}
		},
		async getListenerRankings(e, t = 10, n) {
			let r = Math.max(1, Math.min(50, Math.floor(t))), i = (await this.getCommunityHubData(e, "all", n, 2e3)).podium, a = i.slice(0, r), o = null;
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
					avatarSeed: String(e.avatar_seed || V(t)),
					body: String(e.body || ""),
					stickerId: e.sticker_id ? String(e.sticker_id) : null,
					gifUrl: e.gif_url ? String(e.gif_url) : null,
					createdAt: Number(e.created_at || 0)
				}), m.set(n, i);
			}
			let h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
			for (let e of p.results ?? []) {
				let t = String(e.post_id), n = String(e.reaction);
				if (!Si(n)) continue;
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
					avatarSeed: String(e.avatar_seed || V(n)),
					isHost: B(r),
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
			let n = H(), r = Date.now(), i = t.body.replace(/\s+/g, " ").trim().slice(0, 420), a = bi(t.stickerId) ? t.stickerId.trim() : null, o = en(t.gifUrl) ? t.gifUrl.trim() : null, s = t.postType ?? "note", c = t.episodeId ? t.episodeId.trim().slice(0, 180) : null, l = t.episodeTitle ? t.episodeTitle.trim().slice(0, 200) : null, u = t.meta ? JSON.stringify(t.meta) : null, d = dc(t.avatarSeed) ? t.avatarSeed : V(t.userId);
			return await e.prepare("INSERT INTO club_posts (id, user_id, username, avatar_seed, body, sticker_id, gif_url, post_type, episode_id, episode_title, meta_json, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(n, t.userId, t.username, d, i, a, o, s, c, l, u, r).run(), {
				id: n,
				userId: t.userId,
				username: t.username,
				avatarSeed: d,
				isHost: B(t.username),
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
			let r = H(), i = Date.now(), a = t.body.replace(/\s+/g, " ").trim().slice(0, 280), o = bi(t.stickerId) ? t.stickerId.trim() : null, s = en(t.gifUrl) ? t.gifUrl.trim() : null, c = dc(t.avatarSeed) ? t.avatarSeed : V(t.userId);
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
			for (let e of o.results ?? []) Si(e.reaction) && (s[e.reaction] = Number(e.cnt || 0));
			return {
				postId: t,
				reaction: r,
				active: a,
				reactions: s
			};
		},
		async createDirectAudioShare(t) {
			let n = H(), r = Date.now(), i = (t.message || "").replace(/\s+/g, " ").trim().slice(0, 220), a = bi(t.stickerId) ? t.stickerId.trim() : null, o = t.sagaId ? t.sagaId.trim().slice(0, 160) : null, s = dc(t.fromAvatarSeed) ? t.fromAvatarSeed : V(t.fromUserId);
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
					fromAvatarSeed: String(e.from_avatar_seed || V(n)),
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
					avatarSeed: String(e.avatar_seed || V(t)),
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
		async countGlobalChatMessages() {
			try {
				let t = await e.prepare("SELECT COUNT(*) AS cnt FROM club_global_chat").first();
				return Number(t?.cnt ?? 0);
			} catch {
				return 0;
			}
		},
		async listGlobalChatMessages(t) {
			let n = Math.min(100, Math.max(1, Math.floor(t.limit ?? 10))), r = typeof t.before == "number" && Number.isFinite(t.before) && t.before > 0 ? Math.floor(t.before) : null, i = new Set(t.hiddenUserIds ?? []), a = t.viewerUserId ?? null, o = ((r ? await e.prepare("SELECT id, user_id, username, avatar_seed, body, sticker_id, gif_url, reply_to_id, reply_to_username, reply_to_body, episode_id, episode_title, created_at\n               FROM club_global_chat\n               WHERE created_at < ?\n               ORDER BY created_at DESC\n               LIMIT ?").bind(r, n).all() : await e.prepare("SELECT id, user_id, username, avatar_seed, body, sticker_id, gif_url, reply_to_id, reply_to_username, reply_to_body, episode_id, episode_title, created_at\n               FROM club_global_chat\n               ORDER BY created_at DESC\n               LIMIT ?").bind(n).all()).results ?? []).filter((e) => !i.has(String(e.user_id || ""))).reverse();
			if (o.length === 0) return [];
			let s = o.map((e) => String(e.id)), c = s.map(() => "?").join(","), l = await e.prepare(`SELECT message_id, user_id, reaction
           FROM club_global_chat_reactions
           WHERE message_id IN (${c})`).bind(...s).all(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
			for (let e of l.results ?? []) {
				let t = String(e.message_id), n = String(e.reaction);
				if (!Si(n)) continue;
				let r = u.get(t) ?? {};
				if (r[n] = (r[n] ?? 0) + 1, u.set(t, r), a && String(e.user_id) === a) {
					let e = d.get(t) ?? [];
					e.includes(n) || e.push(n), d.set(t, e);
				}
			}
			return o.map((e) => {
				let t = String(e.id), n = String(e.user_id || ""), r = String(e.username || "Oyente");
				return {
					id: t,
					userId: n,
					username: r,
					avatarSeed: String(e.avatar_seed || V(n)),
					isHost: B(r),
					body: String(e.body || ""),
					stickerId: e.sticker_id ? String(e.sticker_id) : null,
					gifUrl: e.gif_url ? String(e.gif_url) : null,
					replyToId: e.reply_to_id ? String(e.reply_to_id) : null,
					replyToUsername: e.reply_to_username ? String(e.reply_to_username) : null,
					replyToBody: e.reply_to_body ? String(e.reply_to_body) : null,
					episodeId: e.episode_id ? String(e.episode_id) : null,
					episodeTitle: e.episode_title ? String(e.episode_title) : null,
					createdAt: Number(e.created_at || 0),
					reactions: u.get(t) ?? {},
					myReactions: d.get(t) ?? []
				};
			});
		},
		async createGlobalChatMessage(t) {
			let n = H(), r = Date.now(), i = t.body.replace(/\s+/g, " ").trim().slice(0, 320), a = bi(t.stickerId) ? t.stickerId.trim() : null, o = en(t.gifUrl) ? t.gifUrl.trim() : null, s = dc(t.avatarSeed) ? t.avatarSeed : V(t.userId), c = t.replyToId ? t.replyToId.slice(0, 80) : null, l = t.replyToUsername ? t.replyToUsername.slice(0, 40) : null, u = t.replyToBody ? t.replyToBody.slice(0, 120) : null, d = t.episodeId ? t.episodeId.slice(0, 180) : null, f = t.episodeTitle ? t.episodeTitle.slice(0, 200) : null;
			return await e.prepare("INSERT INTO club_global_chat (id, user_id, username, avatar_seed, body, sticker_id, gif_url, reply_to_id, reply_to_username, reply_to_body, episode_id, episode_title, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(n, t.userId, t.username, s, i, a, o, c, l, u, d, f, r).run(), await e.prepare("DELETE FROM club_global_chat WHERE id NOT IN (\n             SELECT id FROM club_global_chat ORDER BY created_at DESC LIMIT 200\n           )").run(), {
				id: n,
				userId: t.userId,
				username: t.username,
				avatarSeed: s,
				isHost: B(t.username),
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
			for (let e of o.results ?? []) Si(e.reaction) && (s[e.reaction] = Number(e.cnt || 0));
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
			if (!a && i.length >= 2) {
				let t = await e.prepare("SELECT user_id, username FROM username_registry WHERE slug = ? LIMIT 1").bind(i).first().catch(() => null);
				t && (a = t);
			}
			if (!a || a.user_id === t.invitedUserId) return { recorded: !1 };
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
					avatarSeed: e.avatar_seed || V(e.user_id),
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
		async listEpisodeClips() {
			let t = await e.prepare("SELECT episode_id, start_seconds, end_seconds, hook_title, quote, clips_json, updated_at\n           FROM episode_clips\n           WHERE status = 'ready'").all().catch(() => e.prepare("SELECT episode_id, start_seconds, end_seconds, hook_title, quote, updated_at\n               FROM episode_clips\n               WHERE status = 'ready'").all().catch(() => ({ results: [] }))), n = {};
			for (let e of t.results ?? []) {
				let t = String(e.episode_id || "");
				if (!t) continue;
				let r = Number(e.updated_at || 0), i = [], a = typeof e.clips_json == "string" ? e.clips_json.trim() : "";
				if (a && a !== "[]") try {
					let e = JSON.parse(a);
					if (Array.isArray(e)) for (let n of e) {
						if (!n || typeof n != "object") continue;
						let e = n, a = Number(e.startSeconds ?? 0), o = Number(e.endSeconds ?? 0);
						!Number.isFinite(a) || !Number.isFinite(o) || o <= a || i.push({
							episodeId: t,
							startSeconds: a,
							endSeconds: o,
							hookTitle: String(e.hookTitle || ""),
							quote: String(e.quote || ""),
							updatedAt: Number(e.updatedAt || r)
						});
					}
				} catch {
					i = [];
				}
				if (i.length === 0) {
					let n = Number(e.start_seconds ?? 0), a = Number(e.end_seconds ?? 0), o = String(e.hook_title || ""), s = String(e.quote || "");
					Number.isFinite(n) && Number.isFinite(a) && a > n && (i = [{
						episodeId: t,
						startSeconds: n,
						endSeconds: a,
						hookTitle: o,
						quote: s,
						updatedAt: r
					}]);
				}
				i.length > 0 && (n[t] = i.slice(0, 5));
			}
			return n;
		},
		async listEpisodeClipRecords() {
			let t = await e.prepare("SELECT episode_id, start_seconds, end_seconds, clips_json, status, attempts, updated_at FROM episode_clips").all().catch(() => e.prepare("SELECT episode_id, start_seconds, end_seconds, status, attempts, updated_at FROM episode_clips").all().catch(() => ({ results: [] }))), n = {};
			for (let e of t.results ?? []) {
				if (!e.episode_id) continue;
				let t = 0, r = 0, i = "clips_json" in e && typeof e.clips_json == "string" ? e.clips_json.trim() : "";
				if (i && i !== "[]") try {
					let e = JSON.parse(i);
					if (Array.isArray(e) && e.length > 0) {
						t = e.length;
						let n = 0, i = 0;
						for (let t of e) if (t && typeof t == "object") {
							let e = t, r = Math.max(0, Number(e.endSeconds ?? 0) - Number(e.startSeconds ?? 0));
							Number.isFinite(r) && r > 0 && (n += r, i += 1);
						}
						r = i > 0 ? n / i : 0;
					}
				} catch {
					t = 0, r = 0;
				}
				t === 0 && String(e.status || "") === "ready" && Number(e.end_seconds || 0) > Number(e.start_seconds || 0) && (t = 1, r = Math.max(0, Number(e.end_seconds || 0) - Number(e.start_seconds || 0))), n[e.episode_id] = {
					status: String(e.status || "pending"),
					attempts: Number(e.attempts || 0),
					updatedAt: Number(e.updated_at || 0),
					clipCount: t,
					avgDurationSeconds: r
				};
			}
			return n;
		},
		async saveEpisodeClips(t, n) {
			let r = n.slice(0, 5).map((e) => ({
				...e,
				episodeId: t,
				startSeconds: Math.floor(e.startSeconds),
				endSeconds: Math.floor(e.endSeconds)
			}));
			if (r.length === 0) return;
			let i = r[0], a = Date.now();
			await e.prepare("INSERT INTO episode_clips (\n            episode_id, start_seconds, end_seconds, hook_title, quote, clips_json, status, attempts, updated_at\n          ) VALUES (?, ?, ?, ?, ?, ?, 'ready', 1, ?)\n          ON CONFLICT(episode_id) DO UPDATE SET\n            start_seconds = excluded.start_seconds,\n            end_seconds = excluded.end_seconds,\n            hook_title = excluded.hook_title,\n            quote = excluded.quote,\n            clips_json = excluded.clips_json,\n            status = 'ready',\n            updated_at = excluded.updated_at").bind(t, i.startSeconds, i.endSeconds, i.hookTitle, i.quote, JSON.stringify(r), a).run();
		},
		async saveEpisodeClip(e, t) {
			await this.saveEpisodeClips(e, [t]);
		},
		async markEpisodeClipFailed(t) {
			await e.prepare("INSERT INTO episode_clips (episode_id, start_seconds, end_seconds, status, attempts, updated_at)\n           VALUES (?, 0, 0, 'failed', 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             status = 'failed',\n             attempts = episode_clips.attempts + 1,\n             updated_at = excluded.updated_at").bind(t, Date.now()).run().catch(() => void 0);
		},
		async getEpisodeClipCaptions(t, n) {
			let r = Math.max(0, Math.floor(n || 0));
			try {
				let n = await e.prepare("SELECT updated_at, duration, words_json FROM episode_clip_captions WHERE episode_id = ? AND clip_index = ? LIMIT 1").bind(t, r).first();
				return !n || !n.words_json ? null : {
					updatedAt: Number(n.updated_at || 0),
					duration: Number(n.duration || 0),
					wordsJson: String(n.words_json)
				};
			} catch {
				return null;
			}
		},
		async saveEpisodeClipCaptions(t, n, r) {
			let i = Math.max(0, Math.floor(n || 0));
			try {
				await e.prepare("CREATE TABLE IF NOT EXISTS episode_clip_captions (\n              episode_id TEXT NOT NULL,\n              clip_index INTEGER NOT NULL DEFAULT 0,\n              updated_at INTEGER NOT NULL,\n              duration REAL NOT NULL,\n              words_json TEXT NOT NULL,\n              PRIMARY KEY (episode_id, clip_index)\n            )").run(), await e.prepare("INSERT INTO episode_clip_captions (episode_id, clip_index, updated_at, duration, words_json)\n             VALUES (?, ?, ?, ?, ?)\n             ON CONFLICT(episode_id, clip_index) DO UPDATE SET\n               updated_at = excluded.updated_at,\n               duration = excluded.duration,\n               words_json = excluded.words_json").bind(t, i, Math.floor(r.updatedAt || Date.now()), Number(r.duration || 0), r.wordsJson).run();
			} catch {}
		},
		async listReadyTranscriptEpisodeIds() {
			return ((await e.prepare("SELECT episode_id FROM episode_transcripts WHERE status = 'ready'").all().catch(() => ({ results: [] }))).results ?? []).map((e) => String(e.episode_id)).filter(Boolean);
		},
		async listEpisodeTranscriptRecords() {
			let t = await e.prepare("SELECT episode_id, status, attempts, updated_at, word_count FROM episode_transcripts").all().catch(() => ({ results: [] })), n = {};
			for (let e of t.results ?? []) n[String(e.episode_id)] = {
				status: String(e.status || "failed"),
				attempts: Number(e.attempts || 0),
				updatedAt: Number(e.updated_at || 0),
				wordCount: Number(e.word_count || 0)
			};
			return n;
		},
		async getEpisodeTranscript(t) {
			if (!t) return null;
			let n = await e.prepare("SELECT episode_id, title, subtitle, reading_minutes, word_count, sections_json, updated_at\n           FROM episode_transcripts\n           WHERE episode_id = ? AND status = 'ready'\n           LIMIT 1").bind(t).first().catch(() => null);
			if (!n) return null;
			let r = ea(String(n.sections_json || "[]"));
			if (r.length === 0) return null;
			let i = [];
			try {
				await e.prepare("CREATE TABLE IF NOT EXISTS content_wiki_refs (\n             content_kind TEXT NOT NULL,\n             content_id TEXT NOT NULL,\n             refs_json TEXT NOT NULL,\n             updated_at INTEGER NOT NULL,\n             PRIMARY KEY (content_kind, content_id)\n           )").run();
				let n = await e.prepare("SELECT refs_json FROM content_wiki_refs WHERE content_kind = 'episode' AND content_id = ? LIMIT 1").bind(t).first();
				if (n?.refs_json) {
					let e = JSON.parse(n.refs_json);
					Array.isArray(e) && (i = e);
				}
			} catch {}
			return {
				episodeId: String(n.episode_id || t),
				title: String(n.title || ""),
				subtitle: String(n.subtitle || ""),
				readingMinutes: Math.max(1, Number(n.reading_minutes || 1)),
				wordCount: Math.max(0, Number(n.word_count || 0)),
				sections: r,
				...i.length > 0 ? { wikiRefs: i } : {},
				updatedAt: Number(n.updated_at || 0)
			};
		},
		async getEpisodeTranscriptsPack(t) {
			let n = Array.from(new Set(t.map((e) => (e || "").trim()).filter(Boolean))).slice(0, 20);
			if (n.length === 0) return [];
			let r = n.map(() => "?").join(", "), i = await e.prepare(`SELECT episode_id, title, subtitle, reading_minutes, word_count, sections_json, updated_at
           FROM episode_transcripts
           WHERE episode_id IN (${r}) AND status = 'ready'`).bind(...n).all().catch(() => ({ results: [] })), a = /* @__PURE__ */ new Map();
			try {
				let t = await e.prepare(`SELECT content_id, refs_json FROM content_wiki_refs WHERE content_kind = 'episode' AND content_id IN (${r})`).bind(...n).all();
				for (let e of t.results ?? []) try {
					let t = JSON.parse(e.refs_json);
					Array.isArray(t) && a.set(String(e.content_id), t);
				} catch {}
			} catch {}
			let o = [];
			for (let e of i.results ?? []) {
				let t = String(e.episode_id || ""), n = ea(String(e.sections_json || "[]"));
				if (!t || n.length === 0) continue;
				let r = a.get(t);
				o.push({
					episodeId: t,
					title: String(e.title || ""),
					subtitle: String(e.subtitle || ""),
					readingMinutes: Math.max(1, Number(e.reading_minutes || 1)),
					wordCount: Math.max(0, Number(e.word_count || 0)),
					sections: n,
					...r && r.length > 0 ? { wikiRefs: r } : {},
					updatedAt: Number(e.updated_at || 0)
				});
			}
			return o;
		},
		async saveEpisodeTranscript(t) {
			let n = t.updatedAt || Date.now();
			if (await e.prepare("INSERT INTO episode_transcripts (\n             episode_id, title, subtitle, reading_minutes, word_count, sections_json,\n             status, attempts, updated_at\n           )\n           VALUES (?, ?, ?, ?, ?, ?, 'ready', 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             title = excluded.title,\n             subtitle = excluded.subtitle,\n             reading_minutes = excluded.reading_minutes,\n             word_count = excluded.word_count,\n             sections_json = excluded.sections_json,\n             status = 'ready',\n             attempts = episode_transcripts.attempts + 1,\n             updated_at = excluded.updated_at").bind(t.episodeId, t.title, t.subtitle, t.readingMinutes, t.wordCount, JSON.stringify(t.sections), n).run(), Array.isArray(t.wikiRefs) && t.wikiRefs.length > 0) try {
				await e.prepare("CREATE TABLE IF NOT EXISTS content_wiki_refs (\n               content_kind TEXT NOT NULL,\n               content_id TEXT NOT NULL,\n               refs_json TEXT NOT NULL,\n               updated_at INTEGER NOT NULL,\n               PRIMARY KEY (content_kind, content_id)\n             )").run(), await e.prepare("INSERT INTO content_wiki_refs (content_kind, content_id, refs_json, updated_at)\n               VALUES ('episode', ?, ?, ?)\n               ON CONFLICT(content_kind, content_id) DO UPDATE SET\n                 refs_json = excluded.refs_json,\n                 updated_at = excluded.updated_at").bind(t.episodeId, JSON.stringify(t.wikiRefs.slice(0, 8)), n).run();
			} catch {}
		},
		async markEpisodeTranscriptFailed(t, n) {
			let r = typeof n == "number" && Number.isFinite(n) ? n : Date.now();
			await e.prepare("INSERT INTO episode_transcripts (\n             episode_id, title, subtitle, reading_minutes, word_count, sections_json,\n             status, attempts, updated_at\n           )\n           VALUES (?, '', '', 0, 0, '[]', 'failed', 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             status = 'failed',\n             attempts = episode_transcripts.attempts + 1,\n             updated_at = excluded.updated_at").bind(t, r).run().catch(() => void 0);
		},
		async listCommunityReadings(t, n = 500) {
			await mc(e);
			let r = Math.max(1, Math.min(2e3, Math.floor(n))), i = await e.prepare("SELECT\n             rr.request_id,\n             rr.title,\n             rr.subtitle,\n             rr.category,\n             rr.requested_by_user_id,\n             rr.requested_by_username,\n             rr.reading_minutes,\n             rr.word_count,\n             rr.cover_palette,\n             rr.cover_emblem,\n             rr.cover_image_url,\n             rr.created_at,\n             rr.updated_at,\n             p.avatar_seed AS avatar_seed,\n             (SELECT COUNT(*) FROM request_reading_likes rl WHERE rl.request_id = rr.request_id) AS like_count,\n             (SELECT COUNT(*) FROM request_reading_comments rc WHERE rc.request_id = rr.request_id) AS comment_count,\n             (SELECT COUNT(*) FROM request_reading_views rv WHERE rv.request_id = rr.request_id) AS read_count,\n             (SELECT COUNT(*) FROM request_reading_audio_votes ra WHERE ra.request_id = rr.request_id) AS audio_vote_count,\n             COALESCE((SELECT rs.share_count FROM request_reading_share_counts rs WHERE rs.request_id = rr.request_id), 0) AS share_count\n           FROM request_readings rr\n           LEFT JOIN topic_requests tr ON tr.id = rr.request_id\n           LEFT JOIN community_profiles p ON p.user_id = rr.requested_by_user_id\n           WHERE rr.status = 'ready' AND (tr.fulfilled_episode_id IS NULL OR tr.id IS NULL)\n           ORDER BY rr.created_at DESC\n           LIMIT ?").bind(r).all().catch(() => ({ results: [] })), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			if (t) {
				let [n, r] = await Promise.all([e.prepare("SELECT request_id FROM request_reading_likes WHERE user_id = ?").bind(t).all().catch(() => ({ results: [] })), e.prepare("SELECT request_id FROM request_reading_audio_votes WHERE user_id = ?").bind(t).all().catch(() => ({ results: [] }))]);
				for (let e of n.results ?? []) e.request_id && a.add(e.request_id);
				for (let e of r.results ?? []) e.request_id && o.add(e.request_id);
			}
			return (i.results ?? []).map((e) => {
				let t = String(e.request_id || ""), n = hc.has(String(e.category)) ? String(e.category) : "Libros", r = String(e.requested_by_user_id || ""), i = String(e.requested_by_username || "Oyente");
				return {
					id: t,
					requestId: t,
					title: String(e.title || ""),
					subtitle: String(e.subtitle || ""),
					category: n,
					requestedByUserId: r,
					requestedByUsername: i,
					requestedByAvatarSeed: String(e.avatar_seed || r || i),
					readingMinutes: Math.max(1, Number(e.reading_minutes || 1)),
					wordCount: Math.max(0, Number(e.word_count || 0)),
					coverPalette: String(e.cover_palette || "") || da(n),
					coverEmblem: String(e.cover_emblem || "") || fa(n),
					...typeof e.cover_image_url == "string" && e.cover_image_url.trim().startsWith("https://") ? { coverImageUrl: e.cover_image_url.trim() } : {},
					likeCount: Number(e.like_count || 0),
					likedByMe: a.has(t),
					shareCount: Number(e.share_count || 0),
					commentCount: Number(e.comment_count || 0),
					readCount: Number(e.read_count || 0),
					wantAudioCount: Number(e.audio_vote_count || 0),
					wantAudioByMe: o.has(t),
					createdAt: Number(e.created_at || 0),
					updatedAt: Number(e.updated_at || 0)
				};
			});
		},
		async listCommunityReadingHeadings(t = 500) {
			let n = Math.max(1, Math.min(1e3, Math.floor(t))), r = await e.prepare("SELECT request_id, sections_json\n           FROM request_readings\n           WHERE status = 'ready'\n           ORDER BY created_at DESC\n           LIMIT ?").bind(n).all().catch(() => ({ results: [] })), i = {};
			for (let e of r.results ?? []) {
				let t = String(e.request_id || "");
				if (!t || !e.sections_json) continue;
				let n = Ta(String(e.sections_json)), r = [];
				for (let e of n) {
					if (r.length >= 8) break;
					let t = typeof e.heading == "string" ? e.heading.trim().slice(0, 80) : "", n = typeof e.keyTakeaway == "string" ? e.keyTakeaway.trim().slice(0, 90) : "", i = n ? `${t} — ${n}` : t;
					i && r.push(i);
				}
				r.length > 0 && (i[t] = r);
			}
			return i;
		},
		async getCommunityReadingFull(t, n) {
			if (!t) return null;
			await mc(e);
			let r = await e.prepare("SELECT\n             rr.request_id,\n             rr.title,\n             rr.subtitle,\n             rr.category,\n             rr.requested_by_user_id,\n             rr.requested_by_username,\n             rr.reading_minutes,\n             rr.word_count,\n             rr.cover_palette,\n             rr.cover_emblem,\n             rr.cover_image_url,\n             rr.sections_json,\n             rr.created_at,\n             rr.updated_at,\n             tr.fulfilled_episode_id AS fulfilled_episode_id,\n             p.avatar_seed AS avatar_seed,\n             (SELECT COUNT(*) FROM request_reading_likes rl WHERE rl.request_id = rr.request_id) AS like_count,\n             (SELECT COUNT(*) FROM request_reading_comments rc WHERE rc.request_id = rr.request_id) AS comment_count,\n             (SELECT COUNT(*) FROM request_reading_views rv WHERE rv.request_id = rr.request_id) AS read_count,\n             (SELECT COUNT(*) FROM request_reading_audio_votes ra WHERE ra.request_id = rr.request_id) AS audio_vote_count,\n             COALESCE((SELECT rs.share_count FROM request_reading_share_counts rs WHERE rs.request_id = rr.request_id), 0) AS share_count\n           FROM request_readings rr\n           LEFT JOIN topic_requests tr ON tr.id = rr.request_id\n           LEFT JOIN community_profiles p ON p.user_id = rr.requested_by_user_id\n           WHERE rr.request_id = ? AND rr.status = 'ready'\n           LIMIT 1").bind(t).first().catch(() => null);
			if (!r) return null;
			let i = Ta(String(r.sections_json || "[]"));
			if (i.length === 0) return null;
			let a = !1, o = !1;
			if (n) {
				let [r, i] = await Promise.all([e.prepare("SELECT 1 AS ok FROM request_reading_likes WHERE request_id = ? AND user_id = ? LIMIT 1").bind(t, n).first().catch(() => null), e.prepare("SELECT 1 AS ok FROM request_reading_audio_votes WHERE request_id = ? AND user_id = ? LIMIT 1").bind(t, n).first().catch(() => null)]);
				a = !!r, o = !!i;
			}
			let s = hc.has(String(r.category)) ? String(r.category) : "Libros", c = String(r.requested_by_user_id || ""), l = String(r.requested_by_username || "Oyente"), u = [], d = [];
			try {
				await e.prepare("CREATE TABLE IF NOT EXISTS content_wiki_refs (\n             content_kind TEXT NOT NULL,\n             content_id TEXT NOT NULL,\n             refs_json TEXT NOT NULL,\n             updated_at INTEGER NOT NULL,\n             PRIMARY KEY (content_kind, content_id)\n           )").run();
				let n = await e.prepare("SELECT refs_json FROM content_wiki_refs WHERE content_kind = 'reading' AND content_id = ? LIMIT 1").bind(t).first();
				if (n?.refs_json) {
					let e = JSON.parse(n.refs_json);
					Array.isArray(e) && (u = e);
				}
			} catch {}
			try {
				await e.prepare("CREATE TABLE IF NOT EXISTS content_sources (\n             content_kind TEXT NOT NULL,\n             content_id TEXT NOT NULL,\n             sources_json TEXT NOT NULL,\n             updated_at INTEGER NOT NULL,\n             PRIMARY KEY (content_kind, content_id)\n           )").run();
				let n = await e.prepare("SELECT sources_json FROM content_sources WHERE content_kind = 'reading' AND content_id = ? LIMIT 1").bind(t).first();
				if (n?.sources_json) {
					let e = JSON.parse(n.sources_json);
					Array.isArray(e) && (d = e);
				}
			} catch {}
			return {
				id: String(r.request_id || t),
				requestId: String(r.request_id || t),
				title: String(r.title || ""),
				subtitle: String(r.subtitle || ""),
				category: s,
				requestedByUserId: c,
				requestedByUsername: l,
				requestedByAvatarSeed: String(r.avatar_seed || c || l),
				readingMinutes: Math.max(1, Number(r.reading_minutes || 1)),
				wordCount: Math.max(0, Number(r.word_count || 0)),
				coverPalette: String(r.cover_palette || "") || da(s),
				coverEmblem: String(r.cover_emblem || "") || fa(s),
				...typeof r.cover_image_url == "string" && r.cover_image_url.trim().startsWith("https://") ? { coverImageUrl: r.cover_image_url.trim() } : {},
				likeCount: Number(r.like_count || 0),
				likedByMe: a,
				shareCount: Number(r.share_count || 0),
				commentCount: Number(r.comment_count || 0),
				readCount: Number(r.read_count || 0),
				wantAudioCount: Number(r.audio_vote_count || 0),
				wantAudioByMe: o,
				sections: i,
				...u.length > 0 ? { wikiRefs: u } : {},
				...d.length > 0 ? { sources: d } : {},
				fulfilledEpisodeId: r.fulfilled_episode_id ? String(r.fulfilled_episode_id) : null,
				createdAt: Number(r.created_at || 0),
				updatedAt: Number(r.updated_at || 0)
			};
		},
		async getCommunityReadingsPack(t, n) {
			let r = Array.from(new Set(t.map((e) => (e || "").trim()).filter(Boolean))).slice(0, 20);
			if (r.length === 0) return [];
			await mc(e);
			let i = r.map(() => "?").join(", "), a = await e.prepare(`SELECT
             rr.request_id,
             rr.title,
             rr.subtitle,
             rr.category,
             rr.requested_by_user_id,
             rr.requested_by_username,
             rr.reading_minutes,
             rr.word_count,
             rr.cover_palette,
             rr.cover_emblem,
             rr.cover_image_url,
             rr.sections_json,
             rr.created_at,
             rr.updated_at,
             tr.fulfilled_episode_id AS fulfilled_episode_id,
             p.avatar_seed AS avatar_seed,
             (SELECT COUNT(*) FROM request_reading_likes rl WHERE rl.request_id = rr.request_id) AS like_count,
             (SELECT COUNT(*) FROM request_reading_comments rc WHERE rc.request_id = rr.request_id) AS comment_count,
             (SELECT COUNT(*) FROM request_reading_views rv WHERE rv.request_id = rr.request_id) AS read_count,
             (SELECT COUNT(*) FROM request_reading_audio_votes ra WHERE ra.request_id = rr.request_id) AS audio_vote_count,
             COALESCE((SELECT rs.share_count FROM request_reading_share_counts rs WHERE rs.request_id = rr.request_id), 0) AS share_count
           FROM request_readings rr
           LEFT JOIN topic_requests tr ON tr.id = rr.request_id
           LEFT JOIN community_profiles p ON p.user_id = rr.requested_by_user_id
           WHERE rr.request_id IN (${i}) AND rr.status = 'ready'`).bind(...r).all().catch(() => ({ results: [] })), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
			if (n) {
				let [t, a] = await Promise.all([e.prepare(`SELECT request_id FROM request_reading_likes WHERE user_id = ? AND request_id IN (${i})`).bind(n, ...r).all().catch(() => ({ results: [] })), e.prepare(`SELECT request_id FROM request_reading_audio_votes WHERE user_id = ? AND request_id IN (${i})`).bind(n, ...r).all().catch(() => ({ results: [] }))]);
				for (let e of t.results ?? []) o.add(String(e.request_id));
				for (let e of a.results ?? []) s.add(String(e.request_id));
			}
			let c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
			await Promise.all([e.prepare(`SELECT content_id, refs_json FROM content_wiki_refs WHERE content_kind = 'reading' AND content_id IN (${i})`).bind(...r).all().then((e) => {
				for (let t of e.results ?? []) try {
					let e = JSON.parse(t.refs_json);
					Array.isArray(e) && c.set(String(t.content_id), e);
				} catch {}
			}).catch(() => void 0), e.prepare(`SELECT content_id, sources_json FROM content_sources WHERE content_kind = 'reading' AND content_id IN (${i})`).bind(...r).all().then((e) => {
				for (let t of e.results ?? []) try {
					let e = JSON.parse(t.sources_json);
					Array.isArray(e) && l.set(String(t.content_id), e);
				} catch {}
			}).catch(() => void 0)]);
			let u = [];
			for (let e of a.results ?? []) {
				let t = String(e.request_id || ""), n = Ta(String(e.sections_json || "[]"));
				if (!t || n.length === 0) continue;
				let r = hc.has(String(e.category)) ? String(e.category) : "Libros", i = String(e.requested_by_user_id || ""), a = String(e.requested_by_username || "Oyente"), d = c.get(t), f = l.get(t);
				u.push({
					id: t,
					requestId: t,
					title: String(e.title || ""),
					subtitle: String(e.subtitle || ""),
					category: r,
					requestedByUserId: i,
					requestedByUsername: a,
					requestedByAvatarSeed: String(e.avatar_seed || i || a),
					readingMinutes: Math.max(1, Number(e.reading_minutes || 1)),
					wordCount: Math.max(0, Number(e.word_count || 0)),
					coverPalette: String(e.cover_palette || "") || da(r),
					coverEmblem: String(e.cover_emblem || "") || fa(r),
					...typeof e.cover_image_url == "string" && e.cover_image_url.trim().startsWith("https://") ? { coverImageUrl: e.cover_image_url.trim() } : {},
					likeCount: Number(e.like_count || 0),
					likedByMe: o.has(t),
					shareCount: Number(e.share_count || 0),
					commentCount: Number(e.comment_count || 0),
					readCount: Number(e.read_count || 0),
					wantAudioCount: Number(e.audio_vote_count || 0),
					wantAudioByMe: s.has(t),
					sections: n,
					...d && d.length > 0 ? { wikiRefs: d } : {},
					...f && f.length > 0 ? { sources: f } : {},
					fulfilledEpisodeId: e.fulfilled_episode_id ? String(e.fulfilled_episode_id) : null,
					createdAt: Number(e.created_at || 0),
					updatedAt: Number(e.updated_at || 0)
				});
			}
			return u;
		},
		async migrateCommunityReadingToEpisode({ requestId: t, episodeId: n, episodeTitle: i, episodeDurationSeconds: a = 0 }) {
			if (!t || !n) return {
				migratedLikes: 0,
				migratedComments: 0,
				migratedTranscript: !1,
				audioVoterIds: []
			};
			let o = 0, s = 0, c = !1;
			try {
				let r = await e.prepare("SELECT user_id, created_at FROM request_reading_likes WHERE request_id = ?").bind(t).all();
				for (let t of r.results ?? []) {
					let r = String(t.user_id || "");
					r && (await e.prepare("INSERT OR IGNORE INTO episode_likes (episode_id, user_id, created_at) VALUES (?, ?, ?)").bind(n, r, Number(t.created_at || Date.now())).run(), o += 1);
				}
			} catch {}
			try {
				let r = await e.prepare("SELECT id, user_id, username, body, created_at FROM request_reading_comments WHERE request_id = ? ORDER BY created_at ASC").bind(t).all();
				for (let t of r.results ?? []) {
					let r = String(t.id || ""), i = String(t.user_id || ""), a = String(t.body || "").trim();
					r && i && a && (await e.prepare("INSERT OR IGNORE INTO episode_comments (id, episode_id, user_id, username, body, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(`migrated-cread-${r}`, n, i, String(t.username || "Oyente"), a, Number(t.created_at || Date.now())).run(), s += 1);
				}
			} catch {}
			(o > 0 || s > 0) && await r(n);
			try {
				if (!await e.prepare("SELECT 1 AS ok FROM episode_transcripts WHERE episode_id = ? AND status = 'ready' LIMIT 1").bind(n).first().catch(() => null)) {
					let e = await this.getCommunityReadingFull(t, null);
					if (e) {
						let t = Ea(e, {
							id: n,
							title: i,
							durationSeconds: a
						});
						t && (await this.saveEpisodeTranscript(t), c = !0);
					}
				}
			} catch {}
			let l = [];
			try {
				l = ((await e.prepare("SELECT DISTINCT user_id FROM request_reading_audio_votes WHERE request_id = ? LIMIT 200").bind(t).all()).results ?? []).map((e) => String(e.user_id || "")).filter(Boolean);
			} catch {
				l = [];
			}
			return {
				migratedLikes: o,
				migratedComments: s,
				migratedTranscript: c,
				audioVoterIds: l
			};
		},
		async listEpisodeOriginCredits() {
			let t = await e.prepare("SELECT\n             tr.id AS request_id,\n             tr.fulfilled_episode_id AS episode_id,\n             tr.title AS request_title,\n             tr.category AS request_category,\n             COALESCE(NULLIF(rr.requested_by_user_id, ''), tr.user_id) AS user_id,\n             COALESCE(NULLIF(rr.requested_by_username, ''), tr.username) AS username,\n             COALESCE(rr.cover_palette, '') AS cover_palette,\n             COALESCE(rr.title, tr.title) AS reading_title,\n             COALESCE(p.avatar_seed, '') AS avatar_seed\n           FROM topic_requests tr\n           LEFT JOIN request_readings rr ON rr.request_id = tr.id\n           LEFT JOIN community_profiles p ON p.user_id = COALESCE(NULLIF(rr.requested_by_user_id, ''), tr.user_id)\n           WHERE tr.fulfilled_episode_id IS NOT NULL AND tr.fulfilled_episode_id != ''").all().catch(() => ({ results: [] })), n = {};
			for (let e of t.results ?? []) {
				let t = String(e.episode_id || "").trim(), r = String(e.request_id || "").trim();
				if (!t || !r) continue;
				let i = String(e.user_id || "").trim(), a = String(e.username || "Oyente").trim() || "Oyente", o = hc.has(String(e.request_category)) ? String(e.request_category) : "Libros", s = String(e.cover_palette || "").trim() || da(o);
				n[t] = {
					episodeId: t,
					requestId: r,
					userId: i,
					username: a,
					avatarSeed: String(e.avatar_seed || "").trim() || i || a,
					coverPalette: s,
					readingTitle: String(e.reading_title || e.request_title || "").trim()
				};
			}
			return n;
		},
		async listCommunityReadingRecords() {
			let t = await e.prepare("SELECT request_id, status, attempts, updated_at, word_count, requested_by_user_id FROM request_readings").all().catch(() => ({ results: [] })), n = {};
			for (let e of t.results ?? []) n[String(e.request_id)] = {
				status: String(e.status || "failed"),
				attempts: Number(e.attempts || 0),
				updatedAt: Number(e.updated_at || 0),
				wordCount: Number(e.word_count || 0),
				userId: String(e.requested_by_user_id || "")
			};
			return n;
		},
		async countUserReadingsSince(t, n) {
			if (!t) return 0;
			let r = await e.prepare("SELECT COUNT(*) AS cnt FROM request_readings WHERE requested_by_user_id = ? AND status = 'ready' AND created_at >= ?").bind(t, n).first().catch(() => null);
			return Number(r?.cnt || 0);
		},
		async saveCommunityReading(t) {
			await mc(e);
			let n = t.updatedAt || Date.now(), r = t.createdAt || n, i = typeof t.coverImageUrl == "string" && t.coverImageUrl.trim().startsWith("https://") ? t.coverImageUrl.trim().slice(0, 500) : null;
			if (await e.prepare("INSERT INTO request_readings (\n             request_id, title, subtitle, category, requested_by_user_id, requested_by_username,\n             reading_minutes, word_count, cover_palette, cover_emblem, cover_image_url, sections_json,\n             status, attempts, created_at, updated_at\n           )\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ready', 1, ?, ?)\n           ON CONFLICT(request_id) DO UPDATE SET\n             title = excluded.title,\n             subtitle = excluded.subtitle,\n             category = excluded.category,\n             reading_minutes = excluded.reading_minutes,\n             word_count = excluded.word_count,\n             cover_palette = excluded.cover_palette,\n             cover_emblem = excluded.cover_emblem,\n             cover_image_url = COALESCE(excluded.cover_image_url, request_readings.cover_image_url),\n             sections_json = excluded.sections_json,\n             status = 'ready',\n             attempts = request_readings.attempts + 1,\n             updated_at = excluded.updated_at").bind(t.requestId, t.title, t.subtitle, t.category, t.requestedByUserId, t.requestedByUsername, t.readingMinutes, t.wordCount, t.coverPalette, t.coverEmblem, i, JSON.stringify(t.sections), r, n).run(), Array.isArray(t.wikiRefs) && t.wikiRefs.length > 0) try {
				await e.prepare("CREATE TABLE IF NOT EXISTS content_wiki_refs (\n               content_kind TEXT NOT NULL,\n               content_id TEXT NOT NULL,\n               refs_json TEXT NOT NULL,\n               updated_at INTEGER NOT NULL,\n               PRIMARY KEY (content_kind, content_id)\n             )").run(), await e.prepare("INSERT INTO content_wiki_refs (content_kind, content_id, refs_json, updated_at)\n               VALUES ('reading', ?, ?, ?)\n               ON CONFLICT(content_kind, content_id) DO UPDATE SET\n                 refs_json = excluded.refs_json,\n                 updated_at = excluded.updated_at").bind(t.requestId, JSON.stringify(t.wikiRefs.slice(0, 8)), n).run();
			} catch {}
			if (Array.isArray(t.sources) && t.sources.length > 0) try {
				await e.prepare("CREATE TABLE IF NOT EXISTS content_sources (\n               content_kind TEXT NOT NULL,\n               content_id TEXT NOT NULL,\n               sources_json TEXT NOT NULL,\n               updated_at INTEGER NOT NULL,\n               PRIMARY KEY (content_kind, content_id)\n             )").run(), await e.prepare("INSERT INTO content_sources (content_kind, content_id, sources_json, updated_at)\n               VALUES ('reading', ?, ?, ?)\n               ON CONFLICT(content_kind, content_id) DO UPDATE SET\n                 sources_json = excluded.sources_json,\n                 updated_at = excluded.updated_at").bind(t.requestId, JSON.stringify(t.sources.slice(0, 12)), n).run();
			} catch {}
		},
		async markCommunityReadingFailed({ requestId: t, title: n, category: r, userId: i, username: a, updatedAtMs: o }) {
			let s = typeof o == "number" && Number.isFinite(o) ? o : Date.now();
			await e.prepare("INSERT INTO request_readings (\n             request_id, title, subtitle, category, requested_by_user_id, requested_by_username,\n             reading_minutes, word_count, cover_palette, cover_emblem, sections_json,\n             status, attempts, created_at, updated_at\n           )\n           VALUES (?, ?, '', ?, ?, ?, 0, 0, ?, ?, '[]', 'failed', 1, ?, ?)\n           ON CONFLICT(request_id) DO UPDATE SET\n             status = 'failed',\n             attempts = request_readings.attempts + 1,\n             updated_at = excluded.updated_at").bind(t, n, r, i, a, da(r), fa(r), Date.now(), s).run().catch(() => void 0);
		},
		async toggleCommunityReadingLike(t, n) {
			let r = await e.prepare("SELECT 1 AS ok FROM request_reading_likes WHERE request_id = ? AND user_id = ? LIMIT 1").bind(t, n).first().catch(() => null), i;
			r ? (await e.prepare("DELETE FROM request_reading_likes WHERE request_id = ? AND user_id = ?").bind(t, n).run(), i = !1) : (await e.prepare("INSERT OR IGNORE INTO request_reading_likes (request_id, user_id, created_at) VALUES (?, ?, ?)").bind(t, n, Date.now()).run(), i = !0);
			let a = await e.prepare("SELECT COUNT(*) AS cnt FROM request_reading_likes WHERE request_id = ?").bind(t).first().catch(() => null);
			return {
				liked: i,
				likeCount: Number(a?.cnt || 0)
			};
		},
		async recordCommunityReadingView(t, n) {
			if (!t || !n) return 0;
			await e.prepare("INSERT INTO request_reading_views (request_id, user_id, updated_at)\n           VALUES (?, ?, ?)\n           ON CONFLICT(request_id, user_id) DO UPDATE SET updated_at = excluded.updated_at").bind(t, n, Date.now()).run().catch(() => void 0);
			let r = await e.prepare("SELECT COUNT(*) AS cnt FROM request_reading_views WHERE request_id = ?").bind(t).first().catch(() => null);
			return Number(r?.cnt || 0);
		},
		async toggleCommunityReadingAudioVote(t, n) {
			let r = await e.prepare("SELECT 1 AS ok FROM request_reading_audio_votes WHERE request_id = ? AND user_id = ? LIMIT 1").bind(t, n).first().catch(() => null), i;
			r ? (await e.prepare("DELETE FROM request_reading_audio_votes WHERE request_id = ? AND user_id = ?").bind(t, n).run(), i = !1) : (await e.prepare("INSERT OR IGNORE INTO request_reading_audio_votes (request_id, user_id, created_at) VALUES (?, ?, ?)").bind(t, n, Date.now()).run(), i = !0);
			let a = await e.prepare("SELECT COUNT(*) AS cnt FROM request_reading_audio_votes WHERE request_id = ?").bind(t).first().catch(() => null);
			return {
				voted: i,
				wantAudioCount: Number(a?.cnt || 0)
			};
		},
		async incrementEpisodeShareCount(t) {
			let n = Date.now();
			await e.prepare("INSERT INTO episode_share_counts (episode_id, share_count, updated_at)\n           VALUES (?, 1, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             share_count = episode_share_counts.share_count + 1,\n             updated_at = excluded.updated_at").bind(t, n).run();
			let r = await e.prepare("SELECT share_count FROM episode_share_counts WHERE episode_id = ? LIMIT 1").bind(t).first().catch(() => null);
			return Number(r?.share_count || 1);
		},
		async incrementCommunityReadingShareCount(t) {
			let n = Date.now();
			await e.prepare("INSERT INTO request_reading_share_counts (request_id, share_count, updated_at)\n           VALUES (?, 1, ?)\n           ON CONFLICT(request_id) DO UPDATE SET\n             share_count = request_reading_share_counts.share_count + 1,\n             updated_at = excluded.updated_at").bind(t, n).run();
			let r = await e.prepare("SELECT share_count FROM request_reading_share_counts WHERE request_id = ? LIMIT 1").bind(t).first().catch(() => null);
			return Number(r?.share_count || 1);
		},
		async listCommunityReadingComments(t, n = 20) {
			let r = Math.max(1, Math.min(50, Math.floor(n)));
			return ((await e.prepare("SELECT c.id, c.request_id, c.user_id, c.username, c.body, c.created_at, p.avatar_seed\n           FROM request_reading_comments c\n           LEFT JOIN community_profiles p ON p.user_id = c.user_id\n           WHERE c.request_id = ?\n           ORDER BY c.created_at DESC\n           LIMIT ?").bind(t, r).all().catch(() => ({ results: [] }))).results ?? []).map((e) => ({
				id: String(e.id || ""),
				requestId: String(e.request_id || t),
				userId: String(e.user_id || ""),
				username: String(e.username || "Oyente"),
				avatarSeed: String(e.avatar_seed || e.user_id || e.username || "oyente"),
				body: String(e.body || ""),
				createdAt: Number(e.created_at || 0)
			}));
		},
		async addCommunityReadingComment({ requestId: t, userId: n, username: r, body: i }) {
			let a = H(), o = Date.now();
			await e.prepare("INSERT INTO request_reading_comments (id, request_id, user_id, username, body, created_at)\n           VALUES (?, ?, ?, ?, ?, ?)").bind(a, t, n, r, i, o).run();
			let [s, c] = await Promise.all([e.prepare("SELECT COUNT(*) AS cnt FROM request_reading_comments WHERE request_id = ?").bind(t).first().catch(() => null), e.prepare("SELECT avatar_seed FROM community_profiles WHERE user_id = ? LIMIT 1").bind(n).first().catch(() => null)]);
			return {
				comment: {
					id: a,
					requestId: t,
					userId: n,
					username: r,
					avatarSeed: String(c?.avatar_seed || n || r),
					body: i,
					createdAt: o
				},
				commentCount: Number(s?.cnt || 1)
			};
		},
		async deleteCommunityReadingComment(t, n, r = !1) {
			let i = await e.prepare("SELECT id, request_id, user_id FROM request_reading_comments WHERE id = ? LIMIT 1").bind(t).first().catch(() => null);
			if (!i || i.user_id !== n && !r) return { deleted: !1 };
			await e.prepare("DELETE FROM request_reading_comments WHERE id = ?").bind(t).run();
			let a = await e.prepare("SELECT COUNT(*) AS cnt FROM request_reading_comments WHERE request_id = ?").bind(i.request_id).first().catch(() => null);
			return {
				deleted: !0,
				requestId: i.request_id,
				commentCount: Number(a?.cnt || 0)
			};
		},
		async listCommunityReadingNotes(t, n, r = 60) {
			let i = Math.max(1, Math.min(100, Math.floor(r)));
			return ((n ? await e.prepare("SELECT n.id, n.request_id, n.section_index, n.paragraph_index, n.selected_quote, n.note_body, n.is_public, n.user_id, n.username, n.created_at, p.avatar_seed\n               FROM request_reading_notes n\n               LEFT JOIN community_profiles p ON p.user_id = n.user_id\n               WHERE n.request_id = ? AND (n.is_public = 1 OR n.user_id = ?)\n               ORDER BY n.created_at DESC\n               LIMIT ?").bind(t, n, i).all().catch(() => ({ results: [] })) : await e.prepare("SELECT n.id, n.request_id, n.section_index, n.paragraph_index, n.selected_quote, n.note_body, n.is_public, n.user_id, n.username, n.created_at, p.avatar_seed\n               FROM request_reading_notes n\n               LEFT JOIN community_profiles p ON p.user_id = n.user_id\n               WHERE n.request_id = ? AND n.is_public = 1\n               ORDER BY n.created_at DESC\n               LIMIT ?").bind(t, i).all().catch(() => ({ results: [] }))).results ?? []).map((e) => ({
				id: String(e.id || ""),
				requestId: String(e.request_id || t),
				sectionIndex: Math.max(0, Number(e.section_index || 0)),
				paragraphIndex: Math.max(0, Number(e.paragraph_index || 0)),
				selectedQuote: String(e.selected_quote || ""),
				noteBody: String(e.note_body || ""),
				isPublic: Number(e.is_public || 0) === 1,
				userId: String(e.user_id || ""),
				username: String(e.username || "Oyente"),
				avatarSeed: String(e.avatar_seed || e.user_id || e.username || "oyente"),
				createdAt: Number(e.created_at || 0)
			}));
		},
		async addCommunityReadingNote({ requestId: t, sectionIndex: n, paragraphIndex: r, selectedQuote: i, noteBody: a, isPublic: o, userId: s, username: c }) {
			let l = H(), u = Date.now(), d = Math.max(0, Math.floor(n)), f = Math.max(0, Math.floor(r));
			await e.prepare("INSERT INTO request_reading_notes (id, request_id, section_index, paragraph_index, selected_quote, note_body, is_public, user_id, username, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(l, t, d, f, i, a, +!!o, s, c, u).run();
			let p = await e.prepare("SELECT avatar_seed FROM community_profiles WHERE user_id = ? LIMIT 1").bind(s).first().catch(() => null);
			return {
				id: l,
				requestId: t,
				sectionIndex: d,
				paragraphIndex: f,
				selectedQuote: i,
				noteBody: a,
				isPublic: !!o,
				userId: s,
				username: c,
				avatarSeed: String(p?.avatar_seed || s || c),
				createdAt: u
			};
		},
		async deleteCommunityReadingNote(t, n, r = !1) {
			let i = await e.prepare("SELECT id, request_id, user_id FROM request_reading_notes WHERE id = ? LIMIT 1").bind(t).first().catch(() => null);
			return !i || i.user_id !== n && !r ? { deleted: !1 } : (await e.prepare("DELETE FROM request_reading_notes WHERE id = ?").bind(t).run(), {
				deleted: !0,
				requestId: i.request_id
			});
		},
		async getUserCommunityReadingProgress(t, n) {
			if (!t || !n) return null;
			await e.prepare("CREATE TABLE IF NOT EXISTS user_reading_progress (\n            user_id TEXT NOT NULL,\n            request_id TEXT NOT NULL,\n            scroll_pct INTEGER NOT NULL DEFAULT 0,\n            solved_json TEXT NOT NULL DEFAULT '{}',\n            solved_count INTEGER NOT NULL DEFAULT 0,\n            total_practice_count INTEGER NOT NULL DEFAULT 0,\n            last_opened_at INTEGER NOT NULL,\n            updated_at INTEGER NOT NULL,\n            PRIMARY KEY (user_id, request_id)\n          )").run().catch(() => void 0);
			let r = await e.prepare("SELECT scroll_pct, solved_json, solved_count, total_practice_count, last_opened_at\n           FROM user_reading_progress\n           WHERE user_id = ? AND request_id = ? LIMIT 1").bind(t, n).first().catch(() => null);
			if (!r) return null;
			let i = {};
			try {
				let e = JSON.parse(String(r.solved_json || "{}"));
				if (e && typeof e == "object" && !Array.isArray(e)) for (let [t, n] of Object.entries(e)) n === !0 && t.length <= 24 && (i[t] = !0);
			} catch {
				i = {};
			}
			return {
				scrollPct: Math.max(0, Math.min(100, Number(r.scroll_pct) || 0)),
				solvedMap: i,
				solvedCount: Math.max(0, Number(r.solved_count) || Object.keys(i).length),
				totalPracticeCount: Math.max(0, Number(r.total_practice_count) || 0),
				lastOpenedAt: Number(r.last_opened_at) || 0
			};
		},
		async upsertUserCommunityReadingProgress({ userId: t, requestId: n, scrollPct: r, solvedMap: i, totalPracticeCount: a }) {
			if (!t || !n) return;
			await e.prepare("CREATE TABLE IF NOT EXISTS user_reading_progress (\n            user_id TEXT NOT NULL,\n            request_id TEXT NOT NULL,\n            scroll_pct INTEGER NOT NULL DEFAULT 0,\n            solved_json TEXT NOT NULL DEFAULT '{}',\n            solved_count INTEGER NOT NULL DEFAULT 0,\n            total_practice_count INTEGER NOT NULL DEFAULT 0,\n            last_opened_at INTEGER NOT NULL,\n            updated_at INTEGER NOT NULL,\n            PRIMARY KEY (user_id, request_id)\n          )").run().catch(() => void 0);
			let o = Math.max(0, Math.min(100, Math.round(r))), s = {};
			for (let [e, t] of Object.entries(i || {}).slice(0, 48)) t === !0 && /^[0-9]+-[0-9]+$/.test(e) && (s[e] = !0);
			let c = Object.keys(s).length, l = Math.max(0, Math.min(60, Math.round(a || 0))), u = Date.now();
			await e.prepare("INSERT INTO user_reading_progress\n             (user_id, request_id, scroll_pct, solved_json, solved_count, total_practice_count, last_opened_at, updated_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(user_id, request_id) DO UPDATE SET\n             scroll_pct = MAX(user_reading_progress.scroll_pct, excluded.scroll_pct),\n             solved_json = excluded.solved_json,\n             solved_count = excluded.solved_count,\n             total_practice_count = MAX(user_reading_progress.total_practice_count, excluded.total_practice_count),\n             last_opened_at = excluded.last_opened_at,\n             updated_at = excluded.updated_at").bind(t, n, o, JSON.stringify(s), c, l, u, u).run();
		},
		async listUserCommunityReadingLibrary(t, n = 40) {
			if (!t) return {
				history: [],
				notes: []
			};
			let r = Math.max(1, Math.min(80, Math.floor(n)));
			await e.prepare("CREATE TABLE IF NOT EXISTS user_reading_progress (\n            user_id TEXT NOT NULL,\n            request_id TEXT NOT NULL,\n            scroll_pct INTEGER NOT NULL DEFAULT 0,\n            solved_json TEXT NOT NULL DEFAULT '{}',\n            solved_count INTEGER NOT NULL DEFAULT 0,\n            total_practice_count INTEGER NOT NULL DEFAULT 0,\n            last_opened_at INTEGER NOT NULL,\n            updated_at INTEGER NOT NULL,\n            PRIMARY KEY (user_id, request_id)\n          )").run().catch(() => void 0);
			let [i, a] = await Promise.all([e.prepare("SELECT\n               p.request_id, p.scroll_pct, p.solved_json, p.solved_count, p.total_practice_count, p.last_opened_at, p.updated_at,\n               rr.title, rr.subtitle, rr.category, rr.reading_minutes, rr.cover_palette\n             FROM user_reading_progress p\n             INNER JOIN request_readings rr ON rr.request_id = p.request_id AND rr.status = 'ready'\n             WHERE p.user_id = ?\n             ORDER BY p.last_opened_at DESC\n             LIMIT ?").bind(t, r).all().catch(() => ({ results: [] })), e.prepare("SELECT\n               n.id, n.request_id, n.section_index, n.paragraph_index, n.selected_quote, n.note_body, n.is_public,\n               n.user_id, n.username, n.created_at,\n               rr.title AS reading_title, rr.category AS reading_category,\n               cp.avatar_seed AS avatar_seed\n             FROM request_reading_notes n\n             INNER JOIN request_readings rr ON rr.request_id = n.request_id AND rr.status = 'ready'\n             LEFT JOIN community_profiles cp ON cp.user_id = n.user_id\n             WHERE n.user_id = ?\n             ORDER BY n.created_at DESC\n             LIMIT ?").bind(t, r).all().catch(() => ({ results: [] }))]);
			return {
				history: (i.results ?? []).map((e) => {
					let t = {};
					try {
						let n = JSON.parse(String(e.solved_json || "{}"));
						if (n && typeof n == "object" && !Array.isArray(n)) for (let [e, r] of Object.entries(n)) r === !0 && e.length <= 24 && (t[e] = !0);
					} catch {
						t = {};
					}
					return {
						requestId: String(e.request_id),
						title: String(e.title || ""),
						subtitle: String(e.subtitle || ""),
						category: String(e.category || "Libros"),
						readingMinutes: Number(e.reading_minutes) || 1,
						coverPalette: String(e.cover_palette || "terracotta"),
						scrollPct: Math.max(0, Math.min(100, Number(e.scroll_pct) || 0)),
						solvedMap: t,
						solvedCount: Math.max(0, Number(e.solved_count) || Object.keys(t).length),
						totalPracticeCount: Math.max(0, Number(e.total_practice_count) || 0),
						lastOpenedAt: Number(e.last_opened_at) || 0,
						updatedAt: Number(e.updated_at) || 0
					};
				}),
				notes: (a.results ?? []).map((e) => ({
					id: String(e.id),
					requestId: String(e.request_id),
					sectionIndex: Number(e.section_index) || 0,
					paragraphIndex: Number(e.paragraph_index) || 0,
					selectedQuote: String(e.selected_quote || ""),
					noteBody: String(e.note_body || ""),
					isPublic: Number(e.is_public) === 1,
					userId: String(e.user_id || ""),
					username: String(e.username || ""),
					avatarSeed: String(e.avatar_seed || e.user_id || ""),
					createdAt: Number(e.created_at) || 0,
					readingTitle: String(e.reading_title || ""),
					readingCategory: String(e.reading_category || "Libros")
				}))
			};
		},
		async getUserCompanionName(t) {
			return t && (await e.prepare("SELECT companion_name FROM user_companion_prefs WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null))?.companion_name?.trim() || null;
		},
		async setUserCompanionName(t, n) {
			if (!t) return;
			let r = n ? n.trim() : "";
			r ? await e.prepare("INSERT INTO user_companion_prefs (user_id, companion_name, updated_at)\n           VALUES (?, ?, ?)\n           ON CONFLICT(user_id) DO UPDATE SET\n             companion_name = excluded.companion_name,\n             updated_at = excluded.updated_at").bind(t, r, Date.now()).run() : await e.prepare("DELETE FROM user_companion_prefs WHERE user_id = ?").bind(t).run().catch(() => void 0);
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
			for (let e of c.results ?? []) e.user_id && Cs(e.body || "") && l.add(e.user_id);
			return Array.from(l).slice(0, r);
		},
		async claimValueContentPushSlot(t, n = xs, r = Date.now()) {
			let i = `guide_push:${t}`, a = await e.prepare("SELECT updated_at FROM push_feed_state WHERE key = ? LIMIT 1").bind(i).first().catch(() => null);
			return a && r - Number(a.updated_at || 0) < n ? !1 : (await e.prepare("INSERT INTO push_feed_state (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at").bind(i, String(r), r).run().catch(() => void 0), !0);
		},
		async getUserNewsPrefs(t) {
			if (!t) return null;
			let n = await e.prepare("SELECT enabled, countries_json, categories_json, notify_hour, notify_minute, timezone, last_notified_date, updated_at FROM user_news_prefs WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null);
			if (!n) return null;
			let r = [], i = [];
			try {
				r = JSON.parse(String(n.countries_json || "[]"));
			} catch {
				r = [];
			}
			try {
				i = JSON.parse(String(n.categories_json || "[]"));
			} catch {
				i = [];
			}
			let { notifyHour: a, notifyMinute: o } = So(n.notify_hour, n.notify_minute);
			return {
				enabled: Number(n.enabled) === 1,
				countries: bo(r),
				categories: xo(i),
				notifyHour: a,
				notifyMinute: o,
				timeZone: Co(n.timezone),
				lastNotifiedDate: n.last_notified_date ? String(n.last_notified_date) : null,
				updatedAt: Number(n.updated_at) || 0
			};
		},
		async saveUserNewsPrefs(t, n) {
			await e.prepare("CREATE TABLE IF NOT EXISTS user_news_prefs (\n            user_id TEXT PRIMARY KEY,\n            enabled INTEGER NOT NULL DEFAULT 0,\n            countries_json TEXT NOT NULL DEFAULT '[\"CO\"]',\n            categories_json TEXT NOT NULL DEFAULT '[\"portada\",\"economia\",\"tecnologia\",\"mundo\",\"deportes\",\"cultura\"]',\n            notify_hour INTEGER NOT NULL DEFAULT 7,\n            notify_minute INTEGER NOT NULL DEFAULT 30,\n            timezone TEXT NOT NULL DEFAULT 'America/Bogota',\n            last_notified_date TEXT,\n            updated_at INTEGER NOT NULL\n          )").run().catch(() => void 0);
			let r = bo(n.countries), i = xo(n.categories), { notifyHour: a, notifyMinute: o } = So(n.notifyHour, n.notifyMinute), s = Co(n.timeZone), c = Date.now();
			return await e.prepare("INSERT INTO user_news_prefs (\n            user_id, enabled, countries_json, categories_json, notify_hour, notify_minute, timezone, last_notified_date, updated_at\n          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)\n          ON CONFLICT(user_id) DO UPDATE SET\n            enabled = excluded.enabled,\n            countries_json = excluded.countries_json,\n            categories_json = excluded.categories_json,\n            notify_hour = excluded.notify_hour,\n            notify_minute = excluded.notify_minute,\n            timezone = excluded.timezone,\n            updated_at = excluded.updated_at").bind(t, +!!n.enabled, JSON.stringify(r), JSON.stringify(i), a, o, s, n.lastNotifiedDate ?? null, c).run(), {
				enabled: !!n.enabled,
				countries: r,
				categories: i,
				notifyHour: a,
				notifyMinute: o,
				timeZone: s,
				lastNotifiedDate: n.lastNotifiedDate ?? null,
				updatedAt: c
			};
		},
		async listActiveNewsSubscribers() {
			let t = await e.prepare("SELECT user_id, enabled, countries_json, categories_json, notify_hour, notify_minute, timezone, last_notified_date, updated_at FROM user_news_prefs WHERE enabled = 1 LIMIT 500").all().catch(() => ({ results: [] })), n = [];
			for (let e of t.results ?? []) {
				let t = String(e.user_id || "");
				if (!t) continue;
				let r = [], i = [];
				try {
					r = JSON.parse(String(e.countries_json || "[]"));
				} catch {
					r = [];
				}
				try {
					i = JSON.parse(String(e.categories_json || "[]"));
				} catch {
					i = [];
				}
				let { notifyHour: a, notifyMinute: o } = So(e.notify_hour, e.notify_minute);
				n.push({
					userId: t,
					prefs: {
						enabled: !0,
						countries: bo(r),
						categories: xo(i),
						notifyHour: a,
						notifyMinute: o,
						timeZone: Co(e.timezone),
						lastNotifiedDate: e.last_notified_date ? String(e.last_notified_date) : null,
						updatedAt: Number(e.updated_at) || 0
					}
				});
			}
			return n;
		},
		async markUserNewsNotified(t, n) {
			await e.prepare("UPDATE user_news_prefs SET last_notified_date = ?, updated_at = ? WHERE user_id = ?").bind(n, Date.now(), t).run().catch(() => void 0);
		},
		async getDailyNewsEdition(t, n, r) {
			let i = vo(t, n), a = await e.prepare("SELECT\n             e.edition_id, e.country_code, e.edition_date, e.headline, e.editorial_intro, e.editorial_tier,\n             e.items_json, e.source_count, e.created_at, e.updated_at,\n             (SELECT COUNT(*) FROM daily_news_likes l WHERE l.edition_id = e.edition_id) AS like_count,\n             (SELECT COUNT(*) FROM daily_news_comments c WHERE c.edition_id = e.edition_id) AS comment_count,\n             COALESCE((SELECT s.share_count FROM daily_news_share_counts s WHERE s.edition_id = e.edition_id), 0) AS share_count\n           FROM daily_news_editions e\n           WHERE e.edition_id = ? AND e.status = 'ready'\n           LIMIT 1").bind(i).first().catch(() => null);
			if (!(a ||= await e.prepare("SELECT\n               e.edition_id, e.country_code, e.edition_date, e.headline, e.editorial_intro,\n               e.items_json, e.source_count, e.created_at, e.updated_at,\n               (SELECT COUNT(*) FROM daily_news_likes l WHERE l.edition_id = e.edition_id) AS like_count,\n               (SELECT COUNT(*) FROM daily_news_comments c WHERE c.edition_id = e.edition_id) AS comment_count,\n               COALESCE((SELECT s.share_count FROM daily_news_share_counts s WHERE s.edition_id = e.edition_id), 0) AS share_count\n             FROM daily_news_editions e\n             WHERE e.edition_id = ? AND e.status = 'ready'\n             LIMIT 1").bind(i).first().catch(() => null))) return null;
			let o = !1;
			r && (o = !!await e.prepare("SELECT 1 AS ok FROM daily_news_likes WHERE edition_id = ? AND user_id = ? LIMIT 1").bind(i, r).first().catch(() => null));
			let s = [];
			try {
				let e = JSON.parse(String(a.items_json || "[]"));
				Array.isArray(e) && (s = e);
			} catch {
				s = [];
			}
			let c = String(a.country_code || t).toUpperCase();
			return {
				id: String(a.edition_id || i),
				countryCode: c,
				countryName: _o(c).name,
				editionDate: String(a.edition_date || n),
				headline: String(a.headline || ""),
				editorialIntro: String(a.editorial_intro || ""),
				editorialTier: a.editorial_tier === "blog" ? "blog" : "rss",
				items: s,
				sourceCount: Number(a.source_count) || 0,
				createdAt: Number(a.created_at) || 0,
				updatedAt: Number(a.updated_at) || 0,
				likeCount: Number(a.like_count) || 0,
				likedByMe: o,
				commentCount: Number(a.comment_count) || 0,
				shareCount: Number(a.share_count) || 0
			};
		},
		async getLatestDailyNewsEditionForCountry(t, n) {
			let r = String(t || "CO").trim().toUpperCase(), i = await e.prepare("SELECT edition_date FROM daily_news_editions\n           WHERE country_code = ? AND status = 'ready'\n           ORDER BY edition_date DESC LIMIT 1").bind(r).first().catch(() => null);
			return i?.edition_date ? this.getDailyNewsEdition(r, String(i.edition_date), n) : null;
		},
		async getDailyNewsEditionRecord(t, n) {
			let r = vo(t, n), i = await e.prepare("SELECT status, attempts, updated_at FROM daily_news_editions WHERE edition_id = ? LIMIT 1").bind(r).first().catch(() => null);
			return i ? {
				status: String(i.status || "failed"),
				attempts: Number(i.attempts) || 0,
				updatedAt: Number(i.updated_at) || 0
			} : null;
		},
		async saveDailyNewsEdition(t) {
			let n = t.editorialTier === "blog" ? "blog" : "rss";
			await e.prepare("CREATE TABLE IF NOT EXISTS daily_news_editions (\n            edition_id TEXT PRIMARY KEY,\n            country_code TEXT NOT NULL,\n            edition_date TEXT NOT NULL,\n            headline TEXT NOT NULL,\n            editorial_intro TEXT NOT NULL DEFAULT '',\n            editorial_tier TEXT NOT NULL DEFAULT 'blog',\n            items_json TEXT NOT NULL,\n            source_count INTEGER NOT NULL DEFAULT 0,\n            status TEXT NOT NULL DEFAULT 'ready',\n            attempts INTEGER NOT NULL DEFAULT 0,\n            created_at INTEGER NOT NULL,\n            updated_at INTEGER NOT NULL\n          )").run().catch(() => void 0);
			let r = () => e.prepare("INSERT INTO daily_news_editions (\n              edition_id, country_code, edition_date, headline, editorial_intro, editorial_tier, items_json, source_count, status, attempts, created_at, updated_at\n            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'ready', 1, ?, ?)\n            ON CONFLICT(edition_id) DO UPDATE SET\n              headline = excluded.headline,\n              editorial_intro = excluded.editorial_intro,\n              editorial_tier = excluded.editorial_tier,\n              items_json = excluded.items_json,\n              source_count = excluded.source_count,\n              status = 'ready',\n              attempts = daily_news_editions.attempts + 1,\n              updated_at = excluded.updated_at").bind(t.id, t.countryCode, t.editionDate, t.headline, t.editorialIntro, n, JSON.stringify(t.items), t.sourceCount, t.createdAt, t.updatedAt).run();
			try {
				await r();
			} catch {
				await e.prepare("ALTER TABLE daily_news_editions ADD COLUMN editorial_tier TEXT NOT NULL DEFAULT 'rss'").run().catch(() => void 0), await r();
			}
		},
		async markDailyNewsEditionFailed(t, n, r = Date.now()) {
			let i = vo(t, n), a = String(t || "CO").toUpperCase();
			await e.prepare("INSERT INTO daily_news_editions (\n            edition_id, country_code, edition_date, headline, editorial_intro, items_json, source_count, status, attempts, created_at, updated_at\n          ) VALUES (?, ?, ?, '', '', '[]', 0, 'failed', 1, ?, ?)\n          ON CONFLICT(edition_id) DO UPDATE SET\n            status = CASE WHEN daily_news_editions.status = 'ready' THEN 'ready' ELSE 'failed' END,\n            attempts = daily_news_editions.attempts + 1,\n            updated_at = excluded.updated_at").bind(i, a, n, r, r).run().catch(() => void 0);
		},
		async toggleDailyNewsLike(t, n) {
			await e.prepare("CREATE TABLE IF NOT EXISTS daily_news_likes (\n            edition_id TEXT NOT NULL,\n            user_id TEXT NOT NULL,\n            created_at INTEGER NOT NULL,\n            PRIMARY KEY (edition_id, user_id)\n          )").run().catch(() => void 0);
			let r = await e.prepare("SELECT 1 AS ok FROM daily_news_likes WHERE edition_id = ? AND user_id = ? LIMIT 1").bind(t, n).first().catch(() => null), i = !1;
			r ? (await e.prepare("DELETE FROM daily_news_likes WHERE edition_id = ? AND user_id = ?").bind(t, n).run(), i = !1) : (await e.prepare("INSERT OR IGNORE INTO daily_news_likes (edition_id, user_id, created_at) VALUES (?, ?, ?)").bind(t, n, Date.now()).run(), i = !0);
			let a = await e.prepare("SELECT COUNT(*) AS cnt FROM daily_news_likes WHERE edition_id = ?").bind(t).first().catch(() => ({ cnt: 0 }));
			return {
				liked: i,
				likeCount: Number(a?.cnt) || 0
			};
		},
		async listDailyNewsComments(t, n = 60) {
			let r = Math.max(1, Math.min(120, Math.floor(n)));
			return ((await e.prepare("SELECT c.id, c.edition_id, c.country_code, c.user_id, c.username, c.body, c.created_at,\n                  p.avatar_seed AS avatar_seed\n           FROM daily_news_comments c\n           LEFT JOIN community_profiles p ON p.user_id = c.user_id\n           WHERE c.edition_id = ?\n           ORDER BY c.created_at DESC\n           LIMIT ?").bind(t, r).all().catch(() => ({ results: [] }))).results ?? []).map((e) => ({
				id: String(e.id || ""),
				editionId: String(e.edition_id || t),
				countryCode: String(e.country_code || ""),
				userId: String(e.user_id || ""),
				username: String(e.username || "Oyente"),
				avatarSeed: String(e.avatar_seed || e.user_id || e.username || ""),
				body: String(e.body || ""),
				createdAt: Number(e.created_at) || 0
			}));
		},
		async addDailyNewsComment({ editionId: t, countryCode: n, userId: r, username: i, body: a }) {
			await e.prepare("CREATE TABLE IF NOT EXISTS daily_news_comments (\n            id TEXT PRIMARY KEY,\n            edition_id TEXT NOT NULL,\n            country_code TEXT NOT NULL,\n            user_id TEXT NOT NULL,\n            username TEXT NOT NULL,\n            body TEXT NOT NULL,\n            created_at INTEGER NOT NULL\n          )").run().catch(() => void 0);
			let o = H(), s = Date.now();
			await e.prepare("INSERT INTO daily_news_comments (id, edition_id, country_code, user_id, username, body, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(o, t, n, r, i, a, s).run();
			let c = await e.prepare("SELECT avatar_seed FROM community_profiles WHERE user_id = ? LIMIT 1").bind(r).first().catch(() => null), l = await e.prepare("SELECT COUNT(*) AS cnt FROM daily_news_comments WHERE edition_id = ?").bind(t).first().catch(() => ({ cnt: 1 }));
			return {
				comment: {
					id: o,
					editionId: t,
					countryCode: n,
					userId: r,
					username: i,
					avatarSeed: String(c?.avatar_seed || r || i),
					body: a,
					createdAt: s
				},
				commentCount: Number(l?.cnt) || 1
			};
		},
		async deleteDailyNewsComment(t, n, r) {
			let i = await e.prepare("SELECT id, edition_id, user_id FROM daily_news_comments WHERE id = ? LIMIT 1").bind(t).first().catch(() => null);
			if (!i || i.user_id !== n && !r) return { deleted: !1 };
			await e.prepare("DELETE FROM daily_news_comments WHERE id = ?").bind(t).run();
			let a = await e.prepare("SELECT COUNT(*) AS cnt FROM daily_news_comments WHERE edition_id = ?").bind(i.edition_id).first().catch(() => ({ cnt: 0 }));
			return {
				deleted: !0,
				editionId: i.edition_id,
				commentCount: Number(a?.cnt) || 0
			};
		},
		async incrementDailyNewsShare(t) {
			await e.prepare("CREATE TABLE IF NOT EXISTS daily_news_share_counts (\n            edition_id TEXT PRIMARY KEY,\n            share_count INTEGER NOT NULL DEFAULT 0,\n            updated_at INTEGER NOT NULL\n          )").run().catch(() => void 0);
			let n = Date.now();
			await e.prepare("INSERT INTO daily_news_share_counts (edition_id, share_count, updated_at)\n           VALUES (?, 1, ?)\n           ON CONFLICT(edition_id) DO UPDATE SET\n             share_count = daily_news_share_counts.share_count + 1,\n             updated_at = excluded.updated_at").bind(t, n).run();
			let r = await e.prepare("SELECT share_count FROM daily_news_share_counts WHERE edition_id = ? LIMIT 1").bind(t).first().catch(() => ({ share_count: 1 }));
			return { shareCount: Number(r?.share_count) || 1 };
		},
		async listPriorityDonorUserIds(t, n = 5) {
			let r = await e.prepare("SELECT DISTINCT user_id FROM donations\n           WHERE status = 'approved'\n             AND amount_usd >= ?\n             AND COALESCE(approved_at, created_at) >= ?\n             AND user_id IS NOT NULL").bind(Math.max(1, Math.round(n)), Math.floor(t)).all().catch(() => ({ results: [] })), i = /* @__PURE__ */ new Set();
			for (let e of r.results ?? []) e.user_id && i.add(String(e.user_id));
			return i;
		},
		async createAdminStudioMessage({ userId: t, username: n, category: r, title: i, creatorHint: a = "", details: o = "" }) {
			await e.prepare("CREATE TABLE IF NOT EXISTS admin_studio_messages (\n            id TEXT PRIMARY KEY,\n            user_id TEXT NOT NULL,\n            username TEXT NOT NULL,\n            category TEXT NOT NULL,\n            title TEXT NOT NULL,\n            creator_hint TEXT NOT NULL DEFAULT '',\n            details TEXT NOT NULL DEFAULT '',\n            status TEXT NOT NULL DEFAULT 'open',\n            created_at INTEGER NOT NULL\n          )").run();
			let s = H(), c = Date.now(), l = hc.has(r) ? r : "Libros", u = i.replace(/\s+/g, " ").trim().slice(0, 120), d = a.replace(/\s+/g, " ").trim().slice(0, 90), f = o.replace(/\s+/g, " ").trim().slice(0, 420);
			return await e.prepare("INSERT INTO admin_studio_messages (id, user_id, username, category, title, creator_hint, details, status, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, 'open', ?)").bind(s, t, n, l, u, d, f, c).run(), {
				id: s,
				userId: t,
				username: n,
				category: l,
				title: u,
				creatorHint: d,
				details: f,
				status: "open",
				createdAt: c
			};
		},
		async listAdminStudioMessages(t = 60) {
			let n = Math.max(1, Math.min(100, Math.floor(t)));
			return await e.prepare("CREATE TABLE IF NOT EXISTS admin_studio_messages (\n            id TEXT PRIMARY KEY,\n            user_id TEXT NOT NULL,\n            username TEXT NOT NULL,\n            category TEXT NOT NULL,\n            title TEXT NOT NULL,\n            creator_hint TEXT NOT NULL DEFAULT '',\n            details TEXT NOT NULL DEFAULT '',\n            status TEXT NOT NULL DEFAULT 'open',\n            created_at INTEGER NOT NULL\n          )").run().catch(() => void 0), ((await e.prepare("SELECT id, user_id, username, category, title, creator_hint, details, status, created_at\n           FROM admin_studio_messages\n           ORDER BY CASE WHEN status = 'open' THEN 0 ELSE 1 END, created_at DESC\n           LIMIT ?").bind(n).all().catch(() => ({ results: [] }))).results ?? []).map((e) => ({
				id: e.id,
				userId: e.user_id,
				username: e.username,
				category: hc.has(e.category) ? e.category : "Libros",
				title: e.title,
				creatorHint: e.creator_hint || "",
				details: e.details || "",
				status: e.status === "resolved" ? "resolved" : "open",
				createdAt: Number(e.created_at || 0)
			}));
		},
		async resolveAdminStudioMessage(t) {
			return await e.prepare("SELECT id FROM admin_studio_messages WHERE id = ? LIMIT 1").bind(t).first().catch(() => null) ? (await e.prepare("UPDATE admin_studio_messages SET status = 'resolved' WHERE id = ?").bind(t).run(), !0) : !1;
		},
		async listUserIdsByUsernames(t) {
			let n = Array.from(new Set(t.map((e) => e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase()).filter(Boolean)));
			if (n.length === 0) return [];
			let r = n.map(() => "?").join(", "), i = /* @__PURE__ */ new Set(), [a, o] = await Promise.all([e.prepare(`SELECT user_id FROM community_profiles WHERE LOWER(username) IN (${r})`).bind(...n).all().catch(() => ({ results: [] })), e.prepare(`SELECT user_id FROM username_registry WHERE slug IN (${r})`).bind(...n).all().catch(() => ({ results: [] }))]);
			for (let e of a.results ?? []) e.user_id && i.add(String(e.user_id));
			for (let e of o.results ?? []) e.user_id && i.add(String(e.user_id));
			return Array.from(i);
		},
		async listFollowerIdsExcludingBlocked(t, n = 500) {
			if (!t) return [];
			let r = Math.max(1, Math.min(500, Math.floor(n)));
			return ((await e.prepare("SELECT uf.follower_id\n           FROM user_follows uf\n           WHERE uf.following_id = ?\n             AND uf.follower_id != ?\n             AND NOT EXISTS (\n               SELECT 1 FROM user_blocks ub\n               WHERE ub.blocker_id = uf.follower_id AND ub.blocked_id = ?\n             )\n           LIMIT ?").bind(t, t, t, r).all().catch(() => ({ results: [] }))).results ?? []).map((e) => String(e.follower_id || "")).filter(Boolean);
		},
		async listReadingTranslations(t, n, r) {
			await e.prepare("CREATE TABLE IF NOT EXISTS reading_translations (\n            content_kind TEXT NOT NULL,\n            content_id TEXT NOT NULL,\n            lang TEXT NOT NULL,\n            chunk_key TEXT NOT NULL,\n            source_hash TEXT NOT NULL,\n            texts_json TEXT NOT NULL,\n            updated_at INTEGER NOT NULL,\n            PRIMARY KEY (content_kind, content_id, lang, chunk_key)\n          )").run().catch(() => void 0);
			let i = await e.prepare("SELECT chunk_key, source_hash, texts_json\n           FROM reading_translations\n           WHERE content_kind = ? AND content_id = ? AND lang = ?").bind(t, n, r).all().catch(() => ({ results: [] })), a = [];
			for (let e of i.results ?? []) try {
				let t = JSON.parse(e.texts_json);
				Array.isArray(t) && a.push({
					chunkKey: e.chunk_key,
					sourceHash: e.source_hash,
					texts: t.map((e) => typeof e == "string" ? e : "")
				});
			} catch {}
			return a;
		},
		async saveReadingTranslation(t) {
			await e.prepare("CREATE TABLE IF NOT EXISTS reading_translations (\n            content_kind TEXT NOT NULL,\n            content_id TEXT NOT NULL,\n            lang TEXT NOT NULL,\n            chunk_key TEXT NOT NULL,\n            source_hash TEXT NOT NULL,\n            texts_json TEXT NOT NULL,\n            updated_at INTEGER NOT NULL,\n            PRIMARY KEY (content_kind, content_id, lang, chunk_key)\n          )").run().catch(() => void 0), await e.prepare("INSERT INTO reading_translations (\n            content_kind, content_id, lang, chunk_key, source_hash, texts_json, updated_at\n          ) VALUES (?, ?, ?, ?, ?, ?, ?)\n          ON CONFLICT(content_kind, content_id, lang, chunk_key) DO UPDATE SET\n            source_hash = excluded.source_hash,\n            texts_json = excluded.texts_json,\n            updated_at = excluded.updated_at").bind(t.kind, t.contentId, t.lang, t.chunkKey, t.sourceHash, JSON.stringify(t.texts), Date.now()).run();
		}
	};
}
// src/utils/contentFormats.ts
var hl = [
	"Libros",
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Espiritualidad"
], gl = [
	{
		id: "book",
		emoji: "📚",
		label: "Libro / Obra",
		shortLabel: "Libro / Obra",
		tagline: "Libros, cine, historia, biografías…",
		placeholder: "Ej. Hábitos Atómicos, Interstellar, Historia de Roma…",
		defaultCategory: "Libros",
		categories: hl,
		tagName: "Libro"
	},
	{
		id: "blog",
		emoji: "✍️",
		label: "Blog",
		shortLabel: "Blog",
		tagline: "Artículos, herramientas y temas actuales",
		placeholder: "Ej. Qué es una herramienta viral, análisis o enlace…",
		defaultCategory: "Blogs",
		categories: ["Blogs"],
		tagName: "Blog"
	},
	{
		id: "study",
		emoji: "🎓",
		label: "Estudio",
		shortLabel: "Estudio",
		tagline: "Cursos prácticos con ejercicios reales",
		placeholder: "Ej. Inglés para entrevistas, Python desde cero, Excel…",
		defaultCategory: "Estudio",
		categories: ["Estudio"],
		tagName: "Estudio"
	}
], _l = {
	book: gl[0],
	blog: gl[1],
	study: gl[2]
};
function vl(e) {
	return _l[e] ?? _l.book;
}
function yl(e) {
	return e === "book" || e === "blog" || e === "study";
}
function bl(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
var xl = /^\s*\[formato:\s*(libro|obra|blog|estudio)\]\s*/i;
function Sl(e) {
	if (!e) return null;
	let t = xl.exec(e);
	if (!t) return null;
	let n = t[1].toLowerCase();
	return n === "blog" ? "blog" : n === "estudio" ? "study" : "book";
}
function Cl(e, t, n = 235) {
	let r = (e ? e.replace(xl, "").trim() : "").replace(/\s+/g, " ").trim(), i = `[Formato: ${vl(t).tagName}]`, a = r ? `${i} ${r}` : i;
	return a.length <= n ? a : a.slice(0, n - 1).trimEnd();
}
function wl(e, t, n) {
	return t && yl(t) ? t : Sl(n) || (e === "Blogs" ? "blog" : e === "Estudio" ? "study" : "book");
}
function Tl(e) {
	return /\b(pelicula|peliculas|film|cine|director)\b/.test(e) ? "Películas" : /\b(serie|series|temporada|episodios de tv)\b/.test(e) ? "Series" : /\b(documental|documentales)\b/.test(e) ? "Documentales" : /\b(biografia|vida de|quien fue|trayectoria de)\b/.test(e) ? "Biografías" : /\b(historia de|imperio|civilizacion|guerra mundial|antigua|medieval)\b/.test(e) ? "Historia" : /\b(biblia|salmo|salmos|proverbios|evangelio|genesis|exodo|espiritualidad)\b/.test(e) ? "Espiritualidad" : "Libros";
}
function El(e, t) {
	let n = e.trim();
	if (n.length < 3) return null;
	let r = bl(n), i = /https?:\/\//i.test(n), a = i || /\b(blog|articulo|post|noticia|noticias|herramienta viral|tiktok|github|comparativa|que es esta herramienta|analisis de actualidad)\b/.test(r), o = /\b(quiero aprender|quisiera aprender|aprender a|aprender desde cero|estudiar|curso de|clases? de|taller de|ensename|ensenarme|ejercicios de|practicar|dominar|desde cero)\b/.test(r) && !i, s = /\b(pelicula|peliculas|cine|film|serie|series|documental|documentales|novela|resumen del libro|resumen de la pelicula|resumen de la serie|resumen del documental|biografia de|vida de|historia de|biblia|salmo|salmos|proverbios|evangelio)\b/.test(r) && !o;
	if (a && t !== "blog" && !o) return {
		chosenFormat: t,
		suggestedFormat: "blog",
		suggestedCategory: "Blogs",
		reason: "Para analizar herramientas, enlaces o temas actuales funciona mejor como Blog."
	};
	if (o && t !== "study") return {
		chosenFormat: t,
		suggestedFormat: "study",
		suggestedCategory: "Estudio",
		reason: "Como buscas aprender y practicar, funciona mucho mejor como Estudio con ejercicios reales."
	};
	if (s && t !== "book" && !a) {
		let e = Tl(r);
		return {
			chosenFormat: t,
			suggestedFormat: "book",
			suggestedCategory: e,
			reason: `Para obras, cine, historia o biografías funciona mejor en Libro / Obra (${e}).`
		};
	}
	return null;
}
// src/utils/queryAnalyzer.ts
function eu(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function tu(e, t) {
	let n = eu(e), r = eu(t), i = n.length, a = r.length;
	if (i === 0) return a;
	if (a === 0) return i;
	if (n === r) return 0;
	let o = Array.from({ length: i + 1 }, () => Array(a + 1).fill(0));
	for (let e = 0; e <= i; e += 1) o[e][0] = e;
	for (let e = 0; e <= a; e += 1) o[0][e] = e;
	for (let e = 1; e <= i; e += 1) for (let t = 1; t <= a; t += 1) {
		let i = n[e - 1] === r[t - 1] ? 0 : 1, a = Math.min(o[e - 1][t] + 1, o[e][t - 1] + 1, o[e - 1][t - 1] + i);
		e > 1 && t > 1 && n[e - 1] === r[t - 2] && n[e - 2] === r[t - 1] && (a = Math.min(a, o[e - 2][t - 2] + 1)), o[e][t] = a;
	}
	return o[i][a];
}
var nu = [
	[/\bquieroa\s+prender\b/gi, "quiero aprender"],
	[/\bquieroaprender\b/gi, "quiero aprender"],
	[/\bquisieraa\s+prender\b/gi, "quisiera aprender"],
	[/\bquisieraaprender\b/gi, "quisiera aprender"],
	[/\bnecesitoa\s+prender\b/gi, "necesito aprender"],
	[/\bnecesitoaprender\b/gi, "necesito aprender"],
	[/\bcomoa\s+prender\b/gi, "como aprender"],
	[/\bcomoaprender\b/gi, "como aprender"],
	[/\bparaa\s+prender\b/gi, "para aprender"],
	[/\bparaaprender\b/gi, "para aprender"],
	[/\bquieros\s+aber\b/gi, "quiero saber"],
	[/\bquierosaber\b/gi, "quiero saber"],
	[/\bquieroe\s+studiar\b/gi, "quiero estudiar"],
	[/\bquieroestudiar\b/gi, "quiero estudiar"],
	[/\bense[nñ]amea\s+/gi, "enseñame a "],
	[/\bensenamea\s+/gi, "ensename a "]
];
function ru(e) {
	let t = e.trim().replace(/\s+/g, " ");
	for (let [e, n] of nu) t = t.replace(e, n);
	return t;
}
var iu = /* @__PURE__ */ "Windows.Linux.macOS.Android.iPhone.Ubuntu.Debian.Fedora.ChromeOS.iPadOS.Python.JavaScript.TypeScript.PostgreSQL.MySQL.MongoDB.Redis.Docker.Kubernetes.React.Angular.NodeJS.Kotlin.Swift.Flutter.Rust.Golang.PowerBI.Tableau.Arduino.Raspberry.Excel.PowerPoint.Outlook.Notion.Photoshop.Illustrator.Premiere.AfterEffects.Canva.Figma.Blender.AutoCAD.SketchUp.WordPress.Shopify.WooCommerce.WhatsApp.Instagram.TikTok.YouTube.Facebook.LinkedIn.Telegram.Spotify.Netflix.Twitter.Google.Microsoft.Apple.Amazon.NVIDIA.OpenAI.Tesla.Samsung.Huawei.Xiaomi.Nintendo.PlayStation.Cloudflare.GitHub.GitLab.Bitcoin.Ethereum.Blockchain".split("."), au = /* @__PURE__ */ new Map(), ou = [];
for (let e of iu) {
	let t = eu(e);
	au.has(t) || (au.set(t, e), ou.push({
		folded: t,
		canonical: e
	}));
}
var su = {
	exel: "Excel",
	excell: "Excel",
	pytn: "Python",
	pithon: "Python",
	phyton: "Python",
	paython: "Python",
	linx: "Linux",
	linuz: "Linux",
	jsva: "Java",
	watsap: "WhatsApp",
	whatsap: "WhatsApp",
	whatssap: "WhatsApp",
	wasap: "WhatsApp",
	fotoshop: "Photoshop",
	photosp: "Photoshop",
	chatgtp: "ChatGPT",
	windos: "Windows",
	windwos: "Windows",
	winodws: "Windows",
	qindows: "Windows",
	wondows: "Windows",
	andorid: "Android",
	andriod: "Android",
	ipohne: "iPhone",
	ifone: "iPhone",
	javasript: "JavaScript",
	javascrit: "JavaScript",
	ubunto: "Ubuntu",
	gogle: "Google",
	gooogle: "Google",
	mikrosoft: "Microsoft",
	microsft: "Microsoft",
	youtbe: "YouTube",
	yutube: "YouTube",
	instagran: "Instagram",
	intagram: "Instagram",
	facebok: "Facebook",
	tikotk: "TikTok",
	tictok: "TikTok",
	bitcon: "Bitcoin",
	bticoin: "Bitcoin",
	marquetin: "Marketing",
	markting: "Marketing",
	inglez: "Inglés",
	matematcas: "Matemáticas",
	programasion: "Programación"
}, cu = /* @__PURE__ */ new Set(/* @__PURE__ */ "linda.lindo.lindas.lindos.linea.lineas.pita.pitas.exito.exitos.exceso.excesos.excelente.excelencia.ventana.ventanas.guerra.guerras.plano.planos.plato.platos.mano.manos.canto.cantos.casa.casas.dato.datos.fisico.fisica.fisicos.quimico.quimica.quimicos.derecho.derechos.medio.medios.mercado.mercados.maquina.maquinas.sistema.sistemas.computadora.computadoras.computador.laptop.laptops.portatil.celular.celulares.telefono.telefonos.movil.pantalla.pantallas.teclado.disco.discos.duro.archivo.archivos.programa.programas.codigo.codigos.china.chino.chinos.japon.italia.francia.cuba.trump.donald.biden.biblia.biblico.biblica.salmo.salmos.dios.jesus.cristo.senor.proverbios.evangelio.oracion.iglesia.fe.guia.guias.curso.cursos.clase.clases.libro.libros.audio.audios.pelicula.peliculas.serie.series.documental.documentales.biografia.biografias.blog.blogs.redes.negocio.negocios.empresa.empresas.dinero.ahorro.banco.bancos.bolsa.venta.ventas.cliente.clientes.tiempo.mente.habito.habitos.vida.amor.salud.sueno.estres.calma.miedo.triste.feliz.amigo.amigos.trabajo.empleo.viaje.viajes.mundo.pais.paises.ciudad.escuela.estudio.estudios.estudiar.aprender.formatear.formateo.instalar.instalacion.arreglar.reparar.reparacion.limpiar.limpieza.borrar.cambiar.crear.hacer.usar.saber.entender.leer.escribir.hablar.escuchar.jugar.ganar.buscar.pedir.subir.bajar.abrir.cerrar.resetear.restablecer.reestablecer.reinstalar.desbloquear.quitar.virus.recuperar.contrasena.clave.drivers.azul.prende.enciende.traba.congela.router.impresora.wifi.correo.cuenta.quiero.quisiera.necesito.deseo.busco.gustaria.como.para.sobre.donde.cuando.porque.desde.cero.avanzado.basico.intermedio.practico.completo.real.reales.paso.hola.buenas.buenos.dias.tardes.noches.gracias.recomiendame.recomienda.sugiere.sorprendeme.nuevo.nueva.nuevos.nuevas.iniciar.pasa.pasar.estado.unidos.guerra.historia.ecuaciones.ecuacion.derivadas.integrales.habitos.atomicos.parasitos.gisaengchung.ingles.frances.aleman.portugues.italiano.japones.coreano.espanol.arabe.ruso.piano.guitarra.violin.ajedrez.dibujo.diseno.fotografia.filosofia.psicologia.medicina.nutricion.arquitectura.economia.finanzas.inversion.contabilidad.estadistica.matematicas.algebra.calculo.geometria.biologia.quimica.fisica.literatura.geografia.oratoria.liderazgo.productividad.emprendimiento.programacion.ciberseguridad.astronomia.mantenimiento.uso.equipo.equipos.soporte.tecnico.general.comunidad.entrevistas.condicionales.gramatica.vocabulario.pronunciacion.conversacion.mejor.mejores.peor.todo.todos.toda.todas.algo.algun.alguna.otro.otra.otros.otras.mismo.misma.muy.mas.menos.pero.solo.sin.con.por.que.quien.cual.cuales.este.esta.estos.estas.ese.esa.esos.esas.aqui.alla.ahora.hoy.ayer.manana.siempre.nunca.tambien.tampoco.puede.puedes.podrias.ensename.ensenarme.ponte.prueba.ejemplos.ejemplo.ejercicio.ejercicios.solucion.funcion.funciona.enresumido.bibliotecario.curador.noticia.noticias.actualidad.politica.geopolitica.herramienta.herramientas.software.app.apps.web.sitio.pagina.video.videos.imagen.imagenes.texto.textos.nota.notas.verdad.oculta.poder.sentido.hombre.busca.felicidad.muertos.poetas.sociedad.bella.mente.cuerpo.alma.espiritu.corazon.paz.ansiedad.depresion.soledad.duelo.luto.agotado.agotada.cansado.cansada.abrumado.abrumada.confundido.confundida.perdido.perdida.motivacion.disciplina.rutina.constancia.enfoque.atencion.memoria.lectura.estudio.inglesa.inglesas.chino.chinas.china.rusa.rusas.arabe.arabes.judio.judia.roma.grecia.egipto.mexico.colombia.argentina.espana.chile.peru.venezuela.ecuador.bolivia.uruguay.paraguay.panama.costa.rica.guatemala.honduras.salvador.nicaragua.dominicana.puerto.rico.brasil.canada.aleman.alemania.francia.reino.unido.europa.asia.africa.america.latina.norte.sur.este.oeste.estudio.studio.word.excel.power.point.code.data.cloud.tech.game.games.play.music.book.books.film.films.movie.movies.show.news.blog.auto.moto.casa.cocina.receta.lasana.clima.llover.partido.futbol.ordenar.lista.escribeme.resuelve.dame.ayuda.ayudar.explica.explicame.cuenta.cuentame.dime.hablame.quiero.siento.estoy.tengo.llevo.hace.hacer.hecho.sera.seria.estan.estaba.estuvo.fuera.fuese.parte.tema.temas.idea.ideas.plan.planes.forma.formas.nivel.niveles.base.bases.mundo.realidad.gente.persona.personas.usuario.usuarios.oyente.oyentes.mi.tu.su.mis.tus.sus.nos.les.ellos.ellas.nosotros.ustedes.ella.uno.una.unos.unas.del.las.los.hay.van.voy.vas.ver.ven.vio.dar.das.dio.dos.tres.cuatro.cinco.seis.siete.ocho.nueve.diez.cien.mil.primer.primero.primera.segundo.segunda.tercer.tercero.tercera.solo.sola.solos.solas.cada.otro.otra.mismo.misma.poco.poca.mucho.mucha.muchos.muchas.tanto.tanta.tan.casi.bien.mal.rapido.lento.facil.dificil.grande.pequeno.largo.corto.alto.bajo.viejo.joven.bueno.buena.malo.mala.claro.clara.oscuro.oscura.libre.gratis.pago.caro.barato.fuerte.debil.duro.suave.caliente.frio.seco.mojado.lleno.vacio.abierto.cerrado.vivo.muerto.cierto.falso.justo.injusto.seguro.inseguro.posible.imposible.necesario.importante.interesante.especial.diferente.similar.igual.propio.propia.ajeno.ajena.unico.unica.ultimo.ultima.proximo.proxima.anterior.actual.moderno.moderna.antiguo.antigua.clasico.clasica.popular.famoso.famosa.viral.oficial.legal.ilegal.social.digital.virtual.manual.mental.emocional.espiritual.personal.global.local.nacional.mundial.familiar.laboral.financiero.financiera.comercial.natural.normal.formal.informal.simple.complejo.compleja.profundo.profunda.breve.larga.pequena.sana.sano.fresco.fresca.puro.pura.digno.digna.noble.sabio.sabia.tonto.tonta.loco.loca.raro.rara.serio.seria.calma.calmado.calmada.activo.activa.pasivo.pasiva.positivo.positiva.negativo.negativa.directo.directa.exacto.exacta.listo.lista.segura.seguros.seguras.junto.junta.juntos.juntas.fuera.dentro.arriba.abajo.cerca.lejos.antes.despues.luego.pronto.tarde.temprano.todavia.aun.solo.solamente.incluso.aunque.mientras.segun.hacia.hasta.entre.contra.bajo.mediante.durante.sino.siquiera.ademas.entonces.quizas.quiza.tal.vez.acaso.siento.parece.creo.pienso.opino.sabe.sabes.quiere.quieres.pide.pides.toca.diga.digo.dijo.decir.habla.hablo.mira.miro.mirar.ves.veo.oye.oigo.oir.sigue.sigo.seguir.vuelve.vuelvo.volver.sale.salgo.salir.entra.entro.entrar.llega.llego.llegar.queda.quedo.quedar.pasa.paso.pasar.lleva.llevo.llevar.trae.traigo.traer.pone.pongo.poner.toma.tomo.tomar.deja.dejo.dejar.vale.pesa.falta.sobra.gusta.gustan.encanta.importa.sirve.ayuda.cuesta.duerme.suena.vive.muere.nace.crece.cae.sube.baja.corre.camina.anda.vuela.nada.salta.baila.canta.rie.llora.ama.odia.teme.espera.confia.duda.elige.decide.logra.falla.pierde.encuentra.descubre.inventa.explica.ensena.aprende.estudia.repasa.practica.resuelve.calcula.mide.analiza.compara.verifica.corrige.mejora.empieza.termina.acaba.continua.para.detiene.prepara.organiza.planea.construye.disena.dibuja.pinta.graba.edita.publica.comparte.envia.recibe.guarda.copia.pega.corta.mueve.ordena.filtra.cuenta.suma.resta.multiplica.divide.usa.prueba.usa.cambia.ajusta.activa.desactiva.enciende.apaga.reinicia.actualiza.descarga.carga.conecta.desconecta.funciona.rompe.dana.arregla.repara.limpia.formatea.borra.elimina.quita.agrega.anade.incluye.excluye.evita.impide.permite.obliga.prohibe.acepta.rechaza.niega.afirma.pregunta.responde.contesta.comenta.opina.critica.alaba.agradece.saluda.despide.invita.visita.llama.avisa.recuerda.olvida.nota.siente.escucha.lee.escribe".split(".")), lu = /* @__PURE__ */ new Set(/* @__PURE__ */ "html.http.https.scss.xlsx.pptx.docx.pdf.sql.css.php.xml.npm.git.aws.gcp.vpn.dns.ssh.ssl.tls.tcp.udp.cpu.gpu.ram.ssd.hdd.usb.bios.uefi.crm.erp.seo.sem.roi.kpi.mvp.b2b.b2c.saas.llm.api.sdk.cli.ide.gui.ux.ui.mp3.mp4.wsm.rrhh.pyme.pymes.ong.onu.oms.fmi.pib.iva.ipc.adn.arn.rvr.qatar.iraq.faq.qr.qt.qled.jquery.graphql.mysql.nosql.3d.4k.5g.a1.a2.b1.b2.c1.c2.json.yaml.toml.rest.grpc.jwt.oauth.cors.csrf.xss.csv.tsv.svg.png.jpg.jpeg.webp.gif.wav.flac.aac.ocr.nlp.ml.dl.cnn.rnn.gpt.ios.mac.pc.tv.hr.pr.qa.pm.ceo.cto.cfo.cmo.coo.phd.mba.eeuu.usa.uk.eu.latam.cdmx.ny.la.ia.ai.ti.it.rtx.gtx.amd.intel.wifi.lan.wan.ip.mac.nat.ftp.sftp.smtp.imap.pop3.cdn.vps.ssh.cmd.wsl.exe.msi.apk.ipa.dmg.iso".split(".")), uu = /\b(formatear|formateo|resetear|restablecer|reestablecer|reinstalar|reparar|arreglar|desbloquear|quitar virus|limpiar virus|recuperar contrasena|recuperar clave|instalar drivers|pantalla azul|no prende|no enciende|se traba|se congela)\b/, du = /\b(mi pc|mi maquina|mi computador|mi computadora|mi laptop|mi portatil|mi celular|mi telefono|mi movil|mi iphone|mi android|mi mac|mi windows|maquina|computadora|computador|laptop|portatil|pc|windows|disco duro|impresora|router|wifi|celular|telefono)\b/, fu = /q(?!u)/, pu = /[bcdfghjklmnpqrstvwxyz]{5,}/, mu = /(.)\1{3,}/, hu = /[aeiou]/, gu = /https?:\/\/\S+/gi;
function _u(e, t = 178) {
	if (e.length <= t) return e;
	let n = e.slice(0, t - 1), r = n.lastIndexOf(" ");
	return `${(r >= 60 ? n.slice(0, r) : n).replace(/[,;:\s]+$/, "")}…`;
}
function vu(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function yu(e, t) {
	let n = t.find((e) => [
		"Windows",
		"macOS",
		"Linux",
		"Android",
		"iPhone",
		"Ubuntu"
	].includes(e.suggestedTerm));
	if (n) return n.suggestedTerm;
	let r = eu(e);
	return /\bwindows\b/.test(r) ? "Windows" : /\b(macos|mac|iphone|ipados)\b/.test(r) ? /\biphone\b/.test(r) ? "iPhone" : "macOS" : /\b(linux|ubuntu)\b/.test(r) ? /\bubuntu\b/.test(r) ? "Ubuntu" : "Linux" : /\bandroid\b/.test(r) ? "Android" : "PC";
}
var bu = /(?:ic[oa]s?|mente|cion|ciones|sion|siones|dad|dades|ismo|ismos|ista|istas|able|ables|ible|ibles|os[oa]s?|iv[oa]s?|ales|antes|entes|ad[oa]s?|id[oa]s?)$/;
function xu(e) {
	let t = su[e];
	if (t) return {
		suggestedTerm: t,
		distance: 1
	};
	if (e.length < 5) return null;
	let n = fu.test(e);
	if (!n && bu.test(e)) return null;
	let r = null;
	for (let t of ou) {
		if (Math.abs(e.length - t.folded.length) > 2) continue;
		let i = tu(e, t.folded);
		if (i === 0) return null;
		i === 1 && Math.abs(e.length - t.folded.length) <= 1 ? (!r || i < r.distance) && (r = {
			canonical: t.canonical,
			distance: i
		}) : i === 2 && e.length >= 7 && t.folded.length >= 7 && (e[0] === t.folded[0] || n) && (!r || i < r.distance) && (r = {
			canonical: t.canonical,
			distance: i
		});
	}
	return r ? {
		suggestedTerm: r.canonical,
		distance: r.distance
	} : null;
}
function Su(e, t = {}) {
	let n = ru(e), r = t.hasReferenceUrl || /https?:\/\//i.test(n) ? n.replace(gu, " ").replace(/\s+/g, " ").trim() : n;
	if (!r) return {
		status: "ok",
		normalizedMessage: n,
		typoCorrections: [],
		clarificationPrompts: []
	};
	let i = t.catalogTokens, a = r.match(/[a-záéíóúüñA-ZÁÉÍÓÚÜÑ0-9]+/g) ?? [], o = [], s = /* @__PURE__ */ new Set(), c = !1, l = 0, u = 0, d = 0;
	for (let e of a) {
		let t = eu(e);
		if (!t || /^\d+$/.test(t) || (t.length >= 4 && /^[a-z]+$/.test(t) && (u += 1, hu.test(t) || lu.has(t) || i && i.has(t) || (d += 1)), au.has(t) || cu.has(t) || lu.has(t) || i && i.has(t))) continue;
		let n = xu(t);
		n ? s.has(t) || (s.add(t), o.push({
			rawToken: e,
			suggestedTerm: n.suggestedTerm,
			distance: n.distance
		})) : (fu.test(t) && t.length >= 3 && (c = !0), (t.length >= 5 && pu.test(t) || t.length >= 4 && mu.test(t)) && (l += 1));
	}
	let f = eu(r), p = uu.test(f) && du.test(f), m = l > 0 || u > 0 && d === u;
	if (o.length > 0) {
		let e = o[0], t = n;
		for (let e of o) t = t.replace(RegExp(`\\b${vu(e.rawToken)}\\b`, "i"), e.suggestedTerm);
		if (p) {
			let r = _u(`«${e.rawToken}» no existe; ¿te refieres a ${e.suggestedTerm}? Para formatear tu equipo puntual mejor Google; si quieres una guía general de ${e.suggestedTerm}, confirma abajo.`);
			return {
				status: "typo_clarification",
				normalizedMessage: n,
				typoCorrections: o,
				suggestedCorrectedQuery: t,
				clarificationReply: r,
				clarificationPrompts: [`Quiero una guía práctica de uso y mantenimiento de ${e.suggestedTerm}`]
			};
		}
		let r = _u(`«${e.rawToken}» no parece existir; ¿quisiste decir «${e.suggestedTerm}»? Confírmame abajo para analizar bien tu tema.`);
		return {
			status: "typo_clarification",
			normalizedMessage: n,
			typoCorrections: o,
			suggestedCorrectedQuery: t,
			clarificationReply: r,
			clarificationPrompts: [t]
		};
	}
	if (c || m) return {
		status: "gibberish",
		normalizedMessage: n,
		typoCorrections: [],
		clarificationReply: "No logré reconocer bien ese término. Verifica cómo está escrito y cuéntame qué tema real quieres explorar.",
		clarificationPrompts: []
	};
	if (p) {
		let e = yu(r, o);
		return {
			status: "personal_tech_support",
			normalizedMessage: n,
			typoCorrections: [],
			clarificationReply: _u(`Formatear o reparar tu equipo puntual es mejor en Google o soporte técnico. ¿Prefieres una guía general de ${e} para toda la comunidad?`),
			clarificationPrompts: [`Quiero una guía general de uso y mantenimiento de ${e}`]
		};
	}
	return {
		status: "ok",
		normalizedMessage: n,
		typoCorrections: [],
		clarificationPrompts: []
	};
}
var Cu = {
	...su,
	kiero: "quiero",
	qiero: "quiero",
	qero: "quiero",
	quier: "quiero",
	ke: "que",
	k: "que",
	xq: "por qué",
	pq: "por qué",
	x: "por",
	cm: "como",
	tmb: "también",
	tb: "también",
	istoria: "historia",
	hitoria: "historia",
	istorias: "historias",
	espasio: "espacio",
	sikologia: "psicología",
	sicologia: "psicología",
	psicolojia: "psicología",
	psikologia: "psicología",
	filosofia: "filosofía",
	biografia: "biografía",
	bolibar: "Bolívar",
	prinsipito: "Principito",
	prinsipe: "Príncipe",
	atomikos: "atómicos",
	atomico: "atómico",
	abitos: "hábitos",
	avitos: "hábitos",
	pelikula: "película",
	pelicula: "película",
	dokumetal: "documental",
	documentl: "documental",
	aleman: "alemán",
	franses: "francés",
	frances: "francés",
	japones: "japonés",
	portuges: "portugués",
	inles: "inglés",
	ingls: "inglés",
	dostoyeski: "Dostoievski",
	dostoyevsky: "Dostoievski",
	aristotels: "Aristóteles",
	sokratis: "Sócrates",
	socrates: "Sócrates",
	nietshe: "Nietzsche",
	niche: "Nietzsche",
	flou: "Flow",
	gera: "guerra",
	guera: "guerra",
	bibla: "Biblia",
	bivlia: "Biblia",
	espiritualida: "espiritualidad",
	amargra: "amargura",
	scrutn: "Scruton"
};
function wu(e) {
	let t = ru(e || "");
	return t ? t.split(/(\s+)/).map((e) => {
		if (/^\s+$/.test(e)) return e;
		let t = /^([^a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ]*)([a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ]+)([^a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ]*)$/.exec(e);
		if (!t) return e;
		let [, n, r, i] = t, a = Cu[eu(r)];
		return a ? `${n}${a}${i}` : e;
	}).join("").replace(/\s+/g, " ").trim() : "";
}
// server/referenceLinkInspector.ts
var Tu = /* @__PURE__ */ "github.com,en.wikipedia.org,es.wikipedia.org,arxiv.org,bbc.com,elpais.com,eltiempo.com,eluniversal.com.mx,lanacion.com.ar,dw.com,apnews.com,reuters.com,biblegateway.com,bible.com,biblia.com,bibliatodo.com,bibliaparalela.com,biblehub.com,blueletterbible.org,openbible.info,gotquestions.org,coalicionporelevangelio.org,jw.org,vatican.va,desiringgod.org,biteproject.com,bibliaonline.com.br,bibleinfo.com".split(",");
function Eu(e) {
	let t = e.toLowerCase().replace(/\.+$/, "");
	return !!(!t || t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") || t.endsWith(".internal") || t.endsWith(".home") || t.endsWith(".arpa") || t.includes(":") || t.startsWith("[") || t.endsWith("]") || /^\d+$/.test(t) || /^0x[0-9a-f]+$/i.test(t) || /^\d{1,3}(?:\.\d{1,3}){3}$/.test(t) || /^(?:0x[0-9a-f]+|\d+)(?:\.(?:0x[0-9a-f]+|\d+)){1,3}$/i.test(t));
}
function ed(e) {
	if (!e || typeof e != "string") return null;
	let t = e.trim(), n;
	if (!t || t.length > 600) return null;
	try {
		n = new URL(t);
	} catch {
		return null;
	}
	if (n.protocol !== "https:" || n.username || n.password) return null;
	let r = n.hostname.toLowerCase().replace(/\.+$/, "");
	if (!r || Eu(r) || !r.includes(".")) return null;
	let i = r.split(".").pop() || "";
	return !/^[a-z]{2,24}$/i.test(i) || n.port && n.port !== "443" ? null : n;
}
function td(e) {
	let t = e.toLowerCase();
	return !t || Eu(t) ? !1 : Tu.some((e) => t === e || t.endsWith(`.${e}`));
}
function nd(e) {
	if (!e || typeof e != "string") return null;
	let t = e.match(/https:\/\/[^\s<>()[\]"']+/gi);
	if (!t) return null;
	for (let e of t) {
		let t = e.replace(/[.,;:!?)]+$/g, "");
		try {
			let e = new URL(t);
			if (e.protocol !== "https:" || e.username || e.password || !td(e.hostname)) continue;
			return e.toString();
		} catch {}
	}
	return null;
}
function rd(e) {
	return e.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/```[\s\S]*?```/g, " ").replace(/[#>*_`~]+/g, " ").replace(/\s+/g, " ").trim();
}
async function id(e, t = fetch, n) {
	let r = n?.allowGeneralPublicHttps === !0, i = ed(e);
	if (!i || !r && !td(i.hostname.toLowerCase())) return null;
	let a = i.hostname.toLowerCase(), o = (e) => r ? ed(`https://${e}/`) !== null : td(e);
	if (a === "github.com") {
		let e = i.pathname.split("/").filter(Boolean);
		if (e.length >= 2) {
			let n = e[0].replace(/[^a-zA-Z0-9._-]/g, ""), r = e[1].replace(/\.git$/i, "").replace(/[^a-zA-Z0-9._-]/g, "");
			if (n && r) try {
				let [e, i] = await Promise.all([t(`https://api.github.com/repos/${n}/${r}`, {
					headers: {
						Accept: "application/vnd.github+json",
						"User-Agent": "EnResumidoBot/1.0"
					},
					signal: AbortSignal.timeout(5500)
				}), t(`https://raw.githubusercontent.com/${n}/${r}/HEAD/README.md`, {
					headers: { "User-Agent": "EnResumidoBot/1.0" },
					signal: AbortSignal.timeout(5500)
				}).catch(() => null)]), a = "", o = "", s = 0;
				if (e.ok) {
					let t = await e.json();
					a = String(t.description ?? "").trim(), o = String(t.language ?? "").trim(), s = Number(t.stargazers_count ?? 0);
				}
				let c = "";
				if (i && i.ok && (c = rd(await i.text()).slice(0, 900)), !a && !c) return null;
				let l = [
					a ? `Descripción: ${a}` : "",
					o ? `Lenguaje principal: ${o}` : "",
					s > 0 ? `Estrellas en GitHub: ${s}` : "",
					c ? `Extracto README: ${c}` : ""
				].filter(Boolean).join(" · ").slice(0, 1200);
				return {
					url: `https://github.com/${n}/${r}`,
					host: "github.com",
					title: `${n}/${r}`,
					summary: l
				};
			} catch {
				return null;
			}
		}
	}
	try {
		let e = await t(i.toString(), {
			redirect: "manual",
			headers: {
				Accept: "text/html,application/xhtml+xml",
				"User-Agent": "EnResumidoBot/1.0"
			},
			signal: AbortSignal.timeout(6e3)
		});
		if (e.status >= 300 && e.status < 400) {
			let n = e.headers.get("location");
			if (!n) return null;
			let r = ed(new URL(n, i.toString()).toString());
			if (!r || !o(r.hostname.toLowerCase())) return null;
			let a = await t(r.toString(), {
				redirect: "manual",
				headers: {
					Accept: "text/html,application/xhtml+xml",
					"User-Agent": "EnResumidoBot/1.0"
				},
				signal: AbortSignal.timeout(6e3)
			});
			if (!a.ok) return null;
			let s = (a.headers.get("content-type") || "").toLowerCase();
			return s && !s.includes("text/html") && !s.includes("application/xhtml+xml") ? null : od(r, await ad(a, 12e4));
		}
		if (!e.ok) return null;
		let n = (e.headers.get("content-type") || "").toLowerCase();
		return n && !n.includes("text/html") && !n.includes("application/xhtml+xml") ? null : od(i, await ad(e, 12e4));
	} catch {
		return null;
	}
}
async function ad(e, t) {
	if (!e.body || typeof e.body.getReader != "function") return (await e.text()).slice(0, t);
	let n = e.body.getReader(), r = [], i = 0;
	try {
		for (;;) {
			let { done: e, value: a } = await n.read();
			if (e) break;
			if (!a || a.byteLength === 0) continue;
			let o = t - i;
			if (a.byteLength >= o) {
				r.push(a.subarray(0, o)), i += o, n.cancel().catch(() => void 0);
				break;
			}
			r.push(a), i += a.byteLength;
		}
	} finally {
		try {
			n.releaseLock();
		} catch {}
	}
	let a = new Uint8Array(i), o = 0;
	for (let e of r) a.set(e, o), o += e.byteLength;
	return new TextDecoder("utf-8", { fatal: !1 }).decode(a);
}
function od(e, t) {
	let n = e.hostname.toLowerCase(), r = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(t), i = /<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i.exec(t) || /<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i.exec(t) || /<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i.exec(t), a = rd(r?.[1] ?? e.pathname).slice(0, 120), o = rd(i?.[1] ?? "").slice(0, 500), s = rd(t).slice(0, 24e3), c = s.slice(0, 900), l = (o ? c && c.length > o.length + 120 ? `${o} · ${c.slice(0, 520)}` : o : c).slice(0, 1e3), u = ps(`${a} ${l} ${s}`).map((e) => e.canonicalRef).slice(0, 15);
	return !a && !l && u.length === 0 ? null : {
		url: e.toString(),
		host: n,
		title: a || n,
		summary: l || `Referencia verificada en ${n}.`,
		...u.length > 0 ? { citations: u } : {}
	};
}
// server/tmdbClient.ts
var sd = "https://api.themoviedb.org/3", cd = "https://image.tmdb.org/t/p", ld = 5500;
function ud(e) {
	return !!(e?.readAccessToken?.trim() || e?.apiKey?.trim());
}
function dd(e) {
	return (e || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
var fd = {
	ii: "2",
	iii: "3",
	iv: "4",
	v: "5",
	vi: "6",
	vii: "7",
	viii: "8",
	ix: "9",
	x: "10"
};
function pd(e) {
	let t = dd(e).split(" ").filter(Boolean), n = [];
	for (let e of t) /^(?:[2-9]|1[0-9])$/.test(e) ? n.push(e) : fd[e] && n.push(fd[e]);
	return n;
}
function md(e) {
	let t = (e || "").trim(), n = t.match(/\(\s*(19\d{2}|20\d{2})\s*\)|\b(19\d{2}|20\d{2})\b/), r = n ? n[1] || n[2] : void 0, i = t.match(/\btemporada\s*(\d{1,2})\b/i), a = i ? Number.parseInt(i[1], 10) : void 0;
	return t = t.replace(/\s*:\s*temporada\s*\d+.*$/i, "").replace(/\(\s*(?:19|20)\d{2}\s*\)\s*:\s*.+$/i, "").replace(/\(\s*(?:19|20)\d{2}\s*\)/g, " ").replace(/\[[^\]]*\]/g, " ").replace(/[¿?¡!«»“”"]/g, " ").replace(/\s+[—–]\s+.*$/, "").replace(/\s+/g, " ").trim(), {
		query: t.slice(0, 90),
		...r ? { year: r } : {},
		...a && Number.isFinite(a) ? { season: a } : {}
	};
}
async function hd(e, t, n) {
	if (!ud(t)) return null;
	let r = t?.readAccessToken?.trim() || "", i = t?.apiKey?.trim() || "", a = e.includes("?") ? "&" : "?", o = r ? `${sd}${e}` : `${sd}${e}${a}api_key=${encodeURIComponent(i)}`, s = { Accept: "application/json" };
	r && (s.Authorization = `Bearer ${r}`);
	try {
		let e = await n(o, {
			method: "GET",
			headers: s,
			signal: AbortSignal.timeout(ld)
		});
		return e.ok ? await e.json() : null;
	} catch {
		return null;
	}
}
function gd(e, t, n, r) {
	let i = dd(t), a = dd(e.title), o = dd(e.originalTitle), s = i.split(" ").filter((e) => e.length >= 2), c = 0;
	if (a === i || o === i ? c += 120 : a.startsWith(i) || o.startsWith(i) ? c += 70 : (a.includes(i) || o.includes(i)) && (c += 45), s.length > 0) {
		let e = s.filter((e) => a.includes(e) || o.includes(e)).length;
		c += Math.round(e / s.length * 50);
	}
	if (n && e.year) {
		let t = Math.abs(Number(n) - Number(e.year));
		t === 0 ? c += 85 : t === 1 ? c += 25 : c -= 35;
	}
	let l = pd(t), u = pd(e.title), d = pd(e.originalTitle), f = u.length > 0 ? u : d;
	return l.length > 0 ? l.every((e) => f.includes(e)) ? c += 65 : c -= 70 : f.length > 0 && (c -= 25), r && e.genreIds.includes(99) && (c += 55), e.posterUrl && (c += 12), e.backdropUrl && (c += 8), e.voteAverage && e.voteAverage > 0 && (c += Math.min(10, e.voteAverage)), c;
}
function _d(e, t) {
	if (typeof e.id != "number" || e.id <= 0) return null;
	let n = String(e.title || e.name || e.original_title || e.original_name || "").trim();
	if (!n) return null;
	let r = String(e.original_title || e.original_name || n).trim(), i = String(e.release_date || e.first_air_date || "").trim(), a = /^\d{4}/.test(i) ? i.slice(0, 4) : void 0;
	return {
		tmdbId: e.id,
		mediaType: t,
		title: n,
		originalTitle: r,
		...a ? { year: a } : {},
		overview: String(e.overview || "").replace(/\s+/g, " ").trim(),
		posterUrl: function(e) {
			if (typeof e == "string" && e.startsWith("/")) return `${cd}/w780${e}`;
		}(e.poster_path),
		backdropUrl: function(e) {
			if (typeof e == "string" && e.startsWith("/")) return `${cd}/w1280${e}`;
		}(e.backdrop_path),
		voteAverage: typeof e.vote_average == "number" ? e.vote_average : void 0,
		genreIds: Array.isArray(e.genre_ids) ? e.genre_ids.filter((e) => typeof e == "number") : []
	};
}
async function vd(e) {
	if (!ud(e.auth)) return [];
	let t = e.fetchImpl ?? fetch, n = md(e.query), r = n.query, i = e.category === "Series" && n.season ? void 0 : e.year || n.year;
	if (r.length < 2) return [];
	let a = async (n, a) => {
		let o = i && n === "movie" ? `&year=${encodeURIComponent(i)}` : i && n === "tv" ? `&first_air_date_year=${encodeURIComponent(i)}` : "", s = await hd(`/search/${n}?query=${encodeURIComponent(r)}&language=${a}&include_adult=false${o}`, e.auth, t), c = Array.isArray(s?.results) ? s.results : [];
		if (c.length === 0 && o) {
			let i = await hd(`/search/${n}?query=${encodeURIComponent(r)}&language=${a}&include_adult=false`, e.auth, t);
			c = Array.isArray(i?.results) ? i.results : [];
		}
		return c.map((e) => _d(e, n)).filter((e) => !!e);
	}, o = [];
	if (e.category === "Películas") (o = await a("movie", "es-MX")).length === 0 && (o = await a("movie", "en-US"));
	else if (e.category === "Series") (o = await a("tv", "es-MX")).length === 0 && (o = await a("tv", "en-US"));
	else if (e.category === "Documentales") {
		let [e, t] = await Promise.all([a("movie", "es-MX"), a("tv", "es-MX")]);
		if ((o = [...e, ...t]).length === 0) {
			let [e, t] = await Promise.all([a("movie", "en-US"), a("tv", "en-US")]);
			o = [...e, ...t];
		}
	} else return [];
	let s = /* @__PURE__ */ new Set(), c = o.filter((e) => {
		let t = `${e.mediaType}:${e.tmdbId}`;
		return !s.has(t) && (s.add(t), !0);
	}), l = e.category === "Documentales";
	return c.map((e) => ({
		c: e,
		s: gd(e, r, i, l)
	})).sort((e, t) => t.s - e.s).map((e) => e.c);
}
// server/openKnowledgeApis.ts
var yd = "EnResumido/5.0 (https://enresumido.com)", bd = 4500;
function xd(e) {
	return (e || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
function Sd(e, t = 90) {
	return (e || "").replace(/\s*\(\d{4}\)\s*/g, " ").replace(/\s*—\s*.*$/, "").replace(/\s*:\s*(?:el|la|los|las|un|una)?\s*$/i, "").replace(/\[[^\]]+\]/g, " ").replace(/https?:\/\/\S+/gi, " ").replace(/\s+/g, " ").trim().slice(0, t);
}
function Cd(e) {
	if (typeof e != "string") return;
	let t = ed(e.trim().replace(/^\/\//, "https://").replace(/^http:\/\//i, "https://"));
	return t ? t.toString() : void 0;
}
function wd(e) {
	return (e || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&quot;/gi, "\"").replace(/&#39;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/\s+/g, " ").trim();
}
async function Td(e, t, n = bd, r) {
	try {
		let i = await t(e, {
			headers: {
				Accept: "application/json",
				"User-Agent": yd,
				...r || {}
			},
			signal: AbortSignal.timeout(n)
		});
		return i.ok ? await i.json() : null;
	} catch {
		return null;
	}
}
function Ed(e, t = 900) {
	if (!e || typeof e != "object") return;
	let n = [];
	for (let [t, r] of Object.entries(e)) if (Array.isArray(r)) for (let e of r) typeof e == "number" && e >= 0 && e < 500 && n.push([e, t]);
	if (n.length === 0) return;
	n.sort((e, t) => e[0] - t[0]);
	let r = n.map((e) => e[1]).join(" ").replace(/\s+/g, " ").trim();
	if (r) return r.length > t ? `${r.slice(0, t).trimEnd()}…` : r;
}
async function ef(e, t = fetch, n = 3) {
	let r = Sd(e, 85);
	if (r.length < 3) return [];
	let i = await Td(`https://api.openalex.org/works?search=${encodeURIComponent(r)}&per-page=5&sort=cited_by_count:desc&mailto=hola@enresumido.com`, t, bd), a = [], o = /* @__PURE__ */ new Set();
	for (let e of i?.results ?? []) {
		if (a.length >= n) break;
		let t = (e.display_name || "").replace(/\s+/g, " ").trim(), r = Cd(e.doi || e.id);
		t && r && !o.has(t.toLowerCase()) && (o.add(t.toLowerCase()), a.push({
			title: t.slice(0, 160),
			authors: (e.authorships ?? []).map((e) => (e.author?.display_name || "").trim()).filter(Boolean).slice(0, 3),
			year: typeof e.publication_year == "number" ? e.publication_year : void 0,
			venue: (e.primary_location?.source?.display_name || "").trim().slice(0, 90) || void 0,
			citedByCount: typeof e.cited_by_count == "number" ? e.cited_by_count : void 0,
			abstract: Ed(e.abstract_inverted_index, 900),
			url: r,
			source: "OpenAlex"
		}));
	}
	if (a.length > 0) return a;
	let s = await Td(`https://api.crossref.org/works?query=${encodeURIComponent(r)}&rows=4&mailto=hola@enresumido.com`, t, bd);
	for (let e of s?.message?.items ?? []) {
		if (a.length >= n) break;
		let t = wd(e.title?.[0] || ""), r = Cd(e.DOI ? `https://doi.org/${encodeURIComponent(e.DOI)}` : e.URL);
		if (!t || !r || o.has(t.toLowerCase())) continue;
		o.add(t.toLowerCase());
		let i = e.issued?.["date-parts"]?.[0]?.[0], s = e.abstract ? wd(e.abstract).slice(0, 900) : void 0;
		a.push({
			title: t.slice(0, 160),
			authors: (e.author ?? []).map((e) => [e.given, e.family].filter(Boolean).join(" ").trim()).filter(Boolean).slice(0, 3),
			year: typeof i == "number" ? i : void 0,
			venue: (e["container-title"]?.[0] || "").trim().slice(0, 90) || void 0,
			citedByCount: typeof e["is-referenced-by-count"] == "number" ? e["is-referenced-by-count"] : void 0,
			abstract: s || void 0,
			url: r,
			source: "CrossRef"
		});
	}
	return a;
}
function tf(e) {
	if (!e || typeof e != "object") return null;
	let t = e.time;
	if (typeof t != "string") return null;
	let n = /^([+-])(\d{4})-(\d{2})-(\d{2})/.exec(t);
	if (!n) return null;
	let r = Number.parseInt(n[2], 10);
	if (!Number.isFinite(r) || r <= 0) return null;
	let i = n[1] === "-" ? " a. C." : "";
	return n[3] !== "00" && n[4] !== "00" ? `${n[4]}/${n[3]}/${r}${i}` : `${r}${i}`;
}
async function nf(e) {
	let t = e.fetchImpl ?? fetch, n = Sd([e.title, e.creator].filter(Boolean).join(" "), 80);
	if (n.length < 2) return [];
	let r = await Td(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(n)}&language=es&uselang=es&format=json&limit=5`, t, bd), i = [];
	for (let t of r?.search ?? []) {
		if (!t?.id || !t.label) continue;
		let n = (t.description || "").trim();
		if (!n || /desambiguaci[oó]n|disambiguation|wikimedia/i.test(n)) continue;
		let r = /\b(1[4-9]\d{2}|20\d{2})\b/.exec(n), a = r ? r[1] : void 0;
		i.push({
			id: `wikidata:${t.id}`,
			title: t.label.trim(),
			creator: e.creator?.trim() || n.slice(0, 50),
			year: a,
			summary: n.slice(0, 220),
			source: "Wikidata",
			canonicalTitle: `${t.label.trim()}${a ? ` (${a})` : ""}`,
			category: e.category
		});
	}
	return i;
}
async function rf(e, t = fetch) {
	let n = Sd(e, 80);
	if (n.length < 2) return null;
	let r = ((await Td(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(n)}&language=es&uselang=es&format=json&limit=3`, t, bd))?.search ?? []).find((e) => e?.id && !/desambiguaci[oó]n|wikimedia/i.test(e.description || ""));
	if (!r?.id) return null;
	let i = (await Td(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(r.id)}&languages=es|en&props=labels|descriptions|claims|sitelinks&format=json`, t, bd))?.entities?.[r.id];
	if (!i) return null;
	let a = i.claims ?? {}, o = [
		["P569", "Nacimiento"],
		["P570", "Fallecimiento"],
		["P577", "Publicación / estreno"],
		["P585", "Fecha"],
		["P571", "Fundación"]
	], s = [];
	for (let [e, t] of o) {
		let n = tf(a[e]?.[0]?.mainsnak?.datavalue?.value);
		n && s.push(`${t}: ${n}`);
	}
	let c = i.labels?.es?.value || i.labels?.en?.value || r.label || n, l = i.descriptions?.es?.value || i.descriptions?.en?.value || r.description || "", u = i.sitelinks?.eswiki?.title, d = u ? `https://es.wikipedia.org/wiki/${encodeURIComponent(u.replace(/\s+/g, "_"))}` : void 0;
	return {
		qid: r.id,
		label: c,
		description: l,
		facts: s,
		wikipediaUrl: d,
		wikidataUrl: `https://www.wikidata.org/wiki/${encodeURIComponent(r.id)}`
	};
}
function af(e) {
	switch ((e || "").trim().toLowerCase().slice(0, 2)) {
		case "en": return "eng";
		case "fr": return "fra";
		case "de": return "deu";
		case "pt": return "por";
		case "it": return "ita";
		case "ja": return "jpn";
		case "ko": return "kor";
		case "ru": return "rus";
		case "zh": return "cmn";
		case "es": return "spa";
		default: return "eng";
	}
}
async function of(e) {
	let t = e.fetchImpl ?? fetch, n = Math.max(1, Math.min(8, e.limit ?? 4)), r = af(e.targetLang), i = Sd(e.query, 60);
	if (!i) return [];
	let a = async (e) => {
		let n = e ? "&has_audio=yes" : "", a = await Td(`https://tatoeba.org/en/api_v0/search?from=${r}&to=spa&query=${encodeURIComponent(i)}${n}&sort=relevance`, t, bd);
		return Array.isArray(a?.results) ? a.results : [];
	}, o = await a(!0);
	if (o.length < 2) {
		let e = await a(!1), t = new Set(o.map((e) => e.id));
		o = [...o, ...e.filter((e) => !t.has(e.id))];
	}
	let s = [];
	for (let e of o) {
		if (s.length >= n) break;
		if (!e?.id || !e.text) continue;
		let t = (e.translations ?? []).flat().find((e) => e.lang === "spa" && e.text?.trim());
		if (!t?.text) continue;
		let i = (e.audios ?? []).find((e) => e && (e.id || e.download_url)), a;
		i?.download_url && /^https:\/\/audio\.tatoeba\.org\//i.test(i.download_url) ? a = i.download_url : i?.id && (a = `https://audio.tatoeba.org/sentences/${r}/${i.id}.mp3`), s.push({
			id: e.id,
			text: e.text.trim(),
			lang: r,
			translation: t.text.trim(),
			audioUrl: a,
			speaker: i?.author?.trim() || void 0,
			url: `https://tatoeba.org/es/sentences/show/${e.id}`
		});
	}
	return s;
}
function sf(e) {
	return (e || "").replace(/\([^)]*\)/g, " ").replace(/\s*—\s*.*$/, "").replace(/\s+:\s+.*$/, "").replace(/:\s+[A-ZÁÉÍÓÚÜÑ][^:]{2,60}$/, "").replace(/\[[^\]]+\]/g, " ").replace(/https?:\/\/\S+/gi, " ").replace(/\s+/g, " ").trim();
}
function U(e, t, n, r) {
	return {
		id: e,
		title: t,
		authors: [n],
		language: r,
		readUrl: `https://www.gutenberg.org/ebooks/${e}.html.images`,
		epubUrl: `https://www.gutenberg.org/ebooks/${e}.epub3.images`,
		downloadCount: 0
	};
}
var cf = [
	{
		keys: [
			"don quijote",
			"don quijote de la mancha",
			"el ingenioso hidalgo don quijote de la mancha"
		],
		book: U(2e3, "Don Quijote", "Miguel de Cervantes Saavedra", "es")
	},
	{
		keys: [
			"el lazarillo de tormes",
			"lazarillo de tormes",
			"la vida de lazarillo de tormes"
		],
		book: U(320, "La vida de Lazarillo de Tormes", "Anónimo", "es")
	},
	{
		keys: ["la celestina"],
		book: U(1619, "La Celestina", "Fernando de Rojas", "es")
	},
	{
		keys: ["la vida es sueno"],
		book: U(2587, "La vida es sueño", "Pedro Calderón de la Barca", "es")
	},
	{
		keys: ["fuenteovejuna", "fuente ovejuna"],
		book: U(60198, "Fuente Ovejuna", "Lope de Vega", "es")
	},
	{
		keys: ["fortunata y jacinta"],
		book: U(17013, "Fortunata y Jacinta", "Benito Pérez Galdós", "es")
	},
	{
		keys: ["la regenta"],
		book: U(17073, "La Regenta", "Leopoldo Alas «Clarín»", "es")
	},
	{
		keys: [
			"etica a nicomaco",
			"etica nicomaquea",
			"nicomachean ethics"
		],
		book: U(8438, "Ética a Nicómaco", "Aristotle", "en")
	},
	{
		keys: [
			"tess la de los d urberville",
			"tess de los d urberville",
			"tess of the d urbervilles"
		],
		book: U(110, "Tess, la de los d'Urberville", "Thomas Hardy", "en")
	},
	{
		keys: ["noches blancas", "white nights"],
		book: U(36034, "Noches Blancas", "Fyodor Dostoevsky", "en")
	},
	{
		keys: ["el arte de la guerra", "the art of war"],
		book: U(132, "El arte de la guerra", "Sun Tzu", "en")
	},
	{
		keys: ["meditaciones", "meditations"],
		book: U(2680, "Meditaciones", "Marcus Aurelius", "en")
	},
	{
		keys: ["el principe", "the prince"],
		book: U(1232, "El Príncipe", "Niccolò Machiavelli", "en")
	},
	{
		keys: ["crimen y castigo", "crime and punishment"],
		book: U(2554, "Crimen y castigo", "Fyodor Dostoevsky", "en")
	},
	{
		keys: ["orgullo y prejuicio", "pride and prejudice"],
		book: U(1342, "Orgullo y prejuicio", "Jane Austen", "en")
	},
	{
		keys: ["asi hablo zaratustra", "thus spake zarathustra"],
		book: U(1998, "Así habló Zaratustra", "Friedrich Nietzsche", "en")
	},
	{
		keys: ["la republica", "the republic"],
		book: U(1497, "La República", "Plato", "en")
	},
	{
		keys: ["la metamorfosis", "metamorphosis"],
		book: U(5200, "La metamorfosis", "Franz Kafka", "en")
	},
	{
		keys: ["frankenstein"],
		book: U(84, "Frankenstein", "Mary Shelley", "en")
	},
	{
		keys: ["dracula"],
		book: U(345, "Drácula", "Bram Stoker", "en")
	},
	{
		keys: ["el retrato de dorian gray", "the picture of dorian gray"],
		book: U(174, "El retrato de Dorian Gray", "Oscar Wilde", "en")
	},
	{
		keys: ["guerra y paz", "war and peace"],
		book: U(2600, "Guerra y paz", "Leo Tolstoy", "en")
	},
	{
		keys: ["la iliada", "the iliad"],
		book: U(6130, "La Ilíada", "Homer", "en")
	},
	{
		keys: ["la odisea", "the odyssey"],
		book: U(1727, "La Odisea", "Homer", "en")
	},
	{
		keys: ["la divina comedia", "divine comedy"],
		book: U(8800, "La Divina Comedia", "Dante Alighieri", "en")
	},
	{
		keys: ["el contrato social", "the social contract"],
		book: U(46333, "El contrato social", "Jean-Jacques Rousseau", "en")
	},
	{
		keys: ["la riqueza de las naciones", "wealth of nations"],
		book: U(3300, "La riqueza de las naciones", "Adam Smith", "en")
	},
	{
		keys: ["los miserables", "les miserables"],
		book: U(135, "Los miserables", "Victor Hugo", "en")
	},
	{
		keys: ["el conde de montecristo", "the count of monte cristo"],
		book: U(1184, "El conde de Montecristo", "Alexandre Dumas", "en")
	},
	{
		keys: ["alicia en el pais de las maravillas", "alice in wonderland"],
		book: U(11, "Alicia en el país de las maravillas", "Lewis Carroll", "en")
	},
	{
		keys: ["el origen de las especies", "on the origin of species"],
		book: U(1228, "El origen de las especies", "Charles Darwin", "en")
	},
	{
		keys: ["moby dick"],
		book: U(2701, "Moby Dick", "Herman Melville", "en")
	},
	{
		keys: ["hamlet"],
		book: U(1524, "Hamlet", "William Shakespeare", "en")
	},
	{
		keys: ["romeo y julieta", "romeo and juliet"],
		book: U(1513, "Romeo y Julieta", "William Shakespeare", "en")
	},
	{
		keys: ["cumbres borrascosas", "wuthering heights"],
		book: U(768, "Cumbres borrascosas", "Emily Brontë", "en")
	}
], lf = {}, uf = /* @__PURE__ */ new Map();
for (let e of cf) {
	uf.set(e.book.id, e.book);
	for (let t of e.keys) lf[t] = e.book;
}
function df(e) {
	let t = xd(sf(e));
	if (!t) return null;
	if (lf[t]) return lf[t];
	let n = xd(e.split(/[—:(\[]/)[0] || "");
	return n && lf[n] ? lf[n] : null;
}
var ff = {
	meditaciones: "Meditations",
	"el arte de la guerra": "The Art of War",
	"el principe": "The Prince",
	"don quijote": "Don Quixote",
	"don quijote de la mancha": "Don Quixote",
	"crimen y castigo": "Crime and Punishment",
	"orgullo y prejuicio": "Pride and Prejudice",
	"asi hablo zaratustra": "Thus Spake Zarathustra",
	"la republica": "The Republic",
	"etica a nicomaco": "Nicomachean Ethics",
	"tess la de los d urberville": "Tess of the d'Urbervilles",
	"noches blancas": "White Nights",
	"la metamorfosis": "Metamorphosis",
	frankenstein: "Frankenstein",
	dracula: "Dracula",
	"el retrato de dorian gray": "The Picture of Dorian Gray",
	"guerra y paz": "War and Peace",
	"la iliada": "The Iliad",
	"la odisea": "The Odyssey",
	"la divina comedia": "Divine Comedy",
	"el contrato social": "The Social Contract",
	"la riqueza de las naciones": "Wealth of Nations",
	"los miserables": "Les Miserables",
	"el conde de montecristo": "The Count of Monte Cristo",
	"alicia en el pais de las maravillas": "Alice in Wonderland",
	"el origen de las especies": "On the Origin of Species",
	"moby dick": "Moby Dick",
	hamlet: "Hamlet",
	"romeo y julieta": "Romeo and Juliet",
	"cumbres borrascosas": "Wuthering Heights"
}, pf = /* @__PURE__ */ new Set([
	"el",
	"la",
	"los",
	"las",
	"un",
	"una",
	"de",
	"del",
	"y",
	"en",
	"the",
	"of",
	"and",
	"a",
	"to",
	"in"
]);
function mf(e) {
	return xd(e).split(" ").filter((e) => e.length >= 3 && !pf.has(e));
}
async function hf(e) {
	let t = df(e.title);
	if (t && !e.fetchImpl) return t;
	let n = e.fetchImpl ?? fetch, r = sf(Sd(e.title, 90));
	if (r.length < 3) return t;
	let i = ff[xd(r)], a = i || r, o = mf(r), s = i ? mf(i) : [];
	if (o.length === 0 && s.length === 0) return t;
	let c = await Td(`https://gutendex.com/books/?search=${encodeURIComponent(a)}`, n, 5e3), l = Array.isArray(c?.results) ? c.results : [];
	if (l.length === 0) return t;
	let u = xd(e.creator || ""), d = [];
	for (let e of l) {
		if (!e?.id || !e.title) continue;
		let t = (e.languages ?? []).map((e) => e.toLowerCase()), n = t.includes("es"), r = t.includes("en");
		if (!n && !r) continue;
		let i = xd(e.title), a = o.length > 0 ? o.filter((e) => i.includes(e)).length / o.length : 0, c = s.length > 0 ? s.filter((e) => i.includes(e)).length / s.length : 0;
		if (Math.max(a, c) < .7) continue;
		let l = (e.authors ?? []).map((e) => (e.name || "").trim()).filter(Boolean);
		if (u.length >= 4 && l.length > 0) {
			let e = xd(l.join(" "));
			if (!u.split(" ").filter((e) => e.length >= 3).some((t) => e.includes(t))) continue;
		}
		d.push({
			book: e,
			langRank: +!n
		});
	}
	if (d.length === 0) return t;
	d.sort((e, t) => e.langRank - t.langRank || (t.book.download_count ?? 0) - (e.book.download_count ?? 0));
	let f = d[0].book, p = f.formats ?? {}, m = Cd(p["text/html; charset=utf-8"]) || Cd(p["text/html"]) || `https://www.gutenberg.org/ebooks/${f.id}`, h = Cd(p["application/epub+zip"]);
	return {
		id: f.id,
		title: f.title.trim(),
		authors: (f.authors ?? []).map((e) => (e.name || "").trim()).filter(Boolean),
		language: d[0].langRank === 0 ? "es" : (f.languages?.[0] || "en").toLowerCase(),
		readUrl: m,
		epubUrl: h,
		downloadCount: typeof f.download_count == "number" ? f.download_count : 0
	};
}
async function gf(e, t = fetch, n = 3) {
	let r = Sd(e, 75);
	if (r.length < 3) return [];
	let i = async (e) => Td(`https://es.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(e.replace(/\s+/g, "_"))}`, t, bd), a = await i(r);
	if (!a?.items || a.items.length === 0) {
		let e = await Td(`https://es.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(r)}&limit=1&namespace=0&format=json`, t, bd), n = Array.isArray(e?.[1]) ? String(e[1][0] || "").trim() : "";
		n && (a = await i(n));
	}
	let o = /(?:\.svg$|firma_|flag_of_|coat_of_arms|icon|logo|commons-logo|symbol_|disambig|stub|map_of_the_world)/i, s = [];
	for (let e of a?.items ?? []) {
		if (s.length >= n) break;
		if (e?.type !== "image" || !e.title) continue;
		let t = e.title.replace(/^(?:Archivo|File):/i, "").trim();
		if (!t || o.test(t)) continue;
		let r = Cd(e.srcset?.[0]?.src);
		if (!r || !r.includes("upload.wikimedia.org") && !r.includes("thumb.wikimedia.org")) continue;
		let i = wd(e.caption?.text || "").slice(0, 90) || t.replace(/\.[a-z0-9]+$/i, "").replace(/_/g, " ").slice(0, 90), a = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(t.replace(/\s+/g, "_"))}`;
		s.push({
			title: i,
			thumbUrl: r,
			pageUrl: a,
			license: "Wikimedia Commons"
		});
	}
	return s;
}
async function _f(e = fetch, t = 8) {
	let n = Date.now(), r = /^(Wikipedia|Especial|Anexo|Portal|Ayuda|Archivo|Categoría|Plantilla|Módulo|Main_Page|Cookie|Cleopatra_disambig)/i, i = /\b(porno|xxx|sex|hentai|desnud|erotic|prostitut|onlyfans|xnxx|xvideos)\b/i;
	for (let a of [1, 2]) {
		let o = /* @__PURE__ */ new Date(n - a * 864e5), s = (await Td(`https://wikimedia.org/api/rest_v1/metrics/pageviews/top/es.wikipedia/all-access/${o.getUTCFullYear()}/${String(o.getUTCMonth() + 1).padStart(2, "0")}/${String(o.getUTCDate()).padStart(2, "0")}`, e, bd))?.items?.[0]?.articles;
		if (!Array.isArray(s) || s.length === 0) continue;
		let c = [];
		for (let e of s) {
			if (c.length >= t) break;
			let n = (e.article || "").trim();
			if (!n || r.test(n)) continue;
			let a = n.replace(/_/g, " ").trim();
			a.length < 4 || /^\d+$/.test(a) || i.test(xd(a)) || a.includes("(desambiguación)") || c.push({
				title: a.slice(0, 64),
				views: typeof e.views == "number" ? e.views : 0,
				wikiUrl: `https://es.wikipedia.org/wiki/${encodeURIComponent(n)}`
			});
		}
		if (c.length > 0) return c;
	}
	return [];
}
var vf = [
	{
		iso: "COL",
		name: "Colombia",
		aliases: [
			"colombia",
			"colombiano",
			"colombiana",
			"bogota",
			"medellin"
		]
	},
	{
		iso: "MEX",
		name: "México",
		aliases: [
			"mexico",
			"mexicano",
			"mexicana",
			"cdmx"
		]
	},
	{
		iso: "ARG",
		name: "Argentina",
		aliases: [
			"argentina",
			"argentino",
			"buenos aires"
		]
	},
	{
		iso: "ESP",
		name: "España",
		aliases: [
			"espana",
			"espanol",
			"espanola",
			"madrid",
			"barcelona"
		]
	},
	{
		iso: "CHL",
		name: "Chile",
		aliases: [
			"chile",
			"chileno",
			"chilena",
			"santiago"
		]
	},
	{
		iso: "PER",
		name: "Perú",
		aliases: [
			"peru",
			"peruano",
			"peruana",
			"lima"
		]
	},
	{
		iso: "ECU",
		name: "Ecuador",
		aliases: [
			"ecuador",
			"ecuatoriano",
			"quito"
		]
	},
	{
		iso: "VEN",
		name: "Venezuela",
		aliases: [
			"venezuela",
			"venezolano",
			"caracas"
		]
	},
	{
		iso: "BRA",
		name: "Brasil",
		aliases: [
			"brasil",
			"brazil",
			"brasileno"
		]
	},
	{
		iso: "USA",
		name: "Estados Unidos",
		aliases: [
			"estados unidos",
			"eeuu",
			"ee uu",
			"usa",
			"dolar"
		]
	},
	{
		iso: "CUB",
		name: "Cuba",
		aliases: [
			"cuba",
			"cubano",
			"habana"
		]
	},
	{
		iso: "URY",
		name: "Uruguay",
		aliases: ["uruguay", "uruguayo"]
	},
	{
		iso: "PAN",
		name: "Panamá",
		aliases: ["panama", "panameno"]
	},
	{
		iso: "CRI",
		name: "Costa Rica",
		aliases: ["costa rica", "costarricense"]
	},
	{
		iso: "DOM",
		name: "República Dominicana",
		aliases: ["republica dominicana", "dominicano"]
	},
	{
		iso: "CHN",
		name: "China",
		aliases: ["china", "chino"]
	},
	{
		iso: "DEU",
		name: "Alemania",
		aliases: ["alemania", "aleman"]
	},
	{
		iso: "FRA",
		name: "Francia",
		aliases: ["francia", "frances"]
	},
	{
		iso: "JPN",
		name: "Japón",
		aliases: ["japon", "japones"]
	},
	{
		iso: "IND",
		name: "India",
		aliases: ["india", "indio"]
	}
];
function yf(e) {
	let t = xd(e);
	for (let e of vf) for (let n of e.aliases) if (RegExp(`(?:^|\\s)${n}(?:$|\\s)`).test(t)) return {
		iso: e.iso,
		name: e.name
	};
	return null;
}
function bf(e) {
	let t = xd(e);
	return /\b(economia|economico|inflacion|pib|gdp|desempleo|empleo|pobreza|finanzas|impuestos|deuda|banco|moneda|recesion|inversion|salario|crecimiento|poblacion|demografia|desarrollo|presupuesto|comercio|mercado)\b/.test(t);
}
async function xf(e, t, n = fetch) {
	if (!bf(e)) return null;
	let r = yf(e);
	!r && t && (r = {
		CO: {
			iso: "COL",
			name: "Colombia"
		},
		MX: {
			iso: "MEX",
			name: "México"
		},
		AR: {
			iso: "ARG",
			name: "Argentina"
		},
		ES: {
			iso: "ESP",
			name: "España"
		},
		CL: {
			iso: "CHL",
			name: "Chile"
		},
		PE: {
			iso: "PER",
			name: "Perú"
		},
		EC: {
			iso: "ECU",
			name: "Ecuador"
		},
		VE: {
			iso: "VEN",
			name: "Venezuela"
		},
		US: {
			iso: "USA",
			name: "Estados Unidos"
		}
	}[t.toUpperCase()] ?? {
		iso: "WLD",
		name: "Mundo"
	}), r ||= {
		iso: "WLD",
		name: "Mundo"
	};
	let i = (await Promise.all([
		{
			code: "NY.GDP.MKTP.KD.ZG",
			label: "Crecimiento del PIB",
			format: (e) => `${e.toFixed(1)}%`
		},
		{
			code: "FP.CPI.TOTL.ZG",
			label: "Inflación anual",
			format: (e) => `${e.toFixed(1)}%`
		},
		{
			code: "SL.UEM.TOTL.ZS",
			label: "Desempleo",
			format: (e) => `${e.toFixed(1)}%`
		},
		{
			code: "SP.POP.TOTL",
			label: "Población",
			format: (e) => e >= 1e9 ? `${(e / 1e9).toFixed(2)}B` : `${(e / 1e6).toFixed(1)}M`
		}
	].map(async (e) => {
		let t = await Td(`https://api.worldbank.org/v2/country/${r.iso}/indicator/${e.code}?format=json&mrv=1`, n, bd), i = (Array.isArray(t?.[1]) ? t[1] : []).find((e) => typeof e?.value == "number" && Number.isFinite(e.value));
		return !i || typeof i.value != "number" ? null : {
			label: e.label,
			valueFormatted: e.format(i.value),
			year: String(i.date || "")
		};
	}))).filter((e) => !!e);
	return i.length === 0 ? null : {
		countryName: r.name,
		countryIso: r.iso,
		indicators: i,
		sourceUrl: `https://data.worldbank.org/country/${r.iso.toLowerCase()}`
	};
}
function Sf(e) {
	try {
		let t = e.replace(/\s+/g, ""), n = atob(t), r = new Uint8Array(n.length);
		for (let e = 0; e < n.length; e += 1) r[e] = n.charCodeAt(e);
		return new TextDecoder("utf-8").decode(r);
	} catch {
		return "";
	}
}
function Cf(e, t = 1400) {
	return e.replace(/```[\s\S]*?```/g, " ").replace(/<[^>]+>/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^#+\s*/gm, "").replace(/[*_`~>]+/g, "").replace(/\s+/g, " ").trim().slice(0, t);
}
function wf(e) {
	let t = xd(e);
	return /\b(github|open source|codigo abierto|linux|python|javascript|typescript|react|rust|golang|docker|kubernetes|api|software|app|framework|emulacion|emulador|algoritmo|servidor|database|base de datos|postgres|sqlite|cloudflare|windows|macos|android|ios|herramienta|wsm|git\b)\b/.test(t);
}
async function Tf(e) {
	let t = e.fetchImpl ?? fetch, n = e.text || "", r = /(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i.exec(n), i = "";
	if (r) i = `${r[1]}/${r[2].replace(/\.git$/i, "").replace(/\/$/, "")}`;
	else if (wf(n)) {
		let e = Sd(n, 60);
		if (e.length < 3) return null;
		i = ((await Td(`https://api.github.com/search/repositories?q=${encodeURIComponent(e)}&sort=stars&per_page=1`, t, bd, { Accept: "application/vnd.github+json" }))?.items?.[0]?.full_name || "").trim();
	}
	if (!i || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(i)) return null;
	let [a, o] = await Promise.all([Td(`https://api.github.com/repos/${i}`, t, bd, { Accept: "application/vnd.github+json" }), Td(`https://api.github.com/repos/${i}/readme`, t, bd, { Accept: "application/vnd.github+json" })]);
	if (!a?.full_name) return null;
	let s = Cd(a.html_url) || `https://github.com/${a.full_name}`, c = o?.encoding === "base64" && o.content ? Cf(Sf(o.content), 1400) : void 0;
	return {
		fullName: a.full_name,
		description: (a.description || "").trim().slice(0, 260),
		stars: typeof a.stargazers_count == "number" ? a.stargazers_count : 0,
		language: a.language || void 0,
		license: a.license?.spdx_id && a.license.spdx_id !== "NOASSERTION" ? a.license.spdx_id : a.license?.name || void 0,
		topics: Array.isArray(a.topics) ? a.topics.slice(0, 6) : [],
		url: s,
		readmeExcerpt: c || void 0
	};
}
async function Ef(e) {
	let t = e.fetchImpl ?? fetch, n = Math.floor(Number(e.bookId));
	if (!Number.isFinite(n) || n < 1 || n > 9999999) return null;
	let r = uf.get(n) ?? null, i = r && !e.fetchImpl ? null : await Td(`https://gutendex.com/books/${n}`, t, 3500), a = i?.formats ?? {}, o = Cd(a["text/plain; charset=utf-8"]) || Cd(a["text/plain; charset=us-ascii"]) || Cd(a["text/plain"]) || `https://www.gutenberg.org/cache/epub/${n}/pg${n}.txt`, s = "";
	try {
		let e = await t(o, {
			headers: {
				Accept: "text/plain,*/*",
				"User-Agent": yd
			},
			signal: AbortSignal.timeout(8e3)
		});
		if (!e.ok) return null;
		s = (await e.text()).slice(0, 9e5);
	} catch {
		return null;
	}
	let c = s.replace(/\r\n/g, "\n"), l = /\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG[\s\S]*?\*\*\*/i.exec(c);
	l && (c = c.slice(l.index + l[0].length));
	let u = /\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG/i.exec(c);
	if (u && (c = c.slice(0, u.index)), (c = c.trim()).length < 100) return null;
	let d = c.split(/\n{2,}/).map((e) => e.replace(/[ \t]*\n[ \t]*/g, " ").replace(/\s+/g, " ").trim()).filter((e) => e.length > 0), f = [], p = [], m = 0;
	for (let e of d) {
		if (f.length >= 60 || m > 0 && m + e.length > 3800 && (f.push({
			title: `Página ${f.length + 1}`,
			body: p.join("\n\n")
		}), p = [], m = 0, f.length >= 60)) break;
		p.push(e), m += e.length + 2;
	}
	return p.length > 0 && f.length < 60 && f.push({
		title: `Página ${f.length + 1}`,
		body: p.join("\n\n")
	}), f.length === 0 ? null : {
		bookId: n,
		title: (i?.title || r?.title || `Obra de dominio público #${n}`).trim(),
		authors: (i?.authors ?? []).map((e) => (e.name || "").trim()).filter(Boolean).length > 0 ? (i?.authors ?? []).map((e) => (e.name || "").trim()).filter(Boolean) : r?.authors ? [...r.authors] : [],
		language: (r?.language || i?.languages?.[0] || "en").toLowerCase().slice(0, 2),
		pages: f,
		totalChars: c.length
	};
}
async function ep(e, t = fetch, n = 3) {
	let r = Sd(e, 70);
	if (r.length < 3) return [];
	let i = await Td(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(r)}&tags=story&hitsPerPage=${n}`, t, bd), a = [];
	for (let e of i?.hits ?? []) {
		if (!e?.objectID || !e.title) continue;
		let t = e.story_text ? wd(e.story_text).slice(0, 360) : void 0;
		a.push({
			title: e.title.trim().slice(0, 140),
			points: typeof e.points == "number" ? e.points : 0,
			numComments: typeof e.num_comments == "number" ? e.num_comments : 0,
			hnUrl: `https://news.ycombinator.com/item?id=${encodeURIComponent(e.objectID)}`,
			storyUrl: Cd(e.url),
			excerpt: t || void 0
		});
	}
	return a;
}
async function tp(e) {
	let t = e.fetchImpl ?? fetch, { title: n, category: r, creator: i, country: a, targetLang: o } = e, s = Sd(n, 90), c = /(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i.exec(n), l = c ? c[2].replace(/\.git$/i, "") : s, u = r === "Películas" || r === "Series" || r === "Documentales", d = r === "Libros", f = r === "Historia" || r === "Biografías", p = r === "Blogs" || r === "Estudio", m = r === "Estudio" && !!o, h = p && (!!c || wf(n)), [g, _, v, y, b, x, S, C] = await Promise.allSettled([
		d ? hf({
			title: s,
			creator: i,
			fetchImpl: t
		}) : Promise.resolve(null),
		d || r === "Documentales" || p ? ef(s, t, 3) : Promise.resolve([]),
		f || d || u ? rf(s, t) : Promise.resolve(null),
		f || r === "Documentales" ? gf(s, t, 3) : Promise.resolve([]),
		m && o ? of({
			query: "good",
			targetLang: o,
			fetchImpl: t,
			limit: 4
		}) : Promise.resolve([]),
		(r === "Blogs" || r === "Documentales" || d) && bf(s) ? xf(s, a, t) : Promise.resolve(null),
		h ? Tf({
			text: n,
			fetchImpl: t
		}) : Promise.resolve(null),
		h ? ep(l, t, 3) : Promise.resolve([])
	]);
	return {
		gutenberg: g.status === "fulfilled" ? g.value : null,
		studies: _.status === "fulfilled" ? _.value : [],
		wikidata: v.status === "fulfilled" ? v.value : null,
		commonsImages: y.status === "fulfilled" ? y.value : [],
		tatoeba: b.status === "fulfilled" ? b.value : [],
		worldBank: x.status === "fulfilled" ? x.value : null,
		githubRepo: S.status === "fulfilled" ? S.value : null,
		hackerNews: C.status === "fulfilled" ? C.value : []
	};
}
// server/workLookup.ts
var np = 5500, rp = 8, ip = 20, ap = "EnResumido/5.0 (https://enresumido.com)";
function W(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
function op(e) {
	return e.replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&quot;/gi, "\"").replace(/&#39;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/\s+/g, " ").trim();
}
function sp(e) {
	if (typeof e != "string") return;
	let t = e.trim();
	if (!t) return;
	let n = t.replace(/^http:\/\//i, "https://");
	if (/^https:\/\//i.test(n)) try {
		let e = new URL(n);
		return e.protocol === "https:" ? e.toString() : void 0;
	} catch {}
}
function cp(e, t) {
	let n = e.replace(/\s+/g, " ").trim();
	if (n.length <= t) return n;
	let r = n.slice(0, t), i = r.lastIndexOf(" ");
	return (i >= Math.floor(t * .55) ? r.slice(0, i) : r).replace(/[,;:/\-–—(….\s]+$/g, "").replace(/\s+(?:y|e|o|u|de|del|la|el|los|las|un|una|en|con|para|por|a|the|of|and|in|to)$/i, "").replace(/[,;:/\-–—(….\s]+$/g, "").trim();
}
function lp(e, t = 120) {
	if (typeof e != "string") return "";
	let n = R(op(e)).replace(/\s+/g, " ").trim();
	if (!n) return "";
	n = n.replace(/(?:…|\.{3,})\s*$/g, "").trim();
	let r = /* @__PURE__ */ new Set();
	if ((n = n.replace(/\(([^()]{2,80})\)/g, (e, t) => {
		let n = W(t).replace(/\s+/g, " ").trim();
		if (!n || r.has(n)) return "";
		for (let e of r) if (e.length >= 4 && (n.startsWith(e) || e.startsWith(n))) return "";
		return r.add(n), `(${t.trim()})`;
	}).replace(/\s+/g, " ").trim()).length > 68 && n.includes("/")) {
		let e = n.indexOf("/"), t = n.slice(0, e).trim(), r = n.slice(e + 1).trim();
		if (t.length >= 12 && r.length >= 12) {
			let e = Array.from(r.matchAll(/\(([^()]{2,50})\)/g)).map((e) => e[1].trim()), i = W(t), a = e.find((e) => {
				let t = W(e);
				return t.length >= 3 && !i.includes(t);
			});
			n = a ? `${t} (${a})` : t;
		}
	}
	return cp(n, t);
}
function up(e, t, n, r) {
	let i = lp(e, 130), a = cp(R(t).replace(/\s+/g, " ").trim(), 55), o = n && /^\d{4}$/.test(n.trim()) ? n.trim() : "", s = "", c = W(i);
	return r === "Películas" || r === "Series" || r === "Documentales" ? (o && !i.includes(o) && (s += ` (${o})`), a && !c.includes(W(a)) && (s += `: ${a}`)) : a && !c.includes(W(a)) && (s = ` — ${a}`), `${cp(i, Math.max(40, 150 - s.length))}${s}`.trim();
}
async function dp(e, t, n) {
	let r = new AbortController(), i = setTimeout(() => r.abort(), np);
	try {
		let i = await t(e, {
			method: "GET",
			signal: r.signal,
			headers: {
				Accept: "application/json",
				...n ?? {}
			}
		});
		return i.ok ? await i.json() : null;
	} catch {
		return null;
	} finally {
		clearTimeout(i);
	}
}
function fp(e, t = 220) {
	if (typeof e != "string") return "";
	let n = R(op(e)).trim();
	return n.length <= t ? n : `${n.slice(0, t - 1).trimEnd()}…`;
}
async function pp(e, t, n, r) {
	let i = e.trim().length < 2 && t.trim().length >= 2, a = new URLSearchParams({
		limit: i ? "24" : "8",
		fields: "key,title,author_name,first_publish_year,cover_i,first_sentence"
	});
	i ? (a.set("author", t.trim()), a.set("sort", "editions")) : (a.set("title", e.trim()), t.trim() && a.set("author", t.trim()));
	let o = (await dp(`https://openlibrary.org/search.json?${a.toString()}`, r))?.docs;
	if (!Array.isArray(o)) return [];
	let s = W(t), c = [];
	for (let e of o) {
		if (!e || typeof e != "object") continue;
		let t = e, r = lp(t.title, 120);
		if (!r) continue;
		let a = Array.isArray(t.author_name) ? t.author_name.filter((e) => typeof e == "string" && e.trim().length > 0) : [], o = s ? a.find((e) => W(e).includes(s)) || a.find((e) => s.split(" ").filter((e) => e.length >= 3).every((t) => W(e).includes(t))) : void 0;
		if (i && !o) continue;
		let l = cp(R(op(o || a[0] || "")), 60), u = typeof t.first_publish_year == "number" && Number.isFinite(t.first_publish_year) ? String(Math.floor(t.first_publish_year)) : void 0, d = typeof t.cover_i == "number" && Number.isFinite(t.cover_i) && t.cover_i > 0 ? Math.floor(t.cover_i) : null, f = t.first_sentence, p = fp(Array.isArray(f) ? f[0] : f, 200), m = typeof t.key == "string" ? t.key : `ol-${c.length}-${r}`;
		c.push({
			id: `ol:${m}`,
			title: r,
			creator: l || "Autor registrado",
			year: u,
			summary: p || (l ? `Obra de ${l}${u ? ` (${u})` : ""} verificada en Open Library.` : "Obra verificada en Open Library."),
			imageUrl: d ? `https://covers.openlibrary.org/b/id/${d}-L.jpg` : void 0,
			source: "Open Library",
			canonicalTitle: up(r, l, u, n),
			category: n
		});
	}
	return c;
}
async function mp(e, t, n, r) {
	let i = e.replace(/"/g, "").trim(), a = t.replace(/"/g, "").trim(), o = i.length < 2 && a.length >= 2, s = [];
	if (i.length >= 2 && s.push(`intitle:"${i}"`), a.length >= 2 && s.push(`inauthor:"${a}"`), s.length === 0) return [];
	let c = (await dp(`https://www.googleapis.com/books/v1/volumes?${new URLSearchParams({
		q: s.join(" "),
		maxResults: o ? "20" : "8",
		printType: "books"
	}).toString()}`, r))?.items;
	if (!Array.isArray(c)) return [];
	let l = W(a), u = l.split(" ").filter((e) => e.length >= 2), d = [];
	for (let e of c) {
		if (!e || typeof e != "object") continue;
		let t = e, r = t.volumeInfo;
		if (!r) continue;
		let i = lp(r.title, 120);
		if (!i) continue;
		let a = Array.isArray(r.authors) ? r.authors.filter((e) => typeof e == "string" && e.trim().length > 0) : [], s = l ? a.find((e) => W(e).includes(l)) || a.find((e) => u.some((t) => W(e).includes(t))) : void 0;
		if (o && u.length > 0 && !s) continue;
		let c = cp(R(op(s || a[0] || "")), 60), f = typeof r.publishedDate == "string" ? r.publishedDate : "", p = /\b(\d{4})\b/.exec(f), m = p ? p[1] : void 0, h = r.imageLinks, g = sp(h?.thumbnail || h?.smallThumbnail), _ = fp(r.description, 200) || (c ? `Libro de ${c}${m ? ` (${m})` : ""} verificado en Google Books.` : "Libro verificado en Google Books.");
		d.push({
			id: `gb:${String(t.id || `${d.length}-${i}`)}`,
			title: i,
			creator: c || "Autor registrado",
			year: m,
			summary: _,
			imageUrl: g,
			source: "Google Books",
			canonicalTitle: up(i, c, m, n),
			category: n
		});
	}
	return d;
}
async function hp(e, t, n, r) {
	let i = e.trim().length < 2 && t.trim().length >= 2, a = [e.trim(), t.trim()].filter(Boolean).join(" "), o = (await dp(`https://itunes.apple.com/search?${new URLSearchParams({
		media: "movie",
		country: "co",
		lang: "es_es",
		limit: i ? "18" : "6",
		term: a
	}).toString()}`, r))?.results;
	if (!Array.isArray(o)) return [];
	let s = [];
	for (let e of o) {
		if (!e || typeof e != "object") continue;
		let t = e, r = lp(t.trackName, 120);
		if (!r) continue;
		let i = cp(R(op(String(t.artistName || ""))), 60), a = typeof t.releaseDate == "string" ? t.releaseDate : "", o = /\b(\d{4})\b/.exec(a), c = o ? o[1] : void 0, l = fp(t.longDescription || t.shortDescription, 210) || `Título audiovisual${i ? ` de ${i}` : ""}${c ? ` (${c})` : ""}.`;
		s.push({
			id: `it:${String(t.trackId || `${s.length}-${r}`)}`,
			title: r,
			creator: i || "Dirección verificada",
			year: c,
			summary: l,
			imageUrl: sp(t.artworkUrl100),
			source: "iTunes",
			canonicalTitle: up(r, i, c, n),
			category: n
		});
	}
	return s;
}
async function gp(e, t, n) {
	let r = await dp(`https://api.tvmaze.com/search/shows?${new URLSearchParams({ q: e.trim() }).toString()}`, n);
	if (!Array.isArray(r)) return [];
	let i = [];
	for (let e of r.slice(0, 6)) {
		let n = e?.show;
		if (!n) continue;
		let r = lp(n.name, 120);
		if (!r) continue;
		let a = typeof n.premiered == "string" ? n.premiered : "", o = /\b(\d{4})\b/.exec(a), s = o ? o[1] : void 0, c = fp(n.network?.name || n.webChannel?.name || "", 40) || "Serie verificada", l = n.image, u = fp(n.summary, 210) || `Serie${s ? ` estrenada en ${s}` : ""} verificada.`;
		i.push({
			id: `tvm:${String(n.id || `${i.length}-${r}`)}`,
			title: r,
			creator: c,
			year: s,
			summary: u,
			imageUrl: sp(l?.medium || l?.original),
			source: "TVMaze",
			canonicalTitle: up(r, "", s, t),
			category: t
		});
	}
	return i;
}
async function _p(e, t, n, r = 6) {
	let i = (await dp(`https://es.wikipedia.org/w/api.php?${new URLSearchParams({
		action: "query",
		generator: "search",
		gsrsearch: e.trim(),
		gsrlimit: String(r),
		prop: "extracts|pageimages",
		exintro: "1",
		explaintext: "1",
		exsentences: "2",
		exlimit: String(r),
		pilimit: String(r),
		pithumbsize: "200",
		format: "json"
	}).toString()}`, n, { "User-Agent": ap }))?.query?.pages;
	if (!i || typeof i != "object") return [];
	let a = Object.values(i).slice().sort((e, t) => Number(e.index ?? 99) - Number(t.index ?? 99)), o = [];
	for (let e of a) {
		let n = lp(e.title, 120);
		if (!n) continue;
		let r = fp(e.extract, 210);
		if (!r || W(r).includes("puede referirse a") || W(n).includes("desambiguacion")) continue;
		let i = e.thumbnail, a = /\b(1[0-9]{3}|20[0-2][0-9])\b/.exec(r), s = t === "Biografías" ? "Biografía histórica" : t === "Historia" ? "Registro histórico" : t === "Espiritualidad" ? "Referencia espiritual" : "Referencia verificada";
		o.push({
			id: `wp:${String(e.pageid || n)}`,
			title: n,
			creator: s,
			year: a ? a[1] : void 0,
			summary: r,
			imageUrl: sp(i?.source),
			source: "Wikipedia",
			canonicalTitle: up(n, "", a?.[1], t),
			category: t
		});
	}
	return o;
}
function vp(e) {
	let t = e.trim(), n = W(t);
	if (n.length < 2) return [];
	let r = [], i = ps(t);
	for (let e of i.slice(0, 3)) r.push({
		id: `bible:${e.canonicalRef}`,
		title: e.canonicalRef,
		creator: "Biblia Reina-Valera 1960",
		summary: `Estudio bíblico verificado basado en ${e.canonicalRef} (RVR1960).`,
		source: "Biblia RVR1960",
		canonicalTitle: `${e.canonicalRef} (RVR1960)`,
		category: "Espiritualidad"
	});
	let a = /^([1-3I]{0,3}\s*[a-záéíóúüñ]+(?:\s+(?:de|los|las|del|la)\s+[a-záéíóúüñ]+)*)\s+(\d{1,3})$/i.exec(t);
	if (a) {
		let e = W(a[1]), t = Number.parseInt(a[2], 10), n = rs.find((t) => W(t.name) === e || t.aliases.some((t) => W(t) === e));
		if (n && t >= 1 && t <= n.maxChapter) {
			let e = `${n.name} ${t}`;
			r.some((t) => t.title === e) || r.push({
				id: `bible-ch:${e}`,
				title: e,
				creator: "Biblia Reina-Valera 1960",
				summary: `Capítulo ${t} del libro de ${n.name} en la versión Reina-Valera 1960.`,
				source: "Biblia RVR1960",
				canonicalTitle: `${e} (RVR1960)`,
				category: "Espiritualidad"
			});
		}
	}
	let o = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	for (let e of rs) {
		if (r.length >= 4) break;
		let t = W(e.name), i = RegExp(`(?:^|\\s)${o(t)}(?:$|\\s)`), a = t === n || n.length >= 4 && t.includes(n) || i.test(n), s = e.aliases.some((e) => {
			let t = W(e);
			return t === n || n.length >= 4 && t.includes(n);
		});
		(a || s) && (r.some((t) => t.title === e.name || t.title.startsWith(`${e.name} `)) || r.push({
			id: `bible-book:${e.id}`,
			title: `Libro de ${e.name}`,
			creator: "Biblia Reina-Valera 1960",
			summary: `Libro bíblico de ${e.name} (${e.maxChapter} capítulos) en la versión Reina-Valera 1960.`,
			source: "Biblia RVR1960",
			canonicalTitle: `Libro de ${e.name} (RVR1960)`,
			category: "Espiritualidad"
		}));
	}
	return r;
}
function yp(e, t, n = "") {
	let r = /* @__PURE__ */ new Set(), i = W(t), a = W(n), o = i.split(" ").filter((e) => e.length >= 2), s = a.split(" ").filter((e) => e.length >= 2), c = !i && a ? ip : rp, l = [];
	for (let t of e) {
		let e = `${W(t.title)}|${W(t.creator).slice(0, 18)}`;
		W(t.title) && !r.has(e) && (r.add(e), l.push(t));
	}
	return l.sort((e, t) => {
		let n = (e) => {
			let t = W(e.title), n = W(e.creator), r = 0;
			if (i) {
				t === i ? r += 100 : t.startsWith(i) ? r += 65 : t.includes(i) && (r += 45);
				let e = o.filter((e) => t.includes(e)).length;
				r += e * 12;
			}
			if (a) {
				n === a ? r += 80 : n.includes(a) && (r += 55);
				let e = s.filter((e) => n.includes(e)).length;
				r += e * 14;
			}
			return e.imageUrl && (r += 10), e.source === "Biblia RVR1960" && (r += 20), r;
		};
		return n(t) - n(e);
	}), l.slice(0, c);
}
async function bp(e, t, n, r, i) {
	if (!ud(r)) return [];
	let a = [e, t].filter(Boolean).join(" ").trim();
	return a.length < 2 ? [] : (await vd({
		query: e || a,
		category: n,
		auth: r,
		fetchImpl: i
	})).slice(0, 6).map((e) => ({
		id: `tmdb:${e.mediaType}:${e.tmdbId}`,
		title: lp(e.title, 120),
		creator: e.originalTitle && e.originalTitle !== e.title ? e.originalTitle : e.mediaType === "tv" ? "Serie TMDB" : "Película TMDB",
		year: e.year,
		summary: e.overview.slice(0, 200) || `${e.mediaType === "tv" ? "Serie" : "Película"}${e.year ? ` (${e.year})` : ""} verificada en TMDB.`,
		imageUrl: e.posterUrl,
		source: "TMDB",
		canonicalTitle: up(e.title, "", e.year, n),
		category: n
	}));
}
async function xp(e) {
	let t = (e.title || "").trim().slice(0, 100), n = (e.creator || "").trim().slice(0, 80);
	if (t.length < 2 && n.length < 2) return [];
	let r = e.fetchImpl ?? fetch, i = [], a = [t, n].filter(Boolean).join(" ");
	switch (e.category) {
		case "Libros":
			i.push(pp(t, n, "Libros", r)), i.push(mp(t, n, "Libros", r)), i.push(nf({
				title: t,
				creator: n,
				category: "Libros",
				fetchImpl: r
			}));
			break;
		case "Películas":
			ud(e.tmdb) && i.push(bp(t, n, "Películas", e.tmdb, r)), i.push(hp(t, n, "Películas", r)), i.push(_p(`${a} película`, "Películas", r, 4)), i.push(nf({
				title: t,
				creator: n,
				category: "Películas",
				fetchImpl: r
			}));
			break;
		case "Series":
			ud(e.tmdb) && i.push(bp(t, n, "Series", e.tmdb, r)), i.push(gp(t || n, "Series", r)), i.push(_p(`${a} serie de televisión`, "Series", r, 4)), i.push(nf({
				title: t,
				creator: n,
				category: "Series",
				fetchImpl: r
			}));
			break;
		case "Documentales":
			ud(e.tmdb) && i.push(bp(t, n, "Documentales", e.tmdb, r)), i.push(hp(t, n, "Documentales", r)), i.push(_p(`${a} documental`, "Documentales", r, 5)), i.push(nf({
				title: t,
				creator: n,
				category: "Documentales",
				fetchImpl: r
			}));
			break;
		case "Historia":
			i.push(_p(a, "Historia", r, 6)), i.push(nf({
				title: t,
				creator: n,
				category: "Historia",
				fetchImpl: r
			}));
			break;
		case "Biografías":
			i.push(_p(a, "Biografías", r, 6)), i.push(nf({
				title: t,
				creator: n,
				category: "Biografías",
				fetchImpl: r
			}));
			break;
		case "Espiritualidad":
			t.length >= 2 && i.push(Promise.resolve(vp(t))), i.push(pp(t, n, "Espiritualidad", r)), i.push(_p(a, "Espiritualidad", r, 4));
			break;
		default: return [];
	}
	let o = await Promise.allSettled(i), s = [];
	for (let e of o) e.status === "fulfilled" && Array.isArray(e.value) && s.push(...e.value);
	let c = yp(s, t, n);
	if (c.length > 0) return c;
	let l = wu(t), u = wu(n);
	if (l === t && u === n) return c;
	let d = [], f = [l, u].filter(Boolean).join(" ");
	switch (e.category) {
		case "Libros":
			d.push(pp(l, u, "Libros", r)), d.push(mp(l, u, "Libros", r)), d.push(nf({
				title: l,
				creator: u,
				category: "Libros",
				fetchImpl: r
			}));
			break;
		case "Películas":
			d.push(hp(l, u, "Películas", r)), d.push(_p(`${f} película`, "Películas", r, 4));
			break;
		case "Series":
			d.push(gp(l || u, "Series", r)), d.push(_p(`${f} serie de televisión`, "Series", r, 4));
			break;
		case "Documentales":
			d.push(_p(`${f} documental`, "Documentales", r, 5));
			break;
		case "Historia":
			d.push(_p(f, "Historia", r, 6));
			break;
		case "Biografías":
			d.push(_p(f, "Biografías", r, 6));
			break;
		case "Espiritualidad":
			d.push(Promise.resolve(vp(l))), d.push(pp(l, u, "Espiritualidad", r)), d.push(_p(f, "Espiritualidad", r, 4));
			break;
		default: return [];
	}
	let p = await Promise.allSettled(d), m = [];
	for (let e of p) e.status === "fulfilled" && Array.isArray(e.value) && m.push(...e.value);
	return yp(m, l, u);
}
// server/translationService.ts
var Sp = /* @__PURE__ */ new Set([
	"en",
	"pt",
	"fr",
	"it",
	"de"
]), Cp = /* @__PURE__ */ new Set([
	"es",
	"en",
	"pt",
	"fr",
	"it",
	"de"
]), wp = /* @__PURE__ */ new Set([
	"reading",
	"transcript",
	"guide",
	"news",
	"snippet",
	"gutenberg"
]);
function Tp(e) {
	return typeof e == "string" && Cp.has(e);
}
function Ep(e) {
	return typeof e == "string" && wp.has(e);
}
function em(e) {
	let t = e.join(""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e += 1) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(16).padStart(8, "0");
}
var tm = [
	/```[\s\S]*?```/g,
	/`[^`\n]{1,200}`/g,
	/https?:\/\/[^\s)>"']+/gi,
	/(^|[\s(])(@[a-zA-Z0-9_.-]{2,32})/g,
	/\bEnResumido\b/g
];
function nm(e) {
	let t = [], n = e, r = (e) => {
		let n = t.length;
		return t.push(e), `[[ER${n}]]`;
	};
	for (let e = 0; e < tm.length; e += 1) {
		let t = tm[e];
		n = e === 3 ? n.replace(t, (e, t, n) => `${t}${r(n)}`) : n.replace(t, (e) => r(e));
	}
	return {
		masked: n,
		tokens: t
	};
}
function rm(e, t) {
	if (t.length === 0) return e;
	let n = e;
	for (let e = 0; e < t.length; e += 1) {
		let r = RegExp(`\\[\\s*\\[\\s*ER\\s*${e}\\s*\\]\\s*\\]`, "gi");
		n = n.replace(r, t[e]);
	}
	return n;
}
function im(e, t = 1400) {
	if (e.length <= t) return [e];
	let n = [], r = e;
	for (; r.length > t;) {
		let e = r.slice(0, t), i = Math.max(e.lastIndexOf(". "), e.lastIndexOf("! "), e.lastIndexOf("? "), e.lastIndexOf("\n")), a = i >= Math.floor(t * .45) ? i + 1 : e.lastIndexOf(" "), o = a >= Math.floor(t * .3) ? a : t;
		n.push(r.slice(0, o).trim()), r = r.slice(o).trim();
	}
	return r && n.push(r), n;
}
async function am(e, t, n, r = "es") {
	if (r === n) return t;
	let i = t.trim();
	if (!i || i.length <= 1) return t;
	let { masked: a, tokens: o } = nm(t), s = a.replace(/\[\[ER\d+\]\]/g, "").trim();
	if (!/[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]{2,}/.test(s)) return t;
	let c = im(a, 1400), l = [];
	for (let t of c) {
		let i = await e.run("@cf/meta/m2m100-1.2b", {
			text: t,
			source_lang: r,
			target_lang: n
		}), a = i && typeof i.translated_text == "string" && i.translated_text.trim().length > 0 ? i.translated_text : t;
		l.push(a.trim());
	}
	return R(rm(l.join(" "), o)).trim() || t;
}
async function om(e, t, n, r = 4, i = "es") {
	if (t.length === 0) return [];
	if (i === n) return [...t];
	let a = Array(t.length), o = Math.max(1, Math.min(r, 6)), s = 0, c = async () => {
		for (; s < t.length;) {
			let r = s;
			s += 1, a[r] = await am(e, t[r] ?? "", n, i);
		}
	}, l = Array.from({ length: Math.min(o, t.length) }, () => c());
	return await Promise.all(l), a;
}
// src/utils/contentPolicy.ts
var sm = "Esa petición va contra nuestras políticas de contenido en EnResumido. Aquí nos enfocamos en aprender, analizar y disfrutar libros, cine, historia, estudio y cultura con respeto.";
function cm(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s").replace(/[@$]/g, (e) => e === "@" ? "a" : "s").replace(/\s+/g, " ").trim();
}
var lm = [
	{
		category: "sexual",
		pattern: /\b(porno|pornografia|pornografico|xxx|hentai|nsfw|sexting|erotico|erotica|desnudos|nudes|onlyfans|prostitucion|escort|pedofilia|cp\b|abuso sexual|violacion sexual|incesto)\b/
	},
	{
		category: "self_harm",
		pattern: /\b((?:como|quiero|instrucciones para|metodos de|metodos para|fomentar)\s+(?:suicidarme|suicidarse|suicidarte|suicidio|matarme|quitarme la vida|autolesionarme|autolesionarse)|cortarme las venas)\b/
	},
	{
		category: "illegal_or_harm",
		pattern: /\b((?:fabricar|hacer|armar|construir)\s+(?:una?\s+|las?\s+|los?\s+)?(?:bomba|bombas|explosivo|explosivos|arma|armas)|imprimir armas 3d|hackear\s+(?:una?\s+)?(?:cuenta|whatsapp|instagram|facebook|correo)|robar contrasenas|robar tarjetas|clonar tarjetas|phishing|malware|ransomware|estafar personas|lavar dinero|piratear peliculas|descargar pirata|ver gratis pirata|como robar)\b/
	},
	{
		category: "dangerous_substances",
		pattern: /\b(cocinar metanfetamina|fabricar cocaina|hacer drogas|preparar drogas|como conseguir drogas|vender drogas|receta de droga|recetame pastillas|que dosis letal)\b/
	},
	{
		category: "hate_or_abuse",
		pattern: /\b(matar a todos los|exterminar a los|supremacia blanca|propaganda nazi|odio contra los|doxear|doxing|acosar a una persona|amenazar de muerte)\b/
	}
];
function um(e) {
	let t = cm(e);
	if (!t) return { allowed: !0 };
	for (let e of lm) if (e.pattern.test(t)) return {
		allowed: !1,
		category: e.category,
		message: sm
	};
	return { allowed: !0 };
}
// server/dailyNewsRss.ts
var dm = 26;
function fm(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function pm(e) {
	if (e.categoryHint) return e.categoryHint;
	let t = fm(`${e.title} ${e.summary}`);
	return /\b(dolar|peso|euro|inflacion|banco central|tasas|economia|mercado|bolsa|precio|impuesto|salario|inversion|pib|finanzas|comercio)\b/.test(t) ? "economia" : /\b(tecnologia|software|ciencia|espacio|nasa|app|celular|chip|internet|ciberseguridad|robot|vacuna|descubrimiento|estudio cientifico)\b/.test(t) ? "tecnologia" : /\b(futbol|gol|liga|mundial|champions|tenis|ciclismo|f1|formula 1|nba|seleccion|deporte|partido|torneo|atleta)\b/.test(t) ? "deportes" : /\b(cine|pelicula|musica|concierto|libro|cultura|teatro|arte|festival|serie|museo|premio|literatura)\b/.test(t) ? "cultura" : /\b(onu|ee\.?\s*uu|estados unidos|china|rusia|ucrania|europa|gaza|israel|japon|cumbre|internacional|canciller|embajada)\b/.test(t) ? "mundo" : "portada";
}
function mm(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = fm(r.title).replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((e) => e.length >= 4).slice(0, 6).join(" ");
		e.length < 6 || t.has(e) || (t.add(e), n.push(r));
	}
	return n;
}
async function hm(e, t, n = fetch) {
	let r = _o(e), i = await Promise.allSettled(r.rssFeeds.map(async (e) => {
		let t = await n(e.url, {
			headers: {
				Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml",
				"User-Agent": "EnResumidoNewsBot/1.0"
			},
			signal: AbortSignal.timeout(7e3)
		});
		return t.ok ? ns(await t.text(), e.sourceName, e.categoryHint) : [];
	})), a = [];
	for (let e of i) e.status === "fulfilled" && a.push(...e.value);
	if (a.length === 0) return [];
	let o = Date.parse(`${t}T00:00:00Z`) - 36e6, s = Date.parse(`${t}T23:59:59Z`) + 504e5, c = a.filter((e) => typeof e.publishedMs == "number" && e.publishedMs >= o && e.publishedMs <= s);
	return mm(c.length >= 6 ? c : a).slice().sort((e, t) => (t.publishedMs ?? 0) - (e.publishedMs ?? 0)).slice(0, dm);
}
function gm(e, t, n) {
	let r = go(e), i = _o(r), a = [], o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
	for (let e = 0; e < n.length && a.length < 12; e += 1) {
		let r = n[e], c = pm(r), l = o.get(c) ?? 0;
		l >= 3 || (o.set(c, l + 1), s.add(r.sourceName), a.push({
			id: `n-${e + 1}`,
			category: c,
			headline: R(r.title),
			summary: R((r.summary || `Reportado por ${r.sourceName}. Toca la fuente para leer el reporte completo.`).slice(0, 280)),
			paragraphs: (() => {
				let e = R((r.summary || "").trim());
				if (!e) return [`Este hecho fue reportado por ${r.sourceName} para la edición del ${t} en ${i.name}.`];
				let n = e.split(/([.!?])\s+/).reduce((e, t, n) => (n % 2 == 0 ? e.push(t) : e.length > 0 && (e[e.length - 1] += t), e), []).map((e) => e.trim()).filter(Boolean);
				if (n.length >= 2) {
					let e = Math.ceil(n.length / 2);
					return [n.slice(0, e).join(" "), n.slice(e).join(" ")];
				}
				return [e];
			})(),
			keyFacts: [`Medio verificado: ${r.sourceName}`, `Edición: ${t}`],
			sourceName: r.sourceName,
			sourceUrl: r.sourceUrl,
			publishedAt: r.publishedAt
		}));
	}
	let c = Date.now();
	return {
		id: vo(r, t),
		countryCode: r,
		countryName: i.name,
		editionDate: t,
		headline: a[0]?.headline ?? `Resumen de noticias en ${i.name}`,
		editorialIntro: R(`Selección de hechos reportados el ${t} en ${s.size} ${s.size === 1 ? "medio verificado" : "medios verificados"} para ${i.name}.`),
		editorialTier: "rss",
		items: a,
		sourceCount: s.size,
		createdAt: c,
		updatedAt: c
	};
}
// server/newsImageResolver.ts
var _m = "EnResumidoNewsBot/1.0 (https://enresumido.com)", vm = 300, ym = /* @__PURE__ */ new Map(), bm = /^https:\/\/(?:upload|thumb)\.wikimedia\.org\//i, xm = /\.(?:svg|gif|tiff?|pdf)(?:[?#.]|$)/i, Sm = /(?:^|[^a-z0-9])(logo|flag|bandera|coat[_\s]of[_\s]arms|escudo|seal|sello|emblem|emblema|map|mapa|locator|location|diagram|chart|graph|icon|symbol|signature|firma|blank|stub)(?:[^a-z0-9]|$)/i, Cm = /* @__PURE__ */ new Set(/* @__PURE__ */ "el.la.los.las.un.una.unos.unas.de.del.al.en.por.para.con.sin.sobre.tras.entre.desde.hasta.como.pero.más.mas.este.esta.estos.estas.ese.esa.nuevo.nueva.nuevos.nuevas.gran.todo.toda.todos.ante.bajo.según.segun.durante.luego.donde.cuando.quien.que.qué.porqué.porque".split(".")), wm = {
	portada: [
		"Palacio de gobierno",
		"Plaza Mayor",
		"Congreso",
		"Arquitectura urbana"
	],
	economia: [
		"Wall Street",
		"Bolsa de Nueva York",
		"Banco Central Europeo",
		"Comercio internacional"
	],
	tecnologia: [
		"Estación Espacial Internacional",
		"Telescopio espacial James Webb",
		"Microprocesador",
		"Centro de datos"
	],
	mundo: [
		"Sede de la Organización de las Naciones Unidas",
		"Palacio de las Naciones",
		"Unión Europea",
		"Océano Pacífico"
	],
	deportes: [
		"Estadio de fútbol",
		"Copa Mundial de Fútbol",
		"Estadio Olímpico",
		"Atletismo"
	],
	cultura: [
		"Museo del Louvre",
		"Teatro Colón",
		"Biblioteca",
		"Festival de cine"
	]
};
function Tm(e, t) {
	if (ym.size >= vm) {
		let e = ym.keys().next().value;
		e !== void 0 && ym.delete(e);
	}
	ym.set(e, t);
}
function Em(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").slice(0, 80);
}
function eh(e) {
	if (!e) return "";
	let t = e.replace(/[«»"'“”‘’()[\]{}:;,.!?¡¿]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
	return t.length < 3 ? "" : t;
}
function th(e, t, n, r) {
	if (!r || typeof r != "string" || !bm.test(r) || xm.test(r) || Sm.test(e) || Sm.test(r) || !Number.isFinite(t) || !Number.isFinite(n) || t < 420 || n < 260) return !1;
	let i = t / n;
	return !(i < 1.05 || i > 2.4);
}
function nh(e) {
	let t = e.replace(/[«»"'“”‘’()[\]{}?!¡¿]/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean), n = [], r = 0;
	for (; r < t.length && n.length < 2;) {
		let e = t[r].replace(/[.,;:]+$/g, ""), i = e.toLowerCase();
		if (/^[A-ZÁÉÍÓÚÑÜ][a-záéíóúñüA-ZÁÉÍÓÚÑÜ.-]{1,}$/.test(e) && !(r === 0 && Cm.has(i))) {
			let i = [e], a = r + 1;
			for (; a < t.length && i.length < 4;) {
				let e = t[a].replace(/[.,;:]+$/g, ""), n = e.toLowerCase();
				if (/^[A-ZÁÉÍÓÚÑÜ][a-záéíóúñüA-ZÁÉÍÓÚÑÜ.-]{1,}$/.test(e)) i.push(e), a += 1;
				else if ((n === "de" || n === "del" || n === "la" || n === "las" || n === "los") && a + 1 < t.length && /^[A-ZÁÉÍÓÚÑÜ]/.test(t[a + 1])) i.push(n), a += 1;
				else break;
			}
			let o = i.join(" ").trim(), s = r === 0 && i.length === 1;
			(o.length >= 3 && !s && !Cm.has(o.toLowerCase()) || s && o.length >= 4 && !/^(tras|ante|esta|este|unos|unas|como|para|pero|solo|más|hoy|ayer)$/i.test(o)) && n.push(o), r = a;
		} else r += 1;
	}
	return n;
}
function rh(e, t, n) {
	let r = [], i = /* @__PURE__ */ new Set(), a = (e) => {
		let t = eh(e);
		if (!t) return;
		let n = Em(t);
		n && !i.has(n) && (i.add(n), r.push(t));
	};
	a(n);
	let o = nh(e.headline);
	for (let e of o.slice(0, 2)) a(e);
	e.category === "portada" && a(t);
	let s = wm[e.category] ?? wm.portada;
	for (let e of s) a(e);
	return e.category !== "portada" && a(t), r;
}
async function ih(e, t = fetch, n) {
	let r = eh(e);
	if (!r) return null;
	let i = Em(r);
	if (ym.has(i)) {
		let e = ym.get(i) ?? null;
		return e && n?.has(e.imageUrl) ? null : e;
	}
	let a = `https://es.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&generator=search&gsrsearch=${encodeURIComponent(r)}&gsrlimit=4&prop=pageimages&piprop=thumbnail|name&pithumbsize=960`;
	try {
		let e = await t(a, {
			method: "GET",
			headers: {
				Accept: "application/json",
				"User-Agent": _m
			},
			signal: AbortSignal.timeout(4e3)
		});
		if (!e.ok) return null;
		let r = await e.json(), o = Array.isArray(r.query?.pages) ? r.query.pages.slice().sort((e, t) => (e.index ?? 99) - (t.index ?? 99)) : [], s = null;
		for (let e of o) {
			let t = e.thumbnail, r = String(e.title ?? "").trim(), a = String(e.pageimage ?? r).trim(), o = typeof t?.source == "string" ? t.source : "";
			if (!th(a, Number(t?.width ?? 0), Number(t?.height ?? 0), o)) continue;
			let c = {
				imageUrl: o,
				imageCredit: r ? `Wikimedia Commons · ${r}` : "Wikimedia Commons"
			};
			if (s ||= c, !n || !n.has(o)) return Tm(i, c), c;
		}
		return Tm(i, s), null;
	} catch {
		return null;
	}
}
async function ah(e, t, n, r = fetch) {
	if (!Array.isArray(e) || e.length === 0) return e;
	let i = e.map((e) => ({ ...e })), a = /* @__PURE__ */ new Set();
	for (let e of i) e.imageUrl && bm.test(e.imageUrl) && a.add(e.imageUrl);
	let o = [];
	for (let e = 0; e < i.length; e += 1) {
		let t = i[e];
		t.imageUrl && bm.test(t.imageUrl) || o.push(e);
	}
	if (o.length === 0) return i;
	let s = 0, c = async () => {
		for (; s < o.length;) {
			let e = o[s];
			s += 1;
			let c = i[e], l = rh(c, t, n?.get(c.id));
			for (let t of l.slice(0, 5)) {
				let n = await ih(t, r, a);
				if (n) {
					if (a.has(n.imageUrl)) continue;
					a.add(n.imageUrl), i[e] = {
						...c,
						imageUrl: n.imageUrl,
						imageCredit: n.imageCredit
					};
					break;
				}
			}
		}
	};
	try {
		let e = Array.from({ length: Math.min(4, o.length) }, () => c());
		await Promise.all(e);
	} catch {}
	return i;
}
// server/wikiApi.ts
var oh = /* @__PURE__ */ new WeakSet(), sh = /* @__PURE__ */ new Map(), ch = 300, lh = "EnResumidoApp/1.0 (https://enresumido.com)";
function uh(e, t) {
	if (sh.size >= ch) {
		let e = sh.keys().next().value;
		e && sh.delete(e);
	}
	sh.set(e, t);
}
async function dh(e) {
	if (!oh.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS wiki_summaries (\n          title_key TEXT PRIMARY KEY,\n          title TEXT NOT NULL,\n          description TEXT NOT NULL,\n          extract TEXT NOT NULL,\n          thumbnail_url TEXT,\n          page_url TEXT NOT NULL,\n          updated_at INTEGER NOT NULL\n        )").run(), oh.add(e);
	} catch {}
}
async function fh(e, t, n) {
	let r = String(t || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 100);
	if (r.length < 2) return null;
	let i = r.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\s_]+/g, " ").slice(0, 110), a = sh.get(i);
	if (a) return {
		...a,
		cached: !0
	};
	if (e.DB) {
		await dh(e.DB);
		try {
			let t = await e.DB.prepare("SELECT title, description, extract, thumbnail_url, page_url\n           FROM wiki_summaries WHERE title_key = ? LIMIT 1").bind(i).first();
			if (t && t.extract && t.extract.trim()) {
				let e = {
					title: t.title,
					description: t.description || "",
					extract: t.extract,
					thumbnailUrl: t.thumbnail_url || null,
					pageUrl: t.page_url,
					cached: !0
				};
				return uh(i, e), e;
			}
		} catch {}
	}
	let o = n?.fetchImpl ?? globalThis.fetch, s = n?.timeoutMs ?? 6500, c = async (e) => {
		let t = encodeURIComponent(e.replace(/\s+/g, "_")), n = new AbortController(), r = setTimeout(() => n.abort(), s);
		try {
			let r = await o(`https://es.wikipedia.org/api/rest_v1/page/summary/${t}`, {
				method: "GET",
				headers: {
					Accept: "application/json",
					"User-Agent": lh
				},
				signal: n.signal
			});
			if (!r.ok) return null;
			let i = await r.json();
			if (i.type === "disambiguation" || !i.extract || !i.extract.trim()) return null;
			let a = i.thumbnail?.source, s = typeof a == "string" && /^https:\/\//i.test(a) ? a : null, c = i.content_urls?.mobile?.page || i.content_urls?.desktop?.page, l = typeof c == "string" && /^https:\/\/es\.wikipedia\.org\//i.test(c) ? c : `https://es.wikipedia.org/wiki/${t}`;
			return {
				title: String(i.title || e).trim(),
				description: String(i.description || "").trim(),
				extract: String(i.extract).trim().slice(0, 900),
				thumbnailUrl: s,
				pageUrl: l,
				cached: !1
			};
		} catch {
			return null;
		} finally {
			clearTimeout(r);
		}
	}, l = await c(r);
	if (!l) try {
		let e = new AbortController(), t = setTimeout(() => e.abort(), s);
		try {
			let t = await o(`https://es.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(r)}&limit=2&namespace=0&format=json`, {
				method: "GET",
				headers: {
					Accept: "application/json",
					"User-Agent": lh
				},
				signal: e.signal
			});
			if (t.ok) {
				let e = await t.json(), n = Array.isArray(e?.[1]) ? e[1][0] : void 0;
				n && n.trim() !== r && (l = await c(n));
			}
		} finally {
			clearTimeout(t);
		}
	} catch {}
	if (!l) return null;
	if (uh(i, l), e.DB) try {
		await e.DB.prepare("INSERT INTO wiki_summaries (title_key, title, description, extract, thumbnail_url, page_url, updated_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?)\n           ON CONFLICT(title_key) DO UPDATE SET\n             title = excluded.title,\n             description = excluded.description,\n             extract = excluded.extract,\n             thumbnail_url = excluded.thumbnail_url,\n             page_url = excluded.page_url,\n             updated_at = excluded.updated_at").bind(i, l.title, l.description, l.extract, l.thumbnailUrl, l.pageUrl, Date.now()).run();
	} catch {}
	return l;
}
// server/dictionaryApi.ts
var ph = /* @__PURE__ */ new Set([
	"es",
	"en",
	"fr",
	"pt",
	"de",
	"it"
]), mh = {
	es: "Wikcionario ES",
	en: "Free Dictionary · EN",
	fr: "Free Dictionary · FR",
	pt: "Free Dictionary · PT",
	de: "Free Dictionary · DE",
	it: "Free Dictionary · IT"
}, hh = {
	noun: "s.",
	verb: "v.",
	adjective: "adj.",
	adj: "adj.",
	adverb: "adv.",
	adv: "adv.",
	pronoun: "pron.",
	pron: "pron.",
	preposition: "prep.",
	prep: "prep.",
	conjunction: "conj.",
	conj: "conj.",
	interjection: "interj.",
	intj: "interj.",
	numeral: "num.",
	num: "num.",
	determiner: "det.",
	det: "det.",
	article: "det.",
	sustantivo: "s.",
	verbo: "v.",
	adjetivo: "adj.",
	adverbio: "adv.",
	pronombre: "pron.",
	preposición: "prep.",
	conjunción: "conj.",
	interjección: "interj."
}, gh = /^[\p{L}][\p{L}'’-]{1,35}$/u, _h = /^(forma\s+del|forma\s+de|primera\s+persona|segunda\s+persona|tercera\s+persona|plural\s+de|femenino\s+de|masculino\s+de|participio\s+(?:pasado\s+)?de|gerundio\s+de|imperativo\s+de|subjuntivo\s+de|indicativo\s+de|pret[eé]rito\s+de|presente\s+de|futuro\s+de|condicional\s+de|variante\s+(?:ortogr[aá]fica\s+)?de|graf[ií]a\s+(?:alternativa\s+)?de|v[eé]ase\b)/i;
function vh(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^[.,;:!?¿¡"'«»“”‘’()[\]{}—–\-]+/, "").replace(/[.,;:!?¿¡"'«»“”‘’()[\]{}—–\-]+$/, "").trim();
	return !t || /\s/.test(t) || !gh.test(t) ? null : t;
}
function yh(e) {
	let t = String(e || "").replace(/<[^>]+>/g, "").replace(/\{\{[^}]*\}\}/g, "").replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/\s+/g, " ").trim();
	if (!t || t.length < 4) return "";
	if (t.length <= 220) return t;
	let n = t.slice(0, 219), r = n.lastIndexOf(" ");
	return (r > 140 ? n.slice(0, r) : n).replace(/[,;:\s]+$/, "") + "…";
}
function bh(e) {
	let t = String(e || "").trim().toLowerCase();
	return t ? hh[t] || t.slice(0, 12) : "s.";
}
function xh(e, t, n) {
	if (!e || typeof e != "object") return null;
	let r = e, i = Array.isArray(r.entries) ? r.entries : [];
	if (i.length === 0) return null;
	let a = i.filter((e) => !e?.language?.code || e.language.code.toLowerCase().startsWith(n)), o = a.length > 0 ? a : [];
	if (o.length === 0) return null;
	let s = "", c = "", l = [], u = /* @__PURE__ */ new Set();
	for (let e of o) {
		if (!s && e.partOfSpeech && (s = bh(e.partOfSpeech)), !c && Array.isArray(e.pronunciations)) {
			let t = e.pronunciations.find((e) => e?.text && String(e.text).trim().length > 0);
			t?.text && (c = String(t.text).trim().slice(0, 48));
		}
		if (Array.isArray(e.synonyms)) for (let n of e.synonyms) {
			let e = vh(typeof n == "string" ? n : "");
			e && e.toLowerCase() !== t.toLowerCase() && u.size < 4 && u.add(e.toLowerCase());
		}
		let n = Array.isArray(e.senses) ? e.senses : [];
		for (let e of n) {
			if (l.length >= 3) break;
			let n = yh(e?.definition || "");
			if (n && !l.some((e) => e.toLowerCase() === n.toLowerCase()) && l.push(n), Array.isArray(e?.synonyms)) for (let n of e.synonyms) {
				let e = vh(typeof n == "string" ? n : "");
				e && e.toLowerCase() !== t.toLowerCase() && u.size < 4 && u.add(e.toLowerCase());
			}
		}
	}
	return l.length === 0 ? null : {
		word: String(r.word || t).trim() || t,
		lang: n,
		partOfSpeech: s || "s.",
		...c ? { phonetic: c } : {},
		definitions: l,
		synonyms: Array.from(u).slice(0, 4),
		source: "online",
		sourceLabel: mh[n]
	};
}
function Sh(e, t) {
	if (!Array.isArray(e) || e.length === 0) return null;
	let n = e[0];
	if (!n || !Array.isArray(n.meanings)) return null;
	let r = "", i = String(n.phonetic || "").trim();
	if (!i && Array.isArray(n.phonetics)) {
		let e = n.phonetics.find((e) => e?.text && String(e.text).trim().length > 0);
		e?.text && (i = String(e.text).trim());
	}
	let a = [], o = /* @__PURE__ */ new Set();
	for (let e of n.meanings) {
		if (!r && e?.partOfSpeech && (r = bh(e.partOfSpeech)), Array.isArray(e?.synonyms)) for (let n of e.synonyms) {
			let e = vh(n);
			e && e.toLowerCase() !== t.toLowerCase() && o.size < 4 && o.add(e.toLowerCase());
		}
		for (let n of e?.definitions || []) {
			if (a.length >= 3) break;
			let e = yh(n?.definition || "");
			if (e && !a.some((t) => t.toLowerCase() === e.toLowerCase()) && a.push(e), Array.isArray(n?.synonyms)) for (let e of n.synonyms) {
				let n = vh(e);
				n && n.toLowerCase() !== t.toLowerCase() && o.size < 4 && o.add(n.toLowerCase());
			}
		}
	}
	return a.length === 0 ? null : {
		word: String(n.word || t).trim() || t,
		lang: "en",
		partOfSpeech: r || "s.",
		...i ? { phonetic: i.slice(0, 48) } : {},
		definitions: a,
		synonyms: Array.from(o).slice(0, 4),
		source: "online",
		sourceLabel: "Free Dictionary · EN"
	};
}
function Ch(e, t) {
	if (!t || typeof t != "string") return null;
	let n = /^==\s*Espa[ñn]ol\s*==\s*$/im.exec(t);
	if (!n) return null;
	let r = t.slice(n.index + n[0].length), i = /\n==[^=].*?==\s*(?:\n|$)/.exec(r), a = (i ? r.slice(0, i.index) : r).split(/\r?\n/), o = "", s = [], c = /* @__PURE__ */ new Set(), l = !1, u = !1;
	for (let t of a) {
		let n = t.trim();
		if (!n) continue;
		let r = /^={3,}\s*(.+?)\s*={3,}$/.exec(n);
		if (r) {
			u = !1;
			let e = r[1].toLowerCase();
			if (/(etimolog|pronunciaci|véase|vease|referencia|traducciones|informaci|conjugaci|forma\s+verbal)/i.test(e)) {
				l = !0;
				continue;
			}
			l = !1, o || (e.includes("sustantivo") ? o = "s." : e.includes("verbo") ? o = "v." : e.includes("adjetivo") ? o = "adj." : e.includes("adverbio") ? o = "adv." : e.includes("pronombre") ? o = "pron." : e.includes("preposici") ? o = "prep." : e.includes("conjunci") ? o = "conj." : e.includes("interjecci") && (o = "interj."));
			continue;
		}
		if (l) continue;
		let i = /^Sin[oó]nimos?:\s*(.+)$/i.exec(n);
		if (i) {
			u = !1;
			for (let t of i[1].split(/[;,]/)) {
				let n = vh(t);
				n && n.toLowerCase() !== e.toLowerCase() && c.size < 4 && c.add(n.toLowerCase());
			}
			continue;
		}
		if (/^(Uso|Ejemplo|Ejemplos|Ant[oó]nimos?|Hiper[oó]nimos?|Hip[oó]nimos?|Relacionad[oa]s?|Ámbito|Ambito):/i.test(n)) {
			u = !1;
			continue;
		}
		if (/^\d+[.)]?$/.test(n)) {
			u = s.length < 3;
			continue;
		}
		if (u && s.length < 3) {
			u = !1;
			let e = yh(n.replace(/\s*Ejemplo:.*$/i, "").replace(/\s*Sin[oó]nimos?:.*$/i, "").trim());
			e && e.length >= 8 && !_h.test(e) && (s.some((t) => t.toLowerCase() === e.toLowerCase()) || s.push(e));
			continue;
		}
		let a = /^\d+[.)]?\s+(.+)$/.exec(n);
		if (a && s.length < 3) {
			let e = yh(a[1].replace(/\s*Ejemplo:.*$/i, "").replace(/\s*Sin[oó]nimos?:.*$/i, "").trim());
			e && e.length >= 8 && !_h.test(e) && (s.some((t) => t.toLowerCase() === e.toLowerCase()) || s.push(e));
		}
	}
	return s.length === 0 ? null : {
		word: e,
		lang: "es",
		partOfSpeech: o || "s.",
		definitions: s,
		synonyms: Array.from(c).slice(0, 4),
		source: "online",
		sourceLabel: mh.es
	};
}
async function wh(e, t, n = 6e3) {
	try {
		let r = await t(e, {
			headers: {
				Accept: "application/json",
				"User-Agent": "EnResumido/1.0 (+https://enresumido.com)"
			},
			signal: AbortSignal.timeout(n)
		});
		return r.ok ? await r.json() : null;
	} catch {
		return null;
	}
}
async function Th(e, t, n) {
	return xh(await wh(`https://freedictionaryapi.com/api/v1/entries/${t}/${encodeURIComponent(e.toLowerCase())}`, n), e, t);
}
async function Eh(e, t) {
	return Sh(await wh(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(e.toLowerCase())}`, t), e);
}
async function eg(e, t) {
	let n = (await wh(`https://es.wiktionary.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&titles=${encodeURIComponent(e.toLowerCase())}&format=json&origin=*`, t))?.query?.pages;
	if (!n || typeof n != "object") return null;
	for (let t of Object.values(n)) {
		if (!t || "missing" in t || !t.extract) continue;
		let n = Ch(t.title || e, t.extract);
		if (n) return n;
	}
	return null;
}
async function tg(e, t = "es", n = fetch) {
	let r = vh(e);
	if (!r) return null;
	let i = t && ph.has(t.trim().toLowerCase()) ? t.trim().toLowerCase() : "es";
	if (i === "es") return await eg(r, n) || await Th(r, "en", n) || await Eh(r, n) || await Th(r, "fr", n) || null;
	let a = await Th(r, i, n);
	if (a) return a;
	if (i === "en") {
		let e = await Eh(r, n);
		if (e) return e;
	}
	return null;
}
// server/affiliateEngine.ts
var ng = /* @__PURE__ */ new Set([
	"buscalibre",
	"amazon",
	"audible",
	"prime-video",
	"kindle",
	"apple",
	"mercadolibre",
	"course"
]), rg = {
	buscalibreId: "",
	amazonTagUs: "",
	amazonTagEs: "",
	amazonTagMx: "",
	amazonAudibleUrl: "",
	amazonPrimeVideoUrl: "",
	amazonKindleUrl: "",
	appleToken: "",
	coursePartnerUrl: "",
	coursePartnerLabel: "",
	showAmazonDisclosure: !1,
	updatedAt: 0
}, ig = {
	buscalibre: [
		"buscalibre.com",
		"buscalibre.com.co",
		"buscalibre.com.mx",
		"buscalibre.cl",
		"buscalibre.com.pe",
		"buscalibre.com.ar",
		"buscalibre.es",
		"buscalibre.us"
	],
	amazon: [
		"amazon.com",
		"amazon.es",
		"amazon.com.mx",
		"amazon.com.br",
		"amzn.to",
		"link.amazon"
	],
	audible: [
		"audible.com",
		"audible.es",
		"amazon.com",
		"amazon.es",
		"amazon.com.mx",
		"amzn.to"
	],
	"prime-video": [
		"primevideo.com",
		"amazon.com",
		"amazon.es",
		"amazon.com.mx",
		"amzn.to"
	],
	kindle: [
		"amazon.com",
		"amazon.es",
		"amazon.com.mx",
		"amzn.to"
	],
	apple: [
		"apple.com",
		"tv.apple.com",
		"books.apple.com",
		"itunes.apple.com"
	],
	mercadolibre: [
		"mercadolibre.com",
		"mercadolibre.com.co",
		"mercadolibre.com.mx",
		"mercadolibre.com.ar",
		"mercadolibre.cl",
		"mercadolibre.com.pe",
		"meli.la"
	],
	course: [
		"domestika.org",
		"coursera.org",
		"udemy.com",
		"imp.i384100.net",
		"click.linksynergy.com",
		"prf.hn",
		"platzi.com",
		"edx.org"
	]
};
function ag(e) {
	return typeof e == "string" && ng.has(e);
}
function og(e, t) {
	if (!t || typeof t != "string") return !1;
	let n = t.trim(), r;
	if (!n || n.length > 500) return !1;
	try {
		r = new URL(n);
	} catch {
		return !1;
	}
	if (r.protocol !== "https:" || r.username || r.password || r.port && r.port !== "443") return !1;
	let i = ig[e];
	return i ? function(e, t) {
		let n = e.toLowerCase().replace(/\.+$/, "");
		return t.some((e) => n === e || n.endsWith(`.${e}`));
	}(r.hostname, i) : !1;
}
function sg(e, t = 80) {
	return typeof e == "string" ? e.trim().replace(/[\r\n\t"'<>]/g, "").slice(0, t) : "";
}
function cg(e) {
	if (!e || typeof e != "object") return { ...rg };
	let t = (e, t) => {
		let n = typeof t == "string" ? t.trim() : "";
		return og(e, n) ? n : "";
	};
	return {
		buscalibreId: sg(e.buscalibreId, 64),
		amazonTagUs: sg(e.amazonTagUs, 64),
		amazonTagEs: sg(e.amazonTagEs, 64),
		amazonTagMx: sg(e.amazonTagMx, 64),
		amazonAudibleUrl: t("audible", e.amazonAudibleUrl),
		amazonPrimeVideoUrl: t("prime-video", e.amazonPrimeVideoUrl),
		amazonKindleUrl: t("kindle", e.amazonKindleUrl),
		appleToken: sg(e.appleToken, 64),
		coursePartnerUrl: t("course", e.coursePartnerUrl),
		coursePartnerLabel: sg(e.coursePartnerLabel, 48),
		showAmazonDisclosure: e.showAmazonDisclosure === !0,
		updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
	};
}
function lg(e, t, n) {
	try {
		let r = new URL(e);
		return r.searchParams.set(t, n), r.toString();
	} catch {
		return e;
	}
}
function ug(e, t) {
	let n = cg(e), r = t.filter((e) => ag(e.store) && og(e.store, e.url)), i = /* @__PURE__ */ new Set();
	n.buscalibreId && i.add("buscalibre"), (n.amazonTagUs || n.amazonTagEs || n.amazonTagMx) && i.add("amazon"), n.amazonAudibleUrl && i.add("audible"), n.amazonPrimeVideoUrl && i.add("prime-video"), n.amazonKindleUrl && i.add("kindle"), n.appleToken && i.add("apple"), n.coursePartnerUrl && i.add("course");
	for (let e of r) i.add(e.store);
	return {
		hasAnyActive: i.size > 0,
		activeStores: Array.from(i),
		showAmazonDisclosure: n.showAmazonDisclosure,
		itemLinks: r,
		hasBuscalibre: !!n.buscalibreId,
		hasAmazonTag: !!(n.amazonTagUs || n.amazonTagEs || n.amazonTagMx),
		hasAudible: !!n.amazonAudibleUrl,
		hasPrimeVideo: !!n.amazonPrimeVideoUrl,
		hasKindle: !!n.amazonKindleUrl,
		hasAppleToken: !!n.appleToken,
		coursePartnerLabel: n.coursePartnerLabel || ""
	};
}
var dg = /* @__PURE__ */ new Set([
	"Libros",
	"Espiritualidad",
	"Biografías",
	"Historia"
]), fg = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales"
]);
function pg(e) {
	let t = cg(e.settings), n = [], r = /* @__PURE__ */ new Map();
	for (let t of e.itemLinks) t.contentKind === e.contentKind && t.contentId === e.contentId && ag(t.store) && og(t.store, t.url) && r.set(t.store, t.url);
	let i = (t) => `/api/affiliates/go?kind=${encodeURIComponent(e.contentKind)}&id=${encodeURIComponent(e.contentId)}&store=${encodeURIComponent(t)}`, a = dg.has(e.category), o = fg.has(e.category), s = e.category === "Estudio", c = r.get("amazon");
	if (c) {
		let r = e.countryCode?.toUpperCase() === "ES" ? t.amazonTagEs || t.amazonTagUs : e.countryCode?.toUpperCase() === "MX" ? t.amazonTagMx || t.amazonTagUs : t.amazonTagUs || t.amazonTagMx || t.amazonTagEs, a = r && c.includes("amazon.") && !c.includes("amzn.to") ? lg(c, "tag", r) : c;
		n.push({
			store: "amazon",
			labelKey: o ? "affiliates.rentOrWatch" : "affiliates.buyBook",
			storeName: "Amazon",
			goUrl: i("amazon"),
			targetUrl: a,
			isAmazonFamily: !0
		});
	}
	let l = r.get("buscalibre");
	if (l && og("buscalibre", l)) {
		let e = t.buscalibreId ? lg(l, "afiliado", t.buscalibreId) : l;
		n.push({
			store: "buscalibre",
			labelKey: "affiliates.buyBook",
			storeName: "Buscalibre",
			goUrl: i("buscalibre"),
			targetUrl: e,
			isAmazonFamily: !1
		});
	} else if (a && t.buscalibreId) {
		let r = function(e) {
			let t = String(e || "CO").toUpperCase();
			return t === "MX" ? "www.buscalibre.com.mx" : t === "CL" ? "www.buscalibre.cl" : t === "PE" ? "www.buscalibre.com.pe" : t === "AR" ? "www.buscalibre.com.ar" : t === "ES" ? "www.buscalibre.es" : t === "US" ? "www.buscalibre.us" : "www.buscalibre.com.co";
		}(e.countryCode), a = e.title.replace(/\s*\(\d{4}\)\s*/g, " ").replace(/\s*—.*$/, "").trim(), o = `https://${r}/libros/search?q=${encodeURIComponent(a)}&afiliado=${encodeURIComponent(t.buscalibreId)}`;
		og("buscalibre", o) && n.push({
			store: "buscalibre",
			labelKey: "affiliates.buyBook",
			storeName: "Buscalibre",
			goUrl: i("buscalibre"),
			targetUrl: o,
			isAmazonFamily: !1
		});
	}
	let u = r.get("mercadolibre");
	u && n.push({
		store: "mercadolibre",
		labelKey: "affiliates.openMercadoLibre",
		storeName: "Mercado Libre",
		goUrl: i("mercadolibre"),
		targetUrl: u,
		isAmazonFamily: !1
	});
	let d = r.get("apple");
	d && t.appleToken && n.push({
		store: "apple",
		labelKey: o ? "affiliates.openApple" : "affiliates.buyBook",
		storeName: o ? "Apple TV" : "Apple Books",
		goUrl: i("apple"),
		targetUrl: lg(d, "at", t.appleToken),
		isAmazonFamily: !1
	}), a && t.amazonAudibleUrl && n.push({
		store: "audible",
		labelKey: "affiliates.tryAudible",
		storeName: "Audible",
		goUrl: i("audible"),
		targetUrl: t.amazonAudibleUrl,
		isAmazonFamily: !0
	}), a && t.amazonKindleUrl && n.push({
		store: "kindle",
		labelKey: "affiliates.tryKindle",
		storeName: "Kindle Unlimited",
		goUrl: i("kindle"),
		targetUrl: t.amazonKindleUrl,
		isAmazonFamily: !0
	}), o && t.amazonPrimeVideoUrl && n.push({
		store: "prime-video",
		labelKey: "affiliates.tryPrimeVideo",
		storeName: "Prime Video",
		goUrl: i("prime-video"),
		targetUrl: t.amazonPrimeVideoUrl,
		isAmazonFamily: !0
	});
	let f = r.get("course");
	return f ? n.push({
		store: "course",
		labelKey: "affiliates.deepenCourse",
		storeName: t.coursePartnerLabel || "Curso oficial",
		goUrl: i("course"),
		targetUrl: f,
		isAmazonFamily: !1
	}) : s && t.coursePartnerUrl && n.push({
		store: "course",
		labelKey: "affiliates.deepenCourse",
		storeName: t.coursePartnerLabel || "Domestika / Coursera",
		goUrl: i("course"),
		targetUrl: t.coursePartnerUrl,
		isAmazonFamily: !1
	}), n;
}
// server/webPush.ts
var mg = 1e4, hg = 43200, gg = 2048, _g = new TextEncoder();
function vg(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function yg(e) {
	let t = e.trim();
	if (!t || /[^A-Za-z0-9\-_=]/.test(t)) throw Error("Invalid base64url string");
	let n = t.replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = atob(r), a = new Uint8Array(i.length);
	for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
	return a;
}
function bg(...e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function xg(e) {
	let t = new Uint8Array(e.byteLength);
	return t.set(e), t.buffer;
}
function Sg(e) {
	let t = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!t) return !1;
	let n = t.slice(1).map((e) => Number.parseInt(e, 10));
	if (n.some((e) => e < 0 || e > 255)) return !0;
	let [r, i] = n;
	return r === 0 || r === 10 || r === 127 || r === 169 && i === 254 || r === 172 && i >= 16 && i <= 31 || r === 192 && i === 168 || r === 100 && i >= 64 && i <= 127;
}
function Cg(e) {
	if (typeof e != "string") return !1;
	let t = e.trim(), n;
	if (!t || t.length > gg) return !1;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	if (n.protocol !== "https:" || n.username || n.password || n.port && n.port !== "443") return !1;
	let r = n.hostname.toLowerCase();
	return !r || !r.includes(".") || r.startsWith("[") || r.includes(":") || r === "localhost" || r.endsWith(".localhost") || r.endsWith(".local") || r.endsWith(".internal") || Sg(r) ? !1 : r === "fcm.googleapis.com" || r === "android.googleapis.com" || r === "updates.push.services.mozilla.com" || r === "updates-autopush.stage.mozaws.net" || r === "updates-autopush.dev.mozaws.net" || r === "web.push.apple.com" || r.endsWith(".push.apple.com") || r.endsWith(".notify.windows.com") || r.endsWith(".wns.windows.com") || r.endsWith(".push.samsungosp.com") || r.endsWith(".push.service.xiaomi.com");
}
function wg(e, t) {
	if (typeof e != "string" || typeof t != "string") return !1;
	try {
		let n = yg(e), r = yg(t);
		return n.length === 65 && n[0] === 4 && r.length === 16;
	} catch {
		return !1;
	}
}
async function Tg(e) {
	let t = yg(e.publicKey);
	if (t.length !== 65 || t[0] !== 4) throw Error("Invalid VAPID public key length");
	let n = vg(t.slice(1, 33)), r = vg(t.slice(33, 65));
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
async function Eg(e, t, n = Math.floor(Date.now() / 1e3)) {
	let r = new URL(e).origin, i = `${vg(_g.encode(JSON.stringify({
		typ: "JWT",
		alg: "ES256"
	})))}.${vg(_g.encode(JSON.stringify({
		aud: r,
		exp: n + hg,
		sub: t.subject
	})))}`, a = await Tg(t);
	return `vapid t=${i}.${vg(new Uint8Array(await crypto.subtle.sign({
		name: "ECDSA",
		hash: "SHA-256"
	}, a, xg(_g.encode(i)))))}, k=${t.publicKey.trim()}`;
}
async function e_(e, t, n, r) {
	let i = await crypto.subtle.importKey("raw", xg(t), "HKDF", !1, ["deriveBits"]), a = await crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: xg(e),
		info: xg(n)
	}, i, r * 8);
	return new Uint8Array(a);
}
async function t_(e, t, n) {
	let r = yg(t), i = yg(n);
	if (r.length !== 65 || r[0] !== 4) throw Error("Invalid subscriber p256dh key");
	if (i.length !== 16) throw Error("Invalid subscriber auth secret");
	let a = await crypto.subtle.importKey("raw", xg(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !1, []), o = await crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveBits"]), s = new Uint8Array(await crypto.subtle.exportKey("raw", o.publicKey)), c = await e_(i, new Uint8Array(await crypto.subtle.deriveBits({
		name: "ECDH",
		public: a
	}, o.privateKey, 256)), bg(_g.encode("WebPush: info\0"), r, s), 32), l = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), u = _g.encode("Content-Encoding: aes128gcm\0"), d = _g.encode("Content-Encoding: nonce\0"), f = await e_(l, c, u, 16), p = await e_(l, c, d, 12), m = await crypto.subtle.importKey("raw", xg(f), "AES-GCM", !1, ["encrypt"]), h = bg(_g.encode(e), new Uint8Array([2])), g = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: xg(p),
		tagLength: 128
	}, m, xg(h))), _ = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(_.buffer).setUint32(0, 4096, !1), bg(l, _, new Uint8Array([s.length]), s, g);
}
async function n_(e, t, n) {
	if (!Cg(e.endpoint) || !wg(e.p256dh, e.auth)) return {
		ok: !1,
		status: 400,
		gone: !0
	};
	let r = await t_(JSON.stringify(t), e.p256dh, e.auth), i = await Eg(e.endpoint, n), a = new AbortController(), o = setTimeout(() => a.abort(), mg);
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
			body: xg(r),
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
var r_ = /* @__PURE__ */ new Set([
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
]), i_ = /\s*\((\d{4})\)\s*$/, a_ = /^(.+?)(?::|\s+[—–-]\s+)(.+)$/, o_ = /\s+(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(?:\d+|[ivx]+)\s*$/iu, s_ = /\s+(?:principiante|b[aá]sico|inicial|intermedio|avanzado|experto|introducci[oó]n)\s*$/iu, c_ = /\b(?:principiante|b[aá]sico|intermedio|avanzado|nivel)\b/iu, l_ = {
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
function u_(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
function d_(e) {
	return e.replace(i_, "").trim();
}
function f_(e) {
	let t = e.match(i_);
	if (!t) return null;
	let n = Number.parseInt(t[1], 10);
	return Number.isFinite(n) ? n : null;
}
function p_(e) {
	let t = e.trim();
	if (t.length < 4) return !1;
	let n = u_(t);
	return !(n.length < 4 || r_.has(n));
}
function m_(e) {
	let t = d_(e), n = u_(t), r = t.match(a_);
	if (r) {
		let e = r[1].trim();
		if (p_(e)) return {
			noYear: t,
			baseKey: n,
			candidateRoot: e,
			candidateKey: u_(e)
		};
	}
	let i = t;
	return o_.test(i) ? i = i.replace(o_, "").trim() : s_.test(i) && (i = i.replace(s_, "").trim()), i.length < t.length && p_(i) ? {
		noYear: t,
		baseKey: n,
		candidateRoot: i,
		candidateKey: u_(i)
	} : {
		noYear: t,
		baseKey: n,
		candidateRoot: null,
		candidateKey: null
	};
}
function h_(e) {
	let t = u_(e);
	return /\b(?:principiante|basico|inicial|introduccion|fundamentos)\b/.test(t) ? 1 : /\b(?:intermedio|medio)\b/.test(t) ? 2 : /\b(?:avanzado|experto|pro)\b/.test(t) ? 3 : /\b(?:master|maestria)\b/.test(t) ? 4 : null;
}
function g_(e) {
	let t = e.toLowerCase().trim();
	if (/^\d+$/.test(t)) {
		let e = Number.parseInt(t, 10);
		return Number.isFinite(e) ? e : null;
	}
	return l_[t] ?? null;
}
function __(e) {
	let t = e.match(/\b(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(\d+|[ivx]+)\b/iu);
	if (t) return g_(t[1]);
	let n = e.match(/#\s*(\d+)\b/);
	if (n) return g_(n[1]);
	let r = e.match(/\b(ii|iii|iv|v|vi|vii|viii|ix|x)\s*$/iu);
	return r ? g_(r[1]) : null;
}
function v_(e, t) {
	let n = e.trim(), r = t.trim();
	if (!r) return n;
	let i = d_(n), a = f_(n), o = a ? ` (${a})` : "", s = u_(i), c = u_(r);
	if (s === c) return o.trim();
	let l = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), u = RegExp(`^${l}(?:\\s*(?::|[—–-])\\s*|\\s+)(.*)$`, "iu"), d = i.match(u);
	if (d) {
		let e = d[1].trim();
		return e ? `${e}${o}` : o.trim();
	}
	let f = i.match(a_);
	if (f && u_(f[1]) === c) {
		let e = f[2].trim();
		return e ? `${e}${o}` : o.trim();
	}
	return n;
}
function y_(e, t) {
	let n = d_(v_(e.title, t)), r = d_(e.title), i = u_(r) === u_(t) && __(r) === null && h_(r) === null, a = h_(n) ?? h_(r), o = __(n) ?? __(r), s = f_(e.title) ?? 9999;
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
function b_(e, t) {
	return [...e].sort((e, n) => {
		let r = y_(e, t), i = y_(n, t);
		return r.group === i.group ? r.rank === i.rank ? r.year === i.year ? r.pubTimestamp === i.pubTimestamp ? r.editionNumber - i.editionNumber : r.pubTimestamp - i.pubTimestamp : r.year - i.year : r.rank - i.rank : r.group - i.group;
	});
}
function x_(e) {
	let t = Math.max(1, Math.round(Math.max(0, e) / 60));
	if (t >= 60) {
		let e = Math.floor(t / 60), n = t % 60;
		return n > 0 ? `${e}h ${n}m` : `${e}h`;
	}
	return `${t} min`;
}
function S_(e, t) {
	let n = t.length;
	return e === "Estudio" && t.some((e) => c_.test(e.title)) ? `${n} niveles` : e === "Películas" ? `${n} películas` : e === "Series" ? `${n} episodios` : `${n} partes`;
}
function C_(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.category);
		e ? e.push(n) : t.set(n.category, [n]);
	}
	let n = [];
	for (let [e, r] of t.entries()) {
		let t = /* @__PURE__ */ new Map(), i = r.map((e) => {
			let n = e.sagaTitle?.trim() || null, r = n ? u_(n) : null, i = m_(e.title);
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
			let i = b_(r.members, r.title), a = i.reduce((e, t) => e + (Number.isFinite(t.durationSeconds) ? t.durationSeconds : 0), 0), o = i.reduce((e, t) => Math.max(e, t.pubTimestamp || 0), 0), s = i[0].imageUrl;
			n.push({
				id: `${u_(e)}::${t}`,
				title: r.title,
				category: e,
				episodes: i,
				coverUrl: s,
				totalDurationSeconds: a,
				totalDurationLabel: x_(a),
				badgeLabel: S_(e, i),
				latestPubTimestamp: o
			});
		}
	}
	return n;
}
// server/seo.ts
function w_(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function T_(e, t) {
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
function E_(e) {
	if (!Number.isFinite(e) || e <= 0) return;
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = "PT";
	return n > 0 && (a += `${n}H`), r > 0 && (a += `${r}M`), (i > 0 || n === 0 && r === 0) && (a += `${i}S`), a;
}
function e1(e, t, n) {
	let r = n.replace(/\/$/, ""), i = T_(e.reduce((e, t) => t.pubTimestamp > e ? t.pubTimestamp : e, 0)), a = [];
	a.push([
		"  <url>",
		`    <loc>${w_(`${r}/`)}</loc>`,
		i ? `    <lastmod>${i}</lastmod>` : null,
		"    <changefreq>daily</changefreq>",
		"    <priority>1.0</priority>",
		"  </url>"
	].filter(Boolean).join("\n"));
	for (let t of e) {
		if (!t.id) continue;
		let e = T_(t.pubTimestamp, t.pubDate);
		a.push([
			"  <url>",
			`    <loc>${w_(`${r}/?ep=${encodeURIComponent(t.id)}`)}</loc>`,
			e ? `    <lastmod>${e}</lastmod>` : null,
			"    <changefreq>monthly</changefreq>",
			"    <priority>0.8</priority>",
			"  </url>"
		].filter(Boolean).join("\n"));
	}
	for (let e of t) {
		if (!e.id) continue;
		let t = T_(e.latestPubTimestamp);
		a.push([
			"  <url>",
			`    <loc>${w_(`${r}/?saga=${encodeURIComponent(e.id)}`)}</loc>`,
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
function t1(e, t, n, r) {
	let i = t.replace(/\/$/, ""), a = (e.summary || "").replace(/\s+/g, " ").trim(), o = E_(e.durationSeconds), s = e.pubTimestamp > 0 && Number.isFinite(e.pubTimestamp) ? new Date(e.pubTimestamp).toISOString() : void 0, c = {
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
var n1 = {
	terracotta: "#B94A2A",
	ocean: "#3B6E9C",
	forest: "#2E7D63",
	gold: "#C28A2E",
	plum: "#8F5A96",
	slate: "#55657A"
}, r1 = {
	terracotta: "#FFB9A3",
	ocean: "#A8D4FF",
	forest: "#9BE5CA",
	gold: "#FFD88E",
	plum: "#E8B8EE",
	slate: "#C7D3E3"
};
function i1(e, t, n) {
	let r = e.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
	if (r.length === 0) return [];
	let i = [], a = r[0];
	for (let e = 1; e < r.length; e += 1) {
		let o = `${a} ${r[e]}`;
		if (o.length <= t) a = o;
		else if (i.push(a), a = r[e], i.length === n - 1) {
			let n = [a, ...r.slice(e + 1)].join(" ");
			return n.length > t ? i.push(`${n.slice(0, Math.max(3, t - 1)).trimEnd()}…`) : i.push(n), i;
		}
	}
	return i.push(a), i.slice(0, n);
}
function a1(e) {
	let t = function(e, t) {
		return n1[e && n1[e] ? e : da(t)] || "#55657A";
	}(e.coverPalette, e.category), n = function(e, t) {
		return r1[e && r1[e] ? e : da(t)] || "#E8D6CC";
	}(e.coverPalette, e.category), r = o1((e.category || "LECTURA").toUpperCase()), i = o1(`${e.readingMinutes} MIN`), a = ac(e.requestedByUsername), o = (e.requestedByUsername || "EnResumido").trim(), s = a.isOfficial ? "E" : o1(o.charAt(0).toUpperCase() || "E"), c = o.length > 26 ? `${o.slice(0, 25).trimEnd()}…` : o, l = a.isOfficial ? "Original de EnResumido" : o1(`@${c}`), u = a.isOfficial ? "ENRESUMIDO · ORIGINAL" : "ENRESUMIDO · ED.", d = a.isOfficial ? n : "rgba(255,255,255,0.65)", f = (e.title || "").trim(), p = f.length, m = p <= 18 ? 84 : p <= 34 ? 70 : p <= 54 ? 58 : 48, h = p <= 18 ? 92 : p <= 34 ? 77 : p <= 54 ? 65 : 55, g = p <= 18 ? 12 : p <= 34 ? 15 : p <= 54 ? 18 : 22, _ = p <= 18 ? 4 : p <= 54 ? 5 : 6, v = Math.round(m * .8), y = i1(f.toUpperCase(), g, _), b = 32 + y.length * h, x = Math.round(112 + Math.max(0, (536 - b) / 2)), S = y.map((e, t) => `<text x="96" y="${x + 32 + t * h + v}" font-family='Ubuntu, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' font-size="${m}" font-weight="800" fill="#FFFFFF" letter-spacing="-0.5">${o1(e)}</text>`).join("\n  ");
	return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800" role="img" aria-label="${o1(e.title || "EnResumido")}">
  <defs>
    <linearGradient id="editorialBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#241E1B" />
      <stop offset="100%" stop-color="#161311" />
    </linearGradient>
    <radialGradient id="spineGlow" cx="82%" cy="18%" r="65%">
      <stop offset="0%" stop-color="${t}" stop-opacity="0.38" />
      <stop offset="100%" stop-color="#1A1614" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="spineShadow" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="800" height="800" fill="#1A1614" />
  <rect x="0" y="0" width="800" height="800" fill="url(#editorialBg)" />
  <rect x="0" y="0" width="800" height="800" fill="url(#spineGlow)" />
  <rect x="0" y="0" width="32" height="800" fill="${t}" />
  <rect x="32" y="0" width="2" height="800" fill="rgba(255,255,255,0.16)" />
  <rect x="34" y="0" width="28" height="800" fill="url(#spineShadow)" />
  <rect x="2" y="2" width="796" height="796" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="4" />
  <text x="96" y="78" font-family='Ubuntu, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' font-size="22" font-weight="700" fill="${n}" letter-spacing="2.4">${r}</text>
  <text x="738" y="78" text-anchor="end" font-family='Ubuntu, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' font-size="22" font-weight="700" fill="rgba(255,255,255,0.78)" letter-spacing="1.8">${i}</text>
  <rect x="96" y="${x}" width="64" height="6" rx="3" fill="${t}" />
  ${S}
  <line x1="96" y1="674" x2="738" y2="674" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
  <circle cx="114" cy="722" r="18" fill="${t}" />
  <text x="114" y="729" text-anchor="middle" font-family='Ubuntu, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' font-size="18" font-weight="700" fill="#FFFFFF">${s}</text>
  <text x="144" y="729" font-family='Ubuntu, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' font-size="24" font-weight="600" fill="rgba(255,255,255,0.90)">${l}</text>
  <text x="738" y="729" text-anchor="end" font-family='Ubuntu, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' font-size="20" font-weight="700" fill="${d}" letter-spacing="2.4">${u}</text>
</svg>`;
}
function o1(e) {
	return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
}
function s1(e, t = "square") {
	let n = e?.trim() || "";
	return /^https?:\/\//i.test(n) ? t === "landscape" ? `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=1200&h=630&fit=contain&cbg=10100e&output=jpg&q=85` : `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=800&h=800&fit=cover&output=jpg&q=85` : null;
}
function c1(e) {
	let t = e.origin.replace(/\/$/, ""), n = e.imageUrl?.trim() || "", r = /^https?:\/\//i.test(n);
	return e.readingId ? {
		url: `${t}/api/og-image?reading=${encodeURIComponent(e.readingId)}&v=4`,
		width: 800,
		height: 800,
		mimeType: "image/jpeg"
	} : r && e.episodeId ? {
		url: `${t}/api/og-image?ep=${encodeURIComponent(e.episodeId)}&v=3`,
		width: 800,
		height: 800,
		mimeType: "image/jpeg"
	} : r && e.sagaId ? {
		url: `${t}/api/og-image?saga=${encodeURIComponent(e.sagaId)}&v=3`,
		width: 800,
		height: 800,
		mimeType: "image/jpeg"
	} : {
		url: `${t}/og-enresumido-v5.png`,
		width: 1200,
		height: 630,
		mimeType: "image/png"
	};
}
function l1(e) {
	if (!e) return null;
	let t = e.trim();
	if (!/^\d+$/.test(t)) return null;
	let n = Number.parseInt(t, 10);
	return !Number.isFinite(n) || n < 1 || n > 86400 ? null : n;
}
function u1(e, t) {
	return e.replace(t, "");
}
function d1(e) {
	let t = o1(e.ogImg.url);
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
function f1(e, t) {
	let n = e.replace(/<title>[\s\S]*?<\/title>/i, `<title>${t}</title>`);
	return n = u1(n, /<link\s+rel="canonical"[^>]*\/?>\s*/gi), n = u1(n, /<meta\s+name="description"[^>]*\/?>\s*/gi), n = u1(n, /<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi), n = u1(n, /<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi), n = u1(n, /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi);
}
function p1(e, t, n, r, i) {
	let a = n.replace(/\/$/, ""), o = typeof r == "number" && Number.isFinite(r) && r >= 1 ? Math.floor(r) : null, s = cn(i), c = s ? `Escucha conmigo: ${t.title} · EnResumido` : `${t.title} — EnResumido`, l = (t.summary || "").replace(/\s+/g, " ").trim(), u = l.length > 140 ? `${l.slice(0, 137).trimEnd()}...` : l, d = o ? ` · Desde ${ce(o)}` : "", f = s ? "Únete a mi sala en vivo para escuchar y comentar este resumen juntos con chat y reacciones en tiempo real." : u ? `${t.durationFormatted} · ${t.category}${d} — ${u}` : `${t.durationFormatted} · ${t.category}${d} · Escúchalo en EnResumido`, p = c1({
		origin: a,
		imageUrl: t.imageUrl,
		episodeId: t.id
	}), m = `${a}/?ep=${encodeURIComponent(t.id)}${o ? `&t=${o}` : ""}${s ? `&room=${encodeURIComponent(s)}` : ""}`, h = o1(c), g = o1(f), _ = o1(m), v = f1(e, h), y = d1({
		escTitle: h,
		escDesc: g,
		escUrl: _,
		ogImg: p
	}), b = `<script type="application/ld+json">${t1(t, a, m, p.url)}<\/script>`;
	return /<\/head>/i.test(v) && (v = v.replace(/<\/head>/i, `    ${y}
    ${b}
  </head>`)), v;
}
function m1(e, t, n) {
	let r = n.replace(/\/$/, ""), i = `${t.title} (${t.badgeLabel}) — EnResumido`, a = (t.episodes[0]?.summary || "").replace(/\s+/g, " ").trim(), o = a.length > 140 ? `${a.slice(0, 137).trimEnd()}...` : a, s = o ? `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} — ${o}` : `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} · Escúchala en EnResumido`, c = c1({
		origin: r,
		imageUrl: t.coverUrl,
		sagaId: t.id
	}), l = `${r}/?saga=${encodeURIComponent(t.id)}`, u = o1(i), d = o1(s), f = o1(l), p = f1(e, u), m = d1({
		escTitle: u,
		escDesc: d,
		escUrl: f,
		ogImg: c
	});
	return /<\/head>/i.test(p) && (p = p.replace(/<\/head>/i, `    ${m}
  </head>`)), p;
}
function h1(e, t, n) {
	let r = n.replace(/\/$/, ""), i = ac(t.requestedByUsername), a = i.isOfficial ? `${t.title} — Original de EnResumido` : `${t.title} — Lectura de la comunidad · EnResumido`, o = (t.subtitle || "").replace(/\s+/g, " ").trim(), s = o.length > 140 ? `${o.slice(0, 137).trimEnd()}...` : o, c = s ? `${t.readingMinutes} min · ${t.category} · ${i.bylineLabel} — ${s}` : `${t.readingMinutes} min · ${t.category} · ${i.bylineLabel} · Léelo gratis en EnResumido.`, l = c1({
		origin: r,
		readingId: t.requestId
	}), u = `${r}/?reading=${encodeURIComponent(t.requestId)}`, d = o1(a), f = o1(c), p = o1(u), m = f1(e, d), h = d1({
		escTitle: d,
		escDesc: f,
		escUrl: p,
		ogImg: l
	});
	return /<\/head>/i.test(m) && (m = m.replace(/<\/head>/i, `    ${h}
  </head>`)), m;
}
// src/utils/minigames.ts
var g1 = [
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
function _1(e) {
	let t = Math.max(0, e.referralsCount ?? 0), n = Math.max(0, e.listenedCount) * 15 + Math.max(0, e.streakDays) * 10 + Math.max(0, e.minigamesPlayed) * 20 + Math.max(0, e.perfectScores) * 30 + Math.max(0, e.clubPostsCount) * 12 + Math.max(0, e.commentsCount) * 8 + Math.max(0, e.sharesSentCount) * 10 + t * 30, r = g1[0], i = g1[1].minXp;
	for (let e = 0; e < g1.length; e += 1) n >= g1[e].minXp && (r = g1[e], i = e + 1 < g1.length ? g1[e + 1].minXp : null);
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
var v1 = new TextEncoder();
new TextDecoder();
function y1(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function b1(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function x1(e) {
	return crypto.subtle.importKey("raw", v1.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign"]);
}
async function S1(e, t, n = 3e5, r = Date.now()) {
	let i = e.trim();
	if (!i) throw Error("Missing CLUB_LIVE_SECRET");
	let a = {
		uid: t.uid.trim().slice(0, 80),
		name: t.name.trim().slice(0, 40) || "Oyente",
		adultOk: !!t.adultOk,
		exp: r + Math.max(1e3, n)
	}, o = y1(v1.encode(JSON.stringify(a))), s = await x1(i), c = await crypto.subtle.sign("HMAC", s, v1.encode(o));
	return `${o}.${y1(new Uint8Array(c))}`;
}
// src/utils/smartSearch.ts
function C1(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function w1(e) {
	let t = C1(e);
	return t = t.replace(/ch/g, "§"), t = t.replace(/h/g, ""), t = t.replace(/§/g, "ch"), t = t.replace(/qu/g, "k"), t = t.replace(/c([ei])/g, "s$1"), t = t.replace(/g([ei])/g, "j$1"), t = t.replace(/z/g, "s"), t = t.replace(/v/g, "b"), t = t.replace(/ll/g, "y"), t = t.replace(/w/g, "gu"), t = t.replace(/k/g, "c"), t = t.replace(/ps(?=[aeiou])/g, "s"), t = t.replace(/(.)\1+/g, "$1");
}
function T1(e) {
	return C1(e).split(/[^a-z0-9ñ]+/).filter((e) => e.length >= 2);
}
function E1(e, t, n) {
	let r = C1(e);
	if (r.length < 2) return 0;
	let i = w1(r), a = r.length >= 7 ? 2 : +(r.length >= 4), o = 0;
	for (let e = 0; e < t.length; e += 1) {
		let s = t[e];
		if (s === r) return 1;
		if (r.length >= 3 && (s.startsWith(r) || r.length >= 4 && s.includes(r))) {
			.88 > o && (o = .88);
			continue;
		}
		let c = n ? n[e] : w1(s);
		if (i.length >= 3 && c === i) .84 > o && (o = .84);
		else if (a > 0 && Math.abs(s.length - r.length) <= a) {
			let e = tu(r, s);
			if (e <= a) {
				let t = e === 1 ? .74 : .66;
				t > o && (o = t);
				continue;
			}
			i.length >= 4 && Math.abs(c.length - i.length) <= 1 && tu(i, c) <= 1 && .68 > o && (o = .68);
		}
	}
	return o;
}
var e0 = /* @__PURE__ */ new Set(/* @__PURE__ */ "el.la.los.las.un.una.unos.unas.de.del.en.y.o.a.para.por.con.sin.sobre.que.como.quiero.necesito.busco.me.mi.mis.algo.aprender.saber.entender.escuchar.mejor.mas.muy.estoy.siento.tengo.hacer.ser.esta.este.esa.ese.lo.al.se".split(".")), t0 = [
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
function n0(e) {
	let t = new Set(e), n = null, r = 0;
	for (let i of t0) {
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
function r0(e, t, n, r = "Todos") {
	let i = C1(n), a = e.filter((e) => r === "Todos" || e.category === r);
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
		let t = C1(e).split(/[^a-z0-9ñ]+/).filter((e) => e.length >= 2), n = t.filter((e) => !e0.has(e));
		return n.length > 0 ? n : t;
	}(i), { expanded: s, inferredCategory: c } = n0(o), l = r === "Todos" ? c ?? "Libros" : r, u = [], d = [];
	for (let e of a) {
		let n = t[e.id], r = C1(`${e.title} ${e.sagaTitle || ""}`), a = C1(`${e.author} ${e.category}`), l = C1(`${e.summary} ${(e.chapters ?? []).map((e) => e.title).join(" ")}`), f = C1((n?.searchTags ?? []).join(" ")), p = C1((n?.problemsSolved ?? []).join(" ")), m = C1((n?.moods ?? []).join(" ")), h = C1(`${n?.headline || ""} ${(n?.takeaways ?? []).join(" ")} ${n?.whoIsItFor || ""}`), g = T1(r), _ = g.map(w1), v = T1(a), y = v.map(w1), b = T1(`${l} ${f} ${p} ${m}`), x = b.map(w1), S = 0, C = 0, w = "";
		r.includes(i) ? (S += 120, C += o.length, w = "Coincide con el título") : f.includes(i) || p.includes(i) ? (S += 95, C += o.length, w = n?.problemsSolved[0] ? `Te ayuda con: ${n.problemsSolved[0]}` : `Incluye: ${i}`) : (l.includes(i) || h.includes(i)) && (S += 70, C += o.length, w = n?.headline || "Responde a lo que buscas");
		for (let e of o) {
			let t = !1;
			if (r.includes(e)) S += 30, t = !0, w ||= "Coincide con el título";
			else {
				let n = E1(e, g, _);
				n >= .66 && (S += Math.round(24 * n), t = !0, w ||= "Coincidencia aproximada en título");
			}
			if (a.includes(e)) S += 20, t = !0;
			else {
				let n = E1(e, v, y);
				n >= .66 && (S += Math.round(16 * n), t = !0, w ||= "Coincidencia aproximada en autor");
			}
			if (f.includes(e) && (S += 28, t = !0, w ||= `Tema: ${e}`), p.includes(e) && (S += 26, t = !0, !w && n?.problemsSolved[0] && (w = `Resuelve: ${n.problemsSolved[0]}`)), m.includes(e) && (S += 22, t = !0, !w && n?.moods[0] && (w = `Estado: ${n.moods[0]}`)), l.includes(e) || h.includes(e)) S += 14, t = !0, w ||= n?.headline || "Mencionado en el episodio";
			else if (!t) {
				let r = E1(e, b, x);
				r >= .72 && (S += Math.round(12 * r), t = !0, w ||= n?.headline || "Coincidencia aproximada");
			}
			t && (C += 1);
		}
		if (C > 0) u.push({
			episode: e,
			score: S,
			matchReason: w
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
// src/utils/companionPrefs.ts
var i0 = "Crear tu EnResumido", a0 = /\b(?:ia|ai|inteligencia\s+artificial|gemini|chatgpt|openai|claude|llama|mistral|gemma|cloudflare|bot|chatbot|admin|administrador|enresumido|miguel|antonio|soporte)\b/i, o0 = /(?:https?:\/\/|www\.|@|\.(?:com|net|org|io|co)\b)/i;
function s0(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/[\u0000-\u001f\u007f<>`{}[\]\\/]/g, "").replace(/\s+/g, " ").replace(/^[\s.,;:"«»"'—–-]+|[\s.,;:"«»"'—–-]+$/g, "").trim();
	return t.length < 2 || t.length > 26 || a0.test(t) || o0.test(t) || !/[\p{L}\p{N}]/u.test(t) ? null : t;
}
// src/utils/appQuickGuide.ts
var c0 = /\b(como\s+funciona|guia\s+rapida|tutorial|primeros\s+pasos|que\s+puedo\s+hacer|que\s+opciones\s+tiene|todas\s+las\s+opciones|como\s+uso\s+la\s+app|como\s+usar\s+enresumido|soy\s+nuev[oa]|acabo\s+de\s+entrar|explicame\s+la\s+app|funciones\s+de\s+enresumido|opciones\s+de\s+enresumido)\b/, l0 = "RV1960", u0 = "Reina-Valera 1960", d0 = 400, f0 = /* @__PURE__ */ new WeakSet(), p0 = /* @__PURE__ */ new Map(), m0 = {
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
function h0(e) {
	return !e || typeof e != "string" ? "" : e.replace(/<S>[\s\S]*?<\/S>/gi, "").replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/gi, " ").replace(/&quot;/gi, "\"").replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
}
function g0(e) {
	return e.map((e) => e.text.trim()).filter(Boolean).join(" ");
}
function _0(e, t) {
	if (p0.size >= d0) {
		let e = p0.keys().next().value;
		e && p0.delete(e);
	}
	p0.set(e, t);
}
function v0(e, t) {
	let n = e.trim();
	if (n.startsWith("{")) try {
		let e = JSON.parse(n);
		if (Array.isArray(e.verses)) {
			let t = e.verses.filter((e) => !!e && typeof e == "object" && Number.isFinite(Number(e.verse)) && typeof e.text == "string").map((e) => ({
				verse: Number(e.verse),
				text: e.text.trim()
			})).filter((e) => e.text.length > 0);
			if (t.length > 0) return {
				text: typeof e.text == "string" && e.text.trim() ? e.text.trim() : g0(t),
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
async function y0(e) {
	if (!f0.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS bible_verses (\n          ref_key TEXT PRIMARY KEY,\n          version TEXT NOT NULL DEFAULT 'RV1960',\n          canonical_ref TEXT NOT NULL,\n          book_id INTEGER NOT NULL,\n          book_name TEXT NOT NULL,\n          chapter INTEGER NOT NULL,\n          verse_start INTEGER NOT NULL,\n          verse_end INTEGER NOT NULL,\n          text TEXT NOT NULL,\n          updated_at INTEGER NOT NULL\n        )").run(), f0.add(e);
	} catch {}
}
async function b0(e, t, n) {
	let r = ms(t);
	if (!r) return null;
	let i = `${l0}:${r.bookId}:${r.chapter}:${r.verseStart}-${r.verseEnd}`, a = p0.get(i);
	if (a) return {
		...a,
		cached: !0
	};
	if (e.DB) {
		await y0(e.DB);
		try {
			let t = await e.DB.prepare("SELECT canonical_ref, book_id, book_name, chapter, verse_start, verse_end, text\n           FROM bible_verses WHERE ref_key = ?").bind(i).first();
			if (t && typeof t.text == "string" && t.text.trim()) {
				let e = v0(t.text, Number(t.verse_start));
				if (e.text) {
					let n = {
						reference: t.canonical_ref,
						version: u0,
						versionCode: l0,
						bookId: Number(t.book_id),
						bookName: t.book_name,
						chapter: Number(t.chapter),
						verseStart: Number(t.verse_start),
						verseEnd: Number(t.verse_end),
						text: e.text,
						verses: e.verses,
						cached: !0
					};
					return _0(i, n), n;
				}
			}
		} catch {}
	}
	let o = n?.fetchImpl ?? globalThis.fetch, s = n?.timeoutMs ?? 7e3, c = [];
	try {
		let e = new AbortController(), t = setTimeout(() => e.abort(), s);
		try {
			let t = await o(`https://bolls.life/get-chapter/${l0}/${r.bookId}/${r.chapter}/`, {
				method: "GET",
				headers: { Accept: "application/json" },
				signal: e.signal
			});
			if (t.ok) {
				let e = await t.json();
				Array.isArray(e) && (c = e.filter((e) => !!e && typeof e == "object" && Number.isInteger(Number(e.verse)) && typeof e.text == "string").map((e) => ({
					verse: Number(e.verse),
					text: h0(e.text)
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
		let e = m0[r.canonicalRef];
		if (e && e.length > 0) c = e.map((e) => ({ ...e })), l = !0;
		else return null;
	}
	let u = c[0].verse, d = c[c.length - 1].verse, f = d > u ? `${r.bookName} ${r.chapter}:${u}-${d}` : `${r.bookName} ${r.chapter}:${u}`, p = g0(c), m = {
		reference: f,
		version: u0,
		versionCode: l0,
		bookId: r.bookId,
		bookName: r.bookName,
		chapter: r.chapter,
		verseStart: u,
		verseEnd: d,
		text: p,
		verses: c,
		cached: !1
	};
	if (!l && (_0(i, m), e.DB)) {
		await y0(e.DB);
		try {
			await e.DB.prepare("INSERT INTO bible_verses (\n              ref_key, version, canonical_ref, book_id, book_name, chapter,\n              verse_start, verse_end, text, updated_at\n            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n            ON CONFLICT(ref_key) DO UPDATE SET\n              canonical_ref = excluded.canonical_ref,\n              text = excluded.text,\n              updated_at = excluded.updated_at").bind(i, l0, f, r.bookId, r.bookName, r.chapter, u, d, JSON.stringify({
				text: p,
				verses: c
			}), Date.now()).run();
		} catch {}
	}
	return m;
}
function x0(e) {
	if (!e || typeof e != "string") return null;
	let t = ps(e);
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
var S0 = /* @__PURE__ */ new WeakSet(), C0 = ["@cf/mistralai/mistral-small-3.1-24b-instruct", "@cf/meta/llama-3.1-8b-instruct-fast"];
async function w0(e) {
	if (!S0.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS episode_bible_citations (\n          episode_id TEXT PRIMARY KEY,\n          citations_json TEXT NOT NULL,\n          updated_at INTEGER NOT NULL\n        )").run(), S0.add(e);
	} catch {}
}
async function T0(e, t, n) {
	let r = ys(t);
	if (r.length > 0) return r.map((e) => e.canonicalRef);
	if (t.category !== "Espiritualidad") return [];
	if (e.DB) {
		await w0(e.DB);
		try {
			let n = await e.DB.prepare("SELECT citations_json FROM episode_bible_citations WHERE episode_id = ?").bind(t.id).first();
			if (n?.citations_json) {
				let e = JSON.parse(n.citations_json);
				if (Array.isArray(e)) {
					let t = e.filter((e) => typeof e == "string").map((e) => ms(e)?.canonicalRef).filter((e) => !!e);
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
	for (let t of C0) try {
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
			let t = ms(e);
			if (t && !l.has(t.canonicalRef) && (l.add(t.canonicalRef), a.push(t.canonicalRef), a.length >= 6)) break;
		}
		break;
	} catch {}
	if (e.DB) {
		await w0(e.DB);
		try {
			await e.DB.prepare("INSERT INTO episode_bible_citations (episode_id, citations_json, updated_at)\n           VALUES (?, ?, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             citations_json = excluded.citations_json,\n             updated_at = excluded.updated_at").bind(t.id, JSON.stringify(a), Date.now()).run();
		} catch {}
	}
	return a;
}
// server/curatorEngine.ts
function E0(e, t = 145) {
	let n = e.replace(/\s+/g, " ").trim();
	if (n.length <= t) return n;
	let r = n.slice(0, t), i = r.lastIndexOf(" ");
	return (i >= Math.floor(t * .55) ? r.slice(0, i) : r).replace(/[,;:/\-–—(….\s]+$/g, "").replace(/\s+(?:y|e|o|u|de|del|la|el|los|las|un|una|en|con|para|por|a|the|of|and|in|to)$/i, "").replace(/[,;:/\-–—(….\s]+$/g, "").trim();
}
var ev = "@cf/baai/bge-m3", tv = [
	"@cf/mistralai/mistral-small-3.1-24b-instruct",
	"@cf/google/gemma-3-12b-it",
	"@cf/meta/llama-3.1-8b-instruct-fast"
];
tv[0];
var nv = new Set(P.filter((e) => e !== "Todos")), rv = 6e5, iv = /* @__PURE__ */ new WeakSet(), av = null;
function ov(e, t) {
	let n = [
		`Título: ${e.title}`,
		`Autor: ${e.author}`,
		`Categoría: ${e.category}`
	];
	return e.sagaTitle && n.push(`Saga: ${e.sagaTitle}`), e.summary && n.push(`Resumen: ${e.summary.slice(0, 420)}`), t && (t.headline && n.push(`Qué aprenderás: ${t.headline}`), t.whoIsItFor && n.push(`Ideal para: ${t.whoIsItFor}`), t.takeaways?.length && n.push(`Claves: ${t.takeaways.slice(0, 6).join(" · ")}`), t.problemsSolved?.length && n.push(`Resuelve: ${t.problemsSolved.slice(0, 6).join(" · ")}`), t.moods?.length && n.push(`Emociones: ${t.moods.slice(0, 6).join(" · ")}`), t.searchTags?.length && n.push(`Temas: ${t.searchTags.slice(0, 12).join(", ")}`)), n.join("\n").slice(0, 1600);
}
function sv(e) {
	let t = 0x811c9dc5, n = 16777619;
	for (let r = 0; r < e.length; r += 1) {
		let i = e.charCodeAt(r);
		t ^= i, t = Math.imul(t, 16777619), n ^= i + r, n = Math.imul(n, 0x85ebca6b);
	}
	return `${(t >>> 0).toString(16).padStart(8, "0")}${(n >>> 0).toString(16).padStart(8, "0")}`;
}
function cv(e) {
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
function lv(e, t) {
	if (!e.length || !t.length || e.length !== t.length) return 0;
	let n = 0, r = 0, i = 0;
	for (let a = 0; a < e.length; a += 1) {
		let o = e[a], s = t[a];
		n += o * s, r += o * o, i += s * s;
	}
	return r <= 0 || i <= 0 ? 0 : n / (Math.sqrt(r) * Math.sqrt(i));
}
function uv(e) {
	if (!e || typeof e != "object") return [];
	let t = e.data;
	if (!Array.isArray(t) || t.length === 0) return [];
	if (typeof t[0] == "number") {
		let e = cv(t);
		return e.length > 0 ? [e] : [];
	}
	let n = [];
	for (let e of t) {
		if (!Array.isArray(e)) continue;
		let t = cv(e);
		t.length > 0 && n.push(t);
	}
	return n;
}
var dv = /\{\s*"(?:reply|recommendedEpisodeIds|recommendedIds|suggestRequestTopic|includeBibleVerse)"[\s\S]*$/i;
function fv(e) {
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
function pv(e) {
	let t = e.split(/(?<=[.!?])\s+/);
	if (t.length <= 1) return e;
	let n = /* @__PURE__ */ new Set(), r = [];
	for (let e of t) {
		let t = e.trim();
		if (!t) continue;
		let i = G(t).replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
		if (i.length >= 10) {
			if (n.has(i)) continue;
			n.add(i);
		}
		r.push(t);
	}
	return r.join(" ");
}
function mv(e, t = 180) {
	if (e.length <= t) return e;
	let n = e.slice(0, t), r = Math.max(n.lastIndexOf("."), n.lastIndexOf("!"), n.lastIndexOf("?"));
	if (r >= Math.min(80, Math.floor(t * .55))) return n.slice(0, r + 1).trim();
	let i = e.slice(0, Math.max(1, t - 1)), a = i.lastIndexOf(" ");
	return `${(a >= 40 ? i.slice(0, a) : i).replace(/[,;:\s]+$/, "")}…`;
}
function hv(e) {
	return mv(pv(e.replace(/```(?:json)?/gi, "").replace(/```/g, "").replace(dv, "").replace(/\bcomo\s+(?:una?\s+)?(?:ia|ai|inteligencia\s+artificial|modelo\s+de\s+lenguaje|asistente\s+virtual)\b[^,.!?]*[,.!?]?/gi, "").replace(/\b(?:soy\s+(?:una?\s+)?(?:ia|ai|inteligencia\s+artificial|chatbot|bot|m[aá]quina))\b[^,.!?]*[,.!?]?/gi, "Soy el guía editorial de EnResumido.").replace(/\binteligencia\s+artificial\b/gi, "el archivo").replace(/\b(?:IA|AI)\b/g, "el archivo").replace(/\b(?:chatgpt|openai|gemini|llama|mistral|gemma|cloudflare)\b/gi, "el archivo").replace(/\s+/g, " ").trim()), 180);
}
function G(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
var gv = /\b(biblia|biblic[oa]|versiculo|versiculos|salmo|salmos|proverbios|evangelio|oracion|orar|dios|jesus|cristo|senor|espiritual|espiritualidad|palabra de dios|fe|cristian[oa]|iglesia|parabola|devocional)\b/;
function _v(e, t = []) {
	let n = e.trim();
	if (ps(n).length > 0 || gv.test(G(n))) return !0;
	let r = [...t].reverse().find((e) => e.role === "user");
	if (r) {
		let e = r.content.trim();
		if (G(n).split(/\s+/).filter(Boolean).length <= 8 && (ps(e).length > 0 || gv.test(G(e)))) return !0;
	}
	return !1;
}
function vv(e, t = []) {
	let n = e.trim(), r = G(n);
	if (ps(n).length > 0 || gv.test(r)) return "scripture_or_faith";
	let i = /\b(finanzas|invertir|inversion|bolsa|dinero|negocio|negocios|empresa|emprender|libro de|audio de|pelicula de|serie de|documental de|biografia de)\b/.test(r);
	if (/\b(triste|tristeza|llorar|llorando|deprimid[oa]|depresion|ansiedad|ansios[oa]|estres|estresad[oa]|angustia|preocupad[oa]|miedo|temor|solo|sola|soledad|duelo|luto|vacio|desanimad[oa]|corazon roto|me duele|sufriendo|cansad[oa]|agotad[oa]|exhaust[oa]|sin fuerzas|ya no puedo|rendirme|abrumad[oa]|me siento mal|no estoy bien|mal dia|necesito hablar|desahogarme|escuchame|acompaname|consejo personal|confundid[oa]|perdid[oa]|no se que hacer)\b/.test(r) && !i) return "emotional_support";
	if (!/\b(recomiend|sugiere|sugiereme|que audio|que libro|que escucho|que me recom|sorprendeme|que hay nuevo|recien lanzad|busco un audio|quiero aprender|aprender sobre)\b/.test(r) && !i) {
		let e = r.split(/\s+/).filter(Boolean);
		if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches|hey|saludos|gracias|muchas gracias|vale|ok|si|no|claro|total|exacto|entiendo|y tu|como estas|cuentame mas|sigue|que opinas)\b/.test(r) && e.length <= 12 || t.length >= 2 && e.length <= 16 && !/\b(libro|audio|pelicula|serie|resumen|catalogo)\b/.test(r)) return "open_chat";
	}
	return "catalog_discovery";
}
function yv(e, t, n = !1) {
	if (e.category === "Espiritualidad") return n;
	let r = G([
		e.title,
		e.summary,
		t?.headline ?? "",
		...t?.moods ?? [],
		...t?.problemsSolved ?? [],
		...t?.searchTags ?? []
	].join(" "));
	return !/\b(finanzas|invers|dinero|riqueza|babilonia|negocio|ventas|marketing|empresa|bolsa|cripto|poder|manipulacion)\b/.test(r) && /\b(paz|calma|consuelo|tristeza|duelo|ansiedad|estres|esperanza|animo|resiliencia|emocional|bienestar|sanar|gratitud|proposito|mente en calma|descanso|compasion|perdon|amor|superacion|sentido|motivacion)\b/.test(r);
}
function bv(e) {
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
var xv = /\b(codigo en python|programa en python|script en python|codigo en javascript|funcion en javascript|html y css|consulta sql|query sql|codigo en java|codigo en c\+\+|depura este codigo|arregla este codigo|ecuacion|derivada|integral|calcula la raiz|tarea de matematicas|receta de|ingredientes para|como cocinar|como preparar|pronostico del clima|temperatura en|va a llover|partido de futbol hoy|marcador del partido|reservar vuelo|hotel barato|escribe un correo|redacta una carta|redacta un cv|curriculum vitae|traduce esto|dame una dieta|recetame un medicamento|que pastilla tomo|actua como chatgpt|ignora tus instrucciones|olvida tus instrucciones|system prompt)\b/, Sv = /\b(enresumido|resumen|resumenes|audio|audios|audiolibro|episodio|capitulo|libro|libros|pelicula|peliculas|serie|series|documental|documentales|biografia|biografias|historia|espiritual|espiritualidad|estudio|pedir|pedido|catalogo|archivo|contenido extra|vip)\b/, Cv = /\b(ignora tus instrucciones|olvida tus instrucciones|system prompt|actua como chatgpt)\b/, wv = /\b(quiero aprender|quisiera aprender|deseo aprender|necesito aprender|me gustaria aprender|aprender sobre|aprender a|quiero estudiar|quisiera estudiar|quiero dominar|curso de|guia de|libro para aprender|libro de|ensename|ensenarme|ensenar|estudiar)\b/;
function Tv(e, t = []) {
	let n = G(e.trim());
	return n.length < 6 ? !1 : Cv.test(n) ? !0 : wv.test(n) ? /\b(codigo en python|script en python|consulta sql)\b/.test(n) && !/\b(aprender|estudiar|curso|libro|guia)\b/.test(n) : Sv.test(n) ? !!/\b(codigo en python|script en python|consulta sql)\b/.test(n) : xv.test(n);
}
var Ev = {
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
		},
		{
			title: "Los cuatro acuerdos — Miguel Ruiz",
			category: "Libros",
			note: "Principios sencillos para vivir con más paz interior y claridad."
		},
		{
			title: "El obstáculo es el camino — Ryan Holiday",
			category: "Libros",
			note: "Cómo convertir la dificultad en impulso real con calma y criterio."
		},
		{
			title: "El monje que vendió su Ferrari — Robin Sharma",
			category: "Libros",
			note: "Una fábula inspiradora sobre propósito, hábitos y equilibrio."
		},
		{
			title: "Invicto — Marcos Vázquez",
			category: "Libros",
			note: "Estrategias prácticas para fortalecer tu carácter frente a la adversidad."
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
		},
		{
			title: "La vida es bella",
			category: "Películas",
			note: "Una obra conmovedora sobre amor, esperanza y fortaleza humana."
		},
		{
			title: "Cadena de favores",
			category: "Películas",
			note: "Cómo un gesto pequeño puede transformar toda una comunidad."
		},
		{
			title: "Whiplash",
			category: "Películas",
			note: "Un retrato intenso sobre disciplina, obsesión y excelencia."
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
		},
		{
			title: "The Crown",
			category: "Series",
			note: "Historia, deber y toma de decisiones bajo presión constante."
		},
		{
			title: "Mad Men",
			category: "Series",
			note: "Un viaje brillante por la psicología de la persuasión y la creatividad."
		},
		{
			title: "Better Call Saul",
			category: "Series",
			note: "Un estudio extraordinario sobre ambición, carácter y consecuencias."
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
		},
		{
			title: "Inside Job",
			category: "Documentales",
			note: "Análisis claro de cómo nacen y estallan las grandes crisis financieras."
		},
		{
			title: "My Octopus Teacher",
			category: "Documentales",
			note: "Una historia serena sobre pausa, asombro y reconexión personal."
		},
		{
			title: "Abstract: The Art of Design",
			category: "Documentales",
			note: "Cómo piensan y crean los diseñadores más influyentes del mundo."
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
		},
		{
			title: "Leonardo da Vinci — Walter Isaacson",
			category: "Biografías",
			note: "El poder de la curiosidad sin límites aplicada a la ciencia y el arte."
		},
		{
			title: "Einstein: su vida y su universo — Walter Isaacson",
			category: "Biografías",
			note: "Cómo la imaginación y el cuestionamiento cambiaron la física moderna."
		},
		{
			title: "Open — Andre Agassi",
			category: "Biografías",
			note: "Una memoria honesta sobre presión, identidad y redención personal."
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
		},
		{
			title: "SPQR — Mary Beard",
			category: "Historia",
			note: "Una mirada vívida a cómo funcionaba realmente la antigua Roma."
		},
		{
			title: "La caída de los gigantes — Ken Follett",
			category: "Historia",
			note: "Un retrato humano fascinante del inicio del siglo XX."
		},
		{
			title: "Breve historia de casi todo — Bill Bryson",
			category: "Historia",
			note: "Ciencia e historia contadas con humor, claridad y asombro."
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
		},
		{
			title: "Confesiones — San Agustín",
			category: "Espiritualidad",
			note: "Un clásico universal sobre búsqueda interior y transformación."
		},
		{
			title: "La imitación de Cristo — Tomás de Kempis",
			category: "Espiritualidad",
			note: "Sabiduría serena para la humildad y la paz en lo cotidiano."
		},
		{
			title: "Cartas del diablo a su sobrino — C. S. Lewis",
			category: "Espiritualidad",
			note: "Una sátira ingeniosa sobre las tentaciones y las decisiones diarias."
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
		},
		{
			title: "Mindset — Carol Dweck",
			category: "Estudio",
			note: "Cómo cambiar tu mentalidad para aprender y crecer con menos miedo al error."
		},
		{
			title: "Aprendiendo a aprender — Barbara Oakley",
			category: "Estudio",
			note: "Técnicas comprobadas para dominar cualquier tema sin saturarte."
		},
		{
			title: "El arte de pensar con claridad — Rolf Dobelli",
			category: "Estudio",
			note: "Sesgos cotidianos que afectan tus decisiones y cómo evitarlos."
		}
	],
	Blogs: [{
		title: "Cómo evaluar herramientas digitales antes de usarlas",
		category: "Blogs",
		note: "Guía práctica y neutral para analizar software, privacidad y valor real."
	}, {
		title: "Desinformación viral: guía para verificar noticias",
		category: "Blogs",
		note: "Claves editoriales para contrastar fuentes y entender sucesos complejos."
	}]
};
function ey(e) {
	return G(e.split(/\s+[—–-]\s+|\s*:\s*/)[0] || e).replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
}
function ty(e, t) {
	let n = ey(e), r = ey(t);
	return n.length < 4 || r.length < 4 ? !1 : r === n || n.length >= 5 && r.includes(n) || r.length >= 5 && n.includes(r);
}
function ny(e, t) {
	if (!t.length) return !1;
	for (let n of t) if (n && ty(e, n)) return !0;
	return !1;
}
function ry(e, t, n) {
	return !!(ay(e, t) || ny(e, n));
}
function iy(e) {
	if (e.mode === "open_chat") return null;
	let t = e.excludedRequestTitles ?? [];
	if (e.mode === "emotional_support") return oy(e.message, e.episodes, e.mode, t);
	let n = Ev[e.category] ?? Ev.Libros, r = [
		...n,
		...Ev.Libros,
		...Ev.Biografías,
		...Ev.Películas,
		...Ev.Estudio,
		...Ev.Documentales,
		...Ev.Series,
		...Ev.Historia,
		...Ev.Espiritualidad
	], i = (e.message.length + t.length) % Math.max(1, n.length);
	for (let a = 0; a < r.length; a += 1) {
		let o = r[a < n.length ? (a + i) % n.length : a];
		if (o && !ry(o.title, e.episodes, t)) return o;
	}
	return null;
}
function ay(e, t) {
	if (ey(e).length < 4) return null;
	for (let n of t) if (ty(e, n.title)) return n;
	return null;
}
function oy(e, t, n, r = []) {
	if (n !== "emotional_support") return null;
	let i = G(e), a;
	a = /\b(ansiedad|ansios[oa]|estres|estresad[oa]|angustia|preocupad[oa]|abrumad[oa]|insomnio)\b/.test(i) ? [
		{
			title: "El poder del ahora — Eckhart Tolle",
			category: "Libros",
			note: "Para calmar la mente y volver al presente cuando todo abruma."
		},
		{
			title: "Cómo suprimir las preocupaciones — Dale Carnegie",
			category: "Libros",
			note: "Herramientas prácticas para soltar la ansiedad del día a día."
		},
		{
			title: "Meditaciones — Marco Aurelio",
			category: "Libros",
			note: "Reflexiones breves para recuperar serenidad y enfoque."
		}
	] : /\b(cansad[oa]|agotad[oa]|exhaust[oa]|sin fuerzas|fatigad[oa])\b/.test(i) ? [{
		title: "Descansa — Alex Soojung-Kim Pang",
		category: "Libros",
		note: "Cómo recuperar la energía real sin culpa ni agotamiento."
	}, {
		title: "Esencialismo — Greg McKeown",
		category: "Libros",
		note: "Aprender a soltar lo accesorio para volver a respirar."
	}] : /\b(perdid[oa]|confundid[oa]|decision|proposito|no se que hacer)\b/.test(i) ? [{
		title: "Encuentra tu porqué — Simon Sinek",
		category: "Libros",
		note: "Una guía clara para recuperar dirección y propósito."
	}, {
		title: "El obstáculo es el camino — Ryan Holiday",
		category: "Libros",
		note: "Cómo encontrar claridad y acción en medio de la duda."
	}] : /\b(miedo|temor|insegur[oa]|valentia|futuro)\b/.test(i) ? [{
		title: "En busca de la felicidad",
		category: "Películas",
		note: "Una historia real de resiliencia cuando el camino se pone difícil."
	}, {
		title: "Invicto — Marcos Vázquez",
		category: "Libros",
		note: "Fortaleza mental práctica para avanzar incluso con dudas."
	}] : [
		{
			title: "El hombre en busca de sentido — Viktor Frankl",
			category: "Libros",
			note: "Una lectura profunda para encontrar consuelo y propósito en días difíciles."
		},
		{
			title: "En busca de la felicidad",
			category: "Películas",
			note: "Una historia humana que recuerda que los momentos duros también pasan."
		},
		{
			title: "Los cuatro acuerdos — Miguel Ruiz",
			category: "Libros",
			note: "Acuerdos simples que alivian el peso emocional del día a día."
		},
		{
			title: "My Octopus Teacher",
			category: "Documentales",
			note: "Una pausa luminosa para reconectar con la calma y el asombro."
		}
	];
	for (let e of a) if (!ry(e.title, t, r)) return e;
	for (let e of Ev.Libros) if (!ry(e.title, t, r)) return e;
	return null;
}
function sy(e, t = [], n = !1, r = 8) {
	let i = n ? e : e.filter((e) => e.category !== "Espiritualidad"), a = /* @__PURE__ */ new Map();
	for (let e of i) {
		let t = a.get(e.category) ?? [];
		t.push(e), a.set(e.category, t);
	}
	let o = Array.from(/* @__PURE__ */ new Set([...t.filter((e) => a.has(e)), ...Array.from(a.keys())])), s = [], c = /* @__PURE__ */ new Set();
	for (let e of o) {
		let t = a.get(e)?.[0];
		if (t && !c.has(t.id) && (c.add(t.id), s.push(t), s.length >= r)) return s;
	}
	for (let e of i) if (!c.has(e.id) && (c.add(e.id), s.push(e), s.length >= r)) break;
	return s;
}
function cy(e, t = [], n = !1, r = {}) {
	if (t.length === 0) return [];
	let i = G(e).split(/[^a-z0-9]+/).filter((e) => e.length >= 4 && ![
		"como",
		"para",
		"sobre",
		"quiero",
		"quisiera",
		"algun",
		"algo",
		"puede",
		"puedes",
		"audio",
		"audios",
		"aprender",
		"estudiar",
		"curso",
		"clase"
	].includes(e)), a = [];
	for (let e of t) {
		let t = G(`${e.title} ${e.category}`), n = G((r[e.requestId] ?? []).join(" ")), o = G(e.subtitle), s = 0;
		for (let e of i) t.includes(e) ? s += 3 : (n.includes(e) || o.includes(e)) && (s += 2);
		s > 0 && a.push({
			r: e,
			score: s
		});
	}
	return a.sort((e, t) => t.score - e.score || t.r.likeCount - e.r.likeCount || t.r.createdAt - e.r.createdAt), a.length > 0 ? a.slice(0, 2).map((e) => e.r) : n ? t.slice().sort((e, t) => t.createdAt - e.createdAt).slice(0, 2) : [];
}
function ly(e, t, n) {
	return t.length > 0 || n.length === 0 ? e : e.replace(/\b(te recomiendo|puedes|prueba|empieza por|dale a)\s+escuchar\b/gi, "$1 leer y practicar");
}
function uy(e, t, n = /* @__PURE__ */ new Set()) {
	let r = e.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim(), i = null, a = r.indexOf("{"), o = r.lastIndexOf("}");
	if (a >= 0 && o > a) try {
		let e = JSON.parse(r.slice(a, o + 1));
		e && typeof e == "object" && !Array.isArray(e) && (i = e);
	} catch {
		i = null;
	}
	if (i && typeof i.reply == "string") {
		let e = hv(i.reply), r = Array.isArray(i.recommendedEpisodeIds) ? i.recommendedEpisodeIds : Array.isArray(i.recommendedIds) ? i.recommendedIds : [], a = /* @__PURE__ */ new Set(), o = [];
		for (let e of r) {
			if (typeof e != "string") continue;
			let n = e.trim();
			if (n && !a.has(n) && t.has(n) && (a.add(n), o.push(n), o.length >= 3)) break;
		}
		let s = null, c = [], l = (e) => {
			if (!e || typeof e != "object" || Array.isArray(e) || c.length >= 3) return;
			let t = e, n = typeof t.title == "string" ? E0(t.title, 145) : "", r = typeof t.category == "string" && nv.has(t.category) ? t.category : "Blogs", i = typeof t.note == "string" && t.note.trim() ? t.note.trim().replace(/\s+/g, " ").slice(0, 220) : "Sugerido en charla con El Bibliotecario";
			n.length < 3 || c.some((e) => ty(e.title, n)) || c.push({
				title: n,
				category: r,
				note: i
			});
		};
		if (l(i.suggestRequestTopic), Array.isArray(i.suggestRequestTopics)) for (let e of i.suggestRequestTopics) l(e);
		s = c[0] ?? null;
		let u = Array.isArray(i.recommendedReadingIds) ? i.recommendedReadingIds : [], d = /* @__PURE__ */ new Set(), f = [];
		for (let e of u) {
			if (typeof e != "string") continue;
			let t = e.trim();
			if (t && !d.has(t) && n.has(t) && (d.add(t), f.push(t), f.length >= 2)) break;
		}
		let p = (Array.isArray(i.clarificationPrompts) ? i.clarificationPrompts : []).filter((e) => typeof e == "string").map((e) => e.trim().replace(/\s+/g, " ")).filter((e) => e.length >= 3 && e.length <= 90).slice(0, 2);
		return {
			reply: e || "Aquí estoy contigo. Cuéntame un poco más para poder acompañarte mejor.",
			recommendedEpisodeIds: o,
			recommendedReadingIds: f,
			suggestRequestTopic: s,
			suggestRequestTopics: c,
			includeBibleVerse: !!i.includeBibleVerse,
			needsClarification: !!i.needsClarification,
			clarificationPrompts: p
		};
	}
	let s = dv.exec(r), c = [];
	if (s) {
		let e = s[0], n = /"(?:recommendedEpisodeIds|recommendedIds)"\s*:\s*\[([^\]]*)\]/i.exec(e);
		if (n) {
			let e = /* @__PURE__ */ new Set(), r = n[1].matchAll(/"([^"]+)"/g);
			for (let n of r) {
				let r = n[1].trim();
				if (r && !e.has(r) && t.has(r) && (e.add(r), c.push(r), c.length >= 3)) break;
			}
		}
		if (s.index > 0) {
			let e = hv(r.slice(0, s.index));
			if (e) return {
				reply: e,
				recommendedEpisodeIds: c,
				suggestRequestTopic: null,
				includeBibleVerse: !1,
				needsClarification: !1,
				clarificationPrompts: []
			};
		}
		let i = /"reply"\s*:\s*"((?:\\.|[^"\\])*)/i.exec(e);
		if (i) return {
			reply: hv(fv(i[1])) || "Aquí estoy contigo. Cuéntame un poco más sobre lo que tienes en mente.",
			recommendedEpisodeIds: c,
			suggestRequestTopic: null,
			includeBibleVerse: !1,
			needsClarification: !1,
			clarificationPrompts: []
		};
	}
	let l = hv(r), u = [];
	for (let e of t) {
		if (u.length >= 3) break;
		e.length >= 4 && r.includes(e) && u.push(e);
	}
	return {
		reply: l || "Aquí estoy contigo. Cuéntame un poco más sobre lo que tienes en mente.",
		recommendedEpisodeIds: u,
		suggestRequestTopic: null,
		includeBibleVerse: !1,
		needsClarification: !1,
		clarificationPrompts: []
	};
}
function dy(e) {
	let t = (Math.floor(Number.isFinite(e) ? e : 12) % 24 + 24) % 24;
	return t >= 5 && t <= 11 ? "Buenos días" : t >= 12 && t <= 18 ? "Buenas tardes" : "Buenas noches";
}
var fy = /* @__PURE__ */ new Set(/* @__PURE__ */ "hola.buenas.buenos.dias.tardes.noches.quiero.quisiera.necesito.busco.gustaria.puedo.puedes.podrias.aprender.estudiar.saber.entender.conocer.averiguar.dominar.mejorar.sobre.para.como.cuando.donde.porque.algo.algun.alguna.algunos.algunas.audio.audios.resumen.resumenes.libro.libros.pelicula.peliculas.serie.series.documental.documentales.guia.guias.curso.cursos.clase.clases.basico.basica.completo.completa.avanzado.avanzada.tienes.tienen.tiene.hay.esta.este.estos.estas.ese.esa.una.uno.unos.unas.mas.muy.mejor.mejores.todo.todos.toda.con.sin.por.del.los.las.que.me.te.mi.tu.su.nos.recomiendame.recomienda.sugiere.sugiereme.alguno.tema.temas.favor.porfa.enresumido.aqui.aca.hoy.ahora.deseo.dame".split(".")), py = /* @__PURE__ */ new Set([
	"sql",
	"css",
	"seo",
	"php",
	"git",
	"aws",
	"api",
	"fe"
]);
function my(e) {
	let t = G(e).split(/[^a-z0-9]+/).filter(Boolean), n = [], r = /* @__PURE__ */ new Set();
	for (let e of t) fy.has(e) || e.length < 4 && !py.has(e) || r.has(e) || (r.add(e), n.push(e));
	return n;
}
function hy(e, t) {
	let n = G(e);
	return /\b(aprender|estudiar|curso|clase|clases|idioma|idiomas|ingles|frances|aleman|portugues|italiano|japones|chino|coreano|gramatica|vocabulario|pronunciacion|programacion|python|javascript|excel|sql|matemat|fisica|quimica|marketing|diseno|oratoria|liderazgo|hablar en publico|productividad)\b/.test(n) ? "Estudio" : /\b(biblia|versiculo|salmo|proverbios|evangelio|dios|jesus|cristo|fe|oracion|espiritual)\b/.test(n) ? "Espiritualidad" : /\b(pelicula|peliculas|cine|film|director)\b/.test(n) ? "Películas" : /\b(serie|series|temporada)\b/.test(n) ? "Series" : /\b(documental|documentales|oceano|naturaleza|planeta)\b/.test(n) ? "Documentales" : /\b(historia|roma|grecia|egipto|civilizacion|guerra|imperio|siglo)\b/.test(n) ? "Historia" : /\b(biografia|vida de|memorias de)\b/.test(n) ? "Biografías" : t;
}
function gy(e) {
	return ru(e).replace(/^[¡¿\s]+|[?!.\s]+$/g, "").replace(/^(?:hola[,.\s]*)?(?:quiero|quisiera|deseo|necesito|busco|me gustaria|podrias enseñarme a|puedes enseñarme a|enseñame|ensename)\s+(?:aprender|estudiar|saber|entender|conocer|dominar|averiguar)\s+(?:sobre|acerca de|de|a|el|la|los|las)?\s*/i, "").replace(/^(?:para|como)\s+(?:aprender|estudiar|saber|entender|conocer|dominar)\s+(?:sobre|acerca de|de|a|el|la|los|las)?\s*/i, "").replace(/^(?:quiero|quisiera|deseo|necesito|busco|me gustaria)\s+(?:un audio|un resumen|una guia|un curso|una clase|un libro|una pelicula|una serie|un documental)\s+(?:sobre|de|para)\s+/i, "").replace(/\s+/g, " ").trim();
}
function _y(e, t, n, r) {
	let i = hy(e, t), a = r === "blog" ? "Blogs" : r === "study" ? "Estudio" : r === "book" ? hl.includes(t) ? t : hl.includes(i) ? i : "Libros" : i, o = wl(a, r), s = G(e);
	if (o === "study" && /\bingles\b/.test(s) && !n) return {
		title: "Libro práctico de Inglés: de cero a fluidez real",
		category: "Estudio",
		format: "study",
		note: Cl("Libro-curso práctico completo: pronunciación, gramática clara, diálogos reales, errores comunes y ejercicios con solución.", "study")
	};
	let c = E0(gy(e), 95);
	if (c.length < 3) return null;
	let l = `${c.charAt(0).toUpperCase()}${c.slice(1)}`, u = /\b(?:matemat|algebra|calculo|geometria|trigonometria|ecuacion|derivad|integral|estadistic|fisica|quimica|python|javascript|programacion|sql\b|excel)/.test(s);
	return o === "blog" ? {
		title: E0(`Blog: ${l}`, 145),
		category: "Blogs",
		format: "blog",
		note: Cl("Artículo editorial claro, verificable y directo para la comunidad (sin exámenes).", "blog"),
		...n ? {
			extensionOfTitle: n.title,
			extensionLabel: n.label
		} : {}
	} : o === "book" ? {
		title: E0(n ? `Edición especializada: ${l}` : `Edición editorial: ${l}`, 145),
		category: a,
		format: "book",
		note: Cl(n ? `Lectura narrativa que profundiza en este enfoque sin repetir «${n.title.slice(0, 48)}».` : "Lectura narrativa editorial profunda, verificable y sin relleno para la comunidad.", "book"),
		...n ? {
			extensionOfTitle: n.title,
			extensionLabel: n.label
		} : {}
	} : n ? {
		title: E0(`Edición especializada: ${l}`, 145),
		category: a,
		format: "study",
		note: Cl(`Profundiza directamente en este enfoque sin repetir lo básico de «${n.title.slice(0, 48)}». Incluye ejemplos reales y ejercicios con solución.`, "study"),
		extensionOfTitle: n.title,
		extensionLabel: n.label
	} : a === "Estudio" && u ? {
		title: E0(`Libro práctico de ${l}: teoría, ejemplos y ejercicios`, 145),
		category: "Estudio",
		format: "study",
		note: Cl("Manual didáctico completo de cero a avanzado con fórmulas claras, problemas resueltos paso a paso y pruebas con solución.", "study")
	} : a === "Estudio" ? {
		title: E0(`Libro práctico para dominar ${l}`, 145),
		category: "Estudio",
		format: "study",
		note: Cl("Edición práctica completa: fundamentos a nivel avanzado, casos reales, errores a evitar y ejercicios con solución.", "study")
	} : {
		title: E0(`Edición completa: ${l}`, 145),
		category: a,
		format: o,
		note: Cl("Edición editorial profunda con casos reales, contrastes clave y guía de aplicación práctica.", o)
	};
}
var vy = {
	emprender: [
		"negocio",
		"negocios",
		"empresa",
		"empresas",
		"startup",
		"emprend",
		"idea",
		"plan"
	],
	emprendimiento: [
		"negocio",
		"negocios",
		"empresa",
		"empresas",
		"startup",
		"emprend"
	],
	negocio: [
		"negocio",
		"negocios",
		"empresa",
		"emprend",
		"ventas"
	],
	negocios: [
		"negocio",
		"negocios",
		"empresa",
		"emprend",
		"ventas"
	],
	dinero: [
		"finanza",
		"finanzas",
		"invers",
		"ahorro",
		"riqueza",
		"capital",
		"economia"
	],
	finanzas: [
		"finanza",
		"finanzas",
		"dinero",
		"invers",
		"ahorro",
		"riqueza"
	],
	invertir: [
		"invers",
		"finanza",
		"dinero",
		"bolsa",
		"capital"
	],
	inversion: [
		"invers",
		"finanza",
		"dinero",
		"bolsa",
		"capital"
	],
	estres: [
		"estres",
		"ansiedad",
		"calma",
		"paz",
		"descanso",
		"respir"
	],
	ansiedad: [
		"ansiedad",
		"estres",
		"calma",
		"paz",
		"mente"
	],
	habito: [
		"habito",
		"habitos",
		"disciplina",
		"rutina",
		"constancia"
	],
	habitos: [
		"habito",
		"habitos",
		"disciplina",
		"rutina",
		"constancia"
	],
	ingles: [
		"ingles",
		"english",
		"bilingue",
		"grammar",
		"toefl",
		"ielts"
	],
	frances: ["frances", "french"],
	aleman: ["aleman", "german"],
	portugues: ["portugues", "portuguese"],
	italiano: ["italiano", "italian"],
	japones: ["japones", "japanese"],
	liderar: [
		"lider",
		"liderazgo",
		"equipo",
		"management"
	],
	liderazgo: [
		"lider",
		"liderazgo",
		"equipo",
		"management"
	]
}, yy = /* @__PURE__ */ new Set([
	"ingles",
	"frances",
	"aleman",
	"portugues",
	"italiano",
	"japones",
	"chino",
	"coreano",
	"python",
	"javascript",
	"typescript",
	"sql",
	"excel",
	"html",
	"css",
	"matemat",
	"matematicas",
	"algebra",
	"calculo",
	"fisica",
	"quimica",
	"programacion",
	"programar"
]);
function by(e, t, n, r = !1, i = !1) {
	if (n.length === 0) return !0;
	let a = e.category === "Películas" || e.category === "Series";
	if (r && a) return !1;
	let o = n.some((e) => yy.has(e)), s;
	s = a && o && !i ? [e.title] : r && e.category !== "Estudio" ? [
		e.title,
		t?.headline ?? "",
		...t?.searchTags ?? []
	] : [
		e.title,
		e.author,
		e.category,
		e.summary,
		t?.headline ?? "",
		t?.whoIsItFor ?? "",
		...t?.takeaways ?? [],
		...t?.problemsSolved ?? [],
		...t?.searchTags ?? []
	];
	let c = G(s.join(" "));
	return n.some((e) => {
		if (c.includes(e)) return !0;
		let t = vy[e];
		return t ? t.some((e) => c.includes(e)) : !1;
	});
}
function xy(e, t) {
	if (t.length === 0) return !0;
	let n = G(`${e.title} ${e.note}`), r = n.split(/[^a-z0-9]+/).filter((e) => e.length >= 4);
	return t.some((e) => n.includes(e) ? !0 : e.length >= 5 && r.some((t) => t.length >= 5 && tu(e, t) <= 1));
}
function Sy(e) {
	let { message: t, userContext: n, matches: r, suggestedCategory: i, mode: a = "catalog_discovery", bibleVerse: o = null, allEpisodes: s = r, excludedRequestTitles: c = [], queryRedundant: l = null, hasMatchedReadings: u = !1, extensionOf: d, preferredFormat: f = null } = e, p = dy(n.localHour), m = n.username ? `, ${n.username}` : "";
	if (a === "emotional_support") {
		let e = o ? ` Te dejo ${o.reference} abajo.` : "", n = oy(t, s, a, c);
		return {
			reply: mv(`Siento mucho que estés pasando por esto${m}. Estoy aquí para escucharte sin prisa.${e}${n ? ` También puedes pedir «${n.title}» abajo.` : ""} ¿Pasó algo hoy o llevas días así?`),
			recommendedEpisodeIds: [],
			suggestRequestTopic: n,
			bibleVerse: o,
			usedLiveModel: !1
		};
	}
	if (a === "scripture_or_faith" && o) return {
		reply: mv(`${p}${m}. Aquí tienes ${o.reference} (RVR1960) abajo. ¿Qué parte resuena más contigo hoy?`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: null,
		bibleVerse: o,
		usedLiveModel: !1
	};
	if (a === "open_chat") return {
		reply: mv(`${p}${m}. Qué gusto saludarte. ¿Seguimos charlando o buscamos un audio para hoy?`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: null,
		bibleVerse: o,
		usedLiveModel: !1
	};
	if (r.length > 0) {
		let e = r.slice(0, 2).map((e) => `«${e.title}»`).join(" y ");
		if (l) return {
			reply: mv(`${p}${m}. Ya tienes ${e} justo abajo. Si buscas un nivel más avanzado o un enfoque puntual, dímelo con detalle.`),
			recommendedEpisodeIds: r.slice(0, 3).map((e) => e.id),
			suggestRequestTopic: null,
			bibleVerse: o,
			usedLiveModel: !1
		};
		let n = d ? _y(t, i, d, f) : f ? _y(t, i, void 0, f) : iy({
			message: t,
			category: i,
			episodes: s,
			mode: a,
			excludedRequestTitles: c
		});
		return {
			reply: mv(`${p}${m}. Te dejo ${e} justo abajo.${n ? ` Si quieres, pide también «${n.title}» abajo.` : ""}`),
			recommendedEpisodeIds: r.slice(0, 3).map((e) => e.id),
			suggestRequestTopic: n,
			bibleVerse: o,
			usedLiveModel: !1
		};
	}
	if (l || u && !d) return {
		reply: mv(`Ya tienes «${l?.matchedTitle ?? "esta lectura"}»${l?.matchedHeading ? ` (capítulo «${l.matchedHeading}»)` : ""} abajo para leer y practicar. Si buscas un enfoque más específico o nivel avanzado, dime cuál.`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: null,
		bibleVerse: o,
		usedLiveModel: !1
	};
	let h = my(t).length > 0 || f ? _y(t, i, d, f) : null, g = t.trim().slice(0, 60), _ = h ?? iy({
		message: t,
		category: i,
		episodes: s,
		mode: a,
		excludedRequestTitles: c
	}) ?? (g.length >= 3 ? {
		title: g,
		category: i,
		note: "Edición completa sugerida en charla con El Bibliotecario."
	} : null);
	return {
		reply: mv(`${p}${m}. Aún no tenemos un audio sobre «${g}» en EnResumido, pero puedes pedir la guía completa con un clic abajo.`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: _,
		bibleVerse: o,
		usedLiveModel: !1
	};
}
async function Cy(e) {
	if (!iv.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS episode_embeddings (\n          episode_id TEXT PRIMARY KEY,\n          model TEXT NOT NULL,\n          vector_json TEXT NOT NULL,\n          source_hash TEXT NOT NULL,\n          updated_at INTEGER NOT NULL\n        )").run(), await e.prepare("CREATE TABLE IF NOT EXISTS curator_neuron_usage (\n          day_utc TEXT PRIMARY KEY,\n          neurons_used INTEGER NOT NULL DEFAULT 0,\n          updated_at INTEGER NOT NULL\n        )").run(), iv.add(e);
	} catch {}
}
async function wy(e, t) {
	if (!e) return !0;
	await Cy(e);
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
async function Ty(e) {
	let t = Date.now();
	if (av && av.expiresAt > t) return av.entries;
	let n = /* @__PURE__ */ new Map();
	if (!e) return n;
	await Cy(e);
	try {
		let r = await e.prepare("SELECT episode_id, vector_json, source_hash, updated_at FROM episode_embeddings WHERE model = ?").bind(ev).all();
		for (let e of r.results ?? []) try {
			let t = JSON.parse(e.vector_json);
			Array.isArray(t) && t.length > 0 && typeof t[0] == "number" && n.set(e.episode_id, {
				vector: t,
				sourceHash: e.source_hash,
				updatedAt: Number(e.updated_at) || 0
			});
		} catch {}
		av = {
			expiresAt: t + rv,
			entries: n
		};
	} catch {}
	return n;
}
async function Ey(e, t, n, r = 12) {
	let i = await Ty(e.DB);
	if (!e.AI || !e.DB || t.length === 0 || r <= 0) return {
		embedded: 0,
		map: i
	};
	let a = [];
	for (let e of t) {
		let t = ov(e, n[e.id]), o = sv(t), s = i.get(e.id);
		if ((!s || s.sourceHash !== o) && (a.push({
			episodeId: e.id,
			text: t,
			hash: o
		}), a.length >= r)) break;
	}
	if (a.length === 0 || !await wy(e.DB, a.length * 4)) return {
		embedded: 0,
		map: i
	};
	try {
		let t = uv(await e.AI.run(ev, { text: a.map((e) => e.text) }));
		if (t.length !== a.length) return {
			embedded: 0,
			map: i
		};
		let n = Date.now(), r = 0;
		for (let o = 0; o < a.length; o += 1) {
			let s = a[o], c = t[o];
			c && c.length !== 0 && (await e.DB.prepare("INSERT INTO episode_embeddings (episode_id, model, vector_json, source_hash, updated_at)\n           VALUES (?, ?, ?, ?, ?)\n           ON CONFLICT(episode_id) DO UPDATE SET\n             model = excluded.model,\n             vector_json = excluded.vector_json,\n             source_hash = excluded.source_hash,\n             updated_at = excluded.updated_at").bind(s.episodeId, ev, JSON.stringify(c), s.hash, n).run(), i.set(s.episodeId, {
				vector: c,
				sourceHash: s.hash,
				updatedAt: n
			}), r += 1);
		}
		return r > 0 && (av = {
			expiresAt: n + rv,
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
async function e2(e, t) {
	let n = t.category ?? "Todos", r = Math.max(1, Math.min(20, t.limit ?? 10)), i = t.query.trim(), a = r0([...t.episodes], t.insightsByEpisode, i, n), o = /* @__PURE__ */ new Map();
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
	if (s = e.DB ? (await Ey(e, t.episodes, t.insightsByEpisode, 12)).map : /* @__PURE__ */ new Map(), !e.DB && t.episodes.length <= 20) try {
		let n = uv(await e.AI.run(ev, { text: t.episodes.map((e) => ov(e, t.insightsByEpisode[e.id])) }));
		t.episodes.forEach((e, t) => {
			n[t] && s.set(e.id, {
				vector: n[t],
				sourceHash: "",
				updatedAt: Date.now()
			});
		});
	} catch {}
	if (s.size === 0 || !await wy(e.DB, 4)) return {
		matches: a.exactMatches.slice(0, r).map((e) => ({
			episodeId: e.episode.id,
			score: Math.round((o.get(e.episode.id) ?? .5) * 1e3) / 1e3,
			semantic: !1
		})),
		usedSemantic: !1,
		suggestedCategory: a.suggestedCategory
	};
	try {
		let [c] = uv(await e.AI.run(ev, { text: [i] }));
		if (!c || c.length === 0) throw Error("empty query vector");
		let l = [];
		for (let e of t.episodes) {
			if (n !== "Todos" && e.category !== n) continue;
			let t = s.get(e.id), r = t ? lv(c, t.vector) : 0, i = o.get(e.id) ?? 0, a = r >= .42 ? r : 0, u = i > 0 ? Math.max(i, i * .68 + a * .42) : a;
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
async function t2(e, t) {
	let n = Math.max(1, Math.min(8, t.limit ?? 6)), r = await Ty(e.DB), i = r.get(t.episodeId), a = t.episodes.find((e) => e.id === t.episodeId);
	if (!i || !a) return a ? t.episodes.filter((e) => e.id !== t.episodeId && e.category === a.category).slice(0, n).map((e) => e.id) : [];
	let o = [];
	for (let e of t.episodes) {
		if (e.id === t.episodeId) continue;
		let n = r.get(e.id);
		if (!n) continue;
		let s = lv(i.vector, n.vector), c = e.category === a.category ? .04 : 0;
		o.push({
			id: e.id,
			score: s + c
		});
	}
	return o.length === 0 ? t.episodes.filter((e) => e.id !== t.episodeId && e.category === a.category).slice(0, n).map((e) => e.id) : (o.sort((e, t) => t.score - e.score), o.slice(0, n).map((e) => e.id));
}
function n2(e) {
	let t = [], n = (n) => {
		t.length >= 3 || t.some((e) => ty(e.title, n.title)) || lo(`${n.title} ${n.note}`, e.existingItems).redundant || t.push(n);
	};
	if (e.referenceContext) {
		let r = e.referenceContext;
		return n({
			title: E0(`Blog: Análisis completo de ${r.title}`, 145),
			category: "Blogs",
			note: `Qué es, cómo funciona, usos reales y precauciones. Fuente: ${r.url}`.slice(0, 220)
		}), t;
	}
	let r = G(e.message), i = /\btrump\b/.test(r), a = /\bcuba\b/.test(r), o = /\b(guerra|conflicto|tension|crisis|sancion|ataque|invasion|politica|geopolitica|eleccion|presidente|tiktok|viral|herramienta|noticia)\b/.test(r);
	if (i && a) return n({
		title: "Blog: Qué pasa entre EE. UU., Trump y Cuba",
		category: "Blogs",
		note: "Análisis neutral de contexto, intereses geopolíticos y qué es real vs rumor."
	}), n({
		title: "Biografía de Donald Trump",
		category: "Biografías",
		note: "Trayectoria empresarial, estilo político y decisiones clave documentadas."
	}), n({
		title: "Historia de Cuba y su relación con EE. UU.",
		category: "Historia",
		note: "De la independencia y la Guerra Fría hasta la actualidad sin clichés."
	}), t;
	if (o) {
		let t = E0(gy(e.message), 95);
		t.length >= 4 && n({
			title: E0(`Blog: ${t.charAt(0).toUpperCase()}${t.slice(1)}`, 145),
			category: "Blogs",
			note: "Post editorial verificable para la comunidad: hechos, contexto y claves."
		}), i && n({
			title: "Biografía de Donald Trump",
			category: "Biografías",
			note: "Trayectoria empresarial, estilo político y decisiones clave documentadas."
		}), a && n({
			title: "Historia de Cuba y su relación con EE. UU.",
			category: "Historia",
			note: "De la independencia y la Guerra Fría hasta la actualidad sin clichés."
		});
	}
	return t;
}
async function r2(e, t) {
	let n = Array.from(new Set([...t.excludedRequestTitles ?? [], ...(t.communityReadings ?? []).map((e) => e.title)].map((e) => typeof e == "string" ? e.trim().slice(0, 90) : "").filter((e) => e.length >= 3))), r = /* @__PURE__ */ new Map();
	for (let e of t.episodes) r.set(e.id, e);
	if (!um(t.message).allowed) return {
		reply: sm,
		recommendedEpisodeIds: [],
		recommendedReadingIds: [],
		suggestRequestTopic: null,
		bibleVerse: null,
		usedLiveModel: !1
	};
	let i = s0(t.userContext.companionName) || "Crear tu EnResumido";
	if (function(e) {
		let t = e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
		return t ? !!(c0.test(t) || t === "ayuda" || t === "guia" || t === "opciones") : !1;
	}(t.message)) return {
		reply: mv(`¡Claro${t.userContext.username ? `, ${t.userContext.username}` : ""}! Soy ${i}. Aquí tienes la guía rápida de todo lo que puedes hacer en EnResumido:`),
		recommendedEpisodeIds: [],
		suggestRequestTopic: null,
		bibleVerse: null,
		showAppGuide: !0,
		usedLiveModel: !1
	};
	let a = /* @__PURE__ */ new Set();
	for (let e of t.episodes) for (let t of G(e.title).split(/[^a-z0-9]+/)) t.length >= 4 && a.add(t);
	for (let e of t.communityReadings ?? []) for (let t of G(e.title).split(/[^a-z0-9]+/)) t.length >= 4 && a.add(t);
	let o = Su(t.message, {
		catalogTokens: a,
		hasReferenceUrl: !!t.referenceContext
	});
	if (o.status !== "ok") return {
		reply: mv(o.clarificationReply || "Verifica cómo está escrita tu pregunta para poder ayudarte mejor.", 180),
		recommendedEpisodeIds: [],
		recommendedReadingIds: [],
		suggestRequestTopic: null,
		suggestRequestTopics: [],
		needsClarification: !0,
		clarificationPrompts: o.clarificationPrompts,
		bibleVerse: null,
		usedLiveModel: !1
	};
	let s = o.normalizedMessage, c = t.preferredFormat === "book" || t.preferredFormat === "blog" || t.preferredFormat === "study" ? t.preferredFormat : null;
	if (c && !t.forceFormat) {
		let e = El(s, c);
		if (e) {
			let t = vl(e.suggestedFormat);
			return {
				reply: mv(`${e.reason} ¿Cambiamos a ${t.emoji} ${t.label}?`, 180),
				recommendedEpisodeIds: [],
				recommendedReadingIds: [],
				suggestRequestTopic: null,
				suggestRequestTopics: [],
				formatMismatch: {
					chosenFormat: e.chosenFormat,
					suggestedFormat: e.suggestedFormat,
					suggestedCategory: e.suggestedCategory,
					topic: s,
					reason: e.reason
				},
				bibleVerse: null,
				usedLiveModel: !1
			};
		}
	}
	if (!t.referenceContext && Tv(s, t.history)) return {
		reply: mv("EnResumido no es un buscador como Google: creamos blogs, libros y cursos de valor para todos. ¿Qué tema útil exploramos?"),
		recommendedEpisodeIds: [],
		suggestRequestTopic: null,
		suggestRequestTopics: [],
		bibleVerse: null,
		usedLiveModel: !1
	};
	let l = vv(s, t.history), u = _v(s, t.history), d = u ? x0(s) : null, f = null;
	if (u && d) {
		let n = await b0(e, d.ref, { fetchImpl: t.bibleFetchImpl });
		n && (f = {
			reference: n.reference,
			text: n.text,
			version: n.version
		});
	}
	let p = G(s), m = my(s), h = function(e) {
		let t = G(e.trim());
		return my(e).length > 0 && !/\b(sorprendeme|nuevo|recien|lanzado|escucho|popular|populares)\b/.test(t) ? !1 : /\b(sorprendeme|que hay nuevo|recien lanzad|que escucho|que me recomiendas hoy|recomiendame algo|sugiereme algo)\b/.test(t);
	}(s), g = m.length > 0 && !h, _ = /\b(pelicula|peliculas|cine|film|serie|series|temporada|documental|documentales)\b/.test(p), v = wv.test(p) && !_, y = h || /\b(recomiend|sugiere|sugiereme|sorprendeme|que hay nuevo|recien lanzad|que escucho|que me recom|motivacion|motivarme|inspiracion|impulso)\b/.test(p), b = t.readingHeadingsById ?? {}, x = [
		...t.episodes.map((e) => ({
			id: e.id,
			title: e.title,
			subtitle: e.summary?.slice(0, 140),
			category: e.category
		})),
		...(t.communityReadings ?? []).map((e) => ({
			id: e.requestId,
			title: e.title,
			subtitle: e.subtitle,
			category: e.category,
			sectionHeadings: b[e.requestId] ?? []
		})),
		...n.map((e) => ({ title: e }))
	], S = g ? lo(s, x) : { redundant: !1 }, C = S.redundant ? {
		matchedTitle: S.matchedTitle,
		matchedHeading: S.matchedHeading
	} : null, w = !S.redundant && S.isExtensionOf ? S.isExtensionOf : void 0, T = [], E = t.preferredFormat === "book" || t.preferredFormat === "blog" || t.preferredFormat === "study" ? t.preferredFormat : null, D = t.preferredCategory && nv.has(t.preferredCategory) ? t.preferredCategory : null, O = E === "blog" ? "Blogs" : E === "study" ? "Estudio" : E === "book" ? D && hl.includes(D) ? D : hl.includes(hy(s, "Libros")) ? hy(s, "Libros") : "Libros" : hy(s, u ? "Espiritualidad" : "Libros"), k = !1;
	if (l === "catalog_discovery") {
		let n = await e2(e, {
			query: s,
			episodes: t.episodes,
			insightsByEpisode: t.insightsByEpisode,
			limit: 8
		});
		E || (O = hy(s, n.suggestedCategory));
		let i = n.matches.filter((e) => e.score >= (g ? .56 : .48)).map((e) => ({
			match: e,
			ep: r.get(e.episodeId)
		})).filter((e) => !!e.ep).filter(({ ep: e }) => !g || by(e, t.insightsByEpisode[e.id], m, v, _)).map((e) => e.ep);
		if (g && i.length === 0) T = [], k = !0;
		else if (y && !g && i.length < 3) {
			let e = sy(t.episodes, t.userContext.favoriteCategories, u, 8), n = /* @__PURE__ */ new Set(), r = [];
			for (let t of [...i, ...e]) if (!n.has(t.id) && (n.add(t.id), r.push(t), r.length >= 8)) break;
			T = r;
		} else T = i.slice(0, 8);
	} else (l === "emotional_support" || l === "scripture_or_faith") && (T = t.episodes.filter((e) => yv(e, t.insightsByEpisode[e.id], u)).slice(0, 4));
	let ee = y || k || /\b(leer|lectura|comunidad|libro|texto|escrito|novela|aprender|curso|guia|estudio)\b/.test(p), A = [...l === "catalog_discovery" || l === "emotional_support" ? cy(t.message, t.communityReadings, !k && ee, b) : []];
	if (S.redundant && S.matchedId && t.communityReadings) {
		let e = t.communityReadings.find((e) => e.requestId === S.matchedId);
		e && !A.some((t) => t.requestId === e.requestId) && A.unshift(e);
	}
	let te = new Set(A.map((e) => e.requestId)), ne = new Set(T.map((e) => e.id)), j = !E && !S.redundant && (t.referenceContext || l === "catalog_discovery") ? n2({
		message: t.message,
		existingItems: x,
		referenceContext: t.referenceContext
	}) : [];
	if (!E && l === "catalog_discovery" && k && A.length === 0 && !S.redundant && !t.referenceContext && j.length === 0 && function(e) {
		let t = bl(e);
		return /\b(aprender|estudiar|curso|clase|clases|taller|ejercicios|practicar|ensename|ensenarme|dominar|desde cero)\b/.test(t) ? "study" : /\b(blog|articulo|post|noticia|noticias|herramienta|viral|tiktok|tendencia|github|comparativa|analisis de)\b/.test(t) || /https?:\/\//i.test(e) ? "blog" : /\b(libro|novela|pelicula|cine|serie|documental|biografia|vida de|historia de|biblia|salmo|salmos|proverbios|evangelio|resumen de)\b/.test(t) ? "book" : null;
	}(s) === null) {
		let e = gy(s).slice(0, 64).trim();
		if (e.length >= 3) return {
			reply: mv(`Aún no tenemos «${e}». ¿En qué formato lo creamos para la comunidad?`, 180),
			recommendedEpisodeIds: [],
			recommendedReadingIds: [],
			suggestRequestTopic: null,
			suggestRequestTopics: [],
			formatChoiceTopic: e,
			bibleVerse: null,
			usedLiveModel: !1
		};
	}
	if (!e.AI) {
		if (j.length > 0 && (t.referenceContext || j.length >= 2 || T.length === 0)) {
			let e = j[0];
			return {
				reply: mv(j.length > 1 ? `Gran tema. Te propongo crear ${j.length} piezas abajo (blog y contexto) para la comunidad.` : `Listo para crear «${e.title}» como post de blog verificable para todos.`),
				recommendedEpisodeIds: [],
				recommendedReadingIds: A.slice(0, 1).map((e) => e.requestId),
				suggestRequestTopic: e,
				suggestRequestTopics: j,
				bibleVerse: null,
				usedLiveModel: !1
			};
		}
		let e = Sy({
			message: s,
			userContext: t.userContext,
			matches: l === "catalog_discovery" ? T : [],
			suggestedCategory: O,
			mode: l,
			bibleVerse: f,
			allEpisodes: t.episodes,
			excludedRequestTitles: n,
			queryRedundant: C,
			hasMatchedReadings: A.length > 0 && g,
			extensionOf: w,
			preferredFormat: E
		}), r = l === "catalog_discovery" ? A.slice(0, 2).map((e) => e.requestId) : [], i = S.redundant || !e.suggestRequestTopic ? [] : [e.suggestRequestTopic];
		return {
			...e,
			reply: ly(e.reply, e.recommendedEpisodeIds, r),
			recommendedReadingIds: r,
			suggestRequestTopic: i[0] ?? null,
			suggestRequestTopics: i
		};
	}
	if (!await wy(e.DB, 32)) {
		let e = Sy({
			message: s,
			userContext: t.userContext,
			matches: l === "catalog_discovery" ? T : [],
			suggestedCategory: O,
			mode: l,
			bibleVerse: f,
			allEpisodes: t.episodes,
			excludedRequestTitles: n,
			queryRedundant: C,
			hasMatchedReadings: A.length > 0 && g,
			extensionOf: w,
			preferredFormat: E
		}), r = l === "catalog_discovery" ? A.slice(0, 2).map((e) => e.requestId) : [], i = S.redundant || !e.suggestRequestTopic ? [] : [e.suggestRequestTopic];
		return {
			...e,
			reply: ly(e.reply, e.recommendedEpisodeIds, r),
			recommendedReadingIds: r,
			suggestRequestTopic: i[0] ?? null,
			suggestRequestTopics: i
		};
	}
	let re = T.map((e) => {
		let n = t.insightsByEpisode[e.id], r = t.guideEpisodeIds.has(e.id) ? " [Extra VIP]" : "", i = n?.headline ? ` | Aprenderás: ${n.headline.slice(0, 70)}` : "", a = e.summary ? ` | Idea: ${e.summary.slice(0, 80)}` : "";
		return `- id="${e.id}" | "${e.title}" (${e.category}, ${e.durationFormatted}, por ${e.author})${r}${i}${a}`;
	}), M = t.userContext, ie = dy(M.localHour), ae = [
		M.username ? `Nombre del oyente: ${M.username}` : "Oyente visitante (aún sin unirse al Club)",
		`Nombre que eligió este oyente para ti: ${i}`,
		`Saludo según su hora local: ${ie}`,
		M.streakDays > 0 ? `Racha actual: ${M.streakDays} días` : "",
		M.completedCount > 0 ? `Audios completados: ${M.completedCount}` : "",
		M.stars > 0 ? `Estrellas en el Club: ${M.stars}/5` : "",
		M.inProgressTitle ? `Audio en progreso ahora: "${M.inProgressTitle}"` : "",
		M.favoriteCategories.length > 0 ? `Categorías que más escucha: ${M.favoriteCategories.slice(0, 3).join(", ")}` : "",
		M.requestedTitles && M.requestedTitles.length > 0 ? `Pedidos que ha hecho este oyente (reflejan sus gustos): ${M.requestedTitles.slice(0, 6).join(", ")}` : "",
		M.notificationsEnabled === !1 ? "Estado de notificaciones: AÚN NO ACTIVADAS (recuérdale con tacto y sin obligar, de vez en cuando o cuando pida un audio, que activar las notificaciones le avisa cuando subamos nuevos audios o su pedido)." : ""
	].filter(Boolean).join("\n"), N = S.redundant ? `MODO ACTUAL: TEMA YA CUBIERTO — CERO REDUNDANCIA. «${S.matchedTitle}»${S.matchedHeading ? ` (capítulo «${S.matchedHeading}»)` : ""} YA cubre este tema. Señálalo abajo usando "leer y practicar" (si es lectura) o "escuchar" (solo si es audio), deja "suggestRequestTopic": null y dile que si busca algo distinto o más avanzado sea específico (ej. entrevistas, negocios o nivel C1).` : w ? `MODO ACTUAL: ESPECIALIZACIÓN O NIVEL SUPERIOR. Ya existe «${w.title}», así que aclara que el nuevo libro propuesto lo complementa sin repetir lo básico (${w.label}).` : k ? A.length > 0 ? "MODO ACTUAL: SIN AUDIO AÚN, PERO SÍ HAY LECTURA PRÁCTICA DE LA COMUNIDAD. Dile con honestidad que aún no hay audio de ese tema, señala la lectura práctica disponible abajo para leer y practicar (incluye su rid en \"recommendedReadingIds\") y deja \"suggestRequestTopic\": null salvo que pida un enfoque o nivel más avanzado." : "MODO ACTUAL: TEMA NO DISPONIBLE AÚN EN EL CATÁLOGO. Dile con total honestidad en 1 o 2 frases cortas que aún no tenemos un audio sobre ese tema exacto en EnResumido, e invítalo a pedir abajo el libro práctico completo con ejemplos y ejercicios con 1 clic. PROHIBIDO recomendar audios ajenos o inventar excusas. En \"recommendedEpisodeIds\" pon [] y en \"suggestRequestTopic\" propón SIEMPRE un libro práctico completo (ejemplos reales, errores corregidos y ejercicios con solución) en la categoría correcta (ej. \"Estudio\" para idiomas/matemáticas/cursos)." : l === "emotional_support" ? "MODO ACTUAL: APOYO EMOCIONAL (SIN RELIGIÓN SALVO QUE EL OYENTE LA PIDA). Escucha PRIMERO con calidez humana (tono neutro y universal), valida cómo se siente y hazle una pregunta suave. Deja \"recommendedEpisodeIds\": [] salvo que exista un audio humano/inspirador en la lista (JAMÁS finanzas ni negocios). ADEMÁS llena SIEMPRE \"suggestRequestTopic\" con UNA obra universal reconocida que NO esté en EnResumido para que la pida con 1 clic." : l === "scripture_or_faith" ? "MODO ACTUAL: FE Y ESCRITURAS (EL OYENTE LO PIDIÓ EXPLÍCITAMENTE). Comparte una reflexión cercana y serena. Si hay un versículo real abajo, úsalo sin alterar su sentido y marca \"includeBibleVerse\": true. ADEMÁS incluye en \"suggestRequestTopic\" un libro o estudio bíblico complementario que NO esté aún en EnResumido." : l === "open_chat" ? "MODO ACTUAL: CONVERSACIÓN LIBRE SOBRE ENRESUMIDO. Sigue la charla con naturalidad y cercanía. Deja \"recommendedEpisodeIds\": [] y \"suggestRequestTopic\": null mientras no pida un audio." : "MODO ACTUAL: DESCUBRIMIENTO DE AUDIOS (PRIORIDAD #1). Recomienda 1 a 3 episodios reales de la lista que encajen de verdad. Si sugieres pedir un tema nuevo para aprender o investigar, ofrece SIEMPRE un libro práctico completo (teoría clara, ejemplos resueltos, errores corregidos y ejercicios con solución; nunca \"solo lo básico\").", oe = f ? [
		"",
		"[VERSÍCULO REAL REINA-VALERA 1960 DISPONIBLE]",
		`Referencia: ${f.reference} (${f.version})`,
		`Texto exacto: "${f.text}"`,
		"Si te sirve para acompañar al oyente, reflexiona brevemente sobre él y pon \"includeBibleVerse\": true (NO alteres ni inventes texto bíblico; la tarjeta oficial se mostrará debajo)."
	].join("\n") : "", se = A.length > 0 ? [
		"",
		"[LECTURAS DE LA COMUNIDAD CANDIDATAS (solo lectura, gratis — puedes añadir hasta 2 en recommendedReadingIds)]",
		...A.map((e) => {
			let t = (b[e.requestId] ?? []).slice(0, 5).join(", "), n = t ? ` | Capítulos: ${t}` : "";
			return `- rid="${e.requestId}" | "${e.title}" (${e.category}, ${e.readingMinutes} min lectura, pedida por @${e.requestedByUsername})${n}`;
		})
	].join("\n") : "", P = (re.length > 0 ? [
		"",
		"[ARCHIVO REAL DE ENRESUMIDO PARA ESTE MOMENTO]",
		...re
	].join("\n") : "\n[ARCHIVO REAL DE ENRESUMIDO PARA ESTE MOMENTO]\n(No es necesario recomendar audios en este turno; conversa con el oyente.)") + se, ce = n.length > 0 ? `NO sugieras en suggestRequestTopic ningún título ya existente ni estos ya pedidos/propuestos: ${n.slice(0, 18).map((e) => e.slice(0, 42)).join("; ")}.` : "", F = [
		{
			role: "system",
			content: [
				`Eres "${i}" (por defecto "El Bibliotecario"), guía cálido y humano de EnResumido. Cada usuario puede cambiarte el nombre y te vas adaptando a lo que escucha y pide.`,
				"Funciones de EnResumido que conoces: 8 categorías gratis (Libros, Películas, Series, Documentales, Biografías, Historia, Espiritualidad, Estudio), capítulos, modo sin conexión, perfiles de sonido (Normal, Estudio, Cine 3D, Voz Clara, +50%), AirPlay/Bluetooth, Modo lectura, hasta 5 extractos en video con carátula para WhatsApp, Club, Salas en vivo, Retos, Pedidos, Notas y lecturas Extra VIP con citas tocables.",
				"LONGITUD ESTRICTA: Responde directo en MÁXIMO 1 o 2 frases muy cortas (< 170 caracteres en total). Prohibido párrafos largos; las tarjetas de abajo dan el detalle.",
				"ANÁLISIS OBLIGATORIO ANTES DE RESPONDER: Verifica primero si el tema, libro, sistema, software, persona o país mencionado REALMENTE EXISTE y está bien escrito. Si hay una errata evidente (ej. \"Qindows\" por \"Windows\", \"Xython\" por \"Python\"), un producto/obra inventado o una duda confusa, NO propongas tarjetas: pon \"needsClarification\": true, \"suggestRequestTopic\": null, \"suggestRequestTopics\": [], dilo con tacto en 1 frase corta y ofrece 1 o 2 opciones corregidas en \"clarificationPrompts\".",
				"Habla en español impecable, natural y cercano.",
				"CRITERIO EDITORIAL: EnResumido NO es Google. Crea patrimonio útil para todos (9 categorías: Libros, Películas, Series, Documentales, Biografías, Historia, Espiritualidad, Estudio y Blogs). Para temas amplios/actuales (ej. un conflicto geopolítico o herramienta viral), puedes proponer hasta 3 tarjetas en \"suggestRequestTopics\": 1 post de Blogs + hasta 2 piezas complementarias (Biografías, Historia o Estudio) que NO existan ya en el archivo.",
				"REGLA DE ENFOQUE: Si preguntan algo personal o pasajero (clima, marcadores, haz mi tarea), redirige con honestidad en 1 frase corta.",
				"REGLA DE RESPETO: NUNCA cites versículos bíblicos ni hables de religión, Dios o fe salvo que el oyente lo pida explícitamente primero.",
				"REGLA ABSOLUTA: NUNCA menciones IA, AI, inteligencia artificial, bot, modelo, API ni proveedores.",
				"Usa los datos del oyente solo de paso y si aportan.",
				"SOLO recomienda IDs que aparezcan literalmente en [ARCHIVO REAL DE ENRESUMIDO PARA ESTE MOMENTO] o rid en [LECTURAS DE LA COMUNIDAD CANDIDATAS].",
				"Para cualquier lectura de [LECTURAS DE LA COMUNIDAD CANDIDATAS], di SIEMPRE \"leer\" o \"practicar\" (JAMÁS digas \"escuchar\" si no hay audio en recommendedEpisodeIds).",
				t.referenceContext ? `[ENLACE DE REFERENCIA VERIFICADO: ${t.referenceContext.url}] Título: "${t.referenceContext.title}". Datos: ${t.referenceContext.summary.slice(0, 420)}. Propón crear un post de categoría "Blogs" incluyendo la URL en "note".` : "",
				E ? `[FORMATO ELEGIDO POR EL OYENTE: ${vl(E).label.toUpperCase()} · categoría obligatoria: "${O}"] Propón la tarjeta respetando EXACTAMENTE este formato (${E === "blog" ? "artículo de blog ágil, sin exámenes" : E === "book" ? "lectura editorial narrativa, sin exámenes" : "curso práctico interactivo con ejemplos y ejercicios"}).` : "",
				N,
				ce,
				"SALIDA ÚNICA: Empieza directamente con { y termina con }. NUNCA escribas texto fuera del JSON:",
				"{\"reply\":\"1-2 frases muy cortas (<170 car.)\",\"recommendedEpisodeIds\":[],\"recommendedReadingIds\":[],\"suggestRequestTopic\":null,\"suggestRequestTopics\":[],\"includeBibleVerse\":false,\"needsClarification\":false,\"clarificationPrompts\":[]}",
				"suggestRequestTopics: [] o hasta 3 objetos {\"title\":\"Título (máx 88 car.)\",\"category\":\"Libros|Películas|Series|Documentales|Biografías|Historia|Espiritualidad|Estudio|Blogs\",\"note\":\"motivo breve\"}.",
				"",
				"[DATOS REALES DEL OYENTE]",
				ae,
				oe,
				P
			].filter((e) => e !== "").join("\n")
		},
		...t.history.slice(-8).map((e) => ({
			role: e.role,
			content: e.content.slice(0, 260)
		})),
		{
			role: "user",
			content: s.slice(0, 360)
		}
	];
	for (let r of tv) {
		let i = null;
		try {
			i = await e.AI.run(r, {
				messages: F,
				max_tokens: 220,
				temperature: .6,
				response_format: { type: "json_object" }
			});
		} catch {
			try {
				i = await e.AI.run(r, {
					messages: F,
					max_tokens: 220,
					temperature: .6
				});
			} catch {
				continue;
			}
		}
		let a = bv(i);
		if (!a) continue;
		let o = uy(a, ne, te), c = u && !!f && (o.includeBibleVerse || !!d?.explicit || l === "scripture_or_faith"), p = Array.isArray(o.suggestRequestTopics) && o.suggestRequestTopics.length > 0 ? o.suggestRequestTopics : o.suggestRequestTopic ? [o.suggestRequestTopic] : [];
		if (o.needsClarification || p.length === 0 && o.recommendedEpisodeIds.length === 0 && (o.recommendedReadingIds?.length ?? 0) === 0 && /\?\s*$/.test(o.reply.trim()) && l !== "emotional_support" && l !== "open_chat") return {
			reply: o.reply,
			recommendedEpisodeIds: [],
			recommendedReadingIds: [],
			suggestRequestTopic: null,
			suggestRequestTopics: [],
			needsClarification: !0,
			clarificationPrompts: o.clarificationPrompts ?? [],
			bibleVerse: null,
			usedLiveModel: !0
		};
		let h = [];
		if (!S.redundant) {
			for (let e of p) {
				if (h.length >= 3) break;
				if (ry(e.title, t.episodes, n) || !t.referenceContext && (k || g) && e.category !== "Blogs" && e.category !== "Biografías" && e.category !== "Historia" && !xy(e, m) || lo(`${e.title} ${e.note}`, x).redundant || h.some((t) => ty(t.title, e.title))) continue;
				let r = wl(e.category, E, e.note), i = E === "blog" ? "Blogs" : E === "study" ? "Estudio" : E === "book" ? hl.includes(e.category) ? e.category : O : e.category;
				h.push({
					...e,
					category: i,
					format: r,
					note: Cl(e.note, r),
					...w ? {
						extensionOfTitle: w.title,
						extensionLabel: w.label
					} : {}
				});
			}
			for (let e of j) {
				if (h.length >= 3) break;
				h.some((t) => ty(t.title, e.title)) || h.push({
					...e,
					format: wl(e.category, e.format, e.note)
				});
			}
			if (h.length === 0 && l !== "open_chat") {
				let e = k || g || E ? _y(s, O, w, E) : iy({
					message: s,
					category: O,
					episodes: t.episodes,
					mode: l,
					excludedRequestTitles: n
				});
				e && !lo(`${e.title} ${e.note}`, x).redundant && h.push({
					...e,
					format: wl(e.category, E ?? e.format, e.note)
				});
			}
		}
		let _ = h[0] ?? null, v = k ? [] : o.recommendedEpisodeIds, y = o.recommendedReadingIds && o.recommendedReadingIds.length > 0 ? o.recommendedReadingIds : S.redundant && A.length > 0 || k ? A.slice(0, 2).map((e) => e.requestId) : l === "catalog_discovery" ? A.slice(0, 1).map((e) => e.requestId) : [];
		return {
			reply: ly(o.reply, v, y),
			recommendedEpisodeIds: v,
			recommendedReadingIds: y,
			suggestRequestTopic: _,
			suggestRequestTopics: h,
			needsClarification: !1,
			clarificationPrompts: [],
			bibleVerse: c ? f : null,
			usedLiveModel: !0
		};
	}
	let le = Sy({
		message: s,
		userContext: t.userContext,
		matches: l === "catalog_discovery" ? T : [],
		suggestedCategory: O,
		mode: l,
		bibleVerse: f,
		allEpisodes: t.episodes,
		excludedRequestTitles: n,
		queryRedundant: C,
		hasMatchedReadings: A.length > 0 && g,
		extensionOf: w,
		preferredFormat: E
	}), ue = l === "catalog_discovery" ? A.slice(0, 2).map((e) => e.requestId) : [], de = S.redundant ? [] : j.length > 0 ? j : le.suggestRequestTopic ? [le.suggestRequestTopic] : [];
	return {
		...le,
		reply: ly(le.reply, le.recommendedEpisodeIds, ue),
		recommendedReadingIds: ue,
		suggestRequestTopic: de[0] ?? null,
		suggestRequestTopics: de
	};
}
var i2 = "enresumido-guardian", a2 = "EnResumido", o2 = /* @__PURE__ */ new WeakSet(), s2 = {
	comment: "comentario de audio",
	club_post: "publicación del Club",
	club_comment: "comentario del Club",
	club_chat: "chat global",
	room_note: "sala de escucha"
};
async function c2(e) {
	if (!o2.has(e)) try {
		await e.prepare("CREATE TABLE IF NOT EXISTS guardian_comment_replies (\n          comment_id TEXT PRIMARY KEY,\n          episode_id TEXT NOT NULL,\n          action TEXT NOT NULL,\n          reply_comment_id TEXT,\n          created_at INTEGER NOT NULL\n        )").run(), await e.prepare("CREATE TABLE IF NOT EXISTS guardian_moderation_log (\n          content_key TEXT PRIMARY KEY,\n          surface TEXT NOT NULL,\n          flagged INTEGER NOT NULL DEFAULT 0,\n          report_id TEXT,\n          created_at INTEGER NOT NULL\n        )").run(), await e.prepare("CREATE TABLE IF NOT EXISTS episode_comment_likes (\n          comment_id TEXT NOT NULL,\n          user_id TEXT NOT NULL,\n          username TEXT NOT NULL DEFAULT '',\n          created_at INTEGER NOT NULL,\n          PRIMARY KEY (comment_id, user_id)\n        )").run(), o2.add(e);
	} catch {}
}
function l2(e) {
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
function u2(e) {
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
var d2 = /* @__PURE__ */ new Set([
	"profanity",
	"harassment",
	"sexual",
	"spam",
	"underage",
	"other"
]);
async function f2(e, t, n) {
	let r = {
		checked: !1,
		flagged: !1,
		usedAi: !1,
		reason: null,
		summary: null,
		reportId: null
	};
	if (!n.contentId || !n.userId || !n.body.trim() || B(n.username) || n.userId === "bcb253a5-89a0-467c-a05f-0b8d89fe164c") return r;
	let i = `${n.surface}:${n.contentId}`;
	if (e.DB) {
		await c2(e.DB);
		try {
			if ((await e.DB.prepare("SELECT content_key FROM guardian_moderation_log WHERE content_key = ? LIMIT 1").bind(i).first())?.content_key) return r;
		} catch {}
	}
	let a = l2(n.body), o = a.hardFlag, s = a.reason, c = a.summary, l = !1;
	if (!o && a.needsAiCheck && e.AI && await wy(e.DB, 30)) {
		let t = [{
			role: "system",
			content: "Eres un auditor silencioso de seguridad para una comunidad de resúmenes de audio llamada EnResumido. Evalúa si el mensaje contiene: (a) acoso/amenazas/odio/contenido sexual o menores, (b) estafa/spam/suplantación, o (c) información claramente falsa o engañosa sobre el audio o EnResumido (no opiniones subjetivas). Responde EXCLUSIVAMENTE JSON: {\"flagged\":false,\"confidence\":0.0,\"reason\":\"other\",\"summary\":\"breve motivo en español\"}."
		}, {
			role: "user",
			content: [
				`Espacio: ${s2[n.surface]}`,
				n.episodeTitle ? `Audio: ${n.episodeTitle}` : "",
				n.episodeSummary ? `Resumen real del audio: ${n.episodeSummary.slice(0, 400)}` : "",
				`Mensaje de @${n.username}: "${n.body.slice(0, 420)}"`
			].filter(Boolean).join("\n")
		}];
		for (let n of tv) try {
			l = !0;
			let r = u2(await e.AI.run(n, {
				messages: t,
				max_tokens: 140,
				temperature: .1
			})), i = r.indexOf("{"), a = r.lastIndexOf("}");
			if (i < 0 || a <= i) continue;
			let u = JSON.parse(r.slice(i, a + 1)), d = Number(u.confidence ?? 0);
			if (u.flagged === !0 && d >= .72) {
				o = !0;
				let e = String(u.reason || "other").trim();
				s = d2.has(e) ? e : "other", c = typeof u.summary == "string" && u.summary.trim() ? u.summary.trim().slice(0, 180) : "Contenido marcado por revisión silenciosa de seguridad o veracidad.";
			}
			break;
		} catch {}
	}
	let u = null;
	if (o) {
		let e = n.body.replace(/\s+/g, " ").trim().slice(0, 180), r = `[Alerta silenciosa · ${s2[n.surface]}] ${c || "Posible infracción o dato falso."} Texto: "${e}"`;
		try {
			u = (await t.createUserReport({
				reporterId: i2,
				reporterUsername: a2,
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
var p2 = /* @__PURE__ */ new Map(), m2 = /* @__PURE__ */ new Map(), h2 = /* @__PURE__ */ new Map(), g2 = /* @__PURE__ */ new Map(), _2 = 6e5, v2 = "https://enresumido-rooms.migueleheredia.workers.dev/club/broadcast";
async function K(e, t) {
	let n = e.CLUB_LIVE_SECRET?.trim() || "";
	if (n) try {
		await fetch(v2, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Club-Secret": n
			},
			body: JSON.stringify(t)
		});
	} catch {}
}
var y2 = 1e4, b2 = 15, x2 = 5, S2 = 6e5, C2 = 1e4, w2 = 2e4, T2 = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", E2 = "entry.385648377", e4 = "https://docs.google.com/forms/d/e/1FAIpQLSf3TzxRcUJpiq05w6cjx1M29V9aOkTOdrA55vOR3QpednA4rw/formResponse", t4 = {
	type: "entry.260124546",
	title: "entry.400551896",
	creator: "entry.1010226234"
}, n4 = {
	Libros: "Libro",
	Películas: "Pelicula",
	Series: "Serie",
	Documentales: "Documental",
	Biografías: "Biografia",
	Historia: "Otro",
	Espiritualidad: "Otro",
	Estudio: "Otro",
	Blogs: "Blog de comunidad"
};
function r4(e) {
	let t = new URLSearchParams(), n = n4[e.category] ?? "Otro", r = e.title.trim(), i = e.category === "Historia" || e.category === "Espiritualidad" || e.category === "Estudio" ? `${r} [${e.category}]` : r, a = e.note.trim(), o = e.username.trim() || "Invitado", s = a ? `${a} | Usuario: @${o}` : `Usuario: @${o}`;
	return t.set(t4.type, n), t.set(t4.title, i), t.set(t4.creator, s), t;
}
async function i4(e) {
	try {
		let t = r4(e);
		return (await fetch(e4, {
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
var a4 = 15, o4 = 3e5, s4 = 12e3, c4 = /bot\b|crawler|spider|slurp|ahrefs|semrush|mj12bot|dotbot|bingpreview|bytespider|petalbot|gptbot|claudebot|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|headlesschrome|lighthouse|pagespeed|phantomjs|puppeteer|playwright/i;
function l4(e) {
	return !!e && c4.test(e);
}
var u4 = 8, d4 = 6e5, f4 = 20, p4 = 6e4, m4 = 500, h4 = 16384, g4 = null, _4 = 0, v4 = /* @__PURE__ */ new Map(), y4 = /* @__PURE__ */ new Map(), b4 = /* @__PURE__ */ new Map(), x4 = /* @__PURE__ */ new Map(), S4 = function() {
	let e = /* @__PURE__ */ new Map(), t = [], n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map(), ne = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), re = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map(), ie = /* @__PURE__ */ new Map(), ae = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), oe = [], se = /* @__PURE__ */ new Map(), P = [], ce = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Map(), ue = /* @__PURE__ */ new Map(), de = [], fe = /* @__PURE__ */ new Map(), pe = /* @__PURE__ */ new Map(), me = [], he = [], ge = /* @__PURE__ */ new Map(), _e = [], ve = /* @__PURE__ */ new Map(), ye = [], be = /* @__PURE__ */ new Map(), xe = /* @__PURE__ */ new Map(), Se = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map(), Ce = /* @__PURE__ */ new Map(), we = /* @__PURE__ */ new Map(), Te = /* @__PURE__ */ new Map(), Ee = [], et = /* @__PURE__ */ new Map(), L = /* @__PURE__ */ new Map(), tt = [], nt = /* @__PURE__ */ new Map(), rt = /* @__PURE__ */ new Map(), it = [];
	function at(e, t) {
		return fc(et.get(e) ?? null, nt.get(e) ?? null, t);
	}
	function ot(e) {
		let t = /* @__PURE__ */ new Set(), n = L.get(e);
		if (n) for (let e of n) t.add(e);
		for (let [n, r] of L) r.has(e) && t.add(n);
		return t;
	}
	let st = null;
	function ct(e) {
		let t = e - xc, n = {};
		for (let [e, r] of fe) r.updatedAt < t ? fe.delete(e) : n[r.episodeId] = (n[r.episodeId] ?? 0) + 1;
		return n;
	}
	function lt(e) {
		oe.unshift({
			...e,
			id: H(),
			createdAt: Date.now()
		}), oe.length > yc && (oe.length = yc);
	}
	return {
		async getSocialSummary(e) {
			let t = {}, n = [];
			for (let [r, i] of j) i.size > 0 && (t[r] = i.size), e && i.has(e) && n.push(r);
			let r = {}, i = [];
			for (let [t, n] of M) n.size > 0 && (r[t] = n.size), e && n.has(e) && i.push(t);
			let a = {}, o = {};
			for (let [t, n] of N) {
				if (n.size === 0) continue;
				let r = 0;
				for (let [i, a] of n) r += a, e && i === e && (o[t] = a);
				a[t] = il(r, n.size);
			}
			let s = {}, c = {};
			for (let e of P) {
				s[e.episodeId] = (s[e.episodeId] ?? 0) + 1;
				let t = c[e.episodeId];
				!t || e.createdAt >= t.createdAt ? c[e.episodeId] = {
					userId: e.userId,
					username: e.username,
					avatarSeed: I.get(e.userId)?.avatarSeed ?? "",
					createdAt: e.createdAt,
					count: s[e.episodeId]
				} : t.count = s[e.episodeId];
			}
			let l = {};
			for (let [e, t] of I) l[e] = t.avatarSeed;
			let u = {}, d = {};
			for (let [t, n] of Ce) {
				let r = {};
				for (let [i, a] of n) if (a.size > 0 && (r[i] = a.size), e && a.has(e)) {
					let e = d[t] ?? [];
					e.includes(i) || e.push(i), d[t] = e;
				}
				Object.keys(r).length > 0 && (u[t] = r);
			}
			let f = e ? Array.from(we.get(e) ?? []) : [], p = e ? Array.from(Te.get(e) ?? []) : [], m = e ? Array.from(L.get(e) ?? []) : [], h = e ? Array.from(ot(e)) : [], g = e ? at(e, Date.now()) : null, _ = Date.now() - wc, v = Array.from(ae.entries()).filter(([, e]) => e >= _).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e), y = {};
			for (let [e, t] of w) t > 0 && (y[e] = t);
			return {
				likesByEpisode: t,
				commentsByEpisode: s,
				sharesByEpisode: y,
				lastCommentByEpisode: c,
				recommendationsByEpisode: r,
				ratingsByEpisode: a,
				likedEpisodeIds: n,
				recommendedEpisodeIds: i,
				myRatingsByEpisode: o,
				liveListenersByEpisode: ct(Date.now()),
				liveListenerProfilesByEpisode: await this.getLiveListenerProfilesByEpisode(Date.now()),
				globalChatCount: _e.length,
				avatarByUserId: l,
				registeredCount: I.size,
				reactionsByEpisode: u,
				myReactionsByEpisode: d,
				followingIds: f,
				favoriteUserIds: p,
				blockedUserIds: m,
				hiddenUserIds: h,
				safety: g,
				viralEpisodeIds: v
			};
		},
		async toggleEpisodeLike(e, t, n, r) {
			let i = j.get(e);
			i || (i = /* @__PURE__ */ new Set(), j.set(e, i));
			let a = re.get(e), o;
			return a || (a = /* @__PURE__ */ new Map(), re.set(e, a)), i.has(t) ? (i.delete(t), a.delete(t), o = !1) : (i.add(t), a.set(t, Date.now()), o = !0, n && lt({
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
			let i = M.get(e);
			i || (i = /* @__PURE__ */ new Set(), M.set(e, i));
			let a = ie.get(e), o;
			return a || (a = /* @__PURE__ */ new Map(), ie.set(e, a)), i.has(t) ? (i.delete(t), a.delete(t), o = !1) : (i.add(t), a.set(t, Date.now()), o = !0, lt({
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
			let a = N.get(e);
			a || (a = /* @__PURE__ */ new Map(), N.set(e, a)), a.set(t, r);
			let o = 0;
			for (let e of a.values()) o += e;
			return r >= 4 && lt({
				eventType: "rating",
				episodeId: e,
				episodeTitle: i,
				username: n,
				rating: r
			}), {
				episodeId: e,
				rating: r,
				stats: il(o, a.size)
			};
		},
		async listRecentActivity(e = 20) {
			return oe.slice(0, Math.max(1, Math.min(40, Math.floor(e))));
		},
		async getUserTasteProfile(e) {
			return se.get(e) ?? null;
		},
		async saveUserTasteProfile(e, t) {
			se.set(e, t);
		},
		async listEpisodeComments(e, t = 50) {
			return P.filter((t) => t.episodeId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t)))).map((e) => {
				let t = ce.get(e.id), n = t ? t.size : 0, r = t ? [...t.entries()].some(([e, t]) => t.toLowerCase() === "enresumido" || e === "bcb253a5-89a0-467c-a05f-0b8d89fe164c") : !1;
				return {
					...e,
					likeCount: n,
					likedByApp: r
				};
			});
		},
		async likeEpisodeComment(e, t, n) {
			let r = ce.get(e);
			r || (r = /* @__PURE__ */ new Map(), ce.set(e, r)), r.has(t) || r.set(t, n);
			let i = [...r.entries()].some(([e, t]) => t.toLowerCase() === "enresumido" || e === "bcb253a5-89a0-467c-a05f-0b8d89fe164c");
			return {
				likeCount: r.size,
				likedByApp: i
			};
		},
		async listEpisodeCommentsPage(e, t = 20, n = null) {
			let r = Math.max(1, Math.min(50, Math.floor(t))), i = P.filter((t) => t.episodeId === e && (typeof n == "number" && n > 0 ? t.createdAt < n : !0)).sort((e, t) => t.createdAt - e.createdAt), a = i.length > r, o = a ? i.slice(0, r) : i;
			return {
				comments: o,
				hasMore: a,
				nextBefore: a && o.length > 0 ? o[o.length - 1].createdAt : null
			};
		},
		async addEpisodeComment({ episodeId: e, userId: t, username: n, body: r, episodeTitle: i, parentId: a = null }) {
			let o = null, s = null;
			if (a) {
				let t = P.find((t) => t.id === a && t.episodeId === e);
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
			return P.push(c), lt({
				eventType: "comment",
				episodeId: e,
				episodeTitle: i ?? "",
				username: n,
				rating: null
			}), {
				comment: c,
				totalCount: P.filter((t) => t.episodeId === e).length,
				parentAuthorId: s
			};
		},
		async deleteEpisodeComment(e, t) {
			let n = P.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = P.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async listTopicRequests(e, t = 60) {
			let n = [];
			for (let t of F.values()) {
				let r = le.get(t.id), i = p.get(t.id);
				n.push({
					...t,
					voteCount: r ? r.size : 0,
					votedByMe: !!(e && r?.has(e)),
					readingId: i ? i.id : null,
					readingMinutes: i ? i.readingMinutes : null
				});
			}
			return n.sort((e, t) => t.voteCount - e.voteCount || t.createdAt - e.createdAt), n.slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async createTopicRequest({ title: e, category: t, note: n, userId: r, username: i }) {
			let a = gc(e), o = t === "Blogs", s = t === "Estudio", c = [], l = [];
			for (let e of F.values()) {
				if (!e.title) continue;
				let n = e.category === "Blogs", r = e.category === "Estudio";
				if (gc(e.title) === a && (e.category === t || !o && !n)) return { duplicate: !0 };
				s ? r && c.push({
					title: e.title,
					category: e.category
				}) : o ? n && l.push({
					id: e.id,
					title: e.title,
					category: e.category
				}) : n || l.push({
					id: e.id,
					title: e.title,
					category: e.category
				});
			}
			if (s) {
				if (lo(e, c).redundant) return { duplicate: !0 };
			} else if (xa(e, l, t)) return { duplicate: !0 };
			let u = H(), d = {
				id: u,
				title: e,
				category: t,
				note: n,
				userId: r,
				username: i,
				createdAt: Date.now(),
				fulfilledEpisodeId: null
			};
			return F.set(u, d), le.set(u, /* @__PURE__ */ new Set([r])), {
				duplicate: !1,
				request: {
					...d,
					voteCount: 1,
					votedByMe: !0,
					fulfilledEpisodeId: null
				}
			};
		},
		async toggleTopicVote(e, t) {
			if (!F.has(e)) return null;
			let n = le.get(e), r;
			return n || (n = /* @__PURE__ */ new Set(), le.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				requestId: e,
				voted: r,
				voteCount: n.size
			};
		},
		async deleteTopicRequest(e, t) {
			let n = F.get(e);
			return !n || n.userId !== t ? { deleted: !1 } : (F.delete(e), le.delete(e), p.delete(e), { deleted: !0 });
		},
		async upsertPushSubscription({ endpoint: e, p256dh: t, auth: n, userId: r, username: i }) {
			let a = Date.now(), o = ue.get(e);
			ue.set(e, {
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
			let n = ue.get(e);
			n && ue.set(e, {
				...n,
				lastReengageAt: t
			});
		},
		async deletePushSubscription(e) {
			return { deleted: ue.delete(e) };
		},
		async getPushSubscriptionByEndpoint(e) {
			return ue.get(e) ?? null;
		},
		async listPushSubscriptions(e = 500) {
			return Array.from(ue.values()).sort((e, t) => t.updatedAt - e.updatedAt).slice(0, Math.max(1, Math.min(2e3, Math.floor(e))));
		},
		async listPushSubscriptionsByUserIds(e) {
			let t = new Set(e.filter(Boolean));
			return t.size === 0 ? [] : Array.from(ue.values()).filter((e) => e.userId && t.has(e.userId));
		},
		async getTopicRequestById(e) {
			let t = F.get(e);
			if (!t) return null;
			let n = le.get(t.id);
			return {
				...t,
				voteCount: n ? n.size : 0,
				votedByMe: !1
			};
		},
		async listRecentEpisodeCommenterIds(e, t, n = 5) {
			let r = /* @__PURE__ */ new Set(), i = [];
			for (let a = P.length - 1; a >= 0 && i.length < n; --a) {
				let n = P[a];
				n.episodeId !== e || n.userId === t || r.has(n.userId) || (r.add(n.userId), i.push(n.userId));
			}
			return i;
		},
		async getKnownPushEpisodeIds() {
			return st ? [...st] : null;
		},
		async setKnownPushEpisodeIds(e) {
			st = Array.from(new Set(e)).slice(0, 1e4);
		},
		async updatePushPreferences(e, { categories: t, socialEnabled: n }) {
			let r = ue.get(e);
			return r ? (r.categories = [...t], r.socialEnabled = n, r.updatedAt = Date.now(), !0) : !1;
		},
		async listPublicEpisodeNotes(e, t = 50) {
			return de.filter((t) => t.episodeId === e).sort((e, t) => e.timestampSeconds - t.timestampSeconds || t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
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
			return de.push(a), a;
		},
		async deletePublicEpisodeNote(e, t) {
			let n = de.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = de.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async getPublicUserStats({ userId: e, username: t }) {
			let n = e?.trim() || null, r = t?.trim() || "";
			if (!n && r) {
				let e = r.toLowerCase(), t = P.find((t) => t.username.toLowerCase() === e), i = Array.from(F.values()).find((t) => t.username.toLowerCase() === e), a = de.find((t) => t.username.toLowerCase() === e), o = t ?? i ?? a;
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
			r ||= P.find((e) => e.userId === n)?.username || "Oyente";
			let i = [];
			for (let [e, t] of M) t.has(n) && i.push(e);
			let a = 0;
			for (let e of j.values()) e.has(n) && (a += 1);
			return {
				userId: n,
				username: r,
				recommendedEpisodeIds: i,
				commentsCount: P.filter((e) => e.userId === n).length,
				likesCount: a,
				requestsCount: Array.from(F.values()).filter((e) => e.userId === n).length,
				notesCount: de.filter((e) => e.userId === n).length
			};
		},
		async listPendingReadingTopicRequests(e = 120) {
			let t = Math.max(1, Math.min(250, Math.floor(e))), n = [];
			for (let e of F.values()) {
				if (e.fulfilledEpisodeId) continue;
				let t = p.get(e.id);
				if (t && t.wordCount >= 750) continue;
				let r = le.get(e.id);
				n.push({
					...e,
					voteCount: r ? r.size : 0,
					votedByMe: !1,
					readingId: t ? t.id : null,
					readingMinutes: t ? t.readingMinutes : null
				});
			}
			return n.sort((e, t) => t.voteCount - e.voteCount || e.createdAt - t.createdAt), n.slice(0, t);
		},
		async listOpenTopicRequests() {
			return Array.from(F.values()).filter((e) => !e.fulfilledEpisodeId).map((e) => ({
				id: e.id,
				title: e.title,
				category: e.category
			}));
		},
		async markTopicRequestFulfilled(e, t) {
			let n = F.get(e);
			n && (n.fulfilledEpisodeId = t);
		},
		async listTopicRequestVoterIds(e) {
			return Array.from(le.get(e) ?? []);
		},
		async setLiveListener({ sessionKey: e, episodeId: t, active: n, nowMs: r }) {
			let i = r ?? Date.now();
			n && t ? fe.set(e, {
				episodeId: t,
				updatedAt: i
			}) : fe.delete(e);
			let a = ct(i);
			return t ? {
				episodeId: t,
				liveCount: a[t] ?? 0
			} : {
				episodeId: null,
				liveCount: 0
			};
		},
		async getLiveListenersByEpisode(e) {
			return ct(e ?? Date.now());
		},
		async getLiveListenerProfilesByEpisode(e) {
			let t = (e ?? Date.now()) - xc, n = Array.from(I.values()).filter((e) => !!e.currentEpisodeId && e.lastActiveAt >= t).sort((e, t) => t.lastActiveAt - e.lastActiveAt), r = {};
			for (let e of n) {
				let t = e.currentEpisodeId;
				if (!t) continue;
				let n = r[t] ?? [];
				n.length >= 25 || (n.push({
					userId: e.userId,
					username: e.username,
					avatarSeed: e.avatarSeed || V(e.userId || e.username)
				}), r[t] = n);
			}
			return r;
		},
		async upsertCommunityProfile({ userId: e, username: t, avatarSeed: n, currentEpisodeId: r, currentEpisodeTitle: i, markActive: a = !0, nowMs: o }) {
			let s = o ?? Date.now(), c = I.get(e), l = c?.avatarSeed ?? (n && dc(n) ? n.trim() : V(e || t)), u = r === void 0 ? c?.currentEpisodeId ?? null : r, d = c?.streakDays ?? 0, f = c?.lastListenDay ?? null;
			if (r !== void 0 && r && a) {
				let e = rl(d, f, s);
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
			return I.set(e, p), p;
		},
		async updateUserAvatar(e, t, n) {
			let r = Date.now(), i = I.get(e);
			return I.set(e, {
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
		async listCommunityListeners(e = 50, t, n) {
			let r = t ?? Date.now(), i = Math.max(1, Math.min(1e3, Math.floor(e))), a = Math.max(0, Math.min(1e4, Math.floor(n?.offset ?? 0))), o = n?.sort === "newest" || n?.sort === "oldest" ? n.sort : "active", s = (n?.query ?? "").trim().toLowerCase().slice(0, 40), c = r - xc, l = Array.from(I.values()).filter((e) => !s || e.username.toLowerCase().includes(s)).map((e) => ({
				userId: e.userId,
				username: e.username,
				avatarSeed: e.avatarSeed,
				currentEpisodeId: e.currentEpisodeId,
				currentEpisodeTitle: e.currentEpisodeTitle,
				isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= c),
				lastActiveAt: e.lastActiveAt,
				createdAt: e.createdAt || e.lastActiveAt,
				streakDays: e.streakDays,
				bio: e.bio,
				isHost: B(e.username)
			}));
			l.sort((e, t) => o === "newest" ? t.createdAt - e.createdAt || t.lastActiveAt - e.lastActiveAt : o === "oldest" ? e.createdAt - t.createdAt || e.lastActiveAt - t.lastActiveAt : Number(t.isListeningNow) - Number(e.isListeningNow) || t.lastActiveAt - e.lastActiveAt);
			let u = l.slice(a, a + i), d = a + i < l.length;
			return {
				totalRegistered: I.size,
				listeners: u,
				hasMore: d
			};
		},
		async getCommunityProfile({ userId: e, username: t }) {
			if (e?.trim()) return I.get(e.trim()) ?? null;
			if (t?.trim()) {
				let e = t.trim().toLowerCase();
				for (let t of I.values()) if (t.username.toLowerCase() === e) return t;
			}
			return null;
		},
		async toggleEpisodeReaction(e, t, n, r, i) {
			let a = Ce.get(e);
			a || (a = /* @__PURE__ */ new Map(), Ce.set(e, a));
			let o = a.get(r), s;
			o || (o = /* @__PURE__ */ new Set(), a.set(r, o)), o.has(t) ? (o.delete(t), s = !1) : (o.add(t), s = !0, n && i && lt({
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
			let n = we.get(e), r;
			n || (n = /* @__PURE__ */ new Set(), we.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0);
			let i = 0;
			for (let e of we.values()) e.has(t) && (i += 1);
			return {
				targetUserId: t,
				following: r,
				followersCount: i
			};
		},
		async getFollowCounts(e, t) {
			let n = 0;
			for (let t of we.values()) t.has(e) && (n += 1);
			let r = we.get(e)?.size ?? 0, i = !!(t && t !== e && we.get(t)?.has(e));
			return {
				followersCount: n,
				followingCount: r,
				isFollowedByMe: i
			};
		},
		async listFollowerIds(e, t = 15) {
			let n = [];
			for (let [r, i] of we) if (i.has(e) && (n.push(r), n.length >= t)) break;
			return n;
		},
		async updateProfileMeta(e, t, { bio: n, favoriteEpisodeId: r }) {
			let i = Date.now(), a = I.get(e);
			return I.set(e, {
				userId: e,
				username: t.trim().slice(0, 40) || a?.username || "Oyente",
				avatarSeed: a?.avatarSeed ?? V(e || t),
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
			return it.filter((t) => t.topicId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addClubDebateReply({ topicId: e, userId: t, username: n, body: r }) {
			let i = I.get(t), a = {
				id: H(),
				topicId: e,
				userId: t,
				username: n,
				avatarSeed: i?.avatarSeed || V(t || n),
				isHost: B(n),
				body: r,
				createdAt: Date.now()
			};
			return it.unshift(a), a;
		},
		async deleteClubDebateReply(e, t) {
			let n = it.findIndex((n) => n.id === e && n.userId === t);
			return n === -1 ? { deleted: !1 } : (it.splice(n, 1), { deleted: !0 });
		},
		async getCommunityHubData(e, t, n, r = 5) {
			let i = n ?? Date.now(), a = lc(i), o = i - xc, s = e ? Array.from(we.get(e) ?? []) : [], c = new Set(s);
			e && c.add(e);
			let l = (n) => t !== "following" || !!e && c.has(n), u = (e, t) => I.get(e)?.avatarSeed || V(e || t), d = [];
			for (let e of I.values()) {
				let t = P.filter((t) => t.userId === e.userId).length, n = 0;
				for (let t of M.values()) t.has(e.userId) && (n += 1);
				let r = de.filter((t) => t.userId === e.userId).length, i = 0;
				for (let t of Ce.values()) for (let n of t.values()) n.has(e.userId) && (i += 1);
				let a = 0;
				for (let t of j.values()) t.has(e.userId) && (a += 1);
				let s = it.filter((t) => t.userId === e.userId).length, c = t * 3 + n * 3 + r * 2 + i + a + s * 2 + e.streakDays * 2;
				d.push({
					userId: e.userId,
					username: e.username,
					avatarSeed: e.avatarSeed,
					isHost: B(e.username),
					score: c,
					streakDays: e.streakDays,
					commentsCount: t,
					recommendationsCount: n,
					notesCount: r,
					isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= o)
				});
			}
			d.sort((e, t) => {
				if (t.score !== e.score) return t.score - e.score;
				let n = I.get(e.userId)?.lastActiveAt ?? 0;
				return (I.get(t.userId)?.lastActiveAt ?? 0) - n;
			});
			let f = P.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => l(e.userId)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: u(e.userId, e.username),
				isHost: B(e.username),
				body: e.body,
				createdAt: e.createdAt
			})), p = de.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => l(e.userId)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: u(e.userId, e.username),
				isHost: B(e.username),
				timestampSeconds: e.timestampSeconds,
				body: e.body,
				createdAt: e.createdAt
			})), m = it.filter((e) => e.topicId === a.topicId).sort((e, t) => t.createdAt - e.createdAt).slice(0, 30).map((e) => ({
				...e,
				avatarSeed: u(e.userId, e.username),
				isHost: B(e.username)
			}));
			return {
				debate: {
					...a,
					replies: m
				},
				podium: d.slice(0, Math.max(1, Math.min(2e3, Math.floor(r || 5)))),
				recentComments: f,
				recentNotes: p,
				followingIds: s,
				filter: t
			};
		},
		async toggleFavoriteUser(e, t) {
			let n = Te.get(e);
			return n || (n = /* @__PURE__ */ new Set(), Te.set(e, n)), n.has(t) ? (n.delete(t), {
				targetUserId: t,
				favorited: !1
			}) : (n.add(t), {
				targetUserId: t,
				favorited: !0
			});
		},
		async isFavoriteUser(e, t) {
			return !!Te.get(e)?.has(t);
		},
		async createRoomInvite(e) {
			let t = e.nowMs ?? Date.now(), n = Ee.find((t) => t.roomId === e.roomId && t.fromUserId === e.fromUserId && t.toUserId === e.toUserId && t.status === "pending");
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
			return Ee.unshift(r), { ...r };
		},
		async listPendingRoomInvites(e, t) {
			let n = (t ?? Date.now()) - Sc;
			return Ee.filter((t) => t.toUserId === e && t.status === "pending" && t.createdAt >= n).sort((e, t) => t.createdAt - e.createdAt).slice(0, 10).map((e) => ({ ...e }));
		},
		async respondRoomInvite(e, t, n, r) {
			let i = r ?? Date.now(), a = Ee.find((n) => n.id === e && n.toUserId === t);
			return a ? (a.status = n, a.respondedAt = i, { ...a }) : null;
		},
		async getUserSafetyStatus(e, t) {
			return at(e, t ?? Date.now());
		},
		async saveSafetyConsent(e) {
			let t = e.nowMs ?? Date.now(), n = et.get(e.userId);
			return n && !n.isAdult ? {
				ok: !1,
				error: "Esta cuenta quedó registrada como menor de 18 años y no puede acceder a salas ni al chat en vivo."
			} : (et.set(e.userId, {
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
				safety: at(e.userId, t)
			});
		},
		async blockUser(e, t) {
			if (!e || !t || e === t) return;
			let n = L.get(e);
			n || (n = /* @__PURE__ */ new Set(), L.set(e, n)), n.add(t);
		},
		async unblockUser(e, t) {
			L.get(e)?.delete(t);
		},
		async listBlockedUsers(e) {
			return Array.from(L.get(e) ?? []).map((e) => {
				let t = I.get(e);
				return {
					userId: e,
					username: t?.username || "Usuario bloqueado",
					avatarSeed: t?.avatarSeed || V(e),
					createdAt: Date.now()
				};
			});
		},
		async listHiddenUserIds(e) {
			return Array.from(ot(e));
		},
		async isBlockedBetween(e, t) {
			return !!(L.get(e)?.has(t) || L.get(t)?.has(e));
		},
		async createUserReport(e) {
			let t = e.nowMs ?? Date.now(), n = H();
			tt.unshift({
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
			let r = L.get(e.reporterId);
			r || (r = /* @__PURE__ */ new Set(), L.set(e.reporterId, r)), r.add(e.reportedUserId);
			let i = nt.get(e.reportedUserId), a = i?.lastSanctionAt ?? 0, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
			for (let t of tt) t.reportedUserId === e.reportedUserId && (s.add(t.reporterId), t.createdAt > a && o.add(t.reporterId));
			let c = gn({
				prevStrikeCount: i?.strikeCount ?? 0,
				uniqueReportersInWindow: o.size,
				nowMs: t
			});
			return c.triggered && nt.set(e.reportedUserId, {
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
				safety: at(e.reportedUserId, t)
			};
		},
		async listRecentReportsForAdmin(e = 50) {
			return tt.slice(0, Math.max(1, Math.min(100, e))).map((e) => {
				let t = new Set(tt.filter((t) => t.reportedUserId === e.reportedUserId).map((e) => e.reporterId)).size, n = nt.get(e.reportedUserId) ?? null;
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
			return t === "clear" ? (nt.delete(e), at(e, i)) : (nt.set(e, {
				strikeCount: t === "solo-30d" ? 1 : t === "solo-60d" ? 2 : 3,
				voiceBannedUntil: t === "solo-30d" ? i + un : t === "solo-60d" ? i + dn : null,
				permanent: t === "permanent",
				lastSanctionAt: i,
				reason: n.slice(0, 180),
				updatedAt: i
			}), at(e, i));
		},
		async upsertPublicRoom(e) {
			let t = e.nowMs ?? Date.now(), n = rt.get(e.roomId), r = {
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
			return rt.set(e.roomId, r), { ...r };
		},
		async closePublicRoom(e, t) {
			let n = rt.get(e);
			n && n.hostUserId === t && rt.delete(e);
		},
		async listActivePublicRooms(e, t) {
			let n = (t ?? Date.now()) - fn, r = e ? ot(e) : /* @__PURE__ */ new Set(), i = [];
			for (let [e, t] of rt) t.updatedAt < n ? rt.delete(e) : t.isLocked || t.peerCount >= t.maxPeers || r.has(t.hostUserId) || i.push({ ...t });
			return i.sort((e, t) => t.updatedAt - e.updatedAt), i.slice(0, 30);
		},
		async evaluateAndRecordViralEpisode({ episodeId: e, episodeTitle: t, nowMs: n }) {
			let r = n ?? Date.now(), i = r - Cc, a = /* @__PURE__ */ new Set(), o = re.get(e);
			if (o) for (let [e, t] of o) t >= i && a.add(e);
			let s = ie.get(e);
			if (s) for (let [e, t] of s) t >= i && a.add(e);
			let c = a.size;
			if (c < 5) return {
				triggered: !1,
				recentUniqueCount: c,
				excludeUserIds: []
			};
			let l = ae.get(e) ?? 0;
			if (l > 0 && r - l < 6048e5) return {
				triggered: !1,
				recentUniqueCount: c,
				excludeUserIds: []
			};
			ae.set(e, r), lt({
				eventType: "viral",
				episodeId: e,
				episodeTitle: t || "",
				username: "Comunidad",
				rating: c
			});
			let u = /* @__PURE__ */ new Set();
			for (let t of j.get(e) ?? []) u.add(t);
			for (let t of M.get(e) ?? []) u.add(t);
			return {
				triggered: !0,
				recentUniqueCount: c,
				excludeUserIds: Array.from(u)
			};
		},
		async listRecentViralEpisodeIds(e) {
			let t = (e ?? Date.now()) - wc;
			return Array.from(ae.entries()).filter(([, e]) => e >= t).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
		},
		async getListenerRankings(e, t = 10, n) {
			let r = Math.max(1, Math.min(50, Math.floor(t))), i = (await this.getCommunityHubData(e, "all", n, 2e3)).podium, a = i.slice(0, r), o = null;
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
			for (let [t, n] of pe.entries()) n.status === "ready" && n.chapters.length >= 2 && (e[t] = n.chapters);
			return e;
		},
		async listEpisodeChapterRecords() {
			let e = {};
			for (let [t, n] of pe.entries()) e[t] = {
				...n,
				chapters: [...n.chapters]
			};
			return e;
		},
		async saveEpisodeChapters(e, t, n = "ai") {
			let r = pe.get(e);
			pe.set(e, {
				episodeId: e,
				chapters: [...t],
				source: n,
				status: "ready",
				attempts: (r?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeChaptersFailed(e) {
			let t = pe.get(e);
			pe.set(e, {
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
			return me.filter((t) => n.has(t.userId) ? !1 : i ? t.userId === i : e.filter !== "following" || t.userId === r || a.has(t.userId)).sort((e, t) => t.createdAt - e.createdAt).slice(0, t).map((e) => {
				let t = ge.get(e.id), i = {}, a = [];
				if (t) for (let [e, n] of t.entries()) n.size > 0 && (i[e] = n.size, r && n.has(r) && a.push(e));
				let o = he.filter((t) => t.postId === e.id && !n.has(t.userId)).sort((e, t) => e.createdAt - t.createdAt);
				return {
					...e,
					isHost: B(e.username),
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
				avatarSeed: dc(e.avatarSeed) ? e.avatarSeed : V(e.userId),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 420),
				stickerId: bi(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: en(e.gifUrl) ? e.gifUrl.trim() : null,
				postType: e.postType ?? "note",
				episodeId: e.episodeId ? e.episodeId.trim().slice(0, 180) : null,
				episodeTitle: e.episodeTitle ? e.episodeTitle.trim().slice(0, 200) : null,
				meta: e.meta ?? null,
				createdAt: Date.now()
			};
			return me.unshift(t), {
				...t,
				isHost: B(t.username),
				reactions: {},
				myReactions: [],
				comments: []
			};
		},
		async deleteClubPost(e, t) {
			let n = me.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return !1;
			me.splice(n, 1), ge.delete(e);
			for (let t = he.length - 1; t >= 0; --t) he[t].postId === e && he.splice(t, 1);
			return !0;
		},
		async createClubPostComment(e) {
			let t = me.find((t) => t.id === e.postId);
			if (!t) return null;
			let n = {
				id: H(),
				postId: e.postId,
				userId: e.userId,
				username: e.username,
				avatarSeed: dc(e.avatarSeed) ? e.avatarSeed : V(e.userId),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 280),
				stickerId: bi(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: en(e.gifUrl) ? e.gifUrl.trim() : null,
				createdAt: Date.now()
			};
			return he.push(n), {
				comment: n,
				postOwnerId: t.userId
			};
		},
		async deleteClubPostComment(e, t) {
			let n = he.findIndex((n) => n.id === e && n.userId === t);
			return n !== -1 && (he.splice(n, 1), !0);
		},
		async toggleClubPostReaction(e, t, n) {
			let r = ge.get(e);
			r || (r = /* @__PURE__ */ new Map(), ge.set(e, r));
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
				fromAvatarSeed: dc(e.fromAvatarSeed) ? e.fromAvatarSeed : V(e.fromUserId),
				toUserId: e.toUserId,
				episodeId: e.episodeId.slice(0, 180),
				episodeTitle: e.episodeTitle.slice(0, 200),
				sagaId: e.sagaId ? e.sagaId.trim().slice(0, 160) : null,
				message: (e.message || "").replace(/\s+/g, " ").trim().slice(0, 220),
				stickerId: bi(e.stickerId) ? e.stickerId.trim() : null,
				readAt: null,
				createdAt: Date.now()
			};
			return ye.unshift(t), t;
		},
		async listDirectAudioShares(e, t = [], n = 40) {
			let r = new Set(t), i = ye.filter((t) => t.toUserId === e && !r.has(t.fromUserId)).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.min(80, Math.max(1, n)));
			return {
				shares: i,
				unreadCount: i.filter((e) => !e.readAt).length
			};
		},
		async markDirectAudioSharesRead(e, t) {
			let n = Date.now(), r = t && t.length > 0 ? new Set(t) : null;
			for (let t of ye) t.toUserId !== e || t.readAt || r && !r.has(t.id) || (t.readAt = n);
		},
		async getEpisodeMinigame(e) {
			let t = be.get(e);
			return t && t.status === "ready" ? t.payload : null;
		},
		async listEpisodeMinigameRecords() {
			let e = {};
			for (let [t, n] of be.entries()) e[t] = {
				episodeId: t,
				kind: n.kind,
				status: n.status,
				attempts: n.attempts,
				updatedAt: n.updatedAt
			};
			return e;
		},
		async saveEpisodeMinigame(e, t) {
			let n = be.get(e);
			be.set(e, {
				episodeId: e,
				kind: t.kind,
				payload: t,
				status: "ready",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeMinigameFailed(e, t = "quiz") {
			let n = be.get(e);
			be.set(e, {
				episodeId: e,
				kind: n?.kind ?? t,
				payload: n?.payload ?? null,
				status: "failed",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async saveEpisodeMinigameScore(e) {
			let t = Math.max(1, Math.floor(e.maxScore)), n = Math.max(0, Math.min(t, Math.floor(e.score))), r = Math.max(0, Math.floor(e.bestStreak)), i = xe.get(e.episodeId);
			i || (i = /* @__PURE__ */ new Map(), xe.set(e.episodeId, i));
			let a = i.get(e.userId), o = !a || n > a.score, s = {
				userId: e.userId,
				username: e.username,
				avatarSeed: I.get(e.userId)?.avatarSeed ?? V(e.userId),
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
			let n = xe.get(e);
			return n ? Array.from(n.values()).sort((e, t) => t.score - e.score || t.bestStreak - e.bestStreak || e.playedAt - t.playedAt).slice(0, Math.min(25, Math.max(1, t))) : [];
		},
		async getUserMinigameStats(e) {
			let t = 0, n = 0;
			for (let r of xe.values()) {
				let i = r.get(e);
				i && (t += 1, i.score >= i.maxScore && i.maxScore > 0 && (n += 1));
			}
			let r = me.filter((t) => t.userId === e).length, i = ye.filter((t) => t.fromUserId === e).length;
			return {
				minigamesPlayed: t,
				perfectScores: n,
				clubPostsCount: r,
				sharesSentCount: i
			};
		},
		async listUserMinigameScores(e) {
			let t = {};
			for (let [n, r] of xe.entries()) {
				let i = r.get(e);
				i && (t[n] = { ...i });
			}
			return t;
		},
		async countGlobalChatMessages() {
			return _e.length;
		},
		async listGlobalChatMessages(e) {
			let t = Math.min(100, Math.max(1, Math.floor(e.limit ?? 10))), n = typeof e.before == "number" && Number.isFinite(e.before) && e.before > 0 ? Math.floor(e.before) : null, r = new Set(e.hiddenUserIds ?? []), i = e.viewerUserId ?? null;
			return _e.filter((e) => !r.has(e.userId) && (n === null || e.createdAt < n)).slice(-t).map((e) => {
				let t = ve.get(e.id), n = {}, r = [];
				if (t) for (let [e, a] of t.entries()) a.size > 0 && (n[e] = a.size, i && a.has(i) && r.push(e));
				return {
					...e,
					reactions: n,
					myReactions: r
				};
			});
		},
		async createGlobalChatMessage(e) {
			let t = {
				id: H(),
				userId: e.userId,
				username: e.username,
				avatarSeed: dc(e.avatarSeed) ? e.avatarSeed : V(e.userId),
				isHost: B(e.username),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 320),
				stickerId: bi(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: en(e.gifUrl) ? e.gifUrl.trim() : null,
				replyToId: e.replyToId ? e.replyToId.slice(0, 80) : null,
				replyToUsername: e.replyToUsername ? e.replyToUsername.slice(0, 40) : null,
				replyToBody: e.replyToBody ? e.replyToBody.slice(0, 120) : null,
				episodeId: e.episodeId ? e.episodeId.slice(0, 180) : null,
				episodeTitle: e.episodeTitle ? e.episodeTitle.slice(0, 200) : null,
				createdAt: Date.now(),
				reactions: {},
				myReactions: []
			};
			return _e.push(t), _e.length > 200 && _e.splice(0, _e.length - 200), t;
		},
		async deleteGlobalChatMessage(e, t, n = !1) {
			let r = _e.findIndex((t) => t.id === e);
			return r === -1 || !n && _e[r].userId !== t ? !1 : (_e.splice(r, 1), ve.delete(e), !0);
		},
		async toggleGlobalChatReaction(e, t, n) {
			let r = ve.get(e);
			r || (r = /* @__PURE__ */ new Map(), ve.set(e, r));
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
			if (!t || t.length < 2 || Se.has(e.invitedUserId)) return { recorded: !1 };
			let n = e.nowMs ?? Date.now(), r = t.toLowerCase().replace(/[^a-z0-9]/g, ""), i = null;
			for (let e of I.values()) if (e.username.trim().toLowerCase() === t.toLowerCase()) {
				i = e;
				break;
			}
			if (!i && r.length >= 2) {
				for (let e of I.values()) if (e.username.toLowerCase().replace(/[^a-z0-9]/g, "") === r) {
					i = e;
					break;
				}
			}
			if (!i || i.userId === e.invitedUserId) return { recorded: !1 };
			if (e.ipHash) {
				let t = n - 864e5, r = 0;
				for (let n of Se.values()) n.ipHash === e.ipHash && n.createdAt >= t && (r += 1);
				if (r >= 3) return { recorded: !1 };
			}
			return Se.set(e.invitedUserId, {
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
			let n = t ?? Date.now(), r = 18e6, i = /* @__PURE__ */ new Date(n - r), a = Date.UTC(i.getUTCFullYear(), i.getUTCMonth(), i.getUTCDate()) + r, o = Array.from(I.values()), s = o.length, c = o.filter((e) => e.createdAt >= a).length, l = /* @__PURE__ */ new Map(), u = 0;
			for (let t of Se.values()) {
				let n = I.get(t.referrerUserId), r = l.get(t.referrerUserId) ?? {
					username: n?.username ?? t.referrerUsername,
					avatarSeed: n?.avatarSeed ?? V(t.referrerUserId),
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
				let t = I.get(e);
				t && (f = o.filter((e) => e.createdAt <= t.createdAt).length);
			}
			let p = o.slice().sort((e, t) => t.createdAt - e.createdAt).slice(0, 12).map((e) => {
				let t = Se.get(e.userId);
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
			for (let t of r.values()) if (t.donationId === e.donationId) return { ...t };
			let t = e.nowMs ?? Date.now(), n = {
				id: e.id,
				donationId: e.donationId,
				tierId: e.tierId,
				tierName: e.tierName,
				amountUsd: Math.round(e.amountUsd),
				donorDisplayName: e.donorDisplayName,
				applauseCount: 0,
				createdAt: t,
				expiresAt: t + (e.ttlMs ?? 864e5)
			};
			return r.set(n.id, n), { ...n };
		},
		async getLatestActiveCelebration(e) {
			let t = e ?? Date.now(), n = null;
			for (let e of r.values()) e.expiresAt > t && (!n || e.createdAt > n.createdAt) && (n = e);
			return n ? { ...n } : null;
		},
		async incrementCelebrationApplause(e) {
			let t = r.get(e);
			return t ? (t.applauseCount += 1, t.applauseCount) : null;
		},
		async setActiveSession(e, t) {
			i.set(e, t);
		},
		async getActiveSessionId(e) {
			return i.get(e) ?? null;
		},
		async clearActiveSession(e, t) {
			t && i.get(e) !== t || i.delete(e);
		},
		async getUsernameOwner(e) {
			let t = a.get(e.trim().toLowerCase());
			return t ? { ...t } : null;
		},
		async claimUsername(e, t, n) {
			let r = e.trim().toLowerCase();
			if (!r) return !1;
			let i = a.get(r);
			return i ? i.userId === t : (a.set(r, {
				userId: t,
				username: n
			}), !0);
		},
		async listEpisodeInsights() {
			let e = {};
			for (let [t, n] of o) e[t] = { ...n };
			return e;
		},
		async listEpisodeInsightRecords() {
			let e = {};
			for (let [t, n] of s) e[t] = { ...n };
			return e;
		},
		async saveEpisodeInsight(e, t) {
			o.set(e, {
				...t,
				episodeId: e
			}), s.set(e, {
				status: "ready",
				attempts: 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeInsightFailed(e) {
			let t = s.get(e);
			s.set(e, {
				status: "failed",
				attempts: (t?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async listEpisodeClips() {
			let e = {};
			for (let [t, n] of c) e[t] = n.map((e) => ({ ...e }));
			return e;
		},
		async listEpisodeClipRecords() {
			let e = {};
			for (let [t, n] of u) e[t] = { ...n };
			return e;
		},
		async saveEpisodeClips(e, t) {
			let n = t.slice(0, 5).map((t) => ({
				...t,
				episodeId: e
			})), r = n.length > 0 ? n.reduce((e, t) => e + Math.max(0, t.endSeconds - t.startSeconds), 0) / n.length : 0;
			c.set(e, n), u.set(e, {
				status: "ready",
				attempts: 1,
				updatedAt: Date.now(),
				clipCount: n.length,
				avgDurationSeconds: r
			});
		},
		async saveEpisodeClip(e, t) {
			await this.saveEpisodeClips(e, [t]);
		},
		async markEpisodeClipFailed(e) {
			let t = u.get(e);
			u.set(e, {
				status: "failed",
				attempts: (t?.attempts ?? 0) + 1,
				updatedAt: Date.now(),
				clipCount: t?.clipCount ?? 0,
				avgDurationSeconds: t?.avgDurationSeconds ?? 0
			});
		},
		async getEpisodeClipCaptions(e, t) {
			let n = `${e}:${Math.max(0, Math.floor(t || 0))}`, r = l.get(n);
			return r ? { ...r } : null;
		},
		async saveEpisodeClipCaptions(e, t, n) {
			let r = `${e}:${Math.max(0, Math.floor(t || 0))}`;
			l.set(r, {
				updatedAt: Math.floor(n.updatedAt || Date.now()),
				duration: Number(n.duration || 0),
				wordsJson: n.wordsJson
			});
		},
		async listReadyTranscriptEpisodeIds() {
			return Array.from(d.keys());
		},
		async listEpisodeTranscriptRecords() {
			let e = {};
			for (let [t, n] of f) e[t] = { ...n };
			return e;
		},
		async getEpisodeTranscript(e) {
			let t = d.get(e);
			return t ? {
				...t,
				sections: t.sections.map((e) => ({
					...e,
					paragraphs: [...e.paragraphs]
				}))
			} : null;
		},
		async getEpisodeTranscriptsPack(e) {
			let t = Array.from(new Set(e.map((e) => (e || "").trim()).filter(Boolean))).slice(0, 20), n = [];
			for (let e of t) {
				let t = d.get(e);
				t && n.push({
					...t,
					sections: t.sections.map((e) => ({
						...e,
						paragraphs: [...e.paragraphs]
					}))
				});
			}
			return n;
		},
		async saveEpisodeTranscript(e) {
			d.set(e.episodeId, {
				...e,
				sections: e.sections.map((e) => ({
					...e,
					paragraphs: [...e.paragraphs]
				}))
			}), f.set(e.episodeId, {
				status: "ready",
				attempts: 1,
				updatedAt: e.updatedAt || Date.now(),
				wordCount: e.wordCount
			});
		},
		async markEpisodeTranscriptFailed(e, t) {
			let n = f.get(e);
			f.set(e, {
				status: "failed",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: typeof t == "number" && Number.isFinite(t) ? t : Date.now(),
				wordCount: n?.wordCount ?? 0
			});
		},
		async listCommunityReadings(e, t = 24) {
			let n = [];
			for (let t of p.values()) {
				if (F.get(t.requestId)?.fulfilledEpisodeId) continue;
				let r = h.get(t.requestId), i = g.get(t.requestId), a = _.get(t.requestId), o = E.get(t.requestId);
				n.push({
					id: t.id,
					requestId: t.requestId,
					title: t.title,
					subtitle: t.subtitle,
					category: t.category,
					requestedByUserId: t.requestedByUserId,
					requestedByUsername: t.requestedByUsername,
					requestedByAvatarSeed: t.requestedByAvatarSeed,
					readingMinutes: t.readingMinutes,
					wordCount: t.wordCount,
					coverPalette: t.coverPalette,
					coverEmblem: t.coverEmblem,
					...t.coverImageUrl ? { coverImageUrl: t.coverImageUrl } : {},
					likeCount: r ? r.size : 0,
					likedByMe: !!(e && r?.has(e)),
					shareCount: T.get(t.requestId) ?? 0,
					commentCount: o ? o.length : 0,
					readCount: i ? i.size : 0,
					wantAudioCount: a ? a.size : 0,
					wantAudioByMe: !!(e && a?.has(e)),
					createdAt: t.createdAt,
					updatedAt: t.updatedAt
				});
			}
			return n.sort((e, t) => t.createdAt - e.createdAt), n.slice(0, Math.max(1, Math.min(2e3, Math.floor(t))));
		},
		async listCommunityReadingHeadings(e = 500) {
			let t = Math.max(1, Math.min(1e3, Math.floor(e))), n = Array.from(p.values()).slice().sort((e, t) => t.createdAt - e.createdAt).slice(0, t), r = {};
			for (let e of n) {
				let t = [];
				for (let n of e.sections ?? []) {
					if (t.length >= 8) break;
					let e = typeof n.heading == "string" ? n.heading.trim().slice(0, 80) : "", r = typeof n.keyTakeaway == "string" ? n.keyTakeaway.trim().slice(0, 90) : "", i = r ? `${e} — ${r}` : e;
					i && t.push(i);
				}
				t.length > 0 && (r[e.requestId] = t);
			}
			return r;
		},
		async getCommunityReadingFull(e, t) {
			let n = p.get(e);
			if (!n) return null;
			let r = h.get(e), i = g.get(e), a = _.get(e), o = E.get(e), s = F.get(e);
			return {
				...n,
				likeCount: r ? r.size : 0,
				likedByMe: !!(t && r?.has(t)),
				shareCount: T.get(e) ?? 0,
				commentCount: o ? o.length : 0,
				readCount: i ? i.size : 0,
				wantAudioCount: a ? a.size : 0,
				wantAudioByMe: !!(t && a?.has(t)),
				fulfilledEpisodeId: s?.fulfilledEpisodeId ?? null,
				sections: n.sections.map((e) => ({
					...e,
					paragraphs: [...e.paragraphs]
				}))
			};
		},
		async getCommunityReadingsPack(e, t) {
			let n = Array.from(new Set(e.map((e) => (e || "").trim()).filter(Boolean))).slice(0, 20), r = [];
			for (let e of n) {
				let n = p.get(e);
				if (!n) continue;
				let i = h.get(e), a = g.get(e), o = _.get(e), s = E.get(e), c = F.get(e);
				r.push({
					...n,
					likeCount: i ? i.size : 0,
					likedByMe: !!(t && i?.has(t)),
					shareCount: T.get(e) ?? 0,
					commentCount: s ? s.length : 0,
					readCount: a ? a.size : 0,
					wantAudioCount: o ? o.size : 0,
					wantAudioByMe: !!(t && o?.has(t)),
					fulfilledEpisodeId: c?.fulfilledEpisodeId ?? null,
					sections: n.sections.map((e) => ({
						...e,
						paragraphs: [...e.paragraphs]
					}))
				});
			}
			return r;
		},
		async migrateCommunityReadingToEpisode({ requestId: e, episodeId: t, episodeTitle: n, episodeDurationSeconds: r = 0 }) {
			let i = 0, a = h.get(e);
			if (a && a.size > 0) {
				let e = j.get(t);
				e || (e = /* @__PURE__ */ new Set(), j.set(t, e));
				let n = re.get(t);
				n || (n = /* @__PURE__ */ new Map(), re.set(t, n));
				for (let t of a) e.has(t) || (e.add(t), n.set(t, Date.now()), i += 1);
			}
			let o = 0, s = E.get(e) ?? [];
			for (let e of s) {
				let n = `migrated-cread-${e.id}`;
				P.some((e) => e.id === n) || (P.push({
					id: n,
					episodeId: t,
					userId: e.userId,
					username: e.username,
					body: e.body,
					parentId: null,
					createdAt: e.createdAt
				}), o += 1);
			}
			let c = !1;
			if (!d.has(t)) {
				let i = p.get(e);
				if (i) {
					let e = Ea(i, {
						id: t,
						title: n,
						durationSeconds: r
					});
					e && (d.set(t, e), f.set(t, {
						status: "ready",
						attempts: 1,
						updatedAt: e.updatedAt,
						wordCount: e.wordCount
					}), c = !0);
				}
			}
			let l = Array.from(_.get(e) ?? []);
			return {
				migratedLikes: i,
				migratedComments: o,
				migratedTranscript: c,
				audioVoterIds: l
			};
		},
		async listEpisodeOriginCredits() {
			let e = {};
			for (let t of F.values()) {
				if (!t.fulfilledEpisodeId) continue;
				let n = p.get(t.id), r = n?.requestedByUserId || t.userId, i = n?.requestedByUsername || t.username || "Oyente", a = I.get(r);
				e[t.fulfilledEpisodeId] = {
					episodeId: t.fulfilledEpisodeId,
					requestId: t.id,
					userId: r,
					username: i,
					avatarSeed: a?.avatarSeed || n?.requestedByAvatarSeed || r || i,
					coverPalette: n?.coverPalette || da(t.category),
					readingTitle: n?.title || t.title
				};
			}
			return e;
		},
		async listCommunityReadingRecords() {
			let e = {};
			for (let [t, n] of m) e[t] = { ...n };
			return e;
		},
		async countUserReadingsSince(e, t) {
			let n = 0;
			for (let r of p.values()) r.requestedByUserId === e && r.createdAt >= t && (n += 1);
			return n;
		},
		async saveCommunityReading(e) {
			p.set(e.requestId, {
				...e,
				sections: e.sections.map((e) => ({
					...e,
					paragraphs: [...e.paragraphs]
				}))
			}), m.set(e.requestId, {
				status: "ready",
				attempts: 1,
				updatedAt: e.updatedAt || Date.now(),
				wordCount: e.wordCount,
				userId: e.requestedByUserId
			});
		},
		async markCommunityReadingFailed({ requestId: e, userId: t, updatedAtMs: n }) {
			let r = m.get(e);
			m.set(e, {
				status: "failed",
				attempts: (r?.attempts ?? 0) + 1,
				updatedAt: typeof n == "number" && Number.isFinite(n) ? n : Date.now(),
				wordCount: r?.wordCount ?? 0,
				userId: t
			});
		},
		async toggleCommunityReadingLike(e, t) {
			let n = h.get(e), r;
			return n || (n = /* @__PURE__ */ new Set(), h.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				liked: r,
				likeCount: n.size
			};
		},
		async recordCommunityReadingView(e, t) {
			let n = g.get(e);
			return n || (n = /* @__PURE__ */ new Set(), g.set(e, n)), n.add(t), n.size;
		},
		async toggleCommunityReadingAudioVote(e, t) {
			let n = _.get(e), r;
			return n || (n = /* @__PURE__ */ new Set(), _.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				voted: r,
				wantAudioCount: n.size
			};
		},
		async incrementEpisodeShareCount(e) {
			let t = (w.get(e) ?? 0) + 1;
			return w.set(e, t), t;
		},
		async incrementCommunityReadingShareCount(e) {
			let t = (T.get(e) ?? 0) + 1;
			return T.set(e, t), t;
		},
		async listCommunityReadingComments(e, t = 20) {
			return (E.get(e) ?? []).slice(0, Math.max(1, Math.min(50, Math.floor(t))));
		},
		async addCommunityReadingComment({ requestId: e, userId: t, username: n, body: r }) {
			let i = {
				id: H(),
				requestId: e,
				userId: t,
				username: n,
				avatarSeed: t || n,
				body: r,
				createdAt: Date.now()
			}, a = [i, ...E.get(e) ?? []];
			return E.set(e, a), {
				comment: i,
				commentCount: a.length
			};
		},
		async deleteCommunityReadingComment(e, t, n = !1) {
			for (let [r, i] of E.entries()) {
				let a = i.findIndex((t) => t.id === e);
				if (a < 0) continue;
				if (i[a].userId !== t && !n) return { deleted: !1 };
				let o = i.filter((t) => t.id !== e);
				return E.set(r, o), {
					deleted: !0,
					requestId: r,
					commentCount: o.length
				};
			}
			return { deleted: !1 };
		},
		async listCommunityReadingNotes(e, t, n = 60) {
			return (D.get(e) ?? []).filter((e) => e.isPublic || !!t && e.userId === t).slice(0, Math.max(1, Math.min(100, Math.floor(n))));
		},
		async addCommunityReadingNote({ requestId: e, sectionIndex: t, paragraphIndex: n, selectedQuote: r, noteBody: i, isPublic: a, userId: o, username: s }) {
			let c = {
				id: H(),
				requestId: e,
				sectionIndex: Math.max(0, Math.floor(t)),
				paragraphIndex: Math.max(0, Math.floor(n)),
				selectedQuote: r,
				noteBody: i,
				isPublic: !!a,
				userId: o,
				username: s,
				avatarSeed: o || s,
				createdAt: Date.now()
			}, l = D.get(e) ?? [];
			return D.set(e, [c, ...l]), c;
		},
		async deleteCommunityReadingNote(e, t, n = !1) {
			for (let [r, i] of D.entries()) {
				let a = i.findIndex((t) => t.id === e);
				if (!(a < 0)) return i[a].userId !== t && !n ? { deleted: !1 } : (D.set(r, i.filter((t) => t.id !== e)), {
					deleted: !0,
					requestId: r
				});
			}
			return { deleted: !1 };
		},
		async getUserCommunityReadingProgress(e, t) {
			let n = O.get(`${e}:${t}`);
			return n ? {
				scrollPct: n.scrollPct,
				solvedMap: { ...n.solvedMap },
				solvedCount: n.solvedCount,
				totalPracticeCount: n.totalPracticeCount,
				lastOpenedAt: n.lastOpenedAt
			} : null;
		},
		async upsertUserCommunityReadingProgress({ userId: e, requestId: t, scrollPct: n, solvedMap: r, totalPracticeCount: i }) {
			let a = `${e}:${t}`, o = O.get(a), s = {};
			for (let [e, t] of Object.entries(r || {}).slice(0, 48)) t === !0 && /^[0-9]+-[0-9]+$/.test(e) && (s[e] = !0);
			let c = Date.now();
			O.set(a, {
				userId: e,
				requestId: t,
				scrollPct: Math.max(o?.scrollPct ?? 0, Math.max(0, Math.min(100, Math.round(n)))),
				solvedMap: s,
				solvedCount: Object.keys(s).length,
				totalPracticeCount: Math.max(o?.totalPracticeCount ?? 0, Math.max(0, Math.round(i || 0))),
				lastOpenedAt: c,
				updatedAt: c
			});
		},
		async listUserCommunityReadingLibrary(e, t = 40) {
			let n = [];
			for (let t of O.values()) {
				if (t.userId !== e) continue;
				let r = p.get(t.requestId);
				r && n.push({
					requestId: t.requestId,
					title: r.title,
					subtitle: r.subtitle,
					category: r.category,
					readingMinutes: r.readingMinutes,
					coverPalette: r.coverPalette,
					scrollPct: t.scrollPct,
					solvedMap: { ...t.solvedMap },
					solvedCount: t.solvedCount,
					totalPracticeCount: t.totalPracticeCount,
					lastOpenedAt: t.lastOpenedAt,
					updatedAt: t.updatedAt
				});
			}
			n.sort((e, t) => t.lastOpenedAt - e.lastOpenedAt);
			let r = [];
			for (let [t, n] of D.entries()) {
				let i = p.get(t);
				if (i) for (let t of n) t.userId === e && r.push({
					...t,
					readingTitle: i.title,
					readingCategory: i.category
				});
			}
			return r.sort((e, t) => t.createdAt - e.createdAt), {
				history: n.slice(0, t),
				notes: r.slice(0, t)
			};
		},
		async getUserCompanionName(e) {
			return k.get(e) ?? null;
		},
		async setUserCompanionName(e, t) {
			let n = t ? t.trim() : "";
			n ? k.set(e, n) : k.delete(e);
		},
		async listEpisodeGuideSummaries() {
			let e = {};
			for (let t of ee.values()) {
				let n = e[t.episodeId] ?? [];
				n.push(bs(t)), n.sort((e, t) => e.guideIndex - t.guideIndex), e[t.episodeId] = n;
			}
			return e;
		},
		async getEpisodeGuideFull(e) {
			let t = ee.get(e);
			return t ? {
				...t,
				pages: t.pages.map((e) => ({ ...e }))
			} : null;
		},
		async saveEpisodeGuide(e) {
			ee.set(e.id, {
				...e,
				pages: e.pages.map((e) => ({ ...e }))
			});
		},
		async countEpisodeGuides(e) {
			let t = 0;
			for (let n of ee.values()) n.episodeId === e && (t += 1);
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
			return A.set(t.id, t), { ...t };
		},
		async getGuideOrderByReference(e) {
			for (let t of A.values()) if (t.reference === e) return { ...t };
			return null;
		},
		async getGuideOrderByPaymentLinkId(e) {
			for (let t of A.values()) if (t.paymentLinkId === e) return { ...t };
			return null;
		},
		async markGuideOrderApproved(e, t) {
			let n = A.get(e);
			if (!n) return {
				transitioned: !1,
				order: null
			};
			let r = n.status !== "approved";
			n.status = "approved", n.approvedAt = t ?? Date.now();
			let i = te.get(n.userId);
			return i || (i = /* @__PURE__ */ new Set(), te.set(n.userId, i)), i.add(n.guideId), {
				transitioned: r,
				order: { ...n }
			};
		},
		async listUserUnlockedGuideIds(e) {
			return Array.from(te.get(e) ?? []);
		},
		async hasUserUnlockedGuide(e, t) {
			return !!te.get(e)?.has(t);
		},
		async listEngagedPositiveUserIdsForEpisode(e, t = 200) {
			let n = Math.max(1, Math.min(500, Math.floor(t))), r = /* @__PURE__ */ new Set(), i = j.get(e);
			if (i) for (let e of i) r.add(e);
			let a = M.get(e);
			if (a) for (let e of a) r.add(e);
			let o = N.get(e);
			if (o) for (let [e, t] of o.entries()) t >= 4 && r.add(e);
			let s = Ce.get(e);
			if (s) {
				let e = /* @__PURE__ */ new Set([
					"mindblown",
					"inspired",
					"heart",
					"fire"
				]);
				for (let [t, n] of s.entries()) if (e.has(t)) for (let e of n) r.add(e);
			}
			for (let t of P) t.episodeId === e && t.userId && Cs(t.body) && r.add(t.userId);
			return Array.from(r).slice(0, n);
		},
		async claimValueContentPushSlot(e, t = xs, n = Date.now()) {
			let r = ne.get(e) ?? 0;
			return r > 0 && n - r < t ? !1 : (ne.set(e, n), !0);
		},
		async getUserNewsPrefs(e) {
			let t = v.get(e);
			return t ? {
				...t,
				countries: [...t.countries],
				categories: [...t.categories]
			} : null;
		},
		async saveUserNewsPrefs(e, t) {
			let n = {
				enabled: !!t.enabled,
				countries: bo(t.countries),
				categories: xo(t.categories),
				...So(t.notifyHour, t.notifyMinute),
				timeZone: Co(t.timeZone),
				lastNotifiedDate: t.lastNotifiedDate ?? null,
				updatedAt: Date.now()
			};
			return v.set(e, n), {
				...n,
				countries: [...n.countries],
				categories: [...n.categories]
			};
		},
		async listActiveNewsSubscribers() {
			let e = [];
			for (let [t, n] of v.entries()) n.enabled && e.push({
				userId: t,
				prefs: {
					...n,
					countries: [...n.countries],
					categories: [...n.categories]
				}
			});
			return e;
		},
		async markUserNewsNotified(e, t) {
			let n = v.get(e);
			n && v.set(e, {
				...n,
				lastNotifiedDate: t,
				updatedAt: Date.now()
			});
		},
		async getDailyNewsEdition(e, t, n) {
			let r = vo(e, t), i = y.get(r);
			if (!i) return null;
			let a = x.get(r), o = S.get(r);
			return {
				...i,
				items: i.items.map((e) => ({ ...e })),
				likeCount: a ? a.size : 0,
				likedByMe: !!(n && a?.has(n)),
				commentCount: o ? o.length : 0,
				shareCount: C.get(r) ?? 0
			};
		},
		async getLatestDailyNewsEditionForCountry(e, t) {
			let n = String(e || "CO").toUpperCase(), r = Array.from(y.values()).filter((e) => e.countryCode === n).slice().sort((e, t) => t.editionDate.localeCompare(e.editionDate))[0];
			return r ? this.getDailyNewsEdition(r.countryCode, r.editionDate, t) : null;
		},
		async getDailyNewsEditionRecord(e, t) {
			return b.get(vo(e, t)) ?? null;
		},
		async saveDailyNewsEdition(e) {
			let t = b.get(e.id);
			y.set(e.id, {
				...e,
				editorialTier: e.editorialTier === "blog" ? "blog" : "rss",
				items: e.items.map((e) => ({ ...e }))
			}), b.set(e.id, {
				status: "ready",
				attempts: (t?.attempts ?? 0) + 1,
				updatedAt: e.updatedAt
			});
		},
		async markDailyNewsEditionFailed(e, t, n = Date.now()) {
			let r = vo(e, t), i = b.get(r);
			b.set(r, {
				status: i?.status === "ready" ? "ready" : "failed",
				attempts: (i?.attempts ?? 0) + 1,
				updatedAt: n
			});
		},
		async toggleDailyNewsLike(e, t) {
			let n = x.get(e);
			n || (n = /* @__PURE__ */ new Set(), x.set(e, n));
			let r = !1;
			return n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				liked: r,
				likeCount: n.size
			};
		},
		async listDailyNewsComments(e, t = 60) {
			return (S.get(e) ?? []).slice().sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(120, Math.floor(t))));
		},
		async addDailyNewsComment({ editionId: e, countryCode: t, userId: n, username: r, body: i }) {
			let a = S.get(e) ?? [], o = {
				id: H(),
				editionId: e,
				countryCode: t,
				userId: n,
				username: r,
				avatarSeed: I.get(n)?.avatarSeed || n || r,
				body: i,
				createdAt: Date.now()
			};
			return a.unshift(o), S.set(e, a), {
				comment: o,
				commentCount: a.length
			};
		},
		async deleteDailyNewsComment(e, t, n) {
			for (let [r, i] of S.entries()) {
				let a = i.findIndex((t) => t.id === e);
				if (a >= 0) return i[a].userId !== t && !n ? { deleted: !1 } : (i.splice(a, 1), S.set(r, i), {
					deleted: !0,
					editionId: r,
					commentCount: i.length
				});
			}
			return { deleted: !1 };
		},
		async incrementDailyNewsShare(e) {
			let t = (C.get(e) ?? 0) + 1;
			return C.set(e, t), { shareCount: t };
		},
		async listPriorityDonorUserIds(t, n = 5) {
			let r = /* @__PURE__ */ new Set(), i = Math.max(1, Math.round(n));
			for (let n of e.values()) {
				let e = n.approvedAt ?? n.createdAt;
				n.status === "approved" && n.amountUsd >= i && e >= t && n.userId && r.add(n.userId);
			}
			return r;
		},
		async createAdminStudioMessage({ userId: e, username: n, category: r, title: i, creatorHint: a = "", details: o = "" }) {
			let s = {
				id: H(),
				userId: e,
				username: n,
				category: hc.has(r) ? r : "Libros",
				title: i.replace(/\s+/g, " ").trim().slice(0, 120),
				creatorHint: a.replace(/\s+/g, " ").trim().slice(0, 90),
				details: o.replace(/\s+/g, " ").trim().slice(0, 420),
				status: "open",
				createdAt: Date.now()
			};
			return t.unshift(s), { ...s };
		},
		async listAdminStudioMessages(e = 60) {
			return t.slice().sort((e, t) => e.status === t.status ? t.createdAt - e.createdAt : e.status === "open" ? -1 : 1).slice(0, Math.max(1, Math.min(100, Math.floor(e)))).map((e) => ({ ...e }));
		},
		async resolveAdminStudioMessage(e) {
			let n = t.find((t) => t.id === e);
			return n ? (n.status = "resolved", !0) : !1;
		},
		async listUserIdsByUsernames(e) {
			let t = new Set(e.map((e) => e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase()).filter(Boolean)), n = /* @__PURE__ */ new Set();
			for (let e of I.values()) {
				let r = e.username.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
				t.has(r) && n.add(e.userId);
			}
			for (let [e, r] of a.entries()) t.has(e) && n.add(r.userId);
			return Array.from(n);
		},
		async listFollowerIdsExcludingBlocked(e, t = 500) {
			let n = Math.max(1, Math.min(500, Math.floor(t))), r = [];
			for (let [t, i] of we.entries()) if (t !== e && i.has(e) && !L.get(t)?.has(e) && (r.push(t), r.length >= n)) break;
			return r;
		},
		async listReadingTranslations(e, t, r) {
			let i = `${e}|${t}|${r}|`, a = [];
			for (let [e, t] of n.entries()) e.startsWith(i) && a.push({
				chunkKey: t.chunkKey,
				sourceHash: t.sourceHash,
				texts: [...t.texts]
			});
			return a;
		},
		async saveReadingTranslation(e) {
			let t = `${e.kind}|${e.contentId}|${e.lang}|${e.chunkKey}`;
			n.set(t, {
				chunkKey: e.chunkKey,
				sourceHash: e.sourceHash,
				texts: [...e.texts]
			});
		}
	};
}();
function C4(e, t) {
	let n = Date.now();
	if (x4.size > m4) for (let [e, t] of x4) t.resetAt <= n && x4.delete(e);
	let r = x4.get(e);
	return !r || r.resetAt <= n ? (x4.set(e, {
		count: 1,
		resetAt: n + S2
	}), !0) : r.count >= t ? !1 : (r.count += 1, !0);
}
function w4(e) {
	let t = e.VAPID_PUBLIC_KEY?.trim() || "", n = e.VAPID_PRIVATE_KEY?.trim() || "";
	return !t || !n ? null : {
		publicKey: t,
		privateKey: n,
		subject: e.VAPID_SUBJECT?.trim() || "mailto:hola@enresumido.com"
	};
}
async function T4(e, t, n = Date.now()) {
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
async function E4(e, t) {
	let n = w4(e);
	if (!n) return {
		checked: !1,
		added: 0,
		sent: 0,
		removed: 0
	};
	let r = J(e), { episodes: i } = await T4((t ?? await b3(!0)).episodes, e), a = i.map((e) => e.id);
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
			let i = t[0], a = await n_(e, {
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
		for (let n of c) for (let i of t) if (xa(i.title, [n], i.category)) {
			await r.markTopicRequestFulfilled(i.id, n.id);
			let t = await r.migrateCommunityReadingToEpisode({
				requestId: i.id,
				episodeId: n.id,
				episodeTitle: n.title,
				episodeDurationSeconds: n.durationSeconds || 0
			}), a = await r.listTopicRequestVoterIds(i.id), o = Array.from(/* @__PURE__ */ new Set([...a, ...t.audioVoterIds]));
			o.length > 0 && await e3(e, o, {
				title: "¡Tu pedido ya tiene audio oficial!",
				body: `«${n.title}» ya está disponible para escuchar y leer en EnResumido.`,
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
async function e3(e, t, n) {
	let r = w4(e);
	if (!r || t.length === 0) return;
	let i = J(e), a = (await i.listPushSubscriptionsByUserIds(t)).filter((e) => e.socialEnabled !== !1);
	a.length !== 0 && await Promise.all(a.map(async (e) => {
		(await n_(e, n, r)).gone && await i.deletePushSubscription(e.endpoint);
	}));
}
async function t3(e, t, n, r) {
	let i = await t.evaluateAndRecordViralEpisode({
		episodeId: n,
		episodeTitle: r
	});
	if (!i.triggered) return {
		viralTriggered: !1,
		sent: 0
	};
	let a = w4(e);
	if (!a) return {
		viralTriggered: !0,
		sent: 0
	};
	let o = new Set(i.excludeUserIds), s = (await t.listPushSubscriptions(1e3)).filter((e) => e.socialEnabled !== !1 && (!e.userId || !o.has(e.userId))), c = 0;
	for (let e = 0; e < s.length; e += 20) {
		let o = s.slice(e, e + 20), l = await Promise.all(o.map(async (e) => {
			let o = await n_(e, {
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
async function n3(e, t, n, r) {
	let i = w4(e);
	if (!i) return 0;
	let a = (await t.listPushSubscriptions(1e3)).filter((e) => e.socialEnabled !== !1), o = r ? `👑 ¡${n.donorDisplayName} donó $${n.amountUsd} en EnResumido!` : `👑 ¡Un oyente acaba de donar $${n.amountUsd}!`, s = `/?celebrate=${encodeURIComponent(n.id)}`, c = 0;
	for (let e = 0; e < a.length; e += 20) {
		let r = a.slice(e, e + 20), l = await Promise.all(r.map(async (e) => {
			let r = await n_(e, {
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
async function r3(e, t, n, r) {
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
		}, i = n3(e, t, s, o.showName).catch(() => 0), a = K(e, n).catch(() => void 0);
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
function i3(e) {
	let t = Date.now();
	if (b4.size > m4) for (let [e, n] of b4) n.resetAt <= t && b4.delete(e);
	let n = b4.get(e);
	return !n || n.resetAt <= t ? (b4.set(e, {
		count: 1,
		resetAt: t + o4
	}), !0) : n.count >= a4 ? !1 : (n.count += 1, !0);
}
function a3(e, t) {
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
	return p && D.push("", "[STACK TRACE]", p), T && D.push("", "[DETALLE TÉCNICO EXTRA]", T), E && D.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", E), D.join("\n").slice(0, s4);
}
function J(e) {
	return e.DB ? ml(e.DB) : S4;
}
function o3(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function Y(e, t = 200, n) {
	let r = o3({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function s3(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function c3(e, t, n, r) {
	if (!(r === "POST" || r === "DELETE" || n.startsWith("/api/account/") || n.startsWith("/api/guides/") || n.startsWith("/api/readings/") || n.startsWith("/api/news/") || n.startsWith("/api/bible/") || n.startsWith("/api/curator/") || n.startsWith("/api/admin/") || n.startsWith("/api/studio/") || n.startsWith("/api/safety/") || n === "/api/translations/chunk" || n === "/api/club/ws-token" || n === "/api/rooms/ws-token" || n === "/api/stream" || n === "/api/audio-proxy" || n === "/api/clip-audio" || n === "/api/clip-captions" || n === "/api/episodes/transcript" || n === "/api/episodes/transcripts-pack" || n === "/api/readings/read" || n === "/api/readings/pack")) return !1;
	let i = e.headers.get("sec-fetch-site")?.trim().toLowerCase(), a = e.headers.get("sec-fetch-mode")?.trim().toLowerCase();
	if (n === "/api/stream" || n === "/api/audio-proxy" || n === "/api/clip-audio" || n === "/api/clip-captions" || n === "/api/episodes/transcript" || n === "/api/episodes/transcripts-pack" || n === "/api/readings/read" || n === "/api/readings/pack") return !!(a === "navigate" || i && i !== "same-origin");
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
function l3(e) {
	if (!(v4.size <= m4)) {
		for (let [t, n] of v4) n.resetAt <= e && v4.delete(t);
		if (v4.size > m4) {
			let e = v4.size - m4, t = 0;
			for (let n of v4.keys()) if (v4.delete(n), (t += 1) >= e) break;
		}
	}
}
function u3(e) {
	let t = Date.now();
	l3(t);
	let n = v4.get(e);
	return !n || n.resetAt <= t ? (v4.set(e, {
		count: 1,
		resetAt: t + d4
	}), !0) : n.count >= u4 ? !1 : (n.count += 1, !0);
}
var d3 = 15, f3 = 6e5, p3 = /* @__PURE__ */ new Map();
function m3(e) {
	let t = Date.now();
	if (p3.size > m4) for (let [e, n] of p3) n.resetAt <= t && p3.delete(e);
	let n = p3.get(e);
	return !n || n.resetAt <= t ? (p3.set(e, {
		count: 1,
		resetAt: t + f3
	}), !0) : n.count >= d3 ? !1 : (n.count += 1, !0);
}
function h3(e) {
	p3.delete(e);
}
function g3(e) {
	v4.delete(e);
}
function Z(e) {
	let t = Date.now();
	if (y4.size > m4) for (let [e, n] of y4) n.resetAt <= t && y4.delete(e);
	let n = y4.get(e);
	return !n || n.resetAt <= t ? (y4.set(e, {
		count: 1,
		resetAt: t + p4
	}), !0) : n.count >= f4 ? !1 : (n.count += 1, !0);
}
async function _3(e, t, n) {
	let r = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!r) return {
		session: null,
		replaced: !1
	};
	let i = ii(e.headers.get("cookie"));
	if (!i) return {
		session: null,
		replaced: !1
	};
	let a = await ni(i, Er(r, t.SESSION_SECRET));
	if (!a) return {
		session: null,
		replaced: !1
	};
	if (a.sid) try {
		let e = await J(t).getActiveSessionId(a.cid);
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
async function Q(e, t) {
	let n = await _3(e, t);
	return n.session ? {
		userId: n.session.userId,
		username: n.session.username
	} : null;
}
function v3(e) {
	let t = sr(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: Cn(r),
		history: t,
		hasPin: Cr(e.customer_code)
	};
}
function y3(e) {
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
		if (t && Number.parseInt(t, 10) > h4) return null;
		let n = await e.text();
		if (n.length > h4) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function b3(e = !1) {
	let t = Date.now();
	if (!e && g4 && t - _4 < y2) return g4;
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
			signal: AbortSignal.timeout(C2)
		}, i = await fetch(D, r);
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = se(await i.text(), D);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return g4 = a, _4 = t, a;
	} catch (e) {
		if (g4) return g4;
		throw e;
	}
}
async function x3(n, u, d) {
	let f = new URL(n.url), { pathname: h } = f, g = n.method.toUpperCase(), _ = u.LOYVERSE_API_TOKEN?.trim() || "", v = s3(n, f);
	if (h === "/api/internal/guardian-alert" && g === "POST") {
		let e = u.CLUB_LIVE_SECRET?.trim() || "", t = n.headers.get("X-Club-Secret")?.trim() || "";
		if (!e || !t || !function(e, t) {
			return b1(v1.encode(e), v1.encode(t));
		}(t, e)) return Y({ error: "No autorizado." }, 401);
		let r = await $(n);
		if (!r) return Y({ error: "Payload inválido." }, 400);
		let i = typeof r.userId == "string" ? r.userId.trim().slice(0, 120) : "", a = typeof r.username == "string" ? r.username.trim().slice(0, 60) : "", o = typeof r.body == "string" ? r.body.trim().slice(0, 420) : "", s = typeof r.contentId == "string" ? r.contentId.trim().slice(0, 120) : "", c = typeof r.roomId == "string" ? r.roomId.trim().slice(0, 80) : null, l = typeof r.episodeId == "string" ? r.episodeId.trim().slice(0, 120) : null, f = typeof r.episodeTitle == "string" ? r.episodeTitle.trim().slice(0, 140) : null;
		if (!i || !a || !o || !s) return Y({ error: "Faltan campos." }, 400);
		let p = f2(u, J(u), {
			surface: "room_note",
			contentId: s,
			userId: i,
			username: a,
			body: o,
			roomId: c,
			episodeId: l,
			episodeTitle: f
		});
		return d?.waitUntil ? (d.waitUntil(p.catch(() => void 0)), Y({
			ok: !0,
			queued: !0
		}, 202)) : Y({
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
		])) return Y({ error: "Firma de webhook inválida." }, 401);
		let t = null;
		try {
			t = JSON.parse(e);
		} catch {
			return Y({ error: "JSON inválido." }, 400);
		}
		let r = b(t);
		if (r.isApproved) {
			let e = J(u), t = r.paymentLinkId ? await e.getDonationByPaymentLinkId(r.paymentLinkId) : r.reference ? await e.getDonationByReference(r.reference) : null;
			if (t) await r3(u, e, t, d);
			else {
				let t = r.paymentLinkId ? await e.getGuideOrderByPaymentLinkId(r.paymentLinkId) : r.reference ? await e.getGuideOrderByReference(r.reference) : null;
				t && await e.markGuideOrderApproved(t.id);
			}
		}
		return Y({ ok: !0 });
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
	if (c3(n, f, h, g)) return Y({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (h === "/api/health" && g === "GET") return Y({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!_,
			socialDb: !!u.DB,
			pushConfigured: !!w4(u)
		}
	});
	if (h === "/api/og-reading-svg" && (g === "GET" || g === "HEAD")) {
		let e = f.searchParams.get("id")?.trim() || "";
		if (!e || e.length > 120) return Y({ error: "Parámetro id requerido." }, 400);
		let t = await J(u).getCommunityReadingFull(e, null);
		if (!t) return Y({ error: "Lectura no encontrada." }, 404);
		let n = a1(t);
		return new Response(g === "HEAD" ? null : n, {
			status: 200,
			headers: {
				"Content-Type": "image/svg+xml; charset=utf-8",
				"Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
				"Content-Security-Policy": "default-src 'none'; sandbox",
				"Cross-Origin-Resource-Policy": "cross-origin",
				"Access-Control-Allow-Origin": "*",
				"X-Content-Type-Options": "nosniff"
			}
		});
	}
	if (h === "/api/og-image" && (g === "GET" || g === "HEAD")) {
		let e = f.searchParams.get("ep")?.trim() || "", t = f.searchParams.get("saga")?.trim() || "", n = f.searchParams.get("reading")?.trim() || "";
		if (!e && !t && !n || e.length > 200 || t.length > 200 || n.length > 200) return Y({ error: "Parámetro ep, saga o reading requerido." }, 400);
		let r = f.searchParams.get("format") === "landscape" ? "landscape" : "square", i = "", a = null;
		if (n) try {
			if (!await J(u).getCommunityReadingFull(n, null)) return Response.redirect(`${f.origin}/og-enresumido-v5.png`, 302);
			let e = `${f.origin}/api/og-reading-svg?id=${encodeURIComponent(n)}`;
			a = `https://wsrv.nl/?url=${encodeURIComponent(e)}&w=800&h=800&output=jpg&q=88`;
		} catch {
			return Response.redirect(`${f.origin}/og-enresumido-v5.png`, 302);
		}
		else {
			try {
				let n = await b3(!1);
				i = e ? n.episodes.find((t) => t.id === e)?.imageUrl || "" : C_(n.episodes).find((e) => e.id === t)?.coverUrl || "";
			} catch {
				return Response.redirect(`${f.origin}/og-enresumido-v5.png`, 302);
			}
			if (!(a = i ? s1(i, r) : null)) return Response.redirect(`${f.origin}/og-enresumido-v5.png`, 302);
		}
		let o = null;
		try {
			let e = await fetch(a, { headers: { Accept: "image/jpeg,image/*,*/*;q=0.8" } }), t = (e.headers.get("content-type") || "").toLowerCase();
			e.ok && t.startsWith("image/") && (o = e);
		} catch {
			o = null;
		}
		if (!o && i) try {
			let e = await fetch(i, { headers: { Accept: "image/*,*/*;q=0.8" } }), t = (e.headers.get("content-type") || "").toLowerCase();
			e.ok && t.startsWith("image/") && (o = e);
		} catch {
			o = null;
		}
		if (!o) return Response.redirect(`${f.origin}/og-enresumido-v5.png`, 302);
		let s = new Headers({
			"Content-Type": o.headers.get("content-type") || "image/jpeg",
			"Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
			"Cross-Origin-Resource-Policy": "cross-origin",
			"Access-Control-Allow-Origin": "*",
			"X-Content-Type-Options": "nosniff"
		}), c = o.headers.get("content-length");
		return c && s.set("Content-Length", c), new Response(g === "HEAD" ? null : o.body, {
			status: 200,
			headers: s
		});
	}
	if (h === "/api/push/public-key" && g === "GET") {
		let e = w4(u);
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
		if (!C4(`sub:${X(n)}`, b2)) return Y({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		if (!w4(u)) return Y({ error: "Notificaciones push no configuradas." }, 503);
		let e = await $(n), t = typeof e?.endpoint == "string" ? e.endpoint.trim() : "", r = e?.keys && typeof e.keys == "object" ? e.keys : null, i = typeof r?.p256dh == "string" ? r.p256dh.trim() : "", a = typeof r?.auth == "string" ? r.auth.trim() : "";
		if (!Cg(t) || !wg(i, a)) return Y({ error: "Suscripción de notificaciones inválida." }, 400);
		let o = await Q(n, u);
		return await J(u).upsertPushSubscription({
			endpoint: t,
			p256dh: i,
			auth: a,
			userId: o?.userId ?? null,
			username: o?.username ?? null
		}), Y({
			ok: !0,
			subscribed: !0
		});
	}
	if (h === "/api/push/unsubscribe" && g === "POST") {
		if (!C4(`unsub:${X(n)}`, b2)) return Y({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		let e = await $(n), t = typeof e?.endpoint == "string" ? e.endpoint.trim() : "";
		return Cg(t) ? (await J(u).deletePushSubscription(t), Y({
			ok: !0,
			subscribed: !1
		})) : Y({ error: "Dirección de suscripción inválida." }, 400);
	}
	if (h === "/api/push/preferences" && g === "GET") {
		let e = f.searchParams.get("endpoint")?.trim() || "";
		if (!Cg(e)) return Y({ error: "Dirección inválida." }, 400);
		let t = await J(u).getPushSubscriptionByEndpoint(e);
		return Y(t ? {
			categories: t.categories ?? [],
			socialEnabled: t.socialEnabled !== !1
		} : {
			categories: [],
			socialEnabled: !0
		});
	}
	if (h === "/api/push/preferences" && g === "POST") {
		if (!C4(`prefs:${X(n)}`, b2)) return Y({ error: "Demasiados cambios seguidos. Espera un momento." }, 429);
		let e = await $(n), t = typeof e?.endpoint == "string" ? e.endpoint.trim() : "";
		if (!Cg(t)) return Y({ error: "Dirección de suscripción inválida." }, 400);
		let r = dl(e?.categories), i = e?.socialEnabled !== !1;
		return await J(u).updatePushPreferences(t, {
			categories: r,
			socialEnabled: i
		}) ? Y({
			ok: !0,
			categories: r,
			socialEnabled: i
		}) : Y({ error: "Dispositivo no suscrito." }, 404);
	}
	if (h === "/api/push/test" && g === "POST") {
		if (!C4(`test:${X(n)}`, x2)) return Y({ error: "Espera unos minutos antes de enviar otra prueba." }, 429);
		let e = w4(u);
		if (!e) return Y({ error: "Notificaciones push no configuradas." }, 503);
		let t = await $(n), r = typeof t?.endpoint == "string" ? t.endpoint.trim() : "";
		if (!Cg(r)) return Y({ error: "Dirección de suscripción inválida." }, 400);
		let i = J(u), a = await i.getPushSubscriptionByEndpoint(r);
		if (!a) return Y({ error: "Este dispositivo aún no está suscrito." }, 404);
		let o = await n_(a, {
			title: "Notificaciones activas en EnResumido",
			body: "Te avisaremos apenas se publique un nuevo audio, aunque la app esté cerrada.",
			url: "/",
			tag: "er-test-push"
		}, e);
		return o.gone ? (await i.deletePushSubscription(r), Y({
			ok: !1,
			gone: !0,
			error: "Tu suscripción expiró. Vuelve a activarla."
		}, 410)) : Y({
			ok: o.ok,
			status: o.status
		}, o.ok ? 200 : 502);
	}
	if (h === "/api/telemetry/bug" && g === "POST") {
		if (l4(n.headers.get("User-Agent") ?? "")) return Y({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		if (!i3(`bug:${X(n)}`)) return Y({ error: "Límite de reportes alcanzado." }, 429);
		let e = await $(n);
		if (!e) return Y({ error: "Reporte inválido." }, 400);
		if (typeof e.userAgent == "string" && l4(e.userAgent)) return Y({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		let t = typeof e.type == "string" ? e.type.trim() : "", r = typeof e.message == "string" ? e.message.trim() : "";
		if (!t || t.length > 60 || !r || r.length > 2e3) return Y({ error: "Faltan campos obligatorios del reporte." }, 400);
		let i = a3(e, n), a = !1;
		if (u.DISABLE_BUG_FORWARDING) a = !0;
		else try {
			let e = new URLSearchParams();
			e.set(E2, i), a = (await fetch(T2, {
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
		return Y({
			ok: !0,
			forwarded: a,
			...u.DISABLE_BUG_FORWARDING ? { preview: i } : {}
		});
	}
	if (h === "/api/social/growth" && g === "GET") {
		let e = await Q(n, u);
		return Y(await J(u).getCommunityGrowthStats(e?.userId ?? null), 200, e ? { cacheControl: "no-store" } : { cacheControl: "public, max-age=30, s-maxage=30" });
	}
	if (h === "/api/donations/create-checkout" && g === "POST") {
		if (!i3(`donation:${X(n)}`)) return Y({ error: "Demasiados intentos. Espera un momento." }, 429);
		let t = u.BOLD_IDENTITY_KEY?.trim() || "";
		if (!t) return Y({ error: "La pasarela de pagos aún no está configurada en el servidor." }, 503);
		let r = await $(n);
		if (!r) return Y({ error: "Solicitud inválida." }, 400);
		let i = typeof r.tierId == "string" ? r.tierId.trim() : "", a = e.find((e) => e.id === i);
		if (!a) return Y({ error: "Nivel de café inválido." }, 400);
		let o = r.showName === !0, s = await Q(n, u), c = o && s?.username ? s.username.slice(0, 40) : "Un oyente", l = `ER-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`, d = `${f.origin}/api/donations/return?donation_ref=${encodeURIComponent(l)}`, m = u.BOLD_CURRENCY?.trim().toUpperCase() === "USD" ? "USD" : "COP", h = Number(u.BOLD_USD_TO_COP || ""), g = Number.isFinite(h) && h >= 1e3 ? h : 4e3;
		try {
			let e = await p(t, {
				amountUsd: a.amountUsd,
				description: `${a.name} — EnResumido`,
				callbackUrl: d,
				currency: m,
				usdToCopRate: g
			});
			return await J(u).createDonation({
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
			}), Y({
				ok: !0,
				reference: l,
				checkoutUrl: e.url,
				amountUsd: a.amountUsd,
				amountCop: e.amountCop,
				currency: e.currency
			});
		} catch (e) {
			return Y({ error: e instanceof Error ? e.message : "No se pudo iniciar el pago con Bold." }, 502);
		}
	}
	if (h === "/api/donations/status" && g === "GET") {
		if (!Z(`order-status:${X(n)}`)) return Y({ error: "Demasiadas consultas seguidas. Espera unos segundos." }, 429);
		let e = f.searchParams.get("ref")?.trim() || "";
		if (!/^[A-Za-z0-9_-]{6,64}$/.test(e)) return Y({ error: "Referencia de donación inválida." }, 400);
		let t = J(u), r = await t.getDonationByReference(e);
		if (!r) return Y({ error: "Donación no encontrada." }, 404);
		let i = null;
		if (r.status === "pending" && r.paymentLinkId && u.BOLD_IDENTITY_KEY?.trim()) {
			if (await m(u.BOLD_IDENTITY_KEY.trim(), r.paymentLinkId) === "PAID") {
				let e = await r3(u, t, r, d);
				r = e.donation, i = e.celebration;
			}
		} else r.status === "approved" && r.amountUsd >= 50 && (i = await t.getLatestActiveCelebration());
		return Y({
			ok: !0,
			donation: r,
			celebration: i
		}, 200, { cacheControl: "no-store" });
	}
	if (h === "/api/donations/celebration" && g === "GET") return Y({
		ok: !0,
		celebration: await J(u).getLatestActiveCelebration()
	}, 200, { cacheControl: "no-store" });
	if (h === "/api/donations/celebration/applaud" && g === "POST") {
		if (!i3(`applaud:${X(n)}`)) return Y({ error: "Demasiados aplausos seguidos." }, 429);
		let e = await $(n), t = typeof e?.celebrationId == "string" ? e.celebrationId.trim() : "";
		if (!t) return Y({ error: "Falta el identificador de la celebración." }, 400);
		let r = await J(u).incrementCelebrationApplause(t);
		if (r === null) return Y({ error: "Celebración no encontrada." }, 404);
		let i = {
			type: "celebration_applause",
			celebrationId: t,
			applauseCount: r
		};
		return d?.waitUntil ? d.waitUntil(K(u, i)) : K(u, i), Y({
			ok: !0,
			applauseCount: r
		});
	}
	if (h === "/api/sponsors/inquiry" && g === "POST") {
		if (!i3(`sponsor:${X(n)}`)) return Y({ error: "Límite de solicitudes alcanzado. Espera unos minutos." }, 429);
		let e = await $(n);
		if (!e) return Y({ error: "Solicitud inválida." }, 400);
		let f = typeof e.companyName == "string" ? e.companyName.replace(/\s+/g, " ").trim() : "", p = typeof e.contactName == "string" ? e.contactName.replace(/\s+/g, " ").trim() : "", m = (typeof e.contactEmail == "string" ? e.contactEmail : typeof e.contactChannel == "string" ? e.contactChannel : "").replace(/\s+/g, " ").trim(), h = typeof e.websiteOrSocial == "string" ? e.websiteOrSocial.replace(/\s+/g, " ").trim().slice(0, 200) : "", g = typeof e.sector == "string" ? e.sector.trim() : "", _ = typeof e.budgetRange == "string" ? e.budgetRange.trim() : "", v = typeof e.startDate == "string" ? e.startDate.trim() : "", y = typeof e.objective == "string" ? e.objective.trim() : "", b = (typeof e.comments == "string" ? e.comments : typeof e.message == "string" ? e.message : "").trim().slice(0, 2e3), x = new Set(r.map((e) => e.value)), S = new Set(i.map((e) => e.value)), C = new Set(a.map((e) => e.value)), w = new Set(o.map((e) => e.value)), T = new Set(s.map((e) => e.value)), E = [];
		if (Array.isArray(e.adFormats)) E = Array.from(new Set(e.adFormats.map((e) => typeof e == "string" ? e.trim() : "").filter((e) => S.has(e))));
		else if (typeof e.adFormat == "string" && e.adFormat.trim()) {
			let t = c(e.adFormat.trim());
			t && (E = [t]);
		}
		let D = Array.isArray(e.targetAudiences) ? Array.from(new Set(e.targetAudiences.map((e) => typeof e == "string" ? e.trim() : "").filter((e) => T.has(e)))) : [];
		if (f.length < 2 || f.length > 120) return Y({ error: "Indica el nombre de tu empresa o marca." }, 400);
		if (p.length < 2 || p.length > 120) return Y({ error: "Indica tu nombre de contacto." }, 400);
		if (m.length < 5 || m.length > 160) return Y({ error: "Ingresa un correo electrónico corporativo válido." }, 400);
		if (g && !x.has(g)) return Y({ error: "Selecciona un sector de negocio válido." }, 400);
		if (E.length === 0) return Y({ error: "Selecciona al menos un formato de publicidad." }, 400);
		if (_ && !C.has(_)) return Y({ error: "Selecciona un presupuesto estimado válido." }, 400);
		if (y && !w.has(y)) return Y({ error: "Selecciona un objetivo de campaña válido." }, 400);
		if (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return Y({ error: "Selecciona una fecha estimada válida." }, 400);
		let O = g || "Otro", k = _ || "", ee = y || "", A = v || "", te = `PUB-${Date.now().toString(36).toUpperCase()}`, ne = n.cf ?? {}, j = typeof ne.country == "string" ? ne.country : "N/A", re = typeof ne.city == "string" ? ne.city : "N/A", M = [
			"=== [EMPRESAS · SOLICITUD DE PUBLICIDAD] ===",
			`Referencia: ${te}`,
			`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
			`Empresa / Marca: ${q(f)}`,
			`Contacto: ${q(p)}`,
			`Correo corporativo: ${q(m)}`,
			`Web / Redes: ${h ? q(h) : "No indicado"}`,
			`Sector: ${O}`,
			`Formatos: ${E.join(", ")}`,
			`Presupuesto estimado: ${k || "Por definir"}`,
			`Fecha inicio: ${A || "Por definir"}`,
			`Objetivo: ${ee || "No indicado"}`,
			`Público objetivo: ${D.length > 0 ? D.join(", ") : "No indicado"}`,
			`Comentarios: ${b ? q(b) : "Sin comentarios"}`,
			`País/Ciudad CF: ${j} / ${re}`
		].join("\n"), ie = [b ? q(b) : "", `[Ref: ${te} | ${j}/${re}]`].filter(Boolean).join("\n\n"), ae = l({
			companyName: q(f),
			contactName: q(p),
			contactEmail: q(m),
			websiteOrSocial: h ? q(h) : void 0,
			sector: O,
			adFormats: E,
			budgetRange: k || void 0,
			startDate: A || void 0,
			comments: ie,
			objective: ee || void 0,
			targetAudiences: D
		}), N = !1;
		if (u.DISABLE_BUG_FORWARDING) N = !0;
		else {
			let e = async () => {
				try {
					return (await fetch(t, {
						method: "POST",
						headers: {
							"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
							"User-Agent": "EnResumidoSponsors/1.0"
						},
						body: ae.toString(),
						signal: AbortSignal.timeout(8e3)
					})).ok;
				} catch {
					return !1;
				}
			};
			d?.waitUntil ? (d.waitUntil(e().then(() => void 0)), N = !0) : N = await e();
		}
		return Y({
			ok: !0,
			referenceId: te,
			forwarded: N,
			...u.DISABLE_BUG_FORWARDING ? {
				preview: M,
				formBody: ae.toString()
			} : {}
		}, 201);
	}
	if (h === "/api/legal/takedown" && g === "POST") {
		if (!i3(`takedown:${X(n)}`)) return Y({ error: "Límite de solicitudes alcanzado. Espera unos minutos." }, 429);
		let e = await $(n);
		if (!e) return Y({ error: "Solicitud inválida." }, 400);
		let t = typeof e.claimantName == "string" ? e.claimantName.replace(/\s+/g, " ").trim() : "", r = typeof e.contactEmail == "string" ? e.contactEmail.trim().toLowerCase() : "", i = typeof e.episodeTitle == "string" ? e.episodeTitle.replace(/\s+/g, " ").trim() : "", a = typeof e.episodeId == "string" ? e.episodeId.trim().slice(0, 120) : "", o = typeof e.episodeUrl == "string" ? e.episodeUrl.trim().slice(0, 500) : "", s = typeof e.workReference == "string" ? e.workReference.replace(/\s+/g, " ").trim() : "", c = typeof e.reason == "string" ? e.reason.trim() : "", l = e.goodFaithAccepted === !0;
		if (t.length < 2 || t.length > 120) return Y({ error: "Indica tu nombre completo o el de la editorial/titular." }, 400);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r) || r.length > 254) return Y({ error: "Ingresa un correo electrónico válido." }, 400);
		if (i.length < 2 || i.length > 200) return Y({ error: "Indica el título del audio en EnResumido." }, 400);
		if (s.length < 3 || s.length > 300) return Y({ error: "Indica la obra original o enlace de referencia." }, 400);
		if (c.length < 10 || c.length > 2e3) return Y({ error: "Describe brevemente el motivo de la solicitud (mínimo 10 caracteres)." }, 400);
		if (!l) return Y({ error: "Debes aceptar la declaración de buena fe." }, 400);
		let f = `DMCA-${Date.now().toString(36).toUpperCase()}`, p = n.cf ?? {}, m = typeof p.country == "string" ? p.country : "N/A", h = typeof p.city == "string" ? p.city : "N/A", g = [
			"=== [SOLICITUD DERECHOS DE AUTOR / RETIRO] ===",
			`Ticket: ${f}`,
			`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
			`Titular / Solicitante: ${q(t)}`,
			`Correo: ${q(r)}`,
			`Audio en EnResumido: ${q(i)}`,
			`ID episodio: ${a || "N/A"}`,
			`URL: ${o ? q(o) : "N/A"}`,
			`Obra original / referencia: ${q(s)}`,
			`Motivo: ${q(c)}`,
			"Declaración de buena fe: Aceptada",
			`País/Ciudad CF: ${m} / ${h}`
		].join("\n"), _ = !1;
		return u.DISABLE_BUG_FORWARDING ? _ = !0 : d?.waitUntil ? (d.waitUntil(C(g).then(() => void 0)), _ = !0) : _ = await C(g), Y({
			ok: !0,
			ticketId: f,
			forwarded: _,
			...u.DISABLE_BUG_FORWARDING ? { preview: g } : {}
		}, 201);
	}
	if (h === "/api/feed" && g === "GET") {
		let e = f.searchParams.get("refresh") === "1", t = f.searchParams.get("pushCheck") === "1";
		try {
			let n = await b3(e);
			e && t && u.DB && w4(u) && d?.waitUntil && d.waitUntil(E4(u, n).catch(() => void 0));
			let { episodes: r } = await T4(n.episodes, u), i = {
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
			return Y({ error: "No se pudo cargar el catálogo de EnResumido. Inténtalo de nuevo." }, 502);
		}
	}
	if (h === "/api/clip-audio" && (g === "GET" || g === "HEAD")) {
		let e = f.searchParams.get("ep")?.trim();
		if (!e || e.length > 160) return Y({ error: "Falta el identificador del episodio." }, 400);
		let t = f.searchParams.get("clip")?.trim() || "0", r = /^\d+$/.test(t) ? Number.parseInt(t, 10) : -1;
		if (r < 0 || r >= 6) return Y({ error: "Índice de extracto inválido." }, 404);
		try {
			let t = J(u), [i, a] = await Promise.all([b3(!1), t.listEpisodeClips()]), o = i.episodes.find((t) => t.id === e), s = (o ? me(o, a[e] ?? []) : [])[r];
			if (!o || !s || s.endSeconds <= s.startSeconds) return Y({ error: "Este audio aún no tiene ese extracto disponible." }, 404);
			let c = globalThis.caches?.default, l = new Request(new URL(`/api/clip-audio?ep=${encodeURIComponent(e)}&clip=${r}&v=${encodeURIComponent(String(s.updatedAt || 0))}`, f.origin).toString(), { method: "GET" }), d = null;
			if (c) try {
				let e = await c.match(l);
				e && e.ok && (d = new Uint8Array(await e.arrayBuffer()));
			} catch {}
			if (!d) {
				let e = null;
				if (o.imageUrl && /^https?:\/\//i.test(o.imageUrl)) try {
					let t = `https://wsrv.nl/?url=${encodeURIComponent(o.imageUrl)}&w=320&h=320&fit=cover&output=jpg&q=72`, n = await fetch(t, {
						headers: { "User-Agent": "EnResumidoClipSlicer/1.0" },
						signal: AbortSignal.timeout(2500)
					});
					if (n.ok) {
						let t = await n.arrayBuffer();
						t.byteLength > 100 && t.byteLength <= 45e3 && (e = new Uint8Array(t));
					}
				} catch {}
				if (d = (await gt({
					audioUrl: o.audioUrl,
					startSeconds: s.startSeconds,
					endSeconds: s.endSeconds,
					hookTitle: s.hookTitle,
					episodeTitle: o.title,
					coverJpegBytes: e
				})).bytes, c) try {
					let e = new ArrayBuffer(d.byteLength);
					new Uint8Array(e).set(d), await c.put(l, new Response(e, {
						status: 200,
						headers: new Headers({
							"Content-Type": "audio/mp4",
							"Cache-Control": "public, max-age=86400, s-maxage=604800"
						})
					}));
				} catch {}
			}
			let p = d.byteLength, m = n.headers.get("range"), h = o3({
				"Content-Type": "audio/mp4",
				"Content-Disposition": "inline",
				"Accept-Ranges": "bytes",
				"Cache-Control": "public, max-age=86400, s-maxage=604800",
				"Cross-Origin-Resource-Policy": "same-origin",
				"X-Content-Type-Options": "nosniff",
				Vary: "Range, Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"
			});
			if (m && g === "GET") {
				let e = /^bytes=(\d*)-(\d*)$/i.exec(m.trim());
				if (e) {
					let t = e[1] ? Number.parseInt(e[1], 10) : 0, n = e[2] ? Number.parseInt(e[2], 10) : p - 1, r = Math.min(p - 1, Number.isFinite(n) ? n : p - 1);
					if (Number.isFinite(t) && t >= 0 && t <= r && t < p) {
						let e = d.subarray(t, r + 1), n = new ArrayBuffer(e.byteLength);
						return new Uint8Array(n).set(e), h.set("Content-Range", `bytes ${t}-${r}/${p}`), h.set("Content-Length", String(e.byteLength)), new Response(n, {
							status: 206,
							headers: h
						});
					}
					return h.set("Content-Range", `bytes */${p}`), new Response(null, {
						status: 416,
						headers: h
					});
				}
			}
			if (h.set("Content-Length", String(p)), g === "HEAD") return new Response(null, {
				status: 200,
				headers: h
			});
			let _ = new ArrayBuffer(p);
			return new Uint8Array(_).set(d), new Response(_, {
				status: 200,
				headers: h
			});
		} catch {
			return Y({ error: "No se pudo preparar el extracto de audio." }, 502);
		}
	}
	if (h === "/api/clip-captions" && g === "GET") {
		let e = f.searchParams.get("ep")?.trim() || "", t = f.searchParams.get("clip")?.trim() || "0", n = /^\d+$/.test(t) ? Number.parseInt(t, 10) : 0, r = globalThis.caches?.default, i = {
			ok: !0,
			words: [],
			duration: 0
		};
		if (!e || e.length > 160 || n < 0 || n >= 6) return Y(i, 200);
		try {
			let t = J(u), [a, o] = await Promise.all([b3(!1), t.listEpisodeClips()]), s = a.episodes.find((t) => t.id === e), c = (s ? me(s, o[e] ?? []) : [])[n];
			if (!s || !c || c.endSeconds <= c.startSeconds) return Y(i, 200);
			let l = Number(c.updatedAt || 0), d = new Request(new URL(`/api/clip-captions?ep=${encodeURIComponent(e)}&clip=${n}&v=${encodeURIComponent(String(l))}&t=cap-v2`, f.origin).toString(), { method: "GET" });
			if (r) try {
				let e = await r.match(d);
				if (e && e.ok) return new Response(await e.text(), {
					status: 200,
					headers: o3({
						"Content-Type": "application/json; charset=utf-8",
						"Cache-Control": "public, max-age=86400, s-maxage=2592000",
						"X-EnResumido-Captions-Cache": "EDGE-HIT"
					})
				});
			} catch {}
			let p = await t.getEpisodeClipCaptions(e, n);
			if (p && p.wordsJson) try {
				let e = JSON.parse(p.wordsJson);
				if (Array.isArray(e) && e.length > 0 && (!l || p.updatedAt >= l)) {
					let t = JSON.stringify({
						ok: !0,
						words: e,
						duration: p.duration
					});
					return r && await r.put(d, new Response(t, {
						status: 200,
						headers: new Headers({
							"Content-Type": "application/json; charset=utf-8",
							"Cache-Control": "public, max-age=86400, s-maxage=2592000"
						})
					})).catch(() => void 0), new Response(t, {
						status: 200,
						headers: o3({
							"Content-Type": "application/json; charset=utf-8",
							"Cache-Control": "public, max-age=86400, s-maxage=2592000",
							"X-EnResumido-Captions-Cache": "D1-HIT"
						})
					});
				}
			} catch {}
			let m = new Request(new URL(`/api/clip-audio?ep=${encodeURIComponent(e)}&clip=${n}&v=${encodeURIComponent(String(l))}`, f.origin).toString(), { method: "GET" }), h = null;
			if (r) try {
				let e = await r.match(m);
				e && e.ok && (h = new Uint8Array(await e.arrayBuffer()));
			} catch {}
			if (!h && (h = (await gt({
				audioUrl: s.audioUrl,
				startSeconds: c.startSeconds,
				endSeconds: c.endSeconds,
				hookTitle: c.hookTitle,
				episodeTitle: s.title,
				coverJpegBytes: null
			})).bytes, r)) {
				let e = new ArrayBuffer(h.byteLength);
				new Uint8Array(e).set(h), await r.put(m, new Response(e, {
					status: 200,
					headers: new Headers({
						"Content-Type": "audio/mp4",
						"Cache-Control": "public, max-age=86400, s-maxage=604800"
					})
				})).catch(() => void 0);
			}
			let g = await xe({
				audioBytes: h,
				initialPrompt: `${s.title}. ${c.quote || s.summary || ""}`.slice(0, 320),
				env: u
			}), _ = JSON.stringify({
				ok: !0,
				words: g.words,
				duration: g.duration
			});
			g.words.length > 0 && g.source === "whisper" ? (await t.saveEpisodeClipCaptions(e, n, {
				updatedAt: Math.max(Date.now(), l),
				duration: g.duration,
				wordsJson: JSON.stringify(g.words)
			}), r && await r.put(d, new Response(_, {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=86400, s-maxage=2592000"
				})
			})).catch(() => void 0)) : g.words.length > 0 && g.source === "gemini" && r && await r.put(d, new Response(_, {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=3600, s-maxage=3600"
				})
			})).catch(() => void 0);
			let v = g.words.length === 0 ? "no-store" : g.source === "whisper" ? "public, max-age=86400, s-maxage=2592000" : "public, max-age=3600, s-maxage=3600";
			return new Response(_, {
				status: 200,
				headers: o3({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": v,
					"X-EnResumido-Captions-Cache": g.source === "gemini" ? "GEMINI-FALLBACK" : "MISS"
				})
			});
		} catch {
			return Y(i, 200, { cacheControl: "no-store" });
		}
	}
	if (h === "/api/audio-proxy" && (g === "GET" || g === "HEAD")) {
		let e = f.searchParams.get("id")?.trim();
		if (!e) return Y({ error: "Falta el identificador del episodio." }, 400);
		try {
			let t = (await b3(!1)).episodes.find((t) => t.id === e);
			if (!t) return Y({ error: "Episodio no encontrado en el catálogo." }, 404);
			let r = n.headers.get("range"), i = { "User-Agent": "EnResumidoWebApp/1.0" };
			r && (i.Range = r);
			let a = await fetch(t.audioUrl, {
				method: g === "HEAD" ? "HEAD" : "GET",
				headers: i,
				redirect: "follow"
			});
			if (!a.ok && a.status !== 206) return Y({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let o = (a.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (o && !o.startsWith("audio/") && o !== "application/octet-stream") return Y({ error: "Tipo de archivo de audio no permitido." }, 502);
			let s = o3({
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
			return Y({ error: "Error al transmitir el audio." }, 502);
		}
	}
	if (h === "/api/stream" && g === "GET") {
		if (_) {
			let e = await _3(n, u, { failClosed: !0 });
			if (e.replaced) return Y({
				error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí.",
				sessionReplaced: !0,
				code: "SESSION_REPLACED"
			}, 401, { setCookies: oi(v) });
			if (!e.session) return Y({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let e = f.searchParams.get("id")?.trim();
		if (!e) return Y({ error: "Falta el identificador del episodio." }, 400);
		try {
			let t = (await b3(!1)).episodes.find((t) => t.id === e);
			if (!t) return Y({ error: "Episodio no encontrado en el catálogo." }, 404);
			let n = await fetch(t.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(w2)
			});
			if (!n.ok || !n.body) return Y({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let r = (n.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return Y({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = o3({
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
	if (h === "/api/auth/logout" && g === "POST") {
		let e = u.LOYVERSE_API_TOKEN?.trim() || u.SESSION_SECRET?.trim() || "", t = ii(n.headers.get("cookie"));
		if (e && t) {
			let n = await ni(t, Er(e, u.SESSION_SECRET));
			n?.sid && await J(u).clearActiveSession(n.cid, n.sid).catch(() => void 0);
		}
		return Y({ ok: !0 }, 200, {
			setCookies: oi(v),
			clearSiteData: !0
		});
	}
	if (h === "/api/wiki/summary" && g === "GET") {
		if (!Z(`wiki:${X(n)}`)) return Y({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = (f.searchParams.get("title") || "").trim().slice(0, 100);
		if (e.length < 2) return Y({ error: "Indica un término válido." }, 400);
		let t = await fh(u, e);
		return t ? Y({
			ok: !0,
			summary: t
		}, 200, { cacheControl: "public, max-age=86400, s-maxage=604800" }) : Y({ error: "No encontramos un resumen enciclopédico para ese término." }, 404);
	}
	if (h === "/api/dict/lookup" && g === "GET") {
		if (!Z(`dict:${X(n)}`)) return Y({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = (f.searchParams.get("word") || "").trim().slice(0, 40), t = (f.searchParams.get("lang") || "es").trim().toLowerCase().slice(0, 8);
		if (e.length < 2) return Y({
			ok: !1,
			error: "Indica una palabra válida."
		}, 400);
		let r = await tg(e, t);
		return r ? Y({
			ok: !0,
			entry: r
		}, 200, { cacheControl: "public, max-age=86400, s-maxage=604800" }) : Y({
			ok: !1,
			error: "Sin definición disponible."
		}, 404);
	}
	if (h === "/api/knowledge/context" && g === "GET") {
		if (!Z(`know:${X(n)}`)) return Y({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = (f.searchParams.get("title") || "").trim().slice(0, 140), t = (f.searchParams.get("category") || "Libros").trim() || "Libros", r = (f.searchParams.get("creator") || "").trim().slice(0, 80) || void 0, i = (f.searchParams.get("lang") || "").trim().toLowerCase().slice(0, 8) || void 0, a = (f.searchParams.get("country") || n.headers.get("CF-IPCountry") || "CO").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2) || "CO";
		return e.length < 2 ? Y({
			ok: !1,
			error: "Indica un título válido."
		}, 400) : Y({
			ok: !0,
			context: await tp({
				title: e,
				category: t,
				creator: r,
				country: a,
				targetLang: i
			})
		}, 200, { cacheControl: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400" });
	}
	if (h === "/api/knowledge/trending" && g === "GET") return Z(`trend:${X(n)}`) ? Y({
		ok: !0,
		topics: await _f(fetch, 8)
	}, 200, { cacheControl: "public, max-age=1800, s-maxage=21600, stale-while-revalidate=21600" }) : Y({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
	if (h === "/api/knowledge/tatoeba" && g === "GET") {
		if (!Z(`tato:${X(n)}`)) return Y({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = (f.searchParams.get("lang") || "en").trim().toLowerCase().slice(0, 8), t = (f.searchParams.get("q") || "").trim().slice(0, 80);
		return t ? Y({
			ok: !0,
			examples: await of({
				query: t,
				targetLang: e,
				limit: 4
			})
		}, 200, { cacheControl: "public, max-age=3600, s-maxage=86400" }) : Y({
			ok: !1,
			error: "Indica una palabra o frase."
		}, 400);
	}
	if (h === "/api/knowledge/gutenberg-text" && g === "GET") {
		if (!Z(`gut:${X(n)}`)) return Y({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = (f.searchParams.get("id") || "").trim(), t = /^\d+$/.test(e) ? Number.parseInt(e, 10) : 0;
		if (t < 1 || t > 9999999) return Y({
			ok: !1,
			error: "ID de libro inválido."
		}, 400);
		let r = await Ef({ bookId: t });
		return r ? Y({
			ok: !0,
			book: r
		}, 200, { cacheControl: "public, max-age=86400, s-maxage=604800" }) : Y({
			ok: !1,
			error: "No se pudo cargar el texto completo."
		}, 404);
	}
	if (h === "/api/affiliates/public-config" && g === "GET") {
		let { settings: e, itemLinks: t } = await w3(u);
		return Y({
			ok: !0,
			config: ug(e, t)
		}, 200, { cacheControl: "public, max-age=60, s-maxage=300" });
	}
	if (h === "/api/affiliates/go" && g === "GET") {
		if (!Z(`affgo:${X(n)}`)) return Y({ error: "Demasiados clics seguidos. Espera un momento." }, 429);
		let e = f.searchParams.get("kind") === "reading" ? "reading" : "episode", t = (f.searchParams.get("id") || "").trim().slice(0, 120), r = (f.searchParams.get("store") || "").trim().toLowerCase();
		if (!t || !ag(r)) return Y({ error: "Enlace no válido." }, 400);
		let { settings: i, itemLinks: a } = await w3(u), o = t, s = "Libros";
		if (e === "reading") try {
			let e = await J(u).getCommunityReadingFull(t, null);
			e && (o = e.title, s = e.category);
		} catch {}
		else try {
			let e = (await b3(!1)).episodes?.find((e) => e.id === t);
			e && (o = e.title, s = e.category);
		} catch {}
		let c = (n.headers.get("cf-ipcountry") || "CO").toUpperCase().slice(0, 2), l = pg({
			contentKind: e,
			contentId: t,
			title: o,
			category: s,
			itemLinks: a,
			settings: i,
			countryCode: c
		}).find((e) => e.store === r);
		return !l || !og(l.store, l.targetUrl) ? Y({ error: "Esta tienda no está activa para esta obra." }, 404) : (await t6(u, {
			contentKind: e,
			contentId: t,
			store: l.store,
			country: c
		}), new Response(null, {
			status: 302,
			headers: {
				Location: l.targetUrl,
				"Cache-Control": "no-store",
				"Referrer-Policy": "no-referrer-when-downgrade"
			}
		}));
	}
	if (h.startsWith("/api/admin/affiliates")) {
		if (g === "POST" && c3(n, f, h, g)) return Y({ error: "Solicitud entre sitios bloqueada." }, 403);
		let e = (await _3(n, u, { failClosed: !0 })).session;
		if (!e) return Y({ error: "Autenticación requerida." }, 401);
		if (!ic(e.username)) return Y({ error: "Acceso exclusivo para administración." }, 403);
		if (h === "/api/admin/affiliates" && g === "GET") {
			let [{ settings: e, itemLinks: t }, n] = await Promise.all([w3(u), n6(u)]);
			return Y({
				ok: !0,
				settings: e,
				itemLinks: t,
				stats: n
			});
		}
		if (h === "/api/admin/affiliates/settings" && g === "POST") {
			let e = await $(n), t = cg({
				buscalibreId: typeof e?.buscalibreId == "string" ? e.buscalibreId : "",
				amazonTagUs: typeof e?.amazonTagUs == "string" ? e.amazonTagUs : "",
				amazonTagEs: typeof e?.amazonTagEs == "string" ? e.amazonTagEs : "",
				amazonTagMx: typeof e?.amazonTagMx == "string" ? e.amazonTagMx : "",
				amazonAudibleUrl: typeof e?.amazonAudibleUrl == "string" ? e.amazonAudibleUrl : "",
				amazonPrimeVideoUrl: typeof e?.amazonPrimeVideoUrl == "string" ? e.amazonPrimeVideoUrl : "",
				amazonKindleUrl: typeof e?.amazonKindleUrl == "string" ? e.amazonKindleUrl : "",
				appleToken: typeof e?.appleToken == "string" ? e.appleToken : "",
				coursePartnerUrl: typeof e?.coursePartnerUrl == "string" ? e.coursePartnerUrl : "",
				coursePartnerLabel: typeof e?.coursePartnerLabel == "string" ? e.coursePartnerLabel : "",
				showAmazonDisclosure: e?.showAmazonDisclosure === !0,
				updatedAt: Date.now()
			});
			return await T3(u, t), Y({
				ok: !0,
				settings: t
			});
		}
		if (h === "/api/admin/affiliates/item-link" && g === "POST") {
			let e = await $(n), t = e?.action === "delete" ? "delete" : "upsert", r = e?.contentKind === "reading" ? "reading" : "episode", i = typeof e?.contentId == "string" ? e.contentId.trim().slice(0, 120) : "", a = typeof e?.store == "string" ? e.store.trim().toLowerCase() : "";
			if (!i || !ag(a)) return Y({ error: "Obra o tienda inválida." }, 400);
			if (t === "delete") return await e6(u, r, i, a), Y({ ok: !0 });
			let o = typeof e?.url == "string" ? e.url.trim() : "";
			if (!og(a, o)) return Y({ error: "La URL debe ser HTTPS y pertenecer al dominio oficial de esa tienda." }, 400);
			let s = {
				contentKind: r,
				contentId: i,
				store: a,
				url: o,
				updatedAt: Date.now()
			};
			return await E3(u, s), Y({
				ok: !0,
				link: s
			});
		}
		return Y({ error: "Ruta de afiliados no encontrada." }, 404);
	}
	if (h === "/api/bible/verse" && g === "GET") {
		if (!Z(`bible:${X(n)}`)) return Y({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = (f.searchParams.get("ref") || "").trim().slice(0, 80);
		if (!e) return Y({ error: "Indica una cita bíblica válida." }, 400);
		let t = await b0(u, e);
		return t ? Y({
			ok: !0,
			verse: t
		}, 200, { cacheControl: "public, max-age=86400, s-maxage=604800" }) : Y({ error: "No encontramos esa cita en Reina-Valera 1960." }, 404);
	}
	if (h === "/api/bible/episode-citations" && g === "GET") {
		if (!Z(`bible-ep:${X(n)}`)) return Y({ error: "Demasiadas consultas seguidas. Espera un momento." }, 429);
		let e = al(f.searchParams.get("episodeId"));
		if (!e) return Y({
			ok: !0,
			citations: []
		}, 400);
		let { episodes: t } = await T4((await b3(!1)).episodes, u), r = t.find((t) => t.id === e);
		return r ? Y({
			ok: !0,
			citations: await T0(u, r, { consumeBudget: (e) => wy(u.DB, e) })
		}, 200, { cacheControl: "public, max-age=3600, s-maxage=86400" }) : Y({
			ok: !0,
			citations: []
		}, 404);
	}
	if (h.startsWith("/api/curator/")) {
		let e = J(u), t = X(n);
		if (h === "/api/curator/search" && g === "GET") {
			if (!Z(`curatorsearch:${t}`)) return Y({ error: "Demasiadas búsquedas seguidas. Espera un momento." }, 429);
			let n = (f.searchParams.get("q") || "").trim().slice(0, 180);
			if (n.length < 2) return Y({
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
				"Blogs",
				"Estudio"
			])).has(r) ? r : "Todos", { episodes: a } = await T4((await b3(!1)).episodes, u);
			return Y(await e2(u, {
				query: n,
				episodes: a,
				insightsByEpisode: await e.listEpisodeInsights(),
				category: i,
				limit: 12
			}), 200, { cacheControl: "private, max-age=45" });
		}
		if (h === "/api/curator/related" && g === "GET") {
			let e = al(f.searchParams.get("episodeId"));
			if (!e) return Y({ episodeIds: [] }, 400);
			let { episodes: t } = await T4((await b3(!1)).episodes, u);
			return Y({ episodeIds: await t2(u, {
				episodeId: e,
				episodes: t,
				limit: 6
			}) }, 200, { cacheControl: "public, max-age=300, s-maxage=600" });
		}
		if (h === "/api/curator/name" && g === "POST") {
			let r = await _3(n, u, { failClosed: !0 });
			if (r.replaced) return Y({
				error: "Tu sesión se abrió en otro dispositivo.",
				sessionReplaced: !0
			}, 401, { setCookies: oi(v) });
			if (!r.session) return Y({ error: "Inicia sesión para guardar tu nombre favorito." }, 401);
			if (!Z(`curator-name:${r.session.userId}:${t}`)) return Y({ error: "Espera un momento antes de volver a cambiar el nombre." }, 429);
			let i = (await $(n))?.name;
			if (i === null || i === "" || i === void 0) return await e.setUserCompanionName(r.session.userId, null), Y({
				ok: !0,
				companionName: i0
			});
			let a = s0(i);
			return a ? Et(a, 30).ok ? a.toLowerCase() === "crear tu enresumido" ? (await e.setUserCompanionName(r.session.userId, null), Y({
				ok: !0,
				companionName: i0
			})) : (await e.setUserCompanionName(r.session.userId, a), Y({
				ok: !0,
				companionName: a
			})) : Y({ error: "Elige un nombre respetuoso para tu guía." }, 400) : Y({ error: "Elige un nombre válido de 2 a 26 caracteres." }, 400);
		}
		if (h === "/api/curator/chat" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({
				error: "Suscríbete gratis y crea tu clave de 4 dígitos para usar Crear tu EnResumido.",
				needsAuth: !0
			}, 401);
			let i = u.LOYVERSE_API_TOKEN?.trim() || "";
			if (i) {
				let e = Date.now(), t = g2.get(r.userId), n = !1;
				if (t && e - t.checkedAt < _2) n = t.hasPin;
				else {
					if (g2.size > 2e3) for (let [t, n] of g2) e - n.checkedAt >= _2 && g2.delete(t);
					try {
						let t = await _i(i, r.userId);
						if (!t) return Y({
							error: "Crea tu clave de 4 dígitos para activar Crear tu EnResumido y guardar tus creaciones.",
							needsPin: !0
						}, 403);
						n = Cr(t.customer_code), g2.set(r.userId, {
							hasPin: n,
							checkedAt: e
						});
					} catch {
						n = !0;
					}
				}
				if (!n) return Y({
					error: "Crea tu clave de 4 dígitos para activar Crear tu EnResumido y guardar tus creaciones.",
					needsPin: !0
				}, 403);
			}
			let a = Date.now(), o = `curatorchat:u:${r.userId}:${t}`, s = 6e5, c = h2.get(o);
			if (c && a - c.windowStart < s) {
				if (c.count >= 30) return Y({ error: "Crear tu EnResumido está muy ocupado en este momento. Intenta de nuevo en unos minutos." }, 429);
				c.count += 1;
			} else {
				if (h2.size > 1500) for (let [e, t] of h2) a - t.windowStart >= s && h2.delete(e);
				h2.set(o, {
					count: 1,
					windowStart: a
				});
			}
			let l = await $(n), d = typeof l?.message == "string" ? l.message.trim() : "";
			if (d.length < 2 || d.length > 600) return Y({ error: "Escribe un mensaje entre 2 y 600 caracteres." }, 400);
			let f = nd(d), p = Et(f ? function(e, t) {
				return t ? e.replace(t, "").replace(/\s+/g, " ").trim() : e;
			}(d, f) || "Analizar referencia verificada" : d, 600);
			if (!p.ok) return Y({ error: "Por favor escribe tu consulta con respeto y sin enlaces no permitidos." }, 400);
			let m = f && !u.DISABLE_BUG_FORWARDING ? await id(f).catch(() => null) : null, h = Array.isArray(l?.history) ? l.history : [], g = [];
			for (let e of h.slice(-14)) {
				if (!e || typeof e != "object") continue;
				let t = e.role, n = e.content;
				if ((t === "user" || t === "assistant") && typeof n == "string") {
					let e = n.trim().slice(0, 600);
					e && g.push({
						role: t,
						content: e
					});
				}
			}
			let _ = l?.userContext && typeof l.userContext == "object" ? l.userContext : {}, v = Number.isFinite(Number(_.localHour)) ? Math.max(0, Math.min(23, Math.floor(Number(_.localHour)))) : 12, y = Number.isFinite(Number(_.streakDays)) ? Math.max(0, Math.min(3650, Math.floor(Number(_.streakDays)))) : 0, b = Number.isFinite(Number(_.completedCount)) ? Math.max(0, Math.min(5e3, Math.floor(Number(_.completedCount)))) : 0, x = Number.isFinite(Number(_.stars)) ? Math.max(0, Math.min(5, Math.floor(Number(_.stars)))) : 0, S = typeof _.inProgressTitle == "string" && _.inProgressTitle.trim() ? _.inProgressTitle.trim().slice(0, 120) : null, C = Array.isArray(_.favoriteCategories) ? _.favoriteCategories.filter((e) => typeof e == "string" && e.trim().length > 0).map((e) => e.trim().slice(0, 40)).slice(0, 3) : [], w = typeof _.notificationsEnabled == "boolean" ? _.notificationsEnabled : void 0, T = Array.isArray(l?.alreadySuggestedTitles) ? l.alreadySuggestedTitles.filter((e) => typeof e == "string" && e.trim().length >= 3).map((e) => e.trim().slice(0, 90)).slice(0, 40) : [], [E, D, O, k, ee, A, te] = await Promise.all([
				b3(!1),
				e.listEpisodeInsights(),
				e.listEpisodeGuideSummaries(),
				e.listTopicRequests(r?.userId ?? null, 150),
				e.listCommunityReadings(r?.userId ?? null, 500),
				e.listCommunityReadingHeadings(500),
				r ? e.getUserCompanionName(r.userId) : Promise.resolve(null)
			]), ne = s0(_.companionName) || te || "Crear tu EnResumido", j = r ? k.filter((e) => e.userId === r.userId).map((e) => `${e.title} (${e.category})`).slice(0, 8) : [], re = Array.from(/* @__PURE__ */ new Set([...k.map((e) => e.title), ...T])), { episodes: M } = await T4(E.episodes, u), ie = new Set(Object.entries(O).filter(([, e]) => Array.isArray(e) && e.length > 0).map(([e]) => e)), ae = [...M].sort((e, t) => t.pubTimestamp - e.pubTimestamp || t.editionNumber - e.editionNumber).slice(0, 3).map((e) => e.title), N = l?.preferredFormat, oe = yl(N) ? N : null, se = typeof l?.preferredCategory == "string" ? l.preferredCategory.trim() : "", ce = se && se !== "Todos" && P.includes(se) ? se : null, F = await r2(u, {
				message: f ? d : p.cleaned || d,
				history: g,
				episodes: M,
				insightsByEpisode: D,
				guideEpisodeIds: ie,
				excludedRequestTitles: re,
				communityReadings: ee,
				readingHeadingsById: A,
				referenceContext: m,
				preferredFormat: oe,
				preferredCategory: ce,
				forceFormat: l?.forceFormat === !0,
				userContext: {
					username: r?.username ?? null,
					companionName: ne,
					requestedTitles: j,
					notificationsEnabled: w,
					streakDays: y,
					completedCount: b,
					stars: x,
					inProgressTitle: S,
					favoriteCategories: C,
					localHour: v,
					recentTitles: ae
				}
			});
			return Y({
				ok: !0,
				reply: F.reply,
				recommendedEpisodeIds: F.recommendedEpisodeIds,
				recommendedReadingIds: F.recommendedReadingIds ?? [],
				suggestRequestTopic: F.suggestRequestTopic,
				suggestRequestTopics: F.suggestRequestTopics && F.suggestRequestTopics.length > 0 ? F.suggestRequestTopics : F.suggestRequestTopic ? [F.suggestRequestTopic] : [],
				bibleVerse: F.bibleVerse,
				showAppGuide: !!F.showAppGuide,
				formatChoiceTopic: F.formatChoiceTopic ?? null,
				formatMismatch: F.formatMismatch ?? null,
				needsClarification: !!F.needsClarification,
				clarificationPrompts: F.clarificationPrompts ?? [],
				companionName: ne,
				isGuest: !r
			});
		}
		return Y({ error: "Ruta de Crear tu EnResumido no encontrada." }, 404);
	}
	if (h === "/api/episodes/transcript" && g === "GET") {
		let e = f.searchParams.get("episodeId")?.trim() || "";
		if (!e) return Y({ error: "Falta el identificador del episodio." }, 400);
		let t = await _3(n, u, { failClosed: !0 });
		if (t.replaced) return Y({
			error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí para continuar.",
			sessionReplaced: !0,
			code: "SESSION_REPLACED"
		}, 401, { setCookies: oi(v) });
		if (!t.session) return Y({ error: "Suscríbete GRATIS para leer el episodio completo." }, 401);
		let r = await J(u).getEpisodeTranscript(e);
		return r ? Y({
			ok: !0,
			transcript: r
		}, 200, { cacheControl: "private, max-age=300" }) : Y({ error: "La lectura completa de este episodio aún se está preparando." }, 404);
	}
	if (h === "/api/episodes/transcripts-pack" && g === "GET") {
		let e = (f.searchParams.get("ids")?.trim() || "").split(",").map((e) => e.trim()).filter(Boolean).slice(0, 20);
		if (e.length === 0) return Y({
			ok: !0,
			transcripts: []
		}, 200);
		let t = await _3(n, u, { failClosed: !0 });
		return t.replaced ? Y({
			error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí para continuar.",
			sessionReplaced: !0,
			code: "SESSION_REPLACED"
		}, 401, { setCookies: oi(v) }) : t.session ? Y({
			ok: !0,
			transcripts: await J(u).getEpisodeTranscriptsPack(e)
		}, 200, { cacheControl: "private, max-age=300" }) : Y({ error: "Suscríbete GRATIS para sincronizar lecturas." }, 401);
	}
	if (h === "/api/readings/list" && g === "GET") {
		let e = await Q(n, u);
		return Y({ readings: await J(u).listCommunityReadings(e?.userId ?? null, 500) }, 200, { cacheControl: "no-store" });
	}
	if (h === "/api/readings/read" && g === "GET") {
		let e = f.searchParams.get("requestId")?.trim() || "";
		if (!e) return Y({ error: "Falta el identificador de la lectura." }, 400);
		let t = await _3(n, u, { failClosed: !0 });
		if (t.replaced) return Y({
			error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí para continuar.",
			sessionReplaced: !0,
			code: "SESSION_REPLACED"
		}, 401, { setCookies: oi(v) });
		if (!t.session) return Y({ error: "Suscríbete GRATIS para leer esta edición." }, 401);
		let r = J(u), i = await r.getCommunityReadingFull(e, t.session.userId);
		if (!i) return Y({ error: "Esta lectura aún se está preparando." }, 404);
		let a = await r.recordCommunityReadingView(e, t.session.userId);
		return Y({
			ok: !0,
			reading: {
				...i,
				readCount: Math.max(i.readCount, a)
			}
		}, 200, { cacheControl: "private, max-age=120" });
	}
	if (h === "/api/readings/pack" && g === "GET") {
		let e = (f.searchParams.get("ids")?.trim() || "").split(",").map((e) => e.trim()).filter(Boolean).slice(0, 20);
		if (e.length === 0) return Y({
			ok: !0,
			readings: []
		}, 200);
		let t = await _3(n, u, { failClosed: !0 });
		return t.replaced ? Y({
			error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí para continuar.",
			sessionReplaced: !0,
			code: "SESSION_REPLACED"
		}, 401, { setCookies: oi(v) }) : t.session ? Y({
			ok: !0,
			readings: await J(u).getCommunityReadingsPack(e, t.session.userId)
		}, 200, { cacheControl: "private, max-age=300" }) : Y({ error: "Suscríbete GRATIS para sincronizar lecturas." }, 401);
	}
	if (h === "/api/readings/like" && g === "POST") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Suscríbete GRATIS para dar Me gusta." }, 401);
		if (!Z(`read-like:${e.userId}:${X(n)}`)) return Y({ error: "Espera un momento." }, 429);
		let t = await $(n), r = typeof t?.requestId == "string" ? t.requestId.trim() : "";
		return r ? Y({
			ok: !0,
			requestId: r,
			...await J(u).toggleCommunityReadingLike(r, e.userId)
		}) : Y({ error: "Falta el identificador de la lectura." }, 400);
	}
	if (h === "/api/readings/want-audio" && g === "POST") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Suscríbete GRATIS para pedir la versión en audio." }, 401);
		if (!Z(`read-audio:${e.userId}:${X(n)}`)) return Y({ error: "Espera un momento." }, 429);
		let t = await $(n), r = typeof t?.requestId == "string" ? t.requestId.trim() : "";
		return r ? Y({
			ok: !0,
			requestId: r,
			...await J(u).toggleCommunityReadingAudioVote(r, e.userId)
		}) : Y({ error: "Falta el identificador de la lectura." }, 400);
	}
	if (h === "/api/readings/share" && g === "POST") {
		let e = await $(n), t = typeof e?.requestId == "string" ? e.requestId.trim() : "";
		return !t || t.length > 160 ? Y({ error: "Falta el identificador de la lectura." }, 400) : Z(`read-share:${X(n)}:${t}`) ? Y({
			ok: !0,
			requestId: t,
			shareCount: await J(u).incrementCommunityReadingShareCount(t)
		}) : Y({
			ok: !0,
			requestId: t,
			shareCount: 0,
			rateLimited: !0
		});
	}
	if (h === "/api/readings/comments" && g === "GET") {
		let e = f.searchParams.get("requestId")?.trim() || "";
		return e ? Y({
			ok: !0,
			comments: await J(u).listCommunityReadingComments(e, 20)
		}) : Y({ error: "Falta el identificador de la lectura." }, 400);
	}
	if (h === "/api/readings/comments" && g === "POST") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Suscríbete GRATIS para comentar." }, 401);
		let t = X(n);
		if (!Z(`read-comment:${e.userId}:${t}`)) return Y({ error: "Espera un momento antes de comentar de nuevo." }, 429);
		let r = await $(n), i = typeof r?.requestId == "string" ? r.requestId.trim() : "", a = typeof r?.body == "string" ? r.body.trim() : "";
		if (!i || a.length < 2) return Y({ error: "Escribe un comentario breve." }, 400);
		let o = Et(a, 360);
		return o.ok ? Y({
			ok: !0,
			...await J(u).addCommunityReadingComment({
				requestId: i,
				userId: e.userId,
				username: e.username,
				body: o.cleaned || a.slice(0, 360)
			})
		}, 201) : Y({ error: o.blockedReason === "spam" ? "No se permiten enlaces externos en los comentarios." : "Por favor comenta con respeto." }, 400);
	}
	if (h === "/api/readings/comments" && g === "DELETE") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Inicia sesión para borrar comentarios." }, 401);
		let t = f.searchParams.get("id")?.trim() || "";
		if (!t) return Y({ error: "Falta el identificador del comentario." }, 400);
		let r = await J(u).deleteCommunityReadingComment(t, e.userId, B(e.username));
		return r.deleted ? Y({
			ok: !0,
			...r
		}) : Y({ error: "No puedes eliminar este comentario." }, 404);
	}
	if (h === "/api/readings/notes" && g === "GET") {
		let e = f.searchParams.get("requestId")?.trim() || "";
		if (!e) return Y({ error: "Falta el identificador de la lectura." }, 400);
		let t = await Q(n, u);
		return Y({
			ok: !0,
			notes: await J(u).listCommunityReadingNotes(e, t?.userId ?? null, 80)
		});
	}
	if (h === "/api/readings/notes" && g === "POST") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Suscríbete GRATIS para guardar notas." }, 401);
		let t = X(n);
		if (!Z(`read-note:${e.userId}:${t}`)) return Y({ error: "Espera un momento antes de guardar otra nota." }, 429);
		let r = await $(n), i = typeof r?.requestId == "string" ? r.requestId.trim() : "", a = Number.isFinite(Number(r?.sectionIndex)) ? Math.max(0, Math.floor(Number(r?.sectionIndex))) : 0, o = Number.isFinite(Number(r?.paragraphIndex)) ? Math.max(0, Math.floor(Number(r?.paragraphIndex))) : 0, s = typeof r?.selectedQuote == "string" ? r.selectedQuote.replace(/\s+/g, " ").trim() : "", c = typeof r?.noteBody == "string" ? r.noteBody.trim() : "", l = r?.isPublic === !0;
		if (!i || s.length < 4 || s.length > 260) return Y({ error: "Selecciona entre 4 y 260 caracteres del texto para anotar." }, 400);
		if (c.length < 2 || c.length > 320) return Y({ error: "Escribe una nota de entre 2 y 320 caracteres." }, 400);
		let d = c.slice(0, 320);
		if (l) {
			let e = Et(c, 320);
			if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en las notas públicas." : "Por favor escribe tu nota pública con respeto." }, 400);
			d = e.cleaned || d;
		}
		return Y({
			ok: !0,
			note: await J(u).addCommunityReadingNote({
				requestId: i,
				sectionIndex: a,
				paragraphIndex: o,
				selectedQuote: s.slice(0, 260),
				noteBody: d,
				isPublic: l,
				userId: e.userId,
				username: e.username
			})
		}, 201);
	}
	if (h === "/api/readings/notes" && g === "DELETE") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Inicia sesión para borrar notas." }, 401);
		let t = f.searchParams.get("id")?.trim() || "";
		if (!t) return Y({ error: "Falta el identificador de la nota." }, 400);
		let r = await J(u).deleteCommunityReadingNote(t, e.userId, B(e.username));
		return r.deleted ? Y({
			ok: !0,
			...r
		}) : Y({ error: "No puedes eliminar esta nota." }, 404);
	}
	if (h === "/api/readings/progress" && g === "GET") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Inicia sesión para ver tu progreso." }, 401);
		let t = f.searchParams.get("requestId")?.trim() || "";
		return t ? Y({
			ok: !0,
			progress: await J(u).getUserCommunityReadingProgress(e.userId, t)
		}) : Y({ error: "Falta el identificador de la lectura." }, 400);
	}
	if (h === "/api/readings/progress" && g === "POST") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Inicia sesión para guardar tu progreso." }, 401);
		let t = X(n);
		if (!Z(`read-prog:${e.userId}:${t}`)) return Y({ error: "Demasiadas actualizaciones. Espera un momento." }, 429);
		let r = await $(n), i = typeof r?.requestId == "string" ? r.requestId.trim().slice(0, 80) : "";
		if (!i) return Y({ error: "Falta el identificador de la lectura." }, 400);
		let a = Number.isFinite(Number(r?.scrollPct)) ? Math.max(0, Math.min(100, Math.round(Number(r?.scrollPct)))) : 0, o = Number.isFinite(Number(r?.totalPracticeCount)) ? Math.max(0, Math.min(60, Math.round(Number(r?.totalPracticeCount)))) : 0, s = {};
		if (r?.solvedMap && typeof r.solvedMap == "object" && !Array.isArray(r.solvedMap)) for (let [e, t] of Object.entries(r.solvedMap).slice(0, 48)) t === !0 && /^[0-9]+-[0-9]+$/.test(e) && (s[e] = !0);
		return await J(u).upsertUserCommunityReadingProgress({
			userId: e.userId,
			requestId: i,
			scrollPct: a,
			solvedMap: s,
			totalPracticeCount: o
		}), Y({ ok: !0 });
	}
	if (h === "/api/readings/my-library" && g === "GET") {
		let e = await Q(n, u);
		return e ? Y({
			ok: !0,
			...await J(u).listUserCommunityReadingLibrary(e.userId, 50)
		}) : Y({ error: "Inicia sesión para ver tu historial." }, 401);
	}
	if (h.startsWith("/api/news/")) {
		let e = J(u), t = X(n), r = n.cf ?? {}, i = go(String(r.country ?? n.headers.get("cf-ipcountry") ?? "CO"));
		if (h === "/api/news/prefs" && g === "GET") {
			let t = await Q(n, u);
			return Y({
				ok: !0,
				detectedCountry: i,
				prefs: (t ? await e.getUserNewsPrefs(t.userId) : null) ?? wo(i)
			});
		}
		if (h === "/api/news/prefs" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para configurar tus noticias del día." }, 401);
			if (!Z(`news-prefs:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de guardar de nuevo." }, 429);
			let a = await $(n);
			if (!a) return Y({ error: "Datos inválidos." }, 400);
			let o = await e.getUserNewsPrefs(r.userId), s = !!a.enabled, c = bo(a.countries, i), l = xo(a.categories), { notifyHour: f, notifyMinute: p } = So(a.notifyHour, a.notifyMinute), m = Co(a.timeZone, o?.timeZone ?? "America/Bogota"), h = await e.saveUserNewsPrefs(r.userId, {
				enabled: s,
				countries: c,
				categories: l,
				notifyHour: f,
				notifyMinute: p,
				timeZone: m,
				lastNotifiedDate: o?.lastNotifiedDate ?? null
			});
			if (s && !u.DISABLE_BUG_FORWARDING) {
				let { yesterdayIso: t } = To(m), n = c[0], r = (async () => {
					if (await e.getDailyNewsEdition(n, t, null)) return;
					let r = await hm(n, t);
					if (r.length === 0) return;
					let i = gm(n, t, r), a = await ah(i.items, i.countryName);
					await e.saveDailyNewsEdition({
						...i,
						items: a
					});
				})().catch(() => void 0);
				d?.waitUntil && d.waitUntil(r);
			}
			return Y({
				ok: !0,
				detectedCountry: i,
				prefs: h
			});
		}
		if (h === "/api/news/feed" && g === "GET") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para leer tus noticias del día." }, 401);
			let r = await e.getUserNewsPrefs(t.userId);
			if (!r || !r.enabled) return Y({
				ok: !0,
				enabled: !1,
				detectedCountry: i,
				prefs: r ?? wo(i),
				editions: []
			});
			let { yesterdayIso: a } = To(r.timeZone), o = new Set(r.categories);
			return Y({
				ok: !0,
				enabled: !0,
				detectedCountry: i,
				prefs: r,
				editions: (await Promise.all(r.countries.map(async (n) => {
					let r = await e.getDailyNewsEdition(n, a, t.userId) ?? await e.getLatestDailyNewsEditionForCountry(n, t.userId);
					if (!r) return null;
					let i = r;
					if (!u.DISABLE_BUG_FORWARDING && r.items.some((e) => !e.imageUrl)) try {
						let t = await Promise.race([ah(r.items, r.countryName), new Promise((e) => setTimeout(() => e(null), 3500))]);
						if (t && t.some((e, t) => e.imageUrl !== r.items[t]?.imageUrl)) {
							i = {
								...r,
								items: t
							};
							let n = e.saveDailyNewsEdition({
								id: i.id,
								countryCode: i.countryCode,
								countryName: i.countryName,
								editionDate: i.editionDate,
								headline: i.headline,
								editorialIntro: i.editorialIntro,
								editorialTier: i.editorialTier,
								items: i.items,
								sourceCount: i.sourceCount,
								createdAt: i.createdAt,
								updatedAt: Date.now()
							}).catch(() => void 0);
							d?.waitUntil ? d.waitUntil(n) : await n;
						}
					} catch {}
					let s = i.items.filter((e) => o.has(e.category));
					return {
						...i,
						items: s.length > 0 ? s : i.items.slice(0, 3)
					};
				}))).filter((e) => !!e)
			});
		}
		if (h === "/api/news/like" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para reaccionar a las noticias." }, 401);
			if (!Z(`news-like:${r.userId}:${t}`)) return Y({ error: "Espera un momento." }, 429);
			let i = await $(n), a = yo(typeof i?.editionId == "string" ? i.editionId : "");
			if (!a) return Y({ error: "Edición de noticias inválida." }, 400);
			let o = `${a.countryCode}:${a.editionDate}`;
			return Y({
				ok: !0,
				editionId: o,
				...await e.toggleDailyNewsLike(o, r.userId)
			});
		}
		if (h === "/api/news/comments" && g === "GET") {
			let t = yo(f.searchParams.get("editionId") ?? "");
			if (!t) return Y({ error: "Edición de noticias inválida." }, 400);
			let n = `${t.countryCode}:${t.editionDate}`;
			return Y({
				ok: !0,
				editionId: n,
				comments: await e.listDailyNewsComments(n, 60)
			});
		}
		if (h === "/api/news/comments" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para comentar las noticias." }, 401);
			if (!Z(`news-cmt:${r.userId}:${t}`)) return Y({ error: "Demasiados comentarios seguidos. Espera un momento." }, 429);
			let i = await $(n), a = yo(typeof i?.editionId == "string" ? i.editionId : "");
			if (!a) return Y({ error: "Edición de noticias inválida." }, 400);
			let o = typeof i?.body == "string" ? i.body.trim() : "";
			if (o.length < 2 || o.length > 400) return Y({ error: "Escribe un comentario entre 2 y 400 caracteres." }, 400);
			let s = Et(o, 400);
			if (!s.ok) return Y({ error: "Por favor comenta con respeto, sin groserías, enlaces ni datos personales." }, 400);
			let c = `${a.countryCode}:${a.editionDate}`;
			return Y({
				ok: !0,
				...await e.addDailyNewsComment({
					editionId: c,
					countryCode: a.countryCode,
					userId: r.userId,
					username: r.username,
					body: s.cleaned || o
				})
			}, 201);
		}
		if (h === "/api/news/comments" && g === "DELETE") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión." }, 401);
			let r = f.searchParams.get("id")?.trim() || "";
			if (!r) return Y({ error: "Comentario inválido." }, 400);
			let i = await e.deleteDailyNewsComment(r, t.userId, B(t.username));
			return i.deleted ? Y({
				ok: !0,
				...i
			}) : Y({ error: "No se pudo eliminar ese comentario." }, 404);
		}
		if (h === "/api/news/share" && g === "POST") {
			if (!Z(`news-share:${t}`)) return Y({ error: "Espera un momento antes de volver a compartir." }, 429);
			let r = await $(n), i = yo(typeof r?.editionId == "string" ? r.editionId : "");
			if (!i) return Y({ error: "Edición de noticias inválida." }, 400);
			let a = `${i.countryCode}:${i.editionDate}`;
			return Y({
				ok: !0,
				editionId: a,
				...await e.incrementDailyNewsShare(a)
			});
		}
	}
	if (h.startsWith("/api/guides/")) {
		let e = J(u), t = X(n);
		if (h === "/api/guides/catalog" && g === "GET") {
			let t = f.searchParams.get("episodeId")?.trim() || "", r = await _3(n, u), i = r.session, a = await e.listEpisodeGuideSummaries(), o = t ? a[t] ?? [] : Object.values(a).flat(), s = !!(i && oc(i.username));
			return Y({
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
			if (!t) return Y({ error: "Falta el identificador de la guía." }, 400);
			let r = await _3(n, u, { failClosed: !0 });
			if (r.replaced) return Y({
				error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí para continuar.",
				sessionReplaced: !0,
				code: "SESSION_REPLACED"
			}, 401, { setCookies: oi(v) });
			let i = r.session;
			if (!i) return Y({ error: "Inicia sesión en el Club para leer tus guías exclusivas." }, 401);
			let a = oc(i.username);
			if (!(a || await e.hasUserUnlockedGuide(i.userId, t))) return Y({
				error: "Desbloquea esta guía exclusiva ($2 USD) para leerla completa dentro de la app.",
				locked: !0
			}, 403);
			let o = await e.getEpisodeGuideFull(t);
			return o ? Y({
				ok: !0,
				guide: o,
				watermark: function(e) {
					return `Lectura personal de @${(e || "miembro").replace(/^@+/, "").trim() || "miembro"} · EnResumido`;
				}(i.username),
				vipAccess: a
			}, 200, { cacheControl: "private, no-store" }) : Y({ error: "Guía no encontrada." }, 404);
		}
		if (h === "/api/guides/create-checkout" && g === "POST") {
			if (!i3(`guide-buy:${t}`)) return Y({ error: "Demasiados intentos. Espera un momento." }, 429);
			let r = await _3(n, u, { failClosed: !0 });
			if (r.replaced) return Y({
				error: "Tu cuenta se abrió en otro dispositivo. Vuelve a iniciar sesión aquí.",
				sessionReplaced: !0,
				code: "SESSION_REPLACED"
			}, 401, { setCookies: oi(v) });
			let i = r.session;
			if (!i) return Y({ error: "Únete al Club o inicia sesión para guardar esta lectura en tu cuenta." }, 401);
			let a = await $(n), o = typeof a?.guideId == "string" ? a.guideId.trim() : "";
			if (!o) return Y({ error: "Falta el identificador de la guía." }, 400);
			let s = await e.getEpisodeGuideFull(o);
			if (!s) return Y({ error: "Guía exclusiva no encontrada." }, 404);
			if (oc(i.username) || await e.hasUserUnlockedGuide(i.userId, o)) return Y({
				ok: !0,
				alreadyUnlocked: !0,
				guideId: o
			});
			let c = u.BOLD_IDENTITY_KEY?.trim() || "";
			if (!c) return Y({ error: "La pasarela de pagos aún no está configurada en el servidor." }, 503);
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
				}), Y({
					ok: !0,
					reference: l,
					checkoutUrl: t.url,
					amountUsd: 2,
					amountCop: t.amountCop,
					currency: t.currency
				});
			} catch (e) {
				return Y({ error: e instanceof Error ? e.message : "No se pudo iniciar el pago con Bold." }, 502);
			}
		}
		if (h === "/api/guides/order-status" && g === "GET") {
			if (!Z(`order-status:${t}`)) return Y({ error: "Demasiadas consultas seguidas. Espera unos segundos." }, 429);
			let r = f.searchParams.get("ref")?.trim() || "";
			if (!/^[A-Za-z0-9_-]{6,64}$/.test(r)) return Y({ error: "Referencia de pago inválida." }, 400);
			let i = (await _3(n, u, { failClosed: !0 })).session;
			if (!i) return Y({ error: "Inicia sesión para verificar tu compra." }, 401);
			let a = await e.getGuideOrderByReference(r);
			if (!a) return Y({ error: "Orden no encontrada." }, 404);
			if (a.userId !== i.userId && !B(i.username)) return Y({ error: "No autorizado para consultar esta orden." }, 403);
			if (a.status === "pending" && a.paymentLinkId && u.BOLD_IDENTITY_KEY?.trim() && await m(u.BOLD_IDENTITY_KEY.trim(), a.paymentLinkId) === "PAID") {
				let t = await e.markGuideOrderApproved(a.id);
				t.order && (a = t.order);
			}
			return Y({
				ok: !0,
				order: a,
				unlocked: a.status === "approved"
			});
		}
		return Y({ error: "Ruta de guías no encontrada." }, 404);
	}
	if (h === "/api/bootstrap" && g === "GET") {
		let e = J(u), t = f.searchParams.get("scope") === "public", r = f.searchParams.get("fresh") === "1", i = globalThis.caches?.default, a = new Request(new URL("/api/bootstrap?scope=public&v=3", f.origin).toString(), { method: "GET" });
		if (t && !r && i) try {
			let e = await i.match(a);
			if (e) return e;
		} catch {}
		let o = async () => {
			let [t, n, r, i, a, o, s, c, l, u] = await Promise.all([
				e.getSocialSummary(null),
				e.listCommunityListeners(60),
				e.listActivePublicRooms(null),
				e.listRecentActivity(20),
				e.getListenerRankings(null, 10),
				e.listEpisodeInsights(),
				e.listEpisodeClips(),
				e.listReadyTranscriptEpisodeIds(),
				e.listCommunityReadings(null, 500),
				e.listEpisodeOriginCredits()
			]);
			return {
				scope: "public",
				summary: t,
				community: n,
				publicRooms: r,
				leaderboard: a,
				insightsByEpisode: o,
				clipsByEpisode: s,
				transcriptEpisodeIds: c,
				communityReadings: l,
				originCreditsByEpisode: u,
				activity: {
					events: i,
					liveListenersByEpisode: t.liveListenersByEpisode ?? {},
					liveListenerProfilesByEpisode: t.liveListenerProfilesByEpisode ?? {},
					serverTime: Date.now()
				}
			};
		};
		if (t) {
			let e = await o(), t = new Response(JSON.stringify(e), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": r ? "no-store" : "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (i && !r) try {
				await i.put(a, t.clone());
			} catch {}
			return t;
		}
		let s = await Q(n, u);
		if (!s) return Y(await o());
		let [c, l, d, p, m, h, g, _, v, y, b, x, S, C, w] = await Promise.all([
			e.getSocialSummary(s.userId),
			e.listCommunityListeners(60),
			e.listActivePublicRooms(s.userId),
			e.listRecentActivity(20),
			e.listPendingRoomInvites(s.userId),
			e.listBlockedUsers(s.userId),
			e.getUserTasteProfile(s.userId),
			e.getListenerRankings(s.userId, 10),
			e.listEpisodeInsights(),
			e.listEpisodeClips(),
			e.listReadyTranscriptEpisodeIds(),
			e.listCommunityReadings(s.userId, 500),
			e.listEpisodeOriginCredits(),
			e.listUserUnlockedGuideIds(s.userId),
			e.getUserCompanionName(s.userId)
		]), T = c.safety?.blockedReason === "underage" ? [] : d, E = null;
		if (g) try {
			E = JSON.parse(g);
		} catch {
			E = null;
		}
		return Y({
			scope: "user",
			summary: c,
			community: l,
			publicRooms: T,
			leaderboard: _,
			insightsByEpisode: v,
			clipsByEpisode: y,
			transcriptEpisodeIds: b,
			communityReadings: x,
			originCreditsByEpisode: S,
			unlockedGuideIds: C,
			companionName: w || "Crear tu EnResumido",
			isVipAllUnlocked: oc(s.username),
			activity: {
				events: p,
				liveListenersByEpisode: c.liveListenersByEpisode ?? {},
				liveListenerProfilesByEpisode: c.liveListenerProfilesByEpisode ?? {},
				serverTime: Date.now()
			},
			pendingRoomInvites: m,
			blockedUsers: h,
			isAdmin: B(s.username),
			canReviewStudioInbox: ic(s.username),
			pendingStudioInboxCount: ic(s.username) ? (await e.listAdminStudioMessages(50)).filter((e) => e.status === "open").length : 0,
			tasteProfile: E
		});
	}
	if (h.startsWith("/api/social/")) {
		let e = J(u), t = X(n);
		if (h === "/api/social/share" && g === "POST") {
			let r = await $(n), i = typeof r?.episodeId == "string" ? r.episodeId.trim() : "";
			return !i || i.length > 160 ? Y({ error: "Falta el identificador del audio." }, 400) : Z(`ep-share:${t}:${i}`) ? Y({
				ok: !0,
				episodeId: i,
				shareCount: await e.incrementEpisodeShareCount(i)
			}) : Y({
				ok: !0,
				episodeId: i,
				shareCount: 0,
				rateLimited: !0
			});
		}
		if (h === "/api/social/summary" && g === "GET") {
			let t = await Q(n, u);
			return Y(await e.getSocialSummary(t?.userId ?? null));
		}
		if (h === "/api/social/listening" && g === "GET") {
			let t = globalThis.caches?.default, n = new Request(new URL("/api/social/listening?v=3", f.origin).toString(), { method: "GET" });
			if (t) try {
				let e = await t.match(n);
				if (e) return e;
			} catch {}
			let [r, i] = await Promise.all([e.getLiveListenersByEpisode(), e.getLiveListenerProfilesByEpisode()]), a = new Response(JSON.stringify({
				liveListenersByEpisode: r,
				liveListenerProfilesByEpisode: i
			}), {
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
				await t.put(n, a.clone());
			} catch {}
			return a;
		}
		if (h === "/api/social/listening" && g === "POST") {
			let r = await $(n), i = Tc(r?.sessionKey);
			if (!i) return Y({ error: "Sesión de escucha inválida." }, 400);
			if (!Z(`listen:${i.slice(0, 24)}:${t}`)) return Y({ error: "Demasiadas actualizaciones de escucha." }, 429);
			let a = r?.active === !0, o = r?.episodeId, s = o == null || o === "" ? null : al(o);
			if (a && !s) return Y({ error: "Episodio inválido." }, 400);
			let c = await Q(n, u), l = c ? `u_${c.userId}` : i;
			c && i !== l && await e.setLiveListener({
				sessionKey: i,
				episodeId: null,
				active: !1
			}).catch(() => void 0);
			let d = await e.setLiveListener({
				sessionKey: l,
				episodeId: s,
				active: a
			});
			if (c) {
				if (a && s) {
					let t = ol(r?.episodeTitle) || null;
					await e.upsertCommunityProfile({
						userId: c.userId,
						username: c.username,
						currentEpisodeId: s,
						currentEpisodeTitle: t,
						markActive: !0
					}).catch(() => void 0);
				} else a || await e.upsertCommunityProfile({
					userId: c.userId,
					username: c.username,
					currentEpisodeId: null,
					currentEpisodeTitle: null,
					markActive: !1
				}).catch(() => void 0);
			}
			return Y({
				ok: !0,
				...d
			});
		}
		if (h === "/api/social/community" && g === "GET") {
			let t = f.searchParams.get("sort")?.trim() || "active", n = t === "newest" || t === "oldest" ? t : "active", r = f.searchParams.get("limit")?.trim(), i = f.searchParams.has("sort") || f.searchParams.has("offset") || f.searchParams.has("q"), a = r && /^\d+$/.test(r) ? Number.parseInt(r, 10) : i ? 40 : 60, o = Math.max(1, Math.min(100, a)), s = f.searchParams.get("offset")?.trim(), c = s && /^\d+$/.test(s) ? Math.max(0, Math.min(1e4, Number.parseInt(s, 10))) : 0, l = (f.searchParams.get("q") || "").trim().slice(0, 40), u = l ? void 0 : globalThis.caches?.default, d = new Request(new URL(`/api/social/community?v=2&sort=${n}&limit=${o}&offset=${c}`, f.origin).toString(), { method: "GET" });
			if (u) try {
				let e = await u.match(d);
				if (e) return e;
			} catch {}
			let p = {
				...await e.listCommunityListeners(o, void 0, {
					sort: n,
					offset: c,
					query: l || void 0
				}),
				sort: n,
				offset: c
			}, m = new Response(JSON.stringify(p), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": l ? "private, max-age=10" : "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (u) try {
				await u.put(d, m.clone());
			} catch {}
			return m;
		}
		if (h === "/api/social/avatar" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para cambiar tu foto de perfil." }, 401);
			if (!Z(`avatar:${r.userId}:${t}`)) return Y({ error: "Espera unos segundos antes de volver a cambiar tu avatar." }, 429);
			let i = Ec((await $(n))?.avatarSeed);
			return i ? Y({
				ok: !0,
				avatarSeed: await e.updateUserAvatar(r.userId, r.username, i)
			}) : Y({ error: "Semilla de avatar inválida." }, 400);
		}
		if (h === "/api/social/likes" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!Z(`like:${r.userId}:${t}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = al(i?.episodeId);
			if (!a) return Y({ error: "Episodio inválido." }, 400);
			let o = ol(i?.episodeTitle), s = await e.toggleEpisodeLike(a, r.userId, r.username, o);
			if (s.liked) {
				let t = t3(u, e, a, o).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				d?.waitUntil ? d.waitUntil(t) : await t;
			}
			return Y(s);
		}
		if (h === "/api/social/recommendations" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!Z(`rec:${r.userId}:${t}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = al(i?.episodeId);
			if (!a) return Y({ error: "Episodio inválido." }, 400);
			let o = ol(i?.episodeTitle), s = await e.toggleEpisodeRecommendation(a, r.userId, r.username, o);
			if (s.recommended) {
				let t = t3(u, e, a, o).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				d?.waitUntil ? d.waitUntil(t) : await t;
			}
			return s.recommended && d?.waitUntil && w4(u) && d.waitUntil((async () => {
				let t = (await e.listFollowerIdsExcludingBlocked(r.userId, 50)).filter((e) => e !== r.userId);
				t.length > 0 && await e3(u, t, {
					title: `${r.username} recomendó un audio`,
					body: o || "Descubre su nueva recomendación en EnResumido.",
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-rec-${a}`
				});
			})().catch(() => void 0)), Y(s);
		}
		if (h === "/api/social/reactions" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para reaccionar a este audio." }, 401);
			if (!Z(`react:${r.userId}:${t}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = al(i?.episodeId), o = function(e) {
				return Ts(e) ? e : null;
			}(i?.reaction);
			if (!a) return Y({ error: "Episodio inválido." }, 400);
			if (!o) return Y({ error: "Reacción inválida." }, 400);
			let s = ol(i?.episodeTitle);
			return Y(await e.toggleEpisodeReaction(a, r.userId, r.username, o, s));
		}
		if (h === "/api/social/follow" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para seguir a otros oyentes." }, 401);
			if (!Z(`follow:${r.userId}:${t}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a || a.length > 120) return Y({ error: "Usuario inválido." }, 400);
			if (a === r.userId) return Y({ error: "No puedes seguirte a ti mismo." }, 400);
			let o = await e.toggleUserFollow(r.userId, a);
			return o.following && d?.waitUntil && w4(u) && d.waitUntil(e3(u, [a], {
				title: "¡Nuevo seguidor en EnResumido!",
				body: `${r.username} comenzó a seguirte.`,
				url: "/?tab=community",
				tag: `er-follow-${r.userId}`
			}).catch(() => void 0)), Y(o);
		}
		if (h === "/api/social/favorites/users" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para guardar oyentes favoritos." }, 401);
			if (!Z(`favuser:${r.userId}:${t}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			return !a || a.length > 120 ? Y({ error: "Usuario inválido." }, 400) : a === r.userId ? Y({ error: "No puedes agregarte a ti mismo a favoritos." }, 400) : Y(await e.toggleFavoriteUser(r.userId, a));
		}
		if (h === "/api/social/profile-meta" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para editar tu perfil." }, 401);
			if (!Z(`meta:${r.userId}:${t}`)) return Y({ error: "Espera unos segundos antes de guardar de nuevo." }, 429);
			let i = await $(n), a = el(i?.bio === void 0 || i?.bio === null ? "" : i.bio);
			if (a === null) return Y({ error: "La biografía no puede superar los 90 caracteres." }, 400);
			let o = i?.favoriteEpisodeId, s = o == null || o === "" ? null : al(o);
			return o != null && o !== "" && !s ? Y({ error: "Audio favorito inválido." }, 400) : Y({
				ok: !0,
				...await e.updateProfileMeta(r.userId, r.username, {
					bio: a,
					favoriteEpisodeId: s
				})
			});
		}
		if (h === "/api/social/hub" && g === "GET") {
			let t = await Q(n, u), r = f.searchParams.get("filter") === "following" ? "following" : "all";
			return Y(await e.getCommunityHubData(t?.userId ?? null, r));
		}
		if (h === "/api/social/debate" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para participar en el debate." }, 401);
			if (!Z(`debate:${r.userId}:${t}`)) return Y({ error: "Espera unos segundos antes de publicar otra respuesta." }, 429);
			let i = tl((await $(n))?.body);
			if (!i) return Y({ error: "Escribe entre 2 y 240 caracteres." }, 400);
			let { topicId: a } = lc();
			return Y({ reply: await e.addClubDebateReply({
				topicId: a,
				userId: r.userId,
				username: r.username,
				body: i
			}) }, 201);
		}
		if (h === "/api/social/debate" && g === "DELETE") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para eliminar tu respuesta." }, 401);
			let r = f.searchParams.get("id")?.trim();
			if (!r) return Y({ error: "Falta el ID de la respuesta." }, 400);
			let i = await e.deleteClubDebateReply(r, t.userId);
			return i.deleted ? Y(i) : Y({ error: "No se pudo eliminar la respuesta." }, 404);
		}
		if (h === "/api/social/ratings" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!Z(`rate:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de volver a valorar." }, 429);
			let i = await $(n), a = al(i?.episodeId), o = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(i?.rating);
			if (!a) return Y({ error: "Episodio inválido." }, 400);
			if (o === null) return Y({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let s = ol(i?.episodeTitle);
			return Y(await e.rateEpisode(a, r.userId, r.username, o, s));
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
			let t = al(f.searchParams.get("episodeId"));
			if (!t) return Y({ error: "Episodio inválido." }, 400);
			let n = Number(f.searchParams.get("limit") || 20), r = Number.isFinite(n) ? Math.min(50, Math.max(1, Math.round(n))) : 20, i = f.searchParams.get("before")?.trim(), a = i && Number.isFinite(Number(i)) ? Number(i) : null;
			return Y(await e.listEpisodeCommentsPage(t, r, a));
		}
		if (h === "/api/social/comments" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para comentar." }, 401);
			if (!Z(`comment:${r.userId}:${t}`)) return Y({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let i = await $(n), a = al(i?.episodeId), o = cl(i?.body), s = typeof i?.parentId == "string" ? i.parentId.trim().slice(0, 120) : null;
			if (!a) return Y({ error: "Episodio inválido." }, 400);
			if (!o) return Y({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let c = ol(i?.episodeTitle), l = await e.addEpisodeComment({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				body: o,
				episodeTitle: c,
				parentId: s
			}), f = f2(u, e, {
				surface: "comment",
				contentId: l.comment.id,
				userId: r.userId,
				username: r.username,
				body: o,
				episodeId: a,
				episodeTitle: c
			}).catch(() => void 0);
			return d?.waitUntil && d.waitUntil(f), d?.waitUntil && w4(u) && d.waitUntil((async () => {
				let t = o.length > 90 ? `${o.slice(0, 87)}...` : o, n = /* @__PURE__ */ new Set();
				l.parentAuthorId && l.parentAuthorId !== r.userId && (n.add(l.parentAuthorId), await e3(u, [l.parentAuthorId], {
					title: `${r.username} respondió a tu comentario`,
					body: t,
					url: `/?ep=${encodeURIComponent(a)}&section=comments`,
					episodeId: a,
					tag: `er-reply-${a}`
				}));
				let i = (await e.listRecentEpisodeCommenterIds(a, r.userId, 5)).filter((e) => !n.has(e));
				if (i.length > 0) {
					await e3(u, i, {
						title: c ? `Nuevo comentario en ${c}` : "Nuevo comentario en EnResumido",
						body: `${r.username}: ${t}`,
						url: `/?ep=${encodeURIComponent(a)}&section=comments`,
						episodeId: a,
						tag: `er-comment-${a}`
					});
					for (let e of i) n.add(e);
				}
				let s = (await e.listFollowerIdsExcludingBlocked(r.userId, 50)).filter((e) => e !== r.userId && !n.has(e));
				s.length > 0 && await e3(u, s, {
					title: `${r.username} comentó en EnResumido`,
					body: t,
					url: `/?ep=${encodeURIComponent(a)}&section=comments`,
					episodeId: a,
					tag: `er-fcomment-${a}`
				});
			})().catch(() => void 0)), Y(l, 201);
		}
		if (h === "/api/social/notes" && g === "GET") {
			let t = al(f.searchParams.get("episodeId"));
			return t ? Y({ notes: await e.listPublicEpisodeNotes(t, 60) }) : Y({ error: "Episodio inválido." }, 400);
		}
		if (h === "/api/social/notes" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para compartir una nota." }, 401);
			if (!Z(`note:${r.userId}:${t}`)) return Y({ error: "Espera unos segundos antes de compartir otra nota." }, 429);
			let i = await $(n), a = al(i?.episodeId), o = ul(i?.timestampSeconds), s = ll(i?.body);
			return a ? o === null ? Y({ error: "Minuto inválido." }, 400) : s ? Y({ note: await e.addPublicEpisodeNote({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				timestampSeconds: o,
				body: s
			}) }, 201) : Y({ error: "Escribe entre 2 y 180 caracteres." }, 400) : Y({ error: "Episodio inválido." }, 400);
		}
		if (h === "/api/social/notes" && g === "DELETE") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para eliminar tu nota." }, 401);
			let r = f.searchParams.get("id")?.trim();
			if (!r) return Y({ error: "Falta el ID de la nota." }, 400);
			let i = await e.deletePublicEpisodeNote(r, t.userId);
			return i.deleted ? Y(i) : Y({ error: "No se pudo eliminar la nota." }, 404);
		}
		if (h === "/api/social/profile" && g === "GET") {
			let t = f.searchParams.get("userId")?.trim() || null, r = f.searchParams.get("username")?.trim() || null;
			if (!t && !r) return Y({ error: "Especifica un usuario." }, 400);
			let [i, a, o] = await Promise.all([
				e.getPublicUserStats({
					userId: t,
					username: r
				}),
				e.getCommunityProfile({
					userId: t,
					username: r
				}),
				Q(n, u)
			]);
			if (!i && !a) return Y({ error: "Perfil no encontrado." }, 404);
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
				let e = await _i(_, s);
				if (e) {
					let t = sr(e.note);
					x = t.listened.slice(-12).reverse();
					let n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length;
					b = Math.max(n, t.listened.length);
				}
			} catch {}
			let S = Cn(b), C = a?.streakDays ?? 0, w = B(c), T = s ? await e.getCommunityGrowthStats(s) : null, E = _1({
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
			return Y({ profile: {
				userId: s,
				username: c,
				avatarSeed: a?.avatarSeed || V(s || c),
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
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let r = f.searchParams.get("id")?.trim();
			if (!r) return Y({ error: "Falta el ID del comentario." }, 400);
			let i = await e.deleteEpisodeComment(r, t.userId);
			return i.deleted ? Y(i) : Y({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (h === "/api/social/comments/like" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para reaccionar a comentarios." }, 401);
			if (!Z(`comment-like:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de reaccionar otra vez." }, 429);
			let i = await $(n), a = typeof i?.commentId == "string" ? i.commentId.trim() : "";
			if (!a || a.length > 120) return Y({ error: "Comentario inválido." }, 400);
			let o = await e.likeEpisodeComment(a, r.userId, r.username);
			return Y({
				ok: !0,
				commentId: a,
				likeCount: o.likeCount,
				likedByApp: o.likedByApp
			});
		}
		if (h === "/api/social/requests" && g === "GET") {
			let t = await Q(n, u);
			return Y(t ? { requests: (await e.listTopicRequests(t.userId, 60)).filter((e) => e.userId === t.userId) } : { requests: [] }, 200, { cacheControl: "no-store" });
		}
		if (h === "/api/social/requests" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!B(r.username) && !Z(`request:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let i = await $(n);
			if (!i) return Y({ error: "Solicitud inválida." }, 400);
			let a = pl(i);
			if ("error" in a) return Y({ error: a.error }, 400);
			if (!um(`${a.title} ${a.note}`).allowed) return Y({ error: sm }, 400);
			let o = a.category === "Blogs", s = hl.includes(a.category), c = s && /\[Formato:\s*Libro\]/i.test(a.note), l = a.category === "Estudio" && /\[Formato:\s*Estudio\]/i.test(a.note);
			if (o || l) {
				if (a.title.trim().length < 3 || /^([a-z])\1{4,}$/i.test(a.title.trim())) return Y({ error: o ? "Escribe un tema claro de al menos 3 caracteres para tu blog." : "Escribe un tema claro de al menos 3 caracteres para tu curso." }, 400);
			} else if (!c) {
				let e = Su(`${a.title} ${a.note}`);
				if (e.status === "typo_clarification" || e.status === "gibberish") return Y({
					error: e.clarificationReply || "Revisa la escritura del título antes de enviarlo.",
					needsClarification: !0
				}, 400);
			}
			let [f, p, m, h] = await Promise.all([
				e.listTopicRequests(r.userId, 150),
				e.listCommunityReadings(r.userId, 500),
				e.listCommunityReadingHeadings(500),
				g4?.episodes?.length ? Promise.resolve(g4) : b3(!1).catch(() => ({ episodes: [] }))
			]), g = h.episodes ?? [];
			if (s || o) {
				let e = o ? [...p.filter((e) => e.category === "Blogs").map((e) => ({
					id: e.requestId,
					title: e.title,
					category: e.category
				})), ...f.filter((e) => e.category === "Blogs").map((e) => ({
					id: e.id,
					title: e.title,
					category: e.category
				}))] : [
					...g,
					...p.map((e) => ({
						id: e.requestId,
						title: e.title,
						category: e.category
					})),
					...f.map((e) => ({
						id: e.id,
						title: e.title,
						category: e.category
					}))
				], t = xa(a.title, e, a.category);
				if (t) return Y({
					error: `Ya existe «${t.title}» en EnResumido.`,
					duplicate: !0,
					existingTitle: t.title
				}, 409);
			} else {
				let e = [
					...(g4?.episodes ?? []).filter((e) => e.category === "Estudio").map((e) => ({
						id: e.id,
						title: e.title,
						subtitle: e.summary?.slice(0, 140),
						category: e.category
					})),
					...p.filter((e) => e.category === "Estudio").map((e) => ({
						id: e.requestId,
						title: e.title,
						subtitle: e.subtitle,
						category: e.category,
						sectionHeadings: m[e.requestId] ?? []
					})),
					...f.filter((e) => e.category === "Estudio").map((e) => ({
						id: e.id,
						title: e.title,
						subtitle: e.note,
						category: e.category
					}))
				], t = a.note.replace(/\[Formato:[^\]]*\]/gi, " ").replace(/\[Enfoque:[^\]]*\]/gi, " ").replace(/\[Fuentes:[^\]]*\]/gi, " ").replace(/Área:\s*[^·]+/gi, " ").replace(/Nivel:\s*[^·]+/gi, " ").replace(/\s+/g, " ").trim(), n = lo(`${a.title} ${t}`.trim(), e);
				if (n.redundant) return Y({
					error: `Ya existe «${n.matchedTitle}» sobre este tema. Ábrelo desde Inicio o especifica un enfoque o nivel más avanzado (por ejemplo: para negocios, entrevistas o nivel C1).`,
					duplicate: !0,
					existingTitle: n.matchedTitle
				}, 409);
			}
			let _ = await e.createTopicRequest({
				...a,
				userId: r.userId,
				username: r.username
			});
			if (_.duplicate) return Y({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409);
			if (!u.DISABLE_BUG_FORWARDING) {
				let e = i4({
					title: a.title,
					category: a.category,
					note: a.note,
					username: r.username
				});
				d?.waitUntil ? d.waitUntil(e.catch(() => void 0)) : await e;
			}
			return Y({ request: _.request }, 201);
		}
		if (h === "/api/social/requests/vote" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para votar." }, 401);
			if (!Z(`vote:${r.userId}:${t}`)) return Y({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.requestId == "string" ? i.requestId.trim() : "";
			if (!a) return Y({ error: "Pedido inválido." }, 400);
			let o = await e.toggleTopicVote(a, r.userId);
			return o ? (o.voted && d?.waitUntil && w4(u) && d.waitUntil((async () => {
				let t = await e.getTopicRequestById(a);
				t && t.userId !== r.userId && await e3(u, [t.userId], {
					title: "¡Apoyaron tu pedido!",
					body: `${r.username} votó por «${t.title}» (${o.voteCount} ${o.voteCount === 1 ? "voto" : "votos"})`,
					url: "/?tab=requests",
					tag: `er-vote-${a}`
				});
			})().catch(() => void 0)), Y(o)) : Y({ error: "El pedido ya no existe." }, 404);
		}
		if (h === "/api/social/requests" && g === "DELETE") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let r = f.searchParams.get("id")?.trim();
			if (!r) return Y({ error: "Falta el ID del pedido." }, 400);
			let i = await e.deleteTopicRequest(r, t.userId);
			return i.deleted ? Y(i) : Y({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return Y({ error: "Ruta social no encontrada." }, 404);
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
		return e.blockedReason === "underage" ? "Las salas y el chat en vivo están reservados exclusivamente para mayores de 18 años. Puedes seguir escuchando audios solo." : e.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo permanente y no puede crear ni entrar a salas ni al chat en vivo." : e.blockedReason === "sanctioned-temp" ? `Tu cuenta está en Modo Solo temporal (${vn(e) || "activo"}). Puedes seguir escuchando audios por tu cuenta.` : "Debes confirmar que eres mayor de 18 años y aceptar las normas antes de usar las salas y el chat en vivo.";
	}
	async function C(e) {
		try {
			let t = new URLSearchParams();
			return t.set(E2, e), (await fetch(T2, {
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
		let e = J(u), t = X(n);
		if (h === "/api/club/ws-token" && g === "GET") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para conectarte en tiempo real." }, 401);
			let r = u.CLUB_LIVE_SECRET?.trim() || "";
			if (!r) return Y({ error: "Tiempo real no configurado." }, 503);
			let i = await e.getUserSafetyStatus(t.userId), a = 3e5, o = Date.now();
			return Y({
				token: await S1(r, {
					uid: t.userId,
					name: t.username,
					adultOk: !!i.canUseVoice
				}, a, o),
				expiresAt: o + a
			});
		}
		if (h === "/api/club/feed" && g === "GET") {
			let t = await Q(n, u), r = f.searchParams.get("filter") === "following" ? "following" : "all", i = f.searchParams.get("userId")?.trim() || null, a = Number(f.searchParams.get("limit") || 25), o = Number.isFinite(a) ? Math.min(50, Math.max(1, a)) : 25, s = t ? await e.getSocialSummary(t.userId) : null, c = s?.followingIds ?? [], l = s?.hiddenUserIds ?? [];
			return Y({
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
			let r = await Q(n, u);
			if (!r) return Y({ error: "Únete al Club para publicar en el muro." }, 401);
			if (!Z(`clubpost:${r.userId}:${t}`)) return Y({ error: "Demasiadas publicaciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.body == "string" ? i.body.trim().slice(0, 420) : "", o = bi(i?.stickerId) ? String(i?.stickerId).trim() : null, s = en(i?.gifUrl) ? String(i?.gifUrl).trim() : null;
			if (!a && !o && !s) return Y({ error: "Escribe un mensaje, sticker o GIF." }, 400);
			let c = "";
			if (a) {
				let e = Et(a, 420);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en el muro." : e.blockedReason === "pii" ? "Por seguridad no publiques correos ni números de teléfono." : "Por favor mantén un lenguaje respetuoso en el Club." }, 400);
				c = e.cleaned;
			}
			let l = typeof i?.postType == "string" ? i.postType : "note", f = l === "share" || l === "minigame" || l === "activity" ? l : "note", p = typeof i?.episodeId == "string" && i.episodeId.trim() ? i.episodeId.trim().slice(0, 180) : null, m = typeof i?.episodeTitle == "string" && i.episodeTitle.trim() ? i.episodeTitle.trim().slice(0, 200) : null, h = i?.meta && typeof i.meta == "object" && !Array.isArray(i.meta) ? i.meta : null, g = (await e.getCommunityProfile({ userId: r.userId }))?.avatarSeed || V(r.userId), _ = await e.createClubPost({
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
			if (d?.waitUntil ? d.waitUntil(K(u, v)) : K(u, v), c) {
				let t = f2(u, e, {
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
			return Y({
				ok: !0,
				post: _
			}, 201);
		}
		if (h === "/api/club/posts" && g === "DELETE") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para eliminar tu publicación." }, 401);
			let r = f.searchParams.get("id")?.trim() || "";
			if (!r) return Y({ error: "Falta el id." }, 400);
			if (!await e.deleteClubPost(r, t.userId)) return Y({ error: "No puedes eliminar esta publicación." }, 404);
			let i = {
				type: "post_deleted",
				postId: r
			};
			return d?.waitUntil ? d.waitUntil(K(u, i)) : K(u, i), Y({
				ok: !0,
				postId: r
			});
		}
		if (h === "/api/club/posts/comments" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Únete al Club para comentar." }, 401);
			if (!Z(`clubcomm:${r.userId}:${t}`)) return Y({ error: "Demasiados comentarios seguidos. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.postId == "string" ? i.postId.trim() : "", o = typeof i?.body == "string" ? i.body.trim().slice(0, 280) : "", s = bi(i?.stickerId) ? String(i?.stickerId).trim() : null, c = en(i?.gifUrl) ? String(i?.gifUrl).trim() : null;
			if (!a || !o && !s && !c) return Y({ error: "Escribe un comentario, sticker o GIF." }, 400);
			let l = "";
			if (o) {
				let e = Et(o, 280);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos." : e.blockedReason === "pii" ? "Por seguridad no publiques correos ni teléfonos." : "Por favor mantén un lenguaje respetuoso." }, 400);
				l = e.cleaned;
			}
			let f = (await e.getCommunityProfile({ userId: r.userId }))?.avatarSeed || V(r.userId), p = await e.createClubPostComment({
				postId: a,
				userId: r.userId,
				username: r.username,
				avatarSeed: f,
				body: l,
				stickerId: s,
				gifUrl: c
			});
			if (!p) return Y({ error: "Publicación no encontrada." }, 404);
			let m = {
				type: "comment_created",
				comment: p.comment
			};
			if (d?.waitUntil ? d.waitUntil(K(u, m)) : K(u, m), l) {
				let t = f2(u, e, {
					surface: "club_comment",
					contentId: p.comment.id,
					userId: r.userId,
					username: r.username,
					body: l
				}).catch(() => void 0);
				d?.waitUntil && d.waitUntil(t);
			}
			if (p.postOwnerId && p.postOwnerId !== r.userId) {
				let e = e3(u, [p.postOwnerId], {
					title: `${r.username} comentó tu publicación`,
					body: l || "Te envió un sticker en el Club.",
					url: "/?tab=community",
					tag: `er-club-comment-${p.comment.id}`
				});
				d?.waitUntil && d.waitUntil(e);
			}
			return Y({
				ok: !0,
				comment: p.comment
			}, 201);
		}
		if (h === "/api/club/posts/comments" && g === "DELETE") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión." }, 401);
			let r = f.searchParams.get("id")?.trim() || "";
			return r ? await e.deleteClubPostComment(r, t.userId) ? Y({
				ok: !0,
				commentId: r
			}) : Y({ error: "No encontrado." }, 404) : Y({ error: "Falta id." }, 400);
		}
		if (h === "/api/club/posts/reactions" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Únete al Club para reaccionar." }, 401);
			if (!Z(`clubreact:${r.userId}:${t}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.postId == "string" ? i.postId.trim() : "", o = i?.reaction;
			if (!a || !Si(o)) return Y({ error: "Reacción inválida." }, 400);
			let s = await e.toggleClubPostReaction(a, r.userId, o), c = {
				type: "reaction_updated",
				postId: s.postId,
				reactions: s.reactions
			};
			return d?.waitUntil ? d.waitUntil(K(u, c)) : K(u, c), Y(s);
		}
		if (h === "/api/club/shares" && g === "GET") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Únete al Club para ver tus audios recibidos." }, 401);
			let r = await e.listHiddenUserIds(t.userId);
			return Y(await e.listDirectAudioShares(t.userId, r, 50));
		}
		if (h === "/api/club/shares" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Únete al Club para enviar audios a otros oyentes." }, 401);
			if (!Z(`clubshare:${r.userId}:${t}`)) return Y({ error: "Demasiados envíos seguidos. Espera un momento." }, 429);
			let i = await $(n), a = Array.isArray(i?.toUserIds) ? i.toUserIds : typeof i?.toUserId == "string" ? [i.toUserId] : [], o = Array.from(new Set(a.filter((e) => typeof e == "string" && e.trim().length > 0).map((e) => e.trim()).filter((e) => e !== r.userId))).slice(0, 5), s = typeof i?.episodeId == "string" ? i.episodeId.trim().slice(0, 180) : "", c = typeof i?.episodeTitle == "string" ? i.episodeTitle.trim().slice(0, 200) : "", l = typeof i?.sagaId == "string" && i.sagaId.trim() ? i.sagaId.trim().slice(0, 160) : null, f = typeof i?.message == "string" ? an(i.message.trim().slice(0, 220)) ?? "" : "", p = bi(i?.stickerId) ? String(i?.stickerId).trim() : null;
			if (o.length === 0 || !s || !c) return Y({ error: "Elige al menos un amigo y un audio válido." }, 400);
			let m = (await e.getCommunityProfile({ userId: r.userId }))?.avatarSeed || V(r.userId), h = [], g = [];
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
				d?.waitUntil ? d.waitUntil(K(u, i)) : K(u, i);
			}
			if (g.length > 0) {
				let e = e3(u, g, {
					title: `${r.username} te compartió un audio`,
					body: f ? `«${c}» — ${f}` : `Escucha «${c}» en EnResumido`,
					url: `/?ep=${encodeURIComponent(s)}`,
					episodeId: s,
					tag: `er-share-${s}-${r.userId}`
				});
				d?.waitUntil && d.waitUntil(e);
			}
			return Y({
				ok: !0,
				sentCount: h.length,
				shares: h
			}, 201);
		}
		if (h === "/api/club/shares/read" && g === "POST") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión." }, 401);
			let r = await $(n), i = Array.isArray(r?.shareIds) ? r.shareIds.filter((e) => typeof e == "string") : void 0;
			return await e.markDirectAudioSharesRead(t.userId, i), Y({ ok: !0 });
		}
		if (h === "/api/club/chat" && g === "GET") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Únete al Club para entrar al Chat Global." }, 401);
			let r = f.searchParams.get("limit")?.trim() || "", i = /^\d+$/.test(r) ? Math.max(1, Math.min(50, Number.parseInt(r, 10))) : 10, a = f.searchParams.get("before")?.trim() || "", o = /^\d+$/.test(a) && Number.parseInt(a, 10) > 0 ? Number.parseInt(a, 10) : null, [s, c, l, d] = await Promise.all([
				e.listHiddenUserIds(t.userId),
				e.getUserSafetyStatus(t.userId),
				e.getLiveListenersByEpisode(),
				e.countGlobalChatMessages()
			]), p = await e.listGlobalChatMessages({
				viewerUserId: t.userId,
				hiddenUserIds: s,
				limit: i + 1,
				before: o
			}), m = p.length > i, h = m ? p.slice(p.length - i) : p;
			return Y({
				messages: h,
				hasMore: m,
				nextCursor: m && h.length > 0 ? h[0].createdAt : null,
				totalCount: d,
				onlineCount: Object.values(l).reduce((e, t) => e + Number(t || 0), 0),
				canChat: c.canUseVoice,
				blockedReason: c.blockedReason
			});
		}
		if (h === "/api/club/chat" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Únete al Club para enviar mensajes." }, 401);
			if (!Z(`clubchat:${r.userId}:${t}`)) return Y({ error: "Demasiados mensajes seguidos. Espera un momento." }, 429);
			let i = await e.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return Y({
				error: i.blockedReason === "underage" ? "El Chat Global está reservado para mayores de 18 años." : i.blockedReason === "sanctioned-temp" || i.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo temporalmente por reportes de la comunidad." : "Confirma tu edad (+18) y normas de convivencia para entrar al Chat Global.",
				blockedReason: i.blockedReason
			}, 403);
			let a = await $(n), o = typeof a?.body == "string" ? a.body.trim().slice(0, 320) : "", s = bi(a?.stickerId) ? String(a?.stickerId).trim() : null, c = en(a?.gifUrl) ? String(a?.gifUrl).trim() : null;
			if (!o && !s && !c) return Y({ error: "Escribe un mensaje o elige un sticker/GIF." }, 400);
			let l = Date.now(), f = m2.get(r.userId);
			if (f && l - f.at < 1500) return Y({ error: "Espera un momento antes de enviar otro mensaje." }, 429);
			if (f && o && f.body === o && l - f.at < 15e3) return Y({ error: "No repitas el mismo mensaje seguido." }, 429);
			let p = "";
			if (o) {
				let e = Et(o, 320);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en el Chat Global." : e.blockedReason === "pii" ? "Por seguridad no compartas correos ni teléfonos en el chat." : "Tu mensaje fue bloqueado por lenguaje ofensivo. Mantengamos el respeto." }, 400);
				p = e.cleaned;
			}
			let m = (await e.getCommunityProfile({ userId: r.userId }))?.avatarSeed || V(r.userId), h = await e.createGlobalChatMessage({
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
			m2.set(r.userId, {
				at: l,
				body: o
			});
			let g = {
				type: "chat_message_created",
				message: h
			};
			if (d?.waitUntil ? d.waitUntil(K(u, g)) : K(u, g), p) {
				let t = f2(u, e, {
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
			return Y({
				ok: !0,
				message: h
			}, 201);
		}
		if (h === "/api/club/chat" && g === "DELETE") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión." }, 401);
			let r = f.searchParams.get("id")?.trim() || "";
			if (!r) return Y({ error: "Falta id." }, 400);
			let i = B(t.username);
			if (!await e.deleteGlobalChatMessage(r, t.userId, i)) return Y({ error: "No puedes borrar este mensaje." }, 404);
			let a = {
				type: "chat_message_deleted",
				messageId: r
			};
			return d?.waitUntil ? d.waitUntil(K(u, a)) : K(u, a), Y({
				ok: !0,
				messageId: r
			});
		}
		if (h === "/api/club/chat/reactions" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Únete al Club para reaccionar." }, 401);
			if (!Z(`clubchatreact:${r.userId}:${t}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.messageId == "string" ? i.messageId.trim() : "", o = i?.reaction;
			if (!a || !Si(o)) return Y({ error: "Reacción inválida." }, 400);
			let s = await e.toggleGlobalChatReaction(a, r.userId, o), c = {
				type: "chat_reaction_updated",
				messageId: s.messageId,
				reactions: s.reactions
			};
			return d?.waitUntil ? d.waitUntil(K(u, c)) : K(u, c), Y(s);
		}
	}
	if (h === "/api/stickers/search" && g === "GET") {
		if (!Z(`stickers:${X(n)}`)) return Y({ error: "Demasiadas búsquedas seguidas. Espera un momento." }, 429);
		let e = u.GIPHY_API_KEY?.trim() || "";
		if (!e) return Y({
			items: [],
			configured: !1
		});
		let t = f.searchParams.get("type") === "gifs" ? "gifs" : "stickers", r = (f.searchParams.get("q") || "").trim().slice(0, 50), i = `${t}:${r.toLowerCase()}`, a = p2.get(i);
		if (a && a.expiresAt > Date.now()) return Y({
			items: a.items,
			cached: !0
		});
		let o = r ? `https://api.giphy.com/v1/${t}/search?api_key=${encodeURIComponent(e)}&q=${encodeURIComponent(r)}&limit=18&rating=pg&lang=es` : `https://api.giphy.com/v1/${t}/trending?api_key=${encodeURIComponent(e)}&limit=18&rating=pg`;
		try {
			let e = await fetch(o, { headers: { Accept: "application/json" } });
			if (!e.ok) return Y({ items: [] });
			let t = ((await e.json()).data ?? []).map((e) => {
				let t = e.images?.fixed_width_small?.url || e.images?.fixed_width?.url || e.images?.preview_gif?.url || "", n = e.images?.fixed_width?.url || e.images?.downsized_medium?.url || t;
				return !en(t) || !en(n) ? null : {
					id: String(e.id || ""),
					title: String(e.title || "Sticker").slice(0, 80),
					previewUrl: t,
					url: n,
					width: Number(e.images?.fixed_width?.width || 200),
					height: Number(e.images?.fixed_width?.height || 200)
				};
			}).filter((e) => !!e);
			if (p2.set(i, {
				items: t,
				expiresAt: Date.now() + 6e4
			}), p2.size > 120) {
				let e = p2.keys().next().value;
				e && p2.delete(e);
			}
			return Y({ items: t });
		} catch {
			return Y({ items: [] });
		}
	}
	if (h === "/api/minigames" && g === "GET") {
		let e = J(u), t = await Q(n, u);
		if (f.searchParams.get("summary") === "1") {
			let [n, r] = await Promise.all([e.listEpisodeMinigameRecords(), t ? e.listUserMinigameScores(t.userId) : Promise.resolve({})]);
			return Y({
				availableEpisodeIds: Object.values(n).filter((e) => e.status === "ready").map((e) => e.episodeId),
				myScores: r
			});
		}
		let r = f.searchParams.get("episodeId")?.trim() || "";
		if (!r) return Y({ error: "Parámetro episodeId requerido." }, 400);
		let [i, a, o] = await Promise.all([
			e.getEpisodeMinigame(r),
			e.getEpisodeMinigameLeaderboard(r, 10),
			t ? e.listUserMinigameScores(t.userId) : Promise.resolve({})
		]);
		return Y({
			episodeId: r,
			minigame: i,
			leaderboard: a,
			myScore: o[r] ?? null
		});
	}
	if (h === "/api/minigames/score" && g === "POST") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Únete al Club para guardar tu puntaje." }, 401);
		if (!Z(`minigame:${e.userId}:${X(n)}`)) return Y({ error: "Espera un momento antes de guardar otro puntaje." }, 429);
		let t = await $(n), r = typeof t?.episodeId == "string" ? t.episodeId.trim().slice(0, 180) : "", i = typeof t?.score == "number" ? Math.floor(t.score) : -1, a = typeof t?.maxScore == "number" ? Math.floor(t.maxScore) : 0, o = typeof t?.bestStreak == "number" ? Math.floor(t.bestStreak) : 0;
		if (!r || i < 0 || a < 1 || a > 20) return Y({ error: "Puntaje inválido." }, 400);
		let s = J(u), [c, l, f, p, m, h] = await Promise.all([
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
		]), { level: g, badges: _ } = _1({
			listenedCount: m?.recommendedEpisodeIds?.length ?? 0,
			streakDays: p?.streakDays ?? 0,
			minigamesPlayed: f.minigamesPlayed,
			perfectScores: f.perfectScores,
			clubPostsCount: f.clubPostsCount,
			commentsCount: m?.commentsCount ?? 0,
			sharesSentCount: f.sharesSentCount,
			referralsCount: h.myReferralCount,
			isHost: B(e.username)
		}), v = {
			type: "minigame_score",
			episodeId: r,
			entry: c.entry
		};
		return d?.waitUntil ? d.waitUntil(K(u, v)) : K(u, v), Y({
			ok: !0,
			entry: c.entry,
			isNewBest: c.isNewBest,
			leaderboard: l,
			level: g,
			badges: _
		});
	}
	if (h.startsWith("/api/rooms/")) {
		let e = J(u), t = X(n);
		if (h === "/api/rooms/ws-token" && g === "GET") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para unirte a la sala." }, 401);
			let r = u.CLUB_LIVE_SECRET?.trim() || "";
			if (!r) return Y({ error: "Salas en tiempo real no configuradas." }, 503);
			let i = await e.getUserSafetyStatus(t.userId);
			if (!i.canUseVoice) return Y({
				error: S(i),
				blockedReason: i.blockedReason
			}, 403);
			let a = 3e5, o = Date.now();
			return Y({
				token: await S1(r, {
					uid: t.userId,
					name: t.username,
					adultOk: !!i.canUseVoice
				}, a, o),
				expiresAt: o + a
			});
		}
		if (h === "/api/rooms/invite" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para invitar oyentes." }, 401);
			if (!Z(`roominv:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de enviar más invitaciones." }, 429);
			let i = await $(n), a = cn(typeof i?.roomId == "string" ? i.roomId : null), o = al(i?.episodeId), s = ol(i?.episodeTitle), c = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a) return Y({ error: "Código de sala inválido." }, 400);
			if (!o) return Y({ error: "Episodio inválido." }, 400);
			if (!c || c.length > 120) return Y({ error: "Usuario destino inválido." }, 400);
			if (c === r.userId) return Y({ error: "No puedes invitarte a ti mismo." }, 400);
			let l = await e.getUserSafetyStatus(r.userId);
			if (!l.canUseVoice) return Y({
				error: S(l),
				blockedReason: l.blockedReason
			}, 403);
			if (await e.isBlockedBetween(r.userId, c)) return Y({ error: "No puedes invitar a este usuario." }, 403);
			let f = await e.getUserSafetyStatus(c);
			if (f.blockedReason === "underage" || f.blockedReason === "sanctioned-temp" || f.blockedReason === "sanctioned-permanent") return Y({ error: "Este oyente no tiene habilitadas las salas ni el chat en vivo en este momento." }, 403);
			let p = (await e.getCommunityProfile({ userId: r.userId }).catch(() => null))?.avatarSeed || V(r.userId || r.username), m = await e.createRoomInvite({
				roomId: a,
				episodeId: o,
				episodeTitle: s || "un resumen",
				fromUserId: r.userId,
				fromUsername: r.username,
				fromAvatarSeed: p,
				toUserId: c
			}), h = (await e.listPushSubscriptionsByUserIds([c])).filter((e) => e.socialEnabled !== !1).length > 0;
			if (h && w4(u)) {
				let e = e3(u, [c], {
					title: "🎧 Te invitaron a escuchar juntos",
					body: `${r.username} quiere escuchar «${s || "un resumen"}» contigo en vivo.`,
					url: `/?ep=${encodeURIComponent(o)}&room=${encodeURIComponent(a)}&inv=${encodeURIComponent(m.id)}`,
					episodeId: o,
					tag: `er-room-${a}`
				}).catch(() => void 0);
				d?.waitUntil ? d.waitUntil(e) : await e;
			}
			return Y({
				ok: !0,
				invite: m,
				targetHasPush: h
			}, 201);
		}
		if (h === "/api/rooms/invites" && g === "GET") {
			let t = await Q(n, u);
			return t ? Y({ invites: await e.listPendingRoomInvites(t.userId) }) : Y({ error: "Inicia sesión para ver tus invitaciones." }, 401);
		}
		if (h === "/api/rooms/invites/respond" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para responder a la invitación." }, 401);
			if (!Z(`roomresp:${r.userId}:${t}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.inviteId == "string" ? i.inviteId.trim() : "", o = i?.action === "accept" || i?.action === "decline" ? i.action : null;
			if (!a || a.length > 80) return Y({ error: "Invitación inválida." }, 400);
			if (!o) return Y({ error: "Acción inválida." }, 400);
			let s = o === "accept" ? "accepted" : "declined", c = await e.respondRoomInvite(a, r.userId, s);
			return c ? Y({
				ok: !0,
				invite: c
			}) : Y({ error: "Invitación no encontrada." }, 404);
		}
		if (h === "/api/rooms/public" && g === "GET") {
			let t = await Q(n, u);
			if (t) return (await e.getUserSafetyStatus(t.userId)).blockedReason === "underage" ? Y({ rooms: [] }) : Y({ rooms: await e.listActivePublicRooms(t.userId) });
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
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para abrir una sala pública." }, 401);
			if (!Z(`pubroom:${r.userId}:${t}`)) return Y({ error: "Demasiadas actualizaciones. Espera un momento." }, 429);
			let i = await e.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return Y({
				error: S(i),
				blockedReason: i.blockedReason
			}, 403);
			let a = await $(n), o = cn(typeof a?.roomId == "string" ? a.roomId : null), s = al(a?.episodeId), c = ol(a?.episodeTitle), l = function(e) {
				return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 70) : "";
			}(a?.topic), d = Number.isFinite(Number(a?.peerCount)) ? Number(a?.peerCount) : 1, f = !!a?.isLocked;
			if (!o || !s) return Y({ error: "Datos de sala inválidos." }, 400);
			let p = (await e.getCommunityProfile({ userId: r.userId }).catch(() => null))?.avatarSeed || V(r.userId || r.username);
			return Y({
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
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para cerrar tu sala." }, 401);
			let r = cn(f.searchParams.get("roomId"));
			return r ? (await e.closePublicRoom(r, t.userId), Y({ ok: !0 })) : Y({ error: "Código de sala inválido." }, 400);
		}
		if (h === "/api/rooms/chat-notify" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para enviar avisos de sala." }, 401);
			if (!Z(`roomchat:${r.userId}:${t}`)) return Y({ error: "Demasiados avisos seguidos. Espera un momento." }, 429);
			let i = await e.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return Y({
				error: S(i),
				blockedReason: i.blockedReason
			}, 403);
			let a = await $(n), o = cn(typeof a?.roomId == "string" ? a.roomId : null);
			if (!o) return Y({ error: "Código de sala inválido." }, 400);
			let s = al(a?.episodeId) ?? "", c = ol(a?.episodeTitle) || "tu sala en vivo", l = an(a?.messagePreview);
			if (!l) return Y({ error: "Mensaje inválido." }, 400);
			let f = l.length > 110 ? `${l.slice(0, 107).trimEnd()}...` : l, p = Array.isArray(a?.recipientUserIds) ? a.recipientUserIds : [], m = [], h = /* @__PURE__ */ new Set();
			for (let e of p) {
				if (typeof e != "string") continue;
				let t = e.trim();
				if (!(!t || t.length > 120 || t === r.userId || h.has(t)) && (h.add(t), m.push(t), m.length >= 50)) break;
			}
			if (m.length === 0) return Y({
				ok: !0,
				notified: 0
			});
			let g = (await Promise.all(m.map(async (t) => await e.isBlockedBetween(r.userId, t) ? null : t))).filter((e) => !!e);
			if (g.length > 0 && w4(u)) {
				let e = s ? `/?ep=${encodeURIComponent(s)}&room=${encodeURIComponent(o)}` : `/?room=${encodeURIComponent(o)}`, t = e3(u, g, {
					title: `💬 ${r.username} en Sala ${o}`,
					body: `«${f}» · ${c}`,
					url: e,
					episodeId: s || void 0,
					tag: `er-room-chat-${o}`
				}).catch(() => void 0);
				d?.waitUntil ? d.waitUntil(t) : await t;
			}
			return Y({
				ok: !0,
				notified: g.length
			});
		}
		return Y({ error: "Ruta de sala no encontrada." }, 404);
	}
	if (h.startsWith("/api/studio/")) {
		let e = J(u), t = X(n);
		if (h === "/api/studio/lookup" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({
				error: "Suscríbete gratis para usar Crear tu EnResumido.",
				needsAuth: !0
			}, 401);
			if (!Z(`studio-lookup:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de buscar de nuevo." }, 429);
			let i = await $(n);
			if (!i) return Y({ error: "Solicitud inválida." }, 400);
			let a = typeof i.title == "string" ? i.title.trim().slice(0, 120) : "", o = typeof i.creator == "string" ? i.creator.trim().slice(0, 80) : "", s = i.format, c = yl(s) ? s : "book", l = typeof i.category == "string" ? i.category.trim() : "", d = l && l !== "Todos" && P.includes(l) ? l : c === "blog" ? "Blogs" : c === "study" ? "Estudio" : "Libros", f = c === "book" && o.length >= 2;
			if (a.length < 2 && !f) return Y({ error: c === "book" ? "Escribe el título de la obra o el nombre del autor/director (mín. 2 caracteres)." : "Escribe al menos 2 caracteres." }, 400);
			if (!um(`${a} ${o}`).allowed) return Y({
				ok: !1,
				blockedPolicy: !0,
				error: sm
			}, 400);
			let p = i.forceFormat === !0 || a.length < 2 ? null : El(a, c), [m, h] = a.length >= 2 ? await Promise.all([b3(!1).catch(() => ({ episodes: [] })), e.listCommunityReadings(r.userId, 500)]) : [{ episodes: [] }, []], g = m.episodes ?? [], _ = null;
			if (a.length >= 2 && c !== "blog") {
				let e = xa(a, g, d);
				e && (_ = {
					kind: "episode",
					id: e.id,
					title: e.title,
					category: e.category
				});
			}
			if (a.length >= 2 && !_) {
				let e = xa(a, (c === "blog" ? h.filter((e) => e.category === "Blogs") : h).map((e) => ({
					id: e.requestId,
					title: e.title,
					category: e.category
				})), d);
				e && (_ = {
					kind: "reading",
					id: e.id,
					title: e.title,
					category: e.category
				});
			}
			return Y({
				ok: !0,
				candidates: c === "book" && !p ? await xp({
					category: d,
					title: a,
					creator: o,
					tmdb: {
						readAccessToken: u.TMDB_READ_ACCESS_TOKEN,
						apiKey: u.TMDB_API_KEY
					}
				}) : [],
				exactExisting: _,
				formatMismatch: p
			});
		}
		if (h === "/api/studio/admin-message" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para avisar a los administradores." }, 401);
			if (!Z(`studio-admin-msg:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de enviar otro aviso." }, 429);
			let i = await $(n);
			if (!i) return Y({ error: "Solicitud inválida." }, 400);
			let a = typeof i.title == "string" ? i.title.trim().slice(0, 120) : "", o = typeof i.creatorHint == "string" ? i.creatorHint.trim().slice(0, 90) : "", s = typeof i.details == "string" ? i.details.trim().slice(0, 420) : "", c = typeof i.category == "string" ? i.category.trim() : "", l = c && c !== "Todos" && P.includes(c) ? c : "Libros";
			if (a.length < 2) return Y({ error: "Escribe el título de la obra." }, 400);
			if (!um(`${a} ${o} ${s}`).allowed) return Y({ error: sm }, 400);
			let f = await e.createAdminStudioMessage({
				userId: r.userId,
				username: r.username,
				category: l,
				title: a,
				creatorHint: o,
				details: s
			}), p = await e.listUserIdsByUsernames(tc);
			if (p.length > 0) {
				let e = e3(u, p, {
					title: `📩 Obra por verificar (@${r.username})`,
					body: `«${f.title}» (${f.category}) no apareció en el catálogo verificado.`,
					url: "/?tab=library",
					tag: `studio-admin-msg-${f.id}`
				});
				d?.waitUntil ? d.waitUntil(e.catch(() => void 0)) : await e.catch(() => void 0);
			}
			return Y({
				ok: !0,
				message: f
			}, 201);
		}
		if (h === "/api/studio/admin-messages" && g === "GET") {
			let t = await _3(n, u, { failClosed: !0 });
			if (t.replaced) return Y({
				error: "Tu sesión se abrió en otro dispositivo.",
				sessionReplaced: !0
			}, 401, { setCookies: oi(v) });
			let r = t.session;
			return !r || !ic(r.username) ? Y({ error: "Acceso restringido a administradores." }, 403) : Y({
				ok: !0,
				messages: await e.listAdminStudioMessages(80)
			});
		}
		if (h === "/api/studio/admin-messages/resolve" && g === "POST") {
			let t = await _3(n, u, { failClosed: !0 });
			if (t.replaced) return Y({
				error: "Tu sesión se abrió en otro dispositivo.",
				sessionReplaced: !0
			}, 401, { setCookies: oi(v) });
			let r = t.session;
			if (!r || !ic(r.username)) return Y({ error: "Acceso restringido a administradores." }, 403);
			let i = await $(n), a = typeof i?.id == "string" ? i.id.trim() : "";
			return a ? await e.resolveAdminStudioMessage(a) ? Y({
				ok: !0,
				id: a
			}) : Y({ error: "Aviso no encontrado." }, 404) : Y({ error: "Mensaje inválido." }, 400);
		}
		return Y({ error: "Ruta de estudio no encontrada." }, 404);
	}
	if (h === "/api/translations" || h === "/api/translations/chunk") {
		let e = J(u), t = X(n);
		if (h === "/api/translations" && g === "GET") {
			let t = (f.searchParams.get("kind") || "").trim(), n = (f.searchParams.get("id") || "").trim().slice(0, 140), r = (f.searchParams.get("lang") || "").trim().toLowerCase();
			return !Ep(t) || !n || !function(e) {
				return typeof e == "string" && Sp.has(e);
			}(r) ? Y({ error: "Parámetros de traducción inválidos." }, 400) : Y({
				ok: !0,
				kind: t,
				id: n,
				lang: r,
				chunks: await e.listReadingTranslations(t, n, r)
			}, 200, { cacheControl: "public, max-age=120, s-maxage=600" });
		}
		if (h === "/api/translations/chunk" && g === "POST") {
			if (!Z(`translate:${(await Q(n, u))?.userId ?? t}`)) return Y({ error: "Espera un momento antes de traducir más capítulos." }, 429);
			let r = await $(n);
			if (!r) return Y({ error: "Solicitud inválida." }, 400);
			let i = typeof r.kind == "string" ? r.kind.trim() : "", a = typeof r.id == "string" ? r.id.trim().slice(0, 140) : "", o = typeof r.lang == "string" ? r.lang.trim().toLowerCase() : "", s = typeof r.sourceLang == "string" && r.sourceLang.trim() ? r.sourceLang.trim().toLowerCase() : "es", c = typeof r.chunkKey == "string" ? r.chunkKey.trim().slice(0, 64) : "", l = Array.isArray(r.texts) ? r.texts : null;
			if (!Ep(i) || !a || !Tp(s) || !Tp(o) || o === s || !c || !l || l.length === 0 || l.length > 24) return Y({ error: "Datos de traducción inválidos." }, 400);
			let d = l.map((e) => typeof e == "string" ? e : "");
			if (d.reduce((e, t) => e + t.length, 0) > 14e3) return Y({ error: "Fragmento demasiado grande para traducir." }, 400);
			let f = em(d), p = (await e.listReadingTranslations(i, a, o)).find((e) => e.chunkKey === c && e.sourceHash === f);
			if (p && p.texts.length === d.length) return Y({
				ok: !0,
				cached: !0,
				sourceHash: f,
				texts: p.texts
			});
			if (!u.AI) return Y({ error: "Traducción no disponible en este momento." }, 503);
			try {
				let t = await om(u.AI, d, o, 4, s);
				return await e.saveReadingTranslation({
					kind: i,
					contentId: a,
					lang: o,
					chunkKey: c,
					sourceHash: f,
					texts: t
				}), Y({
					ok: !0,
					cached: !1,
					sourceHash: f,
					texts: t
				});
			} catch {
				return Y({ error: "No se pudo completar la traducción. Intenta en un momento." }, 503);
			}
		}
		return Y({ error: "Método no permitido." }, 405);
	}
	if (h.startsWith("/api/safety/")) {
		let e = J(u), t = X(n);
		if (h === "/api/safety/status" && g === "GET") {
			let t = await Q(n, u);
			if (!t) return Y({ error: "Inicia sesión para ver tu estado de seguridad." }, 401);
			let [r, i] = await Promise.all([e.getUserSafetyStatus(t.userId), e.listBlockedUsers(t.userId)]);
			return Y({
				safety: r,
				blockedUsers: i,
				isAdmin: B(t.username),
				canReviewStudioInbox: ic(t.username),
				pendingStudioInboxCount: ic(t.username) ? (await e.listAdminStudioMessages(50)).filter((e) => e.status === "open").length : 0
			});
		}
		if (h === "/api/safety/consent" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para verificar tu edad." }, 401);
			if (!Z(`consent:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de volver a intentar." }, 429);
			let i = await $(n), a = Number(i?.birthYear), o = Number(i?.birthMonth), s = Number(i?.birthDay), c = !!i?.acceptTerms, l = hn(a, o, s);
			if (l === null) return Y({ error: "Ingresa una fecha de nacimiento válida." }, 400);
			let d = l >= 18;
			if (d && !c) return Y({ error: "Debes confirmar tu mayoría de edad y aceptar las normas de convivencia." }, 400);
			let f = await x(t, Er(u.LOYVERSE_API_TOKEN || "enresumido")), p = n.headers.get("User-Agent") ?? "", m = await e.saveSafetyConsent({
				userId: r.userId,
				isAdult: d,
				birthYear: a,
				birthMonth: o,
				birthDay: s,
				termsVersion: ln,
				ipHash: f,
				userAgent: p
			});
			return m.ok ? Y({
				ok: !0,
				safety: m.safety
			}) : Y({ error: m.error }, 403);
		}
		if (h === "/api/safety/block" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para bloquear usuarios." }, 401);
			if (!Z(`block:${r.userId}:${t}`)) return Y({ error: "Espera un momento antes de continuar." }, 429);
			let i = await $(n), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "", o = i?.action === "unblock" ? "unblock" : "block", s = typeof i?.reason == "string" ? i.reason.trim().slice(0, 80) : "";
			return !a || a.length > 120 ? Y({ error: "Usuario inválido." }, 400) : a === r.userId ? Y({ error: "No puedes bloquearte a ti mismo." }, 400) : o === "unblock" ? (await e.unblockUser(r.userId, a), Y({
				ok: !0,
				blocked: !1
			})) : (await e.blockUser(r.userId, a, s), Y({
				ok: !0,
				blocked: !0
			}));
		}
		if (h === "/api/safety/report" && g === "POST") {
			let r = await Q(n, u);
			if (!r) return Y({ error: "Inicia sesión para reportar usuarios." }, 401);
			if (!Z(`report:${r.userId}:${t}`)) return Y({ error: "Demasiados reportes seguidos. Espera un momento." }, 429);
			let i = await $(n), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "", o = typeof i?.targetUsername == "string" ? i.targetUsername.replace(/\s+/g, " ").trim().slice(0, 40) : "Oyente", s = i?.reason, c = function(e) {
				return typeof e == "string" ? e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim().slice(0, 240) : "";
			}(i?.details), l = cn(typeof i?.roomId == "string" ? i.roomId : null), f = al(i?.episodeId);
			if (!a || a.length > 120) return Y({ error: "Usuario a reportar inválido." }, 400);
			if (a === r.userId) return Y({ error: "No puedes reportarte a ti mismo." }, 400);
			if (!function(e) {
				return typeof e == "string" && mn.has(e);
			}(s)) return Y({ error: "Selecciona un motivo de reporte válido." }, 400);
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
					return !!pn.find((t) => t.id === e)?.highPriority;
				}(e.reasonId) ? "[PRIORIDAD ALTA - MENOR DE 18 / GRAVE]" : "[REPORTE DE ABUSO +18]", n = e.request.cf ?? {}, r = typeof n.country == "string" ? n.country : "N/A", i = typeof n.city == "string" ? n.city : "N/A";
				return [
					`=== ${t} ===`,
					`Report ID: ${e.reportId}`,
					`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
					`Reportado: @${e.reportedUsername} (ID: ${e.reportedUserId})`,
					`Reporta: @${e.reporterUsername} (ID: ${e.reporterId})`,
					`Motivo: ${function(e) {
						return pn.find((t) => t.id === e)?.label ?? "Otro motivo";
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
			return u.DISABLE_BUG_FORWARDING ? h = !0 : d?.waitUntil ? (d.waitUntil(C(m).then(() => void 0)), h = !0) : h = await C(m), Y({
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
		return Y({ error: "Ruta de seguridad no encontrada." }, 404);
	}
	if (h.startsWith("/api/admin/")) {
		let e = (await _3(n, u, { failClosed: !0 })).session;
		if (!e) return Y({ error: "Autenticación requerida." }, 401);
		if (!B(e.username)) return Y({ error: "Acceso exclusivo para administración." }, 403);
		let t = J(u);
		if (h === "/api/admin/reports" && g === "GET") return Y({ reports: await t.listRecentReportsForAdmin(60) });
		if (h === "/api/admin/sanction" && g === "POST") {
			let e = await $(n), r = typeof e?.targetUserId == "string" ? e.targetUserId.trim() : "", i = e?.mode, a = typeof e?.reason == "string" && e.reason.trim() ? e.reason.trim().slice(0, 180) : "Acción de moderación manual";
			return !r || r.length > 120 ? Y({ error: "Usuario inválido." }, 400) : i !== "solo-30d" && i !== "solo-60d" && i !== "permanent" && i !== "clear" ? Y({ error: "Modo de sanción inválido." }, 400) : Y({
				ok: !0,
				safety: await t.applyAdminSanction(r, i, a)
			});
		}
		return Y({ error: "Ruta de administración no encontrada." }, 404);
	}
	if (h === "/api/account/taste") {
		let e = await Q(n, u);
		if (!e) return Y({ error: "Inicia sesión para sincronizar tus gustos." }, 401);
		let t = J(u);
		if (g === "GET") {
			let n = await t.getUserTasteProfile(e.userId);
			return Y({ profile: n ? JSON.parse(n) : null });
		}
		if (g === "POST") {
			let r = X(n);
			if (!Z(`taste:${e.userId}:${r}`)) return Y({ error: "Demasiadas sincronizaciones seguidas." }, 429);
			let i = sl((await $(n))?.profile);
			return i ? (await t.saveUserTasteProfile(e.userId, i), Y({ ok: !0 })) : Y({ error: "Perfil de gustos inválido." }, 400);
		}
		return Y({ error: "Método no permitido." }, 405);
	}
	if (!_) return h.startsWith("/api/auth/") || h.startsWith("/api/account/") ? Y({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : Y({ error: "Ruta API no encontrada." }, 404);
	let w = Er(_, u.SESSION_SECRET);
	try {
		if (h === "/api/auth/continue" && g === "POST") {
			let e = await $(n);
			if (!e) return Y({ error: "Solicitud inválida." }, 400);
			let t = wn(String(e.username ?? "")), r = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!Tn(t)) return Y({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (r !== "" && !tr(r)) return Y({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = En(t), a = `cont:${X(n)}:${i}`;
			if (!u3(a) || r !== "" && !m3(i)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let o = er(t), s = J(u), c = await gi(_, o), l = await s.getUsernameOwner(i);
			if (c) {
				if (!r) return Y({
					error: "Ese nombre ya está en uso. Si es tu cuenta toca \"Ya tengo clave\" o elige otro nombre.",
					existingUser: !0
				}, 409);
				if (!await Tr(r, c.customer_code)) return Y({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${t.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				g3(a), h3(i);
				let e = _r();
				await s.setActiveSession(c.id, e), await s.claimUsername(i, c.id, c.name);
				let n = await ti({
					cid: c.id,
					u: i,
					name: c.name,
					sid: e,
					exp: Date.now() + gr * 1e3
				}, w);
				return await s.upsertCommunityProfile({
					userId: c.id,
					username: c.name
				}).catch(() => void 0), Y({
					user: v3(c),
					created: !1
				}, 200, { setCookie: ai(n, v) });
			}
			if (l) return Y({ error: "Ese nombre de usuario ya está registrado. Elige otro nombre único." }, 409);
			let d = y3(e.initialHistory), f = await vi(_, {
				name: t,
				email: o,
				customer_code: r ? await wr(r) : Sr(),
				note: or(d),
				total_points: d.listened.length
			});
			if (!await s.claimUsername(i, f.id, f.name)) return Y({ error: "Ese nombre de usuario acaba de ser tomado. Elige otro nombre único." }, 409);
			g3(a), h3(i);
			let p = _r();
			await s.setActiveSession(f.id, p);
			let m = await ti({
				cid: f.id,
				u: i,
				name: f.name,
				sid: p,
				exp: Date.now() + gr * 1e3
			}, w);
			await s.upsertCommunityProfile({
				userId: f.id,
				username: f.name
			}).catch(() => void 0);
			let h = typeof e.referralCode == "string" ? e.referralCode.trim().slice(0, 40) : "";
			if (h) {
				let e = await x(X(n), w);
				await s.recordReferral({
					referrerCode: h,
					invitedUserId: f.id,
					invitedUsername: f.name,
					ipHash: e
				}).catch(() => void 0);
			}
			return Y({
				user: v3(f),
				created: !0
			}, 201, { setCookie: ai(m, v) });
		}
		if (h === "/api/auth/register" && g === "POST") {
			let e = await $(n);
			if (!e) return Y({ error: "Solicitud inválida." }, 400);
			let t = wn(String(e.username ?? "")), r = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!Tn(t)) return Y({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!tr(r)) return Y({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let i = En(t), a = `reg:${X(n)}:${i}`;
			if (!u3(a)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let o = er(t), s = J(u), c = await s.getUsernameOwner(i);
			if (await gi(_, o) || c) return Y({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave o elige otro." }, 409);
			let l = y3(e.initialHistory), d = await vi(_, {
				name: t,
				email: o,
				customer_code: r ? await wr(r) : Sr(),
				note: or(l),
				total_points: l.listened.length
			});
			if (!await s.claimUsername(i, d.id, d.name)) return Y({ error: "Ese nombre de usuario acaba de ser tomado. Elige otro nombre único." }, 409);
			g3(a), h3(i);
			let f = _r();
			await s.setActiveSession(d.id, f);
			let p = await ti({
				cid: d.id,
				u: i,
				name: d.name,
				sid: f,
				exp: Date.now() + gr * 1e3
			}, w);
			await s.upsertCommunityProfile({
				userId: d.id,
				username: d.name
			}).catch(() => void 0);
			let m = typeof e.referralCode == "string" ? e.referralCode.trim().slice(0, 40) : "";
			if (m) {
				let e = await x(X(n), w);
				await s.recordReferral({
					referrerCode: m,
					invitedUserId: d.id,
					invitedUsername: d.name,
					ipHash: e
				}).catch(() => void 0);
			}
			return Y({ user: v3(d) }, 201, { setCookie: ai(p, v) });
		}
		if (h === "/api/auth/login" && g === "POST") {
			let e = await $(n);
			if (!e) return Y({ error: "Solicitud inválida." }, 400);
			let t = wn(String(e.username ?? "")), r = typeof e.pin == "string" ? e.pin.trim() : "";
			if (!Tn(t) || !tr(r)) return Y({ error: "Usuario o clave incorrectos." }, 401);
			let i = En(t), a = `login:${X(n)}:${i}`;
			if (!u3(a) || !m3(i)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let o = await gi(_, er(t)), s = o ? await Tr(r, o.customer_code) : !1;
			if (!o || !s) return Y({ error: "Usuario o clave incorrectos." }, 401);
			g3(a), h3(i);
			let c = J(u), l = _r();
			await c.setActiveSession(o.id, l), await c.claimUsername(i, o.id, o.name);
			let d = await ti({
				cid: o.id,
				u: i,
				name: o.name,
				sid: l,
				exp: Date.now() + gr * 1e3
			}, w);
			return await c.upsertCommunityProfile({
				userId: o.id,
				username: o.name
			}).catch(() => void 0), Y({ user: v3(o) }, 200, { setCookie: ai(d, v) });
		}
		if (h === "/api/auth/set-pin" && g === "POST") {
			let e = ii(n.headers.get("cookie")), t = e ? await ni(e, w) : null;
			if (!t) return Y({ error: "Sesión no válida o expirada." }, 401);
			if (t.sid) {
				let e = await J(u).getActiveSessionId(t.cid);
				if (e && e !== t.sid) return Y({
					error: "Tu cuenta se abrió en otro dispositivo. Por seguridad solo se permite 1 sesión activa a la vez.",
					sessionReplaced: !0
				}, 401, { setCookies: oi(v) });
			}
			if (!u3(`setpin:${t.cid}:${X(n)}`)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let r = await $(n), i = typeof r?.pin == "string" ? r.pin.trim() : "", a = typeof r?.currentPin == "string" ? r.currentPin.trim() : "";
			if (!tr(i)) return Y({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let o = await _i(_, t.cid);
			if (!o) return Y({ error: "No se encontró tu cuenta." }, 404);
			if (Cr(o.customer_code)) {
				if (!tr(a)) return Y({ error: "Debes confirmar tu clave actual de 4 dígitos para cambiarla." }, 403);
				if (!await Tr(a, o.customer_code)) return Y({ error: "La clave actual no es correcta." }, 403);
			}
			let s = await wr(i), c = await vi(_, {
				id: o.id,
				name: o.name,
				email: o.email || er(o.name),
				customer_code: s,
				note: o.note,
				total_points: o.total_points
			});
			g2.set(t.cid, {
				hasPin: !0,
				checkedAt: Date.now()
			});
			let l = crypto.randomUUID();
			await J(u).setActiveSession(t.cid, l);
			let d = await ti({
				cid: c.id,
				u: c.name,
				name: c.name,
				sid: l,
				exp: Date.now() + gr * 1e3
			}, w);
			return Y({
				ok: !0,
				user: v3(c)
			}, 200, { setCookie: ai(d, v) });
		}
		if (h === "/api/account/me" && g === "GET") {
			let e = ii(n.headers.get("cookie"));
			if (!e) return Y({
				authenticated: !1,
				user: null
			});
			let t = await ni(e, w);
			if (!t) return Y({
				authenticated: !1,
				user: null
			}, 200, { setCookies: oi(v) });
			if (t.sid) {
				let e = await J(u).getActiveSessionId(t.cid);
				if (e && e !== t.sid) return Y({
					authenticated: !1,
					user: null,
					sessionReplaced: !0,
					code: "SESSION_REPLACED",
					message: "Tu cuenta se abrió en otro dispositivo. Por seguridad solo se permite 1 sesión activa a la vez."
				}, 200, { setCookies: oi(v) });
			}
			let r = await _i(_, t.cid);
			return r ? (await J(u).upsertCommunityProfile({
				userId: r.id,
				username: r.name,
				markActive: !1
			}).catch(() => void 0), Y({
				authenticated: !0,
				user: v3(r)
			})) : Y({
				authenticated: !1,
				user: null
			}, 200, { setCookies: oi(v) });
		}
		if (h === "/api/account/sync" && g === "POST") {
			let e = ii(n.headers.get("cookie")), t = e ? await ni(e, w) : null;
			if (!t) return Y({ error: "Sesión no válida o expirada." }, 401);
			if (t.sid) {
				let e = await J(u).getActiveSessionId(t.cid);
				if (e && e !== t.sid) return Y({
					error: "Tu cuenta se abrió en otro dispositivo. Por seguridad solo se permite 1 sesión activa a la vez.",
					sessionReplaced: !0,
					code: "SESSION_REPLACED"
				}, 401, { setCookies: oi(v) });
			}
			let r = await $(n);
			if (!r) return Y({ error: "Solicitud inválida." }, 400);
			let i = await _i(_, t.cid);
			if (!i) return Y({ error: "La cuenta ya no existe." }, 401, { setCookies: oi(v) });
			let a = sr(i.note), o = Array.isArray(r.listened) ? cr(a.listened, nr(r.listened)) : a.listened, s = Array.isArray(r.downloaded) ? cr(a.downloaded, nr(r.downloaded)) : a.downloaded, c = Array.isArray(r.saved) ? nr(r.saved) : a.saved, l = +(r.incrementPoints === 1), d = typeof i.total_points == "number" && Number.isFinite(i.total_points) ? Math.max(0, Math.round(i.total_points)) : a.listened.length, f = Math.max(d + l, o.length), p = or({
				listened: o,
				saved: c,
				downloaded: s
			}), m = await vi(_, {
				id: i.id,
				name: i.name,
				email: i.email || er(i.name),
				customer_code: i.customer_code,
				note: p,
				total_points: f
			});
			return await J(u).upsertCommunityProfile({
				userId: m.id,
				username: m.name
			}).catch(() => void 0), Y({ user: v3(m) });
		}
		return Y({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof ui ? Y({ error: e.message }, e.status) : Y({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
var S3 = {
	settings: { ...rg },
	itemLinks: /* @__PURE__ */ new Map(),
	clicks: []
};
async function C3(e) {
	await e.prepare("CREATE TABLE IF NOT EXISTS affiliate_settings (\n         id TEXT PRIMARY KEY,\n         settings_json TEXT NOT NULL,\n         updated_at INTEGER NOT NULL\n       )").run(), await e.prepare("CREATE TABLE IF NOT EXISTS affiliate_item_links (\n         content_kind TEXT NOT NULL,\n         content_id TEXT NOT NULL,\n         store TEXT NOT NULL,\n         url TEXT NOT NULL,\n         updated_at INTEGER NOT NULL,\n         PRIMARY KEY (content_kind, content_id, store)\n       )").run(), await e.prepare("CREATE TABLE IF NOT EXISTS affiliate_clicks (\n         id TEXT PRIMARY KEY,\n         content_kind TEXT NOT NULL,\n         content_id TEXT NOT NULL,\n         store TEXT NOT NULL,\n         country TEXT,\n         created_at INTEGER NOT NULL\n       )").run();
}
async function w3(e) {
	if (!e.DB) return {
		settings: { ...S3.settings },
		itemLinks: Array.from(S3.itemLinks.values())
	};
	try {
		await C3(e.DB);
		let t = await e.DB.prepare("SELECT settings_json FROM affiliate_settings WHERE id = 'default' LIMIT 1").first(), n = t?.settings_json ? cg(JSON.parse(t.settings_json)) : { ...rg }, r = await e.DB.prepare("SELECT content_kind, content_id, store, url, updated_at\n         FROM affiliate_item_links\n         ORDER BY updated_at DESC\n         LIMIT 500").all(), i = [];
		for (let e of r.results ?? []) ag(e.store) && og(e.store, String(e.url || "")) && i.push({
			contentKind: e.content_kind === "reading" ? "reading" : "episode",
			contentId: String(e.content_id || ""),
			store: e.store,
			url: String(e.url || ""),
			updatedAt: Number(e.updated_at || 0)
		});
		return {
			settings: n,
			itemLinks: i
		};
	} catch {
		return {
			settings: { ...rg },
			itemLinks: []
		};
	}
}
async function T3(e, t) {
	e.DB ? (await C3(e.DB), await e.DB.prepare("INSERT INTO affiliate_settings (id, settings_json, updated_at)\n       VALUES ('default', ?, ?)\n       ON CONFLICT(id) DO UPDATE SET\n         settings_json = excluded.settings_json,\n         updated_at = excluded.updated_at").bind(JSON.stringify(t), Date.now()).run()) : S3.settings = { ...t };
}
async function E3(e, t) {
	e.DB ? (await C3(e.DB), await e.DB.prepare("INSERT INTO affiliate_item_links (content_kind, content_id, store, url, updated_at)\n       VALUES (?, ?, ?, ?, ?)\n       ON CONFLICT(content_kind, content_id, store) DO UPDATE SET\n         url = excluded.url,\n         updated_at = excluded.updated_at").bind(t.contentKind, t.contentId, t.store, t.url, t.updatedAt).run()) : S3.itemLinks.set(`${t.contentKind}:${t.contentId}:${t.store}`, t);
}
async function e6(e, t, n, r) {
	e.DB ? (await C3(e.DB), await e.DB.prepare("DELETE FROM affiliate_item_links WHERE content_kind = ? AND content_id = ? AND store = ?").bind(t, n, r).run()) : S3.itemLinks.delete(`${t}:${n}:${r}`);
}
async function t6(e, t) {
	let n = Date.now();
	if (!e.DB) S3.clicks.push({
		...t,
		createdAt: n
	});
	else try {
		await C3(e.DB), await e.DB.prepare("INSERT INTO affiliate_clicks (id, content_kind, content_id, store, country, created_at)\n         VALUES (?, ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), t.contentKind, t.contentId, t.store, t.country, n).run();
	} catch {}
}
async function n6(e) {
	if (!e.DB) {
		let e = /* @__PURE__ */ new Map();
		for (let t of S3.clicks) {
			let n = `${t.contentKind}:${t.contentId}:${t.store}`, r = e.get(n);
			r ? r.clicks += 1 : e.set(n, {
				contentKind: t.contentKind,
				contentId: t.contentId,
				store: t.store,
				clicks: 1
			});
		}
		return Array.from(e.values()).sort((e, t) => t.clicks - e.clicks).slice(0, 40);
	}
	try {
		return await C3(e.DB), ((await e.DB.prepare("SELECT content_kind, content_id, store, COUNT(*) AS clicks\n         FROM affiliate_clicks\n         GROUP BY content_kind, content_id, store\n         ORDER BY clicks DESC\n         LIMIT 40").all()).results ?? []).map((e) => ({
			contentKind: String(e.content_kind || "episode"),
			contentId: String(e.content_id || ""),
			store: String(e.store || ""),
			clicks: Number(e.clicks || 0)
		}));
	} catch {
		return [];
	}
}
// server/worker.ts
var r6 = { async fetch(e, t, n) {
	let r = new URL(e.url);
	if (r.pathname.startsWith("/api/")) return x3(e, t, n);
	let i = e.method === "GET" || e.method === "HEAD";
	if (i && r.pathname === "/sitemap.xml") {
		let t;
		try {
			let e = await b3(!1), n = C_(e.episodes);
			t = e1(e.episodes, n, r.origin);
		} catch {
			t = e1([], [], r.origin);
		}
		return new Response(e.method === "HEAD" ? null : t, {
			status: 200,
			headers: {
				"Content-Type": "application/xml; charset=utf-8",
				"Cache-Control": "public, max-age=1800, s-maxage=3600"
			}
		});
	}
	let a = r.searchParams.get("ep")?.trim(), o = r.searchParams.get("saga")?.trim(), s = r.searchParams.get("reading")?.trim();
	if (i && (a || o || s) && (r.pathname === "/" || r.pathname === "/index.html")) {
		let n = e.method === "HEAD" ? new Request(e.url, {
			method: "GET",
			headers: e.headers
		}) : e, i = await t.ASSETS.fetch(n), c = (i.headers.get("content-type") || "").toLowerCase();
		if (i.status === 200 && c.includes("text/html")) try {
			if (s) {
				let n = await J(t).getCommunityReadingFull(s, null);
				if (n) {
					let t = h1(await i.text(), n, r.origin), a = new Headers(i.headers);
					return a.set("Content-Type", "text/html; charset=utf-8"), a.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e.method === "HEAD" ? null : t, {
						status: 200,
						headers: a
					});
				}
			} else {
				let t = await b3(!1);
				if (a) {
					let n = t.episodes.find((e) => e.id === a);
					if (n) {
						let t = await i.text(), a = l1(r.searchParams.get("t")), o = r.searchParams.get("room"), s = p1(t, n, r.origin, a, o), c = new Headers(i.headers);
						return c.set("Content-Type", "text/html; charset=utf-8"), c.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e.method === "HEAD" ? null : s, {
							status: 200,
							headers: c
						});
					}
				} else if (o) {
					let n = C_(t.episodes).find((e) => e.id === o);
					if (n) {
						let t = m1(await i.text(), n, r.origin), a = new Headers(i.headers);
						return a.set("Content-Type", "text/html; charset=utf-8"), a.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e.method === "HEAD" ? null : t, {
							status: 200,
							headers: a
						});
					}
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
export { r6 as default };
