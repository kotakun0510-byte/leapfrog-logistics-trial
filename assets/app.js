(function () {
  "use strict";
  var D = window.SITE, R = window.RENDER;
  var base = document.body.getAttribute("data-base") || "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* データから描き直す（data.js を直せば、読み込み直すだけで反映される） */
  var map = {
    serviceGroups: function () { return R.serviceGroups(D, base); },
    baseCards: function () { return R.baseCards(D, base); },
    news: function () { return R.news(D); },
    steps: function () { return R.steps(D.steps); },
    faqs: function () { return R.faqs(D, base); },
    jobs: function () { return R.jobs(D); },
    history: function () { return R.history(D); },
    company: function () { return R.company(D); },
    footer: function () { return R.footer(D, base); }
  };
  $$("[data-render]").forEach(function (el) { el.innerHTML = map[el.getAttribute("data-render")](); });
  $$("[data-company]").forEach(function (el) {
    el.textContent = D.company[el.getAttribute("data-company")];
    /* 社名が2行になるときは「株式会社」の前で折り返す */
    el.innerHTML = el.innerHTML.replace("株式会社", "<wbr>株式会社");
  });

  /* メニュー */
  var menuBtn = $(".menu-btn"), gnav = $(".gnav");
  function setMenu(open) { menuBtn.setAttribute("aria-expanded", String(open)); gnav.classList.toggle("is-open", open); }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
  });

  /* 切替・絞り込み（ハッシュと同期） */
  var tabs = $("[data-filter]");
  if (tabs) {
    var buttons = $$("button", tabs);
    var kind = tabs.getAttribute("data-filter");
    var items = kind === "services" ? $$(".group") : $$(".base");
    var matches = function (item, v) {
      if (v === "all") return true;
      return kind === "services" ? item.getAttribute("data-group") === v : item.getAttribute("data-keys").split(" ").indexOf(v) > -1;
    };
    buttons.forEach(function (b) {
      var v = b.getAttribute("data-value"), n;
      if (kind === "services") n = D.services.filter(function (s) { return v === "all" || s.category === v; }).length;
      else n = items.filter(function (i) { return matches(i, v); }).length;
      $(".count", b).textContent = "\u00a0" + n + "件";
      b.addEventListener("click", function () {
        history.replaceState(null, "", v === "all" ? location.pathname + location.search : "#" + v);
        apply();
      });
    });
    var apply = function () {
      var v = location.hash.slice(1);
      if (!buttons.some(function (b) { return b.getAttribute("data-value") === v; })) v = "all";
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-value") === v)); });
      items.forEach(function (i) { i.hidden = !matches(i, v); });
    };
    window.addEventListener("hashchange", apply);
    apply();
  }

  /* 描き直した後に、#history などの位置へ合わせる */
  if (!tabs && location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  /* カードの写真は、画面に入ったときに0.3秒で現れる（動きを減らす設定では行わない） */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var img = en.target, show = function () { img.classList.add("is-in"); };
        seen.unobserve(img);
        if (img.complete) show(); else { img.addEventListener("load", show); img.addEventListener("error", show); }
      });
    });
    $$(".card img").forEach(function (img) { img.classList.add("fade"); seen.observe(img); });
  }

  /* 入力中は固定ボタンを隠す */
  var fab = $(".fab");
  if (fab) {
    var typing = function (el) { return el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName); };
    document.addEventListener("focusin", function (e) { if (typing(e.target)) fab.hidden = true; });
    document.addEventListener("focusout", function () { setTimeout(function () { if (!typing(document.activeElement)) fab.hidden = false; }, 0); });
  }

  /* フォーム */
  var form = $(".form");
  if (!form) return;
  form.noValidate = true;
  var type = $("#type"), example = $("#example");
  var updateExample = function () {
    var opt = type.options[type.selectedIndex], id = opt && opt.getAttribute("data-id");
    var t = D.inquiryTypes.filter(function (x) { return x.id === (id || "other"); })[0];
    example.textContent = t.example;
  };
  var wanted = new URLSearchParams(location.search).get("type");
  if (wanted) $$("option", type).forEach(function (o) { if (o.getAttribute("data-id") === wanted) type.value = o.value; });
  type.addEventListener("change", updateExample);
  updateExample();

  var required = ["company", "name", "email", "type", "message", "consent"].map(function (id) { return $("#" + id); });
  var labels = { company: "会社名", name: "お名前", email: "メールアドレス", type: "相談種別", message: "ご相談内容" };
  function check(el) {
    var msg = "";
    if (el.id === "consent") { if (!el.checked) msg = "送信するには、個人情報の取扱いへの同意が必要です。"; }
    else if (!el.value.trim()) msg = labels[el.id] + (el.id === "type" ? "を選択してください。" : "を入力してください。");
    else if (el.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) msg = "メールアドレスの形式が正しくありません。";
    var out = $("#" + el.id + "-error");
    out.hidden = !msg;
    out.textContent = msg ? "⚠ " + msg : "";
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) el.setAttribute("aria-errormessage", out.id);
    return !msg;
  }
  required.forEach(function (el) {
    el.addEventListener("blur", function () { check(el); });
    el.addEventListener("change", function () { if (el.getAttribute("aria-invalid") === "true") check(el); });
  });

  /* メールと電話番号は、全角で入力しても半角に直す */
  ["email", "tel"].forEach(function (id) {
    var el = $("#" + id);
    el.addEventListener("change", function () {
      var v = el.value.normalize("NFKC").replace(/\s/g, "");
      if (id === "tel") v = v.replace(/[‐-―−ー]/g, "-");
      el.value = v;
      if (el.getAttribute("aria-invalid") === "true") check(el);
    });
  });

  var button = $(".submit"), sending = false;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    var bad = required.filter(function (el) { return !check(el); });
    if (bad.length) {
      bad[0].closest(".field").scrollIntoView({ block: "start" });
      bad[0].focus({ preventScroll: true });
      return;
    }
    sending = true;
    button.disabled = true;
    button.textContent = "送信中";
    var fail = function () {
      sending = false;
      button.disabled = false;
      button.textContent = "この内容で送信する";
      var f = $(".form-error");
      f.hidden = false;
      f.textContent = "⚠ 送信できませんでした。時間をおいて、もう一度お試しください。入力内容は残っています。";
    };
    /* 日本語の項目名が文字化けしないよう、JSON（UTF-8）で送る */
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    /* 宛先のキーが空のときは、どこにも送らずに完了画面を出す（試作用） */
    var request = data.access_key
      ? fetch(form.action, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
          .then(function (r) { return r.json(); })
      : Promise.resolve({ success: true });
    request
      .then(function (res) {
        if (!res.success) return fail();
        form.hidden = true;
        var done = $(".done");
        done.hidden = false;
        done.focus();
      })
      .catch(fail);
  });
})();
