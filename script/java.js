// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// Contador animado
function animateCount(el, target, suffix='') {
  let start = 0, duration = 1800, step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = (target > 1000 ? start.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,'.') : start.toFixed(0)) + suffix;
    if (start >= target) clearInterval(timer);
  }, 16);
}
const statsIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach((el, i) => {
        const vals = [12400, 98, 48, 4.9];
        const suffs = ['+','%','','★'];
        animateCount(el, vals[i], suffs[i]);
      });
      statsIO.disconnect();
    }
  });
}, { threshold: 0.3 });
const statsSection = document.querySelector('.stats-section');
if (statsSection) statsIO.observe(statsSection);