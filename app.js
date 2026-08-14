(function () {
  "use strict";

  const { packages, factions, lords } = window.TWW_DATA;
  const STORAGE_KEY = "tww-owned-packages";

  const GAME_LABELS = { TWW1: "Total War: WARHAMMER", TWW2: "Total War: WARHAMMER II", TWW3: "Total War: WARHAMMER III" };
  const GAME_ORDER = ["TWW1", "TWW2", "TWW3"];
  const PRICES_ENDPOINT = "/api/prices";
  const LANG_STORAGE_KEY = "tww-lang";
  const LOCALE_BY_LANG = { pt: "pt-BR", en: "en-US" };
  // A moeda acompanha o idioma: PT-BR busca preço da Steam-BR (BRL), EN-US da Steam-US (USD).
  // Não é só reformatar o número — é uma região/moeda diferente vinda direto da Steam.
  const CC_BY_LANG = { pt: "br", en: "us" };

  // Nomes de pacotes/facções/lords ficam nos títulos oficiais em inglês nos dois idiomas
  // (são nomes próprios de produto) — só o texto da própria interface é traduzido aqui.
  const STRINGS = {
    pt: {
      title: "Total War: Warhammer — DLC & Lords Tracker",
      subtitle:
        "Immortal Empires · marque o que você já possui na barra lateral e veja quais Legendary Lords cada facção libera e quantos você ganharia com cada pacote.",
      typeLabels: {
        base: "Jogo base",
        "race-pack": "Race Pack",
        "campaign-pack": "Campaign / Lord Pack",
        "lord-pack": "Lord Pack",
        free: "Conteúdo gratuito",
      },
      lordsUnlocked: (n, total) => `${n} / ${total} Legendary Lords desbloqueados`,
      packagesSelected: (n, total) => `${n} / ${total} pacotes marcados`,
      pricesLoading: "buscando preços na Steam…",
      pricesUnavailable: (cmd, url) => `preços indisponíveis — rode <code>${cmd}</code> e abra ${url}`,
      free: "Grátis",
      perLordSuffix: "/ lord",
      discountFrom: (final, initial, pct) => `${final} (de ${initial}, -${pct}%)`,
      diagramTooltip: (name, count, isOwned) =>
        `${name} (${count} lords) — clique para ${isOwned ? "desmarcar" : "marcar"} posse`,
    },
    en: {
      title: "Total War: Warhammer — DLC & Lords Tracker",
      subtitle:
        "Immortal Empires · check what you already own in the sidebar to see which Legendary Lords each faction unlocks, and how many more you'd get from each package.",
      typeLabels: {
        base: "Base game",
        "race-pack": "Race Pack",
        "campaign-pack": "Campaign / Lord Pack",
        "lord-pack": "Lord Pack",
        free: "Free content",
      },
      lordsUnlocked: (n, total) => `${n} / ${total} Legendary Lords unlocked`,
      packagesSelected: (n, total) => `${n} / ${total} packages selected`,
      pricesLoading: "fetching prices from Steam…",
      pricesUnavailable: (cmd, url) => `prices unavailable — run <code>${cmd}</code> and open ${url}`,
      free: "Free",
      perLordSuffix: "/ lord",
      discountFrom: (final, initial, pct) => `${final} (from ${initial}, -${pct}% off)`,
      diagramTooltip: (name, count, isOwned) =>
        `${name} (${count} lords) — click to ${isOwned ? "unmark" : "mark"} as owned`,
    },
  };

  function loadLang() {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "en" ? "en" : "pt";
  }

  let lang = loadLang();

  function t() {
    return STRINGS[lang];
  }

  function setLang(next) {
    if (next !== "pt" && next !== "en") return;
    lang = next;
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    render();
    loadPrices(CC_BY_LANG[lang]); // troca de idioma troca de região/moeda também; no-op se já tiver em cache
  }

  const packageById = Object.fromEntries(packages.map((p) => [p.id, p]));
  const factionById = Object.fromEntries(factions.map((f) => [f.id, f]));
  const lordsByPackage = groupBy(lords, "packageId");
  const lordsByFaction = groupBy(lords, "factionId");

  function groupBy(arr, key) {
    const out = {};
    for (const item of arr) {
      (out[item[key]] ||= []).push(item);
    }
    return out;
  }

  function loadOwned() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) return new Set(saved);
    } catch (e) {
      /* ignore corrupt storage */
    }
    return new Set(packages.filter((p) => p.type === "free").map((p) => p.id));
  }

  let owned = loadOwned();

  function saveOwned() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...owned]));
  }

  function ownedLordIds() {
    const set = new Set();
    for (const pkgId of owned) {
      for (const lord of lordsByPackage[pkgId] || []) set.add(lord.id);
    }
    return set;
  }

  function newLordsIfBought(pkgId, alreadyOwned) {
    return (lordsByPackage[pkgId] || []).filter((l) => !alreadyOwned.has(l.id)).length;
  }

  function toggleOwned(pkgId) {
    if (owned.has(pkgId)) owned.delete(pkgId);
    else owned.add(pkgId);
    saveOwned();
    render();
  }

  // --- Preços via proxy local (server.py) ---
  // Um fetch direto pro Steam a partir da página travaria por CORS, então
  // pedimos pro nosso próprio servidor buscar. Se o site foi aberto via
  // file:// (sem rodar server.py), esse fetch falha e a gente só some com
  // os preços em silêncio — o resto do app continua funcionando normal.
  //
  // Preços ficam em cache por região (cc), não por idioma: trocar de PT-BR pra
  // EN-US busca de novo na Steam-US (USD) na primeira vez, depois fica em cache
  // igual a região BR, então voltar o idioma não refaz o fetch.
  let pricesByCc = {}; // cc -> { appid: entry }
  let priceStatusByCc = {}; // cc -> idle | loading | loaded | unavailable

  function currentCc() {
    return CC_BY_LANG[lang];
  }

  function currentPrices() {
    return pricesByCc[currentCc()] || {};
  }

  function currentPriceStatus() {
    return priceStatusByCc[currentCc()] || "idle";
  }

  async function loadPrices(cc) {
    const appIds = packages.filter((p) => p.appId).map((p) => p.appId);
    if (appIds.length === 0) return;
    if (priceStatusByCc[cc] === "loading" || priceStatusByCc[cc] === "loaded") return;

    priceStatusByCc[cc] = "loading";
    renderSidebar();

    try {
      const url = `${PRICES_ENDPOINT}?appids=${appIds.join(",")}&cc=${cc}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      pricesByCc[cc] = await res.json();
      priceStatusByCc[cc] = "loaded";
    } catch (e) {
      priceStatusByCc[cc] = "unavailable";
    }
    renderSidebar();
  }

  function formatCurrency(cents, currency) {
    return (cents / 100).toLocaleString(LOCALE_BY_LANG[lang], { style: "currency", currency: currency || "USD" });
  }

  function formatPrice(pkg) {
    const entry = currentPrices()[String(pkg.appId)];
    if (!entry || entry.error) return null;
    if (entry.is_free) return { text: t().free, discounted: false, perLord: null };

    const po = entry.price;
    if (!po) return null;

    const lordCount = (lordsByPackage[pkg.id] || []).length;
    const perLord = lordCount > 1 ? `${formatCurrency(po.final / lordCount, po.currency)} ${t().perLordSuffix}` : null;

    // final_formatted/initial_formatted já vêm prontos da Steam na moeda/região certa (cc
    // determina a moeda), então confiamos neles direto; o fallback só entra se faltarem.
    const final = po.final_formatted || formatCurrency(po.final, po.currency);
    if (po.discount_percent > 0) {
      const initial = po.initial_formatted || formatCurrency(po.initial, po.currency);
      return { text: t().discountFrom(final, initial, po.discount_percent), discounted: true, perLord };
    }
    return { text: final, discounted: false, perLord };
  }

  function renderHeader() {
    document.documentElement.lang = LOCALE_BY_LANG[lang];
    document.title = t().title;
    document.getElementById("app-title").textContent = t().title;
    document.getElementById("app-subtitle").textContent = t().subtitle;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  function renderSidebar() {
    renderHeader();
    const ownedLords = ownedLordIds();
    const summary = document.getElementById("sidebar-summary");
    let priceNote = "";
    const priceStatus = currentPriceStatus();
    if (priceStatus === "loading") priceNote = t().pricesLoading;
    else if (priceStatus === "unavailable")
      priceNote = t().pricesUnavailable("python3 server.py", "http://127.0.0.1:8765");
    summary.innerHTML = `<strong>${t().lordsUnlocked(ownedLords.size, lords.length)}</strong>
      <br /><span style="color:var(--text-dim)">${t().packagesSelected(owned.size, packages.length)}</span>
      ${priceNote ? `<br /><span style="color:var(--text-dim);font-size:0.75rem">${priceNote}</span>` : ""}`;

    const container = document.getElementById("package-groups");
    container.innerHTML = "";

    for (const game of GAME_ORDER) {
      const group = document.createElement("div");
      group.className = "package-group";
      const h2 = document.createElement("h2");
      h2.textContent = GAME_LABELS[game];
      group.appendChild(h2);

      for (const pkg of packages.filter((p) => p.game === game)) {
        group.appendChild(renderPackageRow(pkg, ownedLords));
      }
      container.appendChild(group);
    }
  }

  function renderPackageRow(pkg, ownedLords) {
    const row = document.createElement("div");
    row.className = "package-row";

    const main = document.createElement("div");
    main.className = "package-row-main";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = owned.has(pkg.id);
    checkbox.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleOwned(pkg.id);
    });

    // Construído via createElement/textContent (não innerHTML) porque priceInfo.text vem
    // formatado pela Steam API (via server.py) — texto externo não deve virar HTML sem escape.
    const name = document.createElement("span");
    name.className = "package-name";
    name.appendChild(document.createTextNode(pkg.name));

    const typeSpan = document.createElement("span");
    typeSpan.className = "package-type";
    typeSpan.textContent = `${t().typeLabels[pkg.type] || pkg.type} · ${(lordsByPackage[pkg.id] || []).length} lords`;
    name.appendChild(typeSpan);

    const priceInfo = pkg.appId ? formatPrice(pkg) : null;
    if (priceInfo) {
      const priceSpan = document.createElement("span");
      priceSpan.className = priceInfo.discounted ? "package-price discounted" : "package-price";
      priceSpan.appendChild(document.createTextNode(priceInfo.text));
      if (priceInfo.perLord) {
        priceSpan.appendChild(document.createTextNode(" "));
        const perLordSpan = document.createElement("span");
        perLordSpan.className = "package-per-lord";
        perLordSpan.textContent = `(${priceInfo.perLord})`;
        priceSpan.appendChild(perLordSpan);
      }
      name.appendChild(priceSpan);
    }

    const badge = document.createElement("span");
    const isOwned = owned.has(pkg.id);
    if (isOwned) {
      badge.className = "badge badge-owned";
      badge.textContent = `${(lordsByPackage[pkg.id] || []).length} lords`;
    } else {
      const gain = newLordsIfBought(pkg.id, ownedLords);
      badge.className = "badge badge-new";
      badge.textContent = `+${gain} lords`;
    }

    main.append(checkbox, name, badge);

    const lordsPanel = document.createElement("div");
    lordsPanel.className = "package-lords";
    const ul = document.createElement("ul");
    for (const lord of lordsByPackage[pkg.id] || []) {
      const li = document.createElement("li");
      li.textContent = `${lord.name} (${factionById[lord.factionId]?.name || lord.factionId})`;
      ul.appendChild(li);
    }
    lordsPanel.appendChild(ul);

    main.addEventListener("click", () => {
      lordsPanel.classList.toggle("open");
    });

    row.append(main, lordsPanel);
    return row;
  }

  function renderFactions() {
    const ownedLords = ownedLordIds();
    const container = document.getElementById("factions");
    container.innerHTML = "";

    const sortedFactions = [...factions].sort((a, b) => a.name.localeCompare(b.name));

    for (const faction of sortedFactions) {
      const factionLords = lordsByFaction[faction.id] || [];
      if (factionLords.length === 0) continue;
      container.appendChild(renderFactionCard(faction, factionLords, ownedLords));
    }
  }

  function renderFactionCard(faction, factionLords, ownedLords) {
    const card = document.createElement("div");
    card.className = "faction-card";

    const ownedCount = factionLords.filter((l) => ownedLords.has(l.id)).length;

    const h3 = document.createElement("h3");
    h3.innerHTML = `${faction.name} <span class="faction-progress">${ownedCount}/${factionLords.length}</span>`;
    card.appendChild(h3);

    card.appendChild(renderFactionDiagram(factionLords));

    const ul = document.createElement("ul");
    ul.className = "faction-lords";
    const byPackage = groupBy(factionLords, "packageId");
    const orderedPkgIds = Object.keys(byPackage).sort(
      (a, b) => packages.findIndex((p) => p.id === a) - packages.findIndex((p) => p.id === b)
    );
    for (const pkgId of orderedPkgIds) {
      for (const lord of byPackage[pkgId]) {
        const li = document.createElement("li");
        const isOwned = ownedLords.has(lord.id);
        li.className = isOwned ? "owned" : "locked";
        li.innerHTML = `<span class="lord-status">${isOwned ? "✓" : "🔒"}</span>${lord.name}<span class="lord-package">${packageById[pkgId]?.name || pkgId}</span>`;
        ul.appendChild(li);
      }
    }
    card.appendChild(ul);

    return card;
  }

  // Diagrama estilo Venn/Euler: um círculo por pacote que contribui Lords a essa facção,
  // tamanho proporcional ao nº de lords, colorido conforme posse. Como pacotes diferentes
  // quase nunca compartilham o mesmo lord, os círculos ficam lado a lado (Euler disjunto)
  // em vez de sobrepostos.
  function renderFactionDiagram(factionLords) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "faction-diagram");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

    const byPackage = groupBy(factionLords, "packageId");
    const pkgIds = Object.keys(byPackage).sort(
      (a, b) => packages.findIndex((p) => p.id === a) - packages.findIndex((p) => p.id === b)
    );

    const labelFontSize = 9;
    const charWidth = labelFontSize * 0.58; // largura média aproximada de um glifo nesse tamanho
    const slotPaddingX = 10; // espaço mínimo dos dois lados do rótulo dentro do seu slot
    const gap = 18; // espaço entre slots de pacotes vizinhos
    const sidePadding = 14;

    const radii = pkgIds.map((id) => Math.min(46, 16 + byPackage[id].length * 7));
    const labels = pkgIds.map((id) => shortPackageName(packageById[id]?.name || id));
    const slotWidths = pkgIds.map((id, i) =>
      Math.max(radii[i] * 2, labels[i].length * charWidth + slotPaddingX * 2)
    );

    const totalWidth =
      slotWidths.reduce((sum, w) => sum + w, 0) + gap * (pkgIds.length - 1) + sidePadding * 2;
    svg.setAttribute("viewBox", `0 0 ${totalWidth} 130`);

    let x = sidePadding;

    pkgIds.forEach((pkgId, i) => {
      const r = radii[i];
      const slotWidth = slotWidths[i];
      const cx = x + slotWidth / 2;
      const cy = 58;
      x += slotWidth + gap;

      const circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", cx);
      circle.setAttribute("cy", cy);
      circle.setAttribute("r", r);
      const isOwned = owned.has(pkgId);
      circle.setAttribute("fill", isOwned ? "var(--owned-bg)" : "var(--locked-bg)");
      circle.setAttribute("stroke", isOwned ? "var(--owned)" : "var(--locked-fg)");
      circle.setAttribute("stroke-width", "2");
      circle.style.cursor = "pointer";
      circle.addEventListener("click", () => toggleOwned(pkgId));

      const title = document.createElementNS(svgNS, "title");
      title.textContent = t().diagramTooltip(packageById[pkgId]?.name || pkgId, byPackage[pkgId].length, isOwned);
      circle.appendChild(title);

      const count = document.createElementNS(svgNS, "text");
      count.setAttribute("x", cx);
      count.setAttribute("y", cy + 5);
      count.setAttribute("text-anchor", "middle");
      count.setAttribute("font-size", "16");
      count.setAttribute("font-weight", "600");
      count.setAttribute("fill", isOwned ? "var(--owned)" : "var(--locked-fg)");
      count.style.pointerEvents = "none";
      count.textContent = byPackage[pkgId].length;

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", cx);
      label.setAttribute("y", cy + r + 17);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", labelFontSize);
      label.setAttribute("fill", "var(--text-dim)");
      label.style.pointerEvents = "none";
      label.textContent = labels[i];

      svg.append(circle, count, label);
    });

    return svg;
  }

  function shortPackageName(name) {
    return name.length > 16 ? name.slice(0, 14) + "…" : name;
  }

  function render() {
    renderSidebar();
    renderFactions();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  render();
  loadPrices(currentCc());
})();
