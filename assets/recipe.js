/* =========================================================
   深夜食堂食譜｜全站共用互動功能 (assets/recipe.js)
   包含：1. 食材份量自動換算  2. 步驟倒數計時器
   ========================================================= */
(() => {
  const status = document.querySelector("#status");
  const sizes = document.querySelectorAll("[data-size]");

  // 1. 份量換算
  sizes.forEach(button => {
    button.addEventListener("click", () => {
      const size = Number(button.dataset.size);
      sizes.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      document.querySelectorAll("[data-base]").forEach(item => {
        const base = Number(item.dataset.base);
        const unit = item.dataset.unit || "";
        const val = Number((base * size / 2).toFixed(2));
        item.textContent = `${val} ${unit}`.trim();
      });
      if (status) status.textContent = `已調整為 ${size} 人份。`;
    });
  });

  // 2. 倒數計時器
  function clock(seconds) {
    return [Math.floor(seconds / 60), seconds % 60]
      .map(n => String(n).padStart(2, "0"))
      .join(":");
  }

  document.querySelectorAll(".timer").forEach(button => {
    const duration = Number(button.dataset.seconds);
    const name = button.dataset.name || "料理";
    const initial = button.textContent;
    let interval = null;

    function stop() {
      clearInterval(interval);
      interval = null;
      button.classList.remove("running");
    }

    button.addEventListener("click", () => {
      if (interval !== null) {
        stop();
        button.textContent = initial;
        if (status) status.textContent = `已取消${name}計時。`;
        return;
      }
      const deadline = Date.now() + duration * 1000;
      function tick() {
        const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        if (left > 0) {
          button.textContent = `◷ ${clock(left)} · 取消計時`;
        } else {
          stop();
          button.textContent = `✓ 時間到 · 重新計時 ${clock(duration)}`;
          if (status) status.textContent = `${name}的計時結束，請確認火候。`;
        }
      }
      button.classList.add("running");
      if (status) status.textContent = `已啟動${name}計時，${Math.round(duration / 60 * 10) / 10} 分鐘。`;
      interval = setInterval(tick, 250);
      tick();
    });
  });
})();
