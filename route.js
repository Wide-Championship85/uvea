// Keep the original GitHub Pages URLs working after the application moved into site/.
(() => {
  const page = location.pathname.split("/").pop() || "index.html";
  const destination = new URL(`site/pages/${page}${location.search}${location.hash}`, document.baseURI);
  location.replace(destination.href);
})();
