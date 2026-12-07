/* POM Study Hub — timetable / calendar UI */
(function () {
  "use strict";

  var data = window.POM_TIMETABLE;
  if (!data) {
    console.error("POM_TIMETABLE missing — load timetable-data.js first.");
    return;
  }

  var DRAFT_KEY = "pom-timetable-week-draft";
  var PROGRESS_KEY = "pom-timetable-goal-progress";
  var DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var DAY_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  var progressMap = loadProgress();

  function loadProgress() {
    try {
      var raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch (err) {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progressMap));
    } catch (err) {
      /* storage blocked */
    }
  }

  function effectiveStatus(goal) {
    if (!goal) return "pending";
    if (Object.prototype.hasOwnProperty.call(progressMap, goal.id)) {
      return progressMap[goal.id] ? "done" : "pending";
    }
    return goal.status || "pending";
  }

  function statusLabel(status) {
    if (status === "done") return "completed";
    if (status === "in-progress") return "in progress";
    return "pending";
  }

  function parseISO(iso) {
    var parts = iso.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function toISO(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function startOfWeek(date) {
    var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    var day = d.getDay();
    var diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d;
  }

  function addDays(date, n) {
    var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() + n);
    return d;
  }

  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate();
  }

  function formatShort(date) {
    return DAY_NAMES[date.getDay()] + " " + date.getDate() + " " + MONTHS[date.getMonth()].slice(0, 3);
  }

  function formatRange(startISO, endISO) {
    var a = parseISO(startISO);
    var b = parseISO(endISO);
    return formatShort(a) + " → " + formatShort(b);
  }

  function weekId(monday) {
    var jan1 = new Date(monday.getFullYear(), 0, 1);
    var days = Math.floor((monday - jan1) / 86400000);
    var week = Math.floor((days + jan1.getDay() + 6) / 7) + 1;
    return monday.getFullYear() + "-W" + String(week).padStart(2, "0");
  }

  function findWeek(mondayISO) {
    return (data.weeks || []).find(function (w) { return w.start === mondayISO; }) || null;
  }

  function goalStats() {
    var goals = data.goals || [];
    var done = 0;
    var active = 0;
    var pending = 0;
    goals.forEach(function (g) {
      var status = effectiveStatus(g);
      if (status === "done") done += 1;
      else if (status === "in-progress") active += 1;
      else pending += 1;
    });
    return { total: goals.length, done: done, active: active, pending: pending };
  }

  function eventsOn(date) {
    var iso = toISO(date);
    var monday = toISO(startOfWeek(date));
    var week = findWeek(monday);
    var events = [];
    if (!week) return events;

    var dayName = DAY_NAMES[date.getDay()];
    (week.schoolLectures || []).forEach(function (lec) {
      if (lec.day === dayName) {
        events.push({
          kind: "school",
          time: lec.time || "",
          title: lec.title || "School lecture",
          detail: lec.location || ""
        });
      }
    });
    (week.studyBlocks || []).forEach(function (block) {
      if (block.day === dayName) {
        var timeLabel = "";
        if (block.start && block.end) {
          timeLabel = block.start + "–" + block.end;
        } else if (block.start) {
          timeLabel = block.start;
        }
        var detail = block.type || "";
        if (/^notes$/i.test(detail.trim())) detail = "";
        events.push({
          kind: "study",
          time: timeLabel,
          title: block.focus || "Study",
          detail: detail,
          href: block.href || ""
        });
      }
    });
    return events;
  }

  function renderHero() {
    var el = document.getElementById("tt-hero-status");
    if (!el) return;
    var stats = goalStats();
    var deadline = parseISO(data.meta.deadline);
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var daysLeft = Math.round((deadline - today) / 86400000);

    if (data.meta.status === "awaiting-topics" || stats.total === 0) {
      el.innerHTML =
        "<strong>Ready for your topic list.</strong> " +
        "Once you send the topics to finish by 26 December, they appear here and get scheduled into weekly plans.";
      return;
    }

    el.innerHTML =
      "<strong>" + stats.done + " / " + stats.total + " topics done</strong> · " +
      stats.active + " in progress · " +
      stats.pending + " remaining · " +
      (daysLeft >= 0 ? daysLeft + " days to deadline" : "deadline passed");
  }

  function planStartDate() {
    var weeks = data.weeks || [];
    if (!weeks.length) return startOfWeek(new Date());
    var first = weeks[0].start;
    weeks.forEach(function (w) {
      if (w.start < first) first = w.start;
    });
    return parseISO(first);
  }

  function renderAgenda() {
    var el = document.getElementById("tt-agenda");
    if (!el) return;

    var deadline = parseISO(data.meta.deadline);
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var cursor = planStartDate();
    var html = "";
    var any = false;

    while (cursor <= deadline) {
      var events = eventsOn(cursor);
      if (events.length) {
        any = true;
        var isToday = sameDay(cursor, today);
        var isDeadline = sameDay(cursor, deadline);
        var isPast = cursor < today;
        html +=
          '<article class="tt-agenda-day' +
          (isToday ? " is-today" : "") +
          (isDeadline ? " is-deadline" : "") +
          (isPast ? " is-past" : "") +
          '" id="agenda-' + toISO(cursor) + '">' +
          "<header>" +
          '<span class="tt-agenda-date">' + formatShort(cursor) + "</span>" +
          (isToday ? '<span class="tt-agenda-tag">today</span>' : "") +
          (isDeadline ? '<span class="tt-agenda-tag is-deadline-tag">deadline</span>' : "") +
          "</header><ul>";

        events.forEach(function (ev) {
          var title = ev.href
            ? '<a href="' + ev.href + '">' + escapeHtml(ev.title) + "</a>"
            : escapeHtml(ev.title);
          html +=
            '<li class="tt-agenda-item tt-agenda-' + ev.kind + '">' +
            (ev.time ? '<span class="tt-time">' + escapeHtml(ev.time) + "</span>" : "") +
            '<span class="tt-agenda-title">' + title + "</span>" +
            (ev.detail ? '<span class="tt-event-detail">' + escapeHtml(ev.detail) + "</span>" : "") +
            "</li>";
        });
        html += "</ul></article>";
      }
      cursor = addDays(cursor, 1);
    }

    if (!any) {
      el.innerHTML = '<div class="tt-empty"><p>No revision sessions scheduled yet.</p></div>';
      return;
    }
    el.innerHTML = html;
  }

  function renderAssumptions() {
    var el = document.getElementById("tt-assumptions");
    if (!el) return;
    var a = data.assumptions || {};
    if (a.rules && a.rules.length) {
      el.innerHTML = a.rules.map(function (rule) {
        return "<li>" + escapeHtml(rule) + "</li>";
      }).join("");
      return;
    }
    var parts = [];
    if (a.weekdayStudyAfter) {
      parts.push(
        "<li><strong>Weekdays:</strong> study after " + escapeHtml(a.weekdayStudyAfter) +
        (a.weekdayDefaultBlocks && a.weekdayDefaultBlocks.length
          ? " (default " + a.weekdayDefaultBlocks.map(function (b) { return b.start + "–" + b.end; }).join(", ") + ")"
          : "") +
        "</li>"
      );
    }
    if (a.weekendStudyAfter) {
      parts.push(
        "<li><strong>Weekends:</strong> study after " + escapeHtml(a.weekendStudyAfter) +
        (a.weekendDefaultBlocks && a.weekendDefaultBlocks.length
          ? " (default " + a.weekendDefaultBlocks.map(function (b) { return b.start + "–" + b.end; }).join(" and ") + ")"
          : "") +
        "</li>"
      );
    }
    if (a.notes) parts.push("<li>" + escapeHtml(a.notes) + "</li>");
    el.innerHTML = parts.join("") || "<li>No scheduling rules listed.</li>";
  }

  function updateGoalsSummary() {
    var summary = document.getElementById("tt-goals-summary");
    if (!summary) return;
    var stats = goalStats();
    summary.textContent =
      stats.done + " / " + stats.total + " completed";
  }

  function renderGoals() {
    var el = document.getElementById("tt-goals");
    if (!el) return;
    var goals = data.goals || [];
    updateGoalsSummary();

    if (!goals.length) {
      el.innerHTML =
        '<div class="tt-empty">' +
        "<p>No goals loaded yet.</p>" +
        "<p>Paste your topic list in Cursor (this chat) and I’ll add them here with a path to 26 December.</p>" +
        "</div>";
      return;
    }

    var html = '<ul class="tt-goal-list">';
    goals.forEach(function (g) {
      var status = effectiveStatus(g);
      var done = status === "done";
      var link = g.href
        ? '<a href="' + g.href + '">' + escapeHtml(g.name || g.id) + "</a>"
        : escapeHtml(g.name || g.id);
      html +=
        '<li class="tt-goal tt-goal-' + status + '" data-goal-id="' + escapeHtml(g.id) + '">' +
        '<label class="tt-goal-check">' +
        '<input type="checkbox" class="tt-goal-toggle" data-goal-id="' + escapeHtml(g.id) + '"' +
        (done ? " checked" : "") + ' />' +
        '<span class="tt-goal-status">' + statusLabel(status) + "</span>" +
        "</label>" +
        '<span class="tt-goal-name">' + link + "</span>" +
        (g.topic ? '<span class="tt-goal-topic">' + escapeHtml(g.topic) + "</span>" : "") +
        "</li>";
    });
    html += "</ul>";
    el.innerHTML = html;

    el.querySelectorAll(".tt-goal-toggle").forEach(function (input) {
      input.addEventListener("change", function () {
        var id = input.getAttribute("data-goal-id");
        if (!id) return;
        progressMap[id] = !!input.checked;
        saveProgress();
        renderHero();
        renderGoals();
      });
    });
  }

  function renderWeekNav(monday) {
    var el = document.getElementById("tt-week-label");
    var prev = document.getElementById("tt-week-prev");
    var next = document.getElementById("tt-week-next");
    if (!el) return;

    var sunday = addDays(monday, 6);
    el.textContent = formatRange(toISO(monday), toISO(sunday));
    el.dataset.monday = toISO(monday);

    if (prev) {
      prev.onclick = function () {
        renderWeek(addDays(monday, -7));
      };
    }
    if (next) {
      next.onclick = function () {
        renderWeek(addDays(monday, 7));
      };
    }
  }

  function renderWeek(monday) {
    renderWeekNav(monday);
    var body = document.getElementById("tt-week-body");
    var schoolEl = document.getElementById("tt-school-list");
    if (!body) return;

    var mondayISO = toISO(monday);
    var week = findWeek(mondayISO);
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    if (schoolEl) {
      if (!week || !(week.schoolLectures || []).length) {
        schoolEl.innerHTML =
          '<p class="tt-muted">No school lectures logged for this week yet. Use the weekly intake below.</p>';
      } else {
        schoolEl.innerHTML = '<ul class="tt-event-list">' +
          week.schoolLectures.map(function (lec) {
            return "<li><strong>" + lec.day + "</strong> " +
              (lec.time ? '<span class="tt-time">' + lec.time + "</span> " : "") +
              escapeHtml(lec.title) +
              (lec.location ? ' <span class="tt-muted">· ' + escapeHtml(lec.location) + "</span>" : "") +
              "</li>";
          }).join("") + "</ul>";
      }
    }

    var html = "";
    for (var i = 0; i < 7; i++) {
      var day = addDays(monday, i);
      var events = eventsOn(day);
      var isToday = sameDay(day, today);
      var isWeekend = day.getDay() === 0 || day.getDay() === 6;

      html +=
        '<article class="tt-day' +
        (isToday ? " is-today" : "") +
        (isWeekend ? " is-weekend" : "") +
        '">' +
        '<header><span class="tt-day-name">' + DAY_FULL[day.getDay()] +
        '</span><span class="tt-day-date">' + day.getDate() + " " +
        MONTHS[day.getMonth()].slice(0, 3) + "</span></header>";

      if (!events.length) {
        html += '<p class="tt-muted tt-day-empty">No sessions scheduled</p>';
      } else {
        html += '<ul class="tt-day-events">';
        events.forEach(function (ev) {
          var title = ev.href
            ? '<a href="' + ev.href + '">' + escapeHtml(ev.title) + "</a>"
            : escapeHtml(ev.title);
          html +=
            '<li class="tt-event tt-event-' + ev.kind + '">' +
            (ev.time ? '<span class="tt-time">' + escapeHtml(ev.time) + "</span>" : "") +
            '<span class="tt-event-title">' + title + "</span>" +
            (ev.detail ? '<span class="tt-event-detail">' + escapeHtml(ev.detail) + "</span>" : "") +
            "</li>";
        });
        html += "</ul>";
      }
      html += "</article>";
    }
    body.innerHTML = html;

    if (week && week.notes) {
      var notes = document.getElementById("tt-week-notes");
      if (notes) {
        notes.hidden = false;
        notes.textContent = week.notes;
      }
    } else {
      var notesEmpty = document.getElementById("tt-week-notes");
      if (notesEmpty) {
        notesEmpty.hidden = true;
        notesEmpty.textContent = "";
      }
    }

    highlightCalendarDay(monday);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function monthMatrix(year, month) {
    var first = new Date(year, month, 1);
    var start = startOfWeek(first);
    var cells = [];
    for (var i = 0; i < 42; i++) {
      cells.push(addDays(start, i));
    }
    return cells;
  }

  function renderCalendar() {
    var el = document.getElementById("tt-calendar");
    if (!el) return;

    var deadline = parseISO(data.meta.deadline);
    var startMonth = new Date(2026, 11, 1); /* Dec 2026 */
    var months = [];
    var cursor = new Date(startMonth);
    while (cursor.getFullYear() < deadline.getFullYear() ||
      (cursor.getFullYear() === deadline.getFullYear() && cursor.getMonth() <= deadline.getMonth())) {
      months.push(new Date(cursor.getFullYear(), cursor.getMonth(), 1));
      cursor.setMonth(cursor.getMonth() + 1);
    }

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var html = "";

    months.forEach(function (monthStart) {
      var y = monthStart.getFullYear();
      var m = monthStart.getMonth();
      html += '<section class="tt-month"><h3>' + MONTHS[m] + " " + y + "</h3>";
      html += '<div class="tt-month-grid">';
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach(function (d) {
        html += '<div class="tt-dow">' + d + "</div>";
      });

      monthMatrix(y, m).forEach(function (day) {
        var inMonth = day.getMonth() === m;
        var events = inMonth ? eventsOn(day) : [];
        var hasSchool = events.some(function (e) { return e.kind === "school"; });
        var hasStudy = events.some(function (e) { return e.kind === "study"; });
        var isDeadline = sameDay(day, deadline);
        var isToday = sameDay(day, today);
        var cls = ["tt-cell"];
        if (!inMonth) cls.push("is-out");
        if (isToday) cls.push("is-today");
        if (isDeadline) cls.push("is-deadline");
        if (hasSchool) cls.push("has-school");
        if (hasStudy) cls.push("has-study");
        if (events.length) cls.push("has-events");

        var items = "";
        events.forEach(function (ev) {
          items +=
            '<span class="tt-chip tt-chip-' + ev.kind + '" title="' +
            escapeHtml((ev.time ? ev.time + " · " : "") + ev.title) + '">' +
            escapeHtml(shortTitle(ev.title)) +
            "</span>";
        });

        html +=
          '<button type="button" class="' + cls.join(" ") + '" data-date="' + toISO(day) + '"' +
          (inMonth ? "" : " disabled") + ">" +
          '<span class="tt-cell-head">' +
          '<span class="tt-cell-num">' + day.getDate() + "</span>" +
          (isDeadline ? '<span class="tt-cell-flag">deadline</span>' : "") +
          "</span>" +
          (items ? '<span class="tt-chip-list">' + items + "</span>" : "") +
          "</button>";
      });
      html += "</div></section>";
    });

    el.innerHTML = html;
    el.querySelectorAll(".tt-cell:not([disabled])").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var d = parseISO(btn.getAttribute("data-date"));
        renderWeek(startOfWeek(d));
        document.getElementById("this-week").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function shortTitle(title) {
    var t = String(title || "");
    /* Drop pairing notes so chips stay readable in the month grid. */
    t = t.replace(/\s*\+.*$/, "");
    t = t.replace(/\s*—.*$/, "");
    t = t.replace(/\s*\(.*$/, "");
    if (t.length > 36) t = t.slice(0, 34).replace(/\s+\S*$/, "") + "…";
    return t;
  }

  function highlightCalendarDay(monday) {
    document.querySelectorAll(".tt-cell.is-selected").forEach(function (el) {
      el.classList.remove("is-selected");
    });
    for (var i = 0; i < 7; i++) {
      var iso = toISO(addDays(monday, i));
      var cell = document.querySelector('.tt-cell[data-date="' + iso + '"]');
      if (cell) cell.classList.add("is-selected");
    }
  }

  function buildPrompt(weekStartISO, lectureText) {
    return [
      "Please update my POM study timetable for the week starting " + weekStartISO + ".",
      "",
      "School lectures this week:",
      lectureText.trim() || "(none listed — treat as a free study week)",
      "",
      "This is a day-by-day topic guide (no clock times). Keep studyBlocks without start/end times.",
      "Update site/js/timetable-data.js, regenerate that week’s study topics around the lectures,",
      "and deploy to GitHub Pages when done."
    ].join("\n");
  }

  function setupIntake() {
    var weekInput = document.getElementById("tt-intake-week");
    var lectures = document.getElementById("tt-intake-lectures");
    var promptEl = document.getElementById("tt-intake-prompt");
    var copyBtn = document.getElementById("tt-copy-prompt");
    var saveBtn = document.getElementById("tt-save-draft");
    var clearBtn = document.getElementById("tt-clear-draft");
    var status = document.getElementById("tt-intake-status");
    if (!weekInput || !lectures || !promptEl) return;

    var thisMonday = toISO(startOfWeek(new Date()));
    weekInput.value = thisMonday;

    try {
      var saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
      if (saved) {
        if (saved.weekStart) weekInput.value = saved.weekStart;
        if (saved.lectures) lectures.value = saved.lectures;
        if (status) status.textContent = "Draft restored from this device.";
      }
    } catch (err) {
      /* ignore */
    }

    function refreshPrompt() {
      promptEl.value = buildPrompt(weekInput.value, lectures.value);
    }

    weekInput.addEventListener("input", refreshPrompt);
    lectures.addEventListener("input", refreshPrompt);
    refreshPrompt();

    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        try {
          localStorage.setItem(DRAFT_KEY, JSON.stringify({
            weekStart: weekInput.value,
            lectures: lectures.value,
            savedAt: new Date().toISOString()
          }));
          if (status) status.textContent = "Draft saved on this device.";
        } catch (err) {
          if (status) status.textContent = "Could not save draft (storage blocked).";
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        lectures.value = "";
        try { localStorage.removeItem(DRAFT_KEY); } catch (err) { /* ignore */ }
        refreshPrompt();
        if (status) status.textContent = "Draft cleared.";
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        refreshPrompt();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(promptEl.value).then(function () {
            if (status) status.textContent = "Prompt copied — paste it into Cursor chat.";
          }).catch(function () {
            promptEl.select();
            if (status) status.textContent = "Select the prompt and copy manually (Cmd/Ctrl+C).";
          });
        } else {
          promptEl.select();
          if (status) status.textContent = "Select the prompt and copy manually (Cmd/Ctrl+C).";
        }
      });
    }
  }

  function init() {
    renderHero();
    renderAssumptions();
    renderGoals();
    renderAgenda();
    renderCalendar();
    renderWeek(startOfWeek(new Date()));
    setupIntake();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
