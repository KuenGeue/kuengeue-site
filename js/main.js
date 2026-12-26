/**
 * 四川鲲之跃建筑工程机械有限公司 - Brand Storefront, BOM Drawer & Detail Modal V2
 */

(function () {
  const STORAGE_KEY = "kuengeue_inquiry_bom_v1";
  const PHONE = "19950216717";
  const ADDRESS = "四川省成都市青白江区大同西路大同工业园2号1栋1层6";

  // Resolve base prefix so both root pages and /systems/*.html work cleanly
  const BASE = (document.body && document.body.dataset && document.body.dataset.root) ? document.body.dataset.root : "";

  function getCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {}
    updateCartBadge();
    syncAddButtonStates();
  }

  function showToast(msg) {
    let el = document.getElementById("kzy-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "kzy-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg || "已复制到剪贴板"),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || "已复制到剪贴板");
    } catch (e) {
      showToast("请手动长按复制：" + text);
    }
    document.body.removeChild(ta);
  }

  function updateCartBadge() {
    const cart = getCart();
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll(".js-inquiry-count").forEach((badge) => {
      badge.textContent = total;
    });
  }

  function syncAddButtonStates() {
    const cart = getCart();
    const map = new Map(cart.map((i) => [i.sku, i.qty]));
    document.querySelectorAll(".js-add-part").forEach((btn) => {
      const qty = map.get(btn.dataset.sku);
      if (qty) {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-added");
        btn.textContent = `已加入 (${qty})`;
      } else {
        btn.classList.add("btn-primary");
        btn.classList.remove("btn-added");
        btn.textContent = "+ 加入询价单";
      }
    });
  }

  function addToInquiry(sku) {
    const data = window.KUENGEUE_DATA;
    if (!data) return;
    const part = data.parts.find((p) => p.sku === sku);
    if (!part) return;

    const cart = getCart();
    const existing = cart.find((i) => i.sku === sku);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        sku: part.sku,
        name: part.name,
        systemName: part.systemName,
        models: part.models,
        qty: 1
      });
    }
    saveCart(cart);
    renderDrawerBody();
    showToast("已加入询价清单：" + part.name);
  }

  function changeQty(sku, delta) {
    let cart = getCart();
    const item = cart.find((i) => i.sku === sku);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.sku !== sku);
    }
    saveCart(cart);
    renderDrawerBody();
  }

  function clearCart() {
    saveCart([]);
    renderDrawerBody();
    showToast("询价清单已清空");
  }

  function buildDrawerIfNeeded() {
    if (document.getElementById("kzy-drawer-backdrop")) return;
    const html = `
      <div id="kzy-drawer-backdrop" class="drawer-backdrop" aria-hidden="true">
        <div class="drawer-panel" role="dialog" aria-label="搅拌站配件询价清单">
          <div class="drawer-head">
            <div>
              <h3>搅拌站配件询价单（BOM清单）</h3>
              <div style="font-size:12px;color:#64748B;margin-top:2px;">勾选配件后一键复制，微信发送至 ${PHONE} 15分钟核价</div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="kzy-drawer-close">关闭</button>
          </div>
          <div class="drawer-body" id="kzy-drawer-body"></div>
          <div class="drawer-foot">
            <div style="display:flex;gap:8px;flex-direction:column;">
              <label style="font-size:12.5px;font-weight:600;color:#334155;">您的搅拌站品牌与型号（选填，便于精确核对尺寸）</label>
              <input type="text" id="kzy-station-input" class="search-input" placeholder="例如：三一HZS120 / 仕高玛MAO3000 / 双线180站" />
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-primary" style="flex:1;" id="kzy-copy-bom">一键复制询价清单（发微信）</button>
              <a href="tel:${PHONE}" class="btn btn-dark">拨打电话</a>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="kzy-clear-bom">清空清单</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", html);

    const backdrop = document.getElementById("kzy-drawer-backdrop");
    document.getElementById("kzy-drawer-close").addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeDrawer();
    });
    document.getElementById("kzy-clear-bom").addEventListener("click", clearCart);
    document.getElementById("kzy-copy-bom").addEventListener("click", () => {
      const cart = getCart();
      if (!cart.length) {
        showToast("当前询价单为空，请先在配件库中添加配件");
        return;
      }
      const station = (document.getElementById("kzy-station-input").value || "").trim() || "未指定（请协助核对型号）";
      const lines = [
        "【四川鲲之跃 · 混凝土搅拌站配件询价单】",
        "站型/主机：" + station,
        "------------------------------",
        ...cart.map((item, idx) => `${idx + 1}. [${item.sku}] ${item.name} × ${item.qty}套/件`),
        "------------------------------",
        "联系微信/电话：" + PHONE,
        "仓库地址：" + ADDRESS
      ];
      copyText(lines.join("\n"), "询价清单已复制！请粘贴至微信（19950216717）发送报价");
    });
  }

  function renderDrawerBody() {
    const body = document.getElementById("kzy-drawer-body");
    if (!body) return;
    const cart = getCart();
    if (!cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:#64748B;">
          <p style="font-weight:600;color:#0F172A;margin-bottom:6px;">暂未添加待询价配件</p>
          <p style="font-size:13.5px;margin-bottom:18px;">您可以在8大系统专页或产品中心中将所需配件加入清单，一次打包发微信核价。</p>
          <a href="${BASE}catalog.html" class="btn btn-primary btn-sm">浏览8大系统配件中心</a>
        </div>
      `;
      return;
    }
    body.innerHTML = cart
      .map(
        (item) => `
        <div class="inquiry-item">
          <div>
            <div class="inquiry-item-title">${item.name}</div>
            <div class="inquiry-item-sub">${item.sku} · ${item.systemName}</div>
          </div>
          <div class="qty-control">
            <button type="button" class="qty-btn js-qty-minus" data-sku="${item.sku}">-</button>
            <span class="mono" style="min-width:22px;text-align:center;font-weight:600;">${item.qty}</span>
            <button type="button" class="qty-btn js-qty-plus" data-sku="${item.sku}">+</button>
          </div>
        </div>
      `
      )
      .join("");

    body.querySelectorAll(".js-qty-minus").forEach((btn) =>
      btn.addEventListener("click", () => changeQty(btn.dataset.sku, -1))
    );
    body.querySelectorAll(".js-qty-plus").forEach((btn) =>
      btn.addEventListener("click", () => changeQty(btn.dataset.sku, 1))
    );
  }

  function openDrawer() {
    buildDrawerIfNeeded();
    renderDrawerBody();
    const backdrop = document.getElementById("kzy-drawer-backdrop");
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    const backdrop = document.getElementById("kzy-drawer-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  // Part Engineering Spec Modal
  function openPartModal(sku) {
    const data = window.KUENGEUE_DATA;
    if (!data) return;
    const part = data.parts.find((p) => p.sku === sku);
    if (!part) return;

    let backdrop = document.getElementById("kzy-part-modal");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "kzy-part-modal";
      backdrop.className = "modal-backdrop";
      backdrop.innerHTML = `
        <div class="modal-card" role="dialog" aria-label="配件技术参数详情">
          <div class="modal-head">
            <div>
              <span class="code-chip" id="kzy-modal-sku"></span>
              <span style="font-size:12px;color:#64748B;margin-left:8px;" id="kzy-modal-sys"></span>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="kzy-modal-close">关闭</button>
          </div>
          <div class="modal-body">
            <div id="kzy-modal-figure" style="border-radius:5px;overflow:hidden;border:1px solid var(--border);aspect-ratio:16/9;background:#FAFAF8;margin-bottom:16px;">
              <img src="" alt="" id="kzy-modal-img" style="width:100%;height:100%;object-fit:contain;" />
            </div>
            <h3 id="kzy-modal-title" style="margin:0 0 8px;font-size:19px;"></h3>
            <p id="kzy-modal-desc" style="margin:0 0 16px;color:#334155;font-size:14.5px;line-height:1.7;"></p>
            <div class="spec-kv" style="margin-bottom:14px;">
              <div><span>核心材质</span><strong id="kzy-modal-mat"></strong></div>
              <div><span>关键参数</span><strong id="kzy-modal-specs"></strong></div>
              <div><span>适配主机/站型</span><strong id="kzy-modal-models"></strong></div>
              <div><span>建议维保周期</span><strong id="kzy-modal-cycle"></strong></div>
            </div>
            <div style="background:#F8FAFC;border:1px solid var(--border);border-radius:6px;padding:12px 14px;font-size:13px;color:#334155;">
              <strong>零误差配货提示：</strong> 提供您的搅拌站铭牌型号，或拍摄旧件关键孔距发微信至 <strong class="mono">${PHONE}</strong>，工程师 15 分钟内完成图纸复核与报价。
            </div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn btn-primary js-modal-add" style="flex:1;">+ 加入BOM询价清单</button>
            <a href="tel:${PHONE}" class="btn btn-dark">致电核价：${PHONE}</a>
            <button type="button" class="btn btn-outline js-copy-wechat">复制微信号</button>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);

      document.getElementById("kzy-modal-close").addEventListener("click", () => backdrop.classList.remove("open"));
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
      backdrop.querySelector(".js-modal-add").addEventListener("click", function () {
        addToInquiry(this.dataset.sku);
      });
    }

    document.getElementById("kzy-modal-sku").textContent = part.sku;
    document.getElementById("kzy-modal-sys").textContent = part.systemName;
    document.getElementById("kzy-modal-title").textContent = part.name;
    document.getElementById("kzy-modal-desc").textContent = part.desc;
    document.getElementById("kzy-modal-mat").textContent = part.material;
    document.getElementById("kzy-modal-specs").textContent = part.specs;
    document.getElementById("kzy-modal-models").textContent = part.models;
    document.getElementById("kzy-modal-cycle").textContent = part.cycle;
    const im = (window.KUENGEUE_PART_IMG && window.KUENGEUE_PART_IMG[part.sku]) || "";
    const fig = document.getElementById("kzy-modal-figure");
    const img = document.getElementById("kzy-modal-img");
    if (im) { img.alt = part.name; img.src = BASE + im; fig.style.display = ""; }
    else { fig.style.display = "none"; img.removeAttribute("src"); }
    backdrop.querySelector(".js-modal-add").dataset.sku = part.sku;
    backdrop.classList.add("open");
  }

  // Catalog Hub Search (Default shows clean 12 flagship parts or instant search across all 72 parts!)
  function initCatalogSearchHub() {
    const searchInput = document.getElementById("hub-part-search");
    const systemSelect = document.getElementById("hub-system-select");
    const grid = document.getElementById("hub-parts-grid");
    const statusEl = document.getElementById("hub-search-status");
    const showAllBtn = document.getElementById("hub-show-all-btn");

    if (!grid || !window.KUENGEUE_DATA) return;

    const allParts = window.KUENGEUE_DATA.parts;
    const featuredSkus = new Set([
      "KZY-M01", "KZY-M02", "KZY-M04", "KZY-M05",
      "KZY-A03", "KZY-A04", "KZY-P02", "KZY-P04",
      "KZY-W02", "KZY-S01", "KZY-Q02", "KZY-H01"
    ]);
    let expandAll = false;

    function renderList() {
      const kw = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const sys = systemSelect ? systemSelect.value : "all";

      let matches = allParts.filter((p) => {
        const sysOk = sys === "all" || p.system === sys;
        if (!kw) return sysOk;
        const hay = `${p.sku} ${p.name} ${p.systemName} ${p.material} ${p.specs} ${p.models} ${p.desc}`.toLowerCase();
        return sysOk && hay.includes(kw);
      });

      const isFiltered = Boolean(kw) || sys !== "all";
      if (!isFiltered && !expandAll) {
        matches = matches.filter((p) => featuredSkus.has(p.sku));
      }

      if (statusEl) {
        if (isFiltered) {
          statusEl.textContent = `已从全库 ${allParts.length} 类配件中检索出 ${matches.length} 项匹配结果`;
        } else if (expandAll) {
          statusEl.textContent = `当前已展开全站 ${allParts.length} 类配件（建议直接进入上方对应系统专页浏览）`;
        } else {
          statusEl.textContent = `当前精选展示 12 类高频核心配件 · 输入关键词可瞬间检索全部 ${allParts.length} 类配件，或点击上方 8 大系统专页`;
        }
      }

      if (showAllBtn) {
        showAllBtn.style.display = isFiltered ? "none" : "inline-flex";
        showAllBtn.textContent = expandAll ? "收起为 12 类高频精选" : `展开全部 ${allParts.length} 类配件`;
      }

      if (!matches.length) {
        grid.innerHTML = `
          <div style="grid-column:1/-1;background:#FFFFFF;border:1px solid var(--border);border-radius:8px;padding:36px;text-align:center;">
            <p style="font-weight:700;margin:0 0 6px;">未检索到与“${kw}”完全匹配的目录项</p>
            <p style="color:#64748B;font-size:14px;margin:0 0 16px;">搅拌站非标配件及老旧型号支持来图测绘定制，请直接发照片至微信 ${PHONE}。</p>
            <button type="button" class="btn btn-primary btn-sm js-copy-wechat">复制微信：${PHONE}</button>
          </div>
        `;
        return;
      }

      grid.innerHTML = matches
        .map(
          (p) => `
          <article class="part-card">
            ${(window.KUENGEUE_PART_IMG && window.KUENGEUE_PART_IMG[p.sku])
              ? `<div class="part-card-media">
                   <img src="${BASE}${window.KUENGEUE_PART_IMG[p.sku]}" alt="${p.name}" loading="lazy" />
                   <span class="part-sku">${p.sku}</span>
                   <span class="part-system-badge">${p.systemName}</span>
                 </div>`
              : `<div class="part-noimg"><span class="part-sku">${p.sku}</span><span class="part-noimg-label">${p.systemName}</span></div>`}
            <div class="part-card-body">
              <h3>${p.name}</h3>
              <p class="part-desc">${p.desc}</p>
              <div class="spec-kv">
                <div><span>核心材质</span><strong>${p.material}</strong></div>
                <div><span>适配机型</span><strong>${p.models}</strong></div>
              </div>
              <div class="part-card-actions">
                <button type="button" class="btn btn-primary btn-sm js-add-part" data-sku="${p.sku}">+ 加入询价单</button>
                <button type="button" class="btn btn-outline btn-sm js-part-detail" data-sku="${p.sku}">参数详情</button>
              </div>
            </div>
          </article>
        `
        )
        .join("");

      syncAddButtonStates();
    }

    if (searchInput) searchInput.addEventListener("input", renderList);
    if (systemSelect) systemSelect.addEventListener("change", renderList);
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        expandAll = !expandAll;
        renderList();
      });
    }

    renderList();
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
    syncAddButtonStates();

    const menuBtn = document.getElementById("mobile-menu-toggle");
    const navLinks = document.getElementById("main-nav-links");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
      });
    }

    document.querySelectorAll(".js-open-inquiry").forEach((btn) => {
      btn.addEventListener("click", openDrawer);
    });

    document.body.addEventListener("click", (e) => {
      const addBtn = e.target.closest(".js-add-part");
      if (addBtn) {
        addToInquiry(addBtn.dataset.sku);
        return;
      }
      const detailBtn = e.target.closest(".js-part-detail");
      if (detailBtn) {
        openPartModal(detailBtn.dataset.sku);
        return;
      }
      const copyWechatBtn = e.target.closest(".js-copy-wechat");
      if (copyWechatBtn) {
        copyText(PHONE, "已复制微信/电话：" + PHONE);
        return;
      }
      const copyAddrBtn = e.target.closest(".js-copy-address");
      if (copyAddrBtn) {
        copyText(ADDRESS, "已复制仓库地址：" + ADDRESS);
      }
    });

    initCatalogSearchHub();
  });
})();

/* ============================================================
   KUENGEUE Motion & Experience Engine V4
   - 磨砂头部滚动收缩 / IntersectionObserver 交错入场
   - 数字滚动计数 / 悬浮联系条
   ============================================================ */
(function () {
  const PHONE = "19950216717";

  // ---- header scroll state ----
  function initHeaderScroll() {
    const header = document.getElementById("site-header") || document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---- reveal engine: 自动给关键元素加交错入场 ----
  const REVEAL_SELECTORS = [
    ".section-head", ".pillar-item", ".warehouse-card", ".subsystem-card",
    ".service-card", ".part-card", ".guide-card", ".faq-item", ".process-step",
    ".brand-select-card", ".compare-grid", ".custom-band", ".table-wrap",
    ".hero-eyebrow", ".hero h1", ".hero-lead", ".hero-actions", ".hero-metrics",
    ".hero-visual-card", ".honor-item", ".page-hero h1", ".page-hero p",
    ".library-card", ".teaser-card", ".topic-card", ".article-card"
  ];

  function initReveals() {
    const showAll = () => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    if (!("IntersectionObserver" in window)) { showAll(); return; }
    // 兜底：任何情况下 1.4s 后强制全部可见，杜绝脚本异常 / 观察器未触发导致整块空白
    setTimeout(showAll, 1400);
    const groups = new Map(); // parent -> index counter
    const targets = [];
    REVEAL_SELECTORS.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.classList.contains("reveal")) return;
        el.classList.add("reveal");
        targets.push(el);
      });
    });
    targets.forEach((el) => {
      const p = el.parentElement;
      const idx = groups.get(p) || 0;
      groups.set(p, idx + 1);
      el.style.transitionDelay = Math.min(idx * 90, 540) + "ms";
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    targets.forEach((el) => io.observe(el));
  }

  // ---- 数字滚动 ----
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    if (!target) return;
    const dur = 1400;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const els = document.querySelectorAll(".js-count");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            animateCount(en.target);
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    els.forEach((el) => io.observe(el));
  }

  // ---- 悬浮联系条 ----
  function initFloatContact() {
    if (document.querySelector(".float-contact")) return;
    const wrap = document.createElement("div");
    wrap.className = "float-contact";
    wrap.innerHTML = `
      <a href="tel:${PHONE}" class="float-phone" aria-label="拨打电话 ${PHONE}">
        <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>${PHONE}</span>
      </a>
      <button type="button" class="js-copy-wechat" aria-label="复制微信号">
        <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>复制微信</span>
      </button>
    `;
    document.body.appendChild(wrap);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initReveals();
    initCounters();
    initFloatContact();
  });
})();
