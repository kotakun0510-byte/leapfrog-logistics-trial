/* データからHTMLを組み立てる関数。ブラウザ（app.js）と書き出し（tools/build.js）で共用します。 */
(function (root) {
  "use strict";
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  var TEMP_CLASS = { "常温": "t-ambient", "定温": "t-const", "冷蔵": "t-chill" };
  function val(v) { return v ? esc(v) : "確認中"; }
  function temps(list) {
    if (!list || !list.length) return "確認中";
    return list.map(function (t) { return '<span class="temp ' + (TEMP_CLASS[t] || "") + '">' + esc(t) + "</span>"; }).join("");
  }

  /* アイコン（images/icons/ の線画）。使うのは1階層下のページ */
  function icon(name) {
    return name ? '<img class="ico" src="../images/icons/' + esc(name) + '.webp?v=2" alt="" width="144" height="144" loading="lazy">' : "";
  }

  var R = {
    icon: icon,
    serviceGroups: function (d, base) {
      return d.categories.map(function (c) {
        var cards = d.services.filter(function (s) { return s.category === c.id; }).map(function (s) {
          return '<li class="card svc">' +
            '<img src="' + base + "images/" + esc(s.image || c.image) + '?v=2" alt="' + esc(s.alt || c.alt) + '" width="800" height="800" loading="lazy">' +
            '<div class="card-body"><h3>' + esc(s.name) + "</h3><dl class=\"cond\">" +
            "<div><dt>対応範囲</dt><dd>" + val(s.scope) + "</dd></div>" +
            "<div><dt>単位</dt><dd>" + val(s.unit) + "</dd></div>" +
            "<div><dt>締め時刻</dt><dd>" + val(s.cutoff) + "</dd></div>" +
            "<div><dt>対応温度帯</dt><dd>" + temps(s.temps) + "</dd></div>" +
            '</dl><a class="btn btn-line card-btn" href="' + base + 'contact/index.html?type=estimate">この内容で見積を相談する</a></div></li>';
        }).join("");
        return '<section class="group" data-group="' + c.id + '"><h2>' + esc(c.title) + '</h2><ul class="grid grid-3">' + cards + "</ul></section>";
      }).join("");
    },
    baseCards: function (d, base) {
      return d.bases.map(function (b) {
        var keys = [];
        if (b.temps.indexOf("常温") > -1) keys.push("ambient");
        if (b.temps.indexOf("定温") > -1 || b.temps.indexOf("冷蔵") > -1) keys.push("chilled");
        return '<li class="card base" data-keys="' + keys.join(" ") + '">' +
          '<img src="' + base + "images/" + esc(b.image) + '?v=2" alt="' + esc(b.name) + 'の庫内・外観のイメージ" width="800" height="600" loading="lazy">' +
          '<div class="card-body"><h3>' + esc(b.name) + '</h3><dl class="cond">' +
          "<div><dt>温度帯</dt><dd>" + temps(b.temps) + "</dd></div>" +
          "<div><dt>保管面積</dt><dd>" + val(b.area) + "</dd></div>" +
          "<div><dt>設備の要点</dt><dd>" + val(b.equipment) + "</dd></div></dl></div></li>";
      }).join("");
    },
    news: function (d) {
      return d.news.slice(0, 3).map(function (n) {
        return '<li><time>' + esc(n.date) + "</time><span>" + esc(n.title) + "</span></li>";
      }).join("");
    },
    steps: function (list) {
      return list.map(function (s, i) {
        return '<li><span class="step-num">' + (i + 1) + '</span><div class="step-body"><h3>' + icon(s.icon) + "<span>" + esc(s.name) + "</span></h3>" +
          '<p class="step-period"><span>期間の目安</span>' + val(s.period) + "</p>" +
          '<p class="step-need"><span>ご用意いただくもの</span>' + val(s.need) + "</p></div></li>";
      }).join("");
    },
    faqs: function (d, base) {
      return d.faqs.map(function (f, i) {
        return "<details class=\"faq\"><summary><span class=\"faq-num\">Q" + (i + 1) + "</span><span>" + esc(f.q) + "</span></summary>" +
          '<div class="faq-a"><span class="faq-num">A' + (i + 1) + '</span><div><p>' + esc(f.a) + '</p><a class="text-link" href="' + base + 'contact/index.html?type=estimate">この件を相談する</a></div></div></details>';
      }).join("");
    },
    jobs: function (d) {
      return d.jobs.map(function (j) {
        return '<li class="card"><div class="card-body"><h3>' + esc(j.name) + "</h3><p>" + esc(j.text) + "</p></div></li>";
      }).join("");
    },
    history: function (d) {
      return d.history.map(function (h) {
        return "<li><span class=\"year\">" + esc(h.year) + "</span><span>" + esc(h.text) + "</span></li>";
      }).join("");
    },
    company: function (d) {
      var c = d.company;
      return [["社名", c.name], ["代表者", c.representative], ["設立", c.founded], ["資本金", c.capital], ["従業員数", c.employees],
        ["事業内容", c.business], ["所在地", c.zip + " " + c.address], ["営業時間", c.hours]]
        .map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + val(r[1]) + "</dd></div>"; }).join("");
    },
    footer: function (d, base) {
      var c = d.company;
      return '<div class="footer-info"><p class="footer-name">' + esc(c.name) + "</p><p>" + esc(c.zip) + " " + esc(c.address) + "</p>" +
        '<p>代表電話：<a href="' + esc(c.phoneHref) + '">' + esc(c.phone) + "</a></p><p>営業時間：" + esc(c.hours) + "</p></div>" +
        '<ul class="footer-nav"><li><a href="' + base + 'index.html">トップ</a></li><li><a href="' + base + 'services/index.html">サービス案内</a></li>' +
        '<li><a href="' + base + 'facilities/index.html">倉庫・拠点と設備</a></li><li><a href="' + base + 'flow/index.html">導入の流れ・<wbr>よくある質問</a></li>' +
        '<li><a href="' + base + 'company/index.html">会社案内</a></li><li><a href="' + base + 'contact/index.html">見積相談</a></li>' +
        '<li><a href="' + base + 'privacy/index.html">プライバシーポリシー</a></li></ul>' +
        '<p class="copy">© 2026 ' + esc(c.name) + "</p>";
    }
  };
  if (typeof module !== "undefined") module.exports = R;
  else root.RENDER = R;
})(this);
