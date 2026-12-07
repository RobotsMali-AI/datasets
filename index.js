(() => {
  const PAGE_SIZE = 6;
  const state = {
    data: { train: [], validation: [], test: [] },
    split: "train",
    query: "",
    page: 0,
    order: [],
  };

  const header = document.getElementById("site-header");
  const tbody = document.getElementById("corpus-tbody");
  const statusEl = document.getElementById("explorer-status");
  const searchInput = document.getElementById("corpus-search");
  const shuffleBtn = document.getElementById("shuffle-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const downloadBtn = document.getElementById("download-btn");
  const downloadStatus = document.getElementById("download-status");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function resetOrder() {
    const rows = state.data[state.split] || [];
    state.order = rows.map((_, i) => i);
    state.page = 0;
  }

  function getFilteredRows() {
    const rows = state.data[state.split] || [];
    const q = state.query.trim().toLowerCase();
    const ordered = state.order.map((idx) => ({ idx: idx + 1, ...rows[idx] }));
    if (!q) return ordered;
    return ordered.filter(
      (r) => r.bam.toLowerCase().includes(q) || r.fr.toLowerCase().includes(q)
    );
  }

  async function copyText(text, btn, defaultLabel) {
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied";
      btn.classList.add("is-copied");
      window.setTimeout(() => {
        btn.textContent = defaultLabel;
        btn.classList.remove("is-copied");
      }, 1500);
    } catch {
      btn.textContent = "Copy failed";
      window.setTimeout(() => {
        btn.textContent = defaultLabel;
      }, 1500);
    }
  }

  function renderTable() {
    const filtered = getFilteredRows();
    const total = filtered.length;
    const maxPage = Math.max(0, Math.ceil(total / PAGE_SIZE) - 1);
    if (state.page > maxPage) state.page = maxPage;

    const start = state.page * PAGE_SIZE;
    const slice = filtered.slice(start, start + PAGE_SIZE);

    tbody.textContent = "";
    if (slice.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 4;
      td.className = "empty-state";
      td.textContent = "No matching sentence pairs in this sample.";
      tr.appendChild(td);
      tbody.appendChild(tr);
      statusEl.textContent = "0 matching sample rows";
    } else {
      slice.forEach((item) => {
        const tr = document.createElement("tr");

        const tdIdx = document.createElement("td");
        tdIdx.className = "col-index";
        tdIdx.textContent = String(item.idx);

        const tdBam = document.createElement("td");
        tdBam.lang = "bm";
        tdBam.textContent = item.bam;

        const tdFr = document.createElement("td");
        tdFr.lang = "fr";
        tdFr.textContent = item.fr;

        const tdAct = document.createElement("td");
        tdAct.className = "col-action";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "row-copy";
        btn.textContent = "Copy";
        btn.setAttribute("aria-label", `Copy pair ${item.idx}`);
        btn.addEventListener("click", () => {
          copyText(`${item.bam}\t${item.fr}`, btn, "Copy");
        });
        tdAct.appendChild(btn);

        tr.append(tdIdx, tdBam, tdFr, tdAct);
        tbody.appendChild(tr);
      });

      const end = Math.min(start + slice.length, total);
      statusEl.textContent = `Showing ${start + 1} to ${end} of ${total} sample rows in ${state.split}`;
    }

    prevBtn.disabled = state.page === 0;
    nextBtn.disabled = state.page >= maxPage || total === 0;
  }

  document.querySelectorAll("[data-split]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSplit = btn.getAttribute("data-split");
      if (!nextSplit || nextSplit === state.split) return;
      state.split = nextSplit;
      document.querySelectorAll("[data-split]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      resetOrder();
      renderTable();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      state.page = 0;
      renderTable();
    });
  }

  if (shuffleBtn) {
    shuffleBtn.addEventListener("click", () => {
      for (let i = state.order.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
      }
      state.page = 0;
      renderTable();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (state.page > 0) {
        state.page -= 1;
        renderTable();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      state.page += 1;
      renderTable();
    });
  }

  // Quickstart tabs
  document.querySelectorAll("[data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      document.querySelectorAll("[data-tab]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.getElementById("panel-python").hidden = target !== "python";
      document.getElementById("panel-archive").hidden = target !== "archive";
    });
  });

  // Code / BibTeX copy buttons
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    const defaultLabel = btn.textContent;
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-copy-target");
      const el = document.getElementById(id);
      if (el) copyText(el.textContent, btn, defaultLabel);
    });
  });

  // Fixed archive download handler
  function downloadArchive() {
    const link = document.createElement("a");
    link.href = "./bayelemabaga.tar.gz";
    link.download = "bayelemabaga.tar.gz";
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (downloadStatus) {
      downloadStatus.textContent = "Download started for bayelemabaga.tar.gz.";
    }
  }

  if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadArchive);
  }
  window.download_triggered = downloadArchive;

  // Load sample corpus
  fetch("./data/sample.json")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((json) => {
      state.data = json;
      resetOrder();
      renderTable();
    })
    .catch(() => {
      tbody.textContent = "";
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 4;
      td.className = "empty-state";
      td.textContent = "Could not load sample.json. Open the dataset on Hugging Face to browse all splits.";
      tr.appendChild(td);
      tbody.appendChild(tr);
      statusEl.textContent = "Sample preview unavailable offline.";
    });
})();
