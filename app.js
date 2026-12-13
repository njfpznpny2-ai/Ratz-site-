/* Moteur du site : en général, tu n'as pas besoin de modifier ce fichier. */
(() => {
  const data = window.RATZ_CONTENT || {};
  const $ = (selector) => document.querySelector(selector);
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);

  $("#heroDescription").textContent = data.heroDescription || "";
  $("#communityText").textContent = data.communityText || "";
  $("#year").textContent = new Date().getFullYear();

  const discord = data.discordUrl || "";
  const discordButton = $("#discordButton");
  const heroDiscord = $("#heroDiscord");
  if (discord) {
    discordButton.href = discord; discordButton.target = "_blank"; discordButton.rel = "noopener noreferrer";
    heroDiscord.href = discord; heroDiscord.target = "_blank"; heroDiscord.rel = "noopener noreferrer";
  } else {
    discordButton.href = "mailto:contact@ratz.example";
    discordButton.textContent = "Lien Discord à ajouter";
  }

  $("#gameGrid").innerHTML = (data.games || []).map(game => `
    <article class="game-card">
      <div class="game-symbol">${safe(game.symbol)}</div>
      <p class="card-label">${safe(game.category)}</p>
      <h3>${safe(game.name)}</h3><p>${safe(game.detail)}</p>
    </article>`).join("");

  $("#newsGrid").innerHTML = (data.news || []).map(item => `
    <article class="info-card"><div class="card-topline"><span>${safe(item.category)}</span><time>${safe(item.date)}</time></div>
      <h3>${safe(item.title)}</h3><p>${safe(item.description)}</p></article>`).join("");

  $("#clipsGrid").innerHTML = (data.clips || []).map(clip => `
    <article class="info-card clip-card"><div class="clip-icon">▶</div><h3>${safe(clip.title)}</h3>
      <p>${safe(clip.description)}</p>${clip.url ? `<a class="text-link" href="${safe(clip.url)}" target="_blank" rel="noopener noreferrer">Voir le clip ↗</a>` : `<span class="coming-soon">Lien à ajouter dans content.js</span>`}</article>`).join("");

  const toggle = $("#menuToggle"), nav = $("#mainNav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
  }));
})();
