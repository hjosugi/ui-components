(() => {
  const root = document.documentElement;
  const body = document.body;
  if (!body) return;

  function sync() {
    const scheme = body.getAttribute("data-md-color-scheme");
    root.dataset.theme = scheme === "slate" ? "dark" : "light";
  }

  new MutationObserver(sync).observe(body, {
    attributes: true,
    attributeFilter: ["data-md-color-scheme"],
  });

  sync();
})();
