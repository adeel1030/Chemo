// Pakistan syllabus: the chapters of the Punjab board and Federal board (FBISE) books, Class 9-12, for every
// subject, and the Chemophile chapters that teach each one.
// A row is [chapter no. in their book, its title, [Chemophile chapter keys], "full" | "part"]; no keys means
// Chemophile does not have it yet. Loaded only when needed (Pakistani students in the app, the FAQ on the website).
(function () {
  const BOARDS = { punjab: "Punjab Board", federal: "Federal Board (FBISE)" };
  const CLASSES = { 9: "Class 9", 10: "Class 10", 11: "Class 11 (FSc Part 1)", 12: "Class 12 (FSc Part 2)" };
  const SUBJECTS = { phy: "⚡ Physics", chem: "🧪 Chemistry", bio: "🧬 Biology", maths: "📐 Maths" };
  // DATA[board][class][subject] = rows. BOOK["board-class-subject"] = which book it is.
  const DATA = { punjab: {}, federal: {} };
  const BOOK = {};
  const set = (board, cls, sub, book, rows) => { (DATA[board][cls] = DATA[board][cls] || {})[sub] = rows; BOOK[`${board}-${cls}-${sub}`] = book; };

  // ===== DATA START =====
  set("punjab", 11, "chem", "FSc Part 1, new Punjab book (2025-26 onwards)", [[1, "Periodic Table and Periodic Properties", ["11-3"], "full"], [2, "Atomic Structure", ["11-2"], "full"], [3, "Chemical Bonding", ["11-4"], "full"], [4, "Stoichiometry", ["11-1"], "full"], [5, "States and Phases of Matter", ["11-5"], "part"], [6, "Chemical Energetics", ["11-5"], "full"], [7, "Reaction Kinetics", ["12-3"], "full"], [8, "Chemical Equilibrium", ["11-6"], "full"], [9, "Acid-Base Chemistry", ["11-6"], "full"], [10, "Electrochemistry", ["11-7", "12-2"], "full"], [11, "Hydrocarbons", ["11-9", "11-8"], "full"], [12, "Nitrogen and Sulfur", [], ""], [13, "Halogens", [], ""], [14, "Atmosphere", [], ""], [15, "Basic Separation Techniques", ["11-8"], "part"], [16, "Lab Safety and Practical Skills", [], ""]]);
  set("punjab", 12, "chem", "FSc Part 2, new Punjab book (2026-27 onwards)", [[17, "Group 2 Elements", [], ""], [18, "Transition Metals", ["12-4", "12-5"], "full"], [19, "Basics of Organic Chemistry", ["11-8"], "full"], [20, "Aromatic Hydrocarbons", ["11-9"], "full"], [21, "Halogenoalkanes", ["12-6"], "full"], [22, "Hydroxy Compounds", ["12-7"], "full"], [23, "Carbonyl Compounds and Carboxylic Acids", ["12-8"], "full"], [24, "Organic Nitrogen Compounds", ["12-9"], "full"], [25, "Organic Synthesis", ["12-6", "12-7", "12-8", "12-9"], "part"], [26, "Polymers", [], ""], [27, "Biochemistry", ["12-10"], "full"], [28, "Chromatography", ["11-8"], "part"], [29, "Spectroscopy 1", [], ""], [30, "Spectroscopy 2 (NMR)", [], ""], [31, "Materials and Energy", [], ""], [32, "Medicine, Agriculture and Industry", [], ""], [33, "Water", [], ""]]);
  // ===== DATA END =====

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const rowsOf = st => ((DATA[st.board] || {})[st.cls] || {})[st.sub] || [];
  const order = k => { const [c, n] = String(k).split("-").map(Number); return c * 10000 + n; };
  // Every Chemophile chapter one book needs, in order.
  const keysOf = st => [...new Set(rowsOf(st).flatMap(r => r[2]))].sort((a, b) => order(a) - order(b));
  const classesOf = board => Object.keys(DATA[board] || {}).map(Number).sort((a, b) => a - b);
  const subjectsOf = (board, cls) => Object.keys(SUBJECTS).filter(s => ((DATA[board] || {})[cls] || {})[s]);
  // A sensible state: the board, class and subject asked for, or the nearest one there is a list for.
  function fix(st) {
    const board = classesOf(st.board).length ? st.board : Object.keys(BOARDS).find(b => classesOf(b).length) || "punjab", cs = classesOf(board);
    const cls = cs.includes(+st.cls) ? +st.cls : (cs.includes(11) ? 11 : cs[0]), ss = subjectsOf(board, cls);
    return { board, cls, sub: ss.includes(st.sub) ? st.sub : (ss.includes("chem") ? "chem" : ss[0]) };
  }
  const chips = (name, list, on) => `<div class="pk-chips" role="group">${list.map(([v, t]) => `<button type="button" class="chip${String(v) === String(on) ? " on" : ""}" data-pk-${name}="${v}" aria-pressed="${String(v) === String(on)}">${esc(t)}</button>`).join("")}</div>`;

  // Draws the picker and the list into box. o.chip(key) → HTML for one Chemophile chapter (or "" to skip it),
  // o.foot(keys, state) → HTML under the list, o.save(state) when the student changes the board, class or subject.
  function ui(box, start, o) {
    let st = fix(start || {});
    const draw = () => {
      const rows = rowsOf(st), book = BOOK[`${st.board}-${st.cls}-${st.sub}`] || "";
      box.innerHTML = chips("board", Object.entries(BOARDS).filter(([b]) => classesOf(b).length), st.board)
        + chips("cls", classesOf(st.board).map(c => [c, CLASSES[c]]), st.cls)
        + chips("sub", subjectsOf(st.board, st.cls).map(s => [s, SUBJECTS[s]]), st.sub)
        + (book ? `<p class="pk-book">${esc(book)}</p>` : "")
        + `<ol class="pk-list">${rows.map(([no, t, ks, how]) => { const m = ks.map(o.chip).filter(Boolean);
          return `<li><b>Ch ${esc(no)}. ${esc(t)}</b>${m.length ? `<div class="pk-match">${m.join("")}</div>${how === "part" ? `<span class="pk-part">Covers part of this chapter.</span>` : ""}`
            : `<span class="pk-none">Not in Chemophile yet. Read it from your textbook.</span>`}</li>`; }).join("")}</ol>`
        + (o.foot ? o.foot(keysOf(st), st) : "");
    };
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-pk-board],[data-pk-cls],[data-pk-sub]"); if (!b) return;
      if (b.dataset.pkBoard) st = fix({ board: b.dataset.pkBoard, cls: st.cls, sub: st.sub });
      else if (b.dataset.pkCls) st = fix({ board: st.board, cls: +b.dataset.pkCls, sub: st.sub });
      else st = fix({ board: st.board, cls: st.cls, sub: b.dataset.pkSub });
      draw(); if (o.save) o.save(st);
    });
    draw();
    return { redraw: draw };
  }
  window.PK = { BOARDS, CLASSES, SUBJECTS, DATA, BOOK, keysOf, fix, ui };
})();
