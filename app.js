/* PETRONIAM — static export interactions (menu + catalog filter) */
(function () {
  var toggles = document.querySelectorAll("[data-menu-toggle]");
  var panel = document.getElementById("mobileNav");
  function setMenu(open) {
    if (!panel) return;
    if (open) { panel.removeAttribute("hidden"); document.body.classList.add("menu-open"); }
    else { panel.setAttribute("hidden", ""); document.body.classList.remove("menu-open"); }
    toggles.forEach(function (b) { b.setAttribute("aria-expanded", String(open)); });
  }
  toggles.forEach(function (b) {
    b.addEventListener("click", function () { setMenu(panel && panel.hasAttribute("hidden")); });
  });
  document.querySelectorAll("[data-menu-close]").forEach(function (b) {
    b.addEventListener("click", function () { setMenu(false); });
  });

  var grid = document.getElementById("productGrid");
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".product-card"));
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var search = document.getElementById("catalogSearch");
  var count = document.getElementById("catalogCount");
  var empty = document.getElementById("catalogEmpty");
  var activeCat = "all";
  var term = "";

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var okCat = activeCat === "all" || card.getAttribute("data-category") === activeCat;
      var okTerm = !term || (card.getAttribute("data-search") || "").indexOf(term) !== -1;
      var visible = okCat && okTerm;
      card.style.display = visible ? "" : "none";
      if (visible) shown += 1;
    });
    if (count) count.textContent = shown.toLocaleString("fa-IR") + " کالا";
    if (empty) empty.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeCat = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.classList.toggle("active", c === chip); });
      apply();
    });
  });
  if (search) {
    search.addEventListener("input", function () {
      term = search.value.trim().toLowerCase();
      apply();
    });
  }
  apply();
})();
