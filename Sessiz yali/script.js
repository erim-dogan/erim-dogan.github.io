document.addEventListener('DOMContentLoaded', () => {

  // 1. Mobile Drawer Navigation Logic
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // 2. Interactive Decibel & Urban Stress Simulator + Walking Distance Mode
  const simSlider = document.getElementById('sim-slider');
  const simDbText = document.getElementById('sim-db-text');
  const simModeLabel = document.getElementById('sim-mode-label');
  const simStatusBadge = document.getElementById('sim-status-badge');
  const simBar = document.getElementById('sim-bar');
  const simDistanceInsight = document.getElementById('sim-distance-insight');
  const presetStadium = document.getElementById('preset-stadium');
  const presetStreet = document.getElementById('preset-street');
  const presetQuiet = document.getElementById('preset-quiet');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const distanceBtns = document.querySelectorAll('.distance-btn');
  const jumpDistanceBtns = document.querySelectorAll('[data-jump-distance]');

  const walkIconSvg = (colorClass) => `
    <svg class="w-4 h-4 ${colorClass} mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="13" cy="4.5" r="2"/>
      <path d="M12.5 8.5 11 13.5"/>
      <path d="M11 13.5 14.5 16.5 15.5 21"/>
      <path d="M11 13.5 8.5 17 6.5 21"/>
      <path d="M8 12.5 10 10 12.5 9 15 11.5 17.5 11"/>
    </svg>
  `;

  const DISTANCE_DATA = {
    '5': {
      db: 108,
      title: '5 Dk · Stadyum Dibi',
      stat: '%100 Ciddi Etki',
      detail: 'Tezahürat, kalabalık ve eve dönüş trafiği',
      sample: '3 katılımcı',
      colorClass: 'text-red-400',
      borderClass: 'border-red-500/40',
      bgClass: 'bg-red-950/25'
    },
    '10': {
      db: 96,
      title: '10 Dk · Orta Halka',
      stat: '%100 Korna ve Trafik',
      detail: 'Cam kapatma, iş/okul sonrası dinlenememe',
      sample: '3 katılımcı',
      colorClass: 'text-yellow-400',
      borderClass: 'border-yellow-500/40',
      bgClass: 'bg-yellow-950/20'
    },
    '15': {
      db: 82,
      title: '15+ Dk · Dış Çeper',
      stat: '%100 Etkileniyor (Korna ve trafik)',
      detail: 'Otopark krizi, metro/tramvay kalabalığı, uyku bölünmesi',
      sample: '5 katılımcı',
      colorClass: 'text-sky-400',
      borderClass: 'border-sky-400/40',
      bgClass: 'bg-sky-950/25'
    }
  };

  function resetInsightBox() {
    if (!simDistanceInsight) return;
    simDistanceInsight.className = 'mt-4 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs sm:text-sm text-slate-300 flex items-start gap-3';
    simDistanceInsight.innerHTML = `
      <i class="fa-solid fa-circle-info text-slate-400 mt-0.5 shrink-0"></i>
      <span>Yürüme mesafesine göre saha anketi özetini görmek için yukarıdan <strong>5 Dk</strong>, <strong>10 Dk</strong> veya <strong>15+ Dk</strong> seçin.</span>
    `;
  }

  function updateSimulator(dbValue, modeText = 'Mevcut Seviye') {
    const val = Math.max(30, Math.min(120, dbValue));

    if (simSlider) simSlider.value = val;
    if (simModeLabel) simModeLabel.innerText = modeText;
    if (simDbText) simDbText.innerHTML = `${val} <span class="text-xl font-bold">dB</span>`;

    const percent = ((val - 30) / 90) * 100;
    if (simBar) simBar.style.width = `${percent}%`;

    if (val < 65) {
      simDbText.className = 'text-4xl sm:text-5xl font-black text-green-400';
      simStatusBadge.className = 'px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-green-950/80 text-green-400 border border-green-800/60';
      simStatusBadge.innerText = 'İdeal Konut Ortamı';
    } else if (val >= 65 && val < 90) {
      simDbText.className = 'text-4xl sm:text-5xl font-black text-yellow-400';
      simStatusBadge.className = 'px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-yellow-950/80 text-yellow-400 border border-yellow-800/60';
      simStatusBadge.innerText = 'Rahatsızlık & Konsantrasyon Kaybı';
    } else {
      simDbText.className = 'text-4xl sm:text-5xl font-black text-red-500';
      simStatusBadge.className = 'px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-red-950/80 text-red-400 border border-red-800/60';
      simStatusBadge.innerText = 'Yüksek Risk & Kentsel Stres';
    }
  }

  function selectDistance(key) {
    const data = DISTANCE_DATA[key];
    if (!data) return;

    presetBtns.forEach(btn => btn.classList.remove('active'));
    distanceBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.distance === key);
    });

    updateSimulator(data.db, `${data.title} · Temsili Seviye`);

    if (simDistanceInsight) {
      simDistanceInsight.className = `mt-4 p-4 rounded-2xl ${data.bgClass} border ${data.borderClass} text-xs sm:text-sm text-slate-200 flex items-start gap-3`;
      simDistanceInsight.innerHTML = `
        ${walkIconSvg(data.colorClass)}
        <div>
          <strong class="${data.colorClass}">${data.stat}</strong>
          <span class="text-slate-400"> (${data.sample})</span>
          <span class="text-slate-300"> — Öne çıkan: ${data.detail}.</span>
        </div>
      `;
    }
  }

  // Slider Event Listener
  if (simSlider) {
    simSlider.addEventListener('input', (e) => {
      presetBtns.forEach(btn => btn.classList.remove('active'));
      distanceBtns.forEach(btn => btn.classList.remove('active'));
      resetInsightBox();
      updateSimulator(parseInt(e.target.value, 10), 'Özel Seviye');
    });
  }

  // Scenario Preset Listeners
  if (presetStadium) {
    presetStadium.addEventListener('click', () => {
      distanceBtns.forEach(btn => btn.classList.remove('active'));
      presetBtns.forEach(btn => btn.classList.remove('active'));
      presetStadium.classList.add('active');
      resetInsightBox();
      updateSimulator(110, 'Mevcut Seviye');
    });
  }

  if (presetStreet) {
    presetStreet.addEventListener('click', () => {
      distanceBtns.forEach(btn => btn.classList.remove('active'));
      presetBtns.forEach(btn => btn.classList.remove('active'));
      presetStreet.classList.add('active');
      resetInsightBox();
      updateSimulator(105, 'Mevcut Seviye');
    });
  }

  if (presetQuiet) {
    presetQuiet.addEventListener('click', () => {
      distanceBtns.forEach(btn => btn.classList.remove('active'));
      presetBtns.forEach(btn => btn.classList.remove('active'));
      presetQuiet.classList.add('active');
      resetInsightBox();
      updateSimulator(40, 'Mevcut Seviye');
    });
  }

  // Walking Distance Button Listeners
  distanceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      selectDistance(btn.dataset.distance);
    });
  });

  // Jump from Summary Cards to Simulator
  jumpDistanceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.jumpDistance;
      selectDistance(key);
      const simSection = document.getElementById('simulator');
      if (simSection) {
        simSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Initialize Simulator with 105 dB default
  updateSimulator(105);

  // 3. Human Rights Framework Interactive Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('active', 'border-yellow-400', 'text-yellow-400');
        b.classList.add('border-transparent', 'text-slate-400');
      });

      btn.classList.add('active', 'border-yellow-400', 'text-yellow-400');
      btn.classList.remove('border-transparent', 'text-slate-400');

      tabPanels.forEach(panel => panel.classList.add('hidden'));

      const activePanel = document.getElementById(`tab-content-${index + 1}`);
      if (activePanel) activePanel.classList.remove('hidden');
    });
  });

  // 4. Interactive Pledge Action & Counter
  const pledgeBtn = document.getElementById('pledge-action-btn');
  const pledgeCounterEl = document.getElementById('pledge-count-number');
  let hasPledged = false;

  if (pledgeBtn && pledgeCounterEl) {
    pledgeBtn.addEventListener('click', () => {
      if (!hasPledged) {
        let count = parseInt(pledgeCounterEl.innerText, 10) || 143;
        count += 1;
        pledgeCounterEl.innerText = count;
        hasPledged = true;

        pledgeBtn.classList.remove('from-yellow-500', 'to-amber-500', 'hover:from-yellow-400', 'hover:to-amber-400');
        pledgeBtn.classList.add('bg-green-600', 'text-white', 'cursor-default');
        pledgeBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i><span>Taahhüdünüz Kaydedildi!</span>';
      }
    });
  }

});