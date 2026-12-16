const DATA_URL = "https://raw.githubusercontent.com/AlexDrives/hardware-hackathon-radar/main/data/hackathons.json";

const copy = {
  zh: {
    nav_events: "活动", nav_source: "数据与源码 ↗", eyebrow: "全球硬件创造活动 · 持续更新",
    headline: "把想法<br><em>做进现实。</em>", lede: "为硬件创客、机器人开发者与具身 AI 团队整理值得参加的黑客松和挑战赛。",
    explore: "探索活动", updated_label: "最近核验", global_entry: "面向全球的机会优先", index_label: "活动雷达",
    stat_open: "开放报名", stat_tracked: "追踪活动", stat_regions: "海内外 · 线上与线下", dataset_link: "查看结构化数据",
    section_kicker: "FIELD NOTES · 01—33", section_title: "正在发生的<br><em>创造机会。</em>",
    section_intro: "从周末原型冲刺到长期开放挑战，找到下一个值得动手的现场。",
    search_placeholder: "搜索活动、硬件或地区", filter_status: "报名状态", filter_region: "地区",
    status_all: "所有状态", status_open: "开放中", status_soon: "即将开放", status_reference: "往届与参考", status_unverified: "待核实",
    region_all: "所有地区", region_global: "全球线上", region_china: "中国", region_na: "北美", region_europe: "欧洲",
    empty: "没有符合条件的活动，试试其他筛选。", data_note: "活动信息会变化。报名资格、截止日期和硬件要求请以主办方页面为准。",
    contribute: "一起补充 ↗", footer: "为走出屏幕的创意而建。", action: "查看活动 ↗", details: "活动详情",
    eligibility: "参与资格", hardware: "硬件与工具", prize: "奖项", notes: "备注", verified: "核验日期",
    format: {online: "线上", "in-person": "线下", hybrid: "混合"},
    region: {Global: "全球", China: "中国", "North America": "北美", Europe: "欧洲"},
    status: {open: "开放报名", opening_soon: "即将开放", interest_only: "意向登记", closed: "报名结束", ended: "已结束", unverified: "待核实"},
    results: (shown, total) => `显示 ${shown} / ${total} 场`, load_error: "暂时无法读取公开活动数据，请稍后刷新。"
  },
  en: {
    nav_events: "Events", nav_source: "Data & source ↗", eyebrow: "GLOBAL HARDWARE EVENTS · LIVE INDEX",
    headline: "Ideas made<br><em>physical.</em>", lede: "A curated guide to hackathons and challenges for hardware makers, robotics builders, and embodied AI teams.",
    explore: "Explore events", updated_label: "Last verified", global_entry: "Global entry opportunities first", index_label: "Event radar",
    stat_open: "Open now", stat_tracked: "Events tracked", stat_regions: "Worldwide · online & in person", dataset_link: "Browse structured data",
    section_kicker: "FIELD NOTES · 01—33", section_title: "A world of<br><em>things to build.</em>",
    section_intro: "From weekend prototype sprints to long-running open challenges, find your next reason to make.",
    search_placeholder: "Search events, hardware, or region", filter_status: "Registration status", filter_region: "Region",
    status_all: "All statuses", status_open: "Open now", status_soon: "Coming soon", status_reference: "Past & references", status_unverified: "Unverified",
    region_all: "All regions", region_global: "Global online", region_china: "China", region_na: "North America", region_europe: "Europe",
    empty: "No events match these filters. Try another combination.", data_note: "Event details change. Confirm eligibility, deadlines, and hardware requirements with the organizer.",
    contribute: "Contribute ↗", footer: "For ideas that reach beyond the screen.", action: "Visit event ↗", details: "Event details",
    eligibility: "Eligibility", hardware: "Hardware & tools", prize: "Prizes", notes: "Notes", verified: "Verified",
    format: {online: "Online", "in-person": "In person", hybrid: "Hybrid"},
    region: {Global: "Global", China: "China", "North America": "North America", Europe: "Europe"},
    status: {open: "Registration open", opening_soon: "Opening soon", interest_only: "Interest only", closed: "Registration closed", ended: "Ended", unverified: "Unverified"},
    results: (shown, total) => `${shown} / ${total} events`, load_error: "The public event data could not be loaded. Please refresh in a moment."
  }
};

let language = localStorage.getItem("radar-language") === "en" ? "en" : "zh";
let events = [];
const byId = (id) => document.getElementById(id);
const grid = byId("event-grid");
const safeText = (value) => String(value ?? "");

function setLanguage(next) {
  language = next;
  localStorage.setItem("radar-language", language);
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = copy[language][element.dataset.i18n];
    if (typeof value === "string") element.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = copy[language][element.dataset.i18nPlaceholder];
  });
  byId("language-toggle").textContent = language === "zh" ? "EN" : "中文";
  byId("language-toggle").setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到中文");
  byId("search").setAttribute("aria-label", copy[language].search_placeholder);
  byId("status-filter").setAttribute("aria-label", copy[language].filter_status);
  byId("region-filter").setAttribute("aria-label", copy[language].filter_region);
  renderEvents();
}

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = safeText(text);
  return node;
}

function validEventUrl(raw) {
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "https://github.com/AlexDrives/hardware-hackathon-radar";
  } catch {
    return "https://github.com/AlexDrives/hardware-hackathon-radar";
  }
}

function statusGroup(status) {
  if (status === "open") return "open";
  if (status === "opening_soon" || status === "interest_only") return "soon";
  if (status === "unverified") return "unverified";
  return "reference";
}

function createEventCard(event) {
  const t = copy[language];
  const card = make("article", "event-card");
  const top = make("div", "card-top");
  const status = make("span", `status-pill ${statusGroup(event.registration_status)}`, t.status[event.registration_status] || t.status.unverified);
  const region = make("span", "region-label", `${t.region[event.region] || event.region} · ${t.format[event.format] || event.format}`);
  top.append(status, region);

  const title = make("h3", "card-title", event.name);
  const meta = make("div", "card-meta");
  if (event.event_dates) meta.append(make("span", "", `◷ ${event.event_dates}`));
  if (event.location) meta.append(make("span", "", `⌖ ${event.location}`));

  const descriptionText = event.hardware_or_stack || event.eligibility || event.notes || "";
  const description = make("p", "card-description", descriptionText);
  const bottom = make("div", "card-bottom");
  const categories = make("div", "category-list");
  (event.category || []).slice(0, 3).forEach((category) => categories.append(make("span", "category", category.replaceAll("-", " "))));
  const link = make("a", "event-link");
  link.href = validEventUrl(event.url);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.append(document.createTextNode(t.action), make("span", "", "↗"));
  bottom.append(categories, link);

  const details = document.createElement("details");
  details.className = "event-details";
  const summary = make("summary", "", t.details);
  details.append(summary);
  const fields = [
    [t.eligibility, event.eligibility], [t.hardware, event.hardware_or_stack],
    [t.prize, event.prize_pool], [t.notes, event.notes],
    [t.verified, event.last_verified]
  ];
  fields.forEach(([label, value]) => {
    if (!value) return;
    const line = make("p");
    const strong = make("strong", "", `${label} · `);
    line.append(strong, document.createTextNode(safeText(value)));
    details.append(line);
  });
  card.append(top, title, meta, description, bottom, details);
  return card;
}

function renderEvents() {
  if (!events.length) return;
  const statusFilter = byId("status-filter").value;
  const regionFilter = byId("region-filter").value;
  const query = byId("search").value.trim().toLocaleLowerCase();
  const order = {open: 0, soon: 1, unverified: 2, reference: 3};
  const filtered = events.filter((event) => {
    const matchesStatus = statusFilter === "all" || statusGroup(event.registration_status) === statusFilter;
    const matchesRegion = regionFilter === "all" || event.region === regionFilter;
    const haystack = [event.name, event.region, event.location, event.event_dates, event.registration_window,
      event.eligibility, event.hardware_or_stack, event.prize_pool, event.notes, ...(event.category || [])]
      .join(" ").toLocaleLowerCase();
    return matchesStatus && matchesRegion && (!query || haystack.includes(query));
  }).sort((a, b) => order[statusGroup(a.registration_status)] - order[statusGroup(b.registration_status)]);

  grid.replaceChildren(...filtered.map(createEventCard));
  grid.setAttribute("aria-busy", "false");
  byId("empty-state").hidden = filtered.length > 0;
  byId("result-count").textContent = copy[language].results(filtered.length, events.length);
}

async function loadData() {
  try {
    const response = await fetch(DATA_URL, {cache: "no-cache"});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    events = Array.isArray(data.events) ? data.events : [];
    const openCount = events.filter((event) => event.registration_status === "open").length;
    byId("count-open").textContent = String(openCount).padStart(2, "0");
    byId("count-total").textContent = String(events.length).padStart(2, "0");
    byId("updated-date").textContent = safeText(data.last_updated || "—");
    renderEvents();
  } catch {
    grid.setAttribute("aria-busy", "false");
    const error = make("p", "load-error", copy[language].load_error);
    grid.replaceChildren(error);
  }
}

byId("language-toggle").addEventListener("click", () => setLanguage(language === "zh" ? "en" : "zh"));
byId("search").addEventListener("input", renderEvents);
byId("status-filter").addEventListener("change", renderEvents);
byId("region-filter").addEventListener("change", renderEvents);
setLanguage(language);
loadData();
