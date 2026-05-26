// TC Learn injection test - external script
// Loaded via jsdelivr from a public Gist.
// If you see "EXTERNAL SCRIPT WORKS" in the test-2 div, this method works.
(function () {
  var el = document.getElementById("test-2");
  if (el) {
    el.textContent = "EXTERNAL SCRIPT WORKS";
    el.style.color = "#1d4540";
    el.style.fontWeight = "700";
  }
})();
