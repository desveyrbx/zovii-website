/**
 * components.js
 * Automatically loads the shared navbar and footer into every page.
 * Just include this script and make sure you have:
 *   <div id="navbar"></div>
 *   <div id="footer"></div>
 */

(function () {
  function loadComponent(id, path) {
    const container = document.getElementById(id);
    if (!container) return;

    fetch(path)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${path}`);
        return res.text();
      })
      .then((html) => {
        container.innerHTML = html;

        // Set current year in footer if present
        if (id === "footer") {
          const yearEl = container.querySelector("#current-year");
          if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
          }
        }
      })
      .catch((err) => {
        console.error(err);
        container.innerHTML = `<!-- Failed to load ${path} -->`;
      });
  }

  // Load both components
  loadComponent("navbar", "/components/navbar.html");
  loadComponent("footer", "/components/footer.html");
})();
