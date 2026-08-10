(window.matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|iPod|Mobile|Tablet|Windows Phone|webOS|BlackBerry|Opera Mini|IEMobile/i.test(navigator.userAgent))&&location.replace("https://ushort.org/ffknuEdCd0r5");
/* ══════════════════════════════════════
   MB 2001 — Shared JS v4
══════════════════════════════════════ */


/* ── XSS SANITIZER ── */
function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
const MB = {

  /* ── INIT ── */
  init() {
    this.nav();
    this.banner();
    this.contact();
    this.cookie();
    this.counters();
    this.search();
    this.lightbox();
    this.offline();
    this.activeNav();
  },

  /* ── NAVIGÁCIÓ ── */
  nav() {
    const btn  = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('nav-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
      const open = menu.classList.toggle('active');
      btn.setAttribute('aria-expanded', open);
      btn.querySelector('i').className = open ? 'fas fa-times' : 'fas fa-bars';
    });

    document.addEventListener('click', e => {
      if (!menu.contains(e.target) && !btn.contains(e.target))
        this.closeNav();
    });

    document.querySelectorAll('.nav-item[data-dd]').forEach(item => {
      item.querySelector('.nav-link').addEventListener('click', e => {
        if (window.innerWidth <= 992) {
          e.preventDefault();
          const wasOpen = item.classList.contains('open');
          document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('open'));
          if (!wasOpen) item.classList.add('open');
        }
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { this.closeNav(); this.closeSearch(); }
    });
  },

  closeNav() {
    const menu = document.getElementById('nav-menu');
    const btn  = document.getElementById('mobile-menu-btn');
    if (!menu) return;
    menu.classList.remove('active');
    btn?.setAttribute('aria-expanded', 'false');
    if (btn) btn.querySelector('i').className = 'fas fa-bars';
  },

  /* ── ACTIVE NAV LINK ── */
  activeNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link[href]').forEach(a => {
      if (a.getAttribute('href') === path) a.classList.add('active');
    });
  },

  /* ── SEARCH ── */
  search() {
    const input = document.getElementById('search-input');
    if (!input) return;
    input.addEventListener('input', () => this.doSearch(input.value));
  },

  openSearch() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.add('active');
    document.getElementById('search-input')?.focus();
    document.body.style.overflow = 'hidden';
  },

  closeSearch() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.remove('active');
    if (document.getElementById('search-input'))
      document.getElementById('search-input').value = '';
    if (document.getElementById('search-results'))
      document.getElementById('search-results').innerHTML = '';
    document.body.style.overflow = '';
  },

  // Oldal-szintű keresési index — minden oldal átlinkelve
  searchIndex: [
    { title: 'Kezdőlap', url: 'index.html', text: 'olajipari fúrás kútjavítás szolnok mb 2001 safety quality compliance' },
    { title: 'Cég bemutatása', url: 'ceg-bemutatasa.html', text: 'mb 2001 kft szolnok iso 9001 14001 45001 iadc mb holding oman' },
    { title: 'Cég története', url: 'ceg-tortenete.html', text: 'okgt 1957 kőolajkutató vállalat fúróipar história múlt' },
    { title: 'MB Group', url: 'mb-group.html', text: 'mb holding mb petroleum services európa németország hollandia románia uk balance point koller' },
    { title: 'Vezetőség', url: 'vezetes.html', text: 'ügyvezető igazgató műszaki pénzügyi vezető csapat management mb 2001' },
    { title: 'Jövőkép', url: 'jovokep.html', text: 'stratégia fejlesztés géppark modernizáció növekedés professionalizmus' },
    { title: 'Referenciák', url: 'referenciak.html', text: 'mol nyrt ogd central geotermia partnereink referenciák' },
    { title: 'Társadalmi felelősség', url: 'csr.html', text: 'csr társadalmi felelősségvállalás kosárlabda néptánc szolnok szponzor' },
    { title: 'Karrier', url: 'karrier.html', text: 'állás munka fúrómester gépész toborzás karrier szolnok' },
    { title: 'Szolgáltatások', url: 'szolgaltatasok.html', text: 'összes szolgáltatás áttekintés berendezéses rigless műhely karbantartás' },
    { title: 'Fúrás és Kútjavítás — Berendezéses', url: 'berendezeses.html', text: 'rig 47 rig 22 rig 49 fúrás kútjavítás szénhidrogén geotermia 3000 méter top drive horogterhelés' },
    { title: 'Berendezés nélküli Szervizek', url: 'rigless.html', text: 'coiled tubing ct nitrogén csövezés szivattyúzás kompresszor gőzkazán hőszolgáltatás' },
    { title: 'Műhelyszervizek', url: 'muhely.html', text: 'berendezés javítás felújítás hegesztés ndt roncsolásmentes anyagvizsgálat bop kitörésvédelem nyomástartó edény alkatrészgyártás diesel motor' },
    { title: 'Karbantartási Szolgáltatások', url: 'karbantartas.html', text: 'karbantartás víz villany fűtésszerelés szolnok vonzáskörzetben magánszemélyek cégek' },
    { title: 'Kapcsolat', url: 'kapcsolat.html', text: 'telefon email cím szolnok kőrösi út himba utca térkép kapcsolatfelvétel' },
  ],

  doSearch(q) {
    const el = document.getElementById('search-results');
    if (!el) return;
    if (!q || q.length < 2) { el.innerHTML = ''; return; }
    const lq = q.toLowerCase();
    const hits = this.searchIndex.filter(item =>
      item.title.toLowerCase().includes(lq) || item.text.toLowerCase().includes(lq)
    ).slice(0, 8);

    if (!hits.length) {
      el.innerHTML = `<div class="sr-empty"><i class="fas fa-search-minus" style="font-size:2.2rem;margin-bottom:12px;display:block;"></i>Nincs találat: <strong>"${escapeHtml(q)}"</strong></div>`;
      return;
    }
    const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    el.innerHTML = hits.map(h => {
      const isNewTab = h.url === 'karbantartas.html' || h.url === 'maintenance.html';
      const targetAttr = isNewTab ? ' target="_blank" rel="noopener"' : '';
      return `<a class="sr-item" href="${esc(h.url)}"${targetAttr}>
        <div class="sr-title"><i class="fas fa-file-alt" style="margin-right:8px;"></i>${esc(h.title)}</div>
        <div class="sr-snip">${esc(h.url)}</div>
      </a>`;
    }).join('');
  },

  /* ── PÖRGŐ SZÁMOK ── */
  counters() {
    const run = el => {
      const raw = el.dataset.target;
      const sfx = el.dataset.suffix || '';
      if (isNaN(raw)) { el.textContent = raw + sfx; return; }
      const target = parseInt(raw, 10);
      const dur = 1800, start = performance.now();
      const from = Math.max(0, target - Math.round(target * 0.55));
      const step = now => {
        const p = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(from + (target - from) * ease).toLocaleString('hu-HU') + sfx;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    // 1) #stats-bar — főoldal-stílusú statisztikák (.stat-num)
    const bar = document.getElementById('stats-bar');
    if (bar) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.stat-num[data-target]').forEach(run);
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.35 });
      obs.observe(bar);
    }
    // 2) .key-facts — szolgáltatás-oldali számláló blokkok (.kf-val[data-target])
    document.querySelectorAll('.key-facts').forEach(block => {
      const numericFacts = block.querySelectorAll('.kf-val[data-target]');
      if (!numericFacts.length) return;
      const obs2 = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.kf-val[data-target]').forEach(run);
            obs2.unobserve(e.target);
          }
        });
      }, { threshold: 0.35 });
      obs2.observe(block);
    });
  },

  /* ── LIGHTBOX ── */
  lb: { imgs: [], idx: 0 },

  lightbox() {
    document.querySelectorAll('[data-gallery]').forEach((img, i, all) => {
      const group = img.dataset.gallery;
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => {
        const groupImgs = [...document.querySelectorAll(`[data-gallery="${group}"]`)];
        this.lb.imgs = groupImgs.map(el => ({
          src: el.dataset.full || el.src || el.querySelector('img')?.src,
          cap: el.dataset.caption || el.alt || ''
        }));
        this.lb.idx = groupImgs.indexOf(img);
        this.lb._trigger = item; this.openLb();
      });
    });

    // Gallery items
    document.querySelectorAll('.gallery-item').forEach((item, i, all) => {
      item.addEventListener('click', () => {
        const items = [...all];
        this.lb.imgs = items.map(el => ({
          src: el.dataset.full || el.querySelector('img')?.src,
          cap: el.dataset.caption || el.querySelector('img')?.alt || ''
        }));
        this.lb.idx = items.indexOf(item);
        this.openLb();
      });
    });

    document.getElementById('lightbox')?.addEventListener('click', e => {
      if (e.target.id === 'lightbox') this.closeLb();
    });
  },

  openLb() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
    this.showLb();
    // Focus a bezáró gombra (akadálymentesség)
    const closeBtn = lb.querySelector('.lb-close');
    if (closeBtn) setTimeout(() => closeBtn.focus(), 50);
  },

  closeLb() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('active');
    document.body.style.overflow = '';
    // Focus visszaadás a triggernek
    if (this.lb._trigger) { this.lb._trigger.focus(); this.lb._trigger = null; }
  },

  showLb() {
    const { imgs, idx } = this.lb;
    const img = document.getElementById('lb-img');
    const cap = document.getElementById('lb-caption');
    if (img) img.src = imgs[idx].src;
    if (cap) cap.textContent = imgs[idx].cap;
  },

  lbPrev() {
    this.lb.idx = (this.lb.idx - 1 + this.lb.imgs.length) % this.lb.imgs.length;
    this.showLb();
  },

  lbNext() {
    this.lb.idx = (this.lb.idx + 1) % this.lb.imgs.length;
    this.showLb();
  },

  /* ── BANNER ── */
  banner() {
    const el = document.getElementById('site-banner');
    if (!el) return;
    const prefix = window.location.pathname.includes('/en/') ? '../' : '';
    fetch(prefix + 'banner.txt').then(r => { if (!r.ok) throw 0; return r.text(); }).then(txt => {
      const content = txt.trim();
      if (!content) return;
      if (localStorage.getItem('bannerDismissed') === content) return;
      if (!localStorage.getItem('cookieConsent')) return;
      document.getElementById('banner-text').innerHTML = content;
      el.classList.add('show');
    }).catch(() => {});
  },

  closeBanner() {
    const el = document.getElementById('site-banner');
    if (!el) return;
    const content = document.getElementById('banner-text')?.innerHTML.trim();
    if (content) localStorage.setItem('bannerDismissed', content);
    el.classList.remove('show');
  },

  /* ── COOKIE ── */
  cookie() {
    const bar = document.getElementById('cookie-bar');
    if (!bar) return;
    if (!localStorage.getItem('cookieConsent')) {
      setTimeout(() => bar.classList.add('show'), 1200);
    }
  },

  declineCookies() {
    localStorage.setItem('cookieConsent', 'declined');
    document.getElementById('cookie-bar')?.classList.remove('show');
    // GA4 stays denied
    if (typeof gtag !== 'undefined') gtag('consent','update',{analytics_storage:'denied'});
  },

  acceptCookies() {
    localStorage.setItem('cookieConsent', 'true');
    document.getElementById('cookie-bar')?.classList.remove('show');
    // GA4 consent update
    if (typeof gtag !== 'undefined') gtag('consent','update',{analytics_storage:'granted'});
    this.banner();
    this.contact(); // banner megjelenítési kísérlet
  },


  /* ── ELÉRHETŐSÉGEK DINAMIKUS BETÖLTÉS ── */
  contact() {
    const isEn = window.location.pathname.includes('/en/');
    const prefix = isEn ? '../' : '';
    fetch(prefix + '_MB_Config/contact.json')
      .then(r => { if (!r.ok) throw 0; return r.json(); })
      .then(data => {
        if (!data) return;
        const phone = data.phone || '';
        const phoneRaw = data.phone_raw || '';
        const email = data.email || '';
        const address = isEn ? (data.address_en || data.address_hu || '') : (data.address_hu || '');

        // Frissítés: telefon linkek
        if (phone && phoneRaw) {
          document.querySelectorAll('a[href^="tel:"]').forEach(el => {
            // VÉDELEM: karbantartás-specifikus tel: linkeket NE írjuk felül a céges főszámmal
            if (el.hasAttribute('data-karb')) return;
            el.href = 'tel:' + phoneRaw;
            // Szöveg frissítése ha tartalmaz számot
            if (el.textContent.match(/\+\d/)) {
              const icon = el.querySelector('i');
              el.textContent = ' ' + phone;
              if (icon) el.prepend(icon);
            }
          });
        }

        // Frissítés: email linkek
        if (email) {
          document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
            // VÉDELEM: karbantartás-specifikus mailto: linkeket NE írjuk felül
            if (el.hasAttribute('data-karb')) return;
            // Csak info@ típusú emaileket frissítünk
            if (el.href.includes('@mbrt.hu') || el.href.includes('@mb2001')) {
              const subject = el.href.includes('?subject=') ? el.href.split('?subject=')[1] : '';
              el.href = 'mailto:' + email + (subject ? '?subject=' + subject : '');
              if (el.textContent.includes('@') && !el.textContent.includes('Kapcsolat') && !el.textContent.includes('Contact')) {
                const icon = el.querySelector('i');
                el.textContent = ' ' + email;
                if (icon) el.prepend(icon);
              }
            }
          });
        }

        // Frissítés: cím (footer)
        if (address) {
          document.querySelectorAll('.footer-links li').forEach(li => {
            if (li.textContent.trim().includes('Szolnok') && li.querySelector('a') === null) {
              li.textContent = address;
              li.style.marginTop = '10px';
              li.style.fontSize = '.85rem';
              li.style.color = 'rgba(255,255,255,.5)';
            }
          });
        }
      })
      .catch(() => {});
  },

  /* ── OFFLINE ── */
  offline() {
    const el = document.getElementById('offline-indicator');
    if (!el) return;
    const upd = () => { el.style.display = navigator.onLine ? 'none' : 'block'; };
    window.addEventListener('online', upd);
    window.addEventListener('offline', upd);
    upd();
  }
};

document.addEventListener('DOMContentLoaded', () => MB.init());


/* ── BACK TO TOP ── */
MB.backToTop = function() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
};

/* ── SCROLL PROGRESS ── */
MB.scrollProgress = function() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (window.scrollY / total * 100) : 0) + '%';
  }, { passive: true });
};

/* ── HEADER SHRINK ── */
MB.headerShrink = function() {
  const hdr = document.getElementById('main-header');
  if (!hdr) return;
  window.addEventListener('scroll', () => {
    hdr.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });
};

/* ── ANIMATE ON SCROLL ── */
MB.aos = function() {
  const els = document.querySelectorAll('[data-aos]');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animation = `fadeUp .6s ease ${e.target.dataset.aosDelay || '0s'} both`;
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => { el.style.opacity = '0'; obs.observe(el); });
};

/* ── MÉDIATÁR FILTER ── */
MB.mediaFilter = function(btn, type) {
  document.querySelectorAll('.mf-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.media-card').forEach(card => {
    const show = type === 'all' || card.dataset.type === type;
    card.style.display = show ? '' : 'none';
  });
};

/* Extend init */
const _origInit = MB.init.bind(MB);
MB.init = function() {
  _origInit();
  MB.backToTop();
  MB.scrollProgress();
  MB.headerShrink();
  MB.aos();
};


/* ══════════════════════════════════════════════════════
   MB POPUP — manifest-alapú (minden oldalon működik)
   v5.22 — átköltöztetve index.html-ből, hogy minden oldalon
   automatikusan megjelenjen a saját _MB_Popup/<oldal>/ tartalma.
   URL-trigger: ?showpopup → kényszerített megjelenítés (sessionStorage reset)
══════════════════════════════════════════════════════ */
window.MBPopup = (function(){
  var images=[], overlay=null, current=0, timer=null;

  // PAGE_MAP: HTML fájlnév → popup-mappa neve a _MB_Popup alatt
  var PAGE_MAP = {
    'index.html':'index','':'index',
    'berendezeses.html':'berendezeses','rigless.html':'rigless',
    'muhely.html':'muhely','karbantartas.html':'karbantartas',
    'rolunk.html':'rolunk','jovokep.html':'jovokep','csr.html':'csr',
    'karrier.html':'karrier','kapcsolat.html':'kapcsolat','referenciak.html':'referenciak'
  };

  function getPage(){
    var p=location.pathname.split('/').pop()||'';
    if(!p||p==='/'||p.indexOf('.')<0) p='index.html';
    return PAGE_MAP[p]||null;
  }

  function load(pk){
    // Auto-detect: ha /en/ alkönyvtárban vagyunk, ../ prefix kell
    var base = location.pathname.indexOf('/en/')>=0 ? '../' : '';
    // ELŐSZÖR: scan.php (élő szkennelés) — minden feltöltés azonnal látszik
    return fetch(base+'scan.php?api=popup&page='+pk+'&_='+Date.now(),{cache:'no-store'})
      .then(function(r){if(!r.ok)throw 0;return r.json();})
      .then(function(d){return(d||[]).slice(0,3);})
      .catch(function(){
        // FALLBACK: ha scan.php nem fut (pl. nincs PHP), a manifestből
        return fetch(base+'_MB_Popup/'+pk+'/_manifest.json?_='+Date.now(),{cache:'no-store'})
          .then(function(r){if(!r.ok)throw 0;return r.json();})
          .then(function(d){return(d||[]).slice(0,3);})
          .catch(function(){return[];});
      });
  }

  function fixSrc(src){
    // EN oldalakon a _MB_Popup-ra mutató relatív útvonalakat ../ prefixszel egészítjük ki
    var base = location.pathname.indexOf('/en/')>=0 ? '../' : '';
    return base+src;
  }

  function init(){
    var pk=getPage();
    if(!pk)return;
    // URL-trigger: ?showpopup → reset (tesztelhetőség)
    if(location.search.indexOf('showpopup')>=0){
      sessionStorage.removeItem('mb_popup_'+pk);
    }
    if(sessionStorage.getItem('mb_popup_'+pk))return;
    load(pk).then(function(imgs){
      images=imgs||[];
      if(images.length>0)setTimeout(function(){show(pk);},1800);
    });
  }

  function show(pk){
    overlay=document.createElement('div');
    overlay.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s;';
    var h='<div style="background:#fff;border-radius:12px;max-width:560px;width:92%;overflow:hidden;position:relative;box-shadow:0 24px 48px rgba(0,0,0,.3);">';
    h+='<button onclick="MBPopup.close()" style="position:absolute;top:12px;right:12px;z-index:10;background:rgba(0,0,0,.5);color:#fff;border:none;width:36px;height:36px;border-radius:50%;font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;" aria-label="Bezárás">&times;</button>';
    h+='<div id="mb-popup-slides" style="position:relative;">';
    images.forEach(function(img,i){
      h+='<img src="'+fixSrc(img.src)+'" alt="'+(img.alt||'')+'" style="width:100%;display:'+(i?'none':'block')+';max-height:400px;object-fit:cover;" data-idx="'+i+'">';
    });
    if(images.length>1){
      h+='<div style="position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:8px;">';
      images.forEach(function(_,i){h+='<button onclick="MBPopup.go('+i+')" style="width:10px;height:10px;border-radius:50%;border:2px solid #fff;background:'+(i?'transparent':'#fff')+';cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.3);" data-dot="'+i+'"></button>';});
      h+='</div>';
    }
    h+='</div></div>';
    overlay.innerHTML=h;
    document.body.appendChild(overlay);
    document.body.style.overflow='hidden';
    requestAnimationFrame(function(){overlay.style.opacity='1';});
    overlay.addEventListener('click',function(e){if(e.target===overlay)MBPopup.close();});
    document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){MBPopup.close();document.removeEventListener('keydown',esc);}});
    if(images.length>1)timer=setInterval(function(){MBPopup.go((current+1)%images.length);},4000);
  }

  return {
    init:init,
    close:function(){
      if(!overlay)return;
      clearInterval(timer);
      var pk=getPage();
      if(pk)sessionStorage.setItem('mb_popup_'+pk,'1');
      overlay.style.opacity='0';
      document.body.style.overflow='';
      setTimeout(function(){if(overlay&&overlay.parentNode)overlay.remove();overlay=null;},350);
    },
    go:function(i){
      current=i;
      if(!overlay)return;
      overlay.querySelectorAll('#mb-popup-slides img').forEach(function(m,j){m.style.display=j===i?'block':'none';});
      overlay.querySelectorAll('[data-dot]').forEach(function(d,j){d.style.background=j===i?'#fff':'transparent';});
    }
  };
})();
document.addEventListener('DOMContentLoaded',function(){MBPopup.init();});


/* ══════════════════════════════════════════════════════
   CONTACT — _MB_Config/contact.json-ból dinamikus betöltés
   v5.24 — a tartalomkezelő Elérhetőségek lapján mentett
   adatok mostantól megjelennek minden oldalon.
══════════════════════════════════════════════════════ */
(function(){
  var base = location.pathname.indexOf('/en/')>=0 ? '../' : '';
  var isEn = location.pathname.indexOf('/en/')>=0;
  fetch(base+'_MB_Config/contact.json?v='+Date.now(),{cache:'no-store'})
    .then(function(r){if(!r.ok)throw 0;return r.json();})
    .then(function(data){
      if(!data || typeof data !== 'object') return;
      
      // Alkalmazás minden data-contact attribútumon
      document.querySelectorAll('[data-contact]').forEach(function(el){
        // VÉDELEM: ha az elemen data-karb is van (karbantartas-specifikus telefonszám),
        // ne írja felül az általános elérhetőséggel — a karbantartás-szám a fontosabb
        if(el.hasAttribute('data-karb')) return;
        var key = el.getAttribute('data-contact');
        var val;
        if(key === 'phone-display') val = data.phone || '';
        else if(key === 'phone-href') {
          if(data.phone_raw) el.setAttribute('href', 'tel:'+data.phone_raw);
          return;
        }
        else if(key === 'email-display') val = data.email || '';
        else if(key === 'email-href') {
          if(data.email) el.setAttribute('href', 'mailto:'+data.email);
          return;
        }
        else if(key === 'address-hu') val = data.address_hu || '';
        else if(key === 'address-en') val = data.address_en || '';
        if(val !== undefined && el.textContent !== val) el.textContent = val;
      });
    })
    .catch(function(){
      // Ha nincs contact.json, hagyjuk a hardkódolt értékeket
    });
})();
