// Планувальник розвитку PC: журнал досвіду під особистим паролем, покупки за цінами базової книги [с. 151].
// Сайт нічого не зберігає на сервері: гравець складає заявку й надсилає її Оповідачу.
(() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ladder = (from, extra, mult) => { let c = 0; for (let l = from + 1; l <= from + extra; l++) c += l * mult; return c; };
  const dots = (base, extra, max) => '<span class="dots">' + '<i class="f"></i>'.repeat(base) + '<i class="f n"></i>'.repeat(extra) + '<i></i>'.repeat(Math.max(0, max - base - extra)) + '</span>';
  // Іконки дисциплін — офіційні символи WoD (tools/build_wod_assets.py)
  const DISC_ICO = { 'Анімалізм': 'animalism', 'Ауспекс': 'auspex', 'Домінування': 'dominate', 'Затьмарення': 'obfuscate', 'Могутність': 'potence',
    'Перетворення': 'protean', 'Присутність': 'presence', 'Стійкість': 'fortitude', 'Стрімкість': 'celerity', 'Чари Крові': 'blood-sorcery' };
  // Іконки категорій переваг — Lucide (ISC), https://lucide.dev
  const ADV_ICO = { "Прихисток": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "Ресурси": "<path d=\"M13.744 17.736a6 6 0 1 1-7.48-7.48\" /> <path d=\"M15 6h1v4\" /> <path d=\"m6.134 14.768.866-.5 2 3.464\" /> <circle cx=\"16\" cy=\"8\" r=\"6\" />", "Контакти": "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" />", "Союзники": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /> <path d=\"m21 3 1 11h-2\" /> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /> <path d=\"M3 4h8\" />", "Вплив": "<path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" />", "Статус": "<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\" /> <path d=\"M5 21h14\" />", "Слава": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />", "Зовнішність": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />", "Знання мов": "<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />", "Отара": "<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05\" /> <path d=\"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />", "Харчування": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\" />", "Маска": "<path d=\"M18 11c-1.5 0-2.5.5-3 2\" /> <path d=\"M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z\" /> <path d=\"M6 11c1.5 0 2.5.5 3 2\" />", "Мавла": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "Старизна": "<path d=\"M5 22h14\" /> <path d=\"M5 2h14\" /> <path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\" /> <path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\" />", "Послідовники": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />", "Пута": "<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" /> <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" /> <path d=\"m9 15 6-6\" />", "Мітичні": "<path d=\"M18 5h4\" /> <path d=\"M20 3v4\" /> <path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "Вживання речовин": "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7\" /> <path d=\"m8.5 8.5 7 7\" />" };
  const advIco = (cat) => ADV_ICO[cat] ? `<svg class="adv-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ADV_ICO[cat]}</svg>` : '';
  const discIco = (n) => DISC_ICO[n] ? `<img class="disc-ico" src="img/wod/disc-${DISC_ICO[n]}.png" alt="">` : '';
  const emptyPlan = () => ({ attrs: {}, skills: {}, discs: {}, bp: 0, specs: [], advs: [], note: '' });

  function setup(box) {
    const name = box.dataset.name;
    const D = JSON.parse(box.querySelector('.dev-data').textContent);
    const V = JSON.parse(box.querySelector('.dev-vault').textContent);
    const panel = box.querySelector('.dev-panel');
    const btn = box.querySelector('.dev-open');
    const PW_KEY = 'chron-xp:' + location.pathname + ':' + name;
    const PLAN_KEY = 'chron-plan:' + location.pathname + ':' + name;
    let J = null;
    let plan;
    try { plan = Object.assign(emptyPlan(), JSON.parse(localStorage.getItem(PLAN_KEY)) || {}); } catch (e) { plan = emptyPlan(); }
    const save = () => { try { localStorage.setItem(PLAN_KEY, JSON.stringify(plan)); } catch (e) { /* ignore */ } };

    const attrBase = (n) => { for (const [, list] of D.attrs) for (const [k, v] of list) if (k === n) return v; return 0; };
    const skillBase = (n) => { for (const [, list] of D.skills) for (const [k, v] of list) if (k === n) return v; return 0; };
    const discBase = (n) => (D.discs.find(([k]) => k === n) || [n, 0])[1];
    const discRate = (n) => (D.caitiff ? 6 : D.clanDiscs.includes(n) ? 5 : 7);
    const discNames = () => D.discs.map(([k]) => k).concat(Object.keys(plan.discs).filter((k) => !discBase(k)));

    function items() {
      const out = [];
      Object.entries(plan.attrs).forEach(([n, x]) => x && out.push({ what: `${n} ${attrBase(n)} → ${attrBase(n) + x}`, cost: ladder(attrBase(n), x, 5) }));
      Object.entries(plan.skills).forEach(([n, x]) => x && out.push({ what: `${n} ${skillBase(n)} → ${skillBase(n) + x}`, cost: ladder(skillBase(n), x, 3) }));
      Object.entries(plan.discs).forEach(([n, x]) => {
        if (!x) return;
        const b = discBase(n);
        const flags = ['силу кожного нового рівня обрати з Оповідачем'];
        if (!b && !D.caitiff && !D.clanDiscs.includes(n)) flags.unshift('нова позакланова дисципліна: треба скуштувати Крові того, хто нею володіє [с. 244]');
        if (n === 'Чари Крові') flags.unshift('Чари Крові: потрібен учитель [с. 277]');
        out.push({ what: `${n} ${b} → ${b + x}`, cost: ladder(b, x, discRate(n)), flags });
      });
      if (plan.bp) out.push({ what: `Сила Крові ${D.bp} → ${D.bp + plan.bp}`, cost: ladder(D.bp, plan.bp, 10) });
      plan.specs.forEach((s) => out.push({ what: `Спеціалізація: ${s.skill} (${s.text})`, cost: 3 }));
      plan.advs.forEach((a) => out.push({ what: `Перевага: ${a.raise ? a.text : a.text + ' ' + '•'.repeat(a.dots)}`, cost: 3 * a.dots, flags: ['узгодити з Оповідачем'] }));
      return out;
    }
    const total = () => items().reduce((s, i) => s + i.cost, 0);

    function row(kind, n, base, extra, max, next) {
      const left = J.left - total();
      const canAdd = base + extra < max && next <= left;
      const tip = base + extra >= max ? 'Максимум' : next > left ? 'Не вистачає досвіду' : `Наступна крапка: ${next} XP`;
      const ico = kind === 'discs' ? discIco(n) : '';
      return `<div class="dev-row${extra ? ' on' : ''}"><span class="dev-n">${ico}${esc(n)}</span>${dots(base, extra, max)}
        <span class="dev-ctl"><button type="button" data-k="${kind}" data-n="${esc(n)}" data-d="-1" ${extra ? '' : 'disabled'} aria-label="Прибрати">−</button>
        <button type="button" class="plus" data-k="${kind}" data-n="${esc(n)}" data-d="1" ${canAdd ? '' : 'disabled'} title="${tip}">+${base + extra < max ? ' ' + next : ''}</button></span></div>`;
    }

    function render() {
      const spentNow = total();
      const left = J.left - spentNow;
      const its = items();
      const log = J.log.map((r) => `<tr><td>${esc(r.when)}</td><td class="${r.xp > 0 ? 'plus' : 'minus'}">${r.xp > 0 ? '+' : '−'}${Math.abs(r.xp)}</td><td>${esc(r.what)}</td></tr>`).join('');
      const attrs = D.attrs.map(([g, list]) => `<div class="dev-col"><h4>${esc(g)}</h4>${list.map(([n, b]) => row('attrs', n, b, plan.attrs[n] || 0, 5, (b + (plan.attrs[n] || 0) + 1) * 5)).join('')}</div>`).join('');
      const skills = D.skills.map(([g, list]) => `<div class="dev-col"><h4>${esc(g)}</h4>${list.map(([n, b]) => row('skills', n, b, plan.skills[n] || 0, 5, (b + (plan.skills[n] || 0) + 1) * 3)).join('')}</div>`).join('');
      const discs = discNames().map((n) => { const b = discBase(n); const x = plan.discs[n] || 0; return row('discs', n, b, x, 5, (b + x + 1) * discRate(n)); }).join('');
      const newDiscs = D.allDiscs.filter((n) => !discNames().includes(n));
      const withDots = D.skills.flatMap(([, l]) => l).map(([n]) => n).filter((n) => skillBase(n) + (plan.skills[n] || 0) > 0);
      panel.innerHTML = `
        <div class="dev-head">
          <div class="dev-bal"><b>${left}</b><span>XP залишиться</span></div>
          <div class="dev-sum">Зароблено <b>${J.earned}</b> · витрачено <b>${J.spent}</b> · доступно <b>${J.left}</b>${spentNow ? ` · у кошику <b>${spentNow}</b>` : ''}</div>
          <button type="button" class="dev-lock" title="Сховати журнал і забути пароль на цьому пристрої">Вийти</button>
        </div>
        <details class="dev-log"><summary>Журнал досвіду (${J.log.length})</summary><table>${log || '<tr><td>Записів ще немає</td></tr>'}</table></details>
        <p class="dev-hint">Ціни: атрибут — новий рівень × 5, навичка — × 3, кланова дисципліна — × 5, позакланова — × 7${D.caitiff ? ', каїтифська — × 6' : ''}, спеціалізація — 3, перевага — 3 за крапку, Сила Крові — × 10 [с. 151]. Рівні не пропускаються.</p>
        <h3>Атрибути</h3><div class="dev-grid">${attrs}</div>
        <h3>Навички</h3><div class="dev-grid">${skills}</div>
        <h3>Дисципліни</h3><div class="dev-list">${discs}
          ${newDiscs.length ? `<details class="dev-other dev-newdiscs"><summary>＋ Нова дисципліна</summary><div class="disc-pick">${newDiscs.map((n) => `<button type="button" class="disc-btn" data-newdisc="${esc(n)}" ${discRate(n) > left ? 'disabled' : ''}>${discIco(n)}<span>${esc(n)}</span><small>${discRate(n)} XP</small></button>`).join('')}</div></details>` : ''}</div>
        <h3>Сила Крові</h3><div class="dev-list">${row('bp', 'Сила Крові', D.bp, plan.bp, D.bpMax, (D.bp + plan.bp + 1) * 10)}</div>
        <h3>Спеціалізації</h3>
        <div class="dev-list">${plan.specs.map((s, i) => `<div class="dev-row on"><span class="dev-n">${esc(s.skill)}: ${esc(s.text)}</span><span class="dev-ctl"><button type="button" data-del="specs" data-i="${i}">−</button> <span class="dev-c">3</span></span></div>`).join('')}
          <form class="dev-add dev-spec"><select required><option value="">навичка…</option>${withDots.map((n) => `<option>${esc(n)}</option>`).join('')}</select><input required placeholder="спеціалізація"><button ${left >= 3 ? '' : 'disabled'}>+ 3</button></form></div>
        <h3>Переваги</h3>
        <div class="dev-list">${plan.advs.map((a, i) => `<div class="dev-row on"><span class="dev-n">${esc(a.text)}${a.raise ? '' : ' ' + '•'.repeat(a.dots)}</span><span class="dev-ctl"><button type="button" data-del="advs" data-i="${i}">−</button> <span class="dev-c">${a.dots * 3}</span></span></div>`).join('')}
          <button type="button" class="dev-pick">＋ Обрати перевагу з переліку</button>
          <details class="dev-other"><summary>Аркуш історії чи щось поза переліком</summary>
          <form class="dev-add dev-adv"><input required placeholder="наприклад: «Високий клан» — «Павич»"><select>${[1, 2, 3, 4, 5].map((d) => `<option value="${d}">${'•'.repeat(d)}</option>`).join('')}</select><button ${left >= 3 ? '' : 'disabled'}>+</button></form></details></div>
        <div class="dev-cart">
          <h3>Заявка</h3>
          ${its.length ? `<ul>${its.map((i) => `<li><span>${esc(i.what)}${(i.flags || []).map((f) => `<em>⚠ ${esc(f)}</em>`).join('')}</span><b>${i.cost}</b></li>`).join('')}</ul><p class="dev-total">Разом <b>${spentNow}</b> XP · залишиться <b>${left}</b></p>` : '<p class="dev-empty">Натисніть «+» біля риси, щоб додати її до заявки.</p>'}
          <textarea class="dev-note" placeholder="Як це пояснюється в історії? (для Оповідача)">${esc(plan.note)}</textarea>
          <div class="dev-actions"><button type="button" class="dev-copy" ${its.length ? '' : 'disabled'}>Скопіювати заявку</button><button type="button" class="dev-reset" ${its.length ? '' : 'disabled'}>Очистити</button><span class="dev-msg" role="status"></span></div>
          <p class="dev-hint">Покупка діє, коли Оповідач її затвердить і внесе в журнал. План зберігається лише на цьому пристрої.</p>
        </div>`;
    }

    function request() {
      const its = items();
      return [`Заявка на розвиток — ${name}`, `Доступно: ${J.left} XP`, '',
        ...its.map((i) => `• ${i.what} — ${i.cost} XP${(i.flags || []).map((f) => `\n   ⚠ ${f}`).join('')}`),
        '', `Разом: ${total()} XP · залишиться ${J.left - total()} XP`,
        plan.note.trim() ? `\nВ історії: ${plan.note.trim()}` : ''].join('\n').trim();
    }

    panel.addEventListener('click', async (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.k) {
        const d = +b.dataset.d, k = b.dataset.k, n = b.dataset.n;
        if (k === 'bp') plan.bp = Math.max(0, plan.bp + d);
        else { plan[k][n] = Math.max(0, (plan[k][n] || 0) + d); if (!plan[k][n]) delete plan[k][n]; }
        // Спеціалізація без крапок у навичці недійсна
        plan.specs = plan.specs.filter((s) => skillBase(s.skill) + (plan.skills[s.skill] || 0) > 0);
      } else if (b.dataset.newdisc) { plan.discs[b.dataset.newdisc] = 1; }
      else if (b.classList.contains('dev-pick')) { openPicker(); return; }
      else if (b.dataset.del) plan[b.dataset.del].splice(+b.dataset.i, 1);
      else if (b.classList.contains('dev-reset')) { plan = Object.assign(emptyPlan(), { note: plan.note }); }
      else if (b.classList.contains('dev-copy')) {
        const text = request();
        const msg = panel.querySelector('.dev-msg');
        try { await navigator.clipboard.writeText(text); msg.textContent = 'Скопійовано — надішліть Оповідачу'; }
        catch (err) { window.prompt('Скопіюйте заявку:', text); }
        setTimeout(() => { msg.textContent = ''; }, 3000);
        return;
      } else if (b.classList.contains('dev-lock')) {
        localStorage.removeItem(PW_KEY);
        J = null; panel.hidden = true; panel.innerHTML = ''; btn.hidden = false;
        return;
      } else return;
      save(); render();
    });
    panel.addEventListener('input', (e) => { if (e.target.classList.contains('dev-note')) { plan.note = e.target.value; save(); } });
    panel.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.target;
      const isSpec = f.classList.contains('dev-spec');
      const cost = isSpec ? 3 : 3 * +f.querySelector('select').value;
      if (cost > J.left - total()) { f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); return; }
      if (isSpec) plan.specs.push({ skill: f.querySelector('select').value, text: f.querySelector('input').value.trim() });
      else plan.advs.push({ text: f.querySelector('input').value.trim(), dots: +f.querySelector('select').value });
      save(); render();
    });

    // ── Перелік переваг (чесноти й надбання з js/data/advantages.js) ──
    const KIND = { background: 'Надбання', merit: 'Чесноти' };
    const baseName = (label) => label.replace(/\s*\(.*?\)/g, '').trim();
    let dlg = null;
    let opts = [];

    function advOptions(a, left) {
      const owned = (D.advs || []).filter(([label]) => baseName(label) === a.name);
      const out = [];
      owned.forEach(([label, od, detail]) => {
        a.dots.filter((l) => l > od).forEach((l) => out.push({
          label: `${detail ? esc(detail.split(/[,;]/)[0]) + ': ' : ''}${'•'.repeat(od)} → ${'•'.repeat(l)}`,
          cost: (l - od) * 3, dots: l - od, text: `${label} ${'•'.repeat(od)} → ${'•'.repeat(l)}${detail ? ' (' + detail.split(/[,;]/)[0] + ')' : ''}`, raise: true,
        }));
      });
      if (!owned.length || a.multi) {
        a.dots.forEach((l) => out.push({ label: (owned.length ? 'нова ' : '') + '•'.repeat(l), cost: l * 3, dots: l, text: a.name }));
      }
      return out.map((o) => Object.assign(o, { ok: o.cost <= left }));
    }

    function openPicker() {
      const all = ((window.VTM && window.VTM.advantages) || []).filter((a) => KIND[a.kind] && !(a.forbidClans || []).includes(D.clanId));
      if (!all.length) { alert('Перелік переваг не завантажився — оновіть сторінку.'); return; }
      const ownedGroups = new Set(all.filter((a) => a.group && (D.advs || []).some(([l]) => baseName(l) === a.name)).map((a) => a.group));
      const left = J.left - total();
      opts = [];
      const card = (a) => {
        const os = advOptions(a, left);
        if (!os.length || (a.group && ownedGroups.has(a.group) && !(D.advs || []).some(([l]) => baseName(l) === a.name))) return '';
        const chips = os.map((o) => { opts.push(o); return `<button type="button" class="chip${o.raise ? ' raise' : ''}" data-o="${opts.length - 1}" ${o.ok ? '' : 'disabled'}>${o.label} <b>${o.cost}</b></button>`; }).join('');
        const own = (D.advs || []).filter(([l]) => baseName(l) === a.name).map(([l, d]) => `${esc(l)} ${'•'.repeat(d)}`).join(', ');
        return `<div class="adv" data-t="${esc((a.name + ' ' + a.short + ' ' + a.cat).toLowerCase())}">
          <div class="adv-h"><b>${esc(a.name)}</b>${own ? `<span class="adv-own">у вас: ${own}</span>` : ''}</div>
          <p>${esc(a.short)}</p>${a.note ? `<input class="adv-note" placeholder="${esc(a.note)}">` : ''}<div class="chips">${chips}</div></div>`;
      };
      const groups = {};
      all.forEach((a) => { const k = KIND[a.kind] + ' · ' + a.cat; (groups[k] = groups[k] || []).push(a); });
      const order = Object.keys(groups).sort((x, y) => (x.startsWith('Надбання') ? 0 : 1) - (y.startsWith('Надбання') ? 0 : 1));
      const body = order.map((k) => { const c = groups[k].map(card).join(''); return c ? `<section class="adv-cat"><h4>${advIco(k.split(' · ')[1])}${esc(k)}</h4>${c}</section>` : ''; }).join('');
      if (!dlg) {
        dlg = document.createElement('dialog');
        dlg.className = 'dev-dlg';
        document.body.appendChild(dlg);
        dlg.addEventListener('click', (e) => {
          if (e.target === dlg || e.target.closest('.dlg-close')) { dlg.close(); return; }
          const chip = e.target.closest('.chip');
          if (!chip) return;
          const o = opts[+chip.dataset.o];
          const note = chip.closest('.adv').querySelector('.adv-note');
          const detail = note && note.value.trim();
          if (note && !o.raise && !detail) { note.focus(); note.classList.remove('shake'); void note.offsetWidth; note.classList.add('shake'); return; }
          plan.advs.push({ text: o.text + (detail && !o.raise ? ' — ' + detail : ''), dots: o.dots, raise: !!o.raise });
          save(); dlg.close(); render();
        });
        dlg.addEventListener('input', (e) => {
          if (!e.target.classList.contains('dlg-search')) return;
          const q = e.target.value.trim().toLowerCase();
          dlg.querySelectorAll('.adv').forEach((c) => { c.hidden = q && !c.dataset.t.includes(q); });
          dlg.querySelectorAll('.adv-cat').forEach((c) => { c.hidden = !c.querySelector('.adv:not([hidden])'); });
        });
      }
      dlg.innerHTML = `<div class="dlg-head"><b>Переваги</b><span>доступно ${left} XP · 3 XP за крапку [с. 151]${left < 3 ? ' · <em>зараз вистачає лише на перегляд</em>' : ''}</span>
          <button type="button" class="dlg-close" aria-label="Закрити">✕</button></div>
        <input class="dlg-search" type="search" placeholder="Пошук: контакти, ресурси, мова…">
        <div class="dlg-body">${body}</div>
        <p class="dev-hint">Опис — стисло за базовою книгою [с. 179–194]. Покупку переваги погоджують з Оповідачем.</p>`;
      dlg.showModal();
      dlg.querySelector('.dlg-search').focus();
    }

    async function unlock(pw, keep) {
      J = JSON.parse(await window.chronDecrypt(V, pw));
      if (keep) try { localStorage.setItem(PW_KEY, pw); } catch (e) { /* ignore */ }
      btn.hidden = true; panel.hidden = false; render();
      panel.classList.remove('enter'); void panel.offsetWidth; panel.classList.add('enter');
    }

    btn.addEventListener('click', async () => {
      const saved = localStorage.getItem(PW_KEY);
      if (saved) { try { await unlock(saved, false); return; } catch (e) { localStorage.removeItem(PW_KEY); } }
      panel.hidden = false;
      panel.innerHTML = `<form class="dev-auth"><p>Журнал досвіду — особистий. Введіть пароль, який ${esc(name)} отримує від Оповідача.</p>
        <input type="password" placeholder="Особистий пароль" autocomplete="off">
        <label class="remember"><input type="checkbox" checked> Запам'ятати на цьому пристрої</label>
        <button>Відкрити</button><p class="err" hidden>Неправильний пароль.</p></form>`;
      const f = panel.querySelector('form');
      f.querySelector('input').focus();
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        try { await unlock(f.querySelector('input[type=password]').value, f.querySelector('input[type=checkbox]').checked); }
        catch (err) { f.querySelector('.err').hidden = false; f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); }
      });
    });
  }

  window.devWire = (root) => root.querySelectorAll('.dev').forEach(setup);
})();
