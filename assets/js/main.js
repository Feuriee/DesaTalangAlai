// ==========================================
// DESA TALANG ALAI - MAIN JAVASCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

  // --- LOADING SCREEN ---
  const loader = document.getElementById('loading-screen');
  window.addEventListener('load', () => {
    setTimeout(() => { loader.classList.add('hidden'); }, 1600);
  });

  // --- DARK MODE ---
  const darkToggle = document.getElementById('darkToggle');
  const body = document.documentElement;
  const saved = localStorage.getItem('theme') || 'light';
  body.setAttribute('data-theme', saved);
  updateDarkIcon(saved);

  darkToggle.addEventListener('click', () => {
    const current = body.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateDarkIcon(next);
  });

  function updateDarkIcon(theme) {
    const icon = darkToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  // --- SCROLL TO TOP ---
  const scrollBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('show', window.scrollY > 400);
    updateActiveNav();
  });
  scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // --- ACTIVE NAV ON SCROLL ---
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }

  // --- COUNTER ANIMATION ---
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = +el.getAttribute('data-count');
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString('id-ID');
    }, 16);
  }

  // --- CHARTS ---
  // Donut Chart - Gender
  const ctxDonut = document.getElementById('chartGender');
  if (ctxDonut) {
    const lakiLaki = 665, perempuan = 640, total = lakiLaki + perempuan;
    new Chart(ctxDonut, {
      type: 'doughnut',
      data: {
        labels: ['Laki-laki', 'Perempuan'],
        datasets: [{
          data: [lakiLaki, perempuan],
          backgroundColor: ['#2E7D32', '#8D6E63'],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: true,
        cutout: '70%',
        plugins: {
          legend: { position: 'bottom', labels: { padding: 20, font: { family: 'Poppins', size: 12 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const pct = ((ctx.raw / total) * 100).toFixed(1);
                return ` ${ctx.label}: ${ctx.raw.toLocaleString('id-ID')} (${pct}%)`;
              }
            }
          }
        }
      }
    });
  }

  // Bar Chart - KK per Dusun (placeholder)
  const ctxBar = document.getElementById('chartKK');
  if (ctxBar) {
    new Chart(ctxBar, {
      type: 'bar',
      data: {
        labels: ['Dusun I', 'Dusun II', 'Dusun III', 'Dusun IV'],
        datasets: [{
          label: 'Jumlah KK',
          data: [100, 110, 95, 96],
          backgroundColor: ['#2E7D32','#4CAF50','#8D6E63','#A5D6A7'],
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // Donut Chart - Agama
  const ctxAgama = document.getElementById('chartAgama');
  if (ctxAgama) {
    new Chart(ctxAgama, {
      type: 'doughnut',
      data: {
        labels: ['Islam', 'Non-Muslim'],
        datasets: [{
          data: [1279, 26],
          backgroundColor: ['#2E7D32', '#FFB300'],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: true,
        cutout: '65%',
        plugins: {
          legend: { position: 'bottom', labels: { padding: 16, font: { family: 'Poppins', size: 12 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const pct = ((ctx.raw / 1305) * 100).toFixed(1);
                return ` ${ctx.label}: ${ctx.raw.toLocaleString('id-ID')} (${pct}%)`;
              }
            }
          }
        }
      }
    });
  }

  // --- GALERI FILTER ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galeriItems = document.querySelectorAll('.galeri-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      galeriItems.forEach(item => {
        const show = filter === 'all' || item.getAttribute('data-kategori') === filter;
        item.style.display = show ? 'block' : 'none';
      });
    });
  });

  // --- LIGHTBOX (GLightbox) ---
  if (typeof GLightbox !== 'undefined') {
    GLightbox({ selector: '.galeri-link', touchNavigation: true, loop: true });
  }

  // --- PETA (Leaflet) ---
  const mapEl = document.getElementById('map');
  if (mapEl && typeof L !== 'undefined') {
    const lat = -3.959341, lng = 102.4594224;
    const map = L.map('map').setView([lat, lng], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    L.marker([lat, lng])
      .addTo(map)
      .bindPopup('<b>Kantor Desa Talang Alai</b><br>Kab. Seluma, Bengkulu')
      .openPopup();
  }

  // --- FORM KONTAK ---
  const form = document.getElementById('kontakForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn-submit');
      btn.textContent = 'Mengirim...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Pesan Terkirim! ✓';
        btn.style.background = '#4CAF50';
        setTimeout(() => {
          form.reset();
          btn.textContent = 'Kirim Pesan';
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  // --- AOS INIT ---
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true, offset: 80 });
  }

  // --- NAVBAR SCROLL STYLE ---
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) navbar.style.boxShadow = window.scrollY > 50
      ? '0 4px 20px rgba(0,0,0,0.12)'
      : '0 2px 20px rgba(0,0,0,0.08)';
  });

}); // end DOMContentLoaded
