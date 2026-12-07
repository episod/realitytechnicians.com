// Respect prefers-reduced-motion: stop the spotlight loops and hand back
// manual controls instead of autoplaying motion.
(function () {
  if (!window.matchMedia || !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  document.querySelectorAll(".spotlight video").forEach(function (video) {
    video.autoplay = false;
    video.loop = false;
    video.controls = true;
    video.pause();
  });
})();