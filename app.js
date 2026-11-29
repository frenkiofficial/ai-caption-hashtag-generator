// Built by @frenkiofficial — https://github.com/frenkiofficial
// NOTE: all shared content lives in CAPTION_DATA (data.js). This file only
// declares cg-* names, so the two classic scripts never collide in global scope.

var cgState = {
  platform: "instagram",
  tone: "playful",
  captions: [],
  hashtagSets: { niche: [], popular: [], branded: [] },
  favorites: []
};

var CG_FAV_KEY = "cg_favorites_v1";
var CG_FAV_MAX = 24;

function cgEl(id) {
  return document.getElementById(id);
}

function cgHash(str) {
  var h = 0;
  str = String(str || "");
  for (var i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function cgFillTemplate(str, ctx) {
  return String(str).replace(/\{(\w+)\}/g, function (m, key) {
    var v = ctx[key];
    return v === undefined || v === null || v === "" ? "" : String(v);
  });
}

function cgPick(arr, seed, offset) {
  if (!arr || !arr.length) return "";
  return arr[(cgHash(seed) + offset) % arr.length];
}

function cgPlatform(platformId) {
  var found = CAPTION_DATA.platforms.filter(function (p) { return p.id === platformId; })[0];
  return found || CAPTION_DATA.platforms[0];
}

function cgTopicWords(topic) {
  return String(topic || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(function (w) { return w.length > 2; });
}

function cgKeywordTags(topic) {
  var words = cgTopicWords(topic);
  var out = [];
  var seen = {};
  words.forEach(function (w) {
    Object.keys(CAPTION_DATA.keywordTags).forEach(function (key) {
      if (w.indexOf(key) !== -1 || key.indexOf(w) !== -1) {
        CAPTION_DATA.keywordTags[key].forEach(function (t) {
          if (!seen[t.tag]) { seen[t.tag] = true; out.push({ tag: t.tag, reach: t.reach, selected: true }); }
        });
      }
    });
  });
  return out;
}

function cgTopicBrandedTags(topic) {
  var words = cgTopicWords(topic).filter(function (w) {
    return ["with", "and", "the", "for", "new", "free", "how", "your", "our"].indexOf(w) === -1;
  });
  var picks = words.slice(0, 3);
  var out = [];
  if (picks.length >= 2) {
    var joined = picks.map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join("");
    out.push({ tag: joined, reach: 1200000, selected: true });
    out.push({ tag: picks[0].charAt(0).toUpperCase() + picks[0].slice(1) + picks[1].charAt(0).toUpperCase() + picks[1].slice(1), reach: 800000, selected: true });
  }
  if (picks.length >= 1) {
    out.push({ tag: picks[0].charAt(0).toUpperCase() + picks[0].slice(1) + "Lovers", reach: 1500000, selected: true });
  }
  return out;
}

// Pure: returns 3 caption variants for the given inputs.
function cgGenerateCaptions(topic, platformId, toneId, audience) {
  var cleanTopic = String(topic || "").trim();
  var cleanAudience = String(audience || "").trim() || "people who will love this";
  var tpl = CAPTION_DATA.templates[toneId] || CAPTION_DATA.templates.playful;
  var seed = cleanTopic + "|" + platformId + "|" + toneId + "|" + cleanAudience;
  var ctx = { topic: cleanTopic, audience: cleanAudience };
  var out = [];
  var v;
  for (v = 0; v < 3; v++) {
    var hook = cgFillTemplate(cgPick(tpl.hooks, seed, v), ctx);
    var body = cgFillTemplate(cgPick(tpl.bodies, seed, v + 3), ctx);
    var cta = cgFillTemplate(cgPick(tpl.ctas, seed, v + 6), ctx);
    var text = hook + "\n\n" + body + "\n\n" + cta;
    out.push({ hook: hook, body: body, cta: cta, text: text, chars: text.length });
  }
  return out;
}

// Pure: returns { niche, popular, branded } tag lists, each tag { tag, reach, selected }.
function cgBuildHashtagSets(topic, platformId) {
  var platform = cgPlatform(platformId);
  var words = cgTopicWords(topic);
  var seed = String(topic || "") + "|" + platformId;

  function score(tagObj) {
    var name = tagObj.tag.toLowerCase();
    var s = 0;
    words.forEach(function (w) { if (name.indexOf(w) !== -1) s += 2; });
    return s;
  }
  function pickTop(list, count, offset) {
    var sorted = list.slice().sort(function (a, b) {
      var d = score(b) - score(a);
      if (d !== 0) return d;
      return (cgHash(a.tag + seed) - cgHash(b.tag + seed));
    });
    var rotated = sorted.slice();
    var shift = cgHash(seed + offset) % Math.max(1, sorted.length - count + 1);
    rotated = sorted.slice(shift).concat(sorted.slice(0, shift));
    return rotated.slice(0, count).map(function (t) {
      return { tag: t.tag, reach: t.reach, selected: true };
    });
  }

  var niche = cgKeywordTags(topic);
  var seenNiche = {};
  niche.forEach(function (t) { seenNiche[t.tag] = true; });
  pickTop(platform.hashtags.niche, 6, "n").forEach(function (t) {
    if (!seenNiche[t.tag]) { seenNiche[t.tag] = true; niche.push(t); }
  });
  niche = niche.slice(0, 8);

  var popular = pickTop(platform.hashtags.popular, 6, "p");
  var branded = cgTopicBrandedTags(topic);
  var seenBranded = {};
  branded.forEach(function (t) { seenBranded[t.tag] = true; });
  pickTop(platform.hashtags.branded, 4, "b").forEach(function (t) {
    if (!seenBranded[t.tag]) { seenBranded[t.tag] = true; branded.push(t); }
  });
  branded = branded.slice(0, 6);

  return { niche: niche, popular: popular, branded: branded };
}

function cgTotalReach(sets) {
  var total = 0;
  ["niche", "popular", "branded"].forEach(function (group) {
    (sets[group] || []).forEach(function (t) {
      if (t.selected) total += t.reach || 0;
    });
  });
  return total;
}

function cgSelectedCount(sets) {
  var n = 0;
  ["niche", "popular", "branded"].forEach(function (group) {
    (sets[group] || []).forEach(function (t) { if (t.selected) n++; });
  });
  return n;
}

function cgFormatNumber(n) {
  if (n >= 1000000000) return (n / 1000000000).toFixed(1).replace(/\.0$/, "") + "B";
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
}

function cgReadForm() {
  return {
    topic: cgEl("cgTopic").value.trim(),
    platform: cgState.platform,
    tone: cgState.tone,
    audience: cgEl("cgAudience").value.trim()
  };
}

function cgSetPlatform(platformId) {
  cgState.platform = platformId;
  Array.prototype.forEach.call(document.querySelectorAll(".platform-pill"), function (b) {
    b.classList.toggle("active", b.getAttribute("data-platform") === platformId);
  });
  var platform = cgPlatform(platformId);
  cgEl("cgPlatformHint").textContent = "Recommended max: " + platform.charLimit.toLocaleString() +
    " characters · Best times: " + platform.bestTimes[0] + " and " + platform.bestTimes[1] + ".";
}

function cgSetTone(toneId) {
  cgState.tone = toneId;
  Array.prototype.forEach.call(document.querySelectorAll(".tone-pill"), function (b) {
    b.classList.toggle("active", b.getAttribute("data-tone") === toneId);
  });
}

function cgRenderCaptions() {
  var box = cgEl("cgCaptions");
  box.innerHTML = "";
  var platform = cgPlatform(cgState.platform);
  if (!cgState.captions.length) {
    var empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "Your captions will appear here. Fill in the topic on the left and press Generate.";
    box.appendChild(empty);
    return;
  }
  cgState.captions.forEach(function (cap, idx) {
    var card = document.createElement("article");
    card.className = "caption-card";

    var head = document.createElement("div");
    head.className = "caption-head";
    var title = document.createElement("h3");
    title.textContent = "Option " + (idx + 1);
    var meta = document.createElement("span");
    meta.className = "char-count";
    meta.textContent = cap.chars + " characters";
    if (cap.chars > platform.charLimit) {
      meta.textContent += " · over the " + platform.charLimit.toLocaleString() + " recommended max";
      meta.classList.add("over");
    }
    head.appendChild(title);
    head.appendChild(meta);
    card.appendChild(head);

    var text = document.createElement("p");
    text.className = "caption-text";
    text.textContent = cap.text;
    card.appendChild(text);

    var actions = document.createElement("div");
    actions.className = "caption-actions";
    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn small";
    copyBtn.textContent = "Copy caption";
    copyBtn.addEventListener("click", function () { cgCopyText(cap.text, copyBtn); });
    var saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn small ghost";
    saveBtn.textContent = "Save to favorites";
    saveBtn.addEventListener("click", function () {
      cgSaveFavorite(cap);
      saveBtn.textContent = "Saved ✓";
      saveBtn.disabled = true;
    });
    actions.appendChild(copyBtn);
    actions.appendChild(saveBtn);
    card.appendChild(actions);
    box.appendChild(card);
  });
}

function cgRenderHashtags() {
  var groups = [
    { id: "niche", label: "Niche", note: "Smaller, focused tags — your best shot at being seen by the right people." },
    { id: "popular", label: "Popular", note: "Big tags with huge reach — lots of competition, but worth a few spots." },
    { id: "branded", label: "Branded", note: "Tags built from your topic — they help people find everything you post." }
  ];
  groups.forEach(function (g) {
    var box = cgEl("cgTags" + g.id.charAt(0).toUpperCase() + g.id.slice(1));
    box.innerHTML = "";
    (cgState.hashtagSets[g.id] || []).forEach(function (t) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tag-chip" + (t.selected ? " active" : "");
      chip.textContent = "#" + t.tag + " · " + cgFormatNumber(t.reach);
      chip.title = "Estimated reach: " + t.reach.toLocaleString();
      chip.setAttribute("aria-pressed", t.selected ? "true" : "false");
      chip.addEventListener("click", function () {
        t.selected = !t.selected;
        cgRenderHashtags();
      });
      box.appendChild(chip);
    });
  });
  cgEl("cgTagCount").textContent = cgSelectedCount(cgState.hashtagSets) + " tags selected";
  cgEl("cgReachTotal").textContent = "Est. reach: " + cgFormatNumber(cgTotalReach(cgState.hashtagSets));
  cgEl("cgHashtagEmpty").style.display =
    cgSelectedCount(cgState.hashtagSets) ? "none" : "block";
}

function cgRenderTiming() {
  var platform = cgPlatform(cgState.platform);
  cgEl("cgBestTime").textContent = platform.bestTimes.join(" · ");
  cgEl("cgTip").textContent = platform.tip;
}

function cgCopyText(text, btn) {
  function done() {
    if (!btn) return;
    var old = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(function () { btn.textContent = old; }, 1500);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () { cgCopyFallback(text, done); });
  } else {
    cgCopyFallback(text, done);
  }
}

function cgCopyFallback(text, done) {
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  done();
}

function cgLoadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(CG_FAV_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function cgSaveFavorite(cap) {
  var list = cgLoadFavorites();
  list.unshift({
    ts: Date.now(),
    topic: cgEl("cgTopic").value.trim(),
    platform: cgState.platform,
    tone: cgState.tone,
    text: cap.text
  });
  if (list.length > CG_FAV_MAX) list = list.slice(0, CG_FAV_MAX);
  try { localStorage.setItem(CG_FAV_KEY, JSON.stringify(list)); } catch (e) {}
  cgRenderFavorites();
}

function cgRenderFavorites() {
  var list = cgLoadFavorites();
  var box = cgEl("cgFavorites");
  box.innerHTML = "";
  cgEl("cgFavEmpty").style.display = list.length ? "none" : "block";
  list.forEach(function (fav, idx) {
    var item = document.createElement("article");
    item.className = "fav-item";
    var meta = document.createElement("div");
    meta.className = "fav-meta";
    var platform = cgPlatform(fav.platform);
    meta.textContent = (fav.topic || "Caption") + " · " + platform.label + " · " +
      new Date(fav.ts).toLocaleDateString();
    var text = document.createElement("p");
    text.className = "fav-text";
    text.textContent = fav.text;
    var actions = document.createElement("div");
    actions.className = "caption-actions";
    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn small";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", function () { cgCopyText(fav.text, copyBtn); });
    var removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn small ghost";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      var l = cgLoadFavorites();
      l.splice(idx, 1);
      try { localStorage.setItem(CG_FAV_KEY, JSON.stringify(l)); } catch (e) {}
      cgRenderFavorites();
    });
    actions.appendChild(copyBtn);
    actions.appendChild(removeBtn);
    item.appendChild(meta);
    item.appendChild(text);
    item.appendChild(actions);
    box.appendChild(item);
  });
}

function cgGenerate() {
  var form = cgReadForm();
  if (!form.topic) {
    cgEl("cgTopic").focus();
    cgEl("cgTopicError").textContent = "Please describe your post first — a product, a topic, anything.";
    return;
  }
  cgEl("cgTopicError").textContent = "";
  cgState.captions = cgGenerateCaptions(form.topic, form.platform, form.tone, form.audience);
  cgState.hashtagSets = cgBuildHashtagSets(form.topic, form.platform);
  cgRenderCaptions();
  cgRenderHashtags();
  cgRenderTiming();
}

function cgSurpriseMe() {
  var samples = CAPTION_DATA.sampleTopics;
  var idx = Math.floor(Math.random() * samples.length);
  var s = samples[idx];
  cgEl("cgTopic").value = s.topic;
  cgEl("cgAudience").value = s.audience;
  cgSetPlatform(s.platform);
  cgSetTone(s.tone);
  cgGenerate();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function cgInit() {
  Array.prototype.forEach.call(document.querySelectorAll(".platform-pill"), function (b) {
    b.addEventListener("click", function () { cgSetPlatform(b.getAttribute("data-platform")); });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".tone-pill"), function (b) {
    b.addEventListener("click", function () { cgSetTone(b.getAttribute("data-tone")); });
  });
  cgSetPlatform(cgState.platform);
  cgSetTone(cgState.tone);

  cgEl("cgGenerate").addEventListener("click", cgGenerate);
  cgEl("cgSurprise").addEventListener("click", cgSurpriseMe);
  cgEl("cgClear").addEventListener("click", function () {
    cgEl("cgTopic").value = "";
    cgEl("cgAudience").value = "";
    cgEl("cgTopicError").textContent = "";
    cgState.captions = [];
    cgState.hashtagSets = { niche: [], popular: [], branded: [] };
    cgRenderCaptions();
    cgRenderHashtags();
    cgRenderTiming();
  });
  cgEl("cgCopyTags").addEventListener("click", function () {
    var tags = [];
    ["niche", "popular", "branded"].forEach(function (g) {
      (cgState.hashtagSets[g] || []).forEach(function (t) {
        if (t.selected) tags.push("#" + t.tag);
      });
    });
    if (tags.length) cgCopyText(tags.join(" "), cgEl("cgCopyTags"));
  });
  cgEl("cgClearFavs").addEventListener("click", function () {
    try { localStorage.removeItem(CG_FAV_KEY); } catch (e) {}
    cgRenderFavorites();
  });

  cgRenderCaptions();
  cgRenderHashtags();
  cgRenderTiming();
  cgRenderFavorites();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", cgInit);
} else {
  cgInit();
}

// Exposed for tests / console use (no global name collisions).
globalThis.CaptionGenerator = {
  generateCaptions: cgGenerateCaptions,
  buildHashtagSets: cgBuildHashtagSets,
  totalReach: cgTotalReach,
  selectedCount: cgSelectedCount,
  formatNumber: cgFormatNumber
};
