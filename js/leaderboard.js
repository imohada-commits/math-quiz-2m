/* ============================================================================
 * Competitive Leaderboards & Level Tier Engine — لوحات الشرف وتحديد المستوى
 * ============================================================================
 * يدعم العمل الفوري عبر localStorage (وضع احتياطي آمن بدون أخطاء)
 * وجاهز بالكامل للربط السحابي مع Firebase Firestore بمجرد إدخال مفاتيح مشروعك أدناه.
 *
 * خطوات تفعيل Firebase Firestore لاحقاً (مجاني عبر Spark Plan):
 * 1. أنشئ مشروعاً جديداً في: https://console.firebase.google.com
 * 2. من القائمة الجانبية اختر: Build -> Firestore Database -> Create database
 * 3. من إعدادات المشروع (Project Settings) أضف تطبيق ويب (</>) وانسخ قيم firebaseConfig
 * 4. الصق المفاتيح في كائن firebaseConfig أدناه وغيّر FIREBASE_ENABLED إلى true
 * 5. في تبويب Rules داخل Firestore، أنشئ قاعدة لمجموعة "leaderboards" تسمح بالقراءة
 *    والإضافة مع التحقق من صحة الحقول، وتأكد من إنشاء الفهرس المركب (Composite Index)
 *    للحقول: boardId (Asc), score (Desc), durationSec (Asc) عند أول استعلام.
 */
(function (global) {
  'use strict';

  /* ==================== FIREBASE CONFIGURATION (ضع مفاتيحك هنا لاحقاً) ==================== */
  const FIREBASE_ENABLED = true;
  const firebaseConfig = {
    apiKey: 'AIzaSyCa1x4fmApqvTRTgQ5TK4Asz10ITcGFqTs',
    authDomain: 'math-quiz-2m.firebaseapp.com',
    projectId: 'math-quiz-2m',
    storageBucket: 'math-quiz-2m.firebasestorage.app',
    messagingSenderId: '102435409921',
    appId: '1:102435409921:web:f3a27a2001a66467987000'
  };
  const FIRESTORE_COLLECTION = 'leaderboards';
  /* ======================================================================================== */

  const LOCAL_STORAGE_KEY = 'math2m_leaderboards_v1';
  const TOP_LIMIT = 10;

  let firebaseInitPromise = null;
  let firestoreApi = null;
  let activeBackend = 'local'; // 'firestore' | 'local'

  function isFirebaseConfigured() {
    return (
      FIREBASE_ENABLED === true &&
      Boolean(firebaseConfig.apiKey) &&
      firebaseConfig.apiKey !== 'YOUR_API_KEY' &&
      Boolean(firebaseConfig.projectId) &&
      firebaseConfig.projectId !== 'YOUR_PROJECT_ID'
    );
  }

  async function ensureFirestore() {
    if (!isFirebaseConfigured()) {
      activeBackend = 'local';
      return null;
    }
    if (firestoreApi) return firestoreApi;
    if (!firebaseInitPromise) {
      firebaseInitPromise = (async () => {
        try {
          const [appMod, fsMod] = await Promise.all([
            import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
            import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js')
          ]);
          const app = appMod.getApps().length
            ? appMod.getApp()
            : appMod.initializeApp(firebaseConfig);
          const db = fsMod.getFirestore(app);
          firestoreApi = { db, fsMod };
          activeBackend = 'firestore';
          return firestoreApi;
        } catch (err) {
          console.warn('[MathQuiz Leaderboard] تعذّر الاتصال بـ Firebase، تم التبديل تلقائياً إلى الوضع المحلي (localStorage):', err);
          activeBackend = 'local';
          return null;
        }
      })();
    }
    return firebaseInitPromise;
  }

  /* ==================== LEVEL TIERS & FORMATTING HELPERS ==================== */
  function getLevelTier(percent) {
    const p = Number(percent) || 0;
    if (p >= 95) {
      return {
        id: 'legend',
        title: 'أسطورة الرياضيات',
        badge: '🏆 أسطورة الرياضيات',
        icon: '🏆',
        shortDesc: 'أداء استثنائي في القمة! إتقان متكامل لجميع فصول المنهج.'
      };
    }
    if (p >= 85) {
      return {
        id: 'genius',
        title: 'عبقري',
        badge: '🧠 عبقري',
        icon: '🧠',
        shortDesc: 'مستوى عبقري ومبهر في أغلب مهارات الصف الثاني المتوسط.'
      };
    }
    if (p >= 75) {
      return {
        id: 'distinguished',
        title: 'متميز',
        badge: '⭐ متميز',
        icon: '⭐',
        shortDesc: 'مستوى متميز وقوي — مراجعة بسيطة ستوصلك إلى فئة العباقرة.'
      };
    }
    return {
      id: 'diligent',
      title: 'مجتهد',
      badge: '📘 مجتهد',
      icon: '📘',
      shortDesc: 'بداية جيدة وطموح رائع — راجع الفصول المقترحة أدناه وستحقق قفزة كبيرة.'
    };
  }

  function formatDuration(totalSeconds) {
    const sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function formatDurationArabic(totalSeconds) {
    const sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    if (mins === 0) return `${rem} ثانية`;
    if (rem === 0) return mins === 1 ? 'دقيقة واحدة' : `${mins} د`;
    return `${mins} د ${rem} ث`;
  }

  function formatShortDate(ts) {
    const d = ts ? new Date(ts) : new Date();
    try {
      return new Intl.DateTimeFormat('ar-SA', {
        calendar: 'gregory',
        numberingSystem: 'latn',
        day: 'numeric',
        month: 'short'
      }).format(d);
    } catch (_) {
      return `${d.getDate()}/${d.getMonth() + 1}`;
    }
  }

  function sortEntries(entries) {
    return entries.slice().sort((a, b) => {
      if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
      if ((b.percent || 0) !== (a.percent || 0)) return (b.percent || 0) - (a.percent || 0);
      if ((a.durationSec || 0) !== (b.durationSec || 0)) return (a.durationSec || 0) - (b.durationSec || 0);
      return (a.createdAt || 0) - (b.createdAt || 0);
    });
  }

  /* ==================== LOCALSTORAGE FALLBACK STORE ==================== */
  function readLocalStore() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeLocalStore(store) {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function saveLocalEntry(boardId, entry) {
    const store = readLocalStore();
    const list = Array.isArray(store[boardId]) ? store[boardId] : [];
    list.push(entry);
    const ranked = sortEntries(list).slice(0, 50);
    store[boardId] = ranked;
    writeLocalStore(store);
    const rankIndex = ranked.findIndex((item) => item.id === entry.id);
    return {
      entries: ranked.slice(0, TOP_LIMIT),
      rank: rankIndex >= 0 ? rankIndex + 1 : null,
      backend: 'local'
    };
  }

  function getLocalTop(boardId, limitCount) {
    const store = readLocalStore();
    const list = Array.isArray(store[boardId]) ? store[boardId] : [];
    return sortEntries(list).slice(0, limitCount || TOP_LIMIT);
  }

  /* ==================== PUBLIC ASYNC API ==================== */
  async function submitScore(boardId, payload) {
    const cleanName = String((payload && payload.name) || '').trim().slice(0, 48);
    if (!boardId || !cleanName) {
      throw new Error('يرجى إدخال اسم الطالب أو الاسم المستعار.');
    }

    const total = Math.max(1, Number(payload.total) || 1);
    const score = Math.max(0, Math.min(total, Number(payload.score) || 0));
    const percent = Math.round((score / total) * 100);
    const durationSec = Math.max(1, Math.round(Number(payload.durationSec) || 1));
    const tier = getLevelTier(percent);
    const now = Date.now();
    const entry = {
      id: `${now}_${Math.random().toString(36).slice(2, 8)}`,
      boardId,
      name: cleanName,
      score,
      total,
      percent,
      durationSec,
      levelId: tier.id,
      levelTitle: tier.title,
      quizTitle: String(payload.quizTitle || ''),
      createdAt: now
    };

    const api = await ensureFirestore();
    if (api) {
      try {
        const { db, fsMod } = api;
        await fsMod.addDoc(fsMod.collection(db, FIRESTORE_COLLECTION), {
          boardId: entry.boardId,
          name: entry.name,
          score: entry.score,
          total: entry.total,
          percent: entry.percent,
          durationSec: entry.durationSec,
          levelId: entry.levelId,
          levelTitle: entry.levelTitle,
          quizTitle: entry.quizTitle,
          createdAt: entry.createdAt,
          serverCreatedAt: fsMod.serverTimestamp()
        });
        const top = await getTopScores(boardId, TOP_LIMIT);
        const rankIdx = top.findIndex(
          (item) => item.name === entry.name && item.score === entry.score && item.durationSec === entry.durationSec
        );
        return {
          entry,
          entries: top,
          rank: rankIdx >= 0 ? rankIdx + 1 : null,
          backend: 'firestore'
        };
      } catch (err) {
        console.warn('[MathQuiz Leaderboard] فشل الحفظ في Firestore، سيتم الحفظ محلياً كبديل:', err);
        activeBackend = 'local';
      }
    }

    const localRes = saveLocalEntry(boardId, entry);
    return {
      entry,
      entries: localRes.entries,
      rank: localRes.rank,
      backend: 'local'
    };
  }

  async function getTopScores(boardId, limitCount) {
    const maxItems = limitCount || TOP_LIMIT;
    const api = await ensureFirestore();
    if (api) {
      try {
        const { db, fsMod } = api;
        const q = fsMod.query(
          fsMod.collection(db, FIRESTORE_COLLECTION),
          fsMod.where('boardId', '==', boardId),
          fsMod.orderBy('score', 'desc'),
          fsMod.orderBy('durationSec', 'asc'),
          fsMod.limit(maxItems)
        );
        const snapshot = await fsMod.getDocs(q);
        const docs = [];
        snapshot.forEach((doc) => {
          const d = doc.data() || {};
          docs.push({
            id: doc.id,
            boardId: d.boardId || boardId,
            name: d.name || 'طالب متميز',
            score: Number(d.score) || 0,
            total: Number(d.total) || 15,
            percent: typeof d.percent === 'number' ? d.percent : Math.round(((Number(d.score) || 0) / Math.max(1, Number(d.total) || 15)) * 100),
            durationSec: Number(d.durationSec) || 0,
            levelId: d.levelId || getLevelTier(d.percent).id,
            levelTitle: d.levelTitle || getLevelTier(d.percent).title,
            quizTitle: d.quizTitle || '',
            createdAt: Number(d.createdAt) || Date.now()
          });
        });
        return sortEntries(docs).slice(0, maxItems);
      } catch (err) {
        console.warn('[MathQuiz Leaderboard] تعذّر جلب النتائج من Firestore، عرض النتائج المحلية:', err);
        activeBackend = 'local';
      }
    }
    return getLocalTop(boardId, maxItems);
  }

  function getBackendInfo() {
    if (activeBackend === 'firestore') {
      return {
        mode: 'firestore',
        label: 'متصل سحابياً بـ Firebase Firestore',
        shortLabel: 'Firebase مباشر'
      };
    }
    return {
      mode: 'local',
      label: 'وضع التخزين المحلي المؤقت (جاهز للربط مع Firebase)',
      shortLabel: 'تخزين محلي (جاهز لـ Firebase)'
    };
  }

  global.MathQuiz = global.MathQuiz || {};
  global.MathQuiz.leaderboard = {
    FINAL_BOARD_ID: 'final-comprehensive',
    TOP_LIMIT,
    getLevelTier,
    formatDuration,
    formatDurationArabic,
    formatShortDate,
    submitScore,
    getTopScores,
    getBackendInfo,
    isFirebaseConfigured
  };
})(window);
