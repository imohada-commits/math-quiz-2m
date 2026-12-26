/* ============================================================================
 * Math HTML Formatting Helpers — منصة الرياضيات التفاعلية (الصف الثاني المتوسط)
 * ============================================================================
 * أدوات تنسيق الكسور العمودية، الجذور التربيعية، الأسس، المعادلات، والأزواج المرتبة
 * بشكل متوافق مع الاتجاه العربي (RTL) والشاشات الصغيرة.
 */
(function (global) {
  'use strict';

  global.MathQuiz = global.MathQuiz || {};

  const num = (val) => `<bdi class="math-expr" dir="ltr">&lrm;${val}&lrm;</bdi>`;

  const fracInner = (n, d, negative = false) => {
    const sign = negative ? '<span class="sign">−</span>' : '';
    return `${sign}<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  };

  const frac = (n, d, negative = false) =>
    `<span class="math-expr" dir="ltr">${fracInner(n, d, negative)}</span>`;

  const mixedInner = (w, n, d, negative = false) => {
    const sign = negative ? '<span class="sign">−</span>' : '';
    return `${sign}<span class="whole">${w}</span><span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  };

  const mixed = (w, n, d, negative = false) =>
    `<span class="math-expr" dir="ltr">${mixedInner(w, n, d, negative)}</span>`;

  const repDec = (prefix, repeating, suffix = '') =>
    `<span class="math-expr" dir="ltr">${prefix}<span class="rep">${repeating}</span>${suffix}</span>`;

  const paren = (innerHtml) =>
    `<span class="math-paren">(</span>${innerHtml}<span class="math-paren">)</span>`;

  const eq = (innerHtml) => {
    const formatted = innerHtml
      .replace(/ = /g, '<span class="math-op">=</span>')
      .replace(/ ≠ /g, '<span class="math-op">≠</span>')
      .replace(/ ≈ /g, '<span class="math-op">≈</span>')
      .replace(/ \+ /g, '<span class="math-op">+</span>')
      .replace(/ [−-] /g, '<span class="math-op">−</span>')
      .replace(/ × /g, '<span class="math-op">×</span>')
      .replace(/ ÷ /g, '<span class="math-op">÷</span>')
      .replace(/ &lt; /g, '<span class="math-op">&lt;</span>')
      .replace(/ &gt; /g, '<span class="math-op">&gt;</span>')
      .replace(/ < /g, '<span class="math-op">&lt;</span>')
      .replace(/ > /g, '<span class="math-op">&gt;</span>');
    return `<span class="math-expr" dir="ltr">${formatted}</span>`;
  };

  const cmpBox = (leftHtml, rightHtml) =>
    `<span class="math-expr" dir="ltr">${leftHtml}<span class="math-box" aria-label="إشارة المقارنة">؟</span>${rightHtml}</span>`;

  const blankFrac = () => `<span class="math-blank" aria-label="كسر مجهول">؟</span>`;

  const powInner = (base, exp) =>
    `<span class="math-pow"><span>${base}</span><sup class="math-exp">${exp}</sup></span>`;

  const pow = (base, exp) =>
    `<span class="math-expr" dir="ltr">${powInner(base, exp)}</span>`;

  const fracPow = (n, d, exp) =>
    `<span class="math-expr" dir="ltr"><span class="math-pow"><span class="math-paren-tall">(</span>${fracInner(n, d)}<span class="math-paren-tall">)</span><sup class="math-exp" style="margin-top:-0.02em">${exp}</sup></span></span>`;

  const arPow = (letter, exp) =>
    `<span class="ar-pow"><span>${letter}</span><sup class="math-exp">${exp}</sup></span>`;

  const sqrtInner = (innerHtml, negative = false) => {
    const sign = negative ? '<span class="sign">−</span>' : '';
    return `${sign}<span class="math-sqrt"><svg class="sqrt-svg" viewBox="0 0 14 24" preserveAspectRatio="none" aria-hidden="true"><path d="M 1 14 L 4 12.5 L 7.5 22 L 13.5 1" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="math-sqrt-body">${innerHtml}</span></span>`;
  };

  const sqrt = (innerHtml, negative = false) =>
    `<span class="math-expr" dir="ltr">${sqrtInner(innerHtml, negative)}</span>`;

  const coordRaw = (xHtml, yHtml) =>
    `<span class="math-coord" dir="rtl">(${xHtml}&nbsp;،&nbsp;${yHtml})</span>`;

  const coord = (x, y) => coordRaw(num(x), num(y));

  global.MathQuiz.math = {
    num,
    fracInner,
    frac,
    mixedInner,
    mixed,
    repDec,
    paren,
    eq,
    cmpBox,
    blankFrac,
    powInner,
    pow,
    fracPow,
    arPow,
    sqrtInner,
    sqrt,
    coordRaw,
    coord
  };
})(window);
