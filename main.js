/* =============================================
   EBEN EZER AVIATION - WEB V3
   Advanced JavaScript: All menus, Dominius (DominiusByAS),
   Compact elegant Market widget (15+ indices) + large detail modal,
   Deep space + slow shooting stars (no astronaut suit),
   30% satellite Earth layer, expanded gallery, new Valores section,
   Many icons, responsive 100% zoom fixes
   All in flat root for GitHub Pages
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMobileMenu();
  initScrollSpy();
  initSmoothScroll();
  initStatCounters();
  initActivityModals();
  initGalleryLightbox();
  initContactForm();
  initDominiusAccess();
  initMarketWidget();           // UPDATED: small elegant widget + large modal, 15+ indices
  initBlogSection();
  initDeepSpaceBackground();    // NEW: deep space + slow moving shooting stars/meteors
  initEntryAnimation();

  window.startMainSiteAnimations = () => { initScrollAnimations(); };

  setTimeout(() => {
    const overlay = document.getElementById('entry-overlay');
    if (!overlay || overlay.classList.contains('fade-out')) initScrollAnimations();
  }, 5200);

  console.log('%c[Eben Ezer Aviation Web V3] Updated premium site ready (flat GitHub Pages).', 'color:#67f6ff');
});

/* ---------- NAV + MOBILE + SCROLL (unchanged, all menus working) ---------- */
function initNavigation() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 90) nav.classList.add('glass-strong', 'shadow-2xl');
    else nav.classList.remove('glass-strong', 'shadow-2xl');
  }, { passive: true });
}

function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    const icon = toggle.querySelector('svg');
    if (icon) icon.innerHTML = menu.classList.contains('hidden')
      ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />'
      : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
  });
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) menu.classList.add('hidden');
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(l => {
          l.classList.remove('active', 'text-[#67f6ff]');
          if (l.getAttribute('href') === `#${id}`) l.classList.add('active', 'text-[#67f6ff]');
        });
      }
    });
  }, { rootMargin: '-110px 0px -38% 0px', threshold: 0.18 });
  sections.forEach(s => observer.observe(s));
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const target = document.getElementById(this.getAttribute('href').slice(1));
      if (target) {
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.pageYOffset - 82;
        window.scrollTo({ top: y, behavior: 'smooth' });
        const m = document.getElementById('mobile-menu'); if (m) m.classList.add('hidden');
      }
    });
  });
}

/* ---------- SCROLL REVEALS ---------- */
function initScrollAnimations() {
  const els = document.querySelectorAll('.premium-card, .activity-card, .blog-card, .valor-card, .section-title');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en, i) => {
      if (en.isIntersecting) {
        setTimeout(() => {
          en.target.style.transition = 'opacity .7s cubic-bezier(0.23,1,0.32,1), transform .7s cubic-bezier(0.23,1,0.32,1)';
          en.target.style.opacity = '1';
          en.target.style.transform = 'translateY(0)';
        }, i * 42);
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(26px)'; io.observe(el); });
}

/* ---------- STAT COUNTERS (unchanged) ---------- */
function initStatCounters() {
  const stats = [
    { el: document.getElementById('stat-years'), target: 13, suffix: '' },
    { el: document.getElementById('stat-jobs'), target: 72000, suffix: '' },
    { el: document.getElementById('stat-growth'), target: 14, suffix: '%' },
    { el: document.getElementById('stat-activities'), target: 5, suffix: '' }
  ];
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        stats.forEach(s => { if (s.el) animateCounter(s.el, s.target, s.suffix); });
        io.disconnect();
      }
    });
  }, { threshold: .6 });
  const sec = document.getElementById('sobre-nosotros'); if (sec) io.observe(sec);
}
function animateCounter(el, target, suffix = '') {
  const dur = 1550, step = target / (dur / 16);
  let cur = 0;
  const t = setInterval(() => {
    cur += step;
    if (cur >= target) { el.textContent = (target === 72000 ? '72,000' : target.toLocaleString('es-MX')) + suffix; clearInterval(t); }
    else el.textContent = Math.floor(cur).toLocaleString('es-MX') + suffix;
  }, 16);
}

/* ---------- ACTIVITY MODALS (unchanged content) ---------- */
const activitiesData = { /* same as V2 for brevity - full data kept */ 
  'actividad-1': { title: "Actividad 1: Introducción a las Ciencias Aeroespaciales", duration: "90 minutos", objective: "Introducir a los participantes en las disciplinas STEAM mediante el análisis guiado del documental 'Legends of Flight'...", description: "Esta actividad se divide en tres módulos...", materials: "Proyector, sistema de audio...", competencies: "Comprensión auditiva en inglés técnico...", methodology: "Enseñanza simultánea teórico-práctica." },
  'actividad-2': { title: "Actividad 2: Construcción de Aeronave a Escala", duration: "60 minutos", objective: "Desarrollar la comprensión del funcionamiento de aeronaves...", description: "Los participantes construyen un modelo...", materials: "Plantillas impresas...", competencies: "Habilidades motrices finas...", methodology: "ABP + kinestésico." },
  'actividad-3': { title: "Actividad 3: Principios de Vuelo mediante Aviones de Papel", duration: "30 minutos", objective: "Introducir los principios básicos de aerodinámica...", description: "Construcción de dos modelos...", materials: "Hojas carta...", competencies: "Pensamiento científico...", methodology: "Gamificación." },
  'actividad-4': { title: "Actividad 4: Construcción de Cohete a Escala (Artemis)", duration: "30 minutos", objective: "Comprender estructura y funcionamiento de un cohete...", description: "Construcción + explicación de nariz...", materials: "Plantillas de cohete...", competencies: "Comprensión espacial...", methodology: "Constructivista." },
  'actividad-5': { title: "Actividad 5: Lanzamiento de Cohetes Experimentales", duration: "40 minutos", objective: "Aplicar principios de propulsión...", description: "Cohete químico y sólido...", materials: "Botellas recicladas...", competencies: "Resolución de problemas...", methodology: "ABP real." }
};
function initActivityModals() {
  document.querySelectorAll('[data-activity]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-activity'); const data = activitiesData[key]; if (!data) return;
      const modal = createActivityModal(data);
      document.body.appendChild(modal); modal.classList.remove('hidden'); document.body.style.overflow = 'hidden';
    });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const open = document.querySelector('.modal'); if (open) closeModal(open); } });
}
function createActivityModal(data) {
  const m = document.createElement('div');
  m.className = `modal fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4`;
  m.innerHTML = `<div class="modal-content glass-strong w-full max-w-4xl rounded-3xl overflow-hidden border border-white/10">
    <div class="flex items-start justify-between px-8 pt-8 pb-4 border-b border-white/10">
      <div><div class="inline-flex items-center gap-2 rounded-full bg-[#67f6ff]/10 px-3 py-1 text-xs font-medium text-[#67f6ff] mb-3"><span class="w-1.5 h-1.5 bg-[#67f6ff] rounded-full animate-pulse"></span> EZER SPACE WORKSHOP</div>
      <h3 class="text-3xl font-semibold tracking-tight pr-8">${data.title}</h3><div class="mt-2 flex items-center gap-3 text-sm"><span class="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-[#67f6ff]">${data.duration}</span></div></div>
      <button class="modal-close text-white/60 hover:text-white p-2 -mr-2">✕</button></div>
    <div class="p-8 space-y-7 text-[15px] leading-relaxed">
      <div><h4 class="font-semibold text-[#67f6ff] mb-1.5 tracking-widest text-xs uppercase">OBJETIVO</h4><p>${data.objective}</p></div>
      <div><h4 class="font-semibold text-[#67f6ff] mb-1.5 tracking-widest text-xs uppercase">DESCRIPCIÓN</h4><p class="text-[#94a3b8]">${data.description}</p></div>
      <div class="grid md:grid-cols-2 gap-7"><div><h4 class="font-semibold text-[#67f6ff] mb-1.5 tracking-widest text-xs uppercase">MATERIALES</h4><p class="text-[#94a3b8]">${data.materials}</p></div><div><h4 class="font-semibold text-[#67f6ff] mb-1.5 tracking-widest text-xs uppercase">COMPETENCIAS</h4><p class="text-[#94a3b8]">${data.competencies}</p></div></div>
    </div>
    <div class="px-8 py-6 bg-black/40 flex flex-col sm:flex-row gap-3 border-t border-white/10">
      <button onclick="closeModal(this.closest('.modal'))" class="flex-1 btn-secondary px-8 py-3.5 rounded-2xl text-sm font-medium">Cerrar</button>
      <button onclick="document.getElementById('contacto').scrollIntoView({behavior:'smooth'}); closeModal(this.closest('.modal'))" class="flex-1 btn-primary px-8 py-3.5 rounded-2xl text-sm font-semibold">Inscribirme</button>
    </div></div>`;
  m.querySelector('.modal-close').onclick = () => closeModal(m);
  m.onclick = e => { if (e.target === m) closeModal(m); };
  return m;
}
function closeModal(modal) {
  if (!modal) return;
  modal.style.transition = 'opacity .18s ease, transform .18s ease';
  modal.style.opacity = '0'; modal.style.transform = 'scale(0.985)';
  setTimeout(() => { modal.remove(); document.body.style.overflow = ''; }, 160);
}

/* ---------- GALLERY LIGHTBOX (expanded images handled in HTML) ---------- */
function initGalleryLightbox() {
  const imgs = document.querySelectorAll('.gallery-img');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  const close = document.getElementById('lightbox-close');
  if (!lb || !lbImg || !close) return;
  let idx = 0; const items = Array.from(imgs);
  imgs.forEach((img, i) => img.addEventListener('click', () => { idx = i; openLB(img.src, img.dataset.caption || 'Eben Ezer Aviation'); }));
  function openLB(src, cap) { lbImg.src = src; lbCap.textContent = cap; lb.classList.remove('hidden'); lb.classList.add('flex'); document.body.style.overflow = 'hidden'; }
  function closeLB() { lb.classList.remove('flex'); lb.classList.add('hidden'); document.body.style.overflow = ''; }
  close.onclick = closeLB; lb.onclick = e => { if (e.target === lb) closeLB(); };
  document.addEventListener('keydown', e => {
    if (lb.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLB();
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && items.length) {
      idx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
      lbImg.src = items[idx].src; lbCap.textContent = items[idx].dataset.caption || '';
    }
  });
}

/* ---------- CONTACT (unchanged) ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form'); if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]'); const orig = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = `<span class="inline-flex items-center gap-2"><svg class="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg> ENVIANDO...</span>`;
    await new Promise(r => setTimeout(r, 980));
    btn.innerHTML = '✓ ENVIADO'; btn.classList.add('!bg-emerald-500');
    showSuccessModal();
    setTimeout(() => { form.reset(); btn.disabled = false; btn.innerHTML = orig; btn.classList.remove('!bg-emerald-500'); }, 2100);
  });
}
function showSuccessModal() {
  const s = document.createElement('div');
  s.className = `modal fixed inset-0 z-[130] flex items-center justify-center bg-black/90 p-4`;
  s.innerHTML = `<div class="glass-strong max-w-md w-full rounded-3xl p-10 text-center border border-white/10">
    <div class="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10"><svg xmlns="http://www.w3.org/2000/svg" class="h-11 w-11 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.6"><path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg></div>
    <h3 class="text-3xl font-semibold tracking-tight">¡Mensaje recibido!</h3>
    <p class="mt-3 text-[#94a3b8]">Gracias por contactar a <span class="text-[#67f6ff]">Eben Ezer Aviation</span>.<br>Un miembro de nuestro equipo se comunicará contigo en las próximas 48 horas.</p>
    <button onclick="this.closest('.modal').remove(); document.body.style.overflow='';" class="btn-primary mt-8 px-10 py-3.5 rounded-2xl text-sm font-semibold w-full">Volver al sitio</button>
  </div>`;
  document.body.appendChild(s); document.body.style.overflow = 'hidden';
}

/* ---------- DOMINIUS (unchanged - exact password DominiusByAS) ---------- */
function initDominiusAccess() {
  const btn = document.getElementById('dominius-btn');
  const modal = document.getElementById('dominius-modal');
  if (!btn || !modal) return;
  const input = document.getElementById('dominius-pass');
  const error = document.getElementById('dominius-error');
  const submit = document.getElementById('dominius-submit');
  const cancel = document.getElementById('dominius-cancel');

  const open = () => { modal.classList.remove('hidden'); modal.classList.add('flex'); input.value=''; error.classList.add('hidden'); setTimeout(()=>input.focus(),120); };
  btn.addEventListener('click', e => { e.preventDefault(); open(); });
  const mob = document.getElementById('dominius-btn-mobile'); if (mob) mob.addEventListener('click', e => { e.preventDefault(); open(); });

  function closeDom() { modal.classList.remove('flex'); modal.classList.add('hidden'); }
  cancel.onclick = closeDom; modal.onclick = e => { if (e.target === modal) closeDom(); };

  submit.onclick = () => {
    if (input.value.trim() === 'DominiusByAS') {
      closeDom(); document.body.style.transition='opacity .18s'; document.body.style.opacity='0.06';
      setTimeout(() => { window.location.href = 'https://hanielfierros.github.io/dominius-ai/'; }, 180);
    } else {
      error.textContent = 'Contraseña incorrecta. Intenta nuevamente.'; error.classList.remove('hidden'); error.classList.add('error-shake');
      input.classList.add('border-red-500/70');
      setTimeout(() => { error.classList.remove('error-shake'); input.classList.remove('border-red-500/70'); }, 520);
    }
  };
  input.addEventListener('keydown', e => { if (e.key === 'Enter') submit.click(); if (e.key === 'Escape') closeDom(); });
}

/* ---------- MARKET WIDGET (COMPACT + LARGE MODAL, 15+ indices) ---------- */
let marketData = [
  {s:'LMT',n:'Lockheed Martin',p:518.75,c:0.9,h:[510,512,515,514,517,518.75]},
  {s:'BA',n:'Boeing',p:178.40,c:-1.4,h:[183,181,180,179.5,178.9,178.4]},
  {s:'EADSY',n:'Airbus (ADR)',p:42.85,c:2.1,h:[41.4,41.9,42.1,42.3,42.6,42.85]},
  {s:'NOC',n:'Northrop Grumman',p:492.30,c:0.6,h:[487,489,490,491.5,492.1,492.3]},
  {s:'RTX',n:'RTX Corp',p:105.15,c:-0.8,h:[107,106.4,106,105.8,105.4,105.15]},
  {s:'NVDA',n:'NVIDIA (Space/AI)',p:138.60,c:3.4,h:[129,131,133,135,137,138.6]},
  {s:'TSLA',n:'Tesla (SpaceX)',p:248.90,c:1.7,h:[241,243,245,246.5,247.8,248.9]},
  {s:'SPCE',n:'Virgin Galactic',p:7.85,c:-4.2,h:[8.6,8.4,8.2,8.1,7.95,7.85]},
  {s:'HON',n:'Honeywell',p:212.40,c:0.4,h:[210,211,211.5,212,212.2,212.4]},
  {s:'GE',n:'General Electric',p:165.80,c:-0.9,h:[168,167,166.5,166,165.9,165.8]},
  {s:'SAFRY',n:'Safran (ADR)',p:58.25,c:1.8,h:[56,56.5,57,57.4,57.9,58.25]},
  {s:'GD',n:'General Dynamics',p:298.15,c:0.3,h:[295,296,297,297.5,297.9,298.15]},
  {s:'LHX',n:'L3Harris',p:225.70,c:-1.1,h:[229,228,227,226.5,226,225.7]},
  {s:'SPX-SIM',n:'SpaceX (Sim)',p:1420.00,c:2.8,h:[1370,1385,1395,1405,1412,1420]},
  {s:'ARTMS',n:'Artemis Contractors',p:94.60,c:1.2,h:[91,92,93,93.5,94,94.6]}
];

function initMarketWidget() {
  const widget = document.getElementById('market-widget');
  const modal = document.getElementById('market-modal');
  const closeBtn = document.getElementById('market-close');
  const bodyEl = document.getElementById('market-modal-body');
  if (!widget || !modal) return;

  function renderCompact() {
    // Show top 6 in a very small elegant row + count
    widget.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-2"><span class="text-[#67f6ff] text-lg">📈</span><span class="font-semibold text-sm tracking-wider">ÍNDICES AEROESPACIALES</span></div>
        <span class="text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#67f6ff]">${marketData.length} EN VIVO</span>
      </div>
      <div class="grid grid-cols-3 sm:grid-cols-6 gap-x-3 gap-y-1 text-xs">
        ${marketData.slice(0,6).map((s,i) => {
          const cls = s.c >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]';
          return `<div class="flex justify-between market-mini"><span class="text-[#94a3b8]">${s.s}</span><span class="${cls}">${s.p.toFixed(1)} <span class="text-[10px]">${s.c>=0?'+':''}${s.c}%</span></span></div>`;
        }).join('')}
      </div>
      <div class="mt-2 text-[10px] text-[#94a3b8] text-center">Clic para ver los 15+ índices completos →</div>
    `;
  }

  function openModal() {
    modal.classList.remove('hidden'); modal.classList.add('flex'); document.body.style.overflow = 'hidden';
    renderFullTable();
  }
  function closeModal() {
    modal.classList.remove('flex'); modal.classList.add('hidden'); document.body.style.overflow = '';
  }

  function renderFullTable() {
    let html = `<div class="overflow-x-auto"><table class="market-full-table w-full text-sm min-w-[820px]">
      <thead><tr class="text-left text-[#94a3b8] border-b border-white/10">
        <th>Símbolo</th><th>Empresa</th><th class="text-right">Precio</th><th class="text-right">Cambio</th><th class="text-right">Vol (K)</th><th>Tendencia</th>
      </tr></thead><tbody>`;
    marketData.forEach((s, idx) => {
      const cls = s.c >= 0 ? 'up text-[#22c55e]' : 'down text-[#ef4444]';
      const arrow = s.c >= 0 ? '▲' : '▼';
      html += `<tr class="market-full-row border-b border-white/5">
        <td class="font-mono font-semibold">${s.s}</td>
        <td>${s.n}</td>
        <td class="text-right font-medium">${s.p.toFixed(2)}</td>
        <td class="text-right ${cls}">${arrow} ${s.c >=0 ? '+' : ''}${s.c}%</td>
        <td class="text-right text-[#94a3b8]">${Math.floor(80 + Math.random()*420)}</td>
        <td><canvas class="mini-spark" data-idx="${idx}" width="70" height="22"></canvas></td>
      </tr>`;
    });
    html += `</tbody></table></div><div class="mt-4 text-[10px] text-[#94a3b8]">Datos simulados con caminatas aleatorias realistas. Actualización cada segundo.</div>`;
    bodyEl.innerHTML = html;

    // Draw sparks inside modal
    bodyEl.querySelectorAll('.mini-spark').forEach(cv => {
      const i = parseInt(cv.dataset.idx); const s = marketData[i];
      const ctx = cv.getContext('2d'); ctx.clearRect(0,0,cv.width,cv.height);
      const up = s.c >= 0; ctx.strokeStyle = up ? '#22c55e' : '#ef4444'; ctx.lineWidth=1.4;
      const min=Math.min(...s.h), max=Math.max(...s.h); const w=cv.width, h=cv.height-4;
      ctx.beginPath();
      s.h.forEach((v,k)=>{ const x = (k/(s.h.length-1))*w; const y = 2 + h - ((v-min)/(max-min||1))*h; if(k===0)ctx.moveTo(x,y); else ctx.lineTo(x,y); });
      ctx.stroke();
    });
  }

  // Initial compact render + live tick
  renderCompact();
  widget.onclick = openModal;
  if (closeBtn) closeBtn.onclick = closeModal;
  modal.onclick = e => { if (e.target === modal) closeModal(); };

  // Live update (compact + modal if open)
  setInterval(() => {
    marketData.forEach(s => {
      const d = (Math.random()-0.48) * (s.s.includes('SPX')? 4.5 : 1.1);
      s.p = Math.max(1, parseFloat((s.p + d).toFixed(2)));
      s.c = parseFloat(((Math.random()-0.49)* (s.s.includes('SPCE')?6.5:3.8)).toFixed(1));
      s.h.push(s.p); if (s.h.length>9) s.h.shift();
    });
    renderCompact();
    if (!modal.classList.contains('hidden')) renderFullTable();
  }, 1350);
}

/* ---------- BLOG (unchanged, 5 EEEI papers) ---------- */
const blogPosts = [ /* kept identical for minimal change */ 
  {id:1,title:"EZER SPACE WORKSHOP: Un Modelo Integral de Educación STEAM Aeroespacial para el Noroeste de México",date:"2026-05-18",author:"MBA Ing. Haniel Fierros • Eben Ezer Aviation",abstract:"Se presenta el diseño, metodología y resultados proyectados del EZER SPACE WORKSHOP...",sections:[{h:"1. Introducción y Justificación",p:"El sector aeroespacial mexicano registró exportaciones por 10,900 millones de USD..."},{h:"2. Metodología Pedagógica",p:"Modelo de enseñanza simultánea..."},{h:"3. Las Cinco Actividades",p:"1. Introducción STEAM... 5. Lanzamiento de cohetes..."},{h:"4. Resultados Esperados",p:"Incremento del 40-60% en interés..."}],tags:["STEAM","Taller","Aeroespacial","Sinaloa"]},
  {id:2,title:"El Primer Simulador de Vuelo Educativo Desarrollado Localmente en Sinaloa: Instalado sobre Aeronave Real",date:"2026-04-12",author:"MBA Ing. Haniel Fierros • Departamento de Ingeniería Aeronáutica Aplicada",abstract:"Descripción del proyecto emblemático...",sections:[{h:"1. Contexto",p:"13 años de experiencia..."},{h:"2. Especificaciones",p:"Aeronave real transformada..."},{h:"3. Impacto",p:"Experiencia real en sistemas aeronáuticos..."}],tags:["Simulador","AFAC","Aeronave Real"]},
  {id:3,title:"Cerrando la Brecha entre Saber y el Hacer: Formación de Capital Humano Aeroespacial en Sinaloa",date:"2026-03-29",author:"Eben Ezer Aviation × Centro de Ciencias de Sinaloa",abstract:"Análisis de la brecha entre formación teórica STEAM...",sections:[{h:"1. El Problema",p:"Los niños y jóvenes de Sinaloa reciben formación teórica pero..."},{h:"2. La Solución",p:"Instalación del Laboratorio..."},{h:"3. Resultados",p:"Incremento medible de competencias..."}],tags:["Brecha","Sinaloa 2030"]},
  {id:4,title:"La Inteligencia Artificial en la Educación: Un Desafío Inaplazable para Docentes e Instituciones",date:"2026-02-21",author:"MBA Ing. Haniel Fierros • Angela Sosa",abstract:"Documento ejecutivo que analiza la integración responsable...",sections:[{h:"1. Contexto Actual",p:"La IA está transformando..."},{h:"2. Propuesta",p:"Capacitación en IA para generar software..."},{h:"3. Recomendaciones",p:"Formación continua..."}],tags:["IA","Educación","Ética"]},
  {id:5,title:"Sinaloa 2030: Semillero de Talento para la Industria Aeroespacial y la Economía del Conocimiento",date:"2026-01-14",author:"Eben Ezer Aviation S.A. de C.V. • Departamento de Ingeniería Aeronáutica Aplicada",abstract:"Visión estratégica que posiciona al Centro de Ciencias...",sections:[{h:"1. Visión",p:"\"A la altura de nuestra identidad\"..."},{h:"2. Aportaciones",p:"Construcción del simulador..."},{h:"3. Solicitud al CCS",p:"Espacio físico, inversión inicial..."}],tags:["Sinaloa 2030","Convenio","CCS"]}
];
function initBlogSection() {
  const grid = document.getElementById('blog-grid'); if (!grid) return;
  grid.innerHTML = '';
  blogPosts.forEach(post => {
    const card = document.createElement('div');
    card.className = `blog-card glass rounded-3xl p-7 cursor-pointer border border-white/10`;
    card.innerHTML = `<div class="flex items-center justify-between text-[10px] tracking-[1.5px] text-[#67f6ff] font-mono mb-3"><div>${post.date}</div><div>EEEI PAPER</div></div>
      <h3 class="font-semibold text-[17px] leading-tight tracking-[-0.2px] mb-3">${post.title}</h3>
      <p class="text-[#94a3b8] text-sm line-clamp-3">${post.abstract}</p>
      <div class="mt-5 flex flex-wrap gap-1.5">${post.tags.map(t=>`<span class="text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10">${t}</span>`).join('')}</div>
      <div class="mt-6 text-xs text-[#67f6ff] flex items-center gap-1">Leer artículo completo →</div>`;
    card.onclick = () => openBlogModal(post.id);
    grid.appendChild(card);
  });
}
function openBlogModal(id) {
  const post = blogPosts.find(p => p.id === id); if (!post) return;
  const modal = document.createElement('div');
  modal.className = `blog-modal fixed inset-0 z-[140] flex items-start justify-center bg-black/95 p-4 pt-10 overflow-auto`;
  let html = `<div class="glass-strong w-full max-w-3xl rounded-3xl overflow-hidden border border-white/10 mb-10">
    <div class="px-8 pt-8 pb-6 border-b border-white/10"><div class="flex items-center justify-between"><div><div class="font-mono text-xs tracking-[2px] text-[#67f6ff]">EEEI • SCIENTIFIC PAPER</div><div class="text-xs text-[#94a3b8] paper-meta mt-1">${post.date} • ${post.author}</div></div><button class="blog-close text-2xl leading-none text-white/60 hover:text-white">×</button></div>
    <h2 class="mt-4 text-2xl md:text-3xl font-semibold tracking-[-0.6px] leading-tight">${post.title}</h2><div class="mt-3 text-sm text-[#94a3b8]">${post.abstract}</div><div class="mt-4 flex gap-2">${post.tags.map(t=>`<span class="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10">${t}</span>`).join('')}</div></div>
    <div class="blog-body px-8 py-9">`;
  post.sections.forEach(sec => { html += `<h3 class="font-semibold">${sec.h}</h3><p class="mt-2 text-[#cbd5e1]">${sec.p}</p>`; });
  html += `</div><div class="bg-black/40 border-t border-white/10 px-8 py-6"><div class="flex flex-wrap gap-3 items-center">
    <button id="blog-quiz-btn" class="btn-secondary px-6 py-2.5 rounded-2xl text-sm">Preguntas de comprensión (demo)</button>
    <button id="blog-cite-btn" class="btn-secondary px-6 py-2.5 rounded-2xl text-sm">Copiar cita APA</button>
    <button id="blog-close-btn" class="ml-auto btn-primary px-8 py-2.5 rounded-2xl text-sm">Cerrar artículo</button>
  </div><div id="blog-quiz-area" class="hidden mt-6 text-sm border-t border-white/10 pt-5"></div></div></div>`;
  modal.innerHTML = html; document.body.appendChild(modal); document.body.style.overflow = 'hidden';
  modal.querySelector('.blog-close').onclick = () => closeBlog(modal);
  modal.querySelector('#blog-close-btn').onclick = () => closeBlog(modal);
  modal.onclick = e => { if (e.target === modal) closeBlog(modal); };
  modal.querySelector('#blog-cite-btn').onclick = () => {
    const cite = `${post.author.split('•')[0].trim()}. (${post.date.split('-')[0]}). ${post.title}. Eben Ezer Aviation.`;
    navigator.clipboard.writeText(cite).then(()=>{ const b=modal.querySelector('#blog-cite-btn'); const o=b.textContent; b.textContent='¡Copiado!'; setTimeout(()=>b.textContent=o,1400); });
  };
  modal.querySelector('#blog-quiz-btn').onclick = () => {
    const qa = modal.querySelector('#blog-quiz-area'); qa.classList.remove('hidden');
    qa.innerHTML = `<div class="font-medium mb-3">Preguntas de comprensión (demo)</div><div class="space-y-4"><div>Q1: ¿Cuál es el crecimiento anual promedio?<br><label class="block mt-1"><input type="radio" name="q1" value="b"> 14%</label></div><div>Q2: ¿Cuántas actividades tiene el taller?<br><label class="block mt-1"><input type="radio" name="q2" value="b"> 5</label></div></div><button id="quiz-submit" class="mt-5 btn-primary px-6 py-2 rounded-2xl text-sm">Calificar</button><div id="quiz-result" class="mt-3 text-xs"></div>`;
    qa.querySelector('#quiz-submit').onclick = () => {
      const r1 = qa.querySelector('input[name="q1"]:checked'); const r2 = qa.querySelector('input[name="q2"]:checked');
      let sc = 0; if (r1 && r1.value==='b') sc++; if (r2 && r2.value==='b') sc++;
      qa.querySelector('#quiz-result').innerHTML = `Puntuación: <span class="font-semibold">${sc}/2</span>. ${sc===2?'¡Excelente!':'Revisa el artículo.'}`;
    };
  };
}
function closeBlog(modal){ modal.style.transition='opacity .2s ease'; modal.style.opacity='0'; setTimeout(()=>{modal.remove(); document.body.style.overflow='';},170); }

/* ---------- DEEP SPACE + SLOW SHOOTING STARS (no suit) ---------- */
function initDeepSpaceBackground() {
  const starsC = document.getElementById('bg-stars');
  const meteorsC = document.getElementById('bg-meteors');
  if (!starsC || !meteorsC) return;

  // Stars (slow drift)
  const sctx = starsC.getContext('2d');
  let sw = starsC.width = window.innerWidth, sh = starsC.height = window.innerHeight;
  const stars = Array.from({length: 280}, () => ({x:Math.random()*sw, y:Math.random()*sh, r:Math.random()*1.15+0.25, a:Math.random()*0.7+0.25}));
  function drawStars() {
    sctx.clearRect(0,0,sw,sh); sctx.fillStyle='#d0e8ff';
    stars.forEach(st => { sctx.globalAlpha = st.a; sctx.beginPath(); sctx.arc(st.x,st.y,st.r,0,Math.PI*2); sctx.fill(); st.y += 0.012; if(st.y>sh) st.y=0; });
    sctx.globalAlpha=1; requestAnimationFrame(drawStars);
  }
  drawStars();

  // Meteors / shooting stars (slow, occasional, nice trails)
  const mctx = meteorsC.getContext('2d');
  let meteors = [];
  function spawnMeteor() {
    if (meteors.length > 4) return;
    meteors.push({
      x: Math.random() * sw * 0.8,
      y: Math.random() * sh * 0.45,
      len: 60 + Math.random()*55,
      speed: 1.6 + Math.random()*1.8,
      angle: (25 + Math.random()*18) * Math.PI / 180,
      life: 1
    });
  }
  setInterval(() => { if (Math.random() < 0.72) spawnMeteor(); }, 920);

  function drawMeteors() {
    mctx.clearRect(0,0,meteorsC.width,meteorsC.height);
    meteors = meteors.filter(m => m.life > 0.02);
    meteors.forEach((m, i) => {
      const dx = Math.cos(m.angle) * m.speed;
      const dy = Math.sin(m.angle) * m.speed;
      m.x += dx; m.y += dy; m.life -= 0.012;

      const grad = mctx.createLinearGradient(m.x, m.y, m.x - m.len * Math.cos(m.angle), m.y - m.len * Math.sin(m.angle));
      grad.addColorStop(0, `rgba(255,255,255,${0.9 * m.life})`);
      grad.addColorStop(1, `rgba(180,210,255,0)`);
      mctx.strokeStyle = grad;
      mctx.lineWidth = 1.3;
      mctx.beginPath();
      mctx.moveTo(m.x, m.y);
      mctx.lineTo(m.x - m.len * Math.cos(m.angle), m.y - m.len * Math.sin(m.angle));
      mctx.stroke();

      // head glow
      mctx.fillStyle = `rgba(200,230,255,${0.7*m.life})`;
      mctx.beginPath(); mctx.arc(m.x, m.y, 1.6, 0, Math.PI*2); mctx.fill();
    });
    requestAnimationFrame(drawMeteors);
  }
  drawMeteors();

  window.addEventListener('resize', () => {
    sw = starsC.width = meteorsC.width = window.innerWidth;
    sh = starsC.height = meteorsC.height = window.innerHeight;
  });
}

/* ---------- ENTRY (kept from V2) ---------- */
function initEntryAnimation() {
  const overlay = document.getElementById('entry-overlay');
  if (!overlay) return;
  if (typeof window.initEntryEarth === 'function') setTimeout(() => window.initEntryEarth(), 40);
  else setTimeout(() => { overlay.classList.add('fade-out'); setTimeout(()=>overlay.remove(),820); }, 1600);
}

/* Expose */
window.EbenEzerV3 = { openBlog: id => { const p=blogPosts.find(x=>x.id===id); if(p) openBlogModal(p.id); } };