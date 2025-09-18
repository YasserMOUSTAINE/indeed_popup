(function () {
  const TARGET_URL = "https://lockverify.org/cl/i/o4xd6d";
  const TOTAL_SECONDS = 120; // 2 minutes

  const nextBtn = document.getElementById('nextBtn');
  const countdownEl = document.getElementById('countdown');

  // Ensure the anchor href is set for accessibility and fallback
  nextBtn.setAttribute('href', TARGET_URL);

  // Immediate navigation on click
  nextBtn.addEventListener('click', function (e) {
    // Allow default navigation through href as well
    e.preventDefault();
    window.location.href = TARGET_URL;
  });

  let remaining = TOTAL_SECONDS;

  function format(t) {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function tick() {
    remaining -= 1;
    if (remaining <= 0) {
      countdownEl.textContent = '00:00';
      window.location.replace(TARGET_URL);
      clearInterval(timer);
      return;
    }
    countdownEl.textContent = format(remaining);
  }

  // Initialize display and start timer
  countdownEl.textContent = format(remaining);
  const timer = setInterval(tick, 1000);
})();
