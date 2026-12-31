document.querySelectorAll("#book-dialog, #streaming-dialog").forEach((dialog) => {
  if (typeof dialog?.showModal !== "function") return;

  const book = dialog.id === "book-dialog";
  const trigger = book ? "[data-book-link]" : "[data-streaming-track]";
  const itemTitle = dialog.querySelector("h2");
  const searchLabel = dialog.querySelector(".streaming-dialog-label");
  const defaultLabel = searchLabel.textContent;
  const artistName = dialog.querySelector(".streaming-dialog-header p");
  const copy = dialog.querySelector("[data-copy-reference]");
  const status = dialog.querySelector(".reference-status");
  const serviceList = dialog.querySelector("ul");
  const services = Array.from(serviceList.querySelectorAll("[data-service]"));
  const preferenceKey = book ? "gpupo.book-service" : "gpupo.streaming-service";
  let preferredService;
  let opener;

  try {
    preferredService = localStorage.getItem(preferenceKey);
  } catch {
    // The selector also works when browser storage is unavailable.
  }

  copy.addEventListener("click", async () => {
    const source = opener;
    const text = [itemTitle.textContent, artistName.textContent].filter(Boolean).join(" — ");
    try {
      await navigator.clipboard.writeText(text);
      if (opener === source) status.textContent = copy.dataset.copied;
    } catch {
      if (opener !== source) return;
      const field = document.createElement("input");
      field.readOnly = true;
      field.value = text;
      field.setAttribute("aria-label", copy.getAttribute("aria-label"));
      status.replaceChildren(copy.dataset.manual, field);
      field.focus();
      field.select();
    }
  });

  document.querySelectorAll(trigger).forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest(trigger);
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const { artist = link.dataset.author, title, kind, query: customQuery } = link.dataset;
    const query = encodeURIComponent(customQuery || (artist ? `${artist} ${title}` : title));
    status.replaceChildren();
    itemTitle.textContent = title;
    searchLabel.textContent = searchLabel.dataset[kind] || defaultLabel;
    artistName.textContent = artist;
    artistName.hidden = !artist;
    services.forEach((service) => {
      service.href = link.dataset[service.dataset.service + "Url"] || service.dataset.search + query;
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
});
