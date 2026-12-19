(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const root = document.documentElement;

  /* ---------------- Datos ---------------- */
  const BASE = "https://customer-assets-lqy194kg.emergentagent.net/job_status-portfolio--5a31fp6b/artifacts";
  const VIDEOS = {
    hero:       { src: `${BASE}/ef4f6d93e8762897_axel.mp4` },
    bfl:        { project: "bflStreet",   label: "BFL Street",             src: `${BASE}/7e029694f313b92b_bfl.mp4`,                           poster: "img/ugc-bfl.jpg" },
    bflEntrevista:{ project: "bflStreet", label: "BFL Street, entrevista", src: `${BASE}/b8a51ae1d2cd749b_bfl%20entrevista.mp4`,              poster: "img/ugc-bfl-entrevista.jpg" },
    ovni:       { project: "parapente",   label: "Parapente en Brasil",    src: `${BASE}/1520fac0c80671f5_ovni%20parapente.mp4`,              poster: "img/ugc-ovni.jpg" },
    ecco:       { project: "ecco",        label: "Pizzaria Ecco Trattoria",src: `${BASE}/42015bd1cec04f8c_eccotratoria.mp4`,                  poster: "img/ugc-ecco.jpg" },
    sionMao:    { project: "sionMao",     label: "Cafetería Sion Mao",     src: `${BASE}/1de9f871accd4785_xionggggg%20maoooAAA.mp4`,          poster: "img/ugc-sion.jpg" },
    hostel:     { project: "smartHostel", label: "Smart Hostel",           src: `${BASE}/01de2738433037af_smarthostel.mp4`,                   poster: "img/ugc-hostel.jpg" },
    luisLore:   { label: "Librería Lore",            src: `${BASE}/8157c63df07eebb0_LUISSSSSS%20Y%20LORE.mp4`,        poster: "img/ugc-luis.jpg" },
    comoLlegue: { label: "Cómo llegué hasta acá",    src: `${BASE}/fb2ebfc9298cfd7a_como%20llegue%20hasta%20aca.mp4`, poster: "img/st-como.jpg" },
    utopia:     { label: "Utopía",                   src: `${BASE}/977694da2b7f892a_utopia.mp4`,                      poster: "img/st-utopia.jpg" },
    conexion:   { label: "Conexión - desconexión",   src: `${BASE}/0b88939788fcf15a_conexion-%20desconexion.mp4`,     poster: "img/st-conexion.jpg" },
    miedo:      { label: "Miedo",                    src: `${BASE}/41f01e6cd7b70be6_miedo.mp4`,                       poster: "img/st-miedo.jpg" }
  };
  const PROJECTS = {
    bflStreet: {
      cat: "UGC · Cobertura de eventos",
      title: "BFL Street — Cobertura de evento en Brasil",
      desc: "Un evento de MMA de origen ruso llevado a Brasil, con música, juegos y peleas sin jaula. Cubrí la jornada desde adentro con entrevistas, un vlog del evento y tomas cercanas de los nocauts, para transmitir la energía de cada momento.",
      details: [["Mi aporte", "entrevistas, cobertura en formato vlog y tomas de acción."], ["Publicación", "colaboración desde mi perfil con las cuentas oficiales @bestfitsligue y @bfl_brasil."]]
    },
    parapente: {
      cat: "UGC · Experiencias de aventura",
      title: "Parapente en Brasil — La experiencia completa",
      desc: "Mostré la experiencia del parapente desde el inicio: la subida al morro en camioneta, entrevistas durante la actividad y los momentos del despegue y el aterrizaje. Una cobertura en primera persona para que la audiencia recorra la aventura de principio a fin.",
      details: [["Ubicación", "Brasil"], ["Publicación", "en mi perfil y en el Instagram de Ovni Parapente."]]
    },
    ecco: {
      cat: "UGC · Publicidad gastronómica",
      title: "Pizzaria Ecco Trattoria — Una experiencia para disfrutar",
      desc: "En esta colaboración publicitaria mostramos la experiencia completa de visitar el lugar: cómo te reciben y te atienden, el ambiente puertas adentro, la comida, los tragos, los postres, la música y la energía de la gente.",
      details: [["Publicación", "colaboración en mi perfil y en la cuenta oficial de @pizzariaeccotrattoria.", { text: "@pizzariaeccotrattoria", url: "https://www.instagram.com/pizzariaeccotrattoria/" }]]
    },
    sionMao: {
      cat: "UGC · Publicidad gastronómica",
      title: "Cafetería Sion Mao — Una experiencia que se cuenta con imágenes",
      desc: "Una pieza publicitaria sin diálogo ni voz en off, construida con tomas cinematográficas que muestran el local, cómo funciona y cómo hacer pedidos. El recorrido visual presenta su cafetería, la comida y los productos chinos, dejando que las imágenes y el ritmo hablen por sí solos.",
      details: [["Ubicación", "Once, Ciudad Autónoma de Buenos Aires"]]
    },
    smartHostel: {
      cat: "UGC · Publicidad de turismo y alojamiento",
      title: "Smart Hostel — Recorrido por el alojamiento",
      desc: "En esta publicidad recorrimos Smart Hostel para mostrar sus espacios y opciones de alojamiento, desde la cafetería y los baños hasta las habitaciones y el espacio privado. Un tour pensado para que la audiencia conozca cómo es hospedarse allí.",
      details: [["Publicación", "en mi perfil."]]
    }
  };
  const UGC_KEYS = ["bfl", "bflEntrevista", "ovni", "ecco", "sionMao", "hostel"];

  /* ---------------- Movimiento (pausar / respetar preferencias) ---------------- */
  const heroVideo = $("#heroVideo");
  const heroMedia = $("#heroMedia");
  let motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const applyMotion = () => {
    root.dataset.motion = motionOff ? "off" : "on";
    $("#motionToggle").setAttribute("aria-pressed", String(motionOff));
    $("#motionToggle").setAttribute("aria-label", motionOff ? "Reanudar movimiento" : "Pausar movimiento");
    $$(".mt-label").forEach(el => el.textContent = motionOff ? "Reanudar movimiento" : "Pausar movimiento");
    if (motionOff) { heroVideo.pause(); } else if (heroVideo.dataset.userPaused !== "1") { heroVideo.play().catch(() => {}); }
    syncHeroPlay();
    carousel && carousel.snap();
  };
  const toggleMotion = () => { motionOff = !motionOff; applyMotion(); };
  $("#motionToggle").addEventListener("click", toggleMotion);
  $$("[data-motion-toggle]").forEach(b => b.addEventListener("click", toggleMotion));

  /* ---------------- Hero ---------------- */
  const heroPlay = $("#heroPlay"), heroSound = $("#heroSound"), hero = $("#hero");
  function syncHeroPlay() {
    const paused = heroVideo.paused;
    heroPlay.innerHTML = `<svg><use href="#i-${paused ? "play" : "pause"}"/></svg>`;
    heroPlay.setAttribute("aria-label", paused ? "Reproducir video" : "Pausar video");
  }
  heroVideo.src = VIDEOS.hero.src;
  heroVideo.addEventListener("loadedmetadata", () => {
    const r = heroVideo.videoWidth / heroVideo.videoHeight;
    if (r && isFinite(r)) {
      hero.style.setProperty("--vr", `${heroVideo.videoWidth}/${heroVideo.videoHeight}`);
      const isPortrait = r < 0.9;
      heroMedia.classList.toggle("port", isPortrait);
      hero.classList.toggle("is-port", isPortrait);
    }
  });
  heroVideo.addEventListener("canplay", () => heroMedia.classList.add("ready"));
  heroVideo.addEventListener("error", () => heroMedia.classList.add("novid"));
  heroVideo.addEventListener("play", syncHeroPlay);
  heroVideo.addEventListener("pause", syncHeroPlay);
  if (motionOff) heroVideo.removeAttribute("autoplay");
  heroPlay.addEventListener("click", () => {
    if (heroVideo.paused) { heroVideo.dataset.userPaused = "0"; heroVideo.play().catch(() => {}); }
    else { heroVideo.dataset.userPaused = "1"; heroVideo.pause(); }
  });
  heroSound.addEventListener("click", () => {
    heroVideo.muted = !heroVideo.muted;
    heroSound.innerHTML = `<svg><use href="#i-${heroVideo.muted ? "mute" : "sound"}"/></svg>`;
    heroSound.setAttribute("aria-label", heroVideo.muted ? "Activar sonido" : "Silenciar");
    if (!heroVideo.muted && heroVideo.paused) heroVideo.play().catch(() => {});
  });
  // El retrato: si no carga, usa una foto local para no mostrar el ícono roto
  const portrait = $("#portrait");
  portrait.addEventListener("error", () => { if (!portrait.dataset.fb) { portrait.dataset.fb = "1"; portrait.src = "img/letra-1.jpg"; } });

  /* ---------------- Video bajo demanda (tiles y tarjetas) ---------------- */
  let playing = null;
  function stopPlaying() {
    if (!playing) return;
    const v = $("video", playing); if (v) { v.pause(); v.remove(); }
    playing.classList.remove("playing"); playing = null;
  }
  function playIn(el, key) {
    stopPlaying();
    const v = document.createElement("video");
    v.src = VIDEOS[key].src; v.controls = true; v.playsInline = true; v.autoplay = true; v.preload = "auto";
    v.setAttribute("aria-label", VIDEOS[key].label);
    v.addEventListener("error", () => { v.remove(); el.classList.remove("playing"); playing = null; });
    el.appendChild(v); el.classList.add("playing"); playing = el;
    v.play().catch(() => {});
  }
  const posterImg = key => {
    const i = new Image(); i.className = "poster"; i.src = VIDEOS[key].poster; i.alt = `Portada: ${VIDEOS[key].label}`;
    i.loading = "lazy"; i.decoding = "async"; return i;
  };
  const playBtn = () => { const s = document.createElement("span"); s.className = "play"; s.innerHTML = '<svg><use href="#i-play"/></svg>'; return s; };

  // Tiles de Storytelling / Mejor edición
  $$(".tile[data-key]").forEach(t => {
    const key = t.dataset.key;
    t.append(posterImg(key), playBtn());
    t.tabIndex = 0; t.setAttribute("role", "button"); t.setAttribute("aria-label", `Reproducir: ${VIDEOS[key].label}`);
    const go = e => { if (e.target.tagName === "VIDEO") return; if (!t.classList.contains("playing")) playIn(t, key); };
    t.addEventListener("click", go);
    t.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(e); } });
  });

  /* ---------------- Carrusel UGC (resorte estilo iOS) ---------------- */
  const track = $("#carTrack"), carEl = $("#carousel");
  const cards = UGC_KEYS.map((key, i) => {
    const c = document.createElement("div");
    c.className = "card"; c.dataset.i = i; c.dataset.key = key;
    c.append(posterImg(key), playBtn());
    track.appendChild(c); return c;
  });
  const info = {
    box: $("#carInfo"), count: $("#carCount"), cat: $("#carCat"), title: $("#carTitle"), desc: $("#carDesc"), details: $("#carDetails")
  };
  function fillInfo(i) {
    const p = PROJECTS[VIDEOS[UGC_KEYS[i]].project];
    info.count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(UGC_KEYS.length).padStart(2, "0")}`;
    info.cat.textContent = p.cat; info.title.textContent = p.title; info.desc.textContent = p.desc;
    info.details.textContent = "";
    p.details.forEach(([label, text, link]) => {
      const li = document.createElement("li"), b = document.createElement("strong");
      b.textContent = label + ": "; li.appendChild(b);
      if (link && text.includes(link.text)) {
        const [a, z] = text.split(link.text);
        li.append(a); const A = document.createElement("a"); A.href = link.url; A.target = "_blank"; A.rel = "noopener"; A.textContent = link.text; li.append(A, z);
      } else li.append(text);
      info.details.appendChild(li);
    });
  }

  const carousel = (() => {
    const n = cards.length;
    let pos = 3, target = 3, vel = 0, raf = 0, last = 0, shown = -1;
    let dragging = false, sx = 0, spos = 0, lx = 0, lt = 0, v0 = 0, moved = 0, downCard = null;
    const geo = () => {
      const w = cards[0].offsetWidth, mobile = window.innerWidth < 768;
      return { step: w * (mobile ? .8 : .92), K: mobile ? 7 : 15, rot: mobile ? 4.5 : 5 };
    };
    let g = geo();
    function render() {
      cards.forEach((c, i) => {
        const r = i - pos, a = Math.abs(r);
        const x = r * g.step, y = r * r * g.K, rot = r * g.rot;
        const s = 1.1 - Math.min(a, 1) * .22 - Math.max(0, Math.min(a, 2.2) - 1) * .06;
        c.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px),${y.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${s.toFixed(3)})`;
        c.style.zIndex = 100 - Math.round(a * 10);
        const o = a < 1.8 ? 1 : clamp(1 - (a - 1.8) / .8, 0, 1);
        c.style.opacity = o.toFixed(2);
        c.style.pointerEvents = o < .15 ? "none" : "";
        c.classList.toggle("is-center", a < .5);
      });
      const idx = clamp(Math.round(pos), 0, n - 1);
      if (idx !== shown) setActive(idx);
    }
    function setActive(idx) {
      const first = shown < 0; shown = idx;
      $("#carPrev").disabled = idx === 0; $("#carNext").disabled = idx === n - 1;
      if (first) { fillInfo(idx); return; }
      stopPlaying();
      info.box.classList.add("swap");
      setTimeout(() => { fillInfo(idx); info.box.classList.remove("swap"); }, motionOff ? 0 : 220);
    }
    // Resorte críticamente amortiguado
    function step(t) {
      const dt = Math.min(.032, (t - last) / 1000 || .016); last = t;
      if (dragging) { raf = requestAnimationFrame(step); return; }
      const k = 190, c = 26;
      const acc = k * (target - pos) - c * vel;
      vel += acc * dt; pos += vel * dt;
      render();
      if (Math.abs(target - pos) < .001 && Math.abs(vel) < .01) { pos = target; vel = 0; render(); raf = 0; return; }
      raf = requestAnimationFrame(step);
    }
    function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
    const goTo = i => { target = clamp(Math.round(i), 0, n - 1); if (motionOff) { pos = target; vel = 0; render(); } else kick(); };
    const rubber = p => p < 0 ? p * .35 : p > n - 1 ? (n - 1) + (p - (n - 1)) * .35 : p;

    track.addEventListener("pointerdown", e => {
      if (e.target.tagName === "VIDEO" || (e.button && e.button !== 0)) return;
      dragging = true; moved = 0; sx = lx = e.clientX; spos = pos; lt = performance.now(); v0 = 0;
      downCard = e.target.closest(".card"); vel = 0;
    });
    window.addEventListener("pointermove", e => {
      if (!dragging) return;
      const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      if (moved > 6 && !track.classList.contains("drag")) { track.classList.add("drag"); try { track.setPointerCapture(e.pointerId); } catch (_) {} }
      if (track.classList.contains("drag")) {
        pos = rubber(spos - dx / g.step);
        const now = performance.now(), dtm = now - lt;
        if (dtm > 0) v0 = (lx - e.clientX) / g.step / (dtm / 1000) * .6 + v0 * .4;
        lx = e.clientX; lt = now; render();
      }
    });
    const end = e => {
      if (!dragging) return; dragging = false;
      const wasDrag = track.classList.contains("drag"); track.classList.remove("drag");
      if (wasDrag) {
        target = clamp(Math.round(pos + clamp(v0, -6, 6) * .18), 0, n - 1); vel = 0;
        if (motionOff) { pos = target; render(); } else kick();
      } else if (downCard && e.type === "pointerup") {
        const i = +downCard.dataset.i;
        if (i === Math.round(pos)) { if (!downCard.classList.contains("playing")) playIn(downCard, UGC_KEYS[i]); }
        else goTo(i);
      }
      downCard = null;
    };
    window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
    $("#carPrev").addEventListener("click", () => goTo(target - 1));
    $("#carNext").addEventListener("click", () => goTo(target + 1));
    carEl.addEventListener("keydown", e => {
      if (e.target.tagName === "VIDEO") return;
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(target - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(target + 1); }
      if (e.key === "Enter" && !e.target.closest(".card.playing")) { const c = cards[Math.round(pos)]; if (c) playIn(c, UGC_KEYS[Math.round(pos)]); }
    });
    window.addEventListener("resize", () => { g = geo(); render(); });
    g = geo(); render();
    return { snap() { pos = target; vel = 0; render(); } };
  })();

  /* ---------------- Nav, menú (sheet) ---------------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  const sheet = $("#sheet"), backdrop = $("#sheetBackdrop"), menuBtn = $("#menuBtn");
  $$(".sheet-links a").forEach((a, i) => a.style.setProperty("--i", i));
  function openSheet() {
    backdrop.hidden = false; requestAnimationFrame(() => backdrop.classList.add("show"));
    sheet.inert = false; sheet.classList.add("open"); menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden"; $("a", sheet).focus({ preventScroll: true });
  }
  function closeSheet() {
    sheet.classList.remove("open"); backdrop.classList.remove("show"); menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = ""; sheet.inert = true; setTimeout(() => { backdrop.hidden = true; }, 500);
  }
  menuBtn.addEventListener("click", () => sheet.classList.contains("open") ? closeSheet() : openSheet());
  backdrop.addEventListener("click", closeSheet);
  $$("a", sheet).forEach(a => a.addEventListener("click", closeSheet));
  window.addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("open")) closeSheet(); });
  // arrastrar el sheet hacia abajo para cerrarlo
  (() => {
    let y0 = null, dy = 0;
    sheet.addEventListener("touchstart", e => { y0 = e.touches[0].clientY; dy = 0; sheet.style.transition = "none"; }, { passive: true });
    sheet.addEventListener("touchmove", e => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sheet.style.transform = `translateY(${dy}px)`; }, { passive: true });
    sheet.addEventListener("touchend", () => { sheet.style.transition = ""; sheet.style.transform = ""; if (dy > 90) closeSheet(); y0 = null; });
  })();

  // link activo según la sección
  const links = $$(".nav-links a");
  const secs = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(s => spy.observe(s));

  /* ---------------- Reveal estilo iOS ---------------- */
  $$(".story-grid,.ay-grid,.tarifas,.py-list,.about,.intro-text,.chips").forEach(g => $$(".rv", g).forEach((el, i) => el.style.setProperty("--i", Math.min(i, 5))));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  $$(".rv").forEach(el => io.observe(el));

  /* ---------------- Parallax suave de las franjas ---------------- */
  const bands = $$(".band");
  /* ---------------- Proceso: línea de progreso + pasos activos ---------------- */
  const procSec = $("#proceso"), procGrid = $("#procGrid"), procLine = $("#procLine");
  const steps = $$(".step", procGrid);
  function procProgress() {
    let p;
    if (procGrid.scrollWidth > procGrid.clientWidth + 4) p = procGrid.scrollLeft / (procGrid.scrollWidth - procGrid.clientWidth);
    else { const r = procSec.getBoundingClientRect(); p = clamp((innerHeight * .8 - r.top) / (r.height * .85), 0, 1); }
    procLine.style.setProperty("--p", p.toFixed(3));
  }
  procGrid.addEventListener("scroll", () => { procProgress(); markActive(); }, { passive: true });
  function markActive() {
    if (procGrid.scrollWidth <= procGrid.clientWidth + 4) { steps.forEach(s => s.classList.remove("active")); return; }
    const mid = procGrid.getBoundingClientRect().left + procGrid.clientWidth / 2;
    let best = null, bd = 1e9;
    steps.forEach(s => { const r = s.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = s; } });
    steps.forEach(s => s.classList.toggle("active", s === best));
  }
  let ticking = false;
  function frame() {
    ticking = false; onScroll(); procProgress();
    if (!motionOff) bands.forEach(b => {
      const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const t = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      const img = $(".band-img", b); img.style.transform = `translate3d(0,${(t * -40).toFixed(1)}px,0)`;
    });
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  window.addEventListener("resize", () => { markActive(); frame(); });
  markActive(); frame();

  /* ---------------- Copiar email + toast ---------------- */
  const toast = $("#toast"); let tt;
  function showToast(msg) { $("#toastText").textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 2200); }
  $("#copyMail").addEventListener("click", async () => {
    const mail = $("#mailText").textContent.trim();
    try { await navigator.clipboard.writeText(mail); showToast("Email copiado"); }
    catch (_) {
      const r = document.createRange(); r.selectNodeContents($("#mailText")); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      try { document.execCommand("copy"); showToast("Email copiado"); } catch (__) { showToast("Copialo manualmente"); }
    }
  });

  applyMotion();
})();
