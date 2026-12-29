(function () {
  var btn = document.querySelector("[data-menu-btn]");
  var nav = document.querySelector("[data-nav]");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var select = document.querySelector("[data-state-select]");
  if (select) {
    select.addEventListener("change", function () {
      if (select.value) window.location.assign(select.value);
    });
  }

  var input = document.querySelector("[data-state-filter]");
  var items = document.querySelectorAll("[data-state-item]");
  var status = document.querySelector("[data-state-status]");
  if (!input || !items.length) return;

  function apply() {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (item) {
      var hay = (item.getAttribute("data-state-item") || "").toLowerCase();
      var match = !q || hay.indexOf(q) !== -1;
      item.hidden = !match;
      if (match) shown += 1;
    });
    if (status) {
      status.textContent = shown === 1 ? "1 state or district matches." : shown + " states and the District of Columbia match.";
      if (!q) status.textContent = "Showing all 50 states and the District of Columbia.";
    }
  }

  input.addEventListener("input", apply);
  apply();
})();
