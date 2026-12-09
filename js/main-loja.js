/* Kyara, loja própria (LRGZ Loja, 09/12/2026): vitrine + sacola + checkout com Mercado Pago (Pix na página ou cartão).
   Catálogo e estoque vêm de pagar.lrgz.com.br/api/loja/<loja>/catalogo (formato da API da Nuvemshop, em window.NUVEMSHOP).
   O preço e o estoque são conferidos de novo no servidor no momento do pedido. Entrega local, combinada pelo WhatsApp. */
(() => {
  const NS = window.NUVEMSHOP, API = window.LOJA_API, LOJA = window.LOJA_ID;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const brl = n => 'R$ ' + (+n).toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const brlC = c => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const PARC = +NS.store.installments || 1;
  const parc = n => PARC > 1 ? 'ou ' + PARC + 'x de ' + (n / PARC).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) + ' no cartão' : 'no Pix ou cartão';
  const CK = NS.checkout || {};
  const EXTRA = API && API !== 'https://pagar.lrgz.com.br' ? '&api=' + encodeURIComponent(API) : ''; // teste local
  const ABERTA = CK.aberta !== false && !!API;

  NS.products = (NS.products || []).filter(p => p.images && p.images.length && p.images[0].src && p.variants && p.variants.length);
  NS.categories = (NS.categories || []).filter(c => NS.products.some(p => p.categories.includes(c.id)));
  const P = Object.fromEntries(NS.products.map(p => [p.handle.pt, p]));
  const V = {}; NS.products.forEach(p => p.variants.forEach(v => { V[v.id] = { p, v }; }));
  const CAT = Object.fromEntries(NS.categories.map(c => [c.id, c.name.pt]));
  const estoque = p => p.variants.reduce((s, v) => s + (+v.stock || 0), 0);
  const menor = p => Math.min(...p.variants.map(v => +v.price));
  const varios = p => p.variants.some(v => +v.price !== menor(p));
  const preco = p => (varios(p) ? 'a partir de ' : '') + brl(menor(p));
  const vNome = v => v.values.map(x => x.pt).filter(x => x && x !== 'Única').join(' · ');
  const catNome = p => CAT[p.categories.find(c => CAT[c])] || '';
  const cods = p => p.variants.map(v => v.sku).filter(Boolean).join(' · ');
  const src = p => p.images[0].src;
  // miniatura (600 px) na vitrine; a foto cheia só abre no detalhe da peça
  const mini = p => { const u = src(p); return /^img\/loja\/kyara-\d+\.webp$/.test(u) ? u.replace('img/loja/', 'img/loja/t/') : u; };
  const situacao = v => !(+v.stock) ? 'Esgotada no momento.' : +v.stock === 1 ? 'Última unidade em estoque.' : +v.stock <= 2 ? 'Últimas ' + v.stock + ' unidades.' : 'Pronta entrega.';
  const wa = t => 'https://wa.me/' + (NS.whats || '') + '?text=' + encodeURIComponent(t);
  const tEl = $('[data-toast]');
  let tT;
  function toast(txt, sacola) {
    tEl.innerHTML = `<span>${esc(txt)}</span>${sacola ? '<button type="button">Ver sacola</button>' : ''}`; tEl.hidden = false;
    const b = $('button', tEl); if (b) b.onclick = () => { tEl.hidden = true; abreSacola(); };
    clearTimeout(tT); tT = setTimeout(() => { tEl.hidden = true; }, sacola ? 4200 : 6000);
  }

  /* ---------- sacola (neste navegador) ---------- */
  let sac = [];
  try { sac = JSON.parse(localStorage.getItem('kyara-sacola-v2') || '[]').filter(i => V[i.v]); } catch (e) { sac = []; }
  const salva = () => { try { localStorage.setItem('kyara-sacola-v2', JSON.stringify(sac)); } catch (e) {} };
  const qtdTotal = () => sac.reduce((s, i) => s + i.q, 0);
  function add(vid, q = 1) {
    const x = V[vid]; if (!x) return;
    const it = sac.find(i => i.v === vid), ja = it ? it.q : 0, max = +x.v.stock || 0;
    if (ja + q > max) { toast(max ? `Temos ${max === 1 ? 'só 1 unidade' : 'só ' + max + ' unidades'} desta joia.` : 'Esta joia esgotou.'); return false; }
    if (it) it.q += q; else sac.push({ v: vid, q });
    salva(); desenhaSacola(); return true;
  }
  const sacEl = $('[data-sacola]'), sItens = $('[data-s-itens]');
  function desenhaSacola() {
    sac = sac.filter(i => V[i.v]);
    $$('[data-qtd]').forEach(e => { e.textContent = qtdTotal(); });
    $('[data-s-vazia]').hidden = !!sac.length; $('[data-s-passo1]').hidden = !sac.length;
    sItens.innerHTML = sac.map(i => {
      const { p, v } = V[i.v], acabou = i.q > (+v.stock || 0);
      return `<div class="s-item" data-v="${v.id}"><span class="moldura"><img src="${esc(mini(p))}" alt="" width="120" height="120" decoding="async"></span>
        <div><b>${esc(p.name.pt)}</b><small>${esc([vNome(v), v.sku].filter(Boolean).join(' · '))}</small><small>${brl(v.price)}${acabou ? ' · <em class="erro">sem estoque para essa quantidade</em>' : ''}</small></div>
        <div class="s-dir"><div class="qtd"><button type="button" data-menos aria-label="Menos">−</button><output>${i.q}</output><button type="button" data-mais aria-label="Mais">+</button></div><button type="button" class="rm" data-rm>Tirar</button></div></div>`;
    }).join('');
    const total = sac.reduce((s, i) => s + Math.round(+V[i.v].v.price * 100) * i.q, 0);
    $$('[data-s-total]').forEach(e => { e.textContent = brlC(total); });
    $('[data-s-parc]').textContent = PARC > 1 && total ? `ou até ${PARC}x de ${brlC(Math.round(total / PARC))} no cartão` : '';
  }
  sItens.addEventListener('click', e => {
    const linha = e.target.closest('[data-v]'); if (!linha) return; const vid = +linha.dataset.v, it = sac.find(i => i.v === vid); if (!it) return;
    if (e.target.closest('[data-mais]')) { add(vid, 1); return; }
    if (e.target.closest('[data-menos]')) it.q--;
    if (e.target.closest('[data-rm]')) it.q = 0;
    sac = sac.filter(i => i.q > 0); salva(); desenhaSacola();
  });
  let ultimoFoco;
  const abreSacola = () => { tEl.hidden = true; ultimoFoco = document.activeElement; mostraPasso(1); sacEl.hidden = false; document.body.style.overflow = 'hidden'; $('.s-cab .m-x').focus(); };
  const fechaSacola = () => { sacEl.hidden = true; document.body.style.overflow = ''; ultimoFoco && ultimoFoco.focus && ultimoFoco.focus(); };
  $$('[data-abre-sacola]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); abreSacola(); }));
  $$('[data-fecha-s]').forEach(b => b.addEventListener('click', fechaSacola));

  /* ---------- checkout: passo 1 sacola, passo 2 dados + entrega + pagamento ---------- */
  const form = $('[data-s-form]');
  function mostraPasso(n) {
    $('[data-s-passo1]').hidden = n !== 1 || !sac.length; sItens.hidden = n !== 1; $('[data-s-vazia]').hidden = n !== 1 || !!sac.length;
    form.hidden = n !== 2; $('[data-s-tit]').textContent = n === 1 ? 'Sacola' : 'Finalizar';
    $('.s-caixa').scrollTop = 0;
  }
  $('[data-s-continuar]').addEventListener('click', () => {
    if (!ABERTA) { toast(CK.aviso || 'A loja não está recebendo pedidos agora. Chame a Kyara no WhatsApp.'); return; }
    if (sac.some(i => i.q > (+V[i.v].v.stock || 0))) { toast('Ajuste a quantidade das joias marcadas antes de continuar.'); return; }
    mostraPasso(2); const n = form.nome; setTimeout(() => n.focus(), 50);
  });
  $('[data-s-voltar]').addEventListener('click', () => mostraPasso(1));
  // dados salvos para a próxima compra (só neste navegador)
  try { const d = JSON.parse(localStorage.getItem('kyara-cliente') || '{}'); ['nome', 'whatsapp', 'email', 'cep', 'rua', 'numero', 'complemento', 'bairro', 'cidade'].forEach(k => { if (d[k] && form[k]) form[k].value = d[k]; }); } catch (e) {}
  if (CK.entrega_texto) $('[data-entrega-txt]').textContent = CK.entrega_texto;
  if (!CK.retirada) $('[data-tipo-entrega]').hidden = true;
  if (CK.retirada_texto) $('[data-retirada-txt]').textContent = CK.retirada_texto;
  if (CK.aviso || CK.simulado) { const a = $('[data-ck-aviso]'); a.textContent = CK.aviso || 'Loja em teste: o pagamento é simulado e nada é cobrado.'; a.hidden = false; }
  $('[data-pag-cartao]').textContent = PARC > 1 ? `Cartão até ${PARC}x` : 'Cartão';
  const atualizaEntrega = () => {
    const ret = form.tipo && form.tipo.value === 'retirada';
    $('[data-endereco]').hidden = ret; $('[data-entrega-txt]').hidden = ret; $('[data-retirada-txt]').hidden = !ret;
  };
  $$('input[name=tipo]', form).forEach(i => i.addEventListener('change', atualizaEntrega)); atualizaEntrega();
  // CEP → rua, bairro e cidade (ViaCEP, direto do navegador)
  form.cep.addEventListener('input', async () => {
    let c = form.cep.value.replace(/\D/g, '').slice(0, 8); form.cep.value = c.length > 5 ? c.slice(0, 5) + '-' + c.slice(5) : c;
    if (c.length !== 8) return;
    try {
      const r = await fetch('https://viacep.com.br/ws/' + c + '/json/').then(x => x.json());
      if (r && !r.erro) { if (r.logradouro) form.rua.value = r.logradouro; if (r.bairro) form.bairro.value = r.bairro; if (r.localidade) form.cidade.value = r.localidade; (r.logradouro ? form.numero : form.rua).focus(); }
    } catch (e) {}
  });
  form.whatsapp.addEventListener('input', () => {
    const d = form.whatsapp.value.replace(/\D/g, '').slice(0, 11);
    form.whatsapp.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });
  function erroCampo(nome, msg) {
    const el = form[nome], em = el.closest('.campo').querySelector('.erro');
    if (em) { em.textContent = msg; em.hidden = false; }
    el.focus(); el.addEventListener('input', () => { if (em) em.hidden = true; }, { once: true });
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = form, val = k => (f[k] ? f[k].value.trim() : '');
    const tipo = f.tipo && f.tipo.value === 'retirada' ? 'retirada' : 'entrega';
    if (val('nome').split(/\s+/).length < 2) return erroCampo('nome', 'Escreva o nome e o sobrenome.');
    if (val('whatsapp').replace(/\D/g, '').length < 10) return erroCampo('whatsapp', 'WhatsApp com DDD.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val('email'))) return erroCampo('email', 'E-mail válido: ele recebe o comprovante.');
    if (tipo === 'entrega') for (const [k, m] of [['rua', 'Escreva a rua.'], ['numero', 'Número.'], ['bairro', 'Escreva o bairro.'], ['cidade', 'Escreva a cidade.']]) if (!val(k)) return erroCampo(k, m);
    const dados = { nome: val('nome'), whatsapp: val('whatsapp'), email: val('email'), cep: val('cep'), rua: val('rua'), numero: val('numero'), complemento: val('complemento'), bairro: val('bairro'), cidade: val('cidade') };
    try { localStorage.setItem('kyara-cliente', JSON.stringify(dados)); } catch (err) {}
    const obs = [val('obs'), f.presente.checked ? 'É para presente.' : ''].filter(Boolean).join(' ');
    const btn = $('[data-pagar]'); btn.disabled = true; btn.textContent = 'Gerando o pagamento...';
    try {
      const r = await fetch(`${API}/api/loja/${LOJA}/pedidos`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itens: sac.map(i => ({ variacao: i.v, qtd: i.q })), cliente: { nome: dados.nome, whatsapp: dados.whatsapp, email: dados.email },
          entrega: { tipo, cep: dados.cep, rua: dados.rua, numero: dados.numero, complemento: dados.complemento, bairro: dados.bairro, cidade: dados.cidade },
          forma: f.pag.value === 'cartao' ? 'cartao' : 'pix', observacao: obs }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erro || 'Não deu para gerar o pagamento. Tente de novo em instantes.');
      try { localStorage.setItem('kyara-ultimo-pedido', j.codigo); localStorage.setItem('kyara-pedido-' + j.codigo, JSON.stringify(j)); } catch (err) {}
      sac = []; salva(); desenhaSacola();
      location.href = j.forma === 'cartao' && j.link ? j.link : 'pedido?pedido=' + encodeURIComponent(j.codigo) + EXTRA;
    } catch (err) {
      btn.disabled = false; btn.textContent = 'Ir para o pagamento';
      toast(err.message);
    }
  });

  /* ---------- modal da joia ---------- */
  const mEl = $('[data-modal]'); let mP, mV, mQ = 1, focoM;
  function abre(h) {
    mP = P[h]; if (!mP) return; focoM = document.activeElement; mQ = 1;
    mV = mP.variants.find(v => +v.stock > 0) || mP.variants[0];
    $('[data-m-img]').src = src(mP); $('[data-m-img]').alt = mP.name.pt;
    $('[data-m-cat]').textContent = catNome(mP); $('[data-m-nome]').textContent = mP.name.pt;
    $('[data-m-desc]').textContent = (mP.description && mP.description.pt || '').replace(/<[^>]+>/g, '');
    desenhaM(); mEl.hidden = false; document.body.style.overflow = 'hidden'; $('.m-x', mEl).focus();
  }
  function desenhaM() {
    const v = mV, tem = +v.stock > 0;
    $('[data-m-cod]').textContent = v.sku ? 'Código ' + v.sku : '';
    $('[data-m-preco]').textContent = brl(v.price); $('[data-m-parc]').textContent = parc(+v.price);
    const mv = $('[data-m-var]'); mv.hidden = mP.variants.length < 2;
    mv.innerHTML = mP.variants.map(x => `<button type="button" role="radio" aria-checked="${x === v}" data-vid="${x.id}"${+x.stock ? '' : ' class="sem"'}>${esc(vNome(x))}</button>`).join('');
    const est = $('[data-m-est]'); est.textContent = situacao(v); est.classList.toggle('off', !tem);
    mQ = Math.max(1, Math.min(mQ, +v.stock || 1)); $('[data-m-q]').textContent = mQ;
    $('[data-m-qtd]').hidden = !tem || +v.stock < 2;
    $('[data-m-add]').hidden = $('[data-m-ja]').hidden = !tem;
    const av = $('[data-m-avise]'); av.hidden = tem;
    if (!tem) av.href = wa(`Oi, Kyara! Quero ser avisada quando a joia ${mP.name.pt}${vNome(v) ? ' (' + vNome(v) + ')' : ''}${v.sku ? ', código ' + v.sku : ''} voltar ao estoque.`);
  }
  $('[data-m-var]').addEventListener('click', e => { const b = e.target.closest('[data-vid]'); if (b) { mV = mP.variants.find(x => String(x.id) === b.dataset.vid); desenhaM(); } });
  $('[data-m-qtd]').addEventListener('click', e => { if (e.target.closest('[data-q-mais]')) mQ = Math.min(+mV.stock, mQ + 1); if (e.target.closest('[data-q-menos]')) mQ = Math.max(1, mQ - 1); $('[data-m-q]').textContent = mQ; });
  const fechaM = () => { mEl.hidden = true; document.body.style.overflow = ''; focoM && focoM.focus && focoM.focus(); };
  $$('[data-fecha]', mEl).forEach(b => b.addEventListener('click', fechaM));
  $('[data-m-add]').addEventListener('click', () => { if (add(mV.id, mQ)) { fechaM(); toast(`${mP.name.pt} na sacola.`, true); } });
  $('[data-m-ja]').addEventListener('click', () => { const it = sac.find(i => i.v === mV.id); if (it || add(mV.id, mQ)) { fechaM(); abreSacola(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!mEl.hidden) fechaM(); else if (!sacEl.hidden) fechaSacola(); } });

  /* ---------- hero: bandeja 3x3 ---------- */
  let dest = (NS.featured || []).map(h => P[h]).filter(Boolean);
  if (dest.length < 9) dest = dest.concat(NS.products.filter(p => estoque(p) && !dest.includes(p))).slice(0, 9);
  dest = dest.slice(0, 9);
  const band = $('[data-bandeja]'), sel = $('.h-sel');
  band.innerHTML = dest.map((p, i) => `<button type="button" class="slot" role="option" aria-selected="false" data-i="${i}" aria-label="${esc(p.name.pt)}"><img src="${esc(mini(p))}" alt="" width="560" height="560" decoding="async"${i > 2 ? ' loading="lazy"' : ''}></button>`).join('');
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

  /* ---------- categorias ---------- */
  $('[data-cat-tiles]').innerHTML = NS.categories.map(c => {
    const p = dest.find(x => x.categories.includes(c.id)) || NS.products.find(x => x.categories.includes(c.id));
    return `<a class="cat" href="#loja" data-cat-link="${esc(c.id)}"><span class="cat-f"><img src="${esc(mini(p))}" alt="" width="560" height="560" loading="lazy" decoding="async"></span><b>${esc(c.name.pt)}</b></a>`;
  }).join('');
  $('[data-cat-tiles]').style.setProperty('--n', Math.min(NS.categories.length, 6));
  const menuCats = $('[data-menu-cats]');
  if (menuCats) menuCats.innerHTML = NS.categories.map(c => `<a href="#loja" data-cat-link="${esc(c.id)}">${esc(c.name.pt)}</a>`).join('');
  const navCats = $('[data-nav-cats]');
  if (navCats) navCats.innerHTML = ['aneis', 'brincos', 'colares', 'pulseiras'].filter(id => CAT[id]).concat(NS.categories.map(c => c.id)).filter((id, i, a) => a.indexOf(id) === i).slice(0, 4).map(id => NS.categories.find(c => c.id === id)).map(c => `<a href="#loja" data-cat-link="${esc(c.id)}">${esc(c.name.pt)}</a>`).join('');

  /* ---------- loja ---------- */
  let fCat = 'todas', ord = 'dest', todas = false;
  const vSel = {}, vmais = $('[data-vmais]');
  $('[data-cats]').innerHTML = [['todas', 'Todas'], ...NS.categories.map(c => [c.id, c.name.pt])].map(([id, n]) => `<button type="button" role="tab" aria-selected="${id === fCat}" data-c="${esc(id)}">${esc(n)}</button>`).join('');
  function vitrine() {
    let l = NS.products.filter(p => fCat === 'todas' || p.categories.includes(fCat));
    if (ord === 'menor') l = [...l].sort((a, b) => menor(a) - menor(b));
    if (ord === 'maior') l = [...l].sort((a, b) => menor(b) - menor(a));
    l = l.filter(estoque).concat(l.filter(p => !estoque(p)));
    const lim = 12;
    vmais.parentNode.hidden = todas || l.length <= lim;
    vmais.textContent = 'Ver todas as ' + l.length + ' joias';
    $('[data-vitrine]').innerHTML = l.slice(0, todas ? l.length : lim).map(p => {
      const h = p.handle.pt, v = vSel[h] || p.variants.find(x => +x.stock) || p.variants[0], e = estoque(p);
      const selo = !e ? '<span class="card-tag sem">Esgotada</span>' : e <= 1 ? '<span class="card-tag">Última unidade</span>' : e <= 2 ? '<span class="card-tag">Últimas unidades</span>' : '';
      return `<article class="card rev${e ? '' : ' esgotado'}" data-id="${esc(h)}">
        <figure class="card-f" data-ver>${selo}<img src="${esc(mini(p))}" alt="${esc(p.name.pt)}" width="520" height="520" loading="lazy" decoding="async"></figure>
        <div class="card-i"><h3 data-ver>${esc(p.name.pt)}</h3><p class="f-cod">${esc(v.sku) || '&nbsp;'}</p>
          <div class="card-p"><b>${brl(v.price)}</b><small>${parc(+v.price)}</small></div>
          ${p.variants.length > 1 ? `<div class="card-v" role="radiogroup" aria-label="Opção">${p.variants.map(x => `<button type="button" role="radio" aria-checked="${x === v}" data-vid="${x.id}"${+x.stock ? '' : ' class="sem"'}>${esc(vNome(x))}</button>`).join('')}</div>` : ''}
          ${e ? '<button type="button" class="btn btn-linha" data-add>Adicionar<span class="dk">&nbsp;à sacola</span></button>' : '<button type="button" class="btn btn-linha" data-ver>Avise-me</button>'}</div></article>`;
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
    if (e.target.closest('[data-add]')) {
      const v = vSel[h] || p.variants.find(x => +x.stock) || p.variants[0];
      if (!(+v.stock)) { abre(h); mV = v; desenhaM(); return; }
      if (add(v.id, 1)) toast(`${p.name.pt}${vNome(v) ? ' (' + vNome(v) + ')' : ''} na sacola.`, true); return;
    }
    if (e.target.closest('[data-ver]')) { abre(h); if (vSel[h]) { mV = vSel[h]; desenhaM(); } }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-cat-link]'); if (!a) return;
    const c = a.dataset.catLink; fCat = CAT[c] ? c : 'todas'; todas = false; $$('[data-c]').forEach(x => x.setAttribute('aria-selected', x.dataset.c === fCat)); vitrine();
    const mp = $('[data-menu-p]'); if (!mp.hidden) { mp.hidden = true; $('[data-menu]').setAttribute('aria-expanded', false); }
    if (!sacEl.hidden) fechaSacola();
  });

  /* conjuntos */
  $$('[data-preco-de]').forEach(el => { const p = P[el.dataset.precoDe]; el.textContent = p ? preco(p) : ''; if (!p) el.closest('[data-abre]') && (el.closest('[data-abre]').hidden = true); });
  $$('[data-abre]').forEach(b => b.addEventListener('click', () => abre(b.dataset.abre)));

  /* último pedido deste navegador */
  try { const u = localStorage.getItem('kyara-ultimo-pedido'); if (u) $$('[data-ultimo]').forEach(l => { l.href = 'pedido?pedido=' + encodeURIComponent(u) + EXTRA; l.hidden = false; }); } catch (e) {}

  /* menu celular */
  $('[data-menu]').addEventListener('click', e => { const mp = $('[data-menu-p]'); mp.hidden = !mp.hidden; e.currentTarget.setAttribute('aria-expanded', !mp.hidden); });

  let io;
  function observa() {
    if (!('IntersectionObserver' in window)) return $$('.rev').forEach(x => x.classList.add('in'));
    io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rev:not(.in)').forEach(x => io.observe(x));
  }
  vitrine(); desenhaSacola(); observa();
  if (location.hash === '#sacola') abreSacola();

  const nav = $('[data-nav]'), hl = $('.h-logo');
  if (nav && hl) {
    if (!('IntersectionObserver' in window)) nav.classList.add('com-marca');
    else new IntersectionObserver(([e]) => nav.classList.toggle('com-marca', !e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '-70px 0px 0px 0px' }).observe(hl);
  }
})();
