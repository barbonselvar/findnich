"use strict";
/* FindNich 3.0 — local research client for RAMO Market Lab 1. Every number shown comes from the RAMO API. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS = {get(k, d) { try { const v = localStorage.getItem("fn3." + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
            set(k, v) { try { localStorage.setItem("fn3." + k, JSON.stringify(v)); } catch {} }};

/* ---------- icons ---------- */
const P = {
  dash:"M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z", explore:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4 6-2.5 5.5L8 16l2.5-5.5z",
  key:"M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4",
  radar:"M12 12 19 5M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5", box:"M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
  trophy:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3", trend:"M3 17l6-6 4 4 8-8M15 7h6v6",
  spark:"M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8", cross:"M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5M4 4l16 16M20 4 4 20",
  users:"M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6", leaf:"M5 21c0-9 5-15 16-16-1 11-7 16-16 16zM5 21l7-7",
  infinity:"M18 8a4 4 0 1 1 0 8c-3 0-5-4-6-4s-3 4-6 4a4 4 0 1 1 0-8c3 0 5 4 6 4s3-4 6-4z", cal:"M3 6h18v15H3zM3 10h18M8 3v5M16 3v5",
  globe:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18", target:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
  shield:"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4", ban:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.6 5.6l12.8 12.8", alert:"M12 3 2 21h20zM12 10v5M12 18h.01",
  text:"M4 6h16M4 12h10M4 18h7", bookmark:"M6 3h12v18l-6-4-6 4z", star:"M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z",
  eye:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", cols:"M4 4h6v16H4zM14 4h6v16h-6z", clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  down:"M12 3v12M7 10l5 5 5-5M4 21h16", db:"M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  plug:"M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4", source:"M4 4h16v4H4zM4 10h16v4H4zM4 16h16v4H4z", gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15.1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  search:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4", menu:"M3 6h18M3 12h18M3 18h18", side:"M3 4h18v16H3zM9 4v16", sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
  moon:"M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z", play:"M6 4l14 8-14 8z", pause:"M7 4h4v16H7zM13 4h4v16h-4z", x:"M6 6l12 12M18 6 6 18", ext:"M14 3h7v7M10 14 21 3M19 14v7H3V5h7",
  img:"M3 4h18v16H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 16l-5-5L5 20", refresh:"M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5", plus:"M12 5v14M5 12h14", grid:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
};
const ic = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.dash}"/></svg>`;

/* ---------- i18n ---------- */
let lang = LS.get("lang", "en");
const AR = {
  "Research":"البحث","Opportunities":"الفرص","Protection":"الحماية","Workspace":"مساحة العمل","System":"النظام",
  "Dashboard":"لوحة التحكم","Niche Explorer":"مستكشف النيتشات","Keyword Explorer":"مستكشف الكلمات","Automatic Discovery":"الاكتشاف التلقائي",
  "Product Research":"بحث المنتجات","Bestseller Research":"أكثر المنتجات مبيعاً","Trending Niches":"النيتشات الرائجة","Emerging Niches":"النيتشات الناشئة",
  "Cross-Niche Research":"البحث المتقاطع","Competitor Research":"بحث المنافسين","Seasonal Niches":"النيتشات الموسمية","Evergreen Niches":"النيتشات الدائمة",
  "Upcoming Events":"المناسبات القادمة","Global Event Calendar":"تقويم المناسبات العالمي","Opportunity Finder":"مكتشف الفرص",
  "Trademark Checker":"فاحص العلامات التجارية","Confirmed Restrictions":"القيود المؤكدة","Maybe Risk":"مخاطر محتملة","Phrase Risk Analysis":"تحليل مخاطر العبارات",
  "Saved Niches":"النيتشات المحفوظة","Favorites":"المفضلة","Watchlist":"قائمة المتابعة","Niche Comparison":"مقارنة النيتشات","Research History":"سجل البحث",
  "Reports and Exports":"التقارير والتصدير","Designs":"التصاميم","Generated Designs":"التصاميم المُنشأة","Automatic Design":"التصميم التلقائي","Design Studio":"استوديو التصميم","API Manager":"مدير واجهات API","Database Statistics":"إحصاءات قواعد البيانات","Research Sources":"مصادر البحث","RAMO Connection":"اتصال RAMO","Settings":"الإعدادات",
  "Connected":"متصل","Connecting…":"جارٍ الاتصال…","Research engine busy":"محرك البحث مشغول","Disconnected":"غير متصل","Connection error":"خطأ في الاتصال",
  "Opportunity":"الفرصة","Demand":"الطلب","Competition":"المنافسة","Popularity":"الشعبية","Growth":"النمو","Confidence":"الثقة","Risk":"المخاطر",
  "Start research":"ابدأ البحث","Search":"بحث","Filters":"الفلاتر","Reset":"إعادة تعيين","Sort by":"ترتيب حسب","Product":"المنتج","Period":"الفترة",
  "No results":"لا توجد نتائج","Loading":"جارٍ التحميل","Retry":"إعادة المحاولة","Export":"تصدير","Close":"إغلاق","Open":"فتح","Save":"حفظ",
  "Today":"اليوم","This week":"هذا الأسبوع","This month":"هذا الشهر","This year":"هذا العام","Custom":"مخصص",
  "Overview":"نظرة عامة","Gallery":"المعرض","References":"المراجع","Competitors":"المنافسون","Evidence":"الأدلة","Sub-niches":"النيتشات الفرعية","Trend":"الاتجاه",
  "Check phrases":"افحص العبارات","Records":"السجلات","Country":"الدولة","Category":"الفئة","Status":"الحالة","Source":"المصدر",
  "Search niches or start keyword research…":"ابحث في النيتشات أو ابدأ بحث كلمة…","Verified niches":"نيتشات موثقة","Stored niches":"النيتشات المخزنة",
  "Upcoming events":"مناسبات قادمة","Database records":"سجلات قواعد البيانات","Active sources":"مصادر نشطة","Research jobs":"مهام البحث",
};
const t = s => (lang === "ar" && AR[s]) || s;

/* ---------- navigation model ---------- */
const NAV = [
  ["Research", [["dashboard","Dashboard","dash"],["explorer","Niche Explorer","explore"],["keyword","Keyword Explorer","key"],["discovery","Automatic Discovery","radar"],
    ["products","Product Research","box"],["bestsellers","Bestseller Research","trophy"],["trending","Trending Niches","trend"],["emerging","Emerging Niches","spark"],
    ["cross","Cross-Niche Research","cross"],["competitors","Competitor Research","users"]]],
  ["Designs", [["designs","Generated Designs","img"],["designauto","Automatic Design","spark"]]],
  ["Opportunities", [["seasonal","Seasonal Niches","leaf"],["evergreen","Evergreen Niches","infinity"],["upcoming","Upcoming Events","clock"],["calendar","Global Event Calendar","cal"],["opportunity","Opportunity Finder","target"]]],
  ["Protection", [["trademark","Trademark Checker","shield"],["confirmed","Confirmed Restrictions","ban"],["maybe","Maybe Risk","alert"],["phrase","Phrase Risk Analysis","text"]]],
  ["Workspace", [["saved","Saved Niches","bookmark"],["favorites","Favorites","star"],["watchlist","Watchlist","eye"],["compare","Niche Comparison","cols"],["history","Research History","clock"],["exports","Reports and Exports","down"]]],
  ["System", [["stats","Database Statistics","db"],["sources","Research Sources","source"],["apis","API Manager","key"],["connection","RAMO Connection","plug"],["settings","Settings","gear"]]],
];
const TITLES = Object.fromEntries(NAV.flatMap(g => g[1].map(i => [i[0], i[1]])));

/* ---------- API + connection manager ---------- */
const isPublic = /github\.io$/.test(location.hostname);
const apiBase = () => (LS.get("apiBase", "") || "").replace(/\/$/, "");
const conn = {state: "wait", detail: "", jobs: 0, last: 0, fails: 0};
let skew = 0; const now = () => new Date(Date.now() + skew), nowMs = () => Date.now() + skew;
const imgUrl = (nid, iid, w = 0) => { const q = new URLSearchParams(); if (w) q.set("w", w); if (apiBase() && LS.get("accessKey", "")) q.set("k", LS.get("accessKey", "")); const s = q.toString(); return `${apiBase()}/api/market/niches/${nid}/gallery/${iid}${s ? "?" + s : ""}`; };
class ApiError extends Error { constructor(m, s) { super(m); this.status = s; } }
const getCache = new Map();
async function api(path, opt = {}) {
  const cacheable = (!opt.method || opt.method === "GET") && opt.ttl;
  if (cacheable) { const c = getCache.get(path); if (c && (c.p || Date.now() - c.t < opt.ttl)) return c.p || c.v; }
  if (cacheable) { const p = apiRaw(path, opt).then(v => { getCache.set(path, {t: Date.now(), v}); return v; }, e => { getCache.delete(path); throw e; }); getCache.set(path, {p}); return p; }
  return apiRaw(path, opt);
}
async function apiRaw(path, opt = {}) {
  if (isPublic && !apiBase()) throw new ApiError("This public site is not connected to a RAMO engine. Use the local FindNich app (Start FindNich.cmd) or set a RAMO address in Settings.", 0);
  const init = {method: opt.method || "GET", headers: {"Content-Type": "application/json", "X-FindNich": "1"}};
  if (apiBase()) { if (LS.get("accessKey", "")) init.headers["X-FindNich-Key"] = LS.get("accessKey", ""); if (LS.get("adminKey", "")) init.headers["X-FindNich-Admin"] = LS.get("adminKey", ""); }
  if (opt.body !== undefined) init.body = JSON.stringify(opt.body);
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), opt.timeout || 45000);
  init.signal = ctl.signal;
  let r;
  try { r = await fetch(apiBase() + "/api/market" + path, init); }
  catch (e) { setConn("bad", e.name === "AbortError" ? "Request timed out" : "FindNich server unreachable"); throw new ApiError(e.name === "AbortError" ? "RAMO did not answer in time. Try again." : "Cannot reach the FindNich local server. Run Start FindNich.cmd.", 0); }
  finally { clearTimeout(to); }
  const sd = r.headers.get("date"); if (sd) { const s = new Date(sd) - Date.now(); if (Math.abs(s) > 120000) skew = s; }
  let data = null; try { data = await r.json(); } catch {}
  if (!r.ok) {
    const msg = typeof data?.error === "string" ? data.error : data?.error?.message || data?.detail?.[0]?.msg || (typeof data?.detail === "string" ? data.detail : `HTTP ${r.status}`);
    if (r.status === 503) setConn("bad", msg);
    throw new ApiError(msg, r.status);
  }
  return data;
}
function setConn(state, detail = "") {
  conn.state = state; conn.detail = detail;
  const el = $("#conn"); el.className = "conn " + ({ok:"ok", busy:"busy", wait:"wait", bad:"bad", off:"bad"}[state] || "");
  $("#connTxt").textContent = t({ok:"Connected", busy:"Research engine busy", wait:"Connecting…", bad:"Connection error", off:"Disconnected"}[state]);
  el.title = detail || "";
}
async function health() {
  if (isPublic && !apiBase()) { setConn("off", "Public website: no RAMO engine attached"); return; }
  try {
    const o = await api("/overview", {timeout: 12000});
    conn.fails = 0; conn.last = Date.now(); conn.overview = o;
    const running = (o.jobs || []).filter(j => j.status === "running" || j.status === "queued").length;
    conn.jobs = running; setConn(running ? "busy" : "ok", running ? `${running} research job(s) running` : "RAMO Market Lab 1 online");
  } catch (e) { conn.fails++; setConn(conn.fails > 2 ? "off" : "bad", e.message); }
}
setInterval(health, 15000);

/* ---------- formatting ---------- */
const nf = (x, d = 0) => x === null || x === undefined || Number.isNaN(+x) ? "—" : Number(x).toLocaleString(lang === "ar" ? "ar" : "en", {maximumFractionDigits: d});
const dt = x => { if (!x) return "—"; const d = new Date(typeof x === "number" ? (x < 1e12 ? x * 1000 : x) : x); return isNaN(d) ? "—" : d.toLocaleDateString(lang === "ar" ? "ar" : "en", {year:"numeric", month:"short", day:"numeric"}); };
const ago = x => { if (!x) return "—"; const s = (nowMs() / 1000 - (x > 1e12 ? x / 1000 : x)); if (s < 90) return "just now"; if (s < 3600) return Math.round(s / 60) + " min ago"; if (s < 86400) return Math.round(s / 3600) + " h ago"; return Math.round(s / 86400) + " d ago"; };
const tone = (v, good = true) => v == null ? "" : (good ? (v >= 60 ? "g" : v >= 40 ? "y" : "r") : (v <= 40 ? "g" : v <= 60 ? "y" : "r"));
const riskPill = l => { const m = {none:["No known match","g"], no_known_match:["No known match","g"], low:["Low risk","b"], low_detected_risk:["Low risk","b"], medium:["Potential risk","y"], potential_risk:["Potential risk","y"], high:["High risk","r"], high_detected_risk:["High risk","r"], critical:["Confirmed restriction","r"], confirmed_applicable_restriction:["Confirmed restriction","r"]}[l] || ["Risk unknown",""]; return `<span class="pill ${m[1]}">${ic("shield")}${m[0]}</span>`; };
const label = s => String(s || "").replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase());

/* ---------- UI helpers ---------- */
function toast(msg, err = false) { const d = document.createElement("div"); if (err) d.className = "e"; d.textContent = msg; $("#toast").append(d); setTimeout(() => d.remove(), err ? 7000 : 3800); }
const empty = (title, text, icon = "search", action = "") => `<div class="empty"><div class="ei">${ic(icon)}</div><b>${esc(title)}</b><div>${esc(text)}</div>${action}</div>`;
const errBox = (e, retry) => `<div class="err"><div><b>${esc(t("Connection error"))}:</b> ${esc(e.message || e)}</div>${retry ? `<button class="btn sm" data-retry="${retry}">${ic("refresh")}${t("Retry")}</button>` : ""}</div>`;
const skel = (n = 6, h = 250) => `<div class="ngrid">${Array.from({length: n}, () => `<div class="card"><div class="sk" style="height:${h}px"></div></div>`).join("")}</div>`;
const header = (crumb, title, sub, actions = "") => `<div class="ph"><div><div class="crumb">${esc(t(crumb))}</div><h1>${esc(t(title))}</h1>${sub ? `<p>${esc(sub)}</p>` : ""}</div><div class="bar">${actions}</div></div>`;
function meter(v) { return `<div class="meter"><i style="width:${Math.max(0, Math.min(100, v || 0))}%"></i></div>`; }
document.addEventListener("click", e => { const r = e.target.closest("[data-retry]"); if (r) route(); });

/* ---------- charts (SVG, animated) ---------- */
const DEFS = `<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient><linearGradient id="ca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".5"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></linearGradient></defs>`;
function bars(data, {h = 200, fmt = nf} = {}) {
  if (!data.length || data.every(d => !d[1])) return empty("No data yet", "This chart fills in as RAMO stores research.", "dash");
  const W = 600, pad = 28, bw = (W - pad * 2) / data.length, max = Math.max(...data.map(d => d[1]), 1);
  return `<svg class="chart" viewBox="0 0 ${W} ${h + 34}" role="img">${DEFS}${[0, .5, 1].map(f => `<line class="gl" x1="${pad}" x2="${W - pad}" y1="${10 + h - f * h}" y2="${10 + h - f * h}"/>`).join("")}
  ${data.map((d, i) => { const bh = d[1] / max * h; return `<g><title>${esc(d[0])}: ${fmt(d[1])}</title><rect class="b" style="animation-delay:${i * 30}ms" x="${pad + i * bw + bw * .16}" y="${10 + h - bh}" width="${bw * .68}" height="${Math.max(bh, d[1] ? 2 : 0)}" rx="5"/>
  <text x="${pad + i * bw + bw / 2}" y="${h + 28}" text-anchor="middle">${esc(String(d[0]).slice(0, 9))}</text>${d[1] ? `<text x="${pad + i * bw + bw / 2}" y="${6 + h - bh}" text-anchor="middle" style="font-weight:700;fill:var(--text)">${fmt(d[1])}</text>` : ""}</g>`; }).join("")}</svg>`;
}
function line(points, {h = 180} = {}) {
  const pts = points.filter(p => p[1] != null);
  if (pts.length < 2) return empty("Not enough history", "At least two dated snapshots are needed to draw a trend.", "trend");
  const W = 600, pad = 30, xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y1 = Math.max(...ys, 1), y0 = Math.min(...ys, 0);
  const X = x => pad + (x - x0) / Math.max(x1 - x0, 1) * (W - pad * 2), Y = y => 10 + h - (y - y0) / Math.max(y1 - y0, 1) * h;
  const d = pts.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${h + 30}">${DEFS}<line class="gl" x1="${pad}" x2="${W - pad}" y1="${10 + h}" y2="${10 + h}"/><path class="ar" d="${d}L${X(x1)},${10 + h}L${X(x0)},${10 + h}Z"/><path class="ln" d="${d}"/>
  ${pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.5" fill="var(--brand)"><title>${dt(p[0])}: ${nf(p[1], 1)}</title></circle>`).join("")}
  <text x="${pad}" y="${h + 26}">${dt(x0)}</text><text x="${W - pad}" y="${h + 26}" text-anchor="end">${dt(x1)}</text></svg>`;
}
const PAL = ["#8b5cf6", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#64748b", "#ec4899"];
function donut(data) {
  const tot = data.reduce((s, d) => s + d[1], 0);
  if (!tot) return empty("No data yet", "Nothing has been recorded for this distribution.", "dash");
  let a = 0; const R = 70, C = 2 * Math.PI * R;
  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap"><svg class="donut" viewBox="0 0 180 180" width="170">${data.map((d, i) => { const f = d[1] / tot, s = `<circle cx="90" cy="90" r="${R}" fill="none" stroke="${PAL[i % PAL.length]}" stroke-width="22" stroke-dasharray="${f * C} ${C}" stroke-dashoffset="${-a * C}" transform="rotate(-90 90 90)"><title>${esc(d[0])}: ${nf(d[1])}</title></circle>`; a += f; return s; }).join("")}<text x="90" y="97" text-anchor="middle">${nf(tot)}</text></svg>
  <div class="legend" style="flex-direction:column">${data.map((d, i) => `<span><i style="background:${PAL[i % PAL.length]}"></i>${esc(d[0])} · <b>${nf(d[1])}</b></span>`).join("")}</div></div>`;
}

/* ---------- niche cards ---------- */
const thumbs = new Map();
function nicheCard(n) {
  const opp = n.opportunity, comp = n.competition, dem = n.demand;
  const types = (n.product_types || []).slice(0, 2).map(x => `<span class="pill p">${esc(label(x))}</span>`).join("");
  const phase = n.trend_phase && n.trend_phase !== "unknown" ? `<span class="pill b">${ic("trend")}${esc(label(n.trend_phase))}</span>` : "";
  return `<article class="card nc" data-niche="${esc(n.id)}" tabindex="0">
    <div class="thumb" data-thumb="${esc(n.id)}"><span class="init">${esc((n.name || "?").split(/\s+/).map(w => w[0]).join("").slice(0, 3).toUpperCase())}</span>
      <div class="badges"><span>${n.status === "analyzed" ? `<span class="pill g">Verified</span>` : `<span class="pill">${esc(label(n.status))}</span>`}</span>${riskPill(n.risk_level)}</div></div>
    <div class="nb"><h3><bdi>${esc(n.name)}</bdi></h3><div class="meta">${types}${phase}${n.evergreen >= 60 ? `<span class="pill g">Evergreen</span>` : ""}</div>
      <div class="scores"><div class="sc"><small>${t("Opportunity")}</small><b>${nf(opp, 0)}</b>${meter(opp)}</div><div class="sc"><small>${t("Demand")}</small><b>${nf(dem, 0)}</b>${meter(dem)}</div><div class="sc"><small>${t("Competition")}</small><b>${nf(comp, 0)}</b>${meter(comp)}</div></div>
      <div class="note">${n.competitor_count ? nf(n.competitor_count) + " observed listings · " : ""}${n.source_count ? n.source_count + " sources · " : ""}updated ${ago(n.updated_at)}</div></div>
    <div class="nfoot"><button class="btn sm" data-fav="${esc(n.id)}" title="Favorite">${ic("star")}</button><button class="btn sm" data-cmp="${esc(n.id)}" title="Add to comparison">${ic("cols")}</button></div></article>`;
}
let thumbObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { thumbObs.unobserve(e.target); thumbQueue.push(e.target); pumpThumbs(); } }), {rootMargin: "300px"});
const thumbQueue = []; let thumbActive = 0;
function pumpThumbs() { while (thumbActive < 4 && thumbQueue.length) { const el = thumbQueue.shift(); if (!document.body.contains(el)) continue; thumbActive++; loadThumb(el).finally(() => { thumbActive--; pumpThumbs(); }); } }
function showThumb(el, id, it) {
  if (el.querySelector("img")) return;
  const im = new Image(); im.alt = it.title || it.alt || ""; im.decoding = "async";
  im.onload = () => { el.querySelector(".init")?.remove(); el.querySelector(".noimg")?.remove(); el.classList.remove("loading"); el.prepend(im); };
  im.src = imgUrl(id, it.id, 360);
}
async function loadThumb(el) {
  const id = el.dataset.thumb, started = Date.now();
  const note = t => { let n = el.querySelector(".noimg"); if (!n) { el.insertAdjacentHTML("beforeend", `<span class="noimg"></span>`); n = el.querySelector(".noimg"); } n.innerHTML = `${ic("img")} ${esc(t)}`; };
  while (document.body.contains(el)) {
    let g; try { g = await api(`/niches/${id}/gallery?progressive=true`); } catch { note("images unavailable"); return; }
    const items = g.items || [], it = items.find(i => i.kind === "product_example") || items[0];
    if (it) { showThumb(el, id, it); if (!g.collecting || it.kind === "product_example") return; }
    if (!g.collecting) { if (!it) note("no verified image found"); return; }
    if (!it) { el.classList.add("loading"); note("collecting real images…"); }
    if (Date.now() - started > 240000) return;
    await new Promise(r => setTimeout(r, 4000));
  }
}
function bindCards(root) { $$("[data-thumb]", root).forEach(el => thumbObs.observe(el)); }
document.addEventListener("click", async e => {
  const fav = e.target.closest("[data-fav]"), cmp = e.target.closest("[data-cmp]"), card = e.target.closest("[data-niche]");
  if (fav) { e.stopPropagation(); try { await api(`/niches/${fav.dataset.fav}/favorite`, {method: "POST", body: {on: true}}); toast("Saved to favorites"); } catch (x) { toast(x.message, true); } return; }
  if (cmp) { e.stopPropagation(); const s = new Set(LS.get("compare", [])); s.add(cmp.dataset.cmp); LS.set("compare", [...s].slice(-5)); toast(`Added to comparison (${Math.min(s.size, 5)}/5)`); return; }
  if (card && !e.target.closest("a")) openNiche(card.dataset.niche);
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-niche]")) openNiche(e.target.dataset.niche); });

/* ---------- generic niche list page with filters ---------- */
const SORTS = [["opportunity","Opportunity"],["demand","Demand"],["competition","Competition"],["growth","Growth"],["confidence","Confidence"],["momentum","Momentum"],["competitors","Competitors"],["first_seen","Newest"],["updated_at","Updated"],["evergreen","Evergreen"],["name","Name"]];
const PRODUCTS = [["","All products"],["tshirt","T-shirt"],["hoodie","Hoodie"],["sweatshirt","Sweatshirt"],["mug","Mug"],["sticker","Sticker"],["poster","Poster"],["tote_bag","Tote bag"],["phone_case","Phone case"],["coloring_book","Coloring book"],["notebook","Notebook"],["journal","Journal"],["planner","Planner"],["activity_book","Activity book"],["ebook","Ebook"],["printable","Printable"],["svg","SVG / design"]];
async function nicheList(view, opts) {
  const f = Object.assign({sort: "opportunity", order: "desc", limit: 48, offset: 0}, opts.preset || {}, LS.get("f." + opts.key, {}));
  const layout = LS.get("layout", "grid");
  view.innerHTML = header(opts.crumb || "Research", opts.title, opts.sub, `<div class="seg"><button data-lay="grid" class="${layout === "grid" ? "on" : ""}">${ic("grid")}</button><button data-lay="table" class="${layout === "table" ? "on" : ""}">${ic("list")}</button></div><button class="btn" id="exp">${ic("down")}${t("Export")}</button>`) +
  `<div class="split"><aside class="card filters" id="flt">
    <h4>${t("Filters")}<button class="btn sm" id="frs">${t("Reset")}</button></h4>
    <label class="field">${t("Search")}<input class="in" id="fq" value="${esc(f.q || "")}" placeholder="dog, nurse, fishing…"></label>
    <label class="field">${t("Product")}<select class="in" id="fp">${PRODUCTS.map(p => `<option value="${p[0]}" ${(f.product_types || [])[0] === p[0] ? "selected" : ""}>${esc(p[1])}</option>`).join("")}</select></label>
    <label class="field">${t("Sort by")}<select class="in" id="fs">${SORTS.map(s => `<option value="${s[0]}" ${f.sort === s[0] ? "selected" : ""}>${esc(t(s[1]))}</option>`).join("")}</select></label>
    <label class="field">Min ${t("Opportunity")}: <b id="vo">${f.opportunity_min || 0}</b><input type="range" id="fo" min="0" max="100" step="5" value="${f.opportunity_min || 0}"></label>
    <label class="field">Max ${t("Competition")}: <b id="vc">${f.competition_max ?? 100}</b><input type="range" id="fc" min="0" max="100" step="5" value="${f.competition_max ?? 100}"></label>
    <div class="field">${t("Risk")}<div class="chips">${[["none","None"],["low","Low"],["medium","Medium"],["high","High"]].map(r => `<button class="chip ${(f.risk_levels || []).includes(r[0]) ? "on" : ""}" data-rk="${r[0]}">${r[1]}</button>`).join("")}</div></div>
    <div class="field">Trend<div class="chips">${["emerging","growing","peak","stable","declining","seasonal"].map(r => `<button class="chip ${(f.trend_phases || []).includes(r) ? "on" : ""}" data-tp="${r}">${label(r)}</button>`).join("")}</div></div>
    <label class="field" style="flex-direction:row;gap:8px;align-items:center"><input type="checkbox" id="fu" ${f.include_unknown ? "checked" : ""}> Include unscored niches</label>
    <label class="field">Discovered within<select class="in" id="ff"><option value="">Any time</option>${[[1,"Today"],[7,"This week"],[30,"This month"],[365,"This year"]].map(d => `<option value="${d[0]}" ${f.fresh_days == d[0] ? "selected" : ""}>${t(d[1])}</option>`).join("")}</select></label>
    <button class="btn" id="fsave">${ic("bookmark")}Save filter preset</button><div id="presets" class="chips"></div>
  </aside><section><div class="note" id="cnt" style="margin-bottom:10px"></div><div id="res">${skel()}</div><div id="more" style="text-align:center;margin-top:16px"></div></section></div>`;
  const apply = () => { LS.set("f." + opts.key, Object.fromEntries(Object.entries(f).filter(([k]) => !["limit","offset"].includes(k)))); f.offset = 0; load(); };
  const deb = (fn, ms = 350) => { let h; return () => { clearTimeout(h); h = setTimeout(fn, ms); }; };
  $("#fq").oninput = deb(() => { f.q = $("#fq").value.trim() || undefined; apply(); });
  $("#fp").onchange = () => { f.product_types = $("#fp").value ? [$("#fp").value] : []; apply(); };
  $("#fs").onchange = () => { f.sort = $("#fs").value; f.order = f.sort === "name" ? "asc" : "desc"; apply(); };
  $("#fo").oninput = () => { $("#vo").textContent = $("#fo").value; }; $("#fo").onchange = () => { f.opportunity_min = +$("#fo").value || undefined; apply(); };
  $("#fc").oninput = () => { $("#vc").textContent = $("#fc").value; }; $("#fc").onchange = () => { f.competition_max = +$("#fc").value < 100 ? +$("#fc").value : undefined; apply(); };
  $("#fu").onchange = () => { f.include_unknown = $("#fu").checked; apply(); };
  $("#ff").onchange = () => { f.fresh_days = +$("#ff").value || undefined; apply(); };
  $$("[data-rk]").forEach(b => b.onclick = () => { b.classList.toggle("on"); f.risk_levels = $$("[data-rk].on").map(x => x.dataset.rk); apply(); });
  $$("[data-tp]").forEach(b => b.onclick = () => { b.classList.toggle("on"); f.trend_phases = $$("[data-tp].on").map(x => x.dataset.tp); apply(); });
  $("#frs").onclick = () => { LS.set("f." + opts.key, {}); route(); };
  $$("[data-lay]").forEach(b => b.onclick = () => { LS.set("layout", b.dataset.lay); route(); });
  const presets = () => { const ps = LS.get("presets", {}); $("#presets").innerHTML = Object.keys(ps).map(k => `<button class="chip" data-ps="${esc(k)}">${esc(k)}</button>`).join(""); $$("[data-ps]").forEach(b => b.onclick = () => { LS.set("f." + opts.key, ps[b.dataset.ps]); route(); }); };
  $("#fsave").onclick = () => { const name = prompt("Preset name"); if (!name) return; const ps = LS.get("presets", {}); ps[name] = Object.fromEntries(Object.entries(f).filter(([k]) => !["limit","offset"].includes(k))); LS.set("presets", ps); presets(); toast("Preset saved"); };
  presets();
  $("#exp").onclick = async () => { try { const r = await api("/export", {method: "POST", body: clean(f)}); toast("Export created"); if (r.file || r.filename) location.href = `${apiBase()}/api/market/exports/${encodeURIComponent(r.file || r.filename)}`; } catch (e) { toast(e.message, true); } };
  let items = [];
  async function load(append = false) {
    if (!append) $("#res").innerHTML = skel();
    try {
      const r = await api("/niches/search", {method: "POST", body: clean(f)});
      items = append ? items.concat(r.items) : r.items;
      $("#cnt").textContent = `${nf(r.total ?? items.length)} niches · showing ${nf(items.length)}`;
      if (!items.length) { $("#res").innerHTML = `<div class="card">${empty(t("No results"), opts.emptyText || "No stored niche matches these filters. Run keyword research or automatic discovery to collect more evidence.", "search", `<p><a class="btn pri" href="#keyword">${ic("key")}${t("Start research")}</a></p>`)}</div>`; $("#more").innerHTML = ""; return; }
      $("#res").innerHTML = LS.get("layout", "grid") === "table" ? nicheTable(items) : `<div class="ngrid">${items.map(nicheCard).join("")}</div>`;
      bindCards($("#res"));
      $("#more").innerHTML = (r.total ?? 0) > items.length ? `<button class="btn" id="mb">Load more</button>` : "";
      if ($("#mb")) $("#mb").onclick = () => { f.offset = items.length; load(true); };
    } catch (e) { $("#res").innerHTML = errBox(e, true); }
  }
  load();
}
function clean(o) { return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== "" && !(Array.isArray(v) && !v.length))); }
function nicheTable(items) {
  return `<div class="card tw"><table class="t"><thead><tr><th>Niche</th><th>Products</th><th class="num">${t("Opportunity")}</th><th class="num">${t("Demand")}</th><th class="num">${t("Competition")}</th><th class="num">Listings</th><th>Trend</th><th>${t("Risk")}</th><th>Updated</th></tr></thead><tbody>
  ${items.map(n => `<tr class="click" data-niche="${esc(n.id)}"><td><b><bdi>${esc(n.name)}</bdi></b></td><td>${esc((n.product_types || []).slice(0, 2).map(label).join(", "))}</td><td class="num"><span class="pill ${tone(n.opportunity)}">${nf(n.opportunity)}</span></td><td class="num">${nf(n.demand)}</td><td class="num">${nf(n.competition)}</td><td class="num">${nf(n.competitor_count)}</td><td>${esc(label(n.trend_phase || n.trend_direction || ""))}</td><td>${riskPill(n.risk_level)}</td><td>${ago(n.updated_at)}</td></tr>`).join("")}</tbody></table></div>`;
}

/* ---------- research jobs (keyword + discovery) with live progress ---------- */
const PERIODS = [["today","Today"],["week","This week"],["month","This month"],["year","This year"],["custom","Custom"]];
function researchForm(mode) {
  const kw = mode === "keyword";
  return `<div class="card pad" id="rf"><div class="grid ${kw ? "g4" : "g3"}" style="align-items:end">
    ${kw ? `<label class="field" style="grid-column:span 2">Keywords (one per line or comma separated)<textarea class="in" id="seeds" rows="2" style="min-height:44px" placeholder="dog love, cat mom, fishing dad">${esc(LS.get("lastSeeds", ""))}</textarea></label>` : ""}
    <label class="field">${t("Product")}<select class="in" id="tx" multiple size="1" style="height:40px">${PRODUCTS.slice(1).map(p => `<option value="${p[0]}" ${["tshirt"].includes(p[0]) ? "selected" : ""}>${esc(p[1])}</option>`).join("")}</select></label>
    <label class="field">Depth<select class="in" id="depth"><option value="quick">Quick (≈3 min)</option><option value="standard" selected>Standard (≈8 min)</option><option value="deep">Deep (≈20 min)</option></select></label>
    <label class="field">${t("Country")}<select class="in" id="rg">${["US","GB","CA","AU","DE","FR","ES","IT","MA","AE","SA"].map(c => `<option>${c}</option>`).join("")}</select></label>
    <label class="field">Language<select class="in" id="lg"><option value="en">English</option><option value="ar">Arabic</option><option value="fr">French</option><option value="de">German</option><option value="es">Spanish</option></select></label>
  </div>
  <div class="bar" style="margin-top:14px;justify-content:space-between"><div><div class="field">${t("Period")}</div><div class="chips" id="per">${PERIODS.map((p, i) => `<button class="chip ${p[0] === (kw ? "month" : "week") ? "on" : ""}" data-per="${p[0]}">${t(p[1])}</button>`).join("")}</div>
    <div class="bar" id="custom" style="display:none;margin-top:8px"><input type="date" class="in" id="d1"><input type="date" class="in" id="d2"></div></div>
    <button class="btn pri" id="go">${ic("play")}${t("Start research")}</button></div>
  <p class="note" style="margin:12px 0 0">RAMO searches its working sources (public APIs, feeds, Agent Reach: Reddit, YouTube, Facebook pages, Bilibili, V2EX, LinkedIn, GitHub, web search), checks risk databases and stores only evidence-backed niches. Nothing is simulated.</p></div>
  <div id="job" style="margin-top:16px"></div><div id="jobres" style="margin-top:16px"></div>`;
}
function bindResearch(mode) {
  let per = mode === "keyword" ? "month" : "week";
  $$("[data-per]").forEach(b => b.onclick = () => { $$("[data-per]").forEach(x => x.classList.remove("on")); b.classList.add("on"); per = b.dataset.per; $("#custom").style.display = per === "custom" ? "flex" : "none"; });
  $("#tx").onfocus = () => { $("#tx").size = 8; $("#tx").style.height = "auto"; }; $("#tx").onblur = () => { $("#tx").size = 1; $("#tx").style.height = "40px"; };
  $("#go").onclick = async () => {
    const seeds = mode === "keyword" ? $("#seeds").value.split(/[\n,]+/).map(s => s.trim()).filter(Boolean).slice(0, 20) : [];
    if (mode === "keyword" && !seeds.length) { toast("Enter at least one keyword", true); return; }
    if (mode === "keyword") LS.set("lastSeeds", seeds.join(", "));
    const depth = $("#depth").value, period = per === "custom" ? {preset: "custom", from: $("#d1").value || null, to: $("#d2").value || null} : {preset: per};
    const body = {mode, seeds, taxonomy: $$("#tx option:checked").map(o => o.value), regions: [$("#rg").value], languages: [$("#lg").value], period,
      depth: depth === "quick" ? 0 : depth === "deep" ? 2 : 1, time_budget_min: depth === "quick" ? 3 : depth === "deep" ? 20 : 8, max_niches: depth === "deep" ? 300 : 80};
    $("#go").disabled = true;
    try { const j = await api("/jobs", {method: "POST", body}); LS.set("activeJob", j.id); toast("Research job started in RAMO"); watchJob(j.id); }
    catch (e) { $("#job").innerHTML = errBox(e); } finally { $("#go").disabled = false; }
  };
  const active = LS.get("activeJob", null); if (active) watchJob(active, true);
}
let jobTimer = null;
async function watchJob(id, quiet = false) {
  clearTimeout(jobTimer);
  const box = $("#job"); if (!box) return;
  let j;
  try { j = await api(`/jobs/${id}`); } catch (e) { if (!quiet) box.innerHTML = errBox(e); return; }
  const c = j.counters || {}, run = ["running", "queued"].includes(j.status);
  box.innerHTML = `<div class="card pad"><div class="bar" style="justify-content:space-between"><div><h3>${esc(j.name)}</h3><div class="note">${esc(label(j.status))} · started ${ago(j.started_at || j.created_at)} · ${nf(j.elapsed_s || j.used_seconds)} s</div></div>
   <div class="bar">${run ? `<button class="btn sm" data-jc="pause">${ic("pause")}Pause</button><button class="btn sm" data-jc="cancel">${ic("x")}Cancel</button>` : j.status === "paused" ? `<button class="btn sm" data-jc="resume">${ic("play")}Resume</button>` : ""}</div></div>
   <div class="prog" style="margin:12px 0"><i style="width:${Math.round((j.progress || 0) * 100)}%"></i></div>
   <div class="counters"><span>Sources checked <b>${nf(c.sources_checked)}</b></span><span>Sources OK <b>${nf(c.sources_successful)}/${nf(c.sources_attempted)}</b></span><span>Dated items <b>${nf(c.dated_items)}</b></span><span>Niches found <b>${nf(c.discovered)}</b></span><span>Analyzed <b>${nf(c.analyzed)}</b></span><span>Candidates <b>${nf(c.candidates)}</b></span><span>Verified <b>${nf(c.verified)}</b></span><span>Evidence <b>${nf(c.evidence_verified)}</b></span>${c.categories_without_coverage ? `<span class="pill y">${c.categories_without_coverage} product group(s) without a listing source</span>` : ""}</div>
   ${j.error ? `<div class="err" style="margin-top:10px">${esc(j.error)}</div>` : ""}${j.message ? `<p class="note">${esc(j.message)}</p>` : ""}</div>`;
  $$("[data-jc]", box).forEach(b => b.onclick = async () => { try { await api(`/jobs/${id}/${b.dataset.jc}`, {method: "POST", body: {}}); watchJob(id); } catch (e) { toast(e.message, true); } });
  showJobResults(id, j);
  if (run) jobTimer = setTimeout(() => watchJob(id, true), 3000); else if (!quiet) toast(`Research ${j.status}`);
}
async function showJobResults(id, j) {
  const el = $("#jobres"); if (!el) return;
  const sig = JSON.stringify([j.status, j.counters?.discovered, j.counters?.candidates, j.counters?.analyzed]); if (el.dataset.sig === sig) return; el.dataset.sig = sig;
  try {
    const [n, r] = await Promise.all([api("/niches/search", {method: "POST", body: {job_id: id, include_unknown: true, limit: 60, sort: "opportunity"}}), api(`/jobs/${id}/results`)]);
    const cands = (r.results || []).filter(x => x.state === "candidate");
    el.innerHTML = `<div class="ph"><div><h1 style="font-size:19px">Results for this research</h1><p>${nf(n.total)} stored niches · ${nf(cands.length)} unverified candidates</p></div></div>
    ${n.items.length ? `<div class="ngrid">${n.items.map(nicheCard).join("")}</div>` : `<div class="card">${empty(["running","queued"].includes(j.status) ? "Collecting evidence…" : "No verified niche yet", ["running","queued"].includes(j.status) ? "Results appear here as RAMO stores them." : (r.diagnosis?.message || r.note || "RAMO did not find enough independent evidence to store a niche. Candidates below are unverified."), "radar")}</div>`}
    ${cands.length ? `<div class="card" style="margin-top:16px"><div class="pad"><h3>Promising candidates (unverified)</h3><p class="sub">Repeated phrases that did not meet the evidence threshold. Not stored as niches.</p></div><div class="tw"><table class="t"><thead><tr><th>Phrase</th><th>Category</th><th class="num">Items</th><th>Sources</th><th>Why not verified</th></tr></thead><tbody>${cands.slice(0, 40).map(x => `<tr><td><b>${esc(x.label)}</b>${(x.examples || []).slice(0, 2).map(e => `<div class="note"><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc((e.title || "").slice(0, 70))}</a></div>`).join("")}</td><td>${esc(label(x.category))}</td><td class="num">${nf(x.item_count)}</td><td>${esc((x.sources || []).join(", "))}</td><td class="note">${esc(x.reason)}</td></tr>`).join("")}</tbody></table></div></div>` : ""}`;
    bindCards(el);
  } catch (e) { el.innerHTML = errBox(e); }
}

/* ---------- niche detail drawer ---------- */
async function openNiche(id) {
  const dr = $("#drawer"); $("#ov").classList.add("on"); dr.classList.add("on");
  dr.innerHTML = `<div class="dh"><div style="flex:1"><div class="sk" style="height:26px;width:40%"></div></div><button class="ibtn" data-close>${ic("x")}</button></div><div class="db">${skel(3, 140)}</div>`;
  let n;
  try { n = await api(`/niches/${id}`); } catch (e) { dr.querySelector(".db").innerHTML = errBox(e); return; }
  const tabs = ["Overview", "Design Studio", "Gallery", "References", "Competitors", "Evidence", "Risk", "Sub-niches"];
  dr.innerHTML = `<div class="dh"><div style="flex:1"><div class="crumb">${esc((n.product_types || []).map(label).join(" · ") || "Niche")}</div><h2><bdi>${esc(n.name)}</bdi></h2>
    <div class="meta" style="margin-top:8px">${n.status === "analyzed" ? `<span class="pill g">Verified evidence</span>` : `<span class="pill">${esc(label(n.status))}</span>`}${riskPill(n.database_risk?.level || n.risk_level)}<span class="pill">${esc(n.assessment?.classification || "")}</span><span class="pill">First seen by RAMO ${dt(n.first_seen_by_ramo_at)}</span>${n.first_published_at ? `<span class="pill b">Earliest evidence ${dt(n.first_published_at)}</span>` : ""}</div></div>
    <div class="bar"><button class="btn sm" data-fav="${esc(n.id)}">${ic("star")}${n.favorite ? "Saved" : t("Save")}</button><button class="btn sm" data-cmp="${esc(n.id)}">${ic("cols")}Compare</button><button class="ibtn" data-close>${ic("x")}</button></div></div>
    <div class="db"><div class="tabs">${tabs.map((x, i) => `<button class="${i ? "" : "on"}" data-tab="${x}">${t(x)}</button>`).join("")}</div><div id="tabc"></div></div>`;
  const show = name => { $$("[data-tab]", dr).forEach(b => b.classList.toggle("on", b.dataset.tab === name)); TABS[name](n, $("#tabc")); };
  $$("[data-tab]", dr).forEach(b => b.onclick = () => show(b.dataset.tab));
  show("Overview");
}
function closeDrawer() { $("#drawer").classList.remove("on"); $("#ov").classList.remove("on"); }
document.addEventListener("click", e => { if (e.target.closest("[data-close]") || e.target.id === "ov") closeDrawer(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { if ($("#lb").classList.contains("on")) $("#lb").classList.remove("on"); else closeDrawer(); } });
const SC = [["opportunity","Opportunity",true],["demand","Demand",true],["popularity","Popularity",true],["growth","Growth",true],["competition","Competition",false],["saturation","Saturation",false],["evergreen","Evergreen",true]];
const TABS = {
  Overview(n, el) {
    const s = n.scores || {}, ca = n.competitor_analysis || {};
    el.innerHTML = `<div class="grid g2"><div class="card pad"><h3>Scores</h3><p class="sub">Each score shows how it was calculated. “—” means not enough evidence.</p>
      ${SC.map(([k, l, good]) => { const v = n[k]; const m = s[k]?.method; return `<div class="score-row"><div><b>${t(l)}</b>${m ? `<small>${esc(m.slice(0, 90))}</small>` : ""}</div>${meter(v)}<span class="pill ${tone(v, good)}">${nf(v)}</span></div>`; }).join("")}
      <div class="score-row"><div><b>${t("Confidence")}</b></div>${meter((n.confidence || 0) * 100)}<span class="pill">${n.confidence != null ? Math.round(n.confidence * 100) + "%" : "—"}</span></div></div>
     <div class="grid"><div class="card pad"><h3>${t("Trend")}</h3>${line((n.history || []).map(h => [h.created_at * 1000, h.opportunity]))}</div>
      <div class="card pad"><h3>Market snapshot</h3><div class="grid g2"><div><div class="note">Observed listings</div><b>${nf(ca.count ?? n.competitor_count)}</b></div><div><div class="note">Distinct sellers</div><b>${nf(ca.sellers)}</b></div>
        <div><div class="note">Price range</div><b>${n.price_min != null ? `${nf(n.price_min, 2)}–${nf(n.price_max, 2)} ${esc(n.currency || "")}` : "—"}</b></div><div><div class="note">Median price</div><b>${nf(n.price_median, 2)}</b></div>
        <div><div class="note">Sources</div><b>${esc((n.platforms || []).slice(0, 4).join(", ") || "—")}</b></div><div><div class="note">Trend phase</div><b>${esc(label(n.trend_phase))}</b></div></div></div></div></div>
     <div class="card pad" style="margin-top:16px"><h3>Assessment</h3><p>${esc(n.assessment?.explanation || n.description || "No narrative assessment stored.")}</p>
      ${(n.dataset_events || n.events || []).length ? `<h3 style="margin-top:12px">Related events</h3><div class="meta">${(n.dataset_events || n.events).slice(0, 8).map(e => `<span class="pill b">${esc(e.event_name || e.name)} ${esc(e.start_date || e.event_date || "")}</span>`).join("")}</div>` : ""}</div>`;
  },
  async Gallery(n, el, refresh = false) {
    el.innerHTML = `<div class="bar" style="justify-content:space-between;margin-bottom:12px"><p class="note" id="gstat" style="margin:0">Connecting to the image collector…</p><button class="btn sm" id="gref">${ic("refresh")}Re-collect</button></div>
      <h3 style="margin:6px 0 10px">Actual products and designs <span class="pill y" id="gpc">0/10</span></h3><div class="gal" id="gprod"></div><div id="gpe"></div>
      <h3 style="margin:22px 0 10px">Visual inspiration <span class="pill" id="gic">0</span></h3><p class="note">Openly licensed photos related to the theme. Not product examples and not counted as competition.</p><div class="gal" id="ginsp"></div>`;
    const shown = new Map(), all = [];
    const card = i => `<div class="card gi" data-gid="${esc(i.id)}"><div class="im"><img decoding="async" src="${imgUrl(n.id, i.id, 360)}" alt="${esc(i.title || i.alt || "")}"></div><div class="cap"><b>${esc(i.title || i.alt || "Untitled")}</b>${i.price != null ? `<span class="pill g">${nf(i.price, 2)} ${esc(i.currency || "")}</span> ` : ""}<span class="note">${esc(i.marketplace || i.source_name || "")}</span>${i.source_url ? ` · <a href="${esc(i.source_url)}" target="_blank" rel="noopener">view</a>` : ""}</div></div>`;
    const add = i => {
      if (shown.has(i.id)) return; shown.set(i.id, i); all.push(i);
      const box = $(i.kind === "product_example" ? "#gprod" : "#ginsp", el); if (!box) return;
      box.insertAdjacentHTML("beforeend", card(i)); const c = box.lastElementChild;
      c.onclick = () => lightbox(n, all, all.indexOf(i));
      c.querySelector("img").addEventListener("error", () => { c.querySelector(".im").innerHTML = `<button class="btn sm" style="margin:40% auto;display:flex">${ic("refresh")}Retry image</button>`; c.querySelector(".im button").onclick = ev => { ev.stopPropagation(); c.querySelector(".im").innerHTML = `<img src="${imgUrl(n.id, i.id, 360)}&r=${Date.now()}" alt="">`; }; });
    };
    $("#gref", el).onclick = () => TABS.Gallery(n, el, true);
    let first = true, t0 = Date.now();
    while ($("#gstat", el)) {
      let g; try { g = await api(`/niches/${n.id}/gallery?progressive=true${refresh && first ? "&refresh=true" : ""}`); } catch (e) { $("#gstat", el).textContent = e.message; return; }
      first = false; (g.items || []).forEach(add);
      const prod = all.filter(i => i.kind === "product_example").length;
      $("#gpc", el).textContent = `${prod}/10`; $("#gpc", el).className = "pill " + (prod >= 10 ? "g" : "y"); $("#gic", el).textContent = all.length - prod;
      if (g.collecting) { $("#gstat", el).innerHTML = `<span class="dot" style="display:inline-block;background:var(--info);animation:pulse 1s infinite"></span> RAMO is searching marketplaces and image sources… <b>${all.length}</b> verified so far (${Math.round((Date.now() - t0) / 1000)} s). Images appear as soon as each passes validation.`; await new Promise(r => setTimeout(r, 2000)); continue; }
      $("#gstat", el).innerHTML = `<b>${all.length}</b> verified images (${prod} product examples). ${prod < 10 ? "Fewer than ten product examples were available from permitted sources — no filler is added." : ""}${(g.errors || []).length ? ` <span class="note">Source notes: ${esc(g.errors.slice(0, 2).join(" · "))}</span>` : ""}`;
      if (!prod) $("#gpe", el).innerHTML = empty("No product examples yet", "Permitted marketplace pages returned no matching listing for this niche. Etsy listings will be added once your Etsy app is approved.", "box");
      return;
    }
  },
  async References(n, el) {
    el.innerHTML = skel(2, 80);
    try {
      const r = await api(`/intelligence/references/${n.id}`, {timeout: 90000}); const items = r.items || [];
      el.innerHTML = items.length ? `<div class="grid">${items.map(i => `<div class="card pad"><div class="bar" style="justify-content:space-between"><a href="${esc(i.url)}" target="_blank" rel="noopener"><b>${esc(i.title)}</b> ${ic("ext")}</a><span class="note">${esc(new URL(i.url).hostname)}</span></div><p class="note" style="margin:6px 0 0">${esc((i.text || i.snippet || "").slice(0, 260))}</p><div class="meta" style="margin-top:8px">${i.published_at ? `<span class="pill">Published ${dt(i.published_at)}</span>` : ""}<span class="pill">Collected ${dt(i.collected_at || i.retrieved_at || nowMs())}</span></div></div>`).join("")}</div>`
        : empty("No references found", r.note || "Public search returned no relevant references.", "ext");
    } catch (e) { el.innerHTML = errBox(e); }
  },
  Competitors(n, el) {
    const c = n.competitors || [];
    const prices = c.map(x => x.price).filter(x => x != null);
    el.innerHTML = c.length ? `<div class="grid g3" style="margin-bottom:16px"><div class="card kpi"><div class="lbl">Observed listings</div><div class="val">${nf(c.length)}</div></div><div class="card kpi"><div class="lbl">Price range</div><div class="val">${prices.length ? nf(Math.min(...prices), 2) + "–" + nf(Math.max(...prices), 2) : "—"}</div></div><div class="card kpi"><div class="lbl">Top sellers</div><div class="val" style="font-size:15px">${esc((n.competitor_analysis?.top_sellers || []).slice(0, 3).map(s => s[0]).join(", ") || "—")}</div></div></div>
      <div class="card tw"><table class="t"><thead><tr><th>Listing</th><th>Platform</th><th>Seller</th><th class="num">Price</th><th class="num">Rating</th><th>Released</th></tr></thead><tbody>${c.slice(0, 80).map(x => `<tr><td><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a></td><td>${esc(x.platform)}</td><td>${esc(x.seller || "—")}</td><td class="num">${x.price != null ? nf(x.price, 2) + " " + esc(x.currency || "") : "—"}</td><td class="num">${x.rating != null ? nf(x.rating, 1) + (x.rating_count ? ` (${nf(x.rating_count)})` : "") : "—"}</td><td>${esc(x.released_at || "—")}</td></tr>`).join("")}</tbody></table></div><p class="note">Observed public listings only. No sales or revenue figures are estimated.</p>`
      : empty("No competitor listings observed", "RAMO's working sources did not return listings for this niche.", "users");
  },
  Evidence(n, el) {
    const o = n.observations || [];
    el.innerHTML = o.length ? `<div class="card tw"><table class="t"><thead><tr><th>Source</th><th>Kind</th><th>Evidence</th><th>Date</th></tr></thead><tbody>${o.slice(0, 100).map(x => { const p = x.payload || {}; return `<tr><td>${esc(x.source_id)}</td><td>${esc(label(x.kind))}</td><td>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(p.title || x.url).slice(0, 110)}</a>` : esc(p.title || "")}<div class="note">${esc(p.interpretation || "")}</div></td><td>${dt(p.published_at || x.collected_at || x.created_at)}</td></tr>`; }).join("")}</tbody></table></div>` : empty("No evidence stored", "This niche has no stored observations yet.", "list");
  },
  Risk(n, el) {
    const r = n.database_risk || {}, f = r.findings || [];
    el.innerHTML = `<div class="card pad" style="margin-bottom:14px"><div class="bar" style="justify-content:space-between"><h3>${riskPill(r.level || n.risk_level)}</h3><span class="note">No match never means legally safe. Records are scoped by jurisdiction, status and Nice class.</span></div>${r.explanation ? `<p>${esc(r.explanation)}</p>` : ""}</div>
      ${f.length ? riskTable(f) : empty("No database match", "No record in Confirmed Restrictions or Maybe Risk matched this phrase.", "shield")}
      ${(n.risks || []).length ? `<div class="card pad" style="margin-top:14px"><h3>Policy and rule checks</h3>${n.risks.map(x => `<div class="score-row"><b>${esc(x.term || x.rule || "")}</b><span class="note">${esc(x.reason || x.explanation || "")}</span><span class="pill y">${esc(x.severity || x.level || "")}</span></div>`).join("")}</div>` : ""}`;
  },
  "Sub-niches"(n, el) {
    const c = [...(n.children || []), ...(n.related || [])];
    el.innerHTML = c.length ? `<div class="card tw"><table class="t"><thead><tr><th>Niche</th><th class="num">${t("Opportunity")}</th><th>${t("Risk")}</th></tr></thead><tbody>${c.map(x => `<tr class="click" data-niche="${esc(x.id)}"><td><b>${esc(x.name)}</b></td><td class="num">${nf(x.opportunity)}</td><td>${riskPill(x.risk_level)}</td></tr>`).join("")}</tbody></table></div>` : empty("No sub-niches stored", "Deep research expands verified niches into sub-niches.", "cross");
  },
};
function gallerySections(n, items) {
  const card = (i) => { const x = items.indexOf(i); return `<div class="card gi" data-gi="${x}" data-kind="${esc(i.kind || "product_example")}"><div class="im"><img loading="lazy" src="${imgUrl(n.id, i.id)}" alt="${esc(i.title || i.alt || "")}"></div><div class="cap"><b>${esc(i.title || i.alt || "Untitled")}</b>${i.price != null ? `<span class="pill g">${nf(i.price, 2)} ${esc(i.currency || "")}</span> ` : ""}<span class="note">${esc(i.marketplace || i.source_name || "")}</span>${i.source_url ? ` · <a href="${esc(i.source_url)}" target="_blank" rel="noopener">view</a>` : ""}</div></div>`; };
  const prod = items.filter(i => i.kind === "product_example"), insp = items.filter(i => i.kind !== "product_example");
  return `<h3 style="margin:6px 0 10px">Actual products and designs <span class="pill ${prod.length >= 10 ? "g" : "y"}">${prod.length}/10</span></h3>
    ${prod.length ? `<div class="gal">${prod.map(card).join("")}</div>` : `<div class="card">${empty("No product examples yet", "Real listing photos come from marketplace APIs. Configure Etsy in Settings → API Manager to collect T-shirt, hoodie and book product images.", "box", `<p><a class="btn" href="#apis">${ic("key")}Open API Manager</a></p>`)}</div>`}
    <h3 style="margin:22px 0 10px">Visual inspiration <span class="pill">${insp.length}</span></h3><p class="note">Openly licensed photos related to the theme. Not product examples and not counted as competition.</p>
    ${insp.length ? `<div class="gal">${insp.map(card).join("")}</div>` : ""}`;
}
function riskTable(f) {
  return `<div class="card tw"><table class="t"><thead><tr><th>Record</th><th>Database</th><th>${t("Country")}</th><th>${t("Status")}</th><th>Classes</th><th>Owner</th><th>Evidence</th></tr></thead><tbody>${f.slice(0, 60).map(x => { const e = x.evidence || x; return `<tr><td><b>${esc(e.term)}</b><div class="note">${esc(e.application_number || e.record_id || "")}</div></td><td><span class="pill ${x.kind === "confirmed" ? "r" : "y"}">${x.kind === "confirmed" ? "Confirmed" : "Maybe"}</span></td><td>${esc(e.jurisdiction || e.country)}</td><td>${esc(label(e.registration_status || e.risk_category))}</td><td>${esc([].concat(e.nice_classification || e.product_category || []).join(", ") || "—")}</td><td>${esc(e.trademark_owner || e.potential_rights_holder || "—")}</td><td>${e.source_url ? `<a href="${esc(e.source_url)}" target="_blank" rel="noopener">Source ${ic("ext")}</a>` : ""}</td></tr>`; }).join("")}</tbody></table></div>`;
}
function lightbox(n, items, i) {
  const lb = $("#lb"); lb.classList.add("on");
  const draw = () => { const it = items[i]; lb.innerHTML = `<button class="ibtn x" data-lbx>${ic("x")}</button><button class="lbn prev" data-lbp>‹</button><img id="lbi" src="${imgUrl(n.id, it.id)}" alt="${esc(it.title || "")}"><button class="lbn next" data-lbn>›</button>
    <p><b>${esc(it.title || it.alt || "")}</b> · ${esc(label(it.kind || "product_example"))}${it.relevance != null ? ` · relevance ${Math.round(it.relevance * 100)}%` : ""}<br>${esc(it.license || "Rights remain with the owner")}${it.creator ? " · " + esc(it.creator) : ""} · ${esc(it.source_name || "")} · ${it.source_url ? `<a href="${esc(it.source_url)}" target="_blank" rel="noopener">source page</a>` : ""} · ${i + 1}/${items.length}</p>`;
    $("#lbi").onclick = e => e.target.classList.toggle("z"); };
  lb.onclick = e => { if (e.target.closest("[data-lbx]") || e.target === lb) lb.classList.remove("on"); if (e.target.closest("[data-lbp]")) { i = (i - 1 + items.length) % items.length; draw(); } if (e.target.closest("[data-lbn]")) { i = (i + 1) % items.length; draw(); } };
  draw();
}

/* ---------- pages ---------- */
const PAGES = {
  about: v => infoPage(v, "about"), privacy: v => infoPage(v, "privacy"), terms: v => infoPage(v, "terms"), contact: v => infoPage(v, "contact"),
  apis: v => apiManager(v),
  async dashboard(v) {
    v.innerHTML = header("Research", "Dashboard", "Live state of your local RAMO Market research engine.", `<a class="btn pri" href="#keyword">${ic("key")}${t("Start research")}</a><a class="btn" href="#discovery">${ic("radar")}Discover</a>`) +
      `<div class="grid g4" id="kpis">${Array.from({length: 8}, () => `<div class="card kpi"><div class="sk" style="height:58px"></div></div>`).join("")}</div>
      <div class="grid g2" style="margin-top:16px"><div class="card pad"><h3>Niche discovery history</h3><p class="sub">Niches first stored by RAMO per month</p><div id="c1"></div></div><div class="card pad"><h3>Opportunity distribution</h3><p class="sub">Scored niches by opportunity band</p><div id="c2"></div></div></div>
      <div class="grid g3" style="margin-top:16px"><div class="card pad"><h3>Product categories</h3><div id="c3"></div></div><div class="card pad"><h3>Risk distribution</h3><div id="c4"></div></div><div class="card pad"><h3>Competition distribution</h3><div id="c5"></div></div></div>
      <div class="grid g2" style="margin-top:16px"><div class="card pad"><div class="bar" style="justify-content:space-between"><h3>Top opportunities</h3><a href="#opportunity">See all</a></div><div id="top"></div></div><div class="card pad"><div class="bar" style="justify-content:space-between"><h3>${t("Upcoming events")}</h3><a href="#calendar">Calendar</a></div><div id="ev"></div></div></div>
      <div class="grid g2" style="margin-top:16px"><div class="card pad"><h3>Early trends</h3><div id="tr"></div></div><div class="card pad"><div class="bar" style="justify-content:space-between"><h3>${t("Research jobs")}</h3><a href="#history">History</a></div><div id="jobs"></div></div></div>`;
    try {
      const [o, all, up, tr] = await Promise.all([api("/overview"), api("/niches/search", {method: "POST", body: {limit: 500, include_unknown: true, sort: "first_seen"}}), api("/seasonal/upcoming", {ttl: 300000}).catch(() => ({upcoming: []})), api("/trends", {ttl: 120000}).catch(() => ({}))]);
      const s = o.stats || {}, items = all.items || [], srcOk = (await api("/sources", {ttl: 60000}).catch(() => ({sources: []}))).sources.filter(x => x.status === "ok").length;
      const db = await api("/intelligence/stats", {timeout: 30000, ttl: 120000}).catch(() => null);
      const k = [["Stored niches", s.total, "explore", "all research records"], ["Verified niches", s.analyzed, "shield", "with analyzed evidence"], ["Early trends", s.early_trends, "spark", "emerging signals"], ["High-risk niches", s.high_risk, "alert", "need review"],
        ["Observed listings", s.competitors, "box", "competitor listings"], ["Evidence items", s.observations, "list", "stored observations"], ["Database records", db ? Object.values(db.counts).reduce((a, b) => a + b, 0) : null, "db", db ? "restrictions, risks, events" : "statistics unavailable"], ["Active sources", srcOk, "source", "healthy research sources"]];
      $("#kpis").innerHTML = k.map(x => `<div class="card kpi"><div class="lbl">${ic(x[2])}${t(x[0])}</div><div class="val">${nf(x[1])}</div><div class="hint">${esc(x[3])}</div></div>`).join("");
      const ts = items.map(n => (n.first_seen_by_ramo_at || n.collected_at) * 1000).filter(Boolean), span = ts.length ? (Math.max(...ts) - Math.min(...ts)) / 864e5 : 0;
      const daily = span < 60, months = {};
      ts.sort((a, b) => a - b).forEach(x => { const d = new Date(x); const key = daily ? d.toLocaleDateString("en", {month: "short", day: "numeric"}) : d.toLocaleDateString("en", {month: "short", year: "2-digit"}); months[key] = (months[key] || 0) + 1; });
      $("#c1").innerHTML = bars(Object.entries(months).slice(-14));
      $("#c1").previousElementSibling.textContent = daily ? "Niches first stored by RAMO per day" : "Niches first stored by RAMO per month";
      const bands = [["0–20", 0], ["20–40", 0], ["40–60", 0], ["60–80", 0], ["80–100", 0]]; items.forEach(n => { if (n.opportunity != null) bands[Math.min(4, Math.floor(n.opportunity / 20))][1]++; }); $("#c2").innerHTML = bars(bands);
      const pt = {}; items.forEach(n => (n.product_types || []).forEach(p => pt[p] = (pt[p] || 0) + 1)); $("#c3").innerHTML = donut(Object.entries(pt).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([a, b]) => [label(a), b]));
      const rk = {}; items.forEach(n => { const l = n.risk_level || "unknown"; rk[l] = (rk[l] || 0) + 1; }); $("#c4").innerHTML = donut(Object.entries(rk).map(([a, b]) => [label(a), b]));
      const cb = [["Low", 0], ["Medium", 0], ["High", 0]]; items.forEach(n => { if (n.competition != null) cb[n.competition < 40 ? 0 : n.competition < 65 ? 1 : 2][1]++; }); $("#c5").innerHTML = donut(cb);
      const top = items.filter(n => n.opportunity != null).sort((a, b) => b.opportunity - a.opportunity).slice(0, 6);
      $("#top").innerHTML = top.length ? nicheTable(top) : empty("No scored niches", "Run research to score niches.", "target");
      const ev = (up.upcoming || []).slice(0, 7);
      $("#ev").innerHTML = ev.length ? `<div class="tw"><table class="t"><tbody>${ev.map(e => `<tr><td><b>${esc(e.name)}</b><div class="note">${esc(e.region)} · prepare from ${esc(e.production_start || "")}</div></td><td class="num"><span class="pill b">${e.days_until ?? e.days ?? Math.round((new Date(e.event_date) - nowMs()) / 864e5)} days</span></td></tr>`).join("")}</tbody></table></div>` : empty("No upcoming events", "Event data unavailable.", "cal");
      const early = (tr.early || []).concat(tr.rising || []).slice(0, 6);
      $("#tr").innerHTML = early.length ? `<div class="tw"><table class="t"><tbody>${early.map(x => `<tr class="click" data-niche="${esc(x.id)}"><td><b>${esc(x.name)}</b></td><td><span class="pill b">${esc(label(x.trend_phase))}</span></td><td class="num">${x.trend_velocity != null ? "×" + nf(x.trend_velocity, 1) : "—"}</td></tr>`).join("")}</tbody></table></div>` : empty("No early trends", "Trends need dated evidence across two periods.", "trend");
      const jobs = (o.jobs || []).slice(0, 6);
      $("#jobs").innerHTML = jobs.length ? `<div class="tw"><table class="t"><tbody>${jobs.map(j => `<tr><td><b>${esc(j.name)}</b><div class="note">${ago(j.created_at)}</div></td><td><span class="pill ${j.status === "completed" ? "g" : j.status === "running" ? "b" : j.status === "failed" ? "r" : ""}">${esc(label(j.status))}</span></td><td class="num">${nf(j.counters?.discovered)} niches</td></tr>`).join("")}</tbody></table></div>` : empty("No research yet", "Start a keyword search or automatic discovery.", "radar");
      bindCards(v);
    } catch (e) { $("#kpis").innerHTML = `<div style="grid-column:1/-1">${errBox(e, true)}</div>`; }
  },
  explorer: v => nicheList(v, {key: "explorer", title: "Niche Explorer", sub: "Every niche stored by RAMO, with real scores, images and risk."}),
  trending: v => nicheList(v, {key: "trending", title: "Trending Niches", sub: "Niches with growing or peaking dated evidence.", preset: {trend_phases: ["growing", "peak"], sort: "momentum", include_unknown: true}}),
  emerging: v => nicheList(v, {key: "emerging", title: "Emerging Niches", sub: "Early-phase niches with recent first evidence.", preset: {trend_phases: ["emerging"], sort: "first_seen", include_unknown: true}}),
  seasonal: v => nicheList(v, {key: "seasonal", crumb: "Opportunities", title: "Seasonal Niches", sub: "Niches linked to recurring events or seasonal patterns.", preset: {seasonal: true, include_unknown: true}}),
  evergreen: v => nicheList(v, {key: "evergreen", crumb: "Opportunities", title: "Evergreen Niches", sub: "Stable demand across periods.", preset: {sort: "evergreen", evergreen_min: 50}}),
  bestsellers: v => nicheList(v, {key: "best", title: "Bestseller Research", sub: "Niches ranked by observed demand signals (ratings/engagement proxies — not sales).", preset: {sort: "demand"}}),
  products: v => nicheList(v, {key: "products", title: "Product Research", sub: "Filter stored niches by product type; open a niche to inspect real listings, prices and images.", preset: {product_types: ["tshirt"], include_unknown: true}}),
  competitors: v => nicheList(v, {key: "comp", title: "Competitor Research", sub: "Niches with the most observed listings. Open one for the competitor table and price range.", preset: {sort: "competitors", min_competitors: 1}}),
  opportunity: v => nicheList(v, {key: "opp", crumb: "Opportunities", title: "Opportunity Finder", sub: "High opportunity, lower observed competition, no high risk.", preset: {sort: "opportunity", opportunity_min: 50, competition_max: 60, risk_levels: ["none", "low"]}}),
  saved: v => nicheList(v, {key: "saved", crumb: "Workspace", title: "Saved Niches", preset: {favorites_only: true, include_unknown: true}, emptyText: "Save niches with the ★ button."}),
  favorites: v => nicheList(v, {key: "fav", crumb: "Workspace", title: "Favorites", preset: {favorites_only: true, include_unknown: true}, emptyText: "Save niches with the ★ button."}),
  watchlist: v => nicheList(v, {key: "watch", crumb: "Workspace", title: "Watchlist", sub: "Niches RAMO re-checks on its refresh schedule.", preset: {watched_only: true, include_unknown: true}, emptyText: "No watched niches yet. Watched niches are configured in Market Lab 1."}),
  keyword(v) { v.innerHTML = header("Research", "Keyword Explorer", "Contextual research: related phrases, sub-niches, evidence, scores and risk for your keywords.") + researchForm("keyword"); bindResearch("keyword"); },
  discovery(v) { v.innerHTML = header("Research", "Automatic Discovery", "No keyword needed. RAMO scans dated listings and discussions in the chosen period.") + researchForm("discovery"); bindResearch("discovery"); },
  cross(v) {
    v.innerHTML = header("Research", "Cross-Niche Research", "Combine audiences, hobbies and occasions, then research the combinations with real evidence.") +
      `<div class="card pad"><div class="grid g3"><label class="field">Audience / occupation<input class="in" id="xa" value="nurse, teacher, dog mom"></label><label class="field">Hobby / interest<input class="in" id="xb" value="coffee, fishing, reading"></label><label class="field">Occasion (optional)<input class="in" id="xc" value="christmas"></label></div>
      <div class="bar" style="margin-top:12px;justify-content:space-between"><p class="note" style="margin:0">Combinations are experimental ideas until research finds evidence. They are researched as keywords.</p><button class="btn pri" id="xgo">${ic("cross")}Generate &amp; research</button></div></div><div id="xr" style="margin-top:16px"></div>`;
    $("#xgo").onclick = async () => {
      const sp = id => $(id).value.split(",").map(s => s.trim()).filter(Boolean), A = sp("#xa"), B = sp("#xb"), C = sp("#xc");
      const combos = A.flatMap(a => B.map(b => `${a} ${b}`)).concat(C.length ? A.map(a => `${a} ${C[0]}`) : []).slice(0, 12);
      const risks = await Promise.all(combos.map(c => api("/intelligence/risk", {method: "POST", body: {text: c}}).catch(() => null)));
      $("#xr").innerHTML = `<div class="card tw"><table class="t"><thead><tr><th>Combination</th><th>Database risk</th><th></th></tr></thead><tbody>${combos.map((c, i) => `<tr><td><b>${esc(c)}</b></td><td>${riskPill(risks[i]?.level)}</td><td><button class="btn sm" data-xk="${esc(c)}">${ic("key")}Research</button></td></tr>`).join("")}</tbody></table></div>`;
      $$("[data-xk]").forEach(b => b.onclick = () => { LS.set("lastSeeds", b.dataset.xk); location.hash = "#keyword"; });
    };
  },
  async upcoming(v) {
    v.innerHTML = header("Opportunities", "Upcoming Events", "Events in the next 120 days with preparation and publication deadlines.") + `<div id="ul">${skel(3, 90)}</div>`;
    try {
      const r = await api("/intelligence/databases/events?upcoming=true&limit=500");
      const rows = (r.rows || []).filter(e => e.start_date >= now().toISOString().slice(0, 10)).sort((a, b) => a.start_date.localeCompare(b.start_date));
      const seen = new Map(); rows.forEach(e => { const k = e.event_name + e.start_date; seen.has(k) ? seen.get(k).countries.push(e.country) : seen.set(k, {...e, countries: [e.country]}); });
      const list = [...seen.values()];
      $("#ul").innerHTML = list.length ? `<div class="card tw"><table class="t"><thead><tr><th>Date</th><th>Event</th><th>${t("Category")}</th><th>Countries</th><th>Design prep</th><th>Publish by</th><th>KDP prep</th><th class="num">Days</th></tr></thead><tbody>${list.map(e => { const d = Math.round((new Date(e.start_date) - now()) / 864e5); return `<tr><td>${dt(e.start_date)}</td><td><b>${esc(e.event_name)}</b>${(e.date_confidence || "").includes("estimate") ? ` <span class="pill y">estimated date</span>` : ""}<div class="note">${esc((e.related_keywords || []).slice(0, 4).join(", "))}</div></td><td>${esc(label(e.category))}</td><td>${esc(e.countries.slice(0, 6).join(", "))}${e.countries.length > 6 ? ` +${e.countries.length - 6}` : ""}</td><td>${esc(e.preparation_date || "—")}</td><td>${esc(e.publication_date || "—")}</td><td>${esc(e.kdp_preparation_date || "—")}</td><td class="num"><span class="pill b">${d}</span></td></tr>`; }).join("")}</tbody></table></div>` : empty("No upcoming events", "The events database returned nothing for this window.", "cal");
    } catch (e) { $("#ul").innerHTML = errBox(e, true); }
  },
  async calendar(v) {
    let cur = now(); cur.setDate(1); let cc = LS.get("calCountry", ""), cat = "";
    v.innerHTML = header("Opportunities", "Global Event Calendar", "Holidays, religious dates, observances and commercial seasons from the RAMO events database.") +
      `<div class="card pad"><div class="bar" style="justify-content:space-between;margin-bottom:14px"><div class="bar"><button class="btn sm" id="cp">‹</button><h3 id="cm" style="min-width:160px;text-align:center;margin:0"></h3><button class="btn sm" id="cn">›</button></div>
      <div class="bar"><select class="in" id="ccc"><option value="">All countries</option>${["GLOBAL","US","GB","CA","AU","MA","SA","AE","EG","FR","DE","ES","IT","TR","IN","ID","MY","PK","NG","BR","MX","JP"].map(c => `<option ${c === cc ? "selected" : ""}>${c}</option>`).join("")}</select><select class="in" id="cct"><option value="">All categories</option>${["public_holiday","religious_islamic","religious","commercial","international_observance","health_awareness","professional","pets_animals","community_hobby","cultural","environmental","family"].map(c => `<option value="${c}">${label(c)}</option>`).join("")}</select></div></div><div id="calg"></div><div id="cald" style="margin-top:14px"></div></div>`;
    const draw = async () => {
      $("#cm").textContent = cur.toLocaleDateString(lang === "ar" ? "ar" : "en", {month: "long", year: "numeric"});
      $("#calg").innerHTML = `<div class="sk" style="height:420px"></div>`;
      try {
        const y = cur.getFullYear(), m = cur.getMonth(), first = new Date(y, m, 1), last = new Date(y, m + 1, 0);
        const mm = String(m + 1).padStart(2, "0"), qs = `/intelligence/databases/events?limit=500&date_from=${y}-${mm}-01&date_to=${y}-${mm}-${String(last.getDate()).padStart(2, "0")}${cc ? "&country=" + cc : ""}`;
        const r = await api(qs); for (let off = 500; off < Math.min(r.total, 3000); off += 500) r.rows.push(...(await api(qs + "&offset=" + off)).rows);
        const rows = (r.rows || []).filter(e => (!cat || e.category === cat) && e.start_date <= `${y}-${String(m + 1).padStart(2, "0")}-${String(last.getDate()).padStart(2, "0")}` && (e.end_date || e.start_date) >= `${y}-${String(m + 1).padStart(2, "0")}-01`);
        const byDay = {}; rows.forEach(e => { const k = e.start_date.slice(8, 10) * 1; (byDay[k] = byDay[k] || []); if (!byDay[k].some(x => x.event_name === e.event_name)) byDay[k].push(e); });
        const lead = (first.getDay() + 6) % 7, today = now().toISOString().slice(0, 10);
        $("#calg").innerHTML = `<div class="cal">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => `<div class="dn">${d}</div>`).join("")}${Array.from({length: lead}, () => `<div class="d o"></div>`).join("")}${Array.from({length: last.getDate()}, (_, i) => { const d = i + 1, iso = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`, ev = byDay[d] || []; return `<div class="d ${iso === today ? "t" : ""} ${ev.length ? "has" : ""}" data-day="${d}"><b>${d}</b>${ev.slice(0, 3).map(e => `<span class="ev ${/islamic|religious/.test(e.category) ? "rel" : e.category === "commercial" ? "com" : ""}" title="${esc(e.event_name)}">${esc(e.event_name)}</span>`).join("")}${ev.length > 3 ? `<span class="note">+${ev.length - 3}</span>` : ""}</div>`; }).join("")}</div>`;
        $$("[data-day]").forEach(c => c.onclick = () => { const ev = byDay[c.dataset.day] || []; $("#cald").innerHTML = ev.length ? `<div class="tw"><table class="t"><thead><tr><th>Event</th><th>Category</th><th>Country</th><th>Date confidence</th><th>Prep / publish</th><th>Source</th></tr></thead><tbody>${ev.map(e => `<tr><td><b>${esc(e.event_name)}</b><div class="note">${esc((e.related_keywords || []).slice(0, 4).join(", "))}</div></td><td>${esc(label(e.category))}</td><td>${esc(e.country)}</td><td class="note">${esc((e.date_confidence || "").slice(0, 80))}</td><td>${esc(e.preparation_date || "—")} / ${esc(e.publication_date || "—")}</td><td><a href="${esc(e.source_url)}" target="_blank" rel="noopener">${esc(e.source_name || "source")}</a></td></tr>`).join("")}</tbody></table></div>` : ""; });
      } catch (e) { $("#calg").innerHTML = errBox(e, true); }
    };
    $("#cp").onclick = () => { cur.setMonth(cur.getMonth() - 1); draw(); }; $("#cn").onclick = () => { cur.setMonth(cur.getMonth() + 1); draw(); };
    $("#ccc").onchange = () => { cc = $("#ccc").value; LS.set("calCountry", cc); draw(); }; $("#cct").onchange = () => { cat = $("#cct").value; draw(); };
    api("/overview").catch(() => {}).finally(() => { cur = now(); cur.setDate(1); draw(); });
  },
  trademark(v) { riskPage(v, "Trademark Checker", "Check a word, phrase, product title, description or a list of keywords against 2.9M official trademark and risk records."); },
  phrase(v) { riskPage(v, "Phrase Risk Analysis", "Paste a full listing. Every phrase is checked; matches are shown with jurisdiction, status, classes and evidence.", true); },
  confirmed: v => dbPage(v, "confirmed", "Confirmed Restrictions", "Currently registered trademarks (registration evidence by jurisdiction and Nice class — not universal bans)."),
  maybe: v => dbPage(v, "maybe", "Maybe Risk", "Pending, expired, abandoned and uncertain records requiring contextual review."),
  async compare(v) {
    const ids = LS.get("compare", []);
    v.innerHTML = header("Workspace", "Niche Comparison", "Compare up to five niches side by side.", ids.length ? `<button class="btn" id="cclr">${ic("x")}Clear</button>` : "") + `<div id="cmp">${ids.length ? skel(2, 200) : `<div class="card">${empty("Nothing to compare", "Use the compare button on niche cards to add up to five niches.", "cols", `<p><a class="btn" href="#explorer">Open Niche Explorer</a></p>`)}</div>`}</div>`;
    if ($("#cclr")) $("#cclr").onclick = () => { LS.set("compare", []); route(); };
    if (!ids.length) return;
    try {
      const ns = (await Promise.all(ids.map(id => api(`/niches/${id}`).catch(() => null)))).filter(Boolean);
      const rows = [["Opportunity", n => nf(n.opportunity)], ["Demand", n => nf(n.demand)], ["Competition", n => nf(n.competition)], ["Growth", n => nf(n.growth)], ["Popularity", n => nf(n.popularity)], ["Saturation", n => nf(n.saturation)], ["Confidence", n => n.confidence != null ? Math.round(n.confidence * 100) + "%" : "—"],
        ["Observed listings", n => nf(n.competitor_count)], ["Median price", n => nf(n.price_median, 2)], ["Trend phase", n => esc(label(n.trend_phase))], ["Products", n => esc((n.product_types || []).map(label).join(", "))], ["Risk", n => riskPill(n.database_risk?.level || n.risk_level)], ["Sources", n => esc((n.platforms || []).join(", "))], ["First seen by RAMO", n => dt(n.first_seen_by_ramo_at)]];
      $("#cmp").innerHTML = `<div class="card tw"><table class="t"><thead><tr><th></th>${ns.map(n => `<th><a href="javascript:void 0" data-niche="${esc(n.id)}">${esc(n.name)}</a> <button class="btn sm" data-rm="${esc(n.id)}">${ic("x")}</button></th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><td><b>${t(r[0])}</b></td>${ns.map(n => `<td>${r[1](n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      $$("[data-rm]").forEach(b => b.onclick = e => { e.stopPropagation(); LS.set("compare", ids.filter(i => i !== b.dataset.rm)); route(); });
    } catch (e) { $("#cmp").innerHTML = errBox(e, true); }
  },
  async history(v) {
    v.innerHTML = header("Workspace", "Research History", "All research jobs run by RAMO, with controls.") + `<div id="hl">${skel(2, 120)}</div>`;
    try {
      const r = await api("/jobs");
      $("#hl").innerHTML = r.jobs.length ? `<div class="card tw"><table class="t"><thead><tr><th>Research</th><th>Mode</th><th>${t("Status")}</th><th class="num">Niches</th><th class="num">Dated items</th><th>Started</th><th></th></tr></thead><tbody>${r.jobs.map(j => `<tr><td><b>${esc(j.name)}</b><div class="note">${esc((j.config?.seeds || []).join(", "))}</div></td><td>${esc(label(j.config?.mode))}</td><td><span class="pill ${j.status === "completed" ? "g" : j.status === "running" ? "b" : j.status === "failed" ? "r" : ""}">${esc(label(j.status))}</span></td><td class="num">${nf(j.counters?.discovered)}</td><td class="num">${nf(j.counters?.dated_items)}</td><td>${ago(j.created_at)}</td><td><button class="btn sm" data-oj="${esc(j.id)}" data-mode="${esc(j.config?.mode)}">${t("Open")}</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="card">${empty("No research yet", "Run keyword research or discovery.", "clock")}</div>`;
      $$("[data-oj]").forEach(b => b.onclick = () => { LS.set("activeJob", b.dataset.oj); location.hash = b.dataset.mode === "discovery" ? "#discovery" : "#keyword"; });
    } catch (e) { $("#hl").innerHTML = errBox(e, true); }
  },
  async exports(v) {
    v.innerHTML = header("Workspace", "Reports and Exports", "Complete Excel exports of the three global databases and your niche research.") + `<div class="grid g3" id="xl"></div><div class="card pad" style="margin-top:16px"><h3>Niche research workbook</h3><p class="sub">All stored niches with evidence, competitors, scores and risk.</p><button class="btn pri" id="nx">${ic("down")}Export niches</button></div>`;
    const kinds = [["confirmed", "Confirmed Restrictions", "01_Confirmed_Restrictions"], ["maybe", "Maybe Risk", "02_Maybe_Risk"], ["events", "Holidays and Events", "03_Holidays_Events"]];
    let st = null; try { st = await api("/intelligence/stats", {timeout: 30000}); } catch {}
    $("#xl").innerHTML = kinds.map(k => `<div class="card pad"><h3>${t(k[1])}</h3><p class="sub">${st ? nf(st.counts[k[0]]) + " records" : ""} · split automatically past Excel's 1,048,575 rows per sheet</p><div class="bar"><button class="btn" data-gen="${k[0]}">${ic("refresh")}Regenerate</button><a class="btn pri" href="${apiBase()}/api/market/intelligence/export/${k[0]}">${ic("down")}Download</a></div></div>`).join("");
    $$("[data-gen]").forEach(b => b.onclick = async () => { b.disabled = true; toast("Generating export — large databases take several minutes"); try { await api(`/intelligence/export/${b.dataset.gen}`, {method: "POST", body: {}, timeout: 1800000}); toast("Export ready"); } catch (e) { toast(e.message, true); } b.disabled = false; });
    $("#nx").onclick = async () => { try { const r = await api("/export", {method: "POST", body: {include_unknown: true, limit: 500}}); const f = r.file || r.filename || r.name; if (f) location.href = `${apiBase()}/api/market/exports/${encodeURIComponent(f)}`; else toast("Export created"); } catch (e) { toast(e.message, true); } };
  },
  async stats(v) {
    v.innerHTML = header("System", "Database Statistics", "Record counts, country and status coverage, and import progress.") + `<div id="sx">${skel(3, 120)}</div>`;
    try {
      const s = await api("/intelligence/stats", {timeout: 40000});
      const cov = s.coverage || [], by = (k) => { const m = {}; cov.filter(c => c.kind === k).forEach(c => m[c.country] = (m[c.country] || 0) + c.records); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
      $("#sx").innerHTML = `<div class="grid g3">${[["confirmed", "Confirmed Restrictions", "ban"], ["maybe", "Maybe Risk", "alert"], ["events", "Holidays and Events", "cal"]].map(k => `<div class="card kpi"><div class="lbl">${ic(k[2])}${t(k[1])}</div><div class="val">${nf(s.counts[k[0]])}</div><div class="hint">${by(k[0]).length} countries / jurisdictions</div></div>`).join("")}</div>
        <div class="grid g2" style="margin-top:16px"><div class="card pad"><h3>Trademark records by jurisdiction</h3>${donut(by("confirmed").concat(by("maybe")).reduce((a, [c, n]) => { const f = a.find(x => x[0] === c); f ? f[1] += n : a.push([c, n]); return a; }, []))}</div>
        <div class="card pad"><h3>Records by status</h3>${bars(Object.entries(cov.filter(c => c.kind !== "events").reduce((m, c) => (m[c.status] = (m[c.status] || 0) + c.records, m), {})).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([a, b]) => [label(a), b]))}</div></div>
        ${tmMatrix(cov)}
        <div class="card pad" style="margin-top:16px"><h3>Event coverage</h3><p class="sub">${by("events").length} country codes</p><div class="meta">${by("events").slice(0, 80).map(([c, n]) => `<span class="pill">${esc(c)} · ${n}</span>`).join("")}</div></div>
        <div class="card tw" style="margin-top:16px"><table class="t"><thead><tr><th>Import</th><th>State</th><th class="num">Imported</th><th>Cursor</th><th>Updated</th><th>Error</th></tr></thead><tbody>${(s.imports || []).filter(i => !/^nager:\d/.test(i.id)).slice(0, 30).map(i => `<tr><td><b>${esc(i.id)}</b></td><td><span class="pill ${i.state === "completed" ? "g" : i.state === "running" ? "b" : i.state === "failed" ? "r" : ""}">${esc(i.state)}</span></td><td class="num">${nf(i.imported)}</td><td class="note">${esc(String(i.cursor || "").slice(0, 50))}</td><td>${dt(i.updated_at)}</td><td class="note">${esc(i.error || "")}</td></tr>`).join("")}</tbody></table></div>
        <p class="note">${esc(s.limitations || "")}</p>`;
    } catch (e) { $("#sx").innerHTML = errBox(e, true); }
  },
  async sources(v) {
    v.innerHTML = header("System", "Research Sources", "Every source RAMO can use, its access method and live health. Test any source.") + `<div id="sl">${skel(3, 80)}</div>`;
    try {
      const r = await api("/sources");
      $("#sl").innerHTML = `<div class="card tw"><table class="t"><thead><tr><th>Source</th><th>Method</th><th>${t("Status")}</th><th>Last result</th><th>Coverage / limits</th><th></th></tr></thead><tbody>${r.sources.map(s => `<tr><td><b>${esc(s.name)}</b><div class="note">${esc((s.platforms || []).join(", "))}</div></td><td>${esc((s.methods || []).join(", "))}</td><td><span class="pill ${s.status === "ok" ? "g" : s.status === "disabled" ? "" : s.status === "not_checked" ? "b" : "y"}">${esc(label(s.status))}</span>${(s.missing || []).length ? `<div class="note">needs ${esc(s.missing.join(", "))}</div>` : ""}</td><td class="note">${esc(s.last_error || (s.last_ok ? "OK " + ago(s.last_ok) : ""))}</td><td class="note">${esc((s.coverage || "").slice(0, 120))}</td><td><button class="btn sm" data-st="${esc(s.id)}">Test</button></td></tr>`).join("")}</tbody></table></div>`;
      $$("[data-st]").forEach(b => b.onclick = async () => { b.disabled = true; b.textContent = "Testing…"; try { const x = await api(`/sources/${b.dataset.st}/test`, {method: "POST", body: {}, timeout: 120000}); toast(`${b.dataset.st}: ${x.message || (x.ok ? "OK" : "failed")}`, !x.ok); } catch (e) { toast(e.message, true); } b.disabled = false; b.textContent = "Test"; });
    } catch (e) { $("#sl").innerHTML = errBox(e, true); }
  },
  async connection(v) {
    v.innerHTML = header("System", "RAMO Connection", "How this website reaches the local RAMO research engine.") + `<div class="grid g2"><div class="card pad" id="cs"></div><div class="card pad"><h3>Architecture</h3><p class="note">Browser → FindNich local server (127.0.0.1:5174, same origin) → authenticated RAMO Core /market API → Market Lab 1 → sources, Agent Reach, SQLite databases. The Core token never reaches the browser. The public GitHub Pages site has no backend and does not contact your computer unless you configure an address in Settings and enable the public-origin option in FindNich/config.json.</p></div></div>`;
    const draw = async () => {
      const t0 = performance.now(); let o = null, err = null; try { o = await api("/overview", {timeout: 12000}); } catch (e) { err = e; }
      const ms = Math.round(performance.now() - t0);
      $("#cs").innerHTML = `<h3>Status</h3>${err ? errBox(err) : `<div class="score-row"><b>State</b><span>${esc(t(conn.state === "busy" ? "Research engine busy" : "Connected"))}</span><span class="pill g">OK</span></div><div class="score-row"><b>Latency</b><span>${ms} ms</span><span></span></div><div class="score-row"><b>Engine</b><span>${esc(o.engine?.version || o.method_version || "Market Lab 1")}</span><span></span></div><div class="score-row"><b>Running jobs</b><span>${(o.jobs || []).filter(j => j.status === "running").length}</span><span></span></div><div class="score-row"><b>Stored niches</b><span>${nf(o.stats?.total)}</span><span></span></div>`}
        <div class="score-row"><b>API address</b><span>${esc(apiBase() || location.origin)}</span><span></span></div><button class="btn" id="rt" style="margin-top:12px">${ic("refresh")}Test again</button>
        <div id="pubc" style="margin-top:16px"></div>`;
      if (!isPublic) fetch("/api/gateway").then(r => r.json()).then(g => {
        if (!g.enabled || !g.access_key || !(g.public_hosts || []).length) { $("#pubc").innerHTML = `<p class="note">Public gateway is off (FindNich/config.json → public_gateway).</p>`; return; }
        const link = `https://barbonselvar.github.io/findnich/#connect?base=${encodeURIComponent("https://" + g.public_hosts[0])}&key=${encodeURIComponent(g.access_key)}&admin=${encodeURIComponent(g.admin_key)}`;
        $("#pubc").innerHTML = `<h3>Public website</h3><p class="note">Public RAMO address: <b>https://${esc(g.public_hosts[0])}</b>. Open the link below in the browser you want to use (once per browser). It stores the access and admin keys in that browser only; keep the link private.</p><a class="btn pri" href="${esc(link)}" target="_blank" rel="noopener">${ic("ext")}Open connected public website</a> <button class="btn" id="cpl">Copy link</button>`;
        $("#cpl").onclick = () => navigator.clipboard.writeText(link).then(() => toast("Link copied — keep it private"));
      }).catch(() => {});
      $("#rt").onclick = () => { draw(); health(); };
    };
    draw();
  },
  settings(v) {
    v.innerHTML = header("System", "Settings") + `<div class="grid g2"><div class="card pad"><h3>Appearance</h3><div class="bar"><button class="btn" data-th="light">${ic("sun")}Light</button><button class="btn" data-th="dark">${ic("moon")}Dark</button><button class="btn" data-lg="en">English</button><button class="btn" data-lg="ar">العربية</button></div></div>
      <div class="card pad"><h3>RAMO address</h3><p class="sub">Leave empty when using the local FindNich app (recommended). On the public site, set <code>http://127.0.0.1:5174</code> only if you enabled public-origin access locally.</p><div class="grid"><input class="in" id="ab" value="${esc(apiBase())}" placeholder="RAMO gateway URL, e.g. https://ramo.example.com (empty = same origin)"><input class="in" id="ak" type="password" placeholder="Access key${LS.get("accessKey", "") ? " (saved)" : ""}"><input class="in" id="adk" type="password" placeholder="Administrator key (only for API Manager changes)${LS.get("adminKey", "") ? " (saved)" : ""}"><button class="btn pri" id="abs">${t("Save")}</button></div></div>
      <div class="card pad"><h3>Notifications</h3><p class="sub">Browser notifications when a research job finishes.</p><button class="btn" id="nt">${ic("alert")}Enable notifications</button></div>
      <div class="card pad"><h3>API keys</h3><p class="sub">Marketplace and social API keys (Etsy, USPTO, …) are configured in RAMO Desktop → Market Lab 1 → Sources. Keys never reach this website.</p><a class="btn" href="#sources">Open sources</a></div></div>`;
    $$("[data-th]").forEach(b => b.onclick = () => setTheme(b.dataset.th)); $$("[data-lg]").forEach(b => b.onclick = () => { lang = b.dataset.lg; LS.set("lang", lang); applyLang(); route(); });
    $("#abs").onclick = () => { LS.set("apiBase", $("#ab").value.trim()); if ($("#ak").value) LS.set("accessKey", $("#ak").value.trim()); if ($("#adk").value) LS.set("adminKey", $("#adk").value.trim()); toast("Saved"); health(); };
    $("#nt").onclick = async () => { const p = await Notification.requestPermission(); LS.set("notify", p === "granted"); toast(p === "granted" ? "Notifications enabled" : "Notifications blocked"); };
  },
};
function riskPage(v, title, sub, listing = false) {
  v.innerHTML = header("Protection", title, sub) + `<div class="card pad"><label class="field">${listing ? "Listing title / description" : "Words, phrases or keywords (one per line)"}<textarea class="in" id="rt" placeholder="${listing ? "Funny Dog Mom Shirt – Best Dog Mama Ever Gift" : "dog mom\ncat lady\njust do it"}"></textarea></label>
    <div class="bar" style="margin-top:12px;justify-content:space-between"><div class="bar"><select class="in" id="rc"><option value="">All jurisdictions</option><option value="AU">Australia</option><option value="CA">Canada</option></select><input class="in" id="rn" placeholder="Nice class (e.g. 25 = clothing)" style="width:230px"></div><button class="btn pri" id="rgo">${ic("shield")}${t("Check phrases")}</button></div>
    <p class="note" style="margin:10px 0 0">Covers official records from IP Australia and CIPO (Canada) plus derived risk records. Other jurisdictions are not yet in the database. A registered word is not banned everywhere; no match is not legal clearance.</p></div><div id="rr" style="margin-top:16px"></div>`;
  $("#rgo").onclick = async () => {
    const raw = $("#rt").value.trim(); if (!raw) return;
    const parts = listing ? [raw] : raw.split(/\n+/).map(s => s.trim()).filter(Boolean).slice(0, 25);
    $("#rr").innerHTML = skel(2, 100);
    try {
      const res = await Promise.all(parts.map(p => api("/intelligence/risk", {method: "POST", body: {text: p, country: $("#rc").value, nice_class: $("#rn").value.trim()}})));
      $("#rr").innerHTML = res.map((r, i) => `<div class="card" style="margin-bottom:16px"><div class="pad bar" style="justify-content:space-between"><h3><bdi>${esc(parts[i].slice(0, 120))}</bdi></h3>${riskPill(r.level)}</div>${r.explanation ? `<p class="pad note" style="padding-top:0">${esc(r.explanation)}</p>` : ""}${(r.findings || []).length ? riskTable(r.findings) : `<div class="pad note">No matching record in the loaded databases.</div>`}${(r.similar_spellings || []).length ? `<div class="pad note">Similar spellings: ${esc(r.similar_spellings.map(s => s.term || s).join(", "))}</div>` : ""}</div>`).join("");
    } catch (e) { $("#rr").innerHTML = errBox(e); }
  };
}
async function dbPage(v, kind, title, sub) {
  const st = {q: "", country: "", offset: 0, limit: 50};
  v.innerHTML = header("Protection", title, sub, `<a class="btn" href="${apiBase()}/api/market/intelligence/export/${kind}">${ic("down")}${t("Export")}</a>`) +
    `<div class="card pad" style="margin-bottom:14px"><div class="bar"><input class="in" id="dq" placeholder="Search term (e.g. love, nurse, coffee)" style="flex:1;min-width:220px"><select class="in" id="dc"><option value="">All jurisdictions</option><option>AU</option><option>CA</option></select><button class="btn pri" id="dgo">${ic("search")}${t("Search")}</button></div></div><div id="dr">${skel(1, 300)}</div>`;
  const load = async () => {
    $("#dr").innerHTML = `<div class="card"><div class="sk" style="height:320px"></div></div>`;
    try {
      const r = await api(`/intelligence/databases/${kind}?limit=${st.limit}&offset=${st.offset}${st.q ? "&q=" + encodeURIComponent(st.q) : ""}${st.country ? "&country=" + st.country : ""}`, {timeout: 60000});
      const rows = r.rows || [];
      $("#dr").innerHTML = rows.length ? `<div class="card tw"><table class="t"><thead><tr><th>Term</th><th>${t("Country")}</th><th>${t("Status")}</th><th>Classes</th><th>${kind === "confirmed" ? "Owner" : "Potential rights holder"}</th><th>Dates</th><th>Evidence</th></tr></thead><tbody>${rows.map(e => `<tr><td><b>${esc(e.term)}</b><div class="note">${esc(e.application_number || e.record_id)}</div></td><td>${esc(e.jurisdiction || e.country)}</td><td><span class="pill ${kind === "confirmed" ? "r" : "y"}">${esc(label(e.registration_status || e.risk_category))}</span></td><td>${esc([].concat(e.nice_classification || e.product_category || []).join(", ") || "—")}</td><td>${esc(e.trademark_owner || e.potential_rights_holder || "—")}</td><td class="note">${esc(e.registration_date || e.evidence?.filing_date || "")}${e.expiration_date ? " → " + esc(e.expiration_date) : ""}</td><td><a href="${esc(e.source_url)}" target="_blank" rel="noopener">${esc(e.official_source || e.source_name || "source").slice(0, 30)} ${ic("ext")}</a></td></tr>`).join("")}</tbody></table>
        <div class="pager"><span>${nf(st.offset + 1)}–${nf(st.offset + rows.length)} of ${nf(r.total)}</span><span class="bar"><button class="btn sm" id="pp" ${st.offset ? "" : "disabled"}>‹ Prev</button><button class="btn sm" id="pn" ${st.offset + rows.length < r.total ? "" : "disabled"}>Next ›</button></span></div></div>` : `<div class="card">${empty(t("No results"), "No record matches this search.", "db")}</div>`;
      if ($("#pp")) { $("#pp").onclick = () => { st.offset = Math.max(0, st.offset - st.limit); load(); }; $("#pn").onclick = () => { st.offset += st.limit; load(); }; }
    } catch (e) { $("#dr").innerHTML = errBox(e, true); }
  };
  $("#dgo").onclick = () => { st.q = $("#dq").value.trim(); st.country = $("#dc").value; st.offset = 0; load(); };
  $("#dq").onkeydown = e => { if (e.key === "Enter") $("#dgo").click(); };
  load();
}

function bindGate() {
  const b = $("#gsave"); if (!b) return;
  b.onclick = async () => { const base = $("#gb").value.trim().replace(/\/$/, ""), key = $("#gk").value.trim();
    if (!/^https:\/\//.test(base) || !key) { toast("Enter the https address and the access key", true); return; }
    LS.set("apiBase", base); LS.set("accessKey", key); await health(); if (conn.state === "ok" || conn.state === "busy") { toast("Connected to RAMO"); route(); } else toast("Saved, but RAMO did not answer: " + conn.detail, true); };
}
function publicGate(v, page) {
  v.innerHTML = header("Public website", TITLES[page] || "FindNich", "") + `<div class="card pad" style="max-width:860px"><div class="empty" style="text-align:start;padding:10px 4px">
    <div class="ei">${ic("plug")}</div><b>This research tool runs on your own RAMO engine</b>
    <p>FindNich's research — keyword research, discovery, galleries, trademark checks and the 2.9M-record databases — is performed by RAMO Market Lab 1 on the owner's computer. This public GitHub Pages copy has no backend, so nothing here is simulated and no data is shown.</p>
    <p><b>On the RAMO computer:</b> open <code>Start FindNich.cmd</code> and use <code>http://127.0.0.1:5174</code> — the full application with live data.</p>
    <h3 style="margin-top:18px">Connect this browser to your RAMO</h3>
    <p class="note">Easiest: on the RAMO computer open <code>http://127.0.0.1:5174/#connection</code> and click <b>Open connected public website</b>. Or paste the details here once — they are stored only in this browser.</p>
    <div class="grid" style="max-width:560px"><input class="in" id="gb" placeholder="RAMO address, e.g. https://your-pc.your-tailnet.ts.net"><input class="in" id="gk" type="password" placeholder="Access key"><button class="btn pri" id="gsave">${ic("plug")}Connect</button></div>
    <p class="bar" style="margin-top:16px"><a class="btn" href="#about">About FindNich</a><a class="btn" href="#privacy">Privacy</a><a class="btn" href="#terms">Terms</a><a class="btn" href="#connection">${ic("plug")}Connection details</a></p></div></div>`;
}


const PLANNED = [
  ["marketplace","Amazon Product Advertising API","Requires an Amazon Associates account with qualifying sales; adapter not implemented.","https://webservices.amazon.com/paapi5/documentation/"],
  ["marketplace","eBay Browse API","Free developer account; adapter not implemented yet.","https://developer.ebay.com/my/keys"],
  ["social","YouTube Data API v3","Free Google Cloud key; adapter not implemented yet (Agent Reach YouTube works without a key).","https://console.cloud.google.com/apis/library/youtube.googleapis.com"],
  ["social","Reddit API","Free script app; adapter not implemented yet (Agent Reach Reddit works without a key).","https://www.reddit.com/prefs/apps"],
  ["social","X / Twitter API","Free tier is write-only; search needs a paid plan — not used.","https://developer.x.com/"],
  ["social","Instagram / Facebook Graph API","Requires a business account and app review; not implemented.","https://developers.facebook.com/"],
  ["social","Pinterest API","Requires app approval; not implemented.","https://developers.pinterest.com/"],
  ["social","TikTok Research API","Restricted to approved researchers; not implemented.","https://developers.tiktok.com/products/research-api/"],
  ["trademark","USPTO Open Data Portal","Free API key; enables US trademark bulk import (adapter planned next).","https://data.uspto.gov/apis/getting-started"],
  ["trademark","EUIPO","Bulk/API access requires an agreement with EUIPO.","https://dev.euipo.europa.eu/"],
  ["trademark","WIPO Global Brand Database","Terms prohibit automated bulk collection — not used.","https://branddb.wipo.int/"],
  ["events","Calendarific","Free tier key; adapter not implemented (Nager.Date + RAMO catalog are used).","https://calendarific.com/"],
];
async function apiManager(v) {
  v.innerHTML = header("System", "API Manager", "Add credentials, test connections and let RAMO route each API to research automatically. Secrets are encrypted on this PC (Windows DPAPI) and never shown again.") + `<div id="am">${skel(3, 120)}</div>`;
  let src; try { src = (await api("/sources")).sources; } catch (e) { $("#am").innerHTML = errBox(e, true); return; }
  const configurable = src.filter(s => (s.fields || []).length || (s.requires || []).length);
  const STAT = s => !s.enabled && !(s.missing || []).length ? ["Disabled", ""] : (s.missing || []).length ? ["Not configured", ""] : s.status === "ok" ? ["Connected", "g"] : s.status === "error" ? [/401|403|auth/i.test(s.last_error || "") ? "Authentication failed" : /429|quota|rate/i.test(s.last_error || "") ? "Rate limited" : "Temporarily unavailable", "r"] : ["Configured — not tested", "b"];
  const groups = {marketplace: "Marketplaces", social: "Social media", trademark: "Trademark databases", search: "Search and images", events: "Events and trends", research: "Research sources"};
  const row = s => { const st = STAT(s); return `<div class="card pad" style="margin-bottom:12px" data-api="${esc(s.id)}"><div class="bar" style="justify-content:space-between"><div><h3>${esc(s.name)}</h3><div class="meta">${(s.capabilities || []).map(c => `<span class="pill p">${esc(label(c))}</span>`).join("")}</div></div><span class="pill ${st[1]}">${st[0]}</span></div>
    <p class="note">${esc(s.coverage || "")}</p>
    <div class="grid g2" style="margin-top:8px">${(s.fields || (s.requires || []).map(k => ({key: k, label: label(k)}))).map(f => `<label class="field">${esc(f.label)}${f.help ? ` <span class="note">— ${esc(f.help)}</span>` : ""}<input class="in" data-f="${esc(f.key)}" type="${f.secret ? "password" : "text"}" autocomplete="off" placeholder="${s.config?.[f.key] ? (f.secret ? "•••••• saved (leave empty to keep)" : esc(s.config[f.key])) : "not set"}"></label>`).join("")}</div>
    <div class="bar" style="margin-top:12px;justify-content:space-between"><div class="note">${s.last_success ? "Last success " + ago(s.last_success) : ""}${s.last_error ? ` · last error: ${esc(s.last_error.slice(0, 140))}` : ""}${s.calls ? ` · ${nf(s.calls)} requests` : ""}${s.signup_url || s.docs_url ? ` · <a href="${esc(s.signup_url || s.docs_url)}" target="_blank" rel="noopener">Get credentials ${ic("ext")}</a>` : ""}</div>
    <div class="bar"><button class="btn sm" data-act="remove">Remove</button><button class="btn sm" data-act="${s.enabled ? "disable" : "enable"}">${s.enabled ? "Disable" : "Enable"}</button><button class="btn sm" data-act="test">Test connection</button><button class="btn sm pri" data-act="save">${t("Save")}</button></div></div><div class="note" data-out></div></div>`; };
  const cats = {}; configurable.forEach(s => (cats[s.category || "research"] = cats[s.category || "research"] || []).push(s));
  $("#am").innerHTML = Object.entries(groups).map(([k, g]) => (cats[k] || PLANNED.some(p => p[0] === k)) ? `<h2 style="font-size:17px;margin:22px 0 10px">${esc(g)}</h2>${(cats[k] || []).map(row).join("")}${PLANNED.filter(p => p[0] === k).map(p => `<div class="card pad" style="margin-bottom:12px;opacity:.85"><div class="bar" style="justify-content:space-between"><h3>${esc(p[1])}</h3><span class="pill">No adapter yet</span></div><p class="note">${esc(p[2])} <a href="${esc(p[3])}" target="_blank" rel="noopener">Provider site ${ic("ext")}</a></p></div>`).join("")}` : "").join("") +
    `<h2 style="font-size:17px;margin:22px 0 10px">Custom API</h2><p class="note">Use the “Custom provider” card above (URL template with {term}, optional key) for simple JSON search APIs. APIs needing OAuth or complex mapping need a dedicated adapter — FindNich will not pretend they work.</p>`;
  $$("[data-api]").forEach(card => $$("[data-act]", card).forEach(b => b.onclick = async () => {
    const id = card.dataset.api, out = $("[data-out]", card), act = b.dataset.act; b.disabled = true;
    try {
      if (act === "save") { const config = {}; $$("[data-f]", card).forEach(i => { if (i.value.trim()) config[i.dataset.f] = i.value.trim(); }); await api(`/sources/${id}`, {method: "PUT", body: {enabled: true, config}}); out.textContent = "Saved and enabled. Testing…"; const r = await api(`/sources/${id}/test`, {method: "POST", body: {}, timeout: 120000}); out.textContent = (r.ok ? "✔ " : "✖ ") + (r.message || ""); }
      if (act === "test") { const r = await api(`/sources/${id}/test`, {method: "POST", body: {}, timeout: 120000}); out.textContent = (r.ok ? "✔ " : "✖ ") + (r.message || ""); }
      if (act === "enable" || act === "disable") { await api(`/sources/${id}`, {method: "PUT", body: {enabled: act === "enable"}}); apiManager(v); return; }
      if (act === "remove") { if (!confirm("Remove the stored credentials for this API?")) { b.disabled = false; return; } const config = {}; $$("[data-f]", card).forEach(i => config[i.dataset.f] = ""); await api(`/sources/${id}`, {method: "PUT", body: {enabled: false, config}}); apiManager(v); return; }
    } catch (e) { out.textContent = "✖ " + e.message; }
    b.disabled = false;
  }));
}


const TM_REGISTRIES = [
  ["AU","Australia","IP Australia — IP RAPID (CC BY 4.0)","collected","Bulk ZIP; owners/classes not in imported tables"],
  ["CA","Canada","CIPO researcher datasets (OGL-Canada)","collected","Owners + Nice classes included; release 2025-01-28"],
  ["US","United States","USPTO Open Data Portal","pending_key","Free ODP API key required (API Manager); adapter planned"],
  ["EU","European Union","EUIPO","agreement","Bulk/API access requires an agreement"],
  ["INT","International (Madrid)","WIPO Global Brand Database / Madrid Monitor","blocked","Terms prohibit automated bulk collection"],
  ["GB","United Kingdom","UK IPO","blocked","Automated download returned HTTP 403"],
  ["FR","France","INPI data.inpi.fr","investigating","Open data portal needs a free account; not yet configured"],
  ["DE","Germany","DPMA DPMAconnect","investigating","Registration-based bulk service; terms under review"],
  ["ES","Spain","OEPM","investigating","No verified free bulk export found yet"],
  ["IT","Italy","UIBM","investigating","No verified free bulk export found yet"],
  ["MA","Morocco","OMPIC","investigating","Search portal only; no public bulk dataset found"],
  ["CN","China","CNIPA","investigating","No public bulk export found"],
  ["JP","Japan","JPO / J-PlatPat","investigating","Bulk data via JPO requires application"],
  ["KR","South Korea","KIPRIS Plus","investigating","API requires registration (free tier possible)"],
  ["IN","India","IP India","investigating","Search portal only"],
  ["BR","Brazil","INPI Brazil","investigating","Weekly RPI journal XML publicly downloadable — candidate source"],
  ["MX","Mexico","IMPI","investigating","Search portal only"],
  ["TR","Türkiye","TÜRKPATENT","investigating","Search portal only"],
  ["SA","Saudi Arabia","SAIP","investigating","Search portal only"],
  ["AE","United Arab Emirates","Ministry of Economy","investigating","Search portal only"],
  ["OAPI","OAPI (17 African states)","OAPI","investigating","No bulk dataset found"],
  ["ARIPO","ARIPO","ARIPO","investigating","No bulk dataset found"],
  ["NZ","New Zealand","IPONZ","investigating","API requires registration"],
  ["SG","Singapore","IPOS","investigating","Open data candidates under review"],
];
const TM_STATUS = {collected: ["Collected", "g"], pending_key: ["Pending API key", "b"], agreement: ["Needs agreement", "y"], blocked: ["Not permitted / blocked", "r"], investigating: ["Investigating", ""]};
function tmMatrix(cov) {
  const recs = {}; cov.filter(c => c.kind !== "events").forEach(c => recs[c.country] = (recs[c.country] || 0) + c.records);
  return `<div class="card tw" style="margin-top:16px"><div class="pad"><h3>Trademark jurisdiction coverage</h3><p class="sub">Every registry investigated so far, with its real access status. Coverage is not worldwide yet.</p></div><table class="t"><thead><tr><th>Jurisdiction</th><th>Official source</th><th>Status</th><th class="num">Records imported</th><th>Limitation / next step</th></tr></thead><tbody>${TM_REGISTRIES.map(r => `<tr><td><b>${esc(r[1])}</b> <span class="note">${esc(r[0])}</span></td><td>${esc(r[2])}</td><td><span class="pill ${TM_STATUS[r[3]][1]}">${TM_STATUS[r[3]][0]}</span></td><td class="num">${nf(recs[r[0]] || 0)}</td><td class="note">${esc(r[4])}</td></tr>`).join("")}</tbody></table></div>`;
}


const INFO = {
  about: ["About FindNich", `<p>FindNich is an independent niche research application for print-on-demand sellers, Amazon KDP publishers and digital-product creators. Research is performed by <b>RAMO Market Lab 1</b>, a research engine running on the owner's own computer, which collects public, dated evidence, scores niches with documented methods and checks them against official trademark records.</p>
    <h3>How it works</h3><p>FindNich (this website) → secure, authenticated connection → RAMO Market Lab 1 → public APIs, feeds, Agent Reach social research and marketplace APIs → evidence, scoring and risk databases → results here. The engine, AI models, databases and API credentials stay on the owner's computer.</p>
    <h3>Evidence rules</h3><ul><li>Every result keeps its source URL and collection date.</li><li>No sales, revenue or search volumes are invented; unknown values stay unknown.</li><li>A verified niche needs dated product listings plus independent confirmation.</li><li>No trademark match does not mean a phrase is legally safe.</li></ul>
    <h3>Marketplaces</h3><p>FindNich uses official marketplace APIs, such as the Etsy Open API, only to read public listing information (titles, tags, prices, listing dates, images) for aggregate research. It does not buy, sell, list or modify anything and does not access buyer data. FindNich is not affiliated with, endorsed by or sponsored by Etsy, Amazon or any other marketplace.</p>
    <p>Status: under active development; not a commercial service; no paid plans.</p>`],
  privacy: ["Privacy Policy", `<p><em>Last updated: 29 November 2026</em></p><h3>This website</h3><p>This website is hosted on GitHub Pages. It has no accounts, cookies, analytics or advertising and collects no personal data. Your language, theme and connection settings are stored only in your own browser (localStorage). GitHub may process technical data such as IP addresses under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub Privacy Statement</a>.</p>
    <h3>The research engine</h3><p>Research data, databases and API credentials remain on the owner's computer. When the website is connected to that engine, requests travel over an encrypted, authenticated connection and are not shared with third parties.</p>
    <h3>Marketplace data</h3><p>When marketplace APIs (such as the Etsy Open API) are used, FindNich reads only public listing and shop information needed for aggregate market research. It does not request, store or process buyers' personal data, does not contact users, and does not sell or share data. Cached API data is refreshed or removed in line with the provider's terms.</p>
    <h3>Contact</h3><p><a href="https://github.com/barbonselvar/findnich/issues" target="_blank" rel="noopener">GitHub issues</a></p>`],
  terms: ["Terms of Use", `<p><em>Last updated: 29 November 2026</em></p><p>FindNich is provided “as is”, for informational and research purposes, without warranties of any kind.</p>
    <h3>No legal or financial advice</h3><p>Trademark and risk indicators are research aids based on available records. They are not legal advice and do not establish that a phrase or design is free to use. Opportunity and trend indicators are not predictions or guarantees of sales or profit.</p>
    <h3>Third-party content</h3><p>Product titles, images and trademarks from third-party sources remain the property of their owners and are shown for research and attribution only.</p>
    <h3>Marketplaces</h3><p>FindNich is not affiliated with, endorsed by or sponsored by Etsy, Amazon, Redbubble or any other marketplace. “Etsy” is a trademark of Etsy, Inc. Marketplace APIs are used under their respective terms.</p>`],
  contact: ["Contact", `<p>Questions, feedback, privacy or data requests: please use the project's public issue tracker.</p><p><a class="btn pri" href="https://github.com/barbonselvar/findnich/issues" target="_blank" rel="noopener">Open a GitHub issue</a></p>`],
};
function infoPage(v, id) { v.innerHTML = header("FindNich", INFO[id][0]) + `<div class="card pad" style="max-width:860px;line-height:1.7">${INFO[id][1]}</div>`; }


/* ---------- Designs (RAMO Image Studio Design mode) ---------- */
const STYLES_D = [["","Auto (from niche)"],["silhouette_type","Silhouette + giant word"],["breakthrough","Breakthrough letters"],["lineart_halftone","Line art + halftone"],["varsity_script","Varsity + script"],["calligraffiti","Calligraffiti"],["vintage","Vintage badge"],["retro","Retro 80s"],["streetwear","Streetwear"],["minimalist","Minimalist"],["kawaii","Kawaii"],["funny","Funny"],["automotive","Automotive"],["gothic","Gothic"],["halftone","Halftone comic"],["distressed","Distressed print"],["illustration","Illustration"]];
const designUrl = (fid, variant = "thumb", download = false) => { const q = new URLSearchParams({variant}); if (download) q.set("download", "true"); if (apiBase() && LS.get("accessKey", "")) q.set("k", LS.get("accessKey", "")); return `${apiBase()}/api/market/designs/file/${fid}?${q}`; };
const STAGE_TXT = {queued: "Queued", waiting_resources: "Waiting for GPU/RAM", starting: "Loading model", generating: "Generating", saving: "Saving", done: "Verifying & exporting", analyzing: "Analysing"};
function designCard(d) {
  const st = d.status === "completed" ? (d.passed ? ["Verified", "g"] : d.passed === false ? (d.corrected_by ? ["Correcting…", "b"] : ["Needs review", "y"]) : (d.exports && d.exports.black ? ["Saved (not verified)", ""] : (Date.now() / 1000 - (d.finished_at || 0) > 300 ? ["Not exported", "r"] : ["Verifying…", "b"]))) : d.status === "failed" ? ["Failed", "r"] : [STAGE_TXT[d.stage] || label(d.status), "b"];
  const img = d.preview && d.exports && Object.keys(d.exports).length ? `<img decoding="async" src="${designUrl(d.preview)}" alt="">` : `<div class="sk" style="position:absolute;inset:0"></div><span class="noimg">${ic("spark")} ${esc(st[0])}</span>`;
  return `<article class="card nc" data-design="${esc(d.job_id)}"><div class="thumb" style="aspect-ratio:1;background:#0b0b0b">${img}<div class="badges"><span class="pill ${st[1]}">${esc(st[0])}</span><span class="pill">${esc(label(d.style || ""))}</span></div></div>
    <div class="nb"><h3>${esc(d.niche || "Design")}</h3><div class="meta">${d.text ? `<span class="pill p">“${esc(d.text)}”</span>` : `<span class="pill">illustration only</span>`}<span class="pill">attempt ${d.attempt || 1}</span>${d.verification?.quality ? `<span class="pill g">quality ${d.verification.quality}/10</span>` : ""}</div>
    <div class="note">${d.verification?.text_read ? "Read: “" + esc(d.verification.text_read) + "” · " : ""}${ago(d.finished_at || d.created_at)}</div></div></article>`;
}
function designViewer(d) {
  const lb = $("#lb"); lb.classList.add("on");
  const ex = d.exports || {}, bgs = [["black", "#000"], ["white", "#fff"], ["transparent", "repeating-conic-gradient(#bbb 0 25%,#fff 0 50%) 0 0/24px 24px"], ["custom", "#1e3a5f"]];
  let bg = 0;
  const draw = () => {
    lb.innerHTML = `<button class="ibtn x" data-lbx>${ic("x")}</button>
      <div style="background:${bgs[bg][1]};padding:18px;border-radius:12px;max-width:80vw"><img id="lbi" style="max-height:62vh;display:block" src="${designUrl(ex.transparent || d.preview, "full")}" alt=""></div>
      <div class="bar">${bgs.map((b, i) => `<button class="btn sm" data-bg="${i}">${b[0]}</button>`).join("")}</div>
      <div class="bar">${Object.entries(ex).map(([k, fid]) => `<a class="btn sm pri" href="${designUrl(fid, "full", true)}">${ic("down")}${esc(k)}${k === "print" ? " 4500×5400" : ""}</a>`).join("")}<button class="btn sm" data-regen>${ic("refresh")}More variations</button></div>
      <p>${esc(d.niche || "")} · ${esc(label(d.style || ""))} · ${d.text ? "“" + esc(d.text) + "”" : "no lettering"} · ${esc(d.model || "")}${d.metrics?.generate_s ? ` · ${d.metrics.generate_s} s` : ""}<br>
      ${d.passed ? "✔ Verified: exact lettering, standalone artwork, plain background" : esc(((d.verification || {}).problems || []).join("; ") || (d.verification || {}).note || "")}<br><span style="opacity:.75">${esc(d.rationale || "")}</span></p>`;
    $$("[data-bg]", lb).forEach(b => b.onclick = () => { bg = +b.dataset.bg; draw(); });
    $("[data-regen]", lb).onclick = async () => { try { await api("/designs", {method: "POST", body: {niche_id: d.niche_id, count: 3, style: d.style || null}}); toast("3 new variations queued in Image Studio"); } catch (e) { toast(e.message, true); } };
  };
  lb.onclick = e => { if (e.target.closest("[data-lbx]") || e.target === lb) lb.classList.remove("on"); };
  draw();
}
document.addEventListener("click", async e => { const c = e.target.closest("[data-design]"); if (!c) return; const rows = (await api(`/designs?limit=300`)).items; const d = rows.find(r => r.job_id === c.dataset.design); if (d) designViewer(d); });
async function designGallery(el, query = "", poll = true) {
  let sig = "";
  while (document.body.contains(el)) {
    let r; try { r = await api(`/designs?limit=120${query}`); } catch (e) { el.innerHTML = errBox(e, true); return; }
    const items = r.items.filter(i => !i.corrected_by);         // superseded attempts are hidden, the final one is shown
    const s = JSON.stringify(items.map(i => [i.job_id, i.status, i.stage, i.passed, Object.keys(i.exports || {}).length]));
    if (s !== sig) { sig = s; el.innerHTML = items.length ? `<div class="note" style="margin-bottom:10px">${items.length} designs · ${r.active} generating now</div><div class="ngrid">${items.map(designCard).join("")}</div>` : `<div class="card">${empty("No designs yet", "Open a niche and use its Design Studio tab, or start Automatic Design.", "spark")}</div>`; }
    if (!poll) return;
    await new Promise(res => setTimeout(res, r.active ? 4000 : 12000));   // fast while Image Studio is working
  }
}
function designForm(prefix) {
  return `<div class="grid g3"><label class="field">Number of designs<select class="in" id="${prefix}n">${[1, 3, 5, 10].map(n => `<option ${n === 3 ? "selected" : ""}>${n}</option>`).join("")}</select></label>
    <label class="field">Style<select class="in" id="${prefix}s">${STYLES_D.map(s => `<option value="${s[0]}">${esc(s[1])}</option>`).join("")}</select></label>
    <label class="field">Strategy<select class="in" id="${prefix}g"><option value="auto">Auto (Hybrid when text is required)</option><option value="hybrid">Hybrid: AI illustration + exact typography</option><option value="ai">AI: model draws everything</option></select></label>
    <label class="field">Exact text (empty = RAMO decides from the niche)<input class="in" id="${prefix}t" maxlength="60" placeholder="e.g. RISE ALONE"></label>
    <label class="field">Secondary tagline<input class="in" id="${prefix}l" maxlength="60" placeholder="e.g. NO SHORTCUTS"></label>
    <label class="field">Background<select class="in" id="${prefix}b"><option value="">Auto</option><option value="black">Black (dark garments)</option><option value="white">White (light garments)</option></select></label></div>`;
}
const designBody = (p, nicheId) => clean({niche_id: nicheId, count: +$("#" + p + "n").value, style: $("#" + p + "s").value || null, strategy: $("#" + p + "g").value,
  text: $("#" + p + "t").value.trim() || null, tagline: $("#" + p + "l").value.trim() || null, background: $("#" + p + "b").value || null});
TABS["Design Studio"] = async (n, el) => {
  el.innerHTML = `<div id="gp"></div><div id="dsg" style="margin-top:16px"></div>`;
  guidedPanel($("#gp", el), [n]);
  designGallery($("#dsg", el), `&niche_id=${encodeURIComponent(n.id)}`);
};
PAGES.designs = v => { v.innerHTML = header("Designs", "Generated Designs", "Standalone print-ready artwork from Image Studio Design mode. Click a design for backgrounds, details and downloads.") + `<div id="dg"></div>`; designGallery($("#dg")); };
PAGES.designauto = v => {
  v.innerHTML = header("Designs", "Automatic Design", "Step 1: RAMO discovers and analyses niches. Step 2: you select niches and describe the artwork. Step 3: RAMO enhances your description per niche and generates only when you confirm.") +
    `<div class="card pad"><div class="grid g4" style="align-items:end"><label class="field">${t("Period")}<select class="in" id="adp">${PERIODS.slice(0, 4).map(p => `<option value="${p[0]}">${t(p[1])}</option>`).join("")}</select></label>
    <label class="field">Product<select class="in" id="adx">${PRODUCTS.slice(1, 6).map(p => `<option value="${p[0]}">${esc(p[1])}</option>`).join("")}</select></label>
    <label class="field" style="flex-direction:row;gap:8px;align-items:center"><input type="checkbox" id="adfull"> Fully automatic (RAMO also designs, no description)</label>
    <button class="btn pri" id="adgo">${ic("radar")}Discover niches</button></div><div id="adlog" class="stream"></div></div>
    <div id="adres" style="margin-top:16px"></div><div id="adguide" style="margin-top:16px"></div>`;
  const log = m => $("#adlog").insertAdjacentHTML("afterbegin", `<div>${new Date().toLocaleTimeString()} — ${esc(m)}</div>`);
  const showResults = (items, note) => {
    $("#adres").innerHTML = `<div class="card tw"><div class="pad"><h3>Discovered niches</h3><p class="sub">${esc(note)} Select one or more, then describe your design.</p></div>
      <table class="t"><thead><tr><th></th><th>Niche</th><th class="num">${t("Opportunity")}</th><th class="num">Listings</th><th>${t("Risk")}</th><th>Evidence</th></tr></thead><tbody>${items.map(n => `<tr><td><input type="checkbox" data-pick="${esc(n.id)}"></td><td><b>${esc(n.name)}</b></td><td class="num">${nf(n.opportunity)}</td><td class="num">${nf(n.competitor_count)}</td><td>${riskPill(n.risk_level)}</td><td><a href="javascript:void 0" data-niche="${esc(n.id)}">details</a></td></tr>`).join("")}</tbody></table>
      <div class="pad bar" style="justify-content:flex-end"><button class="btn pri" id="adsel">${ic("spark")}Describe design for selected</button></div></div>`;
    $("#adsel").onclick = () => { const ids = $$("[data-pick]:checked").map(c => c.dataset.pick); if (!ids.length) { toast("Select at least one niche", true); return; }
      guidedPanel($("#adguide"), items.filter(n => ids.includes(n.id))); $("#adguide").scrollIntoView({behavior: "smooth"}); };
  };
  $("#adgo").onclick = async () => {
    $("#adgo").disabled = true;
    try {
      const job = await api("/jobs", {method: "POST", body: {mode: "discovery", seeds: [], taxonomy: [$("#adx").value], period: {preset: $("#adp").value}, depth: 1, time_budget_min: 8, max_niches: 80}});
      log(`Discovery job started in RAMO (${job.name})`);
      let j; do { await new Promise(r => setTimeout(r, 5000)); j = await api(`/jobs/${job.id}`); log(`${label(j.status)} · ${j.counters?.dated_items || 0} dated items · ${j.counters?.discovered || 0} niches`); } while (["running", "queued"].includes(j.status));
      let items = (await api("/niches/search", {method: "POST", body: {job_id: job.id, limit: 20, sort: "opportunity", include_unknown: true}})).items, note = `${items.length} niches from this discovery run.`;
      if (!items.length) { items = (await api("/niches/search", {method: "POST", body: {limit: 20, sort: "opportunity", fresh_days: 30}})).items; note = "This run verified no new niche; showing the strongest niches RAMO verified in the last 30 days."; }
      log(note);
      if ($("#adfull").checked) {
        for (const n of items.filter(n => ["none", "low"].includes(n.risk_level)).slice(0, 3)) { await api("/designs", {method: "POST", body: {niche_id: n.id, count: 1}}); log(`Fully automatic: design requested for “${n.name}”`); }
      } else showResults(items, note);
    } catch (e) { log("Error: " + e.message); }
    $("#adgo").disabled = false;
  };
};

/* ---------- user-guided design: description -> enhanced brief -> (edit) -> generate ---------- */
async function uploadRefs(files) {
  const ids = [];
  for (const f of [...files].slice(0, 6)) {
    const img = await createImageBitmap(f); const s = Math.min(1, 1280 / Math.max(img.width, img.height));
    const c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const data = c.toDataURL("image/jpeg", 0.88).split(",")[1];
    ids.push((await api("/designs/reference", {method: "POST", body: {name: f.name.slice(0, 100), data}, timeout: 60000})).id);
  }
  return ids;
}
function guidedPanel(el, niches) {
  const multi = niches.length > 1;
  el.innerHTML = `<div class="card pad"><h3>Design Studio${multi ? ` — ${niches.length} selected niches` : ` — ${esc(niches[0].name)}`}</h3>
    <p class="sub">Describe the artwork you want. RAMO combines your description with ${multi ? "each niche's" : "this niche's"} research, audience and trademark check, shows you the enhanced brief, and generates only when you press Generate. English, العربية, Français and Darija are understood.</p>
    <label class="field">Design Description<textarea class="in" id="gdesc" dir="auto" rows="5" style="min-height:120px" placeholder='e.g. Dark streetwear design with giant white condensed typography, a detailed illustration interacting with the letters, red highlights, distressed effects and a small tagline. Quote exact text: "HOOKED FOR LIFE" "NO DAYS OFF"'></textarea></label>
    ${multi ? `<label class="field" style="flex-direction:row;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="gper"> Different description for each niche</label><div id="gperbox"></div>` : ""}
    <div class="grid g4" style="margin-top:10px;align-items:end">
      <label class="field">Reference images (optional, up to 6)<input class="in" type="file" id="grefs" accept="image/*" multiple style="padding-top:8px"></label>
      <label class="field">Creative freedom: <b id="gfv">0.4</b><input type="range" id="gfree" min="0" max="1" step="0.1" value="0.4"></label>
      <label class="field">Designs per niche<select class="in" id="gcount"><option>1</option><option>2</option><option>3</option><option>5</option><option>10</option></select></label>
      <label class="field">Strategy<select class="in" id="gstrat"><option value="auto">Auto</option><option value="hybrid">Hybrid (exact typography)</option><option value="ai">AI only</option></select></label></div>
    <div class="bar" style="margin-top:14px;justify-content:flex-end"><button class="btn pri" id="genh">${ic("spark")}Enhance description</button></div>
    <div id="gout" style="margin-top:14px"></div></div>`;
  $("#gfree", el).oninput = () => { $("#gfv", el).textContent = $("#gfree", el).value; };
  if (multi) $("#gper", el).onchange = () => { $("#gperbox", el).innerHTML = $("#gper", el).checked ? niches.map(n => `<label class="field" style="margin-top:8px">${esc(n.name)}<textarea class="in" dir="auto" data-per="${esc(n.id)}" rows="2" placeholder="Description for this niche (empty = common description)"></textarea></label>`).join("") : ""; };
  $("#genh", el).onclick = async () => {
    const b = $("#genh", el); b.disabled = true; b.textContent = "Understanding your description…";
    try {
      const refs = $("#grefs", el).files.length ? await uploadRefs($("#grefs", el).files) : [];
      const per = {}; $$("[data-per]", el).forEach(t => { if (t.value.trim()) per[t.dataset.per] = t.value.trim(); });
      const r = await api("/designs/enhance", {method: "POST", timeout: 240000, body: {niche_ids: niches.map(n => n.id), description: $("#gdesc", el).value.trim(),
        per_niche: per, freedom: +$("#gfree", el).value, reference_ids: refs}});
      $("#gout", el).innerHTML = r.items.map((x, i) => `<div class="card pad" style="margin-bottom:12px" data-brief="${i}">
        <div class="bar" style="justify-content:space-between"><h3>${esc(x.niche)}</h3><span class="pill">${esc(x.language || "")}</span></div>
        ${x.original_description ? `<p class="note" dir="auto"><b>Your description:</b> ${esc(x.original_description)}</p>` : ""}
        ${x.risk_warning ? `<div class="err" style="margin:6px 0">${esc(x.risk_warning)}</div>` : ""}
        <label class="field">Enhanced design brief (editable)<textarea class="in" data-f="subject" rows="4">${esc(x.subject)}</textarea></label>
        <div class="grid g3" style="margin-top:8px"><label class="field">Exact text<input class="in" dir="auto" data-f="text" value="${esc(x.text || "")}"></label>
          <label class="field">Tagline<input class="in" dir="auto" data-f="tagline" value="${esc(x.tagline || "")}"></label>
          <label class="field">Style<select class="in" data-f="style">${STYLES_D.filter(s => s[0]).map(s => `<option value="${s[0]}" ${s[0] === x.style ? "selected" : ""}>${esc(s[1])}</option>`).join("")}${STYLES_D.some(s => s[0] === x.style) ? "" : `<option selected value="${esc(x.style)}">${esc(label(x.style))}</option>`}</select></label>
          <label class="field">Colours<input class="in" data-f="palette" value="${esc(x.palette || "")}"></label>
          <label class="field">Background<select class="in" data-f="background"><option ${x.background === "black" ? "selected" : ""}>black</option><option ${x.background === "white" ? "selected" : ""}>white</option></select></label></div>
        <div class="note" style="margin-top:8px">${(x.kept_requirements || []).length ? "<b>Kept from you:</b> " + esc(x.kept_requirements.join(" · ")) + "<br>" : ""}${(x.adaptations || []).length ? "<b>Added for the niche:</b> " + esc(x.adaptations.join(" · ")) : ""}${(x.reference_notes || []).length ? "<br><b>From your references:</b> " + esc(x.reference_notes.join(" | ")) : ""}</div>
        <details style="margin-top:6px"><summary class="note">Preview final generation prompt</summary><pre class="note" style="white-space:pre-wrap">${esc(x.enhanced_prompt)}</pre></details></div>`).join("") +
        `<div class="bar" style="justify-content:flex-end"><button class="btn pri" id="ggen">${ic("play")}Generate ${r.items.length * +$("#gcount", el).value} design(s)</button></div>`;
      $("#ggen", el).onclick = async () => {
        const g = $("#ggen", el); g.disabled = true;
        const body = $$("[data-brief]", el).map(c => { const x = r.items[+c.dataset.brief], v = k => $(`[data-f="${k}"]`, c).value.trim();
          return clean({niche_id: x.niche_id, subject: v("subject"), text: v("text") || null, tagline: v("tagline") || null, style: v("style"), palette: v("palette") || null,
            background: v("background"), strategy: $("#gstrat", el).value, count: +$("#gcount", el).value, description: x.original_description || null}); });
        try { const res = await api("/designs/custom", {method: "POST", body, timeout: 60000}); toast(`${res.submitted.length + res.queued_later} design(s) queued in Image Studio — you'll be notified`); g.textContent = "Queued ✔"; }
        catch (e) { toast(e.message, true); g.disabled = false; }
      };
    } catch (e) { $("#gout", el).innerHTML = errBox(e); }
    b.disabled = false; b.innerHTML = `${ic("spark")}Enhance description`;
  };
}

/* ---------- notification centre (bell + sound) ---------- */
const NOTE = {items: LS.get("notes", []), seen: LS.get("notesSeen", 0), since: LS.get("notesSince", Date.now() / 1000 - 86400)};
function bellSound() {
  if (LS.get("noteSound", true) === false) return;
  try { const ctx = new (window.AudioContext || window.webkitAudioContext)(), vol = LS.get("noteVolume", 0.25);
    [[880, 0], [1320, 0.12]].forEach(([f, t0]) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t0); g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + 0.9);
      o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + 1); }); } catch {}
}
function drawBell() {
  const unread = NOTE.items.filter(n => n.at > NOTE.seen).length;
  $("#bellCt").textContent = unread || ""; $("#bellCt").style.display = unread ? "" : "none";
}
async function pollNotes() {
  if (isPublic && !apiBase()) return;
  try {
    const r = await api(`/notifications?since=${NOTE.since}`);
    const known = new Set(NOTE.items.map(n => n.id)), fresh = r.items.filter(n => !known.has(n.id));
    if (fresh.length) {
      NOTE.items = [...fresh, ...NOTE.items].slice(0, 200); LS.set("notes", NOTE.items);
      fresh.slice(0, 3).forEach(n => toast(n.title));
      if (fresh.some(n => n.type === "design_ready")) bellSound();
      if (LS.get("notify", false) && "Notification" in window && Notification.permission === "granted") fresh.slice(0, 2).forEach(n => new Notification(n.title, {body: n.body, icon: n.thumb ? designUrl(n.thumb) : undefined}));
    }
    NOTE.since = Math.max(NOTE.since, ...NOTE.items.map(n => n.at)); LS.set("notesSince", NOTE.since); drawBell();
  } catch {}
}
function openBell() {
  const lb = $("#lb"); lb.classList.add("on"); NOTE.seen = Date.now() / 1000; LS.set("notesSeen", NOTE.seen); drawBell();
  lb.innerHTML = `<div class="card" style="width:min(560px,94vw);max-height:80vh;overflow:auto;color:var(--text)"><div class="pad bar" style="justify-content:space-between"><h3>Notifications</h3><span class="bar"><button class="btn sm" id="ntsnd">${LS.get("noteSound", true) === false ? "Sound off" : "Sound on"}</button><button class="btn sm" id="nttest">Test bell</button><button class="btn sm" id="ntclr">Clear</button><button class="ibtn" data-lbx>${ic("x")}</button></span></div>
    ${NOTE.items.length ? NOTE.items.map(n => `<div class="pad" style="border-top:1px solid var(--line);display:flex;gap:12px;align-items:center;cursor:pointer" data-note="${esc(n.id)}">${n.thumb ? `<img src="${designUrl(n.thumb)}" style="width:56px;height:56px;border-radius:8px;object-fit:cover;background:#000">` : `<div class="ei" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:var(--brandSoft);color:var(--brand)">${ic(n.type.startsWith("design") ? "spark" : "radar")}</div>`}<div><b>${esc(n.title)}</b><div class="note">${esc(n.body || "")} · ${ago(n.at)}</div></div></div>`).join("") : `<div class="pad note">No notifications yet.</div>`}</div>`;
  lb.onclick = async e => {
    if (e.target.closest("[data-lbx]") || e.target === lb) { lb.classList.remove("on"); return; }
    if (e.target.closest("#ntsnd")) { LS.set("noteSound", LS.get("noteSound", true) === false); openBell(); return; }
    if (e.target.closest("#nttest")) { bellSound(); return; }
    if (e.target.closest("#ntclr")) { NOTE.items = []; LS.set("notes", []); openBell(); return; }
    const it = e.target.closest("[data-note]"); if (!it) return;
    const n = NOTE.items.find(x => x.id === it.dataset.note); lb.classList.remove("on");
    if (n?.job_id && n.type.startsWith("design")) { const d = (await api("/designs?limit=300")).items.find(r => r.job_id === n.job_id); if (d) designViewer(d); }
    else location.hash = "#history";
  };
}

/* ---------- shell: sidebar, router, theme, language, search ---------- */
function buildNav() {
  const shut = LS.get("shut", []), cur = (location.hash || "#dashboard").slice(1);
  $("#nav").innerHTML = NAV.map(([g, items]) => `<div class="grp ${shut.includes(g) ? "shut" : ""}" data-g="${g}"><button>${esc(t(g))}<i>▾</i></button><ul>${items.map(([id, name, icon]) => `<li><a class="nl ${cur === id ? "on" : ""}" href="#${id}" data-tip="${esc(t(name))}">${ic(icon)}<span>${esc(t(name))}</span></a></li>`).join("")}</ul></div>`).join("");
  $$(".grp>button").forEach(b => b.onclick = () => { const g = b.parentElement; g.classList.toggle("shut"); LS.set("shut", $$(".grp.shut").map(x => x.dataset.g)); });
}
function route() {
  const id = (location.hash || "#dashboard").slice(1).split("?")[0], page = PAGES[id] ? id : "dashboard";
  clearTimeout(jobTimer); closeDrawer(); $("#app").classList.remove("mopen");
  $$("#nav a.nl").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + page));
  document.title = `${t(TITLES[page] || "Dashboard")} · FindNich`;
  const v = $("#view"); v.innerHTML = `<div class="page"></div>`;
  if (isPublic && !apiBase() && !["settings", "connection", "about", "privacy", "terms", "contact"].includes(page)) { publicGate(v.firstChild, page); bindGate(); window.scrollTo(0, 0); return; }
  PAGES[page](v.firstChild);
  window.scrollTo(0, 0);
}
function setTheme(th) { document.documentElement.dataset.theme = th; LS.set("theme", th); $("#themeBtn").innerHTML = ic(th === "dark" ? "sun" : "moon"); }
function applyLang() { document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; $("#langBtn").textContent = lang === "ar" ? "EN" : "ع"; $("#gs").placeholder = t("Search niches or start keyword research…"); buildNav(); setConn(conn.state, conn.detail); }
function consumeConnectLink() {
  const h = location.hash;
  if (!h.startsWith("#connect?")) return false;
  const q = new URLSearchParams(h.slice(9));
  if (q.get("base")) LS.set("apiBase", q.get("base"));
  if (q.get("key")) LS.set("accessKey", q.get("key"));
  if (q.get("admin")) LS.set("adminKey", q.get("admin"));
  history.replaceState(null, "", location.pathname + "#dashboard");
  return true;
}
function init() {
  const linked = consumeConnectLink();
  setTheme(LS.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  $("#mBtn").innerHTML = ic("menu"); $("#cBtn").innerHTML = ic("side"); $("#gsIcon").innerHTML = ic("search");
  if (LS.get("collapsed", false)) $("#app").classList.add("collapsed");
  $("#cBtn").onclick = () => { $("#app").classList.toggle("collapsed"); LS.set("collapsed", $("#app").classList.contains("collapsed")); };
  $("#mBtn").onclick = () => $("#app").classList.toggle("mopen");
  $("#themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  $("#langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; LS.set("lang", lang); applyLang(); route(); };
  $("#conn").onclick = () => location.hash = "#connection";
  $("#bell").innerHTML = ic("alert") + `<span id="bellCt" style="position:absolute;top:-4px;right:-4px;background:var(--danger);color:#fff;border-radius:99px;font-size:11px;padding:0 6px;display:none"></span>`;
  $("#bell").onclick = openBell; drawBell(); pollNotes(); setInterval(pollNotes, 15000);
  // global search with suggestions from stored niches
  let h; const gs = $("#gs"), sg = $("#sugg");
  gs.oninput = () => { clearTimeout(h); const q = gs.value.trim(); if (q.length < 2) { sg.classList.remove("on"); return; } h = setTimeout(async () => {
    try { const r = await api("/niches/search", {method: "POST", body: {q, limit: 6, include_unknown: true}});
      sg.innerHTML = r.items.map(n => `<button data-niche="${esc(n.id)}"><b>${esc(n.name)}</b> <small>${nf(n.opportunity)} opportunity · ${esc((n.product_types || []).map(label).join(", "))}</small></button>`).join("") + `<button data-kw="${esc(q)}">${ic("key")} Research “<b>${esc(q)}</b>” with RAMO</button>`;
      sg.classList.add("on"); $$("[data-kw]", sg).forEach(b => b.onclick = () => { LS.set("lastSeeds", b.dataset.kw); sg.classList.remove("on"); location.hash = "#keyword"; if (location.hash === "#keyword") route(); });
    } catch (e) { sg.innerHTML = `<div class="pad note">${esc(e.message)}</div>`; sg.classList.add("on"); } }, 250); };
  gs.onkeydown = e => { if (e.key === "Enter" && gs.value.trim()) { LS.set("f.explorer", {q: gs.value.trim(), include_unknown: true}); sg.classList.remove("on"); location.hash = "#explorer"; route(); } };
  document.addEventListener("click", e => { if (!e.target.closest(".gsearch")) sg.classList.remove("on"); });
  applyLang(); addEventListener("hashchange", route); health(); route();
  if (linked) toast("RAMO connection saved in this browser");
}
init();
