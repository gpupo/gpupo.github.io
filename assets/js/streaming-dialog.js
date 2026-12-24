(() => {
  const dialog = document.getElementById("streaming-dialog");
  if (typeof dialog?.showModal !== "function") return;

  const itemTitle = document.getElementById("streaming-dialog-title");
  const searchLabel = document.getElementById("streaming-dialog-label");
  const defaultLabel = searchLabel.textContent;
  const artistName = document.getElementById("streaming-dialog-artist");
  const serviceList = dialog.querySelector("ul");
  const services = Array.from(serviceList.querySelectorAll("[data-service]"));
  const preferenceKey = "gpupo.streaming-service";
  let preferredService;
  let opener;

  try {
    preferredService = localStorage.getItem(preferenceKey);
  } catch {
    // The selector also works when browser storage is unavailable.
  }

  document.querySelectorAll("[data-streaming-track]").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-streaming-track]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const { artist, title, kind, query: customQuery, spotifyUrl } = link.dataset;
    const query = encodeURIComponent(customQuery || (artist ? `${artist} ${title}` : title));
    itemTitle.textContent = title;
    searchLabel.textContent = searchLabel.dataset[kind] || defaultLabel;
    artistName.textContent = artist;
    artistName.hidden = !artist;
    services.forEach((service) => {
      service.href = service.dataset.service === "spotify" && spotifyUrl
        ? spotifyUrl
        : service.dataset.search + query;
    });

    const preferred = services.find((service) => service.dataset.service === preferredService);
    if (preferred) serviceList.prepend(preferred.parentElement);
    const firstService = serviceList.querySelector("[data-service]");
    firstService.setAttribute("autofocus", "");
    dialog.showModal();
    firstService.removeAttribute("autofocus");
    opener = link;
    event.preventDefault();
  });

  dialog.addEventListener("click", (event) => {
    const service = event.target.closest("[data-service]");
    if (service) {
      preferredService = service.dataset.service;
      try {
        localStorage.setItem(preferenceKey, preferredService);
      } catch {
        // Keep the preference for the current page.
      }
      return;
    }

    if (event.target !== dialog) return;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX >= right ||
        event.clientY < top || event.clientY >= bottom) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    opener?.focus();
  });
})();
