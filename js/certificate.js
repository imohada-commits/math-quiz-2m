/* ============================================================================
 * Certificate of Completion Engine — شهادة الإتمام (100% Client-Side)
 * ============================================================================
 * - نافذة أنيقة لإدخال الاسم الكامل والصف (اختيارياً)
 * - رسم الشهادة مباشرة على HTML5 Canvas بدقة عالية (1600×1130) لتحميلها كصورة PNG
 * - تجهيز نسخة طباعة متجهية مخصصة (@media print) للطباعة أو الحفظ كـ PDF
 */
(function (global) {
  'use strict';

  const STORAGE_CLASS_KEY = 'math2m_student_class';
  const CANVAS_WIDTH = 1600;
  const CANVAS_HEIGHT = 1130;

  let currentContext = null;
  let onNameSyncCallback = null;
  let toastTimer = null;

  function loadSavedClass() {
    try {
      return localStorage.getItem(STORAGE_CLASS_KEY) || '';
    } catch (_) {
      return '';
    }
  }

  function saveClass(className) {
    try {
      if (className) {
        localStorage.setItem(STORAGE_CLASS_KEY, className);
      } else {
        localStorage.removeItem(STORAGE_CLASS_KEY);
      }
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function formatArabicDate(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    try {
      return new Intl.DateTimeFormat('ar-SA', {
        calendar: 'gregory',
        numberingSystem: 'latn',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(d);
    } catch (_) {
      const months = [
        'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
      ];
      return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
    }
  }

  function getCertificateRating(percent) {
    if (percent === 100) return 'ممتاز — إتقان تام';
    if (percent >= 90) return 'ممتاز مرتفع';
    if (percent >= 80) return 'ممتاز';
    if (percent >= 70) return 'جيد جداً';
    if (percent >= 60) return 'جيد';
    return 'إتمام ومثابرة';
  }

  function getMotivationalPhrase(percent) {
    if (percent === 100) return 'أحسنت يا بطل الرياضيات! إتقان كامل ودرجة مشرّفة';
    if (percent >= 80) return 'أحسنت يا بطل الرياضيات! واصل تميزك وتألقك';
    return 'أحسنت يا بطل الرياضيات! خطوة رائعة نحو التفوق';
  }

  function sanitizeFilename(text) {
    return String(text || 'شهادة-إتمام')
      .replace(/[\\/:*?"<>|]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 60);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ==================== CANVAS DRAWING HELPERS ==================== */
  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawCornerOrnament(ctx, cx, cy, flipX, flipY) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(flipX, flipY);

    // Outer L-accent in gold
    ctx.strokeStyle = '#C9962B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 56);
    ctx.lineTo(0, 0);
    ctx.lineTo(56, 0);
    ctx.stroke();

    // Inner nested geometric bracket in emerald-teal
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(12, 42);
    ctx.lineTo(12, 12);
    ctx.lineTo(42, 12);
    ctx.stroke();

    // Diamond accent at corner vertex
    ctx.fillStyle = '#C9962B';
    ctx.beginPath();
    ctx.moveTo(12, 4);
    ctx.lineTo(20, 12);
    ctx.lineTo(12, 20);
    ctx.lineTo(4, 12);
    ctx.closePath();
    ctx.fill();

    // Small navy dot inside
    ctx.fillStyle = '#0F2942';
    ctx.beginPath();
    ctx.arc(26, 26, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawOfficialSeal(ctx, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);

    // Subtle soft shadow behind medallion
    ctx.shadowColor = 'rgba(15, 41, 66, 0.16)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;

    // Serrated gold outer seal (20 points)
    const spikes = 20;
    const outerR = 56;
    const innerR = 49;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const goldGrad = ctx.createLinearGradient(-outerR, -outerR, outerR, outerR);
    goldGrad.addColorStop(0, '#E9C46A');
    goldGrad.addColorStop(0.5, '#C9962B');
    goldGrad.addColorStop(1, '#9E6F16');
    ctx.fillStyle = goldGrad;
    ctx.fill();

    ctx.shadowColor = 'transparent';

    // Inner deep navy disc
    ctx.beginPath();
    ctx.arc(0, 0, 41, 0, Math.PI * 2);
    ctx.fillStyle = '#0F2942';
    ctx.fill();

    // Thin inner gold ring
    ctx.beginPath();
    ctx.arc(0, 0, 35, 0, Math.PI * 2);
    ctx.strokeStyle = '#E9C46A';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Top 5-point star
    ctx.fillStyle = '#E9C46A';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 10 : 4.5;
      const angle = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r - 12;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // "مُعتمد" label inside seal
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ECFDF5';
    ctx.font = '700 17px "IBM Plex Sans Arabic", "Tajawal", sans-serif';
    ctx.fillText('مُعتمد', 0, 14);

    ctx.restore();
  }

  function wrapCanvasText(ctx, text, maxWidth, maxLines) {
    const words = String(text || '').trim().split(/\s+/);
    const lines = [];
    let current = '';

    for (let i = 0; i < words.length; i++) {
      const test = current ? `${current} ${words[i]}` : words[i];
      if (ctx.measureText(test).width <= maxWidth || !current) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
        if (lines.length === maxLines - 1) {
          const rest = words.slice(i).join(' ');
          lines.push(rest);
          return lines;
        }
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function fitFontSize(ctx, text, weight, family, startSize, minSize, maxWidth) {
    let size = startSize;
    while (size > minSize) {
      ctx.font = `${weight} ${size}px ${family}`;
      if (ctx.measureText(text).width <= maxWidth) break;
      size -= 2;
    }
    return size;
  }

  /* ==================== HIGH-RES CANVAS CERTIFICATE RENDERER ==================== */
  async function renderCertificateToCanvas(canvas, data) {
    if (!canvas || !data) return;

    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (_) {
        // Proceed with available system/web fonts
      }
    }

    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const FONT_DISPLAY = '"Tajawal", "IBM Plex Sans Arabic", sans-serif';
    const FONT_BODY = '"IBM Plex Sans Arabic", "Tajawal", sans-serif';

    ctx.save();

    // 1. Warm Academic Parchment Background
    const bgGrad = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    bgGrad.addColorStop(0, '#FFFDF8');
    bgGrad.addColorStop(0.5, '#FFFFFF');
    bgGrad.addColorStop(1, '#F6F3EA');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Subtle radial highlight in center
    const glow = ctx.createRadialGradient(800, 460, 60, 800, 540, 680);
    glow.addColorStop(0, 'rgba(201, 150, 43, 0.05)');
    glow.addColorStop(0.65, 'rgba(5, 150, 105, 0.02)');
    glow.addColorStop(1, 'rgba(15, 41, 66, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Subtle top & bottom navy decorative bands inside border
    ctx.fillStyle = 'rgba(15, 41, 66, 0.025)';
    ctx.fillRect(58, 58, CANVAS_WIDTH - 116, 152);

    // Faint watermark Q emblem in center
    ctx.save();
    ctx.fillStyle = 'rgba(15, 41, 66, 0.032)';
    ctx.font = '700 420px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ℚ', CANVAS_WIDTH / 2, 575);
    ctx.restore();

    // 2. Outer Deep Navy Frame + Double Gold Inner Trim
    ctx.strokeStyle = '#0F2942';
    ctx.lineWidth = 14;
    ctx.strokeRect(26, 26, CANVAS_WIDTH - 52, CANVAS_HEIGHT - 52);

    ctx.strokeStyle = '#C9962B';
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 46, CANVAS_WIDTH - 92, CANVAS_HEIGHT - 92);

    ctx.strokeStyle = 'rgba(201, 150, 43, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(56, 56, CANVAS_WIDTH - 112, CANVAS_HEIGHT - 112);

    // Four Corner Ornaments
    drawCornerOrnament(ctx, 72, 72, 1, 1);
    drawCornerOrnament(ctx, CANVAS_WIDTH - 72, 72, -1, 1);
    drawCornerOrnament(ctx, 72, CANVAS_HEIGHT - 72, 1, -1);
    drawCornerOrnament(ctx, CANVAS_WIDTH - 72, CANVAS_HEIGHT - 72, -1, -1);

    // 3. Top Official Platform Emblem & Lines
    const emblemY = 122;
    const lineGradLeft = ctx.createLinearGradient(230, emblemY, 725, emblemY);
    lineGradLeft.addColorStop(0, 'rgba(201, 150, 43, 0)');
    lineGradLeft.addColorStop(1, '#C9962B');
    ctx.strokeStyle = lineGradLeft;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(230, emblemY);
    ctx.lineTo(725, emblemY);
    ctx.stroke();

    const lineGradRight = ctx.createLinearGradient(875, emblemY, 1370, emblemY);
    lineGradRight.addColorStop(0, '#C9962B');
    lineGradRight.addColorStop(1, 'rgba(201, 150, 43, 0)');
    ctx.strokeStyle = lineGradRight;
    ctx.beginPath();
    ctx.moveTo(875, emblemY);
    ctx.lineTo(1370, emblemY);
    ctx.stroke();

    // Emblem medallion circle
    ctx.beginPath();
    ctx.arc(800, emblemY, 38, 0, Math.PI * 2);
    ctx.fillStyle = '#0F2942';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#D4A438';
    ctx.stroke();

    ctx.fillStyle = '#A7F3D0';
    ctx.font = '700 40px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ℚ', 800, emblemY + 3);

    // Platform Subtitle
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1E4D7B';
    ctx.font = `700 23px ${FONT_BODY}`;
    ctx.fillText('منصة الرياضيات التفاعلية  •  الصف الثاني المتوسط', 800, 188);

    // 4. Main Certificate Title
    ctx.fillStyle = '#0F2942';
    ctx.font = `800 62px ${FONT_DISPLAY}`;
    ctx.fillText('شهادة إتمام', 800, 256);

    // Decorative gold & emerald divider below title
    const titleRuleGrad = ctx.createLinearGradient(610, 296, 990, 296);
    titleRuleGrad.addColorStop(0, 'rgba(201, 150, 43, 0)');
    titleRuleGrad.addColorStop(0.25, '#C9962B');
    titleRuleGrad.addColorStop(0.5, '#059669');
    titleRuleGrad.addColorStop(0.75, '#C9962B');
    titleRuleGrad.addColorStop(1, 'rgba(201, 150, 43, 0)');
    ctx.strokeStyle = titleRuleGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(610, 296);
    ctx.lineTo(990, 296);
    ctx.stroke();

    // 5. Presentation Line & Student Full Name
    ctx.fillStyle = '#475569';
    ctx.font = `500 25px ${FONT_BODY}`;
    ctx.fillText('تُمنح هذه الشهادة بكل فخر واعتزاز إلى الطالب / الطالبة:', 800, 344);

    const studentNameText = data.studentName || 'طالب متميز';
    const nameSize = fitFontSize(ctx, studentNameText, '800', FONT_DISPLAY, 56, 34, 1180);
    ctx.fillStyle = '#0F2942';
    ctx.font = `800 ${nameSize}px ${FONT_DISPLAY}`;
    ctx.fillText(studentNameText, 800, 412);

    // Tapered gold line under student name
    const nameLineHalf = Math.min(340, Math.max(180, ctx.measureText(studentNameText).width / 2 + 40));
    const nameRuleGrad = ctx.createLinearGradient(800 - nameLineHalf, 448, 800 + nameLineHalf, 448);
    nameRuleGrad.addColorStop(0, 'rgba(201, 150, 43, 0)');
    nameRuleGrad.addColorStop(0.2, '#C9962B');
    nameRuleGrad.addColorStop(0.8, '#C9962B');
    nameRuleGrad.addColorStop(1, 'rgba(201, 150, 43, 0)');
    ctx.strokeStyle = nameRuleGrad;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(800 - nameLineHalf, 448);
    ctx.lineTo(800 + nameLineHalf, 448);
    ctx.stroke();

    // Optional Class / Grade Line
    const hasClass = Boolean(data.studentClass && data.studentClass.trim());
    if (hasClass) {
      const classLabel = `الصف: ${data.studentClass.trim()}`;
      ctx.font = `700 23px ${FONT_BODY}`;
      const pillW = Math.min(600, ctx.measureText(classLabel).width + 52);
      drawRoundedRect(ctx, 800 - pillW / 2, 464, pillW, 40, 20);
      ctx.fillStyle = '#ECFDF5';
      ctx.fill();
      ctx.strokeStyle = '#A7F3D0';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#047857';
      ctx.fillText(classLabel, 800, 485);
    }

    // 6. Achievement Description & Lesson / Chapter Title Box
    const introY = hasClass ? 534 : 504;
    ctx.fillStyle = '#475569';
    ctx.font = `500 24px ${FONT_BODY}`;
    ctx.fillText('وذلك لإتمامه بنجاح متطلبات:', 800, introY);

    const achievementTitle = data.achievementTitle || data.quizTitle || '';
    const boxY = hasClass ? 558 : 534;
    const boxW = 1180;
    const boxX = (CANVAS_WIDTH - boxW) / 2;

    ctx.font = `700 30px ${FONT_BODY}`;
    const titleLines = wrapCanvasText(ctx, achievementTitle, boxW - 72, 2);
    const boxH = titleLines.length > 1 ? 98 : 76;

    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 18);
    ctx.fillStyle = '#F0F5FA';
    ctx.fill();
    ctx.strokeStyle = '#CBD9E8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Small gold accent bar on right edge of box (RTL)
    drawRoundedRect(ctx, boxX + boxW - 10, boxY + 12, 6, boxH - 24, 3);
    ctx.fillStyle = '#C9962B';
    ctx.fill();

    ctx.fillStyle = '#0F2942';
    ctx.font = `700 ${titleLines.length > 1 ? 26 : 30}px ${FONT_BODY}`;
    if (titleLines.length === 1) {
      ctx.fillText(titleLines[0], 800, boxY + boxH / 2 + 1);
    } else {
      ctx.fillText(titleLines[0], 800, boxY + 32);
      ctx.fillText(titleLines[1], 800, boxY + 68);
    }

    // 7. Three Stats Cards (Score | Percentage | Date)
    const statsY = 678;
    const cardW = 340;
    const cardH = 114;
    const gap = 36;
    const startX = (CANVAS_WIDTH - (cardW * 3 + gap * 2)) / 2; // 254

    const statsCards = [
      {
        x: startX + (cardW + gap) * 2, // Rightmost in RTL
        label: 'الدرجة المحققة',
        value: `${data.correct} / ${data.total}`,
        valueDir: 'ltr',
        valueColor: '#0F2942'
      },
      {
        x: startX + (cardW + gap), // Center
        label: 'النسبة المئوية',
        value: `${data.percent}%`,
        valueDir: 'ltr',
        valueColor: '#059669'
      },
      {
        x: startX, // Leftmost in RTL
        label: 'تاريخ الإتمام',
        value: data.dateFormatted,
        valueDir: 'rtl',
        valueColor: '#1E4D7B'
      }
    ];

    statsCards.forEach((card) => {
      drawRoundedRect(ctx, card.x, statsY, cardW, cardH, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#DCE4EE';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Top thin accent stripe
      drawRoundedRect(ctx, card.x + 24, statsY, cardW - 48, 4, 2);
      ctx.fillStyle = card.valueColor === '#059669' ? '#10B981' : '#C9962B';
      ctx.fill();

      const centerX = card.x + cardW / 2;
      ctx.direction = 'rtl';
      ctx.fillStyle = '#64748B';
      ctx.font = `600 20px ${FONT_BODY}`;
      ctx.fillText(card.label, centerX, statsY + 36);

      ctx.direction = card.valueDir;
      ctx.fillStyle = card.valueColor;
      const valFontSize = card.valueDir === 'ltr' ? 36 : fitFontSize(ctx, card.value, '700', FONT_BODY, 25, 19, cardW - 32);
      ctx.font = `800 ${valFontSize}px ${FONT_BODY}`;
      ctx.fillText(card.value, centerX, statsY + 80);
    });

    // 8. Motivational Banner
    const motY = 824;
    const motH = 62;
    const motText = `★  ${data.motivationalPhrase}  ★`;
    ctx.direction = 'rtl';
    ctx.font = `700 26px ${FONT_DISPLAY}`;
    const motW = Math.min(1100, Math.max(580, ctx.measureText(motText).width + 88));
    const motX = (CANVAS_WIDTH - motW) / 2;

    drawRoundedRect(ctx, motX, motY, motW, motH, 31);
    const motGrad = ctx.createLinearGradient(motX, motY, motX + motW, motY);
    motGrad.addColorStop(0, '#ECFDF5');
    motGrad.addColorStop(0.5, '#FEF9E7');
    motGrad.addColorStop(1, '#ECFDF5');
    ctx.fillStyle = motGrad;
    ctx.fill();
    ctx.strokeStyle = '#C9962B';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#047857';
    const motSize = fitFontSize(ctx, motText, '700', FONT_DISPLAY, 26, 20, motW - 44);
    ctx.font = `700 ${motSize}px ${FONT_DISPLAY}`;
    ctx.fillText(motText, 800, motY + motH / 2 + 1);

    // 9. Footer Row: Right Signature | Center Official Seal | Left Rating
    drawOfficialSeal(ctx, 800, 980);

    // Right Column (Platform Authority)
    const rightColX = 1176;
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F2942';
    ctx.font = `700 22px ${FONT_BODY}`;
    ctx.fillText('منصة الرياضيات التفاعلية', rightColX, 956);

    ctx.strokeStyle = '#C9962B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rightColX - 115, 982);
    ctx.lineTo(rightColX + 115, 982);
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = `600 18px ${FONT_BODY}`;
    ctx.fillText('توثيق الإنجاز التعليمي • الثاني المتوسط', rightColX, 1008);

    // Left Column (Overall Rating)
    const leftColX = 424;
    ctx.fillStyle = '#0F2942';
    ctx.font = `700 22px ${FONT_BODY}`;
    ctx.fillText(data.ratingText, leftColX, 956);

    ctx.strokeStyle = '#C9962B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(leftColX - 115, 982);
    ctx.lineTo(leftColX + 115, 982);
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = `600 18px ${FONT_BODY}`;
    ctx.fillText('التقدير العام للأداء', leftColX, 1008);

    ctx.restore();
  }

  /* ==================== DEDICATED VECTOR PRINT SHEET ==================== */
  function populatePrintSheet(data) {
    const printSheet = document.getElementById('print-certificate-sheet');
    if (!printSheet || !data) return;

    const classBlockHtml = data.studentClass && data.studentClass.trim()
      ? `<div class="pcert-class-pill">الصف: ${escapeHtml(data.studentClass.trim())}</div>`
      : '';

    printSheet.innerHTML = `
      <div class="pcert-frame-outer">
        <div class="pcert-frame-gold">
          <div class="pcert-frame-inner">
            <span class="pcert-corner tl" aria-hidden="true"></span>
            <span class="pcert-corner tr" aria-hidden="true"></span>
            <span class="pcert-corner bl" aria-hidden="true"></span>
            <span class="pcert-corner br" aria-hidden="true"></span>

            <div class="pcert-watermark" aria-hidden="true">ℚ</div>

            <div class="pcert-top-brand">
              <div class="pcert-emblem-row">
                <span class="pcert-line"></span>
                <span class="pcert-emblem">ℚ</span>
                <span class="pcert-line"></span>
              </div>
              <p class="pcert-org">منصة الرياضيات التفاعلية • الصف الثاني المتوسط</p>
              <h1 class="pcert-title">شهادة إتمام</h1>
              <div class="pcert-title-rule"></div>
            </div>

            <div class="pcert-recipient">
              <p class="pcert-lead">تُمنح هذه الشهادة بكل فخر واعتزاز إلى الطالب / الطالبة:</p>
              <p class="pcert-student-name">${escapeHtml(data.studentName)}</p>
              <div class="pcert-name-rule"></div>
              ${classBlockHtml}
            </div>

            <div class="pcert-achievement">
              <p class="pcert-lead-sm">وذلك لإتمامه بنجاح متطلبات:</p>
              <div class="pcert-course-box">${escapeHtml(data.achievementTitle)}</div>
            </div>

            <div class="pcert-stats-grid">
              <div class="pcert-stat-card">
                <span class="pcert-stat-label">الدرجة المحققة</span>
                <strong class="pcert-stat-val" dir="ltr">${escapeHtml(data.correct)} / ${escapeHtml(data.total)}</strong>
              </div>
              <div class="pcert-stat-card is-accent">
                <span class="pcert-stat-label">النسبة المئوية</span>
                <strong class="pcert-stat-val is-emerald" dir="ltr">${escapeHtml(data.percent)}%</strong>
              </div>
              <div class="pcert-stat-card">
                <span class="pcert-stat-label">تاريخ الإتمام</span>
                <strong class="pcert-stat-val is-date">${escapeHtml(data.dateFormatted)}</strong>
              </div>
            </div>

            <div class="pcert-motivation">★ ${escapeHtml(data.motivationalPhrase)} ★</div>

            <div class="pcert-footer">
              <div class="pcert-sign-col">
                <strong>منصة الرياضيات التفاعلية</strong>
                <span class="pcert-sign-line"></span>
                <small>توثيق الإنجاز التعليمي • الثاني المتوسط</small>
              </div>
              <div class="pcert-seal" aria-hidden="true">
                <span class="pcert-seal-star">★</span>
                <span class="pcert-seal-label">مُعتمد</span>
              </div>
              <div class="pcert-sign-col">
                <strong>${escapeHtml(data.ratingText)}</strong>
                <span class="pcert-sign-line"></span>
                <small>التقدير العام للأداء</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ==================== MODAL UI & EVENT WIRING ==================== */
  function initCertificateUI() {
    const modal = document.getElementById('certificate-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('cert-modal-close-btn');
    const cancelBtn = document.getElementById('cert-cancel-btn');
    const formStep = document.getElementById('cert-form-step');
    const previewStep = document.getElementById('cert-preview-step');
    const formEl = document.getElementById('cert-details-form');
    const nameInput = document.getElementById('cert-name-input');
    const classInput = document.getElementById('cert-class-input');
    const formError = document.getElementById('cert-form-error');
    const canvas = document.getElementById('certificate-canvas');
    const editInfoBtn = document.getElementById('cert-edit-info-btn');
    const downloadPngBtn = document.getElementById('cert-download-png-btn');
    const printPdfBtn = document.getElementById('cert-print-pdf-btn');
    const actionToast = document.getElementById('cert-action-toast');

    function showToast(msg) {
      if (!actionToast) return;
      if (toastTimer) clearTimeout(toastTimer);
      actionToast.textContent = msg;
      actionToast.classList.add('visible');
      toastTimer = setTimeout(() => {
        actionToast.classList.remove('visible');
      }, 3500);
    }

    function showFormStep() {
      formStep.classList.add('active');
      previewStep.classList.remove('active');
      formError.textContent = '';
      nameInput.classList.remove('invalid');
      setTimeout(() => {
        nameInput.focus();
        nameInput.select();
      }, 40);
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('cert-modal-open');
    }

    async function generateAndShowCertificate(studentName, studentClass) {
      if (!currentContext) return;
      let achievementTitle = `${currentContext.quizTitle} (${currentContext.chapterShortTitle})`;
      if (currentContext.quizMode === 'final-comprehensive') {
        achievementTitle = currentContext.quizTitle;
      } else if (currentContext.quizMode === 'comprehensive') {
        achievementTitle = `${currentContext.quizTitle} — ${currentContext.chapterName}`;
      }

      const certData = {
        studentName,
        studentClass,
        quizTitle: currentContext.quizTitle,
        achievementTitle,
        correct: currentContext.correct,
        total: currentContext.total,
        percent: currentContext.percent,
        dateFormatted: formatArabicDate(new Date()),
        ratingText: getCertificateRating(currentContext.percent),
        motivationalPhrase: getMotivationalPhrase(currentContext.percent)
      };

      currentContext.certData = certData;

      populatePrintSheet(certData);
      formStep.classList.remove('active');
      previewStep.classList.add('active');
      if (actionToast) actionToast.classList.remove('visible');

      await renderCertificateToCanvas(canvas, certData);
    }

    formEl.addEventListener('submit', async (e) => {
      e.preventDefault();
      const trimmedName = nameInput.value.trim();
      const trimmedClass = classInput.value.trim();

      if (!trimmedName) {
        nameInput.classList.add('invalid');
        formError.textContent = 'يرجى إدخال اسمك الكامل لإصدار الشهادة.';
        nameInput.focus();
        return;
      }

      nameInput.classList.remove('invalid');
      formError.textContent = '';

      saveClass(trimmedClass);
      if (typeof onNameSyncCallback === 'function') {
        onNameSyncCallback(trimmedName);
      }

      await generateAndShowCertificate(trimmedName, trimmedClass);
    });

    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim()) {
        nameInput.classList.remove('invalid');
        formError.textContent = '';
      }
    });

    editInfoBtn.addEventListener('click', () => {
      showFormStep();
    });

    downloadPngBtn.addEventListener('click', () => {
      if (!canvas || !currentContext || !currentContext.certData) return;
      const fileName = `شهادة-إتمام-${sanitizeFilename(currentContext.certData.studentName)}.png`;

      const triggerDownload = (href) => {
        const link = document.createElement('a');
        link.href = href;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };

      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            triggerDownload(url);
            setTimeout(() => URL.revokeObjectURL(url), 4000);
          } else {
            triggerDownload(canvas.toDataURL('image/png'));
          }
          showToast('✓ تم تحميل الشهادة كصورة عالية الجودة (PNG) بنجاح!');
        }, 'image/png');
      } else {
        triggerDownload(canvas.toDataURL('image/png'));
        showToast('✓ تم تحميل الشهادة كصورة عالية الجودة (PNG) بنجاح!');
      }
    });

    printPdfBtn.addEventListener('click', () => {
      if (!currentContext || !currentContext.certData) return;
      populatePrintSheet(currentContext.certData);
      showToast('جاري فتح نافذة الطباعة / الحفظ كـ PDF...');
      setTimeout(() => {
        window.print();
      }, 120);
    });

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    global.MathQuiz = global.MathQuiz || {};
    global.MathQuiz.certificate = {
      open(summary, onNameSync) {
        currentContext = Object.assign({}, summary);
        onNameSyncCallback = onNameSync || null;
        nameInput.value = summary.studentName || '';
        classInput.value = loadSavedClass();
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('cert-modal-open');
        showFormStep();
      },
      close: closeModal
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCertificateUI);
  } else {
    initCertificateUI();
  }
})(window);
