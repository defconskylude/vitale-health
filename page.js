/*!
 * Vitalé Health Clinic (Rockwall, TX) landing page, loaded by one line in GHL:
 *   <div id="vitale-health-lp"></div><script src="https://defconskylude.github.io/vitale-health/page.js"></script>
 *
 * Edit CONFIG, commit and push. GitHub Pages serves the new version within about 10 minutes.
 * Pick a version per ad with ?v=hs, h, s or golf (no v = the general version). Set the headline with ?headline=Your+headline
 * Set the small line above the headline with ?top=Your+line
 */
(function () {
  var CONFIG = {
    logoUrl: "img/logo-gold.png",
    surveyUrl: "https://api.genexascaling.com/widget/survey/VgtVksGLW3ZLLC1RaCNh",
    photoUrl: "img/dr-craig.jpg",
    provider: "Dr. Micah Craig",
    providerLine: "Physician trained in regenerative medicine",
    phone: "(214) 423-2323",
    cta: "Book Your Free Consultation",
    plan: "Monthly payment plans available.",
    bullets: [
      "Free consultation, no obligation",
      "A custom plan built around your goals",
      "Physician-led care in Rockwall & Highland Park, TX",
      "Regular check-ins along the way"
    ],
    review: {
      name: "Michael Ross",
      text: "The new facility down by the harbor is great with lots of new technology and the staff is friendly and knowledgeable the answer all of your questions. I highly recommend talking to them about you can help improve your long-term health."
    },
    defaultVersion: "all",
    versions: {
      "all": {
        headline: "Is regenerative|therapy for you?",
        kicker: "Explore Regenerative Therapy With Us",
        sub: "Whether it's for you or someone you love, get your questions answered and explore your options with a personal regenerative therapy plan.",
        card: "Find out if regenerative therapy may be a fit."
      },
      "hs": {
        headline: "Is regenerative|therapy for you?",
        kicker: "Regenerative Therapy for Hip & Shoulder Pain",
        sub: "Hip, shoulder, or knee, joint pain has a way of running the day. Explore your options with a personal regenerative therapy plan.",
        card: "Find out if regenerative therapy is right for your hip or shoulder."
      },
      "h": {
        headline: "Is regenerative|therapy for you?",
        kicker: "Regenerative Therapy for Hip Pain",
        sub: "When hip pain picks the side, nobody sleeps well. Explore your options with a personal regenerative therapy plan.",
        card: "Find out if regenerative therapy is right for your hip."
      },
      "s": {
        headline: "Is regenerative|therapy for you?",
        kicker: "Regenerative Therapy for Shoulder Pain",
        sub: "When shoulder pain picks the side, nobody sleeps well. Explore your options with a personal regenerative therapy plan.",
        card: "Find out if regenerative therapy is right for your shoulder."
      },
      "golf": {
        headline: "The clubs are|still waiting.",
        kicker: "Regenerative Therapy for Lifelong Golfers",
        sub: "It was never just golf. If hip or shoulder pain changed your Saturdays, explore your options with a personal regenerative therapy plan.",
        card: "Find out if regenerative therapy is right for your hip or shoulder."
      }
    },
    footer: [
      "Vitalé Health Clinic, 2701 Sunset Ridge Dr, Suite 409, Rockwall, TX 75032. (214) 423-2323. Monday to Friday, 10 AM to 6 PM.",
      "The regenerative therapies discussed on this page are not approved by the FDA to treat, cure, or prevent any disease or medical condition. Individual results may vary. All therapies require medical eligibility and clinician oversight. A consultation is needed to determine if regenerative therapy is appropriate for you."
    ],
    links: [
      ["Privacy Policy", "https://www.vitalehealthclinic.com/privacy-policy"],
      ["Terms of Service", "https://www.vitalehealthclinic.com/terms-of-service"]
    ]
  };

  var BASE = "https://defconskylude.github.io/vitale-health/";
  var me = document.currentScript;
  if (me && /page\.js/.test(me.src)) BASE = me.src.replace(/page\.js.*$/, "");
  function asset(u) { return /^(https?:)?\/\//.test(u) ? u : BASE + u; }

  var CHECK = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#C9A24A\"/><path d=\"M6.8 12.4l3.5 3.5 7-7.4\" fill=\"none\" stroke=\"#111111\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
  var CSS = [
    "#vh-lp,#vh-lp *{box-sizing:border-box}",
    "#vh-lp{font-family:Montserrat,-apple-system,\"Segoe UI\",sans-serif;color:#fff;line-height:1.5;min-height:100vh;display:flex;flex-direction:column;background:radial-gradient(900px 620px at 88% 45%,rgba(201,162,74,.26),transparent 70%),#111111}",
    "#vh-lp a{color:inherit}",
    "#vh-lp h1,#vh-lp h2,#vh-lp p,#vh-lp ul{margin:0;padding:0}",
    "#vh-lp .vh-in{width:100%;max-width:1200px;margin:0 auto;padding-left:24px;padding-right:24px}",
    "#vh-lp .vh-main{flex:1;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:start;padding-top:40px;padding-bottom:36px}",
    "#vh-lp .vh-logo{display:block;width:auto;height:auto;max-width:270px;max-height:84px;margin:0 0 22px}",
    "#vh-lp .vh-call{display:block;margin:22px 0 6px;padding:16px;border-radius:12px;background:#C9A24A;color:#111111;font-weight:700;font-size:18px;text-align:center;text-decoration:none}",
    "#vh-lp .vh-kick{font-weight:700;font-size:17px;color:#fff}",
    "#vh-lp h1{font-weight:600;font-size:clamp(48px,6vw,80px);line-height:1;letter-spacing:-.01em;margin:10px 0 16px;text-wrap:balance}",
    "#vh-lp h1 span{color:#C9A24A;display:block}",
    "#vh-lp .vh-sub{font-size:19px;color:rgba(255,255,255,.92);max-width:34em}",
    "#vh-lp ul{list-style:none;margin:22px 0;display:grid;gap:12px}",
    "#vh-lp li{display:flex;gap:12px;font-size:18px;font-weight:600;line-height:1.4}",
    "#vh-lp li svg{flex:none;width:24px;height:24px;margin-top:1px}",
    "#vh-lp .vh-doc{display:flex;align-items:center;gap:14px;font-size:15px}",
    "#vh-lp .vh-doc img{width:64px;height:64px;object-fit:cover;border-radius:50%;flex:none}",
    "#vh-lp .vh-doc b{display:block;font-size:16px}",
    "#vh-lp .vh-rev{margin:24px 0 0;padding:0 0 0 18px;border:0;border-left:3px solid #C9A24A;max-width:34em}",
    "#vh-lp .vh-rev blockquote{margin:0;padding:0;border:0;background:none;font-family:inherit;font-size:16px;font-style:normal;line-height:1.55;color:rgba(255,255,255,.92);text-align:left}",
    "#vh-lp .vh-rev figcaption{margin-top:8px;font-family:inherit;font-size:15px;font-weight:700;color:#fff;text-align:left}",
    "#vh-lp a:focus-visible{outline:3px solid #C9A24A;outline-offset:3px}",
    "#vh-lp .vh-card{background:#fff;color:#111;border-radius:20px;padding:30px;box-shadow:0 24px 60px rgba(0,0,0,.4);scroll-margin-top:16px}",
    "#vh-lp .vh-card h2{font-size:32px;font-weight:700;letter-spacing:0;line-height:1.15;color:#111111}",
    "#vh-lp .vh-card>p{margin-top:8px;color:#4a4a4a;font-size:16px}",
    "#vh-lp .vh-plan{margin-top:16px!important;padding-top:14px!important;border-top:1px solid #F5F2EC;font-weight:600;color:#111111!important}",
    "#vh-lp .vh-survey{margin:16px -26px -26px;min-height:405px}",
    "#vh-lp .vh-card h2,#vh-lp .vh-card>p{position:relative;z-index:1}",
    "#vh-lp .vh-survey iframe{width:100%;border:0;display:block}",
    "#vh-lp .vh-foot{background:rgba(0,0,0,.28);font-size:13px;color:rgba(255,255,255,.75)}",
    "#vh-lp .vh-foot .vh-in{padding-top:22px;padding-bottom:26px}",
    "#vh-lp .vh-foot p+p{margin-top:8px}",
    "@media(max-width:860px){",
    "#vh-lp .vh-in{padding-left:20px;padding-right:20px}",
    "#vh-lp .vh-main{display:flex;flex-direction:column;align-items:stretch;gap:0;padding-top:24px}",
    "#vh-lp .vh-copy{display:contents}",
    "#vh-lp .vh-logo{margin:0 auto 18px;max-width:230px}",
    "#vh-lp .vh-card{order:1;margin-top:24px}#vh-lp ul{order:2;margin:28px 0 24px}#vh-lp .vh-doc{order:3}#vh-lp .vh-rev{order:4}",
    "#vh-lp h1{font-size:clamp(40px,12.4vw,64px)}",
    "#vh-lp .vh-kick{font-size:15px;text-align:center}#vh-lp .vh-sub{font-size:18px}#vh-lp li{font-size:17px}",
    "#vh-lp .vh-card{padding:24px 20px}",
    "#vh-lp .vh-survey{margin-left:-20px;margin-right:-20px}",
    "}",
    "#vh-lp p,#vh-lp li,#vh-lp a,#vh-lp b{font-family:inherit;text-transform:none}",
    "#vh-lp h1,#vh-lp h2{font-family:\"Cormorant Garamond\",Georgia,serif;text-transform:none}",
    "#vh-lp h1{color:#fff;text-align:left}",
    "#vh-lp h2{text-align:left}",
    "#vh-lp h1.vh-long{font-size:clamp(34px,calc(2.2vw + 22px),54px);line-height:1.08}",
    "#vh-lp p{text-align:left}",
    "#vh-lp .vh-card h2,#vh-lp .vh-card>p{text-align:center}",
    "#vh-lp li{color:#fff}",
    "#vh-lp .vh-foot p{color:rgba(255,255,255,.75);font-size:13px;line-height:1.5}"
  ].join("\n");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Decodes %3F, %26 and so on. A stray % (like "100% real") is left alone.
  function decode(s) {
    return s.replace(/(%[0-9a-f]{2})+/gi, function (m) {
      try { return decodeURIComponent(m); } catch (e) { return m; }
    });
  }

  // Reads the URL so a plain & or ? inside a value is kept. A new value only starts at & or ? followed by "name=".
  function readParams() {
    var url = location.href, out = new URLSearchParams();
    try {
      var first = performance.getEntriesByType("navigation")[0].name; // The URL as clicked, before other scripts change it.
      if (first.split(/[?#]/)[0] === url.split(/[?#]/)[0] && first.indexOf("?") > -1) url = first;
    } catch (e) {}
    url = url.split("#")[0];
    if (url.indexOf("?") < 0) return out;
    url.slice(url.indexOf("?") + 1).replace(/&amp;/gi, "&").split(/[&?](?=[a-z_][\w.-]*=)/i).forEach(function (part) {
      var i = part.indexOf("=");
      if (i > 0) out.append(part.slice(0, i), decode(part.slice(i + 1).replace(/\+/g, " ")).replace(/&+$/, ""));
    });
    return out;
  }

  // Turns the URL value into plain text: + and %20 become spaces, even if the ad platform encoded it twice.
  function readHeadline(raw, fallback) {
    var s = String(raw || "");
    for (var i = 0; i < 2; i++) s = decode(s);
    s = s.replace(/&amp;/gi, "&").replace(/&quot;/gi, '"').replace(/&#0*39;|&#x0*27;/gi, "'");
    s = s.replace(/\+/g, " ").replace(/[^\S\n]+/g, " ").replace(/ ?\n+ ?/g, "\n").trim();
    if (!/[^\s|.,!?-]/.test(s) || /[{}]/.test(s)) return fallback;
    if (s.length > 110) s = s.slice(0, 110).replace(/\s+\S*$/, "");
    return s;
  }

  // First part is white, second part is gold. A | or line break picks the split; otherwise it's at the first punctuation mark, or near the middle.
  function splitHeadline(s) {
    var m = s.match(/^([^|\n]+)[|\n]([\s\S]+)$/);
    if (m) return [m[1].trim(), m[2].replace(/[|\n]+/g, " ").trim()];
    m = s.match(/^([^,.;:?!]{8,}[,.;:?!]) (.{4,})$/);
    if (m) return [m[1], m[2]];
    var w = s.replace(/[|\n]+/g, " ").trim().split(" "), cut = 1;
    for (var i = 1; i < w.length; i++) {
      if (w.slice(0, i).join(" ").length <= w.slice(i).join(" ").length) cut = i;
    }
    return [w.slice(0, cut).join(" "), w.slice(cut).join(" ")];
  }

  // Reads the domain and survey ID from the survey link.
  function readSurvey(v) {
    var m = String(v || "").match(/(https:\/\/[a-z0-9.-]+)\/widget\/survey\/([A-Za-z0-9]+)/i);
    return m ? { origin: m[1], id: m[2] } : null;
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

  // The GHL script hides the survey until its own setup finishes, which can take many seconds. Show it once it has loaded.
  function showSurvey(frame) {
    var loaded = false, tries = 0;
    frame.addEventListener("load", function () { loaded = true; });
    var timer = setInterval(function () {
      tries++;
      if (loaded || tries > 16) {
        if (frame.style.visibility === "hidden" || frame.style.position === "absolute") {
          frame.style.position = "relative";
          frame.style.left = "auto";
          frame.style.opacity = "1";
          frame.style.visibility = "visible";
          frame.style.pointerEvents = "auto";
          frame.style.display = "block";
        }
        if (!(parseFloat(frame.style.height) > 200)) frame.style.height = "430px";
      }
      if (tries > 80) clearInterval(timer);
    }, 250);
  }

  function mount() {
    var host = document.getElementById("vitale-health-lp");
    if (!host || host.querySelector("#vh-lp")) return;

    var params = readParams();
    var asked = (params.get("v") || "").toLowerCase();
    var key = Object.prototype.hasOwnProperty.call(CONFIG.versions, asked) ? asked : CONFIG.defaultVersion;
    var c = CONFIG.versions[key];
    var h = splitHeadline(readHeadline(params.get("headline"), c.headline));

    var top = readHeadline(params.get("top"), c.kicker).replace(/[|\n]+/g, " ").replace(/ +/g, " ");

    // The page version and ad tracking go to the survey, so GHL can save them on the lead.
    var pass = new URLSearchParams();
    pass.set("lp", key);
    params.forEach(function (v, k) {
      if (/^(utm_[a-z_]+|fbclid|gclid|ttclid)$/.test(k)) pass.set(k, v);
    });

    var sv = readSurvey(CONFIG.surveyUrl), id = sv && sv.id;
    var survey = id
      ? '<div class="vh-survey"><iframe src="' + sv.origin + '/widget/survey/' + id + "?" + esc(pass.toString()) +
        '" style="border:none;width:100%;" scrolling="no" id="' + id + '" title="survey" data-cookie-consent="false"></iframe></div>'
      : '<a class="vh-call" href="tel:+1' + CONFIG.phone.replace(/\D/g, "") + '">Call ' + esc(CONFIG.phone) + "</a>";

    var html =
      '<main class="vh-in vh-main"><section class="vh-copy">' +
      (CONFIG.logoUrl ? '<img class="vh-logo" src="' + esc(asset(CONFIG.logoUrl)) + '" alt="Vitalé Health Clinic">' : "") +
      '<p class="vh-kick">' + esc(top) + "</p>" +
      '<h1 class="' + (h.join(" ").length > 36 ? "vh-long" : "") + '">' + esc(h[0]) + " <span>" + esc(h[1]) + "</span></h1>" +
      '<p class="vh-sub">' + esc(c.sub) + "</p><ul>" +
      CONFIG.bullets.map(function (b) { return "<li>" + CHECK + "<span>" + esc(b) + "</span></li>"; }).join("") +
      '</ul><div class="vh-doc">' +
      (CONFIG.photoUrl ? '<img src="' + esc(asset(CONFIG.photoUrl)) + '" alt="' + esc(CONFIG.provider) + '">' : "") +
      "<div><b>" + esc(CONFIG.provider) + "</b>" + esc(CONFIG.providerLine) + "</div></div>" +
      (CONFIG.review ? '<figure class="vh-rev"><blockquote>“' + esc(CONFIG.review.text) + "”</blockquote><figcaption>" + esc(CONFIG.review.name) + "</figcaption></figure>" : "") +
      "</section>" +
      '<section class="vh-card" id="vh-book"><h2>' + esc(CONFIG.cta) + "</h2><p>" + esc(c.card) + "</p>" + survey +
      '<p class="vh-plan">' + esc(CONFIG.plan) + "</p></section></main>" +
      '<footer class="vh-foot"><div class="vh-in">' +
      CONFIG.footer.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      "<p>" + CONFIG.links.map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>"; }).join(" &nbsp;|&nbsp; ") + "</p></div></footer>";

    if (!document.getElementById("vh-css")) {
      var font = document.createElement("link");
      font.rel = "stylesheet";
      font.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap";
      document.head.appendChild(font);
      var style = document.createElement("style");
      style.id = "vh-css";
      style.textContent = CSS;
      document.head.appendChild(style);
    }

    var root = document.createElement("div");
    root.id = "vh-lp";
    root.innerHTML = html;
    host.innerHTML = "";
    host.appendChild(root);
    fullBleed(host);

    if (id) {
      var s = document.createElement("script");
      s.src = sv.origin + "/js/form_embed.js";
      document.body.appendChild(s);
      showSurvey(root.querySelector(".vh-survey iframe"));
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  window.addEventListener("load", function () { mount(); setTimeout(mount, 1500); });
})();
