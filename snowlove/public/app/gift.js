/* Snow love: monta a experiência do presente dentro de um elemento.
   SLGift.mount(el, gift, { preview }) -> { destroy() }
   gift = { preset, to, from, cover, letter, signoff, photos:[{url,caption}], music:{type:'track',id}|{type:'youtube',url}|null,
            voiceUrl, openAt, voucher:{title,detail} } */
(function (g) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ytId = (u) => { const m = String(u || '').match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : null; };
  const pad = (n) => String(n).padStart(2, '0');
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>';
  const PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  const SOUND_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  const SOUND_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6"/></svg>';
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  function initials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    return parts.length ? parts[0][0].toUpperCase() : '';
  }

  function nextXmas() {
    const now = new Date();
    let y = now.getFullYear();
    let d = new Date(y, 11, 25, 0, 0, 0);
    if (now > new Date(y, 11, 26)) d = new Date(y + 1, 11, 25);
    return d;
  }

  function dateLine(p, gift) {
    if (p.occasion === 'christmas') { const d = nextXmas(); return `25 · 12 · ${d.getFullYear()}`; }
    const d = gift.openAt ? new Date(gift.openAt) : new Date(gift.createdAt || Date.now());
    return `${pad(d.getDate())} · ${pad(d.getMonth() + 1)} · ${d.getFullYear()}`;
  }

  function mount(el, gift, opts) {
    opts = opts || {};
    const SL = g.SL; const p = SL.preset(gift.preset);
    const pal = p.palette; const timers = []; const cleanups = [];
    const to = gift.to || 'Você';
    el.innerHTML = '';
    const root = document.createElement('div');
    root.className = `slg slg-ink-${p.ink}`;
    root.style.cssText = `--paper:${pal.paper};--card:${pal.card};--ink:${pal.ink};--accent:${pal.accent};--muted:${pal.muted};--scrim:${p.hero.scrim || 'transparent'}`;
    el.appendChild(root);

    /* ---------- capa ---------- */
    const cover = document.createElement('div');
    cover.className = 'slg-layer slg-cover';
    let coverInner = `<img class="bg" src="${p.assets.cover}" alt="">`;
    const useMono = p.overlay === 'monogram' && gift.cover !== 'name';
    if (useMono) {
      coverInner += `<div class="slg-mono" style="left:${p.mono.x}%;top:${p.mono.y}%;color:${p.mono.color};font-size:${p.mono.size * 0.62}cqw">${esc(initials(to))}</div>`;
    } else if (p.kind !== 'frost') {
      const y = useMono ? 85 : (p.overlay === 'monogram' ? (p.nameY || 85) : p.nameY);
      coverInner += `<div class="slg-name ${p.nameCaps ? 'caps' : ''}" style="top:${y}%;transform:translateY(-50%)">${esc(to)}</div>`;
    }
    if (p.kind !== 'frost') coverInner += `<div class="slg-hot" style="left:${p.hotspot.x}%;top:${p.hotspot.y}%;width:${p.hotspot.size}%;aspect-ratio:1"></div>`;
    coverInner += `<div class="slg-hint">${esc(p.hint)}</div>`;
    cover.innerHTML = coverInner;

    /* ---------- vídeo de abertura ---------- */
    const openV = document.createElement('video');
    openV.className = 'slg-layer slg-video slg-open';
    openV.muted = true; openV.playsInline = true; openV.setAttribute('playsinline', '');
    // baixa a animação de abertura já ao montar, para ela estar pronta no toque
    if (p.kind !== 'frost') { openV.preload = 'auto'; openV.src = p.assets.open; openV.load(); }

    /* ---------- dentro ---------- */
    const inside = document.createElement('div');
    inside.className = 'slg-layer slg-inside';
    const heroStyle = `color:${p.hero.color};${p.hero.shadow ? `text-shadow:${p.hero.shadow};` : ''}`;
    let html = `<section class="slg-hero" style="${heroStyle}">
      <img class="poster" src="${p.assets.end}" alt=""><video muted playsinline loop preload="none" poster="${p.assets.end}"></video>
      <div class="scrim" style="top:${p.hero.top}%"></div>
      <div class="txt" style="position:absolute;left:0;right:0;top:calc(${p.hero.top}% + 3%)">
        <div class="closing">${esc(p.closing)}</div>
        <div class="date">${dateLine(p, gift)}</div>
        <div class="to">${esc(to)}</div>
        ${gift.from ? `<div class="from">de ${esc(gift.from)}</div>` : ''}
      </div>
      <div class="cue">Role para baixo</div>
    </section>`;
    if (gift.letter) {
      html += `<section class="slg-sec"><h4>Uma carta para você</h4><div class="slg-letter">${esc(gift.letter)}
        ${gift.signoff ? `<div class="signoff">${esc(gift.signoff)}</div>` : ''}${gift.from ? `<div class="sig">${esc(gift.from)}</div>` : ''}
        <div class="slg-wax">${esc(initials(gift.from || to))}</div></div></section>`;
    }
    if (p.occasion === 'christmas' && nextXmas() > new Date()) {
      html += `<section class="slg-sec"><h4>Contagem para o Natal</h4><div class="slg-cd" data-cd>
        <div><b data-k="d">00</b><span>DIAS</span></div><div><b data-k="h">00</b><span>HORAS</span></div>
        <div><b data-k="m">00</b><span>MINUTOS</span></div><div><b data-k="s">00</b><span>SEGUNDOS</span></div></div></section>`;
    }
    const photos = (gift.photos || []).filter((x) => x && x.url);
    if (photos.length) {
      html += `<section class="slg-sec"><h4>Nossos momentos</h4><div class="slg-photos">${photos.map((ph) =>
        `<figure><img loading="lazy" src="${esc(ph.url)}" alt=""><figcaption>${esc(ph.caption || '')}</figcaption></figure>`).join('')}</div></section>`;
    }
    if (gift.voiceUrl) {
      html += `<section class="slg-sec"><h4>Uma mensagem na minha voz</h4><div class="slg-player" data-voice><button aria-label="Ouvir">${PLAY}</button>
        <div style="flex:1"><small>Mensagem de voz</small><b>${gift.from ? 'de ' + esc(gift.from) : 'Para você'}</b><div class="bar"><i></i></div></div></div></section>`;
    }
    const yid = gift.music && gift.music.type === 'youtube' ? ytId(gift.music.url) : null;
    const track = gift.music && gift.music.type === 'track' ? SL.music(gift.music.id) : null;
    if (yid) {
      html += `<section class="slg-sec"><h4>A nossa música</h4><div class="slg-yt" data-yt></div></section>`;
    } else if (track) {
      html += `<section class="slg-sec"><h4>A trilha deste presente</h4><div class="slg-player" data-track><button aria-label="Tocar">${PLAY}</button>
        <div style="flex:1"><small>A trilha deste presente</small><b>${esc(track.name)}</b><div class="bar"><i></i></div></div></div></section>`;
    }
    if (gift.voucher && gift.voucher.title) {
      html += `<section class="slg-sec"><h4>Tem mais uma coisa</h4><div class="slg-voucher"><div class="t">${esc(gift.voucher.title)}</div>
        ${gift.voucher.detail ? `<div class="d">${esc(gift.voucher.detail)}</div>` : ''}<div class="veil">Toque para revelar</div></div></section>`;
    }
    html += `<section class="slg-end"><div class="closing">${esc(p.closing)},</div><div class="to">${esc(to)}</div>
      <a href="/criar/?preset=${p.id}" target="_top">Mande um presente assim</a><small>FEITO COM SNOW LOVE</small></section>`;
    inside.innerHTML = html;

    const sound = document.createElement('button');
    sound.className = 'slg-sound'; sound.setAttribute('aria-label', 'Som'); sound.innerHTML = SOUND_ON;

    root.append(inside, openV, cover, sound);

    /* ---------- áudio ---------- */
    let bgAudio = null;
    if (track) { bgAudio = new Audio(); bgAudio.preload = 'none'; bgAudio.loop = true; bgAudio.src = track.url; sound.classList.add('has'); }
    const trackBox = inside.querySelector('[data-track]');
    function syncTrackBtn() { if (trackBox) trackBox.querySelector('button').innerHTML = bgAudio && !bgAudio.paused ? PAUSE : PLAY; sound.innerHTML = bgAudio && !bgAudio.paused ? SOUND_ON : SOUND_OFF; }
    if (bgAudio) {
      bgAudio.addEventListener('play', syncTrackBtn); bgAudio.addEventListener('pause', syncTrackBtn);
      bgAudio.addEventListener('timeupdate', () => { if (trackBox && bgAudio.duration) trackBox.querySelector('i').style.width = (bgAudio.currentTime / bgAudio.duration * 100) + '%'; });
      const toggle = () => { if (bgAudio.paused) bgAudio.play().catch(() => {}); else bgAudio.pause(); };
      trackBox && trackBox.querySelector('button').addEventListener('click', toggle);
      sound.addEventListener('click', toggle);
    }
    const voiceBox = inside.querySelector('[data-voice]');
    if (voiceBox) {
      const va = new Audio(gift.voiceUrl); va.preload = 'none';
      const b = voiceBox.querySelector('button');
      b.addEventListener('click', () => { if (va.paused) { bgAudio && bgAudio.pause(); va.play().catch(() => {}); } else va.pause(); });
      va.addEventListener('play', () => (b.innerHTML = PAUSE)); va.addEventListener('pause', () => (b.innerHTML = PLAY));
      va.addEventListener('ended', () => { b.innerHTML = PLAY; });
      va.addEventListener('timeupdate', () => { if (va.duration && isFinite(va.duration)) voiceBox.querySelector('i').style.width = (va.currentTime / va.duration * 100) + '%'; });
      cleanups.push(() => va.pause());
    }
    const v = inside.querySelector('.slg-voucher');
    v && v.querySelector('.veil').addEventListener('click', () => v.classList.add('on'));

    /* ---------- contagem de Natal ---------- */
    const cd = inside.querySelector('[data-cd]');
    if (cd) {
      const tick = () => { let s = Math.max(0, Math.floor((nextXmas() - Date.now()) / 1000));
        const val = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
        cd.querySelectorAll('b').forEach((b) => (b.textContent = pad(val[b.dataset.k]))); };
      tick(); timers.push(setInterval(tick, 1000));
    }

    /* ---------- abrir ---------- */
    let opened = false;
    function reveal() {
      root.classList.add('is-open'); openV.style.opacity = 0; root.scrollTop = 0;
      const lv = inside.querySelector('.slg-hero video');
      if (!lv.src) { lv.style.opacity = 0; lv.src = p.assets.loop;
        lv.addEventListener('playing', () => { lv.style.opacity = 1; }, { once: true });
        lv.addEventListener('error', () => lv.remove(), { once: true }); }
      lv.play().catch(() => {});
      const ytBox = inside.querySelector('[data-yt]');
      if (ytBox && !ytBox.firstChild) ytBox.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yid}?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen title="Música"></iframe>`;
      startFx();
    }
    function openGift() {
      if (opened) return; opened = true;
      if (bgAudio) bgAudio.play().catch(() => {});
      if (p.kind === 'frost') { reveal(); return; }
      let done = false, started = false;
      const finish = () => { if (done) return; done = true; openV.style.display = 'none'; reveal(); };
      // a capa só some quando o vídeo de fato começa, sem tela preta no meio
      openV.addEventListener('playing', () => { started = true; openV.style.opacity = 1; }, { once: true });
      openV.onended = finish; openV.onerror = finish;
      cover.querySelector('.slg-hint').style.opacity = 0;
      openV.play().catch(finish);
      // rede muito lenta ou formato não suportado: abre direto
      timers.push(setTimeout(() => { if (!started) finish(); }, 8000));
      timers.push(setTimeout(finish, 16000));
    }

    /* ---------- janela congelada: passar o dedo ---------- */
    if (p.kind === 'frost') setupFrost(); else cover.addEventListener('click', openGift);
    function setupFrost() {
      const img = cover.querySelector('img.bg');
      cover.querySelector('img.bg').style.display = 'none';
      const under = document.createElement('img'); under.className = 'bg'; under.src = p.assets.end; under.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
      const cv = document.createElement('canvas'); cover.prepend(cv); cover.prepend(under);
      const ctx = cv.getContext('2d'); let wiped = 0, total = 0;
      const frost = new Image(); frost.src = img.src;
      function size() { const r = cover.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const ar = frost.naturalWidth / frost.naturalHeight || .5625, cw = r.width, ch = r.height; let w = cw, h = cw / ar; if (h < ch) { h = ch; w = ch * ar; }
        ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(frost, (cw - w) / 2, (ch - h) / 2, w, h); total = cw * ch; wiped = 0; }
      frost.onload = size; if (frost.complete) size();
      let down = false;
      const wipe = (e) => { const r = cv.getBoundingClientRect(); const pt = e.touches ? e.touches[0] : e; const x = pt.clientX - r.left, y = pt.clientY - r.top;
        ctx.globalCompositeOperation = 'destination-out'; const rad = r.width * 0.11; const gr = ctx.createRadialGradient(x, y, 0, x, y, rad);
        gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
        wiped += rad * rad * 1.6; cover.querySelector('.slg-hint').style.opacity = 0;
        if (wiped > total * 0.55) openGift(); };
      cv.addEventListener('pointerdown', (e) => { down = true; wipe(e); if (bgAudio && bgAudio.paused) bgAudio.play().catch(() => {}); });
      cv.addEventListener('pointermove', (e) => { if (down || e.pointerType === 'mouse') wipe(e); });
      addEventListener('pointerup', () => (down = false));
      cv.addEventListener('touchmove', (e) => { e.preventDefault(); wipe(e); }, { passive: false });
      cv.style.touchAction = 'none';
    }

    /* ---------- trancado até a data ---------- */
    if (gift.openAt && !opts.preview && new Date(gift.openAt) > new Date()) {
      const lock = document.createElement('div'); lock.className = 'slg-lock';
      const when = new Date(gift.openAt);
      lock.innerHTML = `${LOCK}<p>Um presente para ${esc(to)} abre em</p><div class="cdl"><div><b data-k="d">0</b><span>DIAS</span></div><div><b data-k="h">0</b><span>HORAS</span></div><div><b data-k="m">0</b><span>MIN</span></div><div><b data-k="s">0</b><span>SEG</span></div></div>
        <small>${when.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })} · ${when.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</small>`;
      cover.appendChild(lock);
      const tick = () => { let s = Math.floor((when - Date.now()) / 1000);
        if (s <= 0) { lock.remove(); return; }
        const val = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
        lock.querySelectorAll('b').forEach((b) => (b.textContent = pad(val[b.dataset.k]))); };
      tick(); timers.push(setInterval(tick, 1000));
      lock.addEventListener('click', (e) => e.stopPropagation(), true);
    }

    /* ---------- partículas ---------- */
    let raf = 0;
    function startFx() {
      if (raf || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const c = document.createElement('canvas'); c.className = 'slg-fx'; root.appendChild(c);
      const x = c.getContext('2d'); const dpr = Math.min(devicePixelRatio || 1, 2);
      const kind = p.ambient; const colors = { confetti: ['#ff9ec7', '#ffd166', '#7dd3fc', '#a7f3d0', '#c4b5fd'], petals: ['#e88a8f', '#f2b6c6', '#c21d2e'], gold: ['#f6d38b', '#e7b765', '#fff3d6'], snow: ['#ffffff'], stars: ['#ffe7a6', '#ffffff'] }[kind] || ['#fff'];
      let w, h, parts;
      const size = () => { w = c.offsetWidth; h = c.offsetHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
        parts = Array.from({ length: kind === 'confetti' ? 60 : 38 }, () => ({ x: Math.random() * w, y: Math.random() * h - h, r: Math.random() * 2.4 + 1, s: Math.random() * .7 + .3, a: Math.random() * 6, c: colors[Math.floor(Math.random() * colors.length)] })); };
      size(); const ro = new ResizeObserver(size); ro.observe(c); cleanups.push(() => ro.disconnect());
      const t0 = performance.now();
      const loop = (t) => { raf = requestAnimationFrame(loop); x.clearRect(0, 0, w, h); const fade = Math.max(0, 1 - (t - t0) / 14000); if (fade <= 0 && kind !== 'snow') return;
        for (const q of parts) { q.y += q.s; q.a += .02; q.x += Math.sin(q.a) * .4; if (q.y > h + 8) { q.y = -8; q.x = Math.random() * w; }
          x.globalAlpha = (kind === 'snow' ? .75 : .9) * (kind === 'snow' ? 1 : fade); x.fillStyle = q.c; x.beginPath();
          if (kind === 'confetti' || kind === 'petals') { x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillRect(-q.r, -q.r * (kind === 'petals' ? 1.6 : .6), q.r * 2, q.r * (kind === 'petals' ? 3.2 : 1.2)); x.restore(); }
          else { x.arc(q.x, q.y, q.r * (kind === 'snow' ? .8 : .6), 0, 7); x.fill(); } } };
      raf = requestAnimationFrame(loop);
    }

    return {
      open: openGift,
      destroy() { timers.forEach((t) => { clearInterval(t); clearTimeout(t); }); cancelAnimationFrame(raf); bgAudio && bgAudio.pause(); cleanups.forEach((f) => f()); el.innerHTML = ''; },
    };
  }

  g.SLGift = { mount, ytId };
})(window);
