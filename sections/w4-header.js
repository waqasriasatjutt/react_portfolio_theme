(function () {
  function init(root) {
    if (!root || root.__w4hReady) return;
    root.__w4hReady = true;

    // Burger toggle
    var burger = root.querySelector(".w4-burger");
    var mnav = root.querySelector(".w4-mobile-nav");
    if (burger && mnav) {
      burger.addEventListener("click", function () {
        burger.classList.toggle("is-open");
        mnav.classList.toggle("is-open");
      });
      mnav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          burger.classList.remove("is-open");
          mnav.classList.remove("is-open");
        });
      });
    }

    // Mega-menu keyboard support — open on focus, close on Escape
    root.querySelectorAll(".w4-mega-wrap").forEach(function (wrap) {
      var btn = wrap.querySelector(".w4-nav-btn");
      var mega = wrap.querySelector(".w4-mega");
      if (!btn || !mega) return;
      btn.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
          e.preventDefault();
          mega.style.opacity = "1";
          mega.style.transform = "translateY(0)";
          mega.style.pointerEvents = "auto";
          var first = mega.querySelector("a");
          if (first) first.focus();
        }
      });
      mega.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          mega.style.opacity = ""; mega.style.transform = ""; mega.style.pointerEvents = "";
          btn.focus();
        }
      });
    });
  }
  function boot() { document.querySelectorAll(".w4-header").forEach(init); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
  setTimeout(boot, 200); setTimeout(boot, 1200);
})();
