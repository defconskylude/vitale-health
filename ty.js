/*!
 * Vitalé Health Clinic (Rockwall, TX) thank-you page, loaded by one line in GHL:
 *   <div id="vitale-health-ty"></div><script src="https://defconskylude.github.io/vitale-health/ty.js"></script>
 *
 * Edit CONFIG, commit and push. GitHub Pages serves the new version within about 10 minutes.
 */
(function () {
  var CONFIG = {
    logoUrl: "img/logo-gold.png",
    headline: ["Thank you.", "One step left."],
    sub: "Your next step is to pick a time on the calendar below for your free consultation at our Rockwall location.",
    calendarUrl: "https://api.genexascaling.com/widget/booking/xggav80pPkOHcx3acTcE",
    calendarTitle: "Book Your Free Consultation",
    calendarSub: "Choose the day and time that works for you. We'll send your reminders by email and text.",
    calendarHelp: "Can't find a time that works? Call",
    phone: "(214) 423-2323",
    stepsTitle: "What to Expect",
    steps: [
      ["Pick Your Time", "Choose a day and time on the calendar above for your free consultation."],
      ["Watch for Reminders", "You'll get email and text reminders before your visit."],
      ["Come See Us in Rockwall", "We'll go over your health history and talk about your goals."],
      ["Go Over Your Options", "Find out if regenerative therapy is right for you, and ask about monthly payments."]
    ],
    reviewsTitle: "What Patients Say",
    reviews: [
      ["Joseph Perigo", "Went to this place the day before Thanksgiving. It’s been exactly one week and my elbow feels amazing. I can’t recommend this place enough. I was on the verge of having surgery to repair my elbow and it already feels 95% better. Only a very small pain if I really squeeze my lower arm into my bicep. Can’t thank these wonderful people enough!"],
      ["Michael Ross", "The new facility down by the harbor is great with lots of new technology and the staff is friendly and knowledgeable the answer all of your questions. I highly recommend talking to them about you can help improve your long-term health."]
    ],
    reviewsNote: "Reviews reflect individual experiences. Individual results may vary.",
    visitTitle: "Visit Us in Rockwall",
    address: ["2701 Sunset Ridge Dr", "Suite 409", "Rockwall, TX 75032"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=2701+Sunset+Ridge+Dr,+Rockwall,+TX+75032&query_place_id=ChIJl6lxERSqToYRXbEQNPu2E7A",
    hours: [["Monday - Friday", "10:00 AM - 6:00 PM"], ["Saturday", "Closed"], ["Sunday", "Closed"]],
    disclaimer: "The regenerative therapies offered at this clinic are not approved by the FDA to treat, cure, or prevent any disease or medical condition. Individual results may vary. All therapies require medical eligibility and clinician oversight.",
    links: [
      ["Privacy Policy", "https://www.vitalehealthclinic.com/privacy-policy"],
      ["Terms of Service", "https://www.vitalehealthclinic.com/terms-of-service"]
    ]
  };

  var BASE = "https://defconskylude.github.io/vitale-health/";
  var me = document.currentScript;
  if (me && /ty\.js/.test(me.src)) BASE = me.src.replace(/ty\.js.*$/, "");

  var CSS = [
    "#vh-ty,#vh-ty *{box-sizing:border-box}",
    "#vh-ty{font-family:Montserrat,-apple-system,\"Segoe UI\",sans-serif;color:#111111;line-height:1.6;background:#ffffff}",
    "#vh-ty h1,#vh-ty h2,#vh-ty h3,#vh-ty p,#vh-ty ol,#vh-ty li,#vh-ty figure,#vh-ty blockquote,#vh-ty dl,#vh-ty dd{margin:0;padding:0;border:0;text-transform:none}",
    "#vh-ty h1,#vh-ty h2{font-family:\"Cormorant Garamond\",Georgia,serif}",
    "#vh-ty h3,#vh-ty p,#vh-ty li,#vh-ty a,#vh-ty blockquote,#vh-ty figcaption,#vh-ty dt,#vh-ty dd{font-family:inherit}",
    "#vh-ty .in{width:100%;max-width:1080px;margin:0 auto;padding:64px 24px}",
    "#vh-ty h2{font-size:clamp(34px,4vw,46px);font-weight:600;line-height:1.1;text-align:center;color:#111111;margin-bottom:36px}",
    "#vh-ty a:focus-visible{outline:3px solid #C9A24A;outline-offset:3px}",
    "#vh-ty .hero{background:radial-gradient(800px 460px at 50% 110%,rgba(201,162,74,.28),transparent 70%),#111111;text-align:center}",
    "#vh-ty .hero .in{padding-top:44px}",
    "#vh-ty .logo{display:block;width:270px;max-width:72%;height:auto;margin:0 auto 40px}",
    "#vh-ty h1{font-size:clamp(42px,6.4vw,76px);font-weight:600;line-height:1.02;color:#ffffff;text-align:center}",
    "#vh-ty h1 span{display:block;color:#C9A24A}",
    "#vh-ty .hero p{font-size:19px;color:rgba(255,255,255,.92);max-width:30em;margin:20px auto 0;text-align:center}",
    "#vh-ty .btn{display:inline-block;margin-top:28px;padding:16px 30px;border-radius:12px;background:#C9A24A;color:#111111;font-weight:700;font-size:17px;text-decoration:none}",
    "#vh-ty .beige{background:#F5F2EC}",
    "#vh-ty .book .in{padding-bottom:48px}",
    "#vh-ty .book h2{margin-bottom:12px}",
    "#vh-ty .book p{font-size:18px;color:#4a4a4a;text-align:center;max-width:34em;margin:0 auto}",
    "#vh-ty .cal{margin:20px 0}",
    "#vh-ty .cal iframe{display:block;width:100%;min-height:600px;border:0}",
    "#vh-ty .book .help{font-size:16px;color:#111111}",
    "#vh-ty .help a{color:#111111;font-weight:700;white-space:nowrap;text-decoration:underline;text-decoration-color:#C9A24A;text-decoration-thickness:2px;text-underline-offset:4px}",
    "#vh-ty ol{list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}",
    "#vh-ty ol li{color:#111111;list-style:none}",
    "#vh-ty .num{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#C9A24A;color:#111111;font-weight:700;font-size:18px;margin-bottom:16px}",
    "#vh-ty h3{font-size:18px;font-weight:700;line-height:1.3;color:#111111;text-align:left;margin-bottom:8px}",
    "#vh-ty li p{font-size:16px;color:#4a4a4a;text-align:left}",
    "#vh-ty .revs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;align-items:start}",
    "#vh-ty figure{border:1px solid #e4ddcf;border-radius:16px;padding:28px;background:#ffffff}",
    "#vh-ty blockquote{font-size:17px;color:#111111;font-style:normal;background:none}",
    "#vh-ty figcaption{margin-top:16px;font-weight:700;font-size:16px;color:#111111}",
    "#vh-ty .note{margin-top:20px;font-size:14px;color:#5f5f5f;text-align:center}",
    "#vh-ty .visit{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;max-width:820px;margin:0 auto}",
    "#vh-ty .box{background:#ffffff;border-radius:16px;padding:28px}",
    "#vh-ty .box p{font-size:17px;color:#111111;text-align:left}",
    "#vh-ty .dir{display:inline-block;margin-top:14px;font-weight:700;color:#111111;text-decoration:underline;text-decoration-color:#C9A24A;text-decoration-thickness:2px;text-underline-offset:4px}",
    "#vh-ty .hr{display:flex;justify-content:space-between;gap:16px;font-size:16px;padding:6px 0}",
    "#vh-ty .hr dt{font-weight:600}",
    "#vh-ty .hr dd{text-align:right}",
    "#vh-ty .foot{background:#111111}",
    "#vh-ty .foot .in{padding-top:26px;padding-bottom:30px}",
    "#vh-ty .foot p{font-size:13px;line-height:1.5;color:rgba(255,255,255,.75);text-align:left}",
    "#vh-ty .foot p+p{margin-top:8px}",
    "#vh-ty .foot a{color:inherit}",
    "@media(max-width:860px){",
    "#vh-ty .in{padding:48px 20px}#vh-ty .hero .in{padding-top:28px}",
    "#vh-ty .logo{margin-bottom:28px}",
    "#vh-ty h2{margin-bottom:26px}",
    "#vh-ty .book .in{padding-left:8px;padding-right:8px}#vh-ty .book h2,#vh-ty .book p{padding-left:12px;padding-right:12px}",
    "#vh-ty ol,#vh-ty .revs,#vh-ty .visit{grid-template-columns:minmax(0,1fr)}",
    "#vh-ty ol li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:16px}",
    "#vh-ty .num{margin:0}",
    "#vh-ty figure,#vh-ty .box{padding:22px}#vh-ty .hr{font-size:14px;gap:8px;white-space:nowrap}",
    "}"
  ].join("\n");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // GHL wraps custom code in padded, max-width boxes. Clear them so the page runs edge to edge.
  function fullBleed(host) {
    var full = {
      "padding": "0", "margin": "0", "border": "0", "border-radius": "0", "box-shadow": "none",
      "width": "100%", "max-width": "none", "min-width": "0", "background": "#111111"
    };
    for (var el = host; el && el !== document.documentElement; el = el.parentElement) {
      for (var k in full) el.style.setProperty(k, full[k], "important");
      if (el !== document.body && el.parentElement && /flex/.test(getComputedStyle(el.parentElement).display)) {
        el.style.setProperty("flex", "1 1 100%", "important");
      }
    }
    document.documentElement.style.setProperty("background", "#111111", "important");
  }

  // GHL calendar. Passes ad tracking through; form_embed.js sets the height.
  function loadCalendar(box) {
    var pass = new URLSearchParams();
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^(utm_[a-z_]+|fbclid|gclid|ttclid)$/.test(k)) pass.set(k, v);
    });
    var q = pass.toString();
    var f = document.createElement("iframe");
    f.id = CONFIG.calendarUrl.split("/").pop() + "_1798135394534";
    f.title = "Book your free consultation";
    f.setAttribute("allow", "payment");
    f.setAttribute("scrolling", "no");
    f.src = CONFIG.calendarUrl + (q ? "?" + q : "");
    box.appendChild(f);
    var s = document.createElement("script");
    s.src = CONFIG.calendarUrl.split("/widget/")[0] + "/js/form_embed.js";
    document.body.appendChild(s);
  }

  function mount() {
    var host = document.getElementById("vitale-health-ty");
    if (!host || host.querySelector("#vh-ty")) return;

    var html =
      '<header class="hero"><div class="in"><img class="logo" src="' + BASE + esc(CONFIG.logoUrl) + '" alt="Vitalé Health Clinic">' +
      "<h1>" + esc(CONFIG.headline[0]) + " <span>" + esc(CONFIG.headline[1]) + "</span></h1><p>" + esc(CONFIG.sub) + "</p>" +
      '<a class="btn" href="#vh-book">Pick My Time</a></div></header>' +
      '<section class="book" id="vh-book"><div class="in"><h2>' + esc(CONFIG.calendarTitle) + "</h2><p>" + esc(CONFIG.calendarSub) + '</p><div class="cal"></div>' +
      '<p class="help">' + esc(CONFIG.calendarHelp) + ' <a href="tel:+1' + CONFIG.phone.replace(/\D/g, "") + '">' + esc(CONFIG.phone) + "</a>.</p></div></section>" +
      '<section class="beige"><div class="in"><h2>' + esc(CONFIG.stepsTitle) + "</h2><ol>" +
      CONFIG.steps.map(function (s, i) {
        return '<li><div class="num" aria-hidden="true">' + (i + 1) + "</div><div><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div></li>";
      }).join("") + "</ol></div></section>" +
      '<section><div class="in"><h2>' + esc(CONFIG.reviewsTitle) + '</h2><div class="revs">' +
      CONFIG.reviews.map(function (r) {
        return "<figure><blockquote>“" + esc(r[1]) + "”</blockquote><figcaption>" + esc(r[0]) + "</figcaption></figure>";
      }).join("") + '</div><p class="note">' + esc(CONFIG.reviewsNote) + "</p></div></section>" +
      '<section class="beige"><div class="in"><h2>' + esc(CONFIG.visitTitle) + '</h2><div class="visit"><div class="box"><h3>Address</h3><p>' +
      CONFIG.address.map(esc).join("<br>") + '</p><a class="dir" href="' + esc(CONFIG.mapUrl) + '" target="_blank" rel="noopener">Get directions</a></div>' +
      '<div class="box"><h3>Hours</h3><dl>' +
      CONFIG.hours.map(function (h) { return '<div class="hr"><dt>' + esc(h[0]) + "</dt><dd>" + esc(h[1]) + "</dd></div>"; }).join("") +
      "</dl></div></div></div></section>" +
      '<footer class="foot"><div class="in"><p>' + esc(CONFIG.disclaimer) + "</p><p>" +
      CONFIG.links.map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>"; }).join(" &nbsp;|&nbsp; ") +
      "</p></div></footer>";

    if (!document.getElementById("vh-ty-css")) {
      var font = document.createElement("link");
      font.rel = "stylesheet";
      font.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap";
      document.head.appendChild(font);
      var style = document.createElement("style");
      style.id = "vh-ty-css";
      style.textContent = CSS;
      document.head.appendChild(style);
    }

    var root = document.createElement("div");
    root.id = "vh-ty";
    root.innerHTML = html;
    host.innerHTML = "";
    host.appendChild(root);
    fullBleed(host);
    loadCalendar(root.querySelector(".cal"));
    root.querySelector(".btn").addEventListener("click", function (e) {
      e.preventDefault();
      root.querySelector("#vh-book").scrollIntoView({ behavior: "smooth" });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  window.addEventListener("load", function () { mount(); setTimeout(mount, 1500); });
})();
