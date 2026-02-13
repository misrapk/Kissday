document.addEventListener("DOMContentLoaded", () => {
  const introScreen = document.getElementById("introScreen");
  const kissScreen = document.getElementById("kissScreen");
  const kissBtn = document.getElementById("kissBtn");
  const kissMark = document.getElementById("kissMark");
  const kissText = document.getElementById("kissText");
  const zoomArea = document.getElementById("zoomArea");
  const particles = document.getElementById("particles");

  kissBtn.addEventListener("click", () => {
    introScreen.classList.remove("active");
    kissScreen.classList.add("active");

    document.body.classList.add("kiss-active");
    zoomArea.classList.add("zoom-in");

    setTimeout(() => {
      kissMark.classList.add("show");
    }, 300);

    setTimeout(() => {
      kissText.classList.add("show");
    }, 800);

    if (navigator.vibrate) {
      navigator.vibrate([80, 120, 80]);
    }
  });

  /* Floating hearts */
  function launchParticles() {
    setInterval(() => {
      const p = document.createElement("div");
      p.className = "particle";
      p.textContent = "🤍";
      p.style.left = Math.random() * 100 + "vw";
      p.style.animationDuration = Math.random() * 6 + 6 + "s";
      particles.appendChild(p);

      setTimeout(() => p.remove(), 12000);
    }, 900);
  }

  launchParticles();

  /* Double tap for extra kiss */
  let lastTap = 0;

  document.addEventListener("touchend", handleDoubleTap);
  document.addEventListener("click", handleDoubleTap);

  function handleDoubleTap(e) {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;

    if (tapLength < 300 && tapLength > 0) {
      createExtraKiss(e.clientX, e.clientY);

      if (navigator.vibrate) {
        navigator.vibrate(60);
      }
    }

    lastTap = currentTime;
  }

  function createExtraKiss(x, y) {
    const kiss = document.createElement("div");
    kiss.className = "extra-kiss";
    kiss.textContent = "💋";
    kiss.style.left = x + "px";
    kiss.style.top = y + "px";

    document.body.appendChild(kiss);

    setTimeout(() => kiss.remove(), 1000);
  }
});
