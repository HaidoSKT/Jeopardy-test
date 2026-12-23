// Edit GAME_DATA below to update titles, timers, categories, questions, choices, and answer keys.
// Keep commas, quotes, and brackets balanced; wrap **bold text** in double asterisks.
// Lines starting with "* " inside backticks become bullet items. answer uses the choice letter ("A" to "J").
const GAME_DATA = {
  title: "Round 2",
  timerByPoints: { 100: 60, 200: 120, 300: 180, 500: 240, 1000: 300 },
  categories: [
    {
      name: "Financial Accounting",
      clues: [
        { points: 100, questions: [
          { question: "An organisation restores its petty cash balance to $250 at the end of each month. During October, the total expenditure column in the petty cash records was calculated as being $210, and the imprest was restored by this amount. The analysis columns posted manually to the general ledger totalled only $200. Which one of the following would this error cause?", choices: ["A suspense account with a $10 balance on the debit side", "A suspense account with a $10 balance on the credit side", "No posting to the suspense account", "The petty cash balance being $10 lower than it should be"], answer: "A" },
        ] },
        { points: 200, questions: [
          { question: "An organisation's year end is 30 September. On 1 January 20X6 the organisation took out a loan of $100,000 with annual interest of 12%. The interest is payable in equal installments on the first day of April, July, October and January in arrears. How much should be charged to the statement of profit or loss (SPL) for the year ended 30 September 20X6, and how much should be accrued on the statement of financial position (SOFP)?", choices: ["SPL: $12,000; SOFP: $3,000", "SPL: $9,000; SOFP: $3,000", "SPL: $9,000; SOFP: NIL", "SPL: $6,000; SOFP: $3,000"], answer: "B" },
        ] },
        { points: 300, questions: [
          { question: "IAS 2 Inventories defines the items that may be included in computing the cost of an inventory of finished goods manufactured by a business. Which one of the following lists consists only of items which may be included in the cost of inventories, according to IAS 2?", choices: ["Supervisor's wages, carriage inwards, carriage outwards, raw materials", "Raw materials, carriage inwards, costs of storage of finished goods, plant depreciation", "Plant depreciation, carriage inwards, raw materials, supervisor's wages", "Carriage outwards, raw materials, supervisor's wages, plant depreciation"], answer: "C" },
        ] },
        { points: 500, questions: [
          { question: "A business pays its employees every Friday. At the financial year-end on **31 December 2026**, total wages paid in cash during the year were **$48,000**. However, **$3,500** of wages earned by employees in the last week of December will not be paid until 4 January 2027. What is the **wages expense** in the income statement for 2026, and how is the **$3,500** shown on the statement of financial position?", choices: ["Expense: $44,500 | Current asset: $3,500", "Expense: $44,500 | Current liability: $3,500", "Expense: $48,000 | Current liability: $3,500", "Expense: $51,500 | Current asset: $3,500", "Expense: $51,500 | Current liability: $3,500", "Expense: $51,500 | Non-current liability: $3,500", "Expense: $48,000 | No balance sheet entry"], answer: "E", timerSeconds: 210 },
        ] },
        { points: 1000, questions: [
          { question: `For the year ended 31 December 2026, Meridian Corp. reported Net Profit of $80,000. Additional information:

* Depreciation expense: $15,000
* Gain on disposal of machinery: $5,000
* Trade receivables increased by $12,000
* Inventory decreased by $8,000
* Trade payables increased by $6,000

What is Meridian Corp.'s Net Cash from Operating Activities?`, choices: ["$72,000", "$76,000", "$80,000", "$84,000", "$88,000", "$92,000", "$96,000", "$100,000", "$102,000", "$106,000"], answer: "F" },
        ] }
      ]
    },
    {
      name: "Management Accounting",
      clues: [
        { points: 100, questions: [
          { question: "Which of the following correctly describes the word \"information\" in a management accounting system?", choices: ["Raw facts, numbers, and symbols recorded before processing", "Data that has been processed into a form meaningful to the recipient for decision making", "Hardware and software used to drive a database system", "Financial records required by law for external stakeholders"], answer: "B" },
        ] },
        { points: 200, questions: [
          { question: "Consider the following two statements: (1) Information for decision making should incorporate uncertainty in some way. (2) The data used to prepare financial accounts and management accounts are always completely different. Which of the following is correct?", choices: ["(1) is true and (2) is false", "(2) is true and (1) is false", "Both are true", "Both are false"], answer: "A" },
        ] },
        { points: 300, questions: [
          { question: "The purchase price of an inventory item is $42 per unit. In each three-month period the usage of the item is 2,000 units. The annual holding cost associated with one unit is 5% of its purchase price. The EOQ (Economic Order Quantity) is 185 units. What is the cost of placing an order (to 2 decimal places)?", choices: ["$17.97", "$89.84", "$8.98", "$35.94", "$4.49"], answer: "E" },
        ] },
        { points: 500, questions: [
          { question: "KL currently pays its direct production workers on a time basis at a rate of $6.50 per hour. In an effort to improve productivity, the company is introducing a bonus based on (time taken/time allowed) x time saved x rate per hour. The standard time allowed for a worker in the Assembly Department to perform this particular operation once has been agreed at 37.5 minutes. In the first week of the scheme's operation, one employee worked for a total of 44 hours and performed 94 operations. What are the gross wages for this employee based on a time rate of $6.50 per hour plus the productivity bonus based on (time taken/time allowed) x time saved x rate per hour, to 2 decimal places?", choices: ["$381.88", "$333.94", "$357.80", "$414.01", "$286.00", "$977.60", "$453.68"], answer: "C" },
        ] },
        { points: 1000, questions: [
          { question: "Regression analysis is being used to find the line of best fit (y = a + bx) from five pairs of data. The calculations have produced the following information: Σx = 129, Σy = 890, Σxy = 23,091, Σx² = 3,433, and Σy² = 29,929. What is the value of 'a' in the equation for the line of best fit (to the nearest whole number)?", choices: ["152", "172", "210", "157", "184", "177", "245", "114", "204", "146"], answer: "J" },
        ] }
      ]
    },
    {
      name: "Business Management",
      clues: [
        { points: 100, questions: [
          { question: "In a small company, one clerk orders goods, receives them, records the supplier invoices and authorises the payments. What is the main internal control weakness, and why does it matter?", choices: ["Lack of physical security over inventory", "Absence of an internal audit department", "No authorisation limits on purchases", "Lack of segregation of duties, which increases the risk of fraud and undetected error", "Poor budgetary control", "A weak external audit", "No arithmetic checks on invoices"], answer: "D" },
        ] },
        { points: 200, questions: [
          { question: "Directors of a listed company are paid a bonus based only on annual profit. To hit their targets, they cut research and training spending, and long-term growth suffers. Which problem does this show, and what is the best remedy?", choices: ["Information asymmetry, Increase the fixed basic salary", "Short-termism, Increase the annual cash bonus", "Short-termism, Remove performance-related pay completely", "Insider dealing, Ban directors from holding shares", "Free-rider problem, Appoint more executive directors", "Short-termism (an agency conflict), Link part of pay to long-term performance, for example shares that vest over several years", "Window dressing, Shorten the financial year"], answer: "F" },
        ] },
        { points: 300, questions: [
          { question: "Mia and Raj do the same job, work the same hours and perform equally well. Mia learns that Raj is paid 20% more. She becomes resentful and starts working less hard. Which theory explains this, and what is the best management response?", choices: ["Expectancy theory (the valence of pay is low), Offer a larger bonus", "Equity theory, Review pay structures and address unjustified pay gaps transparently", "Herzberg's two-factor theory, Redesign Mia's role to add greater responsibility", "Equity theory, Forbid staff from discussing their salaries with colleagues", "Maslow's hierarchy of needs, Organise more social team-building events", "McClelland's acquired needs theory, Assign Mia to lead a high-profile project", "McGregor's Theory X, Increase direct supervision to enforce higher output"], answer: "B" },
        ] },
        { points: 500, questions: [
          { question: "An organisation has 5 management layers and a span of control of 6, giving 1,296 employees on the bottom layer. It wants to flatten to 4 layers, keeping the same top manager and the same 1,296 bottom-layer employees, with an equal span at every level. What span of control is needed, and what is the main risk?", choices: ["6, Managers overloaded, less control over staff", "8, Longer communication chains", "About 9, Managers overloaded, less control over staff", "About 11, Longer communication chains", "About 11, Managers overloaded, less control over staff", "14, Slower decision making", "18, Higher recruitment costs"], answer: "E" },
        ] },
        { points: 1000, questions: [
          { question: `A company is introducing a new accounting system. The directors:

* (i) explain to staff why the old system is no longer suitable,
* (ii) train staff on the new system, and
* (iii) update procedures and reward systems so the new way of working becomes standard.

Which stages of Lewin's model do (i), (ii) and (iii) match, in order?`, choices: ["Change, Unfreeze, Refreeze", "Unfreeze, Refreeze, Change", "Refreeze, Change, Unfreeze", "Unfreeze, Change, Refreeze", "Change, Refreeze, Unfreeze", "Unfreeze, Change, Unfreeze", "Refreeze, Unfreeze, Change"], answer: "D" },
        ] }
      ]
    },
    {
      name: "Economics",
      clues: [
        { points: 100, questions: [
          { question: "When you compare the price of a laptop ($800) to a phone ($400), money is acting as a:", choices: ["Store of value", "Factor of production", "Standard of deferred payment", "Measure of value"], answer: "D" },
        ] },
        { points: 200, questions: [
          { question: "If a government sets a binding price ceiling (maximum price) below the market equilibrium price for rice, the immediate result will be a:", choices: ["Surplus (excess supply)", "Shortage (excess demand)", "Rightward shift in supply", "Elimination of all trading", "It will fall to zero"], answer: "B" },
        ] },
        { points: 300, questions: [
          { question: "When the market price of coffee beans rises from $4.00 to $5.00 per kg (a 25% increase), farmers increase the quantity supplied from 200 kg to 240 kg (a 20% increase). What is the Price Elasticity of Supply (PES), and how is supply classified?", choices: ["PES = +0.5 (price inelastic)", "PES = +0.8 (price inelastic)", "PES = +1.0 (unit elastic)", "PES = +1.25 (price elastic)", "PES = ∞ (perfectly elastic)"], answer: "B" },
        ] },
        { points: 500, questions: [
          { question: "If the **Indonesian Rupiah (IDR) depreciates** against the US Dollar (for example, moving from Rp 15,000/$1 to Rp 16,000/$1), what happens to the **price of Indonesian exports in USD** and the **price of US imports in IDR?**", choices: ["Exports become more expensive; imports become cheaper", "Exports become cheaper; import prices are unchanged", "Both exports and imports become cheaper", "Both exports and imports become more expensive", "Export prices are unchanged; imports become cheaper", "Exports become cheaper; imports become more expensive", "Neither changes because trade is fixed"], answer: "F" },
        ] },
        { points: 1000, questions: [
          { question: "To curb rising demand-pull inflation without directly altering government tax rates or public spending, which action would a central bank most likely take?", choices: ["Increase the benchmark policy interest rate", "Reduce the standard rate of value-added tax", "Lower the statutory reserve requirement for commercial banks", "Purchase government bonds on the open market", "Increase government infrastructure spending to boost aggregate demand", "Print additional currency to expand the money supply", "Cut the central bank's discount rate to encourage commercial borrowing"], answer: "A", timerSeconds: 240 },
        ] }
      ]
    }
  ]
};

(function () {
  "use strict";

  var STATE_KEY = "jeopardy-board-state-v2";
  var PREFS_KEY = "jeopardy-board-prefs-v1";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var SCREENS = ["screen-title", "screen-intro", "screen-board", "screen-clue", "screen-done", "screen-error"];
  var SCREEN_FOCUS_TARGETS = {
    "screen-title": "title-text",
    "screen-intro": "intro-cat",
    "screen-board": "board-heading",
    "screen-clue": "clue-points",
    "screen-done": "done-heading",
    "screen-error": "error-heading"
  };

  function $(id) { return document.getElementById(id); }

  function announce(msg) {
    var el = $("sr-announce");
    if (!el) return;
    el.textContent = "";
    requestAnimationFrame(function () { el.textContent = msg; });
  }

  function makeIcon(kind) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var path = document.createElementNS(SVG_NS, "path");
    if (kind === "check") path.setAttribute("d", "M20 6L9 17l-5-5");
    else if (kind === "cross") path.setAttribute("d", "M18 6L6 18M6 6l12 12");
    else path.setAttribute("d", "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z");
    svg.appendChild(path);
    return svg;
  }

  function formatPts(n) {
    return Number(n).toLocaleString("en-US");
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function isCompactMotion() {
    return !!(window.matchMedia && window.matchMedia("(max-width: 859px), (hover: none) and (pointer: coarse)").matches);
  }

  function restartAnim(el, cls) {
    if (!el || prefersReducedMotion()) return;
    if (cls) el.classList.remove(cls);
    else el.style.animation = "none";
    void el.offsetWidth;
    if (cls) el.classList.add(cls);
    else el.style.animation = "";
  }

  function validateGameData(data) {
    if (!data || typeof data !== "object") return "GAME_DATA object is missing.";
    if (!Array.isArray(data.categories) || data.categories.length === 0) return "No categories are defined in GAME_DATA.";
    for (var ci = 0; ci < data.categories.length; ci++) {
      var cat = data.categories[ci];
      if (!cat || typeof cat.name !== "string" || !cat.name.trim()) return "Category " + (ci + 1) + " is missing a name.";
      if (!Array.isArray(cat.clues) || cat.clues.length === 0) return "Category \"" + cat.name + "\" has no clues.";
      for (var ri = 0; ri < cat.clues.length; ri++) {
        var clue = cat.clues[ri];
        if (!clue || typeof clue.points !== "number" || !Array.isArray(clue.questions) || clue.questions.length === 0) {
          return "Category \"" + cat.name + "\" has an invalid clue at row " + (ri + 1) + ".";
        }
      }
    }
    return null;
  }

  function show(id, moveFocus, skipAnim) {
    var activeNode = null;
    SCREENS.forEach(function (s) {
      var node = $(s);
      if (!node) return;
      var isActive = s === id;
      node.hidden = !isActive;
      if (isActive) activeNode = node;
    });
    if (activeNode && moveFocus !== false && !skipAnim && !prefersReducedMotion()) {
      restartAnim(activeNode);
    }
    syncHeader(id);
    if (moveFocus !== false && SCREEN_FOCUS_TARGETS[id]) {
      var target = $(SCREEN_FOCUS_TARGETS[id]);
      if (target && typeof target.focus === "function") {
        try { target.focus({ preventScroll: true }); } catch (e) { }
      }
    }
  }

  function syncHeader(activeId) {
    var onTitle = activeId === "screen-title";
    var onClue = activeId === "screen-clue";
    var onError = activeId === "screen-error";
    $("bar-context").hidden = !onTitle;
    $("btn-home").hidden = onTitle || onClue || onError;
    $("btn-leave").hidden = !onClue;
    $("btn-pause").hidden = !(onClue && started && cur && !cur.resolved && typeof remaining === "number" && remaining > 0);
  }

  $("btn-reload").addEventListener("click", function () { window.location.reload(); });

  var validationError = validateGameData(typeof GAME_DATA !== "undefined" ? GAME_DATA : null);
  if (validationError) {
    $("error-msg").textContent = validationError + " Fix script.js and reload the page.";
    show("screen-error", false);
    return;
  }

  var cats = GAME_DATA.categories;
  var titleText = GAME_DATA.title || "Jeopardy Board";
  document.title = titleText + " - Jeopardy Quiz Board";
  $("btn-home").textContent = titleText;

  var signature = JSON.stringify(cats.map(function (c) {
    return [c.name, c.clues.map(function (k) {
      return [k.points, k.questions.map(function (q) { return [q.question, q.answer]; })];
    })];
  }));

  // Preferences live separately so resetting board progress keeps theme and mute choices.
  var prefs = { theme: "light", muted: false };
  function loadPrefs() {
    try {
      var raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (!d || typeof d !== "object") return;
      // Migrate legacy theme keys to dark/light.
      if (d.theme === "dark" || d.theme === "light") prefs.theme = d.theme;
      else if (d.theme === "mocha") prefs.theme = "dark";
      else if (d.theme === "latte") prefs.theme = "light";
      if (typeof d.muted === "boolean") prefs.muted = d.muted;
    } catch (e) { }
  }
  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) { }
  }
  loadPrefs();

  function applyTheme(announceChange) {
    var isDark = prefs.theme === "dark";
    document.documentElement.dataset.theme = prefs.theme;
    var btn = $("btn-theme");
    btn.classList.toggle("alt-on", isDark);
    btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    var label = isDark ? "Switch to light theme" : "Switch to dark theme";
    btn.setAttribute("aria-label", label);
    btn.title = label;
    if (announceChange) announce(isDark ? "Dark theme enabled." : "Light theme enabled.");
  }

  function applyMute(announceChange) {
    var btn = $("btn-mute");
    btn.classList.toggle("alt-on", prefs.muted);
    btn.setAttribute("aria-pressed", prefs.muted ? "true" : "false");
    var label = prefs.muted ? "Unmute sound effects" : "Mute sound effects";
    btn.setAttribute("aria-label", label);
    btn.title = label;
    if (announceChange) announce(prefs.muted ? "Sound muted." : "Sound enabled.");
  }

  applyTheme(false);
  applyMute(false);

  $("btn-theme").addEventListener("click", function () {
    prefs.theme = prefs.theme === "dark" ? "light" : "dark";
    savePrefs();
    applyTheme(true);
  });

  $("btn-mute").addEventListener("click", function () {
    prefs.muted = !prefs.muted;
    savePrefs();
    applyMute(true);
  });

  // Full screen toggle
  var fullBtn = $("btn-full");
  function updateFullLabel() {
    var fs = !!document.fullscreenElement;
    fullBtn.classList.toggle("alt-on", fs);
    fullBtn.setAttribute("aria-pressed", fs ? "true" : "false");
    var label = fs ? "Exit full screen" : "Enter full screen";
    fullBtn.setAttribute("aria-label", label);
    fullBtn.title = label;
  }
  fullBtn.addEventListener("click", function () {
    try {
      var p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
      if (p && p.catch) p.catch(function () { });
    } catch (e) { }
  });
  document.addEventListener("fullscreenchange", updateFullLabel);

  // Audio feedback via Web Audio API
  var actx = null;
  function initAudio() {
    try {
      if (!actx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) actx = new AC();
      }
      if (actx && actx.state === "suspended") actx.resume();
    } catch (e) { actx = null; }
  }
  document.addEventListener("pointerdown", initAudio, true);
  document.addEventListener("keydown", initAudio, true);

  function tone(freq, type, start, dur, vol) {
    if (prefs.muted) return;
    try {
      if (!actx) return;
      var t = actx.currentTime + start;
      var o = actx.createOscillator();
      var g = actx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(actx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch (e) { }
  }
  function playCorrect() { tone(523.25, "sine", 0, 0.14, 0.16); tone(659.25, "triangle", 0.1, 0.24, 0.14); }
  function playWrong() { tone(220, "triangle", 0, 0.16, 0.15); tone(185, "triangle", 0.14, 0.22, 0.14); }
  function playWarn() { tone(520, "triangle", 0, 0.12, 0.18); }
  function playTick() { tone(1100, "sine", 0, 0.045, 0.12); }
  function playTimeUp() { tone(330, "triangle", 0, 0.18, 0.14); tone(293.66, "triangle", 0.22, 0.18, 0.14); tone(246.94, "triangle", 0.44, 0.28, 0.14); }

  // Game progress state
  var shown = [];
  var outcomes = [];

  function resetState() {
    shown = cats.map(function (c) { return c.clues.map(function () { return []; }); });
    outcomes = cats.map(function (c) { return c.clues.map(function () { return []; }); });
  }

  function pool(c, r) {
    var out = [];
    var n = cats[c].clues[r].questions.length;
    for (var i = 0; i < n; i++) {
      if (shown[c][r].indexOf(i) < 0) out.push(i);
    }
    return out;
  }

  function allSold() {
    return cats.every(function (c, ci) {
      return c.clues.every(function (k, r) { return pool(ci, r).length === 0; });
    });
  }

  function anyShown() {
    return shown.some(function (col) {
      return col.some(function (a) { return a.length > 0; });
    });
  }

  function computeStats() {
    var score = 0;
    var maxScore = 0;
    var totalClues = 0;
    var played = 0;
    var correct = 0;
    var wrong = 0;
    var revealed = 0;
    var byCategory = [];

    cats.forEach(function (c, ci) {
      var catScore = 0;
      var catMax = 0;
      var catTotal = 0;
      var catPlayed = 0;
      var catCorrect = 0;

      c.clues.forEach(function (k, r) {
        var qCount = k.questions.length;
        catTotal += qCount;
        catMax += k.points * qCount;
        totalClues += qCount;
        maxScore += k.points * qCount;

        var list = outcomes[ci][r];
        played += list.length;
        catPlayed += list.length;
        list.forEach(function (o) {
          var earned = typeof o.pointsEarned === "number" ? o.pointsEarned : 0;
          score += earned;
          catScore += earned;
          if (o.status === "correct") { correct++; catCorrect++; }
          else if (o.status === "wrong") wrong++;
          else if (o.status === "revealed") revealed++;
        });
      });

      byCategory.push({
        name: c.name,
        score: catScore,
        maxScore: catMax,
        played: catPlayed,
        total: catTotal,
        correct: catCorrect
      });
    });

    return {
      score: score,
      maxScore: maxScore,
      totalClues: totalClues,
      played: played,
      correct: correct,
      wrong: wrong,
      revealed: revealed,
      byCategory: byCategory
    };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({
        signature: signature,
        shown: shown,
        outcomes: outcomes
      }));
    } catch (e) { }
  }

  function clearProgress() {
    try { localStorage.removeItem(STATE_KEY); } catch (e) { }
  }

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (!d || d.signature !== signature || !Array.isArray(d.shown)) return;
      cats.forEach(function (c, ci) {
        c.clues.forEach(function (k, r) {
          var a = d.shown[ci] && d.shown[ci][r];
          if (Array.isArray(a)) {
            a.forEach(function (i) {
              if (typeof i === "number" && i >= 0 && i < k.questions.length && shown[ci][r].indexOf(i) < 0) {
                shown[ci][r].push(i);
              }
            });
          }
          var oList = d.outcomes && d.outcomes[ci] && d.outcomes[ci][r];
          if (Array.isArray(oList)) {
            oList.forEach(function (o) {
              if (!o || typeof o !== "object") return;
              if (typeof o.qi !== "number" || o.qi < 0 || o.qi >= k.questions.length) return;
              if (o.status !== "correct" && o.status !== "wrong" && o.status !== "revealed") return;
              var q = k.questions[o.qi];
              var sel = (typeof o.selectedIndex === "number" && o.selectedIndex >= 0 && o.selectedIndex < q.choices.length) ? o.selectedIndex : null;
              var earned = typeof o.pointsEarned === "number" ? o.pointsEarned : (o.status === "correct" ? k.points : 0);
              var exists = outcomes[ci][r].some(function (x) { return x.qi === o.qi; });
              if (!exists) {
                outcomes[ci][r].push({ qi: o.qi, status: o.status, selectedIndex: sel, pointsEarned: earned });
              }
            });
          }
        });
      });
    } catch (e) { }
  }

  function recordOutcome(c, r, qi, status, selectedIndex, pointsEarned) {
    if (shown[c][r].indexOf(qi) < 0) shown[c][r].push(qi);
    var existing = outcomes[c][r].findIndex(function (x) { return x.qi === qi; });
    var entry = {
      qi: qi,
      status: status,
      selectedIndex: (typeof selectedIndex === "number" && selectedIndex >= 0) ? selectedIndex : null,
      pointsEarned: pointsEarned
    };
    if (existing >= 0) outcomes[c][r][existing] = entry;
    else outcomes[c][r].push(entry);
    saveProgress();
  }

  resetState();
  loadProgress();

  // Accessible confirmation dialog with focus trap and focus restoration
  var dialogEl = $("dialog");
  var dialogYesCb = null;
  var dialogNoCb = null;
  var dialogTrigger = null;
  var releaseTrap = null;

  function trapFocus(modal, onClose) {
    var focusable = modal.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])');
    if (focusable.length === 0) return function () { };
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    function onKeydown(e) {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); onClose(); return; }
      if (e.key !== "Tab") return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    modal.addEventListener("keydown", onKeydown);
    first.focus();
    return function () { modal.removeEventListener("keydown", onKeydown); };
  }

  function closeDialog(runCancel) {
    if (dialogEl.hidden) return;
    dialogEl.hidden = true;
    if (releaseTrap) { releaseTrap(); releaseTrap = null; }
    var cancelFn = dialogNoCb;
    dialogYesCb = null;
    dialogNoCb = null;
    var toFocus = dialogTrigger;
    dialogTrigger = null;
    if (runCancel && cancelFn) cancelFn();
    if (toFocus && typeof toFocus.focus === "function" && !toFocus.hidden && !toFocus.disabled) {
      toFocus.focus();
    }
  }

  function openDialog(opts) {
    dialogTrigger = document.activeElement;
    $("dialog-title").textContent = opts.title || "Confirm action";
    $("dialog-msg").textContent = opts.message || "";
    $("dialog-yes").textContent = opts.confirmLabel || "Confirm";
    $("dialog-no").textContent = opts.cancelLabel || "Cancel";
    dialogYesCb = opts.onConfirm || null;
    dialogNoCb = opts.onCancel || null;
    dialogEl.hidden = false;
    releaseTrap = trapFocus(dialogEl, function () { closeDialog(true); });
  }

  $("dialog-yes").addEventListener("click", function () {
    var fn = dialogYesCb;
    closeDialog(false);
    if (fn) fn();
  });
  $("dialog-no").addEventListener("click", function () { closeDialog(true); });
  dialogEl.addEventListener("click", function (e) {
    if (e.target === dialogEl) closeDialog(true);
  });

  // Title screen
  function showTitle(moveFocus) {
    var stats = computeStats();
    var allPts = [];
    cats.forEach(function (c) {
      c.clues.forEach(function (k) {
        if (allPts.indexOf(k.points) < 0) allPts.push(k.points);
      });
    });
    allPts.sort(function (a, b) { return a - b; });
    var minPt = allPts[0] || 0;
    var maxPt = allPts[allPts.length - 1] || 0;

    $("title-text").textContent = titleText;
    $("title-meta").textContent = cats.length + (cats.length === 1 ? " category, " : " categories, ") +
      stats.totalClues + (stats.totalClues === 1 ? " clue, " : " clues, ") +
      formatPts(minPt) + " to " + formatPts(maxPt) + " points";

    var hasProgress = anyShown();
    $("btn-start").hidden = hasProgress;
    $("btn-title-skip").hidden = hasProgress;
    $("btn-continue").hidden = !hasProgress;
    $("btn-title-new").hidden = !hasProgress;

    var note = $("title-resume-note");
    if (hasProgress) {
      note.hidden = false;
      note.textContent = "Saved progress: " + stats.played + " of " + stats.totalClues + " clues completed, " + formatPts(stats.score) + " pts";
    } else {
      note.hidden = true;
      note.textContent = "";
    }

    var list = $("title-topics");
    list.textContent = "";
    stats.byCategory.forEach(function (item, idx) {
      var li = document.createElement("li");
      var left = document.createElement("span");
      left.className = "topic-name";
      var num = document.createElement("span");
      num.className = "topic-index";
      num.textContent = String(idx + 1).padStart(2, "0");
      var name = document.createElement("span");
      name.textContent = item.name;
      left.appendChild(num);
      left.appendChild(name);

      var right = document.createElement("span");
      right.className = "topic-count";
      right.textContent = item.played + " / " + item.total + " played";

      li.appendChild(left);
      li.appendChild(right);
      list.appendChild(li);
    });

    show("screen-title", moveFocus);
  }

  $("btn-home").addEventListener("click", function () {
    clearTick();
    running = false;
    started = false;
    cur = null;
    showTitle();
  });

  function confirmNewGame() {
    openDialog({
      title: "Start a new game?",
      message: "Current score and completed clues will be cleared. Theme and sound settings stay as they are.",
      confirmLabel: "Reset board",
      cancelLabel: "Keep progress",
      onConfirm: function () {
        clearTick();
        running = false;
        started = false;
        cur = null;
        resetState();
        clearProgress();
        announce("Board reset.");
        showTitle(true);
      }
    });
  }

  // Intro screen
  var introIndex = 0;

  function renderIntro(animate) {
    var cat = cats[introIndex];
    $("intro-step").textContent = "Topic " + (introIndex + 1) + " of " + cats.length;
    $("intro-cat").textContent = cat.name;
    var tiers = cat.clues.map(function (k) { return formatPts(k.points); }).join(", ");
    $("intro-tiers").textContent = tiers + " pts";

    var dots = $("intro-dots");
    dots.textContent = "";
    for (var i = 0; i < cats.length; i++) {
      var seg = document.createElement("span");
      seg.className = "intro-seg";
      if (i === introIndex) seg.classList.add("is-active");
      else if (i < introIndex) seg.classList.add("is-done");
      dots.appendChild(seg);
    }

    $("btn-intro-prev").disabled = introIndex === 0;
    $("btn-next").textContent = introIndex === cats.length - 1 ? "Open board" : "Next topic";

    if (animate !== false) {
      restartAnim($("intro-cat"), "intro-swap");
      restartAnim($("intro-tiers"), "intro-swap");
    }
  }

  function startIntro() {
    introIndex = 0;
    renderIntro();
    show("screen-intro");
  }

  $("btn-start").addEventListener("click", startIntro);
  $("btn-title-skip").addEventListener("click", goBoard);
  $("btn-continue").addEventListener("click", goBoard);
  $("btn-title-new").addEventListener("click", confirmNewGame);

  $("btn-intro-prev").addEventListener("click", function () {
    if (introIndex <= 0) return;
    introIndex--;
    renderIntro();
  });
  $("btn-next").addEventListener("click", function () {
    if (introIndex >= cats.length - 1) { goBoard(); return; }
    introIndex++;
    renderIntro();
  });
  $("btn-skip").addEventListener("click", goBoard);

  // Board and Done screens
  function renderDone() {
    var stats = computeStats();
    $("done-title").textContent = titleText + ": " + formatPts(stats.score) + " of " + formatPts(stats.maxScore) + " possible points";

    var statsEl = $("done-stats");
    statsEl.textContent = "";
    var cards = [
      { label: "Final score", value: formatPts(stats.score) + " pts" },
      { label: "Correct", value: stats.correct + " / " + stats.totalClues },
      { label: "Incorrect", value: String(stats.wrong) },
      { label: "Revealed", value: String(stats.revealed) }
    ];
    cards.forEach(function (item) {
      var box = document.createElement("div");
      box.className = "stat-box";
      var l = document.createElement("span");
      l.className = "stat-label";
      l.textContent = item.label;
      var v = document.createElement("span");
      v.className = "stat-value";
      v.textContent = item.value;
      box.appendChild(l);
      box.appendChild(v);
      statsEl.appendChild(box);
    });

    var wrap = $("done-breakdown");
    wrap.textContent = "";
    var table = document.createElement("table");
    table.className = "breakdown-table";
    var thead = document.createElement("thead");
    var hr = document.createElement("tr");
    [
      { text: "Category", cls: "" },
      { text: "Correct", cls: "num" },
      { text: "Points", cls: "num" }
    ].forEach(function (col) {
      var th = document.createElement("th");
      th.scope = "col";
      th.textContent = col.text;
      if (col.cls) th.className = col.cls;
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");
    stats.byCategory.forEach(function (row) {
      var tr = document.createElement("tr");
      var tdCat = document.createElement("td");
      tdCat.textContent = row.name;
      var tdCor = document.createElement("td");
      tdCor.className = "num";
      tdCor.textContent = row.correct + " / " + row.total;
      var tdPts = document.createElement("td");
      tdPts.className = "num";
      tdPts.textContent = formatPts(row.score) + " / " + formatPts(row.maxScore);
      tr.appendChild(tdCat);
      tr.appendChild(tdCor);
      tr.appendChild(tdPts);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
  }

  function renderBoard() {
    var stats = computeStats();
    $("score-val").textContent = formatPts(stats.score) + " pts";
    $("played-val").textContent = stats.played + " / " + stats.totalClues;
    $("correct-val").textContent = String(stats.correct);
    $("btn-view-done").hidden = !allSold();

    var board = $("board");
    board.textContent = "";
    board.style.setProperty("--cols", String(cats.length));

    cats.forEach(function (c, ci) {
      var col = document.createElement("section");
      col.className = "cat-column";
      col.setAttribute("aria-label", c.name);

      var heading = document.createElement("h3");
      heading.className = "cat-header";
      heading.textContent = c.name;
      col.appendChild(heading);

      var cellsWrap = document.createElement("div");
      cellsWrap.className = "cat-cells";

      c.clues.forEach(function (k, r) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cell";
        btn.style.setProperty("--stagger", String(ci + r));
        if (k.points >= 1000) btn.classList.add("cell-high");

        var num = document.createElement("span");
        num.className = "cell-num";
        num.textContent = formatPts(k.points);
        btn.appendChild(num);

        var remainingInPool = pool(ci, r);
        if (remainingInPool.length === 0) {
          var list = outcomes[ci][r];
          var lastOutcome = list.length > 0 ? list[list.length - 1] : null;
          var statusKey = lastOutcome ? lastOutcome.status : "revealed";
          var statusLabel = statusKey === "correct" ? "Correct" : (statusKey === "wrong" ? "Wrong" : "Revealed");
          var iconKind = statusKey === "correct" ? "check" : (statusKey === "wrong" ? "cross" : "eye");

          btn.classList.add("is-done", "done-" + statusKey);

          var tag = document.createElement("span");
          tag.className = "cell-status";
          tag.appendChild(makeIcon(iconKind));
          var txt = document.createElement("span");
          txt.textContent = statusLabel;
          tag.appendChild(txt);
          btn.appendChild(tag);
          btn.setAttribute("aria-label", c.name + ", " + formatPts(k.points) + " points, " + statusLabel + ". Open to review");
          btn.addEventListener("click", function () { openReviewClue(ci, r); });
        } else {
          btn.setAttribute("aria-label", c.name + ", " + formatPts(k.points) + " points");
          btn.addEventListener("click", function () { openClue(ci, r); });
        }

        cellsWrap.appendChild(btn);
      });

      col.appendChild(cellsWrap);
      board.appendChild(col);
    });
  }

  function goBoard() {
    if (allSold()) {
      renderDone();
      show("screen-done");
      return;
    }
    renderBoard();
    show("screen-board");
  }

  $("btn-board-new").addEventListener("click", confirmNewGame);
  $("btn-done-new").addEventListener("click", confirmNewGame);
  $("btn-view-done").addEventListener("click", function () {
    renderDone();
    show("screen-done");
  });
  $("btn-back").addEventListener("click", function () {
    renderBoard();
    show("screen-board");
  });

  // Clue screen state and timer
  var seq = 0;
  var cur = null;
  var totalMs = 60000;
  var remaining = 0;
  var endAt = 0;
  var lastSecs = 0;
  var running = false;
  var started = false;
  var tid = null;
  var lastTmText = "";
  var lastTmState = "";
  var lastTmTone = "";
  var lastPauseKey = "";

  function resetTimerCache() {
    lastTmText = "";
    lastTmState = "";
    lastTmTone = "";
    lastPauseKey = "";
  }

  var elPts = $("clue-points");
  var elCat = $("clue-cat");
  var elTm = $("clue-timer");
  var elTmState = $("clue-timer-state");
  var elFill = $("timer-fill");
  var btnPause = $("btn-pause");
  var elPauseLabel = $("pause-label");
  var btnReveal = $("btn-reveal");
  var btnClueBack = $("btn-clue-back");
  var elResult = $("clue-result");
  var elClueErr = $("clue-error");

  function curRem() { return running ? Math.max(0, endAt - Date.now()) : remaining; }

  function fmtTime(ms) {
    var s = Math.ceil(ms / 1000);
    var m = Math.floor(s / 60);
    s = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function clearTick() {
    if (tid !== null) { clearInterval(tid); tid = null; }
  }

  function renderTimer() {
    if (cur && cur.isReview) {
      if (lastTmTone !== "reviewed") {
        elTm.textContent = "--:--";
        elFill.style.transform = "scaleX(0)";
        elTm.classList.remove("warn", "danger");
        elFill.classList.remove("warn", "danger");
        elTmState.classList.remove("is-warn", "is-danger");
        elTm.classList.add("is-reviewed");
        elTmState.classList.add("is-reviewed");
        elTmState.textContent = "Reviewed";
        lastTmText = "--:--";
        lastTmState = "Reviewed";
        lastTmTone = "reviewed";
      }
      return;
    }

    if (lastTmTone === "reviewed") {
      elTm.classList.remove("is-reviewed");
      elTmState.classList.remove("is-reviewed");
      lastTmTone = "";
    }

    var rem = curRem();
    var secs = Math.ceil(rem / 1000);
    var pct = totalMs > 0 ? Math.max(0, Math.min(1, rem / totalMs)) : 0;
    var timeStr = fmtTime(rem);

    if (timeStr !== lastTmText) {
      elTm.textContent = timeStr;
      lastTmText = timeStr;
    }
    elFill.style.transform = "scaleX(" + pct.toFixed(4) + ")";

    var resolved = !!(cur && cur.resolved);
    var warn = !resolved && secs <= 30 && secs > 15;
    var danger = !resolved && secs <= 15 && secs > 0;
    var timeUp = !resolved && secs <= 0;
    var toneKey = warn ? "warn" : ((danger || timeUp) ? "danger" : "ok");

    if (toneKey !== lastTmTone) {
      elTm.classList.toggle("warn", warn);
      elTm.classList.toggle("danger", danger || timeUp);
      elFill.classList.toggle("warn", warn);
      elFill.classList.toggle("danger", danger || timeUp);
      elTmState.classList.toggle("is-warn", warn);
      elTmState.classList.toggle("is-danger", danger || timeUp);
      lastTmTone = toneKey;
    }

    var stateText = "";
    if (resolved) stateText = "Answered";
    else if (timeUp) stateText = "Time's up";
    else if (!running && started) stateText = "Paused";
    else if (danger) stateText = "Final seconds";
    else if (warn) stateText = "30s left";
    else if (running) stateText = "Running";
    else stateText = "Starting";

    if (stateText !== lastTmState) {
      elTmState.textContent = stateText;
      lastTmState = stateText;
    }

    var pressed = !running && started;
    var pauseKey = (running ? "1" : "0") + (pressed ? "1" : "0");
    if (pauseKey !== lastPauseKey) {
      btnPause.classList.toggle("alt-on", !running);
      btnPause.setAttribute("aria-pressed", pressed ? "true" : "false");
      var pauseLabel = running ? "Pause" : "Resume";
      elPauseLabel.textContent = pauseLabel;
      btnPause.setAttribute("aria-label", pauseLabel + " timer");
      btnPause.title = pauseLabel + " timer";
      lastPauseKey = pauseKey;
    }
  }

  function resumeTimer() {
    if (running || !started || remaining <= 0 || !cur || cur.resolved) return;
    clearTick();
    endAt = Date.now() + remaining;
    running = true;
    tid = setInterval(tick, 250);
    renderTimer();
  }

  function pauseTimer() {
    if (!running) return;
    remaining = Math.max(0, endAt - Date.now());
    running = false;
    clearTick();
    renderTimer();
  }

  function tick() {
    var rem = endAt - Date.now();
    if (rem <= 0) {
      remaining = 0;
      running = false;
      clearTick();
      var hadPauseFocus = document.activeElement === btnPause;
      btnPause.hidden = true;
      if (hadPauseFocus && elPts && typeof elPts.focus === "function") {
        try { elPts.focus({ preventScroll: true }); } catch (e) { elPts.focus(); }
      }
      playTimeUp();
      renderTimer();
      announce("Time is up. You can still select an answer or reveal the correct option.");
      return;
    }
    var secs = Math.ceil(rem / 1000);
    if (secs < lastSecs) {
      if (secs === 30) playWarn();
      else if (secs <= 10) playTick();
      lastSecs = secs;
    }
    renderTimer();
  }

  btnPause.addEventListener("click", function () {
    if (!cur || cur.resolved || remaining <= 0) return;
    if (running) { pauseTimer(); announce("Timer paused."); }
    else { resumeTimer(); announce("Timer resumed."); }
  });

  function exitClueToBoard() {
    seq++;
    clearTick();
    resetTimerCache();
    running = false;
    started = false;
    cur = null;
    goBoard();
  }

  function handleLeaveClue() {
    if (!cur) { exitClueToBoard(); return; }
    if (cur.resolved) { exitClueToBoard(); return; }
    var wasRunning = running;
    if (wasRunning) pauseTimer();
    openDialog({
      title: "Leave this clue?",
      message: "No answer has been selected, so this tile will remain available on the board.",
      confirmLabel: "Leave clue",
      cancelLabel: "Stay on clue",
      onConfirm: function () { exitClueToBoard(); },
      onCancel: function () { if (wasRunning && remaining > 0) resumeTimer(); }
    });
  }

  $("btn-leave").addEventListener("click", handleLeaveClue);
  btnClueBack.addEventListener("click", exitClueToBoard);

  // Rich inline text: **bold** across one or more lines; lines starting with * or - become bullets.
  function richState(text) {
    var n = (String(text).match(/\*\*/g) || []).length;
    return { on: false, left: n, odd: n % 2 === 1 };
  }

  function addRich(parent, text, st) {
    st = st || richState(text);
    String(text).split("**").forEach(function (part, i) {
      if (i > 0) {
        st.left--;
        if (st.odd && st.left === 0) part = "**" + part;
        else st.on = !st.on;
      }
      if (!part) return;
      if (st.on) {
        var b = document.createElement("strong");
        b.textContent = part;
        parent.appendChild(b);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  function renderQuestion(el, text) {
    el.textContent = "";
    var list = null;
    var st = richState(text);
    String(text).split(/\r?\n/).forEach(function (line) {
      var m = /^\s*[*\-\u2022]\s+(.*)$/.exec(line);
      if (m) {
        if (!list) {
          list = document.createElement("ul");
          el.appendChild(list);
        }
        var li = document.createElement("li");
        addRich(li, m[1], st);
        list.appendChild(li);
      } else {
        if (list && list.children.length >= 4) list.classList.add("cols2");
        list = null;
        if (line.trim() === "") return;
        var p = document.createElement("p");
        addRich(p, line.trim(), st);
        el.appendChild(p);
      }
    });
    if (list && list.children.length >= 4) list.classList.add("cols2");
  }

  function parseAnswerIndex(letter, choiceCount) {
    if (typeof letter !== "string") return -1;
    var clean = letter.trim().toUpperCase();
    if (!/^[A-Z]$/.test(clean)) return -1;
    var idx = clean.charCodeAt(0) - 65;
    if (idx < 0 || idx >= choiceCount) return -1;
    return idx;
  }

  function applyChoiceBadge(btn, iconKind, label) {
    var badge = btn.querySelector(".choice-badge");
    if (!badge) return;
    badge.textContent = "";
    badge.appendChild(makeIcon(iconKind));
    var span = document.createElement("span");
    span.textContent = label;
    badge.appendChild(span);
  }

  function finishClueUI(status, resultText, focusBack) {
    btnPause.hidden = true;
    btnReveal.hidden = true;
    btnClueBack.textContent = allSold() ? "View results" : "Back to board";
    btnClueBack.hidden = false;

    elResult.hidden = false;
    elResult.className = "clue-result is-" + status;
    elResult.textContent = resultText;

    renderTimer();
    announce(resultText);
    if (focusBack) btnClueBack.focus();
  }

  function selectChoice(idx) {
    if (!cur || cur.resolved || cur.correctIndex < 0) return;
    if (typeof idx !== "number" || idx < 0 || idx >= cur.q.choices.length) return;

    pauseTimer();
    cur.resolved = true;

    var isCorrect = idx === cur.correctIndex;
    var earned = isCorrect ? cur.points : 0;
    var pickedLetter = String.fromCharCode(65 + idx);
    var correctLetter = String.fromCharCode(65 + cur.correctIndex);
    var status = isCorrect ? "correct" : "wrong";

    var buttons = $("clue-choices").querySelectorAll(".choice-btn");
    buttons.forEach(function (btn, i) {
      btn.disabled = true;
      if (i === idx && isCorrect) {
        btn.classList.add("is-correct");
        applyChoiceBadge(btn, "check", "Correct");
      } else if (i === idx && !isCorrect) {
        btn.classList.add("is-wrong");
        applyChoiceBadge(btn, "cross", "Your pick");
      } else if (i === cur.correctIndex && !isCorrect) {
        btn.classList.add("is-correct");
        applyChoiceBadge(btn, "check", "Correct answer");
      } else {
        btn.classList.add("is-dimmed");
      }
    });

    recordOutcome(cur.c, cur.r, cur.qi, status, idx, earned);
    if (isCorrect) playCorrect();
    else playWrong();

    var msg = isCorrect
      ? "Correct: +" + formatPts(earned) + " pts (Option " + pickedLetter + ")"
      : "Incorrect: Correct answer is Option " + correctLetter;
    finishClueUI(status, msg, true);
  }

  function revealAnswer() {
    if (!cur || cur.resolved || cur.correctIndex < 0) return;

    pauseTimer();
    cur.resolved = true;

    var correctLetter = String.fromCharCode(65 + cur.correctIndex);
    var buttons = $("clue-choices").querySelectorAll(".choice-btn");
    buttons.forEach(function (btn, i) {
      btn.disabled = true;
      if (i === cur.correctIndex) {
        btn.classList.add("is-correct");
        applyChoiceBadge(btn, "check", "Correct answer");
      } else {
        btn.classList.add("is-dimmed");
      }
    });

    recordOutcome(cur.c, cur.r, cur.qi, "revealed", null, 0);
    finishClueUI("revealed", "Answer revealed: Option " + correctLetter + " (0 pts)", true);
  }

  btnReveal.addEventListener("click", revealAnswer);

  function openReviewClue(c, r) {
    var list = outcomes[c][r];
    if (!list || list.length === 0) return;
    var lastOutcome = list[list.length - 1];
    var k = cats[c].clues[r];
    var q = k && k.questions ? k.questions[lastOutcome.qi] : null;
    if (!q) return;

    var choices = Array.isArray(q.choices) ? q.choices : [];
    var correctIndex = parseAnswerIndex(q.answer, choices.length);

    ++seq;
    clearTick();
    resetTimerCache();
    running = false;
    started = false;
    remaining = 0;

    cur = {
      c: c,
      r: r,
      qi: lastOutcome.qi,
      points: k.points,
      q: q,
      correctIndex: correctIndex,
      resolved: true,
      isReview: true
    };

    elCat.textContent = cats[c].name;
    elPts.textContent = formatPts(k.points) + " pts";
    renderQuestion($("clue-question"), q.question);

    elResult.hidden = true;
    elResult.textContent = "";
    elClueErr.hidden = true;
    elClueErr.textContent = "";

    var ul = $("clue-choices");
    ul.textContent = "";
    ul.classList.toggle("cols2", choices.length >= 4);
    ul.classList.toggle("is-dense", choices.length >= 7);

    if (choices.length === 0 || correctIndex < 0) {
      elClueErr.hidden = false;
      elClueErr.textContent = "This clue has an invalid choice list or answer key in script.js.";
      btnReveal.hidden = true;
      btnPause.hidden = true;
      btnClueBack.textContent = allSold() ? "View results" : "Back to board";
      btnClueBack.hidden = false;
      renderTimer();
      show("screen-clue", false, true);
      btnClueBack.focus();
      return;
    }

    choices.forEach(function (t, i) {
      var li = document.createElement("li");
      li.style.setProperty("--stagger", String(i));
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.dataset.index = String(i);
      btn.disabled = true;

      var ltr = document.createElement("span");
      ltr.className = "choice-ltr";
      ltr.textContent = String.fromCharCode(65 + i);

      var txt = document.createElement("span");
      txt.className = "choice-text";
      addRich(txt, t);

      var badge = document.createElement("span");
      badge.className = "choice-badge";

      btn.appendChild(ltr);
      btn.appendChild(txt);
      btn.appendChild(badge);

      if (lastOutcome.status === "correct") {
        if (i === correctIndex) {
          btn.classList.add("is-correct");
          applyChoiceBadge(btn, "check", "Correct");
        } else {
          btn.classList.add("is-dimmed");
        }
      } else if (lastOutcome.status === "wrong") {
        if (i === lastOutcome.selectedIndex) {
          btn.classList.add("is-wrong");
          applyChoiceBadge(btn, "cross", "Your pick");
        } else if (i === correctIndex) {
          btn.classList.add("is-correct");
          applyChoiceBadge(btn, "check", "Correct answer");
        } else {
          btn.classList.add("is-dimmed");
        }
      } else {
        if (i === correctIndex) {
          btn.classList.add("is-correct");
          applyChoiceBadge(btn, "check", "Correct answer");
        } else {
          btn.classList.add("is-dimmed");
        }
      }

      li.appendChild(btn);
      ul.appendChild(li);
    });

    // Restart the brief entrance animation on the clue body.
    restartAnim($("clue-main"));

    var correctLetter = String.fromCharCode(65 + correctIndex);
    var hasPick = typeof lastOutcome.selectedIndex === "number" && lastOutcome.selectedIndex >= 0 && lastOutcome.selectedIndex < choices.length;
    var pickedLetter = hasPick ? String.fromCharCode(65 + lastOutcome.selectedIndex) : "";
    var msg = "";
    if (lastOutcome.status === "correct") {
      msg = "Reviewed - Correct: +" + formatPts(lastOutcome.pointsEarned || 0) + " pts (Option " + (pickedLetter || correctLetter) + ")";
    } else if (lastOutcome.status === "wrong") {
      msg = hasPick
        ? "Reviewed - Incorrect: Picked Option " + pickedLetter + ", correct answer is Option " + correctLetter
        : "Reviewed - Incorrect: Correct answer is Option " + correctLetter;
    } else {
      msg = "Reviewed - Answer revealed: Option " + correctLetter + " (0 pts)";
    }

    show("screen-clue", false, true);
    finishClueUI(lastOutcome.status, msg, true);
  }

  function openClue(c, r) {
    var p = pool(c, r);
    if (!p.length) return;
    var qi = p[Math.floor(Math.random() * p.length)];
    var k = cats[c].clues[r];
    var q = k.questions[qi];
    var choices = Array.isArray(q.choices) ? q.choices : [];
    var correctIndex = parseAnswerIndex(q.answer, choices.length);

    cur = {
      c: c,
      r: r,
      qi: qi,
      points: k.points,
      q: q,
      correctIndex: correctIndex,
      resolved: false
    };

    var my = ++seq;
    clearTick();
    resetTimerCache();
    running = false;
    started = false;
    var seconds = (typeof q.timerSeconds === "number" && q.timerSeconds > 0)
      ? q.timerSeconds
      : (GAME_DATA.timerByPoints && GAME_DATA.timerByPoints[k.points]) || 60;
    totalMs = seconds * 1000;
    remaining = totalMs;
    lastSecs = Math.ceil(remaining / 1000);

    elCat.textContent = cats[c].name;
    elPts.textContent = formatPts(k.points) + " pts";
    renderQuestion($("clue-question"), q.question);

    elResult.hidden = true;
    elResult.textContent = "";
    btnClueBack.hidden = true;
    elClueErr.hidden = true;
    elClueErr.textContent = "";

    var ul = $("clue-choices");
    ul.textContent = "";
    ul.classList.toggle("cols2", choices.length >= 4);
    ul.classList.toggle("is-dense", choices.length >= 7);

    if (choices.length === 0 || correctIndex < 0) {
      elClueErr.hidden = false;
      elClueErr.textContent = "This clue has an invalid choice list or answer key in script.js.";
      btnReveal.hidden = true;
      btnClueBack.textContent = "Back to board";
      btnClueBack.hidden = false;
      btnPause.hidden = true;
      renderTimer();
      show("screen-clue", true, true);
      return;
    }

    btnReveal.hidden = false;
    choices.forEach(function (t, i) {
      var li = document.createElement("li");
      li.style.setProperty("--stagger", String(i));
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.dataset.index = String(i);

      var ltr = document.createElement("span");
      ltr.className = "choice-ltr";
      ltr.textContent = String.fromCharCode(65 + i);

      var txt = document.createElement("span");
      txt.className = "choice-text";
      addRich(txt, t);

      var badge = document.createElement("span");
      badge.className = "choice-badge";

      btn.appendChild(ltr);
      btn.appendChild(txt);
      btn.appendChild(badge);
      btn.addEventListener("click", function () { selectChoice(i); });
      li.appendChild(btn);
      ul.appendChild(li);
    });

    // Restart the entrance animation and snap the timer rail to full width with one reflow.
    elFill.style.transition = "none";
    elFill.style.transform = "scaleX(1)";
    renderTimer();
    show("screen-clue", true, true);
    restartAnim($("clue-main"));
    elFill.style.transition = "";

    var delay = prefersReducedMotion() ? 0 : (isCompactMotion() ? 200 : 380);
    setTimeout(function () {
      if (my !== seq || !cur || cur.resolved) return;
      started = true;
      syncHeader("screen-clue");
      resumeTimer();
    }, delay);
  }

  // Global keyboard shortcuts (inactive when dialog is open or modifiers are held)
  document.addEventListener("keydown", function (e) {
    if (!dialogEl.hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    var onIntro = !$("screen-intro").hidden;
    var onClue = !$("screen-clue").hidden;

    if (onIntro) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        $("btn-next").click();
      } else if (e.key === "ArrowLeft" && introIndex > 0) {
        e.preventDefault();
        $("btn-intro-prev").click();
      } else if (e.key === "Escape") {
        e.preventDefault();
        goBoard();
      }
      return;
    }

    if (onClue && cur) {
      if (e.key === "Escape") {
        e.preventDefault();
        handleLeaveClue();
        return;
      }
      var tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
      if (e.key === " " && tag !== "BUTTON" && tag !== "A" && !cur.resolved && started && remaining > 0) {
        e.preventDefault();
        btnPause.click();
        return;
      }
      if (!cur.resolved && cur.correctIndex >= 0 && /^[a-jA-J]$/.test(e.key)) {
        var idx = e.key.toUpperCase().charCodeAt(0) - 65;
        if (idx >= 0 && idx < cur.q.choices.length) {
          e.preventDefault();
          selectChoice(idx);
        }
      }
    }
  });

  // Delegated pointer specular sheen tracking
  var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  if (canHover) {
    document.addEventListener("pointermove", function (e) {
      if (prefersReducedMotion()) return;
      var target = e.target && e.target.closest ? e.target.closest(".cell, .choice-btn, .btn-primary, .btn-secondary") : null;
      if (!target) return;
      var rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var mx = ((e.clientX - rect.left) / rect.width) * 100;
      var my = ((e.clientY - rect.top) / rect.height) * 100;
      target.style.setProperty("--mx", mx.toFixed(1) + "%");
      target.style.setProperty("--my", my.toFixed(1) + "%");
    }, { passive: true });
  }

  showTitle(false);
})();
