(function () {
  const DATA = window.FORGE_DATA;
  if (!DATA) return;

  const state = {
    mode: "weapon",
    quality: 100,
    slots: [
      { id: "magmaite", qty: 5 },
      { id: "fireite", qty: 5 },
      { id: "eye_ore", qty: 4 },
      { id: "rivalite", qty: 2 }
    ]
  };

  const $ = (id) => document.getElementById(id);
  const oreById = (id) => DATA.ores.find((o) => o.id === id) || DATA.ores[0];

  function weaponChances(total) {
    if (total <= 3) return [["Dagger", 82], ["Straight Sword", 18]];
    if (total <= 5) return [["Straight Sword", 56], ["Dagger", 28], ["Gauntlet", 16]];
    if (total <= 8) return [["Katana / Rapier", 48], ["Straight Sword", 26], ["Gauntlet / Axe", 26]];
    if (total <= 12) return [["Katana", 42], ["Great Axe / Mace", 34], ["Great Sword", 24]];
    if (total <= 20) return [["Great Sword", 52], ["Great Axe", 30], ["Katana", 18]];
    if (total <= 32) return [["Colossal Sword", 62], ["Great Sword", 28], ["Great Axe", 10]];
    return [["Colossal Sword", 84], ["Great Sword", 16]];
  }

  function armorChances(total) {
    if (total <= 6) return [["Light Helmet / Boots", 78], ["Light Leggings", 22]];
    if (total <= 14) return [["Light Chestplate", 46], ["Medium Helmet / Boots", 38], ["Medium Leggings", 16]];
    if (total <= 24) return [["Medium Chestplate", 48], ["Heavy Helmet / Boots", 34], ["Heavy Leggings", 18]];
    if (total <= 34) return [["Heavy Leggings", 44], ["Heavy Chestplate", 40], ["Medium Chestplate", 16]];
    return [["Heavy Knight Chestplate", 74], ["Heavy Leggings", 26]];
  }

  function compute() {
    const active = state.slots.filter((s) => s.qty > 0);
    const totalOres = active.reduce((acc, s) => acc + s.qty, 0);
    const weightedSum = active.reduce((acc, s) => acc + s.qty * oreById(s.id).mult, 0);
    const avgMult = totalOres > 0 ? weightedSum / totalOres : 0;
    const qualityFactor = 0.5 + (state.quality / 100) * 0.5;
    const effectiveMult = avgMult * qualityFactor;

    const merged = new Map();
    for (const s of active) merged.set(s.id, (merged.get(s.id) || 0) + s.qty);

    const traits = [];
    for (const [id, qty] of merged.entries()) {
      const ore = oreById(id);
      const pct = totalOres > 0 ? (qty / totalOres) * 100 : 0;
      const hasPassive = !/pure multiplier|starter|early-game|filler|no passive/i.test(ore.trait);
      if (!hasPassive) continue;
      const roleMatch = ore.role === "both" || ore.role === state.mode;
      let status = "inactive";
      let scale = 0;
      if (!roleMatch) {
        status = "inactive";
      } else if (pct >= 30) {
        status = "max";
        scale = 100;
      } else if (pct >= 10) {
        status = "partial";
        scale = Math.round(((pct - 10) / 20) * 100);
      }
      traits.push({ ore, qty, pct, roleMatch, status, scale });
    }
    traits.sort((a, b) => b.pct - a.pct);

    const chances = state.mode === "weapon" ? weaponChances(totalOres) : armorChances(totalOres);
    return { totalOres, avgMult, qualityFactor, effectiveMult, traits, chances };
  }

  function renderSlots() {
    const wrap = $("slotList");
    wrap.innerHTML = "";
    const total = state.slots.reduce((a, b) => a + b.qty, 0) || 1;
    state.slots.forEach((slot, idx) => {
      const pct = ((slot.qty / total) * 100).toFixed(1);
      const card = document.createElement("div");
      card.className = "slot-card";

      const sel = document.createElement("select");
      sel.className = "select";
      sel.setAttribute("aria-label", `Ore Slot ${idx + 1}`);
      DATA.ores.forEach((o) => {
        const opt = document.createElement("option");
        opt.value = o.id;
        opt.textContent = `${o.name} (${o.mult}x · ${o.rarity})`;
        if (o.id === slot.id) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", (e) => {
        state.slots[idx].id = e.target.value;
        updateAll();
      });

      const ctrl = document.createElement("div");
      ctrl.className = "qty-ctrl";
      ctrl.innerHTML = `<button type="button" class="qty-btn" data-d="-1">−</button><input type="number" class="input qty-num" min="0" max="99" value="${slot.qty}" aria-label="Ore quantity"><button type="button" class="qty-btn" data-d="1">+</button>`;
      const numIn = ctrl.querySelector("input");
      ctrl.querySelectorAll(".qty-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const next = Math.max(0, Math.min(99, state.slots[idx].qty + Number(b.dataset.d)));
          state.slots[idx].qty = next;
          updateAll();
        });
      });
      numIn.addEventListener("input", (e) => {
        state.slots[idx].qty = Math.max(0, Math.min(99, parseInt(e.target.value, 10) || 0));
        updateStatsOnly();
      });

      const pctEl = document.createElement("div");
      pctEl.className = "slot-pct";
      pctEl.textContent = `${pct}%`;

      card.append(sel, ctrl, pctEl);
      wrap.appendChild(card);
    });
  }

  function renderOrePicker() {
    const grid = $("oreGrid");
    const q = ($("oreSearch")?.value || "").trim().toLowerCase();
    grid.innerHTML = "";
    const chosenIds = new Set(state.slots.filter((s) => s.qty > 0).map((s) => s.id));
    DATA.ores
      .filter((o) => !q || o.name.toLowerCase().includes(q) || o.trait.toLowerCase().includes(q) || o.rarity.toLowerCase().includes(q))
      .forEach((o) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ore-chip" + (chosenIds.has(o.id) ? " selected" : "");
        btn.innerHTML = `<span class="o-name">${o.name}</span><span class="o-mult">${o.mult}x Mult</span><span class="o-rar">${o.rarity}</span>`;
        btn.addEventListener("click", () => {
          const existing = state.slots.find((s) => s.id === o.id);
          if (existing) existing.qty = Math.min(99, existing.qty + 1);
          else {
            const empty = state.slots.find((s) => s.qty === 0);
            if (empty) {
              empty.id = o.id;
              empty.qty = 3;
            } else if (state.slots.length < 4) {
              state.slots.push({ id: o.id, qty: 3 });
            } else {
              state.slots[3] = { id: o.id, qty: 3 };
            }
          }
          updateAll();
        });
        grid.appendChild(btn);
      });
  }

  function updateStatsOnly() {
    const r = compute();
    $("resAvgMult").textContent = `${r.avgMult.toFixed(2)}x`;
    $("resEffMult").textContent = `Effective at ${state.quality}% Forge Quality: ${r.effectiveMult.toFixed(2)}x`;
    $("resTotalOres").textContent = `${r.totalOres} Ores`;
    const baseRef = state.mode === "weapon" ? 12 : 45;
    const estStat = Math.round(baseRef * r.effectiveMult * (1 + Math.min(r.totalOres, 36) * 0.04));
    $("resEstPower").textContent = state.mode === "weapon" ? `~${estStat} DMG` : `~${estStat} DEF`;
    $("qualityVal").textContent = `${state.quality}%${state.quality === 100 ? " (Masterwork)" : state.quality >= 85 ? " (Great)" : " (Standard)"}`;

    const pctEls = document.querySelectorAll(".slot-pct");
    const total = r.totalOres || 1;
    state.slots.forEach((s, i) => {
      if (pctEls[i]) pctEls[i].textContent = `${((s.qty / total) * 100).toFixed(1)}%`;
    });

    const tList = $("traitList");
    tList.innerHTML = "";
    if (!r.traits.length) {
      tList.innerHTML = `<div class="trait-item inactive">No passive trait ores selected. Add Magmaite, Fireite, Eye Ore, Rivalite, Darkryte, Demonite, Mythril, or Obsidian to unlock traits.</div>`;
    } else {
      r.traits.forEach((t) => {
        const div = document.createElement("div");
        div.className = `trait-item ${t.status}`;
        const badgeText = !t.roleMatch
          ? `Wrong Type (${t.ore.role.toUpperCase()} only)`
          : t.status === "max"
            ? `MAX 100% (${t.pct.toFixed(1)}%)`
            : t.status === "partial"
              ? `ACTIVE ~${t.scale}% (${t.pct.toFixed(1)}%)`
              : `NEED ≥10% (${t.pct.toFixed(1)}%)`;
        div.innerHTML = `<div class="t-head"><span>${t.ore.name} ×${t.qty}</span><span class="t-tag ${t.status}">${badgeText}</span></div><div style="color:var(--muted);margin-top:3px;">${t.ore.trait}</div>`;
        tList.appendChild(div);
      });
    }

    const cList = $("chanceList");
    cList.innerHTML = "";
    r.chances.forEach(([name, pct]) => {
      const row = document.createElement("div");
      row.className = "chance-row";
      row.innerHTML = `<div class="chance-top"><strong>${name}</strong><span>${pct}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>`;
      cList.appendChild(row);
    });
  }

  function updateAll() {
    document.querySelectorAll(".mode-tab").forEach((t) => t.classList.toggle("active", t.dataset.mode === state.mode));
    renderSlots();
    renderOrePicker();
    updateStatsOnly();
  }

  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    clearTimeout(t._timer);
    t._timer = setTimeout(() => { t.textContent = ""; }, 2800);
  }

  function loadQuery() {
    const q = new URLSearchParams(location.search);
    if (q.get("mode") === "armor" || q.get("mode") === "weapon") state.mode = q.get("mode");
    if (q.get("preset")) {
      const p = DATA.presets.find((x) => x.id === q.get("preset"));
      if (p) {
        state.mode = p.mode;
        state.slots = p.slots.map((s) => ({ ...s }));
        while (state.slots.length < 4) state.slots.push({ id: "obsidian", qty: 0 });
      }
    }
    if (q.get("s")) {
      const parsed = q.get("s").split(",").map((pair) => {
        const [id, qty] = pair.split(":");
        return DATA.ores.some((o) => o.id === id) ? { id, qty: Math.max(0, Math.min(99, parseInt(qty, 10) || 0)) } : null;
      }).filter(Boolean).slice(0, 4);
      if (parsed.length) {
        state.slots = parsed;
        while (state.slots.length < 4) state.slots.push({ id: "stone", qty: 0 });
      }
    }
  }

  function init() {
    loadQuery();
    const pRow = $("presetRow");
    DATA.presets.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "preset-btn";
      b.textContent = p.label;
      b.addEventListener("click", () => {
        state.mode = p.mode;
        state.slots = p.slots.map((s) => ({ ...s }));
        while (state.slots.length < 4) state.slots.push({ id: "obsidian", qty: 0 });
        updateAll();
        showToast(`Loaded recipe: ${p.label}`);
      });
      pRow.appendChild(b);
    });

    document.querySelectorAll(".mode-tab").forEach((t) => {
      t.addEventListener("click", () => {
        state.mode = t.dataset.mode;
        updateAll();
      });
    });

    $("qualitySlider").addEventListener("input", (e) => {
      state.quality = Number(e.target.value);
      updateStatsOnly();
    });
    $("oreSearch").addEventListener("input", renderOrePicker);
    $("clearSlotsBtn").addEventListener("click", () => {
      state.slots = [
        { id: "magmaite", qty: 0 },
        { id: "fireite", qty: 0 },
        { id: "eye_ore", qty: 0 },
        { id: "rivalite", qty: 0 }
      ];
      updateAll();
    });

    $("copyRecipeBtn").addEventListener("click", async () => {
      const r = compute();
      const parts = state.slots.filter((s) => s.qty > 0).map((s) => `${s.qty}× ${oreById(s.id).name}`).join(" + ");
      const txt = `The Forge ${state.mode.toUpperCase()} Recipe: ${parts} (${r.totalOres} Ores) → Avg Multiplier ${r.avgMult.toFixed(2)}x | Effective (${state.quality}% Quality): ${r.effectiveMult.toFixed(2)}x`;
      try {
        await navigator.clipboard.writeText(txt);
        showToast("Copied forge recipe to clipboard!");
      } catch {
        showToast(txt);
      }
    });

    $("shareRecipeBtn").addEventListener("click", async () => {
      const u = new URL(location.href);
      u.search = "";
      u.searchParams.set("mode", state.mode);
      u.searchParams.set("s", state.slots.filter((s) => s.qty > 0).map((s) => `${s.id}:${s.qty}`).join(","));
      try {
        await navigator.clipboard.writeText(u.href);
        showToast("Copied shareable recipe link!");
      } catch {
        showToast(u.href);
      }
    });

    updateAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
