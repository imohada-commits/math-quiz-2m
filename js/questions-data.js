/* ============================================================================
 * Curriculum Questions Bank — بنك أسئلة الرياضيات للصف الثاني المتوسط
 * ============================================================================
 * يحتوي هذا الملف على جميع الفصول الدراسية (5 فصول • 34 درساً • 408 أسئلة)
 * بشكل منظم ومفصول عن منطق التطبيق لتسهيل التعديل أو إضافة دروس جديدة مستقبلاً.
 *
 * لإضافة سؤال جديد داخل أي درس:
 *   {
 *     id: '5-7-q13',
 *     type: 'اختيار من متعدد',     // أو: 'صح أم خطأ' | 'مسألة حياتية' | 'سؤال إضافي'
 *     typeClass: '',              // '' | 'tf-tag' | 'life-tag' | 'bonus-tag'
 *     shuffle: true,              // true لخلط الخيارات، false لأسئلة صح أم خطأ
 *     prompt: `نص السؤال هنا`,
 *     options: [
 *       { id: 'a', html: num('10'), isCorrect: true },
 *       { id: 'b', html: num('20'), isCorrect: false }
 *     ],
 *     explanation: `شرح مختصر للحل.`
 *   }
 */
(function (global) {
  'use strict';

  global.MathQuiz = global.MathQuiz || {};
  const {
    num, fracInner, frac, mixedInner, mixed, repDec, paren, eq,
    cmpBox, blankFrac, powInner, pow, fracPow, arPow,
    sqrtInner, sqrt, coordRaw, coord
  } = global.MathQuiz.math;

  /* ==================== CHAPTER 1 CURRICULUM DATA ==================== */
  const CHAPTER_1_LESSONS = [
    {
      id: 'lesson-1-1',
      code: 'الدرس 1-1',
      title: 'الأعداد النسبية',
      description: 'تحويل الكسور الاعتيادية والأعداد الكسرية إلى كسور عشرية منتهية ودورية، وكتابة الكسور العشرية في أبسط صورة.',
      questions: [
        {
          id: '1-1-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `الكسر العشري الذي يكافئ الكسر ${frac(3, 20)} هو:`,
          options: [
            { id: 'a', html: num('0.15'), isCorrect: true },
            { id: 'b', html: num('3.2'), isCorrect: false },
            { id: 'c', html: num('0.6'), isCorrect: false },
            { id: 'd', html: num('20.3'), isCorrect: false }
          ],
          explanation: `بقسمة البسط (${num('3')}) على المقام (${num('20')})، أو بضرب البسط والمقام في ${num('5')} ليصبح ${eq(`${fracInner(15, 100)} = 0.15`)}.`
        },
        {
          id: '1-1-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `اكتب العدد الكسري ${mixed(4, 3, 16)} على صورة كسر عشري:`,
          options: [
            { id: 'a', html: num('4.1875'), isCorrect: true },
            { id: 'b', html: num('4.316'), isCorrect: false },
            { id: 'c', html: num('4.3'), isCorrect: false },
            { id: 'd', html: num('4.16'), isCorrect: false }
          ],
          explanation: `بقسمة ${num('3')} على ${num('16')} ينتج ${num('0.1875')}، ثم نضيف العدد الصحيح ${num('4')} فيصبح الناتج ${num('4.1875')}.`
        },
        {
          id: '1-1-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `اكتب الكسر ${frac(6, 11)} على صورة كسر عشري:`,
          options: [
            { id: 'a', html: `${repDec('0.', '54')} <span class="opt-tag">(دوري)</span>`, isCorrect: true },
            { id: 'b', html: `${num('0.54')} <span class="opt-tag">(منتهي)</span>`, isCorrect: false },
            { id: 'c', html: `${repDec('1.', '83')} <span class="opt-tag">(دوري)</span>`, isCorrect: false },
            { id: 'd', html: `${num('1.83')} <span class="opt-tag">(منتهي)</span>`, isCorrect: false }
          ],
          explanation: `بقسمة ${num('6')} على ${num('11')} يتكرر الناتج ${num('0.545454…')} إلى ما لا نهاية، فيكتب ${repDec('0.', '54')}.`
        },
        {
          id: '1-1-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يكتب الكسر العشري الدوري ${num('3.247474…')} باستعمال الشرطة الأفقية على الصورة:`,
          options: [
            { id: 'a', html: repDec('3.2', '47'), isCorrect: true },
            { id: 'b', html: repDec('3.', '247'), isCorrect: false },
            { id: 'c', html: repDec('3.24', '7'), isCorrect: false },
            { id: 'd', html: repDec('3.', '24'), isCorrect: false }
          ],
          explanation: `الرقمان المتكرران هما ${num('4')} و ${num('7')} فقط، لذا توضع الشرطة الأفقية فوقهما: ${repDec('3.2', '47')}.`
        },
        {
          id: '1-1-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `اكتب ${num('(−0.45)')} على صورة كسر اعتيادي في أبسط صورة:`,
          options: [
            { id: 'a', html: frac(9, 20, true), isCorrect: true },
            { id: 'b', html: frac(45, 100, true), isCorrect: false },
            { id: 'c', html: frac(41, 90, true), isCorrect: false },
            { id: 'd', html: frac(13, 25, true), isCorrect: false }
          ],
          explanation: `يكتب على صورة ${frac(45, 100, true)}، وبعد قسمة البسط والمقام على ${num('5')} نحصل على ${frac(9, 20, true)} في أبسط صورة.`
        },
        {
          id: '1-1-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الكسور العشرية الآتية يكافئ ${mixed(2, 2, 5)}؟`,
          options: [
            { id: 'a', html: num('2.4'), isCorrect: true },
            { id: 'b', html: num('2.45'), isCorrect: false },
            { id: 'c', html: num('2.55'), isCorrect: false },
            { id: 'd', html: num('2.6'), isCorrect: false }
          ],
          explanation: `الكسر ${frac(2, 5)} يساوي ${eq(`${fracInner(4, 10)} = 0.4`)}، ومع العدد الصحيح ${num('2')} يصبح ${num('2.4')}.`
        },
        {
          id: '1-1-q7',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `اكتب الكسر ${frac(11, 20)} على صورة كسر عشري:`,
          options: [
            { id: 'a', html: num('0.55'), isCorrect: true },
            { id: 'b', html: num('0.48'), isCorrect: false },
            { id: 'c', html: num('2.083'), isCorrect: false },
            { id: 'd', html: num('12.04'), isCorrect: false }
          ],
          explanation: `بضرب البسط والمقام في ${num('5')} يصبح الكسر ${eq(`${fracInner(55, 100)} = 0.55`)}.`
        },
        {
          id: '1-1-q8',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `اكتب ${repDec('(−0.', '5', ')')} على صورة كسر اعتيادي في أبسط صورة:`,
          options: [
            { id: 'a', html: frac(5, 9, true), isCorrect: true },
            { id: 'b', html: frac(1, 2, true), isCorrect: false },
            { id: 'c', html: frac(5, 10, true), isCorrect: false },
            { id: 'd', html: frac(55, 99, true), isCorrect: false }
          ],
          explanation: `الكسر العشري الدوري من منزلة واحدة يكتب على المقام ${num('9')}، لذا ${eq(`−0.<span class="rep">5</span> = ${fracInner(5, 9, true)}`)}.`
        },
        {
          id: '1-1-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `العدد ${num('(−3)')} ليس عدداً نسبياً؛ لأنه عدد سالب.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `جميع الأعداد الصحيحة (الموجبة والسالبة والصفر) هي أعداد نسبية لأنه يمكن كتابتها على صورة بسط ومقام مثل ${frac('−3', 1)}.`
        },
        {
          id: '1-1-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الكسر العشري الذي يكافئ الكسر سبعة أثمان (${frac(7, 8)}) هو ${num('0.875')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `بقسمة ${num('7')} على ${num('8')} يكون الناتج ${num('0.875')} بالضبط.`
        },
        {
          id: '1-1-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `اشترى خالد من سوق التمور ${num('0.375')} كجم من القهوة. ما كتلة القهوة على صورة كسر اعتيادي في أبسط صورة؟`,
          options: [
            { id: 'a', html: `${frac(3, 8)} <span>كجم</span>`, isCorrect: true },
            { id: 'b', html: `${frac(3, 4)} <span>كجم</span>`, isCorrect: false },
            { id: 'c', html: `${frac(1, 8)} <span>كجم</span>`, isCorrect: false },
            { id: 'd', html: `${frac(5, 8)} <span>كجم</span>`, isCorrect: false }
          ],
          explanation: `نكتب الكسر العشري على صورة ${frac(375, 1000)}، وبعد القسمة على ${num('125')} نحصل على ${frac(3, 8)} كجم.`
        },
        {
          id: '1-1-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أي الأعداد الآتية يُعد كسراً عشرياً منتهياً عند تحويله؟`,
          options: [
            { id: 'a', html: frac(5, 16), isCorrect: true },
            { id: 'b', html: frac(1, 3), isCorrect: false },
            { id: 'c', html: frac(2, 7), isCorrect: false },
            { id: 'd', html: frac(5, 9), isCorrect: false }
          ],
          explanation: `لأن المقام ${num('16')} يتكون من عوامل العدد ${num('2')} فقط (${num('2 × 2 × 2 × 2')})، مما يجعل الكسر ينتهي (${eq(`${fracInner(5, 16)} = 0.3125`)}).`
        }
      ]
    },
    {
      id: 'lesson-1-2',
      code: 'الدرس 1-2',
      title: 'مقارنة الأعداد النسبية وترتيبها',
      description: 'المقارنة بين الكسور الاعتيادية والعشرية والسالبة، وترتيب الأعداد النسبية تصاعدياً وتنازلياً.',
      questions: [
        {
          id: '1-2-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ضع الإشارة المناسبة في المربع لتصبح الجملة الرياضية صحيحة: ${cmpBox(fracInner(5, 8), fracInner(3, 4))}`,
          options: [
            { id: 'a', html: `${num('<')} <span class="opt-tag">(أصغر من)</span>`, isCorrect: true },
            { id: 'b', html: `${num('>')} <span class="opt-tag">(أكبر من)</span>`, isCorrect: false },
            { id: 'c', html: `${num('=')} <span class="opt-tag">(يساوي)</span>`, isCorrect: false },
            { id: 'd', html: `<span>لا يمكن المقارنة</span>`, isCorrect: false }
          ],
          explanation: `بتوحيد المقامين على ${num('8')} يصبح ${eq(`${fracInner(3, 4)} = ${fracInner(6, 8)}`)}، وبما أن ${eq('5 < 6')} فإن ${eq(`${fracInner(5, 8)} < ${fracInner(3, 4)}`)}.`
        },
        {
          id: '1-2-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الكسور الاعتيادية الآتية هو الأكبر؟`,
          options: [
            { id: 'a', html: frac(3, 4), isCorrect: true },
            { id: 'b', html: frac(2, 3), isCorrect: false },
            { id: 'c', html: frac(5, 8), isCorrect: false },
            { id: 'd', html: frac(7, 12), isCorrect: false }
          ],
          explanation: `بتوحيد المقامات على ${num('24')} تصبح الكسور ${frac(18, 24)} و ${frac(16, 24)} و ${frac(15, 24)} و ${frac(14, 24)}، لذا الأكبر هو ${frac(3, 4)}.`
        },
        {
          id: '1-2-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ضع الإشارة المناسبة للمقارنة بين العددين السالبين: ${cmpBox(fracInner(2, 3, true), fracInner(5, 6, true))}`,
          options: [
            { id: 'a', html: `${num('>')} <span class="opt-tag">(أكبر من)</span>`, isCorrect: true },
            { id: 'b', html: `${num('<')} <span class="opt-tag">(أصغر من)</span>`, isCorrect: false },
            { id: 'c', html: `${num('=')} <span class="opt-tag">(يساوي)</span>`, isCorrect: false },
            { id: 'd', html: `<span>لا يمكن المقارنة</span>`, isCorrect: false }
          ],
          explanation: `بتوحيد المقامين على ${num('6')} يصبح ${eq(`${fracInner(2, 3, true)} = ${fracInner(4, 6, true)}`)}، وعلى خط الأعداد ${frac(4, 6, true)} يقع يمين ${frac(5, 6, true)}، إذن ${eq(`${fracInner(2, 3, true)} > ${fracInner(5, 6, true)}`)}.`
        },
        {
          id: '1-2-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الجمل الرياضية الآتية صحيحة عند مقارنة ${frac(3, 5)} بالكسر العشري ${num('0.62')}؟`,
          options: [
            { id: 'a', html: eq(`${fracInner(3, 5)} < 0.62`), isCorrect: true },
            { id: 'b', html: eq(`${fracInner(3, 5)} > 0.62`), isCorrect: false },
            { id: 'c', html: eq(`${fracInner(3, 5)} = 0.62`), isCorrect: false },
            { id: 'd', html: eq(`0.62 < 0.6`), isCorrect: false }
          ],
          explanation: `بتحويل ${frac(3, 5)} إلى كسر عشري ينتج ${num('0.60')}، وبما أن ${eq('0.60 < 0.62')} فإن ${eq(`${fracInner(3, 5)} < 0.62`)}.`
        },
        {
          id: '1-2-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قارن بين العددين: ${cmpBox(mixedInner(2, 3, 8), '2.375')}`,
          options: [
            { id: 'a', html: `${num('=')} <span class="opt-tag">(يساوي)</span>`, isCorrect: true },
            { id: 'b', html: `${num('>')} <span class="opt-tag">(أكبر من)</span>`, isCorrect: false },
            { id: 'c', html: `${num('<')} <span class="opt-tag">(أصغر من)</span>`, isCorrect: false },
            { id: 'd', html: `<span>لا يمكن المقارنة</span>`, isCorrect: false }
          ],
          explanation: `الكسر ${eq(`${fracInner(3, 8)} = 0.375`)}، وبإضافة العدد الصحيح ${num('2')} يصبح ${eq(`${mixedInner(2, 3, 8)} = 2.375`)}.`
        },
        {
          id: '1-2-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الأعداد السالبة الآتية هو الأصغر (الأبعد يساراً على خط الأعداد)؟`,
          options: [
            { id: 'a', html: num('−3.4'), isCorrect: true },
            { id: 'b', html: num('−3.15'), isCorrect: false },
            { id: 'c', html: mixed(3, 1, 4, true), isCorrect: false },
            { id: 'd', html: num('−3.09'), isCorrect: false }
          ],
          explanation: `نكتب ${eq(`${mixedInner(3, 1, 4, true)} = −3.25`)}. وفي الأعداد السالبة كلما زادت القيمة المطلقة صغر العدد، لذا ${num('−3.4')} هو الأصغر.`
        },
        {
          id: '1-2-q7',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قارن بين الكسرين العشريين: ${cmpBox('0.<span class="rep">3</span>', '0.33')}`,
          options: [
            { id: 'a', html: `${num('>')} <span class="opt-tag">(أكبر من)</span>`, isCorrect: true },
            { id: 'b', html: `${num('<')} <span class="opt-tag">(أصغر من)</span>`, isCorrect: false },
            { id: 'c', html: `${num('=')} <span class="opt-tag">(يساوي)</span>`, isCorrect: false },
            { id: 'd', html: `<span>لا يمكن المقارنة</span>`, isCorrect: false }
          ],
          explanation: `الكسر الدوري ${eq(`0.<span class="rep">3</span> = 0.3333…`)} بينما ${eq('0.33 = 0.3300')}، وبمقارنة منزلة الأجزاء من ألف (${eq('3 > 0')}) يكون ${eq(`0.<span class="rep">3</span> > 0.33`)}.`
        },
        {
          id: '1-2-q8',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما الترتيب الصحيح للأعداد (${num('0.5')} ، ${frac(3, 4)} ، ${frac(1, 4)}) من الأصغر إلى الأكبر؟`,
          options: [
            { id: 'a', html: `${frac(1, 4)} <span>، ثم</span> ${num('0.5')} <span>، ثم</span> ${frac(3, 4)}`, isCorrect: true },
            { id: 'b', html: `${num('0.5')} <span>، ثم</span> ${frac(1, 4)} <span>، ثم</span> ${frac(3, 4)}`, isCorrect: false },
            { id: 'c', html: `${frac(3, 4)} <span>، ثم</span> ${num('0.5')} <span>، ثم</span> ${frac(1, 4)}`, isCorrect: false },
            { id: 'd', html: `${frac(1, 4)} <span>، ثم</span> ${frac(3, 4)} <span>، ثم</span> ${num('0.5')}`, isCorrect: false }
          ],
          explanation: `بتحويل الكسور إلى عشرية: ${eq(`${fracInner(1, 4)} = 0.25`)} و ${num('0.5')} و ${eq(`${fracInner(3, 4)} = 0.75`)}. إذن الترتيب التصاعدي هو ${frac(1, 4)} ثم ${num('0.5')} ثم ${frac(3, 4)}.`
        },
        {
          id: '1-2-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `العدد النسبي ${frac(1, 2, true)} أكبر من العدد النسبي ${frac(3, 4, true)}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `لأن ${eq(`${fracInner(1, 2, true)} = ${fracInner(2, 4, true)}`)} وهو يقع على يمين ${frac(3, 4, true)} على خط الأعداد (أقرب إلى الصفر).`
        },
        {
          id: '1-2-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الكسر ${frac(5, 9)} أكبر من الكسر ${frac(5, 7)} لأن المقام ${num('9')} أكبر من المقام ${num('7')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `عند تساوي البسطين في الكسور الموجبة، فإن الكسر ذا المقام الأصغر هو الأكبر؛ لذا ${eq(`${fracInner(5, 7)} > ${fracInner(5, 9)}`)}.`
        },
        {
          id: '1-2-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `قطع عمر مسافة ${frac(7, 10)} كم مشياً، وقطع أخوه فيصل مسافة ${num('0.65')} كم، وقطع صديقهما طارق مسافة ${frac(3, 4)} كم. أيّهم قطع المسافة الأطول؟`,
          options: [
            { id: 'a', html: 'طارق', isCorrect: true },
            { id: 'b', html: 'عمر', isCorrect: false },
            { id: 'c', html: 'فيصل', isCorrect: false },
            { id: 'd', html: 'قطع عمر وطارق المسافة نفسها', isCorrect: false }
          ],
          explanation: `نحول المسافات إلى كسور عشرية: عمر ${num('0.70')} كم، فيصل ${num('0.65')} كم، طارق ${num('0.75')} كم. إذن طارق قطع المسافة الأطول.`
        },
        {
          id: '1-2-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أي الكسور الآتية يقع بين الكسرين ${frac(1, 2)} و ${frac(3, 4)}؟`,
          options: [
            { id: 'a', html: frac(5, 8), isCorrect: true },
            { id: 'b', html: frac(3, 8), isCorrect: false },
            { id: 'c', html: frac(7, 8), isCorrect: false },
            { id: 'd', html: frac(2, 5), isCorrect: false }
          ],
          explanation: `بتحويل الحدين إلى مقام ${num('8')} يصبحان ${frac(4, 8)} و ${frac(6, 8)}، والكسر الواقع بينهما هو ${eq(`${fracInner(5, 8)} = 0.625`)}.`
        }
      ]
    },
    {
      id: 'lesson-1-3',
      code: 'الدرس 1-3',
      title: 'ضرب الأعداد النسبية',
      description: 'إيجاد ناتج ضرب الكسور الاعتيادية والأعداد الكسرية في أبسط صورة، وحل مسائل حياتية عليها.',
      questions: [
        {
          id: '1-3-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج الضرب في أبسط صورة: ${eq(`${paren(fracInner(2, 3, true))} × ${paren(fracInner(6, 7))}`)}`,
          options: [
            { id: 'a', html: frac(4, 7, true), isCorrect: true },
            { id: 'b', html: frac(4, 7), isCorrect: false },
            { id: 'c', html: frac(12, 21, true), isCorrect: false },
            { id: 'd', html: frac(8, 10, true), isCorrect: false }
          ],
          explanation: `نضرب البسط في البسط (${eq('−2 × 6 = −12')}) والمقام في المقام (${eq('3 × 7 = 21')})، ثم نقسم على ${num('3')} للتبسيط فتصبح ${frac(4, 7, true)}.`
        },
        {
          id: '1-3-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج الضرب في أبسط صورة: ${eq(`${paren(mixedInner(2, 1, 5))} × ${paren(mixedInner(3, 3, 4, true))}`)}`,
          options: [
            { id: 'a', html: mixed(8, 1, 4, true), isCorrect: true },
            { id: 'b', html: mixed(8, 1, 4), isCorrect: false },
            { id: 'c', html: mixed(6, 3, 20, true), isCorrect: false },
            { id: 'd', html: mixed(7, 1, 2, true), isCorrect: false }
          ],
          explanation: `نحول العددين لكسرين غير فعليين: ${eq(`${paren(fracInner(11, 5))} × ${paren(fracInner(15, 4, true))}`)}. نختصر ${num('15')} مع ${num('5')} (يصبح ${num('3')})، ثم نضرب: ${eq(`${fracInner(33, 4, true)} = ${mixedInner(8, 1, 4, true)}`)}.`
        },
        {
          id: '1-3-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد مساحة مستطيل طوله ${mixed(3, 1, 2)} م وعرضه ${mixed(1, 3, 5)} م:`,
          options: [
            { id: 'a', html: `${mixed(5, 3, 5)} <span>م²</span>`, isCorrect: true },
            { id: 'b', html: `${mixed(4, 3, 10)} <span>م²</span>`, isCorrect: false },
            { id: 'c', html: `${mixed(3, 3, 10)} <span>م²</span>`, isCorrect: false },
            { id: 'd', html: `${num('6')} <span>م²</span>`, isCorrect: false }
          ],
          explanation: `المساحة = الطول × العرض = ${eq(`${paren(fracInner(7, 2))} × ${paren(fracInner(8, 5))} = ${fracInner(56, 10)} = ${fracInner(28, 5)} = ${mixedInner(5, 3, 5)}`)} م².`
        },
        {
          id: '1-3-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `عند ضرب عدد كلي أكبر من واحد في كسر اعتيادي موجب أقل من واحد، فإن الناتج يكون دائماً:`,
          options: [
            { id: 'a', html: 'يقع بين الكسر الاعتيادي والعدد الكلي', isCorrect: true },
            { id: 'b', html: 'أكبر من العدد الكلي', isCorrect: false },
            { id: 'c', html: 'أقل من الكسر الاعتيادي', isCorrect: false },
            { id: 'd', html: 'يساوي صفراً', isCorrect: false }
          ],
          explanation: `مثلاً عند ضرب ${eq(`4 × ${paren(fracInner(1, 2))} = 2`)}، والعدد ${num('2')} يقع بين ${frac(1, 2)} و ${num('4')}.`
        },
        {
          id: '1-3-q5',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يلزم توحيد مقامي الكسرين قبل ضربهما.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `توحيد المقامات مطلوب في الجمع والطرح فقط، أما في الضرب فنضرب البسط في البسط والمقام في المقام مباشرة.`
        },
        {
          id: '1-3-q6',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `قبل ضرب عددين كسريين، أكتب كلاً منهما على صورة كسر غير فعلي.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذه هي القاعدة الأساسية لتجنب الأخطاء في ضرب الأعداد الكسرية.`
        },
        {
          id: '1-3-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `ناتج ضرب عددين نسبيين سالبين يكون موجباً دائماً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `قاعدة الإشارات: سالب × سالب = موجب.`
        },
        {
          id: '1-3-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `ناتج ضرب ${mixed(3, 1, 2)} في ${mixed(2, 1, 2)} يساوي ${mixed(6, 1, 4)}؛ لأن ${eq('3 × 2 = 6')} و ${eq(`${paren(fracInner(1, 2))} × ${paren(fracInner(1, 2))} = ${fracInner(1, 4)}`)}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `الناتج الصحيح يتم بتحويل العددين لكسرين غير فعليين أولاً: ${eq(`${paren(fracInner(7, 2))} × ${paren(fracInner(5, 2))} = ${fracInner(35, 4)} = ${mixedInner(8, 3, 4)}`)}.`
        },
        {
          id: '1-3-q9',
          type: 'أكمل / اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد الكسر المجهول في العملية الآتية: ${eq(`${paren(fracInner(3, 4))} × ${paren(blankFrac())} = ${paren(fracInner(9, 24))}`)}`,
          options: [
            { id: 'a', html: frac(3, 6), isCorrect: true },
            { id: 'b', html: frac(3, 8), isCorrect: false },
            { id: 'c', html: frac(6, 20), isCorrect: false },
            { id: 'd', html: frac(3, 5), isCorrect: false }
          ],
          explanation: `لأن ${eq('3 × 3 = 9')} و ${eq('4 × 6 = 24')}، إذن الكسر المجهول هو ${frac(3, 6)} (أو ${frac(1, 2)} في أبسط صورة).`
        },
        {
          id: '1-3-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `اشترت هدى ${mixed(4, 2, 4)} كجم من البرتقال، ثمن الكيلوجرام الواحد منها ${num('4')} ريالات. كم تدفع هدى ثمناً للبرتقال؟`,
          options: [
            { id: 'a', html: `${num('18')} <span>ريالاً</span>`, isCorrect: true },
            { id: 'b', html: `${num('16')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('20')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'd', html: `${num('14')} <span>ريالاً</span>`, isCorrect: false }
          ],
          explanation: `${eq(`${mixedInner(4, 2, 4)} = 4.5`)} كجم. وبالضرب: ${eq('4.5 × 4 = 18')} ريالاً.`
        },
        {
          id: '1-3-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `يملك مزارع ${mixed(6, 1, 2)} فدان من الأرض. إذا زرع ذرة على ${frac(2, 5)} هذه الأرض، فكم فداناً من الذرة زرع؟`,
          options: [
            { id: 'a', html: `${mixed(2, 3, 5)} <span>فدان</span>`, isCorrect: true },
            { id: 'b', html: `${mixed(3, 1, 5)} <span>فدان</span>`, isCorrect: false },
            { id: 'c', html: `${mixed(2, 1, 5)} <span>فدان</span>`, isCorrect: false },
            { id: 'd', html: `${num('4')} <span>أفدنة</span>`, isCorrect: false }
          ],
          explanation: `نحول العدد الكسري ثم نضرب: ${eq(`${paren(fracInner(13, 2))} × ${paren(fracInner(2, 5))} = ${fracInner(13, 5)} = ${mixedInner(2, 3, 5)}`)} فدان.`
        },
        {
          id: '1-3-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أوجد ناتج الضرب في أبسط صورة: ${eq(`${paren(fracInner(5, 8, true))} × ${paren(fracInner(4, 15, true))}`)}`,
          options: [
            { id: 'a', html: frac(1, 6), isCorrect: true },
            { id: 'b', html: frac(1, 6, true), isCorrect: false },
            { id: 'c', html: frac(20, 120), isCorrect: false },
            { id: 'd', html: frac(2, 15, true), isCorrect: false }
          ],
          explanation: `سالب × سالب = موجب. نختصر (${num('−5')} مع ${num('15')} تصبح ${num('3')}) و (${num('−4')} مع ${num('8')} تصبح ${num('2')})، فيكون الناتج ${eq(`${fracInner(1, '2 × 3')} = ${fracInner(1, 6)}`)}.`
        }
      ]
    },
    {
      id: 'lesson-1-4',
      code: 'الدرس 1-4',
      title: 'قسمة الأعداد النسبية',
      description: 'إيجاد النظير الضربي وناتج قسمة الكسور والأعداد الكسرية في أبسط صورة، وحل مسائل حياتية عليها.',
      questions: [
        {
          id: '1-4-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `النظير الضربي للعدد ${eq(paren(mixedInner(2, 2, 7, true)))} هو:`,
          options: [
            { id: 'a', html: frac(7, 16, true), isCorrect: true },
            { id: 'b', html: frac(7, 16), isCorrect: false },
            { id: 'c', html: mixed(2, 7, 2), isCorrect: false },
            { id: 'd', html: frac(16, 7, true), isCorrect: false }
          ],
          explanation: `نحول العدد الكسري إلى كسر غير فعلي: ${eq(`${fracInner('(2 × 7 + 2)', 7, true)} = ${fracInner(16, 7, true)}`)}. النظير الضربي (المقلوب مع نفس الإشارة) هو ${frac(7, 16, true)}.`
        },
        {
          id: '1-4-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج القسمة في أبسط صورة: ${eq(`${paren(fracInner(4, 9))} ÷ ${paren(fracInner(2, 3))}`)}`,
          options: [
            { id: 'a', html: frac(2, 3), isCorrect: true },
            { id: 'b', html: frac(8, 27), isCorrect: false },
            { id: 'c', html: frac(3, 2), isCorrect: false },
            { id: 'd', html: mixed(1, 1, 2), isCorrect: false }
          ],
          explanation: `نحول القسمة إلى ضرب في النظير الضربي: ${eq(`${paren(fracInner(4, 9))} × ${paren(fracInner(3, 2))} = ${fracInner(12, 18)} = ${fracInner(2, 3)}`)}.`
        },
        {
          id: '1-4-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `النظير الضربي للعدد ${eq(paren(fracInner(1, 8, true)))} هو:`,
          options: [
            { id: 'a', html: num('−8'), isCorrect: true },
            { id: 'b', html: num('8'), isCorrect: false },
            { id: 'c', html: frac(1, 8), isCorrect: false },
            { id: 'd', html: num('−1'), isCorrect: false }
          ],
          explanation: `مقلوب الكسر ${frac(1, 8, true)} هو ${eq(`${fracInner(8, 1, true)} = −8`)}.`
        },
        {
          id: '1-4-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج القسمة في أبسط صورة: ${eq(`${paren(fracInner(15, 16))} ÷ ${paren(fracInner(5, 8, true))}`)}`,
          options: [
            { id: 'a', html: mixed(1, 1, 2, true), isCorrect: true },
            { id: 'b', html: mixed(1, 1, 2), isCorrect: false },
            { id: 'c', html: frac(75, 128, true), isCorrect: false },
            { id: 'd', html: frac(2, 3, true), isCorrect: false }
          ],
          explanation: `نضرب في النظير الضربي: ${eq(`${paren(fracInner(15, 16))} × ${paren(fracInner(8, 5, true))}`)}. نختصر ${num('15')} مع ${num('5')} (يبقى ${num('3')}) و ${num('8')} مع ${num('16')} (يبقى ${num('2')})، فيكون الناتج ${eq(`${fracInner(3, 2, true)} = ${mixedInner(1, 1, 2, true)}`)}.`
        },
        {
          id: '1-4-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج القسمة في أبسط صورة: ${eq(`${paren(fracInner(2, 7))} ÷ 6`)}`,
          options: [
            { id: 'a', html: frac(1, 21), isCorrect: true },
            { id: 'b', html: frac(12, 7), isCorrect: false },
            { id: 'c', html: frac(7, 12), isCorrect: false },
            { id: 'd', html: mixed(1, 5, 7), isCorrect: false }
          ],
          explanation: `نضرب في النظير الضربي للعدد ${num('6')} وهو ${frac(1, 6)}: ${eq(`${paren(fracInner(2, 7))} × ${paren(fracInner(1, 6))} = ${fracInner(2, 42)} = ${fracInner(1, 21)}`)}.`
        },
        {
          id: '1-4-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `حبل طوله ${mixed(25, 1, 2)} م قُطع إلى أجزاء متساوية، طول كل منها ${mixed(1, 1, 2)} م. أي الخطوات التالية يمكن استعمالها لإيجاد عدد الأجزاء؟`,
          options: [
            { id: 'a', html: `<span>قسمة</span> ${mixed(25, 1, 2)} <span>على</span> ${mixed(1, 1, 2)}`, isCorrect: true },
            { id: 'b', html: `<span>ضرب</span> ${mixed(25, 1, 2)} <span>في</span> ${mixed(1, 1, 2)}`, isCorrect: false },
            { id: 'c', html: 'جمع العددين', isCorrect: false },
            { id: 'd', html: 'طرح العددين', isCorrect: false }
          ],
          explanation: `لمعرفة عدد الأجزاء المتساوية، نقسم الطول الكلي للحبل (${mixed(25, 1, 2)} م) على طول الجزء الواحد (${mixed(1, 1, 2)} م).`
        },
        {
          id: '1-4-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `حاصل ضرب العدد في نظيره الضربي يساوي ${num('1')} دائماً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذه هي قاعدة النظير الضربي، فمثلاً ${eq(`${paren(fracInner(3, 4))} × ${paren(fracInner(4, 3))} = 1`)}.`
        },
        {
          id: '1-4-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يعد كل من العددين ${num('4')} و ${num('0.25')} نظيراً ضربياً للآخر.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `لأن ${eq(`0.25 = ${fracInner(1, 4)}`)}، وحاصل ضرب ${eq(`4 × ${paren(fracInner(1, 4))} = 1`)}.`
        },
        {
          id: '1-4-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `لكل عدد نسبي نظير ضربي، حتى الصفر.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `الصفر ليس له نظير ضربي لأنه لا يمكن القسمة على صفر (${frac(1, 0)} قيمة غير معرّفة).`
        },
        {
          id: '1-4-q10',
          type: 'أكمل / اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يراد طباعة مشروع من ${num('3')} أعمدة. إذا كان عرض الصفحة ${mixed(7, 1, 2)} بوصة، فما عرض كل عمود؟`,
          options: [
            { id: 'a', html: `${mixed(2, 1, 2)} <span>بوصة</span>`, isCorrect: true },
            { id: 'b', html: `${mixed(2, 1, 3)} <span>بوصة</span>`, isCorrect: false },
            { id: 'c', html: `${num('3')} <span>بوصات</span>`, isCorrect: false },
            { id: 'd', html: `${mixed(2, 1, 4)} <span>بوصة</span>`, isCorrect: false }
          ],
          explanation: `نقسم عرض الصفحة على عدد الأعمدة: ${eq(`${paren(mixedInner(7, 1, 2))} ÷ 3 = ${paren(fracInner(15, 2))} × ${paren(fracInner(1, 3))} = ${fracInner(5, 2)} = ${mixedInner(2, 1, 2)}`)} بوصة.`
        },
        {
          id: '1-4-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `اشترى أب ${mixed(8, 2, 4)} كجم من التمر، ووزعها بالتساوي على أبنائه الخمسة. فكم كيلوجراماً نصيب كل ابن؟`,
          options: [
            { id: 'a', html: `${num('1.7')} <span>كجم</span>`, isCorrect: true },
            { id: 'b', html: `${num('1.5')} <span>كجم</span>`, isCorrect: false },
            { id: 'c', html: `${num('2')} <span>كجم</span>`, isCorrect: false },
            { id: 'd', html: `${num('1.25')} <span>كجم</span>`, isCorrect: false }
          ],
          explanation: `${eq(`${mixedInner(8, 2, 4)} = 8.5`)} كجم. وبقسمة ${eq('8.5 ÷ 5 = 1.7')} كجم (أو ${mixed(1, 7, 10)} كجم).`
        },
        {
          id: '1-4-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `ما عدد القطع الخشبية التي طول كل منها ${frac(1, 4)} م ويمكن قصها من لوح خشبي طوله ${mixed(3, 1, 2)} م؟`,
          options: [
            { id: 'a', html: `${num('14')} <span>قطعة</span>`, isCorrect: true },
            { id: 'b', html: `${num('12')} <span>قطعة</span>`, isCorrect: false },
            { id: 'c', html: `${num('7')} <span>قطع</span>`, isCorrect: false },
            { id: 'd', html: `${num('16')} <span>قطعة</span>`, isCorrect: false }
          ],
          explanation: `نقسم طول اللوح على طول القطعة الواحدة: ${eq(`${paren(mixedInner(3, 1, 2))} ÷ ${paren(fracInner(1, 4))} = ${paren(fracInner(7, 2))} × 4 = ${fracInner(28, 2)} = 14`)} قطعة.`
        }
      ]
    },
    {
      id: 'lesson-1-5',
      code: 'الدرس 1-5',
      title: 'جمع الأعداد النسبية ذات المقامات المتشابهة وطرحها',
      description: 'جمع وطرح الكسور والأعداد الكسرية ذات المقامات المتشابهة في أبسط صورة، مع إعادة التجميع وحل المسائل الحياتية.',
      questions: [
        {
          id: '1-5-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج الجمع في أبسط صورة: ${eq(`${paren(fracInner(8, 9))} + ${paren(fracInner(4, 9, true))}`)}`,
          options: [
            { id: 'a', html: frac(4, 9), isCorrect: true },
            { id: 'b', html: frac(4, 9, true), isCorrect: false },
            { id: 'c', html: frac(12, 9), isCorrect: false },
            { id: 'd', html: mixed(1, 1, 3), isCorrect: false }
          ],
          explanation: `المقامات متشابهة (${num('9')})، فنجمع البسطين: ${eq('8 + (−4) = 4')}. إذن الناتج هو ${frac(4, 9)}.`
        },
        {
          id: '1-5-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما ناتج الطرح الآتي في أبسط صورة: ${eq(`${paren(fracInner(2, 9))} − ${paren(fracInner(5, 9, true))}`)}؟`,
          options: [
            { id: 'a', html: frac(7, 9), isCorrect: true },
            { id: 'b', html: frac(7, 9, true), isCorrect: false },
            { id: 'c', html: frac(1, 3), isCorrect: false },
            { id: 'd', html: frac(1, 3, true), isCorrect: false }
          ],
          explanation: `طرح عدد سالب يتحول إلى جمع: ${eq(`${paren(fracInner(2, 9))} + ${paren(fracInner(5, 9))} = ${fracInner(7, 9)}`)}.`
        },
        {
          id: '1-5-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج الجمع في أبسط صورة: ${eq(`${paren(mixedInner(2, 3, 5, true))} + ${paren(mixedInner(1, 1, 5, true))}`)}`,
          options: [
            { id: 'a', html: mixed(3, 4, 5, true), isCorrect: true },
            { id: 'b', html: mixed(1, 2, 5, true), isCorrect: false },
            { id: 'c', html: mixed(3, 4, 5), isCorrect: false },
            { id: 'd', html: mixed(3, 2, 5, true), isCorrect: false }
          ],
          explanation: `نجمع الأعداد الصحيحة السالبة: ${eq('−2 + (−1) = −3')}، ونجمع الكسور: ${eq(`${fracInner(3, 5, true)} + ${paren(fracInner(1, 5, true))} = ${fracInner(4, 5, true)}`)}. إذن الناتج هو ${mixed(3, 4, 5, true)}.`
        },
        {
          id: '1-5-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج الجمع في أبسط صورة: ${eq(`${paren(mixedInner(6, 5, 8))} + ${paren(mixedInner(2, 7, 8))}`)}`,
          options: [
            { id: 'a', html: mixed(9, 1, 2), isCorrect: true },
            { id: 'b', html: mixed(8, 1, 2), isCorrect: false },
            { id: 'c', html: mixed(8, 3, 4), isCorrect: false },
            { id: 'd', html: mixed(9, 1, 4), isCorrect: false }
          ],
          explanation: `نجمع الكسور: ${eq(`${fracInner(5, 8)} + ${fracInner(7, 8)} = ${fracInner(12, 8)} = ${mixedInner(1, 4, 8)} = ${mixedInner(1, 1, 2)}`)}. ثم نجمع الأعداد الصحيحة: ${eq(`6 + 2 + ${mixedInner(1, 1, 2)} = ${mixedInner(9, 1, 2)}`)}.`
        },
        {
          id: '1-5-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ناتج الطرح الآتي في أبسط صورة هو: ${eq(`${paren(mixedInner(3, 3, 8))} − ${paren(mixedInner(5, 7, 8))}`)}`,
          options: [
            { id: 'a', html: mixed(2, 1, 2, true), isCorrect: true },
            { id: 'b', html: mixed(2, 1, 2), isCorrect: false },
            { id: 'c', html: mixed(2, 1, 4, true), isCorrect: false },
            { id: 'd', html: mixed(8, 5, 4), isCorrect: false }
          ],
          explanation: `${eq(`${mixedInner(3, 3, 8)} − ${mixedInner(5, 7, 8)} = −${paren(`${mixedInner(5, 7, 8)} − ${mixedInner(3, 3, 8)}`)} = −${paren(mixedInner(2, 4, 8))} = ${mixedInner(2, 1, 2, true)}`)}.`
        },
        {
          id: '1-5-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `لدى إمام المسجد لفة سجاد طولها ${mixed(5, 1, 4)} م، قص منها ${mixed(2, 3, 4)} م لتغطية ممر المصلى. كم متراً بقي من اللفة؟`,
          options: [
            { id: 'a', html: `${mixed(2, 1, 2)} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${mixed(3, 1, 2)} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${mixed(2, 1, 4)} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${mixed(3, 1, 4)} <span>م</span>`, isCorrect: false }
          ],
          explanation: `نستلف ${num('1')} من الـ ${num('5')} فتصبح ${mixed(4, 5, 4)}. نطرح: ${eq(`${paren(mixedInner(4, 5, 4))} − ${paren(mixedInner(2, 3, 4))} = ${mixedInner(2, 2, 4)} = ${mixedInner(2, 1, 2)}`)} م.`
        },
        {
          id: '1-5-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `لجمع كسرين لهما المقام نفسه، أجمع البسطين ثم أجمع المقامين.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `نجمع البسطين فقط، ويبقى المقام المشترك كما هو دون جمع.`
        },
        {
          id: '1-5-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `ناتج جمع ثلاثة أخماس (${frac(3, 5)}) وأربعة أخماس (${frac(4, 5)}) يساوي واحداً وخُمسين (${mixed(1, 2, 5)}).`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `نجمع البسطين ويبقى المقام ${num('5')}: ${eq(`${fracInner(3, 5)} + ${fracInner(4, 5)} = ${fracInner(7, 5)} = ${mixedInner(1, 2, 5)}`)}.`
        },
        {
          id: '1-5-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `ناتج جمع سالب خمسة أثمان (${frac(5, 8, true)}) وثلاثة أثمان (${frac(3, 8)}) عدد سالب.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `${eq(`${paren(fracInner(5, 8, true))} + ${paren(fracInner(3, 8))} = ${fracInner(2, 8, true)} = ${fracInner(1, 4, true)}`)}، وهو عدد سالب.`
        },
        {
          id: '1-5-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كانت س = ${frac(1, 3)}، و ص = ${frac(2, 3, true)}، فإن قيمة العبارة (س − ص) تساوي ${num('1')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `نعوّض بالقيمتين: ${eq(`${paren(fracInner(1, 3))} − ${paren(fracInner(2, 3, true))} = ${paren(fracInner(1, 3))} + ${paren(fracInner(2, 3))} = ${fracInner(3, 3)} = 1`)}.`
        },
        {
          id: '1-5-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `اشترى رياض ${mixed(13, 1, 3)} م من الخشب لعمل إطارات للنوافذ. إذا استعمل ${mixed(6, 2, 3)} م للنوافذ الأمامية، فكم بقي للنوافذ الخلفية؟`,
          options: [
            { id: 'a', html: `${mixed(6, 2, 3)} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${mixed(7, 1, 3)} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${mixed(6, 1, 3)} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('7')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `نستلف ${num('1')} من الـ ${num('13')} فتصبح ${mixed(12, 4, 3)}. نطرح: ${eq(`${paren(mixedInner(12, 4, 3))} − ${paren(mixedInner(6, 2, 3))} = ${mixedInner(6, 2, 3)}`)} م.`
        },
        {
          id: '1-5-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `احسب الناتج في أبسط صورة: ${eq(`${paren(fracInner(4, 9))} − ${paren(fracInner(7, 9))}`)}`,
          options: [
            { id: 'a', html: frac(1, 3, true), isCorrect: true },
            { id: 'b', html: frac(1, 3), isCorrect: false },
            { id: 'c', html: frac(3, 9, true), isCorrect: false },
            { id: 'd', html: frac(11, 9, true), isCorrect: false }
          ],
          explanation: `${eq(`${fracInner('4 − 7', 9)} = ${fracInner(3, 9, true)}`)}، وبالتبسيط (القسمة على ${num('3')}) يصبح ${frac(1, 3, true)}.`
        }
      ]
    },
    {
      id: 'lesson-1-6',
      code: 'الدرس 1-6',
      title: 'جمع الأعداد النسبية ذات المقامات المختلفة وطرحها',
      description: 'توحيد المقامات باستعمال المضاعف المشترك الأصغر لجمع وطرح الكسور والأعداد الكسرية وحل المسائل الحياتية.',
      questions: [
        {
          id: '1-6-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج الجمع في أبسط صورة: ${eq(`${paren(fracInner(7, 10))} + ${paren(fracInner(3, 4, true))}`)}`,
          options: [
            { id: 'a', html: frac(1, 20, true), isCorrect: true },
            { id: 'b', html: frac(1, 20), isCorrect: false },
            { id: 'c', html: frac(9, 20), isCorrect: false },
            { id: 'd', html: frac(9, 20, true), isCorrect: false }
          ],
          explanation: `المضاعف المشترك الأصغر للمقامين ${num('10')} و ${num('4')} هو ${num('20')}. نوحد المقامات: ${eq(`${paren(fracInner(14, 20))} + ${paren(fracInner(15, 20, true))} = ${fracInner(1, 20, true)}`)}.`
        },
        {
          id: '1-6-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج الجمع في أبسط صورة: ${eq(`${paren(fracInner(5, 8))} + ${paren(fracInner(1, 6))}`)}`,
          options: [
            { id: 'a', html: frac(19, 24), isCorrect: true },
            { id: 'b', html: frac(6, 14), isCorrect: false },
            { id: 'c', html: frac(3, 7), isCorrect: false },
            { id: 'd', html: frac(5, 48), isCorrect: false }
          ],
          explanation: `المقام المشترك الأصغر بين ${num('8')} و ${num('6')} هو ${num('24')}. تصبح المسألة: ${eq(`${paren(fracInner(15, 24))} + ${paren(fracInner(4, 24))} = ${fracInner(19, 24)}`)}.`
        },
        {
          id: '1-6-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ناتج الطرح في أبسط صورة: ${eq(`${paren(mixedInner(2, 4, 9))} − ${paren(mixedInner(1, 1, 3))}`)}`,
          options: [
            { id: 'a', html: mixed(1, 1, 9), isCorrect: true },
            { id: 'b', html: mixed(1, 3, 6), isCorrect: false },
            { id: 'c', html: mixed(1, 5, 6), isCorrect: false },
            { id: 'd', html: mixed(3, 7, 9), isCorrect: false }
          ],
          explanation: `نحول ${frac(1, 3)} إلى ${frac(3, 9)}، ثم نطرح الأعداد الصحيحة والكسور: ${eq('(2 − 1)')} و ${eq(`${paren(`${fracInner(4, 9)} − ${fracInner(3, 9)}`)} = ${fracInner(1, 9)}`)}، فيصبح الناتج ${mixed(1, 1, 9)}.`
        },
        {
          id: '1-6-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أمضت سعاد في الدراسة ${frac(2, 3)} الساعة يوم الأربعاء، و ${mixed(1, 1, 2)} ساعة يوم الخميس. فكم ساعة أمضت في الدراسة خلال اليومين؟`,
          options: [
            { id: 'a', html: `${mixed(2, 1, 6)} <span>ساعة</span>`, isCorrect: true },
            { id: 'b', html: `${mixed(1, 4, 7)} <span>ساعة</span>`, isCorrect: false },
            { id: 'c', html: `${mixed(1, 1, 4)} <span>ساعة</span>`, isCorrect: false },
            { id: 'd', html: `${mixed(2, 1, 2)} <span>ساعة</span>`, isCorrect: false }
          ],
          explanation: `نوحد المقامات على ${num('6')}: ${eq(`${paren(fracInner(4, 6))} + ${paren(mixedInner(1, 3, 6))} = ${mixedInner(1, 7, 6)} = ${mixedInner(2, 1, 6)}`)} ساعة.`
        },
        {
          id: '1-6-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الكسور التالية يكافئ مجموع ${eq(`${paren(fracInner(3, 5))} + ${paren(fracInner(3, 10))}`)}؟`,
          options: [
            { id: 'a', html: frac(9, 10), isCorrect: true },
            { id: 'b', html: frac(6, 15), isCorrect: false },
            { id: 'c', html: frac(9, 50), isCorrect: false },
            { id: 'd', html: frac(3, 10), isCorrect: false }
          ],
          explanation: `نحول ${frac(3, 5)} إلى ${frac(6, 10)}، ثم نجمع: ${eq(`${fracInner(6, 10)} + ${fracInner(3, 10)} = ${fracInner(9, 10)}`)}.`
        },
        {
          id: '1-6-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `لعبت الجوهرة ${mixed(1, 1, 2)} ساعة، ودرست ${mixed(2, 1, 4)} ساعة، وقامت ببعض الأعمال المنزلية لمدة ${frac(1, 2)} ساعة. كم ساعة قضتها في هذه المهام؟`,
          options: [
            { id: 'a', html: `${mixed(4, 1, 4)} <span>ساعات</span>`, isCorrect: true },
            { id: 'b', html: `${mixed(3, 1, 2)} <span>ساعات</span>`, isCorrect: false },
            { id: 'c', html: `${num('4')} <span>ساعات</span>`, isCorrect: false },
            { id: 'd', html: `${mixed(4, 1, 2)} <span>ساعات</span>`, isCorrect: false }
          ],
          explanation: `نجمع الأنصاف أولاً: ${eq(`${paren(mixedInner(1, 1, 2))} + ${paren(fracInner(1, 2))} = 2`)} ساعة. ثم نضيف ${mixed(2, 1, 4)} ساعة ليصبح الناتج ${mixed(4, 1, 4)} ساعات.`
        },
        {
          id: '1-6-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `ناتج طرح ثلث (${frac(1, 3)}) من نصف (${frac(1, 2)}) يساوي سدساً (${frac(1, 6)}).`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `نوحد المقامين على ${num('6')}: ${eq(`${paren(fracInner(1, 2))} − ${paren(fracInner(1, 3))} = ${paren(fracInner(3, 6))} − ${paren(fracInner(2, 6))} = ${fracInner(1, 6)}`)}.`
        },
        {
          id: '1-6-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `ناتج جمع ربع (${frac(1, 4)}) وثلث (${frac(1, 3)}) يساوي سبعَين (${frac(2, 7)}) لأن ${eq('1 + 1 = 2')} و ${eq('4 + 3 = 7')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `لا تُجمع المقامات أبداً؛ بل نوحدها على ${num('12')}: ${eq(`${paren(fracInner(3, 12))} + ${paren(fracInner(4, 12))} = ${fracInner(7, 12)}`)}.`
        },
        {
          id: '1-6-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يجب إيجاد المقام المشترك قبل جمع أو طرح كسرين بمقامين مختلفين.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `توحيد المقامات شرط أساسي لإتمام عمليتي الجمع والطرح للكسور ذات المقامات المختلفة.`
        },
        {
          id: '1-6-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `ناتج طرح ربع (${frac(1, 4)}) من سالب نصف (${frac(1, 2, true)}) يساوي سالب ربع (${frac(1, 4, true)}).`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `نوحد المقامين على ${num('4')}: ${eq(`${paren(fracInner(1, 2, true))} − ${paren(fracInner(1, 4))} = ${paren(fracInner(2, 4, true))} − ${paren(fracInner(1, 4))} = ${fracInner(3, 4, true)}`)}.`
        },
        {
          id: '1-6-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `يعيش في الصين ${frac(1, 5)} سكان العالم تقريباً، ويعيش في الهند ${frac(1, 6)} سكان العالم. ما الكسر الذي يمثل السكان في بقية بلدان العالم؟`,
          options: [
            { id: 'a', html: frac(19, 30), isCorrect: true },
            { id: 'b', html: frac(11, 30), isCorrect: false },
            { id: 'c', html: frac(2, 11), isCorrect: false },
            { id: 'd', html: frac(1, 30), isCorrect: false }
          ],
          explanation: `مجموع الصين والهند: ${eq(`${paren(fracInner(1, 5))} + ${paren(fracInner(1, 6))} = ${paren(fracInner(6, 30))} + ${paren(fracInner(5, 30))} = ${fracInner(11, 30)}`)}. الباقي: ${eq(`1 − ${paren(fracInner(11, 30))} = ${fracInner(19, 30)}`)}.`
        },
        {
          id: '1-6-q12',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `يحتاج مزارع إلى ${mixed(3, 1, 4)} كجم سماد لحديقته. فإذا كان لديه ${mixed(1, 1, 2)} كجم، فما الكمية الإضافية التي يحتاج إليها؟`,
          options: [
            { id: 'a', html: `${mixed(1, 3, 4)} <span>كجم</span>`, isCorrect: true },
            { id: 'b', html: `${mixed(2, 1, 4)} <span>كجم</span>`, isCorrect: false },
            { id: 'c', html: `${mixed(1, 1, 2)} <span>كجم</span>`, isCorrect: false },
            { id: 'd', html: `${num('2')} <span>كجم</span>`, isCorrect: false }
          ],
          explanation: `نوحد المقامين ونستلف ${num('1')}: ${eq(`${paren(mixedInner(3, 1, 4))} − ${paren(mixedInner(1, 1, 2))} = ${paren(mixedInner(2, 5, 4))} − ${paren(mixedInner(1, 2, 4))} = ${mixedInner(1, 3, 4)}`)} كجم.`
        }
      ]
    },
    {
      id: 'lesson-1-7',
      code: 'الدرس 1-7',
      title: 'استراتيجية حل المسألة: البحث عن نمط',
      description: 'تطبيق خطوات حل المسألة الأربع واكتشاف الأنماط العددية والكسور والدورات لحل المسائل الحياتية.',
      questions: [
        {
          id: '1-7-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما الحد التالي في النمط: ${num('50')} ، ${num('43')} ، ${num('36')} ، ${num('29')} ، …؟`,
          options: [
            { id: 'a', html: num('22'), isCorrect: true },
            { id: 'b', html: num('21'), isCorrect: false },
            { id: 'c', html: num('23'), isCorrect: false },
            { id: 'd', html: num('15'), isCorrect: false }
          ],
          explanation: `النمط هو طرح ${num('7')} في كل مرة: ${eq('50 − 7 = 43')}، ${eq('43 − 7 = 36')}، ${eq('36 − 7 = 29')}، إذن ${eq('29 − 7 = 22')}.`
        },
        {
          id: '1-7-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي العبارات الآتية تصف النمط: ${num('3')} ، ${num('7')} ، ${num('11')} ، ${num('15')} ، …؟`,
          options: [
            { id: 'a', html: `أضيف ${num('4')} إلى الحد السابق`, isCorrect: true },
            { id: 'b', html: `أضرب الحد السابق في ${num('2')} ثم أضيف ${num('1')}`, isCorrect: false },
            { id: 'c', html: `أضيف ${num('3')} إلى الحد السابق`, isCorrect: false },
            { id: 'd', html: `أضرب الحد السابق في ${num('3')}`, isCorrect: false }
          ],
          explanation: `الفرق بين كل حد والحد الذي يسبقه ثابت ويساوي ${num('4')} (${eq('7 − 3 = 4')}، ${eq('11 − 7 = 4')}، ${eq('15 − 11 = 4')}).`
        },
        {
          id: '1-7-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما الحد التالي في النمط: ${num('5')} ، ${num('6')} ، ${num('8')} ، ${num('11')} ، ${num('15')} ، …؟`,
          options: [
            { id: 'a', html: num('20'), isCorrect: true },
            { id: 'b', html: num('19'), isCorrect: false },
            { id: 'c', html: num('21'), isCorrect: false },
            { id: 'd', html: num('30'), isCorrect: false }
          ],
          explanation: `مقدار الزيادة يزداد بمقدار ${num('1')} في كل مرة (${num('+1')}، ${num('+2')}، ${num('+3')}، ${num('+4')})، لذا نضيف ${num('+5')} إلى ${num('15')} ليصبح ${num('20')}.`
        },
        {
          id: '1-7-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما الحد التالي في النمط الآتي: ${frac(1, 2)} ، ${frac(2, 3)} ، ${frac(3, 4)} ، ${frac(4, 5)} ، …؟`,
          options: [
            { id: 'a', html: frac(5, 6), isCorrect: true },
            { id: 'b', html: frac(4, 6), isCorrect: false },
            { id: 'c', html: frac(5, 7), isCorrect: false },
            { id: 'd', html: frac(1, 7), isCorrect: false }
          ],
          explanation: `البسط يزيد بمقدار ${num('1')} في كل مرة (${num('1')}، ${num('2')}، ${num('3')}، ${num('4')}، ${num('5')}) والمقام يزيد بمقدار ${num('1')} في كل مرة (${num('2')}، ${num('3')}، ${num('4')}، ${num('5')}، ${num('6')})، فيكون الحد التالي ${frac(5, 6)}.`
        },
        {
          id: '1-7-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `تقوم شركة ببناء بناية جديدة، أصبح ارتفاعها ${num('10')} أقدام بعد ${num('5')} أيام، و ${num('20')} قدماً بعد ${num('10')} أيام، و ${num('30')} قدماً بعد ${num('15')} يوماً. بعد كم يوم يصبح ارتفاعها ${num('70')} قدماً؟`,
          options: [
            { id: 'a', html: `${num('35')} <span>يوماً</span>`, isCorrect: true },
            { id: 'b', html: `${num('20')} <span>يوماً</span>`, isCorrect: false },
            { id: 'c', html: `${num('40')} <span>يوماً</span>`, isCorrect: false },
            { id: 'd', html: `${num('70')} <span>يوماً</span>`, isCorrect: false }
          ],
          explanation: `البناية ترتفع ${num('10')} أقدام كل ${num('5')} أيام (أي قدمين كل يوم). للوصول إلى ${num('70')} قدماً: ${eq('70 ÷ 2 = 35')} يوماً.`
        },
        {
          id: '1-7-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في النمط: ${num('3')} ، ${num('9')} ، ${num('27')} ، ${num('81')} ، ${num('243')} ، … كل حد ثلاثة أمثال الحد السابق. ما رقم الآحاد في الحد العشرين؟`,
          options: [
            { id: 'a', html: num('1'), isCorrect: true },
            { id: 'b', html: num('3'), isCorrect: false },
            { id: 'c', html: num('9'), isCorrect: false },
            { id: 'd', html: num('7'), isCorrect: false }
          ],
          explanation: `أرقام الآحاد تتكرر بدورة من ${num('4')} أرقام: (${num('3')}، ${num('9')}، ${num('7')}، ${num('1')}). وبما أن ${num('20')} يقبل القسمة على ${num('4')} بدون باقٍ، فرقم الآحاد هو الرقم الرابع في الدورة وهو ${num('1')}.`
        },
        {
          id: '1-7-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `في النمط ${num('1')} ، ${num('3')} ، ${num('2')} ، ${num('4')} ، ${num('3')} ، ${num('5')} ، … يكون الحد التالي ${num('4')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `النمط هو (${num('+2')}) ثم (${num('−1')}): ${eq('1 + 2 = 3')}، ${eq('3 − 1 = 2')}، ${eq('2 + 2 = 4')}، ${eq('4 − 1 = 3')}، ${eq('3 + 2 = 5')}، إذن التالي ${eq('5 − 1 = 4')}.`
        },
        {
          id: '1-7-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `خطوات خطة حل المسألة بالترتيب هي: افهم، ثم خطط، ثم حل، ثم تحقق.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذا هو الترتيب المنهجي المعتمد للخطوات الأربع لحل المسائل الرياضية.`
        },
        {
          id: '1-7-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كانت الساعة الآن ${num('8')} صباحاً، فبعد ${num('50')} ساعة تكون الساعة ${num('10')} مساءً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `بعد ${num('48')} ساعة (يومين كاملين) تكون الساعة ${num('8')} صباحاً أيضاً. نضيف ساعتين فتكون الساعة ${num('10')} صباحاً وليست مساءً.`
        },
        {
          id: '1-7-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `قرأ صالح ${num('175')} صفحة في الأسبوع الأول، و ${num('210')} صفحات في الأسبوع الثاني، و ${num('245')} صفحة في الأسبوع الثالث. إذا استمر بالمعدل نفسه، فكم صفحة يقرأ في الأسبوع الرابع؟`,
          options: [
            { id: 'a', html: `${num('280')} <span>صفحة</span>`, isCorrect: true },
            { id: 'b', html: `${num('275')} <span>صفحة</span>`, isCorrect: false },
            { id: 'c', html: `${num('290')} <span>صفحة</span>`, isCorrect: false },
            { id: 'd', html: `${num('300')} <span>صفحة</span>`, isCorrect: false }
          ],
          explanation: `النمط هو إضافة ${num('35')} صفحة كل أسبوع: ${eq('245 + 35 = 280')} صفحة.`
        },
        {
          id: '1-7-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `صُممت مقاعد مسرح المدرسة كالتالي: في الصف الأول ${num('12')} مقعداً، وفي الثاني ${num('17')} مقعداً، وفي الثالث ${num('22')} مقعداً… وهكذا. ما عدد المقاعد في الصف التاسع؟`,
          options: [
            { id: 'a', html: `${num('52')} <span>مقعداً</span>`, isCorrect: true },
            { id: 'b', html: `${num('47')} <span>مقعداً</span>`, isCorrect: false },
            { id: 'c', html: `${num('57')} <span>مقعداً</span>`, isCorrect: false },
            { id: 'd', html: `${num('42')} <span>مقعداً</span>`, isCorrect: false }
          ],
          explanation: `كل صف يزيد ${num('5')} مقاعد عن سابقه. عدد الزيادات من الصف الأول إلى التاسع هو ${num('8')} زيادات: ${eq('12 + (8 × 5) = 12 + 40 = 52')} مقعداً.`
        },
        {
          id: '1-7-q12',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `أسقطت كرة من ارتفاع ${num('270')} سم، فكانت ارتفاعاتها في الارتدادات الثلاثة الأولى: ${num('180')} سم، ${num('120')} سم، ${num('80')} سم على الترتيب. بعد أي ارتداد يصبح ارتفاعها أقل من ${num('30')} سم؟`,
          options: [
            { id: 'a', html: 'الارتداد السادس', isCorrect: true },
            { id: 'b', html: 'الارتداد الرابع', isCorrect: false },
            { id: 'c', html: 'الارتداد الخامس', isCorrect: false },
            { id: 'd', html: 'الارتداد السابع', isCorrect: false }
          ],
          explanation: `في كل ارتداد يُضرب الارتفاع في ${frac(2, 3)}. الرابع: ${eq(`80 × ${fracInner(2, 3)} ≈ 53.3`)} سم. الخامس: ${eq('≈ 35.6')} سم. السادس: ${eq('≈ 23.7')} سم (أقل من ${num('30')} سم).`
        }
      ]
    },
    {
      id: 'lesson-1-8',
      code: 'الدرس 1-8',
      title: 'القوى والأسس',
      description: 'كتابة العبارات باستعمال الأسس، وحساب القوى الموجبة والسالبة والأس الصفري، وتطبيقها في المسائل الحياتية.',
      questions: [
        {
          id: '1-8-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في العبارة ${pow('5', '3')}، ماذا يسمى العدد ${num('5')}؟`,
          options: [
            { id: 'a', html: 'الأساس', isCorrect: true },
            { id: 'b', html: 'الأس', isCorrect: false },
            { id: 'c', html: 'القوة', isCorrect: false },
            { id: 'd', html: 'العامل المكرر', isCorrect: false }
          ],
          explanation: `في القوى والأسس، العدد الذي يُضرب في نفسه (الأسفل) يسمى الأساس، والعدد العلوي يسمى الأس.`
        },
        {
          id: '1-8-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي العبارات التالية تكافئ ${eq(`${powInner('2', '3')} × ${powInner('4', '2')}`)}؟`,
          options: [
            { id: 'a', html: eq('2 × 2 × 2 × 4 × 4'), isCorrect: true },
            { id: 'b', html: eq('2 × 3 × 4 × 2'), isCorrect: false },
            { id: 'c', html: eq('2 + 2 + 2 + 4 + 4'), isCorrect: false },
            { id: 'd', html: eq('2 × 2 × 4 × 4 × 4'), isCorrect: false }
          ],
          explanation: `${pow('2', '3')} تعني ضرب ${num('2')} في نفسه ${num('3')} مرات، و ${pow('4', '2')} تعني ضرب ${num('4')} في نفسه مرتين.`
        },
        {
          id: '1-8-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `تُكتب العبارة (ن × م × ن × ن × م × ن) باستعمال الأسس على الصورة:`,
          options: [
            { id: 'a', html: `${arPow('ن', '4')} × ${arPow('م', '2')}`, isCorrect: true },
            { id: 'b', html: `${arPow('ن', '2')} × ${arPow('م', '4')}`, isCorrect: false },
            { id: 'c', html: `${arPow('ن', '4')} × م`, isCorrect: false },
            { id: 'd', html: `${arPow('ن', '3')} × ${arPow('م', '2')}`, isCorrect: false }
          ],
          explanation: `تكرر الحرف (ن) أربع مرات فيُكتب ${arPow('ن', '4')}، وتكرر الحرف (م) مرتين فيُكتب ${arPow('م', '2')}.`
        },
        {
          id: '1-8-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `احسب قيمة: ${pow('2', '4')}`,
          options: [
            { id: 'a', html: num('16'), isCorrect: true },
            { id: 'b', html: num('8'), isCorrect: false },
            { id: 'c', html: num('6'), isCorrect: false },
            { id: 'd', html: num('32'), isCorrect: false }
          ],
          explanation: `${eq(`${powInner('2', '4')} = 2 × 2 × 2 × 2 = 16`)}.`
        },
        {
          id: '1-8-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قيمة العبارة ${eq(`9 × ${powInner('5', '2')}`)} تساوي:`,
          options: [
            { id: 'a', html: num('225'), isCorrect: true },
            { id: 'b', html: num('45'), isCorrect: false },
            { id: 'c', html: num('90'), isCorrect: false },
            { id: 'd', html: num('125'), isCorrect: false }
          ],
          explanation: `نحسب الأس أولاً: ${eq(`${powInner('5', '2')} = 25`)}، ثم نضرب في ${num('9')}: ${eq('9 × 25 = 225')}.`
        },
        {
          id: '1-8-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قيمة: ${pow('9', '−2')}؟`,
          options: [
            { id: 'a', html: frac(1, 81), isCorrect: true },
            { id: 'b', html: num('−81'), isCorrect: false },
            { id: 'c', html: num('−18'), isCorrect: false },
            { id: 'd', html: num('81'), isCorrect: false }
          ],
          explanation: `الأس السالب يعني مقلوب القوة الموجبة: ${eq(`${powInner('9', '−2')} = ${fracInner(1, powInner('9', '2'))} = ${fracInner(1, 81)}`)}.`
        },
        {
          id: '1-8-q7',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قيمة: ${fracPow(3, 4, '3')}؟`,
          options: [
            { id: 'a', html: frac(27, 64), isCorrect: true },
            { id: 'b', html: frac(9, 12), isCorrect: false },
            { id: 'c', html: frac(9, 16), isCorrect: false },
            { id: 'd', html: frac(27, 12), isCorrect: false }
          ],
          explanation: `نرفع البسط والمقام للأس ${num('3')}: ${eq(`${powInner('3', '3')} = 27`)}، و ${eq(`${powInner('4', '3')} = 64`)}، إذن الناتج ${frac(27, 64)}.`
        },
        {
          id: '1-8-q8',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قيمة العبارة ${eq(`${powInner('2', '4')} × ${powInner('3', '3')}`)}؟`,
          options: [
            { id: 'a', html: num('432'), isCorrect: true },
            { id: 'b', html: num('216'), isCorrect: false },
            { id: 'c', html: num('324'), isCorrect: false },
            { id: 'd', html: num('648'), isCorrect: false }
          ],
          explanation: `${eq(`${powInner('2', '4')} = 16`)}، و ${eq(`${powInner('3', '3')} = 27`)}. بالضرب: ${eq('16 × 27 = 432')}.`
        },
        {
          id: '1-8-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `العدد ${num('15')} مرفوعاً للأس صفر (${pow('15', '0')}) يساوي صفراً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `أي عدد غير الصفر مرفوع للأس صفر يساوي ${num('1')} دائماً (${eq(`${powInner('15', '0')} = 1`)}).`
        },
        {
          id: '1-8-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `قيمة ${pow('2', '−4')} تساوي ${num('(−16)')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `الأس السالب لا يجعل العدد سالباً، بل يقلبه ليصبح كسراً موجباً: ${eq(`${powInner('2', '−4')} = ${fracInner(1, 16)}`)}.`
        },
        {
          id: '1-8-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `وفر محمد مبلغ ${num('1000')} ريال، ويتضاعف المبلغ كل ${num('8')} سنوات. كم يصبح المبلغ بعد ${num('40')} سنة؟`,
          options: [
            { id: 'a', html: `${num('32000')} <span>ريال</span>`, isCorrect: true },
            { id: 'b', html: `${num('16000')} <span>ريال</span>`, isCorrect: false },
            { id: 'c', html: `${num('5000')} <span>ريال</span>`, isCorrect: false },
            { id: 'd', html: `${num('64000')} <span>ريال</span>`, isCorrect: false }
          ],
          explanation: `عدد مرات التضاعف = ${eq('40 ÷ 8 = 5')} مرات. المبلغ = ${eq(`1000 × ${powInner('2', '5')} = 1000 × 32 = 32000`)} ريال.`
        },
        {
          id: '1-8-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أوجد قيمة العبارة (${arPow('س', '3')} × ${arPow('ص', '−1')}) إذا كانت س = ${num('2')} ، ص = ${num('8')}:`,
          options: [
            { id: 'a', html: num('1'), isCorrect: true },
            { id: 'b', html: num('64'), isCorrect: false },
            { id: 'c', html: frac(1, 8), isCorrect: false },
            { id: 'd', html: num('2'), isCorrect: false }
          ],
          explanation: `${arPow('س', '3')} = ${eq(`${powInner('2', '3')} = 8`)}، و ${arPow('ص', '−1')} = ${frac(1, 8)}. بالضرب: ${eq(`8 × ${paren(fracInner(1, 8))} = 1`)}.`
        }
      ]
    },
    {
      id: 'lesson-1-9',
      code: 'الدرس 1-9',
      title: 'الصيغة العلمية',
      description: 'التحويل بين الصيغة القياسية والصيغة العلمية للأعداد الكبيرة جداً والصغيرة جداً، والمقارنة بينها.',
      questions: [
        {
          id: '1-9-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `عند كتابة العدد ${eq(`7.2 × ${powInner('10', '5')}`)} بالصيغة القياسية، فإن الفاصلة العشرية تتحرك:`,
          options: [
            { id: 'a', html: `${num('5')} منازل إلى اليمين`, isCorrect: true },
            { id: 'b', html: `${num('5')} منازل إلى اليسار`, isCorrect: false },
            { id: 'c', html: `${num('7')} منازل إلى اليمين`, isCorrect: false },
            { id: 'd', html: 'منزلتين إلى اليمين', isCorrect: false }
          ],
          explanation: `عند الضرب في قوة موجبة للعدد ${num('10')} (مثل ${pow('10', '5')})، تتحرك الفاصلة العشرية إلى اليمين بعدد قيمة الأس (${num('5')} منازل).`
        },
        {
          id: '1-9-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `الصيغة العلمية للعدد ${num('0.000608')} هي:`,
          options: [
            { id: 'a', html: eq(`6.08 × ${powInner('10', '−4')}`), isCorrect: true },
            { id: 'b', html: eq(`6.08 × ${powInner('10', '4')}`), isCorrect: false },
            { id: 'c', html: eq(`6.08 × ${powInner('10', '−6')}`), isCorrect: false },
            { id: 'd', html: eq(`6.08 × ${powInner('10', '−3')}`), isCorrect: false }
          ],
          explanation: `نحرك الفاصلة ${num('4')} منازل إلى اليمين لتصبح ${num('6.08')}، ولأن العدد الأصلي أقل من ${num('1')} يكون الأس سالباً (${num('−4')}).`
        },
        {
          id: '1-9-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان ${eq(`3400000 = 3.4 × ${powInner('10', 'ن')}`)}، فإن قيمة (ن) هي:`,
          options: [
            { id: 'a', html: num('6'), isCorrect: true },
            { id: 'b', html: num('5'), isCorrect: false },
            { id: 'c', html: num('7'), isCorrect: false },
            { id: 'd', html: num('4'), isCorrect: false }
          ],
          explanation: `لتحويل ${num('3400000')} إلى ${num('3.4')} نحرك الفاصلة ${num('6')} منازل إلى اليسار، إذن قيمة الأس (ن) تساوي ${num('6')}.`
        },
        {
          id: '1-9-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `اكتب العدد ${eq(`3.471 × ${powInner('10', '−5')}`)} بالصيغة القياسية:`,
          options: [
            { id: 'a', html: num('0.00003471'), isCorrect: true },
            { id: 'b', html: num('0.0003471'), isCorrect: false },
            { id: 'c', html: num('347100'), isCorrect: false },
            { id: 'd', html: num('3471000'), isCorrect: false }
          ],
          explanation: `الأس السالب (${num('−5')}) يعني تحريك الفاصلة ${num('5')} منازل إلى اليسار مع إضافة ${num('4')} أصفار قبل الرقم ${num('3')}.`
        },
        {
          id: '1-9-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يوجد ${num('86400')} ثانية في اليوم الذي يتكون من ${num('24')} ساعة. اكتب هذا العدد بالصيغة العلمية:`,
          options: [
            { id: 'a', html: eq(`8.64 × ${powInner('10', '4')}`), isCorrect: true },
            { id: 'b', html: eq(`8.64 × ${powInner('10', '−4')}`), isCorrect: false },
            { id: 'c', html: eq(`86.4 × ${powInner('10', '3')}`), isCorrect: false },
            { id: 'd', html: eq(`8.64 × ${powInner('10', '5')}`), isCorrect: false }
          ],
          explanation: `نحرك الفاصلة ${num('4')} منازل إلى اليسار لتصبح ${num('8.64')} مضروبة في ${pow('10', '4')}.`
        },
        {
          id: '1-9-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما الصيغة العلمية للعدد ${num('0.00000035')}؟`,
          options: [
            { id: 'a', html: eq(`3.5 × ${powInner('10', '−7')}`), isCorrect: true },
            { id: 'b', html: eq(`3.5 × ${powInner('10', '7')}`), isCorrect: false },
            { id: 'c', html: eq(`3.5 × ${powInner('10', '−6')}`), isCorrect: false },
            { id: 'd', html: eq(`35 × ${powInner('10', '−8')}`), isCorrect: false }
          ],
          explanation: `نعد المنازل من الفاصلة الأصلية إلى ما بعد الرقم ${num('3')} فنجدها ${num('7')} منازل إلى اليمين، إذن الأس (${num('−7')}).`
        },
        {
          id: '1-9-q7',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الأعداد الآتية هو الأصغر؟`,
          options: [
            { id: 'a', html: eq(`1.05 × ${powInner('10', '−3')}`), isCorrect: true },
            { id: 'b', html: eq(`9.9 × ${powInner('10', '−2')}`), isCorrect: false },
            { id: 'c', html: eq(`8.2 × ${powInner('10', '3')}`), isCorrect: false },
            { id: 'd', html: eq(`2.8 × ${powInner('10', '−1')}`), isCorrect: false }
          ],
          explanation: `نقارن الأسس أولاً؛ أصغر أس هو (${num('−3')}) مما يجعل ${eq(`1.05 × ${powInner('10', '−3')}`)} (${num('0.00105')}) هو العدد الأصغر.`
        },
        {
          id: '1-9-q8',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `بُعد الأرض عن الشمس حوالي ${num('149000000')} كم. يُكتب هذا العدد بالصيغة العلمية على النحو:`,
          options: [
            { id: 'a', html: eq(`1.49 × ${powInner('10', '8')}`), isCorrect: true },
            { id: 'b', html: eq(`1.49 × ${powInner('10', '6')}`), isCorrect: false },
            { id: 'c', html: eq(`1.49 × ${powInner('10', '−8')}`), isCorrect: false },
            { id: 'd', html: eq(`1.49 × ${powInner('10', '−6')}`), isCorrect: false }
          ],
          explanation: `نحرك الفاصلة ${num('8')} منازل إلى اليسار لتقع بين ${num('1')} و ${num('4')}، فيصبح الناتج ${eq(`1.49 × ${powInner('10', '8')}`)}.`
        },
        {
          id: '1-9-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يكون العدد بالصيغة العلمية إذا كان على صورة ضرب أي عدد في قوة للعدد ${num('10')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `يشترط في الصيغة العلمية أن يكون العامل الأول أكبر من أو يساوي ${num('1')} وأقل من ${num('10')} تماماً (وليس أي عدد).`
        },
        {
          id: '1-9-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا ضُرب عدد في إحدى القوى السالبة للعدد ${num('10')} فإن الفاصلة العشرية تتحرك إلى اليسار.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `القوى السالبة للعدد ${num('10')} تصغّر العدد، لذلك تتحرك الفاصلة العشرية إلى اليسار.`
        },
        {
          id: '1-9-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `ينفذ حاسوب في معمل المدرسة العملية الحسابية الواحدة في ${num('0.00025')} ثانية تقريباً. اكتب هذا الزمن بالصيغة العلمية:`,
          options: [
            { id: 'a', html: eq(`2.5 × ${powInner('10', '−4')}`), isCorrect: true },
            { id: 'b', html: eq(`2.5 × ${powInner('10', '4')}`), isCorrect: false },
            { id: 'c', html: eq(`2.5 × ${powInner('10', '−3')}`), isCorrect: false },
            { id: 'd', html: eq(`25 × ${powInner('10', '−5')}`), isCorrect: false }
          ],
          explanation: `لتحريك الفاصلة بعد الرقم ${num('2')} نتحرك ${num('4')} منازل إلى اليمين، فيصبح الزمن ${eq(`2.5 × ${powInner('10', '−4')}`)} ثانية.`
        },
        {
          id: '1-9-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أي العددين أكبر: ${eq(`3.5 × ${powInner('10', '4')}`)} أم ${eq(`2.1 × ${powInner('10', '5')}`)}؟`,
          options: [
            { id: 'a', html: eq(`2.1 × ${powInner('10', '5')}`), isCorrect: true },
            { id: 'b', html: eq(`3.5 × ${powInner('10', '4')}`), isCorrect: false },
            { id: 'c', html: 'متساويان', isCorrect: false }
          ],
          explanation: `عند المقارنة في الصيغة العلمية ننظر إلى الأس أولاً؛ بما أن الأس ${num('5')} أكبر من الأس ${num('4')}، فإن ${eq(`2.1 × ${powInner('10', '5')}`)} (${num('210000')}) أكبر من ${eq(`3.5 × ${powInner('10', '4')}`)} (${num('35000')}).`
        }
      ]
    }
  ];

  /* ==================== CHAPTER 2 CURRICULUM DATA ==================== */
  const CHAPTER_2_LESSONS = [
    {
      id: 'lesson-2-1',
      code: 'الدرس 2-1',
      title: 'الجذور التربيعية',
      description: 'إيجاد الجذور التربيعية للأعداد الصحيحة والكسور والأعداد العشرية، وحل المعادلات التربيعية البسيطة ومسائل المربع.',
      questions: [
        {
          id: '2-1-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد قيمة الجذر التربيعي الآتي: ${sqrt('25')}`,
          options: [
            { id: 'a', html: num('5'), isCorrect: true },
            { id: 'b', html: num('−5'), isCorrect: false },
            { id: 'c', html: num('15'), isCorrect: false },
            { id: 'd', html: num('6'), isCorrect: false }
          ],
          explanation: `رمز الجذر بدون إشارة يعني الجذر التربيعي الموجب، وبما أن ${eq('5 × 5 = 25')} فإن ${eq(`${sqrtInner('25')} = 5`)}.`
        },
        {
          id: '2-1-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يسمى العدد ${num('100')} مربعاً كاملاً لأنه:`,
          options: [
            { id: 'a', html: `مربع العدد الصحيح ${num('10')}`, isCorrect: true },
            { id: 'b', html: 'عدد زوجي', isCorrect: false },
            { id: 'c', html: `أكبر من ${num('10')}`, isCorrect: false },
            { id: 'd', html: `يقبل القسمة على ${num('5')}`, isCorrect: false }
          ],
          explanation: `المربع الكامل هو العدد الذي ينتج عن ضرب عدد صحيح في نفسه (${eq('10 × 10 = 100')}).`
        },
        {
          id: '2-1-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد قيمة الجذر التربيعي الآتي: ${sqrt(fracInner(4, 25), true)}`,
          options: [
            { id: 'a', html: frac(2, 5, true), isCorrect: true },
            { id: 'b', html: frac(2, 5), isCorrect: false },
            { id: 'c', html: frac(4, 5, true), isCorrect: false },
            { id: 'd', html: frac(2, 25, true), isCorrect: false }
          ],
          explanation: `جذر البسط ${eq(`${sqrtInner('4')} = 2`)}، وجذر المقام ${eq(`${sqrtInner('25')} = 5`)}، ومع الإشارة السالبة خارج الجذر يصبح الناتج ${frac(2, 5, true)}.`
        },
        {
          id: '2-1-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد قيمة الجذر التربيعي الآتي: ${sqrt('2.56')}`,
          options: [
            { id: 'a', html: num('1.6'), isCorrect: true },
            { id: 'b', html: num('16'), isCorrect: false },
            { id: 'c', html: num('25.6'), isCorrect: false },
            { id: 'd', html: num('0.256'), isCorrect: false }
          ],
          explanation: `بما أن ${eq('16 × 16 = 256')}، فإن ${eq('1.6 × 1.6 = 2.56')}، إذن ${eq(`${sqrtInner('2.56')} = 1.6`)}.`
        },
        {
          id: '2-1-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما حل المعادلة: ${arPow('ف', '2')} = ${num('576')}؟`,
          options: [
            { id: 'a', html: `${num('24')} <span>أو</span> ${num('−24')}`, isCorrect: true },
            { id: 'b', html: `${num('24')} <span>فقط</span>`, isCorrect: false },
            { id: 'c', html: `${num('−24')} <span>فقط</span>`, isCorrect: false },
            { id: 'd', html: `${num('23')} <span>أو</span> ${num('−23')}`, isCorrect: false }
          ],
          explanation: `لحل معادلة تربيعية نأخذ الجذرين التربيعيين (الموجب والسالب)؛ وبما أن ${eq(`${powInner('24', '2')} = 576`)} و ${eq(`${powInner('(−24)', '2')} = 576`)}، فإن الحل هو ${num('24')} أو ${num('−24')}.`
        },
        {
          id: '2-1-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `الجذران التربيعيان للعدد ${num('256')} هما:`,
          options: [
            { id: 'a', html: `${num('16')} <span>و</span> ${num('−16')}`, isCorrect: true },
            { id: 'b', html: `${num('16')} <span>فقط</span>`, isCorrect: false },
            { id: 'c', html: `${num('−16')} <span>فقط</span>`, isCorrect: false },
            { id: 'd', html: `${num('128')} <span>و</span> ${num('−128')}`, isCorrect: false }
          ],
          explanation: `لكل عدد موجب جذران تربيعيان (أحدهما موجب والآخر سالب)، وبما أن ${eq('16 × 16 = 256')} فإن الجذرين هما ${num('16')} و ${num('−16')}.`
        },
        {
          id: '2-1-q7',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `صورة مربعة الشكل مساحتها ${num('529')} سم². ما طول كل ضلع من أضلاع الصورة؟`,
          options: [
            { id: 'a', html: `${num('23')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('25')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('26')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('21')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `طول ضلع المربع = جذر المساحة = ${eq(`${sqrtInner('529')} = 23`)} سم (لأن ${eq('23 × 23 = 529')}).`
        },
        {
          id: '2-1-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `تربيع العدد وإيجاد الجذر التربيعي له عمليتان متعاكستان.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `تماماً كما أن الجمع والطرح عمليتان متعاكستان، فإن التربيع والجذر التربيعي يلغي كل منهما الآخر للأعداد غير السالبة.`
        },
        {
          id: '2-1-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `قيمة ${sqrt('4900')} تساوي ${num('700')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `${eq(`${sqrtInner('4900')} = 70`)} وليس ${num('700')}، لأن ${eq('70 × 70 = 4900')} (بينما ${eq('700 × 700 = 490000')}).`
        },
        {
          id: '2-1-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `قيمة ${sqrt('0.16', true)} تساوي ${num('−0.04')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `${eq(`${sqrtInner('0.16', true)} = −0.4`)} وليس ${num('−0.04')}، لأن ${eq('0.4 × 0.4 = 0.16')}.`
        },
        {
          id: '2-1-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `لدى عمار ${num('196')} نبتة، يريد زراعتها في تشكيلة مربعة. كم نبتة يجب أن يزرع في كل صف؟`,
          options: [
            { id: 'a', html: `${num('14')} <span>نبتة</span>`, isCorrect: true },
            { id: 'b', html: `${num('12')} <span>نبتة</span>`, isCorrect: false },
            { id: 'c', html: `${num('16')} <span>نبتة</span>`, isCorrect: false },
            { id: 'd', html: `${num('13')} <span>نبتة</span>`, isCorrect: false }
          ],
          explanation: `لإيجاد عدد النبتات في كل صف نأخذ الجذر التربيعي للعدد الكلي: ${eq(`${sqrtInner('196')} = 14`)} نبتة.`
        },
        {
          id: '2-1-q12',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `تم تبليط أرضية غرفة مربعة الشكل بـ ${num('72')} بلاطة بيضاء و ${num('72')} بلاطة صفراء. ما عدد البلاطات في كل صف؟`,
          options: [
            { id: 'a', html: `${num('12')} <span>بلاطة</span>`, isCorrect: true },
            { id: 'b', html: `${num('14')} <span>بلاطة</span>`, isCorrect: false },
            { id: 'c', html: `${num('16')} <span>بلاطة</span>`, isCorrect: false },
            { id: 'd', html: `${num('9')} <span>بلاطات</span>`, isCorrect: false }
          ],
          explanation: `إجمالي عدد البلاطات = ${eq('72 + 72 = 144')} بلاطة. وبما أن الغرفة مربعة، فإن عدد البلاطات في كل صف = ${eq(`${sqrtInner('144')} = 12`)} بلاطة.`
        }
      ]
    },
    {
      id: 'lesson-2-2',
      code: 'الدرس 2-2',
      title: 'تقدير الجذور التربيعية',
      description: 'تقدير قيم الجذور التربيعية للأعداد غير المربعة الكاملة إلى أقرب عدد كلي، وتحديد موقعها على خط الأعداد وحل مسائل حياتية.',
      questions: [
        {
          id: '2-2-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يقع ${sqrt('39')} بين العددين الكليين:`,
          options: [
            { id: 'a', html: `${num('6')} <span>و</span> ${num('7')}`, isCorrect: true },
            { id: 'b', html: `${num('5')} <span>و</span> ${num('6')}`, isCorrect: false },
            { id: 'c', html: `${num('36')} <span>و</span> ${num('49')}`, isCorrect: false },
            { id: 'd', html: `${num('19')} <span>و</span> ${num('20')}`, isCorrect: false }
          ],
          explanation: `يقع العدد ${num('39')} بين المربعين الكاملين ${num('36')} (${pow('6', '2')}) و ${num('49')} (${pow('7', '2')})، إذن ${sqrt('39')} يقع بين ${num('6')} و ${num('7')}.`
        },
        {
          id: '2-2-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أفضل تقدير لـ ${sqrt('10.6')} بعدد كلي هو:`,
          options: [
            { id: 'a', html: num('3'), isCorrect: true },
            { id: 'b', html: num('4'), isCorrect: false },
            { id: 'c', html: num('5'), isCorrect: false },
            { id: 'd', html: num('11'), isCorrect: false }
          ],
          explanation: `العدد ${num('10.6')} أقرب إلى المربع الكامل ${num('9')} منه إلى ${num('16')} (الفرق مع ${num('9')} هو ${num('1.6')}، بينما مع ${num('16')} هو ${num('5.4')})، إذن ${eq(`${sqrtInner('10.6')} ≈ 3`)}.`
        },
        {
          id: '2-2-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر حل المعادلة ${arPow('ص', '2')} = ${num('21')} إلى أقرب عدد صحيح:`,
          options: [
            { id: 'a', html: `${num('5')} <span>أو</span> ${num('−5')}`, isCorrect: true },
            { id: 'b', html: `${num('4')} <span>أو</span> ${num('−4')}`, isCorrect: false },
            { id: 'c', html: `${num('4.6')} <span>أو</span> ${num('−4.6')}`, isCorrect: false },
            { id: 'd', html: `${num('4.5')} <span>أو</span> ${num('−4.5')}`, isCorrect: false }
          ],
          explanation: `لحل المعادلة نأخذ الجذرين (الموجب والسالب). العدد ${num('21')} أقرب إلى ${num('25')} (${pow('5', '2')}) منه إلى ${num('16')} (${pow('4', '2')})، إذن ص ≈ ${num('5')} أو ${num('−5')}.`
        },
        {
          id: '2-2-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان ناتج تربيع عدد كلي ما يقع بين ${num('950')} و ${num('1000')}، فبين أي عددين مما يلي يقع ذلك العدد؟`,
          options: [
            { id: 'a', html: `${num('30')} <span>و</span> ${num('32')}`, isCorrect: true },
            { id: 'b', html: `${num('26')} <span>و</span> ${num('28')}`, isCorrect: false },
            { id: 'c', html: `${num('28')} <span>و</span> ${num('30')}`, isCorrect: false },
            { id: 'd', html: `${num('32')} <span>و</span> ${num('34')}`, isCorrect: false }
          ],
          explanation: `لأن ${eq(`${powInner('30', '2')} = 900`)}، و ${eq(`${powInner('31', '2')} = 961`)} (وهو يقع بين ${num('950')} و ${num('1000')})، و ${eq(`${powInner('32', '2')} = 1024`)}. إذن العدد يقع بين ${num('30')} و ${num('32')}.`
        },
        {
          id: '2-2-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر قيمة ${sqrt('214')} إلى أقرب عدد كلي:`,
          options: [
            { id: 'a', html: num('15'), isCorrect: true },
            { id: 'b', html: num('14'), isCorrect: false },
            { id: 'c', html: num('13'), isCorrect: false },
            { id: 'd', html: num('16'), isCorrect: false }
          ],
          explanation: `يقع ${num('214')} بين ${num('196')} (${pow('14', '2')}) و ${num('225')} (${pow('15', '2')}). الفرق بين ${num('214')} و ${num('225')} هو ${num('11')}، بينما مع ${num('196')} هو ${num('18')}، لذا الأقرب هو ${num('15')}.`
        },
        {
          id: '2-2-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر قيمة ${sqrt('171')} إلى أقرب عدد كلي:`,
          options: [
            { id: 'a', html: num('13'), isCorrect: true },
            { id: 'b', html: num('12'), isCorrect: false },
            { id: 'c', html: num('14'), isCorrect: false },
            { id: 'd', html: num('11'), isCorrect: false }
          ],
          explanation: `لأن ${eq(`${powInner('13', '2')} = 169`)}، والعدد ${num('171')} قريب جداً من ${num('169')}، إذن ${eq(`${sqrtInner('171')} ≈ 13`)}.`
        },
        {
          id: '2-2-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يقع ${sqrt('58')} على خط الأعداد بين العددين ${num('7')} و ${num('8')}، وهو أقرب إلى ${num('8')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `${eq(`${powInner('7', '2')} = 49`)} و ${eq(`${powInner('8', '2')} = 64`)}. الفرق بين ${num('58')} و ${num('64')} هو ${num('6')}، بينما مع ${num('49')} هو ${num('9')}، إذن هو أقرب إلى ${num('8')}.`
        },
        {
          id: '2-2-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `أفضل تقدير للجذر التربيعي للعدد ${num('80')} بعدد كلي هو ${num('8')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `العدد ${num('80')} قريب جداً من ${num('81')} (${pow('9', '2')})، لذا أفضل تقدير له هو ${num('9')} وليس ${num('8')}.`
        },
        {
          id: '2-2-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `قطعة أرض مربعة الشكل مساحتها ${num('700')} م²، إذن طول ضلعها أقل من ${num('26')} م.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `لأن ${eq(`${powInner('26', '2')} = 676`)}، وبما أن ${num('700')} أكبر من ${num('676')} فإن طول ضلعها أكبر من ${num('26')} م (تقريباً ${num('26.5')} م).`
        },
        {
          id: '2-2-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يقع ${sqrt('175')} بين العددين الكليين ${num('12')} و ${num('13')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `${eq(`${powInner('12', '2')} = 144`)} و ${eq(`${powInner('13', '2')} = 169`)}. وبما أن ${num('175')} أكبر من ${num('169')} وأصغر من ${num('196')} (${pow('14', '2')})، فهو يقع بين ${num('13')} و ${num('14')}.`
        },
        {
          id: '2-2-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `في مدينة رياضية ملعبان مربعا الشكل، مساحة الأول ${num('450')} م² ومساحة الثاني ${num('620')} م². قدّر الفرق بين طولي ضلعيهما إلى أقرب متر:`,
          options: [
            { id: 'a', html: `${num('4')} <span>أمتار</span>`, isCorrect: true },
            { id: 'b', html: `${num('2')} <span>متر</span>`, isCorrect: false },
            { id: 'c', html: `${num('6')} <span>أمتار</span>`, isCorrect: false },
            { id: 'd', html: `${num('8')} <span>أمتار</span>`, isCorrect: false }
          ],
          explanation: `${eq(`${sqrtInner('450')} ≈ 21`)} م (لأن ${eq(`${powInner('21', '2')} = 441`)})، و ${eq(`${sqrtInner('620')} ≈ 25`)} م (لأن ${eq(`${powInner('25', '2')} = 625`)}). الفرق التقريبي: ${eq('25 − 21 = 4')} أمتار.`
        },
        {
          id: '2-2-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أي الأعداد الآتية أفضل تقدير لجذره التربيعي بعدد كلي هو ${num('10')}؟`,
          options: [
            { id: 'a', html: num('105'), isCorrect: true },
            { id: 'b', html: num('85'), isCorrect: false },
            { id: 'c', html: num('125'), isCorrect: false },
            { id: 'd', html: num('115'), isCorrect: false }
          ],
          explanation: `لأن ${eq(`${powInner('10', '2')} = 100`)}، والعدد ${num('105')} هو الأقرب إلى ${num('100')} من بين الخيارات (الفرق ${num('5')} فقط).`
        }
      ]
    },
    {
      id: 'lesson-2-3',
      code: 'الدرس 2-3',
      title: 'استراتيجية حل المسألة (استعمال أشكال فن)',
      description: 'تنظيم البيانات وتصنيف المجموعات المتداخلة باستعمال أشكال فن لحل المسائل اللفظية والحياتية بدقة.',
      questions: [
        {
          id: '2-3-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في شكل فن لمجموعتين، ماذا يمثل الجزء المشترك (التقاطع) بين الدائرتين؟`,
          options: [
            { id: 'a', html: 'العناصر التي تنتمي إلى المجموعتين معاً', isCorrect: true },
            { id: 'b', html: 'العناصر التي لا تنتمي إلى أي من المجموعتين', isCorrect: false },
            { id: 'c', html: 'العناصر التي تنتمي إلى المجموعة الأولى فقط', isCorrect: false },
            { id: 'd', html: 'العدد الكلي لعناصر المجموعتين', isCorrect: false }
          ],
          explanation: `منطقة التداخل (التقاطع) في أشكال فن تُخصص دائماً للعناصر المشتركة بين المجموعتين في وقت واحد.`
        },
        {
          id: '2-3-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أظهرت دراسة أُجريت على ${num('12')} طالباً أن ${num('7')} منهم يفضلون كرة القدم، و ${num('10')} يفضلون كرة السلة، و ${num('5')} يفضلون الاثنتين معاً. كم طالباً يفضل كرة السلة فقط؟`,
          options: [
            { id: 'a', html: `${num('5')} <span>طلاب</span>`, isCorrect: true },
            { id: 'b', html: `${num('2')} <span>طالبين</span>`, isCorrect: false },
            { id: 'c', html: `${num('7')} <span>طلاب</span>`, isCorrect: false },
            { id: 'd', html: `${num('10')} <span>طلاب</span>`, isCorrect: false }
          ],
          explanation: `عدد الذين يفضلون السلة فقط = إجمالي السلة (${num('10')}) − المشترك (${num('5')}) = ${num('5')} طلاب.`
        },
        {
          id: '2-3-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `شمل استطلاع عدداً من أسر حي سكني فوجد أن ${num('24')} أسرة تملك سيارة صغيرة، و ${num('16')} أسرة تملك سيارة عائلية، و ${num('9')} أسر تملك النوعين معاً. كم أسرة تملك نوعاً واحداً على الأقل من النوعين؟`,
          options: [
            { id: 'a', html: `${num('31')} <span>أسرة</span>`, isCorrect: true },
            { id: 'b', html: `${num('40')} <span>أسرة</span>`, isCorrect: false },
            { id: 'c', html: `${num('49')} <span>أسرة</span>`, isCorrect: false },
            { id: 'd', html: `${num('22')} <span>أسرة</span>`, isCorrect: false }
          ],
          explanation: `باستخدام أشكال فن: صغيرة فقط = ${eq('24 − 9 = 15')}، عائلية فقط = ${eq('16 − 9 = 7')}، والمشترك = ${num('9')}. المجموع = ${eq('15 + 7 + 9 = 31')} أسرة (أو: ${eq('24 + 16 − 9 = 31')}).`
        },
        {
          id: '2-3-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في مسابقة ثقافية، أجاب ${num('20')} متسابقاً إجابة صحيحة عن سؤال التاريخ، و ${num('14')} عن سؤال الجغرافيا، و ${num('8')} عن السؤالين معاً. كم متسابقاً أجاب إجابة صحيحة عن سؤال واحد فقط؟`,
          options: [
            { id: 'a', html: `${num('18')} <span>متسابقاً</span>`, isCorrect: true },
            { id: 'b', html: `${num('26')} <span>متسابقاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('12')} <span>متسابقاً</span>`, isCorrect: false },
            { id: 'd', html: `${num('34')} <span>متسابقاً</span>`, isCorrect: false }
          ],
          explanation: `التاريخ فقط = ${eq('20 − 8 = 12')}، والجغرافيا فقط = ${eq('14 − 8 = 6')}. إذن من أجاب عن سؤال واحد فقط = ${eq('12 + 6 = 18')} متسابقاً.`
        },
        {
          id: '2-3-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في حلقة تحفيظ ${num('36')} طالباً، يحفظ ${num('20')} منهم جزء عم، ويحفظ ${num('22')} جزء تبارك، و ${num('4')} طلاب لا يحفظون أياً من الجزأين. كم طالباً يحفظ الجزأين معاً؟`,
          options: [
            { id: 'a', html: `${num('10')} <span>طلاب</span>`, isCorrect: true },
            { id: 'b', html: `${num('6')} <span>طلاب</span>`, isCorrect: false },
            { id: 'c', html: `${num('14')} <span>طالباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('8')} <span>طلاب</span>`, isCorrect: false }
          ],
          explanation: `عدد الحفاظ الفعلي = ${eq('36 − 4 = 32')} طالباً. وبجمع المجموعتين (${eq('20 + 22 = 42')})، فإن المشترك (من يحفظ الجزأين) = ${eq('42 − 32 = 10')} طلاب.`
        },
        {
          id: '2-3-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في استطلاع عن أنواع التمور المفضلة، وُجد أن ${num('26')} شخصاً يفضلون تمر السكري (منهم ${num('10')} يفضلون الخلاص أيضاً)، و ${num('8')} أشخاص يفضلون الخلاص فقط، و ${num('5')} أشخاص لا يفضلون أياً من النوعين. كم شخصاً شمله الاستطلاع؟`,
          options: [
            { id: 'a', html: `${num('39')} <span>شخصاً</span>`, isCorrect: true },
            { id: 'b', html: `${num('49')} <span>شخصاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('29')} <span>شخصاً</span>`, isCorrect: false },
            { id: 'd', html: `${num('34')} <span>شخصاً</span>`, isCorrect: false }
          ],
          explanation: `السكري فقط = ${eq('26 − 10 = 16')}، المشترك = ${num('10')}، الخلاص فقط = ${num('8')}، ولا يفضل أياً منهما = ${num('5')}. المجموع الكلي = ${eq('16 + 10 + 8 + 5 = 39')} شخصاً.`
        },
        {
          id: '2-3-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `عند حل مسألة باستعمال شكل فن لمجموعتين، أبدأ بكتابة العدد المشترك في الجزء المشترك، ثم أستعمل الطرح لأجد أعداد الأجزاء الأخرى.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `البدء بالمنطقة المشتركة يمنع تكرار عدّ العناصر المشتركة مرتين.`
        },
        {
          id: '2-3-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يحتوي شكل فن على دائرتين على الأكثر ولا يمكن استخدامه لثلاث مجموعات.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `يمكن رسم أشكال فن لثلاث مجموعات أو أكثر حسب معطيات المسألة.`
        },
        {
          id: '2-3-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `في صف ${num('30')} طالباً، يشارك ${num('12')} منهم في نادي القراءة فقط، و ${num('5')} في نادي القراءة والكشافة معاً، و ${num('4')} لا يشاركون في أي منهما؛ إذن ${num('9')} طلاب يشاركون في الكشافة فقط.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `المجموع المعلوم = ${eq('12 + 5 + 4 = 21')}. المتبقي للكشافة فقط = ${eq('30 − 21 = 9')} طلاب.`
        },
        {
          id: '2-3-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `يحتوي كيس على ${num('30')} بالوناً؛ ${num('15')} بالوناً عليها خطوط حمراء، و ${num('14')} عليها خطوط بيضاء، و ${num('6')} عليها خطوط حمراء وبيضاء، والبقية زرقاء. ما عدد البالونات الزرقاء؟`,
          options: [
            { id: 'a', html: `${num('7')} <span>بالونات</span>`, isCorrect: true },
            { id: 'b', html: `${num('1')} <span>بالون</span>`, isCorrect: false },
            { id: 'c', html: `${num('6')} <span>بالونات</span>`, isCorrect: false },
            { id: 'd', html: `${num('9')} <span>بالونات</span>`, isCorrect: false }
          ],
          explanation: `حمراء فقط = ${eq('15 − 6 = 9')}، بيضاء فقط = ${eq('14 − 6 = 8')}، مشتركة = ${num('6')}. المجموع = ${eq('9 + 8 + 6 = 23')}. الزرقاء = ${eq('30 − 23 = 7')} بالونات.`
        },
        {
          id: '2-3-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `سجل ${num('35')} طالباً في الأندية الثقافية: ${num('10')} في نادي العلوم، و ${num('15')} في نادي الأدب، واثنان في الناديين معاً. كم طالباً لم يسجل في أي من الناديين؟`,
          options: [
            { id: 'a', html: `${num('12')} <span>طالباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('10')} <span>طلاب</span>`, isCorrect: false },
            { id: 'c', html: `${num('14')} <span>طالباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('8')} <span>طلاب</span>`, isCorrect: false }
          ],
          explanation: `العلوم فقط = ${eq('10 − 2 = 8')}، الأدب فقط = ${eq('15 − 2 = 13')}، المشترك = ${num('2')}. المسجلون = ${eq('8 + 13 + 2 = 23')}. غير المسجلين = ${eq('35 − 23 = 12')} طالباً.`
        },
        {
          id: '2-3-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أجرى عمر مسحاً لـ ${num('85')} طالباً حول الرياضات التي يلعبونها، فوجد ${num('40')} يلعبون كرة القدم، و ${num('31')} يلعبون كرة السلة، و ${num('12')} يلعبون اللعبتين معاً. كم طالباً لا يلعب كرة القدم ولا كرة السلة؟`,
          options: [
            { id: 'a', html: `${num('26')} <span>طالباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('14')} <span>طالباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('24')} <span>طالباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('38')} <span>طالباً</span>`, isCorrect: false }
          ],
          explanation: `القدم فقط = ${eq('40 − 12 = 28')}، السلة فقط = ${eq('31 − 12 = 19')}، المشترك = ${num('12')}. المجموع = ${eq('28 + 19 + 12 = 59')}. الباقي = ${eq('85 − 59 = 26')} طالباً.`
        }
      ]
    },
    {
      id: 'lesson-2-5',
      code: 'الدرس 2-5',
      title: 'نظرية فيثاغورس',
      description: 'إيجاد طول الوتر أو الساق المجهولة في المثلث القائم الزاوية، والتحقق من المثلث القائم باستعمال عكس نظرية فيثاغورس.',
      questions: [
        {
          id: '2-5-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر طول الضلع المجهول (الوتر جـ) في المثلث القائم الزاوية إلى أقرب عُشر، علماً بأن أ = ${num('6')} م، ب = ${num('10')} م:`,
          options: [
            { id: 'a', html: `${num('11.7')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('4')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('16')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('8')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `${arPow('جـ', '2')} = ${arPow('أ', '2')} + ${arPow('ب', '2')} = ${eq(`${powInner('6', '2')} + ${powInner('10', '2')} = 36 + 100 = 136`)}. إذن جـ = ${eq(`${sqrtInner('136')} ≈ 11.66 ≈ 11.7`)} م.`
        },
        {
          id: '2-5-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي مثلث بأطوال الأضلاع المعطاة يُعد مثلثاً قائم الزاوية؟`,
          options: [
            { id: 'a', html: `${num('6')} <span>م،</span> ${num('8')} <span>م،</span> ${num('10')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('3')} <span>سم،</span> ${num('4')} <span>سم،</span> ${num('6')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('6')} <span>سم،</span> ${num('12')} <span>سم،</span> ${num('14')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('13')} <span>م،</span> ${num('21')} <span>م،</span> ${num('35')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `نتحقق من عكس نظرية فيثاغورس: ${eq(`${powInner('6', '2')} + ${powInner('8', '2')} = 36 + 64 = 100`)}، ومربع الوتر ${eq(`${powInner('10', '2')} = 100`)}. بما أن الطرفين متساويان فالمثلث قائم الزاوية.`
        },
        {
          id: '2-5-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر طول الساق المجهولة (أ) في مثلث قائم الزاوية، إذا كان طول الساق الأخرى ب = ${num('15')} سم، وطول الوتر جـ = ${num('20')} سم (إلى أقرب عُشر):`,
          options: [
            { id: 'a', html: `${num('13.2')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('25')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('12')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('5')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `${arPow('أ', '2')} = ${arPow('جـ', '2')} − ${arPow('ب', '2')} = ${eq(`${powInner('20', '2')} − ${powInner('15', '2')} = 400 − 225 = 175`)}. إذن أ = ${eq(`${sqrtInner('175')} ≈ 13.22 ≈ 13.2`)} سم.`
        },
        {
          id: '2-5-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `مثلث قائم الزاوية طولا ساقيه ${num('6')} م و ${num('9.1')} م. ما طول وتره تقريباً؟`,
          options: [
            { id: 'a', html: `${num('10.9')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('15.1')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('3.1')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('118.81')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `${arPow('جـ', '2')} = ${eq(`${powInner('6', '2')} + ${powInner('9.1', '2')} = 36 + 82.81 = 118.81`)}. إذن جـ = ${eq(`${sqrtInner('118.81')} = 10.9`)} م بالضبط.`
        },
        {
          id: '2-5-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `احسب محيط مثلث قائم الزاوية طولا ساقيه ${num('10')} م و ${num('24')} م:`,
          options: [
            { id: 'a', html: `${num('60')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('26')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('34')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('68')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `نوجد الوتر أولاً: ${arPow('جـ', '2')} = ${eq(`${powInner('10', '2')} + ${powInner('24', '2')} = 100 + 576 = 676`)}، إذن جـ = ${eq(`${sqrtInner('676')} = 26`)} م. المحيط = ${eq('10 + 24 + 26 = 60')} م.`
        },
        {
          id: '2-5-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي مجموعة أطوال مما يأتي لا تمثل أطوال أضلاع مثلث قائم الزاوية؟`,
          options: [
            { id: 'a', html: `${num('10')} <span>سم،</span> ${num('20')} <span>سم،</span> ${num('25')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('14')} <span>سم،</span> ${num('48')} <span>سم،</span> ${num('50')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('36')} <span>سم،</span> ${num('77')} <span>سم،</span> ${num('85')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('40')} <span>سم،</span> ${num('42')} <span>سم،</span> ${num('58')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `${eq(`${powInner('10', '2')} + ${powInner('20', '2')} = 100 + 400 = 500`)}، بينما ${eq(`${powInner('25', '2')} = 625`)}. وبما أن ${eq('500 ≠ 625')}، فإنها لا تمثل مثلثاً قائم الزاوية.`
        },
        {
          id: '2-5-q7',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `مثلث قائم الزاوية، مساحة المربع المرسوم على وتره ${num('841')} سم²، ومساحة المربع المرسوم على إحدى ساقيه ${num('400')} سم². ما طول الساق الأخرى؟`,
          options: [
            { id: 'a', html: `${num('21')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('441')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('9')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('35.2')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `مساحة المربع على الساق الأخرى = ${eq('841 − 400 = 441')} سم². إذن طول الساق = ${eq(`${sqrtInner('441')} = 21`)} سم.`
        },
        {
          id: '2-5-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الوتر هو أقصر أضلاع المثلث القائم الزاوية.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `الوتر هو الضلع المقابل للزاوية القائمة وهو أطول أضلاع المثلث القائم الزاوية دائماً.`
        },
        {
          id: '2-5-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الأعداد ${num('11')} ، ${num('60')} ، ${num('61')} تمثل ثلاثية فيثاغورس.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `لأن ${eq(`${powInner('11', '2')} + ${powInner('60', '2')} = 121 + 3600 = 3721`)}، و ${eq(`${powInner('61', '2')} = 3721`)}، إذن هي تحقق نظرية فيثاغورس.`
        },
        {
          id: '2-5-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `المثلث الذي أطوال أضلاعه ${num('8')} سم، ${num('14')} سم، ${num('17')} سم هو مثلث قائم الزاوية.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `${eq(`${powInner('8', '2')} + ${powInner('14', '2')} = 64 + 196 = 260`)}، بينما ${eq(`${powInner('17', '2')} = 289`)}. وبما أن ${eq('260 ≠ 289')}، فهو ليس قائم الزاوية.`
        },
        {
          id: '2-5-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `برج اتصالات رأسي ارتفاعه ${num('20')} م، ثُبّت بسلك مشدود من قمته إلى وتد على الأرض يبعد ${num('15')} م عن قاعدة البرج. ما طول السلك؟`,
          options: [
            { id: 'a', html: `${num('25')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('35')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('22')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('30')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `طول السلك هو الوتر: ${arPow('جـ', '2')} = ${eq(`${powInner('20', '2')} + ${powInner('15', '2')} = 400 + 225 = 625`)}. إذن جـ = ${eq(`${sqrtInner('625')} = 25`)} م.`
        },
        {
          id: '2-5-q12',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `بُني عند مدخل مسجد منحدر لعربات ذوي الإعاقة، منظره الجانبي مثلث قائم الزاوية ارتفاعه ${num('0.9')} م، وطول قاعدته الأفقية ${num('4')} م. ما طول سطح المنحدر؟`,
          options: [
            { id: 'a', html: `${num('4.1')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('4.9')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('3.1')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('4.5')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `${arPow('جـ', '2')} = ${eq(`${powInner('(0.9)', '2')} + ${powInner('4', '2')} = 0.81 + 16 = 16.81`)}. إذن جـ = ${eq(`${sqrtInner('16.81')} = 4.1`)} م.`
        }
      ]
    },
    {
      id: 'lesson-2-6',
      code: 'الدرس 2-6',
      title: 'تطبيقات على نظرية فيثاغورس',
      description: 'توظيف نظرية فيثاغورس في حل المسائل الهندسية والحياتية لحساب الأقطار والارتفاعات والأعماق والمسافات المباشرة.',
      questions: [
        {
          id: '2-6-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `صمم بدر حديقة منزله على شكل مستطيل بعداه ${num('15')} م و ${num('8')} م، ويخطط لعمل ممر بشكل قطري. ما طول الممر؟`,
          options: [
            { id: 'a', html: `${num('17')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('23')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('11')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('12')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `يمثل الممر القُطري وتر المثلث القائم: ${arPow('جـ', '2')} = ${eq(`${powInner('15', '2')} + ${powInner('8', '2')} = 225 + 64 = 289`)}. إذن جـ = ${eq(`${sqrtInner('289')} = 17`)} م.`
        },
        {
          id: '2-6-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `عرض شاشة تلفاز ${num('7')} بوصات، وطول قطرها ${num('9.5')} بوصات. أوجد طول الشاشة إلى أقرب عُشر:`,
          options: [
            { id: 'a', html: `${num('6.4')} <span>بوصات</span>`, isCorrect: true },
            { id: 'b', html: `${num('11.8')} <span>بوصة</span>`, isCorrect: false },
            { id: 'c', html: `${num('16.5')} <span>بوصة</span>`, isCorrect: false },
            { id: 'd', html: `${num('4.1')} <span>بوصات</span>`, isCorrect: false }
          ],
          explanation: `طول الشاشة يمثل ساقاً: ${arPow('أ', '2')} = ${eq(`${powInner('9.5', '2')} − ${powInner('7', '2')} = 90.25 − 49 = 41.25`)}. إذن أ = ${eq(`${sqrtInner('41.25')} ≈ 6.42 ≈ 6.4`)} بوصات.`
        },
        {
          id: '2-6-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `لدى سعد حديقة مستطيلة بعداها ${num('40')} م و ${num('30')} م. ما المسافة المباشرة من أحد أركان الحديقة إلى الركن المقابل له؟`,
          options: [
            { id: 'a', html: `${num('50')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('70')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('26.5')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('35')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `المسافة هي الوتر: ${arPow('جـ', '2')} = ${eq(`${powInner('40', '2')} + ${powInner('30', '2')} = 1600 + 900 = 2500`)}. إذن جـ = ${eq(`${sqrtInner('2500')} = 50`)} م.`
        },
        {
          id: '2-6-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `سارت عفاف ${num('16')} متراً شمالاً ثم ${num('30')} متراً غرباً. كم تبعد عن نقطة البداية في خط مستقيم؟`,
          options: [
            { id: 'a', html: `${num('34')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('46')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('32')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('35')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `المسار يكوّن مثلثاً قائماً ساقاه ${num('16')} و ${num('30')}: ${arPow('جـ', '2')} = ${eq(`${powInner('16', '2')} + ${powInner('30', '2')} = 256 + 900 = 1156`)}. إذن جـ = ${eq(`${sqrtInner('1156')} = 34`)} م.`
        },
        {
          id: '2-6-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان ارتفاع درج بناية ${num('1.5')} م، وطول قاعدته الأفقية ${num('3.6')} م، فما طول الدرج المائل (المسافة بين البداية والنهاية)؟`,
          options: [
            { id: 'a', html: `${num('3.9')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('3.3')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('5.1')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('4')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `${arPow('جـ', '2')} = ${eq(`${powInner('(1.5)', '2')} + ${powInner('(3.6)', '2')} = 2.25 + 12.96 = 15.21`)}. إذن جـ = ${eq(`${sqrtInner('15.21')} = 3.9`)} م بالضبط.`
        },
        {
          id: '2-6-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في شكل رباعي (أ ب جـ د)، الزاوية د قائمة وفيها أ د = ${num('15')} سم و د جـ = ${num('20')} سم. إذا كان القطر أ جـ يعامد الضلع ب جـ، وطول أ ب = ${num('65')} سم، فما طول الضلع ب جـ؟`,
          options: [
            { id: 'a', html: `${num('60')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('25')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('40')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('69.6')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `أولاً نوجد القطر أ جـ من المثلث (أ د جـ): ${arPow('(أ جـ)', '2')} = ${eq(`${powInner('15', '2')} + ${powInner('20', '2')} = 225 + 400 = 625`)} ← أ جـ = ${num('25')} سم. ثم من المثلث (أ ب جـ): ${arPow('(ب جـ)', '2')} = ${eq(`${powInner('65', '2')} − ${powInner('25', '2')} = 4225 − 625 = 3600`)} ← ب جـ = ${eq(`${sqrtInner('3600')} = 60`)} سم.`
        },
        {
          id: '2-6-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كان طولا ساقي مثلث قائم الزاوية ${num('48')} سم و ${num('64')} سم، فإن طول وتره يساوي ${num('80')} سم.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `${eq(`${powInner('48', '2')} + ${powInner('64', '2')} = 2304 + 4096 = 6400`)}، وجذر ${num('6400')} هو ${num('80')} سم (${eq(`${sqrtInner('6400')} = 80`)}).`
        },
        {
          id: '2-6-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `خرجت سيارة توصيل من مستودع فقطعت ${num('8')} كلم شرقاً ثم ${num('15')} كلم شمالاً، ثم عادت إلى المستودع في خط مستقيم؛ فيكون مجموع المسافات التي قطعتها ${num('40')} كلم.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `مسافة العودة (الوتر) = ${eq(`${sqrtInner(`${powInner('8', '2')} + ${powInner('15', '2')}`)} = ${sqrtInner('64 + 225')} = ${sqrtInner('289')} = 17`)} كلم. المجموع الكلي = ${eq('8 + 15 + 17 = 40')} كلم.`
        },
        {
          id: '2-6-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `قطعة أرض زراعية على شكل مثلث قائم الزاوية، طول وترها ${num('68')} م وطول إحدى ساقيها ${num('32')} م؛ فطول ساقها الأخرى ${num('36')} م.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `نستخدم نظرية فيثاغورس وليس الطرح العادي: ${arPow('ب', '2')} = ${eq(`${powInner('68', '2')} − ${powInner('32', '2')} = 4624 − 1024 = 3600`)} ← ب = ${eq(`${sqrtInner('3600')} = 60`)} م (وليس ${num('36')} م).`
        },
        {
          id: '2-6-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `توقف قارب صيد في البحر الأحمر، وأنزل الصياد مرساة مربوطة بحبل مشدود طوله ${num('37')} م، فاستقرت على القاع على بعد أفقي ${num('12')} م من النقطة التي تقع تحت القارب مباشرة. ما عمق الماء في ذلك الموقع؟`,
          options: [
            { id: 'a', html: `${num('35')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('25')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('32')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('38.9')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `عمق الماء يمثل ساقاً: ${arPow('ع', '2')} = ${eq(`${powInner('37', '2')} − ${powInner('12', '2')} = 1369 − 144 = 1225`)}. إذن ع = ${eq(`${sqrtInner('1225')} = 35`)} م.`
        },
        {
          id: '2-6-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `خيط طائرة ورقية مشدود طوله ${num('30')} م، والمسافة الأفقية بين الطفل والنقطة التي تقع أسفل الطائرة مباشرة ${num('18')} م. ما ارتفاع الطائرة عن سطح الأرض؟`,
          options: [
            { id: 'a', html: `${num('24')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('12')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('28')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('35')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `الارتفاع يمثل ساقاً: ${arPow('ع', '2')} = ${eq(`${powInner('30', '2')} − ${powInner('18', '2')} = 900 − 324 = 576`)}. إذن ع = ${eq(`${sqrtInner('576')} = 24`)} م.`
        },
        {
          id: '2-6-q12',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `سلم طوله ${num('10')} أقدام مرتكز على حائط رأسي. إذا كان أسفله يبعد ${num('5')} أقدام عن قاعدة الحائط، فعلى أي ارتفاع تقريباً يلامس السلم الحائط (إلى أقرب عُشر)؟`,
          options: [
            { id: 'a', html: `${num('8.7')} <span>أقدام</span>`, isCorrect: true },
            { id: 'b', html: `${num('5')} <span>أقدام</span>`, isCorrect: false },
            { id: 'c', html: `${num('11.2')} <span>قدم</span>`, isCorrect: false },
            { id: 'd', html: `${num('7.5')} <span>أقدام</span>`, isCorrect: false }
          ],
          explanation: `الارتفاع يمثل ساقاً: ${arPow('ع', '2')} = ${eq(`${powInner('10', '2')} − ${powInner('5', '2')} = 100 − 25 = 75`)}. إذن ع = ${eq(`${sqrtInner('75')} ≈ 8.66 ≈ 8.7`)} أقدام.`
        }
      ]
    },
    {
      id: 'lesson-2-7',
      code: 'الدرس 2-7',
      title: 'هندسة الأبعاد في المستوى الإحداثي',
      description: 'تحديد إحداثيات النقاط ونقطة المنتصف في المستوى الإحداثي، وحساب المسافة بين نقطتين باستعمال نظرية فيثاغورس.',
      questions: [
        {
          id: '2-7-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي النقاط الآتية تقع على محور الصادات؟`,
          options: [
            { id: 'a', html: coord('0', '5'), isCorrect: true },
            { id: 'b', html: coord('3', '0'), isCorrect: false },
            { id: 'c', html: coord('2', '2'), isCorrect: false },
            { id: 'd', html: coord('10', '4'), isCorrect: false }
          ],
          explanation: `أي نقطة تقع على محور الصادات يكون إحداثيها السيني صفراً ${coordRaw(num('0'), 'ص')}.`
        },
        {
          id: '2-7-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد المسافة بين النقطتين ${coord('2', '5')} و ${coord('5', '1')} إلى أقرب عُشر إذا لزم ذلك:`,
          options: [
            { id: 'a', html: `${num('5')} <span>وحدات</span>`, isCorrect: true },
            { id: 'b', html: `${num('7')} <span>وحدات</span>`, isCorrect: false },
            { id: 'c', html: `${num('2.7')} <span>وحدة</span>`, isCorrect: false },
            { id: 'd', html: `${num('8.1')} <span>وحدات</span>`, isCorrect: false }
          ],
          explanation: `الفرق السيني = ${eq('5 − 2 = 3')}، والفرق الصادي = ${eq('5 − 1 = 4')}. المسافة = ${eq(`${sqrtInner(`${powInner('3', '2')} + ${powInner('4', '2')}`)} = ${sqrtInner('9 + 16')} = ${sqrtInner('25')} = 5`)} وحدات.`
        },
        {
          id: '2-7-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `تشير خريطة إلى مواقع منازل ثلاثة أصدقاء؛ بحيث المسافة الأفقية بين منزل محمد ومنزل نواف ${num('24')} كلم، والمسافة الرأسية بين منزل محمد ومنزل خالد ${num('10')} كلم (بزاوية قائمة). ما المسافة المباشرة بين منزلي نواف وخالد؟`,
          options: [
            { id: 'a', html: `${num('26')} <span>كلم</span>`, isCorrect: true },
            { id: 'b', html: `${num('34')} <span>كلم</span>`, isCorrect: false },
            { id: 'c', html: `${num('22')} <span>كلم</span>`, isCorrect: false },
            { id: 'd', html: `${num('14')} <span>كلم</span>`, isCorrect: false }
          ],
          explanation: `باستخدام نظرية فيثاغورس: ${arPow('ف', '2')} = ${eq(`${powInner('24', '2')} + ${powInner('10', '2')} = 576 + 100 = 676`)}. إذن ف = ${eq(`${sqrtInner('676')} = 26`)} كلم.`
        },
        {
          id: '2-7-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد المسافة بين النقطتين ${coord('−5', '1')} و ${coord('2', '−3')} إلى أقرب عُشر:`,
          options: [
            { id: 'a', html: `${num('8.1')} <span>وحدات</span>`, isCorrect: true },
            { id: 'b', html: `${num('5.7')} <span>وحدات</span>`, isCorrect: false },
            { id: 'c', html: `${num('11')} <span>وحدة</span>`, isCorrect: false },
            { id: 'd', html: `${num('7.1')} <span>وحدات</span>`, isCorrect: false }
          ],
          explanation: `الفرق السيني = ${eq('2 − (−5) = 7')}، والفرق الصادي = ${eq('−3 − 1 = −4')}. المسافة = ${eq(`${sqrtInner(`${powInner('7', '2')} + ${powInner('(−4)', '2')}`)} = ${sqrtInner('49 + 16')} = ${sqrtInner('65')} ≈ 8.06 ≈ 8.1`)} وحدات.`
        },
        {
          id: '2-7-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إحداثيا نقطة منتصف القطعة المستقيمة الواصلة بين النقطتين ${coord('4', '7')} و ${coord('6', '1')} هما:`,
          options: [
            { id: 'a', html: coord('5', '4'), isCorrect: true },
            { id: 'b', html: coord('3', '1'), isCorrect: false },
            { id: 'c', html: coord('2', '6'), isCorrect: false },
            { id: 'd', html: coord('10', '8'), isCorrect: false }
          ],
          explanation: `المنتصف = ${coordRaw(frac('4 + 6', 2), frac('7 + 1', 2))} = ${coordRaw(frac(10, 2), frac(8, 2))} = ${coord('5', '4')}.`
        },
        {
          id: '2-7-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `الإحداثي السيني للنقطة ك ${coord('−2.5', '4')} هو:`,
          options: [
            { id: 'a', html: num('−2.5'), isCorrect: true },
            { id: 'b', html: num('2.5'), isCorrect: false },
            { id: 'c', html: num('4'), isCorrect: false },
            { id: 'd', html: num('−4'), isCorrect: false }
          ],
          explanation: `في الزوج المرتب ${coordRaw('س', 'ص')}، الرقم الأول يمثل دائماً الإحداثي السيني، وهو هنا ${num('−2.5')}.`
        },
        {
          id: '2-7-q7',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `لإيجاد المسافة بين النقطتين ${coord('1', '2')} و ${coord('7', '3')}، نرسم مثلثاً قائم الزاوية، فيكون طولا ساقيه:`,
          options: [
            { id: 'a', html: `${num('6')} <span>و</span> ${num('1')}`, isCorrect: true },
            { id: 'b', html: `${num('6')} <span>و</span> ${num('5')}`, isCorrect: false },
            { id: 'c', html: `${num('8')} <span>و</span> ${num('1')}`, isCorrect: false },
            { id: 'd', html: `${num('7')} <span>و</span> ${num('3')}`, isCorrect: false }
          ],
          explanation: `طول الساق الأفقية = ${eq('7 − 1 = 6')}، وطول الساق الرأسية = ${eq('3 − 2 = 1')}.`
        },
        {
          id: '2-7-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الإحداثيات السينية لجميع النقاط الواقعة في الربعين الأول والرابع سالبة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `الربعان الأول والرابع يقعان على يمين محور الصادات، لذا تكون الإحداثيات السينية فيهما موجبة وليست سالبة.`
        },
        {
          id: '2-7-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إحداثيا نقطة الأصل هما ${coord('1', '1')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `نقطة الأصل هي نقطة تقاطع المحورين السيني والصادي وإحداثياها ${coord('0', '0')}.`
        },
        {
          id: '2-7-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يمكن استعمال نظرية فيثاغورس لإيجاد المسافة بين نقطتين في المستوى الإحداثي، فتكون القطعة الواصلة بينهما وتراً لمثلث قائم الزاوية.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذا هو المبدأ الأساسي لحساب المسافة في المستوى الإحداثي.`
        },
        {
          id: '2-7-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `تنطلق عبّارة من النقطة أ ${coord('4', '12')} الواقعة على الجزيرة وتتجه إلى المرفأ عند النقطة ب ${coord('6', '2')}. إذا كانت كل وحدة على الخارطة تعادل ${num('0.5')} كلم، فما المسافة التقريبية التي تقطعها العبّارة (إلى أقرب عُشر)؟`,
          options: [
            { id: 'a', html: `${num('5.1')} <span>كلم</span>`, isCorrect: true },
            { id: 'b', html: `${num('10.2')} <span>كلم</span>`, isCorrect: false },
            { id: 'c', html: `${num('6')} <span>كلم</span>`, isCorrect: false },
            { id: 'd', html: `${num('12')} <span>كلم</span>`, isCorrect: false }
          ],
          explanation: `الفرق السيني = ${eq('6 − 4 = 2')}، والفرق الصادي = ${eq('12 − 2 = 10')}. المسافة بالوحدات = ${eq(`${sqrtInner(`${powInner('2', '2')} + ${powInner('10', '2')}`)} = ${sqrtInner('104')} ≈ 10.2`)} وحدة. وبضربها في ${num('0.5')} كلم = ${num('5.1')} كلم.`
        },
        {
          id: '2-7-q12',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `على خارطة تقع الرياض عند ${coord('3', '2.5')} وتقع المنامة عند ${coord('6', '4')}. إذا كانت كل وحدة على الخارطة تمثل ${num('125')} كلم، فما المسافة الجوية التقريبية بينهما؟`,
          options: [
            { id: 'a', html: `${num('419')} <span>كلم تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('375')} <span>كلم</span>`, isCorrect: false },
            { id: 'c', html: `${num('500')} <span>كلم</span>`, isCorrect: false },
            { id: 'd', html: `${num('250')} <span>كلم</span>`, isCorrect: false }
          ],
          explanation: `الفرق السيني = ${eq('6 − 3 = 3')}، والفرق الصادي = ${eq('4 − 2.5 = 1.5')}. المسافة بالوحدات = ${eq(`${sqrtInner(`${powInner('3', '2')} + ${powInner('1.5', '2')}`)} = ${sqrtInner('9 + 2.25')} = ${sqrtInner('11.25')} ≈ 3.354`)} وحدة. المسافة بالكيلومتر = ${eq('3.354 × 125 ≈ 419.3')} كلم.`
        }
      ]
    }
  ];

  /* ==================== CHAPTER 3 CURRICULUM DATA ==================== */
  const CHAPTER_3_LESSONS = [
    {
      id: 'lesson-3-2',
      code: 'الدرس 3-2',
      title: 'معدل التغير',
      description: 'حساب معدل التغير الموجب والسالب والصفري من الجداول والتمثيلات البيانية، وتطبيقه في حل المسائل الحياتية.',
      questions: [
        {
          id: '3-2-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `المعدل الذي يصف كيف تتغير كمية ما في علاقتها بكمية أخرى يسمى:`,
          options: [
            { id: 'a', html: 'معدل التغير', isCorrect: true },
            { id: 'b', html: 'النسبة', isCorrect: false },
            { id: 'c', html: 'معدل الوحدة', isCorrect: false },
            { id: 'd', html: 'ثابت التناسب', isCorrect: false }
          ],
          explanation: `معدل التغير يقيس مقدار التغير في الكمية الأولى مقارنة بالتغير في الكمية الثانية (${frac('التغير في ص', 'التغير في س')}).`
        },
        {
          id: '3-2-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في جدول أعداد الطلاب المشاركين في الأنشطة، كان عددهم ${num('50')} طالباً الساعة ${num('6:00')}، وأصبح ${num('65')} طالباً الساعة ${num('6:15')}. ما معدل التغير في عدد الطلاب؟`,
          options: [
            { id: 'a', html: `${num('1')} <span>طالب / دقيقة</span>`, isCorrect: true },
            { id: 'b', html: `${num('15')} <span>طالباً / دقيقة</span>`, isCorrect: false },
            { id: 'c', html: `${num('65')} <span>طالباً / دقيقة</span>`, isCorrect: false },
            { id: 'd', html: `${num('50')} <span>طالباً / دقيقة</span>`, isCorrect: false }
          ],
          explanation: `التغير في عدد الطلاب = ${eq('65 − 50 = 15')} طالباً، والتغير في الزمن = ${num('15')} دقيقة. إذن المعدل = ${eq(`${fracInner(15, 15)} = 1`)} طالب لكل دقيقة.`
        },
        {
          id: '3-2-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `من نفس الجدول، كان عدد الطلاب ${num('65')} طالباً الساعة ${num('6:15')}، وأصبح ${num('71')} طالباً الساعة ${num('6:18')}. ما معدل التغير في عدد الطلاب؟`,
          options: [
            { id: 'a', html: 'طالبان / دقيقة', isCorrect: true },
            { id: 'b', html: `${num('1')} <span>طالب / دقيقة</span>`, isCorrect: false },
            { id: 'c', html: `${num('3')} <span>طلاب / دقيقة</span>`, isCorrect: false },
            { id: 'd', html: `${num('6')} <span>طلاب / دقيقة</span>`, isCorrect: false }
          ],
          explanation: `التغير في عدد الطلاب = ${eq('71 − 65 = 6')} طلاب، والتغير في الزمن = ${num('3')} دقائق. إذن المعدل = ${eq(`${fracInner(6, 3)} = 2`)} (طالبان لكل دقيقة).`
        },
        {
          id: '3-2-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان معدل التغير بين نقطتين في تمثيل بياني سالباً، فإن القطعة المستقيمة الواصلة بينهما تكون:`,
          options: [
            { id: 'a', html: 'مائلة إلى الأسفل من اليسار إلى اليمين', isCorrect: true },
            { id: 'b', html: 'مائلة إلى الأعلى من اليسار إلى اليمين', isCorrect: false },
            { id: 'c', html: 'أفقية', isCorrect: false },
            { id: 'd', html: 'رأسية', isCorrect: false }
          ],
          explanation: `المعدل السالب يعني تناقص القيمة مع مرور الوقت أو زيادة س، لذا ينحدر الخط للأسفل من اليسار إلى اليمين.`
        },
        {
          id: '3-2-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `بلغ طول نخلة في مزرعة ${num('2.4')} م عام ${num('1440')}هـ، وأصبح طولها ${num('3.6')} م عام ${num('1444')}هـ. ما معدل التغير في طول النخلة؟`,
          options: [
            { id: 'a', html: `${num('0.3')} <span>م في السنة</span>`, isCorrect: true },
            { id: 'b', html: `${num('1.2')} <span>م في السنة</span>`, isCorrect: false },
            { id: 'c', html: `${num('0.9')} <span>م في السنة</span>`, isCorrect: false },
            { id: 'd', html: `${num('3.3')} <span>م في السنة</span>`, isCorrect: false }
          ],
          explanation: `التغير في الطول = ${eq('3.6 − 2.4 = 1.2')} م، والتغير في السنوات = ${eq('1444 − 1440 = 4')} سنوات. المعدل = ${eq(`${fracInner('1.2', 4)} = 0.3`)} م في السنة.`
        },
        {
          id: '3-2-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يكسب عامل ${num('52')} ريالاً إذا عمل ${num('4')} ساعات في اليوم. إذا استمر بهذا المعدل، فكم ساعة يحتاج لكسب ${num('975')} ريالاً؟`,
          options: [
            { id: 'a', html: `${num('75')} <span>ساعة</span>`, isCorrect: true },
            { id: 'b', html: `${num('13')} <span>ساعة</span>`, isCorrect: false },
            { id: 'c', html: `${num('18.75')} <span>ساعة</span>`, isCorrect: false },
            { id: 'd', html: `${num('243.75')} <span>ساعة</span>`, isCorrect: false }
          ],
          explanation: `أجر الساعة الواحدة = ${eq(`${fracInner(52, 4)} = 13`)} ريالاً. عدد الساعات المطلوبة = ${eq(`${fracInner(975, 13)} = 75`)} ساعة.`
        },
        {
          id: '3-2-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `المعدل السالب للتغير يعني أن الكمية تتزايد.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `المعدل السالب يدل على تناقص الكمية (انخفاضها)، بينما المعدل الموجب يدل على تزايدها.`
        },
        {
          id: '3-2-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كانت القطعة المستقيمة بين نقطتين في التمثيل البياني أفقية، فإن معدل التغير بينهما يساوي صفراً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `الخط الأفقي يعني ثبات الكمية وعدم تغيرها (التغير في ص = ${num('0')})، وبالتالي معدل التغير = ${num('0')}.`
        },
        {
          id: '3-2-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا زاد عدد سكان حي من ${num('4200')} نسمة عام ${num('1441')}هـ إلى ${num('5000')} نسمة عام ${num('1445')}هـ، فإن معدل التغير في عدد السكان ${num('200')} نسمة في السنة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `التغير في السكان = ${eq('5000 − 4200 = 800')} نسمة، خلال ${num('4')} سنوات. المعدل = ${eq(`${fracInner(800, 4)} = 200`)} نسمة في السنة.`
        },
        {
          id: '3-2-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `كان طول طفل ${num('95')} سم في عمر ${num('3')} سنوات، وأصبح ${num('125')} سم في عمر ${num('8')} سنوات؛ إذن معدل التغير في طوله ${num('30')} سم في السنة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `${num('30')} سم هو إجمالي الزيادة في ${num('5')} سنوات. أما معدل التغير في السنة الواحدة = ${eq(`${fracInner(30, 5)} = 6`)} سم في السنة.`
        },
        {
          id: '3-2-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `نقص مخزون الأرز في مستودع جمعية خيرية من ${num('900')} كجم إلى ${num('600')} كجم خلال ${num('6')} أيام. ما معدل التغير بالكيلوجرام في اليوم؟`,
          options: [
            { id: 'a', html: `${num('−50')} <span>كجم / يوم</span>`, isCorrect: true },
            { id: 'b', html: `${num('50')} <span>كجم / يوم</span>`, isCorrect: false },
            { id: 'c', html: `${num('−300')} <span>كجم / يوم</span>`, isCorrect: false },
            { id: 'd', html: `${num('−60')} <span>كجم / يوم</span>`, isCorrect: false }
          ],
          explanation: `التغير = ${eq('600 − 900 = −300')} كجم. المعدل = ${eq(`${fracInner(300, 6, true)} = −50`)} كجم لكل يوم.`
        },
        {
          id: '3-2-q12',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `تستهلك سيارة نايف ${num('4.8')} لترات من الوقود لتقطع مسافة ${num('40')} كيلومتراً. إذا كان سعر لتر الوقود ${num('0.6')} ريال، فكم ريالاً سيدفع نايف إذا قطع مسافة ${num('250')} كيلومتراً؟`,
          options: [
            { id: 'a', html: `${num('18')} <span>ريالاً</span>`, isCorrect: true },
            { id: 'b', html: `${num('30')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('15')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'd', html: `${num('24')} <span>ريالاً</span>`, isCorrect: false }
          ],
          explanation: `معدل الاستهلاك = ${eq(`${fracInner('4.8', 40)} = 0.12`)} لتر لكل كيلومتر. لمسافة ${num('250')} كلم تحتاج السيارة ${eq('250 × 0.12 = 30')} لتراً، وتكلفتها = ${eq('30 × 0.6 = 18')} ريالاً.`
        }
      ]
    },
    {
      id: 'lesson-3-3',
      code: 'الدرس 3-3',
      title: 'المعدل الثابت للتغير',
      description: 'تمييز العلاقات الخطية والمتناسبة وغير المتناسبة من الجداول والتمثيلات البيانية، وحساب المعدل الثابت للتغير.',
      questions: [
        {
          id: '3-3-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `العلاقة التي تمثل بيانياً بخط مستقيم تسمى علاقة:`,
          options: [
            { id: 'a', html: 'خطية', isCorrect: true },
            { id: 'b', html: 'غير خطية', isCorrect: false },
            { id: 'c', html: 'تربيعية', isCorrect: false },
            { id: 'd', html: 'عشوائية', isCorrect: false }
          ],
          explanation: `العلاقة الخطية تتميز بأن معدل التغير فيها ثابت، ولذلك يظهر تمثيلها البياني على شكل خط مستقيم.`
        },
        {
          id: '3-3-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يبين جدول المسافة والزمن لسيارة تسير بسرعة ثابتة: (${num('1')} ساعة = ${num('80')} كم)، (${num('2')} ساعة = ${num('160')} كم)، (${num('3')} ساعات = ${num('240')} كم). ما المعدل الثابت للتغير؟`,
          options: [
            { id: 'a', html: `${num('80')} <span>كم / ساعة</span>`, isCorrect: true },
            { id: 'b', html: `${num('160')} <span>كم / ساعة</span>`, isCorrect: false },
            { id: 'c', html: `${num('40')} <span>كم / ساعة</span>`, isCorrect: false },
            { id: 'd', html: `${num('240')} <span>كم / ساعة</span>`, isCorrect: false }
          ],
          explanation: `التغير في المسافة ÷ التغير في الزمن = ${eq(`${fracInner('160 − 80', '2 − 1')} = 80`)} كم لكل ساعة.`
        },
        {
          id: '3-3-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `متى تكون العلاقة الخطية (ذات المعدل الثابت للتغير) علاقة «متناسبة»؟`,
          options: [
            { id: 'a', html: `<span>إذا كان المستقيم يمر بنقطة الأصل</span> ${coord('0', '0')}`, isCorrect: true },
            { id: 'b', html: 'إذا كان المستقيم أفقياً فقط', isCorrect: false },
            { id: 'c', html: 'إذا كان معدل التغير سالباً', isCorrect: false },
            { id: 'd', html: `<span>إذا كان المستقيم يقطع محور الصادات عند</span> ${coord('0', '5')}`, isCorrect: false }
          ],
          explanation: `شرط التناسب هو أن تكون النسبة (${frac('ص', 'س')}) ثابتة، وهذا يتحقق بيانياً فقط عندما يمر الخط المستقيم بنقطة الأصل ${coord('0', '0')}.`
        },
        {
          id: '3-3-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في جدول تكلفة استئجار قارب: (${num('1')} ساعة = ${num('60')} ريالاً)، (${num('2')} ساعة = ${num('100')} ريال)، (${num('3')} ساعات = ${num('140')} ريالاً). ما نوع هذه العلاقة؟`,
          options: [
            { id: 'a', html: 'خطية ولكنها غير متناسبة', isCorrect: true },
            { id: 'b', html: 'خطية ومتناسبة', isCorrect: false },
            { id: 'c', html: 'غير خطية', isCorrect: false },
            { id: 'd', html: 'متناسبة وغير خطية', isCorrect: false }
          ],
          explanation: `معدل التغير ثابت (${num('40')} ريالاً لكل ساعة إضافية) فهي خطية، ولكن النسب غير متساوية (${eq(`${fracInner(60, 1)} ≠ ${fracInner(100, 2)}`)}) بسبب وجود رسوم ثابتة قدرها ${num('20')} ريالاً، فهي غير متناسبة.`
        },
        {
          id: '3-3-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يفرغ خزان ماء بمعدل ثابت وفق الجدول: (${num('0')} دقيقة = ${num('500')} لتر)، (${num('5')} دقائق = ${num('400')} لتر)، (${num('10')} دقائق = ${num('300')} لتر). ما المعدل الثابت للتغير؟`,
          options: [
            { id: 'a', html: `${num('−20')} <span>لتراً / دقيقة</span>`, isCorrect: true },
            { id: 'b', html: `${num('20')} <span>لتراً / دقيقة</span>`, isCorrect: false },
            { id: 'c', html: `${num('−100')} <span>لتر / دقيقة</span>`, isCorrect: false },
            { id: 'd', html: `${num('−50')} <span>لتراً / دقيقة</span>`, isCorrect: false }
          ],
          explanation: `التغير في الماء = ${eq('400 − 500 = −100')} لتر، والتغير في الزمن = ${num('5')} دقائق. المعدل الثابت = ${eq(`${fracInner(100, 5, true)} = −20`)} لتراً في الدقيقة.`
        },
        {
          id: '3-3-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الجداول التالية يمثل علاقة خطية بمعدل ثابت للتغير؟`,
          options: [
            { id: 'a', html: `${coord('1', '5')} <span>،</span> ${coord('2', '8')} <span>،</span> ${coord('3', '11')}`, isCorrect: true },
            { id: 'b', html: `${coord('1', '2')} <span>،</span> ${coord('2', '4')} <span>،</span> ${coord('3', '8')}`, isCorrect: false },
            { id: 'c', html: `${coord('1', '1')} <span>،</span> ${coord('2', '4')} <span>،</span> ${coord('3', '9')}`, isCorrect: false },
            { id: 'd', html: `${coord('1', '3')} <span>،</span> ${coord('2', '5')} <span>،</span> ${coord('3', '10')}`, isCorrect: false }
          ],
          explanation: `عند زيادة س بمقدار ${num('1')}، تزداد ص بمقدار ثابت وهو ${num('3')} في كل خطوة (${num('5')} ثم ${num('8')} ثم ${num('11')}).`
        },
        {
          id: '3-3-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `كل علاقة خطية هي علاقة متناسبة بالضرورة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `ليست كل علاقة خطية متناسبة؛ العلاقة الخطية تكون متناسبة فقط إذا مرّ تمثيلها البياني بنقطة الأصل ${coord('0', '0')}.`
        },
        {
          id: '3-3-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كان رسم اشتراك نادٍ رياضي ${num('100')} ريال تدفع مرة واحدة بالإضافة إلى ${num('50')} ريالاً عن كل شهر، فإن العلاقة بين المبلغ الكلي وعدد الأشهر علاقة خطية غير متناسبة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `معدل التغير ثابت (${num('50')} ريالاً/شهر) فهي خطية، لكن عند الصفر شهر يدفع ${num('100')} ريال (لا تمر بنقطة الأصل)، إذن هي غير متناسبة.`
        },
        {
          id: '3-3-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كانت النقاط ${coord('2', '6')} و ${coord('4', '12')} و ${coord('6', '18')} تقع على مستقيم واحد، فإن المعدل الثابت للتغير يساوي ${num('3')}، والعلاقة متناسبة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `المعدل = ${eq(`${fracInner('12 − 6', '4 − 2')} = ${fracInner(6, 2)} = 3`)}. وبما أن ${frac('ص', 'س')} = ${num('3')} في جميع النقاط، فالعلاقة متناسبة أيضاً.`
        },
        {
          id: '3-3-q10',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `التمثيل البياني للعلاقة المتناسبة يكون دائماً خطاً منحنياً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `التمثيل البياني للعلاقة المتناسبة يكون دائماً خطاً مستقيماً يمر بنقطة الأصل ${coord('0', '0')}.`
        },
        {
          id: '3-3-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `تنمو نبتة بمعدل ثابت؛ فكان طولها ${num('4')} سم في الأسبوع الأول، و ${num('10')} سم في الأسبوع الثالث، و ${num('16')} سم في الأسبوع الخامس. كم يصبح طولها في الأسبوع السابع؟`,
          options: [
            { id: 'a', html: `${num('22')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('18')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('20')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('24')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `المعدل الثابت = ${eq(`${fracInner('10 − 4', '3 − 1')} = ${fracInner(6, 2)} = 3`)} سم في الأسبوع. بعد أسبوعين إضافيين (من ${num('5')} إلى ${num('7')}) تزيد ${num('6')} سم: ${eq('16 + 6 = 22')} سم.`
        },
        {
          id: '3-3-q12',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `يشحن هاتف من نسبة ${num('20%')} إلى ${num('80%')} خلال ${num('30')} دقيقة بمعدل ثابت. ما المعدل الثابت للتغير في نسبة الشحن؟`,
          options: [
            { id: 'a', html: `${num('2%')} <span>/ دقيقة</span>`, isCorrect: true },
            { id: 'b', html: `${num('3%')} <span>/ دقيقة</span>`, isCorrect: false },
            { id: 'c', html: `${num('6%')} <span>/ دقيقة</span>`, isCorrect: false },
            { id: 'd', html: `${num('1.5%')} <span>/ دقيقة</span>`, isCorrect: false }
          ],
          explanation: `التغير في النسبة = ${eq('80 − 20 = 60%')}، والزمن = ${num('30')} دقيقة. المعدل الثابت = ${eq(`${fracInner('60%', 30)} = 2%`)} لكل دقيقة.`
        }
      ]
    },
    {
      id: 'lesson-3-4',
      code: 'الدرس 3-4',
      title: 'حل التناسب',
      description: 'التحقق من تكافؤ النسب وحل التناسبات باستعمال الضرب التبادلي، وتوظيف التناسب في حل المسائل الحياتية.',
      questions: [
        {
          id: '3-4-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `حل التناسب التالي: ${eq(`${fracInner(2, 5)} = ${fracInner('س', 20)}`)}`,
          options: [
            { id: 'a', html: num('8'), isCorrect: true },
            { id: 'b', html: num('10'), isCorrect: false },
            { id: 'c', html: num('4'), isCorrect: false },
            { id: 'd', html: num('50'), isCorrect: false }
          ],
          explanation: `باستعمال الضرب التبادلي: ${num('5')} × س = ${eq('2 × 20 = 40')}. بالقسمة على ${num('5')}: س = ${eq(`${fracInner(40, 5)} = 8`)}.`
        },
        {
          id: '3-4-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قيمة (ص) التي تحقق التناسب: ${eq(`${fracInner(3, 4)} = ${fracInner(12, 'ص')}`)}؟`,
          options: [
            { id: 'a', html: num('16'), isCorrect: true },
            { id: 'b', html: num('9'), isCorrect: false },
            { id: 'c', html: num('15'), isCorrect: false },
            { id: 'd', html: num('18'), isCorrect: false }
          ],
          explanation: `نلاحظ أن البسط ضُرب في ${num('4')} (${eq('3 × 4 = 12')})، إذن نضرب المقام في ${num('4')}: ص = ${eq('4 × 4 = 16')}.`
        },
        {
          id: '3-4-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كانت العلاقة ${eq(`${fracInner(7, 'ك')} = ${fracInner(14, 22)}`)}، فما قيمة (ك)؟`,
          options: [
            { id: 'a', html: num('11'), isCorrect: true },
            { id: 'b', html: num('14'), isCorrect: false },
            { id: 'c', html: num('10'), isCorrect: false },
            { id: 'd', html: num('15'), isCorrect: false }
          ],
          explanation: `بالضرب التبادلي: ${num('14')} × ك = ${eq('7 × 22 = 154')}. بالقسمة على ${num('14')}: ك = ${eq(`${fracInner(154, 14)} = 11`)}.`
        },
        {
          id: '3-4-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي النسب الآتية تشكل تناسباً مع النسبة ${frac(3, 7)}؟`,
          options: [
            { id: 'a', html: frac(9, 21), isCorrect: true },
            { id: 'b', html: frac(6, 15), isCorrect: false },
            { id: 'c', html: frac(12, 24), isCorrect: false },
            { id: 'd', html: frac(15, 30), isCorrect: false }
          ],
          explanation: `عند ضرب بسط ومقام ${frac(3, 7)} في ${num('3')} نحصل على ${frac(9, 21)} (أو بالتبسيط: ${eq(`${fracInner(9, 21)} = ${fracInner(3, 7)}`)}).`
        },
        {
          id: '3-4-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `حل التناسب: ${eq(`${fracInner('ن', 6)} = ${fracInner(15, 18)}`)}`,
          options: [
            { id: 'a', html: num('5'), isCorrect: true },
            { id: 'b', html: num('4'), isCorrect: false },
            { id: 'c', html: num('6'), isCorrect: false },
            { id: 'd', html: num('3'), isCorrect: false }
          ],
          explanation: `بالضرب التبادلي: ${num('18')} × ن = ${eq('6 × 15 = 90')}. بالقسمة على ${num('18')}: ن = ${eq(`${fracInner(90, 18)} = 5`)}.`
        },
        {
          id: '3-4-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قيمة (م) في التناسب: ${eq(`${fracInner('2.5', 10)} = ${fracInner('م', 40)}`)}؟`,
          options: [
            { id: 'a', html: num('10'), isCorrect: true },
            { id: 'b', html: num('8'), isCorrect: false },
            { id: 'c', html: num('12'), isCorrect: false },
            { id: 'd', html: num('15'), isCorrect: false }
          ],
          explanation: `المقام ${num('10')} ضُرب في ${num('4')} ليصبح ${num('40')}، إذن نضرب البسط في ${num('4')}: م = ${eq('2.5 × 4 = 10')}.`
        },
        {
          id: '3-4-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `النسبتان ${frac(4, 6)} و ${frac(10, 15)} تشكلان تناسباً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `نتحقق بالضرب التبادلي: ${eq('4 × 15 = 60')}، و ${eq('6 × 10 = 60')}. بما أن الناتجين متساويان فهما تشكلان تناسباً.`
        },
        {
          id: '3-4-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `حل التناسب ${eq(`${fracInner(5, 8)} = ${fracInner('س', 32)}`)} هو س = ${num('24')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `${eq('8 × 4 = 32')}، إذن س = ${eq('5 × 4 = 20')} وليس ${num('24')}.`
        },
        {
          id: '3-4-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `في التناسب، حاصل ضرب الطرفين يساوي حاصل ضرب الوسطين دائماً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذه هي قاعدة الضرب التبادلي الأساسية للتحقق من التناسب وحله.`
        },
        {
          id: '3-4-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `يقرأ فهد ${num('12')} صفحة في ${num('15')} دقيقة. إذا استمر بالمعدل نفسه، فكم صفحة يقرأ في ${num('45')} دقيقة؟`,
          options: [
            { id: 'a', html: `${num('36')} <span>صفحة</span>`, isCorrect: true },
            { id: 'b', html: `${num('30')} <span>صفحة</span>`, isCorrect: false },
            { id: 'c', html: `${num('40')} <span>صفحة</span>`, isCorrect: false },
            { id: 'd', html: `${num('48')} <span>صفحة</span>`, isCorrect: false }
          ],
          explanation: `نكتب التناسب: ${eq(`${fracInner(12, 15)} = ${fracInner('س', 45)}`)}. بما أن ${eq('15 × 3 = 45')}، فإن س = ${eq('12 × 3 = 36')} صفحة.`
        },
        {
          id: '3-4-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `يستهلك مولد كهربائي ${num('4')} لترات من الوقود لتشغيله لمدة ${num('5')} ساعات. كم لتراً يحتاج لتشغيله لمدة ${num('25')} ساعة بالمعدل نفسه؟`,
          options: [
            { id: 'a', html: `${num('20')} <span>لتراً</span>`, isCorrect: true },
            { id: 'b', html: `${num('16')} <span>لتراً</span>`, isCorrect: false },
            { id: 'c', html: `${num('24')} <span>لتراً</span>`, isCorrect: false },
            { id: 'd', html: `${num('15')} <span>لتراً</span>`, isCorrect: false }
          ],
          explanation: `نكتب التناسب: ${eq(`${fracInner(4, 5)} = ${fracInner('س', 25)}`)}. بما أن ${eq('5 × 5 = 25')}، فإن س = ${eq('4 × 5 = 20')} لتراً.`
        },
        {
          id: '3-4-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `حل التناسب: ${eq(`${fracInner('1.5', 3)} = ${fracInner(4, 'ع')}`)}`,
          options: [
            { id: 'a', html: num('8'), isCorrect: true },
            { id: 'b', html: num('6'), isCorrect: false },
            { id: 'c', html: num('9'), isCorrect: false },
            { id: 'd', html: num('12'), isCorrect: false }
          ],
          explanation: `بالضرب التبادلي: ${num('1.5')} × ع = ${eq('3 × 4 = 12')}. بالقسمة على ${num('1.5')}: ع = ${eq(`${fracInner(12, '1.5')} = 8`)}.`
        }
      ]
    },
    {
      id: 'lesson-3-5',
      code: 'الدرس 3-5',
      title: 'استراتيجية حل المسألة (الرسم)',
      description: 'استعمال الرسم التخطيطي لتوضيح المعطيات والمسافات والأجزاء وحل المسائل الهندسية والحياتية بدقة.',
      questions: [
        {
          id: '3-5-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `يريد نجار قص لوح خشبي طويل إلى ${num('5')} قطع متساوية. كم عملية قص يحتاجها؟`,
          options: [
            { id: 'a', html: `${num('4')} <span>عمليات قص</span>`, isCorrect: true },
            { id: 'b', html: `${num('5')} <span>عمليات قص</span>`, isCorrect: false },
            { id: 'c', html: `${num('6')} <span>عمليات قص</span>`, isCorrect: false },
            { id: 'd', html: `${num('3')} <span>عمليات قص</span>`, isCorrect: false }
          ],
          explanation: `عند الرسم نلاحظ أن عدد عمليات القص يقل دائماً بواحد عن عدد القطع الناتجة (${eq('5 − 1 = 4')} عمليات قص).`
        },
        {
          id: '3-5-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `وقف ${num('6')} طلاب في طابور مستقيم؛ فإذا كانت المسافة بين كل طالبين متتاليين مترين، فما المسافة بين الطالب الأول والأخير؟`,
          options: [
            { id: 'a', html: `${num('10')} <span>أمتار</span>`, isCorrect: true },
            { id: 'b', html: `${num('12')} <span>متراً</span>`, isCorrect: false },
            { id: 'c', html: `${num('8')} <span>أمتار</span>`, isCorrect: false },
            { id: 'd', html: `${num('14')} <span>متراً</span>`, isCorrect: false }
          ],
          explanation: `بين ${num('6')} طلاب توجد ${num('5')} مسافات فقط (${eq('6 − 1 = 5')}). إذن المسافة الكلية = ${eq('5 × 2 = 10')} أمتار.`
        },
        {
          id: '3-5-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `سقطت كرة من ارتفاع ${num('16')} متراً، وفي كل مرة تضرب الأرض ترتد إلى نصف الارتفاع السابق. كم متراً تبلغ المسافة التي تقطعها الكرة للوصول إلى أعلى نقطة بعد الارتداد الثالث؟`,
          options: [
            { id: 'a', html: `${num('2')} <span>متر</span>`, isCorrect: true },
            { id: 'b', html: `${num('4')} <span>أمتار</span>`, isCorrect: false },
            { id: 'c', html: `${num('1')} <span>متر</span>`, isCorrect: false },
            { id: 'd', html: `${num('8')} <span>أمتار</span>`, isCorrect: false }
          ],
          explanation: `السقوط الأول = ${num('16')} م ← بعد الارتداد الأول = ${num('8')} م ← بعد الثاني = ${num('4')} م ← بعد الثالث = ${num('2')} متر.`
        },
        {
          id: '3-5-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `غُرس ${num('9')} أعمدة إنارة على جانب طريق مستقيم بطول ${num('40')} متراً بمسافات متساوية (بما في ذلك عمود عند البداية وعمود عند النهاية). ما المسافة بين كل عمودين متتاليين؟`,
          options: [
            { id: 'a', html: `${num('5')} <span>أمتار</span>`, isCorrect: true },
            { id: 'b', html: `${num('4.4')} <span>أمتار</span>`, isCorrect: false },
            { id: 'c', html: `${num('6')} <span>أمتار</span>`, isCorrect: false },
            { id: 'd', html: `${num('8')} <span>أمتار</span>`, isCorrect: false }
          ],
          explanation: `عدد المسافات بين ${num('9')} أعمدة هو ${num('8')} مسافات (${eq('9 − 1 = 8')}). إذن المسافة بين كل عمودين = ${eq(`${fracInner(40, 8)} = 5`)} أمتار.`
        },
        {
          id: '3-5-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قرأت سارة ${frac(1, 3)} كتاب في اليوم الأول، وتبقى لها ${num('20')} صفحة. كم صفحة في الكتاب؟`,
          options: [
            { id: 'a', html: `${num('30')} <span>صفحة</span>`, isCorrect: true },
            { id: 'b', html: `${num('60')} <span>صفحة</span>`, isCorrect: false },
            { id: 'c', html: `${num('40')} <span>صفحة</span>`, isCorrect: false },
            { id: 'd', html: `${num('25')} <span>صفحة</span>`, isCorrect: false }
          ],
          explanation: `نقسم الكتاب بالرسم إلى ${num('3')} أجزاء متساوية؛ قرأت جزءاً وتبقى جزآن = ${num('20')} صفحة. إذن الجزء الواحد = ${num('10')} صفحات، والكتاب كله (${num('3')} أجزاء) = ${num('30')} صفحة.`
        },
        {
          id: '3-5-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `سار خالد ${num('4')} كلم شرقاً، ثم ${num('3')} كلم شمالاً، ثم ${num('4')} كلم غرباً. كم يبعد عن نقطة البداية؟`,
          options: [
            { id: 'a', html: `${num('3')} <span>كلم</span>`, isCorrect: true },
            { id: 'b', html: `${num('11')} <span>كلم</span>`, isCorrect: false },
            { id: 'c', html: `${num('7')} <span>كلم</span>`, isCorrect: false },
            { id: 'd', html: `${num('5')} <span>كلم</span>`, isCorrect: false }
          ],
          explanation: `الحركة شرقاً (${num('4')} كلم) تلغي الحركة غرباً (${num('4')} كلم) تماماً عند الرسم، فيبقى على بُعد ${num('3')} كلم شمال نقطة البداية.`
        },
        {
          id: '3-5-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `عند تقطيع حبل واحد إلى ${num('8')} قطع متساوية، فإننا نحتاج إلى ${num('8')} ضربات مقص.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `نحتاج إلى ${num('7')} ضربات مقص فقط (${eq('8 − 1 = 7')})، لأن الضربة السابعة تفصل القطعتين الأخيرتين معاً.`
        },
        {
          id: '3-5-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كان طول حديقة مستطيلة ${num('12')} متراً وعرضها ${num('8')} أمتار، فإن طول السياج المحيط بها يساوي ${num('40')} متراً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `المحيط = ${eq('12 + 8 + 12 + 8 = 40')} متراً.`
        },
        {
          id: '3-5-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `عند ترتيب ${num('10')} مقاعد حول طاولة دائرية بمسافات متساوية، يكون عدد المسافات بين المقاعد مساوياً لـ ${num('10')} مسافات.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `في الشكل الدائري المغلق، عدد المسافات يساوي تماماً عدد العناصر (${num('10')} مقاعد = ${num('10')} مسافات).`
        },
        {
          id: '3-5-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `تسلق حلزون جداراً ارتفاعه ${num('10')} أمتار؛ فإذا كان يصعد ${num('3')} أمتار في النهار وينزلق مترين في الليل. في أي يوم يصل إلى قمة الجدار؟`,
          options: [
            { id: 'a', html: 'اليوم الثامن', isCorrect: true },
            { id: 'b', html: 'اليوم العاشر', isCorrect: false },
            { id: 'c', html: 'اليوم التاسع', isCorrect: false },
            { id: 'd', html: 'اليوم السابع', isCorrect: false }
          ],
          explanation: `في كل يوم وليلة يرتفع صافياً متراً واحداً. بعد ${num('7')} أيام وليالٍ يكون عند ارتفاع ${num('7')} أمتار. في نهار اليوم الثامن يصعد ${num('3')} أمتار فيصل إلى ${num('10')} أمتار (القمة) دون أن ينزلق.`
        },
        {
          id: '3-5-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `وضع فلاح سياجاً حول مزرعة مربعة الشكل؛ فوضع ${num('4')} أعمدة في كل ضلع (منها عمود في كل زاوية). ما العدد الكلي للأعمدة؟`,
          options: [
            { id: 'a', html: `${num('12')} <span>عموداً</span>`, isCorrect: true },
            { id: 'b', html: `${num('16')} <span>عموداً</span>`, isCorrect: false },
            { id: 'c', html: `${num('14')} <span>عموداً</span>`, isCorrect: false },
            { id: 'd', html: `${num('10')} <span>أعمدة</span>`, isCorrect: false }
          ],
          explanation: `عند الرسم، أعمدة الزوايا الأربع مشتركة بين الأضلاع. في كل ضلع يوجد عمودان في الوسط (${eq('4 × 2 = 8')}) + ${num('4')} أعمدة في الزوايا = ${num('12')} عموداً.`
        },
        {
          id: '3-5-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `ممر مستطيل الشكل طوله ${num('10')} أمتار وعرضه ${num('2')} متر. أُريد تبليطه ببلاطات مربعة طول ضلع الواحدة ${num('1')} متر. كم بلاطة نحتاج؟`,
          options: [
            { id: 'a', html: `${num('20')} <span>بلاطة</span>`, isCorrect: true },
            { id: 'b', html: `${num('12')} <span>بلاطة</span>`, isCorrect: false },
            { id: 'c', html: `${num('24')} <span>بلاطة</span>`, isCorrect: false },
            { id: 'd', html: `${num('10')} <span>بلاطات</span>`, isCorrect: false }
          ],
          explanation: `بالرسم، نحتاج صفين في كل صف ${num('10')} بلاطات (${eq('2 × 10 = 20')} بلاطة).`
        }
      ]
    },
    {
      id: 'lesson-3-6',
      code: 'الدرس 3-6',
      title: 'تشابه المضلعات',
      description: 'تحديد المضلعات المتشابهة وإيجاد عامل المقياس والقياسات والأطوال والمحيطات المجهولة باستعمال التناسب.',
      questions: [
        {
          id: '3-6-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `متى يكون المضلعان متشابهين؟`,
          options: [
            { id: 'a', html: 'إذا كانت زواياهما المتناظرة متطابقة وأضلاعهما المتناظرة متناسبة', isCorrect: true },
            { id: 'b', html: 'إذا كانت أضلاعهما المتناظرة متطابقة فقط', isCorrect: false },
            { id: 'c', html: 'إذا كان لهما نفس المساحة', isCorrect: false },
            { id: 'd', html: 'إذا كان لهما نفس المحيط', isCorrect: false }
          ],
          explanation: `لكي يتشابه مضلعان يجب تحقق شرطين معاً: تطابق الزوايا المتناظرة وتناسب أطوال الأضلاع المتناظرة.`
        },
        {
          id: '3-6-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `مستطيلان متشابهان؛ أبعاد الصغير (${num('4')} سم × ${num('8')} سم)، وأبعاد الكبير (${num('6')} سم × ${num('12')} سم). ما عامل المقياس من المستطيل الصغير إلى الكبير؟`,
          options: [
            { id: 'a', html: `${frac(3, 2)} <span class="opt-tag">(أو ${num('1.5')})</span>`, isCorrect: true },
            { id: 'b', html: frac(2, 3), isCorrect: false },
            { id: 'c', html: num('2'), isCorrect: false },
            { id: 'd', html: num('4'), isCorrect: false }
          ],
          explanation: `عامل المقياس هو نسبة طول الضلع في الصورة الجديدة إلى الضلع المناظر له في الأصل: ${eq(`${fracInner(12, 8)} = ${fracInner(3, 2)} = 1.5`)} (أو ${eq(`${fracInner(6, 4)} = 1.5`)}).`
        },
        {
          id: '3-6-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان المثلث (أ ب جـ) يشابه المثلث (س ص ع)، وكان أ ب = ${num('6')} سم، س ص = ${num('9')} سم، ب جـ = ${num('8')} سم، فما طول الضلع (ص ع)؟`,
          options: [
            { id: 'a', html: `${num('12')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('11')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('14')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('10')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `نكتب التناسب: ${eq(`${fracInner(6, 9)} = ${fracInner(8, 'ص ع')}`)}. بالضرب التبادلي: ${num('6')} × ص ع = ${num('72')}. بالقسمة على ${num('6')}: ص ع = ${num('12')} سم.`
        },
        {
          id: '3-6-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان المثلث (أ ب جـ) يشابه المثلث (س ص ع)، وكان قياس الزاوية (أ) = ${num('50°')}، وقياس الزاوية (ب) = ${num('60°')}، فما قياس الزاوية (ع)؟`,
          options: [
            { id: 'a', html: num('70°'), isCorrect: true },
            { id: 'b', html: num('50°'), isCorrect: false },
            { id: 'c', html: num('60°'), isCorrect: false },
            { id: 'd', html: num('110°'), isCorrect: false }
          ],
          explanation: `مجموع زوايا المثلث ${num('180°')}، إذن قياس الزاوية (جـ) = ${eq('180° − (50° + 60°) = 70°')}. وبما أن الزاوية (ع) تناظر (جـ) في التشابه، فهي تساوي ${num('70°')}.`
        },
        {
          id: '3-6-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `مثلثان متشابهان نسبة التشابه (عامل المقياس) بينهما ${frac(2, 3)}. إذا كان محيط المثلث الصغير ${num('18')} سم، فما محيط المثلث الكبير؟`,
          options: [
            { id: 'a', html: `${num('27')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('24')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('36')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('12')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `النسبة بين المحيطين تساوي عامل المقياس: ${eq(`${fracInner(2, 3)} = ${fracInner(18, 'م')}`)}. بالضرب التبادلي: ${num('2')} × م = ${num('54')}. بالقسمة على ${num('2')}: م = ${num('27')} سم.`
        },
        {
          id: '3-6-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الأشكال الهندسية الآتية تكون جميعها متشابهة دائماً؟`,
          options: [
            { id: 'a', html: 'المربعات', isCorrect: true },
            { id: 'b', html: 'المستطيلات', isCorrect: false },
            { id: 'c', html: 'المعينات', isCorrect: false },
            { id: 'd', html: 'متوازيات الأضلاع', isCorrect: false }
          ],
          explanation: `جميع زوايا أي مربعين قوائم (${num('90°')})، وجميع أضلاع كل مربع متساوية مما يجعل نسبة أي ضلعين متناظرين ثابتة دائماً.`
        },
        {
          id: '3-6-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا تطابق مضلعان فإنهما يكونان متشابهين وعامل المقياس بينهما يساوي ${num('1')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `في التطابق تتساوى الزوايا وتتساوى الأضلاع المتناظرة، فتكون نسبة أي ضلع إلى نظيره مساوية لـ ${num('1')}.`
        },
        {
          id: '3-6-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `كل مستطيلين يكونان متشابهين لأن جميع زواياهما قوائم.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `تطابق الزوايا وحده لا يكفي لتشابه المضلعات؛ يجب أيضاً أن تكون الأضلاع المتناظرة متناسبة، وهذا لا يتحقق في كل المستطيلات.`
        },
        {
          id: '3-6-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا تشابه مضلعان، فإن النسبة بين محيطيهما تساوي عامل المقياس بينهما.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذه إحدى الخصائص الأساسية للمضلعات المتشابهة.`
        },
        {
          id: '3-6-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `صورة فوتوغرافية مستطيلة الشكل أبعادها (${num('4')} سم × ${num('6')} سم). أراد أحمد تكبيرها بحيث يصبح عرضها ${num('10')} سم مع بقائها متشابهة للأصل. كم سيكون طولها الجديد؟`,
          options: [
            { id: 'a', html: `${num('15')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('12')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('16')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('14')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `نكتب التناسب: ${eq(`${fracInner(4, 10)} = ${fracInner(6, 'ل')}`)}. بالضرب التبادلي: ${num('4')} × ل = ${num('60')}. بالقسمة على ${num('4')}: ل = ${num('15')} سم.`
        },
        {
          id: '3-6-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `مسبحان مستطيلان متشابهان؛ أبعاد الصغير (${num('5')} م × ${num('10')} م)، وطول المسبح الكبير ${num('25')} م. ما عرض المسبح الكبير؟`,
          options: [
            { id: 'a', html: `${num('12.5')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('15')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('20')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('10')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `نكتب التناسب: ${eq(`${fracInner(10, 25)} = ${fracInner(5, 'ع')}`)}. بالضرب التبادلي: ${num('10')} × ع = ${num('125')}. بالقسمة على ${num('10')}: ع = ${num('12.5')} م.`
        },
        {
          id: '3-6-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `إذا كان المثلث (د هـ و) يشابه المثلث (ل م ن)، وكان د هـ = ${num('12')} سم، ل م = ${num('8')} سم، د و = ${num('15')} سم، فما طول الضلع (ل ن)؟`,
          options: [
            { id: 'a', html: `${num('10')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('11')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('9')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('12')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `نكتب التناسب: ${eq(`${fracInner(12, 8)} = ${fracInner(15, 'ل ن')}`)}. بالضرب التبادلي: ${num('12')} × ل ن = ${num('120')}. بالقسمة على ${num('12')}: ل ن = ${num('10')} سم.`
        }
      ]
    },
    {
      id: 'lesson-3-7',
      code: 'الدرس 3-7',
      title: 'التكبير والتصغير',
      description: 'تمييز التمدد (تكبيراً أم تصغيراً) وإيجاد صور النقاط والأطوال والمحيطات في المستوى الإحداثي باستعمال عامل المقياس.',
      questions: [
        {
          id: '3-7-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان عامل مقياس التمدد أكبر من ${num('1')} (مثلاً ك = ${num('3')})، فإن التمدد يكون:`,
          options: [
            { id: 'a', html: 'تكبيراً', isCorrect: true },
            { id: 'b', html: 'تصغيراً', isCorrect: false },
            { id: 'c', html: 'تطابقاً', isCorrect: false },
            { id: 'd', html: 'انعكاساً', isCorrect: false }
          ],
          explanation: `عندما يكون عامل المقياس (ك > ${num('1')}) تكبر أبعاد الشكل وتبتعد نقاطه عن مركز التمدد، فيكون تكبيراً.`
        },
        {
          id: '3-7-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان عامل مقياس التمدد بين الصفر والواحد (${num('0')} < ك < ${num('1')}) مثل ك = ${frac(1, 2)}، فإن التمدد يكون:`,
          options: [
            { id: 'a', html: 'تصغيراً', isCorrect: true },
            { id: 'b', html: 'تكبيراً', isCorrect: false },
            { id: 'c', html: 'تطابقاً', isCorrect: false },
            { id: 'd', html: 'دوراناً', isCorrect: false }
          ],
          explanation: `ضرب الإحداثيات في كسر موجب أصغر من الواحد يقلل من أبعاد الشكل، فيكون تصغيراً.`
        },
        {
          id: '3-7-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما إحداثيا صورة النقطة أ ${coord('2', '3')} الناتجة عن تمدد مركزه نقطة الأصل وعامل مقياسه ك = ${num('4')}؟`,
          options: [
            { id: 'a', html: coord('8', '12'), isCorrect: true },
            { id: 'b', html: coord('6', '7'), isCorrect: false },
            { id: 'c', html: coord('2', '12'), isCorrect: false },
            { id: 'd', html: coord('8', '3'), isCorrect: false }
          ],
          explanation: `نضرب كلاً من الإحداثي السيني والصادي في عامل المقياس (${num('4')}): ${coordRaw(eq('2 × 4'), eq('3 × 4'))} = ${coord('8', '12')}.`
        },
        {
          id: '3-7-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد صورة النقطة ب ${coord('−6', '9')} بتمدد مركزه نقطة الأصل وعامل مقياسه ك = ${frac(1, 3)}:`,
          options: [
            { id: 'a', html: coord('−2', '3'), isCorrect: true },
            { id: 'b', html: coord('−18', '27'), isCorrect: false },
            { id: 'c', html: coord('−3', '6'), isCorrect: false },
            { id: 'd', html: coord('2', '−3'), isCorrect: false }
          ],
          explanation: `نضرب الإحداثيين في ${frac(1, 3)} (أي نقسم على ${num('3')}): ${coordRaw(eq('−6 ÷ 3'), eq('9 ÷ 3'))} = ${coord('−2', '3')}.`
        },
        {
          id: '3-7-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كانت صورة النقطة جـ ${coord('4', '2')} بعد التمدد هي جـَ ${coord('10', '5')}، فما عامل مقياس التمدد؟`,
          options: [
            { id: 'a', html: `${num('2.5')} <span class="opt-tag">(أو ${frac(5, 2)})</span>`, isCorrect: true },
            { id: 'b', html: num('0.4'), isCorrect: false },
            { id: 'c', html: num('6'), isCorrect: false },
            { id: 'd', html: num('2'), isCorrect: false }
          ],
          explanation: `عامل المقياس = إحداثي الصورة ÷ إحداثي الأصل = ${eq(`${fracInner(10, 4)} = 2.5`)} (أو ${eq(`${fracInner(5, 2)} = 2.5`)}).`
        },
        {
          id: '3-7-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قطعة مستقيمة طولها ${num('12')} سم، خضعت لتمدد عامل مقياسه ${frac(3, 4)}. ما طول صورتها بعد التمدد؟`,
          options: [
            { id: 'a', html: `${num('9')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('16')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('8')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('10')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `طول الصورة = طول الأصل × عامل المقياس = ${eq(`12 × ${fracInner(3, 4)} = ${fracInner(36, 4)} = 9`)} سم.`
        },
        {
          id: '3-7-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الشكل الناتج عن التكبير أو التصغير (التمدد) يشابه الشكل الأصلي دائماً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `التمدد يحافظ على قياسات الزوايا ويجعل الأضلاع متناسبة بنسبة ثابتة (عامل المقياس)، لذا فالصورة والأصل متشابهان دائماً.`
        },
        {
          id: '3-7-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كانت صورة النقطة ${coord('5', '−2')} هي ${coord('5', '−2')} بعد التمدد، فإن عامل المقياس يساوي ${num('0')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `بما أن الإحداثيات لم تتغير، فقد ضُربت في ${num('1')}؛ إذن عامل المقياس يساوي ${num('1')} (وليس ${num('0')}).`
        },
        {
          id: '3-7-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `التمدد الذي عامل مقياسه ك = ${num('0.75')} يُعد تكبيراً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `لأن ${num('0.75')} أصغر من ${num('1')} وأكبر من ${num('0')}، فهو تصغير وليس تكبيراً.`
        },
        {
          id: '3-7-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `استعملت عبير جهاز العرض لعرض شريحة صورة عرضها ${num('4')} سم، فظهرت صورتها على الحائط بعرض ${num('120')} سم. ما عامل مقياس التكبير؟`,
          options: [
            { id: 'a', html: num('30'), isCorrect: true },
            { id: 'b', html: frac(1, 30), isCorrect: false },
            { id: 'c', html: num('116'), isCorrect: false },
            { id: 'd', html: num('480'), isCorrect: false }
          ],
          explanation: `عامل المقياس = طول الصورة ÷ طول الأصل = ${eq(`${fracInner(120, 4)} = 30`)}.`
        },
        {
          id: '3-7-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `صمم مهندس نموذجاً مصغراً لملعب كرة قدم بمقياس ${frac(1, 50)}. إذا كان عرض الملعب الحقيقي ${num('70')} متراً، فما عرض النموذج المصغر؟`,
          options: [
            { id: 'a', html: `${num('1.4')} <span>متر</span>`, isCorrect: true },
            { id: 'b', html: `${num('3.5')} <span>متر</span>`, isCorrect: false },
            { id: 'c', html: `${num('2')} <span>متر</span>`, isCorrect: false },
            { id: 'd', html: `${num('0.7')} <span>متر</span>`, isCorrect: false }
          ],
          explanation: `عرض النموذج = ${eq(`70 × ${fracInner(1, 50)} = ${fracInner(70, 50)} = 1.4`)} متر (أي ${num('140')} سم).`
        },
        {
          id: '3-7-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `مربع محيطه ${num('20')} سم، خضع لتكبير بعامل مقياس ك = ${num('3')}. ما محيط المربع الجديد؟`,
          options: [
            { id: 'a', html: `${num('60')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('23')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('180')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('30')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `يتضاعف المحيط بنفس عامل المقياس: ${eq('20 × 3 = 60')} سم.`
        }
      ]
    },
    {
      id: 'lesson-3-8',
      code: 'الدرس 3-8',
      title: 'القياس غير المباشر',
      description: 'استعمال تشابه المثلثات والتناسب لحساب ارتفاعات الأجسام والمسافات التي يصعب قياسها بشكل مباشر كالمباني والأشجار والبحيرات.',
      questions: [
        {
          id: '3-8-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `طريقة تستعمل التناسب والمثلثات المتشابهة لإيجاد أطوال أو مسافات يصعب قياسها بشكل مباشر تسمى:`,
          options: [
            { id: 'a', html: 'القياس غير المباشر', isCorrect: true },
            { id: 'b', html: 'القياس التقديري', isCorrect: false },
            { id: 'c', html: 'التحويل الهندسي', isCorrect: false },
            { id: 'd', html: 'التمدد', isCorrect: false }
          ],
          explanation: `القياس غير المباشر يعتمد على خصائص المثلثات المتشابهة والتناسب لحساب ارتفاعات مثل المباني والأشجار أو عرض الأنهار دون قياسها بالمسطرة أو المتر مباشرة.`
        },
        {
          id: '3-8-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان طول ظل سارية علم ${num('6')} م، وطول ظل شاب طوله ${num('1.5')} م في الوقت نفسه يساوي ${num('1')} م، فما ارتفاع السارية؟`,
          options: [
            { id: 'a', html: `${num('9')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('7.5')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('4')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('12')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `نكتب التناسب (${frac('الارتفاع', 'الظل')}): ${eq(`${fracInner('س', 6)} = ${fracInner('1.5', 1)}`)}. بالضرب التبادلي: س = ${eq('6 × 1.5 = 9')} أمتار.`
        },
        {
          id: '3-8-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `شجرة تصنع ظلاً طوله ${num('10')} م، وبجانبها عمود إنارة ارتفاعه ${num('4')} م وطول ظله ${num('2.5')} م. ما ارتفاع الشجرة؟`,
          options: [
            { id: 'a', html: `${num('16')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('12.5')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('20')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('14')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `التناسب: ${eq(`${fracInner('ع', 10)} = ${fracInner(4, '2.5')}`)}. بالضرب التبادلي: ${num('2.5')} × ع = ${num('40')}. بالقسمة على ${num('2.5')}: ع = ${num('16')} متراً.`
        },
        {
          id: '3-8-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `مثلثان متشابهان ناتجان عن رسم مستقيم موازٍ لقاعدة مثلث كبير؛ فإذا كان طول ضلعي المثلث الصغير ${num('3')} سم و ${num('4')} سم، وطول الضلع المناظر للضلع الأول في الكبير ${num('9')} سم، فما طول الضلع المناظر للثاني؟`,
          options: [
            { id: 'a', html: `${num('12')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('10')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('16')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('6')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `نلاحظ أن المثلث الكبير أبعاده تساوي ${num('3')} أمثال الصغير (${eq(`${fracInner(9, 3)} = 3`)})، إذن الضلع الثاني = ${eq('4 × 3 = 12')} سم.`
        },
        {
          id: '3-8-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `وقف رجل طوله ${num('1.8')} م فكان طول ظله ${num('1.2')} م. في اللحظة نفسها كان طول ظل برج مجاور ${num('20')} م. ما ارتفاع البرج؟`,
          options: [
            { id: 'a', html: `${num('30')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('24')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('15')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('36')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `التناسب: ${eq(`${fracInner('ع', 20)} = ${fracInner('1.8', '1.2')}`)}. وبما أن ${eq(`${fracInner('1.8', '1.2')} = 1.5`)}، إذن ع = ${eq('20 × 1.5 = 30')} متراً.`
        },
        {
          id: '3-8-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `طول ظل مبنى ${num('15')} م، وطول ظل عمود ارتفاعه ${num('2')} م يساوي ${num('3')} م في نفس الوقت. ما ارتفاع المبنى؟`,
          options: [
            { id: 'a', html: `${num('10')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('22.5')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('12')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('9')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `التناسب: ${eq(`${fracInner('ع', 15)} = ${fracInner(2, 3)}`)}. بالضرب التبادلي: ${num('3')} × ع = ${num('30')}. بالقسمة على ${num('3')}: ع = ${num('10')} أمتار.`
        },
        {
          id: '3-8-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `عند استعمال الظل لحل مسائل القياس غير المباشر، يجب أن تُقاس أطوال الظلال في أوقات مختلفة من اليوم.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `يجب أن تكون القياسات في الوقت نفسه حتى تكون زاوية ميل أشعة الشمس متساوية، فيتشابه المثلثان.`
        },
        {
          id: '3-8-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `في المثلثات المتشابهة، نسبة ارتفاع الجسم الأول إلى طول ظله تساوي نسبة ارتفاع الجسم الثاني إلى طول ظله في نفس اللحظة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذا هو التناسب الأساسي المستخدم في القياس غير المباشر بالظلال.`
        },
        {
          id: '3-8-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كان طول ظل عمود ارتفاعه ${num('5')} م يساوي ${num('5')} م، فإن طول ظل شجرة ارتفاعها ${num('12')} م في الوقت نفسه يساوي ${num('10')} م.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `بما أن الارتفاع يساوي الظل في العمود (${eq('5 = 5')})، فإن ظل الشجرة سيساوي ارتفاعها أيضاً وهو ${num('12')} م (وليس ${num('10')} م).`
        },
        {
          id: '3-8-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `وضع خالد مرآة مستوية على الأرض على بُعد ${num('12')} م من قاعدة مئذنة، وتراجع للخلف ${num('1.5')} م حتى رأى قمة المئذنة في المرآة. إذا كان ارتفاع عيني خالد عن الأرض ${num('1.6')} م، فما ارتفاع المئذنة؟`,
          options: [
            { id: 'a', html: `${num('12.8')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('14.4')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('10')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('16')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `تتكون مثلثات متشابهة: ${eq(`${fracInner('ع', 12)} = ${fracInner('1.6', '1.5')}`)}. بالضرب التبادلي: ${num('1.5')} × ع = ${num('19.2')}. بالقسمة على ${num('1.5')}: ع = ${num('12.8')} متراً.`
        },
        {
          id: '3-8-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `أراد مهندس معرفة عرض بحيرة فكوّن مثلثين متشابهين على اليابسة؛ فكانت نسبة التشابه من المثلث الصغير إلى الكبير ${num('1')} إلى ${num('4')}. إذا كان الضلع المناظر لعرض البحيرة في المثلث الصغير ${num('15')} م، فما عرض البحيرة؟`,
          options: [
            { id: 'a', html: `${num('60')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('30')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('45')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('75')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `التناسب: ${eq(`${fracInner(1, 4)} = ${fracInner(15, 'س')}`)}. بالضرب التبادلي: س = ${eq('4 × 15 = 60')} متراً.`
        },
        {
          id: '3-8-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `في الوقت نفسه، ألقى طالب طوله ${num('160')} سم ظلاً طوله ${num('80')} سم، وألقى جدار ظلاً طوله ${num('200')} سم. ما ارتفاع الجدار بالمتر؟`,
          options: [
            { id: 'a', html: `${num('4')} <span>م</span>`, isCorrect: true },
            { id: 'b', html: `${num('400')} <span>م</span>`, isCorrect: false },
            { id: 'c', html: `${num('3.2')} <span>م</span>`, isCorrect: false },
            { id: 'd', html: `${num('2')} <span>م</span>`, isCorrect: false }
          ],
          explanation: `نلاحظ أن الارتفاع ضعف الظل (${eq('160 = 2 × 80')})، إذن ارتفاع الجدار = ${eq('2 × 200 = 400')} سم = ${num('4')} أمتار.`
        }
      ]
    }
  ];

  /* ==================== CHAPTER 4 CURRICULUM DATA ==================== */
  const CHAPTER_4_LESSONS = [
    {
      id: 'lesson-4-1',
      code: 'الدرس 4-1',
      title: 'إيجاد النسب المئوية ذهنياً',
      description: 'حساب النسب المئوية الشهيرة ذهنياً باستعمال الكسور الاعتيادية المكافئة أو النسبة 10% و 1%، وحل مسائل الخصم والحياة اليومية.',
      questions: [
        {
          id: '4-1-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `احسب ذهنياً: ${num('50%')} من ${num('120')}`,
          options: [
            { id: 'a', html: num('60'), isCorrect: true },
            { id: 'b', html: num('30'), isCorrect: false },
            { id: 'c', html: num('40'), isCorrect: false },
            { id: 'd', html: num('50'), isCorrect: false }
          ],
          explanation: `${num('50%')} تساوي النصف (${frac(1, 2)}). إذن نصف العدد ${num('120')} هو ${eq(`${fracInner(120, 2)} = 60`)}.`
        },
        {
          id: '4-1-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `احسب ذهنياً: ${num('25%')} من ${num('80')}`,
          options: [
            { id: 'a', html: num('20'), isCorrect: true },
            { id: 'b', html: num('15'), isCorrect: false },
            { id: 'c', html: num('25'), isCorrect: false },
            { id: 'd', html: num('40'), isCorrect: false }
          ],
          explanation: `${num('25%')} تساوي الربع (${frac(1, 4)}). إذن ربع العدد ${num('80')} هو ${eq(`${fracInner(80, 4)} = 20`)}.`
        },
        {
          id: '4-1-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `احسب ذهنياً: ${num('10%')} من ${num('350')}`,
          options: [
            { id: 'a', html: num('35'), isCorrect: true },
            { id: 'b', html: num('3.5'), isCorrect: false },
            { id: 'c', html: num('70'), isCorrect: false },
            { id: 'd', html: num('350'), isCorrect: false }
          ],
          explanation: `لإيجاد ${num('10%')} من أي عدد، نحرك الفاصلة العشرية منزلة واحدة إلى اليسار (أو نقسم على ${num('10')}): ${eq(`${fracInner(350, 10)} = 35`)}.`
        },
        {
          id: '4-1-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `احسب ذهنياً: ${num('1%')} من ${num('600')}`,
          options: [
            { id: 'a', html: num('6'), isCorrect: true },
            { id: 'b', html: num('60'), isCorrect: false },
            { id: 'c', html: num('0.6'), isCorrect: false },
            { id: 'd', html: num('12'), isCorrect: false }
          ],
          explanation: `لإيجاد ${num('1%')} من أي عدد، نقسمه على ${num('100')} (نحرك الفاصلة منزلتين لليسار): ${eq(`${fracInner(600, 100)} = 6`)}.`
        },
        {
          id: '4-1-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `احسب ذهنياً: ${num('20%')} من ${num('150')}`,
          options: [
            { id: 'a', html: num('30'), isCorrect: true },
            { id: 'b', html: num('15'), isCorrect: false },
            { id: 'c', html: num('25'), isCorrect: false },
            { id: 'd', html: num('45'), isCorrect: false }
          ],
          explanation: `نوجد ${num('10%')} من ${num('150')} = ${num('15')}. وبما أن ${num('20%')} هي ضعف ${num('10%')}، فإن ${eq('2 × 15 = 30')}.`
        },
        {
          id: '4-1-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `احسب ذهنياً: ${num('75%')} من ${num('40')}`,
          options: [
            { id: 'a', html: num('30'), isCorrect: true },
            { id: 'b', html: num('20'), isCorrect: false },
            { id: 'c', html: num('10'), isCorrect: false },
            { id: 'd', html: num('35'), isCorrect: false }
          ],
          explanation: `${num('75%')} تساوي ثلاثة أرباع (${frac(3, 4)}). ربع الـ ${num('40')} هو ${num('10')}، إذن ثلاثة أرباعها = ${eq('3 × 10 = 30')}.`
        },
        {
          id: '4-1-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الكسر الاعتيادي المكافئ للنسبة المئوية <span class="math-expr" dir="ltr">${mixedInner(33, 1, 3)}%</span> هو ${frac(1, 3)}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `ثلث المئة يساوي ${num('33.33%')} تقريباً، لذا فإن ${eq(`${fracInner(1, 3)} = ${mixedInner(33, 1, 3)}%`)}.`
        },
        {
          id: '4-1-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `لإيجاد ${num('1%')} من العدد ${num('450')} ذهنياً، نضع الفاصلة بعد منزلة واحدة ليكون الناتج ${num('45')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `${num('45')} تمثل ${num('10%')} من ${num('450')}، أما ${num('1%')} فنقسم على ${num('100')} (منزلتين لليسار) ليكون الناتج ${num('4.5')}.`
        },
        {
          id: '4-1-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `قيمة ${num('5%')} من ${num('200')} تساوي ${num('10')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `${num('10%')} من ${num('200')} = ${num('20')}، وبما أن ${num('5%')} هي نصف الـ ${num('10%')}، فإن ${eq(`${fracInner(20, 2)} = 10`)}.`
        },
        {
          id: '4-1-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `اشترى خالد حذاءً سعره الأصلي ${num('160')} ريالاً وعليه خصم بنسبة ${num('25%')}. كم ريالاً مقدار الخصم؟`,
          options: [
            { id: 'a', html: `${num('40')} <span>ريالاً</span>`, isCorrect: true },
            { id: 'b', html: `${num('20')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('80')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'd', html: `${num('120')} <span>ريالاً</span>`, isCorrect: false }
          ],
          explanation: `الخصم = ${num('25%')} (ربع) من ${num('160')} = ${eq(`${fracInner(160, 4)} = 40`)} ريالاً.`
        },
        {
          id: '4-1-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `في مدرسة بها ${num('300')} طالب، يشارك ${num('10%')} منهم في النشاط الرياضي. كم عدد الطلاب المشاركين في النشاط الرياضي؟`,
          options: [
            { id: 'a', html: `${num('30')} <span>طالباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('3')} <span>طلاب</span>`, isCorrect: false },
            { id: 'c', html: `${num('15')} <span>طالباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('60')} <span>طالباً</span>`, isCorrect: false }
          ],
          explanation: `${num('10%')} من ${num('300')} = ${eq(`${fracInner(300, 10)} = 30`)} طالباً.`
        },
        {
          id: '4-1-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `احسب ذهنياً: ${num('150%')} من ${num('60')}`,
          options: [
            { id: 'a', html: num('90'), isCorrect: true },
            { id: 'b', html: num('30'), isCorrect: false },
            { id: 'c', html: num('120'), isCorrect: false },
            { id: 'd', html: num('75'), isCorrect: false }
          ],
          explanation: `${num('100%')} من ${num('60')} = ${num('60')}، و ${num('50%')} من ${num('60')} = ${num('30')}. إذن ${num('150%')} = ${eq('60 + 30 = 90')}.`
        }
      ]
    },
    {
      id: 'lesson-4-2',
      code: 'الدرس 4-2',
      title: 'النسبة المئوية والتقدير',
      description: 'تقدير النسب المئوية من الأعداد وتقدير النسبة المئوية لكسر باستخدام التقريب والكسور المتناغمة، وتطبيقاتها في المسائل الحياتية.',
      questions: [
        {
          id: '4-2-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر: ${num('24%')} من ${num('44')}`,
          options: [
            { id: 'a', html: num('11'), isCorrect: true },
            { id: 'b', html: num('22'), isCorrect: false },
            { id: 'c', html: num('5'), isCorrect: false },
            { id: 'd', html: num('33'), isCorrect: false }
          ],
          explanation: `نقرب ${num('24%')} إلى ${num('25%')} (أي ${frac(1, 4)}). إذن ربع العدد ${num('44')} = ${eq(`${fracInner(44, 4)} = 11`)}.`
        },
        {
          id: '4-2-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر: ${num('49%')} من ${num('160')}`,
          options: [
            { id: 'a', html: num('80'), isCorrect: true },
            { id: 'b', html: num('40'), isCorrect: false },
            { id: 'c', html: num('120'), isCorrect: false },
            { id: 'd', html: num('60'), isCorrect: false }
          ],
          explanation: `نقرب ${num('49%')} إلى ${num('50%')} (أي النصف ${frac(1, 2)}). إذن نصف العدد ${num('160')} = ${eq(`${fracInner(160, 2)} = 80`)}.`
        },
        {
          id: '4-2-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر: ${num('19%')} من ${num('50')}`,
          options: [
            { id: 'a', html: num('10'), isCorrect: true },
            { id: 'b', html: num('20'), isCorrect: false },
            { id: 'c', html: num('5'), isCorrect: false },
            { id: 'd', html: num('15'), isCorrect: false }
          ],
          explanation: `نقرب ${num('19%')} إلى ${num('20%')} (أي الخُمس ${frac(1, 5)}). إذن ${eq(`${fracInner(1, 5)} × 50 = 10`)}.`
        },
        {
          id: '4-2-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر النسبة المئوية للعدد ${num('7')} من ${num('15')}:`,
          options: [
            { id: 'a', html: `${num('50%')} <span>تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('25%')} <span>تقريباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('10%')} <span>تقريباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('75%')} <span>تقريباً</span>`, isCorrect: false }
          ],
          explanation: `الكسر ${frac(7, 15)} قريب جداً من ${frac(7, 14)}، وعند التبسيط يساوي ${frac(1, 2)} وهو يكافئ ${num('50%')}.`
        },
        {
          id: '4-2-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر: ${num('62%')} من ${num('80')}`,
          options: [
            { id: 'a', html: num('48'), isCorrect: true },
            { id: 'b', html: num('24'), isCorrect: false },
            { id: 'c', html: num('64'), isCorrect: false },
            { id: 'd', html: num('32'), isCorrect: false }
          ],
          explanation: `نقرب ${num('62%')} إلى ${num('60%')}. وبما أن ${num('10%')} من ${num('80')} = ${num('8')}، فإن ${num('60%')} = ${eq('6 × 8 = 48')}.`
        },
        {
          id: '4-2-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قدّر: ${num('122%')} من ${num('50')}`,
          options: [
            { id: 'a', html: num('60'), isCorrect: true },
            { id: 'b', html: num('50'), isCorrect: false },
            { id: 'c', html: num('75'), isCorrect: false },
            { id: 'd', html: num('40'), isCorrect: false }
          ],
          explanation: `نقرب ${num('122%')} إلى ${num('120%')}. ${num('100%')} من ${num('50')} = ${num('50')}، و${num('20%')} من ${num('50')} = ${num('10')}. إذن المجموع = ${eq('50 + 10 = 60')}.`
        },
        {
          id: '4-2-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `عند تقدير ${num('34%')} من ${num('60')}، فإن الكسر الاعتيادي الأنسب لتقريب ${num('34%')} هو ${frac(1, 3)} ويكون الناتج ${num('20')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `${num('34%')} قريبة جداً من <span class="math-expr" dir="ltr">${mixedInner(33, 1, 3)}%</span> (أي ${frac(1, 3)})، وثلث العدد ${num('60')} يساوي ${num('20')}.`
        },
        {
          id: '4-2-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `تقدير ${num('9%')} من ${num('400')} يساوي تقريباً ${num('4')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `نقرب ${num('9%')} إلى ${num('10%')}؛ و${num('10%')} من ${num('400')} تساوي ${num('40')} (وليس ${num('4')}).`
        },
        {
          id: '4-2-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `النسبة المئوية للعدد ${num('11')} من ${num('40')} تساوي تقريباً ${num('25%')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `${num('11')} قريبة من ${num('10')}، والكسر ${eq(`${fracInner(10, 40)} = ${fracInner(1, 4)}`)} وهو يكافئ ${num('25%')}.`
        },
        {
          id: '4-2-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `سجل لاعب كرة سلة ${num('14')} هدفاً من أصل ${num('29')} رمية. ما النسبة المئوية التقديرية للرميات التي سجلها؟`,
          options: [
            { id: 'a', html: `${num('50%')} <span>تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('25%')} <span>تقريباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('75%')} <span>تقريباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('30%')} <span>تقريباً</span>`, isCorrect: false }
          ],
          explanation: `${frac(14, 29)} قريبة جداً من ${eq(`${fracInner(14, 28)} = ${fracInner(1, 2)} = 50%`)}.`
        },
        {
          id: '4-2-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `في مكتبة مدرسة ${num('210')} كتب، منها ${num('19%')} كتب علمية. كم عدد الكتب العلمية تقريباً؟`,
          options: [
            { id: 'a', html: `${num('40')} <span>كتاباً تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('20')} <span>كتاباً تقريباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('60')} <span>كتاباً تقريباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('80')} <span>كتاباً تقريباً</span>`, isCorrect: false }
          ],
          explanation: `نقرب ${num('19%')} إلى ${num('20%')} و${num('210')} إلى ${num('200')}. إذن ${num('20%')} من ${num('200')} = ${eq(`${fracInner(200, 5)} = 40`)} كتاباً تقريباً.`
        },
        {
          id: '4-2-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `قدّر: ${num('74%')} من ${num('120')}`,
          options: [
            { id: 'a', html: num('90'), isCorrect: true },
            { id: 'b', html: num('60'), isCorrect: false },
            { id: 'c', html: num('80'), isCorrect: false },
            { id: 'd', html: num('100'), isCorrect: false }
          ],
          explanation: `نقرب ${num('74%')} إلى ${num('75%')} (أي ${frac(3, 4)}). ربع الـ ${num('120')} هو ${num('30')}، وثلاثة أرباعها = ${eq('3 × 30 = 90')}.`
        }
      ]
    },
    {
      id: 'lesson-4-3',
      code: 'الدرس 4-3',
      title: 'استراتيجية حل المسألة (التحقق من معقولية الإجابة)',
      description: 'استعمال التقريب والتقدير والحساب الذهني للتحقق من معقولية الإجابات في مسائل النسبة المئوية والحياة اليومية.',
      questions: [
        {
          id: '4-3-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ادّعى متجر أنه باع ${num('28%')} من بضاعته البالغ عددها ${num('200')} قطعة. أي التقديرات التالية تُعد إجابة معقولة لعدد القطع المباعة؟`,
          options: [
            { id: 'a', html: `${num('60')} <span>قطعة تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('120')} <span>قطعة تقريباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('15')} <span>قطعة تقريباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('180')} <span>قطعة تقريباً</span>`, isCorrect: false }
          ],
          explanation: `نقرب ${num('28%')} إلى ${num('30%')}. و${num('30%')} من ${num('200')} = ${eq('3 × 20 = 60')} قطعة تقريباً (والإجابة الدقيقة هي ${num('56')} قطعة، لذا فـ ${num('60')} هي الأكثر معقولية).`
        },
        {
          id: '4-3-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قرأت مريم ${num('48')} صفحة من كتاب مكون من ${num('198')} صفحة. ما النسبة المئوية المعقولة لما قرأته؟`,
          options: [
            { id: 'a', html: `${num('25%')} <span>تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('50%')} <span>تقريباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('10%')} <span>تقريباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('75%')} <span>تقريباً</span>`, isCorrect: false }
          ],
          explanation: `نقرب ${num('48')} إلى ${num('50')}، و${num('198')} إلى ${num('200')}. إذن ${eq(`${fracInner(50, 200)} = ${fracInner(1, 4)} = 25%`)} تقريباً.`
        },
        {
          id: '4-3-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `اشترى فهد قميصاً بـ ${num('79')} ريالاً وحذاءً بـ ${num('119')} ريالاً، وعند المحاسبة قال له البائع إن عليه دفع ${num('150')} ريالاً قبل الخصم. هل إجابة البائع معقولة؟`,
          options: [
            { id: 'a', html: `<span>غير معقولة، المبلغ القريب هو</span> ${num('200')} <span>ريال</span>`, isCorrect: true },
            { id: 'b', html: `معقولة جداً`, isCorrect: false },
            { id: 'c', html: `<span>غير معقولة، المبلغ القريب هو</span> ${num('100')} <span>ريال</span>`, isCorrect: false },
            { id: 'd', html: `<span>غير معقولة، المبلغ القريب هو</span> ${num('300')} <span>ريال</span>`, isCorrect: false }
          ],
          explanation: `بالتقدير: ${eq('80 + 120 = 200')} ريال. لذلك فإن ${num('150')} ريالاً غير معقولة أبداً قبل الخصم.`
        },
        {
          id: '4-3-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في استطلاع شمل ${num('400')} شخص، قال ${num('61%')} منهم إنهم يفضلون القراءة المسائية. أي مما يلي يمثل إجابة معقولة لعددهم؟`,
          options: [
            { id: 'a', html: `${num('240')} <span>شخصاً تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('120')} <span>شخصاً تقريباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('350')} <span>شخصاً تقريباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('60')} <span>شخصاً تقريباً</span>`, isCorrect: false }
          ],
          explanation: `نقرب ${num('61%')} إلى ${num('60%')}. بما أن ${num('10%')} من ${num('400')} = ${num('40')}، فإن ${num('60%')} = ${eq('6 × 40 = 240')} شخصاً تقريباً.`
        },
        {
          id: '4-3-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أنفق سالم ${num('19%')} من راتبه البالغ ${num('6000')} ريال على المواصلات. أي الإجابات التالية غير معقولة كمبلغ متبقٍ من راتبه؟`,
          options: [
            { id: 'a', html: `${num('2000')} <span>ريال</span>`, isCorrect: true },
            { id: 'b', html: `${num('4800')} <span>ريال</span>`, isCorrect: false },
            { id: 'c', html: `${num('4860')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'd', html: `${num('4900')} <span>ريال تقريباً</span>`, isCorrect: false }
          ],
          explanation: `أنفق حوالي ${num('20%')} أي ${num('1200')} ريال، وتبقى حوالي ${num('80%')} أي ${num('4800')} ريال. إذن ${num('2000')} ريال إجابة غير معقولة.`
        },
        {
          id: '4-3-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان ${num('12%')} من طلاب مدرسة عددهم ${num('250')} طالباً يأتون بالحافلة. ما التقدير المعقول لعددهم؟`,
          options: [
            { id: 'a', html: `${num('25')} <span>إلى</span> ${num('30')} <span>طالباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('100')} <span>طالب</span>`, isCorrect: false },
            { id: 'c', html: `${num('150')} <span>طالباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('5')} <span>طلاب</span>`, isCorrect: false }
          ],
          explanation: `${num('10%')} من ${num('250')} = ${num('25')} طالباً، وبما أن النسبة ${num('12%')} فهي أعلى بقليل من ${num('25')} (والقيمة الدقيقة هي ${num('30')} طالباً).`
        },
        {
          id: '4-3-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `عند التحقق من معقولية الإجابة في مسائل النسبة المئوية، نستخدم التقريب والحساب الذهني بدلاً من الحساب الدقيق المطوّل.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `الهدف من استراتيجية التحقق من المعقولية هو التأكد السريع من أن الناتج يقع في النطاق المنطقي باستخدام التقدير.`
        },
        {
          id: '4-3-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا قال طالب إن ${num('15%')} من ${num('400')} تساوي ${num('600')}، فإن إجابته معقولة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `بما أن ${num('15%')} أقل من ${num('100%')}، فلا يمكن أن يكون الناتج أكبر من ${num('400')}. (الناتج الصحيح هو ${num('60')}).`
        },
        {
          id: '4-3-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا حصل متسابق على ${num('39')} نقطة من أصل ${num('80')} نقطة، فمن المعقول القول إنه حقق قرابة نصف النقاط (${num('50%')}).`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `نصف الـ ${num('80')} هو ${num('40')}، و${num('39')} قريبة جداً من ${num('40')}، لذا فإن نسبة ${num('50%')} معقولة تماماً.`
        },
        {
          id: '4-3-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `بلغت فاتورة مطعم ${num('240')} ريالاً، وأراد ${num('4')} أصدقاء تقاسمها بالتساوي. قال أحدهم إن نصيب كل شخص ${num('40')} ريالاً. ما التقييم الصحيح لإجابته؟`,
          options: [
            { id: 'a', html: `<span>غير معقولة، النصيب الصحيح</span> ${num('60')} <span>ريالاً</span>`, isCorrect: true },
            { id: 'b', html: `معقولة تماماً`, isCorrect: false },
            { id: 'c', html: `<span>غير معقولة، النصيب الصحيح</span> ${num('80')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'd', html: `<span>غير معقولة، النصيب الصحيح</span> ${num('100')} <span>ريال</span>`, isCorrect: false }
          ],
          explanation: `بالتحقق العكسي: ${eq('4 × 40 = 160')} ريالاً وهو أقل بكثير من ${num('240')}. الصحيح: ${eq(`${fracInner(240, 4)} = 60`)} ريالاً.`
        },
        {
          id: '4-3-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `وفر خالد ${num('25%')} من ثمن دراجة سعرها ${num('810')} ريالات. كم وفر تقريباً؟`,
          options: [
            { id: 'a', html: `${num('200')} <span>ريال تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('400')} <span>ريال تقريباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('100')} <span>ريال تقريباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('600')} <span>ريال تقريباً</span>`, isCorrect: false }
          ],
          explanation: `نقرب ${num('810')} إلى ${num('800')}. و${num('25%')} (ربع) الـ ${num('800')} يساوي ${eq(`${fracInner(800, 4)} = 200`)} ريال تقريباً.`
        },
        {
          id: '4-3-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `في إحدى المزارع ${num('320')} شجرة، ${num('48%')} منها أشجار نخيل. أي الإجابات التالية تُعد الأكثر معقولية لعدد أشجار النخيل؟`,
          options: [
            { id: 'a', html: `${num('155')} <span>شجرة تقريباً</span>`, isCorrect: true },
            { id: 'b', html: `${num('80')} <span>شجرة تقريباً</span>`, isCorrect: false },
            { id: 'c', html: `${num('240')} <span>شجرة تقريباً</span>`, isCorrect: false },
            { id: 'd', html: `${num('300')} <span>شجرة تقريباً</span>`, isCorrect: false }
          ],
          explanation: `${num('48%')} أقل بقليل من ${num('50%')} (النصف). ونصف ${num('320')} هو ${num('160')}، لذا فإن ${num('155')} شجرة هي الإجابة الأكثر معقولية.`
        }
      ]
    },
    {
      id: 'lesson-4-4',
      code: 'الدرس 4-4',
      title: 'الجبر: المعادلة المئوية',
      description: 'استعمال المعادلة المئوية (الجزء = النسبة المئوية × الكل) لإيجاد الجزء أو النسبة المئوية أو الكل وحل المسائل الحياتية.',
      questions: [
        {
          id: '4-4-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ${num('30%')} من ${num('80')} باستعمال المعادلة المئوية:`,
          options: [
            { id: 'a', html: num('24'), isCorrect: true },
            { id: 'b', html: num('20'), isCorrect: false },
            { id: 'c', html: num('32'), isCorrect: false },
            { id: 'd', html: num('16'), isCorrect: false }
          ],
          explanation: `نكتب المعادلة: ج = ن × ك ← ج = ${eq('0.30 × 80 = 24')}.`
        },
        {
          id: '4-4-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما النسبة المئوية للعدد ${num('15')} من ${num('60')}؟`,
          options: [
            { id: 'a', html: num('25%'), isCorrect: true },
            { id: 'b', html: num('20%'), isCorrect: false },
            { id: 'c', html: num('30%'), isCorrect: false },
            { id: 'd', html: num('15%'), isCorrect: false }
          ],
          explanation: `ج = ن × ك ← ${num('15')} = ن × ${num('60')}. بالقسمة على ${num('60')}: ن = ${eq(`${fracInner(15, 60)} = 0.25`)}، أي ${num('25%')}.`
        },
        {
          id: '4-4-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما العدد الذي ${num('40%')} منه يساوي ${num('28')}؟`,
          options: [
            { id: 'a', html: num('70'), isCorrect: true },
            { id: 'b', html: num('60'), isCorrect: false },
            { id: 'c', html: num('80'), isCorrect: false },
            { id: 'd', html: num('56'), isCorrect: false }
          ],
          explanation: `${num('28')} = ${num('0.40')} × ك. بالقسمة على ${num('0.40')}: ك = ${eq(`${fracInner(28, '0.40')} = 70`)}.`
        },
        {
          id: '4-4-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي المعادلات التالية تمثل إيجاد ${num('25%')} من ${num('120')}؟`,
          options: [
            { id: 'a', html: `<span>ج =</span> ${num('0.25')} <span>×</span> ${num('120')}`, isCorrect: true },
            { id: 'b', html: `${num('120')} <span>=</span> ${num('0.25')} <span>× ج</span>`, isCorrect: false },
            { id: 'c', html: `${num('0.25')} <span>= ج ×</span> ${num('120')}`, isCorrect: false },
            { id: 'd', html: `<span>ج =</span> ${num('25')} <span>×</span> ${num('120')}`, isCorrect: false }
          ],
          explanation: `لإيجاد الجزء (ج)، نحول النسبة المئوية إلى كسر عشري (${eq('25% = 0.25')}) ونضربها في الكل (${num('120')}).`
        },
        {
          id: '4-4-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد ${num('12%')} من ${num('50')}:`,
          options: [
            { id: 'a', html: num('6'), isCorrect: true },
            { id: 'b', html: num('12'), isCorrect: false },
            { id: 'c', html: num('5'), isCorrect: false },
            { id: 'd', html: num('8'), isCorrect: false }
          ],
          explanation: `ج = ${eq('0.12 × 50 = 6')}.`
        },
        {
          id: '4-4-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما العدد الذي ${num('20%')} منه يساوي ${num('18')}؟`,
          options: [
            { id: 'a', html: num('90'), isCorrect: true },
            { id: 'b', html: num('72'), isCorrect: false },
            { id: 'c', html: num('80'), isCorrect: false },
            { id: 'd', html: num('100'), isCorrect: false }
          ],
          explanation: `${num('18')} = ${num('0.20')} × ك. بالقسمة على ${num('0.20')}: ك = ${eq(`${fracInner(18, '0.20')} = 90`)}.`
        },
        {
          id: '4-4-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `صيغة المعادلة المئوية هي: الجزء = النسبة المئوية × الكل (ج = ن × ك).`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذه هي الصيغة الأساسية للمعادلة المئوية مع ضرورة كتابة النسبة المئوية على صورة كسر عشري.`
        },
        {
          id: '4-4-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `باستعمال المعادلة المئوية، نجد أن ${num('75%')} من ${num('40')} تساوي ${num('25')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `ج = ${eq('0.75 × 40 = 30')} (وليس ${num('25')}).`
        },
        {
          id: '4-4-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `العدد الذي ${num('50%')} منه يساوي ${num('35')} هو ${num('70')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `${num('35')} = ${num('0.50')} × ك. بالقسمة على ${num('0.50')}: ك = ${eq(`${fracInner(35, '0.50')} = 70`)}.`
        },
        {
          id: '4-4-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `اشترى فهد تلفازاً سعره ${num('2000')} ريال، ودفع ضريبة قيمة مضافة بنسبة ${num('15%')}. كم ريالاً مقدار الضريبة؟`,
          options: [
            { id: 'a', html: `${num('300')} <span>ريال</span>`, isCorrect: true },
            { id: 'b', html: `${num('150')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('200')} <span>ريال</span>`, isCorrect: false },
            { id: 'd', html: `${num('450')} <span>ريالاً</span>`, isCorrect: false }
          ],
          explanation: `ج = ${eq('0.15 × 2000 = 300')} ريال.`
        },
        {
          id: '4-4-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `أجاب طالب عن ${num('18')} سؤالاً صحيحاً من أصل ${num('20')} سؤالاً في اختبار الرياضيات. ما النسبة المئوية لدرجته؟`,
          options: [
            { id: 'a', html: num('90%'), isCorrect: true },
            { id: 'b', html: num('85%'), isCorrect: false },
            { id: 'c', html: num('80%'), isCorrect: false },
            { id: 'd', html: num('95%'), isCorrect: false }
          ],
          explanation: `${num('18')} = ن × ${num('20')}. بالقسمة على ${num('20')}: ن = ${eq(`${fracInner(18, 20)} = 0.90`)}، أي ${num('90%')}.`
        },
        {
          id: '4-4-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `ما العدد الذي ${num('150%')} منه يساوي ${num('45')}؟`,
          options: [
            { id: 'a', html: num('30'), isCorrect: true },
            { id: 'b', html: num('67.5'), isCorrect: false },
            { id: 'c', html: num('25'), isCorrect: false },
            { id: 'd', html: num('40'), isCorrect: false }
          ],
          explanation: `${num('45')} = ${num('1.50')} × ك. بالقسمة على ${num('1.50')}: ك = ${eq(`${fracInner(45, '1.50')} = 30`)}.`
        }
      ]
    },
    {
      id: 'lesson-4-5',
      code: 'الدرس 4-5',
      title: 'التغير المئوي',
      description: 'حساب التغير المئوي (الزيادة المئوية والنقصان المئوي) وإيجاد ثمن البيع بعد الخصم أو الربح في المسائل الحياتية.',
      questions: [
        {
          id: '4-5-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا تغيرت كمية من ${num('20')} إلى ${num('25')}، فما التغير المئوي وما نوعه؟`,
          options: [
            { id: 'a', html: `<span>زيادة مئوية</span> ${num('25%')}`, isCorrect: true },
            { id: 'b', html: `<span>نقصان مئوي</span> ${num('25%')}`, isCorrect: false },
            { id: 'c', html: `<span>زيادة مئوية</span> ${num('20%')}`, isCorrect: false },
            { id: 'd', html: `<span>زيادة مئوية</span> ${num('5%')}`, isCorrect: false }
          ],
          explanation: `مقدار التغير = ${eq('25 - 20 = 5')}. التغير المئوي = (مقدار التغير ÷ الكمية الأصلية) × ${num('100%')} = ${eq(`${fracInner(5, 20)} × 100% = 25%`)} زيادة.`
        },
        {
          id: '4-5-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا انخفض سعر قميص من ${num('80')} ريالاً إلى ${num('60')} ريالاً، فما التغير المئوي؟`,
          options: [
            { id: 'a', html: `<span>نقصان مئوي</span> ${num('25%')}`, isCorrect: true },
            { id: 'b', html: `<span>نقصان مئوي</span> ${num('20%')}`, isCorrect: false },
            { id: 'c', html: `<span>زيادة مئوية</span> ${num('25%')}`, isCorrect: false },
            { id: 'd', html: `<span>نقصان مئوي</span> ${num('33%')}`, isCorrect: false }
          ],
          explanation: `مقدار التغير = ${eq('80 - 60 = 20')}. التغير المئوي = ${eq(`${fracInner(20, 80)} × 100% = 0.25 × 100% = 25%`)} نقصان.`
        },
        {
          id: '4-5-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما ثمن بيع جهاز سعره الأصلي ${num('200')} ريال بعد خصم نسبته ${num('15%')}؟`,
          options: [
            { id: 'a', html: `${num('170')} <span>ريالاً</span>`, isCorrect: true },
            { id: 'b', html: `${num('185')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('30')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'd', html: `${num('230')} <span>ريالاً</span>`, isCorrect: false }
          ],
          explanation: `مقدار الخصم = ${eq('0.15 × 200 = 30')} ريالاً. ثمن البيع = ${eq('200 - 30 = 170')} ريالاً.`
        },
        {
          id: '4-5-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `اشترى تاجر سلعة بمبلغ ${num('500')} ريال، وأراد بيعها بربح نسبته ${num('20%')}. فما ثمن البيع؟`,
          options: [
            { id: 'a', html: `${num('600')} <span>ريال</span>`, isCorrect: true },
            { id: 'b', html: `${num('520')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('400')} <span>ريال</span>`, isCorrect: false },
            { id: 'd', html: `${num('550')} <span>ريالاً</span>`, isCorrect: false }
          ],
          explanation: `مقدار الربح = ${eq('0.20 × 500 = 100')} ريال. ثمن البيع = ${eq('500 + 100 = 600')} ريال.`
        },
        {
          id: '4-5-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `زاد عدد طلاب نادٍ رياضي من ${num('40')} طالباً إلى ${num('50')} طالباً. ما النسبة المئوية للزيادة؟`,
          options: [
            { id: 'a', html: num('25%'), isCorrect: true },
            { id: 'b', html: num('20%'), isCorrect: false },
            { id: 'c', html: num('10%'), isCorrect: false },
            { id: 'd', html: num('50%'), isCorrect: false }
          ],
          explanation: `مقدار الزيادة = ${eq('50 - 40 = 10')} طلاب. النسبة المئوية = ${eq(`${fracInner(10, 40)} × 100% = 25%`)}.`
        },
        {
          id: '4-5-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قانون إيجاد التغير المئوي؟`,
          options: [
            { id: 'a', html: `<span>(مقدار التغير ÷ الكمية الأصلية) ×</span> ${num('100%')}`, isCorrect: true },
            { id: 'b', html: `<span>(مقدار التغير ÷ الكمية الجديدة) ×</span> ${num('100%')}`, isCorrect: false },
            { id: 'c', html: `<span>(الكمية الأصلية ÷ مقدار التغير) ×</span> ${num('100%')}`, isCorrect: false },
            { id: 'd', html: `<span>(الكمية الجديدة - الأصلية) ×</span> ${num('100%')}`, isCorrect: false }
          ],
          explanation: `لحساب التغير المئوي، نقسم مقدار التغير دائماً على الكمية الأصلية ثم نضرب الناتج في ${num('100%')}.`
        },
        {
          id: '4-5-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كانت الكمية الجديدة أكبر من الكمية الأصلية، فإن التغير المئوي يسمى زيادة مئوية.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `الزيادة المئوية تحدث عندما ترتفع القيمة من الأصلية إلى قيمة أكبر منها.`
        },
        {
          id: '4-5-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `عند تغير كمية من ${num('50')} إلى ${num('40')}، يكون النقصان المئوي مساوياً لـ ${num('25%')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `مقدار النقصان = ${eq('50 - 40 = 10')}. نقسم على الكمية الأصلية (${num('50')}): ${eq(`${fracInner(10, 50)} × 100% = 20%`)} (وليس ${num('25%')}).`
        },
        {
          id: '4-5-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `ثمن بيع كتاب سعره ${num('40')} ريالاً بعد زيادة قدرها ${num('25%')} هو ${num('50')} ريالاً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `مقدار الزيادة = ${eq('0.25 × 40 = 10')} ريالات. ثمن البيع = ${eq('40 + 10 = 50')} ريالاً.`
        },
        {
          id: '4-5-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `في موسم التخفيضات، انخفض سعر ساعة يد من ${num('400')} ريال إلى ${num('280')} ريالاً. ما النسبة المئوية للخصم؟`,
          options: [
            { id: 'a', html: num('30%'), isCorrect: true },
            { id: 'b', html: num('20%'), isCorrect: false },
            { id: 'c', html: num('25%'), isCorrect: false },
            { id: 'd', html: num('40%'), isCorrect: false }
          ],
          explanation: `مقدار الخصم = ${eq('400 - 280 = 120')} ريالاً. النسبة = ${eq(`${fracInner(120, 400)} × 100% = 30%`)}.`
        },
        {
          id: '4-5-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `ارتفع سعر تذكرة سفر من ${num('600')} ريال إلى ${num('690')} ريالاً. ما النسبة المئوية للزيادة؟`,
          options: [
            { id: 'a', html: num('15%'), isCorrect: true },
            { id: 'b', html: num('10%'), isCorrect: false },
            { id: 'c', html: num('20%'), isCorrect: false },
            { id: 'd', html: num('12%'), isCorrect: false }
          ],
          explanation: `مقدار الزيادة = ${eq('690 - 600 = 90')} ريالاً. النسبة = ${eq(`${fracInner(90, 600)} × 100% = 15%`)}.`
        },
        {
          id: '4-5-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `متجر يبيع حقيبة بسعر ${num('150')} ريالاً بخصم نسبته ${num('10%')}. كم سيدفع المشتري؟`,
          options: [
            { id: 'a', html: `${num('135')} <span>ريالاً</span>`, isCorrect: true },
            { id: 'b', html: `${num('140')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'c', html: `${num('125')} <span>ريالاً</span>`, isCorrect: false },
            { id: 'd', html: `${num('165')} <span>ريالاً</span>`, isCorrect: false }
          ],
          explanation: `مقدار الخصم = ${eq('0.10 × 150 = 15')} ريالاً. المبلغ المدفوع = ${eq('150 - 15 = 135')} ريالاً.`
        }
      ]
    }
  ];

  /* ==================== CHAPTER 5 CURRICULUM DATA ==================== */
  const CHAPTER_5_LESSONS = [
    {
      id: 'lesson-5-1',
      code: 'الدرس 5-1',
      title: 'علاقات الزوايا والمستقيمات',
      description: 'التعرف على الزوايا المتتامة والمتكاملة والمتقابلة بالرأس، وعلاقات الزوايا الناتجة عن قطع مستقيم لمستقيمين متوازيين.',
      questions: [
        {
          id: '5-1-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كانت الزاويتان (أ) و (ب) متتامتين، وكان قياس الزاوية (أ) = ${num('35°')}، فما قياس الزاوية (ب)؟`,
          options: [
            { id: 'a', html: num('55°'), isCorrect: true },
            { id: 'b', html: num('145°'), isCorrect: false },
            { id: 'c', html: num('65°'), isCorrect: false },
            { id: 'd', html: num('45°'), isCorrect: false }
          ],
          explanation: `مجموع قياسي الزاويتين المتتامتين يساوي ${num('90°')}. إذن قياس الزاوية (ب) = ${eq('90° - 35° = 55°')}.`
        },
        {
          id: '5-1-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كانت الزاويتان (س) و (ص) متكاملتين، وكان قياس الزاوية (س) = ${num('110°')}، فما قياس الزاوية (ص)؟`,
          options: [
            { id: 'a', html: num('70°'), isCorrect: true },
            { id: 'b', html: num('80°'), isCorrect: false },
            { id: 'c', html: num('20°'), isCorrect: false },
            { id: 'd', html: num('90°'), isCorrect: false }
          ],
          explanation: `مجموع قياسي الزاويتين المتكاملتين يساوي ${num('180°')}. إذن قياس الزاوية (ص) = ${eq('180° - 110° = 70°')}.`
        },
        {
          id: '5-1-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما العلاقة بين الزاويتين المتقابلتين بالرأس الناتجتين عن تقاطع مستقيمين؟`,
          options: [
            { id: 'a', html: `متطابقتان (لهما القياس نفسه)`, isCorrect: true },
            { id: 'b', html: `<span>مجموعهما</span> ${num('90°')}`, isCorrect: false },
            { id: 'c', html: `<span>مجموعهما</span> ${num('180°')}`, isCorrect: false },
            { id: 'd', html: `مختلفتان دائماً`, isCorrect: false }
          ],
          explanation: `عند تقاطع مستقيمين، تكون كل زاويتين متقابلتين بالرأس متطابقتين دائماً.`
        },
        {
          id: '5-1-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `قطع مستقيم مستعرض مستقيمين متوازيين؛ إذا كان قياس إحدى الزوايا المتبادلة داخلياً ${num('65°')}، فما قياس الزاوية المتبادلة معها داخلياً؟`,
          options: [
            { id: 'a', html: num('65°'), isCorrect: true },
            { id: 'b', html: num('115°'), isCorrect: false },
            { id: 'c', html: num('25°'), isCorrect: false },
            { id: 'd', html: num('90°'), isCorrect: false }
          ],
          explanation: `إذا قطع قاطع مستقيمين متوازيين، فإن كل زاويتين متبادلتين داخلياً تكونان متطابقتين.`
        },
        {
          id: '5-1-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `زاويتان متناظرتان ناتجتان عن قطع مستقيم لمستقيمين متوازيين؛ إذا كان قياس الأولى ${num('125°')}، فما قياس الثانية؟`,
          options: [
            { id: 'a', html: num('125°'), isCorrect: true },
            { id: 'b', html: num('55°'), isCorrect: false },
            { id: 'c', html: num('65°'), isCorrect: false },
            { id: 'd', html: num('180°'), isCorrect: false }
          ],
          explanation: `الزوايا المتناظرة الناتجة عن قطع مستقيم لمستقيمين متوازيين تكون متطابقة في القياس.`
        },
        {
          id: '5-1-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قياس الزاوية (س) إذا كانت الزاويتان (س) و (${num('3')}س) متكاملتين؟`,
          options: [
            { id: 'a', html: num('45°'), isCorrect: true },
            { id: 'b', html: num('30°'), isCorrect: false },
            { id: 'c', html: num('60°'), isCorrect: false },
            { id: 'd', html: num('90°'), isCorrect: false }
          ],
          explanation: `مجموعهما ${num('180°')} ← س + ${num('3')}س = ${num('180°')} ← ${num('4')}س = ${num('180°')}. بالقسمة على ${num('4')}: س = ${num('45°')}.`
        },
        {
          id: '5-1-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `المستقيمان المتعامدان يتقاطعان ويكونان أربع زوايا قائمة قياس كل منها ${num('90°')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `هذا هو التعريف الأساسي للمستقيمين المتعامدين.`
        },
        {
          id: '5-1-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الزاويتان اللتان قياساهما ${num('40°')} و ${num('50°')} هما زاويتان متكاملتان.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `مجموعهما ${eq('40° + 50° = 90°')}، لذا فهما متتامتان وليستا متكاملتين.`
        },
        {
          id: '5-1-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا قطع قاطع مستقيمين متوازيين، فإن كل زاويتين متبادلتين خارجياً تكونان متطابقتين.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `التوازي يضمن تطابق الزوايا المتبادلة خارجياً، والمتبادلة داخلياً، والمتناظرة.`
        },
        {
          id: '5-1-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `تقع شارعان متوازيان يقطعهما طريق مائل؛ فإذا كانت الزاوية الحادة عند التقاطع الأول تساوي ${num('48°')}، فما قياس الزاوية المنفرجة المجاورة لها على نفس الخط المستقيم؟`,
          options: [
            { id: 'a', html: num('132°'), isCorrect: true },
            { id: 'b', html: num('42°'), isCorrect: false },
            { id: 'c', html: num('48°'), isCorrect: false },
            { id: 'd', html: num('142°'), isCorrect: false }
          ],
          explanation: `الزاويتان متجاورتان على مستقيم واحد (متكاملتان)، إذن القياس = ${eq('180° - 48° = 132°')}.`
        },
        {
          id: '5-1-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `في تصميم سقف منزل، تقاطع دعامتان خشبيتان على شكل حرف (${num('X')}). إذا كانت إحدى الزوايا الناتجة قياسها ${num('105°')}، فما قياس الزاوية المقابلة لها بالرأس؟`,
          options: [
            { id: 'a', html: num('105°'), isCorrect: true },
            { id: 'b', html: num('75°'), isCorrect: false },
            { id: 'c', html: num('90°'), isCorrect: false },
            { id: 'd', html: num('15°'), isCorrect: false }
          ],
          explanation: `الزاويتان متقابلتان بالرأس، لذا فهما متطابقتان وقياسهما ${num('105°')}.`
        },
        {
          id: '5-1-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `زاويتان متتامتان قياسهما (س) و (س + ${num('20°')}). ما قيمة (س)؟`,
          options: [
            { id: 'a', html: num('35°'), isCorrect: true },
            { id: 'b', html: num('45°'), isCorrect: false },
            { id: 'c', html: num('70°'), isCorrect: false },
            { id: 'd', html: num('80°'), isCorrect: false }
          ],
          explanation: `س + (س + ${num('20°')}) = ${num('90°')} ← ${num('2')}س + ${num('20°')} = ${num('90°')} ← ${num('2')}س = ${num('70°')}. بالقسمة على ${num('2')}: س = ${num('35°')}.`
        }
      ]
    },
    {
      id: 'lesson-5-2',
      code: 'الدرس 5-2',
      title: 'استراتيجية حل المسألة (التبرير المنطقي)',
      description: 'استعمال التبرير المنطقي والاستنتاج المتسلسل لحل المسائل الهندسية والعددية ومسائل الترتيب والتصنيف.',
      questions: [
        {
          id: '5-2-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان قياس زاويتين في مثلث ${num('45°')} و ${num('45°')}، فما التصنيف الصحيح لهذا المثلث باستعمال التبرير المنطقي؟`,
          options: [
            { id: 'a', html: `قائم الزاوية ومتطابق الضلعين`, isCorrect: true },
            { id: 'b', html: `منفرج الزاوية ومختلف الأضلاع`, isCorrect: false },
            { id: 'c', html: `حاد الزوايا ومتطابق الأضلاع`, isCorrect: false },
            { id: 'd', html: `قائم الزاوية ومختلف الأضلاع`, isCorrect: false }
          ],
          explanation: `مجموع زوايا المثلث ${num('180°')}. الزاوية الثالثة = ${eq('180° - (45° + 45°) = 90°')} (إذن هو قائم الزاوية)، وبما أن فيه زاويتين متطابقتين (${num('45°')} و ${num('45°')}) فهو متطابق الضلعين أيضاً.`
        },
        {
          id: '5-2-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما الشكل الرباعي الذي تكون جميع أضلاعه متطابقة وجميع زواياه قوائم؟`,
          options: [
            { id: 'a', html: `المربع`, isCorrect: true },
            { id: 'b', html: `المستطيل`, isCorrect: false },
            { id: 'c', html: `المعين`, isCorrect: false },
            { id: 'd', html: `شبه المنحرف`, isCorrect: false }
          ],
          explanation: `المربع يجمع بين خصائص المستطيل (جميع زواياه قوائم) وخصائص المعين (جميع أضلاعه متطابقة).`
        },
        {
          id: '5-2-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان (أ) أطول من (ب)، و(جـ) أقصر من (ب)، فما الترتيب الصحيح من الأطول إلى الأقصر؟`,
          options: [
            { id: 'a', html: `أ ، ب ، جـ`, isCorrect: true },
            { id: 'b', html: `جـ ، ب ، أ`, isCorrect: false },
            { id: 'c', html: `ب ، أ ، جـ`, isCorrect: false },
            { id: 'd', html: `أ ، جـ ، ب`, isCorrect: false }
          ],
          explanation: `بالتبرير المنطقي: أ > ب، و ب > جـ، إذن بالترتيب المتسلسل: أ > ب > جـ.`
        },
        {
          id: '5-2-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `في أحد الصفوف، أحمد يجلس أمام خالد، وسالم يجلس خلف خالد. من الطالب الذي يجلس في المنتصف؟`,
          options: [
            { id: 'a', html: `خالد`, isCorrect: true },
            { id: 'b', html: `أحمد`, isCorrect: false },
            { id: 'c', html: `سالم`, isCorrect: false },
            { id: 'd', html: `لا يمكن التحديد`, isCorrect: false }
          ],
          explanation: `الترتيب من الأمام إلى الخلف هو: أحمد ← خالد ← سالم. إذن خالد هو من يجلس في المنتصف.`
        },
        {
          id: '5-2-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كانت كل المربعات مستطيلات، وكل المستطيلات متوازيات أضلاع، فأي عبارة مما يلي صحيحة منطقياً بالضرورة؟`,
          options: [
            { id: 'a', html: `كل المربعات متوازيات أضلاع`, isCorrect: true },
            { id: 'b', html: `كل متوازيات الأضلاع مربعات`, isCorrect: false },
            { id: 'c', html: `كل المستطيلات مربعات`, isCorrect: false },
            { id: 'd', html: `لا توجد علاقة بينها`, isCorrect: false }
          ],
          explanation: `حسب خاصية التعدي في التبرير المنطقي: بما أن المربع مستطيل والمستطيل متوازي أضلاع، إذن كل مربع هو متوازي أضلاع.`
        },
        {
          id: '5-2-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `شكلان ثلاثيا الأبعاد؛ الأول له قاعدة دائرية واحدة ورأس واحد، والثاني له قاعدتان دائريتان متطابقتان. ما هما على الترتيب؟`,
          options: [
            { id: 'a', html: `مخروط وأسطوانة`, isCorrect: true },
            { id: 'b', html: `أسطوانة ومخروط`, isCorrect: false },
            { id: 'c', html: `كرة ومخروط`, isCorrect: false },
            { id: 'd', html: `هرم وأسطوانة`, isCorrect: false }
          ],
          explanation: `المخروط يتميز بقاعدة دائرية واحدة ورأس واحد، أما الأسطوانة فلها قاعدتان دائريتان متطابقتان ومتوازيتان.`
        },
        {
          id: '5-2-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كان قياس إحدى زوايا المثلث ${num('100°')}، فمن المنطقي أن يحتوي المثلث نفسه على زاوية قائمة (${num('90°')}).`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `مجموع زوايا المثلث ${num('180°')}. لو اجتمعت زاوية ${num('100°')} وزاوية ${num('90°')} لكان مجموعهما ${num('190°')} وهذا أكبر من ${num('180°')}، وهو مستحيل هندسياً.`
        },
        {
          id: '5-2-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا كان عدد أكبر من الصفر وأقل من ${num('10')} ويقبل القسمة على ${num('3')} وعلى ${num('2')} معاً، فإن هذا العدد هو ${num('6')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `الأعداد التي تقبل القسمة على ${num('2')} و ${num('3')} معاً هي مضاعفات العدد ${num('6')}، والوحيد بين ${num('0')} و ${num('10')} هو ${num('6')}.`
        },
        {
          id: '5-2-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `كل معين هو مربع.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `المعين تتطابق أضلاعه لكن زواياه ليست بالضرورة قوائم. العكس هو الصحيح: كل مربع هو معين.`
        },
        {
          id: '5-2-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `اشترى ثلاثة إخوة (علي، وفهد، وسعد) ثلاث حقائب بألوان (أحمر، أزرق، أخضر). إذا لم يشترِ علي الحقيبة الحمراء، واشترى فهد الحقيبة الخضراء، فمن اشترى الحقيبة الحمراء؟`,
          options: [
            { id: 'a', html: `سعد`, isCorrect: true },
            { id: 'b', html: `علي`, isCorrect: false },
            { id: 'c', html: `فهد`, isCorrect: false },
            { id: 'd', html: `لا يمكن التحديد`, isCorrect: false }
          ],
          explanation: `فهد أخذ الخضراء، وعلي لم يأخذ الحمراء (إذن أخذ الزرقاء)، ولم يبقَ للحقيبة الحمراء سوى سعد.`
        },
        {
          id: '5-2-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `في مسابقة ثقافية، فاز فريق (أ) على فريق (ب)، وفاز فريق (جـ) على فريق (أ). أي الفرق حقق المركز الأول؟`,
          options: [
            { id: 'a', html: `فريق (جـ)`, isCorrect: true },
            { id: 'b', html: `فريق (أ)`, isCorrect: false },
            { id: 'c', html: `فريق (ب)`, isCorrect: false },
            { id: 'd', html: `تعادلت الفرق`, isCorrect: false }
          ],
          explanation: `الترتيب المنطقي: جـ تغلب على أ، و أ تغلب على ب. إذن الترتيب: الأول (جـ)، الثاني (أ)، الثالث (ب).`
        },
        {
          id: '5-2-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `عدد مكون من رقمين، مجموع رقميه ${num('9')}، ورقم عشراته ضعف رقم آحاده. ما هذا العدد؟`,
          options: [
            { id: 'a', html: num('63'), isCorrect: true },
            { id: 'b', html: num('36'), isCorrect: false },
            { id: 'c', html: num('72'), isCorrect: false },
            { id: 'd', html: num('54'), isCorrect: false }
          ],
          explanation: `${eq('3 + 6 = 9')}، ورقم العشرات (${num('6')}) هو ضعف رقم الآحاد (${num('3')}). إذن العدد هو ${num('63')}.`
        }
      ]
    },
    {
      id: 'lesson-5-3',
      code: 'الدرس 5-3',
      title: 'المضلعات والزوايا',
      description: 'إيجاد مجموع قياسات الزوايا الداخلية للمضلعات، وقياس الزاوية الداخلية الواحدة للمضلع المنتظم، وتحديد عدد الأضلاع.',
      questions: [
        {
          id: '5-3-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما مجموع قياسات الزوايا الداخلية للمضلع الخماسي؟`,
          options: [
            { id: 'a', html: num('540°'), isCorrect: true },
            { id: 'b', html: num('360°'), isCorrect: false },
            { id: 'c', html: num('720°'), isCorrect: false },
            { id: 'd', html: num('450°'), isCorrect: false }
          ],
          explanation: `نستعمل القانون: جـ = (ن − ${num('2')}) × ${num('180°')}. بالتعويض عن ن = ${num('5')}: جـ = ${eq('(5 - 2) × 180° = 3 × 180° = 540°')}.`
        },
        {
          id: '5-3-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما مجموع قياسات الزوايا الداخلية للمضلع السداسي؟`,
          options: [
            { id: 'a', html: num('720°'), isCorrect: true },
            { id: 'b', html: num('540°'), isCorrect: false },
            { id: 'c', html: num('900°'), isCorrect: false },
            { id: 'd', html: num('1080°'), isCorrect: false }
          ],
          explanation: `جـ = ${eq('(6 - 2) × 180° = 4 × 180° = 720°')}.`
        },
        {
          id: '5-3-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قياس الزاوية الداخلية الواحدة في المضلع الثماني المنتظم؟`,
          options: [
            { id: 'a', html: num('135°'), isCorrect: true },
            { id: 'b', html: num('120°'), isCorrect: false },
            { id: 'c', html: num('140°'), isCorrect: false },
            { id: 'd', html: num('108°'), isCorrect: false }
          ],
          explanation: `مجموع زوايا الثماني = ${eq('(8 - 2) × 180° = 1080°')}. وبما أنه منتظم، نقسم على ${num('8')}: ${eq(`${fracInner('1080°', 8)} = 135°`)}.`
        },
        {
          id: '5-3-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما قياس الزاوية الداخلية الواحدة في المضلع السداسي المنتظم؟`,
          options: [
            { id: 'a', html: num('120°'), isCorrect: true },
            { id: 'b', html: num('108°'), isCorrect: false },
            { id: 'c', html: num('135°'), isCorrect: false },
            { id: 'd', html: num('90°'), isCorrect: false }
          ],
          explanation: `مجموع زوايا السداسي = ${num('720°')}. بالقسمة على ${num('6')} زوايا متطابقة: ${eq(`${fracInner('720°', 6)} = 120°`)}.`
        },
        {
          id: '5-3-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان مجموع قياسات الزوايا الداخلية لمضلع يساوي ${num('1080°')}، فما عدد أضلاعه؟`,
          options: [
            { id: 'a', html: `${num('8')} <span>أضلاع</span>`, isCorrect: true },
            { id: 'b', html: `${num('6')} <span>أضلاع</span>`, isCorrect: false },
            { id: 'c', html: `${num('7')} <span>أضلاع</span>`, isCorrect: false },
            { id: 'd', html: `${num('9')} <span>أضلاع</span>`, isCorrect: false }
          ],
          explanation: `(ن − ${num('2')}) × ${num('180°')} = ${num('1080°')}. بالقسمة على ${num('180°')}: ن − ${num('2')} = ${num('6')}، إذن ن = ${eq('6 + 2 = 8')} أضلاع (ثماني).`
        },
        {
          id: '5-3-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي المضلعات التالية هو مضلع منتظم؟`,
          options: [
            { id: 'a', html: `المربع`, isCorrect: true },
            { id: 'b', html: `المستطيل`, isCorrect: false },
            { id: 'c', html: `المعين`, isCorrect: false },
            { id: 'd', html: `متوازي الأضلاع`, isCorrect: false }
          ],
          explanation: `المضلع المنتظم هو الذي تتطابق جميع أضلاعه وجميع زواياه معاً، وهذا الشرط يتحقق في المربع.`
        },
        {
          id: '5-3-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `مجموع قياسات الزوايا الداخلية لأي شكل رباعي يساوي ${num('360°')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `جـ = ${eq('(4 - 2) × 180° = 2 × 180° = 360°')}.`
        },
        {
          id: '5-3-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `قياس الزاوية الداخلية الواحدة في المضلع الخماسي المنتظم يساوي ${num('120°')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `مجموع زوايا الخماسي ${num('540°')}. بالقسمة على ${num('5')}: ${eq(`${fracInner('540°', 5)} = 108°`)} (وليس ${num('120°')}).`
        },
        {
          id: '5-3-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `يُعد المستطيل مضلعاً منتظماً لأن جميع زواياه قائمة ومتطابقة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `تطابق الزوايا وحده لا يكفي؛ يجب أن تتطابق جميع الأضلاع أيضاً، وفي المستطيل ليس كل الأضلاع متساوية في الطول.`
        },
        {
          id: '5-3-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `صمّم مهندس نافذة على شكل مضلع عشاري منتظم. ما قياس الزاوية الداخلية الواحدة للنافذة؟`,
          options: [
            { id: 'a', html: num('144°'), isCorrect: true },
            { id: 'b', html: num('135°'), isCorrect: false },
            { id: 'c', html: num('140°'), isCorrect: false },
            { id: 'd', html: num('150°'), isCorrect: false }
          ],
          explanation: `مجموع زوايا العشاري = ${eq('(10 - 2) × 180° = 8 × 180° = 1440°')}. بالقسمة على ${num('10')}: ${eq(`${fracInner('1440°', 10)} = 144°`)}.`
        },
        {
          id: '5-3-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `بلاطة أرضيات على شكل مضلع منتظم قياس كل زاوية داخلية فيها ${num('120°')}. ما نوع هذه البلاطة (عدد أضلاعها)؟`,
          options: [
            { id: 'a', html: `سداسية منتظمة`, isCorrect: true },
            { id: 'b', html: `خماسية منتظمة`, isCorrect: false },
            { id: 'c', html: `ثمانية منتظمة`, isCorrect: false },
            { id: 'd', html: `مربعة`, isCorrect: false }
          ],
          explanation: `المضلع المنتظم الذي قياس زاويته الداخلية ${num('120°')} هو السداسي المنتظم (${eq(`${fracInner('720°', 6)} = 120°`)}).`
        },
        {
          id: '5-3-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `ما مجموع قياسات الزوايا الداخلية للمضلع السباعي؟`,
          options: [
            { id: 'a', html: num('900°'), isCorrect: true },
            { id: 'b', html: num('720°'), isCorrect: false },
            { id: 'c', html: num('1080°'), isCorrect: false },
            { id: 'd', html: num('540°'), isCorrect: false }
          ],
          explanation: `جـ = ${eq('(7 - 2) × 180° = 5 × 180° = 900°')}.`
        }
      ]
    },
    {
      id: 'lesson-5-4',
      code: 'الدرس 5-4',
      title: 'تطابق المضلعات',
      description: 'تحديد المضلعات المتطابقة والأضلاع والزوايا المتناظرة، وإيجاد القياسات والمحيطات المجهولة باستعمال عبارات التطابق.',
      questions: [
        {
          id: '5-4-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `متى يكون المضلعان متطابقين؟`,
          options: [
            { id: 'a', html: `إذا كانت زواياهما المتناظرة متطابقة وأضلاعهما المتناظرة متطابقة`, isCorrect: true },
            { id: 'b', html: `إذا كانت زواياهما المتناظرة متطابقة فقط`, isCorrect: false },
            { id: 'c', html: `إذا كان لهما نفس المحيط فقط`, isCorrect: false },
            { id: 'd', html: `إذا كانت أضلاعهما المتناظرة متناسبة فقط`, isCorrect: false }
          ],
          explanation: `التطابق يعني تساوي الشكل والقياس تماماً، وذلك بتطابق الأضلاع المتناظرة والزوايا المتناظرة معاً.`
        },
        {
          id: '5-4-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان المثلث (أ ب جـ) ≅ المثلث (س ص ع)، فأي الزوايا التالية تطابق الزاوية (ب)؟`,
          options: [
            { id: 'a', html: `الزاوية (ص)`, isCorrect: true },
            { id: 'b', html: `الزاوية (س)`, isCorrect: false },
            { id: 'c', html: `الزاوية (ع)`, isCorrect: false },
            { id: 'd', html: `الزاوية (أ)`, isCorrect: false }
          ],
          explanation: `في عبارة التطابق (أ ب جـ ≅ س ص ع)، نأخذ الحروف حسب الترتيب: الحرف الأوسط (ب) يناظر ويطابق الحرف الأوسط (ص).`
        },
        {
          id: '5-4-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان المثلث (أ ب جـ) ≅ المثلث (د هـ و)، وكان طول الضلع أ ب = ${num('7')} سم، فما طول الضلع (د هـ)؟`,
          options: [
            { id: 'a', html: `${num('7')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('14')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('3.5')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `لا يمكن التحديد`, isCorrect: false }
          ],
          explanation: `الضلع (أ ب) يناظر الضلع (د هـ) في عبارة التطابق، إذن لهما نفس الطول وهو ${num('7')} سم.`
        },
        {
          id: '5-4-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان المثلث (س ص ع) ≅ المثلث (ل م ن)، وكان قياس الزاوية (س) = ${num('40°')}، وقياس الزاوية (م) = ${num('60°')}، فما قياس الزاوية (ن)؟`,
          options: [
            { id: 'a', html: num('80°'), isCorrect: true },
            { id: 'b', html: num('40°'), isCorrect: false },
            { id: 'c', html: num('60°'), isCorrect: false },
            { id: 'd', html: num('100°'), isCorrect: false }
          ],
          explanation: `قياس الزاوية (ل) = قياس (س) = ${num('40°')}، وقياس (م) = ${num('60°')}. وبما أن مجموع زوايا المثلث ${num('180°')}، فإن قياس (ن) = ${eq('180° - (40° + 60°) = 80°')}.`
        },
        {
          id: '5-4-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان المضلع (أ ب جـ د) ≅ المضلع (س ص ع ل)، فأي الأضلاع التالية يطابق الضلع (جـ د)؟`,
          options: [
            { id: 'a', html: `ع ل`, isCorrect: true },
            { id: 'b', html: `س ص`, isCorrect: false },
            { id: 'c', html: `ص ع`, isCorrect: false },
            { id: 'd', html: `س ل`, isCorrect: false }
          ],
          explanation: `حسب ترتيب الرؤوس في عبارة التطابق، الحرفان الأخيران (جـ د) يناظران الحرفين الأخيرين (ع ل).`
        },
        {
          id: '5-4-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان المثلث (ك ل م) ≅ المثلث (ر و ط)، وكان محيط المثلث الأول ${num('24')} سم، فما محيط المثلث الثاني؟`,
          options: [
            { id: 'a', html: `${num('24')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('48')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('12')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('30')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `المضلعان المتطابقان لهما نفس أطوال الأضلاع تماماً، لذا فإن محيطهما متساوٍ دائماً (${num('24')} سم).`
        },
        {
          id: '5-4-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا تطابق مضلعان، فإن مساحتيهما تكونان متساويتين دائماً.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `لأن المضلعين المتطابقين لهما الشكل نفسه والأبعاد نفسها تماماً، فتكون لهما نفس المساحة ونفس المحيط.`
        },
        {
          id: '5-4-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `إذا تطابقت جميع زوايا مثلثين، فإنهما يكونان متطابقين بالضرورة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `تطابق الزوايا فقط يضمن تشابه المثلثين، أما التطابق فيتطلب تساوي أطوال الأضلاع المتناظرة أيضاً.`
        },
        {
          id: '5-4-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الرمز (≅) يُستخدم للدلالة على التطابق في الهندسة.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `الرمز (≅) يقرأ «يطابق»، ويدل على تساوي الأضلاع والزوايا المتناظرة.`
        },
        {
          id: '5-4-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `قصّ نجار قطعتين خشبيتين متطابقتين على شكل شبه منحرف لتزيين باب؛ فإذا كان قياس إحدى زوايا القطعة الأولى ${num('115°')}، فما قياس الزاوية المناظرة لها في القطعة الثانية؟`,
          options: [
            { id: 'a', html: num('115°'), isCorrect: true },
            { id: 'b', html: num('65°'), isCorrect: false },
            { id: 'c', html: num('90°'), isCorrect: false },
            { id: 'd', html: num('180°'), isCorrect: false }
          ],
          explanation: `الزوايا المتناظرة في المضلعات المتطابقة متطابقة في القياس، لذا فقياسها ${num('115°')}.`
        },
        {
          id: '5-4-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `بلاطتان متطابقتان على شكل مثلث قائم الزاوية؛ إذا كان طولا ضلعي القائمة في الأولى ${num('6')} سم و ${num('8')} سم، وطول الوتر ${num('10')} سم، فما محيط البلاطة الثانية؟`,
          options: [
            { id: 'a', html: `${num('24')} <span>سم</span>`, isCorrect: true },
            { id: 'b', html: `${num('48')} <span>سم</span>`, isCorrect: false },
            { id: 'c', html: `${num('20')} <span>سم</span>`, isCorrect: false },
            { id: 'd', html: `${num('18')} <span>سم</span>`, isCorrect: false }
          ],
          explanation: `بما أن البلاطتين متطابقتان، فمحيط الثانية = محيط الأولى = ${eq('6 + 8 + 10 = 24')} سم.`
        },
        {
          id: '5-4-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `إذا كان المثلث (أ ب جـ) ≅ المثلث (س ص ع)، وكان طول أ ب = ${num('5')} سم، وطول س ص = (س + ${num('2')}) سم، فما قيمة (س)؟`,
          options: [
            { id: 'a', html: num('3'), isCorrect: true },
            { id: 'b', html: num('5'), isCorrect: false },
            { id: 'c', html: num('7'), isCorrect: false },
            { id: 'd', html: num('2'), isCorrect: false }
          ],
          explanation: `بما أن أ ب ≅ س ص، إذن س + ${num('2')} = ${num('5')}. بطرح ${num('2')} من الطرفين: س = ${num('3')}.`
        }
      ]
    },
    {
      id: 'lesson-5-5',
      code: 'الدرس 5-5',
      title: 'التماثل',
      description: 'تحديد محاور التماثل في الأشكال الهندسية والمضلعات المنتظمة، وحساب مقدار زاوية التماثل الدوراني.',
      questions: [
        {
          id: '5-5-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `كم عدد محاور التماثل للمربع؟`,
          options: [
            { id: 'a', html: `${num('4')} <span>محاور</span>`, isCorrect: true },
            { id: 'b', html: `محورين`, isCorrect: false },
            { id: 'c', html: `${num('3')} <span>محاور</span>`, isCorrect: false },
            { id: 'd', html: `محور واحد`, isCorrect: false }
          ],
          explanation: `للمربع ${num('4')} محاور تماثل: محور رأسي، ومحور أفقي، ومحورين قطريين يصلان بين الرؤوس المتقابلة.`
        },
        {
          id: '5-5-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `كم عدد محاور التماثل للمستطيل (الذي ليس مربعاً)؟`,
          options: [
            { id: 'a', html: `محورين`, isCorrect: true },
            { id: 'b', html: `${num('4')} <span>محاور</span>`, isCorrect: false },
            { id: 'c', html: `محور واحد`, isCorrect: false },
            { id: 'd', html: `لا يوجد`, isCorrect: false }
          ],
          explanation: `للمستطيل محورا تماثل فقط: أحدهما أفقي والآخر رأسي ينصّفان الأضلاع المتقابلة. الأقطار لا تُعد محاور تماثل في المستطيل.`
        },
        {
          id: '5-5-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما عدد محاور التماثل للمثلث المتطابق الأضلاع؟`,
          options: [
            { id: 'a', html: `${num('3')} <span>محاور</span>`, isCorrect: true },
            { id: 'b', html: `محور واحد`, isCorrect: false },
            { id: 'c', html: `محورين`, isCorrect: false },
            { id: 'd', html: `لا يوجد`, isCorrect: false }
          ],
          explanation: `كل مستقيم يمر برأس المثلث وينصف الضلع المقابل له هو محور تماثل، وبما أن له ${num('3')} رؤوس وأضلاع متطابقة فله ${num('3')} محاور تماثل.`
        },
        {
          id: '5-5-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما مقدار زاوية التماثل الدوراني للمربع؟`,
          options: [
            { id: 'a', html: num('90°'), isCorrect: true },
            { id: 'b', html: num('180°'), isCorrect: false },
            { id: 'c', html: num('60°'), isCorrect: false },
            { id: 'd', html: num('120°'), isCorrect: false }
          ],
          explanation: `ينطبق المربع على نفسه ${num('4')} مرات خلال دورة كاملة (${num('360°')}). إذن زاوية التماثل الدوراني = ${eq(`${fracInner('360°', 4)} = 90°`)}.`
        },
        {
          id: '5-5-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي الأشكال الهندسية التالية ليس له أي محور تماثل؟`,
          options: [
            { id: 'a', html: `المثلث المختلف الأضلاع`, isCorrect: true },
            { id: 'b', html: `المثلث المتطابق الضلعين`, isCorrect: false },
            { id: 'c', html: `المربع`, isCorrect: false },
            { id: 'd', html: `الدائرة`, isCorrect: false }
          ],
          explanation: `لا يمكن رسم مستقيم يقسم المثلث المختلف الأضلاع إلى نصفين متطابقين تماماً.`
        },
        {
          id: '5-5-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما عدد محاور التماثل للدائرة؟`,
          options: [
            { id: 'a', html: `عدد لا نهائي`, isCorrect: true },
            { id: 'b', html: `${num('4')} <span>محاور</span>`, isCorrect: false },
            { id: 'c', html: `${num('360')} <span>محوراً</span>`, isCorrect: false },
            { id: 'd', html: `محورين`, isCorrect: false }
          ],
          explanation: `أي مستقيم يمر بمركز الدائرة (قطر) يقسمها إلى نصفين متطابقين، وبما أنه يمكن رسم عدد لا نهائي من الأقطار، فلها عدد لا نهائي من محاور التماثل.`
        },
        {
          id: '5-5-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الحرف الإنجليزي (${num('H')}) له محورا تماثل (أفقي ورأسي) وتماثل دوراني بزاوية ${num('180°')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `ينقسم الحرف (${num('H')}) إلى نصفين متطابقين أفقياً ورأسياً، وإذا دُوّر ${num('180°')} يعود لشكله الأصلي تماماً.`
        },
        {
          id: '5-5-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `متوازي الأضلاع (العادي) له محورا تماثل.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `متوازي الأضلاع ليس له أي محور تماثل (لا يمكن طيّه إلى نصفين متطابقين)، لكن له تماثل دوراني حول مركزه بزاوية ${num('180°')}.`
        },
        {
          id: '5-5-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `مقدار زاوية التماثل الدوراني للمثلث المتطابق الأضلاع يساوي ${num('120°')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `ينطبق المثلث المتطابق الأضلاع على نفسه ${num('3')} مرات في الدورة الكاملة، إذن الزاوية = ${eq(`${fracInner('360°', 3)} = 120°`)}.`
        },
        {
          id: '5-5-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `صمّم فنان زخرفة إسلامية على شكل مضلع سداسي منتظم. ما مقدار زاوية التماثل الدوراني لهذه الزخرفة؟`,
          options: [
            { id: 'a', html: num('60°'), isCorrect: true },
            { id: 'b', html: num('90°'), isCorrect: false },
            { id: 'c', html: num('120°'), isCorrect: false },
            { id: 'd', html: num('45°'), isCorrect: false }
          ],
          explanation: `السداسي المنتظم ينطبق على نفسه ${num('6')} مرات خلال الدورة الكاملة: ${eq(`${fracInner('360°', 6)} = 60°`)}.`
        },
        {
          id: '5-5-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `نافذة على شكل مضلع خماسي منتظم. كم عدد محاور التماثل لهذه النافذة؟`,
          options: [
            { id: 'a', html: `${num('5')} <span>محاور</span>`, isCorrect: true },
            { id: 'b', html: `${num('10')} <span>محاور</span>`, isCorrect: false },
            { id: 'c', html: `${num('3')} <span>محاور</span>`, isCorrect: false },
            { id: 'd', html: `محور واحد`, isCorrect: false }
          ],
          explanation: `عدد محاور التماثل في أي مضلع منتظم يساوي عدد أضلاعه. إذن للخماسي المنتظم ${num('5')} محاور تماثل.`
        },
        {
          id: '5-5-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أي الحروف الإنجليزية التالية له محور تماثل أفقي فقط (وليس له محور رأسي)؟`,
          options: [
            { id: 'a', html: `<span>الحرف (</span>${num('B')}<span>) أو (</span>${num('E')}<span>)</span>`, isCorrect: true },
            { id: 'b', html: `<span>الحرف (</span>${num('A')}<span>)</span>`, isCorrect: false },
            { id: 'c', html: `<span>الحرف (</span>${num('H')}<span>)</span>`, isCorrect: false },
            { id: 'd', html: `<span>الحرف (</span>${num('X')}<span>)</span>`, isCorrect: false }
          ],
          explanation: `الحرف (${num('E')}) ينقسم أفقياً إلى جزأين متطابقين، بينما الحرف (${num('A')}) له محور رأسي فقط، والحرفان (${num('H')}) و (${num('X')}) لهما محوران أفقي ورأسي.`
        }
      ]
    },
    {
      id: 'lesson-5-6',
      code: 'الدرس 5-6',
      title: 'الانعكاس',
      description: 'إيجاد صور النقاط والأشكال بالانعكاس حول محور السينات أو محور الصادات في المستوى الإحداثي، وفهم خصائص الانعكاس.',
      questions: [
        {
          id: '5-6-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما إحداثيا صورة النقطة أ ${coord('3', '5')} بالانعكاس حول محور السينات؟`,
          options: [
            { id: 'a', html: coord('3', '-5'), isCorrect: true },
            { id: 'b', html: coord('-3', '5'), isCorrect: false },
            { id: 'c', html: coord('-3', '-5'), isCorrect: false },
            { id: 'd', html: coord('5', '3'), isCorrect: false }
          ],
          explanation: `عند الانعكاس حول محور السينات، يبقى الإحداثي السيني كما هو ونعكس إشارة الإحداثي الصادي: ${coordRaw('س', 'ص')} ← ${coordRaw('س', '−ص')}.`
        },
        {
          id: '5-6-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما إحداثيا صورة النقطة ب ${coord('-4', '2')} بالانعكاس حول محور الصادات؟`,
          options: [
            { id: 'a', html: coord('4', '2'), isCorrect: true },
            { id: 'b', html: coord('-4', '-2'), isCorrect: false },
            { id: 'c', html: coord('4', '-2'), isCorrect: false },
            { id: 'd', html: coord('2', '-4'), isCorrect: false }
          ],
          explanation: `عند الانعكاس حول محور الصادات، نغيّر إشارة الإحداثي السيني ويبقى الإحداثي الصادي كما هو: ${coordRaw('س', 'ص')} ← ${coordRaw('−س', 'ص')}.`
        },
        {
          id: '5-6-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كانت صورة النقطة جـ بالانعكاس حول محور السينات هي جـَ ${coord('6', '-7')}، فما إحداثيا النقطة الأصلية جـ؟`,
          options: [
            { id: 'a', html: coord('6', '7'), isCorrect: true },
            { id: 'b', html: coord('-6', '-7'), isCorrect: false },
            { id: 'c', html: coord('-6', '7'), isCorrect: false },
            { id: 'd', html: coord('-7', '6'), isCorrect: false }
          ],
          explanation: `بعكس إشارة الإحداثي الصادي فقط (لأنه انعكاس حول محور السينات)، نعود إلى النقطة الأصلية ${coord('6', '7')}.`
        },
        {
          id: '5-6-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أي النقاط التالية تبقى في مكانها دون تغيير عند إجراء انعكاس لها حول محور السينات؟`,
          options: [
            { id: 'a', html: coord('5', '0'), isCorrect: true },
            { id: 'b', html: coord('0', '5'), isCorrect: false },
            { id: 'c', html: coord('5', '5'), isCorrect: false },
            { id: 'd', html: coord('-5', '5'), isCorrect: false }
          ],
          explanation: `النقطة التي تقع على محور الانعكاس نفسه (حيث ص = ${num('0')}) تبقى ثابتة في مكانها دون تغيير.`
        },
        {
          id: '5-6-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما نوع التحويل الهندسي الذي يقلب الشكل فوق مستقيم ليُكوّن صورة مرآة له؟`,
          options: [
            { id: 'a', html: `الانعكاس`, isCorrect: true },
            { id: 'b', html: `الانسحاب`, isCorrect: false },
            { id: 'c', html: `الدوران`, isCorrect: false },
            { id: 'd', html: `التمدد`, isCorrect: false }
          ],
          explanation: `الانعكاس هو تحويل هندسي يقلب الشكل حول مستقيم يسمى محور الانعكاس، فيحافظ على الأبعاد والزوايا ويظهر الشكل كصورة في المرآة.`
        },
        {
          id: '5-6-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `أوجد صورة النقطة د ${coord('-2', '-8')} بالانعكاس حول محور الصادات:`,
          options: [
            { id: 'a', html: coord('2', '-8'), isCorrect: true },
            { id: 'b', html: coord('-2', '8'), isCorrect: false },
            { id: 'c', html: coord('2', '8'), isCorrect: false },
            { id: 'd', html: coord('-8', '-2'), isCorrect: false }
          ],
          explanation: `عند الانعكاس حول محور الصادات نعكس إشارة السيني (${num('-2')} تصبح ${num('2')}) ونثبّت الصادي (${num('-8')}).`
        },
        {
          id: '5-6-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الشكل الناتج عن الانعكاس يطابق الشكل الأصلي تماماً (له نفس الأبعاد والزوايا).`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `الانعكاس من تحويلات التطابق، أي إنه يغير موقع الشكل واتجاهه فقط دون تغيير قياساته.`
        },
        {
          id: '5-6-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `صورة النقطة ${coord('0', '4')} بالانعكاس حول محور الصادات هي ${coord('0', '-4')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `النقطة ${coord('0', '4')} تقع على محور الصادات نفسه، لذا صورتها بالانعكاس حول محور الصادات هي النقطة نفسها ${coord('0', '4')}.`
        },
        {
          id: '5-6-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `عند الانعكاس حول محور السينات، تتبدل إشارة الإحداثي الصادي فقط.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `قاعدة الانعكاس حول محور السينات هي: ${coordRaw('س', 'ص')} ← ${coordRaw('س', '−ص')}.`
        },
        {
          id: '5-6-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `تقع نقطة (س) على بُعد ${num('4')} وحدات يمين محور الانعكاس الرأسي. كم وحدة تبعد صورتها (سَ) عن محور الانعكاس؟`,
          options: [
            { id: 'a', html: `${num('4')} <span>وحدات يسار المحور</span>`, isCorrect: true },
            { id: 'b', html: `${num('8')} <span>وحدات يسار المحور</span>`, isCorrect: false },
            { id: 'c', html: `${num('4')} <span>وحدات يمين المحور</span>`, isCorrect: false },
            { id: 'd', html: `وحدتان يسار المحور`, isCorrect: false }
          ],
          explanation: `من خصائص الانعكاس أن النقطة وصورتها تبعدان المسافة نفسها عن محور الانعكاس ولكن في جهتين متقابلتين.`
        },
        {
          id: '5-6-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `رسم مهندس مثلثاً رؤوسه أ ${coord('1', '2')}، ب ${coord('4', '2')}، جـ ${coord('1', '5')}. إذا عكس المثلث حول محور السينات، فما إحداثيا رأس الصورة جـَ؟`,
          options: [
            { id: 'a', html: coord('1', '-5'), isCorrect: true },
            { id: 'b', html: coord('-1', '5'), isCorrect: false },
            { id: 'c', html: coord('-1', '-5'), isCorrect: false },
            { id: 'd', html: coord('5', '1'), isCorrect: false }
          ],
          explanation: `نطبق قاعدة الانعكاس حول محور السينات على النقطة جـ ${coord('1', '5')}، فنثبّت السيني ونعكس الصادي: ${coord('1', '-5')}.`
        },
        {
          id: '5-6-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `إذا أجرينا انعكاساً لنقطة حول محور السينات ثم انعكاساً لصورتها حول محور الصادات، وكانت النقطة الأصلية هي ${coord('3', '4')}، فما إحداثيا الصورة النهائية؟`,
          options: [
            { id: 'a', html: coord('-3', '-4'), isCorrect: true },
            { id: 'b', html: coord('3', '-4'), isCorrect: false },
            { id: 'c', html: coord('-3', '4'), isCorrect: false },
            { id: 'd', html: coord('4', '3'), isCorrect: false }
          ],
          explanation: `الانعكاس الأول حول السينات يعطي ${coord('3', '-4')}، والانعكاس الثاني حول الصادات يعكس إشارة السيني فيعطي ${coord('-3', '-4')}.`
        }
      ]
    },
    {
      id: 'lesson-5-7',
      code: 'الدرس 5-7',
      title: 'الانسحاب',
      description: 'إيجاد صور النقاط والأشكال بالانسحاب في المستوى الإحداثي، وكتابة قاعدة الانسحاب ووصفه مقداراً واتجاهاً.',
      questions: [
        {
          id: '5-7-q1',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما التحويل الهندسي الذي ينقل الشكل من موقع إلى آخر دون تدويره أو قلبه أو تغيير قياساته؟`,
          options: [
            { id: 'a', html: `الانسحاب`, isCorrect: true },
            { id: 'b', html: `الانعكاس`, isCorrect: false },
            { id: 'c', html: `التمدد`, isCorrect: false },
            { id: 'd', html: `التماثل`, isCorrect: false }
          ],
          explanation: `الانسحاب (الإزاحة) هو نقل كل نقطة في الشكل المسافة نفسها وفي الاتجاه نفسه دون تدوير أو قلب.`
        },
        {
          id: '5-7-q2',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما إحداثيا صورة النقطة أ ${coord('2', '3')} بانسحاب مقداره ${num('4')} وحدات إلى اليمين و ${num('5')} وحدات إلى الأعلى؟`,
          options: [
            { id: 'a', html: coord('6', '8'), isCorrect: true },
            { id: 'b', html: coord('-2', '-2'), isCorrect: false },
            { id: 'c', html: coord('7', '7'), isCorrect: false },
            { id: 'd', html: coord('6', '-2'), isCorrect: false }
          ],
          explanation: `إلى اليمين يعني (+) للإحداثي السيني، وإلى الأعلى يعني (+) للإحداثي الصادي: ${coordRaw(eq('2 + 4'), eq('3 + 5'))} = ${coord('6', '8')}.`
        },
        {
          id: '5-7-q3',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `ما إحداثيا صورة النقطة ب ${coord('-1', '4')} بانسحاب مقداره ${num('3')} وحدات إلى اليسار ووحدتين إلى الأسفل؟`,
          options: [
            { id: 'a', html: coord('-4', '2'), isCorrect: true },
            { id: 'b', html: coord('2', '6'), isCorrect: false },
            { id: 'c', html: coord('-4', '6'), isCorrect: false },
            { id: 'd', html: coord('2', '2'), isCorrect: false }
          ],
          explanation: `إلى اليسار يعني (−) للسيني، وإلى الأسفل يعني (−) للصادي: ${coordRaw(eq('-1 - 3'), eq('4 - 2'))} = ${coord('-4', '2')}.`
        },
        {
          id: '5-7-q4',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كان الانسحاب يمثّل بالقاعدة ${coordRaw('س', 'ص')} ← ${coordRaw(`س + ${num('2')}`, `ص − ${num('3')}`)}، فما صورة النقطة جـ ${coord('5', '1')}؟`,
          options: [
            { id: 'a', html: coord('7', '-2'), isCorrect: true },
            { id: 'b', html: coord('3', '4'), isCorrect: false },
            { id: 'c', html: coord('7', '4'), isCorrect: false },
            { id: 'd', html: coord('3', '-2'), isCorrect: false }
          ],
          explanation: `نطبق القاعدة مباشرة: ${coordRaw(eq('5 + 2'), eq('1 - 3'))} = ${coord('7', '-2')}.`
        },
        {
          id: '5-7-q5',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا انتقلت النقطة د ${coord('1', '2')} إلى صورتها دَ ${coord('4', '6')} بالانسحاب، فما وصف هذا الانسحاب؟`,
          options: [
            { id: 'a', html: `${num('3')} <span>وحدات إلى اليمين و</span> ${num('4')} <span>وحدات إلى الأعلى</span>`, isCorrect: true },
            { id: 'b', html: `${num('4')} <span>وحدات إلى اليمين و</span> ${num('3')} <span>وحدات إلى الأعلى</span>`, isCorrect: false },
            { id: 'c', html: `${num('3')} <span>وحدات إلى اليسار و</span> ${num('4')} <span>وحدات إلى الأسفل</span>`, isCorrect: false },
            { id: 'd', html: `${num('5')} <span>وحدات إلى اليمين و</span> ${num('8')} <span>وحدات إلى الأعلى</span>`, isCorrect: false }
          ],
          explanation: `التغير في السيني: ${eq('4 - 1 = +3')} (يمين)، والتغير في الصادي: ${eq('6 - 2 = +4')} (أعلى).`
        },
        {
          id: '5-7-q6',
          type: 'اختيار من متعدد',
          typeClass: '',
          shuffle: true,
          prompt: `إذا كانت صورة النقطة هـ بانسحاب مقداره ${num('5')} وحدات لليسار و ${num('3')} وحدات للأعلى هي هـَ ${coord('0', '2')}، فما إحداثيا النقطة الأصلية هـ؟`,
          options: [
            { id: 'a', html: coord('5', '-1'), isCorrect: true },
            { id: 'b', html: coord('-5', '5'), isCorrect: false },
            { id: 'c', html: coord('5', '5'), isCorrect: false },
            { id: 'd', html: coord('-5', '-1'), isCorrect: false }
          ],
          explanation: `للعودة للأصل نعكس العملية (${num('5')} يمين، ${num('3')} أسفل): ${coordRaw(eq('0 + 5'), eq('2 - 3'))} = ${coord('5', '-1')}.`
        },
        {
          id: '5-7-q7',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الشكل الناتج عن الانسحاب يطابق الشكل الأصلي تماماً (يحافظ على الأطوال والزوايا والاتجاه).`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `الانسحاب هو تحويل تطابق، ولا يغير من اتجاه الشكل أو أبعاده، بل يغير موقعه فقط.`
        },
        {
          id: '5-7-q8',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `الانسحاب إلى الأسفل يؤثر على الإحداثي السيني فقط.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: false },
            { id: 'false', html: 'خطأ', isCorrect: true }
          ],
          explanation: `الانسحاب إلى الأعلى أو الأسفل يؤثر على الإحداثي الصادي (ص)، بينما الانسحاب لليمين أو اليسار يؤثر على السيني (س).`
        },
        {
          id: '5-7-q9',
          type: 'صح أم خطأ',
          typeClass: 'tf-tag',
          shuffle: false,
          prompt: `صورة النقطة ${coord('3', '-2')} بالانسحاب ${coordRaw(`س − ${num('3')}`, `ص + ${num('2')}`)} هي نقطة الأصل ${coord('0', '0')}.`,
          options: [
            { id: 'true', html: 'صح', isCorrect: true },
            { id: 'false', html: 'خطأ', isCorrect: false }
          ],
          explanation: `بالتعويض في القاعدة: ${coordRaw(eq('3 - 3'), eq('-2 + 2'))} = ${coord('0', '0')} وهي نقطة الأصل.`
        },
        {
          id: '5-7-q10',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `في لعبة الشطرنج، حُرّكت قطعة من الموقع ${coord('2', '3')} بمقدار ${num('4')} وحدات إلى اليمين ووحدة واحدة إلى الأسفل. ما موقعها الجديد؟`,
          options: [
            { id: 'a', html: coord('6', '2'), isCorrect: true },
            { id: 'b', html: coord('6', '4'), isCorrect: false },
            { id: 'c', html: coord('-2', '2'), isCorrect: false },
            { id: 'd', html: coord('2', '2'), isCorrect: false }
          ],
          explanation: `نضيف ${num('4')} للإحداثي السيني ونطرح ${num('1')} من الصادي: ${coordRaw(eq('2 + 4'), eq('3 - 1'))} = ${coord('6', '2')}.`
        },
        {
          id: '5-7-q11',
          type: 'مسألة حياتية',
          typeClass: 'life-tag',
          shuffle: true,
          prompt: `نقل مصمم شعاراً طوله ${num('8')} سم وعرضه ${num('5')} سم بانسحاب مقداره ${num('10')} وحدات إلى اليسار. ما مساحة الشعار بعد الانسحاب؟`,
          options: [
            { id: 'a', html: `${num('40')} <span>سم²</span>`, isCorrect: true },
            { id: 'b', html: `${num('30')} <span>سم²</span>`, isCorrect: false },
            { id: 'c', html: `${num('50')} <span>سم²</span>`, isCorrect: false },
            { id: 'd', html: `${num('13')} <span>سم²</span>`, isCorrect: false }
          ],
          explanation: `الانسحاب يحافظ على الأبعاد والمساحة. إذن المساحة لم تتغير = ${eq('8 × 5 = 40')} سم².`
        },
        {
          id: '5-7-q12',
          type: 'سؤال إضافي',
          typeClass: 'bonus-tag',
          shuffle: true,
          prompt: `أي القواعد التالية تمثل انسحاباً مقداره ${num('6')} وحدات إلى اليسار فقط (دون حركة رأسية)؟`,
          options: [
            { id: 'a', html: `${coordRaw('س', 'ص')} <span>←</span> ${coordRaw(`س − ${num('6')}`, 'ص')}`, isCorrect: true },
            { id: 'b', html: `${coordRaw('س', 'ص')} <span>←</span> ${coordRaw(`س + ${num('6')}`, 'ص')}`, isCorrect: false },
            { id: 'c', html: `${coordRaw('س', 'ص')} <span>←</span> ${coordRaw('س', `ص − ${num('6')}`)}`, isCorrect: false },
            { id: 'd', html: `${coordRaw('س', 'ص')} <span>←</span> ${coordRaw(`س − ${num('6')}`, `ص − ${num('6')}`)}`, isCorrect: false }
          ],
          explanation: `الحركة الأفقية لليسار تعني طرح ${num('6')} من الإحداثي السيني، وبما أنه لا توجد حركة رأسية يبقى الصادي (ص) كما هو.`
        }
      ]
    }
  ];

  const CHAPTERS = {
    'chapter-1': {
      id: 'chapter-1',
      badge: 'الفصل الأول',
      shortTitle: 'الفصل الأول: الجبر - الأعداد النسبية',
      fullTitle: 'الفصل الأول: الجبر — الأعداد النسبية',
      lessonsHeading: 'دروس الفصل الأول',
      examId: 'chapter-1-comprehensive',
      examKicker: '★ التحدي الشامل للفصل الأول',
      examTitle: 'اختبار الفصل الأول الشامل',
      returnLabel: 'العودة لدروس الفصل الأول',
      progressElId: 'chapter-1-progress-label',
      lessons: CHAPTER_1_LESSONS
    },
    'chapter-2': {
      id: 'chapter-2',
      badge: 'الفصل الثاني',
      shortTitle: 'الفصل الثاني: الأعداد الحقيقية ونظرية فيثاغورس',
      fullTitle: 'الفصل الثاني: الأعداد الحقيقية ونظرية فيثاغورس',
      lessonsHeading: 'دروس الفصل الثاني',
      examId: 'chapter-2-comprehensive',
      examKicker: '★ التحدي الشامل للفصل الثاني',
      examTitle: 'اختبار الفصل الثاني الشامل',
      returnLabel: 'العودة لدروس الفصل الثاني',
      progressElId: 'chapter-2-progress-label',
      lessons: CHAPTER_2_LESSONS
    },
    'chapter-3': {
      id: 'chapter-3',
      badge: 'الفصل الثالث',
      shortTitle: 'الفصل الثالث: التناسب والتشابه',
      fullTitle: 'الفصل الثالث: التناسب والتشابه',
      lessonsHeading: 'دروس الفصل الثالث',
      examId: 'chapter-3-comprehensive',
      examKicker: '★ التحدي الشامل للفصل الثالث',
      examTitle: 'اختبار الفصل الثالث الشامل',
      returnLabel: 'العودة لدروس الفصل الثالث',
      progressElId: 'chapter-3-progress-label',
      lessons: CHAPTER_3_LESSONS
    },
    'chapter-4': {
      id: 'chapter-4',
      badge: 'الفصل الرابع',
      shortTitle: 'الفصل الرابع: النسبة المئوية',
      fullTitle: 'الفصل الرابع: النسبة المئوية',
      lessonsHeading: 'دروس الفصل الرابع',
      examId: 'chapter-4-comprehensive',
      examKicker: '★ التحدي الشامل للفصل الرابع',
      examTitle: 'اختبار الفصل الرابع الشامل',
      returnLabel: 'العودة لدروس الفصل الرابع',
      progressElId: 'chapter-4-progress-label',
      lessons: CHAPTER_4_LESSONS
    },
    'chapter-5': {
      id: 'chapter-5',
      badge: 'الفصل الخامس',
      shortTitle: 'الفصل الخامس: الهندسة والاستدلال المكاني',
      fullTitle: 'الفصل الخامس: الهندسة والاستدلال المكاني',
      lessonsHeading: 'دروس الفصل الخامس',
      examId: 'chapter-5-comprehensive',
      examKicker: '★ التحدي الشامل للفصل الخامس',
      examTitle: 'اختبار الفصل الخامس الشامل',
      returnLabel: 'العودة لدروس الفصل الخامس',
      progressElId: 'chapter-5-progress-label',
      lessons: CHAPTER_5_LESSONS
    }
  };

  global.MathQuiz.CHAPTERS = CHAPTERS;
})(window);
