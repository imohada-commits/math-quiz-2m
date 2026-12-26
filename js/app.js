/* ============================================================================
 * Interactive Math Quiz SPA Engine — منصة الرياضيات التفاعلية
 * ============================================================================
 * 100% Static Client-Side:
 * - عشوائية كاملة لترتيب الأسئلة وترتيب خيارات الاختيار من متعدد في كل محاولة
 * - إعادة حل الأسئلة الخاطئة فقط مع الحفاظ على أفضل درجة مسجلة للاختبار الكامل
 * - مشاركة النتيجة بنسخ نص جاهز للواتساب والمعلم
 * - حفظ التقدم والأوسمة في localStorage لكل درس ولكل اختبار شامل
 */
(function (global) {
  'use strict';

  const CHAPTERS = (global.MathQuiz && global.MathQuiz.CHAPTERS) || {};
  const LB = (global.MathQuiz && global.MathQuiz.leaderboard) || null;
  const FINAL_EXAM_ID = (LB && LB.FINAL_BOARD_ID) || 'final-comprehensive';

  /* ==================== STATE & STORAGE ==================== */
  const STORAGE_NAME_KEY = 'math2m_student_name';
  const STORAGE_SCORES_KEY = 'math2m_best_scores';
  const ARABIC_LETTERS = ['أ', 'ب', 'ج', 'د'];

  const state = {
    studentName: '',
    bestScores: {},
    pendingAction: null,
    activeChapterId: 'chapter-1',
    activeQuizMode: 'lesson', // 'lesson' | 'comprehensive' | 'final-comprehensive' | 'wrong-retry'
    baseQuizMode: 'lesson',   // 'lesson' | 'comprehensive' | 'final-comprehensive'
    activeLessonId: null,
    activeQuizTitle: '',
    baseQuizTitle: '',
    currentIndex: 0,
    score: 0,
    answered: false,
    preparedQuestions: [],
    answersLog: [],
    showAllReview: false,
    lastResultSummary: null,
    quizStartTime: 0,
    quizElapsedSeconds: 0,
    quizTimerId: null,
    scoreSubmittedForRun: false,
    activeLeaderboardTab: FINAL_EXAM_ID
  };

  function getActiveChapter() {
    return CHAPTERS[state.activeChapterId] || CHAPTERS['chapter-1'];
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  try {
    state.studentName = localStorage.getItem(STORAGE_NAME_KEY) || '';
    const savedScores = localStorage.getItem(STORAGE_SCORES_KEY);
    if (savedScores) state.bestScores = JSON.parse(savedScores) || {};
  } catch (_) {
    // Ignore storage restrictions
  }

  function persistName(name) {
    state.studentName = name;
    try { localStorage.setItem(STORAGE_NAME_KEY, name); } catch (_) {}
    syncStudentUI();
  }

  function persistBestScore(quizKey, score, total) {
    if (!quizKey || !total) return;
    const percent = Math.round((score / total) * 100);
    const prev = state.bestScores[quizKey];
    const prevPct = prev && prev.total ? Math.round((prev.score / prev.total) * 100) : -1;
    if (!prev || percent > prevPct || (percent === prevPct && score >= prev.score)) {
      state.bestScores[quizKey] = { score, total, percent };
      try { localStorage.setItem(STORAGE_SCORES_KEY, JSON.stringify(state.bestScores)); } catch (_) {}
    }
  }

  function getScorePercent(record) {
    if (!record || !record.total) return 0;
    return typeof record.percent === 'number'
      ? record.percent
      : Math.round((record.score / record.total) * 100);
  }

  /* ==================== DOM REFERENCES ==================== */
  const homeScreen = document.getElementById('home-screen');
  const chapterScreen = document.getElementById('chapter-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const resultsScreen = document.getElementById('results-screen');
  const leaderboardScreen = document.getElementById('leaderboard-screen');

  const brandHomeBtn = document.getElementById('brand-home-btn');
  const topbarLeaderboardBtn = document.getElementById('topbar-leaderboard-btn');
  const topbarStudentPill = document.getElementById('topbar-student-pill');
  const topbarStudentName = document.getElementById('topbar-student-name');
  const topbarEditNameBtn = document.getElementById('topbar-edit-name-btn');

  const homeNameForm = document.getElementById('home-name-form');
  const studentNameInput = document.getElementById('student-name-input');
  const homeNameStatus = document.getElementById('home-name-status');
  const homeOverallProgress = document.getElementById('home-overall-progress');
  const startFinalExamBtn = document.getElementById('start-final-exam-btn');
  const openGlobalLeaderboardBtn = document.getElementById('open-global-leaderboard-btn');
  const finalExamBestBadge = document.getElementById('final-exam-best-badge');

  const chapter1Card = document.getElementById('chapter-1-card');
  const chapter2Card = document.getElementById('chapter-2-card');
  const chapter3Card = document.getElementById('chapter-3-card');
  const chapter4Card = document.getElementById('chapter-4-card');
  const chapter5Card = document.getElementById('chapter-5-card');

  const backToHomeBtn = document.getElementById('back-to-home-btn');
  const chapterBreadcrumbTitle = document.getElementById('chapter-breadcrumb-title');
  const chapterHeading = document.getElementById('chapter-heading');
  const chapterDesc = document.getElementById('chapter-desc');
  const chapterLessonsHeading = document.getElementById('chapter-lessons-heading');
  const chapterNamePrompt = document.getElementById('chapter-name-prompt');
  const chapterNameInput = document.getElementById('chapter-name-input');
  const chapterNameError = document.getElementById('chapter-name-error');
  const lessonsGrid = document.getElementById('lessons-grid');
  const examBannerKicker = document.getElementById('exam-banner-kicker');
  const examBestBadge = document.getElementById('exam-best-badge');
  const examBannerTitle = document.getElementById('exam-banner-title');
  const examBannerDesc = document.getElementById('exam-banner-desc');
  const comprehensiveExamBtn = document.getElementById('comprehensive-exam-btn');
  const comprehensiveExamBtnLabel = document.getElementById('comprehensive-exam-btn-label');
  const chapterLeaderboardJumpBtn = document.getElementById('chapter-leaderboard-jump-btn');
  const chapterLeaderboardSection = document.getElementById('chapter-leaderboard-section');
  const chapterLbHeading = document.getElementById('chapter-lb-heading');
  const chapterLbBackendBadge = document.getElementById('chapter-lb-backend-badge');
  const chapterLbBody = document.getElementById('chapter-lb-body');

  const quizBackChapterBtn = document.getElementById('quiz-back-chapter-btn');
  const quizBackBtnLabel = document.getElementById('quiz-back-btn-label');
  const quizActiveTitle = document.getElementById('quiz-active-title');
  const quizTimerBadge = document.getElementById('quiz-timer-badge');
  const liveScoreBadge = document.getElementById('live-score-badge');
  const questionCounter = document.getElementById('question-counter');
  const progressBarContainer = document.getElementById('progress-bar-container');
  const progressFill = document.getElementById('progress-fill');
  const questionTypeBadge = document.getElementById('question-type-badge');
  const questionSourceTag = document.getElementById('question-source-tag');
  const questionNumberLabel = document.getElementById('question-number-label');
  const questionPrompt = document.getElementById('question-prompt');
  const optionsContainer = document.getElementById('options-container');
  const feedbackBox = document.getElementById('feedback-box');
  const feedbackHeader = document.getElementById('feedback-header');
  const feedbackExplanation = document.getElementById('feedback-explanation');
  const keyboardHint = document.getElementById('keyboard-hint');
  const nextQuestionBtn = document.getElementById('next-question-btn');
  const nextBtnLabel = document.getElementById('next-btn-label');

  const resultsQuizBadge = document.getElementById('results-quiz-badge');
  const resultsLevelBadge = document.getElementById('results-level-badge');
  const resultsStudentGreeting = document.getElementById('results-student-greeting');
  const resultsTitle = document.getElementById('results-title');
  const resultsMessage = document.getElementById('results-message');
  const retryModeNote = document.getElementById('retry-mode-note');
  const scoreRingProgress = document.getElementById('score-ring-progress');
  const scorePercent = document.getElementById('score-percent');
  const scoreFractionLabel = document.getElementById('score-fraction-label');
  const metricTotal = document.getElementById('metric-total');
  const metricCorrect = document.getElementById('metric-correct');
  const metricWrong = document.getElementById('metric-wrong');
  const metricDuration = document.getElementById('metric-duration');
  const chapterAnalyticsSection = document.getElementById('chapter-analytics-section');
  const analyticsInsights = document.getElementById('analytics-insights');
  const chapterAnalyticsGrid = document.getElementById('chapter-analytics-grid');
  const leaderboardSubmitCard = document.getElementById('leaderboard-submit-card');
  const lbSubmitHeading = document.getElementById('lb-submit-heading');
  const lbSubmitBackendNote = document.getElementById('lb-submit-backend-note');
  const leaderboardSubmitForm = document.getElementById('leaderboard-submit-form');
  const lbNicknameInput = document.getElementById('lb-nickname-input');
  const lbSubmitBtn = document.getElementById('lb-submit-btn');
  const lbViewBoardBtn = document.getElementById('lb-view-board-btn');
  const lbViewBoardLabel = document.getElementById('lb-view-board-label');
  const lbSubmitStatus = document.getElementById('lb-submit-status');
  const reviewHeading = document.getElementById('review-heading');
  const toggleReviewModeBtn = document.getElementById('toggle-review-mode');
  const perfectBanner = document.getElementById('perfect-banner');
  const perfectBannerText = document.getElementById('perfect-banner-text');
  const reviewTableWrap = document.getElementById('review-table-wrap');
  const reviewTbody = document.getElementById('review-tbody');
  const getCertificateBtn = document.getElementById('get-certificate-btn');
  const retryWrongBtn = document.getElementById('retry-wrong-btn');
  const retryWrongLabel = document.getElementById('retry-wrong-label');
  const shareResultBtn = document.getElementById('share-result-btn');
  const shareResultLabel = document.getElementById('share-result-label');
  const shareFeedbackToast = document.getElementById('share-feedback-toast');
  const restartQuizBtn = document.getElementById('restart-quiz-btn');
  const restartQuizLabel = document.getElementById('restart-quiz-label');
  const resultsToChapterBtn = document.getElementById('results-to-chapter-btn');
  const resultsToChapterLabel = document.getElementById('results-to-chapter-label');
  const resultsToHomeBtn = document.getElementById('results-to-home-btn');

  const lbBackHomeBtn = document.getElementById('lb-back-home-btn');
  const lbStartFinalExamBtn = document.getElementById('lb-start-final-exam-btn');
  const globalLbHeading = document.getElementById('global-lb-heading');
  const globalLbSubtitle = document.getElementById('global-lb-subtitle');
  const globalLbBackendBadge = document.getElementById('global-lb-backend-badge');
  const lbBoardTabs = document.getElementById('lb-board-tabs');
  const globalLbPodium = document.getElementById('global-lb-podium');
  const globalLbList = document.getElementById('global-lb-list');

  /* ==================== UTILITIES & TIMER ==================== */
  function stopQuizTimer() {
    if (state.quizTimerId) {
      clearInterval(state.quizTimerId);
      state.quizTimerId = null;
    }
    if (state.quizStartTime) {
      state.quizElapsedSeconds = Math.max(1, Math.round((Date.now() - state.quizStartTime) / 1000));
    }
  }

  function startQuizTimer() {
    if (state.quizTimerId) clearInterval(state.quizTimerId);
    state.quizStartTime = Date.now();
    state.quizElapsedSeconds = 0;
    if (quizTimerBadge) {
      quizTimerBadge.textContent = '⏱ 00:00';
    }
    state.quizTimerId = setInterval(() => {
      const sec = Math.max(0, Math.floor((Date.now() - state.quizStartTime) / 1000));
      state.quizElapsedSeconds = sec;
      if (quizTimerBadge) {
        const formatted = LB ? LB.formatDuration(sec) : `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
        quizTimerBadge.textContent = `⏱ ${formatted}`;
      }
    }, 1000);
  }

  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareOptions(q) {
    if (q.shuffle !== false && q.options.length > 2) {
      return shuffleArray(q.options);
    }
    return q.options.slice();
  }

  function showScreen(target) {
    if (target !== quizScreen) {
      stopQuizTimer();
    }
    [homeScreen, chapterScreen, quizScreen, resultsScreen, leaderboardScreen]
      .filter(Boolean)
      .forEach((el) => el.classList.remove('active'));
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatLessonCount(n) {
    if (n === 1) return 'درس واحد';
    if (n === 2) return 'درسان';
    return `${n} دروس`;
  }

  function formatQuestionUnit(n) {
    return (n % 100 >= 3 && n % 100 <= 10) ? 'أسئلة' : 'سؤالاً';
  }

  const iconCheck = () =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;

  const iconCross = () =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;

  function syncStudentUI() {
    studentNameInput.value = state.studentName;
    if (state.studentName) {
      topbarStudentName.textContent = `الطالب: ${state.studentName}`;
      topbarStudentPill.classList.add('visible');
      chapterNamePrompt.classList.remove('visible');
    } else {
      topbarStudentPill.classList.remove('visible');
    }
  }

  /* ==================== HOME PROGRESS & ACHIEVEMENT BADGES ==================== */
  function updateHomeProgress() {
    let totalLessonsAll = 0;
    let totalCompletedLessons = 0;
    let totalCompletedExams = 0;

    Object.values(CHAPTERS).forEach((chapter, idx) => {
      const chNum = idx + 1;
      const totalLessons = chapter.lessons.length;
      const completedLessons = chapter.lessons.filter((l) => Boolean(state.bestScores[l.id])).length;
      const totalQuestions = chapter.lessons.reduce((sum, l) => sum + l.questions.length, 0);
      const examBest = state.bestScores[chapter.examId];

      totalLessonsAll += totalLessons;
      totalCompletedLessons += completedLessons;
      if (examBest) totalCompletedExams += 1;

      const labelEl = document.getElementById(chapter.progressElId);
      if (labelEl) {
        const lessonsText = formatLessonCount(totalLessons);
        const qUnit = formatQuestionUnit(totalQuestions);
        labelEl.textContent = completedLessons > 0
          ? `${lessonsText} (${completedLessons} مكتمل) • ${totalQuestions} ${qUnit}`
          : `${lessonsText} • ${totalQuestions} ${qUnit}`;
      }

      const barEl = document.getElementById(`chapter-${chNum}-progress-fill`);
      if (barEl) {
        const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
        barEl.style.width = `${pct}%`;
      }

      const statusEl = document.getElementById(`chapter-${chNum}-status`);
      if (statusEl) {
        if (completedLessons === totalLessons && totalLessons > 0) {
          statusEl.textContent = '★ مكتمل';
          statusEl.className = 'status-pill completed';
        } else if (completedLessons > 0) {
          statusEl.textContent = `★ ${completedLessons}/${totalLessons}`;
          statusEl.className = 'status-pill available';
        } else {
          statusEl.textContent = 'متاح الآن';
          statusEl.className = 'status-pill available';
        }
      }

      const examBadgeEl = document.getElementById(`chapter-${chNum}-exam-badge`);
      if (examBadgeEl) {
        if (examBest) {
          const pct = getScorePercent(examBest);
          const icon = pct === 100 ? '🏆' : '★';
          examBadgeEl.textContent = `${icon} الاختبار الشامل: ${examBest.score}/${examBest.total} (${pct}%)`;
          examBadgeEl.classList.add('visible');
        } else {
          examBadgeEl.textContent = '';
          examBadgeEl.classList.remove('visible');
        }
      }
    });

    if (homeOverallProgress) {
      if (totalCompletedLessons > 0 || totalCompletedExams > 0) {
        const examPart = totalCompletedExams > 0 ? ` • ${totalCompletedExams} اختبار شامل` : '';
        homeOverallProgress.textContent = `★ الإنجاز العام: ${totalCompletedLessons} / ${totalLessonsAll} درساً${examPart}`;
        homeOverallProgress.classList.remove('is-empty');
      } else {
        homeOverallProgress.textContent = `5 فصول مفعّلة • ${totalLessonsAll} درساً تفاعلياً`;
        homeOverallProgress.classList.add('is-empty');
      }
    }

    if (finalExamBestBadge) {
      const finalBest = state.bestScores[FINAL_EXAM_ID];
      if (finalBest) {
        const pct = getScorePercent(finalBest);
        const tier = LB ? LB.getLevelTier(pct) : { icon: '🏆', title: '' };
        finalExamBestBadge.textContent = `${tier.icon} أفضل نتيجة: ${finalBest.score}/${finalBest.total} (${pct}%) • ${tier.title}`;
        finalExamBestBadge.classList.add('visible');
      } else {
        finalExamBestBadge.textContent = '';
        finalExamBestBadge.classList.remove('visible');
      }
    }
  }

  /* ==================== SHARED LEADERBOARD RENDERERS ==================== */
  function updateBackendBadge(el) {
    if (!el || !LB) return;
    const info = LB.getBackendInfo();
    el.textContent = info.shortLabel;
    el.classList.toggle('is-cloud', info.mode === 'firestore');
  }

  function renderRankMedal(idx) {
    if (idx === 0) return '🥇 1';
    if (idx === 1) return '🥈 2';
    if (idx === 2) return '🥉 3';
    return `#${idx + 1}`;
  }

  function buildLeaderboardTableHtml(entries, showLevelColumn, emptyMessage) {
    if (!entries || !entries.length) {
      return `
        <div class="lb-empty-state">
          <span class="lb-empty-icon" aria-hidden="true">🏆</span>
          <strong>لا توجد نتائج مسجلة بعد</strong><br />
          <span>${escapeHtml(emptyMessage || 'كن أول بطل يسجل اسمه في لوحة الشرف!')}</span>
        </div>
      `;
    }

    const levelTh = showLevelColumn ? '<th>اللقب والمستوى</th>' : '';
    const rowsHtml = entries.map((item, idx) => {
      const tier = LB ? LB.getLevelTier(item.percent) : { id: 'diligent', badge: '' };
      const durStr = LB ? LB.formatDuration(item.durationSec) : '00:00';
      const dateStr = LB ? LB.formatShortDate(item.createdAt) : '';
      const levelTd = showLevelColumn
        ? `<td data-label="اللقب والمستوى"><span class="level-pill level-${tier.id}">${escapeHtml(tier.badge)}</span></td>`
        : '';
      return `
        <tr class="${idx < 3 ? 'is-top-3' : ''}">
          <td data-label="الترتيب" class="lb-rank-cell">${renderRankMedal(idx)}</td>
          <td data-label="الطالب" class="lb-name-cell">${escapeHtml(item.name)}</td>
          ${levelTd}
          <td data-label="الدرجة" class="lb-score-cell" dir="ltr">${item.score} / ${item.total}</td>
          <td data-label="النسبة"><span class="lb-pct-pill">${item.percent}%</span></td>
          <td data-label="وقت الحل" class="lb-time-cell" dir="ltr">⏱ ${durStr}</td>
          <td data-label="التاريخ" class="lb-time-cell">${escapeHtml(dateStr)}</td>
        </tr>
      `;
    }).join('');

    return `
      <table class="lb-table">
        <thead>
          <tr>
            <th>الترتيب</th>
            <th>الطالب</th>
            ${levelTh}
            <th>الدرجة</th>
            <th>النسبة</th>
            <th>وقت الحل</th>
            <th>التاريخ</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;
  }

  async function renderChapterLeaderboard(chapter) {
    if (!LB || !chapter || !chapterLbBody) return;
    if (chapterLbHeading) {
      chapterLbHeading.textContent = `🏆 لوحة شرف ${chapter.badge} — أعلى 10 طلاب`;
    }
    const entries = await LB.getTopScores(chapter.examId, 10);
    updateBackendBadge(chapterLbBackendBadge);
    chapterLbBody.innerHTML = buildLeaderboardTableHtml(
      entries,
      false,
      `أكمل «${chapter.examTitle}» وسجّل اسمك لتتصدر لوحة شرف ${chapter.badge}!`
    );
  }

  async function openGlobalLeaderboard(boardId) {
    const targetBoard = boardId || FINAL_EXAM_ID;
    state.activeLeaderboardTab = targetBoard;

    if (lbBoardTabs) {
      lbBoardTabs.querySelectorAll('.lb-tab').forEach((btn) => {
        const isActive = btn.getAttribute('data-board-id') === targetBoard;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    const isFinal = targetBoard === FINAL_EXAM_ID;
    const matchedChapter = Object.values(CHAPTERS).find((c) => c.examId === targetBoard);

    if (globalLbHeading) {
      globalLbHeading.textContent = isFinal
        ? '🏆 داش بورد الأقوى (التصنيف العام)'
        : `🏆 لوحة شرف ${matchedChapter ? matchedChapter.badge : ''} — أعلى 10 طلاب`;
    }
    if (globalLbSubtitle) {
      globalLbSubtitle.textContent = isFinal
        ? 'أقوى 10 طلاب في الاختبار الشامل النهائي (الفصول 1 إلى 5) مرتّبين حسب الدرجة الأعلى ثم وقت الحل الأسرع، مع ألقابهم ومستوياتهم.'
        : `أعلى 10 طلاب في ${matchedChapter ? matchedChapter.examTitle : 'اختبار الفصل'} مرتّبين حسب الدرجة الأعلى ثم الوقت الأسرع.`;
    }

    showScreen(leaderboardScreen);

    if (!LB) return;
    const entries = await LB.getTopScores(targetBoard, 10);
    updateBackendBadge(globalLbBackendBadge);

    // Top 3 Podium
    if (globalLbPodium) {
      if (!entries.length) {
        globalLbPodium.innerHTML = '';
      } else {
        const medals = ['🥇', '🥈', '🥉'];
        globalLbPodium.innerHTML = entries.slice(0, 3).map((item, idx) => {
          const tier = LB.getLevelTier(item.percent);
          const dur = LB.formatDuration(item.durationSec);
          const levelHtml = isFinal
            ? `<span class="level-pill level-${tier.id}">${escapeHtml(tier.badge)}</span>`
            : '';
          return `
            <div class="podium-card rank-${idx + 1}">
              <span class="podium-medal" aria-hidden="true">${medals[idx]}</span>
              <h3 class="podium-name">${escapeHtml(item.name)}</h3>
              ${levelHtml}
              <div class="podium-score" dir="ltr">${item.score} / ${item.total} (${item.percent}%)</div>
              <div class="podium-meta">
                <span dir="ltr">⏱ ${dur}</span>
                <span>•</span>
                <span>${escapeHtml(LB.formatShortDate(item.createdAt))}</span>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    if (globalLbList) {
      globalLbList.innerHTML = buildLeaderboardTableHtml(
        entries,
        isFinal,
        isFinal
          ? 'خُض الاختبار الشامل النهائي (25 سؤالاً) وسجّل اسمك لتكون أول المتصدرين في داش بورد الأقوى!'
          : 'أكمل الاختبار الشامل لهذا الفصل وسجّل اسمك لتتصدر لوحة الشرف!'
      );
    }
  }

  /* ==================== CHAPTER LESSONS RENDER ==================== */
  function renderLessonsGrid(chapter) {
    lessonsGrid.innerHTML = '';
    chapter.lessons.forEach((lesson) => {
      const best = state.bestScores[lesson.id];
      const card = document.createElement('article');
      card.className = best ? 'lesson-card is-completed' : 'lesson-card';

      let scoreBadgeHtml = '';
      if (best) {
        const pct = getScorePercent(best);
        const isPerfect = pct === 100;
        const badgeText = isPerfect
          ? `🏆 إتقان تام ${best.score}/${best.total}`
          : `★ أفضل درجة: ${best.score}/${best.total} (${pct}%)`;
        scoreBadgeHtml = `<span class="lesson-score-badge${isPerfect ? ' is-perfect' : ''}">${badgeText}</span>`;
      }

      card.innerHTML = `
        <div>
          <div class="lesson-card-top">
            <span class="lesson-code">${lesson.code}</span>
            ${scoreBadgeHtml}
          </div>
          <h4 class="lesson-title">${lesson.title}</h4>
          <p class="lesson-desc">${lesson.description}</p>
        </div>
        <div class="lesson-card-actions">
          <span class="lesson-q-count">${lesson.questions.length} ${formatQuestionUnit(lesson.questions.length)}</span>
          <button type="button" class="btn btn-primary" data-lesson-id="${lesson.id}" style="padding: 0.55rem 1rem; font-size: 0.88rem;">
            <span>${best ? 'إعادة التدريب' : 'ابدأ الدرس'}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </button>
        </div>
      `;

      card.querySelector('button').addEventListener('click', () => {
        requestLaunch(() => launchLessonQuiz(lesson.id));
      });

      lessonsGrid.appendChild(card);
    });
  }

  function openChapter(chapterId) {
    if (chapterId && CHAPTERS[chapterId]) {
      state.activeChapterId = chapterId;
    }
    const chapter = getActiveChapter();
    const lessons = chapter.lessons;
    const totalQuestions = lessons.reduce((sum, l) => sum + l.questions.length, 0);
    const examCount = Math.min(15, totalQuestions);
    const codes = lessons.map((l) => l.code.replace('الدرس ', ''));
    const nums = codes.map((c) => Number(c.split('-')[1]));
    const isContiguous = nums.every((n, i) => i === 0 || n === nums[i - 1] + 1);
    const rangeLabel = isContiguous ? `${codes[0]} حتى ${codes[codes.length - 1]}` : codes.join('، ');

    chapterBreadcrumbTitle.textContent = chapter.shortTitle;
    chapterHeading.textContent = chapter.fullTitle;
    chapterLessonsHeading.textContent = chapter.lessonsHeading;
    chapterDesc.textContent = lessons.length === 1
      ? `ابدأ بالتدريب المركّز على الدرس المتاح في ${chapter.badge}، أو خُض اختبار الفصل الشامل لتقييم إتقانك.`
      : `اختر أحد دروس ${chapter.badge} للتدريب المركّز، أو خُض اختبار الفصل الشامل لتقييم إتقانك لجميع الدروس معاً.`;

    examBannerKicker.textContent = chapter.examKicker;
    examBannerTitle.textContent = chapter.examTitle;
    comprehensiveExamBtnLabel.textContent = chapter.examTitle;
    examBannerDesc.textContent = lessons.length === 1
      ? `يسحب ${examCount} ${formatQuestionUnit(examCount)} عشوائياً من دروس ${chapter.badge} المضافة (${codes[0]}) مع تقرير أخطاء شامل.`
      : `يسحب ${examCount} ${formatQuestionUnit(examCount)} عشوائياً ومتوازناً من جميع دروس ${chapter.badge} المضافة (${rangeLabel}) مع تقرير أخطاء شامل.`;

    const examBest = state.bestScores[chapter.examId];
    if (examBestBadge) {
      if (examBest) {
        const pct = getScorePercent(examBest);
        const icon = pct === 100 ? '🏆' : '★';
        examBestBadge.textContent = `${icon} أفضل درجة: ${examBest.score}/${examBest.total} (${pct}%)`;
        examBestBadge.classList.add('visible');
      } else {
        examBestBadge.textContent = '';
        examBestBadge.classList.remove('visible');
      }
    }

    chapterNamePrompt.classList.remove('visible');
    chapterNameError.textContent = '';
    state.pendingAction = null;
    renderLessonsGrid(chapter);
    renderChapterLeaderboard(chapter);
    showScreen(chapterScreen);
  }

  function requestLaunch(actionFn) {
    if (!state.studentName) {
      state.pendingAction = actionFn;
      chapterNamePrompt.classList.add('visible');
      chapterNameError.textContent = '';
      chapterNameInput.value = '';
      chapterNameInput.focus();
      chapterNamePrompt.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    actionFn();
  }

  /* ==================== QUIZ LAUNCHERS (FULL RANDOMIZATION) ==================== */
  function launchLessonQuiz(lessonId) {
    const chapter = getActiveChapter();
    const lesson = chapter.lessons.find((l) => l.id === lessonId);
    if (!lesson) return;

    state.activeQuizMode = 'lesson';
    state.baseQuizMode = 'lesson';
    state.activeLessonId = lesson.id;
    state.baseQuizTitle = `${lesson.code}: ${lesson.title}`;
    state.activeQuizTitle = state.baseQuizTitle;

    // Randomize BOTH question order and multiple-choice options every run
    state.preparedQuestions = shuffleArray(lesson.questions).map((q) => ({
      ...q,
      sourceLabel: `${lesson.code}: ${lesson.title}`,
      options: prepareOptions(q)
    }));

    beginQuizSession();
  }

  function launchComprehensiveExam() {
    const chapter = getActiveChapter();
    const lessons = chapter.lessons;
    state.activeQuizMode = 'comprehensive';
    state.baseQuizMode = 'comprehensive';
    state.activeLessonId = chapter.examId;
    state.baseQuizTitle = chapter.examTitle;
    state.activeQuizTitle = chapter.examTitle;

    const totalAvailable = lessons.reduce((sum, l) => sum + l.questions.length, 0);
    const TARGET_COUNT = Math.min(15, totalAvailable);
    const basePerLesson = Math.floor(TARGET_COUNT / lessons.length);
    const remainder = TARGET_COUNT % lessons.length;
    const lessonOrder = shuffleArray(lessons);

    const sampled = [];
    lessonOrder.forEach((lesson, idx) => {
      const takeCount = basePerLesson + (idx < remainder ? 1 : 0);
      const picked = shuffleArray(lesson.questions).slice(0, takeCount).map((q) => ({
        ...q,
        chapterId: chapter.id,
        chapterBadge: chapter.badge,
        chapterShortTitle: chapter.shortTitle,
        sourceLabel: `${lesson.code}: ${lesson.title}`,
        options: prepareOptions(q)
      }));
      sampled.push(...picked);
    });

    state.preparedQuestions = shuffleArray(sampled);
    beginQuizSession();
  }

  function launchFinalComprehensiveExam() {
    const typed = studentNameInput ? studentNameInput.value.trim() : '';
    if (typed && typed !== state.studentName) {
      persistName(typed);
    }

    state.activeQuizMode = 'final-comprehensive';
    state.baseQuizMode = 'final-comprehensive';
    state.activeLessonId = FINAL_EXAM_ID;
    state.baseQuizTitle = 'الاختبار الشامل النهائي (الفصول 1 إلى 5)';
    state.activeQuizTitle = state.baseQuizTitle;

    const PER_CHAPTER = 5;
    const sampled = [];

    Object.values(CHAPTERS).forEach((chapter) => {
      const lessons = shuffleArray(chapter.lessons);
      const chapterPicked = [];
      let round = 0;

      // Pick 5 balanced questions across different lessons within each chapter
      while (chapterPicked.length < PER_CHAPTER && round < 12) {
        for (let i = 0; i < lessons.length && chapterPicked.length < PER_CHAPTER; i++) {
          const lesson = lessons[i];
          const pool = shuffleArray(lesson.questions).filter(
            (q) => !chapterPicked.some((p) => p.prompt === q.prompt)
          );
          if (pool.length) {
            const q = pool[0];
            chapterPicked.push({
              ...q,
              chapterId: chapter.id,
              chapterBadge: chapter.badge,
              chapterShortTitle: chapter.shortTitle,
              sourceLabel: `${chapter.badge} • ${lesson.code}: ${lesson.title}`,
              options: prepareOptions(q)
            });
          }
        }
        round += 1;
      }

      sampled.push(...chapterPicked);
    });

    state.preparedQuestions = shuffleArray(sampled);
    beginQuizSession();
  }

  function launchWrongRetry() {
    const wrongItems = state.answersLog.filter((item) => !item.isCorrect && item.questionRef);
    if (!wrongItems.length) return;

    state.activeQuizMode = 'wrong-retry';
    state.activeQuizTitle = `مراجعة الأخطاء — ${state.baseQuizTitle}`;

    // Re-shuffle wrong questions & their options for genuine mastery check
    state.preparedQuestions = shuffleArray(wrongItems).map((item) => ({
      ...item.questionRef,
      options: prepareOptions(item.questionRef)
    }));

    beginQuizSession();
  }

  function beginQuizSession() {
    state.currentIndex = 0;
    state.score = 0;
    state.answered = false;
    state.answersLog = [];
    state.showAllReview = false;
    state.scoreSubmittedForRun = false;

    quizActiveTitle.textContent = state.activeQuizTitle;
    liveScoreBadge.textContent = 'النقاط: 0';
    if (quizBackBtnLabel) {
      quizBackBtnLabel.textContent = state.baseQuizMode === 'final-comprehensive' ? 'الرئيسية' : 'الدروس';
    }
    showScreen(quizScreen);
    startQuizTimer();
    renderQuestion();
  }

  /* ==================== QUIZ RENDER & INTERACTION ==================== */
  function renderQuestion() {
    const total = state.preparedQuestions.length;
    const q = state.preparedQuestions[state.currentIndex];
    state.answered = false;

    const currentNum = state.currentIndex + 1;
    questionCounter.textContent = `السؤال ${currentNum} من ${total}`;
    questionNumberLabel.textContent = `سؤال ${currentNum}`;
    progressBarContainer.setAttribute('aria-valuenow', String(currentNum));
    progressBarContainer.setAttribute('aria-valuemax', String(total));
    progressFill.style.width = `${(currentNum / total) * 100}%`;

    questionTypeBadge.textContent = q.type;
    questionTypeBadge.className = `question-type-tag ${q.typeClass}`;

    const showSource =
      state.activeQuizMode === 'comprehensive' ||
      state.activeQuizMode === 'final-comprehensive' ||
      (state.activeQuizMode === 'wrong-retry' &&
        (state.baseQuizMode === 'comprehensive' || state.baseQuizMode === 'final-comprehensive'));

    if (showSource && q.sourceLabel) {
      questionSourceTag.textContent = q.sourceLabel;
      questionSourceTag.classList.add('visible');
    } else {
      questionSourceTag.classList.remove('visible');
    }

    questionPrompt.innerHTML = q.prompt;

    feedbackBox.className = 'feedback-box';
    feedbackHeader.innerHTML = '';
    feedbackExplanation.innerHTML = '';
    nextQuestionBtn.classList.remove('visible');
    keyboardHint.textContent = 'اختر إجابة واحدة للتحقق الفوري';

    optionsContainer.innerHTML = '';
    const isTF = q.options.length === 2;

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.id = `option-${idx}`;

      const keyLabel = isTF ? (opt.id === 'true' ? '✓' : '✕') : ARABIC_LETTERS[idx];
      btn.innerHTML = `
        <span class="option-key" aria-hidden="true">${keyLabel}</span>
        <span class="option-content">${opt.html}</span>
        <span class="option-status-icon" aria-hidden="true"></span>
      `;

      btn.addEventListener('click', () => handleAnswer(idx));
      optionsContainer.appendChild(btn);
    });
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;

    const q = state.preparedQuestions[state.currentIndex];
    const chosenOpt = q.options[selectedIndex];
    const correctOpt = q.options.find((o) => o.isCorrect);
    const isCorrect = Boolean(chosenOpt.isCorrect);

    if (isCorrect) {
      state.score += 1;
      liveScoreBadge.textContent = `النقاط: ${state.score}`;
    }

    state.answersLog.push({
      number: state.currentIndex + 1,
      chapterId: q.chapterId || state.activeChapterId,
      chapterShortTitle: q.chapterShortTitle || '',
      sourceLabel: q.sourceLabel,
      prompt: q.prompt,
      selectedHtml: chosenOpt.html,
      correctHtml: correctOpt.html,
      explanation: q.explanation,
      isCorrect,
      questionRef: q
    });

    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const opt = q.options[idx];
      const statusEl = btn.querySelector('.option-status-icon');

      if (opt.isCorrect) {
        btn.classList.add('is-correct');
        statusEl.innerHTML = iconCheck();
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add('is-wrong');
        statusEl.innerHTML = iconCross();
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    feedbackBox.className = `feedback-box visible ${isCorrect ? 'correct' : 'wrong'}`;
    feedbackHeader.innerHTML = isCorrect
      ? `${iconCheck()} <span>إجابة صحيحة! أحسنت.</span>`
      : `${iconCross()} <span>إجابة غير صحيحة — الإجابة الصحيحة موضحة باللون الأخضر.</span>`;
    feedbackExplanation.innerHTML = `<strong>تفسير الحل:</strong> ${q.explanation}`;

    const isLast = state.currentIndex === state.preparedQuestions.length - 1;
    nextBtnLabel.textContent = isLast ? 'عرض النتيجة النهائية' : 'السؤال التالي';
    nextQuestionBtn.classList.add('visible');
    keyboardHint.textContent = isLast
      ? 'انتهت الأسئلة، اضغط لعرض نتيجتك النهائية'
      : 'اضغط «السؤال التالي» للمتابعة';
  }

  /* ==================== SHARE RESULT (CLIPBOARD + FALLBACK) ==================== */
  let shareResetTimer = null;

  function buildShareText() {
    const info = state.lastResultSummary;
    if (!info) return '';
    const durLabel = LB ? LB.formatDuration(info.durationSec) : '00:00';
    const lines = [
      `📊 نتيجة اختبار الرياضيات (الصف الثاني المتوسط)`,
      `👤 الطالب: ${info.studentName}`,
      `📚 ${info.quizTitle}`,
      `✅ الدرجة: ${info.correct} / ${info.total} (${info.percent}%)`,
      `⏱ وقت الحل: ${durLabel}`
    ];
    if (info.levelBadge) {
      lines.push(`🏅 المستوى: ${info.levelBadge}`);
    } else {
      lines.push(`⭐ التقدير: ${info.tierTitle}`);
    }
    return lines.join('\n');
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  async function handleShareResult() {
    const text = buildShareText();
    if (!text) return;
    const copied = await copyTextToClipboard(text);

    if (shareResetTimer) clearTimeout(shareResetTimer);

    shareResultBtn.classList.add('is-copied');
    shareResultLabel.textContent = copied ? '✓ تم نسخ النتيجة!' : 'تم تجهيز النتيجة';
    shareFeedbackToast.textContent = copied
      ? '✓ تم نسخ النتيجة بنجاح — يمكنك لصقها الآن في الواتساب أو إرسالها للمعلم.'
      : text;
    shareFeedbackToast.classList.add('visible');

    shareResetTimer = setTimeout(() => {
      shareResultBtn.classList.remove('is-copied');
      shareResultLabel.textContent = 'مشاركة النتيجة';
    }, 3000);
  }

  /* ==================== FINAL EXAM PER-CHAPTER ANALYTICS ==================== */
  function renderChapterAnalytics() {
    if (!chapterAnalyticsSection || !analyticsInsights || !chapterAnalyticsGrid) return;

    const statsByChapter = Object.values(CHAPTERS).map((chapter) => {
      const items = state.answersLog.filter((item) => item.chapterId === chapter.id);
      const total = items.length;
      const correct = items.filter((item) => item.isCorrect).length;
      const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
      return {
        id: chapter.id,
        badge: chapter.badge,
        shortTitle: chapter.shortTitle,
        correct,
        total,
        percent
      };
    });

    const maxPct = Math.max(...statsByChapter.map((s) => s.percent));
    const minPct = Math.min(...statsByChapter.map((s) => s.percent));

    const strongChapters = statsByChapter.filter((s) => s.percent >= 80 || (s.percent === maxPct && maxPct > 0));
    const weakChapters = statsByChapter.filter((s) => s.percent < 80 && s.percent === minPct);
    const anyUnder80 = statsByChapter.filter((s) => s.percent < 80);

    const strengthText = strongChapters.length
      ? `<strong>💪 نقاط القوة:</strong> أداؤك مميز جداً في ${strongChapters.map((s) => `«${s.shortTitle}»`).join('، ')}.`
      : `<strong>💪 نقاط القوة:</strong> لديك أساس قابل للنمو السريع مع القليل من المراجعة المركّزة.`;

    const focusText = anyUnder80.length
      ? `<strong>🎯 الفصل الذي يحتاج لمراجعة:</strong> يُنصح بمراجعة ${weakChapters.map((s) => `«${s.shortTitle}» (${s.correct}/${s.total})`).join('، ')} لرفع نسبتك الكلية.`
      : `<strong>🏆 توازن مذهل:</strong> حققت 80% فأكثر في جميع الفصول الخمسة دون أي فصل ضعيف!`;

    analyticsInsights.innerHTML = `
      <div class="insight-box strength">${strengthText}</div>
      <div class="insight-box focus">${focusText}</div>
    `;

    chapterAnalyticsGrid.innerHTML = statsByChapter.map((s) => {
      const statusClass = s.percent >= 80 ? 'strong' : (s.percent >= 60 ? 'mid' : 'weak');
      const statusLabel = s.percent >= 80 ? 'نقطة قوة' : (s.percent >= 60 ? 'جيد' : 'يحتاج مراجعة');
      return `
        <div class="analytics-chapter-card">
          <div class="analytics-chapter-top">
            <span class="analytics-chapter-name">${escapeHtml(s.shortTitle)}</span>
            <span class="analytics-tag ${statusClass}">${statusLabel}</span>
          </div>
          <div class="analytics-bar-row">
            <div class="analytics-track" aria-hidden="true">
              <div class="analytics-fill ${statusClass}" style="width: ${s.percent}%;"></div>
            </div>
            <span class="analytics-score-text" dir="ltr">${s.correct}/${s.total} (${s.percent}%)</span>
          </div>
        </div>
      `;
    }).join('');

    chapterAnalyticsSection.classList.add('visible');
  }

  /* ==================== RESULTS SCREEN ==================== */
  function renderResults() {
    stopQuizTimer();

    const total = state.preparedQuestions.length;
    const correct = state.score;
    const wrong = total - correct;
    const percent = Math.round((correct / total) * 100);
    const durationSec = Math.max(1, state.quizElapsedSeconds || 1);
    const durationFormatted = LB ? LB.formatDuration(durationSec) : '00:00';
    const isWrongRetry = state.activeQuizMode === 'wrong-retry';
    const isFinalExam = state.activeQuizMode === 'final-comprehensive';
    const isChapterExam = state.activeQuizMode === 'comprehensive';
    const displayStudentName = state.studentName || 'بطل الرياضيات';

    // Save best score only for full lessons, chapter exams & final exam
    if (!isWrongRetry) {
      persistBestScore(state.activeLessonId, correct, total);
      updateHomeProgress();
    }

    const levelTier = LB ? LB.getLevelTier(percent) : null;

    resultsQuizBadge.textContent = state.activeQuizTitle;
    if (resultsLevelBadge) {
      if (isFinalExam && levelTier) {
        resultsLevelBadge.textContent = `المستوى: ${levelTier.badge}`;
        resultsLevelBadge.className = `results-level-badge visible level-${levelTier.id}`;
      } else {
        resultsLevelBadge.textContent = '';
        resultsLevelBadge.className = 'results-level-badge';
      }
    }

    if (state.baseQuizMode === 'final-comprehensive') {
      resultsToChapterLabel.textContent = '🏆 داش بورد الأقوى (التصنيف العام)';
    } else {
      resultsToChapterLabel.textContent = getActiveChapter().returnLabel;
    }

    resultsStudentGreeting.textContent = `الطالب / الطالبة: ${displayStudentName}`;
    scorePercent.textContent = `${percent}%`;
    scoreFractionLabel.textContent = `${correct} / ${total}`;
    metricTotal.textContent = `${correct} / ${total}`;
    metricCorrect.textContent = String(correct);
    metricWrong.textContent = String(wrong);
    if (metricDuration) {
      metricDuration.textContent = durationFormatted;
    }

    let titleText = '';
    let msgText = '';
    let ringColor = '#059669';

    if (isFinalExam && levelTier) {
      titleText = `مستواك: ${levelTier.title}`;
      msgText = `${levelTier.shortDesc} (أنهيت الاختبار الشامل النهائي في ${LB.formatDurationArabic(durationSec)}).`;
      ringColor = percent >= 85 ? '#059669' : (percent >= 75 ? '#1e4d7b' : '#d97706');
    } else if (isWrongRetry && percent === 100) {
      titleText = 'أحسنت! أتقنت جميع الأخطاء';
      msgText = `ممتاز يا ${displayStudentName}! صحّحت جميع الأسئلة التي أخطأت فيها سابقاً بنجاح تام.`;
      ringColor = '#059669';
    } else if (percent === 100) {
      titleText = 'درجة كاملة! إتقان رائع';
      msgText = `ما شاء الله يا ${displayStudentName}! أتقنت «${state.activeQuizTitle}» بنسبة 100% دون أي خطأ.`;
      ringColor = '#059669';
    } else if (percent >= 80) {
      titleText = 'ممتاز جداً! أداء متميز';
      msgText = `رائع يا ${displayStudentName}! مستواك ممتاز، راجع الملاحظات البسيطة أدناه لتصل للدرجة الكاملة.`;
      ringColor = '#059669';
    } else if (percent >= 60) {
      titleText = 'جيد جداً! إلى الأمام';
      msgText = `أداء جيد يا ${displayStudentName}! مراجعة الأسئلة التي أخطأت فيها ستثبت القواعد في ذهنك بسهولة.`;
      ringColor = '#1e4d7b';
    } else {
      titleText = 'بداية جيدة للتعلم!';
      msgText = `لا تقلق يا ${displayStudentName}، راجع شروحات الحل أدناه ثم أعد المحاولة وستلاحظ فرقاً كبيراً.`;
      ringColor = '#d97706';
    }

    resultsTitle.textContent = titleText;
    resultsMessage.textContent = msgText;

    if (retryModeNote) {
      retryModeNote.classList.toggle('visible', isWrongRetry);
    }

    // Per-chapter analytics only for Final Comprehensive Exam
    if (isFinalExam) {
      renderChapterAnalytics();
    } else if (chapterAnalyticsSection) {
      chapterAnalyticsSection.classList.remove('visible');
    }

    const activeChapter = getActiveChapter();
    const chapterShortTitle = activeChapter.shortTitle || '';
    const chapterName = chapterShortTitle.replace(/^الفصل [^:]+:\s*/, '') || chapterShortTitle;
    const leaderboardBoardId = isFinalExam ? FINAL_EXAM_ID : (isChapterExam ? activeChapter.examId : null);

    state.lastResultSummary = {
      studentName: state.studentName || '',
      quizTitle: state.activeQuizTitle,
      quizMode: state.activeQuizMode,
      chapterShortTitle,
      chapterName,
      correct,
      total,
      percent,
      durationSec,
      levelBadge: isFinalExam && levelTier ? levelTier.badge : '',
      tierTitle: titleText,
      leaderboardBoardId
    };

    // Leaderboard registration box for Chapter Exam & Final Comprehensive Exam
    if (leaderboardSubmitCard) {
      if (leaderboardBoardId && LB) {
        leaderboardSubmitCard.classList.add('visible');
        updateBackendBadge(lbSubmitBackendNote);
        if (lbSubmitHeading) {
          lbSubmitHeading.textContent = isFinalExam
            ? '🏆 سجّل نتيجتك في داش بورد الأقوى (التصنيف العام)'
            : `🏆 سجّل نتيجتك في لوحة شرف ${activeChapter.badge}`;
        }
        if (lbViewBoardLabel) {
          lbViewBoardLabel.textContent = isFinalExam ? 'عرض داش بورد الأقوى' : 'عرض لوحة شرف الفصل';
        }
        if (lbNicknameInput) {
          lbNicknameInput.value = state.studentName || '';
          lbNicknameInput.classList.remove('invalid');
          lbNicknameInput.disabled = false;
        }
        if (lbSubmitBtn) {
          lbSubmitBtn.disabled = false;
          lbSubmitBtn.querySelector('span').textContent = 'حفظ النتيجة في لوحة الشرف';
        }
        if (lbSubmitStatus) {
          lbSubmitStatus.textContent = '';
          lbSubmitStatus.classList.remove('is-error');
        }
      } else {
        leaderboardSubmitCard.classList.remove('visible');
      }
    }

    // Show "Get Certificate" CTA for Final Exam, any Chapter Comprehensive Exam, OR Lesson with >= 80%
    const isCertificateEligible =
      isFinalExam ||
      isChapterExam ||
      (state.activeQuizMode === 'lesson' && percent >= 80);
    if (getCertificateBtn) {
      getCertificateBtn.classList.toggle('btn-hidden', !isCertificateEligible);
    }

    // Show or hide "Retry Wrong Questions Only" button
    if (wrong > 0) {
      retryWrongBtn.classList.remove('btn-hidden');
      retryWrongLabel.textContent = `إعادة حل الأسئلة الخاطئة فقط (${wrong})`;
    } else {
      retryWrongBtn.classList.add('btn-hidden');
    }

    restartQuizLabel.textContent = isWrongRetry ? 'إعادة الاختبار الكامل' : 'إعادة الاختبار';
    shareResultBtn.classList.remove('is-copied');
    shareResultLabel.textContent = 'مشاركة النتيجة';
    shareFeedbackToast.classList.remove('visible');

    const circumference = 2 * Math.PI * 54;
    scoreRingProgress.style.stroke = ringColor;
    scoreRingProgress.style.strokeDashoffset = String(circumference);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scoreRingProgress.style.strokeDashoffset = String(circumference * (1 - percent / 100));
      });
    });

    renderReviewTable();
    showScreen(resultsScreen);
  }

  function renderReviewTable() {
    const total = state.answersLog.length;
    const wrongAnswers = state.answersLog.filter((item) => !item.isCorrect);
    const hasMistakes = wrongAnswers.length > 0;

    perfectBannerText.textContent = `ما شاء الله! لم ترتكب أي أخطاء — جميع إجاباتك الـ ${total} صحيحة بالكامل.`;

    if (!hasMistakes && !state.showAllReview) {
      reviewHeading.textContent = 'مراجعة الأخطاء';
      perfectBanner.style.display = 'flex';
      reviewTableWrap.style.display = 'none';
      toggleReviewModeBtn.textContent = `عرض جميع الإجابات (${total})`;
      return;
    }

    perfectBanner.style.display = hasMistakes ? 'none' : 'flex';
    reviewTableWrap.style.display = 'block';

    const listToRender = state.showAllReview ? state.answersLog : wrongAnswers;
    reviewHeading.textContent = state.showAllReview
      ? `مراجعة جميع الأسئلة (${total})`
      : `مراجعة الأسئلة التي أخطأت فيها (${wrongAnswers.length})`;

    toggleReviewModeBtn.textContent = state.showAllReview
      ? (hasMistakes ? `عرض الأخطاء فقط (${wrongAnswers.length})` : 'إخفاء الجدول')
      : `عرض جميع الأسئلة (${total})`;

    reviewTbody.innerHTML = '';
    const showSourceLabel = state.baseQuizMode === 'comprehensive' || state.baseQuizMode === 'final-comprehensive';
    listToRender.forEach((item) => {
      const tr = document.createElement('tr');
      const userPillClass = item.isCorrect ? 'correct' : 'wrong';
      const sourceHtml = showSourceLabel
        ? `<span class="review-lesson-mini">${item.sourceLabel}</span><br />`
        : '';

      tr.innerHTML = `
        <td data-label="السؤال وتفسير الحل">
          ${sourceHtml}
          <div><strong>س${item.number}:</strong> ${item.prompt}</div>
          <span class="review-exp"><strong>الشرح:</strong> ${item.explanation}</span>
        </td>
        <td data-label="إجابتك">
          <span class="ans-pill ${userPillClass}">${item.selectedHtml}</span>
        </td>
        <td data-label="الإجابة الصحيحة">
          <span class="ans-pill correct">${item.correctHtml}</span>
        </td>
      `;
      reviewTbody.appendChild(tr);
    });
  }

  /* ==================== EVENTS ==================== */
  brandHomeBtn.addEventListener('click', () => {
    updateHomeProgress();
    showScreen(homeScreen);
  });

  if (topbarLeaderboardBtn) {
    topbarLeaderboardBtn.addEventListener('click', () => {
      openGlobalLeaderboard(FINAL_EXAM_ID);
    });
  }

  if (startFinalExamBtn) {
    startFinalExamBtn.addEventListener('click', () => {
      launchFinalComprehensiveExam();
    });
  }

  if (openGlobalLeaderboardBtn) {
    openGlobalLeaderboardBtn.addEventListener('click', () => {
      openGlobalLeaderboard(FINAL_EXAM_ID);
    });
  }

  topbarEditNameBtn.addEventListener('click', () => {
    showScreen(homeScreen);
    studentNameInput.focus();
    studentNameInput.select();
  });

  homeNameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const trimmed = studentNameInput.value.trim();
    if (!trimmed) {
      studentNameInput.classList.add('invalid');
      homeNameStatus.style.color = 'var(--rose-700)';
      homeNameStatus.textContent = 'يرجى كتابة اسم الطالب قبل الحفظ.';
      studentNameInput.focus();
      return;
    }
    studentNameInput.classList.remove('invalid');
    persistName(trimmed);
    homeNameStatus.style.color = 'var(--emerald-700)';
    homeNameStatus.textContent = `تم حفظ الاسم بنجاح — مرحباً يا ${trimmed}! اختر أحد الفصول المتاحة للبدء.`;
  });

  studentNameInput.addEventListener('input', () => {
    if (studentNameInput.value.trim()) {
      studentNameInput.classList.remove('invalid');
    }
  });

  function bindChapterCard(cardEl, chapterId) {
    if (!cardEl) return;
    cardEl.addEventListener('click', () => {
      const typed = studentNameInput.value.trim();
      if (typed && typed !== state.studentName) persistName(typed);
      openChapter(chapterId);
    });
    cardEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cardEl.click();
      }
    });
  }

  bindChapterCard(chapter1Card, 'chapter-1');
  bindChapterCard(chapter2Card, 'chapter-2');
  bindChapterCard(chapter3Card, 'chapter-3');
  bindChapterCard(chapter4Card, 'chapter-4');
  bindChapterCard(chapter5Card, 'chapter-5');

  backToHomeBtn.addEventListener('click', () => {
    updateHomeProgress();
    showScreen(homeScreen);
  });

  chapterNamePrompt.addEventListener('submit', (e) => {
    e.preventDefault();
    const trimmed = chapterNameInput.value.trim();
    if (!trimmed) {
      chapterNameInput.classList.add('invalid');
      chapterNameError.textContent = 'يرجى إدخال اسم الطالب للمتابعة.';
      chapterNameInput.focus();
      return;
    }
    chapterNameInput.classList.remove('invalid');
    chapterNameError.textContent = '';
    persistName(trimmed);
    const fn = state.pendingAction;
    state.pendingAction = null;
    if (typeof fn === 'function') fn();
  });

  comprehensiveExamBtn.addEventListener('click', () => {
    requestLaunch(() => launchComprehensiveExam());
  });

  if (chapterLeaderboardJumpBtn && chapterLeaderboardSection) {
    chapterLeaderboardJumpBtn.addEventListener('click', () => {
      chapterLeaderboardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  quizBackChapterBtn.addEventListener('click', () => {
    if (state.baseQuizMode === 'final-comprehensive') {
      updateHomeProgress();
      showScreen(homeScreen);
    } else {
      openChapter(state.activeChapterId);
    }
  });

  nextQuestionBtn.addEventListener('click', () => {
    if (state.currentIndex < state.preparedQuestions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      renderResults();
    }
  });

  toggleReviewModeBtn.addEventListener('click', () => {
    state.showAllReview = !state.showAllReview;
    renderReviewTable();
  });

  if (leaderboardSubmitForm) {
    leaderboardSubmitForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.scoreSubmittedForRun || !state.lastResultSummary || !LB) return;

      const boardId = state.lastResultSummary.leaderboardBoardId;
      const nickname = lbNicknameInput ? lbNicknameInput.value.trim() : '';
      if (!nickname) {
        if (lbNicknameInput) {
          lbNicknameInput.classList.add('invalid');
          lbNicknameInput.focus();
        }
        if (lbSubmitStatus) {
          lbSubmitStatus.textContent = 'يرجى كتابة اسمك أو اسمك المستعار لتسجيل النتيجة.';
          lbSubmitStatus.classList.add('is-error');
        }
        return;
      }

      if (lbNicknameInput) lbNicknameInput.classList.remove('invalid');
      if (lbSubmitBtn) {
        lbSubmitBtn.disabled = true;
        lbSubmitBtn.querySelector('span').textContent = 'جاري الحفظ...';
      }

      try {
        persistName(nickname);
        resultsStudentGreeting.textContent = `الطالب / الطالبة: ${nickname}`;
        state.lastResultSummary.studentName = nickname;

        const res = await LB.submitScore(boardId, {
          name: nickname,
          score: state.lastResultSummary.correct,
          total: state.lastResultSummary.total,
          durationSec: state.lastResultSummary.durationSec,
          quizTitle: state.lastResultSummary.quizTitle
        });

        state.scoreSubmittedForRun = true;
        updateBackendBadge(lbSubmitBackendNote);

        const rankPart = res.rank ? ` — ترتيبك الحالي: المركز #${res.rank}` : '';
        if (lbSubmitBtn) {
          lbSubmitBtn.querySelector('span').textContent = '✓ تم التسجيل في لوحة الشرف';
        }
        if (lbNicknameInput) lbNicknameInput.disabled = true;
        if (lbSubmitStatus) {
          lbSubmitStatus.classList.remove('is-error');
          lbSubmitStatus.textContent = `✓ تم حفظ نتيجتك بنجاح في لوحة الشرف${rankPart}!`;
        }
      } catch (err) {
        if (lbSubmitBtn) {
          lbSubmitBtn.disabled = false;
          lbSubmitBtn.querySelector('span').textContent = 'حفظ النتيجة في لوحة الشرف';
        }
        if (lbSubmitStatus) {
          lbSubmitStatus.classList.add('is-error');
          lbSubmitStatus.textContent = (err && err.message) || 'تعذّر حفظ النتيجة، حاول مرة أخرى.';
        }
      }
    });
  }

  if (lbViewBoardBtn) {
    lbViewBoardBtn.addEventListener('click', () => {
      const boardId = (state.lastResultSummary && state.lastResultSummary.leaderboardBoardId) || FINAL_EXAM_ID;
      if (boardId === FINAL_EXAM_ID) {
        openGlobalLeaderboard(FINAL_EXAM_ID);
      } else {
        openChapter(state.activeChapterId);
        setTimeout(() => {
          if (chapterLeaderboardSection) {
            chapterLeaderboardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
      }
    });
  }

  if (getCertificateBtn) {
    getCertificateBtn.addEventListener('click', () => {
      if (!state.lastResultSummary || !global.MathQuiz || !global.MathQuiz.certificate) return;
      global.MathQuiz.certificate.open(state.lastResultSummary, (updatedName) => {
        if (updatedName && updatedName !== state.studentName) {
          persistName(updatedName);
          resultsStudentGreeting.textContent = `الطالب / الطالبة: ${updatedName}`;
        }
        if (state.lastResultSummary) {
          state.lastResultSummary.studentName = updatedName;
        }
      });
    });
  }

  retryWrongBtn.addEventListener('click', () => {
    launchWrongRetry();
  });

  shareResultBtn.addEventListener('click', () => {
    handleShareResult();
  });

  restartQuizBtn.addEventListener('click', () => {
    if (state.baseQuizMode === 'final-comprehensive') {
      launchFinalComprehensiveExam();
    } else if (state.baseQuizMode === 'comprehensive') {
      launchComprehensiveExam();
    } else {
      launchLessonQuiz(state.activeLessonId);
    }
  });

  resultsToChapterBtn.addEventListener('click', () => {
    if (state.baseQuizMode === 'final-comprehensive') {
      openGlobalLeaderboard(FINAL_EXAM_ID);
    } else {
      openChapter(state.activeChapterId);
    }
  });

  resultsToHomeBtn.addEventListener('click', () => {
    updateHomeProgress();
    showScreen(homeScreen);
  });

  if (lbBackHomeBtn) {
    lbBackHomeBtn.addEventListener('click', () => {
      updateHomeProgress();
      showScreen(homeScreen);
    });
  }

  if (lbStartFinalExamBtn) {
    lbStartFinalExamBtn.addEventListener('click', () => {
      launchFinalComprehensiveExam();
    });
  }

  if (lbBoardTabs) {
    lbBoardTabs.querySelectorAll('.lb-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const boardId = btn.getAttribute('data-board-id');
        if (boardId) openGlobalLeaderboard(boardId);
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!quizScreen.classList.contains('active')) return;
    if (e.key === 'Enter' && state.answered && document.activeElement !== nextQuestionBtn) {
      e.preventDefault();
      nextQuestionBtn.click();
    }
  });

  /* ==================== INIT ==================== */
  syncStudentUI();
  updateHomeProgress();
})(window);
