/* متجر كايتو — منطق السلة والطلب. مفيش مكتبات، شغّال على أي هوست ثابت. */
(function () {
  var P = window.KAITO_PRODUCTS || [];
  var WA = window.KAITO_WHATSAPP || "201026091617";
  var KEY = "kaito_cart_v1";

  /* أيقونات SVG مدمجة — بتظهر بنفس الشكل على كل الأجهزة */
  var ICONS = {
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M21 15l-4.5-4.5L7 20"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    python: '<path d="M12 3v18M5 8.5l14 7M19 8.5l-14 7"/><circle cx="12" cy="12" r="9"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01M2 13v3M22 13v3"/>',
    pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/>',
    cart: '<circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2 3h3l2.7 12.4a2 2 0 002 1.6h7.9a2 2 0 002-1.6L21 7H6"/>'
  };
  function iconSVG(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.cart) + "</svg>";
  }

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid"), chips = $("chips"), search = $("search");
  var drawer = $("drawer"), overlay = $("overlay"), itemsBox = $("items");
  var cartCount = $("cartCount"), totalEl = $("total"), toastEl = $("toast");

  var filter = "الكل";
  var query = "";
  var toastTimer;

  /* ---------- cart state ---------- */
  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function write(c) {
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    paintCount();
  }
  function count(c) {
    var n = 0; for (var k in c) n += c[k]; return n;
  }
  function total(c) {
    var t = 0;
    for (var k in c) {
      var p = P.filter(function (x) { return x.id === k; })[0];
      if (p) t += p.price * c[k];
    }
    return t;
  }

  function paintCount() {
    var n = count(read());
    cartCount.textContent = n;
    cartCount.style.display = n ? "grid" : "none";
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 1900);
  }

  /* ---------- catalog ---------- */
  function cats() {
    var out = ["الكل"];
    P.forEach(function (p) { if (out.indexOf(p.cat) < 0) out.push(p.cat); });
    return out;
  }

  function renderChips() {
    chips.innerHTML = "";
    cats().forEach(function (c) {
      var b = document.createElement("button");
      b.className = "chip" + (c === filter ? " on" : "");
      b.textContent = c;
      b.onclick = function () { filter = c; renderChips(); renderGrid(); };
      chips.appendChild(b);
    });
  }

  function renderGrid() {
    var list = P.filter(function (p) {
      var okCat = filter === "الكل" || p.cat === filter;
      var okQ = !query || (p.title + " " + p.desc + " " + p.cat).toLowerCase().indexOf(query.toLowerCase()) >= 0;
      return okCat && okQ;
    });

    grid.innerHTML = "";
    if (!list.length) {
      grid.innerHTML = '<div class="empty">مفيش منتج بالاسم ده — جرّب كلمة تانية.</div>';
      return;
    }

    list.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "card";
      var cover = p.img
        ? '<img src="' + p.img + '" alt="' + esc(p.title) + '" loading="lazy">'
        : iconSVG(p.icon);
      card.innerHTML =
        '<div class="cover" style="background:' + (p.gradient || "var(--card2)") + '">' +
          (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : "") +
          cover +
        "</div>" +
        '<div class="card-body">' +
          '<span class="cat-tag">' + esc(p.cat) + "</span>" +
          "<h3>" + esc(p.title) + "</h3>" +
          "<p>" + esc(p.desc) + "</p>" +
          '<div class="card-foot">' +
            '<div class="price">' + p.price + '<span>ج.م</span></div>' +
            '<button class="add" data-id="' + p.id + '">أضف للسلة</button>' +
          "</div>" +
        "</div>";
      grid.appendChild(card);
    });

    Array.prototype.forEach.call(grid.querySelectorAll(".add"), function (b) {
      b.onclick = function () {
        var c = read();
        c[b.dataset.id] = (c[b.dataset.id] || 0) + 1;
        write(c);
        b.textContent = "✓ في السلة";
        b.classList.add("done");
        setTimeout(function () { b.textContent = "أضف للسلة"; b.classList.remove("done"); }, 1400);
        toast("تمت الإضافة للسلة");
      };
    });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  /* ---------- drawer ---------- */
  function renderCart() {
    var c = read();
    itemsBox.innerHTML = "";
    var ids = Object.keys(c);

    if (!ids.length) {
      itemsBox.innerHTML = '<div class="cart-empty">السلة فاضية.<br>اختار منتج وابدأ الطلب.</div>';
    }

    ids.forEach(function (id) {
      var p = P.filter(function (x) { return x.id === id; })[0];
      if (!p) return;
      var row = document.createElement("div");
      row.className = "line";
      row.innerHTML =
        '<div class="thumb" style="background:' + (p.gradient || "var(--card2)") + '">' + iconSVG(p.icon) + "</div>" +
        '<div class="meta"><b>' + esc(p.title) + "</b><span>" + p.price + " ج.م</span></div>" +
        '<div class="qty">' +
          '<button data-act="minus" data-id="' + id + '">−</button>' +
          "<b>" + c[id] + "</b>" +
          '<button data-act="plus" data-id="' + id + '">+</button>' +
        "</div>";
      itemsBox.appendChild(row);
    });

    Array.prototype.forEach.call(itemsBox.querySelectorAll("button"), function (b) {
      b.onclick = function () {
        var c2 = read(), id = b.dataset.id;
        if (b.dataset.act === "plus") c2[id] = (c2[id] || 0) + 1;
        else { c2[id] = (c2[id] || 0) - 1; if (c2[id] <= 0) delete c2[id]; }
        write(c2);
        renderCart();
      };
    });

    totalEl.textContent = total(c);
    paintCount();
  }

  function openCart() {
    renderCart();
    drawer.classList.add("on");
    overlay.classList.add("on");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    drawer.classList.remove("on");
    overlay.classList.remove("on");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ---------- checkout ---------- */
  function checkout() {
    var c = read();
    if (!count(c)) { toast("السلة فاضية"); return; }

    var lines = ["السلام عليكم 👋", "عايز أطلب من متجر كايتو:", ""];
    var i = 1, sum = 0;
    Object.keys(c).forEach(function (id) {
      var p = P.filter(function (x) { return x.id === id; })[0];
      if (!p) return;
      var sub = p.price * c[id];
      sum += sub;
      lines.push(i++ + ". " + p.title + " × " + c[id] + " = " + sub + " ج.م");
    });
    lines.push("", "الإجمالي: " + sum + " ج.م");
    lines.push("", "الاسم: ", "طريقة الدفع: ");

    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank");
  }

  /* ---------- wiring ---------- */
  $("openCart").onclick = openCart;
  $("closeCart").onclick = closeCart;
  overlay.onclick = closeCart;
  $("checkout").onclick = checkout;
  search.addEventListener("input", function () { query = this.value.trim(); renderGrid(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  var stat = $("statCount");
  if (stat) stat.textContent = P.length;

  renderChips();
  renderGrid();
  paintCount();
})();
