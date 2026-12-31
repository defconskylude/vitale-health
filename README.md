# Vitalé Health

Landing page script for Vitalé Health Clinic (Rockwall, TX), rendered inside GoHighLevel. GHL holds one line; the content lives here.

GHL Custom JS/HTML element (full-width section, 0 padding):
```html
<div id="vitale-health-lp"></div><script src="https://defconskylude.github.io/vitale-health/page.js"></script>
```

- **Edit:** change `CONFIG` at the top of `page.js` (logo, survey link, copy), commit, push. Live in about 10 minutes.
- **Version per ad:** no `?v=` shows the general version. `?v=hs` (hip and shoulder), `?v=h` (hip), `?v=s` (shoulder), `?v=golf`.
- **Headline per ad:** `?headline=Not+ready+to+be|the+spectator.` The `|` starts the gold part.
- **Top line per ad:** `?top=Regenerative+Therapy+for+Knee+Pain` replaces the small line above the headline. `?` and `&` can be typed as is. Write `%23` for `#`. Empty or missing shows the version's default.
- **Tracking:** the version (`lp`), UTMs, `fbclid`, `gclid` and `ttclid` are passed to the survey URL. Add a hidden survey field with the query key `lp` to save the version on the lead.
- **Preview:** `preview.html`

## Thank-you page

GHL Custom JS/HTML element on the `/ty` page (full-width section, 0 padding):
```html
<div id="vitale-health-ty"></div><script src="https://defconskylude.github.io/vitale-health/ty.js"></script>
```

- **Edit:** change `CONFIG` at the top of `ty.js`, commit, push.
- **Calendar:** change `calendarUrl` in `CONFIG`. UTMs and click IDs are passed to it.
- **Send leads here:** in the GHL survey's submit settings, redirect to the `/ty` page URL.
- **Preview:** `ty/`

## Listicle: 7 questions (`/list1`)

GHL Custom JS/HTML element (full-width section, 0 padding):
```html
<div id="vitale-health-list1"></div><script src="https://defconskylude.github.io/vitale-health/list1.js"></script>
```

- **Headline per ad:** `?headline=7+Questions+If+Your+Hip+*Wakes+You+Up*`. Stars mark the gold underline.
- **Question photos:** save `name.webp` (1200x750) and `name-m.webp` (760x475, phones) to `img/`, then list them in `CONFIG.photos`.
- **Tracking:** the survey URL gets `lp=list1` plus UTMs and click IDs.
- **Preview:** `list1/`
