"use strict";
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12 19 5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M16 4a3.5 3.5 0 0 1 0 7M22 20c0-3-2-5-5-5.5"/></svg>',
  db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
};
// status: live = works on this public site, local = works in the local RAMO installation, plan = not yet available
const FEATURES = [
  ["search", "Keyword Explorer", "Contextual phrases, sub-niches and micro-niches from real sources, not exact-match lists.", "local"],
  ["radar", "Automatic discovery", "Today / week / month / year scans of dated listings and discussions. Verified niches need independent evidence.", "local"],
  ["users", "Social research via Agent Reach", "Public Reddit, YouTube, Facebook pages, Bilibili, V2EX and LinkedIn signals — community evidence, never sales.", "local"],
  ["chart", "Evidence-based scoring", "Popularity, momentum, competition, seasonality and confidence with documented methods. Unknown stays unknown.", "local"],
  ["img", "Niche image galleries", "Up to ten verified, attributed images per niche, labelled product example or inspiration, with licence.", "local"],
  ["shield", "Trademark & risk checker", "Matches against confirmed registration evidence and uncertain-risk records, with jurisdiction and status.", "local"],
  ["cal", "Global event calendar", "Commercial, religious, international and community events with POD and KDP preparation deadlines.", "live"],
  ["db", "Global databases & exports", "Confirmed restrictions, maybe-risk and events databases with streaming Excel exports.", "local"],
  ["globe", "Marketplace APIs (Etsy and others)", "Official API access to public listing data for competition analysis.", "plan"],
  ["chart", "Watchlists & notifications", "Monitor niches for trend, competition and risk changes.", "plan"],
];
const PILLARS = [
  ["radar", "Discover", "Find emerging, seasonal and evergreen niches from dated public evidence."],
  ["shield", "De-risk", "Check phrases against trademark and restriction records before you design."],
  ["cal", "Plan", "Know when to research, design and publish for every major event worldwide."],
];
const AR = {
  "nav.home":"الرئيسية","nav.features":"الميزات","nav.app":"تطبيق البحث","nav.events":"تقويم المناسبات","nav.how":"كيف يعمل","nav.about":"من نحن","nav.contact":"اتصل بنا",
  "hero.eyebrow":"ذكاء النيتشات · الأدلة أولاً","hero.title":"اكتشف <span>نيتشات حقيقية</span> قبل الجميع",
  "hero.lead":"يساعد FindNich بائعي الطباعة عند الطلب وناشري KDP وصنّاع المنتجات الرقمية على اكتشاف النيتشات وفحص مخاطر العلامات التجارية والتخطيط للمناسبات العالمية — بأدلة مؤرخة وموثقة المصدر بدلاً من أرقام مختلقة.",
  "hero.cta1":"استكشف الميزات","hero.cta2":"كيف يعمل FindNich","home.status":"الحالة الحالية",
  "home.statusText":"FindNich حالياً تطبيق بحث يعمل مع RAMO Market، وهو محرك بحث مثبت على حاسوب المطوّر. يعرض هذا الموقع العام المنتج وواجهته؛ أما البحث الحي وقواعد البيانات وواجهات API فتعمل فقط في النسخة المحلية. الميزات المعلّمة «مخطط لها» غير متاحة بعد.",
  "features.title":"الميزات","features.sub":"كل ميزة موسومة بصدق: متاحة محلياً، أو على الموقع العام، أو مخطط لها.",
  "app.title":"مساحة البحث","app.sub":"هذه واجهة FindNich. على الموقع العام لا تتصل بأي محرك بحث، لذا تعرض حالات فارغة بدلاً من بيانات تجريبية.",
  "app.research":"البحث","app.dashboard":"لوحة التحكم","app.keyword":"مستكشف الكلمات","app.discovery":"الاكتشاف التلقائي","app.trending":"الرائج والناشئ","app.seasonal":"الموسمي والدائم",
  "app.analyze":"التحليل","app.products":"بحث المنتجات","app.competitors":"المنافسون","app.compare":"مقارنة النيتشات","app.risk":"العلامات والمخاطر",
  "app.data":"البيانات","app.events":"تقويم المناسبات","app.databases":"قواعد البيانات","app.exports":"التقارير والتصدير","app.go":"ابحث","app.ph":"حب الكلاب، ممرضة، صيد…",
  "app.k1":"النيتشات المحفوظة","app.k2":"جديد هذا الأسبوع","app.k3":"مناسبات قادمة","app.k4":"مصادر متصلة",
  "app.emptyT":"محرك البحث غير متصل","app.emptyD":"البحث الحي والاكتشاف والمعارض وفحص المخاطر تعمل في نسخة FindNich المحلية المدعومة بـ RAMO Market. لا شيء هنا محاكى.",
  "events.title":"تقويم المناسبات العالمي","events.sub":"مناسبات تجارية ودينية ودولية ومجتمعية قادمة مع مواعيد التحضير. التواريخ الإسلامية تقديرات محسوبة؛ التواريخ الرسمية تتبع رؤية الهلال لدى السلطات الوطنية.",
  "events.chart":"عدد المناسبات شهرياً (12 شهراً قادمة)","events.allCat":"كل الفئات","events.allCountry":"كل المناطق","events.loading":"جارٍ تحميل التقويم…",
  "how.title":"كيف يعمل FindNich","how.p1":"FindNich هو الواجهة. يتم البحث بواسطة RAMO Market Lab 1، وهو محرك بحث محلي يجمع أدلة عامة مؤرخة ويقيّم النيتشات بطرق موثقة ويفحصها مقابل قواعد بيانات المخاطر.",
  "how.h2":"محلي بالتصميم","how.p2":"يبقى محرك البحث ونماذج الذكاء الاصطناعي وقواعد البيانات وبيانات الاعتماد على حاسوب المالك. هذا الموقع ثابت: لا يتصل بذلك الحاسوب ولا يجمع أي بيانات شخصية.",
  "how.h3":"قواعد الأدلة","how.h4":"مصادر البيانات","about.title":"عن FindNich","contact.title":"اتصل بنا",
  "contact.p":"يمكن إرسال الأسئلة والملاحظات وطلبات الخصوصية عبر متتبع المشكلات العام للمشروع على GitHub.","contact.btn":"افتح مشكلة على GitHub",
  "foot.note":"مشروع مستقل غير تابع لأي متجر إلكتروني.","foot.privacy":"الخصوصية","foot.terms":"الشروط",
};
const AR_FEAT = {"Keyword Explorer":"مستكشف الكلمات","Automatic discovery":"الاكتشاف التلقائي","Social research via Agent Reach":"البحث الاجتماعي عبر Agent Reach","Evidence-based scoring":"تقييم قائم على الأدلة","Niche image galleries":"معارض صور النيتشات","Trademark & risk checker":"فاحص العلامات والمخاطر","Global event calendar":"تقويم المناسبات العالمي","Global databases & exports":"قواعد بيانات عالمية وتصدير","Marketplace APIs (Etsy and others)":"واجهات المتاجر (Etsy وغيرها)","Watchlists & notifications":"قوائم المتابعة والتنبيهات","Discover":"اكتشف","De-risk":"قلّل المخاطر","Plan":"خطّط"};
const TAG = {live:["In public site","على الموقع العام"],local:["Available locally","متاح محلياً"],plan:["Planned","مخطط له"]};
const store = {get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
let lang = store.get("fn.lang") || "en", events = [];
const EN = {};
document.querySelectorAll("[data-i18n]").forEach(e => EN[e.dataset.i18n] = e.textContent);
document.querySelectorAll("[data-i18n-html]").forEach(e => EN[e.dataset.i18nHtml] = e.innerHTML);
document.querySelectorAll("[data-i18n-ph]").forEach(e => EN[e.dataset.i18nPh] = e.placeholder);
const t = k => (lang === "ar" && AR[k]) || EN[k] || k;
const tf = s => (lang === "ar" && AR_FEAT[s]) || s;

function render() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(e => e.innerHTML = t(e.dataset.i18nHtml));
  document.querySelectorAll("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  $("#lang").textContent = lang === "ar" ? "English" : "العربية";
  $("#featureGrid").innerHTML = FEATURES.map(([i, h, p, s]) => `<div class="card"><div class="ico">${I[i]}</div><h3>${esc(tf(h))}</h3><p>${esc(p)}</p><span class="tag ${s}">${TAG[s][lang === "ar" ? 1 : 0]}</span></div>`).join("");
  $("#pillars").innerHTML = PILLARS.map(([i, h, p]) => `<div class="card"><div class="ico">${I[i]}</div><h3>${esc(tf(h))}</h3><p>${esc(p)}</p></div>`).join("");
  renderEvents();
}
const today = new Date("2026-11-29T00:00:00");
const now = () => { const d = new Date(); return d > today ? new Date(d.toDateString()) : today; };
const days = s => Math.round((new Date(s + "T00:00:00") - now()) / 864e5);
const fmt = s => new Date(s + "T00:00:00").toLocaleDateString(lang === "ar" ? "ar" : "en", {day: "numeric", month: "short"});
const label = c => c.replace(/_/g, " ").replace(/^\w/, x => x.toUpperCase());

function renderEvents() {
  if (!events.length) return;
  const cat = $("#fCat").value, cc = $("#fCountry").value, kdp = $("#fProduct").value === "kdp";
  const rows = events.filter(e => days(e.end) >= 0 && (!cat || e.category === cat) && (!cc || e.countries.includes(cc)));
  $("#evList").innerHTML = rows.length ? rows.slice(0, 60).map(e => {
    const dl = kdp ? e.kdp_prep : e.prep, d = days(e.start), dd = days(dl);
    return `<div class="ev"><div class="d">${esc(fmt(e.start))}<small>${new Date(e.start).getFullYear()}</small></div>
      <div><h4>${esc(e.name)}</h4><p>${esc(label(e.category))} · ${esc(e.countries.join(", "))} · ${esc(e.audience)}${e.confidence.includes("estimate") ? " · <b>estimated date</b>" : ""}</p>
      <p>${kdp ? "KDP prep" : "Design prep"}: ${esc(fmt(dl))} ${dd < 0 ? "(passed)" : `(${dd} days)`} · <a href="${esc(e.source)}" rel="noopener">source</a></p></div>
      <div class="days">${d <= 0 ? "now" : `in ${d} days`}</div></div>`;
  }).join("") : `<div class="empty"><strong>No events match</strong>Try another category or region.</div>`;
  const months = [...Array(12)].map((_, i) => { const d = new Date(now().getFullYear(), now().getMonth() + i, 1); return [d.getFullYear(), d.getMonth()]; });
  const counts = months.map(([y, m]) => events.filter(e => { const d = new Date(e.start); return d.getFullYear() === y && d.getMonth() === m && (!cat || e.category === cat) && (!cc || e.countries.includes(cc)); }).length);
  const max = Math.max(1, ...counts);
  $("#chart").innerHTML = months.map(([y, m], i) => `<div data-h="${counts[i] / max * 100}" title="${counts[i]}"><em>${counts[i]}</em><span>${new Date(y, m, 1).toLocaleDateString(lang === "ar" ? "ar" : "en", {month: "short"})}</span></div>`).join("");
  document.querySelectorAll("#chart div").forEach(d => d.style.height = d.dataset.h + "%");
  $("#kEvents").textContent = events.filter(e => days(e.start) >= 0 && days(e.start) <= 60).length;
}
async function loadEvents() {
  try {
    const r = await fetch("data/events.json"); if (!r.ok) throw new Error(r.status);
    const d = await r.json(); events = d.events;
    const cats = [...new Set(events.map(e => e.category))].sort(), ccs = [...new Set(events.flatMap(e => e.countries))].sort();
    $("#fCat").insertAdjacentHTML("beforeend", cats.map(c => `<option value="${esc(c)}">${esc(label(c))}</option>`).join(""));
    $("#fCountry").insertAdjacentHTML("beforeend", ccs.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join(""));
    $("#evNote").textContent = `${d.note} Snapshot generated ${d.generated}.`;
    renderEvents();
  } catch (e) { $("#evList").innerHTML = `<div class="empty"><strong>Calendar unavailable</strong>${esc(e.message)}</div>`; }
}
function route() {
  const id = (location.hash || "#home").slice(1).split("?")[0];
  const page = $("#p-" + id) ? id : "home";
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("on", p.id === "p-" + page));
  document.querySelectorAll("nav.main a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + page));
  $("#nav").classList.remove("open"); window.scrollTo(0, 0);
}
const theme = store.get("fn.theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.documentElement.dataset.theme = theme;
$("#theme").onclick = () => { const v = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = v; store.set("fn.theme", v); };
$("#lang").onclick = () => { lang = lang === "ar" ? "en" : "ar"; store.set("fn.lang", lang); render(); };
$("#menu").onclick = () => { const n = $("#nav"); n.classList.toggle("open"); $("#menu").setAttribute("aria-expanded", n.classList.contains("open")); };
["#fCat", "#fCountry", "#fProduct"].forEach(s => $(s).onchange = renderEvents);
addEventListener("hashchange", route);
render(); route(); loadEvents();
