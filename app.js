'use strict';
{
/* ===== الخطة: 16 أسبوع ===== */
const PLAN = [
  // [المرحلة، النظري، العملي، التسليم، سؤال الـ recall، ملاحظة، المصدر]
  ['1 · Deep Learning','Neural nets من الأول: forward/backprop، chain rule، activations، loss functions','MLP بطبقتين بـ NumPy بس، والـ backprop بإيدك على MNIST، مع gradient check','Notebook على GitHub، والـ gradient check بيعدّي','اشرح backprop لـ network بطبقتين على ورقة من غير ما تبص','أول أسبوعين: الـ 15 دقيقة الأخيرة من النظري recall إجباري، اقفل كل حاجة واكتب من دماغك','Karpathy: Zero to Hero، فيديو micrograd · احتياطي: 3Blue1Brown، سلسلة Neural Networks'],
  ['1 · Deep Learning','PyTorch: autograd، training loop، train()/eval() مقابل no_grad()، SGD وMomentum وAdam، LR schedulers','نفس الـ MLP بـ PyTorch، training loop من الصفر من غير ما تنسخ، وقارن SGD وAdam بـ learning rates مختلفة','مقارنة loss curves للـ optimizers في الـ README','إيه الفرق بين model.eval() و torch.no_grad()؟ وAdam بيعمل إيه زيادة عن SGD؟','اكتب الـ training loop من الصفر 3 مرات في أيام مختلفة لحد ما يطلع من دماغك','PyTorch: Learn the Basics (الـ tutorial الرسمي) · احتياطي: d2l.ai، فصل Optimization Algorithms'],
  ['1 · Deep Learning','CNNs: conv، padding وstride، حساب output size والـ params، pooling، BatchNorm، Dropout','CNN على CIFAR-10 من الصفر، واحسب الـ params بإيدك وقارنها بالكود. وحضّر الـ CNN session','CNN accuracy فوق 70% + slides الـ session جاهزة','احسب params وoutput size لـ conv layer من دماغك','حضّر الـ CNN session بإنك تشرحها بصوت عالي من غير slides قبل ما تقدّمها','CS231n notes: Convolutional Neural Networks · احتياطي: d2l.ai، فصل CNNs'],
  ['1 · Deep Learning','Vanishing gradients، weight init (He/Xavier)، residual connections، transfer learning','ResBlock بإيدك، وfine-tune لـ ResNet18 pretrained على dataset صغيرة','مقارنة from scratch مقابل transfer learning + تقديم الـ CNN session','ليه الـ residual connections بتحل الـ vanishing gradient؟','آخر الشهر: أعد امتحان الـ recall كله (الهدف حوالي 25%)','d2l.ai، فصل Modern CNNs (ResNet) · PyTorch: Transfer Learning tutorial'],
  ['2 · Classical ML + Python','NumPy: broadcasting، views مقابل copies. Pandas: groupby، merge، vectorization. Python gotchas','EDA وcleaning كامل على dataset حقيقية من Kaggle، وحوّل أي loop لـ vectorized','Notebook EDA نضيف فيه insights مكتوبة','إمتى الـ slicing بيرجع view وإمتى copy؟','لو امتحان الـ recall عدّى 30%، ابدأ تقدّم على وظايف من الأسبوع ده','Python Data Science Handbook (Jake VanderPlas)، فصول NumPy وPandas، ببلاش أونلاين'],
  ['2 · Classical ML + Python','Linear/Logistic regression رياضياً، gradient descent، L1 مقابل L2، bias-variance، Bayes','Logistic regression من الصفر بـ NumPy وقارنه بـ sklearn','نسختك وsklearn بيطلّعوا نتيجة قريبة','ليه L1 بيصفّر weights وL2 لأ؟','','StatQuest: Logistic Regression، وRidge وLasso، وBias and Variance · احتياطي: Hands-On ML، فصل 4'],
  ['2 · Classical ML + Python','Decision trees، Random Forest (bagging)، Gradient Boosting وXGBoost، PCA','مشروع tabular: sklearn Pipeline + cross-validation + XGBoost من غير data leakage','Pipeline كامل والـ preprocessing جوه الـ CV','الفرق بين bagging وboosting، ومين بيقلل الـ bias ومين الـ variance؟','','StatQuest: Decision Trees، وRandom Forests، وGradient Boost، وXGBoost، وPCA'],
  ['2 · Classical ML + Python','Metrics: precision/recall، PR-AUC، imbalanced data، CV strategies (TimeSeriesSplit)، data leakage','كمّل مشروع الأسبوع اللي فات end-to-end وانشره على GitHub بـ README محترم','Repo منشور بنتايج واضحة','إمتى تفضّل recall على precision؟ وليه الـ accuracy مضللة مع الـ imbalance؟','آخر الشهر: أعد امتحان الـ recall (الهدف حوالي 45%)','Hands-On ML، فصل 3 (Classification) · sklearn docs: Common pitfalls'],
  ['3 · NLP + Transformers','Tokenization (BPE)، embeddings، تكلفة الـ tokenization بالعربي','درّب BPE tokenizer بـ HF tokenizers، وقيس tokens لكل كلمة عربي مقابل إنجليزي على CVs حقيقية','جدول مقارنة tokens + ملاحظات عن التكلفة','الـ BPE بيحل مشكلة إيه؟','','Hugging Face LLM Course، فصول Tokenizers · احتياطي: Karpathy، فيديو GPT Tokenizer'],
  ['3 · NLP + Transformers','Attention: Q/K/V، scaling بـ √d_k، causal mask، multi-head، positional encoding وRoPE','Self-attention وTransformer block من الصفر (mini GPT على نص صغير)','Mini GPT بيولّد نص، حتى لو مش مفهوم','ليه بنقسم على √d_k؟ والـ causal mask بيعمل إيه؟','رمضان متوقع يبدأ حوالي 8 فبراير. لو المواعيد اتغيرت، المهم الحد الأدنى والسؤالين اليوميين','Jay Alammar: The Illustrated Transformer · Karpathy: Let\'s build GPT'],
  ['3 · NLP + Transformers','BERT مقابل GPT، KV cache، sampling (temperature، top-p)، LoRA وQLoRA','Embeddings للـ CVs والـ job descriptions في ACUhire، وsemantic matching بسيط كـ baseline','Baseline matching شغال على داتا حقيقية','الـ KV cache بيوفّر إيه وتمنه إيه؟','رمضان: المهم الحد الأدنى','Jay Alammar: The Illustrated BERT وThe Illustrated GPT-2 · Hugging Face PEFT docs (LoRA)'],
  ['3 · NLP + Transformers','RAG: chunking، hybrid search (BM25 + vectors)، reranking، prompt injection','Hybrid search + reranker في ACUhire','Retrieval أحسن من الـ baseline بأرقام','إمتى الـ vector search لوحده بيفشل؟','رمضان. آخر الشهر: أعد امتحان الـ recall (الهدف حوالي 55%)','Chip Huyen: AI Engineering، فصل RAG and Agents'],
  ['4 · ACUhire production','Evaluation: recall@k، MRR، faithfulness، LLM-as-judge وعيوبه، golden set','Eval set من 50 مثال لـ ACUhire، وقيس الـ baseline','Eval script بيطلّع الأرقام بأمر واحد','إزاي تفصل تقييم الـ retrieval عن الـ generation؟','رمضان: المهم الحد الأدنى','Chip Huyen: AI Engineering، فصول Evaluation · Hamel Husain: Your AI Product Needs Evals'],
  ['4 · ACUhire production','Tool calling، structured outputs، guardrails، الـ bias في قرارات التوظيف','LLM يقيّم الـ shortlist بـ rubric ويطلّع JSON فيه السبب، مع مراجعة بشرية','Scoring بيشرح قراره، ومتقاس على الـ eval set','مين اللي بينفّذ الـ tool فعلاً في الـ tool calling؟','آخر رمضان والعيد تقريباً. أيام العيد راحة','Docs بتاعة الـ tool use عند الـ LLM provider اللي بتستخدمه · Chip Huyen، فصل RAG and Agents'],
  ['4 · ACUhire production','Docker، FastAPI، streaming، caching، cost وlatency، monitoring وdrift','Dockerize وdeploy لـ ACUhire مع streaming وlogging','ACUhire شغال على link حقيقي','إيه اللي يحصل لو توزيع الـ CVs اتغير بعد 6 شهور؟','','FastAPI docs (Tutorial) · Docker: Get started · Chip Huyen، فصول Inference Optimization وArchitecture'],
  ['4 · ACUhire production','مراجعة نقط الضعف + أسئلة إنترفيو','README وdemo video لـ ACUhire، وmock interview','أعد امتحان الـ recall كله (الهدف فوق 65%)','اشرح architecture بتاع ACUhire في 5 دقايق','','قايمة "لسه مش فاهم" + الـ 30 سؤال بتوع الـ recall']
];
const START = new Date(2026, 11, 5);          // السبت 5 ديسمبر 2026
const N = 112, W = 16;
const ST = ['لسه', 'شغال', 'خلص', 'متأخر'];
const DN = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
const MN = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const KEY = 'ai-plan-v1';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== أدوات صغيرة ===== */
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => String(Math.round(n * 10) / 10);
const DAYS = Array.from({length: N}, (_, i) => {
  const d = new Date(START.getFullYear(), START.getMonth(), START.getDate() + i);
  return {i, d, k: keyOf(d), w: Math.floor(i / 7) + 1, dow: i % 7, rest: i % 7 === 6};
});
const dLabel = x => `${DN[x.dow]} ${x.d.getDate()} ${MN[x.d.getMonth()]}`;
function todayIndex() {
  const n = new Date();
  return Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - START) / 864e5);
}
let TODAY = todayIndex();
let sel = Math.min(Math.max(TODAY, 0), N - 1);

/* ===== البيانات (localStorage) ===== */
function norm(d) {
  const o = {days: {}, weeks: {}, rc: {}, daily: {}};
  if (d && typeof d === 'object') {
    for (const k of ['days', 'weeks', 'rc', 'daily']) if (d[k] && typeof d[k] === 'object') o[k] = d[k];
  }
  return o;
}
let S = norm(null);
try { const raw = localStorage.getItem(KEY); if (raw) S = norm(JSON.parse(raw)); } catch (e) {}
let saveT = 0;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('مقدرتش أحفظ. المساحة ممكن تكون مليانة'); }
  }, 250);
}
const dayData = k => { const v = S.days[k] || {}; return {t: +v.t || 0, p: +v.p || 0, l: typeof v.l === 'string' ? v.l : '', q: typeof v.q === 'string' ? v.q : ''}; };
const tot = k => { const v = dayData(k); return v.t + v.p; };
const setDay = (k, patch) => { S.days[k] = {...dayData(k), ...patch}; save(); };
const wStatus = w => ST.includes(S.weeks[w]) ? S.weeks[w] : 'لسه';
const level = h => h <= 0 ? 0 : h < 1 ? 1 : h < 2 ? 2 : h < 3 ? 3 : 4;

/* ===== حركات ===== */
function haptic(p = 8) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
function replay(el, cls) { if (!el || REDUCED) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
const shown = new Map();
function countTo(el, to, dec = 0, suffix = '') {
  const from = shown.has(el) ? shown.get(el) : 0;
  shown.set(el, to);
  const out = v => (dec ? fmt(v) : String(Math.round(v))) + suffix;
  if (REDUCED || from === to) { el.textContent = out(to); return; }
  const t0 = performance.now(), dur = 600;
  const step = now => {
    const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = out(from + (to - from) * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  if (from !== to && el.closest('.stat')) replay(el.closest('.stat'), 'bump');
}
function confetti(fromEl) {
  if (REDUCED) return;
  const r = fromEl.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const cols = ['#12a150', '#3fbe72', '#86d9a6', '#1f6feb', '#ffb400'];
  for (let n = 0; n < 26; n++) {
    const c = document.createElement('i');
    c.className = 'conf';
    const a = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 110;
    c.style.left = cx + 'px'; c.style.top = cy + 'px';
    c.style.background = cols[n % cols.length];
    c.style.setProperty('--x', Math.cos(a) * dist + 'px');
    c.style.setProperty('--y', Math.sin(a) * dist + 40 + 'px');
    c.style.setProperty('--r', (Math.random() * 540 - 270) + 'deg');
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1200);
  }
}
// موجة على أي زرار تدوس عليه
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled || b.classList.contains('cell') || REDUCED) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
  const w = document.createElement('span');
  w.className = 'ripple';
  w.style.width = w.style.height = s + 'px';
  w.style.left = (e.clientX - r.left - s / 2) + 'px';
  w.style.top = (e.clientY - r.top - s / 2) + 'px';
  b.appendChild(w);
  setTimeout(() => w.remove(), 600);
});
let toastT = 0;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ===== الرسم ===== */
let flashIdx = -1;
function renderStats() {
  const study = DAYS.filter(x => !x.rest);
  const done = study.filter(x => tot(x.k) >= 1).length;
  const hours = DAYS.reduce((s, x) => s + tot(x.k), 0);
  let streak = 0;
  if (TODAY >= 0) {
    for (let i = Math.min(TODAY, N - 1); i >= 0; i--) {
      const x = DAYS[i];
      if (x.rest) continue;
      if (tot(x.k) >= 1) { streak++; continue; }
      if (i === TODAY) continue;
      break;
    }
  }
  const wd = PLAN.filter((_, j) => wStatus(j + 1) === 'خلص').length;
  const share = done / study.length;
  const C = 2 * Math.PI * 52, r = $('ringVal');
  r.style.strokeDasharray = C;
  r.style.strokeDashoffset = C * (1 - share);
  countTo($('pct'), Math.round(share * 100), 0, '%');
  countTo($('sDone'), done);
  $('sDoneL').textContent = `يوم حققت فيه الحد الأدنى من ${study.length}`;
  countTo($('sStreak'), streak);
  $('fire').textContent = streak >= 3 ? '🔥' : '';
  $('fire').classList.toggle('on', streak >= 3);
  countTo($('sWeeks'), wd);
  $('sWeeksL').textContent = `أسابيع خلصت من ${W}`;
  countTo($('sHours'), hours, 1);
}
function renderToday() {
  let t;
  if (TODAY < 0) t = TODAY === -1 ? 'الخطة بتبدأ بكرة السبت 5 ديسمبر' : `الخطة بتبدأ السبت 5 ديسمبر، فاضل ${-TODAY} أيام`;
  else if (TODAY >= N) t = 'الخطة خلصت. وقت تعيد الاختبار';
  else { const x = DAYS[TODAY]; t = `النهارده ${dLabel(x)} · الأسبوع ${x.w} من ${W}`; }
  $('todayLine').textContent = t;
}
function renderEditor(animate) {
  const x = DAYS[sel], v = dayData(x.k), h = v.t + v.p;
  $('dTitle').textContent = (sel === TODAY ? 'النهارده · ' : '') + dLabel(x);
  $('dSub').textContent = `الأسبوع ${x.w} · ${PLAN[x.w - 1][0]}`;
  if (animate) replay($('dHead'), 'swap');
  $('vT').textContent = fmt(v.t);
  $('vP').textContent = fmt(v.p);
  $('barT').style.width = Math.min(100, v.t / 1 * 100) + '%';
  $('barP').style.width = Math.min(100, v.p / 2 * 100) + '%';
  $('stepT').classList.toggle('full', v.t >= 1);
  $('stepP').classList.toggle('full', v.p >= 2);
  const m = $('met');
  if (x.rest && h < 1) { m.className = 'met rest'; m.textContent = 'الجمعة راحة. ارتاح بجد، ده جزء من الخطة'; }
  else if (h >= 3) { m.className = 'met yes'; m.textContent = `✓ عملت الهدف كامل (${fmt(h)} ساعة)`; }
  else if (h >= 1) { m.className = 'met yes'; m.textContent = `✓ حققت الحد الأدنى. فاضل ${fmt(3 - h)} ساعة على الهدف`; }
  else if (sel > TODAY) { m.className = 'met'; m.textContent = 'اليوم ده لسه مجاش'; }
  else { m.className = 'met'; m.textContent = h > 0 ? `فاضل ${fmt(1 - h)} ساعة على الحد الأدنى` : 'لسه مفيش مذاكرة. ساعة واحدة تكفي النهارده'; }
  if (document.activeElement !== $('tL')) $('tL').value = v.l;
  if (document.activeElement !== $('tQ')) $('tQ').value = v.q;
  $('prev').disabled = sel <= 0;
  $('next').disabled = sel >= N - 1;
}
let gridBuilt = false;
function renderGrid() {
  const curW = TODAY >= 0 && TODAY < N ? DAYS[TODAY].w : 0;
  if (!gridBuilt) {
    let h = '<span class="lb">الأسبوع</span>';
    for (let w = 1; w <= W; w++) h += `<span class="wk${w === curW ? ' cur' : ''}">${w}</span>`;
    for (let d = 0; d < 7; d++) {
      h += `<span class="lb">${DN[d]}</span>`;
      for (let w = 0; w < W; w++) { const i = w * 7 + d; h += `<button class="cell" data-i="${i}" style="--d:${w + d * 3}"></button>`; }
    }
    $('grid').innerHTML = h;
    gridBuilt = true;
  }
  $('grid').querySelectorAll('.cell').forEach(c => {
    const x = DAYS[+c.dataset.i], t = tot(x.k), lv = level(t);
    c.className = ['cell', lv ? 'l' + lv : '', x.rest ? 'rest' : '', x.i > TODAY && !lv ? 'fut' : '', x.i === TODAY ? 'today' : '', x.i === sel ? 'sel' : ''].join(' ').trim();
    const al = `${dLabel(x)}: ${x.rest && !t ? 'راحة' : t ? fmt(t) + ' ساعة' : 'مفيش'}`;
    c.setAttribute('aria-label', al); c.title = al;
    if (x.i === flashIdx) replay(c, 'flash');
  });
  flashIdx = -1;
}
function renderWeek() {
  const w = DAYS[sel].w, p = PLAN[w - 1], s = wStatus(w), x0 = DAYS[(w - 1) * 7];
  $('wTitle').textContent = `الأسبوع ${w} · من ${x0.d.getDate()} ${MN[x0.d.getMonth()]}`;
  $('wPhase').textContent = p[0]; $('wT').textContent = p[1]; $('wP').textContent = p[2]; $('wD').textContent = p[3]; $('wQ').textContent = p[4]; $('wS').textContent = p[6];
  const n = $('wN'); n.hidden = !p[5]; n.textContent = p[5];
  $('seg').innerHTML = ST.map((t, k) => `<button class="s${k}" data-s="${t}" aria-pressed="${t === s}">${t}</button>`).join('');
}
function renderWeeks() {
  const cur = DAYS[sel].w;
  $('weeks').innerHTML = PLAN.map((p, j) => {
    const w = j + 1, s = wStatus(w), k = ST.indexOf(s), x0 = DAYS[j * 7];
    return `<details${w === cur ? ' open' : ''}><summary><span class="n s${k}">${w}</span><span class="ti">${esc(p[0])}<small>من ${x0.d.getDate()} ${MN[x0.d.getMonth()]}</small></span><span class="pill s${k}">${s}</span></summary><div class="body"><p><b>نظري:</b> ${esc(p[1])}</p><p><b>عملي:</b> ${esc(p[2])}</p><p><b>التسليم:</b> ${esc(p[3])}</p><p><b>المصدر:</b> ${esc(p[6])}</p><button class="go" data-w="${w}">افتح الأسبوع ده</button></div></details>`;
  }).join('');
}
function renderQs() {
  const items = DAYS.filter(x => dayData(x.k).q.trim()).reverse();
  $('qs').innerHTML = items.length
    ? items.map(x => `<li><small>${esc(dLabel(x))}</small>${esc(dayData(x.k).q)}</li>`).join('')
    : '<li class="empty" style="background:none;padding:0">لما تكتب حاجة في "لسه مش فاهم" هتلاقيها هنا عشان تراجعها.</li>';
}
function renderAll(animate) { renderToday(); renderStats(); renderEditor(animate); renderRecall(); renderGrid(); renderWeek(); renderWeeks(); renderQs(); }


/* ===== سؤالين النهارده (Leitner boxes) ===== */
const GAPS = [1, 2, 4, 8, 16];                 // كل درجة بترجع بعد كام يوم
const RC = typeof RECALL !== 'undefined' ? RECALL : [];
const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return keyOf(new Date(y, m - 1, d + n)); };
const card = id => S.rc[id] || {box: 0, next: ''};
function pickFor(dayKey, n, exclude = []) {
  return RC.filter(q => !exclude.includes(q.id) && card(q.id).next <= dayKey)
    .sort((x, y) => card(x.id).box - card(y.id).box || (card(x.id).next || '').localeCompare(card(y.id).next || '') || (x.id * 7) % 30 - (y.id * 7) % 30)   // * 7 عشان المواضيع تتلخبط بدل ما تيجي بالترتيب
    .slice(0, n).map(q => q.id);
}
function todaysIds() {
  const k = keyOf(new Date());
  if (!Array.isArray(S.daily[k])) {
    S.daily[k] = pickFor(k, 2);
    const keys = Object.keys(S.daily).sort();      // نحتفظ بآخر 60 يوم بس
    while (keys.length > 60) delete S.daily[keys.shift()];
    save();
  }
  return S.daily[k];
}
const shownAns = new Set();
function renderRecall() {
  if (!RC.length) { $('recall').hidden = true; return; }
  const k = keyOf(new Date()), ids = todaysIds();
  const learned = RC.filter(q => card(q.id).box >= 3).length;
  $('rStat').textContent = `ثابتين: ${learned} من ${RC.length}`;
  $('rList').innerHTML = ids.map(id => {
    const q = RC.find(x => x.id === id); if (!q) return '';
    const c = S.rc[id] || {}, done = c.last === k, open = done || shownAns.has(id);
    return `<div class="rq${done ? ' r' + c.grade : ''}" data-id="${id}">
      <span class="tag">${esc(q.topic)}${q.code ? ' · كود' : ''}</span>
      <p class="qq">${q.q}</p>${q.c ? `<pre>${esc(q.c)}</pre>` : ''}
      ${open ? `<div class="ans">${q.code ? `<pre>${esc(q.ref)}</pre>` : `<p>${esc(q.ref)}</p>`}</div>` : `<button class="reveal" data-a="show">اظهر الإجابة</button>`}
      ${open && !done ? `<div class="rate"><button class="k2" data-g="2">عرفتها ✓</button><button class="k1" data-g="1">نص نص</button><button class="k0" data-g="0">مكنتش عارفها</button></div>` : ''}
      ${done ? `<div class="rdone">${['هيرجعلك بكرة', 'هيرجعلك بكرة', `هيرجعلك بعد ${GAPS[Math.min(c.box, GAPS.length - 1)]} يوم`][c.grade]}</div>` : ''}
    </div>`;
  }).join('');
}
$('rList').addEventListener('click', e => {
  const box = e.target.closest('.rq'); if (!box) return;
  const id = +box.dataset.id, k = keyOf(new Date());
  if (e.target.closest('[data-a="show"]')) { shownAns.add(id); haptic(); renderRecall(); return; }
  const b = e.target.closest('[data-g]'); if (!b) return;
  const g = +b.dataset.g, c = card(id);
  const nb = g === 2 ? Math.min(c.box + 1, GAPS.length - 1) : g === 1 ? c.box : 0;
  S.rc[id] = {box: nb, next: addDays(k, g === 2 ? GAPS[nb] : 1), last: k, grade: g};
  save(); haptic(g === 2 ? [10, 30, 10] : 8);
  if (g === 2) { confetti(b); }
  renderRecall();
});
$('rMore').addEventListener('click', () => {
  const k = keyOf(new Date()), ids = todaysIds();
  const extra = pickFor(k, 1, ids);
  const pool = extra.length ? extra : RC.map(q => q.id).filter(id => !ids.includes(id)).sort((x, y) => card(x).box - card(y).box).slice(0, 1);
  if (!pool.length) { toast('خلصت كل الأسئلة النهارده'); return; }
  S.daily[k] = [...ids, ...pool]; save(); haptic(); renderRecall();
  toast('اتضاف سؤال');
});

/* ===== تعديل الساعات ===== */
function changeHours(patch) {
  const k = DAYS[sel].k, before = tot(k);
  setDay(k, patch);
  const after = tot(k);
  flashIdx = sel;
  renderStats(); renderEditor(false); renderGrid();
  if (before < 1 && after >= 1) { haptic([12, 40, 12]); confetti($('met')); replay($('met'), 'win'); replay($('ring'), 'glow'); toast('برافو! حققت الحد الأدنى النهارده'); }
  else if (before < 3 && after >= 3) { haptic([12, 40, 12, 40, 12]); confetti($('met')); replay($('ring'), 'glow'); toast('عملت اليوم كامل 💪'); }
  else haptic();
}
document.querySelectorAll('.pm').forEach(b => b.addEventListener('click', () => {
  const k = DAYS[sel].k, key = b.dataset.k, v = dayData(k);
  const nv = Math.min(8, Math.max(0, v[key] + parseFloat(b.dataset.d)));
  if (nv === v[key]) { haptic(4); return; }
  changeHours({[key]: nv});
  replay($(key === 't' ? 'vT' : 'vP'), 'pop');
}));
$('qMin').addEventListener('click', () => { const v = dayData(DAYS[sel].k); if (v.t + v.p >= 1) { toast('إنت أصلاً عدّيت الحد الأدنى'); return; } changeHours({p: Math.max(v.p, 1)}); replay($('vP'), 'pop'); });
$('qFull').addEventListener('click', () => { changeHours({t: 1, p: 2}); replay($('vT'), 'pop'); replay($('vP'), 'pop'); });
['tL', 'tQ'].forEach(id => $(id).addEventListener('input', e => {
  setDay(DAYS[sel].k, {[id === 'tL' ? 'l' : 'q']: e.target.value});
  if (id === 'tQ') renderQs();
}));

/* ===== التنقل ===== */
function go(i) {
  if (i < 0 || i >= N || i === sel) return;
  sel = i; haptic(6);
  renderEditor(true); renderGrid(); renderWeek(); renderWeeks();
}
$('prev').addEventListener('click', () => go(sel - 1));
$('next').addEventListener('click', () => go(sel + 1));
$('grid').addEventListener('click', e => {
  const c = e.target.closest('.cell'); if (!c) return;
  go(+c.dataset.i);
  $('day').scrollIntoView({behavior: REDUCED ? 'auto' : 'smooth', block: 'start'});
});
$('seg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const w = DAYS[sel].w, was = wStatus(w);
  S.weeks[w] = b.dataset.s; save(); haptic();
  renderStats(); renderWeek(); renderWeeks();
  if (b.dataset.s === 'خلص' && was !== 'خلص') { confetti(b); toast(`الأسبوع ${w} خلص. عاش!`); }
});
$('weeks').addEventListener('click', e => {
  const b = e.target.closest('.go'); if (!b) return;
  const w = +b.dataset.w;
  go(TODAY >= (w - 1) * 7 && TODAY < w * 7 ? TODAY : (w - 1) * 7);
  $('day').scrollIntoView({behavior: REDUCED ? 'auto' : 'smooth', block: 'start'});
});

/* ===== نسخة احتياطية ===== */
$('exp').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(S, null, 2)], {type: 'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ai-plan-backup-${keyOf(new Date())}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('النسخة نزلت');
});
$('imp').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const d = norm(JSON.parse(await f.text()));
    S = d; localStorage.setItem(KEY, JSON.stringify(S));
    renderAll(true); toast('رجّعت بياناتك ✓');
  } catch (err) { toast('الملف ده مش نسخة صحيحة'); }
  e.target.value = '';
});
$('reset').addEventListener('click', () => { $('dlgText').textContent = 'هتمسح كل الساعات والملاحظات وحالات الأسابيع. نزّلت نسخة الأول؟'; $('dlg').showModal(); });
$('dlgNo').addEventListener('click', () => $('dlg').close());
$('dlgYes').addEventListener('click', () => { S = norm(null); try { localStorage.removeItem(KEY); } catch (e) {} $('dlg').close(); renderAll(true); toast('اتمسح كل حاجة'); });

/* ===== تسطيب الابليكيشن ===== */
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('install').hidden = false; });
$('install').addEventListener('click', async () => {
  if (!deferred) return;
  deferred.prompt();
  await deferred.userChoice.catch(() => {});
  deferred = null; $('install').hidden = true;
});
addEventListener('appinstalled', () => { $('install').hidden = true; toast('اتسطّب ✓'); });
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

/* لو الابليكيشن فضل مفتوح لحد اليوم اللي بعده */
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  const t = todayIndex();
  if (t !== TODAY) { const wasToday = sel === TODAY; TODAY = t; if (wasToday) sel = Math.min(Math.max(TODAY, 0), N - 1); gridBuilt = false; renderAll(true); }
});

renderAll(false);
}
