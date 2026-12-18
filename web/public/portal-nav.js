(function () {
  "use strict";

  var APPS = [{"id":"home-assistant","title":"Home Assistant","url":"https://ha.taylor-riley.com","icon":"house","accent":"#38a8f0"},{"id":"frigate","title":"Cameras","url":"https://cameras.taylor-riley.com","icon":"cctv","accent":"#5ccf9a"},{"id":"fieldwork","title":"Fieldwork","url":"https://fieldwork.taylor-riley.com","icon":"image","accent":"#1fb5b8"},{"id":"notes","title":"Notes","url":"https://notes.taylor-riley.com","icon":"notebook-pen","accent":"#9a6cf0"},{"id":"news","title":"News","url":"https://news.taylor-riley.com","icon":"newspaper","accent":"#ee81b8"},{"id":"minutes","title":"Minutes","url":"https://minutes.taylor-riley.com","icon":"mic","accent":"#f5b82e"},{"id":"games","title":"Games","url":"https://games.taylor-riley.com","icon":"gamepad-2","accent":"#9a6cf0"},{"id":"photos","title":"Photos","url":"https://photos.taylor-riley.com","icon":"image","accent":"#ee81b8"},{"id":"pocket-wishlist","title":"Wishlist","url":"https://wishlist.taylor-riley.com","icon":"gift","accent":"#ee81b8"},{"id":"closet","title":"Closet","url":"https://closet.taylor-riley.com","icon":"shirt","accent":"#9a6cf0"},{"id":"homebox","title":"Homebox","url":"https://homebox.taylor-riley.com","icon":"package","accent":"#f5b82e"},{"id":"taylor-won-the-draft","title":"Won the Draft","url":"https://taylorwonthedraft.com","icon":"trophy","accent":"#f27040"},{"id":"uptime-kuma","title":"Uptime Kuma","url":"https://uptime.taylor-riley.com","icon":"activity","accent":"#5ccf9a"},{"id":"grafana","title":"Grafana","url":"https://grafana.taylor-riley.com","icon":"chart-line","accent":"#f27040"},{"id":"netalertx","title":"NetAlertX","url":"https://netalertx.taylor-riley.com","icon":"radar","accent":"#f5b82e"},{"id":"canarytokens","title":"Canarytokens","url":"https://assets.taylor-riley.com/generate","icon":"shield","accent":"#5ccf9a"},{"id":"beelzebub","title":"Honeypot","url":"https://grafana.taylor-riley.com/d/honeypot/honeypot","icon":"radar","accent":"#e2474f"},{"id":"changedetection","title":"ChangeDetection","url":"https://changedetection.taylor-riley.com","icon":"file-diff","accent":"#f27040"},{"id":"paperless","title":"Paperless","url":"https://paperless.taylor-riley.com","icon":"file-text","accent":"#22a95a"},{"id":"wiki","title":"Wiki","url":"https://wiki.taylor-riley.com","icon":"book-open","accent":"#38a8f0"},{"id":"memos","title":"Memos","url":"https://memos.taylor-riley.com","icon":"sticky-note","accent":"#f5b82e"},{"id":"folio","title":"Folio","url":"https://folio.taylor-riley.com","icon":"file-input","accent":"#5ccf9a"},{"id":"docling-ui","title":"Docling","url":"https://docling-ui.taylor-riley.com","icon":"file-output","accent":"#5ccf9a"},{"id":"darkroom","title":"Darkroom","url":"https://darkroom.taylor-riley.com","icon":"image","accent":"#9a6cf0"},{"id":"chat","title":"Chat","url":"https://chat.taylor-riley.com","icon":"messages-square","accent":"#38a8f0"},{"id":"voicestudio","title":"VoiceStudio","url":"https://voice.taylor-riley.com","icon":"mic","accent":"#ee81b8"},{"id":"comfyui","title":"ComfyUI","url":"https://comfy.taylor-riley.com","icon":"palette","accent":"#9a6cf0"},{"id":"models","title":"Models","url":"https://models.taylor-riley.com","icon":"cpu","accent":"#9a6cf0"},{"id":"promptfoo","title":"Promptfoo","url":"https://promptfoo.taylor-riley.com","icon":"flask-conical","accent":"#ee81b8"},{"id":"nod","title":"Nod","url":"https://nod.taylor-riley.com","icon":"bot","accent":"#ee81b8"},{"id":"langfuse","title":"Langfuse","url":"https://langfuse.taylor-riley.com","icon":"activity","accent":"#38a8f0"},{"id":"personal-db","title":"Personal DB","url":"https://db.taylor-riley.com","icon":"database","accent":"#ee81b8"},{"id":"code-server","title":"Code","url":"https://code.taylor-riley.com","icon":"square-terminal","accent":"#5ccf9a"},{"id":"actual-budget","title":"Actual Budget","url":"https://budget.taylor-riley.com","icon":"wallet","accent":"#1fb5b8"},{"id":"career-ops","title":"Career Ops","url":"https://career.taylor-riley.com","icon":"radar","accent":"#425ad1"},{"id":"n8n","title":"n8n","url":"https://n8n.taylor-riley.com","icon":"workflow","accent":"#ee81b8"},{"id":"dockge","title":"Dockge","url":"https://dockge.taylor-riley.com","icon":"layers","accent":"#425ad1"},{"id":"arcane","title":"Arcane","url":"https://arcane.taylor-riley.com","icon":"container","accent":"#9a6cf0"},{"id":"paperclip","title":"Paperclip","url":"https://paperclip.taylor-riley.com","icon":"bot","accent":"#38a8f0"},{"id":"grind","title":"Grind","url":"https://grind.taylor-riley.com","icon":"flask-conical","accent":"#1fb5b8"},{"id":"adguard","title":"AdGuard","url":"https://adguard.taylor-riley.com","icon":"shield","accent":"#1fb5b8"},{"id":"opnsense","title":"OPNsense","url":"https://opnsense.taylor-riley.com","icon":"router","accent":"#f27040"},{"id":"ntopng","title":"ntopng","url":"https://ntopng.taylor-riley.com","icon":"activity","accent":"#38a8f0"},{"id":"pve-router","title":"Proxmox","url":"https://pve-router.taylor-riley.com","icon":"server","accent":"#f27040"},{"id":"omada","title":"Omada","url":"https://omada.taylor-riley.com","icon":"network","accent":"#1fb5b8"},{"id":"spoolman","title":"Spoolman","url":"https://spoolman.taylor-riley.com","icon":"printer","accent":"#ee81b8"},{"id":"spoolman-sync","title":"Spoolman Sync","url":"https://spoolman-sync.taylor-riley.com","icon":"refresh-cw","accent":"#e2474f"},{"id":"pdf","title":"BentoPDF","url":"https://pdf.taylor-riley.com","icon":"file-text","accent":"#f27040"},{"id":"design","title":"Doory","url":"https://design.taylor-riley.com","icon":"palette","accent":"#9a6cf0"},{"id":"affine","title":"AFFiNE","url":"https://affine.taylor-riley.com","icon":"notebook-pen","accent":"#38a8f0"},{"id":"upsnap","title":"UpSnap","url":"https://upsnap.taylor-riley.com","icon":"power","accent":"#5ccf9a"},{"id":"homelable","title":"Homelable","url":"https://homelable.taylor-riley.com","icon":"radar","accent":"#38a8f0"}];
  var ICONS = {"house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","cctv":"<path d=\"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97\" /> <path d=\"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z\" /> <path d=\"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15\" /> <path d=\"M2 21v-4\" /> <path d=\"M7 9h.01\" />","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />","notebook-pen":"<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />","newspaper":"<path d=\"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2\" /> <path d=\"M18 14h-8\" /> <path d=\"M15 18h-5\" /> <path d=\"M10 6h8v4h-8V6Z\" />","mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />","gamepad-2":"<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\" />","gift":"<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\" /> <path d=\"M12 8v13\" /> <path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\" /> <path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\" />","shirt":"<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\" />","package":"<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" /> <path d=\"M12 22V12\" /> <path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\" /> <path d=\"m7.5 4.27 9 5.15\" />","trophy":"<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\" /> <path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\" /> <path d=\"M4 22h16\" /> <path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\" /> <path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\" /> <path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\" />","activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />","chart-line":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"m19 9-5 5-4-4-3 3\" />","radar":"<path d=\"M19.07 4.93A10 10 0 0 0 6.99 3.34\" /> <path d=\"M4 6h.01\" /> <path d=\"M2.29 9.62A10 10 0 1 0 21.31 8.35\" /> <path d=\"M16.24 7.76A6 6 0 1 0 8.23 16.67\" /> <path d=\"M12 18h.01\" /> <path d=\"M17.99 11.66A6 6 0 0 1 15.77 16.67\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" /> <path d=\"m13.41 10.59 5.66-5.66\" />","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />","file-diff":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M9 10h6\" /> <path d=\"M12 13V7\" /> <path d=\"M9 17h6\" />","file-text":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />","book-open":"<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />","sticky-note":"<path d=\"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z\" /> <path d=\"M15 3v4a2 2 0 0 0 2 2h4\" />","file-input":"<path d=\"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M2 15h10\" /> <path d=\"m9 18 3-3-3-3\" />","file-output":"<path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M4 7V4a2 2 0 0 1 2-2 2 2 0 0 0-2 2\" /> <path d=\"M4.063 20.999a2 2 0 0 0 2 1L18 22a2 2 0 0 0 2-2V7l-5-5H6\" /> <path d=\"m5 11-3 3\" /> <path d=\"m5 17-3-3h10\" />","messages-square":"<path d=\"M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z\" /> <path d=\"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1\" />","palette":"<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\" />","cpu":"<rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\" /> <rect width=\"6\" height=\"6\" x=\"9\" y=\"9\" rx=\"1\" /> <path d=\"M15 2v2\" /> <path d=\"M15 20v2\" /> <path d=\"M2 15h2\" /> <path d=\"M2 9h2\" /> <path d=\"M20 15h2\" /> <path d=\"M20 9h2\" /> <path d=\"M9 2v2\" /> <path d=\"M9 20v2\" />","flask-conical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\" /> <path d=\"M6.453 15h11.094\" /> <path d=\"M8.5 2h7\" />","bot":"<path d=\"M12 8V4H8\" /> <rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" /> <path d=\"M2 14h2\" /> <path d=\"M20 14h2\" /> <path d=\"M15 13v2\" /> <path d=\"M9 13v2\" />","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /> <path d=\"M3 5V19A9 3 0 0 0 21 19V5\" /> <path d=\"M3 12A9 3 0 0 0 21 12\" />","square-terminal":"<path d=\"m7 11 2-2-2-2\" /> <path d=\"M11 13h4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" />","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />","workflow":"<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M7 11v4a2 2 0 0 0 2 2h4\" /> <rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\" />","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />","container":"<path d=\"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z\" /> <path d=\"M10 21.9V14L2.1 9.1\" /> <path d=\"m10 14 11.9-6.9\" /> <path d=\"M14 19.8v-8.1\" /> <path d=\"M18 17.5V9.4\" />","router":"<rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" /> <path d=\"M6.01 18H6\" /> <path d=\"M10.01 18H10\" /> <path d=\"M15 10v4\" /> <path d=\"M17.84 7.17a4 4 0 0 0-5.66 0\" /> <path d=\"M20.66 4.34a8 8 0 0 0-11.31 0\" />","server":"<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\" /> <rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\" /> <line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\" /> <line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\" />","network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /> <rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" /> <path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" /> <path d=\"M12 12V8\" />","printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />","power":"<path d=\"M12 2v10\" /> <path d=\"M18.4 6.6a9 9 0 1 1-12.77.04\" />"};
  var HOME = { id: "home", title: "Home", url: "https://home.taylor-riley.com", icon: "house", accent: "#9a6cf0" };

  function iconSvg(name, size) {
    var inner = ICONS[name] || "";
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="1.75" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      inner + "</svg>";
  }

  /** Which app is this? Matched on current attribute or hostname. */
  function currentApp(self) {
    var cur = self ? (self.getAttribute("current") || "").toLowerCase().trim() : "";
    // The homepage itself: the `news` registry entry lives on the same hostname, so
    // without this the pill on home.taylor-riley.com would read "News".
    if (cur === HOME.id) return HOME;
    if (cur) {
      for (var i = 0; i < APPS.length; i++) {
        if (APPS[i].id.toLowerCase() === cur) return APPS[i];
      }
    }
    var host = location.hostname;
    for (var i = 0; i < APPS.length; i++) {
      try {
        if (new URL(APPS[i].url).hostname === host) return APPS[i];
      } catch (e) { /* malformed url in the registry; skip it */ }
    }
    return null;
  }

  // Marigold (2026-12-16): tan and white surfaces, ink text, Inter, pill controls.
  // Light and dark share every rule; only the custom properties change. data-theme is
  // set from the page (see applyTheme), so the menu follows each app's own mode.
  var CSS = [
    ":host{all:initial;position:fixed;top:max(12px,env(safe-area-inset-top));",
    "left:max(12px,env(safe-area-inset-left));z-index:2147483000;",
    "font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;",
    "font-size:14px;line-height:1.4;-webkit-font-smoothing:antialiased;",
    "--bg:#ffffff;--bg-hover:#f4ebe0;--fg:#30221c;--fg2:#51433e;--muted:#6d645f;--line:#e6d8c9;",
    "--line-hi:#d3bfa9;--active:#fff0e0;--active-line:#f3dcc4;--shadow:0 2px 0 #30221c14,0 18px 40px -22px #30221c66;--ring:#f27040;}",
    ":host([data-theme=dark]){--bg:#2a201b;--bg-hover:#33271f;--fg:#f4ebe0;--fg2:#d9cbbd;--muted:#a8988b;",
    "--line:#3d2f27;--line-hi:#55433a;--active:#3a2a20;--active-line:#55402f;--shadow:0 2px 0 #00000040,0 18px 40px -20px #000000cc;}",
    "*{box-sizing:border-box;margin:0;padding:0;}",
    ".pill{display:flex;align-items:center;gap:8px;height:38px;padding:0 14px 0 12px;",
    "border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--fg);cursor:pointer;",
    "font-family:inherit;font-size:14px;font-weight:500;line-height:1;box-shadow:var(--shadow);transition:background .15s ease,border-color .15s ease;}",
    ".pill:hover{background:var(--bg-hover);border-color:var(--line-hi);}",
    ".pill:focus-visible{outline:2px solid var(--ring);outline-offset:2px;}",
    ".pill svg{color:var(--dot);flex:none;}",
    ".pill .chev{color:var(--muted);margin-left:1px;}",
    ".name{font-weight:500;white-space:nowrap;}",
    ".panel{position:absolute;top:46px;left:0;width:300px;padding:8px;",
    "border-radius:18px;border:1px solid var(--line);background:var(--bg);box-shadow:var(--shadow);",
    "max-height:min(72vh,560px);display:flex;flex-direction:column;}",
    // flex:none: in the panel's column the list grows, and without it the
    // filter was squeezed from 32px to 18px tall once the app list got long.
    ".filter{flex:none;width:100%;height:38px;padding:0 14px;margin-bottom:6px;border-radius:999px;",
    "border:1px solid var(--line);background:var(--bg-hover);color:var(--fg);font-family:inherit;font-size:14px;outline:none;}",
    ".filter::placeholder{color:var(--muted);}",
    ".filter:focus{border-color:var(--line-hi);background:var(--bg);box-shadow:0 0 0 3px #f2704033;}",
    ".list{overflow-y:auto;display:flex;flex-direction:column;gap:2px;min-height:0;scrollbar-width:thin;}",
    "a.item{display:flex;align-items:center;gap:10px;min-height:38px;padding:7px 10px;border-radius:12px;",
    "color:var(--fg2);text-decoration:none;white-space:nowrap;border:1px solid transparent;}",
    "a.item:hover,a.item:focus-visible{background:var(--bg-hover);color:var(--fg);outline:none;}",
    "a.item.active{background:var(--active);border-color:var(--active-line);color:var(--fg);font-weight:500;}",
    "a.item svg{color:var(--i);flex:none;}",
    ".sep{flex:none;height:1px;margin:6px 4px;background:var(--line);}",
    ".empty{padding:10px;color:var(--muted);}",
    ".badge{margin-left:auto;font:500 10.5px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.02em;",
    "padding:4px 7px;border-radius:999px;background:var(--bg-hover);color:var(--muted);}",
    // The bell sits beside the pill and opens the notifications dropdown.
    ".bar{display:flex;align-items:center;gap:8px;}",
    ".bell{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;",
    "width:38px;height:38px;padding:0;border-radius:999px;border:1px solid var(--line);background:var(--bg);cursor:pointer;",
    "color:var(--fg);text-decoration:none;box-shadow:var(--shadow);transition:background .15s ease,border-color .15s ease;}",
    ".bell:hover{background:var(--bg-hover);border-color:var(--line-hi);}",
    ".bell:focus-visible{outline:2px solid var(--ring);outline-offset:2px;}",
    // Ask joins the bar on phones, where a floating bubble would sit on the page's own controls.
    ".bell.ask{display:none;}",
    ".bell.ask svg{width:18px;height:18px;}",
    "button.item{display:flex;align-items:center;gap:10px;flex:none;width:100%;min-height:38px;padding:7px 10px;",
    "border-radius:12px;border:1px solid transparent;background:none;color:var(--fg2);font:inherit;text-align:left;cursor:pointer;}",
    "button.item:hover,button.item:focus-visible{background:var(--bg-hover);color:var(--fg);outline:none;}",
    "button.item svg{color:var(--muted);flex:none;}",
    ".count{position:absolute;top:-5px;right:-6px;min-width:18px;height:18px;padding:0 5px;",
    "border-radius:999px;background:#f27040;color:#30221c;font-size:10.5px;font-weight:600;",
    "line-height:18px;text-align:center;box-shadow:0 0 0 2px var(--bg);}",
    // The count could not be read, which is not the same as none.
    ".count.unknown{background:var(--bg);color:var(--muted);border:1px solid var(--line-hi);line-height:16px;}",
    ".notes{position:absolute;top:46px;left:0;width:min(384px,calc(100vw - 24px));height:min(72vh,560px);overflow:hidden;",
    "border-radius:18px;border:1px solid var(--line);background:var(--bg);box-shadow:var(--shadow);}",
    ".notes iframe{display:block;width:100%;height:100%;border:0;background:transparent;}",
    ".wait{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;",
    "padding:28px;text-align:center;background:var(--bg);color:var(--muted);}",
    ".wait a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;",
    "border:1px solid var(--line-hi);color:var(--fg);font-weight:500;text-decoration:none;}",
    ".wait a:focus-visible{outline:2px solid var(--ring);outline-offset:2px;}",
    "[hidden]{display:none!important;}",
    "@media (prefers-reduced-motion:reduce){.pill,.bell{transition:none;}}",
    // Fingers get 44px, and 16px in the filter so iPhone does not zoom the page into it.
    "@media (pointer:coarse){.pill,.bell,.filter,a.item,button.item{height:44px;min-height:44px;}.bell{width:44px;}",
    ".filter{font-size:16px;}.panel,.notes{top:52px;}}",
    // Phones: the page uses the full width, so there is no free margin to float
    // over -- every one of these apps puts a title or a search box at top-left.
    // Join the flow instead and push the page down by exactly the pill's height.
    // Desktop keeps the floating pill, which sits in the margin.
    "@media (max-width:720px){",
    // !important is load-bearing, not laziness: a host page's `*{padding:0}`
    // reset targets the host element from the outer document, and per spec
    // outer-document rules beat :host rules. Minutes and Darkroom both have
    // exactly that reset, which flattened the pill against the screen edge.
    ":host{position:relative!important;display:block!important;top:auto;left:auto;",
    "padding:calc(10px + env(safe-area-inset-top)) 0 6px max(12px,env(safe-area-inset-left))!important;}",
    ".pill{position:static;}",
    // Widths come from the host's own box, not 100vw: with an always-visible
    // scrollbar 100vw counts the scrollbar too, and the dropdown ran 3px past
    // a 375px screen, so the page scrolled sideways.
    ".panel{position:absolute;top:100%;left:max(12px,env(safe-area-inset-left));",
    "width:min(300px,calc(100% - max(12px,env(safe-area-inset-left)) - max(12px,env(safe-area-inset-right))));}",
    ".notes{top:100%;left:max(12px,env(safe-area-inset-left));height:min(72dvh,560px);",
    "width:min(384px,calc(100% - max(12px,env(safe-area-inset-left)) - max(12px,env(safe-area-inset-right))));}",
    ".bell.ask{display:inline-flex;}",
    "}"
  ].join("");

  /**
   * Is the page this nav sits on light? Read from the page's own painted
   * background rather than prefers-color-scheme: Home, Notes and Brief follow
   * the OS theme, but Minutes, Darkroom, Glances and the rest are dark-only,
   * and a light pill floating on a dark page is worse than no theming at all.
   */
  function isLightPage() {
    var els = [document.body, document.documentElement];
    for (var i = 0; i < els.length; i++) {
      if (!els[i]) continue;
      var m = getComputedStyle(els[i]).backgroundColor.match(/[\d.]+/g);
      if (!m || m.length < 3 || (m.length > 3 && +m[3] === 0)) continue;
      var lum = (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
      return lum > 0.5;
    }
    return false; // nothing painted: keep the original dark look
  }

  function applyTheme(self) {
    // An explicit theme="light|dark" on the element wins over detection.
    var forced = (self.getAttribute("theme") || "").toLowerCase();
    var light = forced ? forced === "light" : isLightPage();
    self.setAttribute("data-theme", light ? "light" : "dark");
  }

  // A fine pointer means a physical keyboard is almost certainly attached.
  var WANTS_AUTOFOCUS = !!(window.matchMedia &&
    window.matchMedia("(pointer:fine)").matches);

  var CHEVRON = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" ' +
    'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
    'stroke-linejoin="round" class="chev" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  // Nothing transpiles this file and every browser that can run a Safari web
  // app supports classes, so no ES5 custom-element shim is needed.
  class PortalNav extends HTMLElement {
    connectedCallback() {
      buildInto(this);
    }
  }

  function buildInto(self) {
    if (self._built) return;
    self._built = true;
    // Inside a frame (the Ask bubble frames Notes, whose page carries this nav
    // too), a second switcher in a 400px panel is only clutter.
    if (window.self !== window.top) { self.hidden = true; return; }

    // pill="off": no switcher and no bell, only the Ask bubble, for apps with their own chrome (Muse, Wishlist).
    if ((self.getAttribute("pill") || "").toLowerCase() === "off") { self.style.display = "none"; if (!askHidden()) mountAsk(false); return; }

    var me = currentApp(self);
    // The page's own accent: tokens.css uses --app for the masthead mark and focus rings.
    if (me && me.accent) document.documentElement.style.setProperty("--app", me.accent);
    var root = self.attachShadow({ mode: "open" });

    applyTheme(self);
    // The page repaints after the OS theme flips; re-read once it has.
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: light)");
      var again = function () { requestAnimationFrame(function () { applyTheme(self); }); };
      if (mq.addEventListener) mq.addEventListener("change", again);
      else if (mq.addListener) mq.addListener(again);
    }
    // A stylesheet injected late (Vite in dev) can paint the page after us.
    if (document.readyState !== "complete") {
      window.addEventListener("load", function () { applyTheme(self); }, { once: true });
    }

    var style = document.createElement("style");
    style.textContent = CSS;
    root.appendChild(style);

    var label = me ? me.title : HOME.title;
    var accent = me ? me.accent : HOME.accent;
    var glyph = me ? me.icon : HOME.icon;

    var pill = document.createElement("button");
    pill.className = "pill";
    pill.type = "button";
    pill.style.setProperty("--dot", accent);
    pill.setAttribute("aria-haspopup", "dialog");
    pill.setAttribute("aria-expanded", "false");
    pill.setAttribute("aria-label", "Switch application. Currently " + label);
    pill.innerHTML = iconSvg(glyph, 15) +
      '<span class="name">' + label + "</span>" + CHEVRON;
    var bar = document.createElement("div");
    bar.className = "bar";
    bar.appendChild(pill);
    root.appendChild(bar);
    // notify="off" opts a page out of the bell.
    var notes = (self.getAttribute("notify") || "").toLowerCase() === "off" ? null :
      mountBell(self, root, bar, function () { if (!panel.hidden) close(false); });

    // Notes has its own bubble; ask="off" opts any other page out.
    var askHere = (self.getAttribute("ask") || "").toLowerCase() !== "off" && !(me && me.id === "notes");
    var askBtn = null;
    if (askHere) {
      askBtn = document.createElement("button");
      askBtn.className = "bell ask";
      askBtn.type = "button";
      askBtn.title = "Ask";
      askBtn.setAttribute("aria-label", "Ask the vault");
      askBtn.innerHTML = CHAT_ICON;
      askBtn.hidden = askHidden();
      askBtn.addEventListener("click", function () {
        if (!panel.hidden) close(false);
        if (notes) notes.close(false);
        mountAsk(true).toggle();
      });
      bar.appendChild(askBtn);
    }

    var panel = document.createElement("div");
    panel.className = "panel";
    // Not a "menu": it holds a text field and plain links.
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Apps");
    panel.hidden = true;
    root.appendChild(panel);

    var filter = document.createElement("input");
    filter.className = "filter";
    filter.type = "text";
    filter.placeholder = "Filter…";
    filter.setAttribute("aria-label", "Filter applications");
    filter.autocomplete = "off";
    filter.spellcheck = false;
    panel.appendChild(filter);

    var list = document.createElement("div");
    list.className = "list";
    panel.appendChild(list);

    // Home first, then a rule, then all registered apps.
    var entries = [HOME];
    for (var i = 0; i < APPS.length; i++) {
      entries.push(APPS[i]);
    }

    var links = [];
    for (var j = 0; j < entries.length; j++) {
      if (j === 1) {
        var sep = document.createElement("div");
        sep.className = "sep";
        list.appendChild(sep);
      }
      var app = entries[j];
      var isCurrent = me && app.id === me.id;
      var a = document.createElement("a");
      a.className = "item" + (isCurrent ? " active" : "");
      a.href = app.url;
      if (isCurrent) a.setAttribute("aria-current", "page");
      a.style.setProperty("--i", app.accent);
      var badge = isCurrent ? '<span class="badge">current</span>' : "";
      a.innerHTML = iconSvg(app.icon, 15) + "<span>" + app.title + "</span>" + badge;
      a._title = app.title.toLowerCase();
      list.appendChild(a);
      links.push(a);
    }

    var empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No matches";
    empty.hidden = true;
    list.appendChild(empty);

    // One switch for every app: the choice rides a cookie on taylor-riley.com.
    var askSep = document.createElement("div");
    askSep.className = "sep";
    panel.appendChild(askSep);
    var askRow = document.createElement("button");
    askRow.className = "item";
    askRow.type = "button";
    function paintAskRow() {
      var off = askHidden();
      askRow.innerHTML = CHAT_ICON.replace(/"21"/g, '"15"') + "<span>" + (off ? "Show Ask" : "Hide Ask") + "</span>";
      if (askBtn) askBtn.hidden = off;
    }
    paintAskRow();
    askRow.addEventListener("click", function () {
      setAskHidden(!askHidden());
      close(true);
    });
    panel.appendChild(askRow);
    window.addEventListener("portal-ask:visibility", function () {
      paintAskRow();
      if (askHere && !askHidden()) mountAsk(true);
    });

    function applyFilter() {
      var q = filter.value.trim().toLowerCase();
      var shown = 0;
      for (var k = 0; k < links.length; k++) {
        var hit = q === "" || links[k]._title.indexOf(q) !== -1;
        links[k].hidden = !hit;
        if (hit) shown++;
      }
      empty.hidden = shown > 0;
    }

    function open() {
      if (notes) notes.close(false);
      panel.hidden = false;
      pill.setAttribute("aria-expanded", "true");
      filter.value = "";
      applyFilter();
      // Only autofocus where a keyboard is already present. On touch this would
      // throw up the on-screen keyboard when the intent is almost always just
      // to tap an app.
      if (WANTS_AUTOFOCUS) filter.focus();
      document.addEventListener("click", onOutside, true);
    }

    function close(refocus) {
      panel.hidden = true;
      pill.setAttribute("aria-expanded", "false");
      document.removeEventListener("click", onOutside, true);
      if (refocus) pill.focus();
    }

    function onOutside(e) {
      // Composed path so a click inside the shadow tree is not "outside".
      var path = e.composedPath ? e.composedPath() : [];
      if (path.indexOf(self) === -1) close(false);
    }

    pill.addEventListener("click", function () {
      if (panel.hidden) open(); else close(true);
    });

    filter.addEventListener("input", applyFilter);

    filter.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        for (var k = 0; k < links.length; k++) {
          if (!links[k].hidden) { location.href = links[k].href; return; }
        }
      }
    });

    panel.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      var shown = links.filter(function (a) { return !a.hidden; });
      if (!shown.length) return;
      e.preventDefault();
      var at = shown.indexOf(root.activeElement), next = at + (e.key === "ArrowDown" ? 1 : -1);
      // Up from the first app returns to the filter; the ends do not wrap.
      if (at === 0 && next < 0) filter.focus();
      else shown[Math.max(0, Math.min(shown.length - 1, next))].focus();
    });

    // Tabbing past either end closes the list instead of leaving it over the page.
    root.addEventListener("focusout", function (e) {
      if (panel.hidden || !e.relatedTarget) return;
      if (!panel.contains(e.relatedTarget) && e.relatedTarget !== pill) close(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) {
        e.stopPropagation();
        close(true);
      }
    }, true);

    if (askHere && !askHidden()) mountAsk(true);
  }

  // ---------- Notifications bell, in every app ----------
  //
  // The bell opens a dropdown under itself, so a look at the alerts never leaves the
  // app. The list is a frame of /n/panel on the brief's own origin, behind its own
  // Access login (tayloros tools/notice_panel.py): this script never sees an alert's
  // text, and no app's policy has to change to carry a new kind of alert.
  //
  // The red count comes from a hidden frame of /n/badge on the same origin, every 2
  // minutes while the page is visible. Both frames post {type: "portal-notify…"} here;
  // both may be framed only by taylor-riley.com pages. Anywhere else (a LAN IP, a
  // tailnet name) the bell is a plain link to the full list with no count.
  var BRIEF = "https://brief.taylor-riley.com";
  var BELL_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M10.268 21a2 2 0 0 0 3.464 0"/>' +
    '<path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg>';

  /** Adds the bell to the bar; returns {close} for the app switcher, which shares the space. */
  function mountBell(self, root, bar, closeSwitcher) {
    var framable = location.protocol === "https:" && /(^|\.)taylor-riley\.com$/.test(location.hostname);
    var bell = document.createElement(framable ? "button" : "a");
    bell.className = "bell";
    bell.setAttribute("aria-label", "Notifications");
    bell.title = "Notifications";
    bell.innerHTML = BELL_ICON;
    bar.appendChild(bell);
    if (!framable) {
      bell.href = BRIEF + "/n";
      return { close: function () {} };
    }
    bell.type = "button";
    bell.setAttribute("aria-haspopup", "dialog");
    bell.setAttribute("aria-expanded", "false");
    var count = document.createElement("span");
    count.className = "count";
    count.hidden = true;
    bell.appendChild(count);

    var drop = document.createElement("div");
    drop.className = "notes";
    drop.setAttribute("role", "dialog");
    drop.setAttribute("aria-label", "Notifications");
    drop.hidden = true;
    root.appendChild(drop);

    var badge = null, badgeTimer = null, list = null, timer = null, byKey = false;

    function show(n, latest) {
      n = Math.max(0, parseInt(n, 10) || 0);
      count.hidden = n === 0;
      count.classList.remove("unknown");
      count.textContent = n > 9 ? "9+" : String(n);
      bell.setAttribute("aria-label", n ? n + " new notification" + (n === 1 ? "" : "s") : "Notifications");
      bell.title = n ? n + " new" + (latest ? ". Latest: " + latest : "") : "Notifications";
    }
    function unknown() {
      dropBadge();
      count.hidden = false;
      count.classList.add("unknown");
      count.textContent = "?";
      bell.setAttribute("aria-label", "Notifications, count unavailable");
      bell.title = "The count couldn\u2019t load. Open to sign in.";
    }
    function dropBadge() { clearTimeout(badgeTimer); if (badge) badge.remove(); badge = null; }
    function refresh() {
      // While the list is open the count is already being cleared.
      if (!drop.hidden) return;
      dropBadge();
      badge = document.createElement("iframe");
      badge.src = BRIEF + "/n/badge?t=" + Date.now();
      badge.tabIndex = -1;
      badge.setAttribute("aria-hidden", "true");
      badge.style.cssText = "position:absolute;width:0;height:0;border:0;visibility:hidden;";
      bar.appendChild(badge);
      // A login page never answers.
      badgeTimer = setTimeout(unknown, 15000);
    }

    function wait(html) {
      var w = drop.querySelector(".wait");
      if (w) w.remove();
      if (!html) return;
      w = document.createElement("div");
      w.className = "wait";
      w.innerHTML = html;
      drop.appendChild(w);
    }
    function failed() {
      // Usually an expired login: Access cannot sign in inside a frame, a visit renews it.
      wait('<p>Notifications couldn\u2019t load here.</p><a href="' + BRIEF + '/n">Open notifications</a>');
      drop.querySelector(".wait a").focus();
    }
    function open() {
      closeSwitcher();
      dropBadge();
      drop.hidden = false;
      bell.setAttribute("aria-expanded", "true");
      wait("<p>Loading\u2026</p>");
      // A new frame each time: the list is never older than the tap that opened it.
      list = document.createElement("iframe");
      list.title = "Notifications";
      list.src = BRIEF + "/n/panel?theme=" + (self.getAttribute("data-theme") === "light" ? "light" : "dark");
      drop.insertBefore(list, drop.firstChild);
      timer = setTimeout(failed, 10000);
      document.addEventListener("click", onOutside, true);
    }
    function close(refocus) {
      if (drop.hidden) return;
      drop.hidden = true;
      clearTimeout(timer);
      if (list) list.remove();
      list = null;
      bell.setAttribute("aria-expanded", "false");
      document.removeEventListener("click", onOutside, true);
      if (refocus) bell.focus();
    }
    function onOutside(e) {
      var path = e.composedPath ? e.composedPath() : [];
      if (path.indexOf(self) === -1) close(false);
    }

    bell.addEventListener("click", function (e) { byKey = e.detail === 0; if (drop.hidden) open(); else close(true); });
    // The frame handles Escape itself while it has the focus; this covers the rest of the page.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drop.hidden) { e.stopPropagation(); close(true); }
    }, true);

    window.addEventListener("message", function (e) {
      // Only the two frames made here, from the brief's origin, are listened to.
      if (e.origin !== BRIEF) return;
      var d = e.data || {};
      if (badge && e.source === badge.contentWindow) {
        if (d.type !== "portal-notify") return;
        show(d.unread, d.latest);
        dropBadge();
      } else if (list && e.source === list.contentWindow) {
        if (d.type === "portal-notify:ready") {
          clearTimeout(timer);
          wait("");
          list.focus();
          list.contentWindow.postMessage({ type: "portal-notify:focus", ring: byKey }, BRIEF);
        } else if (d.type === "portal-notify") show(d.unread, "");
        else if (d.type === "portal-notify:close") close(d.refocus === true);
      }
    });
    refresh();
    setInterval(function () { if (!document.hidden) refresh(); }, 120000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) refresh(); });
    return { close: close };
  }

  // ---------- Ask the vault, in every app ----------
  //
  // A bubble bottom-right that frames Notes' chat (/embed/ask). The chat runs
  // entirely inside the frame on Notes' own origin, so every question goes to
  // Notes' /api/ask/* behind its own Access login: this script never sees a
  // question, an answer or a passage. Notes allows only https pages under
  // taylor-riley.com to frame that one path; anywhere else (a LAN IP, a
  // tailnet name) the bubble just opens Notes in a new tab.
  var NOTES = "https://notes.taylor-riley.com";
  var ASK_URL = NOTES + "/embed/ask";
  var CHAT_ICON = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" ' +
    'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
  var X_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" ' +
    'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M18 6 6 18M6 6l12 12"/></svg>';
  var ASK_CSS = [
    ":host{all:initial;position:fixed;right:max(18px,env(safe-area-inset-right));",
    // A page with a composer or tab bar down there sets --portal-ask-bottom to sit above it.
    "bottom:var(--portal-ask-bottom,max(18px,env(safe-area-inset-bottom)));z-index:2147482999;",
    "font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;",
    "font-size:14px;line-height:1.4;display:flex;flex-direction:column;align-items:flex-end;gap:12px;",
    "--bg:#ffffff;--fg:#30221c;--fg2:#51433e;--line:#e6d8c9;--shadow:0 2px 0 #30221c14,0 18px 40px -22px #30221c66;}",
    ":host([data-theme=dark]){--bg:#2a201b;--fg:#f4ebe0;--fg2:#d9cbbd;--line:#3d2f27;--shadow:0 2px 0 #00000040,0 18px 40px -20px #000000cc;}",
    "*{box-sizing:border-box;margin:0;padding:0;}",
    ":host([hidden]){display:none!important;}",
    // Small and quiet until wanted: it shares the corner with each page's own controls.
    ".fab{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;",
    "border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--fg2);cursor:pointer;",
    "box-shadow:0 1px 0 #30221c14,0 8px 18px -12px #30221c80;text-decoration:none;opacity:.86;",
    "transition:background .15s,color .15s,opacity .15s,transform .15s;}",
    ".fab svg{width:18px;height:18px;}",
    ".fab:hover,:host(.open) .fab{opacity:1;background:#f27040;color:#30221c;border-color:#f27040;}",
    ".fab:hover{transform:scale(1.06);}",
    ".menu{border:1px solid var(--line);background:var(--bg);color:var(--fg);border-radius:12px;padding:9px 14px;",
    "font:inherit;cursor:pointer;box-shadow:var(--shadow);white-space:nowrap;}",
    ".menu:hover,.menu:focus-visible{border-color:#f27040;outline:none;}",
    "@media (pointer:coarse){.fab{width:44px;height:44px;}}",
    "@media (prefers-reduced-motion:reduce){.fab{transition:none;}.fab:hover{transform:none;}}",
    ".fab:focus-visible{outline:2px solid #f27040;outline-offset:2px;}",
    ".panel{width:min(400px,calc(100vw - 36px));height:min(640px,76vh);border-radius:18px;overflow:hidden;",
    "border:1px solid var(--line);background:var(--bg);box-shadow:var(--shadow);position:relative;}",
    "iframe{width:100%;height:100%;border:0;display:block;background:transparent;}",
    ".fallback{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:10px;",
    "padding:28px;color:var(--fg2);background:var(--bg);text-align:center;}",
    ".fallback a{color:#3448b5;}",
    ":host([data-theme=dark]) .fallback a{color:#9fb0ff;}",
    "[hidden]{display:none!important;}",
    // Phones: the chat is a full-screen sheet with its own close button.
    "@media (max-width:720px){.panel{position:fixed;inset:0;width:100vw;height:100dvh;border-radius:0;border:0;}",
    ":host(.open) .fab{display:none;}",
    // Beside the app switcher there is a button in the top bar instead.
    ":host(.barred) .fab,:host(.barred) .menu{display:none;}}"
  ].join("");

  // Hidden everywhere at once: a cookie on the parent domain is the one store every app can read.
  function askHidden() {
    return /(?:^|;\s*)portal_ask=off(?:;|$)/.test(document.cookie);
  }
  function setAskHidden(off) {
    var site = /(^|\.)taylor-riley\.com$/.test(location.hostname) ? ";domain=taylor-riley.com" : "";
    document.cookie = "portal_ask=" + (off ? "off" : "") + ";path=/" + site +
      ";max-age=" + (off ? 31536000 : 0) + ";samesite=lax" + (location.protocol === "https:" ? ";secure" : "");
    window.dispatchEvent(new Event("portal-ask:visibility"));
  }

  var askCtl = null;

  /** Builds the bubble once. barred: the page has the top bar, whose Ask button replaces the bubble on phones. */
  function mountAsk(barred) {
    if (askCtl) { askCtl.show(); return askCtl; }
    var host = document.createElement("div");
    host.id = "portal-ask";
    if (barred) host.classList.add("barred");
    var paint = function () { host.setAttribute("data-theme", isLightPage() ? "light" : "dark"); };
    paint();
    // The page may paint after us (stylesheets, dark mode flips): read it again then.
    window.addEventListener("load", paint);
    setTimeout(paint, 400);
    if (window.matchMedia) {
      var amq = window.matchMedia("(prefers-color-scheme: light)");
      var later = function () { requestAnimationFrame(paint); };
      if (amq.addEventListener) amq.addEventListener("change", later);
      else if (amq.addListener) amq.addListener(later);
    }
    var root = host.attachShadow({ mode: "open" });
    var style = document.createElement("style");
    style.textContent = ASK_CSS;
    root.appendChild(style);

    var framable = location.protocol === "https:" &&
      (location.hostname === "taylor-riley.com" || /\.taylor-riley\.com$/.test(location.hostname));

    if (!framable) {
      var link = document.createElement("a");
      link.className = "fab";
      link.href = NOTES + "/";
      link.target = "_blank";
      link.rel = "noopener";
      link.title = "Ask the vault (opens Notes)";
      link.setAttribute("aria-label", "Ask the vault, opens Notes in a new tab");
      link.innerHTML = CHAT_ICON;
      root.appendChild(link);
      document.body.appendChild(host);
      askCtl = {
        show: function () { host.hidden = false; },
        toggle: function () { window.open(NOTES + "/", "_blank", "noopener"); }
      };
      window.addEventListener("portal-ask:visibility", function () { host.hidden = askHidden(); });
      return askCtl;
    }

    var panel = document.createElement("div");
    panel.className = "panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Ask the vault");
    panel.hidden = true;
    root.appendChild(panel);

    // Right-click the bubble to put it away; the app menu brings it back.
    var menu = document.createElement("button");
    menu.className = "menu";
    menu.type = "button";
    menu.textContent = "Hide Ask";
    menu.title = "Bring it back from the app menu, top left";
    menu.hidden = true;
    root.appendChild(menu);

    var fab = document.createElement("button");
    fab.className = "fab";
    fab.type = "button";
    fab.title = "Ask. Right-click to hide";
    fab.setAttribute("aria-label", "Ask the vault");
    fab.setAttribute("aria-expanded", "false");
    fab.innerHTML = CHAT_ICON;
    root.appendChild(fab);

    var frame = null, ready = false, timer = null;

    function showFallback() {
      if (ready || panel.querySelector(".fallback")) return;
      var fb = document.createElement("div");
      fb.className = "fallback";
      // The usual cause is an expired Notes login: Access cannot sign in
      // inside a frame, but a visit to Notes itself renews it.
      fb.innerHTML = "<p>Ask couldn\u2019t load here.</p>" +
        '<p><a href="' + NOTES + '/" target="_blank" rel="noopener">Open Notes</a> to sign in, then try again.</p>';
      panel.appendChild(fb);
    }

    function open() {
      if (!frame) {
        frame = document.createElement("iframe");
        frame.src = ASK_URL;
        frame.title = "Ask the vault";
        frame.setAttribute("allow", "clipboard-write");
        panel.appendChild(frame);
        timer = setTimeout(showFallback, 10000);
      } else if (ready) {
        frame.contentWindow.postMessage({ type: "portal-ask:focus" }, NOTES);
      }
      panel.hidden = false;
      host.classList.add("open");
      fab.innerHTML = X_ICON;
      fab.setAttribute("aria-expanded", "true");
    }

    function close() {
      panel.hidden = true;
      host.classList.remove("open");
      fab.innerHTML = CHAT_ICON;
      fab.setAttribute("aria-expanded", "false");
    }

    fab.addEventListener("click", function () { menu.hidden = true; if (panel.hidden) open(); else close(); });
    fab.addEventListener("contextmenu", function (e) {
      if (!panel.hidden) return;
      e.preventDefault();
      menu.hidden = !menu.hidden;
      if (!menu.hidden) menu.focus();
    });
    menu.addEventListener("click", function () { menu.hidden = true; setAskHidden(true); });
    menu.addEventListener("blur", function () { menu.hidden = true; });
    window.addEventListener("portal-ask:visibility", function () {
      host.hidden = askHidden();
      if (host.hidden) close();
    });

    window.addEventListener("message", function (e) {
      // Only the frame we made, from Notes' origin, is listened to.
      if (!frame || e.source !== frame.contentWindow || e.origin !== NOTES) return;
      var type = e.data && e.data.type;
      if (type === "portal-ask:ready") {
        ready = true;
        clearTimeout(timer);
        var fb = panel.querySelector(".fallback");
        if (fb) fb.remove();
      } else if (type === "portal-ask:close") {
        close();
        fab.focus();
      } else if (type === "portal-ask:open") {
        // Ask was told to go somewhere. Only ever to one of these apps, whatever the message says.
        var to;
        try { to = new URL(String(e.data.url)); } catch (err) { return; }
        if (to.protocol !== "https:" || !/\.taylor-riley\.com$/.test(to.hostname)) return;
        close();
        location.assign(to.href);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      menu.hidden = true;
      if (!panel.hidden) close();
    });

    document.body.appendChild(host);
    askCtl = {
      show: function () { host.hidden = false; },
      toggle: function () { host.hidden = false; if (panel.hidden) open(); else close(); }
    };
    return askCtl;
  }

  if (!customElements.get("portal-nav")) {
    customElements.define("portal-nav", PortalNav);
  }
})();
