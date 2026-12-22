(() => {
  const QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];
  const STORAGE_KEY = 'prog1_furnari_quiz_state_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const LESSON_ORDER = [
    'Setup & Debugger',
    'Lezione 1', 'Lezione 2', 'Lezione 3', 'Laboratorio 1',
    'Lezione 4', 'Lezione 5', 'Lezione 6', 'Lezione 7', 'Laboratorio 2', 'Laboratorio 3',
    'Lezione 8', 'Lezione 9', 'Lezione 10', 'Lezione 11', 'Laboratorio 4', 'Laboratorio 5', 'Laboratorio 6',
    'Lezione 12', 'Lezione 13', 'Lezione 14', 'Laboratorio 7', 'Laboratorio 8',
    'Compito Artigiani (25 Set 2026)'
  ];

  // Persistent state
  let saved = loadSavedState();

  // Active session state
  let session = null;

  // DOM refs
  const viewSetup = document.getElementById('view-setup');
  const viewQuiz = document.getElementById('view-quiz');
  const viewResults = document.getElementById('view-results');
  const viewExamGuide = document.getElementById('view-exam-guide');
  const btnHomeNav = document.getElementById('btn-home-nav');
  const btnExamGuideNav = document.getElementById('btn-exam-guide-nav');
  const announcer = document.getElementById('live-announcer');

  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  // Setup refs
  const lessonFiltersEl = document.getElementById('lesson-filters');
  const filterDifficulty = document.getElementById('filter-difficulty');
  const filterCount = document.getElementById('filter-count');
  const filterMode = document.getElementById('filter-mode');
  const filterTimer = document.getElementById('filter-timer');
  const filterOrder = document.getElementById('filter-order');
  const filterShuffleOptions = document.getElementById('filter-shuffle-options');
  const matchingCountText = document.getElementById('matching-count-text');
  const btnStartCustom = document.getElementById('btn-start-custom');

  // Quiz refs
  const quizCounter = document.getElementById('quiz-counter');
  const quizModeBadge = document.getElementById('quiz-mode-badge');
  const quizTimer = document.getElementById('quiz-timer');
  const quizProgressBar = document.getElementById('quiz-progress-bar');
  const quizProgressFill = document.getElementById('quiz-progress-fill');
  const btnBookmark = document.getElementById('btn-bookmark');
  const btnFinishQuiz = document.getElementById('btn-finish-quiz');
  const questionDotsEl = document.getElementById('question-dots');
  const qLesson = document.getElementById('q-lesson');
  const qSection = document.getElementById('q-section');
  const qDiff = document.getElementById('q-diff');
  const quizQuestionText = document.getElementById('quiz-question-text');
  const quizCodeBlock = document.getElementById('quiz-code-block');
  const quizCodeContent = document.getElementById('quiz-code-content');
  const quizOptionsEl = document.getElementById('quiz-options');
  const quizFeedbackEl = document.getElementById('quiz-feedback');
  const feedbackIcon = document.getElementById('feedback-icon');
  const feedbackTitle = document.getElementById('feedback-title');
  const feedbackExplanation = document.getElementById('feedback-explanation');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');

  // Results refs
  const resScore = document.getElementById('res-score');
  const resPercent = document.getElementById('res-percent');
  const resGrade = document.getElementById('res-grade');
  const resTime = document.getElementById('res-time');
  const btnRetryWrong = document.getElementById('btn-retry-wrong');
  const btnRetrySame = document.getElementById('btn-retry-same');
  const btnNewTest = document.getElementById('btn-new-test');
  const breakdownList = document.getElementById('breakdown-list');
  const reviewList = document.getElementById('review-list');

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          answeredIds: parsed.answeredIds || {},
          wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
          bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
          theme: parsed.theme || 'auto'
        };
      }
    } catch {}
    return { answeredIds: {}, wrongIds: [], bookmarks: [], theme: 'auto' };
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {}
  }

  function announce(msg) {
    announcer.textContent = '';
    setTimeout(() => { announcer.textContent = msg; }, 20);
  }

  // Theme handling
  function applyTheme(mode) {
    saved.theme = mode;
    persistState();
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (mode === 'dark' || (mode === 'auto' && prefersDark)) {
      document.documentElement.dataset.theme = mode === 'auto' ? '' : 'dark';
      themeIcon.textContent = '☀️';
      themeLabel.textContent = mode === 'auto' ? 'Auto' : 'Scuro';
      themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      document.documentElement.dataset.theme = mode === 'auto' ? '' : 'light';
      themeIcon.textContent = '🌙';
      themeLabel.textContent = mode === 'auto' ? 'Auto' : 'Chiaro';
      themeToggle.setAttribute('aria-pressed', 'false');
    }
    if (mode === 'auto') {
      delete document.documentElement.dataset.theme;
    }
  }

  themeToggle.addEventListener('click', () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentlyDark = saved.theme === 'dark' || (saved.theme === 'auto' && prefersDark);
    applyTheme(currentlyDark ? 'light' : 'dark');
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (saved.theme === 'auto') applyTheme('auto');
  });

  // Safe C Syntax Highlighter (escapes HTML first)
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightC(code) {
    const escaped = escapeHtml(code);
    const tokenRegex = /(\/\*[\s\S]*?\*\/|\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|^\s*#\w+.*$|\b(?:if|else|for|while|do|switch|case|default|break|continue|return|sizeof|typedef|struct|union|enum|const|static|inline|NULL|EOF|SEEK_SET|SEEK_END|SEEK_CUR)\b|\b(?:void|int|char|short|long|float|double|unsigned|signed|size_t|bool|FILE)\b|\b\d+(?:\.\d+)?[fFlLuU]?\b)/gm;
    return escaped.replace(tokenRegex, (m) => {
      if (m.startsWith('/*') || m.startsWith('//')) return `<span class="tok-cmt">${m}</span>`;
      if (m.trimStart().startsWith('#')) return `<span class="tok-prep">${m}</span>`;
      if (m.startsWith('"') || m.startsWith("'")) return `<span class="tok-str">${m}</span>`;
      if (/^\d/.test(m)) return `<span class="tok-num">${m}</span>`;
      if (/^(void|int|char|short|long|float|double|unsigned|signed|size_t|bool|FILE)$/.test(m)) {
        return `<span class="tok-type">${m}</span>`;
      }
      return `<span class="tok-kw">${m}</span>`;
    });
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Build lesson filter checkboxes grouped by module
  function buildLessonFilters() {
    const modulesMap = new Map();
    for (const q of QUESTIONS) {
      if (!modulesMap.has(q.modulo)) modulesMap.set(q.modulo, new Map());
      const lMap = modulesMap.get(q.modulo);
      lMap.set(q.lezione, (lMap.get(q.lezione) || 0) + 1);
    }

    lessonFiltersEl.innerHTML = '';
    for (const [modulo, lMap] of modulesMap.entries()) {
      const box = document.createElement('div');
      box.className = 'module-box';

      const title = document.createElement('p');
      title.className = 'module-box-title';
      title.textContent = modulo;
      box.appendChild(title);

      const sortedLessons = [...lMap.keys()].sort((a, b) => {
        const ia = LESSON_ORDER.indexOf(a);
        const ib = LESSON_ORDER.indexOf(b);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      });

      for (const lesson of sortedLessons) {
        const count = lMap.get(lesson);
        const id = 'chk-' + lesson.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const row = document.createElement('div');
        row.className = 'lesson-check-item';

        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.id = id;
        chk.value = lesson;
        chk.checked = true;
        chk.addEventListener('change', updateMatchingCount);

        const lbl = document.createElement('label');
        lbl.setAttribute('for', id);
        lbl.innerHTML = `<span>${escapeHtml(lesson)}</span><span class="lesson-count">${count}</span>`;

        row.append(chk, lbl);
        box.appendChild(row);
      }
      lessonFiltersEl.appendChild(box);
    }
  }

  function getSelectedLessons() {
    return [...lessonFiltersEl.querySelectorAll('input[type="checkbox"]:checked')].map(el => el.value);
  }

  function getFilteredQuestions() {
    const selectedLessons = new Set(getSelectedLessons());
    const diff = filterDifficulty.value;
    return QUESTIONS.filter(q => {
      if (!selectedLessons.has(q.lezione)) return false;
      if (diff !== 'all' && q.difficolta !== diff) return false;
      return true;
    });
  }

  function updateMatchingCount() {
    const list = getFilteredQuestions();
    matchingCountText.innerHTML = `Domande disponibili con i filtri attuali: <strong>${list.length}</strong>`;
    btnStartCustom.disabled = list.length === 0;
  }

  function updateDashboardStats() {
    document.getElementById('stat-total-bank').textContent = QUESTIONS.length;
    const entries = Object.values(saved.answeredIds);
    document.getElementById('stat-answered').textContent = entries.length;
    if (entries.length > 0) {
      const okCount = entries.filter(Boolean).length;
      const pct = Math.round((okCount / entries.length) * 100);
      document.getElementById('stat-accuracy').textContent = `${pct}%`;
    } else {
      document.getElementById('stat-accuracy').textContent = '—';
    }
    document.getElementById('stat-wrong-count').textContent = saved.wrongIds.length;

    const btnWrong = document.getElementById('btn-preset-wrong');
    const wrongMeta = document.getElementById('wrong-preset-meta');
    btnWrong.disabled = saved.wrongIds.length === 0;
    wrongMeta.textContent = saved.wrongIds.length > 0
      ? `${saved.wrongIds.length} domande da consolidare`
      : 'Nessun errore salvato';

    const btnBook = document.getElementById('btn-preset-bookmarks');
    const bookMeta = document.getElementById('bookmarks-preset-meta');
    btnBook.disabled = saved.bookmarks.length === 0;
    bookMeta.textContent = saved.bookmarks.length > 0
      ? `${saved.bookmarks.length} domande salvate`
      : 'Nessuna domanda segnata';
  }

  function showView(view) {
    viewSetup.hidden = view !== 'setup';
    viewQuiz.hidden = view !== 'quiz';
    viewResults.hidden = view !== 'results';
    if (viewExamGuide) viewExamGuide.hidden = view !== 'exam-guide';
    btnHomeNav.hidden = view === 'setup';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function prepareQuizItems(rawList, shuffleQs, shuffleOpts, limit) {
    let pool = shuffleQs ? shuffleArray(rawList) : [...rawList].sort((a, b) => {
      const ia = LESSON_ORDER.indexOf(a.lezione);
      const ib = LESSON_ORDER.indexOf(b.lezione);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
    if (limit !== 'all') {
      pool = pool.slice(0, Number(limit));
    }
    return pool.map(q => {
      if (!shuffleOpts) {
        return { ...q, shuffledOptions: [...q.opzioni], correctIdx: q.corretta };
      }
      const indexed = q.opzioni.map((text, idx) => ({ text, isCorrect: idx === q.corretta }));
      const mixed = shuffleArray(indexed);
      return {
        ...q,
        shuffledOptions: mixed.map(o => o.text),
        correctIdx: mixed.findIndex(o => o.isCorrect)
      };
    });
  }

  function startQuiz(rawPool, opts) {
    if (!rawPool.length) return;
    if (session?.timerHandle) clearInterval(session.timerHandle);

    const items = prepareQuizItems(rawPool, opts.shuffleQs, opts.shuffleOpts, opts.limit);
    session = {
      items,
      answers: new Array(items.length).fill(null),
      currentIdx: 0,
      mode: opts.mode, // 'study' | 'exam'
      timerSeconds: opts.timerMinutes * 60,
      remainingSeconds: opts.timerMinutes * 60,
      startedAt: Date.now(),
      finishedAt: null,
      timerHandle: null,
      opts
    };

    quizModeBadge.textContent = session.mode === 'study' ? 'Modalità Studio' : 'Simulazione Esame';
    if (session.timerSeconds > 0) {
      quizTimer.hidden = false;
      updateTimerUI();
      session.timerHandle = setInterval(() => {
        session.remainingSeconds--;
        updateTimerUI();
        if (session.remainingSeconds <= 0) {
          finishQuiz();
        }
      }, 1000);
    } else {
      quizTimer.hidden = true;
    }

    buildQuestionDots();
    showView('quiz');
    renderCurrentQuestion();
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    quizTimer.textContent = formatTime(Math.max(0, session.remainingSeconds));
    quizTimer.classList.toggle('warning', session.remainingSeconds <= 120);
  }

  function buildQuestionDots() {
    questionDotsEl.innerHTML = '';
    session.items.forEach((_, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'q-dot';
      btn.textContent = idx + 1;
      btn.setAttribute('aria-label', `Vai alla domanda ${idx + 1}`);
      btn.addEventListener('click', () => {
        session.currentIdx = idx;
        renderCurrentQuestion();
      });
      questionDotsEl.appendChild(btn);
    });
  }

  function updateQuestionDots() {
    const dots = questionDotsEl.children;
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      const ans = session.answers[i];
      const q = session.items[i];
      d.className = 'q-dot';
      if (i === session.currentIdx) d.classList.add('current');
      if (ans !== null) {
        if (session.mode === 'study') {
          d.classList.add(ans === q.correctIdx ? 'correct' : 'wrong');
        } else {
          d.classList.add('answered');
        }
      }
    }
  }

  function renderCurrentQuestion() {
    const idx = session.currentIdx;
    const total = session.items.length;
    const q = session.items[idx];
    const userAns = session.answers[idx];

    quizCounter.textContent = `Domanda ${idx + 1} / ${total}`;
    const answeredCount = session.answers.filter(a => a !== null).length;
    const pct = Math.round((answeredCount / total) * 100);
    quizProgressFill.style.width = `${pct}%`;
    quizProgressBar.setAttribute('aria-valuenow', String(pct));

    qLesson.textContent = q.lezione;
    qSection.textContent = q.sezione;
    qDiff.textContent = q.difficolta;
    quizQuestionText.textContent = q.domanda;

    if (q.codice && q.codice.trim()) {
      quizCodeBlock.hidden = false;
      quizCodeContent.innerHTML = highlightC(q.codice);
    } else {
      quizCodeBlock.hidden = true;
      quizCodeContent.textContent = '';
    }

    const isBookmarked = saved.bookmarks.includes(q.id);
    btnBookmark.setAttribute('aria-pressed', String(isBookmarked));
    btnBookmark.textContent = isBookmarked ? '★ Segnata' : '☆ Segna';

    // Options
    quizOptionsEl.innerHTML = '';
    const locked = session.mode === 'study' && userAns !== null;
    q.shuffledOptions.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(userAns === optIdx));
      btn.disabled = locked;

      if (userAns === optIdx) btn.classList.add('selected');
      if (locked) {
        if (optIdx === q.correctIdx) btn.classList.add('is-correct');
        else if (optIdx === userAns) btn.classList.add('is-wrong');
      }

      const letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = LETTERS[optIdx];

      const textSpan = document.createElement('span');
      textSpan.textContent = optText;

      btn.append(letterSpan, textSpan);
      btn.addEventListener('click', () => selectOption(optIdx));
      quizOptionsEl.appendChild(btn);
    });

    // Immediate feedback in study mode
    if (session.mode === 'study' && userAns !== null) {
      const isOk = userAns === q.correctIdx;
      quizFeedbackEl.hidden = false;
      quizFeedbackEl.className = `feedback-box ${isOk ? 'ok' : 'err'}`;
      feedbackIcon.textContent = isOk ? '✓' : '✕';
      feedbackTitle.textContent = isOk
        ? 'Risposta corretta!'
        : `Risposta errata · La risposta corretta è ${LETTERS[q.correctIdx]}`;
      feedbackExplanation.textContent = q.spiegazione;
    } else {
      quizFeedbackEl.hidden = true;
    }

    btnPrev.disabled = idx === 0;
    btnNext.textContent = idx === total - 1 ? 'Consegna Test →' : 'Avanti →';
    updateQuestionDots();
  }

  function selectOption(optIdx) {
    const idx = session.currentIdx;
    const q = session.items[idx];
    if (session.mode === 'study' && session.answers[idx] !== null) return;

    session.answers[idx] = optIdx;
    const isOk = optIdx === q.correctIdx;

    // Update persistent stats
    saved.answeredIds[q.id] = isOk;
    if (isOk) {
      saved.wrongIds = saved.wrongIds.filter(id => id !== q.id);
    } else if (!saved.wrongIds.includes(q.id)) {
      saved.wrongIds.push(q.id);
    }
    persistState();
    updateDashboardStats();

    if (session.mode === 'study') {
      announce(isOk ? 'Risposta corretta' : `Risposta errata. La risposta corretta è ${LETTERS[q.correctIdx]}`);
    }
    renderCurrentQuestion();
  }

  function finishQuiz() {
    if (!session) return;
    if (session.timerHandle) clearInterval(session.timerHandle);
    session.finishedAt = Date.now();

    // Ensure exam-mode answers also update persistent stats
    if (session.mode === 'exam') {
      session.items.forEach((q, i) => {
        const ans = session.answers[i];
        if (ans !== null) {
          const isOk = ans === q.correctIdx;
          saved.answeredIds[q.id] = isOk;
          if (isOk) saved.wrongIds = saved.wrongIds.filter(id => id !== q.id);
          else if (!saved.wrongIds.includes(q.id)) saved.wrongIds.push(q.id);
        }
      });
      persistState();
      updateDashboardStats();
    }

    renderResults();
    showView('results');
  }

  function renderResults() {
    const total = session.items.length;
    let correctCount = 0;
    const wrongPool = [];
    const byLesson = new Map();

    session.items.forEach((q, i) => {
      const ans = session.answers[i];
      const isOk = ans === q.correctIdx;
      if (isOk) correctCount++;
      else wrongPool.push(q);

      if (!byLesson.has(q.lezione)) byLesson.set(q.lezione, { ok: 0, total: 0 });
      const st = byLesson.get(q.lezione);
      st.total++;
      if (isOk) st.ok++;
    });

    const pct = Math.round((correctCount / total) * 100);
    const grade = Math.round((correctCount / total) * 30);
    const elapsedSec = Math.round((session.finishedAt - session.startedAt) / 1000);

    resScore.textContent = `${correctCount} / ${total}`;
    resPercent.textContent = `${pct}% corrette`;
    resGrade.textContent = `${grade} / 30`;
    resTime.textContent = formatTime(elapsedSec);

    btnRetryWrong.hidden = wrongPool.length === 0;
    btnRetryWrong.onclick = () => {
      startQuiz(wrongPool.map(w => QUESTIONS.find(x => x.id === w.id)), {
        ...session.opts,
        limit: 'all',
        mode: 'study',
        timerMinutes: 0
      });
    };

    btnRetrySame.onclick = () => {
      startQuiz(session.items.map(w => QUESTIONS.find(x => x.id === w.id)), {
        ...session.opts,
        shuffleQs: true,
        limit: 'all'
      });
    };

    // Breakdown
    breakdownList.innerHTML = '';
    for (const [lesson, st] of byLesson.entries()) {
      const row = document.createElement('div');
      row.className = 'breakdown-row';
      const lp = Math.round((st.ok / st.total) * 100);
      row.innerHTML = `
        <strong>${escapeHtml(lesson)}</strong>
        <div class="breakdown-bar"><div class="breakdown-fill" style="width:${lp}%"></div></div>
        <span>${st.ok}/${st.total} (${lp}%)</span>
      `;
      breakdownList.appendChild(row);
    }

    renderReviewList('all');
  }

  function renderReviewList(filter) {
    reviewList.innerHTML = '';
    session.items.forEach((q, i) => {
      const ans = session.answers[i];
      const isOk = ans === q.correctIdx;
      const isUnanswered = ans === null;

      if (filter === 'wrong' && (isOk || isUnanswered)) return;
      if (filter === 'correct' && !isOk) return;
      if (filter === 'unanswered' && !isUnanswered) return;

      const item = document.createElement('article');
      item.className = `review-item ${isOk ? 'ok' : 'err'}`;

      const statusText = isUnanswered
        ? '— Non risposta'
        : isOk
          ? '✓ Corretta'
          : '✕ Errata';

      const yourText = isUnanswered ? 'Nessuna' : `${LETTERS[ans]}) ${q.shuffledOptions[ans]}`;
      const rightText = `${LETTERS[q.correctIdx]}) ${q.shuffledOptions[q.correctIdx]}`;

      item.innerHTML = `
        <div class="review-item-head">
          <span class="review-status ${isOk ? 'ok' : 'err'}">#${i + 1} · ${statusText}</span>
          <span>${escapeHtml(q.lezione)} · ${escapeHtml(q.difficolta)}</span>
        </div>
        <p class="review-q">${escapeHtml(q.domanda)}</p>
        ${q.codice ? `<pre class="code-block"><code>${highlightC(q.codice)}</code></pre>` : ''}
        <p class="review-answers">
          <strong>Tua risposta:</strong> ${escapeHtml(yourText)}<br>
          ${!isOk ? `<strong>Risposta corretta:</strong> ${escapeHtml(rightText)}` : ''}
        </p>
        <p class="review-expl">${escapeHtml(q.spiegazione)}</p>
        <p class="review-ref" style="margin:0; font-size:0.82rem; color:var(--text-muted);">${escapeHtml(q.lezione)} · ${escapeHtml(q.sezione)}</p>
      `;
      reviewList.appendChild(item);
    });

    if (!reviewList.children.length) {
      reviewList.innerHTML = '<p style="color: var(--text-muted); margin: 0;">Nessuna domanda in questa categoria.</p>';
    }
  }

  // Event listeners
  document.getElementById('btn-select-all-lessons').addEventListener('click', () => {
    lessonFiltersEl.querySelectorAll('input[type="checkbox"]').forEach(c => { c.checked = true; });
    updateMatchingCount();
  });

  document.getElementById('btn-deselect-all-lessons').addEventListener('click', () => {
    lessonFiltersEl.querySelectorAll('input[type="checkbox"]').forEach(c => { c.checked = false; });
    updateMatchingCount();
  });

  filterDifficulty.addEventListener('change', updateMatchingCount);

  document.getElementById('custom-quiz-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const pool = getFilteredQuestions();
    startQuiz(pool, {
      shuffleQs: filterOrder.value === 'random',
      shuffleOpts: filterShuffleOptions.checked,
      limit: filterCount.value,
      mode: filterMode.value,
      timerMinutes: Number(filterTimer.value)
    });
  });

  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      if (preset === 'exam') {
        startQuiz(QUESTIONS, { shuffleQs: true, shuffleOpts: true, limit: 20, mode: 'exam', timerMinutes: 30 });
      } else if (preset === 'study-all') {
        startQuiz(QUESTIONS, { shuffleQs: false, shuffleOpts: true, limit: 'all', mode: 'study', timerMinutes: 0 });
      } else if (preset === 'wrong') {
        const pool = QUESTIONS.filter(q => saved.wrongIds.includes(q.id));
        startQuiz(pool, { shuffleQs: true, shuffleOpts: true, limit: 'all', mode: 'study', timerMinutes: 0 });
      } else if (preset === 'bookmarks') {
        const pool = QUESTIONS.filter(q => saved.bookmarks.includes(q.id));
        startQuiz(pool, { shuffleQs: false, shuffleOpts: true, limit: 'all', mode: 'study', timerMinutes: 0 });
      }
    });
  });

  document.getElementById('btn-reset-stats').addEventListener('click', () => {
    saved.answeredIds = {};
    saved.wrongIds = [];
    saved.bookmarks = [];
    persistState();
    updateDashboardStats();
    announce('Progressi azzerati.');
  });

  btnBookmark.addEventListener('click', () => {
    if (!session) return;
    const q = session.items[session.currentIdx];
    const idx = saved.bookmarks.indexOf(q.id);
    if (idx === -1) saved.bookmarks.push(q.id);
    else saved.bookmarks.splice(idx, 1);
    persistState();
    updateDashboardStats();
    renderCurrentQuestion();
  });

  btnPrev.addEventListener('click', () => {
    if (session && session.currentIdx > 0) {
      session.currentIdx--;
      renderCurrentQuestion();
    }
  });

  btnNext.addEventListener('click', () => {
    if (!session) return;
    if (session.currentIdx < session.items.length - 1) {
      session.currentIdx++;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  });

  btnFinishQuiz.addEventListener('click', finishQuiz);
  btnHomeNav.addEventListener('click', () => {
    if (session?.timerHandle) clearInterval(session.timerHandle);
    session = null;
    showView('setup');
  });
  btnNewTest.addEventListener('click', () => {
    session = null;
    showView('setup');
  });

  document.querySelectorAll('[data-review-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-review-filter]').forEach(b => {
        b.classList.remove('active', 'btn-secondary');
        b.classList.add('btn-ghost');
      });
      btn.classList.add('active', 'btn-secondary');
      btn.classList.remove('btn-ghost');
      renderReviewList(btn.dataset.reviewFilter);
    });
  });

  // Keyboard shortcuts during quiz
  document.addEventListener('keydown', (e) => {
    if (viewQuiz.hidden || !session) return;
    if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key >= '1' && e.key <= '4') {
      selectOption(Number(e.key) - 1);
    } else if (e.key === 'ArrowLeft') {
      btnPrev.click();
    } else if (e.key === 'ArrowRight') {
      btnNext.click();
    }
  });

  // Archivio Esercizi, Schemi & Codice C (dinamico: exercises.js + localStorage)
  const CUSTOM_EX_KEY = 'prog1_custom_exercises_v1';
  let activeExerciseId = null;

  function loadCustomExercises() {
    try {
      const raw = localStorage.getItem(CUSTOM_EX_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomExercises(list) {
    try {
      localStorage.setItem(CUSTOM_EX_KEY, JSON.stringify(list));
    } catch {}
  }

  function getAllExercises() {
    const builtIn = Array.isArray(window.EXERCISES_DATA) ? window.EXERCISES_DATA : [];
    const custom = loadCustomExercises().map(e => ({ ...e, isCustom: true }));
    return [...builtIn, ...custom];
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function renderExercisesSelector() {
    const sel = document.getElementById('exercises-selector');
    if (!sel) return;
    const all = getAllExercises();
    if (!all.length) {
      sel.innerHTML = '';
      return;
    }
    if (!activeExerciseId || !all.some(e => e.id === activeExerciseId)) {
      activeExerciseId = all[0].id;
    }
    sel.innerHTML = '';
    for (const ex of all) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ex-tab-btn' + (ex.id === activeExerciseId ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(ex.id === activeExerciseId));
      btn.innerHTML = `<span>${escapeHtml(ex.shortLabel || ex.title)}</span>` +
        (ex.isCustom ? '<span class="ex-tab-badge">Locale</span>' : '');
      btn.addEventListener('click', () => {
        activeExerciseId = ex.id;
        renderExercisesSelector();
        renderActiveExercise();
      });
      sel.appendChild(btn);
    }
  }

  function renderActiveExercise() {
    const container = document.getElementById('exercise-detail-container');
    if (!container) return;
    const all = getAllExercises();
    const ex = all.find(e => e.id === activeExerciseId) || all[0];
    if (!ex) {
      container.innerHTML = '<div class="card"><p>Nessun esercizio presente. Clicca "+ Aggiungi Esercizio" per crearne uno.</p></div>';
      return;
    }

    const overviewHtml = (ex.overviewRows && ex.overviewRows.length)
      ? `<div class="card">
          <div class="card-header">
            <h3>Panoramica: Cosa chiede la traccia</h3>
            ${ex.metaTag ? `<span class="tag tag-section">${escapeHtml(ex.metaTag)}</span>` : ''}
          </div>
          <div class="table-wrap">
            <table class="exam-table">
              <thead><tr><th>Punto</th><th>Punti</th><th>Funzione principale</th><th>Obiettivo richiesto</th></tr></thead>
              <tbody>
                ${ex.overviewRows.map(r => `<tr>
                  <td><strong>${escapeHtml(r.punto)}</strong></td>
                  <td>${escapeHtml(r.punti || '')}</td>
                  <td><code>${escapeHtml(r.fn || '').replace(/\n/g, '</code><br><code>')}</code></td>
                  <td>${escapeHtml(r.obj || '')}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
          ${ex.compileCmd ? `<div class="exam-callout info"><strong>Compilazione ed esecuzione:</strong><pre class="code-block"><code>${escapeHtml(ex.compileCmd)}</code></pre></div>` : ''}
        </div>`
      : (ex.compileCmd ? `<div class="card"><div class="exam-callout info" style="margin-top:0;"><strong>Compilazione ed esecuzione:</strong><pre class="code-block"><code>${escapeHtml(ex.compileCmd)}</code></pre></div></div>` : '');

    const stepsHtml = (ex.steps && ex.steps.length)
      ? `<div class="card">
          <h3>Schema &amp; Spiegazione Passo dopo Passo</h3>
          <div class="exam-steps-grid">
            ${ex.steps.map(s => `<div class="exam-step-box"><h4>${escapeHtml(s.title)}</h4><p>${escapeHtml(s.body)}</p></div>`).join('')}
          </div>
        </div>`
      : '';

    const dictHtml = (ex.dictionary && ex.dictionary.length)
      ? `<div class="card">
          <div class="card-header">
            <h3>Dizionario dei Comandi C usati</h3>
            <input type="search" id="dict-filter" class="dict-filter-input" placeholder="Filtra comando (es. fopen, malloc)..." aria-label="Filtra dizionario comandi C">
          </div>
          <div class="table-wrap">
            <table class="exam-table exam-dict-table" id="dict-table">
              <thead><tr><th>Comando / Sintassi</th><th>Libreria</th><th>Spiegazione chiara</th></tr></thead>
              <tbody>
                ${ex.dictionary.map(d => `<tr><td>${escapeHtml(d.cmd)}</td><td>${escapeHtml(d.lib)}</td><td>${escapeHtml(d.desc)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>`
      : '';

    const inputHtml = ex.inputData
      ? `<div class="card">
          <div class="card-header">
            <h3>File di Test: <code>${escapeHtml(ex.inputFilename || 'input.txt')}</code></h3>
            <div class="code-toolbar">
              <button type="button" id="btn-download-input" class="btn btn-secondary btn-sm">⬇ Scarica ${escapeHtml(ex.inputFilename || 'input.txt')}</button>
              <button type="button" id="btn-copy-input" class="btn btn-secondary btn-sm">Copia input</button>
            </div>
          </div>
          <pre class="code-block"><code>${escapeHtml(ex.inputData)}</code></pre>
        </div>`
      : '';

    const hasOutOrMistakes = ex.expectedOutput || (ex.mistakes && ex.mistakes.length) || ex.extraNoteBody;
    const outputHtml = hasOutOrMistakes
      ? `<div class="card">
          <h3>Output di Controllo &amp; Note</h3>
          <div class="exam-two-col">
            <div>
              ${ex.expectedOutput ? `<h4>Output atteso</h4><pre class="code-block"><code>${escapeHtml(ex.expectedOutput)}</code></pre>` : ''}
            </div>
            <div>
              ${(ex.mistakes && ex.mistakes.length) ? `<div class="exam-callout warn" style="margin-top:0;"><strong>Errori / Prompt da ricordare</strong><ul>${ex.mistakes.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul></div>` : ''}
              ${ex.extraNoteBody ? `<div class="exam-callout note"><strong>${escapeHtml(ex.extraNoteTitle || 'Nota')}</strong><p style="margin:0.35rem 0 0;">${escapeHtml(ex.extraNoteBody)}</p></div>` : ''}
            </div>
          </div>
        </div>`
      : '';

    const fname = ex.codeFilename || 'soluzione.c';
    container.innerHTML = `
      <div class="hero-card">
        <div class="hero-copy">
          <span class="tag tag-lesson">${escapeHtml(ex.badge || 'Esercizio C')}</span>
          <h2 id="exam-guide-heading" style="margin-top:8px;">${escapeHtml(ex.title)}</h2>
          ${ex.subtitle ? `<p>${escapeHtml(ex.subtitle)}</p>` : ''}
        </div>
        <div class="exam-hero-actions">
          ${ex.quizLesson ? `<button type="button" id="btn-start-ex-quiz" class="btn btn-primary">${escapeHtml(ex.quizLabel || 'Esercitati con i Quiz →')}</button>` : ''}
          ${ex.isCustom ? `<button type="button" id="btn-delete-ex" class="btn btn-danger btn-sm">Elimina</button>` : ''}
          <button type="button" id="btn-back-from-guide" class="btn btn-secondary">← Torna ai Quiz</button>
        </div>
      </div>
      ${overviewHtml}
      ${stepsHtml}
      <div class="card">
        <div class="card-header">
          <h3>Codice Sorgente: <code>${escapeHtml(fname)}</code></h3>
          <div class="code-toolbar">
            <button type="button" id="btn-download-ex-code" class="btn btn-primary btn-sm">⬇ Scarica ${escapeHtml(fname)}</button>
            <button type="button" id="btn-copy-ex-code" class="btn btn-secondary btn-sm">Copia Codice</button>
          </div>
        </div>
        <pre class="code-block"><code>${highlightC(ex.code || '')}</code></pre>
      </div>
      ${dictHtml}
      ${inputHtml}
      ${outputHtml}
    `;

    // Bind dynamic handlers
    container.querySelector('#btn-back-from-guide')?.addEventListener('click', () => showView('setup'));

    const btnQuiz = container.querySelector('#btn-start-ex-quiz');
    if (btnQuiz && ex.quizLesson) {
      btnQuiz.addEventListener('click', () => {
        const pool = QUESTIONS.filter(q => q.lezione === ex.quizLesson);
        startQuiz(pool, { shuffleQs: false, shuffleOpts: true, limit: 'all', mode: 'study', timerMinutes: 0 });
      });
    }

    container.querySelector('#btn-delete-ex')?.addEventListener('click', () => {
      const updated = loadCustomExercises().filter(item => item.id !== ex.id);
      saveCustomExercises(updated);
      activeExerciseId = null;
      renderExercisesSelector();
      renderActiveExercise();
    });

    container.querySelector('#btn-download-ex-code')?.addEventListener('click', () => downloadTextFile(fname, ex.code || ''));
    const btnCopyCode = container.querySelector('#btn-copy-ex-code');
    btnCopyCode?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(ex.code || '');
        btnCopyCode.textContent = 'Copiato!';
        setTimeout(() => { btnCopyCode.textContent = 'Copia Codice'; }, 1600);
      } catch {}
    });

    const inFname = ex.inputFilename || 'input.txt';
    container.querySelector('#btn-download-input')?.addEventListener('click', () => downloadTextFile(inFname, (ex.inputData || '') + '\n'));
    const btnCopyIn = container.querySelector('#btn-copy-input');
    btnCopyIn?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(ex.inputData || '');
        btnCopyIn.textContent = 'Copiato!';
        setTimeout(() => { btnCopyIn.textContent = 'Copia input'; }, 1600);
      } catch {}
    });

    const dictFilter = container.querySelector('#dict-filter');
    const dictTable = container.querySelector('#dict-table');
    if (dictFilter && dictTable) {
      dictFilter.addEventListener('input', () => {
        const q = dictFilter.value.toLowerCase().trim();
        dictTable.querySelectorAll('tbody tr').forEach(tr => {
          tr.hidden = q && !tr.textContent.toLowerCase().includes(q);
        });
      });
    }
  }

  // Modale "+ Aggiungi Esercizio"
  const addExDialog = document.getElementById('add-exercise-dialog');
  const addExForm = document.getElementById('add-exercise-form');
  document.getElementById('btn-open-add-exercise')?.addEventListener('click', () => {
    addExForm?.reset();
    addExDialog?.showModal();
  });
  document.getElementById('btn-close-add-exercise')?.addEventListener('click', () => addExDialog?.close());
  document.getElementById('btn-cancel-add-exercise')?.addEventListener('click', () => addExDialog?.close());

  addExForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const shortLabel = document.getElementById('ex-short-label').value.trim();
    const badge = document.getElementById('ex-badge').value.trim() || 'Esercizio Personale';
    const title = document.getElementById('ex-title-input').value.trim();
    const subtitle = document.getElementById('ex-subtitle').value.trim();
    const codeFilename = document.getElementById('ex-code-filename').value.trim() || 'soluzione.c';
    const compileCmd = document.getElementById('ex-compile-cmd').value.trim();
    const code = document.getElementById('ex-code').value;
    const inputData = document.getElementById('ex-input-data').value.trim();
    const expectedOutput = document.getElementById('ex-expected-output').value.trim();

    const stepsRaw = document.getElementById('ex-steps').value.trim();
    const steps = stepsRaw
      ? stepsRaw.split('\n').map(line => line.trim()).filter(Boolean).map((line, i) => {
          const parts = line.split('::');
          return parts.length >= 2
            ? { title: parts[0].trim(), body: parts.slice(1).join('::').trim() }
            : { title: `Passo ${i + 1}`, body: line };
        })
      : [];

    const mistakesRaw = document.getElementById('ex-mistakes').value.trim();
    const mistakes = mistakesRaw ? mistakesRaw.split('\n').map(l => l.trim()).filter(Boolean) : [];

    const newEx = {
      id: 'custom-' + Date.now(),
      shortLabel: shortLabel || title,
      badge,
      title,
      subtitle,
      compileCmd,
      steps,
      codeFilename,
      code,
      inputFilename: 'input.txt',
      inputData,
      expectedOutput,
      mistakes,
      dictionary: []
    };

    const custom = loadCustomExercises();
    custom.push(newEx);
    saveCustomExercises(custom);
    activeExerciseId = newEx.id;
    addExDialog?.close();
    renderExercisesSelector();
    renderActiveExercise();
  });

  document.getElementById('btn-export-exercises')?.addEventListener('click', () => {
    const json = JSON.stringify(getAllExercises(), null, 2);
    downloadTextFile('exercises-backup.json', json);
  });

  if (btnExamGuideNav) {
    btnExamGuideNav.addEventListener('click', () => {
      if (session?.timerHandle) clearInterval(session.timerHandle);
      session = null;
      renderExercisesSelector();
      renderActiveExercise();
      showView('exam-guide');
    });
  }

  // Sync theme & view navigation from parent portal
  window.addEventListener('message', (event) => {
    const msg = event.data;
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'portal-theme' && (msg.theme === 'dark' || msg.theme === 'light')) {
      applyTheme(msg.theme);
    } else if (msg.type === 'portal-navigate') {
      if (session?.timerHandle) clearInterval(session.timerHandle);
      session = null;
      if (msg.view === 'artigiani') {
        renderExercisesSelector();
        renderActiveExercise();
        showView('exam-guide');
      } else {
        showView('setup');
      }
    }
  });

  // Init
  applyTheme(saved.theme);
  buildLessonFilters();
  updateMatchingCount();
  updateDashboardStats();
  renderExercisesSelector();
  renderActiveExercise();

  const initParams = new URLSearchParams(window.location.search);
  if (initParams.get('view') === 'artigiani' || window.location.hash === '#artigiani') {
    showView('exam-guide');
  }
})();
