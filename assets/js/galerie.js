/* EasyPrepa — filtres (année SUP / SPE, thème) et recherche de la galerie des simulations */
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll(".gcard"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".gchip"));
  var years = Array.prototype.slice.call(document.querySelectorAll(".gyear"));
  var q = document.getElementById("gq"), count = document.getElementById("gcount"), empty = document.getElementById("gempty");
  if (!cards.length) return;
  var cat = "", annee = "";
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function press(list, on) { list.forEach(function (o) { o.setAttribute("aria-pressed", String(o === on)); }); }
  // « Outils » a son propre bouton à côté de SUP / SPE : ses simulations ne sont ni dans SUP ni dans SPE
  function inYear(c) {
    if (!annee) return true;
    if (annee === "OUTILS") return c.dataset.cat === "Outils";
    return c.dataset.annee === annee && c.dataset.cat !== "Outils";
  }
  function apply() {
    // thèmes présents dans l'année choisie : les autres puces sont masquées
    var present = {};
    cards.forEach(function (c) { if (inYear(c)) present[c.dataset.cat] = true; });
    chips.forEach(function (b) { b.hidden = !!b.dataset.cat && !present[b.dataset.cat]; });
    // Outils : pas de thème à choisir, la rangée de puces disparaît
    chips[0].parentNode.hidden = !chips.some(function (b) { return b.dataset.cat && !b.hidden; });
    if (cat && !present[cat]) { cat = ""; press(chips, chips[0]); }
    var words = norm(q.value).split(/\s+/).filter(Boolean), n = 0;
    cards.forEach(function (c) {
      var ok = inYear(c) && (!cat || c.dataset.cat === cat) &&
        words.every(function (w) { return c.dataset.txt.indexOf(w) >= 0; });
      c.hidden = !ok; if (ok) n++;
    });
    count.textContent = n + (n > 1 ? " simulations" : " simulation");
    empty.hidden = n > 0;
  }
  cards.forEach(function (c) { c.dataset.txt = norm(c.textContent); });
  chips.forEach(function (b) { b.addEventListener("click", function () { cat = b.dataset.cat; press(chips, b); apply(); }); });
  years.forEach(function (b) { b.addEventListener("click", function () { annee = b.dataset.annee; press(years, b); apply(); }); });
  q.addEventListener("input", apply);
  apply();
})();
