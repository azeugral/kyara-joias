/* Kyara, versão ligada à Nuvemshop: o site mostra catálogo, preço e estoque (só leitura);
   sacola, frete e pagamento ficam na loja Nuvemshop dela. Dados: window.NUVEMSHOP (js/loja-ns.js ou LRGZ Hub). */
(() => {
  const NS = window.NUVEMSHOP, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const brl = n => 'R$ ' + (+n).toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const PARC = +NS.store.installments || 1;
  const parc = n => PARC > 1 ? PARC + 'x de ' + (n / PARC).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) + ' sem juros' : 'no Pix, cartão ou boleto';

  /* joia sem foto ou sem variação não entra no site; categoria vazia some */
  NS.products = (NS.products || []).filter(p => p.images && p.images.length && p.images[0].src && p.variants && p.variants.length);
  NS.categories = (NS.categories || []).filter(c => NS.products.some(p => p.categories.includes(c.id)));
  const P = Object.fromEntries(NS.products.map(p => [p.handle.pt, p]));
  const CAT = Object.fromEntries(NS.categories.map(c => [c.id, c.name.pt]));
  const estoque = p => p.variants.reduce((s, v) => s + (+v.stock || 0), 0);
  const menor = p => Math.min(...p.variants.map(v => +v.price));
  const varios = p => p.variants.some(v => +v.price !== menor(p));
  const preco = p => (varios(p) ? 'a partir de ' : '') + brl(menor(p));
  const vNome = v => v.values.map(x => x.pt).join(' · ');
  const catNome = p => CAT[p.categories.find(c => CAT[c])] || '';
  const cods = p => p.variants.map(v => v.sku).filter(Boolean).join(' · ');
  /* fotos: na prévia usa os arquivos do site (miniatura -m e recorte img/c); com a loja ligada, a foto da Nuvemshop */
  const src = p => p.images[0].src;
  const mini = p => /^img\/p\//.test(src(p)) ? src(p).replace(/\.webp$/, '-m.webp') : src(p);
  const recorte = p => /^img\/p\//.test(src(p)) ? 'img/c/' + p.handle.pt + '.webp' : src(p);
  const situacao = v => !(+v.stock) ? 'Esgotada no momento.' : +v.stock === 1 ? 'Última unidade em estoque.' : +v.stock <= 2 ? 'Últimas ' + v.stock + ' unidades.' : 'Pronta entrega.';
  const linkLoja = (p, v) => p.url ? p.url.split('?')[0] + '?variant=' + v.id : NS.store.url ? NS.store.url.replace(/\/$/, '') + '/produtos/' + p.handle.pt + '/?variant=' + v.id : '';
  const wa = t => 'https://wa.me/' + (NS.whats || '') + '?text=' + encodeURIComponent(t);

  /* ---------- modal da joia ---------- */
  const mEl = $('[data-modal]'), ck = $('[data-ck]'); let mP, mV, ultimoFoco;
  function abre(h) {
    mP = P[h]; if (!mP) return; ultimoFoco = document.activeElement;
    mV = mP.variants.find(v => +v.stock > 0) || mP.variants[0];
    $('[data-m-img]').src = src(mP); $('[data-m-img]').alt = mP.name.pt;
    $('[data-m-cat]').textContent = catNome(mP); $('[data-m-nome]').textContent = mP.name.pt;
    $('[data-m-desc]').textContent = (mP.description && mP.description.pt || '').replace(/<[^>]+>/g, '');
    const par = $('[data-m-par]'), ph = ((mP.tags || '').match(/combina:([\w-]+)/) || [])[1];
    par.hidden = !(ph && P[ph]);
    if (!par.hidden) { par.innerHTML = `Combina com: <button type="button">${esc(P[ph].name.pt)}</button>`; $('button', par).onclick = () => abre(ph); }
    desenhaM(); mEl.hidden = false; document.body.style.overflow = 'hidden'; $('.m-x', mEl).focus();
  }
  function desenhaM() {
    const v = mV;
    $('[data-m-cod]').textContent = v.sku ? 'Código ' + v.sku : '';
    $('[data-m-preco]').textContent = brl(v.price); $('[data-m-parc]').textContent = PARC > 1 ? parc(+v.price) + ' ou Pix' : parc(+v.price);
    const mv = $('[data-m-var]'); mv.hidden = mP.variants.length < 2;
    mv.innerHTML = mP.variants.map(x => `<button type="button" role="radio" aria-checked="${x === v}" data-vid="${x.id}"${+x.stock ? '' : ' class="sem"'}>${esc(vNome(x))}</button>`).join('');
    const est = $('[data-m-est]'); est.textContent = situacao(v); est.classList.toggle('off', !(+v.stock));
    const loja = $('[data-m-loja]'), av = $('[data-m-avise]');
    if (+v.stock) {
      loja.hidden = false; loja.href = linkLoja(mP, v) || '#'; av.hidden = true;
    } else {
      loja.hidden = true; av.hidden = false;
      av.href = wa(`Oi, Kyara! Quero ser avisada quando a joia ${mP.name.pt}${mP.variants.length > 1 ? ' (' + vNome(v) + ')' : ''}${v.sku ? ', código ' + v.sku : ''} voltar ao estoque.`);
    }
  }
  $('[data-m-var]').addEventListener('click', e => { const b = e.target.closest('[data-vid]'); if (b) { mV = mP.variants.find(x => String(x.id) === b.dataset.vid); desenhaM(); } });
  const fecha = m => { m.hidden = true; document.body.style.overflow = ''; ultimoFoco && ultimoFoco.focus && ultimoFoco.focus(); };
  [mEl, ck].forEach(m => $$('[data-fecha]', m).forEach(b => b.addEventListener('click', () => fecha(m))));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!ck.hidden) fecha(ck); else if (!mEl.hidden) fecha(mEl); } });
  /* comprar: abre a joia na loja Nuvemshop (na prévia, sem loja ligada, mostra o aviso) */
  $('[data-m-loja]').addEventListener('click', e => {
    if (linkLoja(mP, mV)) return;
    e.preventDefault();
    $('[data-ck-nome]').textContent = mP.name.pt + (mP.variants.length > 1 ? ' (' + vNome(mV) + ')' : '');
    mEl.hidden = true; ck.hidden = false; $('[data-fecha].btn', ck).focus();
  });

  /* ---------- hero: bandeja 3x3 ---------- */
  let dest = (NS.featured || []).map(h => P[h]).filter(Boolean);
  if (!dest.length) dest = NS.products.filter(p => /(^|,)\s*destaque\s*(,|$)/.test(p.tags || ''));
  if (dest.length < 9) dest = dest.concat(NS.products.filter(p => estoque(p) && !dest.includes(p))).slice(0, 9);
  dest = dest.slice(0, 9);
  const band = $('[data-bandeja]'), sel = $('.h-sel');
  band.innerHTML = dest.map((p, i) => `<button type="button" class="slot" role="option" aria-selected="false" data-i="${i}" aria-label="${esc(p.name.pt)}"><img src="${esc(recorte(p))}" alt="" width="560" height="560" onerror="this.onerror=null;this.src='${esc(src(p))}'"></button>`).join('');
  let hi = 0, hT, pausa = false;
  function mostra(i, anima) {
    hi = i; const p = dest[i];
    $$('.slot', band).forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-selected', k === i); });
    const pinta = () => {
      $('[data-f-cat]').textContent = catNome(p); $('[data-f-nome]').textContent = p.name.pt;
      $('[data-f-cod]').textContent = cods(p);
      $('[data-f-preco]').textContent = preco(p); $('[data-f-parc]').textContent = parc(menor(p));
      const e = estoque(p); $('[data-f-est]').textContent = !e ? 'Esgotada no momento' : e <= 2 ? 'Últimas unidades' : 'Pronta entrega';
      $('[data-f-est]').classList.toggle('off', !e);
      sel.classList.remove('troca');
    };
    if (anima) { sel.classList.add('troca'); setTimeout(pinta, 280); } else pinta();
  }
  const ciclo = () => { clearInterval(hT); hT = setInterval(() => { if (!pausa && !document.hidden) mostra((hi + 1) % dest.length, true); }, 3200); };
  band.addEventListener('mouseover', e => { const s = e.target.closest('.slot'); if (s && +s.dataset.i !== hi) mostra(+s.dataset.i, true); pausa = true; });
  band.addEventListener('mouseleave', () => { pausa = false; ciclo(); });
  band.addEventListener('click', e => { const s = e.target.closest('.slot'); if (!s) return; const i = +s.dataset.i;
    if (i === hi) return abre(dest[i].handle.pt); mostra(i, true); pausa = true; });
  $('[data-f-ver]').onclick = () => abre(dest[hi].handle.pt);
  if (dest.length) { mostra(0); ciclo(); }

  /* ---------- categorias (capa = 1ª joia da categoria) ---------- */
  $('[data-cat-tiles]').innerHTML = NS.categories.map(c => {
    const p = dest.find(x => x.categories.includes(c.id)) || NS.products.find(x => x.categories.includes(c.id));
    return `<a class="cat" href="#loja" data-cat-link="${esc(c.id)}"><span class="cat-f"><img src="${esc(recorte(p))}" alt="" width="560" height="560" loading="lazy" onerror="this.onerror=null;this.src='${esc(src(p))}'"></span><b>${esc(c.name.pt)}</b></a>`;
  }).join('');
  $('[data-cat-tiles]').style.setProperty('--n', Math.min(NS.categories.length, 6));

  /* ---------- loja ---------- */
  let fCat = 'todas', ord = 'dest', todas = false;
  const vSel = {}, vmais = $('[data-vmais]');
  $('[data-cats]').innerHTML = [['todas', 'Todas'], ...NS.categories.map(c => [c.id, c.name.pt])].map(([id, n]) => `<button type="button" role="tab" aria-selected="${id === fCat}" data-c="${esc(id)}">${esc(n)}</button>`).join('');
  function vitrine() {
    let l = NS.products.filter(p => fCat === 'todas' || p.categories.includes(fCat));
    if (ord === 'menor') l = [...l].sort((a, b) => menor(a) - menor(b));
    if (ord === 'maior') l = [...l].sort((a, b) => menor(b) - menor(a));
    l = l.filter(estoque).concat(l.filter(p => !estoque(p))); // esgotadas no fim
    const lim = 12;
    vmais.parentNode.hidden = todas || l.length <= lim;
    vmais.textContent = 'Ver todas as ' + l.length + ' joias';
    $('[data-vitrine]').innerHTML = l.slice(0, todas ? l.length : lim).map(p => {
      const h = p.handle.pt, v = vSel[h] || p.variants[0], e = estoque(p);
      const selo = !e ? '<span class="card-tag sem">Esgotada</span>' : e <= 2 ? '<span class="card-tag">Últimas unidades</span>' : dest.indexOf(p) > -1 && dest.indexOf(p) < 3 ? '<span class="card-tag">Destaque</span>' : '';
      return `<article class="card rev${e ? '' : ' esgotado'}" data-id="${esc(h)}">
        <figure class="card-f" data-ver>${selo}<img src="${esc(mini(p))}" alt="${esc(p.name.pt)}" width="520" height="650" loading="lazy"></figure>
        <div class="card-i"><h3 data-ver>${esc(p.name.pt)}</h3><p class="f-cod">${esc(v.sku) || '&nbsp;'}</p>
          <div class="card-p"><b>${brl(v.price)}</b><small>${parc(+v.price)}</small></div>
          ${p.variants.length > 1 ? `<div class="card-v" role="radiogroup" aria-label="Tamanho">${p.variants.map(x => `<button type="button" role="radio" aria-checked="${x === v}" data-vid="${x.id}"${+x.stock ? '' : ' class="sem"'}>${esc(vNome(x))}</button>`).join('')}</div>` : ''}
          <button type="button" class="btn btn-linha" data-ver>${e ? 'Comprar' : 'Avise-me'}</button></div></article>`;
    }).join('');
    observa();
  }
  vmais.addEventListener('click', () => { todas = true; vitrine(); });
  $('[data-cats]').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { fCat = b.dataset.c; todas = false; $$('[data-c]').forEach(x => x.setAttribute('aria-selected', x === b)); vitrine(); } });
  $('[data-ord]').addEventListener('change', e => { ord = e.target.value; vitrine(); });
  $('[data-vitrine]').addEventListener('click', e => {
    const card = e.target.closest('.card'); if (!card) return; const h = card.dataset.id, p = P[h];
    const vb = e.target.closest('[data-vid]');
    if (vb) { const v = vSel[h] = p.variants.find(x => String(x.id) === vb.dataset.vid);
      $$('[data-vid]', card).forEach(x => x.setAttribute('aria-checked', x === vb));
      $('.f-cod', card).textContent = v.sku || ''; $('.card-p b', card).textContent = brl(v.price); $('.card-p small', card).textContent = parc(+v.price); return; }
    if (e.target.closest('[data-ver]')) { abre(h); if (vSel[h]) { mV = vSel[h]; desenhaM(); } }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-cat-link]'); if (!a) return;
    const c = a.dataset.catLink; fCat = CAT[c] ? c : 'todas'; todas = false; $$('[data-c]').forEach(x => x.setAttribute('aria-selected', x.dataset.c === fCat)); vitrine();
    const mp = $('[data-menu-p]'); if (!mp.hidden) { mp.hidden = true; $('[data-menu]').setAttribute('aria-expanded', false); }
  });

  /* conjunto */
  $$('[data-preco-de]').forEach(el => { const p = P[el.dataset.precoDe]; el.textContent = p ? preco(p) : ''; });
  $$('[data-abre]').forEach(b => b.addEventListener('click', () => abre(b.dataset.abre)));

  /* menu celular */
  $('[data-menu]').addEventListener('click', e => { const mp = $('[data-menu-p]'); mp.hidden = !mp.hidden; e.currentTarget.setAttribute('aria-expanded', !mp.hidden); });

  /* entrada ao rolar */
  let io;
  function observa() {
    if (!('IntersectionObserver' in window)) return $$('.rev').forEach(x => x.classList.add('in'));
    io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rev:not(.in)').forEach(x => io.observe(x));
  }
  vitrine(); observa();

  /* logo do menu só depois que a assinatura do hero sai da tela */
  const nav = $('[data-nav]'), hl = $('.h-logo');
  if (nav && hl) {
    if (!('IntersectionObserver' in window)) nav.classList.add('com-marca');
    else new IntersectionObserver(([e]) => nav.classList.toggle('com-marca', !e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '-70px 0px 0px 0px' }).observe(hl);
  }
})();
