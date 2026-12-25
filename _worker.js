// src/utils/chapters.ts
var e = /^\s*(?:[\[(])?(\d{1,2}:\d{2}(?::\d{2})?)(?:[\])])?\s*(?:[-–—|:]\s*)?(.+?)\s*$/;
function t(e) {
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
function n(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").replace(/^[-–—:|•*]+\s*/, "").trim().slice(0, 90) : "";
}
function r(e, r) {
	let i = Array.isArray(e) ? e : e && typeof e == "object" && Array.isArray(e.chapters) ? e.chapters : [];
	if (i.length === 0) return [];
	let a = Number.isFinite(r) && r > 60 ? Math.floor(r) - 15 : 1e400, o = [];
	for (let e of i) {
		if (!e || typeof e != "object") continue;
		let r = e, i = n(r.title);
		if (i.length < 3) continue;
		let s = null;
		typeof r.timestamp == "string" && r.timestamp.trim() && (s = t(r.timestamp)), s === null && (typeof r.startSeconds == "number" || typeof r.startSeconds == "string") && (s = t(r.startSeconds)), s === null && (typeof r.start == "number" || typeof r.start == "string") && (s = t(r.start)), s === null || s < 0 || s >= a || o.push({
			startSeconds: s,
			title: i
		});
	}
	if (o.length < 2) return [];
	o.sort((e, t) => e.startSeconds - t.startSeconds);
	let s = [];
	for (let e of o) {
		if (s.length === 0) {
			s.push(e);
			continue;
		}
		let t = s[s.length - 1];
		e.startSeconds - t.startSeconds < 25 || s.push(e);
	}
	if (s.length === 0) return [];
	s[0].startSeconds <= 45 ? s[0] = {
		...s[0],
		startSeconds: 0
	} : s.unshift({
		startSeconds: 0,
		title: "Introducción"
	});
	let c = s.slice(0, 12);
	return c.length >= 2 ? c : [];
}
function i(i, a) {
	let o = [], s = [], c = i.map((e) => e.split(/\r?\n/));
	c.forEach((r, i) => {
		r.forEach((r, a) => {
			let c = r.match(e);
			if (c) {
				let e = t(c[1]), r = n(c[2]);
				if (e !== null && r.length >= 3) {
					o.push({
						startSeconds: e,
						title: r
					}), s.push({
						paraIdx: i,
						lineIdx: a,
						isChapter: !0
					});
					return;
				}
			}
			s.push({
				paraIdx: i,
				lineIdx: a,
				isChapter: !1
			});
		});
	});
	let l = r(o, a);
	if (l.length < 2) return {
		chapters: [],
		cleanedParagraphs: i
	};
	let u = new Set(s.filter((e) => e.isChapter).map((e) => `${e.paraIdx}:${e.lineIdx}`)), d = [];
	return c.forEach((e, t) => {
		let n = e.filter((e, n) => !u.has(`${t}:${n}`)).join("\n").replace(/\s{2,}/g, " ").trim();
		n && d.push(n);
	}), {
		chapters: l,
		cleanedParagraphs: d
	};
}
function a(e, t, n = Date.now()) {
	return Array.isArray(e.chapters) && e.chapters.length >= 2 || Array.isArray(t) && t.length >= 2 || !Number.isFinite(e.pubTimestamp) || e.pubTimestamp <= 0 ? !0 : n - e.pubTimestamp >= 36e5;
}
// src/utils/rssParser.ts
var o = "https://anchor.fm/s/10511e0a8/podcast/rss", s = {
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
function c(e) {
	return e.replace(/&#x([0-9a-fA-F]+);/g, (e, t) => {
		let n = Number.parseInt(t, 16);
		return Number.isFinite(n) ? String.fromCodePoint(n) : "";
	}).replace(/&#(\d+);/g, (e, t) => {
		let n = Number.parseInt(t, 10);
		return Number.isFinite(n) ? String.fromCodePoint(n) : "";
	}).replace(/&([a-zA-Z]+);/g, (e, t) => {
		let n = t.toLowerCase();
		return n in s ? s[n] : e;
	});
}
function l(e) {
	if (!e) return "";
	let t = c(e.trim());
	try {
		let e = new URL(t);
		return e.protocol === "https:" || e.protocol === "http:" ? e.toString() : "";
	} catch {
		return "";
	}
}
function u(e) {
	return e ? c(c(e).replace(/<\s*(script|style)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "").replace(/<\s*br\s*\/?>/gi, "\n").replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi, "\n\n").replace(/<[^>]*>/g, "")).replace(/\r\n/g, "\n").split(/\n{2,}/).map((e) => e.replace(/\s+/g, " ").trim()).filter((e) => e.length > 0) : [];
}
function d(e) {
	if (!e) return 0;
	let t = e.trim();
	if (/^\d+$/.test(t)) return Number.parseInt(t, 10);
	let n = t.split(":").map((e) => Number.parseInt(e, 10));
	return n.some((e) => Number.isNaN(e) || e < 0) ? 0 : n.length === 3 ? n[0] * 3600 + n[1] * 60 + n[2] : n.length === 2 ? n[0] * 60 + n[1] : 0;
}
function f(e) {
	return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function p(e) {
	switch (f(e)) {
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
function m(e) {
	let t = e.trim();
	if (!t) return {
		category: null,
		cleanTitle: ""
	};
	let n = t.match(/^\s*\[([^\]]{3,20})\]\s*(?:[-–—:|]\s*)?(.+)$/u);
	if (n) {
		let e = p(n[1]), t = n[2].trim();
		if (e && t) return {
			category: e,
			cleanTitle: t
		};
	}
	let r = t.match(/^\s*([\p{L}]{3,20})\s*[-–—|:]\s*(.+)$/u);
	if (r) {
		let e = p(r[1]), t = r[2].trim();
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
function h(e) {
	let t = null, n = [];
	for (let r of e) {
		let e = r;
		e = e.replace(/Categor[ií]a\s*:\s*([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/giu, (e, n) => {
			let r = p(n);
			return r ? (t ||= r, " ") : e;
		}), e = e.replace(/(^|\s)#([\p{L}]{3,20})(?=$|[\s.,;:!?()[\]])/gu, (e, n, r) => {
			let i = p(r);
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
function g(e) {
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
function _(e, t) {
	let n = m(e).category;
	if (n) return n;
	let r = h([t]).category;
	if (r) return r;
	let i = (e) => ` ${f(e)} `, a = i(e), o = i(`${e} ${t}`), s = [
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
	], p = [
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
	], g = [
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
	], _ = [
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
	return s.some((e) => a.includes(e)) ? "Películas" : c.some((e) => a.includes(e)) ? "Series" : g.some((e) => a.includes(e)) ? "Espiritualidad" : _.some((e) => a.includes(e)) ? "Estudio" : l.some((e) => a.includes(e)) ? "Libros" : u.some((e) => a.includes(e)) ? "Biografías" : d.some((e) => a.includes(e)) ? "Documentales" : p.some((e) => a.includes(e)) ? "Historia" : s.some((e) => o.includes(e)) ? "Películas" : c.some((e) => o.includes(e)) ? "Series" : g.some((e) => o.includes(e)) ? "Espiritualidad" : _.some((e) => o.includes(e)) ? "Estudio" : l.some((e) => o.includes(e)) ? "Libros" : u.some((e) => o.includes(e)) ? "Biografías" : d.some((e) => o.includes(e)) ? "Documentales" : p.some((e) => o.includes(e)) ? "Historia" : "Libros";
}
function v(e, t) {
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${n}>`, "i"), i = e.match(r);
	return i ? function(e) {
		let t = e.trim(), n = t.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
		return n ? n[1] : t;
	}(i[1]).trim() : "";
}
function y(e, t, n) {
	let r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = RegExp(`<${r}[^>]*\\b${i}=["']([^"']+)["'][^>]*\\/?>`, "i"), o = e.match(a);
	return o ? o[1].trim() : "";
}
function b(e, n = o) {
	let a = e.match(/<channel>([\s\S]*?)<\/channel>/i), s = a ? a[1] : e, f = s.search(/<item[\s>]/i), p = f >= 0 ? s.slice(0, f) : s, b = c(v(p, "title") || "EnResumido"), x = u(v(p, "description") || v(p, "itunes:summary")).join(" ").replace(/🎙️\s*/g, "").replace(/📌\s*/g, " · ").trim() || "Resúmenes en audio de libros, historia, ciencia, tecnología y cultura en minutos.", S = l(y(p, "itunes:image", "href")) || l(v(p, "url")), C = {
		title: b,
		description: x,
		author: c(v(p, "itunes:author") || v(p, "author") || "EnResumido"),
		language: v(p, "language") || "es",
		link: l(v(p, "link")),
		imageUrl: S,
		feedUrl: n,
		lastUpdated: v(p, "lastBuildDate") || (/* @__PURE__ */ new Date()).toUTCString()
	}, w = [...s.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)], T = w.length, E = [];
	return w.forEach((e, n) => {
		let a = e[1], o = c(v(a, "title")), s = l(y(a, "enclosure", "url"));
		if (!o || !s) return;
		let f = y(a, "enclosure", "type") || "audio/mp4", p = Number.parseInt(y(a, "enclosure", "length") || "0", 10), b = u(v(a, "description") || v(a, "itunes:summary")), { category: x, cleanTitle: w } = m(o), { category: D, cleanParagraphs: O } = h(b), { sagaTitle: k, cleanedParagraphs: A } = g(O), j = d(v(a, "itunes:duration")), ee = [];
		for (let e of a.matchAll(/<psc:chapter\b([^>]*)\/?>(?:<\/psc:chapter>)?/gi)) {
			let n = e[1], r = n.match(/\bstart=["']([^"']+)["']/i)?.[1] ?? "", i = n.match(/\btitle=["']([^"']+)["']/i)?.[1] ?? "", a = t(r), o = c(i).trim();
			a !== null && o.length >= 3 && ee.push({
				startSeconds: a,
				title: o
			});
		}
		let M = r(ee, j), { chapters: te, cleanedParagraphs: N } = i(A, j), ne = M.length >= 2 ? M : te, re = N.join(" "), P = x ?? D ?? _(w, re), ie = c(v(a, "guid")) || `ep-${n + 1}`, ae = v(a, "pubDate"), oe = ae ? Date.parse(ae) : NaN, se = Number.isNaN(oe) ? 0 : oe, F = l(y(a, "itunes:image", "href")) || S, ce = l(v(a, "link")), le = c(v(a, "dc:creator") || C.author || "EnResumido");
		E.push({
			id: ie,
			editionNumber: T - n,
			title: w,
			summary: re,
			paragraphs: N.length > 0 ? N : [re || "Resumen en audio de EnResumido."],
			audioUrl: s,
			audioType: f,
			audioBytes: Number.isFinite(p) ? p : 0,
			imageUrl: F,
			episodeUrl: ce,
			pubDate: ae,
			pubTimestamp: se,
			durationSeconds: j,
			durationFormatted: function(e) {
				let t = Math.max(0, Math.floor(e)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
				return n > 0 ? `${n} h ${r} min` : r === 0 ? `${i} s` : `${r} min`;
			}(j),
			author: le,
			category: P,
			...k ? { sagaTitle: k } : {},
			...ne.length >= 2 ? { chapters: ne } : {}
		});
	}), {
		channel: C,
		episodes: E,
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
// src/utils/moderationFilter.ts
var x = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/|onlyfans\.com|discord\.gg\/)\S+/gi, S = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, C = /(?<!\d)(?:\+?\d[\s\-().]*){8,15}(?!\d)/g, w = {
	4: "a",
	"@": "a",
	3: "e",
	1: "i",
	"!": "i",
	0: "o",
	$: "s",
	5: "s",
	7: "t"
}, T = /* @__PURE__ */ new Set(/* @__PURE__ */ "hijueputa.hijueputas.hijodeputa.hijosdeputa.hp.hpta.hptas.malparido.malparida.malparidos.malparidas.gonorrea.gonorreas.pirobo.pirobos.carechimba.chimba.marica.maricas.maricon.maricones.maricona.puta.puto.putas.putos.putita.putito.pendejo.pendeja.pendejos.pendejas.cabron.cabrona.cabrones.cabronas.verga.vergas.vergazo.chinga.chingar.chingada.chingado.chingon.pinche.cono.joder.jodido.jodida.mierda.mierdas.estupido.estupida.estupidos.estupidas.idiota.idiotas.imbecil.imbeciles.zorra.zorras.perra.perras.bastardo.bastarda.bastardos.culero.culera.cagada.cagar.carajo.mamaguevo.mamahuevo.weon.huevon.guevon.boludo.pelotudo.conchudo.conchetumare.ctm.chupapija.pija.pajero.gilipollas.capullo.subnormal.retrasado.retrasada.tarado.tarada.soplapollas.polla.chocho.follar.tetas.pene.picha.careverga.mamon.mamona.culiao.culia.chupalo.comemierda.fuck.fucking.fucker.fuckers.fck.fuk.fking.motherfucker.motherfucking.mf.stfu.wtf.bitch.bitches.asshole.assholes.shit.shitty.bullshit.dick.dickhead.pussy.cunt.slut.whore.bastard.nigger.nigga.faggot.fag.retard.retarded.cock.cocksucker.dumbass.jackass.prick.wanker.twat.kys.porra.caralho.buceta.putaria.fdp.merda.viado.arrombado.arrombada.corno.otario.otaria.babaca.cuzao.desgracado.desgracada.piranha.vagabunda.vagabundo.cacete.foder.foda.pau.boquete.putain.merde.connard.connasse.salope.encule.enculer.bordel.batard.nique.niquer.fdp.bite.couille.couilles.chier.conne.petasse.pd.cazzo.merda.stronzo.stronza.vaffanculo.puttana.troia.bastardo.coglione.coglioni.figa.minchia.fanculo.cretino.testadicazzo.cornuto.frocio.scheisse.scheiss.arschloch.hurensohn.ficken.fick.fotze.schlampe.wichser.idiot.missgeburt.bastard.schwuchtel.hure".split(".")), E = /* @__PURE__ */ "hijueputa.hijodeputa.tomarnocu.malparido.malparida.gonorrea.carechimba.motherfucker.asshole.vaffanculo.hurensohn.arschloch.conchetumare.comemierda.hpta.fuck.puta.puto.mierda.bitch.cunt.nigger.faggot.caralho.putain.stronzo.scheisse".split(".");
function D(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function O(e) {
	let t = D(e).toLowerCase(), n = "";
	for (let e of t) w[e] ? n += w[e] : /[a-z]/.test(e) && (n += e);
	return n.replace(/([a-z])\1{2,}/g, "$1$1").replace(/([a-z])\1+/g, "$1");
}
function k(e) {
	let t = D(e).toLowerCase(), n = "";
	for (let e of t) w[e] ? n += w[e] : /[a-z]/.test(e) && (n += e);
	return n.replace(/([a-z])\1{2,}/g, "$1$1");
}
function A(e, t = 280) {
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
	if (x.test(n)) return x.lastIndex = 0, {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "spam"
	};
	if (x.lastIndex = 0, S.test(n) || C.test(n)) return S.lastIndex = 0, C.lastIndex = 0, {
		ok: !1,
		cleaned: "",
		censored: !1,
		blockedReason: "pii"
	};
	S.lastIndex = 0, C.lastIndex = 0;
	let r = !1, i = n.split(/(\s+)/).map((e) => {
		if (/^\s+$/.test(e)) return e;
		let t = e.replace(/^[^A-Za-zÀ-ÿ0-9@$!]+|[^A-Za-zÀ-ÿ0-9@$!]+$/g, "");
		if (!t) return e;
		let n = k(t), i = O(t);
		return n && T.has(n) || i && T.has(i) ? (r = !0, "***") : e;
	});
	if (r) return {
		ok: !1,
		cleaned: "",
		censored: !0,
		blockedReason: "profanity"
	};
	let a = i.join("").slice(0, t).trim(), o = function(e) {
		return D(e).toLowerCase().split("").map((e) => w[e] ?? e).join("").replace(/[^a-z]/g, "");
	}(a);
	if (o.length >= 4 && E.some((e) => o.includes(e))) {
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
function j(e) {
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
function ee(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\s+/g, " ").trim();
	return t.length < 2 ? null : t.slice(0, 180);
}
var M = /(?:https?:\/\/|www\.|wa\.me\/|t\.me\/|bit\.ly\/|tinyurl\.com\/)\S+/gi, te = /\b(hijueputa|hpta|malparid[oa]s?|gonorrea|pirobo|carechimba|marica|maric[oó]n|put[oa]s?|pendej[oa]s?|cabr[oó]n(?:es)?|verga|chinga(?:r|da|do)?|coño|joder|mierda|est[uú]pid[oa]s?|idiota|imb[eé]cil|zorra|fuck(?:ing|er)?|bitch|asshole|motherfucker|shit)\b/gi;
function N(e) {
	let t = ee(e);
	if (!t) return null;
	let n = t.replace(M, "[enlace bloqueado]").trim();
	if (n === "[enlace bloqueado]" || n.length < 2) return null;
	let r = A(n, 180);
	return r.ok ? r.cleaned.replace(te, "***").slice(0, 180) : n.replace(te, "***").slice(0, 180);
}
var ne = [
	"🔥",
	"🤯",
	"🧠",
	"❤️",
	"😂",
	"👏"
], re = /^[A-Z2-9]{6,12}$/;
new Set(ne);
function P(e) {
	if (!e) return null;
	let t = e.trim().toUpperCase();
	return re.test(t) ? t : null;
}
// src/utils/safety.ts
var ie = "v1.0-2026", ae = 2592e6, oe = 5184e6, se = 24e4, F = [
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
], ce = new Set(F.map((e) => e.id));
function le(e, t, n, r = /* @__PURE__ */ new Date()) {
	if (!Number.isInteger(e) || !Number.isInteger(t) || !Number.isInteger(n)) return null;
	let i = r.getUTCFullYear();
	if (e < 1900 || e > i || t < 1 || t > 12 || n < 1 || n > 31) return null;
	let a = new Date(Date.UTC(e, t - 1, n));
	if (a.getUTCFullYear() !== e || a.getUTCMonth() !== t - 1 || a.getUTCDate() !== n || a.getTime() > r.getTime()) return null;
	let o = i - e, s = r.getUTCMonth() + 1, c = r.getUTCDate();
	return (s < t || s === t && c < n) && --o, o >= 0 && o <= 130 ? o : null;
}
function ue(e) {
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
		voiceBannedUntil: e.nowMs + ae,
		durationLabel: "30 días"
	} : n === 2 ? {
		triggered: !0,
		strikeCount: 2,
		permanent: !1,
		voiceBannedUntil: e.nowMs + oe,
		durationLabel: "60 días"
	} : {
		triggered: !0,
		strikeCount: n,
		permanent: !0,
		voiceBannedUntil: null,
		durationLabel: "permanente"
	};
}
function de(e, t = Date.now()) {
	return e ? !!(e.permanent || typeof e.voiceBannedUntil == "number" && e.voiceBannedUntil > t) : !1;
}
function et(e, t = Date.now()) {
	if (!e) return "";
	if (e.permanent) return "permanente";
	if (typeof e.voiceBannedUntil != "number" || e.voiceBannedUntil <= t) return "";
	let n = e.voiceBannedUntil - t, r = Math.ceil(n / 864e5);
	return r <= 1 ? "menos de 1 día" : `${r} días`;
}
// src/utils/loyalty.ts
var tt = 255, nt = /^[\p{L}\p{N}._\- ]{3,24}$/u, rt = /^\d{4}$/, it = [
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
function at(e) {
	let t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0, n = it[0];
	for (let e of it) t >= e.min && (n = e);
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
function ot(e) {
	return typeof e == "string" ? e.trim().replace(/\s+/g, " ") : "";
}
function st(e) {
	let t = ot(e);
	return nt.test(t);
}
function ct(e) {
	let t = ot(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".").replace(/[^a-z0-9._-]/g, "").replace(/\.{2,}/g, ".").replace(/^[._-]+|[._-]+$/g, "");
	if (t.length >= 2) return t.slice(0, 48);
	let n = 0x811c9dc5, r = ot(e).toLowerCase();
	for (let e = 0; e < r.length; e += 1) n ^= r.charCodeAt(e), n = Math.imul(n, 16777619);
	return `u${(n >>> 0).toString(36)}`;
}
function lt(e) {
	return `u.${ct(e)}@enresumido.app`;
}
function ut(e) {
	return typeof e == "string" && rt.test(e);
}
function dt(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) typeof n == "number" && Number.isInteger(n) && n > 0 && n < 1e6 && t.add(n);
	return [...t].sort((e, t) => e - t);
}
function en(e) {
	if (e.length === 0) return "";
	let t = [], n = e[0], r = e[0];
	for (let i = 1; i < e.length; i += 1) {
		let a = e[i];
		a === r + 1 ? r = a : (t.push(n === r ? `${n}` : `${n}-${r}`), r = n = a);
	}
	return t.push(n === r ? `${n}` : `${n}-${r}`), t.join(",");
}
function tn(e) {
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
function nn(e, t, n) {
	return `v1|L:${en(e)}|S:${en(t)}|D:${en(n)}`;
}
function rn(e) {
	let t = dt(e.listened), n = dt(e.saved), r = dt(e.downloaded), i = nn(t, n, r);
	for (; i.length > tt;) {
		if (t.length >= n.length && t.length >= r.length && t.length > 0) t.shift();
		else if (r.length >= n.length && r.length > 0) r.shift();
		else if (n.length > 0) n.shift();
		else break;
		i = nn(t, n, r);
	}
	return i.slice(0, tt);
}
function an(e) {
	let t = {
		listened: [],
		saved: [],
		downloaded: []
	};
	if (typeof e != "string" || !e.startsWith("v1|")) return t;
	let n = [], r = [], i = [];
	for (let t of e.split("|").slice(1)) t.startsWith("L:") ? n = tn(t.slice(2)) : t.startsWith("S:") ? r = tn(t.slice(2)) : t.startsWith("D:") && (i = tn(t.slice(2)));
	return {
		listened: n,
		saved: r,
		downloaded: i
	};
}
function on(e, t) {
	return dt([...e, ...t]);
}
// server/authCrypto.ts
var sn = new TextEncoder(), cn = new TextDecoder(), ln = 1e5, un = 4, dn = 18, er = "enresumido_session", tr = `__Host-${er}`, nr = 2592e3;
function rr(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function ir(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4, r = atob(t + "=".repeat(n)), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e += 1) i[e] = r.charCodeAt(e);
	return i;
}
function ar(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r += 1) n |= e[r] ^ t[r];
	return n === 0;
}
async function or(e, t) {
	let n = await crypto.subtle.importKey("raw", sn.encode(e), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
		iterations: ln,
		hash: "SHA-256"
	}, n, 144);
	return new Uint8Array(r);
}
async function sr(e) {
	let t = new Uint8Array(un);
	crypto.getRandomValues(t);
	let n = await or(e, t);
	return `v1:${rr(t)}:${rr(n)}`;
}
async function cr(e, t) {
	if (typeof t != "string" || !/^\d{4}$/.test(e)) return !1;
	let n = t.trim().split(":");
	if (n.length !== 3 || n[0] !== "v1") return !1;
	try {
		let t = ir(n[1]), r = ir(n[2]);
		return t.length !== un || r.length !== dn ? !1 : ar(await or(e, t), r);
	} catch {
		return !1;
	}
}
function lr(e, t) {
	let n = t?.trim();
	return n && n.length >= 16 ? n : `enresumido:session:v1:${e.trim()}`;
}
async function ur(e) {
	return crypto.subtle.importKey("raw", sn.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function dr(e, t) {
	let n = rr(sn.encode(JSON.stringify(e))), r = await ur(t), i = await crypto.subtle.sign("HMAC", r, sn.encode(n));
	return `${n}.${rr(new Uint8Array(i))}`;
}
async function ei(e, t) {
	if (typeof e != "string" || !e.includes(".")) return null;
	let n = e.split(".");
	if (n.length !== 2) return null;
	try {
		let [e, r] = n, i = await ur(t);
		if (!ar(ir(r), new Uint8Array(await crypto.subtle.sign("HMAC", i, sn.encode(e))))) return null;
		let a = JSON.parse(cn.decode(ir(e)));
		return typeof a.cid != "string" || !a.cid || typeof a.u != "string" || !a.u || typeof a.name != "string" || !a.name || typeof a.exp != "number" || a.exp <= Date.now() ? null : a;
	} catch {
		return null;
	}
}
function ti(e, t) {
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
function ni(e, t) {
	return e ? t ? ti(e, t) : ti(e, "__Host-enresumido_session") ?? ti(e, "enresumido_session") : null;
}
function ri(e, t) {
	let n = [
		`${t ? tr : er}=${encodeURIComponent(e)}`,
		"HttpOnly",
		"SameSite=Lax",
		"Path=/",
		`Max-Age=${nr}`
	];
	return t && n.push("Secure"), n.join("; ");
}
function ii(e) {
	let t = [`${er}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`];
	return e && t.push(`${tr}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure`), t;
}
// server/loyverse.ts
var ai = "https://api.loyverse.com/v1.0", oi = 1e4, si = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, I = class extends Error {
	constructor(e, t) {
		super(t), this.name = "LoyverseApiError", this.status = e;
	}
};
function ci(e) {
	let t = e?.trim();
	if (!t) throw new I(503, "El servicio de cuentas no está disponible en este momento.");
	return t;
}
function li(e, t) {
	if (typeof e != "string") return;
	let n = e.trim();
	if (n) return n.slice(0, t);
}
function ui(e) {
	let t = typeof e?.name == "string" ? e.name.trim().slice(0, 120) : "", n = typeof e?.email == "string" ? e.email.trim().toLowerCase() : "";
	if (t.length < 2) throw new I(400, "El nombre debe tener al menos 2 caracteres.");
	if (!n || n.length > 254 || !si.test(n)) throw new I(400, "El correo electrónico no tiene un formato válido.");
	let r = {
		name: t,
		email: n
	}, i = li(e.id, 128), a = li(e.phone_number, 32), o = li(e.note, 255), s = li(e.customer_code, 40);
	return i && (r.id = i), a && (r.phone_number = a), o && (r.note = o), s && (r.customer_code = s), typeof e.total_points == "number" && Number.isFinite(e.total_points) && (r.total_points = Math.max(0, Math.round(e.total_points))), r;
}
function di(e) {
	return e === 401 || e === 403 ? new I(502, "Error de autorización con el servicio de cuentas.") : e === 429 ? new I(429, "Demasiadas solicitudes. Intenta nuevamente en un momento.") : e >= 400 && e < 500 ? new I(400, "Los datos enviados no son válidos.") : new I(502, "No se pudo completar la operación. Intenta de nuevo.");
}
async function ea(e, t, n) {
	try {
		return await e(t, {
			...n,
			signal: AbortSignal.timeout(oi)
		});
	} catch (e) {
		throw e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") ? new I(504, "Tiempo de espera agotado al conectar con el servidor.") : new I(502, "No se pudo conectar con el servicio de cuentas.");
	}
}
async function ta(e, t, n = fetch) {
	let r = ci(e), i = typeof t == "string" ? t.trim().toLowerCase() : "";
	if (!i || i.length > 254 || !si.test(i)) throw new I(400, "El correo electrónico no tiene un formato válido.");
	let a = await ea(n, `${ai}/customers?email=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw di(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => typeof e.email == "string" && e.email.trim().toLowerCase() === i) ?? o.customers[0];
}
async function na(e, t, n = fetch) {
	let r = ci(e), i = typeof t == "string" ? t.trim() : "";
	if (!i) throw new I(400, "Identificador de cliente inválido.");
	let a = await ea(n, `${ai}/customers?customer_ids=${encodeURIComponent(i)}`, {
		method: "GET",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${r}`
		}
	});
	if (!a.ok) throw di(a.status);
	let o = await a.json();
	return !Array.isArray(o?.customers) || o.customers.length === 0 ? null : o.customers.find((e) => e.id === i) ?? o.customers[0];
}
async function ra(e, t, n = fetch) {
	let r = ci(e), i = ui(t), a = await ea(n, `${ai}/customers`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			Authorization: `Bearer ${r}`
		},
		body: JSON.stringify(i)
	});
	if (!a.ok) throw di(a.status);
	let o = await a.json();
	if (!o || typeof o.id != "string" || !o.id) throw new I(502, "El servidor devolvió una respuesta incompleta.");
	return o;
}
var ia = new Map([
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
function L(e) {
	return typeof e == "string" && ia.has(e.trim());
}
var aa = new Set([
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
function oa(e) {
	return typeof e == "string" && aa.has(e.trim());
}
var sa = new Set([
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
function ca(e) {
	return typeof e == "string" && sa.has(e);
}
var la = /* @__PURE__ */ new Set(["miguel", "enresumido"]);
function R(e) {
	return e ? la.has(e.trim().toLowerCase()) : !1;
}
var ua = [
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
function da(e) {
	let t = new Date(e), n = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())), r = n.getUTCDay() || 7;
	n.setUTCDate(n.getUTCDate() + 4 - r);
	let i = new Date(Date.UTC(n.getUTCFullYear(), 0, 1)), a = Math.ceil(((n.getTime() - i.getTime()) / 864e5 + 1) / 7);
	return {
		year: n.getUTCFullYear(),
		week: a
	};
}
function eo(e = Date.now()) {
	let { year: t, week: n } = da(e), r = String(n).padStart(2, "0"), i = ua[(t * 53 + n) % ua.length] ?? ua[0];
	return {
		topicId: `week-${t}-${r}`,
		question: i.question,
		subtitle: i.subtitle
	};
}
// src/utils/pixelAvatar.ts
function to(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function z(e) {
	return typeof e == "string" && /^[A-Za-z0-9_-]{3,48}$/.test(e.trim());
}
function B(e) {
	return `px_${to((e || "oyente").trim()).toString(36).padStart(7, "0")}`;
}
// server/socialStore.ts
function no(e, t, n) {
	let r = t ? Math.max(0, Math.floor(t.strikeCount || 0)) : 0, i = !!t?.permanent, a = t?.voiceBannedUntil ?? null, o = t?.reason ?? "", s = de({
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
var ro = /* @__PURE__ */ new Set([
	"Películas",
	"Series",
	"Documentales",
	"Historia",
	"Biografías",
	"Espiritualidad",
	"Estudio",
	"Libros"
]);
function io(e) {
	return e.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}
var ao = 3, oo = 4.2, so = 80, co = 8192, lo = 36e4, uo = 18e5, es = 216e5, ts = 2592e5;
function ns(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 8 || t.length > 80 ? null : /^[A-Za-z0-9_-]+$/.test(t) ? t : null;
}
function rs(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return z(t) ? t : null;
}
function is(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length > 90 ? null : t;
}
function as(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 240 ? null : t;
}
function os(e) {
	let t = new Date(e);
	return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(t.getUTCDate()).padStart(2, "0")}`;
}
function ss(e, t, n) {
	let r = os(n), i = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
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
function cs(e, t) {
	let n = Math.max(0, Math.floor(t));
	return n === 0 ? {
		avg: 0,
		count: 0,
		weighted: 0
	} : {
		avg: Math.round(e / n * 10) / 10,
		count: n,
		weighted: Math.round((e + ao * oo) / (n + ao) * 100) / 100
	};
}
function V(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length < 1 || t.length > 120 ? null : t;
}
function ls(e) {
	return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 140) : "";
}
function us(e) {
	let t = typeof e == "string" ? e : e && typeof e == "object" ? JSON.stringify(e) : null;
	if (!t || t.length > co) return null;
	try {
		let e = JSON.parse(t);
		return !e || typeof e != "object" || !Array.isArray(e.events) ? null : JSON.stringify(e);
	} catch {
		return null;
	}
}
function ds(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
	return t.length < 2 || t.length > 280 ? null : t;
}
function ec(e) {
	if (typeof e != "string") return null;
	let t = e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim();
	return t.length < 2 || t.length > 180 ? null : t;
}
function tc(e) {
	if (typeof e != "number" || !Number.isFinite(e)) return null;
	let t = Math.floor(e);
	return t < 0 || t > 86400 ? null : t;
}
function nc(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) typeof n == "string" && ro.has(n) && !t.includes(n) && t.push(n);
	return t;
}
function rc(e) {
	if (!e) return [];
	try {
		return nc(JSON.parse(e));
	} catch {
		return [];
	}
}
function ic(e, t) {
	let n = io(e).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim(), r = io(t).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
	if (r.length < 4 || n.length < 4) return !1;
	if (n.includes(r) || r.length >= 6 && r.includes(n)) return !0;
	let i = r.split(" ").filter((e) => e.length >= 4);
	if (i.length === 0) return !1;
	let a = new Set(n.split(" ")), o = 0;
	for (let e of i) a.has(e) && (o += 1);
	return i.length >= 2 && o === i.length;
}
function ac(e) {
	let t = typeof e.title == "string" ? e.title.trim().replace(/\s+/g, " ") : "";
	if (t.length < 3 || t.length > 90) return { error: "El título debe tener entre 3 y 90 caracteres." };
	let n = typeof e.category == "string" ? e.category.trim() : "";
	if (!ro.has(n)) return { error: "Selecciona una categoría válida." };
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
function oc(e) {
	async function t(t) {
		if (t.username) try {
			await e.prepare("INSERT INTO social_activity (id, event_type, episode_id, episode_title, user_id, username, rating, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(H(), t.eventType, t.episodeId, t.episodeTitle || "un episodio", t.userId, t.username, t.rating ?? null, Date.now()).run(), await e.prepare(`DELETE FROM social_activity WHERE id NOT IN (SELECT id FROM social_activity ORDER BY created_at DESC LIMIT ${so})`).run();
		} catch {}
	}
	async function n(t, n) {
		let [r, i] = await Promise.all([e.prepare("SELECT is_adult, terms_version, accepted_at FROM user_safety_consents WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null), e.prepare("SELECT strike_count, voice_banned_until, permanent, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t).first().catch(() => null)]);
		return no(r ? {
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
	return {
		async getSocialSummary(t) {
			let r = Date.now() - lo, [i, a, o, s, c, l, u, d, f, p, m, h, g] = await Promise.all([
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_likes GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_comments GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_recommendations GROUP BY episode_id").all(),
				e.prepare("SELECT episode_id, SUM(rating) AS total, COUNT(*) AS cnt FROM episode_ratings GROUP BY episode_id").all(),
				t ? e.prepare("SELECT episode_id FROM episode_likes WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id FROM episode_recommendations WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT episode_id, rating FROM episode_ratings WHERE user_id = ?").bind(t).all() : Promise.resolve({ results: [] }),
				e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(r).all().catch(() => ({ results: [] })),
				e.prepare("SELECT user_id, avatar_seed FROM community_profiles LIMIT 500").all().catch(() => ({ results: [] })),
				e.prepare("SELECT episode_id, reaction, COUNT(*) AS cnt FROM episode_reactions GROUP BY episode_id, reaction").all().catch(() => ({ results: [] })),
				t ? e.prepare("SELECT episode_id, reaction FROM episode_reactions WHERE user_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT following_id FROM user_follows WHERE follower_id = ?").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
				t ? e.prepare("SELECT favorite_user_id FROM user_favorites WHERE user_id = ? ORDER BY created_at DESC").bind(t).all().catch(() => ({ results: [] })) : Promise.resolve({ results: [] })
			]), _ = {};
			for (let e of i.results ?? []) e.episode_id && Number(e.cnt) > 0 && (_[e.episode_id] = Number(e.cnt));
			let v = {};
			for (let e of a.results ?? []) e.episode_id && Number(e.cnt) > 0 && (v[e.episode_id] = Number(e.cnt));
			let y = {};
			for (let e of o.results ?? []) e.episode_id && Number(e.cnt) > 0 && (y[e.episode_id] = Number(e.cnt));
			let b = {};
			for (let e of s.results ?? []) {
				let t = Number(e.cnt ?? 0);
				e.episode_id && t > 0 && (b[e.episode_id] = cs(Number(e.total ?? 0), t));
			}
			let x = [];
			for (let e of c.results ?? []) e.episode_id && x.push(e.episode_id);
			let S = [];
			for (let e of l.results ?? []) e.episode_id && S.push(e.episode_id);
			let C = {};
			for (let e of u.results ?? []) e.episode_id && Number(e.rating) >= 1 && Number(e.rating) <= 5 && (C[e.episode_id] = Number(e.rating));
			let w = {};
			for (let e of d.results ?? []) e.episode_id && Number(e.cnt) > 0 && (w[e.episode_id] = Number(e.cnt));
			let T = {};
			for (let e of f.results ?? []) e.user_id && e.avatar_seed && (T[e.user_id] = e.avatar_seed);
			let E = {};
			for (let e of p.results ?? []) if (e.episode_id && ca(e.reaction) && Number(e.cnt) > 0) {
				let t = E[e.episode_id] ?? {};
				t[e.reaction] = Number(e.cnt), E[e.episode_id] = t;
			}
			let D = {};
			for (let e of m.results ?? []) if (e.episode_id && ca(e.reaction)) {
				let t = D[e.episode_id] ?? [];
				t.includes(e.reaction) || t.push(e.reaction), D[e.episode_id] = t;
			}
			let O = [];
			for (let e of h.results ?? []) e.following_id && O.push(e.following_id);
			let k = [];
			for (let e of g.results ?? []) e.favorite_user_id && k.push(e.favorite_user_id);
			let A = [], j = [], ee = null;
			if (t) {
				let [r, i, a] = await Promise.all([
					e.prepare("SELECT blocked_id FROM user_blocks WHERE blocker_id = ?").bind(t).all().catch(() => ({ results: [] })),
					e.prepare("SELECT blocked_id AS other_id FROM user_blocks WHERE blocker_id = ? UNION SELECT blocker_id AS other_id FROM user_blocks WHERE blocked_id = ?").bind(t, t).all().catch(() => ({ results: [] })),
					n(t, Date.now()).catch(() => null)
				]);
				A = (r.results ?? []).map((e) => e.blocked_id).filter(Boolean), j = (i.results ?? []).map((e) => e.other_id).filter(Boolean), ee = a;
			}
			let M = await this.listRecentViralEpisodeIds(Date.now()).catch(() => []);
			return {
				likesByEpisode: _,
				commentsByEpisode: v,
				recommendationsByEpisode: y,
				ratingsByEpisode: b,
				likedEpisodeIds: x,
				recommendedEpisodeIds: S,
				myRatingsByEpisode: C,
				liveListenersByEpisode: w,
				avatarByUserId: T,
				registeredCount: (f.results ?? []).length,
				reactionsByEpisode: E,
				myReactionsByEpisode: D,
				followingIds: O,
				favoriteUserIds: k,
				blockedUserIds: A,
				hiddenUserIds: j,
				safety: ee,
				viralEpisodeIds: M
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
				stats: cs(Number(c?.total ?? a), Number(c?.cnt ?? 1))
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
			let u = H(), d = Date.now();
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
				category: ro.has(e.category) ? e.category : "Libros",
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
			let o = await e.prepare("SELECT title FROM topic_requests").all(), s = io(t);
			for (let e of o.results ?? []) if (io(e.title) === s) return { duplicate: !0 };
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
				categories: rc(n.categories_json),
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
				categories: rc(e.categories_json),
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
				categories: rc(e.categories_json),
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
				category: ro.has(e.category) ? e.category : "Libros"
			}));
		},
		async markTopicRequestFulfilled(t, n) {
			await e.prepare("UPDATE topic_requests SET fulfilled_episode_id = ? WHERE id = ?").bind(n, t).run();
		},
		async listTopicRequestVoterIds(t) {
			return ((await e.prepare("SELECT user_id FROM topic_votes WHERE request_id = ? LIMIT 100").bind(t).all()).results ?? []).map((e) => e.user_id).filter(Boolean);
		},
		async setLiveListener({ sessionKey: t, episodeId: n, active: r, nowMs: i }) {
			let a = i ?? Date.now(), o = a - lo;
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
			let n = (t ?? Date.now()) - lo;
			try {
				let t = await e.prepare("SELECT episode_id, COUNT(*) AS cnt FROM episode_live_listeners WHERE updated_at >= ? GROUP BY episode_id").bind(n).all(), r = {};
				for (let e of t.results ?? []) e.episode_id && Number(e.cnt) > 0 && (r[e.episode_id] = Number(e.cnt));
				return r;
			} catch {
				return {};
			}
		},
		async upsertCommunityProfile({ userId: t, username: n, avatarSeed: r, currentEpisodeId: i, currentEpisodeTitle: a, markActive: o = !0, nowMs: s }) {
			let c = s ?? Date.now(), l = r && z(r) ? r.trim() : B(t || n), u = n.trim().slice(0, 40) || "Oyente", d = i !== void 0, f = d ? i : null, p = d && a ? a.slice(0, 140) : null;
			try {
				if (d) {
					let n = 1, r = os(c);
					if (o && f) try {
						let i = await e.prepare("SELECT streak_days, last_listen_day FROM community_profiles WHERE user_id = ? LIMIT 1").bind(t).first(), a = ss(Number(i?.streak_days ?? 0), i?.last_listen_day ?? null, c);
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
			let r = n ?? Date.now(), i = Math.max(1, Math.min(200, Math.floor(t))), a = r - lo;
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
						isHost: R(e.username)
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
			for (let e of l.results ?? []) ca(e.reaction) && Number(e.cnt) > 0 && (u[e.reaction] = Number(e.cnt));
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
					isHost: R(e.username),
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
				isHost: R(r),
				body: i,
				createdAt: o
			};
		},
		async deleteClubDebateReply(t, n) {
			let r = await e.prepare("DELETE FROM club_debate_replies WHERE id = ? AND user_id = ?").bind(t, n).run();
			return { deleted: Number(r.meta?.changes ?? 0) > 0 };
		},
		async getCommunityHubData(t, n, r) {
			let i = r ?? Date.now(), a = eo(i), o = i - lo, [s, c, l, u, d, f, p, m, h, g, _] = await Promise.all([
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
					isHost: R(t.username),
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
			let A = (e) => n !== "following" || !!t && k.has(e), j = (c.results ?? []).filter((e) => A(e.user_id)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || B(e.user_id || e.username),
				isHost: R(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			})), ee = (l.results ?? []).filter((e) => A(e.user_id)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episode_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || B(e.user_id || e.username),
				isHost: R(e.username),
				timestampSeconds: Number(e.timestamp_seconds),
				body: e.body,
				createdAt: Number(e.created_at)
			})), M = (s.results ?? []).map((e) => ({
				id: e.id,
				topicId: e.topic_id,
				userId: e.user_id,
				username: e.username,
				avatarSeed: v.get(e.user_id) || B(e.user_id || e.username),
				isHost: R(e.username),
				body: e.body,
				createdAt: Number(e.created_at)
			}));
			return {
				debate: {
					...a,
					replies: M
				},
				podium: D.slice(0, 5),
				recentComments: j,
				recentNotes: ee,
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
			let r = (n ?? Date.now()) - uo;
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
			let a = await e.prepare("SELECT strike_count, last_sanction_at, permanent, voice_banned_until, reason FROM user_sanctions WHERE user_id = ? LIMIT 1").bind(t.reportedUserId).first().catch(() => null), o = Number(a?.last_sanction_at ?? 0), [s, c] = await Promise.all([e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ? AND created_at > ?").bind(t.reportedUserId, o).first(), e.prepare("SELECT COUNT(DISTINCT reporter_id) AS cnt FROM user_reports WHERE reported_user_id = ?").bind(t.reportedUserId).first()]), l = Number(s?.cnt ?? 1), u = Number(c?.cnt ?? l), d = ue({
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
			let s = r === "solo-30d" ? 1 : r === "solo-60d" ? 2 : 3, c = +(r === "permanent"), l = r === "solo-30d" ? o + ae : r === "solo-60d" ? o + oe : null;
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
			let r = (n ?? Date.now()) - se;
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
			let i = r ?? Date.now(), a = i - es;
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
			let n = (t ?? Date.now()) - ts;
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
				if (!oa(n)) continue;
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
					isHost: R(r),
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
			let n = H(), r = Date.now(), i = t.body.replace(/\s+/g, " ").trim().slice(0, 420), a = L(t.stickerId) ? t.stickerId.trim() : null, o = j(t.gifUrl) ? t.gifUrl.trim() : null, s = t.postType ?? "note", c = t.episodeId ? t.episodeId.trim().slice(0, 180) : null, l = t.episodeTitle ? t.episodeTitle.trim().slice(0, 200) : null, u = t.meta ? JSON.stringify(t.meta) : null, d = z(t.avatarSeed) ? t.avatarSeed : B(t.userId);
			return await e.prepare("INSERT INTO club_posts (id, user_id, username, avatar_seed, body, sticker_id, gif_url, post_type, episode_id, episode_title, meta_json, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(n, t.userId, t.username, d, i, a, o, s, c, l, u, r).run(), {
				id: n,
				userId: t.userId,
				username: t.username,
				avatarSeed: d,
				isHost: R(t.username),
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
			let r = H(), i = Date.now(), a = t.body.replace(/\s+/g, " ").trim().slice(0, 280), o = L(t.stickerId) ? t.stickerId.trim() : null, s = j(t.gifUrl) ? t.gifUrl.trim() : null, c = z(t.avatarSeed) ? t.avatarSeed : B(t.userId);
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
			for (let e of o.results ?? []) oa(e.reaction) && (s[e.reaction] = Number(e.cnt || 0));
			return {
				postId: t,
				reaction: r,
				active: a,
				reactions: s
			};
		},
		async createDirectAudioShare(t) {
			let n = H(), r = Date.now(), i = (t.message || "").replace(/\s+/g, " ").trim().slice(0, 220), a = L(t.stickerId) ? t.stickerId.trim() : null, o = t.sagaId ? t.sagaId.trim().slice(0, 160) : null, s = z(t.fromAvatarSeed) ? t.fromAvatarSeed : B(t.fromUserId);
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
				if (!oa(n)) continue;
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
					isHost: R(r),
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
			let n = H(), r = Date.now(), i = t.body.replace(/\s+/g, " ").trim().slice(0, 320), a = L(t.stickerId) ? t.stickerId.trim() : null, o = j(t.gifUrl) ? t.gifUrl.trim() : null, s = z(t.avatarSeed) ? t.avatarSeed : B(t.userId), c = t.replyToId ? t.replyToId.slice(0, 80) : null, l = t.replyToUsername ? t.replyToUsername.slice(0, 40) : null, u = t.replyToBody ? t.replyToBody.slice(0, 120) : null, d = t.episodeId ? t.episodeId.slice(0, 180) : null, f = t.episodeTitle ? t.episodeTitle.slice(0, 200) : null;
			return await e.prepare("INSERT INTO club_global_chat (id, user_id, username, avatar_seed, body, sticker_id, gif_url, reply_to_id, reply_to_username, reply_to_body, episode_id, episode_title, created_at)\n           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(n, t.userId, t.username, s, i, a, o, c, l, u, d, f, r).run(), await e.prepare("DELETE FROM club_global_chat WHERE id NOT IN (\n             SELECT id FROM club_global_chat ORDER BY created_at DESC LIMIT 200\n           )").run(), {
				id: n,
				userId: t.userId,
				username: t.username,
				avatarSeed: s,
				isHost: R(t.username),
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
			for (let e of o.results ?? []) oa(e.reaction) && (s[e.reaction] = Number(e.cnt || 0));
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
		}
	};
}
// server/webPush.ts
var sc = 1e4, cc = 43200, lc = 2048, uc = new TextEncoder();
function dc(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function el(e) {
	let t = e.trim();
	if (!t || /[^A-Za-z0-9\-_=]/.test(t)) throw Error("Invalid base64url string");
	let n = t.replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = atob(r), a = new Uint8Array(i.length);
	for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
	return a;
}
function tl(...e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function nl(e) {
	let t = new Uint8Array(e.byteLength);
	return t.set(e), t.buffer;
}
function rl(e) {
	let t = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!t) return !1;
	let n = t.slice(1).map((e) => Number.parseInt(e, 10));
	if (n.some((e) => e < 0 || e > 255)) return !0;
	let [r, i] = n;
	return r === 0 || r === 10 || r === 127 || r === 169 && i === 254 || r === 172 && i >= 16 && i <= 31 || r === 192 && i === 168 || r === 100 && i >= 64 && i <= 127;
}
function il(e) {
	if (typeof e != "string") return !1;
	let t = e.trim(), n;
	if (!t || t.length > lc) return !1;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	if (n.protocol !== "https:" || n.username || n.password || n.port && n.port !== "443") return !1;
	let r = n.hostname.toLowerCase();
	return !(!r || !r.includes(".") || r.startsWith("[") || r.includes(":") || r === "localhost" || r.endsWith(".localhost") || r.endsWith(".local") || r.endsWith(".internal") || rl(r));
}
function al(e, t) {
	if (typeof e != "string" || typeof t != "string") return !1;
	try {
		let n = el(e), r = el(t);
		return n.length === 65 && n[0] === 4 && r.length === 16;
	} catch {
		return !1;
	}
}
async function ol(e) {
	let t = el(e.publicKey);
	if (t.length !== 65 || t[0] !== 4) throw Error("Invalid VAPID public key length");
	let n = dc(t.slice(1, 33)), r = dc(t.slice(33, 65));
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
async function sl(e, t, n = Math.floor(Date.now() / 1e3)) {
	let r = new URL(e).origin, i = `${dc(uc.encode(JSON.stringify({
		typ: "JWT",
		alg: "ES256"
	})))}.${dc(uc.encode(JSON.stringify({
		aud: r,
		exp: n + cc,
		sub: t.subject
	})))}`, a = await ol(t);
	return `vapid t=${i}.${dc(new Uint8Array(await crypto.subtle.sign({
		name: "ECDSA",
		hash: "SHA-256"
	}, a, nl(uc.encode(i)))))}, k=${t.publicKey.trim()}`;
}
async function cl(e, t, n, r) {
	let i = await crypto.subtle.importKey("raw", nl(t), "HKDF", !1, ["deriveBits"]), a = await crypto.subtle.deriveBits({
		name: "HKDF",
		hash: "SHA-256",
		salt: nl(e),
		info: nl(n)
	}, i, r * 8);
	return new Uint8Array(a);
}
async function ll(e, t, n) {
	let r = el(t), i = el(n);
	if (r.length !== 65 || r[0] !== 4) throw Error("Invalid subscriber p256dh key");
	if (i.length !== 16) throw Error("Invalid subscriber auth secret");
	let a = await crypto.subtle.importKey("raw", nl(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !1, []), o = await crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveBits"]), s = new Uint8Array(await crypto.subtle.exportKey("raw", o.publicKey)), c = await cl(i, new Uint8Array(await crypto.subtle.deriveBits({
		name: "ECDH",
		public: a
	}, o.privateKey, 256)), tl(uc.encode("WebPush: info\0"), r, s), 32), l = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), u = uc.encode("Content-Encoding: aes128gcm\0"), d = uc.encode("Content-Encoding: nonce\0"), f = await cl(l, c, u, 16), p = await cl(l, c, d, 12), m = await crypto.subtle.importKey("raw", nl(f), "AES-GCM", !1, ["encrypt"]), h = tl(uc.encode(e), new Uint8Array([2])), g = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: nl(p),
		tagLength: 128
	}, m, nl(h))), _ = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(_.buffer).setUint32(0, 4096, !1), tl(l, _, new Uint8Array([s.length]), s, g);
}
async function ul(e, t, n) {
	if (!il(e.endpoint) || !al(e.p256dh, e.auth)) return {
		ok: !1,
		status: 400,
		gone: !0
	};
	let r = await ll(JSON.stringify(t), e.p256dh, e.auth), i = await sl(e.endpoint, n), a = new AbortController(), o = setTimeout(() => a.abort(), sc);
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
			body: nl(r),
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
var dl = /* @__PURE__ */ new Set([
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
]), eu = /\s*\((\d{4})\)\s*$/, tu = /^(.+?)(?::|\s+[—–-]\s+)(.+)$/, nu = /\s+(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(?:\d+|[ivx]+)\s*$/iu, ru = /\s+(?:principiante|b[aá]sico|inicial|intermedio|avanzado|experto|introducci[oó]n)\s*$/iu, iu = /\b(?:principiante|b[aá]sico|intermedio|avanzado|nivel)\b/iu, au = {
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
function ou(e) {
	return e.replace(eu, "").trim();
}
function su(e) {
	let t = e.match(eu);
	if (!t) return null;
	let n = Number.parseInt(t[1], 10);
	return Number.isFinite(n) ? n : null;
}
function cu(e) {
	let t = e.trim();
	if (t.length < 4) return !1;
	let n = U(t);
	return !(n.length < 4 || dl.has(n));
}
function lu(e) {
	let t = ou(e), n = U(t), r = t.match(tu);
	if (r) {
		let e = r[1].trim();
		if (cu(e)) return {
			noYear: t,
			baseKey: n,
			candidateRoot: e,
			candidateKey: U(e)
		};
	}
	let i = t;
	return nu.test(i) ? i = i.replace(nu, "").trim() : ru.test(i) && (i = i.replace(ru, "").trim()), i.length < t.length && cu(i) ? {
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
function uu(e) {
	let t = U(e);
	return /\b(?:principiante|basico|inicial|introduccion|fundamentos)\b/.test(t) ? 1 : /\b(?:intermedio|medio)\b/.test(t) ? 2 : /\b(?:avanzado|experto|pro)\b/.test(t) ? 3 : /\b(?:master|maestria)\b/.test(t) ? 4 : null;
}
function du(e) {
	let t = e.toLowerCase().trim();
	if (/^\d+$/.test(t)) {
		let e = Number.parseInt(t, 10);
		return Number.isFinite(e) ? e : null;
	}
	return au[t] ?? null;
}
function ed(e) {
	let t = e.match(/\b(?:parte|part|vol\.?|volumen|temporada|temp\.?|season|cap\.?|cap[ií]tulo|episodio|ep\.?|m[oó]dulo|nivel|level|libro|tomo)\s*(\d+|[ivx]+)\b/iu);
	if (t) return du(t[1]);
	let n = e.match(/#\s*(\d+)\b/);
	if (n) return du(n[1]);
	let r = e.match(/\b(ii|iii|iv|v|vi|vii|viii|ix|x)\s*$/iu);
	return r ? du(r[1]) : null;
}
function td(e, t) {
	let n = e.trim(), r = t.trim();
	if (!r) return n;
	let i = ou(n), a = su(n), o = a ? ` (${a})` : "", s = U(i), c = U(r);
	if (s === c) return o.trim();
	let l = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), u = RegExp(`^${l}(?:\\s*(?::|[—–-])\\s*|\\s+)(.*)$`, "iu"), d = i.match(u);
	if (d) {
		let e = d[1].trim();
		return e ? `${e}${o}` : o.trim();
	}
	let f = i.match(tu);
	if (f && U(f[1]) === c) {
		let e = f[2].trim();
		return e ? `${e}${o}` : o.trim();
	}
	return n;
}
function nd(e, t) {
	let n = ou(td(e.title, t)), r = ou(e.title), i = U(r) === U(t) && ed(r) === null && uu(r) === null, a = uu(n) ?? uu(r), o = ed(n) ?? ed(r), s = su(e.title) ?? 9999;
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
function rd(e, t) {
	return [...e].sort((e, n) => {
		let r = nd(e, t), i = nd(n, t);
		return r.group === i.group ? r.rank === i.rank ? r.year === i.year ? r.pubTimestamp === i.pubTimestamp ? r.editionNumber - i.editionNumber : r.pubTimestamp - i.pubTimestamp : r.year - i.year : r.rank - i.rank : r.group - i.group;
	});
}
function id(e) {
	let t = Math.max(1, Math.round(Math.max(0, e) / 60));
	if (t >= 60) {
		let e = Math.floor(t / 60), n = t % 60;
		return n > 0 ? `${e}h ${n}m` : `${e}h`;
	}
	return `${t} min`;
}
function ad(e, t) {
	let n = t.length;
	return e === "Estudio" && t.some((e) => iu.test(e.title)) ? `${n} niveles` : e === "Películas" ? `${n} películas` : e === "Series" ? `${n} episodios` : `${n} partes`;
}
function od(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.category);
		e ? e.push(n) : t.set(n.category, [n]);
	}
	let n = [];
	for (let [e, r] of t.entries()) {
		let t = /* @__PURE__ */ new Map(), i = r.map((e) => {
			let n = e.sagaTitle?.trim() || null, r = n ? U(n) : null, i = lu(e.title);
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
			let i = rd(r.members, r.title), a = i.reduce((e, t) => e + (Number.isFinite(t.durationSeconds) ? t.durationSeconds : 0), 0), o = i.reduce((e, t) => Math.max(e, t.pubTimestamp || 0), 0), s = i[0].imageUrl;
			n.push({
				id: `${U(e)}::${t}`,
				title: r.title,
				category: e,
				episodes: i,
				coverUrl: s,
				totalDurationSeconds: a,
				totalDurationLabel: id(a),
				badgeLabel: ad(e, i),
				latestPubTimestamp: o
			});
		}
	}
	return n;
}
// src/utils/audioUtils.ts
function sd(e) {
	if (!Number.isFinite(e) || e < 0) return "00:00";
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = String(r).padStart(2, "0"), o = String(i).padStart(2, "0");
	return n > 0 ? `${n}:${a}:${o}` : `${a}:${o}`;
}
// server/ogRenderer.ts
function cd(e) {
	return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
}
function ld(e, t = "landscape") {
	let n = e?.trim() || "";
	return /^https?:\/\//i.test(n) ? t === "square" ? `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=1080&h=1080&fit=cover&output=jpg&q=88` : `https://wsrv.nl/?url=${encodeURIComponent(n)}&w=1200&h=630&fit=contain&cbg=10100e&output=jpg&q=85` : null;
}
function ud(e) {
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
		url: `${t}/pwa-512.png`,
		width: 512,
		height: 512,
		mimeType: "image/png"
	};
}
function dd(e) {
	if (!e) return null;
	let t = e.trim();
	if (!/^\d+$/.test(t)) return null;
	let n = Number.parseInt(t, 10);
	return !Number.isFinite(n) || n < 1 || n > 86400 ? null : n;
}
function ef(e, t) {
	return e.replace(t, "");
}
function tf(e) {
	let t = cd(e.ogImg.url);
	return [
		`<link rel="canonical" href="${e.escUrl}" />`,
		`<meta name="description" content="${e.escDesc}" />`,
		"<meta property=\"og:type\" content=\"article\" />",
		"<meta property=\"og:locale\" content=\"es_ES\" />",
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
function nf(e, t) {
	let n = e.replace(/<title>[\s\S]*?<\/title>/i, `<title>${t}</title>`);
	return n = ef(n, /<link\s+rel="canonical"[^>]*\/?>\s*/gi), n = ef(n, /<meta\s+name="description"[^>]*\/?>\s*/gi), n = ef(n, /<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi), n = ef(n, /<meta\s+name="twitter:[^"]+"[^>]*\/?>\s*/gi);
}
function rf(e, t, n, r, i) {
	let a = n.replace(/\/$/, ""), o = typeof r == "number" && Number.isFinite(r) && r >= 1 ? Math.floor(r) : null, s = P(i), c = s ? `Escucha conmigo: ${t.title} · EnResumido` : `${t.title} — EnResumido`, l = (t.summary || "").replace(/\s+/g, " ").trim(), u = l.length > 140 ? `${l.slice(0, 137).trimEnd()}...` : l, d = o ? ` · Desde ${sd(o)}` : "", f = s ? "Únete a mi sala en vivo para escuchar y comentar este resumen juntos con chat y reacciones en tiempo real." : u ? `${t.durationFormatted} · ${t.category}${d} — ${u}` : `${t.durationFormatted} · ${t.category}${d} · Escúchalo en EnResumido`, p = ud({
		origin: a,
		imageUrl: t.imageUrl,
		episodeId: t.id
	}), m = `${a}/?ep=${encodeURIComponent(t.id)}${o ? `&t=${o}` : ""}${s ? `&room=${encodeURIComponent(s)}` : ""}`, h = cd(c), g = cd(f), _ = cd(m), v = nf(e, h), y = tf({
		escTitle: h,
		escDesc: g,
		escUrl: _,
		ogImg: p
	});
	return /<\/head>/i.test(v) && (v = v.replace(/<\/head>/i, `    ${y}
  </head>`)), v;
}
function af(e, t, n) {
	let r = n.replace(/\/$/, ""), i = `${t.title} (${t.badgeLabel}) — EnResumido`, a = (t.episodes[0]?.summary || "").replace(/\s+/g, " ").trim(), o = a.length > 140 ? `${a.slice(0, 137).trimEnd()}...` : a, s = o ? `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} — ${o}` : `${t.badgeLabel} · ${t.totalDurationLabel} · ${t.category} · Escúchala en EnResumido`, c = ud({
		origin: r,
		imageUrl: t.coverUrl,
		sagaId: t.id
	}), l = `${r}/?saga=${encodeURIComponent(t.id)}`, u = cd(i), d = cd(s), f = cd(l), p = nf(e, u), m = tf({
		escTitle: u,
		escDesc: d,
		escUrl: f,
		ogImg: c
	});
	return /<\/head>/i.test(p) && (p = p.replace(/<\/head>/i, `    ${m}
  </head>`)), p;
}
// src/utils/minigames.ts
var of = [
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
function sf(e) {
	let t = Math.max(0, e.referralsCount ?? 0), n = Math.max(0, e.listenedCount) * 15 + Math.max(0, e.streakDays) * 10 + Math.max(0, e.minigamesPlayed) * 20 + Math.max(0, e.perfectScores) * 30 + Math.max(0, e.clubPostsCount) * 12 + Math.max(0, e.commentsCount) * 8 + Math.max(0, e.sharesSentCount) * 10 + t * 30, r = of[0], i = of[1].minXp;
	for (let e = 0; e < of.length; e += 1) n >= of[e].minXp && (r = of[e], i = e + 1 < of.length ? of[e + 1].minXp : null);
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
var cf = new TextEncoder();
new TextDecoder();
function lf(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
async function uf(e) {
	return crypto.subtle.importKey("raw", cf.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign"]);
}
async function df(e, t, n = 3e5, r = Date.now()) {
	let i = e.trim();
	if (!i) throw Error("Missing CLUB_LIVE_SECRET");
	let a = {
		uid: t.uid.trim().slice(0, 80),
		name: t.name.trim().slice(0, 40) || "Oyente",
		adultOk: !!t.adultOk,
		exp: r + Math.max(1e3, n)
	}, o = lf(cf.encode(JSON.stringify(a))), s = await uf(i), c = await crypto.subtle.sign("HMAC", s, cf.encode(o));
	return `${o}.${lf(new Uint8Array(c))}`;
}
// server/apiRouter.ts
var ep = /* @__PURE__ */ new Map(), tp = /* @__PURE__ */ new Map(), np = "https://enresumido-rooms.migueleheredia.workers.dev/club/broadcast";
async function W(e, t) {
	let n = e.CLUB_LIVE_SECRET?.trim() || "";
	if (n) try {
		await fetch(np, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Club-Secret": n
			},
			body: JSON.stringify(t)
		});
	} catch {}
}
var rp = 1e4, ip = 15, ap = 5, op = 6e5, sp = 1e4, cp = 2e4, lp = "https://docs.google.com/forms/d/e/1FAIpQLSeymjR13PdynyX6hW0StVnKf50-16QG3Oa-oY_dC_EY5jaVug/formResponse", up = "entry.385648377", dp = lp, em = up, tm = "https://docs.google.com/forms/d/e/1FAIpQLSf3TzxRcUJpiq05w6cjx1M29V9aOkTOdrA55vOR3QpednA4rw/formResponse", nm = {
	type: "entry.260124546",
	title: "entry.400551896",
	creator: "entry.1010226234"
}, rm = {
	Libros: "Libro",
	Películas: "Pelicula",
	Series: "Serie",
	Documentales: "Documental",
	Biografías: "Biografia",
	Historia: "Otro",
	Espiritualidad: "Otro",
	Estudio: "Otro"
};
function im(e) {
	let t = new URLSearchParams(), n = rm[e.category] ?? "Otro", r = e.title.trim(), i = e.category === "Historia" || e.category === "Espiritualidad" || e.category === "Estudio" ? `${r} [${e.category}]` : r, a = e.note.trim(), o = e.username.trim() || "Invitado", s = a ? `${a} | Usuario: @${o}` : `Usuario: @${o}`;
	return t.set(nm.type, n), t.set(nm.title, i), t.set(nm.creator, s), t;
}
async function am(e) {
	try {
		let t = im(e);
		return (await fetch(tm, {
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
var om = 15, sm = 3e5, cm = 12e3, lm = /bot\b|crawler|spider|slurp|ahrefs|semrush|mj12bot|dotbot|bingpreview|bytespider|petalbot|gptbot|claudebot|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|headlesschrome|lighthouse|pagespeed|phantomjs|puppeteer|playwright/i;
function um(e) {
	return !!e && lm.test(e);
}
var dm = 8, eh = 6e5, th = 20, nh = 6e4, rh = 500, ih = 16384, ah = null, oh = 0, sh = /* @__PURE__ */ new Map(), ch = /* @__PURE__ */ new Map(), lh = /* @__PURE__ */ new Map(), uh = /* @__PURE__ */ new Map(), dh = function() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = [], s = /* @__PURE__ */ new Map(), c = [], l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = [], g = [], _ = /* @__PURE__ */ new Map(), v = [], y = /* @__PURE__ */ new Map(), b = [], x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map(), O = [], k = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), ee = [], M = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map(), N = [];
	function ne(e, t) {
		return no(k.get(e) ?? null, M.get(e) ?? null, t);
	}
	function re(e) {
		let t = /* @__PURE__ */ new Set(), n = A.get(e);
		if (n) for (let e of n) t.add(e);
		for (let [n, r] of A) r.has(e) && t.add(n);
		return t;
	}
	let P = null;
	function ie(e) {
		let t = e - lo, n = {};
		for (let [e, r] of p) r.updatedAt < t ? p.delete(e) : n[r.episodeId] = (n[r.episodeId] ?? 0) + 1;
		return n;
	}
	function F(e) {
		o.unshift({
			...e,
			id: H(),
			createdAt: Date.now()
		}), o.length > so && (o.length = so);
	}
	return {
		async getSocialSummary(t) {
			let r = {}, o = [];
			for (let [n, i] of e) i.size > 0 && (r[n] = i.size), t && i.has(t) && o.push(n);
			let s = {}, l = [];
			for (let [e, r] of n) r.size > 0 && (s[e] = r.size), t && r.has(t) && l.push(e);
			let u = {}, d = {};
			for (let [e, n] of a) {
				if (n.size === 0) continue;
				let r = 0;
				for (let [i, a] of n) r += a, t && i === t && (d[e] = a);
				u[e] = cs(r, n.size);
			}
			let f = {};
			for (let e of c) f[e.episodeId] = (f[e.episodeId] ?? 0) + 1;
			let p = {};
			for (let [e, t] of w) p[e] = t.avatarSeed;
			let m = {}, h = {};
			for (let [e, n] of T) {
				let r = {};
				for (let [i, a] of n) if (a.size > 0 && (r[i] = a.size), t && a.has(t)) {
					let t = h[e] ?? [];
					t.includes(i) || t.push(i), h[e] = t;
				}
				Object.keys(r).length > 0 && (m[e] = r);
			}
			let g = t ? Array.from(E.get(t) ?? []) : [], _ = t ? Array.from(D.get(t) ?? []) : [], v = t ? Array.from(A.get(t) ?? []) : [], y = t ? Array.from(re(t)) : [], b = t ? ne(t, Date.now()) : null, x = Date.now() - ts, S = Array.from(i.entries()).filter(([, e]) => e >= x).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
			return {
				likesByEpisode: r,
				commentsByEpisode: f,
				recommendationsByEpisode: s,
				ratingsByEpisode: u,
				likedEpisodeIds: o,
				recommendedEpisodeIds: l,
				myRatingsByEpisode: d,
				liveListenersByEpisode: ie(Date.now()),
				avatarByUserId: p,
				registeredCount: w.size,
				reactionsByEpisode: m,
				myReactionsByEpisode: h,
				followingIds: g,
				favoriteUserIds: _,
				blockedUserIds: v,
				hiddenUserIds: y,
				safety: b,
				viralEpisodeIds: S
			};
		},
		async toggleEpisodeLike(n, r, i, a) {
			let o = e.get(n);
			o || (o = /* @__PURE__ */ new Set(), e.set(n, o));
			let s = t.get(n), c;
			return s || (s = /* @__PURE__ */ new Map(), t.set(n, s)), o.has(r) ? (o.delete(r), s.delete(r), c = !1) : (o.add(r), s.set(r, Date.now()), c = !0, i && F({
				eventType: "like",
				episodeId: n,
				episodeTitle: a ?? "",
				username: i,
				rating: null
			})), {
				episodeId: n,
				liked: c,
				count: o.size
			};
		},
		async toggleEpisodeRecommendation(e, t, i, a) {
			let o = n.get(e);
			o || (o = /* @__PURE__ */ new Set(), n.set(e, o));
			let s = r.get(e), c;
			return s || (s = /* @__PURE__ */ new Map(), r.set(e, s)), o.has(t) ? (o.delete(t), s.delete(t), c = !1) : (o.add(t), s.set(t, Date.now()), c = !0, F({
				eventType: "recommend",
				episodeId: e,
				episodeTitle: a,
				username: i,
				rating: null
			})), {
				episodeId: e,
				recommended: c,
				count: o.size
			};
		},
		async rateEpisode(e, t, n, r, i) {
			let o = a.get(e);
			o || (o = /* @__PURE__ */ new Map(), a.set(e, o)), o.set(t, r);
			let s = 0;
			for (let e of o.values()) s += e;
			return r >= 4 && F({
				eventType: "rating",
				episodeId: e,
				episodeTitle: i,
				username: n,
				rating: r
			}), {
				episodeId: e,
				rating: r,
				stats: cs(s, o.size)
			};
		},
		async listRecentActivity(e = 20) {
			return o.slice(0, Math.max(1, Math.min(40, Math.floor(e))));
		},
		async getUserTasteProfile(e) {
			return s.get(e) ?? null;
		},
		async saveUserTasteProfile(e, t) {
			s.set(e, t);
		},
		async listEpisodeComments(e, t = 50) {
			return c.filter((t) => t.episodeId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addEpisodeComment({ episodeId: e, userId: t, username: n, body: r, episodeTitle: i, parentId: a = null }) {
			let o = null, s = null;
			if (a) {
				let t = c.find((t) => t.id === a && t.episodeId === e);
				t && (o = t.parentId || t.id, s = t.userId);
			}
			let l = {
				id: H(),
				episodeId: e,
				userId: t,
				username: n,
				body: r,
				parentId: o,
				createdAt: Date.now()
			};
			return c.push(l), F({
				eventType: "comment",
				episodeId: e,
				episodeTitle: i ?? "",
				username: n,
				rating: null
			}), {
				comment: l,
				totalCount: c.filter((t) => t.episodeId === e).length,
				parentAuthorId: s
			};
		},
		async deleteEpisodeComment(e, t) {
			let n = c.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = c.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async listTopicRequests(e, t = 60) {
			let n = [];
			for (let t of l.values()) {
				let r = u.get(t.id);
				n.push({
					...t,
					voteCount: r ? r.size : 0,
					votedByMe: !!(e && r?.has(e))
				});
			}
			return n.sort((e, t) => t.voteCount - e.voteCount || t.createdAt - e.createdAt), n.slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async createTopicRequest({ title: e, category: t, note: n, userId: r, username: i }) {
			let a = io(e);
			for (let e of l.values()) if (io(e.title) === a) return { duplicate: !0 };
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
			return l.set(o, s), u.set(o, /* @__PURE__ */ new Set([r])), {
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
			if (!l.has(e)) return null;
			let n = u.get(e), r;
			return n || (n = /* @__PURE__ */ new Set(), u.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0), {
				requestId: e,
				voted: r,
				voteCount: n.size
			};
		},
		async deleteTopicRequest(e, t) {
			let n = l.get(e);
			return !n || n.userId !== t ? { deleted: !1 } : (l.delete(e), u.delete(e), { deleted: !0 });
		},
		async upsertPushSubscription({ endpoint: e, p256dh: t, auth: n, userId: r, username: i }) {
			let a = Date.now(), o = d.get(e);
			d.set(e, {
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
			let n = d.get(e);
			n && d.set(e, {
				...n,
				lastReengageAt: t
			});
		},
		async deletePushSubscription(e) {
			return { deleted: d.delete(e) };
		},
		async getPushSubscriptionByEndpoint(e) {
			return d.get(e) ?? null;
		},
		async listPushSubscriptions(e = 500) {
			return Array.from(d.values()).sort((e, t) => t.updatedAt - e.updatedAt).slice(0, Math.max(1, Math.min(2e3, Math.floor(e))));
		},
		async listPushSubscriptionsByUserIds(e) {
			let t = new Set(e.filter(Boolean));
			return t.size === 0 ? [] : Array.from(d.values()).filter((e) => e.userId && t.has(e.userId));
		},
		async getTopicRequestById(e) {
			let t = l.get(e);
			if (!t) return null;
			let n = u.get(t.id);
			return {
				...t,
				voteCount: n ? n.size : 0,
				votedByMe: !1
			};
		},
		async listRecentEpisodeCommenterIds(e, t, n = 5) {
			let r = /* @__PURE__ */ new Set(), i = [];
			for (let a = c.length - 1; a >= 0 && i.length < n; --a) {
				let n = c[a];
				n.episodeId !== e || n.userId === t || r.has(n.userId) || (r.add(n.userId), i.push(n.userId));
			}
			return i;
		},
		async getKnownPushEpisodeIds() {
			return P ? [...P] : null;
		},
		async setKnownPushEpisodeIds(e) {
			P = Array.from(new Set(e)).slice(0, 500);
		},
		async updatePushPreferences(e, { categories: t, socialEnabled: n }) {
			let r = d.get(e);
			return r ? (r.categories = [...t], r.socialEnabled = n, r.updatedAt = Date.now(), !0) : !1;
		},
		async listPublicEpisodeNotes(e, t = 50) {
			return f.filter((t) => t.episodeId === e).sort((e, t) => e.timestampSeconds - t.timestampSeconds || t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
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
			return f.push(a), a;
		},
		async deletePublicEpisodeNote(e, t) {
			let n = f.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return {
				deleted: !1,
				episodeId: null
			};
			let [r] = f.splice(n, 1);
			return {
				deleted: !0,
				episodeId: r.episodeId
			};
		},
		async getPublicUserStats({ userId: t, username: r }) {
			let i = t?.trim() || null, a = r?.trim() || "";
			if (!i && a) {
				let e = a.toLowerCase(), t = c.find((t) => t.username.toLowerCase() === e), n = Array.from(l.values()).find((t) => t.username.toLowerCase() === e), r = f.find((t) => t.username.toLowerCase() === e), o = t ?? n ?? r;
				o && (i = o.userId, a = o.username);
			}
			if (!i && !a) return null;
			if (!i) return {
				userId: null,
				username: a,
				recommendedEpisodeIds: [],
				commentsCount: 0,
				likesCount: 0,
				requestsCount: 0,
				notesCount: 0
			};
			a ||= c.find((e) => e.userId === i)?.username || "Oyente";
			let o = [];
			for (let [e, t] of n) t.has(i) && o.push(e);
			let s = 0;
			for (let t of e.values()) t.has(i) && (s += 1);
			return {
				userId: i,
				username: a,
				recommendedEpisodeIds: o,
				commentsCount: c.filter((e) => e.userId === i).length,
				likesCount: s,
				requestsCount: Array.from(l.values()).filter((e) => e.userId === i).length,
				notesCount: f.filter((e) => e.userId === i).length
			};
		},
		async listOpenTopicRequests() {
			return Array.from(l.values()).filter((e) => !e.fulfilledEpisodeId).map((e) => ({
				id: e.id,
				title: e.title,
				category: e.category
			}));
		},
		async markTopicRequestFulfilled(e, t) {
			let n = l.get(e);
			n && (n.fulfilledEpisodeId = t);
		},
		async listTopicRequestVoterIds(e) {
			return Array.from(u.get(e) ?? []);
		},
		async setLiveListener({ sessionKey: e, episodeId: t, active: n, nowMs: r }) {
			let i = r ?? Date.now();
			n && t ? p.set(e, {
				episodeId: t,
				updatedAt: i
			}) : p.delete(e);
			let a = ie(i);
			return t ? {
				episodeId: t,
				liveCount: a[t] ?? 0
			} : {
				episodeId: null,
				liveCount: 0
			};
		},
		async getLiveListenersByEpisode(e) {
			return ie(e ?? Date.now());
		},
		async upsertCommunityProfile({ userId: e, username: t, avatarSeed: n, currentEpisodeId: r, currentEpisodeTitle: i, markActive: a = !0, nowMs: o }) {
			let s = o ?? Date.now(), c = w.get(e), l = c?.avatarSeed ?? (n && z(n) ? n.trim() : B(e || t)), u = r === void 0 ? c?.currentEpisodeId ?? null : r, d = c?.streakDays ?? 0, f = c?.lastListenDay ?? null;
			if (r !== void 0 && r && a) {
				let e = ss(d, f, s);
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
			return w.set(e, p), p;
		},
		async updateUserAvatar(e, t, n) {
			let r = Date.now(), i = w.get(e);
			return w.set(e, {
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
			let n = (t ?? Date.now()) - lo, r = Array.from(w.values()).map((e) => ({
				userId: e.userId,
				username: e.username,
				avatarSeed: e.avatarSeed,
				currentEpisodeId: e.currentEpisodeId,
				currentEpisodeTitle: e.currentEpisodeTitle,
				isListeningNow: !!(e.currentEpisodeId && e.lastActiveAt >= n),
				lastActiveAt: e.lastActiveAt,
				streakDays: e.streakDays,
				bio: e.bio,
				isHost: R(e.username)
			})).sort((e, t) => Number(t.isListeningNow) - Number(e.isListeningNow) || t.lastActiveAt - e.lastActiveAt).slice(0, Math.max(1, Math.min(200, Math.floor(e))));
			return {
				totalRegistered: w.size,
				listeners: r
			};
		},
		async getCommunityProfile({ userId: e, username: t }) {
			if (e?.trim()) return w.get(e.trim()) ?? null;
			if (t?.trim()) {
				let e = t.trim().toLowerCase();
				for (let t of w.values()) if (t.username.toLowerCase() === e) return t;
			}
			return null;
		},
		async toggleEpisodeReaction(e, t, n, r, i) {
			let a = T.get(e);
			a || (a = /* @__PURE__ */ new Map(), T.set(e, a));
			let o = a.get(r), s;
			o || (o = /* @__PURE__ */ new Set(), a.set(r, o)), o.has(t) ? (o.delete(t), s = !1) : (o.add(t), s = !0, n && i && F({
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
			let n = E.get(e), r;
			n || (n = /* @__PURE__ */ new Set(), E.set(e, n)), n.has(t) ? (n.delete(t), r = !1) : (n.add(t), r = !0);
			let i = 0;
			for (let e of E.values()) e.has(t) && (i += 1);
			return {
				targetUserId: t,
				following: r,
				followersCount: i
			};
		},
		async getFollowCounts(e, t) {
			let n = 0;
			for (let t of E.values()) t.has(e) && (n += 1);
			let r = E.get(e)?.size ?? 0, i = !!(t && t !== e && E.get(t)?.has(e));
			return {
				followersCount: n,
				followingCount: r,
				isFollowedByMe: i
			};
		},
		async listFollowerIds(e, t = 15) {
			let n = [];
			for (let [r, i] of E) if (i.has(e) && (n.push(r), n.length >= t)) break;
			return n;
		},
		async updateProfileMeta(e, t, { bio: n, favoriteEpisodeId: r }) {
			let i = Date.now(), a = w.get(e);
			return w.set(e, {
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
			return N.filter((t) => t.topicId === e).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.max(1, Math.min(100, Math.floor(t))));
		},
		async addClubDebateReply({ topicId: e, userId: t, username: n, body: r }) {
			let i = w.get(t), a = {
				id: H(),
				topicId: e,
				userId: t,
				username: n,
				avatarSeed: i?.avatarSeed || B(t || n),
				isHost: R(n),
				body: r,
				createdAt: Date.now()
			};
			return N.unshift(a), a;
		},
		async deleteClubDebateReply(e, t) {
			let n = N.findIndex((n) => n.id === e && n.userId === t);
			return n === -1 ? { deleted: !1 } : (N.splice(n, 1), { deleted: !0 });
		},
		async getCommunityHubData(t, r, i) {
			let a = i ?? Date.now(), o = eo(a), s = a - lo, l = t ? Array.from(E.get(t) ?? []) : [], u = new Set(l);
			t && u.add(t);
			let d = (e) => r !== "following" || !!t && u.has(e), p = (e, t) => w.get(e)?.avatarSeed || B(e || t), m = [];
			for (let t of w.values()) {
				let r = c.filter((e) => e.userId === t.userId).length, i = 0;
				for (let e of n.values()) e.has(t.userId) && (i += 1);
				let a = f.filter((e) => e.userId === t.userId).length, o = 0;
				for (let e of T.values()) for (let n of e.values()) n.has(t.userId) && (o += 1);
				let l = 0;
				for (let n of e.values()) n.has(t.userId) && (l += 1);
				let u = N.filter((e) => e.userId === t.userId).length, d = r * 3 + i * 3 + a * 2 + o + l + u * 2 + t.streakDays * 2;
				m.push({
					userId: t.userId,
					username: t.username,
					avatarSeed: t.avatarSeed,
					isHost: R(t.username),
					score: d,
					streakDays: t.streakDays,
					commentsCount: r,
					recommendationsCount: i,
					notesCount: a,
					isListeningNow: !!(t.currentEpisodeId && t.lastActiveAt >= s)
				});
			}
			m.sort((e, t) => {
				if (t.score !== e.score) return t.score - e.score;
				let n = w.get(e.userId)?.lastActiveAt ?? 0;
				return (w.get(t.userId)?.lastActiveAt ?? 0) - n;
			});
			let h = c.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => d(e.userId)).slice(0, 20).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: p(e.userId, e.username),
				isHost: R(e.username),
				body: e.body,
				createdAt: e.createdAt
			})), g = f.slice().sort((e, t) => t.createdAt - e.createdAt).filter((e) => d(e.userId)).slice(0, 12).map((e) => ({
				id: e.id,
				episodeId: e.episodeId,
				userId: e.userId,
				username: e.username,
				avatarSeed: p(e.userId, e.username),
				isHost: R(e.username),
				timestampSeconds: e.timestampSeconds,
				body: e.body,
				createdAt: e.createdAt
			})), _ = N.filter((e) => e.topicId === o.topicId).sort((e, t) => t.createdAt - e.createdAt).slice(0, 30).map((e) => ({
				...e,
				avatarSeed: p(e.userId, e.username),
				isHost: R(e.username)
			}));
			return {
				debate: {
					...o,
					replies: _
				},
				podium: m.slice(0, 5),
				recentComments: h,
				recentNotes: g,
				followingIds: l,
				filter: r
			};
		},
		async toggleFavoriteUser(e, t) {
			let n = D.get(e);
			return n || (n = /* @__PURE__ */ new Set(), D.set(e, n)), n.has(t) ? (n.delete(t), {
				targetUserId: t,
				favorited: !1
			}) : (n.add(t), {
				targetUserId: t,
				favorited: !0
			});
		},
		async isFavoriteUser(e, t) {
			return !!D.get(e)?.has(t);
		},
		async createRoomInvite(e) {
			let t = e.nowMs ?? Date.now(), n = O.find((t) => t.roomId === e.roomId && t.fromUserId === e.fromUserId && t.toUserId === e.toUserId && t.status === "pending");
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
			return O.unshift(r), { ...r };
		},
		async listPendingRoomInvites(e, t) {
			let n = (t ?? Date.now()) - uo;
			return O.filter((t) => t.toUserId === e && t.status === "pending" && t.createdAt >= n).sort((e, t) => t.createdAt - e.createdAt).slice(0, 10).map((e) => ({ ...e }));
		},
		async respondRoomInvite(e, t, n, r) {
			let i = r ?? Date.now(), a = O.find((n) => n.id === e && n.toUserId === t);
			return a ? (a.status = n, a.respondedAt = i, { ...a }) : null;
		},
		async getUserSafetyStatus(e, t) {
			return ne(e, t ?? Date.now());
		},
		async saveSafetyConsent(e) {
			let t = e.nowMs ?? Date.now(), n = k.get(e.userId);
			return n && !n.isAdult ? {
				ok: !1,
				error: "Esta cuenta quedó registrada como menor de 18 años y no puede acceder a salas ni al chat en vivo."
			} : (k.set(e.userId, {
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
				safety: ne(e.userId, t)
			});
		},
		async blockUser(e, t) {
			if (!e || !t || e === t) return;
			let n = A.get(e);
			n || (n = /* @__PURE__ */ new Set(), A.set(e, n)), n.add(t);
		},
		async unblockUser(e, t) {
			A.get(e)?.delete(t);
		},
		async listBlockedUsers(e) {
			return Array.from(A.get(e) ?? []).map((e) => {
				let t = w.get(e);
				return {
					userId: e,
					username: t?.username || "Usuario bloqueado",
					avatarSeed: t?.avatarSeed || B(e),
					createdAt: Date.now()
				};
			});
		},
		async listHiddenUserIds(e) {
			return Array.from(re(e));
		},
		async isBlockedBetween(e, t) {
			return !!(A.get(e)?.has(t) || A.get(t)?.has(e));
		},
		async createUserReport(e) {
			let t = e.nowMs ?? Date.now(), n = H();
			ee.unshift({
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
			let r = A.get(e.reporterId);
			r || (r = /* @__PURE__ */ new Set(), A.set(e.reporterId, r)), r.add(e.reportedUserId);
			let i = M.get(e.reportedUserId), a = i?.lastSanctionAt ?? 0, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
			for (let t of ee) t.reportedUserId === e.reportedUserId && (s.add(t.reporterId), t.createdAt > a && o.add(t.reporterId));
			let c = ue({
				prevStrikeCount: i?.strikeCount ?? 0,
				uniqueReportersInWindow: o.size,
				nowMs: t
			});
			return c.triggered && M.set(e.reportedUserId, {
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
				safety: ne(e.reportedUserId, t)
			};
		},
		async listRecentReportsForAdmin(e = 50) {
			return ee.slice(0, Math.max(1, Math.min(100, e))).map((e) => {
				let t = new Set(ee.filter((t) => t.reportedUserId === e.reportedUserId).map((e) => e.reporterId)).size, n = M.get(e.reportedUserId) ?? null;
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
			return t === "clear" ? (M.delete(e), ne(e, i)) : (M.set(e, {
				strikeCount: t === "solo-30d" ? 1 : t === "solo-60d" ? 2 : 3,
				voiceBannedUntil: t === "solo-30d" ? i + ae : t === "solo-60d" ? i + oe : null,
				permanent: t === "permanent",
				lastSanctionAt: i,
				reason: n.slice(0, 180),
				updatedAt: i
			}), ne(e, i));
		},
		async upsertPublicRoom(e) {
			let t = e.nowMs ?? Date.now(), n = te.get(e.roomId), r = {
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
			return te.set(e.roomId, r), { ...r };
		},
		async closePublicRoom(e, t) {
			let n = te.get(e);
			n && n.hostUserId === t && te.delete(e);
		},
		async listActivePublicRooms(e, t) {
			let n = (t ?? Date.now()) - se, r = e ? re(e) : /* @__PURE__ */ new Set(), i = [];
			for (let [e, t] of te) t.updatedAt < n ? te.delete(e) : t.isLocked || t.peerCount >= t.maxPeers || r.has(t.hostUserId) || i.push({ ...t });
			return i.sort((e, t) => t.updatedAt - e.updatedAt), i.slice(0, 30);
		},
		async evaluateAndRecordViralEpisode({ episodeId: a, episodeTitle: o, nowMs: s }) {
			let c = s ?? Date.now(), l = c - es, u = /* @__PURE__ */ new Set(), d = t.get(a);
			if (d) for (let [e, t] of d) t >= l && u.add(e);
			let f = r.get(a);
			if (f) for (let [e, t] of f) t >= l && u.add(e);
			let p = u.size;
			if (p < 5) return {
				triggered: !1,
				recentUniqueCount: p,
				excludeUserIds: []
			};
			let m = i.get(a) ?? 0;
			if (m > 0 && c - m < 6048e5) return {
				triggered: !1,
				recentUniqueCount: p,
				excludeUserIds: []
			};
			i.set(a, c), F({
				eventType: "viral",
				episodeId: a,
				episodeTitle: o || "",
				username: "Comunidad",
				rating: p
			});
			let h = /* @__PURE__ */ new Set();
			for (let t of e.get(a) ?? []) h.add(t);
			for (let e of n.get(a) ?? []) h.add(e);
			return {
				triggered: !0,
				recentUniqueCount: p,
				excludeUserIds: Array.from(h)
			};
		},
		async listRecentViralEpisodeIds(e) {
			let t = (e ?? Date.now()) - ts;
			return Array.from(i.entries()).filter(([, e]) => e >= t).sort((e, t) => t[1] - e[1]).slice(0, 20).map(([e]) => e);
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
			for (let [t, n] of m.entries()) n.status === "ready" && n.chapters.length >= 2 && (e[t] = n.chapters);
			return e;
		},
		async listEpisodeChapterRecords() {
			let e = {};
			for (let [t, n] of m.entries()) e[t] = {
				...n,
				chapters: [...n.chapters]
			};
			return e;
		},
		async saveEpisodeChapters(e, t, n = "ai") {
			let r = m.get(e);
			m.set(e, {
				episodeId: e,
				chapters: [...t],
				source: n,
				status: "ready",
				attempts: (r?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeChaptersFailed(e) {
			let t = m.get(e);
			m.set(e, {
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
			return h.filter((t) => n.has(t.userId) ? !1 : i ? t.userId === i : e.filter !== "following" || t.userId === r || a.has(t.userId)).sort((e, t) => t.createdAt - e.createdAt).slice(0, t).map((e) => {
				let t = _.get(e.id), i = {}, a = [];
				if (t) for (let [e, n] of t.entries()) n.size > 0 && (i[e] = n.size, r && n.has(r) && a.push(e));
				let o = g.filter((t) => t.postId === e.id && !n.has(t.userId)).sort((e, t) => e.createdAt - t.createdAt);
				return {
					...e,
					isHost: R(e.username),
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
				avatarSeed: z(e.avatarSeed) ? e.avatarSeed : B(e.userId),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 420),
				stickerId: L(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: j(e.gifUrl) ? e.gifUrl.trim() : null,
				postType: e.postType ?? "note",
				episodeId: e.episodeId ? e.episodeId.trim().slice(0, 180) : null,
				episodeTitle: e.episodeTitle ? e.episodeTitle.trim().slice(0, 200) : null,
				meta: e.meta ?? null,
				createdAt: Date.now()
			};
			return h.unshift(t), {
				...t,
				isHost: R(t.username),
				reactions: {},
				myReactions: [],
				comments: []
			};
		},
		async deleteClubPost(e, t) {
			let n = h.findIndex((n) => n.id === e && n.userId === t);
			if (n === -1) return !1;
			h.splice(n, 1), _.delete(e);
			for (let t = g.length - 1; t >= 0; --t) g[t].postId === e && g.splice(t, 1);
			return !0;
		},
		async createClubPostComment(e) {
			let t = h.find((t) => t.id === e.postId);
			if (!t) return null;
			let n = {
				id: H(),
				postId: e.postId,
				userId: e.userId,
				username: e.username,
				avatarSeed: z(e.avatarSeed) ? e.avatarSeed : B(e.userId),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 280),
				stickerId: L(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: j(e.gifUrl) ? e.gifUrl.trim() : null,
				createdAt: Date.now()
			};
			return g.push(n), {
				comment: n,
				postOwnerId: t.userId
			};
		},
		async deleteClubPostComment(e, t) {
			let n = g.findIndex((n) => n.id === e && n.userId === t);
			return n !== -1 && (g.splice(n, 1), !0);
		},
		async toggleClubPostReaction(e, t, n) {
			let r = _.get(e);
			r || (r = /* @__PURE__ */ new Map(), _.set(e, r));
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
				fromAvatarSeed: z(e.fromAvatarSeed) ? e.fromAvatarSeed : B(e.fromUserId),
				toUserId: e.toUserId,
				episodeId: e.episodeId.slice(0, 180),
				episodeTitle: e.episodeTitle.slice(0, 200),
				sagaId: e.sagaId ? e.sagaId.trim().slice(0, 160) : null,
				message: (e.message || "").replace(/\s+/g, " ").trim().slice(0, 220),
				stickerId: L(e.stickerId) ? e.stickerId.trim() : null,
				readAt: null,
				createdAt: Date.now()
			};
			return b.unshift(t), t;
		},
		async listDirectAudioShares(e, t = [], n = 40) {
			let r = new Set(t), i = b.filter((t) => t.toUserId === e && !r.has(t.fromUserId)).sort((e, t) => t.createdAt - e.createdAt).slice(0, Math.min(80, Math.max(1, n)));
			return {
				shares: i,
				unreadCount: i.filter((e) => !e.readAt).length
			};
		},
		async markDirectAudioSharesRead(e, t) {
			let n = Date.now(), r = t && t.length > 0 ? new Set(t) : null;
			for (let t of b) t.toUserId !== e || t.readAt || r && !r.has(t.id) || (t.readAt = n);
		},
		async getEpisodeMinigame(e) {
			let t = x.get(e);
			return t && t.status === "ready" ? t.payload : null;
		},
		async listEpisodeMinigameRecords() {
			let e = {};
			for (let [t, n] of x.entries()) e[t] = {
				episodeId: t,
				kind: n.kind,
				status: n.status,
				attempts: n.attempts,
				updatedAt: n.updatedAt
			};
			return e;
		},
		async saveEpisodeMinigame(e, t) {
			let n = x.get(e);
			x.set(e, {
				episodeId: e,
				kind: t.kind,
				payload: t,
				status: "ready",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async markEpisodeMinigameFailed(e, t = "quiz") {
			let n = x.get(e);
			x.set(e, {
				episodeId: e,
				kind: n?.kind ?? t,
				payload: n?.payload ?? null,
				status: "failed",
				attempts: (n?.attempts ?? 0) + 1,
				updatedAt: Date.now()
			});
		},
		async saveEpisodeMinigameScore(e) {
			let t = Math.max(1, Math.floor(e.maxScore)), n = Math.max(0, Math.min(t, Math.floor(e.score))), r = Math.max(0, Math.floor(e.bestStreak)), i = S.get(e.episodeId);
			i || (i = /* @__PURE__ */ new Map(), S.set(e.episodeId, i));
			let a = i.get(e.userId), o = !a || n > a.score, s = {
				userId: e.userId,
				username: e.username,
				avatarSeed: w.get(e.userId)?.avatarSeed ?? B(e.userId),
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
			let n = S.get(e);
			return n ? Array.from(n.values()).sort((e, t) => t.score - e.score || t.bestStreak - e.bestStreak || e.playedAt - t.playedAt).slice(0, Math.min(25, Math.max(1, t))) : [];
		},
		async getUserMinigameStats(e) {
			let t = 0, n = 0;
			for (let r of S.values()) {
				let i = r.get(e);
				i && (t += 1, i.score >= i.maxScore && i.maxScore > 0 && (n += 1));
			}
			let r = h.filter((t) => t.userId === e).length, i = b.filter((t) => t.fromUserId === e).length;
			return {
				minigamesPlayed: t,
				perfectScores: n,
				clubPostsCount: r,
				sharesSentCount: i
			};
		},
		async listUserMinigameScores(e) {
			let t = {};
			for (let [n, r] of S.entries()) {
				let i = r.get(e);
				i && (t[n] = { ...i });
			}
			return t;
		},
		async listGlobalChatMessages(e) {
			let t = Math.min(100, Math.max(1, Math.floor(e.limit ?? 80))), n = new Set(e.hiddenUserIds ?? []), r = e.viewerUserId ?? null;
			return v.filter((e) => !n.has(e.userId)).slice(-t).map((e) => {
				let t = y.get(e.id), n = {}, i = [];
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
				avatarSeed: z(e.avatarSeed) ? e.avatarSeed : B(e.userId),
				isHost: R(e.username),
				body: e.body.replace(/\s+/g, " ").trim().slice(0, 320),
				stickerId: L(e.stickerId) ? e.stickerId.trim() : null,
				gifUrl: j(e.gifUrl) ? e.gifUrl.trim() : null,
				replyToId: e.replyToId ? e.replyToId.slice(0, 80) : null,
				replyToUsername: e.replyToUsername ? e.replyToUsername.slice(0, 40) : null,
				replyToBody: e.replyToBody ? e.replyToBody.slice(0, 120) : null,
				episodeId: e.episodeId ? e.episodeId.slice(0, 180) : null,
				episodeTitle: e.episodeTitle ? e.episodeTitle.slice(0, 200) : null,
				createdAt: Date.now(),
				reactions: {},
				myReactions: []
			};
			return v.push(t), v.length > 200 && v.splice(0, v.length - 200), t;
		},
		async deleteGlobalChatMessage(e, t, n = !1) {
			let r = v.findIndex((t) => t.id === e);
			return r === -1 || !n && v[r].userId !== t ? !1 : (v.splice(r, 1), y.delete(e), !0);
		},
		async toggleGlobalChatReaction(e, t, n) {
			let r = y.get(e);
			r || (r = /* @__PURE__ */ new Map(), y.set(e, r));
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
			if (!t || t.length < 2 || C.has(e.invitedUserId)) return { recorded: !1 };
			let n = e.nowMs ?? Date.now(), r = t.toLowerCase().replace(/[^a-z0-9]/g, ""), i = null;
			for (let e of w.values()) if (e.username.trim().toLowerCase() === t.toLowerCase()) {
				i = e;
				break;
			}
			if (!i && r.length >= 2) {
				for (let e of w.values()) if (e.username.toLowerCase().replace(/[^a-z0-9]/g, "") === r) {
					i = e;
					break;
				}
			}
			if (!i || i.userId === e.invitedUserId) return { recorded: !1 };
			if (e.ipHash) {
				let t = n - 864e5, r = 0;
				for (let n of C.values()) n.ipHash === e.ipHash && n.createdAt >= t && (r += 1);
				if (r >= 3) return { recorded: !1 };
			}
			return C.set(e.invitedUserId, {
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
			let n = t ?? Date.now(), r = 18e6, i = /* @__PURE__ */ new Date(n - r), a = Date.UTC(i.getUTCFullYear(), i.getUTCMonth(), i.getUTCDate()) + r, o = Array.from(w.values()), s = o.length, c = o.filter((e) => e.createdAt >= a).length, l = /* @__PURE__ */ new Map(), u = 0;
			for (let t of C.values()) {
				let n = w.get(t.referrerUserId), r = l.get(t.referrerUserId) ?? {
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
				let t = w.get(e);
				t && (f = o.filter((e) => e.createdAt <= t.createdAt).length);
			}
			let p = o.toSorted((e, t) => t.createdAt - e.createdAt).slice(0, 12).map((e) => {
				let t = C.get(e.userId);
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
		}
	};
}();
function eg(e, t) {
	let n = Date.now();
	if (uh.size > rh) for (let [e, t] of uh) t.resetAt <= n && uh.delete(e);
	let r = uh.get(e);
	return !r || r.resetAt <= n ? (uh.set(e, {
		count: 1,
		resetAt: n + op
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
async function tg(e, t, n = Date.now()) {
	if (!t.DB || e.length === 0) return {
		episodes: e,
		d1ReadOk: !1
	};
	let r = {};
	try {
		let e = await t.DB.prepare("SELECT episode_id, chapters_json FROM episode_chapters WHERE status = 'ready'").all();
		for (let t of e.results ?? []) try {
			let e = JSON.parse(t.chapters_json);
			Array.isArray(e) && e.length >= 2 && (r[t.episode_id] = e);
		} catch {}
	} catch {
		return {
			episodes: e,
			d1ReadOk: !1
		};
	}
	return {
		episodes: e.filter((e) => a(e, r[e.id], n)).map((e) => {
			let t = Array.isArray(e.chapters) && e.chapters.length >= 2, n = r[e.id];
			return !t && Array.isArray(n) && n.length >= 2 ? {
				...e,
				chapters: n
			} : e;
		}),
		d1ReadOk: !0
	};
}
async function ng(e, t) {
	let n = G(e);
	if (!n) return {
		checked: !1,
		added: 0,
		sent: 0,
		removed: 0
	};
	let r = J(e), { episodes: i } = await tg((t ?? await n_(!0)).episodes, e), a = i.map((e) => e.id);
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
			let i = t[0], a = await ul(e, {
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
		for (let n of c) for (let i of t) if (ic(n.title, i.title)) {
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
	let i = J(e), a = (await i.listPushSubscriptionsByUserIds(t)).filter((e) => e.socialEnabled !== !1);
	a.length !== 0 && await Promise.all(a.map(async (e) => {
		(await ul(e, n, r)).gone && await i.deletePushSubscription(e.endpoint);
	}));
}
async function rg(e, t, n, r) {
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
			let o = await ul(e, {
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
function q(e) {
	return e.replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/cfk_[A-Za-z0-9_-]{12,}/g, "[REDACTED_CF_KEY]").replace(/(__Host-)?enresumido_session=[^;\s"']+/gi, "$1enresumido_session=[REDACTED]").replace(/("pin"\s*:\s*)"[^"]*"/gi, "$1\"[REDACTED]\"").replace(/\b(pin=)[^&\s]+/gi, "$1[REDACTED]");
}
function ig(e) {
	let t = Date.now();
	if (lh.size > rh) for (let [e, n] of lh) n.resetAt <= t && lh.delete(e);
	let n = lh.get(e);
	return !n || n.resetAt <= t ? (lh.set(e, {
		count: 1,
		resetAt: t + sm
	}), !0) : n.count >= om ? !1 : (n.count += 1, !0);
}
function ag(e, t) {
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
	return p && D.push("", "[STACK TRACE]", p), T && D.push("", "[DETALLE TÉCNICO EXTRA]", T), E && D.push("", "[ÚLTIMOS EVENTOS (BREADCRUMBS)]", E), D.join("\n").slice(0, cm);
}
function J(e) {
	return e.DB ? oc(e.DB) : dh;
}
function og(e) {
	let t = new Headers(e);
	return t.set("X-Content-Type-Options", "nosniff"), t.set("Referrer-Policy", "strict-origin-when-cross-origin"), t.set("Cross-Origin-Resource-Policy", "same-origin"), t.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site"), t;
}
function Y(e, t = 200, n) {
	let r = og({
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": n?.cacheControl ?? "no-store"
	});
	if (n?.setCookie && r.append("Set-Cookie", n.setCookie), n?.setCookies) for (let e of n.setCookies) r.append("Set-Cookie", e);
	return n?.clearSiteData && r.set("Clear-Site-Data", "\"cookies\", \"storage\", \"cache\""), new Response(JSON.stringify(e), {
		status: t,
		headers: r
	});
}
function sg(e, t) {
	if (t.protocol === "https:") return !0;
	let n = e.headers.get("x-forwarded-proto");
	return !!(n && n.split(",")[0].trim().toLowerCase() === "https");
}
function cg(e, t, n, r) {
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
function X(e) {
	let t = e.headers.get("cf-connecting-ip");
	if (t) return t.trim();
	let n = e.headers.get("x-forwarded-for");
	return n ? n.split(",")[0].trim() : "local";
}
function lg(e) {
	if (!(sh.size <= rh)) {
		for (let [t, n] of sh) n.resetAt <= e && sh.delete(t);
		if (sh.size > rh) {
			let e = sh.size - rh, t = 0;
			for (let n of sh.keys()) if (sh.delete(n), (t += 1) >= e) break;
		}
	}
}
function ug(e) {
	let t = Date.now();
	lg(t);
	let n = sh.get(e);
	return !n || n.resetAt <= t ? (sh.set(e, {
		count: 1,
		resetAt: t + eh
	}), !0) : n.count >= dm ? !1 : (n.count += 1, !0);
}
function dg(e) {
	sh.delete(e);
}
function Z(e) {
	let t = Date.now();
	if (ch.size > rh) for (let [e, n] of ch) n.resetAt <= t && ch.delete(e);
	let n = ch.get(e);
	return !n || n.resetAt <= t ? (ch.set(e, {
		count: 1,
		resetAt: t + nh
	}), !0) : n.count >= th ? !1 : (n.count += 1, !0);
}
async function Q(e, t) {
	let n = t.LOYVERSE_API_TOKEN?.trim() || t.SESSION_SECRET?.trim() || "";
	if (!n) return null;
	let r = ni(e.headers.get("cookie"));
	if (!r) return null;
	let i = await ei(r, lr(n, t.SESSION_SECRET));
	return i ? {
		userId: i.cid,
		username: i.name
	} : null;
}
function e_(e) {
	let t = an(e.note), n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length, r = Math.max(n, t.listened.length);
	return {
		id: e.id,
		username: e.name,
		totalPoints: r,
		loyalty: at(r),
		history: t
	};
}
function t_(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		listened: dt(t.listened),
		saved: dt(t.saved),
		downloaded: dt(t.downloaded)
	};
}
async function $(e) {
	try {
		let t = e.headers.get("content-length");
		if (t && Number.parseInt(t, 10) > ih) return null;
		let n = await e.text();
		if (n.length > ih) return null;
		if (!n.trim()) return {};
		let r = JSON.parse(n);
		return r && typeof r == "object" ? r : null;
	} catch {
		return null;
	}
}
async function n_(e = !1) {
	let t = Date.now();
	if (!e && ah && t - oh < rp) return ah;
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
			signal: AbortSignal.timeout(sp)
		}, i = await fetch(o, r);
		if (!i.ok) throw Error(`RSS upstream returned HTTP ${i.status}`);
		let a = b(await i.text(), o);
		if (a.episodes.length === 0) throw Error("Parsed RSS feed contained zero episodes");
		return ah = a, oh = t, a;
	} catch (e) {
		if (ah) return ah;
		throw e;
	}
}
async function r_(e, t, n) {
	let r = new URL(e.url), { pathname: i } = r, a = e.method.toUpperCase(), o = t.LOYVERSE_API_TOKEN?.trim() || "", s = sg(e, r);
	if (cg(e, r, i, a)) return Y({ error: "Solicitud bloqueada por política de origen." }, 403);
	if (i === "/api/health" && a === "GET") return Y({
		ok: !0,
		services: {
			rss: !0,
			loyverseConfigured: !!o,
			socialDb: !!t.DB,
			pushConfigured: !!G(t)
		}
	});
	if (i === "/api/og-image" && (a === "GET" || a === "HEAD")) {
		let e = r.searchParams.get("ep")?.trim() || "", t = r.searchParams.get("saga")?.trim() || "";
		if (!e && !t || e.length > 200 || t.length > 200) return Y({ error: "Parámetro ep o saga requerido." }, 400);
		let n = r.searchParams.get("format") === "square" ? "square" : "landscape", i = "";
		try {
			let n = await n_(!1);
			i = e ? n.episodes.find((t) => t.id === e)?.imageUrl || "" : od(n.episodes).find((e) => e.id === t)?.coverUrl || "";
		} catch {
			return Response.redirect(`${r.origin}/pwa-512.png`, 302);
		}
		let o = i ? ld(i, n) : null;
		if (!o) return Response.redirect(`${r.origin}/pwa-512.png`, 302);
		let s = null;
		try {
			let e = await fetch(o, { headers: { Accept: "image/jpeg,image/*,*/*;q=0.8" } }), t = (e.headers.get("content-type") || "").toLowerCase();
			e.ok && t.startsWith("image/") && (s = e);
		} catch {
			s = null;
		}
		if (!s) try {
			let e = await fetch(i, { headers: { Accept: "image/*,*/*;q=0.8" } }), t = (e.headers.get("content-type") || "").toLowerCase();
			e.ok && t.startsWith("image/") && (s = e);
		} catch {
			s = null;
		}
		if (!s) return Response.redirect(`${r.origin}/pwa-512.png`, 302);
		let c = new Headers({
			"Content-Type": s.headers.get("content-type") || "image/jpeg",
			"Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
			"Cross-Origin-Resource-Policy": "cross-origin",
			"Access-Control-Allow-Origin": "*",
			"X-Content-Type-Options": "nosniff"
		}), l = s.headers.get("content-length");
		return l && c.set("Content-Length", l), new Response(a === "HEAD" ? null : s.body, {
			status: 200,
			headers: c
		});
	}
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
		if (!eg(`sub:${X(e)}`, ip)) return Y({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		if (!G(t)) return Y({ error: "Notificaciones push no configuradas." }, 503);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "", i = n?.keys && typeof n.keys == "object" ? n.keys : null, a = typeof i?.p256dh == "string" ? i.p256dh.trim() : "", o = typeof i?.auth == "string" ? i.auth.trim() : "";
		if (!il(r) || !al(a, o)) return Y({ error: "Suscripción de notificaciones inválida." }, 400);
		let s = await Q(e, t);
		return await J(t).upsertPushSubscription({
			endpoint: r,
			p256dh: a,
			auth: o,
			userId: s?.userId ?? null,
			username: s?.username ?? null
		}), Y({
			ok: !0,
			subscribed: !0
		});
	}
	if (i === "/api/push/unsubscribe" && a === "POST") {
		if (!eg(`unsub:${X(e)}`, ip)) return Y({ error: "Demasiados intentos. Espera unos minutos." }, 429);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		return il(r) ? (await J(t).deletePushSubscription(r), Y({
			ok: !0,
			subscribed: !1
		})) : Y({ error: "Dirección de suscripción inválida." }, 400);
	}
	if (i === "/api/push/preferences" && a === "GET") {
		let e = r.searchParams.get("endpoint")?.trim() || "";
		if (!il(e)) return Y({ error: "Dirección inválida." }, 400);
		let n = await J(t).getPushSubscriptionByEndpoint(e);
		return Y(n ? {
			categories: n.categories ?? [],
			socialEnabled: n.socialEnabled !== !1
		} : {
			categories: [],
			socialEnabled: !0
		});
	}
	if (i === "/api/push/preferences" && a === "POST") {
		if (!eg(`prefs:${X(e)}`, ip)) return Y({ error: "Demasiados cambios seguidos. Espera un momento." }, 429);
		let n = await $(e), r = typeof n?.endpoint == "string" ? n.endpoint.trim() : "";
		if (!il(r)) return Y({ error: "Dirección de suscripción inválida." }, 400);
		let i = nc(n?.categories), a = n?.socialEnabled !== !1;
		return await J(t).updatePushPreferences(r, {
			categories: i,
			socialEnabled: a
		}) ? Y({
			ok: !0,
			categories: i,
			socialEnabled: a
		}) : Y({ error: "Dispositivo no suscrito." }, 404);
	}
	if (i === "/api/push/test" && a === "POST") {
		if (!eg(`test:${X(e)}`, ap)) return Y({ error: "Espera unos minutos antes de enviar otra prueba." }, 429);
		let n = G(t);
		if (!n) return Y({ error: "Notificaciones push no configuradas." }, 503);
		let r = await $(e), i = typeof r?.endpoint == "string" ? r.endpoint.trim() : "";
		if (!il(i)) return Y({ error: "Dirección de suscripción inválida." }, 400);
		let a = J(t), o = await a.getPushSubscriptionByEndpoint(i);
		if (!o) return Y({ error: "Este dispositivo aún no está suscrito." }, 404);
		let s = await ul(o, {
			title: "Notificaciones activas en EnResumido",
			body: "Te avisaremos apenas se publique un nuevo audio, aunque la app esté cerrada.",
			url: "/",
			tag: "er-test-push"
		}, n);
		return s.gone ? (await a.deletePushSubscription(i), Y({
			ok: !1,
			gone: !0,
			error: "Tu suscripción expiró. Vuelve a activarla."
		}, 410)) : Y({
			ok: s.ok,
			status: s.status
		}, s.ok ? 200 : 502);
	}
	if (i === "/api/telemetry/bug" && a === "POST") {
		if (um(e.headers.get("User-Agent") ?? "")) return Y({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		if (!ig(`bug:${X(e)}`)) return Y({ error: "Límite de reportes alcanzado." }, 429);
		let n = await $(e);
		if (!n) return Y({ error: "Reporte inválido." }, 400);
		if (typeof n.userAgent == "string" && um(n.userAgent)) return Y({
			ok: !0,
			ignored: !0,
			forwarded: !1
		}, 200);
		let r = typeof n.type == "string" ? n.type.trim() : "", i = typeof n.message == "string" ? n.message.trim() : "";
		if (!r || r.length > 60 || !i || i.length > 2e3) return Y({ error: "Faltan campos obligatorios del reporte." }, 400);
		let a = ag(n, e), o = !1;
		if (t.DISABLE_BUG_FORWARDING) o = !0;
		else try {
			let e = new URLSearchParams();
			e.set(up, a), o = (await fetch(lp, {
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
		return Y({
			ok: !0,
			forwarded: o,
			...t.DISABLE_BUG_FORWARDING ? { preview: a } : {}
		});
	}
	if (i === "/api/social/growth" && a === "GET") {
		let n = await Q(e, t);
		return Y(await J(t).getCommunityGrowthStats(n?.userId ?? null), 200, n ? { cacheControl: "no-store" } : { cacheControl: "public, max-age=30, s-maxage=30" });
	}
	if (i === "/api/sponsors/inquiry" && a === "POST") {
		if (!ig(`sponsor:${X(e)}`)) return Y({ error: "Límite de solicitudes alcanzado. Espera unos minutos." }, 429);
		let r = await $(e);
		if (!r) return Y({ error: "Solicitud inválida." }, 400);
		let i = typeof r.companyName == "string" ? r.companyName.replace(/\s+/g, " ").trim() : "", a = typeof r.contactName == "string" ? r.contactName.replace(/\s+/g, " ").trim() : "", o = typeof r.contactChannel == "string" ? r.contactChannel.replace(/\s+/g, " ").trim() : "", s = typeof r.adFormat == "string" ? r.adFormat.trim() : "", c = typeof r.budgetRange == "string" ? r.budgetRange.replace(/\s+/g, " ").trim().slice(0, 80) : "", l = typeof r.message == "string" ? r.message.trim() : "", u = /* @__PURE__ */ new Set([
			"mencion-audio",
			"patrocinio-categoria",
			"banner-app",
			"saga-estudio",
			"otro"
		]);
		if (i.length < 2 || i.length > 120) return Y({ error: "Indica el nombre de tu empresa o marca." }, 400);
		if (a.length < 2 || a.length > 120) return Y({ error: "Indica tu nombre de contacto." }, 400);
		if (o.length < 5 || o.length > 160) return Y({ error: "Ingresa un correo o WhatsApp de contacto válido." }, 400);
		if (!u.has(s)) return Y({ error: "Selecciona un formato de patrocinio válido." }, 400);
		if (l.length < 10 || l.length > 2e3) return Y({ error: "Cuéntanos brevemente tu campaña (mínimo 10 caracteres)." }, 400);
		let d = `PUB-${Date.now().toString(36).toUpperCase()}`, f = e.cf ?? {}, p = typeof f.country == "string" ? f.country : "N/A", m = typeof f.city == "string" ? f.city : "N/A", h = [
			"=== [EMPRESAS · SOLICITUD DE PUBLICIDAD] ===",
			`Referencia: ${d}`,
			`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
			`Empresa / Marca: ${q(i)}`,
			`Contacto: ${q(a)}`,
			`Correo / WhatsApp: ${q(o)}`,
			`Formato: ${s}`,
			`Presupuesto estimado: ${c ? q(c) : "Por definir"}`,
			`Mensaje: ${q(l)}`,
			`País/Ciudad CF: ${p} / ${m}`
		].join("\n"), g = !1;
		if (t.DISABLE_BUG_FORWARDING) g = !0;
		else {
			let e = async () => {
				try {
					let e = new URLSearchParams();
					return e.set(em, h), (await fetch(dp, {
						method: "POST",
						headers: {
							"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
							"User-Agent": "EnResumidoSponsors/1.0"
						},
						body: e.toString(),
						signal: AbortSignal.timeout(8e3)
					})).ok;
				} catch {
					return !1;
				}
			};
			n?.waitUntil ? (n.waitUntil(e().then(() => void 0)), g = !0) : g = await e();
		}
		return Y({
			ok: !0,
			referenceId: d,
			forwarded: g,
			...t.DISABLE_BUG_FORWARDING ? { preview: h } : {}
		}, 201);
	}
	if (i === "/api/legal/takedown" && a === "POST") {
		if (!ig(`takedown:${X(e)}`)) return Y({ error: "Límite de solicitudes alcanzado. Espera unos minutos." }, 429);
		let r = await $(e);
		if (!r) return Y({ error: "Solicitud inválida." }, 400);
		let i = typeof r.claimantName == "string" ? r.claimantName.replace(/\s+/g, " ").trim() : "", a = typeof r.contactEmail == "string" ? r.contactEmail.trim().toLowerCase() : "", o = typeof r.episodeTitle == "string" ? r.episodeTitle.replace(/\s+/g, " ").trim() : "", s = typeof r.episodeId == "string" ? r.episodeId.trim().slice(0, 120) : "", c = typeof r.episodeUrl == "string" ? r.episodeUrl.trim().slice(0, 500) : "", l = typeof r.workReference == "string" ? r.workReference.replace(/\s+/g, " ").trim() : "", d = typeof r.reason == "string" ? r.reason.trim() : "", f = r.goodFaithAccepted === !0;
		if (i.length < 2 || i.length > 120) return Y({ error: "Indica tu nombre completo o el de la editorial/titular." }, 400);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a) || a.length > 254) return Y({ error: "Ingresa un correo electrónico válido." }, 400);
		if (o.length < 2 || o.length > 200) return Y({ error: "Indica el título del audio en EnResumido." }, 400);
		if (l.length < 3 || l.length > 300) return Y({ error: "Indica la obra original o enlace de referencia." }, 400);
		if (d.length < 10 || d.length > 2e3) return Y({ error: "Describe brevemente el motivo de la solicitud (mínimo 10 caracteres)." }, 400);
		if (!f) return Y({ error: "Debes aceptar la declaración de buena fe." }, 400);
		let p = `DMCA-${Date.now().toString(36).toUpperCase()}`, m = e.cf ?? {}, h = typeof m.country == "string" ? m.country : "N/A", g = typeof m.city == "string" ? m.city : "N/A", _ = [
			"=== [SOLICITUD DERECHOS DE AUTOR / RETIRO] ===",
			`Ticket: ${p}`,
			`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
			`Titular / Solicitante: ${q(i)}`,
			`Correo: ${q(a)}`,
			`Audio en EnResumido: ${q(o)}`,
			`ID episodio: ${s || "N/A"}`,
			`URL: ${c ? q(c) : "N/A"}`,
			`Obra original / referencia: ${q(l)}`,
			`Motivo: ${q(d)}`,
			"Declaración de buena fe: Aceptada",
			`País/Ciudad CF: ${h} / ${g}`
		].join("\n"), v = !1;
		return t.DISABLE_BUG_FORWARDING ? v = !0 : n?.waitUntil ? (n.waitUntil(u(_).then(() => void 0)), v = !0) : v = await u(_), Y({
			ok: !0,
			ticketId: p,
			forwarded: v,
			...t.DISABLE_BUG_FORWARDING ? { preview: _ } : {}
		}, 201);
	}
	if (i === "/api/feed" && a === "GET") {
		let e = r.searchParams.get("refresh") === "1", i = r.searchParams.get("pushCheck") === "1";
		try {
			let r = await n_(e);
			e && i && t.DB && G(t) && n?.waitUntil && n.waitUntil(ng(t, r).catch(() => void 0));
			let { episodes: a } = await tg(r.episodes, t), o = {
				...r,
				channel: {
					...r.channel,
					link: "",
					feedUrl: ""
				},
				episodes: a.map((e) => ({
					...e,
					episodeUrl: ""
				}))
			};
			return new Response(JSON.stringify(o), {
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
	if (i === "/api/stream" && a === "GET") {
		if (o) {
			let n = lr(o, t.SESSION_SECRET), r = ni(e.headers.get("cookie"));
			if (!(r && await ei(r, n))) return Y({ error: "Inicia sesión para escuchar sin conexión." }, 401);
		}
		let n = r.searchParams.get("id")?.trim();
		if (!n) return Y({ error: "Falta el identificador del episodio." }, 400);
		try {
			let e = (await n_(!1)).episodes.find((e) => e.id === n);
			if (!e) return Y({ error: "Episodio no encontrado en el catálogo." }, 404);
			let t = await fetch(e.audioUrl, {
				headers: { "User-Agent": "EnResumidoWebApp/1.0" },
				signal: AbortSignal.timeout(cp)
			});
			if (!t.ok || !t.body) return Y({ error: "No se pudo cargar el audio desde el origen." }, 502);
			let r = (t.headers.get("content-type") || "").trim().toLowerCase().split(";")[0].trim();
			if (r && !r.startsWith("audio/") && r !== "application/octet-stream") return Y({ error: "El origen devolvió un tipo de archivo no permitido." }, 502);
			let i = og({
				"Content-Type": r || e.audioType || "audio/mp4",
				"Content-Disposition": "inline",
				"Cache-Control": "private, no-store"
			}), a = t.headers.get("content-length");
			return a && i.set("Content-Length", a), new Response(t.body, {
				status: 200,
				headers: i
			});
		} catch {
			return Y({ error: "Error al preparar el audio para escucha offline." }, 502);
		}
	}
	if (i === "/api/auth/logout" && a === "POST") return Y({ ok: !0 }, 200, {
		setCookies: ii(s),
		clearSiteData: !0
	});
	if (i === "/api/bootstrap" && a === "GET") {
		let n = J(t), i = r.searchParams.get("scope") === "public", a = globalThis.caches?.default, o = new Request(new URL("/api/bootstrap?scope=public&v=1", r.origin).toString(), { method: "GET" });
		if (i && a) try {
			let e = await a.match(o);
			if (e) return e;
		} catch {}
		let s = async () => {
			let [e, t, r, i, a] = await Promise.all([
				n.getSocialSummary(null),
				n.listCommunityListeners(60),
				n.listActivePublicRooms(null),
				n.listRecentActivity(20),
				n.getListenerRankings(null, 10)
			]);
			return {
				scope: "public",
				summary: e,
				community: t,
				publicRooms: r,
				leaderboard: a,
				activity: {
					events: i,
					liveListenersByEpisode: e.liveListenersByEpisode ?? {},
					serverTime: Date.now()
				}
			};
		};
		if (i) {
			let e = await s(), t = new Response(JSON.stringify(e), {
				status: 200,
				headers: new Headers({
					"Content-Type": "application/json; charset=utf-8",
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "strict-origin-when-cross-origin",
					"Cross-Origin-Resource-Policy": "same-origin"
				})
			});
			if (a) try {
				await a.put(o, t.clone());
			} catch {}
			return t;
		}
		let c = await Q(e, t);
		if (!c) return Y(await s());
		let [l, u, d, f, p, m, h, g] = await Promise.all([
			n.getSocialSummary(c.userId),
			n.listCommunityListeners(60),
			n.listActivePublicRooms(c.userId),
			n.listRecentActivity(20),
			n.listPendingRoomInvites(c.userId),
			n.listBlockedUsers(c.userId),
			n.getUserTasteProfile(c.userId),
			n.getListenerRankings(c.userId, 10)
		]), _ = l.safety?.blockedReason === "underage" ? [] : d, v = null;
		if (h) try {
			v = JSON.parse(h);
		} catch {
			v = null;
		}
		return Y({
			scope: "user",
			summary: l,
			community: u,
			publicRooms: _,
			leaderboard: g,
			activity: {
				events: f,
				liveListenersByEpisode: l.liveListenersByEpisode ?? {},
				serverTime: Date.now()
			},
			pendingRoomInvites: p,
			blockedUsers: m,
			isAdmin: R(c.username),
			tasteProfile: v
		});
	}
	if (i.startsWith("/api/social/")) {
		let s = J(t), c = X(e);
		if (i === "/api/social/summary" && a === "GET") {
			let n = await Q(e, t);
			return Y(await s.getSocialSummary(n?.userId ?? null));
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
			let n = await $(e), r = ns(n?.sessionKey);
			if (!r) return Y({ error: "Sesión de escucha inválida." }, 400);
			if (!Z(`listen:${r.slice(0, 24)}:${c}`)) return Y({ error: "Demasiadas actualizaciones de escucha." }, 429);
			let i = n?.active === !0, a = n?.episodeId, o = a == null || a === "" ? null : V(a);
			if (i && !o) return Y({ error: "Episodio inválido." }, 400);
			let l = await s.setLiveListener({
				sessionKey: r,
				episodeId: o,
				active: i
			}), u = n?.updateProfile !== !1;
			if (i && o && u) {
				let r = await Q(e, t);
				if (r) {
					let e = ls(n?.episodeTitle) || null;
					await s.upsertCommunityProfile({
						userId: r.userId,
						username: r.username,
						currentEpisodeId: o,
						currentEpisodeTitle: e,
						markActive: !0
					}).catch(() => void 0);
				}
			}
			return Y({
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
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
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
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para cambiar tu foto de perfil." }, 401);
			if (!Z(`avatar:${n.userId}:${c}`)) return Y({ error: "Espera unos segundos antes de volver a cambiar tu avatar." }, 429);
			let r = rs((await $(e))?.avatarSeed);
			return r ? Y({
				ok: !0,
				avatarSeed: await s.updateUserAvatar(n.userId, n.username, r)
			}) : Y({ error: "Semilla de avatar inválida." }, 400);
		}
		if (i === "/api/social/likes" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Inicia sesión para dar me gusta." }, 401);
			if (!Z(`like:${r.userId}:${c}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(e), a = V(i?.episodeId);
			if (!a) return Y({ error: "Episodio inválido." }, 400);
			let o = ls(i?.episodeTitle), l = await s.toggleEpisodeLike(a, r.userId, r.username, o);
			if (l.liked) {
				let e = rg(t, s, a, o).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				n?.waitUntil ? n.waitUntil(e) : await e;
			}
			return Y(l);
		}
		if (i === "/api/social/recommendations" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Inicia sesión para recomendar audios." }, 401);
			if (!Z(`rec:${r.userId}:${c}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(e), a = V(i?.episodeId);
			if (!a) return Y({ error: "Episodio inválido." }, 400);
			let o = ls(i?.episodeTitle), l = await s.toggleEpisodeRecommendation(a, r.userId, r.username, o);
			if (l.recommended) {
				let e = rg(t, s, a, o).catch(() => ({
					viralTriggered: !1,
					sent: 0
				}));
				n?.waitUntil ? n.waitUntil(e) : await e;
			}
			return l.recommended && n?.waitUntil && G(t) && n.waitUntil((async () => {
				let e = (await s.listFollowerIds(r.userId, 10)).filter((e) => e !== r.userId);
				e.length > 0 && await K(t, e, {
					title: `${r.username} recomendó un audio`,
					body: o || "Descubre su nueva recomendación en EnResumido.",
					url: `/?ep=${encodeURIComponent(a)}`,
					episodeId: a,
					tag: `er-rec-${a}`
				});
			})().catch(() => void 0)), Y(l);
		}
		if (i === "/api/social/reactions" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para reaccionar a este audio." }, 401);
			if (!Z(`react:${n.userId}:${c}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = V(r?.episodeId), a = function(e) {
				return ca(e) ? e : null;
			}(r?.reaction);
			if (!i) return Y({ error: "Episodio inválido." }, 400);
			if (!a) return Y({ error: "Reacción inválida." }, 400);
			let o = ls(r?.episodeTitle);
			return Y(await s.toggleEpisodeReaction(i, n.userId, n.username, a, o));
		}
		if (i === "/api/social/follow" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Inicia sesión para seguir a otros oyentes." }, 401);
			if (!Z(`follow:${r.userId}:${c}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let i = await $(e), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a || a.length > 120) return Y({ error: "Usuario inválido." }, 400);
			if (a === r.userId) return Y({ error: "No puedes seguirte a ti mismo." }, 400);
			let o = await s.toggleUserFollow(r.userId, a);
			return o.following && n?.waitUntil && G(t) && n.waitUntil(K(t, [a], {
				title: "¡Nuevo seguidor en EnResumido!",
				body: `${r.username} comenzó a seguirte.`,
				url: "/?tab=community",
				tag: `er-follow-${r.userId}`
			}).catch(() => void 0)), Y(o);
		}
		if (i === "/api/social/favorites/users" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para guardar oyentes favoritos." }, 401);
			if (!Z(`favuser:${n.userId}:${c}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = typeof r?.targetUserId == "string" ? r.targetUserId.trim() : "";
			return !i || i.length > 120 ? Y({ error: "Usuario inválido." }, 400) : i === n.userId ? Y({ error: "No puedes agregarte a ti mismo a favoritos." }, 400) : Y(await s.toggleFavoriteUser(n.userId, i));
		}
		if (i === "/api/social/profile-meta" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para editar tu perfil." }, 401);
			if (!Z(`meta:${n.userId}:${c}`)) return Y({ error: "Espera unos segundos antes de guardar de nuevo." }, 429);
			let r = await $(e), i = is(r?.bio === void 0 || r?.bio === null ? "" : r.bio);
			if (i === null) return Y({ error: "La biografía no puede superar los 90 caracteres." }, 400);
			let a = r?.favoriteEpisodeId, o = a == null || a === "" ? null : V(a);
			return a != null && a !== "" && !o ? Y({ error: "Audio favorito inválido." }, 400) : Y({
				ok: !0,
				...await s.updateProfileMeta(n.userId, n.username, {
					bio: i,
					favoriteEpisodeId: o
				})
			});
		}
		if (i === "/api/social/hub" && a === "GET") {
			let n = await Q(e, t), i = r.searchParams.get("filter") === "following" ? "following" : "all";
			return Y(await s.getCommunityHubData(n?.userId ?? null, i));
		}
		if (i === "/api/social/debate" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para participar en el debate." }, 401);
			if (!Z(`debate:${n.userId}:${c}`)) return Y({ error: "Espera unos segundos antes de publicar otra respuesta." }, 429);
			let r = as((await $(e))?.body);
			if (!r) return Y({ error: "Escribe entre 2 y 240 caracteres." }, 400);
			let { topicId: i } = eo();
			return Y({ reply: await s.addClubDebateReply({
				topicId: i,
				userId: n.userId,
				username: n.username,
				body: r
			}) }, 201);
		}
		if (i === "/api/social/debate" && a === "DELETE") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para eliminar tu respuesta." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return Y({ error: "Falta el ID de la respuesta." }, 400);
			let a = await s.deleteClubDebateReply(i, n.userId);
			return a.deleted ? Y(a) : Y({ error: "No se pudo eliminar la respuesta." }, 404);
		}
		if (i === "/api/social/ratings" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para valorar este resumen." }, 401);
			if (!Z(`rate:${n.userId}:${c}`)) return Y({ error: "Espera un momento antes de volver a valorar." }, 429);
			let r = await $(e), i = V(r?.episodeId), a = function(e) {
				return typeof e != "number" || !Number.isInteger(e) || e < 1 || e > 5 ? null : e;
			}(r?.rating);
			if (!i) return Y({ error: "Episodio inválido." }, 400);
			if (a === null) return Y({ error: "La valoración debe ser entre 1 y 5 estrellas." }, 400);
			let o = ls(r?.episodeTitle);
			return Y(await s.rateEpisode(i, n.userId, n.username, a, o));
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
					"Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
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
			let e = V(r.searchParams.get("episodeId"));
			return e ? Y({ comments: await s.listEpisodeComments(e, 50) }) : Y({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/comments" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Inicia sesión para comentar." }, 401);
			if (!Z(`comment:${r.userId}:${c}`)) return Y({ error: "Espera unos segundos antes de publicar otro comentario." }, 429);
			let i = await $(e), a = V(i?.episodeId), o = ds(i?.body), l = typeof i?.parentId == "string" ? i.parentId.trim().slice(0, 120) : null;
			if (!a) return Y({ error: "Episodio inválido." }, 400);
			if (!o) return Y({ error: "Escribe entre 2 y 280 caracteres." }, 400);
			let u = ls(i?.episodeTitle), d = await s.addEpisodeComment({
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
			})().catch(() => void 0)), Y(d, 201);
		}
		if (i === "/api/social/notes" && a === "GET") {
			let e = V(r.searchParams.get("episodeId"));
			return e ? Y({ notes: await s.listPublicEpisodeNotes(e, 60) }) : Y({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/notes" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para compartir una nota." }, 401);
			if (!Z(`note:${n.userId}:${c}`)) return Y({ error: "Espera unos segundos antes de compartir otra nota." }, 429);
			let r = await $(e), i = V(r?.episodeId), a = tc(r?.timestampSeconds), o = ec(r?.body);
			return i ? a === null ? Y({ error: "Minuto inválido." }, 400) : o ? Y({ note: await s.addPublicEpisodeNote({
				episodeId: i,
				userId: n.userId,
				username: n.username,
				timestampSeconds: a,
				body: o
			}) }, 201) : Y({ error: "Escribe entre 2 y 180 caracteres." }, 400) : Y({ error: "Episodio inválido." }, 400);
		}
		if (i === "/api/social/notes" && a === "DELETE") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para eliminar tu nota." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return Y({ error: "Falta el ID de la nota." }, 400);
			let a = await s.deletePublicEpisodeNote(i, n.userId);
			return a.deleted ? Y(a) : Y({ error: "No se pudo eliminar la nota." }, 404);
		}
		if (i === "/api/social/profile" && a === "GET") {
			let n = r.searchParams.get("userId")?.trim() || null, i = r.searchParams.get("username")?.trim() || null;
			if (!n && !i) return Y({ error: "Especifica un usuario." }, 400);
			let [a, c, l] = await Promise.all([
				s.getPublicUserStats({
					userId: n,
					username: i
				}),
				s.getCommunityProfile({
					userId: n,
					username: i
				}),
				Q(e, t)
			]);
			if (!a && !c) return Y({ error: "Perfil no encontrado." }, 404);
			let u = c?.userId ?? a?.userId ?? null, d = c?.username ?? a?.username ?? i ?? "Oyente", f = a?.commentsCount ?? 0, p = a?.likesCount ?? 0, m = a?.requestsCount ?? 0, h = a?.notesCount ?? 0, g = a?.recommendedEpisodeIds ?? [], [_, v, y] = u ? await Promise.all([
				s.getFollowCounts(u, l?.userId ?? null),
				l?.userId && l.userId !== u ? s.isFavoriteUser(l.userId, u) : Promise.resolve(!1),
				s.getUserMinigameStats(u)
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
			], b = f + g.length, x = [];
			if (u && o) try {
				let e = await na(o, u);
				if (e) {
					let t = an(e.note);
					x = t.listened.slice(-12).reverse();
					let n = typeof e.total_points == "number" && Number.isFinite(e.total_points) ? Math.max(0, Math.round(e.total_points)) : t.listened.length;
					b = Math.max(n, t.listened.length);
				}
			} catch {}
			let S = at(b), C = c?.streakDays ?? 0, w = R(d), T = u ? await s.getCommunityGrowthStats(u) : null, E = sf({
				listenedCount: Math.max(x.length, b),
				streakDays: C,
				minigamesPlayed: y.minigamesPlayed,
				perfectScores: y.perfectScores,
				clubPostsCount: y.clubPostsCount,
				commentsCount: f,
				sharesSentCount: y.sharesSentCount,
				referralsCount: T?.myReferralCount ?? 0,
				isHost: w
			}), D = !!(c?.currentEpisodeId && c.lastActiveAt >= Date.now() - 36e4);
			return Y({ profile: {
				userId: u,
				username: d,
				avatarSeed: c?.avatarSeed || B(u || d),
				stars: S.stars,
				label: S.levelName,
				totalPoints: b,
				currentEpisodeId: c?.currentEpisodeId ?? null,
				currentEpisodeTitle: c?.currentEpisodeTitle ?? null,
				isListeningNow: D,
				listenedEpisodeEditions: x,
				recommendedEpisodeIds: g,
				commentsCount: f,
				likesCount: p,
				requestsCount: m,
				notesCount: h,
				bio: c?.bio ?? "",
				favoriteEpisodeId: c?.favoriteEpisodeId ?? null,
				streakDays: C,
				followersCount: _.followersCount,
				followingCount: _.followingCount,
				isFollowedByMe: _.isFollowedByMe,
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
		if (i === "/api/social/comments" && a === "DELETE") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para eliminar tu comentario." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return Y({ error: "Falta el ID del comentario." }, 400);
			let a = await s.deleteEpisodeComment(i, n.userId);
			return a.deleted ? Y(a) : Y({ error: "No se pudo eliminar el comentario." }, 404);
		}
		if (i === "/api/social/requests" && a === "GET") {
			let n = await Q(e, t);
			return Y({ requests: await s.listTopicRequests(n?.userId ?? null, 60) });
		}
		if (i === "/api/social/requests" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Inicia sesión para proponer un resumen." }, 401);
			if (!Z(`request:${r.userId}:${c}`)) return Y({ error: "Espera un momento antes de enviar otra propuesta." }, 429);
			let i = await $(e);
			if (!i) return Y({ error: "Solicitud inválida." }, 400);
			let a = ac(i);
			if ("error" in a) return Y({ error: a.error }, 400);
			let o = await s.createTopicRequest({
				...a,
				userId: r.userId,
				username: r.username
			});
			if (o.duplicate) return Y({ error: "Ese título ya fue pedido. Puedes votarlo en la lista." }, 409);
			if (!t.DISABLE_BUG_FORWARDING) {
				let e = am({
					title: a.title,
					category: a.category,
					note: a.note,
					username: r.username
				});
				n?.waitUntil ? n.waitUntil(e.catch(() => void 0)) : await e;
			}
			return Y({ request: o.request }, 201);
		}
		if (i === "/api/social/requests/vote" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Inicia sesión para votar." }, 401);
			if (!Z(`vote:${r.userId}:${c}`)) return Y({ error: "Demasiados votos seguidos. Espera un momento." }, 429);
			let i = await $(e), a = typeof i?.requestId == "string" ? i.requestId.trim() : "";
			if (!a) return Y({ error: "Pedido inválido." }, 400);
			let o = await s.toggleTopicVote(a, r.userId);
			return o ? (o.voted && n?.waitUntil && G(t) && n.waitUntil((async () => {
				let e = await s.getTopicRequestById(a);
				e && e.userId !== r.userId && await K(t, [e.userId], {
					title: "¡Apoyaron tu pedido!",
					body: `${r.username} votó por «${e.title}» (${o.voteCount} ${o.voteCount === 1 ? "voto" : "votos"})`,
					url: "/?tab=requests",
					tag: `er-vote-${a}`
				});
			})().catch(() => void 0)), Y(o)) : Y({ error: "El pedido ya no existe." }, 404);
		}
		if (i === "/api/social/requests" && a === "DELETE") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para eliminar tu pedido." }, 401);
			let i = r.searchParams.get("id")?.trim();
			if (!i) return Y({ error: "Falta el ID del pedido." }, 400);
			let a = await s.deleteTopicRequest(i, n.userId);
			return a.deleted ? Y(a) : Y({ error: "No se pudo eliminar el pedido." }, 404);
		}
		return Y({ error: "Ruta social no encontrada." }, 404);
	}
	async function c(e, t) {
		try {
			let n = new TextEncoder().encode(`${e}|${t.slice(0, 16)}`), r = await crypto.subtle.digest("SHA-256", n);
			return Array.from(new Uint8Array(r)).map((e) => e.toString(16).padStart(2, "0")).join("").slice(0, 32);
		} catch {
			return "";
		}
	}
	function l(e) {
		return e.blockedReason === "underage" ? "Las salas y el chat en vivo están reservados exclusivamente para mayores de 18 años. Puedes seguir escuchando audios solo." : e.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo permanente y no puede crear ni entrar a salas ni al chat en vivo." : e.blockedReason === "sanctioned-temp" ? `Tu cuenta está en Modo Solo temporal (${et(e) || "activo"}). Puedes seguir escuchando audios por tu cuenta.` : "Debes confirmar que eres mayor de 18 años y aceptar las normas antes de usar las salas y el chat en vivo.";
	}
	async function u(e) {
		try {
			let t = new URLSearchParams();
			return t.set(up, e), (await fetch(lp, {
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
	if (i.startsWith("/api/club/")) {
		let o = J(t), s = X(e);
		if (i === "/api/club/ws-token" && a === "GET") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para conectarte en tiempo real." }, 401);
			let r = t.CLUB_LIVE_SECRET?.trim() || "";
			if (!r) return Y({ error: "Tiempo real no configurado." }, 503);
			let i = await o.getUserSafetyStatus(n.userId), a = 3e5, s = Date.now();
			return Y({
				token: await df(r, {
					uid: n.userId,
					name: n.username,
					adultOk: !!i.canUseVoice
				}, a, s),
				expiresAt: s + a
			});
		}
		if (i === "/api/club/feed" && a === "GET") {
			let n = await Q(e, t), i = r.searchParams.get("filter") === "following" ? "following" : "all", a = r.searchParams.get("userId")?.trim() || null, s = Number(r.searchParams.get("limit") || 25), c = Number.isFinite(s) ? Math.min(50, Math.max(1, s)) : 25, l = n ? await o.getSocialSummary(n.userId) : null, u = l?.followingIds ?? [], d = l?.hiddenUserIds ?? [];
			return Y({
				posts: await o.listClubPosts({
					viewerUserId: n?.userId ?? null,
					filter: i,
					targetUserId: a,
					followingIds: u,
					hiddenUserIds: d,
					limit: c
				}),
				filter: i,
				targetUserId: a
			});
		}
		if (i === "/api/club/posts" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Únete al Club para publicar en el muro." }, 401);
			if (!Z(`clubpost:${r.userId}:${s}`)) return Y({ error: "Demasiadas publicaciones seguidas. Espera un momento." }, 429);
			let i = await e.json().catch(() => null), a = typeof i?.body == "string" ? i.body.trim().slice(0, 420) : "", c = L(i?.stickerId) ? String(i?.stickerId).trim() : null, l = j(i?.gifUrl) ? String(i?.gifUrl).trim() : null;
			if (!a && !c && !l) return Y({ error: "Escribe un mensaje, sticker o GIF." }, 400);
			let u = "";
			if (a) {
				let e = A(a, 420);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en el muro." : e.blockedReason === "pii" ? "Por seguridad no publiques correos ni números de teléfono." : "Por favor mantén un lenguaje respetuoso en el Club." }, 400);
				u = e.cleaned;
			}
			let d = typeof i?.postType == "string" ? i.postType : "note", f = d === "share" || d === "minigame" || d === "activity" ? d : "note", p = typeof i?.episodeId == "string" && i.episodeId.trim() ? i.episodeId.trim().slice(0, 180) : null, m = typeof i?.episodeTitle == "string" && i.episodeTitle.trim() ? i.episodeTitle.trim().slice(0, 200) : null, h = i?.meta && typeof i.meta == "object" && !Array.isArray(i.meta) ? i.meta : null, g = (await o.getCommunityProfile({ userId: r.userId }))?.avatarSeed || B(r.userId), _ = await o.createClubPost({
				userId: r.userId,
				username: r.username,
				avatarSeed: g,
				body: u,
				stickerId: c,
				gifUrl: l,
				postType: f,
				episodeId: p,
				episodeTitle: m,
				meta: h
			}), v = {
				type: "post_created",
				post: _
			};
			return n?.waitUntil ? n.waitUntil(W(t, v)) : W(t, v), Y({
				ok: !0,
				post: _
			}, 201);
		}
		if (i === "/api/club/posts" && a === "DELETE") {
			let i = await Q(e, t);
			if (!i) return Y({ error: "Inicia sesión para eliminar tu publicación." }, 401);
			let a = r.searchParams.get("id")?.trim() || "";
			if (!a) return Y({ error: "Falta el id." }, 400);
			if (!await o.deleteClubPost(a, i.userId)) return Y({ error: "No puedes eliminar esta publicación." }, 404);
			let s = {
				type: "post_deleted",
				postId: a
			};
			return n?.waitUntil ? n.waitUntil(W(t, s)) : W(t, s), Y({
				ok: !0,
				postId: a
			});
		}
		if (i === "/api/club/posts/comments" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Únete al Club para comentar." }, 401);
			if (!Z(`clubcomm:${r.userId}:${s}`)) return Y({ error: "Demasiados comentarios seguidos. Espera un momento." }, 429);
			let i = await e.json().catch(() => null), a = typeof i?.postId == "string" ? i.postId.trim() : "", c = typeof i?.body == "string" ? i.body.trim().slice(0, 280) : "", l = L(i?.stickerId) ? String(i?.stickerId).trim() : null, u = j(i?.gifUrl) ? String(i?.gifUrl).trim() : null;
			if (!a || !c && !l && !u) return Y({ error: "Escribe un comentario, sticker o GIF." }, 400);
			let d = "";
			if (c) {
				let e = A(c, 280);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos." : e.blockedReason === "pii" ? "Por seguridad no publiques correos ni teléfonos." : "Por favor mantén un lenguaje respetuoso." }, 400);
				d = e.cleaned;
			}
			let f = (await o.getCommunityProfile({ userId: r.userId }))?.avatarSeed || B(r.userId), p = await o.createClubPostComment({
				postId: a,
				userId: r.userId,
				username: r.username,
				avatarSeed: f,
				body: d,
				stickerId: l,
				gifUrl: u
			});
			if (!p) return Y({ error: "Publicación no encontrada." }, 404);
			let m = {
				type: "comment_created",
				comment: p.comment
			};
			if (n?.waitUntil ? n.waitUntil(W(t, m)) : W(t, m), p.postOwnerId && p.postOwnerId !== r.userId) {
				let e = K(t, [p.postOwnerId], {
					title: `${r.username} comentó tu publicación`,
					body: d || "Te envió un sticker en el Club.",
					url: "/?tab=community",
					tag: `er-club-comment-${p.comment.id}`
				});
				n?.waitUntil && n.waitUntil(e);
			}
			return Y({
				ok: !0,
				comment: p.comment
			}, 201);
		}
		if (i === "/api/club/posts/comments" && a === "DELETE") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión." }, 401);
			let i = r.searchParams.get("id")?.trim() || "";
			return i ? await o.deleteClubPostComment(i, n.userId) ? Y({
				ok: !0,
				commentId: i
			}) : Y({ error: "No encontrado." }, 404) : Y({ error: "Falta id." }, 400);
		}
		if (i === "/api/club/posts/reactions" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Únete al Club para reaccionar." }, 401);
			if (!Z(`clubreact:${r.userId}:${s}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let i = await e.json().catch(() => null), a = typeof i?.postId == "string" ? i.postId.trim() : "", c = i?.reaction;
			if (!a || !oa(c)) return Y({ error: "Reacción inválida." }, 400);
			let l = await o.toggleClubPostReaction(a, r.userId, c), u = {
				type: "reaction_updated",
				postId: l.postId,
				reactions: l.reactions
			};
			return n?.waitUntil ? n.waitUntil(W(t, u)) : W(t, u), Y(l);
		}
		if (i === "/api/club/shares" && a === "GET") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Únete al Club para ver tus audios recibidos." }, 401);
			let r = await o.listHiddenUserIds(n.userId);
			return Y(await o.listDirectAudioShares(n.userId, r, 50));
		}
		if (i === "/api/club/shares" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Únete al Club para enviar audios a otros oyentes." }, 401);
			if (!Z(`clubshare:${r.userId}:${s}`)) return Y({ error: "Demasiados envíos seguidos. Espera un momento." }, 429);
			let i = await e.json().catch(() => null), a = Array.isArray(i?.toUserIds) ? i.toUserIds : typeof i?.toUserId == "string" ? [i.toUserId] : [], c = Array.from(new Set(a.filter((e) => typeof e == "string" && e.trim().length > 0).map((e) => e.trim()).filter((e) => e !== r.userId))).slice(0, 5), l = typeof i?.episodeId == "string" ? i.episodeId.trim().slice(0, 180) : "", u = typeof i?.episodeTitle == "string" ? i.episodeTitle.trim().slice(0, 200) : "", d = typeof i?.sagaId == "string" && i.sagaId.trim() ? i.sagaId.trim().slice(0, 160) : null, f = typeof i?.message == "string" ? N(i.message.trim().slice(0, 220)) ?? "" : "", p = L(i?.stickerId) ? String(i?.stickerId).trim() : null;
			if (c.length === 0 || !l || !u) return Y({ error: "Elige al menos un amigo y un audio válido." }, 400);
			let m = (await o.getCommunityProfile({ userId: r.userId }))?.avatarSeed || B(r.userId), h = [], g = [];
			for (let e of c) {
				if ((await o.listHiddenUserIds(e)).includes(r.userId)) continue;
				let i = await o.createDirectAudioShare({
					fromUserId: r.userId,
					fromUsername: r.username,
					fromAvatarSeed: m,
					toUserId: e,
					episodeId: l,
					episodeTitle: u,
					sagaId: d,
					message: f,
					stickerId: p
				});
				h.push(i), g.push(e);
				let a = {
					type: "direct_share",
					targetUserId: e,
					share: i
				};
				n?.waitUntil ? n.waitUntil(W(t, a)) : W(t, a);
			}
			if (g.length > 0) {
				let e = K(t, g, {
					title: `${r.username} te compartió un audio`,
					body: f ? `«${u}» — ${f}` : `Escucha «${u}» en EnResumido`,
					url: `/?ep=${encodeURIComponent(l)}`,
					episodeId: l,
					tag: `er-share-${l}-${r.userId}`
				});
				n?.waitUntil && n.waitUntil(e);
			}
			return Y({
				ok: !0,
				sentCount: h.length,
				shares: h
			}, 201);
		}
		if (i === "/api/club/shares/read" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión." }, 401);
			let r = await e.json().catch(() => null), i = Array.isArray(r?.shareIds) ? r.shareIds.filter((e) => typeof e == "string") : void 0;
			return await o.markDirectAudioSharesRead(n.userId, i), Y({ ok: !0 });
		}
		if (i === "/api/club/chat" && a === "GET") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Únete al Club para entrar al Chat Global." }, 401);
			let [r, i, a] = await Promise.all([
				o.listHiddenUserIds(n.userId),
				o.getUserSafetyStatus(n.userId),
				o.getLiveListenersByEpisode()
			]);
			return Y({
				messages: await o.listGlobalChatMessages({
					viewerUserId: n.userId,
					hiddenUserIds: r,
					limit: 80
				}),
				onlineCount: Object.values(a).reduce((e, t) => e + Number(t || 0), 0),
				canChat: i.canUseVoice,
				blockedReason: i.blockedReason
			});
		}
		if (i === "/api/club/chat" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Únete al Club para enviar mensajes." }, 401);
			if (!Z(`clubchat:${r.userId}:${s}`)) return Y({ error: "Demasiados mensajes seguidos. Espera un momento." }, 429);
			let i = await o.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return Y({
				error: i.blockedReason === "underage" ? "El Chat Global está reservado para mayores de 18 años." : i.blockedReason === "sanctioned-temp" || i.blockedReason === "sanctioned-permanent" ? "Tu cuenta está en Modo Solo temporalmente por reportes de la comunidad." : "Confirma tu edad (+18) y normas de convivencia para entrar al Chat Global.",
				blockedReason: i.blockedReason
			}, 403);
			let a = await e.json().catch(() => null), c = typeof a?.body == "string" ? a.body.trim().slice(0, 320) : "", l = L(a?.stickerId) ? String(a?.stickerId).trim() : null, u = j(a?.gifUrl) ? String(a?.gifUrl).trim() : null;
			if (!c && !l && !u) return Y({ error: "Escribe un mensaje o elige un sticker/GIF." }, 400);
			let d = Date.now(), f = tp.get(r.userId);
			if (f && d - f.at < 1500) return Y({ error: "Espera un momento antes de enviar otro mensaje." }, 429);
			if (f && c && f.body === c && d - f.at < 15e3) return Y({ error: "No repitas el mismo mensaje seguido." }, 429);
			let p = "";
			if (c) {
				let e = A(c, 320);
				if (!e.ok) return Y({ error: e.blockedReason === "spam" ? "No se permiten enlaces externos en el Chat Global." : e.blockedReason === "pii" ? "Por seguridad no compartas correos ni teléfonos en el chat." : "Tu mensaje fue bloqueado por lenguaje ofensivo. Mantengamos el respeto." }, 400);
				p = e.cleaned;
			}
			let m = (await o.getCommunityProfile({ userId: r.userId }))?.avatarSeed || B(r.userId), h = await o.createGlobalChatMessage({
				userId: r.userId,
				username: r.username,
				avatarSeed: m,
				body: p,
				stickerId: l,
				gifUrl: u,
				replyToId: typeof a?.replyToId == "string" ? a.replyToId.trim() : null,
				replyToUsername: typeof a?.replyToUsername == "string" ? a.replyToUsername.trim() : null,
				replyToBody: typeof a?.replyToBody == "string" ? a.replyToBody.trim() : null,
				episodeId: typeof a?.episodeId == "string" ? a.episodeId.trim() : null,
				episodeTitle: typeof a?.episodeTitle == "string" ? a.episodeTitle.trim() : null
			});
			tp.set(r.userId, {
				at: d,
				body: c
			});
			let g = {
				type: "chat_message_created",
				message: h
			};
			return n?.waitUntil ? n.waitUntil(W(t, g)) : W(t, g), Y({
				ok: !0,
				message: h
			}, 201);
		}
		if (i === "/api/club/chat" && a === "DELETE") {
			let i = await Q(e, t);
			if (!i) return Y({ error: "Inicia sesión." }, 401);
			let a = r.searchParams.get("id")?.trim() || "";
			if (!a) return Y({ error: "Falta id." }, 400);
			let s = R(i.username);
			if (!await o.deleteGlobalChatMessage(a, i.userId, s)) return Y({ error: "No puedes borrar este mensaje." }, 404);
			let c = {
				type: "chat_message_deleted",
				messageId: a
			};
			return n?.waitUntil ? n.waitUntil(W(t, c)) : W(t, c), Y({
				ok: !0,
				messageId: a
			});
		}
		if (i === "/api/club/chat/reactions" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Únete al Club para reaccionar." }, 401);
			if (!Z(`clubchatreact:${r.userId}:${s}`)) return Y({ error: "Demasiadas reacciones seguidas. Espera un momento." }, 429);
			let i = await e.json().catch(() => null), a = typeof i?.messageId == "string" ? i.messageId.trim() : "", c = i?.reaction;
			if (!a || !oa(c)) return Y({ error: "Reacción inválida." }, 400);
			let l = await o.toggleGlobalChatReaction(a, r.userId, c), u = {
				type: "chat_reaction_updated",
				messageId: l.messageId,
				reactions: l.reactions
			};
			return n?.waitUntil ? n.waitUntil(W(t, u)) : W(t, u), Y(l);
		}
	}
	if (i === "/api/stickers/search" && a === "GET") {
		if (!Z(`stickers:${X(e)}`)) return Y({ error: "Demasiadas búsquedas seguidas. Espera un momento." }, 429);
		let n = t.GIPHY_API_KEY?.trim() || "";
		if (!n) return Y({
			items: [],
			configured: !1
		});
		let i = r.searchParams.get("type") === "gifs" ? "gifs" : "stickers", a = (r.searchParams.get("q") || "").trim().slice(0, 50), o = `${i}:${a.toLowerCase()}`, s = ep.get(o);
		if (s && s.expiresAt > Date.now()) return Y({
			items: s.items,
			cached: !0
		});
		let c = a ? `https://api.giphy.com/v1/${i}/search?api_key=${encodeURIComponent(n)}&q=${encodeURIComponent(a)}&limit=18&rating=pg&lang=es` : `https://api.giphy.com/v1/${i}/trending?api_key=${encodeURIComponent(n)}&limit=18&rating=pg`;
		try {
			let e = await fetch(c, { headers: { Accept: "application/json" } });
			if (!e.ok) return Y({ items: [] });
			let t = ((await e.json()).data ?? []).map((e) => {
				let t = e.images?.fixed_width_small?.url || e.images?.fixed_width?.url || e.images?.preview_gif?.url || "", n = e.images?.fixed_width?.url || e.images?.downsized_medium?.url || t;
				return !j(t) || !j(n) ? null : {
					id: String(e.id || ""),
					title: String(e.title || "Sticker").slice(0, 80),
					previewUrl: t,
					url: n,
					width: Number(e.images?.fixed_width?.width || 200),
					height: Number(e.images?.fixed_width?.height || 200)
				};
			}).filter((e) => !!e);
			if (ep.set(o, {
				items: t,
				expiresAt: Date.now() + 6e4
			}), ep.size > 120) {
				let e = ep.keys().next().value;
				e && ep.delete(e);
			}
			return Y({ items: t });
		} catch {
			return Y({ items: [] });
		}
	}
	if (i === "/api/minigames" && a === "GET") {
		let n = J(t), i = await Q(e, t);
		if (r.searchParams.get("summary") === "1") {
			let [e, t] = await Promise.all([n.listEpisodeMinigameRecords(), i ? n.listUserMinigameScores(i.userId) : Promise.resolve({})]);
			return Y({
				availableEpisodeIds: Object.values(e).filter((e) => e.status === "ready").map((e) => e.episodeId),
				myScores: t
			});
		}
		let a = r.searchParams.get("episodeId")?.trim() || "";
		if (!a) return Y({ error: "Parámetro episodeId requerido." }, 400);
		let [o, s, c] = await Promise.all([
			n.getEpisodeMinigame(a),
			n.getEpisodeMinigameLeaderboard(a, 10),
			i ? n.listUserMinigameScores(i.userId) : Promise.resolve({})
		]);
		return Y({
			episodeId: a,
			minigame: o,
			leaderboard: s,
			myScore: c[a] ?? null
		});
	}
	if (i === "/api/minigames/score" && a === "POST") {
		let r = await Q(e, t);
		if (!r) return Y({ error: "Únete al Club para guardar tu puntaje." }, 401);
		let i = await e.json().catch(() => null), a = typeof i?.episodeId == "string" ? i.episodeId.trim().slice(0, 180) : "", o = typeof i?.score == "number" ? Math.floor(i.score) : -1, s = typeof i?.maxScore == "number" ? Math.floor(i.maxScore) : 0, c = typeof i?.bestStreak == "number" ? Math.floor(i.bestStreak) : 0;
		if (!a || o < 0 || s < 1 || s > 20) return Y({ error: "Puntaje inválido." }, 400);
		let l = J(t), [u, d, f, p, m, h] = await Promise.all([
			l.saveEpisodeMinigameScore({
				episodeId: a,
				userId: r.userId,
				username: r.username,
				score: o,
				maxScore: s,
				bestStreak: c
			}),
			l.getEpisodeMinigameLeaderboard(a, 10),
			l.getUserMinigameStats(r.userId),
			l.getCommunityProfile({ userId: r.userId }),
			l.getPublicUserStats({ userId: r.userId }),
			l.getCommunityGrowthStats(r.userId)
		]), { level: g, badges: _ } = sf({
			listenedCount: m?.recommendedEpisodeIds?.length ?? 0,
			streakDays: p?.streakDays ?? 0,
			minigamesPlayed: f.minigamesPlayed,
			perfectScores: f.perfectScores,
			clubPostsCount: f.clubPostsCount,
			commentsCount: m?.commentsCount ?? 0,
			sharesSentCount: f.sharesSentCount,
			referralsCount: h.myReferralCount,
			isHost: R(r.username)
		}), v = {
			type: "minigame_score",
			episodeId: a,
			entry: u.entry
		};
		return n?.waitUntil ? n.waitUntil(W(t, v)) : W(t, v), Y({
			ok: !0,
			entry: u.entry,
			isNewBest: u.isNewBest,
			leaderboard: d,
			level: g,
			badges: _
		});
	}
	if (i.startsWith("/api/rooms/")) {
		let o = J(t), s = X(e);
		if (i === "/api/rooms/invite" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Inicia sesión para invitar oyentes." }, 401);
			if (!Z(`roominv:${r.userId}:${s}`)) return Y({ error: "Espera un momento antes de enviar más invitaciones." }, 429);
			let i = await $(e), a = P(typeof i?.roomId == "string" ? i.roomId : null), c = V(i?.episodeId), u = ls(i?.episodeTitle), d = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "";
			if (!a) return Y({ error: "Código de sala inválido." }, 400);
			if (!c) return Y({ error: "Episodio inválido." }, 400);
			if (!d || d.length > 120) return Y({ error: "Usuario destino inválido." }, 400);
			if (d === r.userId) return Y({ error: "No puedes invitarte a ti mismo." }, 400);
			let f = await o.getUserSafetyStatus(r.userId);
			if (!f.canUseVoice) return Y({
				error: l(f),
				blockedReason: f.blockedReason
			}, 403);
			if (await o.isBlockedBetween(r.userId, d)) return Y({ error: "No puedes invitar a este usuario." }, 403);
			let p = await o.getUserSafetyStatus(d);
			if (p.blockedReason === "underage" || p.blockedReason === "sanctioned-temp" || p.blockedReason === "sanctioned-permanent") return Y({ error: "Este oyente no tiene habilitadas las salas ni el chat en vivo en este momento." }, 403);
			let m = (await o.getCommunityProfile({ userId: r.userId }).catch(() => null))?.avatarSeed || B(r.userId || r.username), h = await o.createRoomInvite({
				roomId: a,
				episodeId: c,
				episodeTitle: u || "un resumen",
				fromUserId: r.userId,
				fromUsername: r.username,
				fromAvatarSeed: m,
				toUserId: d
			}), g = (await o.listPushSubscriptionsByUserIds([d])).filter((e) => e.socialEnabled !== !1).length > 0;
			if (g && G(t)) {
				let e = K(t, [d], {
					title: "🎧 Te invitaron a escuchar juntos",
					body: `${r.username} quiere escuchar «${u || "un resumen"}» contigo en vivo.`,
					url: `/?ep=${encodeURIComponent(c)}&room=${encodeURIComponent(a)}&inv=${encodeURIComponent(h.id)}`,
					episodeId: c,
					tag: `er-room-${a}`
				}).catch(() => void 0);
				n?.waitUntil ? n.waitUntil(e) : await e;
			}
			return Y({
				ok: !0,
				invite: h,
				targetHasPush: g
			}, 201);
		}
		if (i === "/api/rooms/invites" && a === "GET") {
			let n = await Q(e, t);
			return n ? Y({ invites: await o.listPendingRoomInvites(n.userId) }) : Y({ error: "Inicia sesión para ver tus invitaciones." }, 401);
		}
		if (i === "/api/rooms/invites/respond" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para responder a la invitación." }, 401);
			if (!Z(`roomresp:${n.userId}:${s}`)) return Y({ error: "Demasiadas acciones seguidas. Espera un momento." }, 429);
			let r = await $(e), i = typeof r?.inviteId == "string" ? r.inviteId.trim() : "", a = r?.action === "accept" || r?.action === "decline" ? r.action : null;
			if (!i || i.length > 80) return Y({ error: "Invitación inválida." }, 400);
			if (!a) return Y({ error: "Acción inválida." }, 400);
			let c = a === "accept" ? "accepted" : "declined", l = await o.respondRoomInvite(i, n.userId, c);
			return l ? Y({
				ok: !0,
				invite: l
			}) : Y({ error: "Invitación no encontrada." }, 404);
		}
		if (i === "/api/rooms/public" && a === "GET") {
			let n = await Q(e, t);
			if (n) return (await o.getUserSafetyStatus(n.userId)).blockedReason === "underage" ? Y({ rooms: [] }) : Y({ rooms: await o.listActivePublicRooms(n.userId) });
			let r = await o.listActivePublicRooms(null);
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
		if (i === "/api/rooms/public" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para abrir una sala pública." }, 401);
			if (!Z(`pubroom:${n.userId}:${s}`)) return Y({ error: "Demasiadas actualizaciones. Espera un momento." }, 429);
			let r = await o.getUserSafetyStatus(n.userId);
			if (!r.canUseVoice) return Y({
				error: l(r),
				blockedReason: r.blockedReason
			}, 403);
			let i = await $(e), a = P(typeof i?.roomId == "string" ? i.roomId : null), c = V(i?.episodeId), u = ls(i?.episodeTitle), d = function(e) {
				return typeof e == "string" ? e.replace(/\s+/g, " ").trim().slice(0, 70) : "";
			}(i?.topic), f = Number.isFinite(Number(i?.peerCount)) ? Number(i?.peerCount) : 1, p = !!i?.isLocked;
			if (!a || !c) return Y({ error: "Datos de sala inválidos." }, 400);
			let m = (await o.getCommunityProfile({ userId: n.userId }).catch(() => null))?.avatarSeed || B(n.userId || n.username);
			return Y({
				ok: !0,
				room: await o.upsertPublicRoom({
					roomId: a,
					hostUserId: n.userId,
					hostUsername: n.username,
					hostAvatarSeed: m,
					episodeId: c,
					episodeTitle: u || "EnResumido",
					topic: d,
					peerCount: f,
					isLocked: p
				})
			});
		}
		if (i === "/api/rooms/public" && a === "DELETE") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para cerrar tu sala." }, 401);
			let i = P(r.searchParams.get("roomId"));
			return i ? (await o.closePublicRoom(i, n.userId), Y({ ok: !0 })) : Y({ error: "Código de sala inválido." }, 400);
		}
		if (i === "/api/rooms/chat-notify" && a === "POST") {
			let r = await Q(e, t);
			if (!r) return Y({ error: "Inicia sesión para enviar avisos de sala." }, 401);
			if (!Z(`roomchat:${r.userId}:${s}`)) return Y({ error: "Demasiados avisos seguidos. Espera un momento." }, 429);
			let i = await o.getUserSafetyStatus(r.userId);
			if (!i.canUseVoice) return Y({
				error: l(i),
				blockedReason: i.blockedReason
			}, 403);
			let a = await $(e), c = P(typeof a?.roomId == "string" ? a.roomId : null);
			if (!c) return Y({ error: "Código de sala inválido." }, 400);
			let u = V(a?.episodeId) ?? "", d = ls(a?.episodeTitle) || "tu sala en vivo", f = N(a?.messagePreview);
			if (!f) return Y({ error: "Mensaje inválido." }, 400);
			let p = f.length > 110 ? `${f.slice(0, 107).trimEnd()}...` : f, m = Array.isArray(a?.recipientUserIds) ? a.recipientUserIds : [], h = [], g = /* @__PURE__ */ new Set();
			for (let e of m) {
				if (typeof e != "string") continue;
				let t = e.trim();
				if (!(!t || t.length > 120 || t === r.userId || g.has(t)) && (g.add(t), h.push(t), h.length >= 50)) break;
			}
			if (h.length === 0) return Y({
				ok: !0,
				notified: 0
			});
			let _ = (await Promise.all(h.map(async (e) => await o.isBlockedBetween(r.userId, e) ? null : e))).filter((e) => !!e);
			if (_.length > 0 && G(t)) {
				let e = u ? `/?ep=${encodeURIComponent(u)}&room=${encodeURIComponent(c)}` : `/?room=${encodeURIComponent(c)}`, i = K(t, _, {
					title: `💬 ${r.username} en Sala ${c}`,
					body: `«${p}» · ${d}`,
					url: e,
					episodeId: u || void 0,
					tag: `er-room-chat-${c}`
				}).catch(() => void 0);
				n?.waitUntil ? n.waitUntil(i) : await i;
			}
			return Y({
				ok: !0,
				notified: _.length
			});
		}
		return Y({ error: "Ruta de sala no encontrada." }, 404);
	}
	if (i.startsWith("/api/safety/")) {
		let r = J(t), o = X(e);
		if (i === "/api/safety/status" && a === "GET") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para ver tu estado de seguridad." }, 401);
			let [i, a] = await Promise.all([r.getUserSafetyStatus(n.userId), r.listBlockedUsers(n.userId)]);
			return Y({
				safety: i,
				blockedUsers: a,
				isAdmin: R(n.username)
			});
		}
		if (i === "/api/safety/consent" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para verificar tu edad." }, 401);
			if (!Z(`consent:${n.userId}:${o}`)) return Y({ error: "Espera un momento antes de volver a intentar." }, 429);
			let i = await $(e), a = Number(i?.birthYear), s = Number(i?.birthMonth), l = Number(i?.birthDay), u = !!i?.acceptTerms, d = le(a, s, l);
			if (d === null) return Y({ error: "Ingresa una fecha de nacimiento válida." }, 400);
			let f = d >= 18;
			if (f && !u) return Y({ error: "Debes confirmar tu mayoría de edad y aceptar las normas de convivencia." }, 400);
			let p = await c(o, lr(t.LOYVERSE_API_TOKEN || "enresumido")), m = e.headers.get("User-Agent") ?? "", h = await r.saveSafetyConsent({
				userId: n.userId,
				isAdult: f,
				birthYear: a,
				birthMonth: s,
				birthDay: l,
				termsVersion: ie,
				ipHash: p,
				userAgent: m
			});
			return h.ok ? Y({
				ok: !0,
				safety: h.safety
			}) : Y({ error: h.error }, 403);
		}
		if (i === "/api/safety/block" && a === "POST") {
			let n = await Q(e, t);
			if (!n) return Y({ error: "Inicia sesión para bloquear usuarios." }, 401);
			if (!Z(`block:${n.userId}:${o}`)) return Y({ error: "Espera un momento antes de continuar." }, 429);
			let i = await $(e), a = typeof i?.targetUserId == "string" ? i.targetUserId.trim() : "", s = i?.action === "unblock" ? "unblock" : "block", c = typeof i?.reason == "string" ? i.reason.trim().slice(0, 80) : "";
			return !a || a.length > 120 ? Y({ error: "Usuario inválido." }, 400) : a === n.userId ? Y({ error: "No puedes bloquearte a ti mismo." }, 400) : s === "unblock" ? (await r.unblockUser(n.userId, a), Y({
				ok: !0,
				blocked: !1
			})) : (await r.blockUser(n.userId, a, c), Y({
				ok: !0,
				blocked: !0
			}));
		}
		if (i === "/api/safety/report" && a === "POST") {
			let i = await Q(e, t);
			if (!i) return Y({ error: "Inicia sesión para reportar usuarios." }, 401);
			if (!Z(`report:${i.userId}:${o}`)) return Y({ error: "Demasiados reportes seguidos. Espera un momento." }, 429);
			let a = await $(e), s = typeof a?.targetUserId == "string" ? a.targetUserId.trim() : "", c = typeof a?.targetUsername == "string" ? a.targetUsername.replace(/\s+/g, " ").trim().slice(0, 40) : "Oyente", l = a?.reason, d = function(e) {
				return typeof e == "string" ? e.replace(/\r\n/g, " ").replace(/\s+/g, " ").trim().slice(0, 240) : "";
			}(a?.details), f = P(typeof a?.roomId == "string" ? a.roomId : null), p = V(a?.episodeId);
			if (!s || s.length > 120) return Y({ error: "Usuario a reportar inválido." }, 400);
			if (s === i.userId) return Y({ error: "No puedes reportarte a ti mismo." }, 400);
			if (!function(e) {
				return typeof e == "string" && ce.has(e);
			}(l)) return Y({ error: "Selecciona un motivo de reporte válido." }, 400);
			let m = await r.createUserReport({
				reporterId: i.userId,
				reporterUsername: i.username,
				reportedUserId: s,
				reportedUsername: c || "Oyente",
				reason: l,
				details: d,
				roomId: f,
				episodeId: p
			}), h = function(e) {
				let t = function(e) {
					return !!F.find((t) => t.id === e)?.highPriority;
				}(e.reasonId) ? "[PRIORIDAD ALTA - MENOR DE 18 / GRAVE]" : "[REPORTE DE ABUSO +18]", n = e.request.cf ?? {}, r = typeof n.country == "string" ? n.country : "N/A", i = typeof n.city == "string" ? n.city : "N/A";
				return [
					`=== ${t} ===`,
					`Report ID: ${e.reportId}`,
					`Fecha (UTC): ${(/* @__PURE__ */ new Date()).toISOString()}`,
					`Reportado: @${e.reportedUsername} (ID: ${e.reportedUserId})`,
					`Reporta: @${e.reporterUsername} (ID: ${e.reporterId})`,
					`Motivo: ${function(e) {
						return F.find((t) => t.id === e)?.label ?? "Otro motivo";
					}(e.reasonId)} (${e.reasonId})`,
					`Detalles: ${e.details ? q(e.details) : "(sin nota adicional)"}`,
					`Sala: ${e.roomId || "N/A"} | Episodio: ${e.episodeId || "N/A"}`,
					`Reportes únicos en ventana: ${e.uniqueReportersInWindow}/10 (Histórico: ${e.totalUniqueReporters})`,
					`Sanción automática: ${e.sanctionTriggered ? `ACTIVADA → Modo Solo (${e.sanctionDurationLabel})` : "Aún no alcanzada"}`,
					"Auto-ocultado: Sí (bloqueo automático aplicado al reportar)",
					`País/Ciudad CF: ${r} / ${i}`
				].join("\n");
			}({
				reportId: m.reportId,
				reporterUsername: i.username,
				reporterId: i.userId,
				reportedUsername: c || "Oyente",
				reportedUserId: s,
				reasonId: l,
				details: d,
				roomId: f,
				episodeId: p,
				uniqueReportersInWindow: m.uniqueReportersInWindow,
				totalUniqueReporters: m.totalUniqueReporters,
				sanctionTriggered: m.sanctionTriggered,
				sanctionDurationLabel: m.sanctionDurationLabel,
				request: e
			}), g = !1;
			return t.DISABLE_BUG_FORWARDING ? g = !0 : n?.waitUntil ? (n.waitUntil(u(h).then(() => void 0)), g = !0) : g = await u(h), Y({
				ok: !0,
				reportId: m.reportId,
				autoBlocked: m.autoBlocked,
				uniqueReportersInWindow: m.uniqueReportersInWindow,
				sanctionTriggered: m.sanctionTriggered,
				sanctionDurationLabel: m.sanctionDurationLabel,
				forwarded: g,
				...t.DISABLE_BUG_FORWARDING ? { preview: h } : {}
			}, 201);
		}
		return Y({ error: "Ruta de seguridad no encontrada." }, 404);
	}
	if (i.startsWith("/api/admin/")) {
		let n = await Q(e, t);
		if (!n) return Y({ error: "Autenticación requerida." }, 401);
		if (!R(n.username)) return Y({ error: "Acceso exclusivo para administración." }, 403);
		let r = J(t);
		if (i === "/api/admin/reports" && a === "GET") return Y({ reports: await r.listRecentReportsForAdmin(60) });
		if (i === "/api/admin/sanction" && a === "POST") {
			let t = await $(e), n = typeof t?.targetUserId == "string" ? t.targetUserId.trim() : "", i = t?.mode, a = typeof t?.reason == "string" && t.reason.trim() ? t.reason.trim().slice(0, 180) : "Acción de moderación manual";
			return !n || n.length > 120 ? Y({ error: "Usuario inválido." }, 400) : i !== "solo-30d" && i !== "solo-60d" && i !== "permanent" && i !== "clear" ? Y({ error: "Modo de sanción inválido." }, 400) : Y({
				ok: !0,
				safety: await r.applyAdminSanction(n, i, a)
			});
		}
		return Y({ error: "Ruta de administración no encontrada." }, 404);
	}
	if (i === "/api/account/taste") {
		let n = await Q(e, t);
		if (!n) return Y({ error: "Inicia sesión para sincronizar tus gustos." }, 401);
		let r = J(t);
		if (a === "GET") {
			let e = await r.getUserTasteProfile(n.userId);
			return Y({ profile: e ? JSON.parse(e) : null });
		}
		if (a === "POST") {
			let t = X(e);
			if (!Z(`taste:${n.userId}:${t}`)) return Y({ error: "Demasiadas sincronizaciones seguidas." }, 429);
			let i = us((await $(e))?.profile);
			return i ? (await r.saveUserTasteProfile(n.userId, i), Y({ ok: !0 })) : Y({ error: "Perfil de gustos inválido." }, 400);
		}
		return Y({ error: "Método no permitido." }, 405);
	}
	if (!o) return i.startsWith("/api/auth/") || i.startsWith("/api/account/") ? Y({ error: "El servicio de cuentas no está disponible en este momento." }, 503) : Y({ error: "Ruta API no encontrada." }, 404);
	let d = lr(o, t.SESSION_SECRET);
	try {
		if (i === "/api/auth/continue" && a === "POST") {
			let n = await $(e);
			if (!n) return Y({ error: "Solicitud inválida." }, 400);
			let r = ot(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!st(r)) return Y({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!ut(i)) return Y({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = ct(r), l = `cont:${X(e)}:${a}`;
			if (!ug(l)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let u = lt(r), f = await ta(o, u);
			if (f) {
				if (!await cr(i, f.customer_code)) return Y({ error: `Ese nombre ya está en uso. Si es tu cuenta revisa tus 4 dígitos, o prueba con otro nombre (ej. ${r.replace(/\s+/g, "").slice(0, 18)}24).` }, 401);
				dg(l);
				let e = await dr({
					cid: f.id,
					u: a,
					name: f.name,
					exp: Date.now() + nr * 1e3
				}, d);
				return await J(t).upsertCommunityProfile({
					userId: f.id,
					username: f.name
				}).catch(() => void 0), Y({
					user: e_(f),
					created: !1
				}, 200, { setCookie: ri(e, s) });
			}
			let p = t_(n.initialHistory), m = await ra(o, {
				name: r,
				email: u,
				customer_code: await sr(i),
				note: rn(p),
				total_points: p.listened.length
			});
			dg(l);
			let h = await dr({
				cid: m.id,
				u: a,
				name: m.name,
				exp: Date.now() + nr * 1e3
			}, d), g = J(t);
			await g.upsertCommunityProfile({
				userId: m.id,
				username: m.name
			}).catch(() => void 0);
			let _ = typeof n.referralCode == "string" ? n.referralCode.trim().slice(0, 40) : "";
			if (_) {
				let t = await c(X(e), d);
				await g.recordReferral({
					referrerCode: _,
					invitedUserId: m.id,
					invitedUsername: m.name,
					ipHash: t
				}).catch(() => void 0);
			}
			return Y({
				user: e_(m),
				created: !0
			}, 201, { setCookie: ri(h, s) });
		}
		if (i === "/api/auth/register" && a === "POST") {
			let n = await $(e);
			if (!n) return Y({ error: "Solicitud inválida." }, 400);
			let r = ot(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!st(r)) return Y({ error: "El nombre de usuario debe tener entre 3 y 24 caracteres." }, 400);
			if (!ut(i)) return Y({ error: "La clave debe ser de exactamente 4 dígitos." }, 400);
			let a = ct(r), l = `reg:${X(e)}:${a}`;
			if (!ug(l)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let u = lt(r);
			if (await ta(o, u)) return Y({ error: "Ese nombre de usuario ya está registrado. Inicia sesión con tu clave." }, 409);
			let f = t_(n.initialHistory), p = await ra(o, {
				name: r,
				email: u,
				customer_code: await sr(i),
				note: rn(f),
				total_points: f.listened.length
			});
			dg(l);
			let m = await dr({
				cid: p.id,
				u: a,
				name: p.name,
				exp: Date.now() + nr * 1e3
			}, d), h = J(t);
			await h.upsertCommunityProfile({
				userId: p.id,
				username: p.name
			}).catch(() => void 0);
			let g = typeof n.referralCode == "string" ? n.referralCode.trim().slice(0, 40) : "";
			if (g) {
				let t = await c(X(e), d);
				await h.recordReferral({
					referrerCode: g,
					invitedUserId: p.id,
					invitedUsername: p.name,
					ipHash: t
				}).catch(() => void 0);
			}
			return Y({ user: e_(p) }, 201, { setCookie: ri(m, s) });
		}
		if (i === "/api/auth/login" && a === "POST") {
			let n = await $(e);
			if (!n) return Y({ error: "Solicitud inválida." }, 400);
			let r = ot(String(n.username ?? "")), i = typeof n.pin == "string" ? n.pin.trim() : "";
			if (!st(r) || !ut(i)) return Y({ error: "Usuario o clave incorrectos." }, 401);
			let a = ct(r), c = `login:${X(e)}:${a}`;
			if (!ug(c)) return Y({ error: "Demasiados intentos. Espera unos minutos antes de reintentar." }, 429);
			let l = await ta(o, lt(r)), u = l ? await cr(i, l.customer_code) : !1;
			if (!l || !u) return Y({ error: "Usuario o clave incorrectos." }, 401);
			dg(c);
			let f = await dr({
				cid: l.id,
				u: a,
				name: l.name,
				exp: Date.now() + nr * 1e3
			}, d);
			return await J(t).upsertCommunityProfile({
				userId: l.id,
				username: l.name
			}).catch(() => void 0), Y({ user: e_(l) }, 200, { setCookie: ri(f, s) });
		}
		if (i === "/api/account/me" && a === "GET") {
			let n = ni(e.headers.get("cookie"));
			if (!n) return Y({
				authenticated: !1,
				user: null
			});
			let r = await ei(n, d);
			if (!r) return Y({
				authenticated: !1,
				user: null
			}, 200, { setCookies: ii(s) });
			let i = await na(o, r.cid);
			return i ? (await J(t).upsertCommunityProfile({
				userId: i.id,
				username: i.name,
				markActive: !1
			}).catch(() => void 0), Y({
				authenticated: !0,
				user: e_(i)
			})) : Y({
				authenticated: !1,
				user: null
			}, 200, { setCookies: ii(s) });
		}
		if (i === "/api/account/sync" && a === "POST") {
			let n = ni(e.headers.get("cookie")), r = n ? await ei(n, d) : null;
			if (!r) return Y({ error: "Sesión no válida o expirada." }, 401);
			let i = await $(e);
			if (!i) return Y({ error: "Solicitud inválida." }, 400);
			let a = await na(o, r.cid);
			if (!a) return Y({ error: "La cuenta ya no existe." }, 401, { setCookies: ii(s) });
			let c = an(a.note), l = Array.isArray(i.listened) ? on(c.listened, dt(i.listened)) : c.listened, u = Array.isArray(i.downloaded) ? on(c.downloaded, dt(i.downloaded)) : c.downloaded, f = Array.isArray(i.saved) ? dt(i.saved) : c.saved, p = +(i.incrementPoints === 1), m = typeof a.total_points == "number" && Number.isFinite(a.total_points) ? Math.max(0, Math.round(a.total_points)) : c.listened.length, h = Math.max(m + p, l.length), g = rn({
				listened: l,
				saved: f,
				downloaded: u
			}), _ = await ra(o, {
				id: a.id,
				name: a.name,
				email: a.email || lt(a.name),
				customer_code: a.customer_code,
				note: g,
				total_points: h
			});
			return await J(t).upsertCommunityProfile({
				userId: _.id,
				username: _.name
			}).catch(() => void 0), Y({ user: e_(_) });
		}
		return Y({ error: "Ruta API no encontrada." }, 404);
	} catch (e) {
		return e instanceof I ? Y({ error: e.message }, e.status) : Y({ error: "Ocurrió un error interno en el servidor." }, 500);
	}
}
// server/worker.ts
var i_ = { async fetch(e, t, n) {
	let r = new URL(e.url);
	if (r.pathname.startsWith("/api/")) return r_(e, t, n);
	let i = r.searchParams.get("ep")?.trim(), a = r.searchParams.get("saga")?.trim();
	if ((e.method === "GET" || e.method === "HEAD") && (i || a) && (r.pathname === "/" || r.pathname === "/index.html")) {
		let n = e.method === "HEAD" ? new Request(e.url, {
			method: "GET",
			headers: e.headers
		}) : e, o = await t.ASSETS.fetch(n), s = (o.headers.get("content-type") || "").toLowerCase();
		if (o.status === 200 && s.includes("text/html")) try {
			let t = await n_(!1);
			if (i) {
				let n = t.episodes.find((e) => e.id === i);
				if (n) {
					let t = await o.text(), i = dd(r.searchParams.get("t")), a = r.searchParams.get("room"), s = rf(t, n, r.origin, i, a), c = new Headers(o.headers);
					return c.set("Content-Type", "text/html; charset=utf-8"), c.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e.method === "HEAD" ? null : s, {
						status: 200,
						headers: c
					});
				}
			} else if (a) {
				let n = od(t.episodes).find((e) => e.id === a);
				if (n) {
					let t = af(await o.text(), n, r.origin), i = new Headers(o.headers);
					return i.set("Content-Type", "text/html; charset=utf-8"), i.set("Cache-Control", "public, max-age=60, s-maxage=300"), new Response(e.method === "HEAD" ? null : t, {
						status: 200,
						headers: i
					});
				}
			}
		} catch {}
		return e.method === "HEAD" ? new Response(null, {
			status: o.status,
			headers: o.headers
		}) : o;
	}
	return t.ASSETS.fetch(e);
} };
export { i_ as default };
