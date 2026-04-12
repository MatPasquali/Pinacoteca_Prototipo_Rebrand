const items = [
  {
    id: 1,
    type: "obra",
    title: "Operários da Cidade",
    artist: "Tarsila do Amaral",
    period: "moderno",
    theme: ["cidade", "trabalho", "identidade"],
    building: "pina-luz",
    accessibility: ["audio", "keyboard"],
    trail: "Da cidade ao trabalho",
    summary: "Obra conectada ao imaginário urbano, ao trabalho e à transformação social no Brasil moderno.",
    curator: "Relaciona modernização, corpos coletivos e construção simbólica da cidade brasileira.",
    color: "linear-gradient(135deg, #305f6d, #913a4e)",
    year: "1933",
    keywords: ["modernismo", "mulheres", "brasil", "pesquisa", "visita", "cidade", "trabalho", "urbanismo"]
  },
  {
    id: 2,
    type: "obra",
    title: "Interior com Figura",
    artist: "Anita Malfatti",
    period: "moderno",
    theme: ["identidade", "cidade"],
    building: "pina-estacao",
    accessibility: ["audio", "libras", "keyboard"],
    trail: "Corpo, identidade e representação",
    summary: "Estudo expressivo que aproxima intimidade, forma e representação em linguagem moderna.",
    curator: "A composição ajuda a discutir subjetividade, olhar moderno e tensões entre interioridade e cena urbana.",
    color: "linear-gradient(135deg, #6a5544, #6c233b)",
    year: "1924",
    keywords: ["mulheres", "artistas brasileiras", "modernismo", "identidade", "representacao", "pesquisa"]
  },
  {
    id: 3,
    type: "obra",
    title: "Paisagem em Travessia",
    artist: "Alfredo Volpi",
    period: "contemporaneo",
    theme: ["paisagem", "cidade"],
    building: "pina-contemporanea",
    accessibility: ["keyboard"],
    trail: "Mapas e percursos urbanos",
    summary: "Composição que aproxima ritmo visual, arquitetura e experiência espacial.",
    curator: "A obra convida a explorar relações entre abstração, memória visual e leitura do espaço.",
    color: "linear-gradient(135deg, #294b4d, #bc7a3d)",
    year: "1959",
    keywords: ["paisagem", "arquitetura", "cidade", "abstracao", "percurso", "visita"]
  },
  {
    id: 4,
    type: "trilha",
    title: "Arte brasileira para ensino médio",
    artist: "Equipe educativa",
    period: "todos",
    theme: ["identidade", "trabalho"],
    building: "pina-luz",
    accessibility: ["audio", "libras", "keyboard"],
    trail: "Trilha educativa",
    summary: "Percurso com obras, perguntas norteadoras e materiais de apoio para mediação escolar.",
    curator: "Integra pesquisa, visita e atividades de pós-visita em um fluxo pedagógico.",
    color: "linear-gradient(135deg, #2f5853, #1f3e62)",
    year: "Atual",
    keywords: ["educativo", "ensino medio", "escola", "educador", "professor", "mediação", "trilha"]
  },
  {
    id: 5,
    type: "educativo",
    title: "Camadas de contexto curatorial",
    artist: "Núcleo de pesquisa",
    period: "academico",
    theme: ["identidade", "paisagem"],
    building: "pina-contemporanea",
    accessibility: ["keyboard"],
    trail: "Leituras ampliadas",
    summary: "Coleção de textos, glossário e relações entre obras, artistas e períodos.",
    curator: "Material pensado para aprofundar a leitura do acervo além do dado técnico.",
    color: "linear-gradient(135deg, #375269, #743149)",
    year: "Atual",
    keywords: ["pesquisa", "contexto", "glossario", "curadoria", "aprofundamento", "academico"]
  },
  {
    id: 6,
    type: "obra",
    title: "Arquivo da Memória Viva",
    artist: "Rosana Paulino",
    period: "contemporaneo",
    theme: ["identidade", "trabalho"],
    building: "pina-contemporanea",
    accessibility: ["audio", "libras", "keyboard"],
    trail: "Corpo, identidade e representação",
    summary: "Trabalho que articula memória, arquivo, identidade e crítica social.",
    curator: "Expande a discussão sobre representação, raça, gênero e construção de memória cultural.",
    color: "linear-gradient(135deg, #3c2f37, #7d2230)",
    year: "2018",
    keywords: ["mulheres", "artistas brasileiras", "memoria", "identidade", "arquivo", "contemporaneo"]
  },
  {
    id: 7,
    type: "obra",
    title: "Janelas da Estação",
    artist: "Djanira",
    period: "moderno",
    theme: ["cidade", "paisagem"],
    building: "pina-estacao",
    accessibility: ["audio", "keyboard"],
    trail: "Mapas e percursos urbanos",
    summary: "Leitura poética do cotidiano urbano, com atenção ao deslocamento e à experiência coletiva.",
    curator: "Ajuda a conectar cidade, circulação, paisagem e formas de observação no espaço público.",
    color: "linear-gradient(135deg, #455f76, #8f5b34)",
    year: "1945",
    keywords: ["mulheres", "cidade", "paisagem", "brasil", "visita", "estacao", "urbanidade"]
  },
  {
    id: 8,
    type: "educativo",
    title: "Guia de visita acessível",
    artist: "Equipe de mediação",
    period: "todos",
    theme: ["cidade", "identidade"],
    building: "pina-luz",
    accessibility: ["audio", "libras", "keyboard"],
    trail: "Visita conectada",
    summary: "Conteúdo prático com horários, orientações de acesso, recursos assistivos e sugestões de percurso.",
    curator: "Articula planejamento de visita com autonomia, mediação e preparação prévia para diferentes perfis de público.",
    color: "linear-gradient(135deg, #254f5d, #6f2940)",
    year: "Atual",
    keywords: ["visita", "horarios", "ingressos", "como chegar", "acessibilidade", "mobilidade", "libras", "audiodescricao", "planejar", "exposicoes", "cartaz", "programacao"]
  }
];

const STORAGE_KEYS = {
  contrast: "pinacoteca-contrast",
  fontScale: "pinacoteca-font-scale"
};

const STOP_WORDS = new Set([
  "a",
  "ao",
  "aos",
  "as",
  "com",
  "como",
  "da",
  "das",
  "de",
  "do",
  "dos",
  "e",
  "em",
  "entre",
  "eu",
  "meu",
  "minha",
  "na",
  "nas",
  "no",
  "nos",
  "o",
  "os",
  "ou",
  "para",
  "por",
  "preciso",
  "quero",
  "sem",
  "ser",
  "sobre",
  "ter",
  "uma",
  "umas",
  "um",
  "uns",
  "ver",
  "mostrar"
]);

const resultsEl = document.getElementById("results");
const resultCountEl = document.getElementById("resultCount");
const resultLabelEl = document.getElementById("resultLabel");
const activeFiltersEl = document.getElementById("activeFilters");
const emptyStateEl = document.getElementById("emptyState");
const emptyStateTitle = document.getElementById("emptyStateTitle");
const emptyStateText = document.getElementById("emptyStateText");
const globalSearch = document.getElementById("globalSearch");
const runSearch = document.getElementById("runSearch");
const searchPanelInput = document.getElementById("searchPanelInput");
const runSearchPanel = document.getElementById("runSearchPanel");
const clearSearchQuery = document.getElementById("clearSearchQuery");
const jumpToSearch = document.getElementById("jumpToSearch");
const siteSearchPanel = document.getElementById("siteSearchPanel");
const searchStatusBadge = document.getElementById("searchStatusBadge");
const searchStatusTitle = document.getElementById("searchStatusTitle");
const searchStatusText = document.getElementById("searchStatusText");
const typeFilter = document.getElementById("typeFilter");
const periodFilter = document.getElementById("periodFilter");
const themeFilter = document.getElementById("themeFilter");
const buildingFilter = document.getElementById("buildingFilter");
const accAudio = document.getElementById("accAudio");
const accLibras = document.getElementById("accLibras");
const accKeyboard = document.getElementById("accKeyboard");
const detailPanel = document.getElementById("detailPanel");
const detailTitle = document.getElementById("detailTitle");
const detailSubtitle = document.getElementById("detailSubtitle");
const detailBody = document.getElementById("detailBody");
const assistantPanel = document.getElementById("assistantPanel");
const assistantMessages = document.getElementById("assistantMessages");
const assistantInput = document.getElementById("assistantInput");
const assistantFab = document.getElementById("assistantFab");
const assistantSimpleToggle = document.getElementById("assistantSimpleToggle");
const assistantSpeechToggle = document.getElementById("assistantSpeechToggle");
const assistantShortcutHelp = document.getElementById("assistantShortcutHelp");
const navLinks = Array.from(document.querySelectorAll(".nav a"));
const viewToggles = Array.from(document.querySelectorAll(".view-toggle"));
const scopeTabs = Array.from(document.querySelectorAll(".scope-tab"));
const searchInputs = [globalSearch, searchPanelInput].filter(Boolean);

let activeView = "grid";
let selectedItemId = null;
let currentResults = [];
let lastFocusedBeforeAssistant = null;
let fontScale = 1;
let searchPanelHighlightTimeout = null;

const assistantState = {
  simpleMode: false,
  speechMode: false,
  lastBotMessage: ""
};

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function tokenize(text) {
  return normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((token) => token && token.length > 1 && !STOP_WORDS.has(token));
}

function labelType(type) {
  return ({ obra: "Obra", trilha: "Trilha", educativo: "Educativo" })[type] || type;
}

function labelBuilding(building) {
  return ({
    "pina-luz": "Pina Luz",
    "pina-contemporanea": "Pina Contemporânea",
    "pina-estacao": "Pina Estação"
  })[building] || building;
}

function labelPeriod(period) {
  return ({
    moderno: "Modernismo",
    contemporaneo: "Contemporâneo",
    academico: "Acadêmico",
    todos: "Todos"
  })[period] || period;
}

function labelTheme(theme) {
  return ({
    cidade: "Cidade",
    trabalho: "Trabalho",
    identidade: "Identidade",
    paisagem: "Paisagem"
  })[theme] || theme;
}

function describeAccessibility(item) {
  return item.accessibility.map((entry) => ({
    audio: "Audiodescrição",
    libras: "Libras",
    keyboard: "Teclado"
  })[entry]);
}

function buildSearchCorpus(item) {
  return normalize([
    item.title,
    item.artist,
    item.period,
    item.theme.join(" "),
    item.summary,
    item.curator,
    item.trail,
    item.type,
    item.building,
    item.keywords.join(" "),
    "visita visitacao educativo acessibilidade trilha obra obras contexto historico historica modernismo modernista modernistas cidade trabalho identidade exposicao exposicoes cartaz planejar programacao mediacao pesquisa pesquisar arte brasileira brasileiro brasileiras"
  ].join(" "));
}

function getMatchedTokens(item, query) {
  const tokens = tokenize(query);
  if (!tokens.length) return [];

  const corpus = buildSearchCorpus(item);
  return tokens.filter((token) => corpus.includes(token));
}

function matchesQuery(item, query) {
  const normalizedQuery = normalize(query).trim();
  const tokens = tokenize(query);
  if (!tokens.length) return true;

  const corpus = buildSearchCorpus(item);
  if (corpus.includes(normalizedQuery)) return true;

  const matched = getMatchedTokens(item, query).length;
  return matched >= Math.max(1, Math.ceil(tokens.length * 0.6));
}

function getMatchScore(item, query) {
  const tokens = tokenize(query);
  if (!tokens.length) return 0;

  const corpus = buildSearchCorpus(item);
  const priorityCorpus = normalize([item.title, item.artist, item.trail, item.keywords.join(" ")].join(" "));

  return tokens.reduce((score, token) => {
    const base = corpus.includes(token) ? 1 : 0;
    const priority = priorityCorpus.includes(token) ? 3 : 0;
    return score + base + priority;
  }, 0);
}

function setSearchValue(value, source = null) {
  searchInputs.forEach((input) => {
    if (input !== source) input.value = value;
  });
}

function getScopeLabel() {
  return typeFilter.value === "todos" ? "todo o site" : labelType(typeFilter.value).toLowerCase();
}

function updateScopeTabs() {
  scopeTabs.forEach((button) => {
    const isActive = button.dataset.searchScope === typeFilter.value;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function updateSearchStatus(data) {
  const query = globalSearch.value.trim();
  const hasFilters = getActiveFilterLabels().length > 0;
  const scopeLabel = getScopeLabel();

  if (!query && !hasFilters) {
    searchStatusBadge.className = "search-status-badge neutral";
    searchStatusBadge.textContent = "Busca pronta";
    searchStatusTitle.textContent = "Use a pesquisa para localizar conteúdos do site";
    searchStatusText.textContent = "Você pode pesquisar por tema, artista, trilha, visita, acessibilidade ou conteúdo educativo.";
    return;
  }

  if (data.length > 0) {
    searchStatusBadge.className = "search-status-badge success";
    searchStatusBadge.textContent = "Resultados encontrados";
    searchStatusTitle.textContent = query
      ? `Encontramos ${data.length} resultado${data.length === 1 ? "" : "s"} para "${query}"`
      : `Encontramos ${data.length} resultado${data.length === 1 ? "" : "s"} com os filtros aplicados`;
    searchStatusText.textContent = query
      ? `A pesquisa foi feita em ${scopeLabel}. Você pode refinar por período, tema, edifício ou acessibilidade.`
      : `A listagem foi refinada pelos filtros atuais em ${scopeLabel}.`;
    return;
  }

  searchStatusBadge.className = "search-status-badge empty";
  searchStatusBadge.textContent = "Sem resultados";
  searchStatusTitle.textContent = query
    ? `Não há resultados para "${query}"`
    : "Não há resultados com os filtros atuais";
  searchStatusText.textContent = "Tente simplificar a busca, mudar o tipo de conteúdo ou limpar parte dos filtros para ampliar a pesquisa.";
}

function getActiveFilterLabels() {
  const labels = [];
  const query = globalSearch.value.trim();

  if (query) labels.push(`Busca: "${query}"`);
  if (typeFilter.value !== "todos") labels.push(`Tipo: ${labelType(typeFilter.value)}`);
  if (periodFilter.value !== "todos") labels.push(`Período: ${labelPeriod(periodFilter.value)}`);
  if (themeFilter.value !== "todos") labels.push(`Tema: ${labelTheme(themeFilter.value)}`);
  if (buildingFilter.value !== "todos") labels.push(`Edifício: ${labelBuilding(buildingFilter.value)}`);
  if (accAudio.checked) labels.push("Audiodescrição");
  if (accLibras.checked) labels.push("Libras");
  if (accKeyboard.checked) labels.push("Teclado");

  return labels;
}

function renderActiveFilters(labels) {
  activeFiltersEl.innerHTML = "";

  if (!labels.length) {
    const hint = document.createElement("span");
    hint.className = "filter-hint";
    hint.textContent = "Nenhum filtro ativo. Experimente uma busca livre ou use um dos atalhos de descoberta.";
    activeFiltersEl.appendChild(hint);
    return;
  }

  labels.forEach((label) => {
    const pill = document.createElement("span");
    pill.className = "filter-pill";
    pill.textContent = label;
    activeFiltersEl.appendChild(pill);
  });
}

function showEmptyState() {
  const query = globalSearch.value.trim();
  emptyStateEl.hidden = false;
  emptyStateTitle.textContent = query
    ? `Não há resultados para "${query}"`
    : "Não há resultados com essa combinação";
  emptyStateText.textContent = query
    ? "Se esse conteúdo existir futuramente, ele aparecerá aqui. Por enquanto, tente simplificar a busca, trocar o tipo de conteúdo ou usar uma sugestão abaixo."
    : "Use um atalho de descoberta ou limpe os filtros para ampliar a exploração.";
}

function hideEmptyState() {
  emptyStateEl.hidden = true;
}

function scrollToAcervo() {
  const acervo = document.getElementById("acervo");
  window.scrollTo({ top: acervo.offsetTop - 60, behavior: "smooth" });
}

function highlightSearchPanel() {
  if (!siteSearchPanel) return;

  siteSearchPanel.classList.remove("active-target");
  void siteSearchPanel.offsetWidth;
  siteSearchPanel.classList.add("active-target");

  if (searchPanelHighlightTimeout) window.clearTimeout(searchPanelHighlightTimeout);
  searchPanelHighlightTimeout = window.setTimeout(() => {
    siteSearchPanel.classList.remove("active-target");
  }, 1800);
}

function goToSearchSection({ focusInput = false } = {}) {
  scrollToAcervo();
  highlightSearchPanel();

  if (focusInput && searchPanelInput) {
    window.setTimeout(() => {
      searchPanelInput.focus();
      searchPanelInput.select();
    }, 420);
  }
}

function runSearchFlow(source = null, options = {}) {
  const value = source ? source.value : globalSearch.value;
  setSearchValue(value, source);
  filterItems();
  goToSearchSection(options);
}

function setActiveView(view) {
  activeView = view;
  viewToggles.forEach((button) => {
    const isActive = button.dataset.view === view;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderGridResults(data) {
  resultsEl.innerHTML = data.map((item) => {
    const accessibility = describeAccessibility(item)
      .map((label) => `<span class="pill">${label}</span>`)
      .join("");

    return `
      <article class="art-card reveal" style="--cover:${item.color};">
        <div class="meta">
          <span class="pill">${labelType(item.type)}</span>
          <span class="pill">${labelBuilding(item.building)}</span>
          <span class="pill">${item.year}</span>
        </div>

        <div class="art-card__body">
          <h3>${item.title}</h3>
          <p class="art-artist">${item.artist}</p>
          <p class="art-summary">${item.summary}</p>
        </div>

        <div class="art-card__footer">
          <div class="accessibility-row">${accessibility}</div>
          <div class="art-actions">
            <button class="btn ghost" type="button" data-open-detail="${item.id}">Ver detalhes</button>
            <button class="btn ghost" type="button" data-recommend-related="${item.id}">Relacionadas</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderFocusResults(data) {
  resultsEl.innerHTML = `
    <article class="card focus-flow">
      <span class="badge">Percurso curatorial sugerido</span>
      <h3>Da busca ao contexto</h3>
      <p>Este modo organiza os resultados como uma jornada: descoberta inicial, leitura contextual e aproximação com a visita.</p>
      ${data.map((item, index) => `
        <div class="flow-item">
          <div class="flow-index">${index + 1}</div>
          <div>
            <strong>${item.title}</strong>
            <p class="muted">${item.summary}</p>
            <div class="tag-row">
              <span class="filter-pill">${labelType(item.type)}</span>
              <span class="filter-pill">${item.trail}</span>
            </div>
            <div class="art-actions">
              <button class="mini-link" type="button" data-open-detail="${item.id}">Ver detalhes</button>
            </div>
          </div>
        </div>
      `).join("")}
    </article>
  `;
}

function renderResults(data) {
  const activeFilters = getActiveFilterLabels();
  const query = globalSearch.value.trim();
  const hasFilters = activeFilters.length > 0;

  resultCountEl.textContent = `${data.length} resultado${data.length === 1 ? "" : "s"}`;
  resultLabelEl.textContent = query
    ? data.length
      ? `Mostrando conteúdos relacionados a "${query}".`
      : `Não há resultados para "${query}" no momento.`
    : hasFilters
      ? data.length
        ? "Mostrando conteúdos filtrados pelos critérios selecionados."
        : "Não há resultados para a combinação atual de filtros."
      : "Explore conteúdos relacionados a visita, pesquisa, trilhas e acessibilidade.";

  if (!data.length) {
    resultsEl.innerHTML = "";
    showEmptyState();
    return;
  }

  hideEmptyState();

  if (activeView === "focus") {
    renderFocusResults(data);
    return;
  }

  renderGridResults(data);
}

function filterItems() {
  const query = globalSearch.value.trim();

  const filtered = items
    .filter((item) => {
      const typeMatch = typeFilter.value === "todos" || item.type === typeFilter.value;
      const periodMatch = periodFilter.value === "todos" || item.period === periodFilter.value || item.period === "todos";
      const themeMatch = themeFilter.value === "todos" || item.theme.includes(themeFilter.value);
      const buildingMatch = buildingFilter.value === "todos" || item.building === buildingFilter.value;
      const audioMatch = !accAudio.checked || item.accessibility.includes("audio");
      const librasMatch = !accLibras.checked || item.accessibility.includes("libras");
      const keyboardMatch = !accKeyboard.checked || item.accessibility.includes("keyboard");
      const queryMatch = matchesQuery(item, query);

      return typeMatch && periodMatch && themeMatch && buildingMatch && audioMatch && librasMatch && keyboardMatch && queryMatch;
    })
    .sort((a, b) => getMatchScore(b, query) - getMatchScore(a, query));

  currentResults = filtered;
  updateScopeTabs();
  renderActiveFilters(getActiveFilterLabels());
  updateSearchStatus(filtered);
  renderResults(filtered);
}

function openDetail(id) {
  const item = items.find((entry) => entry.id === id);
  if (!item) return;

  selectedItemId = id;
  detailTitle.textContent = item.title;
  detailSubtitle.textContent = `${item.artist} • ${item.year} • ${labelBuilding(item.building)}`;

  const related = items
    .filter((entry) => entry.id !== item.id && entry.theme.some((tag) => item.theme.includes(tag)))
    .slice(0, 3);

  detailBody.innerHTML = `
    <div class="detail-cover" style="background:${item.color};"></div>

    <div class="detail-meta">
      <span class="filter-pill">${labelType(item.type)}</span>
      <span class="filter-pill">${item.trail}</span>
      <span class="filter-pill">${item.theme.map(labelTheme).join(" • ")}</span>
    </div>

    <div class="card" style="box-shadow:none; background:transparent; padding:0; border:0;">
      <h3>Contextualização histórica e curatorial</h3>
      <p>${item.curator}</p>
      <p><strong>Resumo:</strong> ${item.summary}</p>
    </div>

    <div class="split">
      <div class="card" style="padding:18px; box-shadow:none;">
        <strong>Camadas de acessibilidade</strong>
        <p class="muted">${describeAccessibility(item).join(", ") || "Recursos básicos previstos."}</p>
      </div>

      <div class="card" style="padding:18px; box-shadow:none;">
        <strong>Visita conectada</strong>
        <p class="muted">Localização: ${labelBuilding(item.building)}. Este conteúdo pode ser inserido em um percurso com tempo sugerido e informações práticas de visita.</p>
      </div>
    </div>

    <div class="card" style="padding:18px; box-shadow:none;">
      <strong>Relacionadas</strong>
      <div class="timeline">
        ${
          related.length
            ? related.map((rel) => `
                <div class="timeline-item">
                  <strong>${labelType(rel.type)}</strong>
                  <div>
                    <strong>${rel.title}</strong>
                    <p class="muted">${rel.summary}</p>
                    <button class="mini-link" type="button" data-open-detail="${rel.id}">Abrir</button>
                  </div>
                </div>
              `).join("")
            : '<p class="muted">Sem conteúdos relacionados no momento.</p>'
        }
      </div>
    </div>
  `;

  detailPanel.classList.add("open");
}

function closeDetail() {
  detailPanel.classList.remove("open");
}

function recommendRelated(id) {
  const item = items.find((entry) => entry.id === id);
  if (!item) return;

  setActiveView("grid");
  resetFilterControls();
  setSearchValue(item.theme[0]);
  themeFilter.value = item.theme[0];
  filterItems();
  scrollToAcervo();
}

function setAssistantExpanded(isOpen) {
  assistantFab.setAttribute("aria-expanded", String(isOpen));
}

function speakText(text) {
  if (!("speechSynthesis" in window) || !assistantState.speechMode || !text) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "pt-BR";
  utterance.rate = 1;
  window.speechSynthesis.speak(utterance);
}

function appendAssistantMessage(text, sender = "bot", actions = []) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;

  String(text)
    .split(/\n+/)
    .filter(Boolean)
    .forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      message.appendChild(p);
    });

  if (!message.childElementCount) {
    const p = document.createElement("p");
    p.textContent = String(text);
    message.appendChild(p);
  }

  if (actions.length) {
    const actionWrap = document.createElement("div");
    actionWrap.className = "message-actions";

    actions.forEach((action) => {
      const button = document.createElement("button");
      button.className = "message-action";
      button.type = "button";
      button.textContent = action.label;

      if (action.query) button.dataset.assistantQuery = action.query;
      if (action.action) button.dataset.assistantAction = action.action;

      actionWrap.appendChild(button);
    });

    message.appendChild(actionWrap);
  }

  assistantMessages.appendChild(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;

  if (sender === "bot") {
    assistantState.lastBotMessage = text;
    speakText(text);
  }
}

function syncAssistantToggles() {
  assistantSimpleToggle.setAttribute("aria-pressed", String(assistantState.simpleMode));
  assistantSpeechToggle.setAttribute("aria-pressed", String(assistantState.speechMode));
}

function openAssistant(seed = "") {
  lastFocusedBeforeAssistant = document.activeElement;
  assistantPanel.classList.add("open");
  setAssistantExpanded(true);

  if (seed) assistantInput.value = seed;

  window.setTimeout(() => assistantInput.focus(), 60);
}

function closeAssistant() {
  assistantPanel.classList.remove("open");
  setAssistantExpanded(false);

  if ("speechSynthesis" in window) window.speechSynthesis.cancel();

  if (lastFocusedBeforeAssistant && typeof lastFocusedBeforeAssistant.focus === "function") {
    lastFocusedBeforeAssistant.focus();
  }
}

function resetFilterControls() {
  typeFilter.value = "todos";
  periodFilter.value = "todos";
  themeFilter.value = "todos";
  buildingFilter.value = "todos";
  accAudio.checked = false;
  accLibras.checked = false;
  accKeyboard.checked = false;
}

function resetFilters({ runRender = true } = {}) {
  resetFilterControls();
  setSearchValue("");
  if (runRender) filterItems();
}

function applyFilterOptions(options = {}) {
  if (options.type) typeFilter.value = options.type;
  if (options.period) periodFilter.value = options.period;
  if (options.theme) themeFilter.value = options.theme;
  if (options.building) buildingFilter.value = options.building;
  if (typeof options.audio === "boolean") accAudio.checked = options.audio;
  if (typeof options.libras === "boolean") accLibras.checked = options.libras;
  if (typeof options.keyboard === "boolean") accKeyboard.checked = options.keyboard;
}

function applyDiscoveryShortcut(query, options = {}, shouldScroll = true) {
  resetFilterControls();
  setSearchValue(query);
  applyFilterOptions(options);
  filterItems();
  if (shouldScroll) scrollToAcervo();
}

function runAssistantSearch(query, options = {}) {
  applyDiscoveryShortcut(query, options, true);
  return currentResults.length;
}

function containsAny(text, terms) {
  return terms.some((term) => text.includes(normalize(term)));
}

function assistantReply(text) {
  const normalizedText = normalize(text);
  const simple = assistantState.simpleMode;

  if (containsAny(normalizedText, ["simples", "facil", "objetiva", "objetivo", "resuma"])) {
    assistantState.simpleMode = true;
    syncAssistantToggles();
    return {
      text: "Ativei a linguagem simples.\nAgora vou responder com frases mais curtas, foco no essencial e orientação mais direta.",
      actions: [
        { label: "Audiodescrição", action: "audio" },
        { label: "Libras", action: "libras" }
      ]
    };
  }

  if (containsAny(normalizedText, ["atalho", "tecla", "teclado", "tab", "foco", "leitor de tela"])) {
    const count = runAssistantSearch("acessibilidade teclado autonomia", { keyboard: true });
    return {
      text: simple
        ? `Ativei a navegação por teclado. Encontrei ${count} resultado${count === 1 ? "" : "s"} com esse foco.`
        : `Ativei uma busca com foco em navegação por teclado e autonomia de uso. Encontrei ${count} resultado${count === 1 ? "" : "s"} relacionados a esse tipo de acesso. No assistente, você também pode usar Alt + A para abrir o painel e Esc para fechá-lo sem perder o contexto.`,
      actions: [
        { label: "Combinar com audiodescrição", action: "audioKeyboard" },
        { label: "Abrir trilha acessível", action: "accessibleVisit" }
      ]
    };
  }

  if (containsAny(normalizedText, ["audiodescricao", "audio", "ouvir", "baixa visao", "cego", "cega"])) {
    const count = runAssistantSearch("conteúdos com audiodescrição", { audio: true });
    return {
      text: simple
        ? `Filtrei conteúdos com audiodescrição. Encontrei ${count} resultado${count === 1 ? "" : "s"}.`
        : `Apliquei o filtro de audiodescrição para destacar conteúdos com apoio de escuta e descrição de obras. Encontrei ${count} resultado${count === 1 ? "" : "s"}. Essa camada ajuda principalmente na exploração de obras e trilhas com mais autonomia.`,
      actions: [
        { label: "Adicionar Libras", action: "audioLibras" },
        { label: "Planejar visita acessível", action: "accessibleVisit" }
      ]
    };
  }

  if (containsAny(normalizedText, ["libras", "surdo", "surda", "sinalizada", "sinalizado"])) {
    const count = runAssistantSearch("conteúdos em libras", { libras: true });
    return {
      text: simple
        ? `Filtrei conteúdos em Libras. Encontrei ${count} resultado${count === 1 ? "" : "s"}.`
        : `Apliquei o filtro para conteúdos com camada em Libras. Encontrei ${count} resultado${count === 1 ? "" : "s"} e posso combinar essa busca com trilhas educativas ou visita acessível.`,
      actions: [
        { label: "Adicionar audiodescrição", action: "audioLibras" },
        { label: "Ver trilha educativa", query: "trilha pedagógica ensino médio" }
      ]
    };
  }

  if (containsAny(normalizedText, ["mulher", "mulheres", "artistas brasileiras", "artistas mulheres"])) {
    const count = runAssistantSearch("artistas mulheres brasileiras");
    return {
      text: simple
        ? `Encontrei ${count} resultado${count === 1 ? "" : "s"} ligados a artistas mulheres brasileiras.`
        : `Direcionei a busca para artistas mulheres brasileiras e encontrei ${count} resultado${count === 1 ? "" : "s"} com potencial de aprofundamento em obras, contexto e trilhas relacionadas.`,
      actions: [
        { label: "Ver contexto curatorial", query: "artistas mulheres brasileiras com contexto curatorial" },
        { label: "Tornar acessível", action: "audioLibras" }
      ]
    };
  }

  if ((normalizedText.includes("visita") && normalizedText.includes("acess")) || containsAny(normalizedText, ["cadeira", "mobilidade", "autonomia", "planejar visita"])) {
    const count = runAssistantSearch("planejar visita acessibilidade", { keyboard: true });
    return {
      text: simple
        ? `Organizei uma busca para visita acessível. Encontrei ${count} resultado${count === 1 ? "" : "s"} com apoio para navegação e planejamento.`
        : `Organizei a busca para apoiar uma visita acessível, conectando informações práticas, trilhas e recursos assistivos. Encontrei ${count} resultado${count === 1 ? "" : "s"} que podem servir como ponto de partida para o percurso.`,
      actions: [
        { label: "Adicionar audiodescrição", action: "audioKeyboard" },
        { label: "Conteúdos em Libras", action: "libras" }
      ]
    };
  }

  if (containsAny(normalizedText, ["trilha", "escolar", "educador", "ensino", "professor"])) {
    const count = runAssistantSearch("trilha pedagógica ensino médio", { type: "trilha" });
    return {
      text: simple
        ? `Encontrei ${count} trilha${count === 1 ? "" : "s"} com foco educativo.`
        : `Direcionei a busca para trilhas educativas e mediação escolar. Encontrei ${count} resultado${count === 1 ? "" : "s"} com potencial de uso pedagógico, inclusive com recursos acessíveis integrados.`,
      actions: [
        { label: "Tornar acessível", action: "audioLibras" },
        { label: "Explicar em linguagem simples", action: "simpleToggle" }
      ]
    };
  }

  if (containsAny(normalizedText, ["visita", "ingresso", "horario", "como chegar"])) {
    const count = runAssistantSearch("planejar visita ingressos horários", { type: "educativo" });
    return {
      text: simple
        ? `Separei ${count} conteúdo${count === 1 ? "" : "s"} para ajudar na visita.`
        : `Direcionei a busca para o planejamento da visita, integrando conteúdo prático, percurso e camadas de mediação cultural. Encontrei ${count} resultado${count === 1 ? "" : "s"} que ajudam a preparar o deslocamento e a experiência no museu.`,
      actions: [
        { label: "Visita acessível", action: "accessibleVisit" },
        { label: "Abrir busca no acervo", query: "quero planejar minha visita e ver as exposições em cartaz" }
      ]
    };
  }

  const count = runAssistantSearch(text);

  if (count > 0) {
    return {
      text: simple
        ? `Usei sua pergunta como busca e encontrei ${count} resultado${count === 1 ? "" : "s"}.`
        : `Usei sua pergunta como ponto de entrada para a busca em linguagem natural do protótipo. Encontrei ${count} resultado${count === 1 ? "" : "s"} e posso refinar a navegação por acessibilidade, mediação educativa ou planejamento de visita.`,
      actions: [
        { label: "Refinar por acessibilidade", action: "accessibleVisit" },
        { label: "Linguagem simples", action: "simpleToggle" }
      ]
    };
  }

  return {
    text: simple
      ? "Não encontrei um resultado forte com essa formulação. Posso tentar de outro jeito, como audiodescrição, Libras, visita acessível ou trilha educativa."
      : "Não encontrei um resultado forte com essa formulação. Posso reformular a busca por recursos acessíveis, percurso educativo, visita integrada ou contexto curatorial.",
    actions: [
      { label: "Audiodescrição", action: "audio" },
      { label: "Libras", action: "libras" },
      { label: "Trilha educativa", query: "trilha pedagógica ensino médio" }
    ]
  };
}

function handleAssistantAction(action, query) {
  if (query) {
    assistantInput.value = query;
    appendAssistantMessage(`Atalho selecionado: ${query}`, "user");
    const reply = assistantReply(query);
    syncAssistantToggles();
    appendAssistantMessage(reply.text, "bot", reply.actions || []);
    return;
  }

  if (action === "simpleToggle") {
    assistantState.simpleMode = !assistantState.simpleMode;
    syncAssistantToggles();
    appendAssistantMessage(
      assistantState.simpleMode ? "Linguagem simples ativada." : "Linguagem simples desativada.",
      "bot"
    );
    return;
  }

  if (action === "shortcuts") {
    appendAssistantMessage(
      "Atalhos disponíveis:\nAlt + A abre o assistente.\nEsc fecha o painel aberto.\nEnter envia a pergunta.\nTab navega entre os controles.",
      "bot"
    );
    return;
  }

  const presets = {
    keyboard: { query: "acessibilidade teclado autonomia", options: { keyboard: true } },
    audio: { query: "conteúdos com audiodescrição", options: { audio: true } },
    libras: { query: "conteúdos em libras", options: { libras: true } },
    accessibleVisit: { query: "planejar visita acessibilidade", options: { keyboard: true } },
    audioKeyboard: { query: "acessibilidade audiodescrição teclado", options: { audio: true, keyboard: true } },
    audioLibras: { query: "acessibilidade audiodescrição libras", options: { audio: true, libras: true } }
  };

  if (presets[action]) {
    const count = runAssistantSearch(presets[action].query, presets[action].options);
    appendAssistantMessage(`Ação aplicada. Atualizei a busca e encontrei ${count} resultado${count === 1 ? "" : "s"}.`, "bot");
  }
}

function sendAssistantMessage() {
  const text = assistantInput.value.trim();
  if (!text) return;

  appendAssistantMessage(text, "user");
  const reply = assistantReply(text);
  syncAssistantToggles();
  appendAssistantMessage(reply.text, "bot", reply.actions || []);
  assistantInput.value = "";
  assistantInput.focus();
}

function extractButtonFilters(button) {
  const options = {};

  if (button.dataset.type) options.type = button.dataset.type;
  if (button.dataset.period) options.period = button.dataset.period;
  if (button.dataset.theme) options.theme = button.dataset.theme;
  if (button.dataset.building) options.building = button.dataset.building;
  if (button.dataset.audio) options.audio = button.dataset.audio === "true";
  if (button.dataset.libras) options.libras = button.dataset.libras === "true";
  if (button.dataset.keyboard) options.keyboard = button.dataset.keyboard === "true";

  return options;
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    void error;
  }
}

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    void error;
    return null;
  }
}

function loadPreferences() {
  const savedContrast = safeStorageGet(STORAGE_KEYS.contrast);
  const savedScale = Number(safeStorageGet(STORAGE_KEYS.fontScale));

  if (savedContrast === "true") {
    document.body.classList.add("high-contrast");
  }

  if (!Number.isNaN(savedScale) && savedScale >= 0.9 && savedScale <= 1.25) {
    fontScale = savedScale;
    document.documentElement.style.setProperty("--font-scale", String(fontScale));
  }
}

function updateActiveNav(sectionId) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function setupNavObserver() {
  const sections = Array.from(document.querySelectorAll("section[id]"));
  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) {
        updateActiveNav(visible.target.id);
      }
    },
    {
      rootMargin: "-35% 0px -45% 0px",
      threshold: [0.2, 0.35, 0.5, 0.7]
    }
  );

  sections.forEach((section) => observer.observe(section));
}

runSearch.addEventListener("click", () => runSearchFlow(globalSearch, { focusInput: true }));
runSearchPanel.addEventListener("click", () => runSearchFlow(searchPanelInput, { focusInput: true }));
jumpToSearch.addEventListener("click", () => goToSearchSection({ focusInput: true }));

searchInputs.forEach((input) => {
  input.addEventListener("input", () => setSearchValue(input.value, input));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      runSearchFlow(input, { focusInput: true });
    }
  });
});

clearSearchQuery.addEventListener("click", () => {
  setSearchValue("");
  filterItems();
  searchPanelInput.focus();
});

[typeFilter, periodFilter, themeFilter, buildingFilter, accAudio, accLibras, accKeyboard].forEach((element) => {
  element.addEventListener("change", filterItems);
});

document.getElementById("clearFilters").addEventListener("click", () => resetFilters());

document.getElementById("showRecommendations").addEventListener("click", () => {
  applyDiscoveryShortcut("identidade memória");
});

document.querySelectorAll(".query-link").forEach((button) => {
  button.addEventListener("click", () => {
    const query = button.dataset.query || button.textContent.trim();
    const options = extractButtonFilters(button);
    applyDiscoveryShortcut(query, options);
  });
});

viewToggles.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveView(button.dataset.view);
    filterItems();
  });
});

scopeTabs.forEach((button) => {
  button.addEventListener("click", () => {
    typeFilter.value = button.dataset.searchScope;
    updateScopeTabs();
    filterItems();
  });
});

document.addEventListener("click", (event) => {
  const detailTrigger = event.target.closest("[data-open-detail]");
  if (detailTrigger) {
    openDetail(Number(detailTrigger.dataset.openDetail));
    return;
  }

  const relatedTrigger = event.target.closest("[data-recommend-related]");
  if (relatedTrigger) {
    recommendRelated(Number(relatedTrigger.dataset.recommendRelated));
  }
});

assistantFab.addEventListener("click", () => openAssistant());
document.getElementById("openAssistantTop").addEventListener("click", () => openAssistant());
document.getElementById("openAssistantHero").addEventListener("click", () => openAssistant(globalSearch.value));
document.getElementById("openAssistantEducativo").addEventListener("click", () => openAssistant("preciso de uma trilha educativa"));
document.getElementById("closeAssistant").addEventListener("click", closeAssistant);
document.getElementById("sendAssistant").addEventListener("click", sendAssistantMessage);

assistantInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") sendAssistantMessage();
});

assistantSimpleToggle.addEventListener("click", () => handleAssistantAction("simpleToggle"));

assistantSpeechToggle.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    appendAssistantMessage("Seu navegador não oferece leitura em voz alta nativa neste protótipo.", "bot");
    return;
  }

  assistantState.speechMode = !assistantState.speechMode;
  syncAssistantToggles();
  appendAssistantMessage(
    assistantState.speechMode ? "Leitura em voz alta ativada para novas respostas." : "Leitura em voz alta desativada.",
    "bot"
  );
});

assistantShortcutHelp.addEventListener("click", () => handleAssistantAction("shortcuts"));

assistantPanel.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-assistant-action], [data-assistant-query]");
  if (!actionTarget) return;

  handleAssistantAction(actionTarget.dataset.assistantAction, actionTarget.dataset.assistantQuery);
});

document.addEventListener("keydown", (event) => {
  if (event.altKey && event.key.toLowerCase() === "a") {
    event.preventDefault();
    openAssistant();
  }

  if (event.key === "Escape") {
    if (detailPanel.classList.contains("open")) {
      closeDetail();
      return;
    }

    if (assistantPanel.classList.contains("open")) {
      closeAssistant();
    }
  }

  if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && assistantPanel.classList.contains("open")) {
    event.preventDefault();
    sendAssistantMessage();
  }
});

document.getElementById("closeDetail").addEventListener("click", closeDetail);

document.getElementById("detailRecommendation").addEventListener("click", () => {
  if (selectedItemId) {
    recommendRelated(selectedItemId);
    closeDetail();
  }
});

document.getElementById("detailVisit").addEventListener("click", () => {
  openAssistant();
  appendAssistantMessage(
    "Posso transformar este conteúdo em um percurso de visita com informações práticas, acessibilidade e sugestões de trilha relacionadas.",
    "bot",
    [
      { label: "Visita acessível", action: "accessibleVisit" },
      { label: "Audiodescrição", action: "audio" }
    ]
  );
  closeDetail();
});

document.getElementById("toggleContrast").addEventListener("click", () => {
  document.body.classList.toggle("high-contrast");
  safeStorageSet(STORAGE_KEYS.contrast, String(document.body.classList.contains("high-contrast")));
});

document.getElementById("increaseFont").addEventListener("click", () => {
  fontScale = Math.min(1.25, +(fontScale + 0.05).toFixed(2));
  document.documentElement.style.setProperty("--font-scale", String(fontScale));
  safeStorageSet(STORAGE_KEYS.fontScale, String(fontScale));
});

document.getElementById("decreaseFont").addEventListener("click", () => {
  fontScale = Math.max(0.9, +(fontScale - 0.05).toFixed(2));
  document.documentElement.style.setProperty("--font-scale", String(fontScale));
  safeStorageSet(STORAGE_KEYS.fontScale, String(fontScale));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const sectionId = link.getAttribute("href").replace("#", "");
    updateActiveNav(sectionId);
  });
});

loadPreferences();
setActiveView("grid");
syncAssistantToggles();
setupNavObserver();
filterItems();
