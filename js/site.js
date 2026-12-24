/* Pattaya Floating Market — site behaviour.
   Content lives in content.js (PFM) and i18n.js (PFM_TEXT). This file only draws it. */
(function () {
  "use strict";
  var D = window.PFM, TEXT = window.PFM_TEXT, LANGS = window.PFM_LANGS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, s) { try { return (s || localStorage).getItem(k); } catch (e) { return null; } },
    set: function (k, v, s) { try { (s || localStorage).setItem(k, v); } catch (e) {} }
  };

  /* ---------------- language ---------------- */
  // English is the default. It changes only when the visitor picks another language (or a link carries ?lang=).
  var LANG_KEY = "pfm_lang_v2";
  var lang = (function () {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && TEXT[q]) { store.set(LANG_KEY, q); return q; }
    var saved = store.get(LANG_KEY);
    return saved && TEXT[saved] ? saved : "en";
  })();
  function langInfo() { return LANGS.filter(function (l) { return l.code === lang; })[0]; }
  function t(key, vars) {
    var s = (TEXT[lang] && TEXT[lang][key]) || TEXT.en[key] || key;
    var v = Object.assign({ open: D.hours.open, close: D.hours.close, t: D.hours.lastTicket }, vars || {});
    return s.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; });
  }
  function money(n) { return t("thb", { n: Number(n).toLocaleString("en-US") }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function price(id) {
    var all = D.tickets.concat(D.addons);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i].price;
    return 0;
  }
  function sampleTag(key) { return '<span class="tag">' + t(key) + "</span>"; }

  /* ---------------- header, footer, booking shell ---------------- */
  var PAGES = [["shows.html", "nav_shows"], ["activities.html", "nav_acts"], ["discover.html", "nav_discover"], ["shop.html", "nav_shop"], ["tickets.html", "nav_tickets"]];
  var here = (location.pathname.split("/").pop() || "index.html");

  function buildChrome() {
    // Header in the Muang Boran style: plain links, "Tickets" as an outlined pill, then language, social icons and Book now.
    var links = [["index.html", "nav_home"]].concat(PAGES.filter(function (p) { return p[0] !== "tickets.html"; }), [["tickets.html", "nav_tickets"]]).map(function (p) {
      var cur = here === p[0] ? ' aria-current="page"' : "";
      return '<a href="' + p[0] + '"' + cur + (p[0] === "tickets.html" ? ' class="pill"' : "") + ' data-t="' + p[1] + '"></a>';
    }).join("");
    var ICON = {
      facebook: '<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z"/>',
      instagram: '<path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM16.4 3H7.6A4.6 4.6 0 0 0 3 7.6v8.8A4.6 4.6 0 0 0 7.6 21h8.8a4.6 4.6 0 0 0 4.6-4.6V7.6A4.6 4.6 0 0 0 16.4 3zm2.9 13.4a2.9 2.9 0 0 1-2.9 2.9H7.6a2.9 2.9 0 0 1-2.9-2.9V7.6a2.9 2.9 0 0 1 2.9-2.9h8.8a2.9 2.9 0 0 1 2.9 2.9z"/>',
      youtube: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800C22 15.200 22 12 22 12s0-3.200-.4-4.800zM10 15V9l5.200 3z"/>',
      email: '<path d="M12 3a9 9 0 1 0 4.300 16.900l-.800-1.500A7.300 7.300 0 1 1 19.300 12v.900a1.400 1.400 0 0 1-2.800 0V8h-1.700v.600A4.300 4.300 0 1 0 15.600 15a3.100 3.100 0 0 0 5.400-2.100V12a9 9 0 0 0-9-9zm0 11.600a2.600 2.600 0 1 1 0-5.200 2.600 2.600 0 0 1 0 5.200z"/>'
    };
    var c = D.contact, soc = [["facebook", c.facebook, "Facebook"], ["instagram", c.instagram, "Instagram"], ["youtube", c.youtube, "YouTube"], ["email", "mailto:" + c.email, "Email"]]
      .filter(function (x) { return x[1]; })
      .map(function (x) {
        return '<a class="soc" href="' + x[1] + '"' + (x[0] === "email" ? "" : ' target="_blank" rel="noopener"') + ' aria-label="' + x[2] + '"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">' + ICON[x[0]] + "</svg></a>";
      }).join("");
    $("#top").innerHTML =
      '<a class="logo" href="index.html" aria-label="Pattaya Floating Market"></a>' +
      '<a class="brand" href="index.html"><span data-t="brand"></span></a>' +
      '<nav class="nav" id="nav">' + links + "</nav>" +
      '<div class="tools"><div class="langbox"><button type="button" class="langbtn" id="langbtn" aria-haspopup="true" aria-expanded="false"></button>' +
      '<ul class="langmenu" id="langmenu" hidden>' + LANGS.map(function (l) {
        return '<li><button type="button" data-lang="' + l.code + '" lang="' + l.html + '">' + l.label + "</button></li>";
      }).join("") + "</ul></div>" + soc +
      '<button type="button" class="booknow" data-book data-t="book"></button>' +
      '<button type="button" class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i></button></div>';

    var f = document.createElement("footer");
    f.innerHTML =
      '<p class="copy">© Pattaya Floating Market | <a href="privacy.html" data-t="privacy"></a> | <a href="privacy.html#credits" data-t="credits_h"></a> | <span data-t="draft"></span></p>' +
      '<nav><a href="index.html" data-t="nav_home"></a><a href="shows.html" data-t="nav_shows"></a><a href="visit.html" data-t="nav_visit"></a><a href="contact.html" data-t="nav_contact"></a><a href="tickets.html" data-book data-t="book"></a></nav>';
    document.body.appendChild(f);

    var bar = document.createElement("div");
    bar.className = "bookbar";
    bar.innerHTML = '<div><small data-t="from"></small><b id="barprice"></b></div><button type="button" class="btn gold" data-book data-t="book"></button>';
    document.body.appendChild(bar);

    var shade = document.createElement("div");
    shade.className = "bk-shade";
    shade.addEventListener("click", closeBook);
    document.body.appendChild(shade);

    var bk = document.createElement("aside");
    bk.className = "bk"; bk.id = "bk"; bk.setAttribute("aria-label", "Booking");
    document.body.appendChild(bk);
  }

  /* ---------------- apply text ---------------- */
  function applyText() {
    var info = langInfo();
    document.documentElement.lang = info.html;
    document.documentElement.dir = info.dir;
    $$("[data-t]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-t")); });
    $$("[data-t-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-t-ph")); });
    var tk = document.body.getAttribute("data-title");
    document.title = (tk ? t(tk) + " — " : "") + t("brand");
    $("#langbtn").textContent = info.label;
    $$("#langmenu button").forEach(function (b) { b.setAttribute("aria-current", b.dataset.lang === lang); });
    $$("[data-price]").forEach(function (el) { el.textContent = money(price(el.getAttribute("data-price"))); });
    $$("[data-sample]").forEach(function (el) {
      var k = el.getAttribute("data-sample");
      var on = k === "prices" ? D.pricesAreSample : D.scheduleIsSample;
      el.innerHTML = on ? sampleTag(k === "prices" ? "sample_prices" : "sample_times") : "";
    });
    var bp = $("#barprice"); if (bp) bp.textContent = money(price("adult"));
  }
  function setLang(l) {
    lang = l; store.set(LANG_KEY, l);
    renderAll();
  }

  /* ---------------- contact + hours ---------------- */
  function renderInfo() {
    var c = D.contact, tel = c.phone.replace(/[^+\d]/g, "");
    $$("[data-info]").forEach(function (el) {
      var k = el.getAttribute("data-info"), h = "";
      if (k === "hours") h = t("hours_v") + "<br>" + t("last_v");
      if (k === "address") h = esc(c.address);
      if (k === "phone") h = '<a href="tel:' + tel + '" dir="ltr">' + esc(c.phone) + "</a>";
      if (k === "email") h = '<a href="mailto:' + esc(c.email) + '" dir="ltr">' + esc(c.email) + "</a>";
      if (k === "line") h = c.line ? '<a href="https://line.me/R/ti/p/' + encodeURIComponent(c.line) + '" target="_blank" rel="noopener" dir="ltr">' + esc(c.line) + "</a>" : '<span class="todoitem">' + t("soon") + "</span>";
      if (k === "whatsapp") h = c.whatsapp ? '<a href="https://wa.me/' + esc(c.whatsapp) + '" target="_blank" rel="noopener" dir="ltr">+' + esc(c.whatsapp) + "</a>" : '<span class="todoitem">' + t("soon") + "</span>";
      el.innerHTML = h;
    });
    $$("[data-href]").forEach(function (el) {
      var k = el.getAttribute("data-href");
      el.href = k === "map" ? (lang === "zh" && c.mapChina ? c.mapChina : c.map) : k === "tel" ? "tel:" + tel : "mailto:" + c.email;
    });
  }

  /* ---------------- schedule ---------------- */
  function nowMinutes() {
    var p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()).split(":");
    return (+p[0]) * 60 + (+p[1]);
  }
  function toMin(s) { var p = s.split(":"); return (+p[0]) * 60 + (+p[1]); }
  function rounds() {
    var now = nowMinutes(), list = [];
    D.shows.forEach(function (s) { s.times.forEach(function (tm) { list.push({ show: s.id, time: tm, min: toMin(tm) }); }); });
    list.sort(function (a, b) { return a.min - b.min; });
    var next = list.filter(function (r) { return r.min > now; })[0] || null;
    return { now: now, list: list, next: next };
  }
  function renderSchedule() {
    var r = rounds();
    var line = r.next
      ? t("next_label") + " <b><span dir=\"ltr\">" + r.next.time + "</span> · " + t("show_" + r.next.show) + "</b>"
      : t("no_more");
    $$("[data-nextline]").forEach(function (el) { el.innerHTML = line; });

    var tb = $("#sched");
    if (tb) {
      tb.innerHTML = "<thead><tr><th>" + t("th_show") + "</th><th>" + t("th_rounds") + "</th></tr></thead><tbody>" +
        D.shows.map(function (s) {
          return '<tr><td class="name">' + t("show_" + s.id) + "<small>" + t("show_" + s.id + "_p") + '</small></td><td><div class="times">' +
            s.times.map(function (tm) {
              var m = toMin(tm), cls = m <= r.now ? "past" : (r.next && r.next.show === s.id && r.next.time === tm ? "next" : "");
              return '<span class="' + cls + '" dir="ltr">' + tm + "</span>";
            }).join("") + "</div></td></tr>";
        }).join("") + "</tbody>";
    }
    var mini = $("#mini");
    if (mini) {
      var up = r.list.filter(function (x) { return x.min > r.now; }).slice(0, 4);
      if (!up.length) up = r.list.slice(0, 4);
      mini.innerHTML = up.map(function (x) { return "<li><span>" + t("show_" + x.show) + '</span><time dir="ltr">' + x.time + "</time></li>"; }).join("");
    }
    var cards = $("#shows");
    if (cards) {
      cards.innerHTML = D.shows.map(function (s) {
        var pic = s.photo ? '<img loading="lazy" src="' + s.photo + '" alt="">' : '<div class="ph">' + t("photo_needed") + "</div>";
        return '<article class="show"><figure>' + pic + "</figure><h3>" + t("show_" + s.id) + "</h3><p>" + t("show_" + s.id + "_p") + "</p></article>";
      }).join("");
    }
  }

  /* ---------------- activities page ---------------- */
  function renderActivities() {
    function split(list, card, row) {
      var withPic = list.filter(function (x) { return x.photo; }), rest = list.filter(function (x) { return !x.photo; });
      return '<div class="acts' + (withPic.length === 1 ? " one" : "") + '">' + withPic.map(card).join("") + "</div>" +
        (rest.length ? '<div class="alist">' + rest.map(row).join("") + "</div>" : "");
    }
    function cost(x) { return x.price == null ? t("price_tbc") : money(x.price) + " " + t("per_person") + (D.pricesAreSample ? " " + sampleTag("sample") : ""); }
    function times(x) { return '<div class="times">' + x.times.map(function (tm) { return '<span dir="ltr">' + tm + "</span>"; }).join("") + "</div>"; }
    var box = $("#acts");
    if (box) {
      box.className = "";
      box.innerHTML = split(D.activities, function (x) {
        return '<article class="act"><figure><img loading="lazy" src="' + x.photo + '" alt=""></figure><div class="act-b"><h3>' + t("act_" + x.id) + '</h3><p class="cost">' + cost(x) + "</p><ul><li>" +
          t("act_" + x.id + "_1") + "</li><li>" + t("act_" + x.id + "_2") + '</li></ul><button type="button" class="btn gold" data-book>' + t("book") +
          '</button><a class="btn" href="tickets.html">' + t("view_prices") + "</a></div></article>";
      }, function (x) {
        return '<div class="arow"><h3>' + t("act_" + x.id) + "</h3><p>" + t("act_" + x.id + "_1") + ". " + t("act_" + x.id + "_2") + '.</p><p class="cost">' + cost(x) + "</p></div>";
      });
    }
    var sb = $("#actshows");
    if (sb) {
      sb.className = "";
      sb.innerHTML = split(D.shows, function (x) {
        return '<article class="act"><figure><img loading="lazy" src="' + x.photo + '" alt=""></figure><div class="act-b"><h3>' + t("show_" + x.id) + '</h3><p class="cost">' + t("show_label") +
          "</p><ul><li>" + t("show_" + x.id + "_p") + "</li></ul>" + times(x) + '<a class="btn" href="shows.html#schedule">' + t("see_sched") + "</a></div></article>";
      }, function (x) {
        return '<div class="arow"><h3>' + t("show_" + x.id) + "</h3><p>" + t("show_" + x.id + "_p") + "</p>" + times(x) + "</div>";
      });
    }
  }

  /* ---------------- tickets page ---------------- */
  function renderTickets() {
    var box = $("#tix");
    if (box) {
      box.innerHTML = D.tickets.map(function (x) {
        return '<div class="row"><div><h3>' + t(x.id) + "</h3><small>" + t(x.id + "_d") + '</small></div><div class="amt">' + money(x.price) + "</div></div>";
      }).join("");
    }
    var ad = $("#addons");
    if (ad) {
      ad.innerHTML = D.addons.map(function (x) {
        return '<div class="row"><div><h3>' + t(x.id) + "</h3><small>" + t(x.id + "_d") + '</small></div><div class="amt">+ ' + money(x.price) + " <small>" + t("per_person") + "</small></div></div>";
      }).join("");
    }
    var pk = $("#pkgs");
    if (pk) {
      var pa = price("adult"), pb = pa + price("boat"), pc = pb + price("costume");
      pk.innerHTML = [["cmp_a", pa, ["cmp_r1", "cmp_r2"]], ["cmp_b", pb, ["cmp_r1", "cmp_r2", "cmp_r3"]], ["cmp_c", pc, ["cmp_r1", "cmp_r2", "cmp_r3", "cmp_r4"]]].map(function (r, i) {
        return '<article class="act"><figure><img loading="lazy" src="' + (D.packagePhotos || [])[i] + '" alt=""></figure><div class="act-b"><h3>' + t(r[0]) + '</h3><p class="cost">' + money(r[1]) + " " + t("per_adult") +
          "</p><ul>" + r[2].map(function (k) { return "<li>" + t(k) + "</li>"; }).join("") + '</ul><button type="button" class="btn gold" data-book>' + t("book") + "</button></div></article>";
      }).join("");
    }
    var cmp = $("#cmp");
    if (cmp) {
      var a = price("adult"), b = a + price("boat"), c = b + price("costume");
      var y = '<span class="y">✓</span>', n = "–";
      cmp.innerHTML = "<thead><tr><th></th><th>" + t("cmp_a") + "</th><th>" + t("cmp_b") + "</th><th>" + t("cmp_c") + "</th></tr></thead><tbody>" +
        [["cmp_r1", 1, 1, 1], ["cmp_r2", 1, 1, 1], ["cmp_r3", 0, 1, 1], ["cmp_r4", 0, 0, 1]].map(function (r) {
          return "<tr><td>" + t(r[0]) + "</td><td>" + (r[1] ? y : n) + "</td><td>" + (r[2] ? y : n) + "</td><td>" + (r[3] ? y : n) + "</td></tr>";
        }).join("") + "</tbody><tfoot><tr><td>" + t("cmp_price") + "</td><td>" + money(a) + "</td><td>" + money(b) + "</td><td>" + money(c) + "</td></tr></tfoot>";
    }
  }

  /* ---------------- booking panel ---------------- */
  var bk = (function () {
    var s = null;
    try { s = JSON.parse(store.get("pfm_bk", sessionStorage)); } catch (e) {}
    return Object.assign({ date: "", adult: 0, child: 0, addons: {}, name: "", country: "", email: "", phone: "", contact: "", done: false }, s || {});
  })();
  if (new URLSearchParams(location.search).has("sent") && bk.pending) {   // came back from the email service
    bk = { date: "", adult: 0, child: 0, addons: {}, name: "", country: "", email: "", phone: "", contact: "", done: false, sent: bk.pending };
    try { store.set("pfm_bk", JSON.stringify(bk), sessionStorage); history.replaceState(null, "", location.pathname); } catch (e) {}
  }
  function saveBk() { store.set("pfm_bk", JSON.stringify(bk), sessionStorage); }
  function today() { return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(new Date()); }
  function niceDate(d) {
    if (!d) return "";
    var tag = lang === "ar" ? "ar-u-nu-latn" : lang === "zh" ? "zh-Hans" : lang;
    try { return new Intl.DateTimeFormat(tag, { dateStyle: "full" }).format(new Date(d + "T12:00:00")); } catch (e) { return d; }
  }
  function lines() {
    var people = bk.adult + bk.child, out = [];
    if (bk.adult) out.push([t("adult") + " × " + bk.adult, bk.adult * price("adult")]);
    if (bk.child) out.push([t("child") + " × " + bk.child, bk.child * price("child")]);
    D.addons.forEach(function (a) { if (bk.addons[a.id] && people) out.push([t(a.id) + " × " + people, people * a.price]); });
    return out;
  }
  function total() { return lines().reduce(function (n, l) { return n + l[1]; }, 0); }
  function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((v || "").trim()); }
  /* Country list: ISO codes here, names come from the browser in the visitor's language. */
  var CC = "AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW".split(" ");
  function countryName(code, lg) {
    try { return new Intl.DisplayNames([lg === "zh" ? "zh-Hans" : lg], { type: "region" }).of(code) || code; } catch (e) { return code; }
  }
  function countryOptions() {
    var list = CC.map(function (c) { return [c, countryName(c, lang)]; }).sort(function (a, b) { return a[1].localeCompare(b[1], lang); });
    return '<option value="">' + t("bk_country") + "</option>" + list.map(function (c) {
      return '<option value="' + c[0] + '"' + (bk.country === c[0] ? " selected" : "") + ">" + esc(c[1]) + "</option>";
    }).join("");
  }
  function hint() {
    if (!bk.date) return t("hint_date");
    if (bk.adult < 1) return t("hint_adult");
    if (!bk.name.trim()) return t("hint_name");
    if (!bk.country) return t("hint_country");
    if (!emailOk(bk.email)) return t("hint_email");
    return "";
  }
  function message() {
    var out = [t("m_subject") + " — " + TEXT.en.brand, "", t("m_date") + ": " + niceDate(bk.date) + " (" + bk.date + ")"];
    lines().forEach(function (l) { out.push(l[0] + " — " + money(l[1])); });
    out.push(t("bk_total") + ": " + money(total()) + (D.pricesAreSample ? " (" + t("sample_prices") + ")" : ""));
    out.push("", t("m_name") + ": " + bk.name.trim(), t("bk_country") + ": " + countryName(bk.country, "en"), t("bk_email") + ": " + bk.email.trim());
    if (bk.phone.trim()) out.push(t("m_phone") + ": " + bk.phone.trim());
    return out.join("\n");
  }
  function stepper(id) {
    return '<div class="step"><button type="button" data-step="' + id + '" data-d="-1" aria-label="−"' + (bk[id] < 1 ? " disabled" : "") + ">−</button><output>" + bk[id] +
      '</output><button type="button" data-step="' + id + '" data-d="1" aria-label="+"' + (bk[id] >= 30 ? " disabled" : "") + ">+</button></div>";
  }
  function renderBook() {
    var el = $("#bk"); if (!el) return;
    var head = '<div class="bk-head"><div><small>' + t("bk_small") + "</small><h2>" + t("brand") + '</h2></div><button type="button" class="bk-x" data-close aria-label="' + t("close") + '">×</button></div>';
    var AE = D.autoEmail || {};
    if (bk.sent) {                       // back from the email service: thank-you card
      el.innerHTML = '<div class="bk-done bk-sent"><i>✓</i><h3>' + t("sent_h") + "</h3><p>" + t("sent_p").replace("{email}", "<b>" + esc(bk.sent) + "</b>") +
        "</p><p>" + t("sent_p2") + '</p><a class="btn gold" href="index.html">' + t("nav_home") + '</a><button type="button" class="btn line" data-again>' + t("sent_again") + "</button></div>";
      return;
    }
    if (bk.done) {
      /* Automatic sending (content.js → autoEmail): a normal form post to the email service. The service emails the market
         and sends the visitor a copy, then returns to this page with ?sent=1. The manual buttons stay as a second way. */
      var auto = "";
      if (AE.enabled) {
        var people = bk.adult + " " + TEXT.en.adult + (bk.child ? ", " + bk.child + " " + TEXT.en.child : "");
        var extras = D.addons.filter(function (a) { return bk.addons[a.id]; }).map(function (a) { return TEXT.en[a.id]; }).join(", ") || "-";
        var f = [["_subject", TEXT.en.m_subject + " " + bk.date + " — " + bk.name.trim()], ["_template", "table"], ["_replyto", bk.email.trim()],
          ["_next", location.origin + location.pathname + "?sent=1"], ["_autoresponse", t("ar_msg")],
          ["Visit date", bk.date], ["Guests", people], ["Add-ons", extras], ["Total", money(total()) + (D.pricesAreSample ? " (sample price)" : "")],
          ["Name", bk.name.trim()], ["Country", countryName(bk.country, "en")], ["email", bk.email.trim()], ["Phone", bk.phone.trim() || "-"], ["Language", lang]];
        auto = '<form class="bk-auto" method="POST" action="' + esc((AE.endpoint || "https://formsubmit.co/") + (AE.to || D.contact.email)) + '" data-autoform>' +
          f.map(function (x) { return '<input type="hidden" name="' + esc(x[0]) + '" value="' + esc(x[1]) + '">'; }).join("") +
          '<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">' +
          '<button type="submit" class="btn gold">' + t("bk_auto") + '</button><p class="bk-note">' + t("bk_auto_note").replace("{email}", esc(bk.email.trim())) + "</p></form>" +
          '<p class="bk-or">' + t("bk_or") + "</p>";
      }
      var mail = "mailto:" + D.contact.email + "?subject=" + encodeURIComponent(t("m_subject") + " " + bk.date) + "&body=" + encodeURIComponent(message());
      var lineBtn = D.contact.line ? '<a class="btn line" target="_blank" rel="noopener" href="https://line.me/R/oaMessage/' + encodeURIComponent(D.contact.line) + "/?" + encodeURIComponent(message()) + '">' + t("bk_line") + "</a>" : "";
      el.innerHTML = '<div class="bk-done"><h3>' + t("bk_done_h") + "</h3><p>" + t("bk_done_p") + "</p><pre>" + esc(message()) + "</pre>" + auto +
        '<a class="btn ' + (auto ? "line" : "gold") + '" href="' + mail + '">' + t("bk_email") + "</a>" + lineBtn +
        '<button type="button" class="btn line" data-copy>' + t("bk_copy") + '</button><button type="button" class="btn line" data-edit>' + t("bk_back") + "</button>" +
        '<p class="bk-note" style="margin-top:16px">' + t("bk_note") + "</p></div>";
      return;
    }
    var ls = lines(), h = hint();
    function card(n, title, inner) { return '<section class="bk-card"><header><i>' + n + "</i><h3>" + title + "</h3></header>" + inner + "</section>"; }
    el.innerHTML = '<div class="bkf"><div class="bk-steps">' +
      card(1, t("bk_date"), '<input type="date" id="bkdate" min="' + today() + '" value="' + esc(bk.date) + '">') +
      card(2, t("bk_who") + (D.pricesAreSample ? " " + sampleTag("sample") : ""), D.tickets.map(function (x) {
        return '<div class="bk-row"><div><b>' + t(x.id) + "</b><small>" + t(x.id + "_d") + " · " + money(x.price) + "</small></div>" + stepper(x.id) + "</div>";
      }).join("")) +
      card(3, t("bk_addons"), '<div class="addons">' + D.addons.map(function (a) {
        return '<label class="addon' + (bk.addons[a.id] ? " on" : "") + '">' + (a.photo ? '<img src="' + a.photo + '" alt="">' : "") + '<input type="checkbox" data-addon="' + a.id + '"' + (bk.addons[a.id] ? " checked" : "") +
          "><span><b>" + t(a.id) + "</b><small>" + t(a.id + "_d") + '</small><em>+ ' + money(a.price) + " " + t("per_person") + "</em></span></label>";
      }).join("") + "</div>") +
      card(4, t("bk_you"), '<div class="two">' +
        '<label><span>' + t("bk_name") + '</span><input type="text" id="bkname" autocomplete="name" value="' + esc(bk.name) + '"></label>' +
        '<label><span>' + t("bk_country") + '</span><select id="bkcountry" autocomplete="country">' + countryOptions() + "</select></label>" +
        '<label><span>' + t("bk_email") + '</span><input type="email" id="bkemail" autocomplete="email" inputmode="email" placeholder="name@example.com" value="' + esc(bk.email) + '"></label>' +
        '<label><span>' + t("bk_phone") + ' <em>' + t("optional") + '</em></span><input type="tel" id="bkphone" autocomplete="tel" placeholder="+" value="' + esc(bk.phone) + '"></label>' +
        '</div><p class="bk-mailnote">' + t("bk_mailnote") + "</p>") +
      '</div><aside class="bk-sum"><img src="images/pfm/roofs-bridge.jpg" alt=""><div class="in"><h3>' + t("bk_sum") + "</h3>" +
      '<p class="when">' + (bk.date ? niceDate(bk.date) : t("hint_date")) + '</p><ul class="sum">' +
      (ls.length ? ls.map(function (l) { return "<li><span>" + l[0] + "</span><span>" + money(l[1]) + "</span></li>"; }).join("") : '<li class="none">' + t("bk_none") + "</li>") + "</ul>" +
      '<div class="total"><span>' + t("bk_total") + "</span><b>" + money(total()) + "</b></div>" +
      '<button type="button" class="btn gold' + (h ? " wait" : "") + '" data-send>' + t("bk_send") + '</button><p class="bk-hint">' + h + "</p>" +
      '<p class="bk-note">' + t("bk_note") + "</p></div></aside></div>";
  }
  function refreshFoot() {            // update totals without redrawing the inputs being typed in
    var el = $("#bk"), h = hint(), b = $("[data-send]", el);
    if (!b) return;
    b.classList.toggle("wait", !!h); $(".bk-hint", el).textContent = h;
  }
  var ON_BOOK_PAGE = document.body.classList.contains("bookpage");
  /* Booking has its own page (book.html). Every "Book tickets" button goes there; nothing opens over the page you are on. */
  function openBook() {
    if (!ON_BOOK_PAGE) { location.href = "book.html"; return; }
    var slot = document.getElementById("bookslot"), bk = document.getElementById("bk");
    if (slot && bk && bk.parentNode !== slot) slot.appendChild(bk);
    renderBook();
  }
  function closeBook() { document.body.classList.remove("bk-open"); }

  /* ---------------- shop page ----------------
     Items come from "products" in content.js. The basket is kept in the browser. Phase 1 has no payment:
     the visitor sends the order to the market by email or LINE, the same way as a booking request. */
  var shop = (function () {
    var s = null;
    try { s = JSON.parse(store.get("pfm_shop")); } catch (e) {}
    return Object.assign({ cart: {}, name: "", email: "", done: false }, s || {});
  })();
  function saveShop() { store.set("pfm_shop", JSON.stringify(shop)); }
  function prodName(p, lg) { return (p.name && (p.name[lg || lang] || p.name.en)) || p.id; }
  function cartLines() {
    return (D.products || []).filter(function (p) { return shop.cart[p.id] > 0 && p.inStock !== false; })
      .map(function (p) { return { p: p, q: shop.cart[p.id], sum: shop.cart[p.id] * p.price }; });
  }
  function cartTotal() { return cartLines().reduce(function (n, l) { return n + l.sum; }, 0); }
  function shopHint() {
    if (!cartLines().length) return t("sh_hint_empty");
    if (!shop.name.trim()) return t("hint_name");
    if (!emailOk(shop.email)) return t("hint_email");
    return "";
  }
  function orderMessage() {
    var out = [t("sh_subject") + " — " + TEXT.en.brand, ""];
    cartLines().forEach(function (l) {
      var en = prodName(l.p, "en"), nm = prodName(l.p);
      out.push(nm + (nm !== en ? " (" + en + ")" : "") + " × " + l.q + " — " + money(l.sum));
    });
    out.push(t("bk_total") + ": " + money(cartTotal()) + (D.shopIsSample ? " (" + t("sample") + ")" : ""));
    out.push("", t("m_name") + ": " + shop.name.trim(), t("bk_email") + ": " + shop.email.trim());
    return out.join("\n");
  }
  function cartStep(p) {
    var q = shop.cart[p.id] || 0;
    return '<div class="step"><button type="button" data-cart="' + esc(p.id) + '" data-d="-1" aria-label="−">−</button><output>' + q +
      '</output><button type="button" data-cart="' + esc(p.id) + '" data-d="1" aria-label="+"' + (q >= 20 ? " disabled" : "") + ">+</button></div>";
  }
  function renderShop() {
    var box = $("#prods"), bs = $("#basket-box");
    if (!box || !bs) return;
    var tag = D.shopIsSample ? " " + sampleTag("sample") : "";
    box.innerHTML = (D.products || []).map(function (p) {
      var out = p.inStock === false, q = shop.cart[p.id] || 0;
      var pic = p.photo ? '<img loading="lazy" src="' + esc(p.photo) + '" alt="">' : '<div class="ptile"><i></i></div>';
      return '<article class="prod' + (out ? " out" : "") + '"><figure>' + pic + "</figure><h3>" + esc(prodName(p)) + '</h3><p class="cost">' + money(p.price) + tag + "</p>" +
        (out ? '<button type="button" class="btn" disabled>' + t("sh_out") + "</button>"
          : q ? cartStep(p) : '<button type="button" class="btn gold" data-cart="' + esc(p.id) + '" data-d="1">' + t("sh_add") + "</button>") + "</article>";
    }).join("");
    var ls = cartLines(), n = ls.reduce(function (a, l) { return a + l.q; }, 0);
    $$("[data-cartcount]").forEach(function (el) { el.textContent = t("sh_view") + (n ? " (" + n + ")" : ""); });
    if (!ls.length) { shop.done = false; bs.innerHTML = '<p class="bempty">' + t("sh_empty") + "</p>"; return; }
    if (shop.done) {
      var msg = orderMessage();
      var mail = "mailto:" + D.contact.email + "?subject=" + encodeURIComponent(t("sh_subject") + " — " + shop.name.trim()) + "&body=" + encodeURIComponent(msg);
      var lineBtn = D.contact.line ? '<a class="btn line" target="_blank" rel="noopener" href="https://line.me/R/oaMessage/' + encodeURIComponent(D.contact.line) + "/?" + encodeURIComponent(msg) + '">' + t("bk_line") + "</a>" : "";
      bs.innerHTML = '<div class="bk-done shop-done"><h3>' + t("sh_done_h") + "</h3><p>" + t("sh_done_p") + "</p><pre>" + esc(msg) + '</pre><a class="btn gold" href="' + mail + '">' + t("sh_by_email") + "</a>" + lineBtn +
        '<button type="button" class="btn line" data-ordercopy>' + t("bk_copy") + '</button><button type="button" class="btn line" data-orderedit>' + t("sh_back") + "</button>" +
        '<p class="bk-note" style="margin-top:16px">' + t("sh_note") + "</p></div>";
      return;
    }
    var h = shopHint();
    bs.innerHTML = '<div class="basket"><ul class="blines">' + ls.map(function (l) {
      return '<li><span>' + esc(prodName(l.p)) + "<small>" + money(l.p.price) + "</small></span>" + cartStep(l.p) + "<b>" + money(l.sum) + "</b></li>";
    }).join("") + '</ul><div class="total"><span>' + t("bk_total") + tag + "</span><b>" + money(cartTotal()) + "</b></div>" +
      '<div class="two"><label><span>' + t("bk_name") + '</span><input type="text" id="shname" autocomplete="name" value="' + esc(shop.name) + '"></label>' +
      '<label><span>' + t("bk_email") + '</span><input type="email" id="shemail" autocomplete="email" inputmode="email" placeholder="name@example.com" value="' + esc(shop.email) + '"></label></div>' +
      '<button type="button" class="btn gold' + (h ? " wait" : "") + '" data-ordersend>' + t("sh_send") + '</button><p class="bk-hint">' + h + '</p><p class="bk-note">' + t("sh_note") + "</p></div>";
  }
  function wireShop() {
    if (!$("#prods")) return;
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-cart],[data-ordersend],[data-orderedit],[data-ordercopy]");
      if (!el) return;
      if (el.hasAttribute("data-cart")) {
        var id = el.dataset.cart, q = Math.max(0, Math.min(20, (shop.cart[id] || 0) + (+el.dataset.d)));
        if (q) shop.cart[id] = q; else delete shop.cart[id];
        saveShop(); renderShop(); return;
      }
      if (el.hasAttribute("data-ordersend")) {
        if (!shopHint()) { shop.done = true; saveShop(); renderShop(); return; }
        var miss = !shop.name.trim() ? $("#shname") : $("#shemail");
        if (miss) { miss.classList.remove("need"); void miss.offsetWidth; miss.classList.add("need"); miss.focus(); }
        var hp = $("#basket-box .bk-hint"); if (hp) hp.classList.add("warn");
        return;
      }
      if (el.hasAttribute("data-orderedit")) { shop.done = false; saveShop(); renderShop(); return; }
      if (el.hasAttribute("data-ordercopy") && navigator.clipboard) {
        navigator.clipboard.writeText(orderMessage()).then(function () { el.textContent = t("bk_copied"); }, function () {});
      }
    });
    document.addEventListener("input", function (e) {
      var el = e.target;
      if (el.id !== "shname" && el.id !== "shemail") return;
      if (el.id === "shname") shop.name = el.value; else shop.email = el.value;
      saveShop();
      var h = shopHint(), b = $("[data-ordersend]"), hp = $("#basket-box .bk-hint");
      if (b) b.classList.toggle("wait", !!h);
      if (hp) hp.textContent = h;
    });
  }

  /* ---------------- pop-up poster ---------------- */
  function renderPoster(force) {
    var p = D.poster, d = today(), old = $("#pop");
    if (old) old.remove();
    if (!force) {
      if (document.body.getAttribute("data-page") !== "home" || !p.enabled) return;
      if (d < p.from || d > p.to || (p.oncePerDay && store.get("pfm_poster") === d)) return;
    }
    var el = document.createElement("div");
    el.className = "pop"; el.id = "pop"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    var own = p.title || p.text;   // the market's own words from the dashboard; empty = the standard words
    var art = p.image
      ? '<img src="' + p.image + '" alt="' + t("po_small") + '">'
      : '<div class="poster' + (p.photo ? ' has-photo" style="background-image:linear-gradient(rgba(0,0,0,0) 35%,rgba(0,0,0,.85)),url(' + p.photo + ')' : "") + '"><small>' + t("po_small") + "</small><h2>" + (own ? esc(p.title || "") : t("po_h")) + "</h2><p>" + (own ? esc(p.text || "") : t("po_p")) + "</p></div>";
    el.innerHTML = '<div class="pop-card"><button type="button" class="pop-x" data-popclose aria-label="' + t("close") + '">×</button>' + art +
      '<div class="pop-foot">' + (p.isSample ? sampleTag("sample") : "<span></span>") + '<a class="btn dark" href="' + p.link + '">' + t("po_btn") + "</a></div></div>";
    document.body.appendChild(el);
  }
  function closePoster() { var el = $("#pop"); if (el) { el.remove(); store.set("pfm_poster", today()); } }

  /* ---------------- render everything ---------------- */
  function renderAll() {
    applyText(); renderInfo(); renderSchedule(); renderTickets(); renderActivities(); renderShop(); renderBook();
    if ($("#pop")) renderPoster(true);
  }

  /* ---------------- events ---------------- */
  function wire() {
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-book],[data-close],[data-lang],[data-step],[data-send],[data-edit],[data-again],[data-copy],[data-popclose],#langbtn,#burger,.nav a,.pop");
      var menu = $("#langmenu");
      if (!el || el.id !== "langbtn") { menu.hidden = true; $("#langbtn").setAttribute("aria-expanded", "false"); }
      if (!el) return;
      if (el.id === "langbtn") { menu.hidden = !menu.hidden; el.setAttribute("aria-expanded", String(!menu.hidden)); return; }
      if (el.id === "burger") { var on = document.body.classList.toggle("menu-open"); el.setAttribute("aria-expanded", String(on)); return; }
      if (el.matches(".nav a")) { document.body.classList.remove("menu-open"); return; }
      if (el.hasAttribute("data-lang")) { setLang(el.dataset.lang); return; }
      if (el.hasAttribute("data-book")) { e.preventDefault(); openBook(); return; }
      if (el.hasAttribute("data-close")) { closeBook(); return; }
      if (el.hasAttribute("data-popclose") || (el.classList.contains("pop") && e.target === el)) { closePoster(); return; }
      if (el.hasAttribute("data-step")) {
        var k = el.dataset.step; bk[k] = Math.max(0, Math.min(30, bk[k] + (+el.dataset.d))); saveBk(); renderBook(); return;
      }
      if (el.hasAttribute("data-send")) {
        if (!hint()) { bk.done = true; saveBk(); renderBook(); return; }
        /* something is missing: take the visitor to it and light it up */
        var miss = !bk.date ? $("#bkdate") : bk.adult < 1 ? $("#bk .step") : (!bk.name.trim() ? $("#bkname") : !bk.country ? $("#bkcountry") : $("#bkemail"));
        if (miss) {
          miss.scrollIntoView({ behavior: "smooth", block: "center" });
          miss.classList.remove("need"); void miss.offsetWidth; miss.classList.add("need");
          if (miss.focus) miss.focus({ preventScroll: true });
        }
        var hp = $("#bk .bk-hint"); if (hp) hp.classList.add("warn");
        return;
      }
      if (el.hasAttribute("data-again")) { bk.sent = ""; bk.done = false; saveBk(); renderBook(); return; }
      if (el.hasAttribute("data-edit")) { bk.done = false; saveBk(); renderBook(); return; }
      if (el.hasAttribute("data-copy")) {
        var done = function () { el.textContent = t("bk_copied"); };
        if (navigator.clipboard) navigator.clipboard.writeText(message()).then(done, function () {}); return;
      }
    });
    document.addEventListener("change", function (e) {
      if (e.target.id === "bkcountry") { bk.country = e.target.value; saveBk(); refreshFoot(); return; }
      var el = e.target;
      if (el.id === "bkdate") { bk.date = el.value; saveBk(); renderBook(); }
      if (el.hasAttribute && el.hasAttribute("data-addon")) { bk.addons[el.dataset.addon] = el.checked; saveBk(); renderBook(); }
    });
    document.addEventListener("submit", function (e) {       // remember who we emailed, for the thank-you card
      if (e.target.hasAttribute && e.target.hasAttribute("data-autoform")) {
        bk.pending = bk.email.trim(); saveBk();
        /* The email service can take 20 seconds or more to answer. Show that we are sending,
           and after 15 seconds point to the manual buttons so nobody is left staring at a dead page. */
        var f = e.target, b = $("button", f), n = $(".bk-note", f);
        if (b) { b.textContent = t("bk_sending"); b.classList.add("wait"); b.setAttribute("aria-busy", "true"); }
        if (n) n.textContent = t("bk_sending_note");
        f.classList.add("busy");
        setTimeout(function () { if (n && document.body.contains(n)) { n.textContent = t("bk_slow"); n.classList.add("slow"); } }, 15000);
      }
    });
    document.addEventListener("input", function (e) {
      var el = e.target;
      if (el.id === "bkname") { bk.name = el.value; saveBk(); refreshFoot(); }
      if (el.id === "bkemail") { bk.email = el.value; saveBk(); refreshFoot(); }
      if (el.id === "bkphone") { bk.phone = el.value; saveBk(); refreshFoot(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if ($("#pop")) closePoster(); else closeBook();
      document.body.classList.remove("menu-open");
    });

    var top = $("#top");
    var onScroll = function () { top.classList.toggle("small", window.scrollY > 120); };   // header slides up 50px, like the reference
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // section bar: highlight the section in view
    var subs = $$(".subnav a");
    if (subs.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) subs.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      subs.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) io.observe(s); });
    }

    // slideshows: the hero and gallery fade between their photos
    $$("[data-slides]").forEach(function (box) {
      var i = 0, c = $(".count", box), ms = +box.getAttribute("data-slides") || 5000;
      var imgs = function () { return $$("img", box); };
      var show = function () { var a = imgs(); if (c && a.length > 1) c.textContent = (i + 1) + " / " + a.length; };
      show();
      setInterval(function () {
        var a = imgs(); if (a.length < 2) return;
        i = (i + 1) % a.length; var n = a[i]; n.loading = "eager";
        var go = function () { a.forEach(function (x) { x.classList.toggle("on", x === n); }); show(); };
        if (n.complete && n.naturalWidth) go(); else n.addEventListener("load", go, { once: true });
      }, ms);
    });

    setInterval(renderSchedule, 60000);   // keeps "next round" current while the page is open
  }

  buildChrome();
  renderAll();
  wire();
  wireShop();
  renderPoster(false);
  if (ON_BOOK_PAGE || new URLSearchParams(location.search).has("book")) openBook();
})();
