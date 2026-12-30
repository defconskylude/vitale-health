/*!
 * Vitalé Health Clinic (Rockwall, TX) listicle, loaded by one line in GHL:
 *   <div id="vitale-health-list1"></div><script src="https://defconskylude.github.io/vitale-health/list1.js"></script>
 *
 * Match the headline to the ad with ?headline=Your+headline+here  No headline shows defaultHeadline.
 * Put *stars* around words to underline them in gold.
 */
(function () {
  var CONFIG = {
    surveyUrl: "https://api.genexascaling.com/widget/survey/VgtVksGLW3ZLLC1RaCNh",
    defaultHeadline: "7 Questions to Ask If Your Hip or Shoulder *Wakes You Up at Night*",
    // Photos for questions, by number. Each needs two files in img/: name.webp (1200 wide) and name-m.webp (760 wide, for phones).
    photos: {
      2: { img: "li-q2", alt: "Older man lying awake at night, holding his sore shoulder" },
      4: { img: "li-q4", alt: "Older woman holding her sore shoulder as she reaches for a mug" }
    },
    review: {
      name: "Michael Ross",
      text: "The new facility down by the harbor is great with lots of new technology and the staff is friendly and knowledgeable the answer all of your questions. I highly recommend talking to them about you can help improve your long-term health."
    },
    checks: [
      "Your story: what hurts, what you’ve tried and what’s frustrated you",
      "Your hopes: what you want to get back to doing",
      "Your options, and whether regenerative therapy makes sense for you",
      "What outcome is realistic, your next steps and care afterward"
    ],
    tally: ["", "That’s one trade.", "That’s two trades.", "That’s all three."]
  };

  var BASE = "https://defconskylude.github.io/vitale-health/";
  var me = document.currentScript;
  if (me && /list1\.js/.test(me.src)) BASE = me.src.replace(/list1\.js.*$/, "");

  var CHECK = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#C9A24A\"/><path d=\"M6.8 12.4l3.5 3.5 7-7.4\" fill=\"none\" stroke=\"#111111\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
  var CSS = [
    "#vh-li,#vh-li *{box-sizing:border-box}",
    "#vh-li{font-family:Montserrat,-apple-system,\"Segoe UI\",sans-serif;font-size:19px;line-height:1.65;color:#262626;background:#fff;-webkit-text-size-adjust:100%}",
    "#vh-li h1,#vh-li h2,#vh-li h3,#vh-li p,#vh-li ul,#vh-li ol,#vh-li li{margin:0;padding:0;font-family:inherit;text-transform:none;text-align:left}",
    "#vh-li h1,#vh-li h2,#vh-li h3{font-family:\"Cormorant Garamond\",Georgia,serif}",
    "#vh-li ul,#vh-li ol{list-style:none}",
    "#vh-li p{color:inherit;font-size:inherit;line-height:inherit}",
    "#vh-li b{font-weight:700}",
    "#vh-li .w{width:100%;max-width:700px;margin:0 auto;padding:0 20px}",
    "#vh-li .label{font-size:14px;color:#666666;padding-top:22px}",
    "#vh-li h1{font-size:clamp(40px,7vw,66px);font-weight:700;line-height:1.1;letter-spacing:-.01em;color:#111111;margin-top:14px;text-wrap:balance}",
    "#vh-li h1 u{text-decoration:underline;text-decoration-color:#C9A24A;text-decoration-thickness:.085em;text-underline-offset:.12em;text-decoration-skip-ink:none}",
    "#vh-li .ba{margin:26px 0 0;padding:0}",
    "#vh-li .ba>div{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    "#vh-li .ba>div>div{border-radius:14px;overflow:hidden;background:#111111}",
    "#vh-li .ba img{display:block;width:100%;height:auto;aspect-ratio:7/8;object-fit:cover}",
    "#vh-li .ba b{display:block;color:#fff;text-align:center;font-size:clamp(15px,2.6vw,19px);line-height:1.3;padding:11px 6px}",
    "#vh-li .ba figcaption{font-size:14px;line-height:1.4;color:#666666;margin-top:8px}",
    "#vh-li .dek{font-size:21px;line-height:1.5;color:#4a4a4a;margin-top:18px}",
    "#vh-li .intro{margin-top:26px;padding-bottom:14px}",
    "#vh-li .flow>*+*{margin-top:18px}",
    "#vh-li .q{padding:44px 0 8px;scroll-margin-top:40px}",
    "#vh-li .q .n{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:#C9A24A;color:#111111;font-size:21px;font-weight:700;line-height:1}",
    "#vh-li .q h2{font-size:clamp(31px,5vw,43px);font-weight:700;line-height:1.12;letter-spacing:0;color:#111111;margin-top:14px;text-wrap:balance}",
    "#vh-li .try{background:#F5F2EC;border-radius:14px;padding:18px 20px}",
    "#vh-li .pace{background:#F5F2EC;border-radius:14px;padding:22px;font-size:20px;line-height:1.55;color:#111111;font-weight:500}",
    "#vh-li .pace p+p{margin-top:12px}",
    "#vh-li .warn{border:1.5px solid #C9A24A;border-radius:14px;padding:18px 20px;font-size:18px}",
    "#vh-li .taps{display:grid;gap:10px}",
    "#vh-li .taps button{display:flex;align-items:center;gap:14px;width:100%;min-height:58px;text-align:left;font:inherit;font-size:18px;font-weight:600;line-height:1.35;color:#262626;background:#fff;border:1.5px solid #cfcac0;border-radius:14px;padding:13px 16px;margin:0;cursor:pointer;-webkit-appearance:none;appearance:none}",
    "#vh-li .taps button i{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid #8A8A8A;display:flex;align-items:center;justify-content:center}",
    "#vh-li .taps button i svg{width:14px;height:14px;opacity:0}",
    "#vh-li .taps button[aria-pressed=true]{border-color:#C9A24A;background:#F5F2EC}",
    "#vh-li .taps button[aria-pressed=true] i{background:#C9A24A;border-color:#C9A24A}",
    "#vh-li .taps button[aria-pressed=true] i svg{opacity:1}",
    "#vh-li .hint{font-size:16px;color:#666666}",
    "#vh-li .tally{min-height:29px;font-weight:600;font-size:17px;color:#111111}",
    "#vh-li .rows{border-top:1.5px solid #e4ddcf}",
    "#vh-li .rows li{padding:16px 0;border-bottom:1.5px solid #e4ddcf}",
    "#vh-li .rows b{color:#111111}",
    "#vh-li .steps{display:grid;gap:16px}",
    "#vh-li .steps li{display:flex;gap:14px}",
    "#vh-li .steps span{flex:none;width:32px;height:32px;border-radius:50%;background:#C9A24A;color:#111111;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center}",
    "#vh-li .photo{border-radius:16px;overflow:hidden;background:#F5F2EC;position:relative;aspect-ratio:16/10}",
    "#vh-li .photo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}",
    "#vh-li .stories{background:#F5F2EC;margin-top:56px;padding:52px 0 48px}",
    "#vh-li .wide{width:100%;max-width:1120px;margin:0 auto;padding:0 20px}",
    "#vh-li .stories h2,#vh-li .ask h2{font-size:clamp(32px,5vw,46px);font-weight:700;line-height:1.1;letter-spacing:0;text-wrap:balance}",
    "#vh-li .stories h2{color:#111111;text-align:center}",
    "#vh-li .rev{margin:28px 0 0;padding:28px;background:#ffffff;border-left:4px solid #C9A24A;border-radius:0 16px 16px 0}",
    "#vh-li .rev blockquote{margin:0;padding:0;border:0;background:none;font-style:normal;font-size:20px;line-height:1.6;color:#111111}",
    "#vh-li .rev figcaption{margin-top:14px;font-size:17px;font-weight:700;color:#111111}",
    "#vh-li .logo{display:block;width:260px;max-width:80%;height:auto}",
    "#vh-li .ask{background:radial-gradient(900px 620px at 88% 45%,rgba(201,162,74,.26),transparent 70%),#111111;color:#fff;padding:56px 0 52px}",
    "#vh-li .ask .two{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:52px;align-items:start}",
    "#vh-li .ask h2{color:#fff}",
    "#vh-li .ask .place{font-size:18px;font-weight:700;line-height:1.35;color:#fff}",
    "#vh-li .ask .place+h2{margin-top:10px}",
    "#vh-li .checks{display:grid;gap:12px}",
    "#vh-li .checks li{display:flex;gap:12px;font-weight:600;font-size:18px;line-height:1.4}",
    "#vh-li .checks svg{flex:none;width:24px;height:24px;margin-top:1px}",
    "#vh-li .dev{display:flex;gap:16px;align-items:center}",
    "#vh-li .dev img{flex:none;width:84px;height:84px;border-radius:50%;display:block;background:#262626}",
    "#vh-li .dev b{display:block;font-size:18px;line-height:1.35}",
    "#vh-li .dev span{font-size:16px;line-height:1.4;color:rgba(255,255,255,.9)}",
    "#vh-li .card{background:#fff;color:#262626;border-radius:20px;padding:28px 24px;box-shadow:0 24px 60px rgba(0,0,0,.4);scroll-margin-top:20px}",
    "#vh-li .card h3{font-size:29px;font-weight:700;line-height:1.15;letter-spacing:0;color:#111111;text-align:center;text-wrap:balance;position:relative;z-index:1}",
    "#vh-li .card>p{text-wrap:balance;font-size:16px;line-height:1.5;color:#4a4a4a;text-align:center;margin-top:10px;position:relative;z-index:1}",
    "#vh-li .survey{margin:16px -24px -22px;min-height:405px}",
    "#vh-li .survey iframe{width:100%;border:0;display:block}",
    "#vh-li .card>p.end{border-top:1px solid #e4ddcf;padding-top:14px;font-weight:600;color:#111111}",
    "#vh-li .foot{background:#0a0a0a;color:rgba(255,255,255,.75);padding:24px 0 90px}",
    "#vh-li .foot p{font-size:13px;line-height:1.5}",
    "#vh-li .foot p+p{margin-top:8px}",
    "#vh-li .foot a{color:inherit;text-decoration:underline}",
    "#vh-li .bar{position:fixed;top:0;left:0;right:0;z-index:50;background:#fff;box-shadow:0 1px 10px rgba(17,17,17,.13);transform:translateY(-110%);transition:transform .2s}",
    "#vh-li .bar.on{transform:none}",
    "#vh-li .bar p{font-size:14px;font-weight:600;color:#111111;text-align:center;padding:7px 0 6px;line-height:1.3}",
    "#vh-li .bar div{height:3px;background:#C9A24A;width:0;transition:width .25s}",
    "#vh-li .go{position:fixed;left:0;right:0;bottom:0;z-index:50;padding:10px 16px calc(12px + env(safe-area-inset-bottom));background:#fff;box-shadow:0 -4px 20px rgba(17,17,17,.16);transform:translateY(120%);visibility:hidden;transition:transform .25s,visibility .25s}",
    "#vh-li .go.on{transform:none;visibility:visible}",
    "#vh-li .go a{display:block;max-width:640px;margin:0 auto;background:#C9A24A;color:#111111;font-weight:700;font-size:17px;line-height:1.3;text-wrap:balance;text-align:center;text-decoration:none;border-radius:12px;padding:15px 18px}",
    "#vh-li a:focus-visible,#vh-li button:focus-visible{outline:3px solid #C9A24A;outline-offset:3px}",
    "@media(max-width:860px){",
    "#vh-li{font-size:18px}",
    "#vh-li .dek{font-size:19px}",
    "#vh-li .q{padding-top:36px}",
    "#vh-li .pace{font-size:19px;padding:20px}",
    "#vh-li .ask .two{grid-template-columns:minmax(0,1fr)}",
    "#vh-li .ask .two{gap:32px}",
    "#vh-li .card{padding:24px 18px}",
    "#vh-li .survey{margin-left:-18px;margin-right:-18px}",
    "}",
    "@media(prefers-reduced-motion:reduce){#vh-li *{transition:none!important}}"
  ].join("\n");
  var HTML = [
    "<div class=\"bar\" aria-hidden=\"true\"><p></p><div></div></div>",
    "<main><div class=\"w\">",
    "<p class=\"label\">Advertisement &nbsp;|&nbsp; 5-minute read</p>",
    "<h1>{{H1}}</h1>",
    "<p class=\"dek\">Two or three of these you may already know. Number 4 is the one to read before your next shot.</p>",
    "<figure class=\"ba\"><div><div><img src=\"{{BASE}}img/li-before.webp\" width=\"560\" height=\"640\" decoding=\"async\" alt=\"Older woman bent forward, holding her sore hip\"><b>Living around it</b></div><div><img src=\"{{BASE}}img/li-after.webp\" width=\"560\" height=\"640\" decoding=\"async\" alt=\"The same woman smiling as she talks with a provider\"><b>Getting answers</b></div></div><figcaption>Images are for illustration and don’t show actual patients.</figcaption></figure>",
    "<div class=\"intro flow\"><p>If your hip or shoulder hurts, you’ve probably been handed a lot of answers. Rest it. Ice it. Take something. Wait and see.</p>",
    "<p>This page is different. It’s seven questions. They’ll help you work out what’s going on, what your treatment options are (surgical and not), and what to ask before you pick one.</p>",
    "<p>Start with last night.</p></div>",
    "<section class=\"q\" data-q=\"1\"><span class=\"n\" aria-hidden=\"true\">1</span><h2>Which side did you sleep on last night, and did you get to choose?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>Sounds like a silly question. It isn’t.</p><p>Most sore joints don’t announce themselves. They make small trades with you.</p><p class=\"hint\">Tap any that sound familiar.</p><div class=\"taps\" data-private><button type=\"button\" aria-pressed=\"false\"><i aria-hidden=\"true\"><svg viewBox=\"0 0 16 16\"><path d=\"M3 8.5l3.3 3.3L13 5\" fill=\"none\" stroke=\"#111111\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></i><span>You switch sides in bed.</span></button><button type=\"button\" aria-pressed=\"false\"><i aria-hidden=\"true\"><svg viewBox=\"0 0 16 16\"><path d=\"M3 8.5l3.3 3.3L13 5\" fill=\"none\" stroke=\"#111111\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></i><span>You reach for the top shelf with the other arm.</span></button><button type=\"button\" aria-pressed=\"false\"><i aria-hidden=\"true\"><svg viewBox=\"0 0 16 16\"><path d=\"M3 8.5l3.3 3.3L13 5\" fill=\"none\" stroke=\"#111111\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></i><span>You take the stairs one at a time and tell yourself you’re tired.</span></button></div><p class=\"tally\" aria-live=\"polite\"></p><p>Each trade is so small you hardly notice. Add them up and you’re living around a joint.</p><p class=\"try\"><b>Try this:</b> for one day, count the trades. Just count them.</p><div class=\"pace\"><p>Now picture tomorrow night. You lie down on whichever side you feel like, and you don’t think about it at all. When was the last time that happened?</p></div></div></section>",
    "<section class=\"q\" data-q=\"2\"><span class=\"n\" aria-hidden=\"true\">2</span><h2>Why does it hurt more at night, when you’re doing nothing?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>You’d think rest would help. So why does 2 a.m. feel worse than 2 p.m.?</p><p>With a sore shoulder, lying on it squeezes the irritated tendon. With a sore hip, your body weight presses on the tender spot for hours.</p><p class=\"try\"><b>Tonight:</b> sleep on the other side. For a shoulder, hug a pillow to your chest. For a hip, put one between your knees.</p><p>It may buy you a better night. But notice what the pillow can’t tell you: which part is irritated, and why.</p></div></section>",
    "<section class=\"q\" data-q=\"3\"><span class=\"n\" aria-hidden=\"true\">3</span><h2>Is it really your hip? Is it really your shoulder?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>Here’s something that surprises people.</p><ul class=\"rows\"><li>Trouble inside the hip joint is often felt in <b>the groin</b>.</li><li>Pain on <b>the outside of the hip</b> can be a tendon or a bursa instead.</li><li>And rotator cuff pain usually shows up on <b>the outer upper arm</b>, not on top of the shoulder.</li></ul><p>An irritated tendon, bursitis, a frozen shoulder and early arthritis can all feel like “my shoulder hurts.” They’re different problems, and they call for different plans.</p><div class=\"pace\"><p>Imagine walking into your next appointment able to point to the spot, say when it hurts, and ask, “Which one of these is it?” That’s a very different conversation.</p></div><p class=\"warn\"><b>Don’t wait on these:</b> sudden weakness after a fall, a joint you can’t move, or a hot, swollen joint with a fever. Get medical care right away.</p></div></section>",
    "<section class=\"q\" data-q=\"4\"><span class=\"n\" aria-hidden=\"true\">4</span><h2>If the last shot wore off, what was it supposed to do?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>A cortisone shot has a job. It calms inflammation, and it can bring real relief for a while.</p><p>It isn’t designed to repair the joint. So when it wears off, you can end up back where you started, wondering what went wrong. Maybe nothing did. Maybe it did its job, and its job was short.</p><p class=\"try\"><b>Before the next one, ask two things:</b> “What is this meant to do?” and “What’s the plan when it wears off?”</p><div class=\"pace\"><p>Picture having that second answer before you roll up your sleeve.</p></div></div></section>",
    "<section class=\"q\" data-q=\"5\"><span class=\"n\" aria-hidden=\"true\">5</span><h2>What’s on the list between “live with it” and surgery?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>More than most people are told.</p><ul class=\"rows\"><li><b>Exercise and physical therapy.</b> For many rotator cuff problems, two to three months of steady strengthening helps. It belongs in almost any plan.</li><li><b>Medicine and cortisone.</b> Useful for calming things down. Usually short-term.</li><li><b>Regenerative therapy.</b> Injections meant to support your body’s own repair process. More on this next.</li><li><b>Surgery.</b> Sometimes it’s the right call, especially when the damage is severe.</li></ul><p>None of these is right for everyone. The trouble starts when you only hear about the first one and the last one.</p><div class=\"pace\"><p>Imagine seeing the whole list, with someone who has looked at your joint, before you choose.</p></div></div></section>",
    "<section class=\"q\" data-q=\"6\"><span class=\"n\" aria-hidden=\"true\">6</span><h2>What is regenerative therapy, in plain English?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>The best-known kind is called PRP, short for platelet-rich plasma.</p><ol class=\"steps\"><li><span aria-hidden=\"true\">1</span><p>A small amount of your own blood is drawn.</p></li><li><span aria-hidden=\"true\">2</span><p>It’s spun to concentrate the platelets, the part that carries your body’s repair signals.</p></li><li><span aria-hidden=\"true\">3</span><p>Then it’s placed at the sore spot, often with ultrasound showing where the needle is going.</p></li></ol><p>There are other types, including exosomes. Those aren’t FDA-approved for joint conditions, and any clinic that offers them should tell you so up front.</p><p><b>Does it work?</b> Here’s the honest answer. Some studies on shoulders are encouraging. Others found it did no better than a placebo. A lot depends on what’s wrong, how far along it is, and who’s a good fit.</p><p>Which brings up the question that matters most.</p></div></section>",
    "<section class=\"q\" data-q=\"7\"><span class=\"n\" aria-hidden=\"true\">7</span><h2>How would you know if you’re a good fit?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>Not from a web page. Not even this one.</p><p>Someone has to hear your story, examine the joint and look at your imaging. A large tear or a badly worn joint may need a surgeon’s opinion. An honest provider will say so.</p><p>If you are a fit, any change tends to be gradual, not overnight. At Vitalé Health in Rockwall, it starts with a free consultation. If you go ahead, you get a custom plan built around your goals, with regular check-ins along the way.</p><div class=\"pace\"><p>So picture an ordinary Tuesday, months from now. You reach up and grab the cereal. You take the stairs without planning it. You wake up and realize you slept straight through, on <em>that</em> side.</p></div><p>Nobody can promise you that Tuesday. But you can find out whether it’s worth exploring.</p></div></section>",
    "</div>",
    "<section class=\"stories\"><div class=\"w\"><h2>What People Say About Vitalé Health</h2><figure class=\"rev\"><blockquote>“{{REVIEW}}”</blockquote><figcaption>{{REVIEWER}}</figcaption></figure></div></section>",
    "<section class=\"ask\"><div class=\"wide two\"><div class=\"flow\"><img class=\"logo\" data-lazy=\"{{BASE}}img/logo-gold.png\" width=\"720\" height=\"132\" decoding=\"async\" alt=\"Vitalé Health Clinic\"><p class=\"place\">Regenerative Therapy in Rockwall, TX</p><h2>You’ve Asked the Right Questions. Now Get Answers About Your Joint.</h2>",
    "<p>You know more about your hip or shoulder than you did a few minutes ago. What’s missing is someone looking at yours.</p>",
    "<div class=\"dev\"><img data-lazy=\"{{BASE}}img/dr-craig.jpg\" width=\"192\" height=\"192\" decoding=\"async\" alt=\"Dr. Micah Craig\"><div><b>Dr. Micah Craig</b><span>Physician trained in regenerative medicine</span></div></div>",
    "<p>That’s what the free consultation is for. The Vitalé team will listen first. Then you’ll talk through:</p>",
    "<ul class=\"checks\">{{CHECKS}}</ul><p>The Rockwall clinic is open Monday to Friday, 10 AM to 6 PM. Monthly payment plans are available.</p><p>If it isn’t right for you, that’s worth knowing too.</p>",
    "</div>",
    "<div class=\"card\" id=\"vh-survey\"><h3>See if regenerative therapy is worth exploring for your hip or shoulder.</h3><p>Answer a few quick questions below to request your free consultation. The team will contact you within 24 hours.</p><div class=\"survey\"></div><p class=\"end\">Free consultation. No obligation.</p></div>",
    "</div></section></main>",
    "<footer class=\"foot\"><div class=\"wide\"><p>Vitalé Health Clinic, 2701 Sunset Ridge Dr, Suite 409, Rockwall, TX 75032. (214) 423-2323</p><p>The regenerative therapies discussed on this page are not approved by the FDA to treat, cure, or prevent any disease or medical condition. Individual results may vary. All therapies require medical eligibility and clinician oversight. This page is for general information and does not replace medical advice.</p><p><a href=\"https://www.vitalehealthclinic.com/privacy-policy\">Privacy Policy</a> &nbsp;|&nbsp; <a href=\"https://www.vitalehealthclinic.com/terms-of-service\">Terms of Service</a></p></div></footer>",
    "<div class=\"go\"><a href=\"#vh-survey\">SEE IF REGENERATIVE THERAPY IS RIGHT FOR YOU IN ROCKWALL,&nbsp;TX</a></div>"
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
  function readHeadline(raw) {
    var s = String(raw || "");
    for (var i = 0; i < 2; i++) s = decode(s);
    s = s.replace(/&amp;/gi, "&").replace(/&quot;/gi, '"').replace(/&#0*39;|&#x0*27;/gi, "'");
    s = s.replace(/\+/g, " ").replace(/[^\S\n]+/g, " ").replace(/ ?\n+ ?/g, "\n").trim();
    if (!/[^\s|.,!?-]/.test(s) || /\{\{|\}\}/.test(s)) return CONFIG.defaultHeadline;
    if (s.length > 110) s = s.slice(0, 110).replace(/\s+\S*$/, "");
    return s;
  }

  // Images load only when they are about to scroll into view. Browsers' own lazy loading starts too early.
  function lazyLoad(root) {
    var items = [].slice.call(root.querySelectorAll("[data-lazy]"));
    function load(el) {
      el.src = el.getAttribute("data-lazy");
      el.removeAttribute("data-lazy");
    }
    if (!("IntersectionObserver" in window)) { items.forEach(load); return; }
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { seen.unobserve(e.target); load(e.target); }
      });
    }, { rootMargin: "350px 0px" });
    items.forEach(function (el) { seen.observe(el); });
  }

  // GHL wraps custom code in padded, max-width boxes. Clear them so the page runs edge to edge.
  function fullBleed(host) {
    var full = {
      "padding": "0", "margin": "0", "border": "0", "border-radius": "0", "box-shadow": "none",
      "width": "100%", "max-width": "none", "min-width": "0", "background": "#ffffff"
    };
    for (var el = host; el && el !== document.documentElement; el = el.parentElement) {
      for (var k in full) el.style.setProperty(k, full[k], "important");
      if (el !== document.body && el.parentElement && /flex/.test(getComputedStyle(el.parentElement).display)) {
        el.style.setProperty("flex", "1 1 100%", "important");
      }
    }
    document.documentElement.style.setProperty("background", "#ffffff", "important");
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

  function loadSurvey(box, params) {
    var m = CONFIG.surveyUrl.match(/(https:\/\/[a-z0-9.-]+)\/widget\/survey\/([A-Za-z0-9]+)/i);
    if (!m) return;
    var pass = new URLSearchParams();
    pass.set("lp", "list1");
    params.forEach(function (v, k) {
      if (/^(utm_[a-z_]+|fbclid|gclid|ttclid)$/.test(k)) pass.set(k, v);
    });
    var f = document.createElement("iframe");
    f.id = m[2];
    f.title = "survey";
    f.setAttribute("scrolling", "no");
    f.setAttribute("data-cookie-consent", "false");
    f.src = m[1] + "/widget/survey/" + m[2] + "?" + pass.toString();
    showSurvey(f);
    box.appendChild(f);
    var s = document.createElement("script");
    s.src = m[1] + "/js/form_embed.js";
    document.body.appendChild(s);
  }

  function mount() {
    var host = document.getElementById("vitale-health-list1");
    if (!host || host.querySelector("#vh-li")) return;
    var params = readParams();

    var map = {
      BASE: BASE,
      H1: esc(readHeadline(params.get("headline")).replace(/[|\n]+/g, " ").replace(/ +/g, " ")).replace(/\*([^*]+)\*/g, "<u>$1</u>").replace(/\*/g, ""),
      CHECKS: CONFIG.checks.map(function (b) { return "<li>" + CHECK + "<span>" + esc(b) + "</span></li>"; }).join(""),
      REVIEW: esc(CONFIG.review.text), REVIEWER: esc(CONFIG.review.name)
    };

    var font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap";
    document.head.appendChild(font);
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = document.createElement("div");
    root.id = "vh-li";
    root.innerHTML = HTML.replace(/\{\{(\w+)\}\}/g, function (_, k) { return map[k]; });
    host.innerHTML = "";
    host.appendChild(root);
    Object.keys(CONFIG.photos).forEach(function (n) {
      var p = CONFIG.photos[n], h = root.querySelector('[data-q="' + n + '"] h2');
      if (h) h.insertAdjacentHTML("afterend", "<div class=\"photo\" style=\"margin-top:18px\"><img data-lazy=\"" + BASE + "img/" + esc(p.img) + (window.innerWidth < 700 ? "-m" : "") + ".webp\" width=\"1200\" height=\"750\" decoding=\"async\" alt=\"" + esc(p.alt) + "\"></div>");
    });
    fullBleed(host);
    lazyLoad(root);

    var $ = function (s) { return root.querySelector(s); };
    var card = $(".card"), survey = $(".survey"), bar = $(".bar"), go = $(".go");
    var qs = [].slice.call(root.querySelectorAll(".q")), loaded = false;

    root.addEventListener("click", function (e) {
      var t = e.target.closest(".taps button");
      if (t) {
        t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true");
        $(".tally").textContent = CONFIG.tally[root.querySelectorAll(".taps [aria-pressed=true]").length];
        return;
      }
      if (e.target.closest(".go a")) {
        e.preventDefault();
        card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
      }
    });

    // Reading progress on top; the button appears only once question 7 is reached and hides at the survey.
    function update() {
      var h = window.innerHeight, now = 0;
      qs.forEach(function (el, i) { if (el.getBoundingClientRect().top < h * 0.6) now = i + 1; });
      var inList = now > 0 && qs[6].getBoundingClientRect().bottom > 60;
      bar.classList.toggle("on", inList && qs[0].getBoundingClientRect().top < 40);
      bar.querySelector("p").textContent = "Question " + Math.max(now, 1) + " of 7";
      bar.querySelector("div").style.width = (now / 7 * 100) + "%";
      var c = card.getBoundingClientRect();
      go.classList.toggle("on", now === 7 && c.top > h * 0.75);
      if (!loaded && c.top < h + 1200) { loaded = true; loadSurvey(survey, params); }
    }
    var wait = false;
    function queue() {
      if (wait) return;
      wait = true;
      requestAnimationFrame(function () { wait = false; update(); });
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
