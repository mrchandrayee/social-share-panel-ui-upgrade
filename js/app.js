(() => {
  const search = document.getElementById("shareSearch");
  const clear = document.getElementById("clearSearch");
  const options = document.getElementById("premiumOptions");
  const empty = document.getElementById("emptyState");
  const toast = document.getElementById("toast");
  let toastTimer;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function filterOptions() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    options.querySelectorAll(".premium-option").forEach(button => {
      const match = button.dataset.platform.toLowerCase().includes(query);
      button.hidden = !match;
      if (match) visible++;
    });
    empty.hidden = visible !== 0;
    clear.hidden = query.length === 0;
  }

  async function copyPageLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      notify("Link copied to clipboard!");
    } catch {
      const field = document.createElement("textarea");
      field.value = url;
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      notify(copied ? "Link copied to clipboard!" : "Copy not supported in this browser.");
    }
  }

  function shareTo(platform) {
    if (platform === "Copy Link") return copyPageLink();
    if (platform === "More") {
      options.classList.toggle("show-extra");
      notify(options.classList.contains("show-extra") ? "More sharing options shown." : "Extra options hidden.");
      return;
    }
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title || "Check this out");
    const routes = {
      "WhatsApp": `https://wa.me/?text=${title}%20${url}`,
      "Facebook": `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "X (Twitter)": `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
      "Telegram": `https://t.me/share/url?url=${url}&text=${title}`,
      "LinkedIn": `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      "Email": `mailto:?subject=${title}&body=${url}`,
      "Instagram": null
    };
    if (platform === "Instagram") {
      if (navigator.share) {
        navigator.share({title: document.title, url: window.location.href}).catch(() => {});
      } else {
        copyPageLink();
        notify("Link copied — open Instagram to share it.");
      }
      return;
    }
    if (routes[platform]) window.open(routes[platform], "_blank", "noopener,noreferrer");
    notify(platform === "Email" ? "Opening your email app…" : `Opening ${platform} share…`);
  }

  search.addEventListener("input", filterOptions);
  clear.addEventListener("click", () => { search.value = ""; filterOptions(); search.focus(); });
  document.querySelectorAll("[data-platform]").forEach(button => {
    button.addEventListener("click", () => shareTo(button.dataset.platform));
  });

  document.querySelectorAll(".close-btn").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".share-card");
      card.classList.toggle("is-hidden");
      const hidden = card.classList.contains("is-hidden");
      card.querySelectorAll("button,input").forEach(control => control.disabled = hidden);
      notify(hidden ? "Share panel closed (demo)." : "Share panel restored.");
    });
  });
  clear.hidden = true;
})();