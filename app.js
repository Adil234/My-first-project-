// Scroll reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add(visible);
  });
}, { threshold: 0.15 });

document.querySelectorAll(.reveal).forEach((el) => observer.observe(el));

// Mouse glow effect
const glow = document.getElementById(glow);
document.addEventListener(mousemove, (e) => {
  glow.style.left = e.clientX + px;
  glow.style.top = e.clientY + px;
});
