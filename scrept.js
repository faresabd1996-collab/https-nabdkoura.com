const leagues = [
  { id: "uefa.champions", name: "دوري أبطال أوروبا", country: "بطولات قارية" },
  { id: "uefa.europa", name: "الدوري الأوروبي", country: "بطولات قارية" },
  { id: "eng.1", name: "الدوري الإنجليزي", country: "إنجلترا" },
  { id: "esp.1", name: "الدوري الإسباني", country: "إسبانيا" },
  { id: "ita.1", name: "الدوري الإيطالي", country: "إيطاليا" },
  { id: "ger.1", name: "الدوري الألماني", country: "ألمانيا" },
  { id: "fra.1", name: "الدوري الفرنسي", country: "فرنسا" },
  { id: "ksa.1", name: "الدوري السعودي", country: "السعودية" },
  { id: "bra.1", name: "الدوري البرازيلي", country: "البرازيل" },
  { id: "por.1", name: "الدوري البرتغالي", country: "البرتغال" },
  { id: "ned.1", name: "الدوري الهولندي", country: "هولندا" },
  { id: "usa.1", name: "الدوري الأمريكي", country: "الولايات المتحدة" },
  { id: "arg.1", name: "الدوري الأرجنتيني", country: "الأرجنتين" },
  { id: "mex.1", name: "الدوري المكسيكي", country: "المكسيك" },
  { id: "tur.1", name: "الدوري التركي", country: "تركيا" },
  { id: "sco.1", name: "الدوري الاسكتلندي", country: "اسكتلندا" },
  { id: "bel.1", name: "الدوري البلجيكي", country: "بلجيكا" },
  { id: "eng.2", name: "تشامبيونشيب الإنجليزي", country: "إنجلترا" },
  { id: "rus.1", name: "الدوري الروسي", country: "روسيا" },
  { id: "gre.1", name: "الدوري اليوناني", country: "اليونان" },
  { id: "den.1", name: "الدوري الدنماركي", country: "الدنمارك" },
  { id: "nor.1", name: "الدوري النرويجي", country: "النرويج" },
  { id: "swe.1", name: "الدوري السويدي", country: "السويد" },
  { id: "col.1", name: "الدوري الكولومبي", country: "كولومبيا" },
  { id: "chi.1", name: "الدوري التشيلي", country: "تشيلي" },
  { id: "rsa.1", name: "الدوري الجنوب أفريقي", country: "جنوب أفريقيا" },
  { id: "jpn.1", name: "الدوري الياباني", country: "اليابان" },
  { id: "chn.1", name: "الدوري الصيني", country: "الصين" },
  { id: "ind.1", name: "الدوري الهندي", country: "الهند" },
  { id: "aus.1", name: "الدوري الأسترالي", country: "أستراليا" },
  { id: "uefa.wchampions", name: "دوري أبطال أوروبا للسيدات", country: "بطولات قارية", gender: "women" },
  { id: "esp.w.1", name: "الدوري الإسباني للسيدات", country: "إسبانيا", gender: "women" },
  { id: "eng.w.1", name: "الدوري الإنجليزي للسيدات", country: "إنجلترا", gender: "women" },
  { id: "fra.w.1", name: "الدوري الفرنسي للسيدات", country: "فرنسا", gender: "women" },
  { id: "usa.nwsl", name: "الدوري الأمريكي للسيدات", country: "الولايات المتحدة", gender: "women" }
];
const leagueOrder = new Map(leagues.map((league, index) => [league.id, index]));
const leagueById = new Map(leagues.map((league) => [league.id, league]));

const clubNames = {
  "Arsenal": "أرسنال",
  "Aston Villa": "أستون فيلا",
  "Bayern Munich": "بايرن ميونخ",
  "Borussia Dortmund": "بوروسيا دورتموند",
  "Chelsea": "تشيلسي",
  "FC Barcelona": "برشلونة",
  "Inter Milan": "إنتر ميلان",
  "Juventus": "يوفنتوس",
  "Liverpool": "ليفربول",
  "Manchester City": "مانشستر سيتي",
  "Manchester United": "مانشستر يونايتد",
  "Real Madrid": "ريال مدريد",
  "Tottenham Hotspur": "توتنهام",
  "Paris Saint-Germain": "باريس سان جيرمان",
  "Atlético Madrid": "أتلتيكو مدريد",
  "Atletico Madrid": "أتلتيكو مدريد",
  "Al Ahli": "الأهلي السعودي",
  "Al Hilal": "الهلال",
  "Al Ittihad": "الاتحاد",
  "Al Nassr": "النصر",
  "Al Shabab": "الشباب",
  "Inter Miami CF": "إنتر ميامي",
  "LAFC": "لوس أنجلوس إف سي",
  "LA Galaxy": "لوس أنجلوس غالاكسي",
  "Flamengo": "فلامنغو",
  "Palmeiras": "بالميراس",
  "Boca Juniors": "بوكا جونيورز",
  "River Plate": "ريفر بليت",
  "Ajax": "أياكس",
  "Benfica": "بنفيكا",
  "Porto": "بورتو",
  "Real Betis": "ريال بيتيس",
  "Como": "كومو",
  "Slovan Bratislava": "سلوفان براتيسلافا",
  "Shakhtar Donetsk": "شاختار دونيتسك",
  "Internazionale": "إنتر ميلان",
  "LASK Linz": "لاسك لينز",
  "Fenerbahce": "فنربخشة",
  "Lens": "لانس",
  "Bodo/Glimt": "بودو/غليمت",
  "VfB Stuttgart": "شتوتغارت",
  "Lille": "ليل",
  "PSV Eindhoven": "آيندهوفن",
  "Athletic Club": "أتلتيك بلباو",
  "Rayo Vallecano": "رايو فاييكانو",
  "Athletico-PR": "أتلتيكو باراناينسي",
  "São Paulo": "ساو باولو",
  "Al Riyadh": "الرياض",
  "Al Faisaly": "الفيصلي",
  "Al Khaleej": "الخليج",
  "Al Diriyah": "الدرعية",
  "Al Fayha": "الفيحاء",
  "Abha": "أبها"
};

const apiBase = "https://site.api.espn.com/apis/site/v2/sports/soccer";
const refreshInterval = 60 * 1000;
const favoriteStorageKey = "kora-favorite-match-ids";
const favoriteTeamStorageKey = "kora-favorite-team-ids";
const matchesList = document.getElementById("matches-list");
const emptyMatches = document.getElementById("empty-matches");
const searchInput = document.getElementById("match-search");
const leagueFilter = document.getElementById("league-filter");
const standingsOpenButton = document.getElementById("standings-open-button");
const standingsViewer = document.getElementById("standings-viewer");
const standingsViewerTitle = document.getElementById("standings-viewer-title");
const standingsViewerContent = document.getElementById("standings-viewer-content");
const countryFilterStatus = document.getElementById("country-filter-status");
const selectedCountryName = document.getElementById("selected-country-name");
const siteMenu = document.getElementById("site-menu");
const siteMenuToggle = document.getElementById("site-menu-toggle");
const siteMenuCountryList = document.getElementById("site-menu-country-list");
const viewButtons = document.querySelectorAll("[data-match-view]");
const datePicker = document.getElementById("date-picker");
const customDate = document.getElementById("custom-date");
const updateStatus = document.getElementById("update-status");
const goalFeed = document.getElementById("goal-feed");
const goalFeedStatus = document.getElementById("goal-feed-status");
const liveTicker = document.getElementById("live-ticker");
const favoritesToggle = document.getElementById("favorites-toggle");
const teamsFollowingToggle = document.getElementById("teams-following-toggle");
const favoritesMessage = document.getElementById("favorites-message");
const predictionPoints = document.getElementById("prediction-points");
const predictionCount = document.getElementById("prediction-count");
const predictionFeedback = document.getElementById("prediction-feedback");
const seenGoals = new Set();
let events = [];
let hasLoadedMatches = false;
let selectedDate = new Date();
selectedDate.setHours(12, 0, 0, 0);
let selectedDateKey = dateKey(selectedDate);
let selectedMatchView = "all";
let selectedCountryFilter = "all";
let favoritesOnly = false;
let teamsFollowingOnly = false;
let latestMatchRequest = 0;
let latestGoalRequest = 0;
let isFirstGoalUpdate = true;
let favoriteIds = new Set();
let favoriteTeamIds = new Set();
let predictions = {};
let activePredictionMatchId = null;
let predictionMessage = "";
let activeMatchDetailId = null;
let activeMatchDetailTab = "lineups";
const matchDetailCache = new Map();
const matchDetailRequests = new Set();
let activeStandingsLeagueId = null;
const standingsCache = new Map();
const standingsLoading = new Set();
const standingsErrors = new Map();
const newsPageSize = 8;
let newsArticles = [];
let newsFailedCount = 0;
let selectedNewsFilter = "all";
let visibleNewsCount = newsPageSize;

try {
  const savedFavorites = localStorage.getItem(favoriteStorageKey);
  if (savedFavorites) {
    favoriteIds = new Set(savedFavorites.split(",").filter(Boolean));
  }
  const savedFavoriteTeams = localStorage.getItem(favoriteTeamStorageKey);
  if (savedFavoriteTeams) {
    favoriteTeamIds = new Set(savedFavoriteTeams.split(",").filter(Boolean));
  }
} catch (error) {
  console.warn("تعذّر تحميل المفضلة من التخزين المحلي.", error);
  favoritesMessage.textContent = "لن تُحفظ المفضلة بعد إغلاق الصفحة.";
}

try {
  const savedPredictions = localStorage.getItem("kora-match-predictions");
  const parsedPredictions = savedPredictions ? JSON.parse(savedPredictions) : {};
  if (parsedPredictions && typeof parsedPredictions === "object" && !Array.isArray(parsedPredictions)) {
    predictions = Object.fromEntries(
      Object.entries(parsedPredictions).filter(([, prediction]) => (
        prediction &&
        Number.isInteger(prediction.home) &&
        Number.isInteger(prediction.away) &&
        prediction.home >= 0 &&
        prediction.away >= 0 &&
        prediction.home <= 20 &&
        prediction.away <= 20
      ))
    );
  }
} catch (error) {
  console.warn("تعذّر تحميل سجل التوقعات من التخزين المحلي.", error);
  predictionMessage = "تعذّر قراءة توقعاتك السابقة من هذا المتصفح.";
}

function escapeHTML(value) {
  return westernDigits(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function westernDigits(value) {
  return String(value).replace(/[٠-٩۰-۹]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

function formatDate(value, options) {
  return westernDigits(new Intl.DateTimeFormat("ar", {
    numberingSystem: "latn",
    ...options
  }).format(new Date(value)));
}

function formatClock(value) {
  return formatDate(value, { hour: "numeric", minute: "2-digit" });
}

function formatClockInZone(value, timeZone) {
  return westernDigits(new Intl.DateTimeFormat("ar", {
    numberingSystem: "latn",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone
  }).format(new Date(value)));
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

function dateInputValue(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function renderDatePicker() {
  const todayKey = dateKey(new Date());
  datePicker.innerHTML = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(selectedDate);
    day.setDate(selectedDate.getDate() + index - 3);
    const key = dateKey(day);
    const isSelected = key === selectedDateKey;
    const dayName = key === todayKey
      ? "اليوم"
      : formatDate(day, { weekday: "short" });
    return `
      <button class="date-button${isSelected ? " selected" : ""}" type="button" data-date="${key}" aria-pressed="${isSelected}">
        <span>${escapeHTML(dayName)}</span>
        <strong>${escapeHTML(formatDate(day, { day: "numeric" }))}</strong>
        <span>${escapeHTML(formatDate(day, { month: "short" }))}</span>
      </button>
    `;
  }).join("");
  customDate.value = dateInputValue(selectedDate);
}

function renderLeagueOptions() {
  leagueFilter.innerHTML = `
    <option value="all">كل البطولات</option>
    ${leagues.map((league) => `<option value="${escapeHTML(league.id)}">${escapeHTML(league.name)}</option>`).join("")}
  `;
}

function renderSiteMenu() {
  const countries = new Map();
  leagues.forEach((league) => {
    if (!countries.has(league.country)) {
      countries.set(league.country, []);
    }
    countries.get(league.country).push(league);
  });
  siteMenuCountryList.innerHTML = Array.from(countries.entries()).map(([country, countryLeagues]) => `
    <details class="site-menu-country">
      <summary>
        <span>${escapeHTML(country)}</span>
        <span>${westernDigits(countryLeagues.length)} بطولة</span>
      </summary>
      <div class="site-menu-country-options">
        <button type="button" data-menu-country="${escapeHTML(country)}">كل مباريات ${escapeHTML(country)}</button>
        ${countryLeagues.map((league) => `
          <button type="button" data-menu-league="${escapeHTML(league.id)}">${escapeHTML(league.name)}</button>
        `).join("")}
      </div>
    </details>
  `).join("");
}

function updateCountryFilterStatus() {
  const hasCountryFilter = selectedCountryFilter !== "all";
  countryFilterStatus.hidden = !hasCountryFilter;
  selectedCountryName.textContent = hasCountryFilter ? selectedCountryFilter : "";
}

function setSiteMenuOpen(isOpen) {
  siteMenu.hidden = !isOpen;
  siteMenuToggle.setAttribute("aria-expanded", String(isOpen));
  siteMenuToggle.setAttribute("aria-label", isOpen ? "إغلاق قائمة الموقع" : "فتح قائمة الموقع");
}

function chooseDate(date) {
  selectedDate = new Date(date);
  selectedDate.setHours(12, 0, 0, 0);
  selectedDateKey = dateKey(selectedDate);
  events = [];
  hasLoadedMatches = false;
  activePredictionMatchId = null;
  activeStandingsLeagueId = null;
  renderDatePicker();
  renderMatches();
  renderTicker();
  loadGoalFeed();
  loadMatches();
}

function localClubName(name) {
  return clubNames[name] || name;
}

async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`طلب البيانات فشل (${response.status})`);
  }
  return response.json();
}

function eventStatus(event) {
  const status = event.competitions?.[0]?.status?.type;
  const statusName = status?.name || status?.description || "";
  if (/cancelled|canceled/i.test(statusName)) {
    return { label: "ملغاة", isLive: false, detail: "ألغيت المباراة" };
  }
  if (/postponed|delayed/i.test(statusName)) {
    return { label: "مؤجلة", isLive: false, detail: "تأجلت المباراة" };
  }
  if (status?.state === "in") {
    return {
      label: "مباشرة",
      isLive: true,
      detail: event.competitions[0].status.displayClock
        ? `${westernDigits(event.competitions[0].status.displayClock)} دقيقة`
        : "جارية الآن"
    };
  }
  if (status?.completed || status?.state === "post") {
    return { label: "انتهت", isLive: false, detail: "انتهت المباراة" };
  }
  return {
    label: "قادمة",
    isLive: false,
    detail: formatClock(event.date)
  };
}

function getTeams(event) {
  const competitors = event.competitions?.[0]?.competitors || [];
  return {
    home: competitors.find((team) => team.homeAway === "home") || competitors[0],
    away: competitors.find((team) => team.homeAway === "away") || competitors[1]
  };
}

function getPredictionPoints(event, prediction) {
  if (eventStatus(event).label !== "انتهت") {
    return null;
  }
  const { home, away } = getTeams(event);
  const actualHome = Number(home?.score);
  const actualAway = Number(away?.score);
  if (!Number.isInteger(actualHome) || !Number.isInteger(actualAway)) {
    return null;
  }
  if (prediction.home === actualHome && prediction.away === actualAway) {
    return 3;
  }
  return Math.sign(prediction.home - prediction.away) === Math.sign(actualHome - actualAway) ? 1 : 0;
}

function renderPredictionDashboard() {
  const savedForDay = events.filter((event) => predictions[String(event.id)]).length;
  const pointsForDay = events.reduce((total, event) => {
    const prediction = predictions[String(event.id)];
    return prediction ? total + (getPredictionPoints(event, prediction) || 0) : total;
  }, 0);
  predictionPoints.textContent = westernDigits(pointsForDay);
  predictionCount.textContent = westernDigits(savedForDay);
  if (!predictionMessage) {
    predictionFeedback.textContent = events.length
      ? "توقعاتك تحفظ على هذا الجهاز فقط."
      : "اختر يومًا فيه مباريات قادمة وابدأ التحدّي.";
  } else {
    predictionFeedback.textContent = predictionMessage;
  }
}

function matchesSearch(event, query) {
  if (!query) {
    return true;
  }
  const { home, away } = getTeams(event);
  const sourceNames = [
    home?.team?.displayName,
    home?.team?.shortDisplayName,
    away?.team?.displayName,
    away?.team?.shortDisplayName
  ].filter(Boolean);
  const names = sourceNames.flatMap((name) => [name, localClubName(name)]);
  const searchable = [...names, event.leagueName].join(" ").toLocaleLowerCase("ar");
  return searchable.includes(query);
}

function renderMatches() {
  const activeFilter = leagueFilter.value;
  const query = searchInput.value.trim().toLocaleLowerCase("ar");
  const searchFilteredEvents = events.filter((event) => (
    (activeFilter === "all" || event.leagueId === activeFilter) &&
    (selectedCountryFilter === "all" || leagueById.get(event.leagueId)?.country === selectedCountryFilter) &&
    matchesSearch(event, query)
  ));
  const liveCount = searchFilteredEvents.filter((event) => eventStatus(event).isLive).length;
  document.getElementById("all-count").textContent = westernDigits(searchFilteredEvents.length);
  document.getElementById("live-count").textContent = westernDigits(liveCount);
  document.getElementById("favorites-count").textContent = westernDigits(favoriteIds.size);
  document.getElementById("team-favorite-count").textContent = westernDigits(favoriteTeamIds.size);
  const filteredEvents = searchFilteredEvents.filter((event) => {
    if (selectedMatchView === "live" && !eventStatus(event).isLive) {
      return false;
    }
    if (favoritesOnly && !favoriteIds.has(String(event.id))) {
      return false;
    }
    if (teamsFollowingOnly) {
      const { home, away } = getTeams(event);
      return favoriteTeamIds.has(String(home?.team?.id)) || favoriteTeamIds.has(String(away?.team?.id));
    }
    return true;
  });
  const groups = new Map();
  filteredEvents.forEach((event) => {
    if (!groups.has(event.leagueId)) {
      groups.set(event.leagueId, []);
    }
    groups.get(event.leagueId).push(event);
  });

  const orderedGroups = Array.from(groups.entries())
    .sort(([firstId], [secondId]) => leagueOrder.get(firstId) - leagueOrder.get(secondId));
  matchesList.innerHTML = orderedGroups.map(([leagueId, leagueEvents]) => {
    const firstEvent = leagueEvents[0];
    const leagueLogo = firstEvent.leagueLogo;
    const round = roundLabel(firstEvent);
    const standingsExpanded = activeStandingsLeagueId === leagueId;
    return `
      <section class="competition-group" aria-labelledby="competition-${escapeHTML(leagueId)}">
        <header class="competition-heading">
          ${teamLogo(leagueLogo, firstEvent.leagueName)}
          <div class="competition-title">
            <h3 id="competition-${escapeHTML(leagueId)}">${escapeHTML(firstEvent.leagueName)}</h3>
            <span>${escapeHTML(round)}</span>
          </div>
          <span class="competition-count">${escapeHTML(leagueEvents.length)} مباراة</span>
          <button class="competition-standings-button" type="button" data-standings="${escapeHTML(leagueId)}" aria-expanded="${standingsExpanded}">
            ${standingsExpanded ? "إخفاء الترتيب" : "الترتيب"}
          </button>
        </header>
        <div class="competition-matches">${leagueEvents.map(renderMatchCard).join("")}</div>
      </section>
    `;
  }).join("");

  renderStandingsViewer();
  emptyMatches.hidden = filteredEvents.length > 0 || !hasLoadedMatches;
  emptyMatches.textContent = query
    ? `لا توجد مباريات تطابق البحث «${searchInput.value.trim()}».`
    : favoritesOnly
      ? "لا توجد مباريات مفضلة في هذا اليوم."
      : teamsFollowingOnly
        ? favoriteTeamIds.size
          ? "لا توجد مباريات للفرق التي تتابعها في هذا اليوم."
          : "أضف فريقًا إلى المتابعة من أي بطاقة مباراة."
      : selectedMatchView === "live"
        ? "لا توجد مباريات مباشرة في هذا اليوم."
        : "لا توجد مباريات لهذه البطولة في هذا اليوم.";
  renderPredictionDashboard();
}

function renderTeamFollowButton(competitor, teamName) {
  const teamId = String(competitor?.team?.id || "");
  if (!teamId) {
    return "";
  }
  const isFollowing = favoriteTeamIds.has(teamId);
  return `
    <button class="team-follow${isFollowing ? " selected" : ""}" type="button" data-team-follow="${escapeHTML(teamId)}"
      aria-label="${isFollowing ? "إلغاء متابعة" : "متابعة"} ${escapeHTML(teamName)}" aria-pressed="${isFollowing}">
      ${isFollowing ? "★" : "☆"}
    </button>
  `;
}

function renderCompetitionStandings(leagueId) {
  const standingsKey = getStandingsKey(leagueId);
  if (standingsLoading.has(standingsKey)) {
    return '<div class="competition-standings"><p>جارٍ تحميل جدول الترتيب...</p></div>';
  }
  if (standingsErrors.has(standingsKey)) {
    return `<div class="competition-standings"><p>${escapeHTML(standingsErrors.get(standingsKey))}</p></div>`;
  }
  const groups = standingsCache.get(standingsKey)?.groups || [];
  const tables = groups.map((group) => group.standings?.entries || []).filter((entries) => entries.length);
  if (!tables.length) {
    return '<div class="competition-standings"><p>جدول الترتيب غير متاح من مصدر البيانات لهذه البطولة.</p></div>';
  }
  const statValue = (entry, name) => entry.stats?.find((stat) => stat.name === name)?.displayValue || "—";
  return `
    <div class="competition-standings" role="region" aria-label="جدول ترتيب ${escapeHTML(leagueById.get(leagueId)?.name || "")}">
      ${tables.map((entries, groupIndex) => `
        <div class="standings-table-wrap">
          ${tables.length > 1 ? `<h4>المجموعة ${westernDigits(groupIndex + 1)}</h4>` : ""}
          <table class="standings-table">
            <thead>
              <tr><th>م</th><th class="standings-team-column">الفريق</th><th>لعب</th><th>ف</th><th>ت</th><th>خ</th><th>+/−</th><th>ن</th></tr>
            </thead>
            <tbody>
              ${entries.map((entry, index) => {
                const teamName = typeof entry.team === "string" ? entry.team : entry.team?.displayName || "";
                const rank = statValue(entry, "rank");
                const logo = entry.logo?.[0]?.href || "";
                return `
                  <tr>
                    <td>${escapeHTML(rank === "—" ? westernDigits(index + 1) : rank)}</td>
                    <td class="standings-team-column">
                      ${logo.startsWith("https://") ? `<img src="${escapeHTML(logo)}" alt="" loading="lazy">` : ""}
                      <span>${escapeHTML(localClubName(teamName))}</span>
                    </td>
                    <td>${escapeHTML(statValue(entry, "gamesPlayed"))}</td>
                    <td>${escapeHTML(statValue(entry, "wins"))}</td>
                    <td>${escapeHTML(statValue(entry, "ties"))}</td>
                    <td>${escapeHTML(statValue(entry, "losses"))}</td>
                    <td>${escapeHTML(statValue(entry, "pointDifferential"))}</td>
                    <td><strong>${escapeHTML(statValue(entry, "points"))}</strong></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `).join("")}
      <p class="standings-source-note">الترتيب حسب آخر بيانات متاحة من ESPN.</p>
    </div>
  `;
}

function renderStandingsViewer() {
  const isOpen = activeStandingsLeagueId !== null;
  standingsViewer.hidden = !isOpen;
  standingsOpenButton.hidden = leagueFilter.value === "all";
  standingsOpenButton.setAttribute("aria-expanded", String(isOpen && activeStandingsLeagueId === leagueFilter.value));
  standingsOpenButton.textContent = isOpen && activeStandingsLeagueId === leagueFilter.value
    ? "إخفاء الترتيب"
    : "الترتيب";
  if (!isOpen) {
    standingsViewerTitle.textContent = "";
    standingsViewerContent.innerHTML = "";
    return;
  }
  const league = leagueById.get(activeStandingsLeagueId);
  standingsViewerTitle.textContent = `ترتيب ${league?.name || "البطولة"}`;
  standingsViewerContent.innerHTML = renderCompetitionStandings(activeStandingsLeagueId);
}

function renderMatchDetails(event) {
  const eventId = String(event.id);
  const state = matchDetailCache.get(eventId);
  if (!state) {
    return '<section class="match-details"><p class="match-details-message">جارٍ تحميل إحصاءات وتفاصيل المباراة...</p></section>';
  }
  if (state.error) {
    return `<section class="match-details"><p class="match-details-message">${escapeHTML(state.error)}</p></section>`;
  }

  const tabs = [
    ["lineups", "التشكيلة"],
    ["head-to-head", "المواجهات"],
    ["stats", "الإحصائيات"],
    ["events", "الأهداف"]
  ];
  const content = activeMatchDetailTab === "lineups"
    ? renderLineupsDetails(state.summary)
    : activeMatchDetailTab === "head-to-head"
      ? renderHeadToHeadDetails(state.summary)
      : activeMatchDetailTab === "stats"
        ? renderMatchStatsDetails(state.summary)
        : renderMatchEventsDetails(state.summary);
  return `
    <section class="match-details" aria-label="تفاصيل المباراة">
      <div class="match-detail-tabs" role="tablist" aria-label="معلومات المباراة">
        ${tabs.map(([id, label]) => `
          <button type="button" role="tab" data-match-detail-tab="${id}" aria-selected="${activeMatchDetailTab === id}">
            ${label}
          </button>
        `).join("")}
      </div>
      <div class="match-detail-content">${content}</div>
    </section>
  `;
}

function renderLineupsDetails(summary) {
  const rosters = summary.rosters || [];
  if (!rosters.some((team) => team.roster?.length)) {
    return '<p class="match-details-message">التشكيلة غير متاحة من المصدر لهذه المباراة.</p>';
  }
  return `
    <div class="lineups-grid">
      ${rosters.map((team) => {
        const players = team.roster || [];
        const starters = players.filter((player) => player.starter);
        const substitutes = players.filter((player) => !player.starter);
        const playerRow = (player) => {
          const playerName = player.athlete?.displayName || "—";
          const profileUrl = player.athlete?.links?.find((link) => (
            typeof link.href === "string" && link.href.startsWith("https://www.espn.com/soccer/player/")
          ))?.href;
          const nameMarkup = profileUrl
            ? `<a href="${escapeHTML(profileUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(playerName)}</a>`
            : escapeHTML(playerName);
          return `
            <li>
              <span class="lineup-player-number">${escapeHTML(player.jersey || "—")}</span>
              <span lang="en" dir="auto">${nameMarkup}</span>
              <span>${escapeHTML(player.position?.abbreviation || "")}</span>
            </li>
          `;
        };
        return `
          <section class="lineup-team">
            <h4>${escapeHTML(localClubName(team.team?.displayName || team.team?.name || ""))}</h4>
            <ul>${starters.map(playerRow).join("") || '<li>التشكيلة الأساسية غير متاحة</li>'}</ul>
            ${substitutes.length ? `
              <details class="lineup-substitutes">
                <summary>البدلاء (${westernDigits(substitutes.length)})</summary>
                <ul>${substitutes.map(playerRow).join("")}</ul>
              </details>
            ` : ""}
          </section>
        `;
      }).join("")}
    </div>
  `;
}

function renderHeadToHeadDetails(summary) {
  const series = summary.seasonseries;
  const matches = series?.events || [];
  if (!matches.length) {
    return '<p class="match-details-message">سجل المواجهات السابقة غير متاح من المصدر.</p>';
  }
  return `
    <div class="head-to-head">
      <p>${escapeHTML(series.summary || series.shortSummary || "آخر المواجهات")}</p>
      <ul>
        ${matches.slice(0, 5).map((match) => {
          const home = match.competitors?.find((team) => team.homeAway === "home") || match.competitors?.[0];
          const away = match.competitors?.find((team) => team.homeAway === "away") || match.competitors?.[1];
          return `
            <li>
              <time datetime="${escapeHTML(match.date || "")}">${escapeHTML(match.date ? formatDate(match.date, { day: "numeric", month: "short", year: "numeric" }) : "")}</time>
              <span>${escapeHTML(localClubName(home?.team?.displayName || ""))}</span>
              <strong>${escapeHTML(westernDigits(home?.score ?? "—"))} - ${escapeHTML(westernDigits(away?.score ?? "—"))}</strong>
              <span>${escapeHTML(localClubName(away?.team?.displayName || ""))}</span>
            </li>
          `;
        }).join("")}
      </ul>
    </div>
  `;
}

function renderMatchStatsDetails(summary) {
  const statLabels = {
    totalGoals: "الأهداف المسجلة",
    goalsConceded: "الأهداف المستقبلة",
    goalDifference: "فارق الأهداف",
    goalAssists: "التمريرات الحاسمة"
  };
  const teams = summary.boxscore?.teams || [];
  const leaders = (summary.leaders || []).map((team) => {
    const category = team.leaders?.find((leaderGroup) => leaderGroup.name === "goalsLeaders");
    const topScorers = category?.leaders?.slice(0, 3) || [];
    return topScorers.length ? `
      <section class="team-leaders">
        <h4>${escapeHTML(localClubName(team.team?.displayName || ""))} · الهدافون</h4>
        <ol>${topScorers.map((leader) => `
          <li><span lang="en" dir="auto">${escapeHTML(leader.athlete?.displayName || "—")}</span><strong>${escapeHTML(leader.mainStat?.value ?? "—")} ${escapeHTML(leader.mainStat?.label || "أهداف")}</strong></li>
        `).join("")}</ol>
      </section>
    ` : "";
  }).join("");
  const hasSeasonStats = teams.some((team) => team.statistics?.some((stat) => statLabels[stat.name]));
  if (!hasSeasonStats && !leaders) {
    return '<p class="match-details-message">إحصاءات اللاعبين والفرق غير متاحة من المصدر.</p>';
  }
  return `
    ${hasSeasonStats ? `
      <p class="match-details-note">أرقام الفريق للموسم كما يوفرها المصدر، وليست إحصاءات المباراة فقط.</p>
      <div class="team-season-stats">
        ${teams.map((team) => `
          <section>
            <h4>${escapeHTML(localClubName(team.team?.displayName || ""))}</h4>
            <dl>${(team.statistics || []).filter((stat) => statLabels[stat.name]).map((stat) => `
              <div><dt>${statLabels[stat.name]}</dt><dd>${escapeHTML(stat.displayValue || "—")}</dd></div>
            `).join("")}</dl>
          </section>
        `).join("")}
      </div>
    ` : ""}
    ${leaders ? `<div class="team-leaders-grid">${leaders}</div>` : ""}
    ${!hasSeasonStats && !leaders ? '<p class="match-details-message">إحصاءات اللاعبين والفرق غير متاحة من المصدر.</p>' : ""}
  `;
}

function renderMatchEventsDetails(summary) {
  const plays = getScoringPlays(summary);
  if (!plays.length) {
    return '<p class="match-details-message">لا توجد أهداف تفصيلية متاحة من المصدر لهذه المباراة.</p>';
  }
  return `
    <ol class="match-event-list">
      ${plays.map((play) => `
        <li>
          <time>${escapeHTML(westernDigits(play.clock?.displayValue || play.clock?.displayClock || ""))}</time>
          <span>${escapeHTML(play.athlete?.displayName || play.participants?.[0]?.athlete?.displayName || play.scorer?.displayName || play.text || play.type?.text || "حدث في المباراة")}</span>
          <strong>${escapeHTML(play.text || play.type?.text || "هدف")}</strong>
        </li>
      `).join("")}
    </ol>
  `;
}

function roundLabel(event) {
  const round = event.week?.number || event.competitions?.[0]?.week?.number;
  const note = event.competitions?.[0]?.notes?.[0]?.headline || "";
  const noteRound = note.match(/(?:matchday|week|round)\s+(\d+)/i)?.[1];
  const roundNumber = round || noteRound;
  return roundNumber ? `الجولة ${westernDigits(roundNumber)}` : "مباريات البطولة";
}

function renderPrediction(event, status, homeName, awayName) {
  const eventId = String(event.id);
  const prediction = predictions[eventId];
  if (status.label === "انتهت" && prediction) {
    const points = getPredictionPoints(event, prediction);
    const resultLabel = points === null
      ? "النتيجة غير متاحة"
      : points === 3
        ? "توقّع دقيق · +3 نقاط"
        : points === 1
          ? "توقّعت الفائز · +1 نقطة"
          : "لم تصب هذه المرة";
    return `
      <div class="prediction-result">
        <span>توقعك ${prediction.home} - ${prediction.away}</span>
        <strong>${escapeHTML(resultLabel)}</strong>
      </div>
    `;
  }
  if (status.label === "مؤجلة" || status.label === "ملغاة") {
    return prediction
      ? '<div class="prediction-result"><span>توقعك محفوظ</span><strong>لم تُحتسب النقاط</strong></div>'
      : "";
  }
  const isUpcoming = status.label === "قادمة" && new Date(event.date).getTime() > Date.now();
  if (!isUpcoming) {
    if (prediction && status.label === "قادمة") {
      return `<div class="prediction-result"><span>توقعك ${prediction.home} - ${prediction.away}</span><strong>أُغلق التوقع عند بداية المباراة</strong></div>`;
    }
    return "";
  }

  const isOpen = activePredictionMatchId === eventId;
  const savedScore = prediction ? `${prediction.home} - ${prediction.away}` : "";
  const actionLabel = prediction ? `توقعك ${savedScore} · تعديل` : "توقّع النتيجة";
  const form = isOpen ? `
    <form class="prediction-form" data-prediction-form="${escapeHTML(eventId)}">
      <label>
        ${escapeHTML(homeName)}
        <input name="home-score" type="number" min="0" max="20" step="1" value="${prediction ? prediction.home : ""}" required inputmode="numeric" aria-label="أهداف ${escapeHTML(homeName)}">
      </label>
      <span class="prediction-separator">-</span>
      <label>
        ${escapeHTML(awayName)}
        <input name="away-score" type="number" min="0" max="20" step="1" value="${prediction ? prediction.away : ""}" required inputmode="numeric" aria-label="أهداف ${escapeHTML(awayName)}">
      </label>
      <button class="prediction-save" type="submit">حفظ التوقع</button>
      <button class="prediction-cancel" type="button" data-close-predict>إلغاء</button>
    </form>
  ` : "";

  return `
    <div class="prediction-area">
      <button class="prediction-open${prediction ? " has-prediction" : ""}" type="button" data-predict="${escapeHTML(eventId)}" aria-expanded="${isOpen}">
        ${escapeHTML(actionLabel)} <span aria-hidden="true">${isOpen ? "−" : "＋"}</span>
      </button>
      ${form}
    </div>
  `;
}

function renderMatchCard(event) {
  const { home, away } = getTeams(event);
  const status = eventStatus(event);
  const homeName = localClubName(home?.team?.displayName || "الفريق المضيف");
  const awayName = localClubName(away?.team?.displayName || "الفريق الضيف");
  const predictionMarkup = renderPrediction(event, status, homeName, awayName);
  const isFavorite = favoriteIds.has(String(event.id));
  const score = status.label === "قادمة"
    ? formatClock(event.date)
    : `${westernDigits(home?.score ?? "0")} - ${westernDigits(away?.score ?? "0")}`;
  const matchDate = formatDate(event.date, { day: "numeric", month: "short" });
  const channels = Array.from(new Set((event.competitions?.[0]?.geoBroadcasts || [])
    .map((broadcast) => broadcast.media?.shortName || broadcast.media?.name)
    .filter(Boolean)));
  const channelDetails = channels.length ? channels.join(" · ") : "غير متاحة من المصدر";
  const channelLine = `<div class="match-channel"><span aria-hidden="true">▣</span><span>القنوات: ${escapeHTML(channelDetails)}</span></div>`;
  const isMatchDetailsOpen = activeMatchDetailId === String(event.id);
  const timeZoneLine = `
    <div class="match-time-zones" aria-label="Match times for Saudi Arabia and Algeria">
      <span lang="en" dir="ltr">KSA <time datetime="${escapeHTML(event.date)}">${escapeHTML(formatClockInZone(event.date, "Asia/Riyadh"))}</time></span>
      <span lang="en" dir="ltr">ALG <time datetime="${escapeHTML(event.date)}">${escapeHTML(formatClockInZone(event.date, "Africa/Algiers"))}</time></span>
    </div>
  `;
  const isPostponed = status.label === "مؤجلة" || status.label === "ملغاة";

  return `
    <article class="match-card">
      <div class="match-card-top">
        <span class="league-name">${escapeHTML(matchDate)}</span>
        <div class="match-card-actions">
          <span class="match-status${status.isLive ? " live" : status.label === "انتهت" ? " finished" : ""}">
            ${status.isLive ? '<span class="live-pulse"></span>' : ""}
            ${escapeHTML(status.label)}
          </span>
          <button class="favorite-match${isFavorite ? " selected" : ""}" type="button" data-favorite="${escapeHTML(event.id)}" aria-label="${isFavorite ? "إزالة" : "إضافة"} ${escapeHTML(homeName)} و${escapeHTML(awayName)} ${isFavorite ? "من" : "إلى"} المفضلة" aria-pressed="${isFavorite}">${isFavorite ? "★" : "☆"}</button>
        </div>
      </div>
      <div class="team-row">
        <div class="team">
          <span class="team-name">${escapeHTML(homeName)}</span>
          ${renderTeamFollowButton(home, homeName)}
          ${teamLogo(home?.team?.logo, homeName)}
        </div>
        <span class="score${isPostponed ? " postponed" : ""}">${escapeHTML(isPostponed ? status.label : score)}</span>
        <div class="team">
          ${teamLogo(away?.team?.logo, awayName)}
          ${renderTeamFollowButton(away, awayName)}
          <span class="team-name">${escapeHTML(awayName)}</span>
        </div>
      </div>
      ${timeZoneLine}
      ${predictionMarkup}
      ${channelLine}
      <button class="match-details-toggle" type="button" data-match-details="${escapeHTML(event.id)}" aria-expanded="${isMatchDetailsOpen}">
        ${isMatchDetailsOpen ? "إخفاء التفاصيل" : "تفاصيل المباراة"} <span aria-hidden="true">${isMatchDetailsOpen ? "−" : "+"}</span>
      </button>
      ${isMatchDetailsOpen ? renderMatchDetails(event) : ""}
      <div class="match-card-bottom">
        <span>${escapeHTML(event.competitions?.[0]?.venue?.fullName || event.leagueName)}</span>
        <span>${escapeHTML(status.detail)}</span>
      </div>
    </article>
  `;
}

function teamLogo(url, name) {
  if (!url || !url.startsWith("https://")) {
    return '<span class="team-crest" aria-hidden="true">⚽</span>';
  }
  return `<img class="team-crest" src="${escapeHTML(url)}" alt="" loading="lazy" title="${escapeHTML(name)}">`;
}

function renderTicker() {
  const liveEvents = events.filter((event) => eventStatus(event).isLive);
  const completedEvents = events
    .filter((event) => eventStatus(event).label === "انتهت")
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const upcomingEvents = events
    .filter((event) => eventStatus(event).label === "قادمة")
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const tickerEvents = liveEvents.length
    ? liveEvents
    : completedEvents.length
      ? completedEvents
      : upcomingEvents;

  if (!tickerEvents.length) {
    liveTicker.innerHTML = "<span>لا توجد مباريات مباشرة أو نتائج حديثة متاحة الآن.</span>";
    return;
  }

  liveTicker.innerHTML = tickerEvents.slice(0, 3).map((event) => {
    const { home, away } = getTeams(event);
    const status = eventStatus(event);
    const scoreOrTime = status.label === "قادمة"
      ? formatClock(event.date)
      : `${westernDigits(home?.score ?? "0")} - ${westernDigits(away?.score ?? "0")}`;
    return `
      <span class="ticker-result">
        <b>${escapeHTML(localClubName(home?.team?.displayName || ""))}</b>
        <strong>${escapeHTML(scoreOrTime)}</strong>
        <b>${escapeHTML(localClubName(away?.team?.displayName || ""))}</b>
        ${status.isLive ? '<span class="ticker-live">مباشرة</span>' : status.label === "قادمة" ? '<span class="ticker-live">قادمة</span>' : ""}
      </span>
      ${tickerEvents.length > 1 ? '<span class="ticker-divider" aria-hidden="true"></span>' : ""}
    `;
  }).join("");
}

async function loadMatches() {
  const requestId = ++latestMatchRequest;
  const requestedDate = selectedDateKey;
  updateStatus.textContent = "جارٍ تحديث النتائج...";
  const results = await Promise.allSettled(leagues.map(async (league) => {
    const data = await fetchJSON(`${apiBase}/${league.id}/scoreboard?dates=${requestedDate}`);
    const leagueLogo = data.leagues?.[0]?.logos?.[0]?.href || "";
    return (data.events || []).map((event) => ({
      ...event,
      leagueId: league.id,
      leagueName: league.name,
      leagueLogo
    }));
  }));
  if (requestId !== latestMatchRequest) {
    return;
  }
  const successful = results.filter((result) => result.status === "fulfilled");
  const failedCount = results.length - successful.length;
  hasLoadedMatches = successful.length > 0;
  events = successful.flatMap((result) => result.value)
    .sort((a, b) => {
      const stateRank = (event) => eventStatus(event).isLive ? 0 : eventStatus(event).label === "قادمة" ? 1 : 2;
      const stateDifference = stateRank(a) - stateRank(b);
      if (stateDifference) {
        return stateDifference;
      }
      const dateDifference = new Date(a.date) - new Date(b.date);
      return stateRank(a) === 2 ? -dateDifference : dateDifference;
    });

  renderMatches();
  renderTicker();
  await loadGoalFeed();

  if (successful.length === 0) {
    updateStatus.textContent = "تعذّر الاتصال بمصدر النتائج. تحقق من الإنترنت وحاول مجددًا.";
  } else {
    const time = formatClock(new Date());
    updateStatus.textContent = failedCount
      ? `آخر تحديث ${time} · تعذّر جلب ${failedCount} من المسابقات`
      : `آخر تحديث ${time} · يتجدد تلقائيًا كل دقيقة`;
  }
}

function getScoringPlays(summary) {
  return summary.plays?.scoringPlays ||
    summary.scoringPlays ||
    summary.boxscore?.scoringPlays ||
    [];
}

function getStandingsKey(leagueId, dateKey = selectedDateKey) {
  return `${leagueId}:${dateKey}`;
}

async function loadMatchDetails(eventId) {
  const key = String(eventId);
  if (matchDetailCache.has(key) || matchDetailRequests.has(key)) {
    return;
  }
  const event = events.find((item) => String(item.id) === key);
  if (!event) {
    return;
  }
  matchDetailRequests.add(key);
  try {
    const summary = await fetchJSON(`${apiBase}/${event.leagueId}/summary?event=${encodeURIComponent(key)}`);
    matchDetailCache.set(key, { summary });
  } catch (error) {
    console.error(`تعذّر تحميل تفاصيل المباراة ${key}.`, error);
    matchDetailCache.set(key, { error: "تعذّر تحميل تفاصيل المباراة من المصدر. حاول مجددًا لاحقًا." });
  } finally {
    matchDetailRequests.delete(key);
    if (activeMatchDetailId === key) {
      renderMatches();
    }
  }
}

async function loadCompetitionStandings(leagueId) {
  const standingsKey = getStandingsKey(leagueId);
  if (standingsCache.has(standingsKey) || standingsLoading.has(standingsKey)) {
    return;
  }
  standingsErrors.delete(standingsKey);
  standingsLoading.add(standingsKey);
  renderMatches();
  try {
    let event = events.find((item) => item.leagueId === leagueId);
    if (!event) {
      const baseDate = new Date(selectedDate);
      const offsets = [-1, 1, -2, 2, -3, 3];
      const nearbyResults = await Promise.allSettled(offsets.map(async (offset) => {
        const date = new Date(baseDate);
        date.setDate(date.getDate() + offset);
        const data = await fetchJSON(`${apiBase}/${leagueId}/scoreboard?dates=${dateKey(date)}`);
        return { offset, events: data.events || [] };
      }));
      const nearbyEvents = nearbyResults
        .filter((result) => result.status === "fulfilled")
        .flatMap((result) => result.value.events.map((nearbyEvent) => ({
          event: { ...nearbyEvent, leagueId },
          distance: Math.abs(result.value.offset)
        })))
        .sort((first, second) => first.distance - second.distance);
      event = nearbyEvents[0]?.event;
    }
    if (!event) {
      throw new Error("لم يعثر المصدر على مباراة قريبة لاستخراج جدول الترتيب.");
    }
    const summary = await fetchJSON(`${apiBase}/${leagueId}/summary?event=${encodeURIComponent(event.id)}`);
    standingsCache.set(standingsKey, summary.standings || null);
  } catch (error) {
    console.error(`تعذّر تحميل ترتيب ${leagueById.get(leagueId)?.name || leagueId}.`, error);
    standingsErrors.set(standingsKey, "تعذّر تحميل الترتيب. قد لا تتوفر بيانات حديثة لهذه البطولة.");
  } finally {
    standingsLoading.delete(standingsKey);
    if (activeStandingsLeagueId === leagueId && selectedDateKey === standingsKey.slice(leagueId.length + 1)) {
      renderMatches();
    }
  }
}

async function loadGoalFeed() {
  const requestId = ++latestGoalRequest;
  const liveEvents = events.filter((event) => eventStatus(event).isLive);

  if (!liveEvents.length) {
    goalFeed.innerHTML = '<p class="empty-state">لا توجد مباريات جارية حاليًا حسب مصدر النتائج.</p>';
    goalFeedStatus.textContent = "لا توجد مباريات مباشرة";
    return;
  }

  goalFeedStatus.textContent = `متابعة ${liveEvents.length} مباراة مباشرة`;
  const results = await Promise.allSettled(liveEvents.map(async (event) => {
    const summary = await fetchJSON(`${apiBase}/${event.leagueId}/summary?event=${encodeURIComponent(event.id)}`);
    return { event, plays: getScoringPlays(summary) };
  }));
  if (requestId !== latestGoalRequest) {
    return;
  }

  const failedCount = results.filter((result) => result.status === "rejected").length;
  const goalItems = results
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value.plays.map((play) => ({
      event: result.value.event,
      play
    })))
    .sort((a, b) => {
      const timeA = Number(a.play.clock?.value ?? a.play.clock?.displayValue?.replace(/[^\d]/g, "") ?? 0);
      const timeB = Number(b.play.clock?.value ?? b.play.clock?.displayValue?.replace(/[^\d]/g, "") ?? 0);
      return timeB - timeA;
    });

  if (!goalItems.length) {
    goalFeed.innerHTML = `<p class="empty-state">${failedCount
      ? "تعذّر تحميل تفاصيل الأهداف من المصدر."
      : "لا توجد أهداف مسجلة في المباريات الجارية حتى الآن."}</p>`;
    if (failedCount) {
      goalFeedStatus.textContent = "تعذّر تحميل بعض تفاصيل المباريات";
    }
    return;
  }

  goalFeed.innerHTML = goalItems.slice(0, 8).map(({ event, play }) => {
    const { home, away } = getTeams(event);
    const athlete = play.athlete?.displayName ||
      play.participants?.[0]?.athlete?.displayName ||
      play.scorer?.displayName ||
      "";
    const minute = play.clock?.displayValue || play.clock?.displayClock || "";
    const description = play.text || play.type?.text || "هدف";
    const goalId = `${event.id}-${play.id || `${minute}-${athlete}-${description}`}`;
    const isNew = !isFirstGoalUpdate && !seenGoals.has(goalId);
    seenGoals.add(goalId);
    return `
      <article class="goal-item${isNew ? " goal-new" : ""}">
        <span class="goal-minute">${escapeHTML(westernDigits(minute || "⚽"))}</span>
        <div class="goal-content">
          <strong>${escapeHTML(athlete || description)}</strong>
          <span>${escapeHTML(localClubName(home?.team?.displayName || ""))} ${westernDigits(home?.score ?? "0")} - ${westernDigits(away?.score ?? "0")} ${escapeHTML(localClubName(away?.team?.displayName || ""))}</span>
        </div>
        <span class="goal-league">${escapeHTML(event.leagueName)}</span>
      </article>
    `;
  }).join("");

  isFirstGoalUpdate = false;
  goalFeedStatus.textContent = failedCount
    ? "تعذّر تحميل بعض أحداث المباريات"
    : "تتحدث أحداث الأهداف كل 30 ثانية";
}

async function loadNews() {
  const results = await Promise.allSettled(leagues.map(async (league) => {
    const data = await fetchJSON(`${apiBase}/${league.id}/news`);
    return (data.articles || []).map((article) => ({
      ...article,
      leagueName: league.name,
      gender: league.gender || "men"
    }));
  }));
  newsArticles = results
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value)
    .sort((a, b) => new Date(b.published || b.lastModified || 0) - new Date(a.published || a.lastModified || 0))
    .filter((article, index, list) => list.findIndex((item) => item.id === article.id) === index)
  newsFailedCount = results.filter((result) => result.status === "rejected").length;
  renderNews();
}

function renderNews() {
  const filteredArticles = newsArticles.filter((article) => (
    selectedNewsFilter === "all" || article.gender === selectedNewsFilter
  ));
  const articles = filteredArticles.slice(0, visibleNewsCount);
  const newsList = document.getElementById("news-list");
  const newsStatus = document.getElementById("news-status");
  const loadMoreButton = document.getElementById("news-load-more");

  if (!filteredArticles.length) {
    newsStatus.textContent = newsFailedCount === leagues.length
      ? "تعذّر الاتصال بمصدر الأخبار"
      : selectedNewsFilter === "women"
        ? "لا توجد أخبار نسائية حديثة متاحة"
        : "لا توجد أخبار حديثة متاحة";
    newsList.innerHTML = `<p class="empty-state">${newsFailedCount === leagues.length
      ? "تعذّر الاتصال بمصدر الأخبار. حاول مجددًا لاحقًا."
      : selectedNewsFilter === "women"
        ? "لا تتوفر أخبار نسائية حديثة من المسابقات المدعومة الآن."
        : "لا تتوفر أخبار حديثة من المسابقات المدعومة الآن."}</p>`;
    loadMoreButton.hidden = true;
    return;
  }

  newsStatus.textContent = `${westernDigits(filteredArticles.length)} خبر متاح · ${
    newsFailedCount ? "تغطية جزئية" : "تحديث دوري"
  } · العناوين بلغتها الأصلية`;
  newsList.innerHTML = articles.map((article) => {
    const image = article.images?.find((item) => item.type === "header")?.url ||
      article.images?.[0]?.url;
    const published = article.published || article.lastModified;
    const href = article.links?.web?.href || article.links?.mobile?.href || "https://www.espn.com/soccer/";
    const safeHref = href.startsWith("https://") ? href : "https://www.espn.com/soccer/";
    return `
      <article class="news-card">
        <div class="news-image">
          ${image && image.startsWith("https://") ? `<img src="${escapeHTML(image)}" alt="" loading="lazy">` : ""}
          <span class="news-category">${escapeHTML(article.leagueName)}</span>
        </div>
        <div class="news-copy">
          <span class="news-meta">ESPN · ${published ? escapeHTML(formatDate(published, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })) : ""}</span>
          <h3 lang="en" dir="auto">${escapeHTML(article.headline || "Football news")}</h3>
          <a class="news-read" href="${escapeHTML(safeHref)}" target="_blank" rel="noopener noreferrer">
            اقرأ من المصدر <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    `;
  }).join("");
  loadMoreButton.hidden = articles.length >= filteredArticles.length;
}

leagueFilter.addEventListener("change", () => {
  selectedCountryFilter = "all";
  activeStandingsLeagueId = null;
  updateCountryFilterStatus();
  renderMatches();
});
standingsOpenButton.addEventListener("click", () => {
  const leagueId = leagueFilter.value;
  if (leagueId === "all") {
    return;
  }
  activeStandingsLeagueId = activeStandingsLeagueId === leagueId ? null : leagueId;
  renderMatches();
  if (activeStandingsLeagueId) {
    loadCompetitionStandings(leagueId);
  }
});
document.getElementById("standings-viewer-close").addEventListener("click", () => {
  activeStandingsLeagueId = null;
  renderMatches();
});

siteMenuToggle.addEventListener("click", () => {
  setSiteMenuOpen(siteMenu.hidden);
});
document.getElementById("site-menu-close").addEventListener("click", () => setSiteMenuOpen(false));
siteMenu.addEventListener("click", (event) => {
  const countryButton = event.target.closest("[data-menu-country]");
  const leagueButton = event.target.closest("[data-menu-league]");
  if (countryButton) {
    selectedCountryFilter = countryButton.dataset.menuCountry;
    leagueFilter.value = "all";
    activeStandingsLeagueId = null;
  } else if (leagueButton) {
    selectedCountryFilter = "all";
    leagueFilter.value = leagueButton.dataset.menuLeague;
    activeStandingsLeagueId = null;
  } else if (event.target.closest("[data-menu-live]")) {
    selectedCountryFilter = "all";
    leagueFilter.value = "all";
    activeStandingsLeagueId = null;
    if (selectedMatchView !== "live") {
      viewButtons[1].click();
    }
  } else if (event.target.closest("[data-menu-favorites]")) {
    if (!favoritesOnly) {
      favoritesToggle.click();
    }
  } else if (event.target.closest("[data-menu-team-favorites]")) {
    if (!favoriteTeamIds.size) {
      favoritesMessage.textContent = "أضف فريقًا إلى المتابعة من أي بطاقة مباراة أولًا.";
      setSiteMenuOpen(false);
      document.getElementById("matches").scrollIntoView({ behavior: "smooth" });
      return;
    }
    selectedCountryFilter = "all";
    leagueFilter.value = "all";
    searchInput.value = "";
    selectedMatchView = "all";
    activeStandingsLeagueId = null;
    viewButtons.forEach((button) => {
      const selected = button.dataset.matchView === "all";
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    favoritesOnly = false;
    favoritesToggle.classList.remove("selected");
    favoritesToggle.setAttribute("aria-pressed", "false");
    teamsFollowingOnly = true;
    teamsFollowingToggle.classList.add("selected");
    teamsFollowingToggle.setAttribute("aria-pressed", "true");
  } else if (event.target.closest("[data-menu-close]")) {
    setSiteMenuOpen(false);
    return;
  } else {
    return;
  }
  updateCountryFilterStatus();
  renderMatches();
  setSiteMenuOpen(false);
  document.getElementById("matches").scrollIntoView({ behavior: "smooth" });
});
document.addEventListener("click", (event) => {
  if (!siteMenu.hidden && !siteMenu.contains(event.target) && !siteMenuToggle.contains(event.target)) {
    setSiteMenuOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !siteMenu.hidden) {
    setSiteMenuOpen(false);
    siteMenuToggle.focus();
  }
});
document.getElementById("clear-country-filter").addEventListener("click", () => {
  selectedCountryFilter = "all";
  activeStandingsLeagueId = null;
  updateCountryFilterStatus();
  renderMatches();
});

function saveFavorites() {
  try {
    localStorage.setItem(favoriteStorageKey, Array.from(favoriteIds).join(","));
    favoritesMessage.textContent = "";
  } catch (error) {
    console.error("تعذّر حفظ المفضلة في هذا المتصفح.", error);
    favoritesMessage.textContent = "تعذّر حفظ المفضلة؛ ستبقى مؤقتة حتى إغلاق الصفحة.";
  }
}

function saveFavoriteTeams() {
  try {
    localStorage.setItem(favoriteTeamStorageKey, Array.from(favoriteTeamIds).join(","));
    favoritesMessage.textContent = "";
  } catch (error) {
    console.error("تعذّر حفظ الفرق التي تتابعها في هذا المتصفح.", error);
    favoritesMessage.textContent = "تعذّر حفظ الفرق؛ ستبقى المتابعة مؤقتة حتى إغلاق الصفحة.";
  }
}

function savePredictions() {
  try {
    localStorage.setItem("kora-match-predictions", JSON.stringify(predictions));
    predictionMessage = "تم حفظ توقعك على هذا الجهاز.";
  } catch (error) {
    console.error("تعذّر حفظ توقعك في هذا المتصفح.", error);
    predictionMessage = "تعذّر حفظ توقعك؛ تأكد من إعدادات التخزين في المتصفح.";
  }
}

datePicker.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button) {
    return;
  }
  const key = button.dataset.date;
  chooseDate(new Date(Number(key.slice(0, 4)), Number(key.slice(4, 6)) - 1, Number(key.slice(6, 8)), 12));
});

customDate.addEventListener("change", () => {
  if (!customDate.value) {
    return;
  }
  const [year, month, day] = customDate.value.split("-").map(Number);
  chooseDate(new Date(year, month - 1, day, 12));
});

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedMatchView = button.dataset.matchView;
    viewButtons.forEach((viewButton) => {
      const selected = viewButton === button;
      viewButton.classList.toggle("selected", selected);
      viewButton.setAttribute("aria-pressed", String(selected));
    });
    renderMatches();
  });
});

favoritesToggle.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  if (favoritesOnly) {
    teamsFollowingOnly = false;
    teamsFollowingToggle.classList.remove("selected");
    teamsFollowingToggle.setAttribute("aria-pressed", "false");
  }
  favoritesToggle.classList.toggle("selected", favoritesOnly);
  favoritesToggle.setAttribute("aria-pressed", String(favoritesOnly));
  renderMatches();
});

teamsFollowingToggle.addEventListener("click", () => {
  teamsFollowingOnly = !teamsFollowingOnly;
  if (teamsFollowingOnly) {
    favoritesOnly = false;
    favoritesToggle.classList.remove("selected");
    favoritesToggle.setAttribute("aria-pressed", "false");
  }
  teamsFollowingToggle.classList.toggle("selected", teamsFollowingOnly);
  teamsFollowingToggle.setAttribute("aria-pressed", String(teamsFollowingOnly));
  renderMatches();
});

matchesList.addEventListener("click", (event) => {
  const standingsButton = event.target.closest("[data-standings]");
  if (standingsButton) {
    const leagueId = standingsButton.dataset.standings;
    const shouldOpen = activeStandingsLeagueId !== leagueId;
    if (shouldOpen) {
      leagueFilter.value = leagueId;
      selectedCountryFilter = "all";
      updateCountryFilterStatus();
    }
    activeStandingsLeagueId = shouldOpen ? leagueId : null;
    renderMatches();
    if (activeStandingsLeagueId) {
      loadCompetitionStandings(leagueId);
    }
    return;
  }
  const detailTab = event.target.closest("[data-match-detail-tab]");
  if (detailTab) {
    activeMatchDetailTab = detailTab.dataset.matchDetailTab;
    renderMatches();
    return;
  }
  const detailsButton = event.target.closest("[data-match-details]");
  if (detailsButton) {
    const eventId = detailsButton.dataset.matchDetails;
    activeMatchDetailId = activeMatchDetailId === eventId ? null : eventId;
    activeMatchDetailTab = "lineups";
    renderMatches();
    if (activeMatchDetailId) {
      loadMatchDetails(eventId);
    }
    return;
  }
  const predictButton = event.target.closest("[data-predict]");
  if (predictButton) {
    const eventId = predictButton.dataset.predict;
    activePredictionMatchId = activePredictionMatchId === eventId ? null : eventId;
    renderMatches();
    return;
  }
  if (event.target.closest("[data-close-predict]")) {
    activePredictionMatchId = null;
    renderMatches();
    return;
  }
  const teamFollowButton = event.target.closest("[data-team-follow]");
  if (teamFollowButton) {
    const teamId = teamFollowButton.dataset.teamFollow;
    if (favoriteTeamIds.has(teamId)) {
      favoriteTeamIds.delete(teamId);
    } else {
      favoriteTeamIds.add(teamId);
    }
    saveFavoriteTeams();
    renderMatches();
    return;
  }
  const button = event.target.closest("[data-favorite]");
  if (!button) {
    return;
  }
  const eventId = button.dataset.favorite;
  if (favoriteIds.has(eventId)) {
    favoriteIds.delete(eventId);
  } else {
    favoriteIds.add(eventId);
  }
  saveFavorites();
  renderMatches();
});

matchesList.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-prediction-form]");
  if (!form) {
    return;
  }
  event.preventDefault();
  const eventId = form.dataset.predictionForm;
  const match = events.find((item) => String(item.id) === eventId);
  if (
    !match ||
    eventStatus(match).label !== "قادمة" ||
    new Date(match.date).getTime() <= Date.now()
  ) {
    predictionMessage = "انتهى وقت التوقع لهذه المباراة.";
    activePredictionMatchId = null;
    renderMatches();
    return;
  }
  const homeScore = Number(form.elements.namedItem("home-score").value);
  const awayScore = Number(form.elements.namedItem("away-score").value);
  if (
    !Number.isInteger(homeScore) ||
    !Number.isInteger(awayScore) ||
    homeScore < 0 ||
    awayScore < 0 ||
    homeScore > 20 ||
    awayScore > 20
  ) {
    predictionMessage = "أدخل عددًا صحيحًا من 0 إلى 20 لكل فريق.";
    renderMatches();
    return;
  }
  predictions[eventId] = { home: homeScore, away: awayScore };
  activePredictionMatchId = null;
  savePredictions();
  renderMatches();
});

searchInput.addEventListener("input", renderMatches);
document.querySelectorAll("[data-news-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedNewsFilter = button.dataset.newsFilter;
    visibleNewsCount = newsPageSize;
    document.querySelectorAll("[data-news-filter]").forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("selected", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderNews();
  });
});
document.getElementById("news-load-more").addEventListener("click", () => {
  visibleNewsCount += newsPageSize;
  renderNews();
});
document.getElementById("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("matches").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("theme-toggle").addEventListener("click", (event) => {
  const isLight = document.body.classList.toggle("light");
  const button = event.currentTarget;
  button.setAttribute("aria-label", isLight ? "تفعيل الوضع الداكن" : "تفعيل الوضع الفاتح");
  button.firstElementChild.textContent = isLight ? "☾" : "☼";
  document.querySelector('meta[name="theme-color"]').content = isLight ? "#f3f6fa" : "#0d1526";
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-link.active").classList.remove("active");
    link.classList.add("active");
  });
});

document.getElementById("today-date").textContent = formatDate(new Date(), {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

renderLeagueOptions();
renderSiteMenu();
renderDatePicker();
loadMatches();
loadNews();
window.setInterval(loadMatches, refreshInterval);
window.setInterval(loadGoalFeed, 30 * 1000);
window.setInterval(loadNews, 5 * 60 * 1000);
