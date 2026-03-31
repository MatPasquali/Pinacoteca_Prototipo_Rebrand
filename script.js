const items = [
      {
        id: 1,
        type: 'obra',
        title: 'Operários da Cidade',
        artist: 'Tarsila do Amaral',
        period: 'moderno',
        theme: ['cidade', 'trabalho', 'identidade'],
        building: 'pina-luz',
        accessibility: ['audio', 'keyboard'],
        trail: 'Da cidade ao trabalho',
        summary: 'Obra conectada ao imaginário urbano, ao trabalho e à transformação social no Brasil moderno.',
        curator: 'Relaciona modernização, corpos coletivos e construção simbólica da cidade brasileira.',
        color: 'linear-gradient(135deg, #305f6d, #913a4e)',
        year: '1933'
      },
      {
        id: 2,
        type: 'obra',
        title: 'Interior com Figura',
        artist: 'Anita Malfatti',
        period: 'moderno',
        theme: ['identidade', 'cidade'],
        building: 'pina-estacao',
        accessibility: ['audio', 'libras', 'keyboard'],
        trail: 'Corpo, identidade e representação',
        summary: 'Estudo expressivo que aproxima intimidade, forma e representação em linguagem moderna.',
        curator: 'A composição ajuda a discutir subjetividade, olhar moderno e tensões entre interioridade e cena urbana.',
        color: 'linear-gradient(135deg, #6a5544, #6c233b)',
        year: '1924'
      },
      {
        id: 3,
        type: 'obra',
        title: 'Paisagem em Travessia',
        artist: 'Alfredo Volpi',
        period: 'contemporaneo',
        theme: ['paisagem', 'cidade'],
        building: 'pina-contemporanea',
        accessibility: ['keyboard'],
        trail: 'Mapas e percursos urbanos',
        summary: 'Composição que aproxima ritmo visual, arquitetura e experiência espacial.',
        curator: 'A obra convida a explorar relações entre abstração, memória visual e leitura do espaço.',
        color: 'linear-gradient(135deg, #294b4d, #bc7a3d)',
        year: '1959'
      },
      {
        id: 4,
        type: 'trilha',
        title: 'Arte brasileira para ensino médio',
        artist: 'Equipe educativa',
        period: 'todos',
        theme: ['identidade', 'trabalho'],
        building: 'pina-luz',
        accessibility: ['audio', 'libras', 'keyboard'],
        trail: 'Trilha educativa',
        summary: 'Percurso com obras, perguntas norteadoras e materiais de apoio para mediação escolar.',
        curator: 'Integra pesquisa, visita e atividades de pós-visita em um fluxo pedagógico.',
        color: 'linear-gradient(135deg, #2f5853, #1f3e62)',
        year: 'Atual'
      },
      {
        id: 5,
        type: 'educativo',
        title: 'Camadas de contexto curatorial',
        artist: 'Núcleo de pesquisa',
        period: 'academico',
        theme: ['identidade', 'paisagem'],
        building: 'pina-contemporanea',
        accessibility: ['keyboard'],
        trail: 'Leituras ampliadas',
        summary: 'Coleção de textos, glossário e relações entre obras, artistas e períodos.',
        curator: 'Material pensado para aprofundar a leitura do acervo além do dado técnico.',
        color: 'linear-gradient(135deg, #375269, #743149)',
        year: 'Atual'
      },
      {
        id: 6,
        type: 'obra',
        title: 'Arquivo da Memória Viva',
        artist: 'Rosana Paulino',
        period: 'contemporaneo',
        theme: ['identidade', 'trabalho'],
        building: 'pina-contemporanea',
        accessibility: ['audio', 'libras', 'keyboard'],
        trail: 'Corpo, identidade e representação',
        summary: 'Trabalho que articula memória, arquivo, identidade e crítica social.',
        curator: 'Expande a discussão sobre representação, raça, gênero e construção de memória cultural.',
        color: 'linear-gradient(135deg, #3c2f37, #7d2230)',
        year: '2018'
      }
    ];

    const resultsEl = document.getElementById('results');
    const resultCountEl = document.getElementById('resultCount');
    const resultLabelEl = document.getElementById('resultLabel');
    const globalSearch = document.getElementById('globalSearch');
    const typeFilter = document.getElementById('typeFilter');
    const periodFilter = document.getElementById('periodFilter');
    const themeFilter = document.getElementById('themeFilter');
    const buildingFilter = document.getElementById('buildingFilter');
    const accAudio = document.getElementById('accAudio');
    const accLibras = document.getElementById('accLibras');
    const accKeyboard = document.getElementById('accKeyboard');
    const detailPanel = document.getElementById('detailPanel');
    const detailTitle = document.getElementById('detailTitle');
    const detailSubtitle = document.getElementById('detailSubtitle');
    const detailBody = document.getElementById('detailBody');
    const assistantPanel = document.getElementById('assistantPanel');
    const assistantMessages = document.getElementById('assistantMessages');
    const assistantInput = document.getElementById('assistantInput');
    const assistantFab = document.getElementById('assistantFab');
    const assistantSimpleToggle = document.getElementById('assistantSimpleToggle');
    const assistantSpeechToggle = document.getElementById('assistantSpeechToggle');
    const assistantShortcutHelp = document.getElementById('assistantShortcutHelp');

    let activeView = 'grid';
    let selectedItemId = null;
    let currentResults = [];
    let lastFocusedBeforeAssistant = null;
    const assistantState = { simpleMode: false, speechMode: false, lastBotMessage: '' };

    function normalize(text) {
      return (text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function matchesQuery(item, query) {
      if (!query) return true;
      const q = normalize(query);
      const corpus = normalize([
        item.title,
        item.artist,
        item.period,
        item.theme.join(' '),
        item.summary,
        item.curator,
        item.trail,
        item.type,
        item.building,
        'visita visitação educativo acessibilidade trilha obra contexto histórico modernismo cidade trabalho identidade'
      ].join(' '));
      return q.split(' ').every(part => corpus.includes(part));
        
    }

    function filterItems() {
      const query = globalSearch.value.trim();
      const filtered = items.filter(item => {
        const typeMatch = typeFilter.value === 'todos' || item.type === typeFilter.value;
        const periodMatch = periodFilter.value === 'todos' || item.period === periodFilter.value || item.period === 'todos';
        const themeMatch = themeFilter.value === 'todos' || item.theme.includes(themeFilter.value);
        const buildingMatch = buildingFilter.value === 'todos' || item.building === buildingFilter.value;
        const audioMatch = !accAudio.checked || item.accessibility.includes('audio');
        const librasMatch = !accLibras.checked || item.accessibility.includes('libras');
        const keyboardMatch = !accKeyboard.checked || item.accessibility.includes('keyboard');
        const queryMatch = matchesQuery(item, query);
        return typeMatch && periodMatch && themeMatch && buildingMatch && audioMatch && librasMatch && keyboardMatch && queryMatch;
      });
      currentResults = filtered;
      renderResults(filtered);
    }

    function renderResults(data) {
      resultCountEl.textContent = `${data.length} resultado${data.length === 1 ? '' : 's'}`;
      resultLabelEl.textContent = globalSearch.value
        ? `Exibindo conteúdos relacionados a “${globalSearch.value}”.`
        : 'Exibindo conteúdos relacionados à descoberta do acervo.';

      if (activeView === 'focus') {
        resultsEl.innerHTML = `
          <article class="card" style="grid-column: 1/-1; display:grid; gap:16px;">
            <span class="badge">Percurso curatorial sugerido</span>
            <h3>Da busca ao contexto</h3>
            <p>Este modo de visualização organiza os resultados como uma jornada: consulta inicial, contextualização histórica, relações entre obras e planejamento de visita.</p>
            ${data.map(item => `
              <div class="timeline-item">
                <strong>${item.type === 'obra' ? 'Obra' : item.type === 'trilha' ? 'Trilha' : 'Conteúdo'}</strong>
                <div>
                  <strong>${item.title}</strong>
                  <p class="muted" style="margin:6px 0 10px;">${item.summary}</p>
                  <button class="mini-link" onclick="openDetail(${item.id})">Ver detalhes</button>
                </div>
              </div>
            `).join('')}
          </article>
        `;
        return;
      }

      resultsEl.innerHTML = data.map(item => `
        <article class="art-card" style="--cover:${item.color};">
          <div class="meta">
            <span class="pill">${labelType(item.type)}</span>
            <span class="pill">${labelBuilding(item.building)}</span>
            <span class="pill">${item.year}</span>
          </div>
          <h3>${item.title}</h3>
          <p style="margin:8px 0 0; color: rgba(255,255,255,0.86);">${item.artist}</p>
          <p style="margin:10px 0 0; color: rgba(255,255,255,0.82);">${item.summary}</p>
          <div class="art-actions">
            <button class="btn ghost" onclick="openDetail(${item.id})">Ver detalhes</button>
            <button class="btn ghost" onclick="recommendRelated(${item.id})">Relacionadas</button>
          </div>
        </article>
      `).join('');
    }

    function labelType(type) {
      return ({ obra: 'Obra', trilha: 'Trilha', educativo: 'Educativo' })[type] || type;
    }

    function labelBuilding(building) {
      return ({ 'pina-luz': 'Pina Luz', 'pina-contemporanea': 'Pina Contemporânea', 'pina-estacao': 'Pina Estação' })[building] || building;
    }

    function openDetail(id) {
      const item = items.find(entry => entry.id === id);
      if (!item) return;
      selectedItemId = id;
      detailTitle.textContent = item.title;
      detailSubtitle.textContent = `${item.artist} • ${item.year} • ${labelBuilding(item.building)}`;
      const related = items.filter(entry => entry.id !== item.id && entry.theme.some(tag => item.theme.includes(tag))).slice(0, 3);
      detailBody.innerHTML = `
        <div class="detail-cover" style="background:${item.color};"></div>
        <div class="detail-meta">
          <span class="pill" style="color:var(--ink); background: var(--primary-soft); border-color: transparent;">${labelType(item.type)}</span>
          <span class="pill" style="color:var(--ink); background: var(--accent-soft); border-color: transparent;">${item.trail}</span>
          <span class="pill" style="color:var(--ink); background: rgba(167,114,42,0.12); border-color: transparent;">${item.theme.join(' • ')}</span>
        </div>
        <div class="card" style="box-shadow:none; background:transparent; padding:0; border:0;">
          <h3>Contextualização histórica e curatorial</h3>
          <p>${item.curator}</p>
          <p><strong>Resumo:</strong> ${item.summary}</p>
        </div>
        <div class="split">
          <div class="card" style="padding:18px; box-shadow:none;">
            <strong>Camadas de acessibilidade</strong>
            <p class="muted">${item.accessibility.includes('audio') ? 'Audiodescrição disponível. ' : ''}${item.accessibility.includes('libras') ? 'Versão em Libras disponível. ' : ''}${item.accessibility.includes('keyboard') ? 'Navegação assistida por teclado prevista.' : 'Recursos básicos previstos.'}</p>
          </div>
          <div class="card" style="padding:18px; box-shadow:none;">
            <strong>Visita conectada</strong>
            <p class="muted">Localização: ${labelBuilding(item.building)}. Esta obra pode ser inserida em um percurso com tempo sugerido e informações práticas de visita.</p>
          </div>
        </div>
        <div class="card" style="padding:18px; box-shadow:none;">
          <strong>Relacionadas</strong>
          <div class="timeline">
            ${related.map(rel => `
              <div class="timeline-item">
                <strong>${labelType(rel.type)}</strong>
                <div>
                  <strong>${rel.title}</strong>
                  <p class="muted">${rel.summary}</p>
                  <button class="mini-link" onclick="openDetail(${rel.id})">Abrir</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      detailPanel.classList.add('open');
    }

    function recommendRelated(id) {
      const item = items.find(entry => entry.id === id);
      if (!item) return;
      globalSearch.value = item.theme[0];
      window.scrollTo({ top: document.getElementById('acervo').offsetTop - 60, behavior: 'smooth' });
      syncAssistantToggles();
    setAssistantExpanded(false);
    filterItems();
    }

    function setAssistantExpanded(isOpen) {
      assistantFab.setAttribute('aria-expanded', String(isOpen));
    }

    function speakText(text) {
      if (!('speechSynthesis' in window) || !assistantState.speechMode || !text) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 1;
      window.speechSynthesis.speak(utterance);
    }

    function appendAssistantMessage(text, sender = 'bot', actions = []) {
      const message = document.createElement('div');
      message.className = `message ${sender}`;

      const paragraphs = String(text).split(/\n+/).filter(Boolean);
      if (!paragraphs.length) paragraphs.push(String(text));
      paragraphs.forEach(paragraph => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        message.appendChild(p);
      });

      if (actions.length) {
        const actionWrap = document.createElement('div');
        actionWrap.className = 'message-actions';
        actions.forEach(action => {
          const button = document.createElement('button');
          button.className = 'message-action';
          button.type = 'button';
          button.textContent = action.label;
          if (action.query) button.dataset.assistantQuery = action.query;
          if (action.action) button.dataset.assistantAction = action.action;
          actionWrap.appendChild(button);
        });
        message.appendChild(actionWrap);
      }

      assistantMessages.appendChild(message);
      assistantMessages.scrollTop = assistantMessages.scrollHeight;

      if (sender === 'bot') {
        assistantState.lastBotMessage = text;
        speakText(text);
      }
    }

    function syncAssistantToggles() {
      assistantSimpleToggle.setAttribute('aria-pressed', String(assistantState.simpleMode));
      assistantSpeechToggle.setAttribute('aria-pressed', String(assistantState.speechMode));
    }

    function openAssistant(seed) {
      lastFocusedBeforeAssistant = document.activeElement;
      assistantPanel.classList.add('open');
      setAssistantExpanded(true);
      if (seed) assistantInput.value = seed;
      setTimeout(() => assistantInput.focus(), 60);
    }

    function closeAssistant() {
      assistantPanel.classList.remove('open');
      setAssistantExpanded(false);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (lastFocusedBeforeAssistant && typeof lastFocusedBeforeAssistant.focus === 'function') {
        lastFocusedBeforeAssistant.focus();
      }
    }

    function resetAssistantAccessibilityFilters() {
      accAudio.checked = false;
      accLibras.checked = false;
      accKeyboard.checked = false;
      typeFilter.value = 'todos';
    }

    function runAssistantSearch(query, options = {}) {
      if (options.resetAccessibility !== false) resetAssistantAccessibilityFilters();
      if (typeof options.audio === 'boolean') accAudio.checked = options.audio;
      if (typeof options.libras === 'boolean') accLibras.checked = options.libras;
      if (typeof options.keyboard === 'boolean') accKeyboard.checked = options.keyboard;
      if (options.type) typeFilter.value = options.type;
      if (options.period) periodFilter.value = options.period;
      if (options.theme) themeFilter.value = options.theme;
      if (options.building) buildingFilter.value = options.building;
      globalSearch.value = query;
      filterItems();
      return currentResults.length;
    }

    function containsAny(text, terms) {
      return terms.some(term => text.includes(term));
    }

    function assistantReply(text) {
      const t = normalize(text);
      const simple = assistantState.simpleMode;

      if (containsAny(t, ['simples', 'facil', 'fácil', 'objetiva', 'objetivo', 'resuma'])) {
        assistantState.simpleMode = true;
        syncAssistantToggles();
        return {
          text: `Ativei a linguagem simples.
Agora vou responder com frases mais curtas, foco no essencial e orientação mais direta.`,
          actions: [
            { label: 'Audiodescrição', action: 'audio' },
            { label: 'Libras', action: 'libras' }
          ]
        };
      }

      if (containsAny(t, ['atalho', 'tecla', 'teclado', 'tab', 'foco', 'leitor de tela'])) {
        const count = runAssistantSearch('acessibilidade teclado autonomia', { keyboard: true });
        return {
          text: simple
            ? `Ativei a navegação por teclado. Encontrei ${count} resultado${count === 1 ? '' : 's'} com esse foco. Use Tab para avançar, Shift + Tab para voltar e Esc para fechar o painel.`
            : `Ativei uma busca com foco em navegação por teclado e autonomia de uso. Encontrei ${count} resultado${count === 1 ? '' : 's'} relacionados a esse tipo de acesso. No assistente, você também pode usar Alt + A para abrir o painel e Esc para fechá-lo sem perder o contexto.`,
          actions: [
            { label: 'Combinar com audiodescrição', action: 'audioKeyboard' },
            { label: 'Abrir trilha acessível', action: 'accessibleVisit' }
          ]
        };
      }

      if (containsAny(t, ['audiodescricao', 'audiodescrição', 'audio', 'ouvir', 'baixa visao', 'baixa visão', 'cego', 'cega'])) {
        const count = runAssistantSearch('acessibilidade audiodescrição', { audio: true });
        return {
          text: simple
            ? `Filtrei conteúdos com audiodescrição. Encontrei ${count} resultado${count === 1 ? '' : 's'}. Você pode abrir uma trilha acessível ou combinar esse filtro com Libras.`
            : `Apliquei o filtro de audiodescrição para destacar conteúdos com apoio de escuta e descrição de obras. Encontrei ${count} resultado${count === 1 ? '' : 's'}. Essa camada ajuda principalmente na exploração de obras e trilhas com mais autonomia.`,
          actions: [
            { label: 'Adicionar Libras', action: 'audioLibras' },
            { label: 'Planejar visita acessível', action: 'accessibleVisit' }
          ]
        };
      }

      if (containsAny(t, ['libras', 'surdo', 'surda', 'sinalizada', 'sinalizado'])) {
        const count = runAssistantSearch('acessibilidade libras', { libras: true });
        return {
          text: simple
            ? `Filtrei conteúdos em Libras. Encontrei ${count} resultado${count === 1 ? '' : 's'}.`
            : `Apliquei o filtro para conteúdos com camada em Libras. Encontrei ${count} resultado${count === 1 ? '' : 's'} e posso combinar essa busca com trilhas educativas ou visita acessível.`,
          actions: [
            { label: 'Adicionar audiodescrição', action: 'audioLibras' },
            { label: 'Ver trilha educativa', query: 'trilha pedagógica ensino médio' }
          ]
        };
      }

      if ((t.includes('visita') && t.includes('acess')) || containsAny(t, ['cadeira', 'mobilidade', 'autonomia', 'planejar visita'])) {
        const count = runAssistantSearch('planejar visita acessibilidade', { keyboard: true });
        return {
          text: simple
            ? `Organizei uma busca para visita acessível. Encontrei ${count} resultado${count === 1 ? '' : 's'} com apoio para navegação e planejamento.`
            : `Organizei a busca para apoiar uma visita acessível, conectando informações práticas, trilhas e recursos assistivos. Encontrei ${count} resultado${count === 1 ? '' : 's'} que podem servir como ponto de partida para o percurso.`,
          actions: [
            { label: 'Adicionar audiodescrição', action: 'audioKeyboard' },
            { label: 'Conteúdos em Libras', action: 'libras' }
          ]
        };
      }

      if (containsAny(t, ['trilha', 'escolar', 'educador', 'ensino'])) {
        const count = runAssistantSearch('trilha pedagógica ensino médio', { type: 'trilha' });
        return {
          text: simple
            ? `Encontrei ${count} trilha${count === 1 ? '' : 's'} com foco educativo. Posso também combinar isso com acessibilidade.`
            : `Direcionei a busca para trilhas educativas e mediação escolar. Encontrei ${count} resultado${count === 1 ? '' : 's'} com potencial de uso pedagógico, inclusive com recursos acessíveis integrados.`,
          actions: [
            { label: 'Tornar acessível', action: 'audioLibras' },
            { label: 'Explicar em linguagem simples', action: 'simpleToggle' }
          ]
        };
      }

      if (containsAny(t, ['visita', 'ingresso', 'horario', 'horário', 'como chegar'])) {
        const count = runAssistantSearch('planejar visita ingressos horários', { type: 'educativo' });
        return {
          text: simple
            ? `Separei ${count} conteúdo${count === 1 ? '' : 's'} para ajudar na visita. Eles conectam informações práticas e acervo.`
            : `Direcionei a busca para o planejamento da visita, integrando conteúdo prático, percurso e camadas de mediação cultural. Encontrei ${count} resultado${count === 1 ? '' : 's'} que ajudam a preparar o deslocamento e a experiência no museu.`,
          actions: [
            { label: 'Visita acessível', action: 'accessibleVisit' },
            { label: 'Abrir busca no acervo', query: 'quero planejar minha visita e ver as exposições em cartaz' }
          ]
        };
      }

      const count = runAssistantSearch(text, { resetAccessibility: true });
      if (count > 0) {
        return {
          text: simple
            ? `Usei sua pergunta como busca e encontrei ${count} resultado${count === 1 ? '' : 's'}. Se quiser, posso refinar por acessibilidade, trilha educativa ou visita.`
            : `Usei sua pergunta como ponto de entrada para a busca em linguagem natural do protótipo. Encontrei ${count} resultado${count === 1 ? '' : 's'} e posso refinar a navegação por acessibilidade, mediação educativa ou planejamento de visita.`,
          actions: [
            { label: 'Refinar por acessibilidade', action: 'accessibleVisit' },
            { label: 'Linguagem simples', action: 'simpleToggle' }
          ]
        };
      }

      return {
        text: simple
          ? `Não encontrei um resultado forte com essa formulação. Posso tentar de outro jeito, como audiodescrição, Libras, visita acessível ou trilha educativa.`
          : `Não encontrei um resultado forte com essa formulação. Posso reformular a busca por recursos acessíveis, percurso educativo, visita integrada ou contexto curatorial.`,
        actions: [
          { label: 'Audiodescrição', action: 'audio' },
          { label: 'Libras', action: 'libras' },
          { label: 'Trilha educativa', query: 'trilha pedagógica ensino médio' }
        ]
      };
    }

    function handleAssistantAction(action, query) {
      if (query) {
        assistantInput.value = query;
        const reply = assistantReply(query);
        appendAssistantMessage(`Atalho selecionado: ${query}`, 'user');
        appendAssistantMessage(reply.text, 'bot', reply.actions || []);
        return;
      }

      if (action === 'simpleToggle') {
        assistantState.simpleMode = !assistantState.simpleMode;
        syncAssistantToggles();
        appendAssistantMessage(assistantState.simpleMode ? 'Linguagem simples ativada.' : 'Linguagem simples desativada.', 'bot');
        return;
      }

      if (action === 'shortcuts') {
        appendAssistantMessage(`Atalhos disponíveis:
Alt + A abre o assistente.
Esc fecha o painel aberto.
Enter envia a pergunta.
Tab navega entre os controles.`, 'bot');
        return;
      }

      const presets = {
        keyboard: { query: 'acessibilidade teclado autonomia', options: { keyboard: true } },
        audio: { query: 'acessibilidade audiodescrição', options: { audio: true } },
        libras: { query: 'acessibilidade libras', options: { libras: true } },
        accessibleVisit: { query: 'planejar visita acessibilidade', options: { keyboard: true } },
        audioKeyboard: { query: 'acessibilidade audiodescrição teclado', options: { audio: true, keyboard: true } },
        audioLibras: { query: 'acessibilidade audiodescrição libras', options: { audio: true, libras: true } }
      };

      if (presets[action]) {
        const count = runAssistantSearch(presets[action].query, presets[action].options);
        appendAssistantMessage(`Ação aplicada. Atualizei a busca e encontrei ${count} resultado${count === 1 ? '' : 's'}.`, 'bot');
      }
    }

    function sendAssistantMessage() {
      const text = assistantInput.value.trim();
      if (!text) return;
      appendAssistantMessage(text, 'user');
      const reply = assistantReply(text);
      syncAssistantToggles();
      appendAssistantMessage(reply.text, 'bot', reply.actions || []);
      assistantInput.value = '';
      assistantInput.focus();
    }

    function resetFilters() {
      typeFilter.value = 'todos';
      periodFilter.value = 'todos';
      themeFilter.value = 'todos';
      buildingFilter.value = 'todos';
      accAudio.checked = false;
      accLibras.checked = false;
      accKeyboard.checked = false;
      globalSearch.value = '';
      filterItems();
    }

    document.getElementById('runSearch').addEventListener('click', filterItems);
    globalSearch.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') filterItems();
    });
    [typeFilter, periodFilter, themeFilter, buildingFilter, accAudio, accLibras, accKeyboard].forEach(el => {
      el.addEventListener('change', filterItems);
    });
    document.getElementById('clearFilters').addEventListener('click', resetFilters);

    document.querySelectorAll('.prompt').forEach(button => {
      button.addEventListener('click', () => {
        globalSearch.value = button.textContent;
        filterItems();
      });
    });

    document.querySelectorAll('.journey-link').forEach(button => {
      button.addEventListener('click', () => {
        globalSearch.value = button.dataset.query;
        filterItems();
        window.scrollTo({ top: document.getElementById('acervo').offsetTop - 60, behavior: 'smooth' });
      });
    });

    document.querySelectorAll('.trail-open').forEach(button => {
      button.addEventListener('click', () => {
        const id = Number(button.dataset.id);
        if (id === 1) globalSearch.value = 'cidade trabalho modernismo';
        if (id === 2) globalSearch.value = 'trilha pedagógica ensino médio';
        if (id === 3) {
          globalSearch.value = 'acessibilidade audiodescrição libras';
          accAudio.checked = true;
          accLibras.checked = true;
        }
        filterItems();
        window.scrollTo({ top: document.getElementById('acervo').offsetTop - 60, behavior: 'smooth' });
      });
    });

    document.querySelectorAll('.view-toggle').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelectorAll('.view-toggle').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        activeView = button.dataset.view;
        filterItems();
      });
    });

    document.getElementById('showRecommendations').addEventListener('click', () => {
      globalSearch.value = 'identidade memória';
      filterItems();
    });

    assistantFab.addEventListener('click', () => openAssistant());
    document.getElementById('openAssistantTop').addEventListener('click', () => openAssistant());
    document.getElementById('openAssistantHero').addEventListener('click', () => openAssistant(globalSearch.value));
    document.getElementById('openAssistantEducativo').addEventListener('click', () => openAssistant('preciso de uma trilha educativa'));
    document.getElementById('closeAssistant').addEventListener('click', closeAssistant);
    document.getElementById('sendAssistant').addEventListener('click', sendAssistantMessage);
    assistantInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') sendAssistantMessage();
    });

    assistantSimpleToggle.addEventListener('click', () => handleAssistantAction('simpleToggle'));
    assistantSpeechToggle.addEventListener('click', () => {
      if (!('speechSynthesis' in window)) {
        appendAssistantMessage('Seu navegador não oferece leitura em voz alta nativa neste protótipo.', 'bot');
        return;
      }
      assistantState.speechMode = !assistantState.speechMode;
      syncAssistantToggles();
      appendAssistantMessage(assistantState.speechMode ? 'Leitura em voz alta ativada para novas respostas.' : 'Leitura em voz alta desativada.', 'bot');
    });
    assistantShortcutHelp.addEventListener('click', () => handleAssistantAction('shortcuts'));
    assistantPanel.addEventListener('click', (event) => {
      const actionTarget = event.target.closest('[data-assistant-action], [data-assistant-query]');
      if (!actionTarget) return;
      handleAssistantAction(actionTarget.dataset.assistantAction, actionTarget.dataset.assistantQuery);
    });

    document.addEventListener('keydown', (event) => {
      if (event.altKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        openAssistant();
      }
      if (event.key === 'Escape') {
        if (assistantPanel.classList.contains('open')) closeAssistant();
      }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && assistantPanel.classList.contains('open')) {
        event.preventDefault();
        sendAssistantMessage();
      }
    });

    document.getElementById('closeDetail').addEventListener('click', () => detailPanel.classList.remove('open'));
    document.getElementById('detailRecommendation').addEventListener('click', () => {
      if (selectedItemId) recommendRelated(selectedItemId);
      detailPanel.classList.remove('open');
    });
    document.getElementById('detailVisit').addEventListener('click', () => {
      appendAssistantMessage('Posso transformar este conteúdo em um percurso de visita com informações práticas, acessibilidade e sugestões de trilha relacionadas.', 'bot', [
        { label: 'Visita acessível', action: 'accessibleVisit' },
        { label: 'Audiodescrição', action: 'audio' }
      ]);
      openAssistant();
      detailPanel.classList.remove('open');
    });

    document.getElementById('toggleContrast').addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
    });

    let fontScale = 1;
    document.getElementById('increaseFont').addEventListener('click', () => {
      fontScale = Math.min(1.25, +(fontScale + 0.05).toFixed(2));
      document.documentElement.style.setProperty('--font-scale', fontScale);
    });
    document.getElementById('decreaseFont').addEventListener('click', () => {
      fontScale = Math.max(0.9, +(fontScale - 0.05).toFixed(2));
      document.documentElement.style.setProperty('--font-scale', fontScale);
    });

    window.openDetail = openDetail;
    window.recommendRelated = recommendRelated;

    filterItems();