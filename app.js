(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    sget: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    sset: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- língua ---------- */
  var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
  var PT = String(langs[0] || '').toLowerCase().indexOf('pt') === 0;
  var L = PT ? 0 : 1;
  document.documentElement.lang = PT ? 'pt' : 'en';
  var T = {
    projects: ['Projetos', 'Projects'], contacts: ['Contactos', 'Contact'], contact: ['Contacto', 'Contact'],
    bio1: ['Trabalho em vídeo (edição, motion graphics e direção criativa) com marcas e instituições.', 'I work in video (editing, motion graphics and creative direction) with brands and institutions.'],
    bio2: ['Interessa-me perceber o que está por trás de cada projeto e encontrar a melhor resposta, da forma mais eficiente. Construo ferramentas à medida e integro IA no meu processo, ganhando rapidez sem comprometer o detalhe.', 'I care about understanding what lies behind each project and finding the best answer, as efficiently as possible. I build my own tools and bring AI into my process, gaining speed without compromising on detail.'],
    exp: ['Experiência Profissional', 'Work Experience'], present: ['presente', 'present'],
    job1: ['Direção criativa, vídeo, fotografia, edição e motion graphics. Lidero projetos de forma autónoma ou integro equipas, em qualquer fase: ideia, rodagem, edição ou entrega.', 'Creative direction, video, photography, editing and motion graphics. I lead projects on my own or join teams at any stage: idea, shoot, edit or delivery.'],
    cml: ['Câmara Municipal de Lisboa', 'Lisbon City Council'], job2: ['Edição vídeo e motion graphics', 'Video editing and motion graphics'],
    gov: ['Governo de Portugal', 'Portuguese Government'], job3: ['Videógrafo oficial do XIX, XX e XXI Governos', 'Official videographer for the 19th, 20th and 21st Governments'],
    job5: ['Edição vídeo', 'Video editing'], job6: ['Imagem, edição vídeo e régie', 'Camera, video editing and studio control'],
    about: ['Sobre', 'About'],
    share: ['partilhar', 'share'], copied: ['Link copiado', 'Link copied'],
    ab_h: ['Curioso por natureza. Editor de vídeo e motion designer, em Lisboa.', 'Curious by nature. Video editor and motion designer based in Lisbon.'],
    ab_p1: ['Quando não sei como se faz uma coisa, vou descobrir. Foi assim que aprendi a montar, a animar e a programar. E foi assim que nasceu este site: em vez de escolher um template, quis construí-lo eu, linha a linha.', 'When I don’t know how something is done, I go and find out. That’s how I learned to edit, to animate and to code. And it’s how this website came to be: instead of picking a template, I wanted to build it myself, line by line.'],
    ab_p2: ['No trabalho, essa curiosidade traduz-se numa forma de fazer: pego nas ferramentas que já existem (Premiere, After Effects, IA) e ligo-as com pequenas extensões e automatismos feitos à medida. Assim o tempo vai para as decisões criativas, não para as tarefas repetidas.', 'At work, that curiosity becomes a way of working: I take the tools that already exist (Premiere, After Effects, AI) and connect them with small custom extensions and automations. That way the time goes into creative decisions, not repetitive tasks.'],
    ab_p2b: ['Trabalho dos dois lados da câmara: filmo e fotografo, depois monto e animo. Um projeto pode ficar comigo da captação à entrega final.', 'I work on both sides of the camera: I shoot video and stills, then edit and animate. A project can stay with me from capture to final delivery.'],
    ab_list: ['<li>Edição</li><li>Motion graphics</li><li>Direção criativa</li><li>MUPI &amp; ecrãs de rua</li><li>Conteúdo para redes</li><li>Vídeo</li><li>Fotografia</li>', '<li>Editing</li><li>Motion graphics</li><li>Creative direction</li><li>DOOH &amp; street screens</li><li>Social content</li><li>Video</li><li>Photography</li>'],
    ab_p3: ['Trabalhei com a Câmara Municipal de Lisboa, o Governo de Portugal, a Fundação Francisco Manuel dos Santos e o estúdio Dialogue, entre outros.', 'I have worked with Lisbon City Council, the Portuguese Government, the Francisco Manuel dos Santos Foundation and the Dialogue studio, among others.'],
    ab_cl: ['Disponível para freelance.', 'Available for freelance.'],
    sel: ['Seleção', 'Selected'], all: ['Todos', 'All'], still: ['Still', 'Still'], edicao: ['Edição', 'Editing'], motion: ['Motion', 'Motion'], foto: ['Fotografia', 'Photography'], design: ['Design', 'Design'], index: ['Index', 'Index'],
    year: ['Ano', 'Year'], project: ['Projeto', 'Project'], type: ['Tipo', 'Type'], client: ['Cliente', 'Client'],
    video: ['Vídeo', 'Video'], close: ['Fechar', 'Close'], back: ['Voltar ao cartão', 'Back to card']
  };
  var CLIENT = { CML: ['Câmara Municipal de Lisboa', 'Lisbon City Council'], GOV: ['Governo de Portugal', 'Portuguese Government'], 'Pessoal': ['Pessoal', 'Personal'], 'Associação LOCALS': ['Associação LOCALS', 'LOCALS Association'] };
  var tr = function (k) { return T[k] ? T[k][L] : k; };
  Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (el) { var k = el.getAttribute('data-t'); if (k === 'ab_list') el.innerHTML = tr(k); else el.textContent = tr(k); });

  /* ---------- cartão: cor, nome, data, número ---------- */
  var last = parseInt(store.get('odiogo-card-colour'), 10);
  var ci = Math.floor(Math.random() * 5);
  if (ci === last) ci = (ci + 1 + Math.floor(Math.random() * 4)) % 5;
  store.set('odiogo-card-colour', String(ci));
  var colourCls = 'c' + ci;
  $('flipper').classList.add(colourCls); $('cnote').classList.add(colourCls);

  var rnd = function (n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x) - 0.5; };
  var jitter = function (text, seed) {
    var k = seed;
    return text.split('').map(function (ch) {
      k++;
      if (ch === ' ') return '<span style="display:inline-block">&nbsp;</span>';
      var st = 'display:inline-block;transform:translateY(' + (rnd(k + 99) * 3).toFixed(1) + 'px) rotate(' + (rnd(k) * 3.2).toFixed(2) + 'deg);opacity:' + (0.82 + (rnd(k + 7) + 0.5) * 0.18).toFixed(2);
      return '<span style="' + st + '">' + ch + '</span>';
    }).join('');
  };
  $('name').innerHTML = '<div style="white-space:nowrap">' + jitter('DIOGO SEOANE', 0) + '</div><div style="white-space:nowrap">' + jitter('GOMES', 12) + '</div>';
  var now = new Date(), p2 = function (v) { return String(v).padStart(2, '0'); };
  $('dd').textContent = p2(now.getDate()); $('mm').textContent = p2(now.getMonth() + 1);
  $('nr').textContent = String(1034 + Math.floor(Math.random() * 8966)).padStart(6, '0');
  $('pvstamp').innerHTML = tr('projects').toUpperCase().split('').map(function (ch, i) {
    return '<span style="display:inline-block;transform:translateY(' + (rnd(i + 300) * 4).toFixed(1) + 'px) rotate(' + (rnd(i + 333) * 5).toFixed(2) + 'deg);opacity:' + (0.8 + (rnd(i + 377) + 0.5) * 0.2).toFixed(2) + '">' + ch + '</span>';
  }).join('');
  $('pvtitle').setAttribute('aria-label', tr('projects'));

  /* ---------- estado ---------- */
  var S = { view: 'card', turns: 0, x: 0, y: 0, s: 1, filter: 'sel', detail: null, slide: 0, mobile: false };
  var isMobile = function () { try { return window.matchMedia('(max-width: 700px), (hover: none) and (pointer: coarse)').matches; } catch (e) { return false; } };

  /* ---------- cartão: posição, virar, arrastar ---------- */
  var wrap = $('cardwrap'), flipper = $('flipper');
  var applyCard = function (drag, tilt) {
    wrap.style.transition = drag ? 'none' : 'transform .25s ease-out';
    wrap.style.transform = 'translate(' + S.x + 'px,' + S.y + 'px) scale(' + S.s + ') rotate(' + (drag ? (tilt || 0) : 0) + 'deg)';
    wrap.style.cursor = drag ? 'grabbing' : 'pointer';
  };
  var applyFlip = function () {
    flipper.style.transform = 'rotateY(' + (S.turns * 180) + 'deg)';
    flipper.classList.toggle('isflip', S.turns % 2 === 1);
  };
  var flip = function () { S.turns++; applyFlip(); };
  var fit = function () {
    S.mobile = isMobile();
    if (S.view !== 'card') return;
    if (S.mobile) { S.s = 1; S.x = 0; S.y = 0; wrap.style.marginBottom = '0px'; applyCard(false); return; }
    var w = wrap.offsetWidth, h = wrap.offsetHeight || 1, pad = 48;
    var avail = window.innerHeight - pad;
    S.s = Math.max(0.4, Math.min(S.mobile ? 1 : 0.99, avail / h));
    S.x = (w - w * S.s) / 2; S.y = Math.max(0, (avail - h * S.s) / 2);
    wrap.style.marginBottom = (-(h - h * S.s) + S.y) + 'px';
    applyCard(false);
  };
  var D = null;
  var clamp = function (v, a, b) { var lo = Math.min(a, b), hi = Math.max(a, b); return Math.max(lo, Math.min(hi, v)); };
  var skip = function (t) { return t.closest && (t.closest('a') || t.closest('button')); };
  wrap.addEventListener('pointerdown', function (e) {
    if (S.mobile || skip(e.target)) return;
    if (wrap.setPointerCapture) wrap.setPointerCapture(e.pointerId);
    var r = wrap.getBoundingClientRect();
    D = { sx: e.clientX, sy: e.clientY, ox: S.x, oy: S.y, lx: e.clientX, moved: false, tilt: 0, r: r, bl: r.left - S.x, bt: r.top - S.y };
  });
  wrap.addEventListener('pointermove', function (e) {
    if (!D) return;
    var dx = e.clientX - D.sx, dy = e.clientY - D.sy;
    if (!D.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
    D.moved = true;
    var v = e.clientX - D.lx; D.lx = e.clientX;
    D.tilt = Math.max(-4, Math.min(4, D.tilt * 0.8 + v * 0.25));
    var vw = document.documentElement.clientWidth, vh = window.innerHeight, m = 8;
    S.x = clamp(D.ox + dx, m - D.bl, vw - m - D.r.width - D.bl);
    S.y = clamp(D.oy + dy, m - D.bt, vh - m - D.r.height - D.bt);
    applyCard(true, D.tilt);
  });
  var endDrag = function () {
    if (!D) return;
    var moved = D.moved; D = null;
    if (!moved) flip(); else applyCard(false);
  };
  wrap.addEventListener('pointerup', endDrag);
  wrap.addEventListener('pointercancel', function () { D = null; applyCard(false); });
  var SW = null, swFlip = false;
  wrap.addEventListener('touchstart', function (e) { if (!S.mobile || e.touches.length !== 1) return; SW = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
  wrap.addEventListener('touchend', function (e) {
    if (!SW) return; var t = e.changedTouches[0], dx = t.clientX - SW.x, dy = t.clientY - SW.y; SW = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { swFlip = true; S.turns += dx > 0 ? 1 : -1; applyFlip(); setTimeout(function () { swFlip = false; }, 400); }
  }, { passive: true });
  wrap.addEventListener('click', function (e) { if (swFlip) return; if (S.mobile && !skip(e.target)) flip(); });
  /* computador: scroll para baixo no cartão abre os projetos */
  var wheelT = 0;
  window.addEventListener('wheel', function (e) {
    if (S.mobile || S.view !== 'card' || !$('contact').hidden || !$('menu').hidden) return;
    if (e.deltaY > 25 && Date.now() - wheelT > 800) { wheelT = Date.now(); S.filter = 'sel'; store.sset('odiogo-filter', 'sel'); renderProjects(); setView('projects'); window.scrollTo(0, 0); }
  }, { passive: true });

  $('info').addEventListener('click', function (e) { e.stopPropagation(); flip(); });
  $('flipback').addEventListener('click', function (e) { e.stopPropagation(); flip(); });

  /* ---------- vistas ---------- */
  var remember = function (v) {
    store.sset('odiogo-view', v);
    try { history.replaceState(null, '', '/'); } catch (e) {}
  };
  var setView = function (v) {
    S.view = v;
    $('cardview').hidden = v !== 'card';
    $('projview').hidden = v !== 'projects';
    $('aboutview').hidden = v !== 'about';
    $('burger').hidden = false;
    remember(v);
    window.scrollTo(0, 0);
    if (v === 'card') setTimeout(fit, 30); else if (v === 'projects') renderProjects();
    growCanvas();
  };
  $('projlink').addEventListener('click', function (e) { e.stopPropagation(); S.filter = 'sel'; store.sset('odiogo-filter', 'sel'); renderProjects(); setView('projects'); });
  $('backfix').addEventListener('click', function () { setView('card'); });
  var topBtn = function () { $('totop').classList.toggle('on', S.view === 'projects' && !S.detail && window.scrollY > 500); };
  window.addEventListener('scroll', topBtn, { passive: true });
  $('totop').addEventListener('click', function (e) { e.stopPropagation(); var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; window.scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' }); });

  /* ---------- menu e contactos ---------- */
  var openMenu = function (o) { $('menu').hidden = !o; $('burger').hidden = o; };
  $('burger').addEventListener('click', function () { openMenu(true); });
  $('menuclose').addEventListener('click', function () { openMenu(false); });
  $('m-info').addEventListener('click', function () { openMenu(false); closeDetail(); setView('about'); });
  $('aboutback').addEventListener('click', function () { setView('card'); });
  /* About: foto em 3D que segue o rato / o dedo */
  (function () {
    var ph = $('abphoto'), im = $('abimg'), gl = document.createElement('span'); gl.className = 'ab-glare'; ph.appendChild(gl);
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    var paint = function () {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      ph.style.transform = 'perspective(900px) rotateX(' + (-cy * 14).toFixed(2) + 'deg) rotateY(' + (cx * 16).toFixed(2) + 'deg) rotate(-1.5deg)';
      im.style.transform = 'translate3d(' + (-cx * 14).toFixed(1) + 'px,' + (-cy * 14).toFixed(1) + 'px,0) scale(1.08)';
      gl.style.background = 'radial-gradient(circle at ' + (50 + cx * 45).toFixed(1) + '% ' + (50 + cy * 45).toFixed(1) + '%, rgba(255,255,255,.28), rgba(255,255,255,0) 55%)';
      raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(paint) : null;
    };
    var go = function () { if (!raf) raf = requestAnimationFrame(paint); };
    var aim = function (x, y) { var r = ph.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, (x - r.left) / r.width * 2 - 1)); ty = Math.max(-1, Math.min(1, (y - r.top) / r.height * 2 - 1)); go(); };
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.addEventListener('pointermove', function (e) { if (S.view !== 'about') return; if (e.pointerType === 'mouse' || e.buttons) aim(e.clientX, e.clientY); });
    ph.addEventListener('pointerdown', function (e) { aim(e.clientX, e.clientY); });
    document.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') { tx = 0; ty = 0; go(); } });
  })();

  $('m-proj').addEventListener('click', function () { openMenu(false); S.filter = 'sel'; store.sset('odiogo-filter', 'sel'); renderProjects(); setView('projects'); });
  $('m-contact').addEventListener('click', function () { openMenu(false); $('contact').hidden = false; });
  $('contact').addEventListener('click', function () { $('contact').hidden = true; });
  $('cnote').addEventListener('click', function (e) { e.stopPropagation(); });
  $('cclose').addEventListener('click', function () { $('contact').hidden = true; });

  /* ---------- projetos ---------- */
  var P = (window.PROJECTS || []).filter(function (p) { return p.media && p.media.length; });
  var COL = { sel: [214, 170, 140], all: [243, 238, 230], still: [232, 195, 90], edicao: [229, 138, 110], motion: [127, 166, 211], foto: [232, 195, 90], design: [147, 179, 126], index: [201, 191, 176] };
  var rgba = function (c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
  var tagsOf = function (p) {
    var t = p.type[0].toLowerCase(), tags = [];
    if (t.indexOf('edição') >= 0 || t.indexOf('vídeo') >= 0 || t.indexOf('direção') >= 0) tags.push('edicao');
    if (t.indexOf('motion') >= 0) tags.push('motion');
    if (t.indexOf('fotografia') >= 0) tags.push('foto');
    if (t.indexOf('design') >= 0 || t.indexOf('poster') >= 0 || t.indexOf('style') >= 0) tags.push('design');
    return tags;
  };
  var isVid = function (p) { return p.media.some(function (m) { return m.yt || m.vimeo || m.file; }); };
  var kindOf = function (p) { return isVid(p) ? 'motion' : 'still'; };
  var kindOld = function (p) { var t = tagsOf(p); return t.indexOf('foto') >= 0 && t.indexOf('edicao') < 0 ? 'foto' : t.indexOf('design') >= 0 ? 'design' : t.indexOf('motion') >= 0 && t.indexOf('edicao') < 0 ? 'motion' : 'edicao'; };
  var hsh = function (s) { var h = 0; for (var q = 0; q < s.length; q++) h = (h * 31 + s.charCodeAt(q)) | 0; return Math.abs(h); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var titleOf = function (p) { return (!PT && p.titleEN) ? p.titleEN : p.title; };
  var clientOf = function (p) { return CLIENT[p.client] ? CLIENT[p.client][L] : p.client; };
  var noteOf = function (p) {
    if (p.note) return p.note[L];
    if (p.client === 'CML' && /MUPI/.test(p.type[0])) return PT ? 'Motion graphics para os MUPIs digitais da Câmara Municipal de Lisboa.' : 'Motion graphics for Lisbon City Council digital street screens.';
    if (p.client === 'CML') return PT ? 'Edição para a Câmara Municipal de Lisboa.' : 'Editing for Lisbon City Council.';
    if (p.client === 'Pessoal') return PT ? 'Projeto pessoal.' : 'Personal project.';
    return '';
  };
  var coverOf = function (p) {
    if (p.cover) return p.cover;
    var m = p.media[0];
    if (m.yt) return 'https://i.ytimg.com/vi/' + m.yt + '/hqdefault.jpg';
    if (m.vimeo) return 'https://vumbnail.com/' + m.vimeo + '.jpg';
    if (m.poster) return m.poster;
    if (m.img) return m.img;
    return '';
  };
  var countOf = function (p) {
    var n = p.media.length; if (n < 2) return '';
    var imgs = p.media.filter(function (m) { return m.img; }).length;
    var word = imgs === n ? (kindOld(p) === 'foto' ? (PT ? 'fotos' : 'photos') : (PT ? 'imagens' : 'images')) : (imgs ? (PT ? 'peças' : 'pieces') : (PT ? 'vídeos' : 'videos'));
    return n + ' ' + word;
  };
  var FL = ['sel', 'all', 'motion', 'still', 'index'];
  var renderTabs = function () {
    $('tabs').setAttribute('aria-label', PT ? 'Filtrar projetos' : 'Filter projects');
    $('tabs').innerHTML = FL.map(function (f) {
      var on = S.filter === f;
      return '<button class="tab' + (on ? ' on' : '') + '" data-f="' + f + '" aria-pressed="' + on + '" style="background-color:' + rgba(COL[f], on ? 1 : 0.5) + '">' + tr(f) + '</button>';
    }).join('');
  };
  $('tabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (!b) return;
    S.filter = b.getAttribute('data-f'); store.sset('odiogo-filter', S.filter); renderProjects(); growCanvas();
  });
  var renderProjects = function () {
    renderTabs();
    var list = S.filter === 'sel' ? P.filter(function (p) { return p.sel; }).sort(function (a, b) { return a.sel - b.sel; }) : P.filter(function (p) { return S.filter === 'all' || S.filter === 'index' || kindOf(p) === S.filter; });
    var html;
    if (!list.length) {
      html = '<p class="stamp" style="padding:40px 4px;font-size:16px;opacity:.6">' + (PT ? 'Em breve.' : 'Coming soon.') + '</p>';
    } else if (S.filter === 'index') {
      html = '<div class="plist"><div class="phead print"><span>' + tr('year') + '</span><span>' + tr('project') + '</span><span>' + tr('type') + '</span><span>' + tr('client') + '</span><span></span></div>' +
        list.map(function (p) {
          return '<div class="pitem"><button class="prow" data-p="' + p.id + '"><span class="stamp pyear">' + p.year + '</span><span class="print ptitle">' + esc(titleOf(p)) + (countOf(p) ? ' <span class="stamp pcnt">' + countOf(p) + '</span>' : '') + '</span><span class="print pmeta">' + esc(p.type[L]) + '</span><span class="print pmeta">' + esc(clientOf(p)) + '</span><span class="pdot" style="background-color:' + rgba(COL[kindOf(p)], 1) + '"></span></button></div>';
        }).join('') + '</div>';
    } else {
      html = '<div class="prints">' + list.map(function (p) {
        var h = hsh(p.id), rot = ((h % 70) / 10 - 3.5).toFixed(1), trot = (((h >> 3) % 120) / 10 - 6).toFixed(1), tx = ((h >> 5) % 40) - 20;
        var cnt = countOf(p);
        return '<button class="pcard' + (cnt ? ' stack' : '') + '" data-p="' + p.id + '" style="transform:rotate(' + rot + 'deg)">' +
          '<span class="ptape" aria-hidden="true" style="transform:translateX(' + tx + 'px) rotate(' + trot + 'deg);background-color:' + rgba(COL[kindOf(p)], 0.72) + '"></span>' +
          '<span class="pimg">' + (cnt ? '<span class="pst pst1" aria-hidden="true"></span><span class="pst pst2" aria-hidden="true"></span>' : '') + '<img src="' + esc(coverOf(p)) + '" alt="" loading="lazy" draggable="false" onerror="this.outerHTML=\'<span class=&quot;gph&quot;></span>\'" onload="if(this.naturalWidth<=120)this.outerHTML=\'<span class=&quot;gph&quot;></span>\'">' + (cnt ? '<span class="stamp pbadge">' + cnt + '</span>' : '') + '</span>' +
          '<span class="pcapt"><span class="stamp pcy">' + p.year + '</span><span class="pct">' + esc(titleOf(p)) + '</span><span class="pcm">' + esc(p.type[L]) + '</span></span></button>';
      }).join('') + '</div>';
    }
    $('projlist').innerHTML = html;
  };
  $('projlist').addEventListener('click', function (e) {
    var b = e.target.closest('[data-p]'); if (!b) return;
    openDetail(b.getAttribute('data-p'));
  });

  /* ---------- detalhe ---------- */
  var openDetail = function (id) {
    var p = P.filter(function (q) { return q.id === id; })[0]; if (!p) return;
    S.detail = p; S.slide = 0; S.group = 0; S.loupe = false;
    $('dyear').textContent = p.year; $('dtitle').textContent = titleOf(p);
    $('dmeta').innerHTML = '<span>' + esc(p.type[L]) + '</span><span>·</span><span>' + esc(clientOf(p)) + '</span>';
    $('dnote').textContent = noteOf(p);
    $('detail').setAttribute('aria-label', titleOf(p));
    $('detail').hidden = false; document.body.style.overflow = 'hidden';
    renderSlide();
  };
  var closeDetail = function () { if (!S.detail) return; S.detail = null; S.loupe = false; $('dframe').innerHTML = ''; $('detail').hidden = true; document.body.style.overflow = ''; };
  var groupsOf = function (p) { var g = []; p.media.forEach(function (m) { var k = m.g ? m.g[L] : ''; if (g.indexOf(k) < 0) g.push(k); }); return g; };
  var slidesOf = function (p) { var g = groupsOf(p)[S.group || 0]; return p.media.filter(function (m) { return (m.g ? m.g[L] : '') === g; }); };
  var renderRolo = function (p) {
    var fr = $('dframe'); fr.className = 'pframe rolo'; fr.style.aspectRatio = ''; fr.style.maxWidth = ''; fr.style.margin = '';
    fr.innerHTML = p.media.map(function (m) { return '<img src="' + m.img + '"' + (m.w ? ' width="' + m.w + '" height="' + m.h + '"' : '') + ' loading="lazy" draggable="false" alt="">'; }).join('');
    $('dgroups').hidden = true; $('dcap').textContent = ''; $('dnav').hidden = false; $('dcount').textContent = '';
    var dn = null;
    fr.onpointerdown = function (e) { if (e.pointerType !== 'mouse') return; dn = { x: e.clientX, l: fr.scrollLeft, t: performance.now(), v: 0 }; fr.classList.add('drag'); fr.setPointerCapture(e.pointerId); };
    fr.onpointermove = function (e) { if (!dn) return; var now = performance.now(), nl = dn.l - (e.clientX - dn.x); dn.v = (nl - fr.scrollLeft) / Math.max(1, now - dn.t); dn.t = now; fr.scrollLeft = nl; };
    fr.onpointerup = fr.onpointercancel = function () { if (!dn) return; var v = dn.v * 16; dn = null; fr.classList.remove('drag'); (function glide() { if (Math.abs(v) < 0.5) return; fr.scrollLeft += v; v *= 0.93; requestAnimationFrame(glide); })(); };
    fr.onwheel = function (e) { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { fr.scrollLeft += e.deltaY; e.preventDefault(); } };
  };
  var renderContact = function (p) {
    var fr = $('dframe'); fr.className = 'pframe contact'; fr.style.aspectRatio = ''; fr.style.maxWidth = ''; fr.style.margin = ''; fr.onpointerdown = fr.onpointermove = fr.onpointerup = fr.onwheel = null;
    var h = '';
    for (var s = 0; s < p.media.length; s += 5) h += '<div class="cstrip">' + p.media.slice(s, s + 5).map(function (m, j) { var n = s + j + 1; return '<button class="cfr" data-i="' + (n - 1) + '" aria-label="' + n + '"><img src="' + m.img + '" alt="" loading="lazy"><span class="cn">▸' + n + '</span><span class="ca">' + n + 'A</span></button>'; }).join('') + '</div>';
    fr.innerHTML = '<div class="csheet">' + h + '</div>';
    $('dgroups').hidden = true; $('dcap').textContent = ''; $('dnav').hidden = true;
  };
  var renderSlide = function () {
    var p = S.detail, G = groupsOf(p), sl = slidesOf(p), n = sl.length, i = ((S.slide % n) + n) % n, m = sl[i], f;
    var gb = $('dgroups'); gb.hidden = G.length < 2;
    gb.innerHTML = G.length < 2 ? '' : G.map(function (g, k) { return '<button class="dgrp' + (k === (S.group || 0) ? ' on' : '') + '" data-g="' + k + '">' + esc(g) + '</button>'; }).join('');
    if (m.yt) f = '<iframe src="https://www.youtube-nocookie.com/embed/' + m.yt + '?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1" title="' + esc(m.t) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    else if (m.vimeo) f = '<iframe src="https://player.vimeo.com/video/' + m.vimeo + '?' + (m.h ? 'h=' + m.h + '&' : '') + 'autoplay=1&muted=1&title=0&byline=0&portrait=0" title="' + esc(m.t) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    else if (m.file) f = '<video src="' + m.file + '"' + (m.poster ? ' poster="' + m.poster + '"' : '') + ' controls playsinline autoplay muted loop preload="auto"></video>';
    else if (m.img) f = '<img draggable="false" src="' + m.img + '" alt="' + esc(m.t || titleOf(p)) + '" onload="var r=this.naturalWidth/this.naturalHeight,fr=this.parentNode;fr.style.aspectRatio=r;fr.style.maxWidth=\'calc(68vh * \'+r+\')\';fr.style.margin=\'0 auto\'">';
    if (p.rolo) { renderRolo(p); return; }
    if (p.contact && !S.loupe) { renderContact(p); return; }
    var fr = $('dframe'); fr.onpointerdown = fr.onpointermove = fr.onpointerup = fr.onwheel = null; fr.className = 'pframe' + (m.img ? ' isimg' : '') + (S.loupe ? ' loupe' : ''); fr.style.aspectRatio = m.ar || ''; fr.style.maxWidth = m.ar ? 'calc(68vh * (' + m.ar + '))' : ''; fr.style.margin = m.ar ? '0 auto' : '';
    fr.innerHTML = f || '';
    $('dcap').textContent = m.t || '';
    if (S.loupe && p.contact) $('dcap').innerHTML = '<button class="dsheet" id="dsheet">← ' + (PT ? 'folha de contactos' : 'contact sheet') + '</button>';
    fr.classList.toggle('tapnext', !!m.img && n > 1);
    $('dnav').hidden = n < 2;
    $('dcount').textContent = (i + 1) + ' / ' + n;
  };
  $('dgroups').addEventListener('click', function (e) { e.stopPropagation(); var b = e.target.closest('.dgrp'); if (!b) return; S.group = +b.getAttribute('data-g'); S.slide = 0; renderSlide(); });
  $('dframe').addEventListener('click', function (e) {
    if (swiped) { swiped = false; e.stopPropagation(); return; }
    if (e.target.tagName === 'IMG' && S.detail && !S.detail.rolo && $('dframe').classList.contains('tapnext')) { e.stopPropagation(); S.slide++; renderSlide(); return; }
    var b = e.target.closest('.cfr'); if (b) { e.stopPropagation(); S.loupe = true; S.slide = +b.getAttribute('data-i'); renderSlide(); $('dnav').hidden = false; return; }
  });
  $('dcap').addEventListener('click', function (e) { if (e.target.id === 'dsheet') { e.stopPropagation(); S.loupe = false; renderSlide(); } });
  /* arrastar para os lados nas galerias (toque e rato) */
  var sw = null, swiped = false;
  $('dframe').addEventListener('pointerdown', function (e) {
    if (!S.detail || S.detail.rolo || !$('dframe').classList.contains('tapnext')) return;
    sw = { x: e.clientX, y: e.clientY };
  });
  $('dframe').addEventListener('pointerup', function (e) {
    if (!sw) return; var dx = e.clientX - sw.x, dy = e.clientY - sw.y; sw = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) { swiped = true; S.slide += dx < 0 ? 1 : -1; renderSlide(); setTimeout(function () { swiped = false; }, 350); }
  });
  $('dframe').addEventListener('pointercancel', function () { sw = null; });
  $('dprev').addEventListener('click', function (e) { e.stopPropagation(); if (S.detail && S.detail.rolo) { $('dframe').scrollBy({ left: -$('dframe').clientWidth * 0.6, behavior: 'smooth' }); return; } S.slide--; renderSlide(); });
  $('dnext').addEventListener('click', function (e) { e.stopPropagation(); if (S.detail && S.detail.rolo) { $('dframe').scrollBy({ left: $('dframe').clientWidth * 0.6, behavior: 'smooth' }); return; } S.slide++; renderSlide(); });
  $('dclose').addEventListener('click', function (e) { e.stopPropagation(); closeDetail(); });
  $('detail').addEventListener('click', closeDetail);
  $('dinner').addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeDetail(); openMenu(false); $('contact').hidden = true; }
    if (S.detail && S.detail.rolo) { if (e.key === 'ArrowRight') $('dframe').scrollBy({ left: 400, behavior: 'smooth' }); if (e.key === 'ArrowLeft') $('dframe').scrollBy({ left: -400, behavior: 'smooth' }); } else if (S.detail && slidesOf(S.detail).length > 1) { if (e.key === 'ArrowRight') { S.slide++; renderSlide(); } if (e.key === 'ArrowLeft') { S.slide--; renderSlide(); } }
  });

  /* ---------- lápis de carvão ---------- */
  var cv = $('sketch'), page = $('page'), cur = $('pcur'), stroke = null;
  var growCanvas = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), cw = cv._cw || 0, ch = cv._ch || 0;
    var W = Math.max(cw, page.clientWidth), H = Math.max(ch, page.scrollHeight);
    if (W === cw && H === ch && cv._dpr === dpr) return;
    var old = null;
    if (cw && ch) { old = document.createElement('canvas'); old.width = cv.width; old.height = cv.height; old.getContext('2d').drawImage(cv, 0, 0); }
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    if (old) cv.getContext('2d').drawImage(old, 0, 0);
    cv._cw = W; cv._ch = H; cv._dpr = dpr;
  };
  var charcoal = function (x0, y0, x1, y1, pr, speed) {
    var ctx = cv.getContext('2d'), d = cv._dpr || 1, dx = x1 - x0, dy = y1 - y0, dist = Math.hypot(dx, dy);
    var ux = dist ? dx / dist : 1, uy = dist ? dy / dist : 0, steps = Math.max(1, Math.ceil(dist / 0.7));
    var width = (4.2 + pr * 5) * Math.max(0.7, 1 - speed * 0.02);
    ctx.fillStyle = '#1E1712'; ctx.strokeStyle = '#1E1712';
    for (var i = 0; i < steps; i++) {
      var t = i / steps, x = x0 + dx * t, y = y0 + dy * t;
      for (var k = 0; k < 9; k++) {
        var off = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5 * width;
        var px = x - uy * off + (Math.random() - 0.5) * 1.2, py = y + ux * off + (Math.random() - 0.5) * 1.2, sz = (0.4 + Math.random() * 1.3) * d;
        ctx.globalAlpha = (0.07 + Math.random() * 0.3) * (1 - Math.abs(off) / (width * 1.6));
        ctx.fillRect(px * d, py * d, sz, sz);
      }
      if (Math.random() < 0.35) {
        var o2 = (Math.random() - 0.5) * width * 1.4, len = 1.5 + Math.random() * 4;
        ctx.globalAlpha = 0.05 + Math.random() * 0.12; ctx.lineWidth = (0.6 + Math.random()) * d;
        ctx.beginPath(); ctx.moveTo((x - uy * o2) * d, (y + ux * o2) * d); ctx.lineTo((x - uy * o2 + ux * len) * d, (y + ux * o2 + uy * len) * d); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  };
  var local = function (e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.addEventListener('pointerdown', function (e) {
    growCanvas();
    if (cv.setPointerCapture) cv.setPointerCapture(e.pointerId);
    var p = local(e); stroke = p; charcoal(p.x, p.y, p.x + 0.5, p.y + 0.5, 0.5, 0);
    e.preventDefault();
  });
  cv.addEventListener('pointermove', function (e) {
    if (!stroke) return;
    var p = local(e), pr = e.pressure && e.pointerType === 'pen' ? e.pressure : 0.5;
    charcoal(stroke.x, stroke.y, p.x, p.y, pr, Math.hypot(p.x - stroke.x, p.y - stroke.y)); stroke = p;
  });
  var up = function () { stroke = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  page.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    cur.style.display = e.target === cv ? 'block' : 'none';
    cur.style.transform = 'translate(' + (e.clientX - 1.5) + 'px,' + (e.clientY - 23) + 'px)';
  });
  page.addEventListener('pointerleave', function () { cur.style.display = 'none'; });

  /* ---------- arranque ---------- */
  var sf = store.sget('odiogo-filter'); if (sf && FL.indexOf(sf) >= 0) S.filter = sf;
  var H0 = location.hash.replace('#', ''), deepP = /^p-/.test(H0) ? H0.slice(2) : null;
  var startView = (deepP || H0 === 'projetos' || H0 === 'projects') ? 'projects' : (H0 === 'about' || H0 === 'sobre') ? 'about' : (H0 === 'contacto' || H0 === 'contact') ? 'card' : store.sget('odiogo-view') === 'projects' ? 'projects' : store.sget('odiogo-view') === 'about' ? 'about' : 'card';
  applyFlip();
  S.mobile = isMobile();
  setView(startView);
  if (deepP && P.some(function (p) { return p.id === deepP; })) openDetail(deepP);
  if (H0 === 'contacto' || H0 === 'contact') $('contact').hidden = false;
  /* partilhar */
  $('sharelbl').textContent = tr('share');
  $('sharebtn').setAttribute('aria-label', tr('share'));
  var shareURL = function () {
    var b = 'https://odiogo.pt/';
    if (!$('contact').hidden) return b + '#contacto';
    if (S.detail) return b + '#p-' + S.detail.id;
    if (S.view === 'about') return b + '#about';
    if (S.view === 'projects') return b + '#projetos';
    return b;
  };
  var shareSync = function () { $('sharebtn').hidden = !(S.view !== 'card' || S.detail || !$('contact').hidden); };
  setInterval(shareSync, 300); shareSync();
  var toastT = null;
  var toast = function (t) { var el = $('sharetoast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('on'); }, 1800); };
  $('sharebtn').addEventListener('click', function (e) {
    e.stopPropagation(); var u = shareURL();
    if (S.mobile && navigator.share) { navigator.share({ title: document.title, url: u }).catch(function () {}); return; }
    var done = function () { toast(tr('copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done, function () { fallback(u); });
    else fallback(u);
    function fallback(t) { var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (er) {} ta.remove(); }
  });
  window.addEventListener('resize', function () { S.x = 0; S.y = 0; fit(); growCanvas(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(); growCanvas(); });
  setTimeout(function () { fit(); growCanvas(); }, 400);
})();
