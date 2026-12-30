{
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)], sayfa = $("#sayfa");
const kucuk = s => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
const oku = (k, v) => { try { return JSON.parse(localStorage.getItem("pbz-" + k)) ?? v; } catch { return v; } };
const yaz = (k, v) => { try { localStorage.setItem("pbz-" + k, JSON.stringify(v)); } catch {} };
const kac = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const HEP = Object.fromEntries([...SILAH.map(x => [x.id, x]), ...EDGE.map(x => [x.id, { ...x, edge: 1 }])]);
const PLAT = {
  ps: { H: "□", A: "△", O: "○", L1: "L1", R1: "R1", L2: "L2", R2: "R2" },
  xbox: { H: "X", A: "Y", O: "B", L1: "LB", R1: "RB", L2: "LT", R2: "RT" }
};
const SOYLE = { H: "hafif saldırı", A: "ağır saldırı", O: "infaz ve etkileşim", R1: "kaçınma" };
let plat = oku("tus", "ps") === "xbox" ? "xbox" : "ps", buldum = new Set(oku("buldum", [])), tarz = "yeni";
const F = { q: "", tip: "", stil: "", bolge: "", sira: "oyun", ben: false };
const FE = { q: "", rol: "" }, FA = { q: "", kat: "" };

/* seviye: her seviye başlangıç değerinin %10'unu ekler, 10. ve 20. seviyeden sonra malzeme değişir */
const TAVAN = 30, KILIT = [5, 10, 15, 25], bin = n => n.toLocaleString("tr-TR");
let seviye = 1;
const GUC = x => x.edge ? EDGEGUC[x.id] && { v: [EDGEGUC[x.id][0]], yk: [EDGEGUC[x.id][1], EDGEGUC[x.id][2], 0], m: METAL.edge[EDGEGUC[x.id][3]], son: .5 } : { v: x.sl, yk: x.yk, m: METAL[x.tip], kd: x.kd, sd: x.sd, son: 0 };
const kat_ = (g, l) => 1 + (l - 1 + (g.kd && l > 1 ? 1 : 0)) / 10;
const deger = (g, l, i = 0) => Math.round(g.v[i] * kat_(g, l) + 1e-6);
const TOZ = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12, 13, 14, 15, 16, 17, 19, 21, 23], ADET = [1, 1, 2, 2, 3, 3, 3, 4, 4, 4];
/* l. seviyeye çıkmanın bedeli: [Remnant Dust, malzeme kademesi, metal, solvent]; yk'nin 4. değeri 0 ise 30. seviye solvent istemez */
const bedel = (g, l) => { let [d, m, c, z] = g.yk; if (l === TAVAN && z === 0) c = 0; const k = Math.ceil(l / 10) - 1; if (d === 990 && k === 2) [d, m, c] = [1350, 3, 2]; const n = ADET[(l - 1) % 10]; return [d * (TOZ[l - 2] + (l === TAVAN ? g.son : 0)), k, m * n, c * n]; };
const SOLV = ["Solvent", "Concentrated Solvent", "Universal Solvent"], EN30 = { sal: 1327, gk: 491, du: 562, edge: 1755 }, enS = x => x.edge ? EN30.edge : EN30.sal;
/* küçük parçalar */
const SEKIL = { "□": '<rect x="3" y="3" width="10" height="10"/>', "△": '<path d="M8 2.5 14 13H2z"/>', "○": '<circle cx="8" cy="8" r="5.5"/>', "✕": '<path d="m3.5 3.5 9 9m0-9-9 9"/>' };
const tusSekil = t => SEKIL[t] ? `<svg viewBox="0 0 16 16" role="img" aria-label="${{ "□": "kare", "△": "üçgen", "○": "yuvarlak", "✕": "çarpı" }[t]}">${SEKIL[t]}</svg>` : t;
const tus = s => s.replace(/\[(H|A|O|L1|R1|L2|R2)\]/g, (_, k) => `<kbd${SOYLE[k] ? ` title="${SOYLE[k]}"` : ""}>${tusSekil(PLAT[plat][k])}</kbd>`);
/* tuş dizisi: "H*5 > H", "L1 + A~", "(durum) A / O" */
const tusz = s => s.split(" / ").map(p => `<span class="dz-t">${p.match(/\([^)]*\)|\S+/g).map((t, i) => {
  if (t === "+") return '<em class="ar">+</em>'; if (t === ">") return `<em class="son-r">${sim("sag")}</em>`; if (t === "∞") return '<em class="ar" role="img" aria-label="sürer">∞</em>';
  if (t[0] === "(") return `<em class="ks">${t.slice(1, -1)}</em>`;
  const [, k, b, n] = t.match(/^(\w\d?)(~)?(?:\*(\d+))?$/), tek = `<span class="ktk t${k}${b ? " bs" : ""}" style="--i:${i}">${tus(`[${k}]`)}${b ? "<small>basılı</small>" : ""}</span>`;
  return n ? Array.from({ length: +n }, () => tek).join("") : tek;
}).join("")}</span>`).join('<em class="ya">ya da</em>');
const SIM = {
  ara: '<circle cx="11" cy="11" r="6.5"/><path d="m20.5 20.5-4.8-4.8"/>', silah: '<path d="M20.5 3.5 10 14M6.5 11.5l6 6M9 15l-5.5 5.5"/>',
  hayalet: '<path d="M12 2.5 14.6 9.4 21.5 12l-6.9 2.6L12 21.5l-2.6-6.9L2.5 12l6.9-2.6z"/>', esya: '<path d="M12 2.5v2"/><circle cx="12" cy="7.5" r="3"/><circle cx="12" cy="15.8" r="5.3"/>',
  boss: '<path d="M5 5c4.5-1.6 9.5-1.6 14 0 .6 7-2 13-7 15.5C7 18 4.4 12 5 5zM8 10l3 1.2M16 10l-3 1.2M10 15.5h4"/>', bolge: '<path d="m2.5 19 6-11 4 7 2.5-4 6.5 8z"/><circle cx="16.5" cy="5.5" r="1.8"/>',
  hikaye: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 8.5h6M9 12.5h6"/>', dovus: '<path d="m4 4 16 16M20 4 4 20M3.5 15l5.5 5.5M20.5 15 15 20.5"/>',
  set: '<path d="M4 4h7v7H4zM13 13h7v7h-7zM13 4h7v7h-7zM4 13h7v7H4z"/>', ev: '<path d="M3 10.5 12 4l9 6.5M5.5 9.5V20h13V9.5"/>', kaynak: '<path d="M9.5 14.5 14.5 9.5M8 11l-2.6 2.6a3.7 3.7 0 0 0 5 5L13 16M11 8l2.6-2.6a3.7 3.7 0 0 1 5 5L16 13"/>',
  asagi: '<path d="M12 4v15m-6-6 6 6 6-6"/>', oynat: '<path d="M8 5.2v13.6L19 12z"/>', sol: '<path d="m14.5 5-7 7 7 7"/>', sag: '<path d="m9.5 5 7 7-7 7"/>', kapat: '<path d="m6 6 12 12M18 6 6 18"/>', yer: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>'
};
const sim = k => `<svg class="sim" viewBox="0 0 24 24" aria-hidden="true">${SIM[k]}</svg>`;
const dosya = n => n.toLowerCase().replace(/ó/g, "o").replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const link = i => `<a href="#silah-${i}">${HEP[i].ad}</a>`;
const git_ = (h, y) => `<a class="dug" href="#${h}">${y}${sim("sag")}</a>`;
const MUHUR = `<svg class="muhur" viewBox="0 0 24 24" role="img" aria-label="Bende var"><path class="im" d="M2.4 3.1 21.2 2l.6 19.3-19.2.7z"/><path class="ic-c" d="m6.5 12.5 4 4 7.5-9"/></svg>`;
const secmeli = (o, secili, ad, etiket) => `<div class="secmeli" role="group" aria-label="${etiket}">${o.map(([k, v]) => `<button data-${ad}="${k}" aria-pressed="${secili === k}">${v}</button>`).join("")}</div>`;
const tusSec = () => secmeli([["ps", "PlayStation"], ["xbox", "Xbox"]], plat, "plat", "Tuşları hangi kumandaya göre göstereyim?");
const cipler = (o, secili, ad) => `<div class="cip" role="group" aria-label="Süz">${[["", "Hepsi"], ...Object.entries(o)].map(([k, v]) => `<button data-${ad}="${k}" aria-pressed="${secili === k}">${v}</button>`).join("")}</div>`;
const sekme = (l, h) => `<nav class="sekme" aria-label="Bu bölümde">${l.map(([k, a, n]) => `<a href="#${k}"${k === h ? ' aria-current="page"' : ""}>${a}${n ? ` <small>${n}</small>` : ""}</a>`).join("")}</nav>`;
const cent = n => `<span class="cent" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(i => `<i${i <= n ? ' class="d"' : ""}></i>`).join("")}</span>`;
const alan = (id, yer, v) => `<label class="alan">${sim("ara")}<input type="search" id="${id}" placeholder="${yer}" aria-label="${yer}" value="${kac(v)}"></label>`;

/* görseller: her sahne, eşyanın bulunduğu bölgenin haritasından alınan renkle aydınlanır */
const YATIK = new Set(["iron-gauntlets", "soft-snake-sword", "war-wagon", "ladys-fan"]);
const TABLOSU = new Set(["vadi", "orman", "lu", "pang", "ordu", "gol", "hapis", "zirve"]);
const KB = Object.keys(BOLGE), BADI = Object.fromEntries(KB.map(k => [BOLGE[k], k]));
const bolgeBul = s => KB.find(k => s.includes(BOLGE[k])) || "";
const thumb = (id, ek = 'loading="lazy"') => `<img src="gorsel/silah/${id}-k.webp" width="440" height="440" ${ek} decoding="async" alt="">`;
const RES = id => `<img src="gorsel/silah/${id}.webp" width="1280" height="720" fetchpriority="high" decoding="async" alt="${HEP[id].ad}">`;
const tablo = (k, ek = "") => TABLOSU.has(k) ? `<img src="gorsel/bolge/${k}${ek}.webp" alt="" loading="lazy" decoding="async">` : "";
const ufak = id => `<span class="g ufak" data-r="${HEP[id].bolge}">${thumb(id)}</span>`;
const AKS = Object.fromEntries(AKSESUAR.map(a => [a[0], a])), ILC = Object.fromEntries(ILAC.map(a => [a[0], a])), MAL = new Set(TABLO.malzeme);
const KAT = { s: "Saldırı", d: "Destek", v: "Savunma" };
const esyaImg = (t, ad) => `<img src="gorsel/${t === "ilac" ? "ilac" : "esya"}/${dosya(ad)}.webp" width="280" height="280" loading="lazy" decoding="async" alt="">`;
const slot = (t, ad, k = "") => `<span class="g ufak"${t === "aks" ? ` data-kt="${AKS[ad][1]}"` : ` data-kt="${t}"`}${k}>${esyaImg(t, ad)}</span>`;
const yuz = ad => {
  const i = TABLO.kisi.indexOf(YUZ[ad]);
  return i < 0 ? `<span class="yuz bos" aria-hidden="true">${sim("boss")}</span>` : `<span class="yuz" aria-hidden="true" style="background-position:${(i % 10) / 9 * 100}% ${Math.floor(i / 10) / 4 * 100}%"></span>`;
};
const bossYuz = (ad, r = "") => BOSSRES[ad] ? `<span class="g yuz-b" data-r="${r}"><img src="gorsel/boss/${BOSSRES[ad]}.webp" width="256" height="256" loading="lazy" decoding="async" alt=""></span>` : yuz(ad);
const gucSerit = x => { const g = GUC(HEP[x.id]); if (!g) return ""; const a = deger(g, 1), b = deger(g, TAVAN), en = enS(HEP[x.id]); return `<p class="gz" role="img" aria-label="Saldırı: 1. seviyede ${a}, 30. seviyede ${b}"><b>${bin(a)}</b><i style="--a:${(a / en).toFixed(3)};--b:${(b / en).toFixed(3)}"></i><b>${bin(b)}</b></p>`; };
const kart = (x, i = 0) => `<a class="s" href="#silah-${x.id}" style="--i:${Math.min(i, 11)}"><span class="g" data-r="${x.bolge}">${thumb(x.id)}${buldum.has(x.id) ? MUHUR : ""}</span><h3>${x.ad}</h3><p class="tr">${x.tr}</p><p class="oz">${tus(x.oz)}</p>${gucSerit(x)}<p class="m"><span>${x.rol ? ROL[x.rol] : TIP[x.tip]}</span><span class="nk" data-r="${x.bolge}">${BOLGE[x.bolge]}</span></p></a>`;
const eKart = (a, i = 0) => `<li style="--i:${Math.min(i, 11)}"><button class="e" data-esya="aks|${kac(a[0])}"><span class="g" data-kt="${a[1]}">${esyaImg("aks", a[0])}</span><h3>${a[0]}</h3><p>${a[2]}</p></button></li>`;
const canY = s => /^Tüm can/.test(s) ? 100 : +(s.match(/%(\d+) can/) || [])[1] || 0;
const canCub = i => `<span class="can" role="img" aria-label="1. seviyede yüzde ${canY(i[2])} can, 7. seviyede yüzde ${canY(i[3])}"><i style="--a:${canY(i[2]) / 100};--b:${canY(i[3]) / 100}"></i><em>%${canY(i[2])}<b>%${canY(i[3])}</b></em></span>`;
const iKart = (a, i = 0) => `<li style="--i:${Math.min(i, 11)}"><button class="il" data-esya="ilac|${kac(a[0])}"><span class="g" data-kt="ilac">${esyaImg("ilac", a[0])}</span><span class="il-y"><b>${a[0]}</b><em>${a[1]}</em><span>${a[5]}</span>${canCub(a)}</span></button></li>`;
const sahne = (ad, h1, p) => `<section class="sahne"><img src="gorsel/sahne/${ad}.webp" alt=""><div><h1>${h1}</h1><p>${p}</p></div></section>`;
const bas = (h1, p, sk = "") => `<section class="bas"><h1>${h1}</h1><p>${p}</p>${sk}</section>`;
const NOT = { "drunken-sword": "Görsel temel biçime ait.", "tianmiao-wild-oriole": "Görsel temel biçime ait.", "shadowless-edge": "Görsel temel biçime ait.", "heartrend-pipa": "Görsel, onarılmış Illusory Pipa ile ortak.", };
const SILAHSEK = [["silahlar", "Ana silahlar", SILAH.length], ["hayalet", "Hayalet Silahlar", EDGE.length]];
const ESYASEK = [["esyalar", "Aksesuarlar", AKSESUAR.length], ["ilaclar", "İlaçlar", ILAC.length], ["tavlama", "Ruh tavlama"], ["yukseltme", "Yükseltme"]];
const TARZ = [["yeni", "Daha yeni başladım", "İlk saatlerde elinde olan, affedici silahlar."], ["savunma", "Bekleyip karşılık veririm", "Blok ve duruşla kazanan silahlar."], ["parry", "Parry'ye güvenirim", "Doğru zamanlamayı ödüllendirenler."], ["hiz", "Nefes aldırmam", "Hızlı ve kesintisiz kombolar."], ["alan", "Kalabalığı dağıtırım", "Geniş savuruş ve alan hasarı."], ["element", "Yakar, dondururum", "Ateş, buz ve yıldırım."]];
const tarzPanel = () => { const t = TARZ.find(x => x[0] === tarz), l = SILAH.filter(x => x.stil.includes(tarz)).sort((a, b) => b.oy - a.oy || a.zor - b.zor); return `<div class="izgara sira">${l.slice(0, 4).map(kart).join("")}</div><p class="kisa"><span>${t[2]}</span><a class="dug" href="#silahlar" data-stilgit="${tarz}">${l.length > 4 ? `${l.length} silahın hepsi` : "Silah listesi"}${sim("sag")}</a></p>`; };

/* boss ödülleri: silah, aksesuar, ilaç ya da malzeme, hangisiyse görseliyle */
const odul = b => {
  const p = b[1].split(", "), silahli = p.some(a => Object.values(HEP).some(x => x.ad === a));
  return `<div class="odul">${p.map((a, i) => {
    const s = Object.values(HEP).find(x => x.ad === a), m = MAL.has(dosya(a));
    if (s) return `<a href="#silah-${s.id}">${ufak(s.id)}<span>${a}</span></a>`;
    if (AKS[a]) return `<button data-esya="aks|${kac(a)}">${slot("aks", a)}<span>${a}</span></button>`;
    if (ILC[a]) return `<button data-esya="ilac|${kac(a)}">${slot("ilac", a)}<span>${a}</span></button>`;
    if (b[4] && !silahli && !i) return `<a href="#silah-${b[4]}">${m ? slot("mal", a) : ufak(b[4])}<span>${a}</span></a>`;
    return `<p>${m ? slot("mal", a) : ""}<span>${a}</span></p>`;
  }).join("")}</div>`;
};
/* boss sayfaları: her boss'un adresi, sırası ve bölgesi */
const BOSSL = [...BOSS.map(b => [b, 0]), ...BOSSGEC.map(b => [b, 1])].flatMap(([[bol, l], gec]) => l.map(x => ({ x, ad: x[0], bol, gec, k: BADI[bol] || "", slug: dosya(x[0]) })));
BOSSL.forEach((b, i) => { b.i = i; b.no = b.k ? KB.indexOf(b.k) : i ? BOSSL[i - 1].no : 0; });
const BOSSH = Object.fromEntries(BOSSL.map(b => [b.slug, b]));
const elem = l => `<span class="els">${l.map(e => `<span class="el" data-el="${e}">${e}</span>`).join("")}</span>`;
/* silah bu boss'tan sonra mı ele geçiyor: düşüren boss'un ya da bölgenin sırasına bakar */
const sonra = (id, b) => { if (TAKTIK[b.ad].d1) return false; const d = BOSSL.findIndex(y => y.x[4] === id); return d >= 0 ? d >= b.i : KB.indexOf(HEP[id].bolge) > b.no; };
const klip = (b, s) => { const m = (KLIP[b.ad] || {})[s[1]]; if (!m) return ""; const [a, h] = m.includes("#") ? m.split("#") : [TAKTIK[b.ad].k.m, m]; return `<a class="klp" href="https://metabot.gg/tr/phantom-blade-zero/bosses/${a}#move-${h}" target="_blank" rel="noopener" aria-label="${kac(s[1])}: hareketi MetaBot'ta izle">${sim("oynat")}İzle</a>`; };
/* silah hamleleri: kombolar, tuşlu hamleler, kendiliğinden çalışanlar */
const svRoz = l => /^\d+$/.test(l) ? `<span class="svr">${l === "10" ? '<i data-k="10"></i><i data-k="20"></i><i data-k="30"></i>' : ""}Sv. ${l}</span>` : l === "L2" ? '<span class="svr ps">Power Surge</span>' : "";
const hamle = ([l, ad, ac, t, d]) => { const m = Array.isArray(t) ? null : t, liste = Array.isArray(t) ? t : d, say = /^\d+$/.test(l); return `<li class="ham"${say ? ` data-sv="${l}"` : ""}><div class="ham-b"><b>${ad}</b>${svRoz(l)}</div>${m ? `<div class="tusz">${tusz(m)}</div>` : ""}<p>${tus(ac)}</p>${liste ? `<dl class="muh">${liste.map(([a, b]) => `<div><dt>${/^[HA ]+$/.test(a) ? tusz(a) : a}</dt><dd>${b}</dd></div>`).join("")}</dl>` : ""}</li>`; };
const dizi_ = (k, n) => `<span class="ktk t${k}" style="--i:${n}">${tus(`[${k}]`)}</span>`;
const akis = x => {
  const [a, b] = x.n || [], nn = x.nn || [], sat = (k, n) => n ? Array.from({ length: n }, (_, i) => dizi_(k, i)).join("") : `${dizi_(k, 0)}<em class="ks">art arda</em>`;
  return `<div class="akis"><div class="kz-s"><h3>Normal kombo${a ? ` <small>${a} vuruş</small>` : ""}</h3><div class="kz-t">${sat("H", a)}</div>${nn[0] ? `<p>${nn[0]}</p>` : ""}</div><p class="kz-y">${sim("asagi")}İstediğin vuruştan sonra geçebilirsin</p><div class="kz-s"><h3>Sha-Chi kombosu${b ? ` <small>${b} vuruş</small>` : ""}</h3><div class="kz-t agir">${sat("A", b)}</div><p>${nn[1] ? nn[1] + " " : ""}Tek başına da başlar. Sha-Chi'n yeterse daha sert vurur, gardı daha çok kırar.</p></div></div>`;
};
const hamleler = x => { const t = x.b.filter(b => typeof b[3] === "string" || Array.isArray(b[3])), p = x.b.filter(b => !b[3]); return { kom: `${akis(x)}<h3 class="ara-b">Özel hamleler</h3><ul class="hams">${t.map(hamle).join("")}</ul>`, pas: p.length ? `<ul class="hams">${p.map(hamle).join("")}</ul>` : "" }; };

/* seviye ve güç paneli */
const gucPanel = x => {
  const g = GUC(x), l = seviye, ek = x.sd ? ["Durum etkisi", x.du, EN30.du] : ["Gard kırma", x.gk, EN30.gk], ol = Array.from({ length: TAVAN }, (_, i) => i + 1);
  const cu = (i, a, v, en) => `<div class="cu"><dt>${a}</dt><dd><span data-say="${v}" data-dg="${i}">${bin(v)}</span><i style="--d:${v / en}"></i></dd></div>`;
  return `<section class="b" data-b="guc"><div class="p guc" data-guc="${x.id}"><div class="guc-b"><h2>Seviye ve güç</h2><div class="adimla"><button data-svd="-1" aria-label="Bir seviye indir">−</button><p><small>Seviye</small><b id="svn">${l}</b></p><button data-svd="1" aria-label="Bir seviye çıkar">+</button></div></div>
<div class="guc-i"><dl class="guc-d">${cu(0, "Saldırı", deger(g, l), enS(x))}${g.v[1] ? cu(1, ek[0], deger(g, l, 1), ek[2]) : ek[1] ? `<div class="cu"><dt>${ek[0]} <small>1. seviyede</small></dt><dd>${ek[1]}</dd></div>` : ""}</dl>
<div class="guc-g"><div class="sutun" aria-hidden="true">${ol.map(i => `<i style="--h:${(deger(g, i) / enS(x)).toFixed(3)}"${KILIT.includes(i) ? ' class="kl"' : ""}></i>`).join("")}</div><input type="range" id="svr" min="1" max="${TAVAN}" value="${l}" aria-label="Silah seviyesi"><div class="guc-l">${[1, 5, 10, 15, 20, 25, 30].map(i => `<button data-svg="${i}" style="--x:${(i - .5) / TAVAN}" aria-label="${i}. seviye">${i}</button>`).join("")}</div></div></div>
<div class="guc-a"><div><h3>Bu seviyede</h3><p id="svac"></p></div>${g.yk ? `<div><h3>Sıradaki yükseltme</h3><p id="svso"></p></div><div><h3>Buraya kadar toplam</h3><p id="svma"></p></div>` : ""}</div>
<details class="svt"><summary>30 seviyenin saldırı gücü</summary><div class="svg">${ol.map(i => `<button data-svg="${i}"><small>Sv. ${i}</small><b>${bin(deger(g, i))}</b></button>`).join("")}</div></details>
<p class="dip">${x.tk ? `<span class="tek-k">tek kaynak</span> ` : ""}Her seviye başlangıç saldırısının %10'unu ekler. Zorluk seçimi ve aksesuarlar bu sayılara dahil değil. İlk turda sınır 30. New Game+'ta aynı silahı yeniden bulunca sınır 5 artar, en çok 60 olur.${x.id === "wooden-sanguine" ? " Bu silahın gard kırma değeri için kaynaklar 80 ve 94 diye ayrılıyor, o yüzden yazmadık." : ""}${g.yk ? "" : " Yükseltme bedelini doğrulayan kaynak bulamadık."}</p></div></section>`;
};
const malz = (g, t) => t.map(([d, m, c], k) => [m && `${m} ${g.m[k]}`, c && `${c} ${SOLV[k]}`]).flat().filter(Boolean).join(", ");
/* seviyeyi değiştirir, sayfayı yeniden çizmeden günceller */
function svYaz(l, ilk) {
  const p = $("[data-guc]"); if (!p) return; const x = HEP[p.dataset.guc], g = GUC(x), once = seviye; seviye = l = Math.max(1, Math.min(TAVAN, l));
  $("#svn").textContent = l; const r = $("#svr"); r.value = l; r.setAttribute("aria-valuetext", `${l}. seviye, saldırı ${deger(g, l)}`);
  $$("[data-svd]", p).forEach(b => b.disabled = b.dataset.svd < 0 ? l === 1 : l === TAVAN);
  $$(".sutun i", p).forEach((s, i) => { s.classList.toggle("d", i < l); s.classList.toggle("bu", i === l - 1); });
  $$("[data-svg]", p).forEach(b => +b.dataset.svg === l ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  if (!ilk) $$("[data-dg]", p).forEach(s => { const i = +s.dataset.dg, v = deger(g, l, i), en = i ? (x.sd ? EN30.du : EN30.gk) : enS(x); s.dataset.say = v; s.dataset.dur = 1; s.textContent = bin(v); const c = s.closest(".cu"); c.classList.remove("bekle"); $("i", c).style.setProperty("--d", v / en); });
  const ac = x.b.filter(b => b[0] === String(l)).map(b => x.edge ? tus(b[1].replace(/\.$/, "")) : `<b>${b[1]}</b> açılır`), on = x.b.find(b => b[0] === "10"), sonra = KILIT.find(k => k > l && x.b.some(b => b[0] === String(k)));
  if ((l === 20 || l === 30) && on) ac.push(x.edge ? "10. seviye becerisi güçlenir" : `<b>${on[1]}</b> güçlenir`);
  $("#svac").innerHTML = `${ac.length ? ac.join(". ") + "." : l === 1 ? "Silahı aldığın andaki güç." : `Başlangıcın ${kat_(g, l).toLocaleString("tr-TR")} katı saldırı.`}${sonra ? ` <span>Yeni beceri ${sonra}. seviyede.</span>` : ""}`;
  if (g.yk) {
    const top = [[0, 0], [0, 0], [0, 0]].map(() => [0, 0, 0]); let toz = 0; for (let i = 2; i <= l; i++) { const [d, k, m, c] = bedel(g, i); toz += d; top[k][1] += m; top[k][2] += c; }
    $("#svma").innerHTML = l === 1 ? "Henüz harcama yok." : `<b>${bin(toz)}</b> Remnant Dust <span>${malz(g, top)}</span>`;
    if (l === TAVAN) $("#svso").innerHTML = "İlk turun sınırındasın."; else { const [d, k, m, c] = bedel(g, l + 1), t = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; t[k] = [d, m, c]; $("#svso").innerHTML = `<b>+${deger(g, l + 1) - deger(g, l)}</b> saldırı, <b>${bin(d)}</b> Remnant Dust <span>${malz(g, t)}</span>`; }
  }
  $$("[data-sv]", sayfa).forEach(h => { const n = +h.dataset.sv; h.classList.toggle("kil", n > l); h.classList.toggle("yeni", !ilk && n > once && n <= l); $$("[data-k]", h).forEach(i => i.classList.toggle("d", +i.dataset.k <= l)); });
}
const tekK = s => s[0] === "~" ? `${s.slice(1)} <small class="tk">tek kaynak</small>` : s;
const bossKart = (x, r) => { const z = TAKTIK[x[0]].z; return `<li class="boss" data-r="${r}">${bossYuz(x[0], r)}<div><h3><a href="#boss-${dosya(x[0])}">${x[0]}${sim("sag")}</a></h3>${z ? `<p class="zy">Zayıf: ${elem(z)}</p>` : ""}${x[2] ? `<span class="et">İsteğe bağlı</span>` : ""}${x[3] ? `<p>${x[3]}</p>` : ""}</div>${odul(x)}</li>`; };
const bossBolge = l => l.map(([a, b]) => { const k = BADI[a] || ""; return `<section class="bolge" id="b-${dosya(a)}"><header class="serlevha${TABLOSU.has(k) ? "" : " duz"}" data-r="${k}">${tablo(k)}<h2>${a}</h2>${k ? `<a class="dug" href="#bolge-${k}">Bölgeye bak${sim("sag")}</a>` : ""}</header><ul class="bosslar">${b.map(x => bossKart(x, k)).join("")}</ul></section>`; }).join("");
const bolgeIc = k => ({ silah: SILAH.filter(x => x.bolge === k), hay: EDGE.filter(x => x.bolge === k), aks: AKSESUAR.filter(a => bolgeBul(a[4]) === k), ilac: ILAC.filter(a => bolgeBul(a[4]) === k), boss: [...BOSS, ...BOSSGEC].filter(b => b[0] === BOLGE[k]).flatMap(b => b[1]), gec: BOSSGEC.some(b => b[0] === BOLGE[k]) });
const bolgeKart = k => { const c = bolgeIc(k); return `<a class="bk" href="#bolge-${k}" data-r="${k}">${tablo(k, "-k")}<span><b>${BOLGE[k]}</b><em>${[c.silah.length + c.hay.length + " silah", c.boss.length ? c.boss.length + " boss" : ""].filter(Boolean).join(", ")}</em></span></a>`; };
const akPanel = (k, acik) => { const c = bolgeIc(k), s = [...c.silah, ...c.hay]; return `<a class="ak${acik ? " acik" : ""}${TABLOSU.has(k) ? "" : " duz"}" href="#bolge-${k}" data-r="${k}">${tablo(k, "-k")}<span class="ak-y"><b>${BOLGE[k]}</b><em>${[s.length ? s.length + " silah" : "", c.boss.length ? c.boss.length + " boss" : ""].filter(Boolean).join(", ")}</em><span class="ak-i"><span>${s.slice(0, 4).map(x => ufak(x.id)).join("")}<i>Bölgeye gir${sim("sag")}</i></span></span></span></a>`; };
const KAPI = [["silahlar", "Ana silahlar", `${SILAH.length} silah`, () => thumb("sanguine-twin"), "orman"], ["hayalet", "Hayalet Silahlar", `${EDGE.length} silah`, () => thumb("bastion"), "gol"], ["esyalar", "Aksesuarlar", `${AKSESUAR.length} eşya`, () => esyaImg("aks", "Auspicious Lion Fireball"), "vadi"], ["ilaclar", "İlaçlar", `${ILAC.length} ilaç`, () => esyaImg("ilac", "Healing Gourd"), "pang"], ["bosslar", "Boss'lar", "Taktikleriyle", "bosslar"], ["bolgeler", "Bölgeler", "Nerede ne var", "tablo"], ["dovus", "Dövüş", "Tuşlar ve parry", "dovus"], ["hikaye", "Hikâye", "Karakterler, sonlar", "hikaye"]];

const GOV = {
  ana() {
    const top = SILAH.filter(x => !x.gec).sort((a, b) => b.oy - a.oy).slice(0, 6);
    return `<section class="kapak"><img src="gorsel/sahne/kapak.webp" width="1600" height="850" alt="Soul, kızıl şeritli dev ağacın önünde"><div class="serit" aria-hidden="true">${"<i></i>".repeat(9)}</div><div class="yazi"><h1>Phantom Blade Zero</h1><p>Silahlar nasıl kullanılır, ne nerede bulunur, hikâyede ne oluyor. Hepsi Türkçe.</p><button class="arama" data-ac="ara">${sim("ara")}Silah, eşya ya da boss ara</button></div></section>
<nav class="b kapilar" aria-label="Rehberin bölümleri">${KAPI.map(([h, a, n, g, r]) => typeof g === "function" ? `<a class="kapi" href="#${h}" data-r="${r}">${g()}<span><b>${a}</b><em>${n}</em></span></a>` : `<a class="kapi foto" href="#${h}">${g === "tablo" ? tablo("ordu", "-k") : `<img src="gorsel/sahne/${g}.webp" alt="" loading="lazy">`}<span><b>${a}</b><em>${n}</em></span></a>`).join("")}</nav>
<section class="b"><h2>Nasıl oynamayı seviyorsun?</h2><div class="cip tarz-l" role="group" aria-label="Oyun tarzı">${TARZ.map(([k, a]) => `<button data-tarz="${k}" aria-pressed="${tarz === k}">${a}</button>`).join("")}</div><div id="tarz-p" aria-live="polite">${tarzPanel()}</div></section>
<section class="b"><h2>Listelerin en sevdiği silahlar</h2><p class="ust">Altı bağımsız sıralamada en çok S alanlar. Oyun sonu silahları hariç.</p><div class="dizi" role="group" aria-label="Sevilen silahlar"><div class="dizi-r">${top.map(x => `<a class="dz" href="#silah-${x.id}">${thumb(x.id)}<div><h3>${x.ad}</h3><p>${x.oz}</p><p class="oylar">${cent(x.oy)}${x.oy}/6 listede S</p></div></a>`).join("")}</div><div class="dizi-d"><button data-dizi="-1" aria-label="Önceki silah">${sim("sol")}</button><span class="dizi-n" aria-hidden="true">${"<i></i>".repeat(top.length)}</span><button data-dizi="1" aria-label="Sonraki silah">${sim("sag")}</button></div></div></section>
<section class="b"><div class="yan-b"><h2>Neredesin?</h2>${git_("bolgeler", "Bütün bölgeler")}</div><p class="ust">Bölgeni seç, orada alabileceğin her şeyi gör.</p><div class="bk-l sira">${KB.filter(k => TABLOSU.has(k)).map(bolgeKart).join("")}</div></section>
<section class="gun"><img src="gorsel/sahne/gun66.webp" alt="" loading="lazy"><div><h2>66 gün</h2><p>Efendisini öldürmekle suçlanan Soul'un kalbi durmak üzere. Gerçeği bulmak için elinde kalan süre bu.</p>${git_("hikaye", "Hikâyeyi oku")}</div></section>
<section class="b"><h2>İlk saatlerde bilmen gerekenler</h2><div class="uc"><div class="p"><h3><i class="nokta mavi"></i><i class="nokta kirmizi"></i>Maviyi karşıla, kırmızıdan kaç</h3><p>Mavi parlayan saldırıyı parry'le, kırmızıdan kaçın. Ekran siyah beyaz olursa o darbe tüm Sha-Chi'ni götürür, mutlaka kaç.</p></div>
<div class="p"><h3>Silah değiştirmek enerji doldurur</h3><p>Sha-Chi bitince diğer ana silaha geç (yön tuşu sol). Enerjin anında dolar, sonra kısa bir bekleme başlar.</p></div>
<div class="p"><h3>Mor görevler kaçabilir</h3><p>Bölgeden çıkmadan yan hikâyeleri bitir. Pangzhen'deki Green Serpent House kapısından önce mutlaka ayrı kayıt al.</p></div></div>${git_("dovus", "Dövüş rehberinin tamamı")}</section>`;
  },
  silahlar() {
    const sec = (id, ad, ilk, o, v) => `<label class="sec"><span>${ad}</span><select id="${id}">${ilk ? `<option value="">${ilk}</option>` : ""}${o.map(([k, a]) => `<option value="${k}"${v === k ? " selected" : ""}>${a}</option>`).join("")}</select></label>`;
    return `${bas("Silahlar", "İki ana silah taşırsın. Birine dokun: nasıl kullanılır, nereden alınır, neyle iyi gider.", sekme(SILAHSEK, "silahlar"))}<section class="b liste">
<div class="arac">${alan("fq", "Ad ya da özellik", F.q)}<button class="suz-ac" aria-expanded="false" aria-controls="suz"><svg class="sim" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg>Süz<b id="suzn"></b></button><div id="suz"><div>${sec("ftip", "Tür", "Hepsi", Object.entries(TIP), F.tip)}${sec("fbolge", "Bölge", "Hepsi", Object.entries(BOLGE), F.bolge)}${sec("fsira", "Sıra", "", [["oyun", "Oyundaki"], ["guc", "En yüksek saldırı"], ["oy", "En çok S alan"], ["kolay", "Önce kolay"]], F.sira)}<button id="fben" class="anahtar" aria-pressed="${F.ben}"><i></i>Bende olanlar</button></div></div></div>${cipler(STIL, F.stil, "stil")}<p class="say" id="say" aria-live="polite"></p><div class="izgara" id="liste"></div></section>`;
  },
  hayalet() {
    return `${bas("Silahlar", `Hayalet Silahın oyundaki adı Phantom Edge. İki tane takar, ${tus("[R2]")} ile kullanırsın. Remnant Spark harcarlar.`, sekme(SILAHSEK, "hayalet"))}<section class="b liste"><div class="arac">${alan("feq", "Hayalet Silah ara", FE.q)}</div>${cipler(ROL, FE.rol, "rol")}<p class="say" id="esay" aria-live="polite"></p><div class="izgara" id="eliste"></div></section>
<section class="b"><h2>Hangi engeli ne açar?</h2><ul class="engel">${[["Demir zincir", "dread-axe"], ["Yüksek kanca noktası", "hunters-chain-sickle"], ["Yolu kapatan çalı", "flaming-mane"], ["Yerdeki ateş, yanan çalı", "you-loongs-deluge"], ["Çürük tahta zemin", "bashpole"], ["Çatlak taş duvar", "tiger-cannon"], ["Sis perdesi", "illusory-pipa"], ["Arbalet yağmuru", "bastion"], ["Mekanik kadran", "flying-guillotine"]].map(([a, b]) => `<li><a class="p" href="#silah-${b}">${ufak(b)}<span><b>${a}</b><em>${HEP[b].ad}</em></span></a></li>`).join("")}</ul></section>`;
  },
  silah(id) {
    const x = HEP[id]; if (!x) return GOV.silahlar();
    const dizi = x.edge ? EDGE : SILAH, i = dizi.findIndex(y => y.id === id), o = dizi[i - 1], s = dizi[i + 1], ust = x.edge ? "hayalet" : "silahlar";
    const kokler = SILAH.filter(y => y.form === id), zor = ["", "Kolay", "Orta", "Zor"][x.zor];
    const bilgi = x.edge ? `<div><dt>Görevi</dt><dd>${ROL[x.rol]}</dd></div><div><dt>Bölge</dt><dd>${BOLGE[x.bolge]}</dd></div><div><dt>KeenGamer sırası</dt><dd>${x.kg}</dd></div>`
      : `<div><dt>Tür</dt><dd>${TIP[x.tip]}</dd></div><div><dt>Öğrenmesi</dt><dd>${zor}</dd></div><div><dt>S veren liste</dt><dd>${x.oy}/6 ${cent(x.oy)}</dd></div>`;
    const bol = [];
    const ekle = (k, ad, ic, sinif = "") => { bol.push([k, ad]); return `<section data-b="${k}" class="p ${sinif}">${ic.startsWith("<header") ? ic : `<h2>${ad}</h2>${ic}`}</section>`; };
    const guc = GUC(x) ? (bol.push(["guc", "Güç"]), gucPanel(x)) : "", hm = x.edge ? null : hamleler(x);
    const kom = hm && ekle("kom", "Kombolar", hm.kom), nasil = x.edge ? "" : ekle("nasil", "Nasıl kullanılır", `<ol class="adim">${x.nasil.map((n, k) => `<li><b>${k + 1}</b><span>${tus(n)}</span></li>`).join("")}</ol>`);
    const sol = x.edge ? ekle("bec", "Kullanımı ve becerileri", `<ul class="iplik">${x.b.map(b => { const sv = /^\d+$/.test(b[0]); return `<li${sv ? ` data-sv="${b[0]}"` : ' class="oz-b"'}><span>${sv ? `<small>Sv.</small>${b[0]}` : tus(b[0])}</span><div>${tus(b[1])}</div></li>`; }).join("")}</ul>`)
      : kom + (hm.pas ? ekle("pas", "Pasif beceriler", hm.pas) : "");
    const sag = nasil + ekle("al", "Nereden alınır", `<header data-r="${x.bolge}">${tablo(x.bolge, "-k")}<h2>Nereden alınır</h2></header><p>${x.al}</p>${x.kacar ? `<p class="uyar"><b>Kaçırılabilir.</b> Village of Lu'dan ayrılmadan al.</p>` : ""}${x.form ? `<p>Temel silah: ${link(x.form)}</p>` : ""}<a class="dug" href="#bolge-${x.bolge}">${BOLGE[x.bolge]}${sim("sag")}</a>`, "al")
      + ekle("tav", "Tavsiyeler", `<ul class="mad">${[].concat(x.ipucu).map(t => `<li>${tus(t)}</li>`).join("")}${x.kesif ? `<li><b>Keşifte:</b> ${x.kesif}</li>` : ""}</ul>`)
      + (x.tav ? ekle("ruh", "Ruh tavlama", `<div class="ruh">${id === "heartrend-pipa" ? "" : slot("mal", x.edge ? x.tav : x.tav[0])}<div>${x.edge ? `<p><b>${x.tav}</b> gerekir.${x.tavE ? " " + tus(x.tavE) : ""}</p>` : `<p><b>${x.tav[0]}</b> ve 5.000 Remnant Dust ile <b>${x.tav[1]}</b> açılır. ${tus(x.tav[2])}</p>`}${kokler.length ? `<p>Yeni biçim: ${kokler.map(k => link(k.id)).join(", ")}</p>` : ""}</div></div>`) : "");
    const es = x.es ? `<section class="b" data-b="es"><h2>İkinci silah olarak bunları dene</h2><div class="izgara sira">${x.es.map(e => kart(HEP[e])).join("")}</div></section>` : "";
    if (x.es) bol.push(["es", "İkinci silah"]);
    const yan = (y, a, c) => y ? `<a class="${c}" href="#silah-${y.id}">${ufak(y.id)}<span><small>${a}</small>${y.ad}</span></a>` : `<a class="${c} son" href="#${ust}"><span><small>Listeye dön</small>${x.edge ? "Hayalet Silahlar" : "Ana silahlar"}</span></a>`;
    return `<section class="vitrin" data-r="${x.bolge}"><div class="vit"><a class="geri" href="#${ust}">${sim("sol")}${x.edge ? "Hayalet Silahlar" : "Ana silahlar"}</a><figure class="buyuk${YATIK.has(id) ? " en" : ""}">${RES(id)}</figure><div class="kim-s"><h1>${x.ad}</h1><p class="tr">${x.tr}</p><p class="oz">${tus(x.oz)}</p>${x.edge ? "" : `<button class="bende" data-buldum="${id}" aria-pressed="${buldum.has(id)}">${MUHUR}<span>${buldum.has(id) ? "Bende var" : "Bende var olarak işaretle"}</span></button>`}${NOT[id] ? `<p class="dip">${NOT[id]}</p>` : ""}</div></div></section>
<dl class="kunye${x.edge ? " az" : ""}">${bilgi}</dl>
<div class="ic"><div class="ic-l">${bol.map(([k, a], n) => `<button data-bolum="${k}"${n ? "" : ' aria-current="true"'}>${a}</button>`).join("")}</div>${tusSec()}</div>
${guc}
<section class="b govde${x.edge ? "" : " sil-g"}"><div>${sol}</div><div>${sag}</div></section>${es}
<nav class="komsu" aria-label="Diğer silahlar">${yan(o, "Önceki", "on")}${yan(s, "Sonraki", "so")}</nav>`;
  },
  esyalar() {
    return `${bas("Eşyalar", "En fazla altı aksesuar takarsın, aynı türden en çok üç tane. Ayrıntısı için birine dokun.", sekme(ESYASEK, "esyalar"))}<section class="b liste"><div class="arac">${alan("faq", "Ad, etki ya da bölge", FA.q)}</div>${cipler(KAT, FA.kat, "kat")}<p class="say" id="asay" aria-live="polite"></p><ul class="envanter" id="aliste"></ul></section>`;
  },
  ilaclar() {
    return `${bas("Eşyalar", "İki ilaç takarsın, çana oturunca dolarlar. Çubuk ne kadar can verdiğini gösterir: önce 1., sonra 7. seviye.", sekme(ESYASEK, "ilaclar"))}<section class="b liste"><ul class="ilac">${ILAC.map(iKart).join("")}</ul><p class="p dip">Yükseltmek için Green Serpent House'taki Xie Xiaorong'a Healer's Memory ve Remnant Dust götür. Quick Hand Zhang da Healer's Memory satar.</p></section>`;
  },
  tavlama() {
    return `${bas("Eşyalar", "Ruh tavlama, doğru malzemeyle silaha yeni bir güç verir. Pangzhen'deki tavernada Myst açar, sonra her çanda yapılır. Her biri 5.000 Remnant Dust ister.", sekme(ESYASEK, "tavlama"))}<section class="b liste"><ul class="malz">${[...SILAH.filter(x => x.tav), ...EDGE.filter(x => x.tav && x.id !== "heartrend-pipa")].map(x => { const m = x.rol ? x.tav : x.tav[0]; return `<li><a class="p" href="#silah-${x.id}">${slot("mal", m)}${sim("sag")}${ufak(x.id)}<span><b>${m}</b><em>${x.ad}</em></span></a></li>`; }).join("")}</ul></section>`;
  },
  yukseltme() {
    return `${bas("Eşyalar", "Yükseltme Weeping Creek Valley'deki Outpost demircisinde açılır, sonra her çanda yapılır.", sekme(ESYASEK, "yukseltme"))}<section class="b liste"><ol class="kademe">${[["1–10", "Solvent", "Silah türünün metali"], ["10–20", "Concentrated Solvent", "Metalin Polished hali"], ["20+", "Universal Solvent", "Metalin Flawless hali"]].map(([a, b, c]) => `<li class="p"><b><small>Seviye</small>${a}</b><p>${b}</p><p>${c}</p></li>`).join("")}</ol></section><section class="b"><h2>Hangi silah hangi metali ister?</h2><dl class="cift">${[["Tek el", "Forged Metal"], ["Çift silah", "Twinned Metal"], ["İki el", "Broadplate Metal"], ["Dövüş türü Hayalet Silah", "Exotic Copper Ingot"], ["Yıkım türü Hayalet Silah", "Darkfire Charcoal"], ["Düzenek türü Hayalet Silah", "Mechanical Gear"], ["Menzilli Hayalet Silah", "Ancient Timber"], ["Çağırma türü Hayalet Silah", "Incense Ash"]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl><p class="p dip">Her yükseltme Remnant Dust da ister, Hayalet Silahlarda Solvent gerekmez. Yanlış silaha harcadıysan üzülme: silahı 1. seviyeye indirince bütün malzeme geri gelir. Yüksek seviyelerde bunun için Reforge Talisman gerekir.</p></section>`;
  },
  bolgeler() {
    return `${bas("Bölgeler", "Neredeysen onu seç: oradaki silahlar, eşyalar, ilaçlar ve boss'lar tek sayfada. Resimler oyunun kendi bölge haritaları.")}<section class="b liste"><div class="akor">${[KB.slice(0, 5), KB.slice(5)].map(l => `<div>${l.map((k, i) => akPanel(k, i === l.findIndex(y => TABLOSU.has(y)))).join("")}</div>`).join("")}</div></section>`;
  },
  bolge(k) {
    const c = bolgeIc(k), i = KB.indexOf(k), s = [["silah", c.silah.length], ["Hayalet Silah", c.hay.length], ["aksesuar", c.aks.length], ["ilaç", c.ilac.length], ["boss", c.boss.length]].filter(x => x[1]);
    const bl = (ad, l, ic) => l.length ? `<section class="b"><h2>${ad}</h2>${ic}</section>` : "";
    const yan = (y, a, c) => y ? `<a class="${c}" href="#bolge-${y}"><span class="g ufak" data-r="${y}">${tablo(y, "-k")}</span><span><small>${a}</small>${BOLGE[y]}</span></a>` : `<a class="${c} son" href="#bolgeler"><span><small>Listeye dön</small>Bölgeler</span></a>`;
    return `<section class="manzara${TABLOSU.has(k) ? "" : " duz"}" data-r="${k}">${tablo(k)}<div><a class="geri" href="#bolgeler">${sim("sol")}Bölgeler</a><h1>${BOLGE[k]}</h1><p>${s.map(([a, n]) => `<span><b>${n}</b> ${a}</span>`).join("")}</p></div></section>
${bl("Boss'lar", c.boss, `${c.gec ? `<details class="sir"><summary>Oyun sonu boss'larını göster (spoiler)</summary>` : ""}<ul class="bosslar">${c.boss.map(x => bossKart(x, k)).join("")}</ul>${c.gec ? "</details>" : ""}`)}${bl("Ana silahlar", c.silah, `<div class="izgara">${c.silah.map(kart).join("")}</div>`)}${bl("Hayalet Silahlar", c.hay, `<div class="izgara">${c.hay.map(kart).join("")}</div>`)}${bl("Aksesuarlar", c.aks, `<ul class="envanter">${c.aks.map(eKart).join("")}</ul>`)}${bl("İlaçlar", c.ilac, `<ul class="ilac">${c.ilac.map(iKart).join("")}</ul>`)}
<nav class="komsu" aria-label="Diğer bölgeler">${yan(KB[i - 1], "Önceki", "on")}${yan(KB[i + 1], "Sonraki", "so")}</nav>`;
  },
  boss(sl) {
    const b = BOSSH[sl], { x, ad, gec, k } = b, t = TAKTIK[ad], [adi, un] = ad.split(/, (.+)/), res = BOSSRES[ad], bol = [];
    const ekle = (id, h, ic) => { bol.push([id, h]); return `<section data-b="${id}" class="p"><h2>${h}</h2>${ic}</section>`; };
    const mad = l => `<ul class="mad">${l.map(s => `<li>${tekK(s)}</li>`).join("")}</ul>`;
    const TUR = [["m", "Mavi parlama", "Parry'le"], ["k", "Kırmızı parlama", "Bloklanmaz, kaç"], ["s", "Kara parlama", "Sha-Chi'ni boşaltır, bloklama, kaç"], ["n", "Diğer saldırılar", ""]];
    const say = n => String(n).replace(".", ",");
    const sal = TUR.map(([c, h, ne]) => { const l = t.s.filter(s => s[0] === c); return l.length ? `<div class="sal" data-c="${c}"><h3><i></i>${h}${ne ? `<em>${ne}</em>` : ""}</h3><ul>${l.map(s => `<li><div><b>${s[1]}</b>${/^(Parry'le|Kaç)\.$/.test(s[2]) ? "" : `<p>${tekK(s[2])}</p>`}</div><div class="sg">${s[3] ? `<span class="sn" style="--d:${Math.min(1, s[3] / 1.2).toFixed(3)}" aria-label="Parlamadan vuruşa ${say(s[3])} saniye">${say(s[3])}<small> sn</small></span>` : ""}${klip(b, s)}</div></li>`).join("")}</ul></div>` : ""; }).join("");
    const sol = ekle("sal", "Saldırıları", sal + `<p class="dip">${KLIP[ad] ? "İzle, vuruşun hareketini MetaBot'un Türkçe sayfasında açar. Yavaşlatıp parlama anını da görebilirsin. " : ""}${t.s.some(s => s[3]) ? "Saniyeler, parlamadan vuruşa kadar geçen süre. " : ""}Oyun saldırılara ad vermiyor, buradakileri tanıman için biz yazdık.</p>`);
    const sag = ekle("vur", "Ne zaman vurulur", mad(t.v)) + (t.a ? ekle("asa", "Dövüş nasıl değişir", mad(t.a)) : "") + (t.u ? ekle("dik", "Dikkat", mad(t.u)) : "") + ekle("odu", "Ödülü", odul(x));
    const gecS = t.sil.some(([id]) => sonra(id, b));
    const sil = t.sil.length ? `<div class="izgara sira">${t.sil.map(([id, neden], i) => { const s = HEP[id]; return `<a class="s" href="#silah-${id}" style="--i:${i}"><span class="g" data-r="${s.bolge}">${thumb(id)}</span><h3>${s.ad}</h3><p class="nd">${neden}</p><p class="m"><span>${s.edge ? "Hayalet Silah" : "Ana silah"}</span>${sonra(id, b) ? `<span class="so-e">Sonradan alınır</span>` : ""}</p></a>`; }).join("")}</div>${gecS ? `<p class="dip">Sonradan alınır yazanlar bu dövüşten sonra ele geçer, geri döndüğünde ya da New Game+ için.</p>` : ""}` : `<p>Rehberler bu dövüş için belirli bir silah önermiyor, alıştığınla gir.</p>`;
    const ak = t.ak ? `<div class="tak">${t.ak.map(([n, neden, ty]) => `<button data-esya="${ty || "aks"}|${kac(n)}">${slot(ty || "aks", n)}<span><b>${n}</b><em>${neden}</em></span></button>`).join("")}</div>` : "";
    bol.push(["sil", "Silahlar"]);
    const yan = (y, a, c) => y && y.gec === gec ? `<a class="${c}" href="#boss-${y.slug}"><span class="g ufak"><img src="gorsel/boss/${BOSSRES[y.ad]}.webp" width="256" height="256" loading="lazy" decoding="async" alt=""></span><span><small>${a}</small>${y.ad.split(", ")[0]}</span></a>` : `<a class="${c} son" href="#bosslar"><span><small>Listeye dön</small>Boss'lar</span></a>`;
    const zy = t.z ? elem(t.z) : /zayıflığı yok/.test(t.en || "") ? "Yok" : t.en ? "Belirsiz" : "", not = t.en && t.en !== "Bilinen bir zayıflığı yok." ? t.en : "";
    const hucre = [["Zayıf", zy], ["Dirençli", t.d && elem(t.d)], ["Bağışık", t.b && elem(t.b)], ["Yer", k ? `<a href="#bolge-${k}">${b.bol}</a>` : b.bol]].filter(h => h[1]);
    return `<section class="vitrin bos-v"><div class="vit"><a class="geri" href="#bosslar">${sim("sol")}Boss'lar</a><figure class="buyuk"><img src="gorsel/boss/${res}-b.webp" fetchpriority="high" decoding="async" alt="${kac(ad)}"></figure><div class="kim-s"><h1>${adi}</h1>${un ? `<p class="tr">${un}</p>` : ""}<p class="oz">${t.o}</p>${x[2] ? `<span class="et">İsteğe bağlı</span>` : ""}</div></div></section>
<dl class="kunye bk-n">${hucre.map(([h, v]) => `<div><dt>${h}</dt><dd>${v}</dd></div>`).join("")}</dl>${not ? `<p class="el-not">${not}</p>` : ""}
<div class="ic"><div class="ic-l">${bol.map(([i, a], n) => `<button data-bolum="${i}"${n ? "" : ' aria-current="true"'}>${a}</button>`).join("")}</div></div>
<section class="b govde"><div>${sol}</div><div>${sag}</div></section>
<section class="b" data-b="sil"><h2>Önerilen silahlar</h2>${sil}${ak ? `<h3 class="tak-h">Yanına al</h3>${ak}` : ""}<p class="kay">Bu sayfa rehberlerden ve oyun verisinden derlendi: ${Object.entries(t.k).map(([a, s]) => `<a href="${TKAYNAK[a][1](s)}" target="_blank" rel="noopener">${TKAYNAK[a][0]}</a>`).join(", ")}. Süreler oyun verisinden. Tek bir rehbere dayanan taktikler tek kaynak diye işaretli.</p></section>
<nav class="komsu" aria-label="Diğer boss'lar">${yan(BOSSL[b.i - 1], "Önceki", "on")}${yan(BOSSL[b.i + 1], "Sonraki", "so")}</nav>`;
  },
  bosslar() {
    return `${sahne("bosslar", "Boss'lar", "Hikâye sırasıyla. Birini seç: saldırılarını nasıl karşılayacağını, ne zaman vuracağını ve hangi silahı alacağını gör. Prologdaki Zuo Shang ve The Hunt ile ilk karşılaşma ödül vermediği için listede yok.")}<div class="ic"><div class="ic-l">${BOSS.map(([a], n) => `<button data-bolum="b-${dosya(a)}"${n ? "" : ' aria-current="true"'}>${a}</button>`).join("")}</div></div><div class="b bolge-l">${bossBolge(BOSS)}<details class="sir"><summary>Oyun sonu boss'larını göster (spoiler)</summary>${bossBolge(BOSSGEC)}</details></div>`;
  },
  hikaye() {
    const [so, zu, ...diger] = KISI;
    return `${sahne("hikaye", "Hikâye", "Phantom World, dövüş okullarının ve gizli tarikatların dünyası. Bir gece Order'ın başı Mu Tianmiao öldürülür ve suç Soul'un üstüne kalır.")}
<section class="b kardes"><figure data-r="orman"><img src="gorsel/figur/soul.webp" width="464" height="480" alt="Soul" loading="lazy"><figcaption><h3>${so[0]}</h3><p>${so[1]}</p></figcaption></figure><figure data-r="vadi"><img src="gorsel/figur/zuo-shang.webp" width="329" height="480" alt="Zuo Shang" loading="lazy"><figcaption><h3>${zu[0]}</h3><p>${zu[1]}</p></figcaption></figure></section>
<section class="gun"><img src="gorsel/sahne/gun66.webp" alt="" loading="lazy"><div><h2>66 gün</h2><p>İki kan kardeş dövüşür, ikisi de ölümcül yaralanır. Soul'a takılan Tainted Heart onu ayakta tutar, ama yalnızca 66 gün. Bu sürede Radiant Heart'ı bulmalı ve efendisini gerçekte kimin, neden öldürdüğünü çözmelidir.</p><p>Normal oyunda acele etmen gerekmez. Yalnızca oyunu bir kez bitirince açılan 66 Days modunda her ölüm bir gün götürür.</p></div></section>
<section class="b"><h2>Kim kimdir?</h2><ul class="kisi">${diger.map(([a, b]) => `<li class="p">${yuz(a)}<div><h3>${a}</h3><p>${b}</p></div></li>`).join("")}</ul></section>
<section class="b"><h2>Taraflar</h2><div class="uc">${GRUP.map(([a, b]) => `<div class="p"><h3>${a}</h3><p>${b}</p></div>`).join("")}</div></section>
<section class="b"><h2>Olay örgüsü</h2><p class="ust">Her başlık o bölümün spoiler'ını içerir. Nerede kaldıysan oraya kadar aç.</p><div class="orgu">${OLAY.map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join("")}</div></section>
<section class="b govde"><div class="ser"><h2>Sonlar</h2>${SON.map(([a, b, c]) => `<details><summary>${a}</summary><p><b>Koşul:</b> ${b}</p><p>${c}</p></details>`).join("")}</div><div><section class="p"><h2>Gerçek sonu kaçırma</h2><ul class="mad"><li>Pangzhen arka sokağında Green Serpent House yakınından Mirage Estate'e geçince bazı mor hikâyeler ve Crimson Forest çanları kapanır. Önce ayrı kayıt al.</li><li>Beş Lóng Pillar sınavını ve Secrets at the Heart of the Lake görevini bitir.</li><li>KeenGamer, Quick Hand Zhang'ın 16 eşyasını, Zhu Yuan'ı ve Bi Feng'i de şart sayıyor. Kaynaklar burada tam örtüşmüyor, garanti olsun diye hepsini yap.</li><li>The Last Chance çanından önce her şey bitmiş olsun. Son, Leng Tu dövüşü başladığı anda kesinleşir.</li></ul></section></div></section>`;
  },
  dovus() {
    const isaret = (c, res, h, p) => `<div class="p isaret ${c}"><div><img src="gorsel/sahne/parla.webp" width="960" height="540" alt="" loading="lazy">${res}</div><h3>${h}</h3><p>${p}</p></div>`;
    const T = [[tus("[H]"), "Hafif saldırı"], [tus("[A]"), "Ağır saldırı", "Sha-Chi harcar"], [tus("[L1]"), "Blok ve parry", "Basılı tut ya da tam anında dokun"], [tus("[R1]"), "Kaçınma", "Basılı tutup hareket edersen koşu"], [tus("[O]"), "İnfaz ve etkileşim", "Suikast da bununla"], [tus("[L2]"), "Power Surge", "1 Essence harcar"], [tus("[R2]"), "Hayalet Silah", "Remnant Spark harcar"], [`<kbd>${tusSekil(plat === "xbox" ? "A" : "✕")}</kbd>`, "Zıplama ve tırmanma"], ["<kbd>Yön sol</kbd>", "Ana silah değiştir"], ["<kbd>Yön sağ</kbd>", "Hayalet Silah değiştir"], ["<kbd>Yön ↑↓</kbd>", "İlaçlar"], [`<kbd>${plat === "xbox" ? "RS" : "R3"}</kbd>`, "Hedefe kilitlen", "Sağ analoğa bas"], [`<kbd>${plat === "xbox" ? "LS" : "L3"}</kbd>`, "Eğil, gizlen", "Sol analoğa bas"]];
    return `${sahne("dovus", "Dövüş rehberi", "Her şey Sha-Chi üzerine kurulu: seninki bitmeden düşmanınkini bitir, gardı kırılınca infaz et.")}
<section class="b"><h2>Parlamayı oku</h2><div class="uc">${isaret("mavi", "<i></i>", "Mavi: parry", `${tus("[L1]")} tuşuna darbe değmeden hemen önce bas. Basılı tutma, dokun. Düşmanın Sha-Chi'si ciddi erir ve arkasına geçersin.`)}${isaret("kirmizi", "<i></i>", "Kırmızı: kaç", "Bloklanamaz, parry'lenemez. Tam vuruş anında kaçın. Kusursuz kaçınma da seni düşmanın arkasına geçirir.")}${isaret("sb", `<img class="ust-r" src="gorsel/sahne/parla-sb.webp" width="960" height="540" alt="" loading="lazy">`, "Siyah beyaz ekran: mutlaka kaç", "Değerse bütün Sha-Chi'n gider ve açık kalırsın. Çoğu karşı saldırı duruşu da bunu tutmaz.")}</div></section>
<section class="b"><div class="yan-b"><h2>Tuşlar</h2>${tusSec()}</div><ul class="tuslar">${T.map(([k, a, n]) => `<li class="p">${k}<span><b>${a}</b>${n ? `<em>${n}</em>` : ""}</span></li>`).join("")}</ul><details><summary>PC varsayılanları</summary><p>Hafif saldırı sol tık, ağır saldırı F, blok sağ tık, kaçınma sol Shift, infaz ve etkileşim E, Power Surge Q, Hayalet Silah sol Ctrl, ana silah değiştirme 1, Hayalet Silah değiştirme 2, ilaçlar R ve T, zıplama Space, eğilme C, kilitlenme orta tık, Mind's Eye V, harita M.</p></details></section>
<section class="b"><h2>Dövüşün döngüsü</h2><ol class="kademe dongu">${["Mavi saldırıları parry'le. Her parry düşmanın Sha-Chi'sini düşürür, Essence biriktirir.", "Boşluk bulunca ağır kombo vur. Sha-Chi'n azalınca silah değiştir, enerjin dolar.", `Düşmanın gardı kırılınca ${tus("[O]")} ile infaz et ya da en büyük hamleni vur.`, "Power Surge'ü boss'un tehlikeli hamlesini kesmek için sakla."].map((t, i) => `<li class="p"><b>${i + 1}</b><p>${t}</p></li>`).join("")}</ol></section>
<section class="b"><h2>Zorluk seçimi</h2><div class="uc dortlu">${[["Wayfarer", "Hikâye için. Düşman %30 daha az hasar verir, blok çok daha az Sha-Chi harcar, parry penceresi genişler."], ["Pathbreaker", "Oyunun varsayılanı. İlk tur için bunu seç. Dövüş dışında ilk üç zorluk arasında istediğin an geçebilirsin."], ["Hellwalker", "Baştan açık olanların en zoru. Blok tam Sha-Chi götürür, boss'lar bazı saldırıların sert halini kullanır."], ["66 Days", "Oyunu bitirince açılır. Hellwalker zorluğu, her ölüm bir gün. Parry penceresi daha da dar, tur içinde değiştirilemez."]].map(([a, b], i) => `<div class="p"><span class="cent zr" aria-hidden="true">${[1, 2, 3, 4].map(k => `<i${k <= i + 1 ? ' class="d"' : ""}></i>`).join("")}</span><h3>${a}</h3><p>${b}</p></div>`).join("")}</div></section>
<section class="b govde"><div><section class="p"><h2>İşini kolaylaştıran tavsiyeler</h2><ul class="mad"><li>Remnant Dust sınırlı, çünkü düşmanlar yeniden doğmaz. Malzemeye değil yükseltmeye harca.</li><li>Boundless Capacity yeteneğini erken al. 10.000 Remnant Dust karşılığı bir aksesuar yuvası açar.</li><li>Ancient Armor Fragment'ı Crimson Manor yakınından al, tam geliştirilince %40'a kadar hasar keser.</li><li>Mavi parlayan Memory Flower'ları topla, en yüksek canını artırır.</li><li>Haritada kırmızı simge doğru aletin eksik olduğunu, yeşil simge artık açabileceğini gösterir.</li><li>Arkadan ya da yukarıdan fark edilmeden yaklaş, tek vuruşta suikast yap.</li><li>Puppet, Golden Body ve Phantom Body düşmanlara kanama ve can çalma işlemez. İkinci silahın bunlara uygun olsun.</li></ul></section></div><div><section class="p"><h2>Kaçırılabilen dört erken iş</h2><ul class="mad"><li><b>Apprentice Healer:</b> Yu'er'in istediği üç otu Crimson Forest'e geçmeden teslim et. Medicine Case bu görevden gelir.</li><li><b>Hırsız kampı hikâyeleri:</b> Crimson Forest'ta Bai Chilian'ı yenmeden önce bitir.</li><li><b>Flesh Lily:</b> Yu'er için, Village of Lu'ya varmadan önce al.</li><li><b>Old Man Gen'in isteği:</b> Tüneli temizleyince Village of Lu'ya dönüp isteğini kabul et, Pangzhen arka sokağına ondan sonra gir. Kaçarsa War Wagon da kaçar.</li></ul></section></div></section>
<section class="b"><h2>Oyundaki İngilizce terimler</h2><dl class="cift">${SOZLUK.map(([a, b]) => `<div><dt>${a}</dt><dd>${tus(b)}</dd></div>`).join("")}</dl></section>`;
  },
  setler() {
    return `${bas("Hazır setler", "Kaynaklardaki setlerden ve silahların özelliklerinden derledim. Başlangıç noktası olarak kullan, elindekine göre değiştir.")}<section class="b liste setler">${SET.map(([a, k, s, e, ak, n]) => `<article class="p"><div class="set-s">${s.map(i => `<a href="#silah-${i}"><span class="g" data-r="${HEP[i].bolge}">${thumb(i)}</span><b>${HEP[i].ad}</b></a>`).join("")}</div><div class="set-y"><h2>${a}</h2><p class="m">${k}</p><p>${n}</p><ul>${e.map(i => `<li><a href="#silah-${i}">${ufak(i)}<span>${HEP[i].ad}</span></a></li>`).join("")}${ak.split(", ").map(i => `<li>${AKS[i] ? `<button data-esya="aks|${kac(i)}">${slot("aks", i)}<span>${i}</span></button>` : `<p><span>${i}</span></p>`}</li>`).join("")}</ul></div></article>`).join("")}</section>`;
  },
  kaynaklar() {
    const k = [["kungfupunk.com", "https://kungfupunk.com/weapons", "Beceriler, seviye açılımları, sıralama oyları, set fikirleri"], ["AllThings.How", "https://allthings.how/phantom-blade-zero-weapons-list/", "Tuşlar, oyundaki beceri metinleri, silah yerleri, aksesuarlar, ilaçlar, boss'lar, sonlar"], ["metabot.gg", "https://metabot.gg/en/phantom-blade-zero", "İlaç, boss, Outlaw Warblade ve One-Eyed Bow görselleri"], ["React Bits", "https://reactbits.dev", "Işık, kaydırma, açılan harita ve sayaç hareketlerinin fikri"], ["metabot.gg boss sayfaları", "https://metabot.gg/en/phantom-blade-zero/bosses", "Boss saldırılarının renkleri, süreleri ve element dirençleri"], ["guiapbz, kungfupunk, phantomblade.xyz, mapmaster, pbzguide, Raider King", "https://guiapbz.quest/en/bosses/", "Boss taktikleri. Her sayfanın altında kendi kaynakları var"], ["metabot.gg silah sayfaları", "https://metabot.gg/en/phantom-blade-zero/weapons", "Kombo tuşları, seviye çarpanı ve yükseltme bedelleri"], ["pbz.gg", "https://pbz.gg/weapons/", "Kombo uzunlukları ve 1-30 arası seviye tablolarının karşılaştırması"], ["Raider King silah listesi", "https://raiderking.com/phantom-blade-zero-all-weapons-phantom-edges-list-locations-elements-stats/", "Tavlanmış silahların değerleri"], ["KeenGamer", "https://www.keengamer.com/articles/guides/phantom-blade-zero-best-weapons-tier-list/", "Silah ve Hayalet Silah sıralaması, boss ödülleri"], ["thephantombladezero.wiki", "https://thephantombladezero.wiki/weapons/all-weapons-list/", "Silah türleri, başlangıç değerleri, ruh tavlama malzemeleri"], ["thegameswiki.com", "https://thegameswiki.com/phantom-blade-zero/wiki/weapons", "Başlangıç saldırı ve gard kırma değerleri"], ["GamesRadar", "https://www.gamesradar.com/games/action-rpg/phantom-blade-zero-tips/", "Genel oynanış tavsiyeleri"], ["Wikipedia", "https://en.wikipedia.org/wiki/Phantom_Blade_Zero", "Oyun ve hikâye özeti"], ["Millî Gazete", "https://www.milligazete.com.tr/phantom-blade-zero-turkce-yama-cikti-mi-nereden-indirilir-nasil-kurulur-ps5te-calisir-mi", "Türkçe dil desteğinin durumu"]];
    return `${bas("Kaynaklar", "Bilgiler 28 Aralık 2026'da İngilizce hayran wikilerinden ve oyun sitelerinden derlendi. Oyun güncellenirse sayılar değişebilir.")}<section class="b liste govde"><div><section class="p"><h2>Ne nereden</h2><dl class="cift tek">${k.map(([a, u, n]) => `<div><dt><a href="${u}">${a}</a></dt><dd>${n}</dd></div>`).join("")}</dl></section></div><div><section class="p"><h2>Bilmen gerekenler</h2><ul class="mad"><li>"Nasıl kullanılır" adımları, becerilerin açıklamalarından yazılmış yorumumdur. Oyunda tek tek denenmedi.</li><li>Öğrenme zorluğu, ikinci silah önerileri ve Hayalet Silah grupları da bu sitenin yorumudur.</li><li>28 Aralık 2026'da silah becerileri ve tuşlar ikinci bir kaynakla, oyundaki beceri metinlerini aktaran AllThings.How ile tek tek karşılaştırıldı. İlk kaynak infaz tuşunu R1 diye yazıyordu. Doğrusu PlayStation'da ○, Xbox'ta B, PC'de E. R1 kaçınmadır.</li><li>Başlangıç değerleri 1. seviye silah kartlarından. Freezing Chaos ve tavlanmış üç biçimin değeri bulunamadı, o yüzden boş.</li><li>Chaos Iron Fragment II'nin kimden düştüğünde kaynaklar ayrılıyor: Yucong ya da Aberrant Three-faced Puppet. İkisi de aynı yerde, Triple Threat görevinde.</li><li>Oyun görselleri © PARAWULIN PRODUCTION LIMITED / S-GAME. Silah, aksesuar, malzeme, karakter ve bölge haritası görselleri kungfupunk.com, ilaç, boss, Outlaw Warblade ve One-Eyed Bow görselleri metabot.gg üzerinden alındı. Silah ve eşyaların düz zemini kaldırıldı.</li><li>Tavlanmış üç biçim de temel silahın görselini kullanıyor.</li><li>Vessel Restorative'in kaç kullanımlık olduğunda kaynaklar anlaşamıyor (1 ya da 2).</li></ul></section></div></section>`;
  }
};
/* eşya ayrıntısı: telefonda alttan, geniş ekranda sağdan açılır */
const detay = (t, ad) => {
  const l = t === "ilac" ? ILAC : AKSESUAR, i = l.findIndex(a => a[0] === ad), a = l[i], yer = a[4], k = bolgeBul(yer);
  const yan = (d, s) => { const y = l[(i + d + l.length) % l.length]; return `<button data-esya="${t}|${kac(y[0])}" aria-label="${d < 0 ? "Önceki" : "Sonraki"}: ${kac(y[0])}">${sim(s)}</button>`; };
  const setler = t === "aks" ? SET.filter(s => s[4].split(", ").includes(ad)) : [];
  const iki = t === "ilac" ? [["Seviye 1", a[2]], ["Seviye 7", a[3]]] : [["Etkisi", a[2]], ["Geliştirilince", a[3]]];
  return `<div class="g" data-kt="${t === "ilac" ? "ilac" : a[1]}">${esyaImg(t, ad)}<div class="det-t">${yan(-1, "sol")}${yan(1, "sag")}<button data-kapat aria-label="Kapat">${sim("kapat")}</button></div></div><div class="det-y"><p class="m">${t === "ilac" ? "İlaç" : KAT[a[1]] + " aksesuarı"}</p><h2>${ad}</h2>${t === "ilac" ? `<p class="tr">${a[1]}</p>${canCub(a)}<p>${a[5]}</p>` : ""}<dl>${iki.map(([x, y]) => `<div><dt>${x}</dt><dd>${y}</dd></div>`).join("")}</dl><p class="det-n">${sim("yer")}<span>${yer}</span></p>${k ? `<a class="dug" href="#bolge-${k}">${BOLGE[k]}${sim("sag")}</a>` : ""}${setler.length ? `<p class="m">Şu setlerde var: ${setler.map(s => `<a href="#setler">${s[0]}</a>`).join(", ")}</p>` : ""}</div>`;
};
const TAM = new Set(["ana", "bosslar", "hikaye", "dovus", "silah", "bolge", "boss"]), AIT = { hayalet: "silahlar", ilaclar: "esyalar", tavlama: "esyalar", yukseltme: "esyalar", bolge: "bolgeler", boss: "bosslar" };

/* hafif hareketler: fikirler React Bits'ten (Light Rays, Depth Carousel, Accordion Gallery, Count Up), kod bu site için yazıldı */
const isikAc = (() => {
  const c = document.createElement("canvas"); c.className = "isik"; c.setAttribute("aria-hidden", "true");
  const V = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  /* yukarıdaki bir noktadan aşağı açılan, birbirine ters kayan iki ince ışın katmanı */
  const P = `precision highp float;uniform vec2 b,o;uniform float h,t,k;
void main(){vec2 q=gl_FragCoord.xy*k;vec2 p=vec2(q.x-o.x,b.y-q.y+o.y)/h;float r=length(p),a=atan(p.x,p.y);
float s=smoothstep(.15,1.,(.5+.5*sin(a*17.+t*.23))*(.5+.5*sin(a*7.-t*.13+4.)))*.7+smoothstep(.4,1.,.5+.5*sin(a*29.-t*.19+2.))*.3;
float l=exp(-a*a*4.5)*(.22+.78*s)*smoothstep(1.75,.2,r)*.2;
l=max(0.,l+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.);gl_FragColor=vec4(vec3(.82,.91,.88)*l,l);}`;
  let gl = null, denendi = false, u, kare = 0, son = 0, gorunur = false, w = 0, h = 0;
  const kur = () => {
    denendi = true; gl = c.getContext("webgl", { antialias: false, depth: false, powerPreference: "low-power" }); if (!gl) return;
    const s = gl.createProgram(); for (const [t, k] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, P]]) { const x = gl.createShader(t); gl.shaderSource(x, k); gl.compileShader(x); gl.attachShader(s, x); }
    gl.linkProgram(s); if (!gl.getProgramParameter(s, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(s); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(s, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(s, "p"), 2, gl.FLOAT, false, 0, 0);
    u = Object.fromEntries(["b", "o", "h", "t", "k"].map(n => [n, gl.getUniformLocation(s, n)]));
  };
  const olc = () => {
    const v = c.parentElement, r = v && $(".buyuk img", v); if (!gl || !r) return; const a = v.getBoundingClientRect(), g = r.getBoundingClientRect();
    if (a.width !== w || a.height !== h) { w = a.width; h = a.height; c.width = Math.ceil(w / 2); c.height = Math.ceil(h / 2); gl.viewport(0, 0, c.width, c.height); }
    const y = Math.max(300, g.bottom - a.top); gl.uniform2f(u.b, w, h); gl.uniform1f(u.k, w / c.width); gl.uniform1f(u.h, y); gl.uniform2f(u.o, g.left - a.left + g.width * .56, y * .22); boya(son);
  };
  const boya = z => { gl.uniform1f(u.t, 40 + z / 1000 % 3000); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const don = z => { kare = 0; if (!c.isConnected || !gorunur || document.hidden || az.matches) return; if (z - son > 32) { son = z; boya(z); } kare = requestAnimationFrame(don); };
  const surdur = () => { if (gl && !kare) kare = requestAnimationFrame(don); };
  const bak = new IntersectionObserver(e => { gorunur = e[e.length - 1].isIntersecting; surdur(); }), boyut = new ResizeObserver(olc);
  document.addEventListener("visibilitychange", surdur);
  c.addEventListener("webglcontextlost", () => { gl = null; c.remove(); });
  return v => { bak.disconnect(); boyut.disconnect(); if (!denendi) kur(); if (!gl) return; v.prepend(c); w = 0; olc(); bak.observe(c); boyut.observe(v); };
})();

/* öne çıkan silahlar: parmakla kayan, arkaya doğru küçülen sıra */
function diziAc(el) {
  const ray = $(".dizi-r", el), kart = $$(".dz", el), nok = $$(".dizi-n i", el), n = kart.length;
  let yer = 0, hedef = 0, kare = 0, tut = null, yan = null;
  const fark = i => ((i - yer + n / 2) % n + n) % n - n / 2;
  const diz = () => {
    kart.forEach((k, i) => { const o = fark(i), m = Math.abs(o); k.style.transform = `translateX(${(o * 74 - Math.sign(o) * Math.max(0, m - 1) * 16).toFixed(2)}%) translateZ(${(-m * 130).toFixed(1)}px) rotateY(${(-Math.max(-1, Math.min(1, o)) * 9).toFixed(2)}deg)`; k.style.zIndex = 20 - Math.round(m * 4); k.style.setProperty("--g2", Math.min(.86, m * .5).toFixed(3)); k.style.visibility = m > 2.45 ? "hidden" : ""; });
    const a = ((Math.round(yer) % n) + n) % n; nok.forEach((x, i) => x.classList.toggle("d", i === a));
  };
  const don = () => { kare = 0; const d = hedef - yer; if (Math.abs(d) < .002 || az.matches) yer = hedef; else yer += d * .15; diz(); if (yer !== hedef) kare = requestAnimationFrame(don); };
  const kay = h => { hedef = h; if (!kare) kare = requestAnimationFrame(don); };
  const orta = k => Math.abs(fark(kart.indexOf(k))) < .5;
  ray.addEventListener("pointerdown", e => { if (e.button) return; const k = e.target.closest(".dz"); yan = k && !orta(k) ? k : null; tut = { x: e.clientX, yer, z: e.timeStamp, kaydi: false }; });
  ray.addEventListener("pointermove", e => {
    if (!tut) return; const d = e.clientX - tut.x; if (!tut.kaydi && Math.abs(d) < 7) return;
    if (!tut.kaydi) { tut.kaydi = true; ray.setPointerCapture(e.pointerId); } cancelAnimationFrame(kare); kare = 0; yer = hedef = tut.yer - d / (kart[0].offsetWidth * .74); diz();
  });
  const birak = e => { if (!tut) return; const { kaydi, x, z, yer: b } = tut, d = e.clientX - x, hiz = Math.abs(d) / Math.max(1, e.timeStamp - z); tut = kaydi ? { bitti: true } : null; if (kaydi) { const y = Math.round(yer); kay(y === Math.round(b) && hiz > .35 ? Math.round(b) - Math.sign(d) : y); setTimeout(() => { tut = null; }, 0); } };
  ray.addEventListener("pointerup", birak); ray.addEventListener("pointercancel", birak);
  ray.addEventListener("dragstart", e => e.preventDefault());
  ray.addEventListener("click", e => { const k = e.target.closest(".dz"); if (tut?.bitti || yan) { e.preventDefault(); e.stopPropagation(); if (!tut?.bitti && k) kay(hedef + Math.round(fark(kart.indexOf(k)))); } yan = null; });
  ray.addEventListener("focusin", e => { const k = e.target.closest(".dz"); if (k?.matches(":focus-visible") && !orta(k)) kay(Math.round(yer + fark(kart.indexOf(k)))); });
  el.addEventListener("keydown", e => { const y = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (y) { e.preventDefault(); kay(Math.round(hedef) + y); const k = kart[((Math.round(hedef) % n) + n) % n]; if (ray.contains(document.activeElement)) k.focus({ preventScroll: true }); } });
  $$("[data-dizi]", el).forEach(d => d.addEventListener("click", () => kay(Math.round(hedef) + +d.dataset.dizi)));
  diz();
}

/* bölgeler: fareyle üstüne gelince ya da dokununca genişler, açıkken dokununca bölgeye girer */
function akorAc(el) {
  const dar = matchMedia("(max-width:900px)"); let kapali = null;
  const ac = p => { const l = dar.matches ? el : p.parentElement; $$(".acik", l).forEach(x => x !== p && x.classList.remove("acik")); p.classList.add("acik"); };
  if (dar.matches) ac($(".acik", el));
  const hangi = e => e.target.closest(".ak");
  el.addEventListener("pointerover", e => { const p = hangi(e); if (p && e.pointerType === "mouse") ac(p); });
  el.addEventListener("focusin", e => { const p = hangi(e); if (p?.matches(":focus-visible")) ac(p); });
  el.addEventListener("pointerdown", e => { const p = hangi(e); kapali = p && e.pointerType !== "mouse" && !p.classList.contains("acik") ? p : null; });
  el.addEventListener("click", e => { const p = hangi(e); if (p && p === kapali) { e.preventDefault(); e.stopPropagation(); ac(p); } kapali = null; });
}

/* silah değerleri görününce sıfırdan sayar */
let sayGoz = null;
function sayAc() {
  sayGoz?.disconnect(); const l = $$("[data-say]"); if (!l.length || az.matches) return;
  sayGoz = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const s = e.target, v = +s.dataset.say; let ilk = 0; sayGoz.unobserve(s); s.closest(".cu").classList.remove("bekle");
    const say = z => { ilk ||= z; const k = Math.min(1, (z - ilk) / 1000); if (s.dataset.dur) return; s.textContent = bin(Math.round(v * (1 - (1 - k) ** 3))); if (k < 1 && s.isConnected) requestAnimationFrame(say); };
    requestAnimationFrame(say);
  }), { rootMargin: "0px 0px -40px" });
  l.forEach(s => { s.textContent = "0"; s.closest(".cu").classList.add("bekle"); sayGoz.observe(s); });
}
/* kombo tuşları görününce sırayla basılır */
function akisAc(a) {
  if (az.matches) return; a.classList.add("bek");
  const g = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; g.disconnect(); a.classList.replace("bek", "gor"); }, { threshold: .4 }); g.observe(a);
}
function canlan(yeni) {
  const ks = $(".akis"); if (ks && yeni) akisAc(ks);
  const v = $(".vitrin"), d = $(".dizi"), a = $(".akor");
  if (v) isikAc(v); if (d) diziAc(d); if (a) akorAc(a); if (yeni) sayAc();
}


/* süzme */
const uy = (q, ...a) => kucuk(q).trim().split(/\s+/).every(k => kucuk(a.join(" ")).includes(k));
const sil = v => v ? ` <button data-sil>Temizle</button>` : "";
function ciz() {
  if ($("#liste")) {
    let l = SILAH.filter(x => (!F.tip || x.tip === F.tip) && (!F.stil || x.stil.includes(F.stil)) && (!F.bolge || x.bolge === F.bolge) && (!F.ben || buldum.has(x.id)) && uy(F.q, x.ad, x.tr, x.oz, ...x.stil.map(s => STIL[s]), ...x.b.flat()));
    if (F.sira === "guc") l = [...l].sort((a, b) => b.sl[0] - a.sl[0]); if (F.sira === "oy") l = [...l].sort((a, b) => b.oy - a.oy); if (F.sira === "kolay") l = [...l].sort((a, b) => a.zor - b.zor);
    const n = !!F.tip + !!F.bolge + F.ben + (F.sira !== "oyun");
    $("#suzn").textContent = n || "";
    $("#say").innerHTML = (l.length ? `${l.length} silah` : F.ben && !buldum.size ? "Henüz silah işaretlemedin. Silah sayfasındaki düğmeyle ekleyebilirsin." : "Bu süzgeçlere uyan silah yok.") + sil(F.q || F.stil || n);
    $("#liste").innerHTML = l.map(kart).join("");
  }
  if ($("#eliste")) { const l = EDGE.filter(x => (!FE.rol || x.rol === FE.rol) && uy(FE.q, x.ad, x.tr, x.oz, x.kesif || "", ROL[x.rol])); $("#esay").innerHTML = (l.length ? `${l.length} Hayalet Silah` : "Eşleşen Hayalet Silah yok.") + sil(FE.q || FE.rol); $("#eliste").innerHTML = l.map(kart).join(""); }
  if ($("#aliste")) { const l = AKSESUAR.filter(a => (!FA.kat || a[1] === FA.kat) && uy(FA.q, ...a)); $("#asay").innerHTML = (l.length ? `${l.length} aksesuar` : "Eşleşen aksesuar yok.") + sil(FA.q || FA.kat); $("#aliste").innerHTML = l.map(eKart).join(""); }
}
const DIZIN = [...SILAH.map(x => [x.ad, x.tr, "Ana silah", "silah-" + x.id]), ...EDGE.map(x => [x.ad, x.tr, "Hayalet Silah", "silah-" + x.id]), ...ILAC.map(x => [x[0], x[1], "İlaç", "", "ilac"]), ...AKSESUAR.map(x => [x[0], x[2], "Aksesuar", "", "aks"]), ...KB.map(k => [BOLGE[k], "Orada ne var?", "Bölge", "bolge-" + k]), ...BOSSL.filter(b => !b.gec).map(b => [b.ad, "", "Boss, " + b.bol, "boss-" + b.slug, "", b.k]), ...KISI.map(x => [x[0], "", "Karakter", "hikaye"]), ...SOZLUK.map(x => [x[0], "", "Terim", "dovus"])];

/* arama penceresi */
const dAra = $("#ara"), dMenu = $("#menu"), dDet = $("#detay"), gen = $("#genel"), sonuc = $("#sonuc"), PEN = [dAra, dMenu, dDet];
const gorselD = d => d[3].startsWith("silah-") ? ufak(d[3].slice(6)) : d[4] ? slot(d[4], d[0]) : d[2] === "Bölge" ? `<span class="g ufak tb" data-r="${d[3].slice(6)}">${tablo(d[3].slice(6), "-k")}</span>` : d[2].startsWith("Boss") ? bossYuz(d[0], d[5]) : YUZ[d[0]] ? yuz(d[0]) : `<span class="g ufak">${sim(d[2] === "Terim" ? "dovus" : d[2] === "Karakter" ? "hikaye" : "boss")}</span>`;
const satir = d => { const ic = `${gorselD(d)}<span><b>${d[0]}</b>${d[1] ? `<em>${d[1]}</em>` : ""}</span><small>${d[2]}</small>`; return d[4] ? `<button class="sr" data-esya="${d[4]}|${kac(d[0])}">${ic}</button>` : `<a class="sr" href="#${d[3]}">${ic}</a>`; };
function ara() {
  const q = gen.value.trim();
  if (q.length < 2) { sonuc.innerHTML = `<p>Şunları deneyebilirsin</p><div class="cip">${["kanama", "yay", "Sha-Chi", "zehir", "Zuo Shang", "maske"].map(k => `<button data-dene="${k}">${k}</button>`).join("")}</div>`; return; }
  const k = kucuk(q), l = DIZIN.filter(d => uy(q, d[0], d[1])).sort((a, b) => kucuk(b[0]).startsWith(k) - kucuk(a[0]).startsWith(k)).slice(0, 12);
  const s = Object.entries(STIL).filter(([, a]) => uy(q, a)).map(([a, b]) => `<a class="sr" href="#silahlar" data-stilgit="${a}"><span class="g ufak">${sim("silah")}</span><span><b>${b}</b><em>Bu tarza uyan silahlar</em></span><small>Tarz</small></a>`).join("");
  sonuc.innerHTML = s + l.map(satir).join("") || `<p>"${kac(q)}" için sonuç yok. İngilizce adıyla da deneyebilirsin.</p>`;
}
const ac = d => { d.showModal(); if (d === dAra) { gen.value = ""; ara(); gen.focus(); } };
const kapat = () => PEN.forEach(d => d.open && d.close());
const esyaAc = v => { const [t, ad] = v.split("|"), yeni = !dDet.open; if (yeni) kapat(); dDet.innerHTML = detay(t, ad); dDet.setAttribute("aria-label", ad); dDet.scrollTop = 0; if (yeni) { dDet.showModal(); $("[data-kapat]", dDet).focus({ preventScroll: true }); } };
gen.addEventListener("input", ara);
dAra.addEventListener("keydown", e => {
  const l = $$(".sr", sonuc), i = l.indexOf(document.activeElement);
  if (e.key === "ArrowDown" && l.length) { e.preventDefault(); l[Math.min(i + 1, l.length - 1)].focus(); }
  if (e.key === "ArrowUp" && i >= 0) { e.preventDefault(); i ? l[i - 1].focus() : gen.focus(); }
  if (e.key === "Enter" && document.activeElement === gen && l[0]) { e.preventDefault(); l[0].click(); }
});
dDet.addEventListener("keydown", e => {
  const l = $$(".det-t [data-esya]", dDet), y = { ArrowLeft: 0, ArrowRight: 1 }[e.key];
  if (y !== undefined && l[y]) { e.preventDefault(); esyaAc(l[y].dataset.esya); $$(".det-t button", dDet)[y].focus(); }
});
addEventListener("keydown", e => {
  if (PEN.some(d => d.open)) return;
  if ((e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) { e.preventDefault(); ac(dAra); }
});

/* sayfa geçişi: geri dönünce aynı yerde kalır, tıklanan silah büyüyerek açılır */
try { history.scrollRestoration = "manual"; } catch {}
const yer = {}, az = matchMedia("(prefers-reduced-motion:reduce)");
let simdi = "", tik = 0, tikImg = null, goz = null;
const adres = () => location.hash.slice(1) || "ana";
function yerles(h, y) {
  const s = h.startsWith("silah-") && HEP[h.slice(6)], b = h.startsWith("bolge-") && BOLGE[h.slice(6)], o = h.startsWith("boss-") && BOSSH[h.slice(5)];
  const g = s ? "silah" : b ? "bolge" : o ? "boss" : h.startsWith("boss-") ? "bosslar" : h.startsWith("silah-") ? "silahlar" : h.startsWith("bolge-") ? "bolgeler" : GOV[h] && !["silah", "bolge", "boss"].includes(h) ? h : "ana";
  sayfa.innerHTML = s || b || o ? GOV[g](h.slice(o ? 5 : 6)) : GOV[g](); ciz();
  document.body.dataset.s = g; document.body.classList.toggle("tam", TAM.has(g));
  const ait = s ? "silahlar" : AIT[g] || g;
  $$("#ust nav a, #alt a, #menu a").forEach(a => a.hash === "#" + ait ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const sk = $(".sekme [aria-current]"); if (sk) sk.parentElement.scrollLeft = sk.offsetLeft - 60;
  const yeni = simdi !== h; simdi = h; svYaz(seviye, 1); scrollTo(0, y); izle(); ustBar(); canlan(yeni);
}
function git() {
  const h = adres(), geri = performance.now() - tik > 1500, y = geri ? yer[h] || 0 : 0, once = simdi;
  if (once) yer[once] = scrollY;
  const img = geri ? null : tikImg; tik = 0; tikImg = null; kapat();
  const bitir = () => { yerles(h, y); sayfa.focus({ preventScroll: true }); };
  if (!once || !document.startViewTransition || az.matches || document.hidden) return bitir();
  const buyuk = $(".buyuk img");
  if (img && h.startsWith("silah-")) { if (buyuk) buyuk.style.viewTransitionName = "none"; img.style.viewTransitionName = "silah"; }
  let k = null;
  const t = document.startViewTransition(() => { bitir(); if (once.startsWith("silah-") && !$(".buyuk")) { k = $(`.izgara a[href="#${once}"] img`); if (k) k.style.viewTransitionName = "silah"; } });
  t.ready.catch(() => {}); t.finished.catch(() => {}).then(() => { if (k) k.style.viewTransitionName = ""; });
}
/* sayfa içi başlıklar: hangi bölümdeysek onu işaretle */
function izle() {
  goz?.disconnect(); const dug = $$(".ic-l button"); if (!dug.length) return;
  const bul = k => $(`[data-b="${k}"]`) || document.getElementById(k);
  goz = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { const k = e.target.dataset.b || e.target.id; dug.forEach(d => { const b = d.dataset.bolum === k; b ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"); if (b) { const p = d.parentElement; p.scrollTo({ left: d.offsetLeft - p.clientWidth / 2 + d.offsetWidth / 2, behavior: az.matches ? "auto" : "smooth" }); } }); } }, { rootMargin: "-18% 0px -74% 0px" });
  dug.forEach(d => { const b = bul(d.dataset.bolum); if (b) goz.observe(b); });
}
const ustBar = () => $("#ust").classList.toggle("dolu", scrollY > 24);
addEventListener("scroll", ustBar, { passive: true });
addEventListener("hashchange", git);

sayfa.addEventListener("input", e => {
  const t = e.target; if (t.id === "svr") return svYaz(+t.value); const o = { fq: [F, "q"], ftip: [F, "tip"], fbolge: [F, "bolge"], fsira: [F, "sira"], feq: [FE, "q"], faq: [FA, "q"] }[t.id];
  if (o) { o[0][o[1]] = t.value; ciz(); }
});
document.addEventListener("click", e => {
  if (PEN.includes(e.target)) return kapat();
  const t = e.target.closest("button,a"); if (!t) return; const d = t.dataset;
  if (d.stilgit) Object.assign(F, { q: "", tip: "", bolge: "", ben: false, stil: d.stilgit });
  if (t.tagName === "A") {
    if (!t.hash || t.host !== location.host && t.protocol.startsWith("http") && !t.getAttribute("href").startsWith("#")) return;
    tik = performance.now(); tikImg = $("img", t);
    if (t.hash === location.hash) git();
    return;
  }
  const ortala = p => { if (p.scrollWidth > p.clientWidth) p.scrollTo({ left: t.offsetLeft - p.offsetLeft - p.clientWidth / 2 + t.offsetWidth / 2, behavior: az.matches ? "auto" : "smooth" }); };
  const sec = (o, k, v) => { o[k] = v; $$("button", t.parentElement).forEach(b => b.setAttribute("aria-pressed", b === t)); ortala(t.parentElement); ciz(); };
  if (d.esya) return esyaAc(d.esya);
  if (d.svd) return svYaz(seviye + +d.svd); if (d.svg) return svYaz(+d.svg);
  if ("ac" in d) ac(d.ac === "ara" ? dAra : dMenu);
  if ("kapat" in d) kapat();
  if ("dene" in d) { gen.value = d.dene; ara(); gen.focus(); }
  if ("stil" in d) sec(F, "stil", d.stil); if ("rol" in d) sec(FE, "rol", d.rol); if ("kat" in d) sec(FA, "kat", d.kat);
  if ("tarz" in d) { tarz = d.tarz; $$("button", t.parentElement).forEach(b => b.setAttribute("aria-pressed", b === t)); $("#tarz-p").innerHTML = tarzPanel(); ortala(t.parentElement); }
  if ("sil" in d) { Object.assign(F, { q: "", tip: "", stil: "", bolge: "", sira: "oyun", ben: false }); Object.assign(FE, { q: "", rol: "" }); Object.assign(FA, { q: "", kat: "" }); yerles(simdi, scrollY); }
  if (t.classList.contains("suz-ac")) t.setAttribute("aria-expanded", t.getAttribute("aria-expanded") !== "true");
  if (t.id === "fben") { F.ben = !F.ben; t.setAttribute("aria-pressed", F.ben); ciz(); }
  if (d.bolum) { const b = $(`[data-b="${d.bolum}"]`) || document.getElementById(d.bolum); b?.scrollIntoView({ behavior: az.matches ? "auto" : "smooth", block: "start" }); }
  if (d.plat) { plat = d.plat; yaz("tus", plat); yerles(simdi, scrollY); $(`[data-plat=${plat}]`)?.focus({ preventScroll: true }); }
  if (d.buldum) { buldum.has(d.buldum) ? buldum.delete(d.buldum) : buldum.add(d.buldum); yaz("buldum", [...buldum]); const v = buldum.has(d.buldum); t.setAttribute("aria-pressed", v); $("span", t).textContent = v ? "Bende var" : "Bende var olarak işaretle"; }
});
yerles(adres(), 0);
}
