// document.js — interaksi halaman dokumen lengkap

// Mobile TOC toggle
const tocToggle = document.getElementById('tocToggle');
const toc = document.getElementById('toc');
if (tocToggle && toc) {
  tocToggle.addEventListener('click', () => {
    toc.classList.toggle('open');
    tocToggle.textContent = toc.classList.contains('open') ? 'Tutup' : 'Daftar Isi';
  });
  toc.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toc.classList.remove('open');
      tocToggle.textContent = 'Daftar Isi';
    });
  });
}

// Scroll-spy: highlight active TOC link
const sections = document.querySelectorAll('[data-toc-target]');
const tocLinks = document.querySelectorAll('.toc a');

function onScrollSpy() {
  let current = null;
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 120) current = sec.getAttribute('id');
  });
  tocLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', onScrollSpy, { passive: true });
onScrollSpy();

// Back to top button
const toTop = document.getElementById('toTop');
function onScrollTopBtn() {
  if (!toTop) return;
  toTop.classList.toggle('show', window.scrollY > 600);
}
window.addEventListener('scroll', onScrollTopBtn, { passive: true });
if (toTop) {
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Animate CVE bar chart when it scrolls into view
const chartEl = document.getElementById('docChart');
if (chartEl) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        chartEl.querySelectorAll('.bar').forEach(bar => {
          const h = bar.getAttribute('data-h');
          bar.style.height = h + '%';
        });
        observer.unobserve(chartEl);
      }
    });
  }, { threshold: 0.4 });
  observer.observe(chartEl);
}
