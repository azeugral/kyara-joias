(() => {
  const K = window.KYARA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = Object.fromEntries(K.produtos.map(p => [p.id, p]));
  const CAT = Object.fromEntries(K.cats.map(c => [c.id, c.nome]));
  const brl = n => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const parc = n => '3x de ' + (n / 3).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) + ' sem juros';
  const menor = p => Math.min(...p.v.map(v => v.p));
  const preco = p => (p.v.length > 1 ? 'a partir de ' : '') + brl(menor(p));
  const foto = (id, m) => `img/p/${id}${m ? '-m' : ''}.webp`;

  /* ---------- sacola (guardada só neste navegador) ---------- */
  const tEl = $('[data-toast]');
  let sac = [];
  try { sac = JSON.parse(localStorage.getItem('kyara-sacola') || '[]').filter(i => P[i.id] && P[i.id].v[i.vi]); } catch (e) { sac = []; }
  const salva = () => { try { localStorage.setItem('kyara-sacola', JSON.stringify(sac)); } catch (e) {} };
  const total = () => sac.reduce((t, i) => t + P[i.id].v[i.vi].p * i.q, 0);
  function add(id, vi = 0, q = 1, quieto) {
    const it = sac.find(i => i.id === id && i.vi === vi);
    it ? it.q += q : sac.push({ id, vi, q });
    salva(); desenhaSacola();
    if (!quieto) toast(`${P[id].nome} na sacola.`);
  }
  const qtdEl = $('[data-qtd]');
  function desenhaSacola() {
    const n = sac.reduce((t, i) => t + i.q, 0); qtdEl.textContent = n;
    $('[data-s-vazia]').hidden = !!sac.length; $('[data-s-form]').hidden = !sac.length;
    $('[data-s-total]').textContent = brl(total());
    $('[data-s-itens]').innerHTML = sac.map((i, k) => {
      const p = P[i.id], v = p.v[i.vi];
      return `<div class="s-item"><span class="moldura"><img src="${foto(p.id, 1)}" alt="" width="520" height="650"></span>
        <div><b>${p.nome}</b><small>${v.n}${v.cod ? ' · ' + v.cod : ''}</small><small>${brl(v.p)}</small></div>
        <div class="s-dir"><div class="qtd"><button type="button" data-sq="${k}" data-d="-1" aria-label="Menos">−</button><output>${i.q}</output><button type="button" data-sq="${k}" data-d="1" aria-label="Mais">+</button></div>
        <button type="button" class="rm" data-rm="${k}">Remover</button></div></div>`;
    }).join('');
  }
  $('[data-s-itens]').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.rm != null) sac.splice(+b.dataset.rm, 1);
    if (b.dataset.sq != null) { const i = sac[+b.dataset.sq]; i.q += +b.dataset.d; if (i.q < 1) sac.splice(+b.dataset.sq, 1); }
    salva(); desenhaSacola();
  });
  const sacEl = $('[data-sacola]');
  let ultimoFoco;
  const abreSacola = () => { tEl.hidden = true; ultimoFoco = document.activeElement; sacEl.hidden = false; document.body.style.overflow = 'hidden'; $('.s-cab .m-x').focus(); };
  const fechaSacola = () => { sacEl.hidden = true; document.body.style.overflow = ''; ultimoFoco && ultimoFoco.focus && ultimoFoco.focus(); };
  $('[data-abre-sacola]').addEventListener('click', abreSacola);
  $$('[data-fecha-s]').forEach(b => b.addEventListener('click', fechaSacola));

  /* checkout: monta a mensagem e abre o WhatsApp */
  const form = $('[data-s-form]');
  form.addEventListener('change', () => { $('[data-cep]').hidden = form.entrega.value !== 'Envio pelos Correios'; });
  function mensagem(itens, dados) {
    const l = ['Olá, Kyara! Quero fazer este pedido:', ''];
    let t = 0;
    itens.forEach(i => { const p = P[i.id], v = p.v[i.vi]; t += v.p * i.q;
      l.push(`• ${i.q}x *${p.nome}* (${v.n}${v.cod ? ', ' + v.cod : ''}): ${brl(v.p * i.q)}`); });
    l.push('', `*Subtotal:* ${brl(t)}`);
    if (dados) {
      l.push('', `*Nome:* ${dados.nome}`, `*Entrega:* ${dados.entrega}${dados.cep ? ' (CEP ' + dados.cep + ')' : ''}`, `*Pagamento:* ${dados.pag}`);
      if (dados.presente) l.push('*É para presente*');
    }
    l.push('', '(pedido enviado pelo site)');
    return l.join('\n');
  }
  const abreWa = txt => window.open(`https://wa.me/${K.whats || ''}?text=${encodeURIComponent(txt)}`, '_blank', 'noopener');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome = form.nome.value.trim(), err = $('.erro', form);
    err.hidden = !!nome; if (!nome) { form.nome.focus(); return; }
    const cep = form.entrega.value === 'Envio pelos Correios' ? form.cep.value.trim() : '';
    abreWa(mensagem(sac, { nome, entrega: form.entrega.value, cep, pag: form.pag.value, presente: form.presente.checked }));
  });
  form.cep.addEventListener('input', () => { let v = form.cep.value.replace(/\D/g, '').slice(0, 8); form.cep.value = v.length > 5 ? v.slice(0, 5) + '-' + v.slice(5) : v; });

  /* ---------- toast ---------- */
  let tT;
  function toast(txt) {
    tEl.innerHTML = `<span>${txt}</span><button type="button">Ver sacola</button>`; tEl.hidden = false;
    $('button', tEl).onclick = () => { tEl.hidden = true; abreSacola(); };
    clearTimeout(tT); tT = setTimeout(() => tEl.hidden = true, 3400);
  }

  /* ---------- modal da joia ---------- */
  const mEl = $('[data-modal]'); let mP, mV = 0, mQ = 1;
  function abre(id) {
    mP = P[id]; mV = 0; mQ = 1; ultimoFoco = document.activeElement;
    $('[data-m-img]').src = foto(id); $('[data-m-img]').alt = mP.nome;
    $('[data-m-cat]').textContent = CAT[mP.cat]; $('[data-m-nome]').textContent = mP.nome; $('[data-m-desc]').textContent = mP.desc;
    const par = $('[data-m-par]');
    par.hidden = !mP.par;
    if (mP.par) { par.innerHTML = `Combina com: <button type="button">${P[mP.par].nome}</button>`; $('button', par).onclick = () => abre(mP.par); }
    desenhaM(); mEl.hidden = false; document.body.style.overflow = 'hidden'; $('.m-x', mEl).focus();
  }
  function desenhaM() {
    const v = mP.v[mV];
    $('[data-m-cod]').textContent = v.cod ? 'Código ' + v.cod : '';
    $('[data-m-preco]').textContent = brl(v.p); $('[data-m-parc]').textContent = parc(v.p); $('[data-m-q]').textContent = mQ;
    const mv = $('[data-m-var]'); mv.hidden = mP.v.length < 2;
    mv.innerHTML = mP.v.map((x, i) => `<button type="button" role="radio" aria-checked="${i === mV}" data-vi="${i}">${x.n}</button>`).join('');
  }
  $('[data-m-var]').addEventListener('click', e => { const b = e.target.closest('[data-vi]'); if (b) { mV = +b.dataset.vi; desenhaM(); } });
  $('[data-m-menos]').onclick = () => { mQ = Math.max(1, mQ - 1); desenhaM(); };
  $('[data-m-mais]').onclick = () => { mQ++; desenhaM(); };
  const fechaM = () => { mEl.hidden = true; document.body.style.overflow = ''; ultimoFoco && ultimoFoco.focus && ultimoFoco.focus(); };
  $$('[data-fecha]', mEl).forEach(b => b.addEventListener('click', fechaM));
  $('[data-m-add]').onclick = () => { add(mP.id, mV, mQ); fechaM(); };
  $('[data-m-ja]').onclick = () => abreWa(mensagem([{ id: mP.id, vi: mV, q: mQ }]));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!mEl.hidden) fechaM(); else if (!sacEl.hidden) fechaSacola(); } });

  /* ---------- hero: bandeja 3x3 ---------- */
  const dest = K.produtos.filter(p => p.dest).sort((a, b) => a.dest - b.dest).slice(0, 9);
  const band = $('[data-bandeja]'), sel = $('.h-sel');
  band.innerHTML = dest.map((p, i) => `<button type="button" class="slot" role="option" aria-selected="false" data-i="${i}" aria-label="${p.nome}"><img src="img/c/${p.id}.webp" alt="" width="560" height="560"></button>`).join('');
  let hi = 0, hT, pausa = false;
  function mostra(i, anima) {
    hi = i; const p = dest[i];
    $$('.slot', band).forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-selected', k === i); });
    const pinta = () => {
      $('[data-f-cat]').textContent = CAT[p.cat]; $('[data-f-nome]').textContent = p.nome;
      $('[data-f-cod]').textContent = p.v.map(v => v.cod).filter(Boolean).join(' · ');
      $('[data-f-preco]').textContent = preco(p); $('[data-f-parc]').textContent = parc(menor(p));
      sel.classList.remove('troca');
    };
    if (anima) { sel.classList.add('troca'); setTimeout(pinta, 280); } else pinta();
  }
  const ciclo = () => { clearInterval(hT); hT = setInterval(() => { if (!pausa && !document.hidden) mostra((hi + 1) % dest.length, true); }, 3200); };
  band.addEventListener('mouseover', e => { const s = e.target.closest('.slot'); if (s && +s.dataset.i !== hi) mostra(+s.dataset.i, true); pausa = true; });
  band.addEventListener('mouseleave', () => { pausa = false; ciclo(); });
  band.addEventListener('click', e => { const s = e.target.closest('.slot'); if (!s) return; const i = +s.dataset.i;
    if (i === hi && matchMedia('(hover:hover)').matches) return abre(dest[i].id);
    if (i === hi) return abre(dest[i].id); mostra(i, true); pausa = true; });
  $('[data-f-add]').onclick = () => add(dest[hi].id, 0);
  $('[data-f-ver]').onclick = () => abre(dest[hi].id);
  mostra(0); ciclo();

  /* ---------- categorias ---------- */
  $('[data-cat-tiles]').innerHTML = K.cats.map(c => `<a class="cat" href="#loja" data-cat-link="${c.id}"><span class="cat-f"><img src="img/c/${c.capa}.webp" alt="" width="560" height="560"></span><b>${c.nome}</b></a>`).join('');

  /* ---------- loja ---------- */
  let fCat = 'todas', ord = 'dest';
  const vSel = {};
  $('[data-cats]').innerHTML = [['todas', 'Todas'], ...K.cats.map(c => [c.id, c.nome])].map(([id, n]) => `<button type="button" role="tab" aria-selected="${id === fCat}" data-c="${id}">${n}</button>`).join('');
  function vitrine() {
    let l = K.produtos.filter(p => fCat === 'todas' || p.cat === fCat);
    if (ord === 'menor') l = [...l].sort((a, b) => menor(a) - menor(b));
    if (ord === 'maior') l = [...l].sort((a, b) => menor(b) - menor(a));
    $('[data-vitrine]').innerHTML = l.map(p => {
      const vi = vSel[p.id] || 0, v = p.v[vi];
      return `<article class="card rev" data-id="${p.id}">
        <figure class="card-f" data-ver>${p.dest && p.dest <= 3 ? '<span class="card-tag">Destaque</span>' : ''}<img src="${foto(p.id, 1)}" alt="${p.nome}" width="520" height="650"></figure>
        <div class="card-i"><h3 data-ver>${p.nome}</h3><p class="f-cod">${v.cod || '&nbsp;'}</p>
          <div class="card-p"><b>${brl(v.p)}</b><small>${parc(v.p)}</small></div>
          ${p.v.length > 1 ? `<div class="card-v" role="radiogroup" aria-label="Tamanho">${p.v.map((x, i) => `<button type="button" role="radio" aria-checked="${i === vi}" data-vi="${i}">${x.n}</button>`).join('')}</div>` : ''}
          <button type="button" class="btn btn-linha" data-add>Adicionar<span class="dk">&nbsp;à sacola</span></button></div></article>`;
    }).join('');
    observa();
  }
  $('[data-cats]').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { fCat = b.dataset.c; $$('[data-c]').forEach(x => x.setAttribute('aria-selected', x === b)); vitrine(); } });
  $('[data-ord]').addEventListener('change', e => { ord = e.target.value; vitrine(); });
  $('[data-vitrine]').addEventListener('click', e => {
    const card = e.target.closest('.card'); if (!card) return; const id = card.dataset.id;
    const vb = e.target.closest('[data-vi]');
    if (vb) { vSel[id] = +vb.dataset.vi; const p = P[id], v = p.v[vSel[id]];
      $$('[data-vi]', card).forEach(x => x.setAttribute('aria-checked', x === vb));
      $('.f-cod', card).textContent = v.cod; $('.card-p b', card).textContent = brl(v.p); $('.card-p small', card).textContent = parc(v.p); return; }
    if (e.target.closest('[data-add]')) return add(id, vSel[id] || 0);
    if (e.target.closest('[data-ver]')) abre(id);
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-cat-link]'); if (!a) return;
    const c = a.dataset.catLink; fCat = c; $$('[data-c]').forEach(x => x.setAttribute('aria-selected', x.dataset.c === c)); vitrine();
    const mp = $('[data-menu-p]'); if (!mp.hidden) { mp.hidden = true; $('[data-menu]').setAttribute('aria-expanded', false); }
    if (!sacEl.hidden) fechaSacola();
  });

  /* conjunto */
  $$('[data-preco-de]').forEach(el => el.textContent = brl(menor(P[el.dataset.precoDe])));
  $$('[data-abre]').forEach(b => b.addEventListener('click', () => abre(b.dataset.abre)));
  $('[data-add-conjunto]').onclick = () => { add('colar-veneziana', 0, 1, 1); add('brinco-redondo', 0, 1, 1); toast('Conjunto na sacola.'); };

  /* menu celular */
  $('[data-menu]').addEventListener('click', e => { const mp = $('[data-menu-p]'); mp.hidden = !mp.hidden; e.currentTarget.setAttribute('aria-expanded', !mp.hidden); });

  /* entrada ao rolar */
  let io;
  function observa() {
    if (!('IntersectionObserver' in window)) return $$('.rev').forEach(x => x.classList.add('in'));
    io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rev:not(.in)').forEach(x => io.observe(x));
  }
  vitrine(); desenhaSacola(); observa();
})();

/* logo do menu só aparece quando a assinatura do hero já saiu da tela (não repete) */
(() => {
  const nav = document.querySelector('[data-nav]'), hl = document.querySelector('.h-logo');
  if (!nav || !hl) return;
  if (!('IntersectionObserver' in window)) return nav.classList.add('com-marca');
  new IntersectionObserver(([e]) => nav.classList.toggle('com-marca', !e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '-70px 0px 0px 0px' }).observe(hl);
})();
