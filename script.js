const LEVELS = [
  {
    name: "ด่าน 1",
    inputs: ["A", "B"],
    gateLabel: "A AND B",
    expr: (v) => v.A && v.B,
    desc: "หลอดไฟติดเมื่อ A เป็นจริง และ B เป็นจริง พร้อมกัน (AND)"
  },
  {
    name: "ด่าน 2",
    inputs: ["A", "B"],
    gateLabel: "A OR B",
    expr: (v) => v.A || v.B,
    desc: "หลอดไฟติดเมื่อ A เป็นจริง หรือ B เป็นจริง อย่างน้อยหนึ่งตัว (OR)"
  },
  {
    name: "ด่าน 3",
    inputs: ["A", "B"],
    gateLabel: "NOT (A AND B)",
    expr: (v) => !(v.A && v.B),
    desc: "หลอดไฟติดเมื่อ ไม่ใช่กรณีที่ A และ B เป็นจริงพร้อมกัน (NAND)"
  },
  {
    name: "ด่าน 4",
    inputs: ["A", "B", "C"],
    gateLabel: "(A AND B) OR C",
    expr: (v) => (v.A && v.B) || v.C,
    desc: "หลอดไฟติดเมื่อ (A และ B เป็นจริงพร้อมกัน) หรือ C เป็นจริง"
  },
  {
    name: "ด่าน 5",
    inputs: ["A", "B", "C"],
    gateLabel: "A XOR (B AND C)",
    expr: (v) => v.A !== (v.B && v.C),
    desc: "หลอดไฟติดเมื่อ A แตกต่างจากผลลัพธ์ของ (B AND C) — ฝึกความเข้าใจ XOR และการรวมเกต"
  }
];

let levelIdx = 0;
let state = {};
let found = new Set();

function allCombos(inputs) {
  const n = inputs.length;
  const combos = [];
  for (let i = 0; i < 1 << n; i++) {
    const v = {};
    inputs.forEach((name, idx) => {
      v[name] = !!((i >> (n - 1 - idx)) & 1);
    });
    combos.push(v);
  }
  return combos;
}

function comboKey(v, inputs) {
  return inputs.map((n) => (v[n] ? "1" : "0")).join("");
}

function targetCombos(level) {
  return allCombos(level.inputs).filter((v) => level.expr(v));
}

function loadLevel(idx) {
  levelIdx = idx;
  const level = LEVELS[idx];
  state = {};
  level.inputs.forEach((n) => (state[n] = false));
  found = new Set();

  document.getElementById("level-label").textContent =
    level.name + " / " + LEVELS.length;
  document.getElementById("formula").textContent = "output = " + level.gateLabel;

  renderSwitches();
  renderComboGrid();

  document.getElementById("msg").innerHTML =
    '<div class="msg-box info"><p style="margin:0;">' + level.desc + "</p></div>";

  drawCircuit();
}

function renderSwitches() {
  const level = LEVELS[levelIdx];
  const wrap = document.getElementById("switches");
  wrap.innerHTML = "";
  level.inputs.forEach((n) => {
    const on = state[n];
    const btn = document.createElement("button");
    btn.className = "switch-btn" + (on ? " on" : "");
    btn.innerHTML =
      n + '<span class="state">' + (on ? "1 (จริง)" : "0 (เท็จ)") + "</span>";
    btn.addEventListener("click", () => toggleSwitch(n));
    wrap.appendChild(btn);
  });
}

function toggleSwitch(n) {
  state[n] = !state[n];
  renderSwitches();
  drawCircuit();
  checkCombo();
}

function checkCombo() {
  const level = LEVELS[levelIdx];
  const out = level.expr(state);
  if (out) {
    const key = comboKey(state, level.inputs);
    if (!found.has(key)) {
      found.add(key);
      renderComboGrid();
      const targets = targetCombos(level);
      if (found.size === targets.length) {
        checkWin();
      }
    }
  }
}

function renderComboGrid() {
  const level = LEVELS[levelIdx];
  const targets = targetCombos(level);
  document.getElementById("total-count").textContent = targets.length;
  document.getElementById("found-count").textContent = found.size;

  const grid = document.getElementById("combo-grid");
  grid.innerHTML = "";
  targets.forEach((v) => {
    const key = comboKey(v, level.inputs);
    const ok = found.has(key);
    const label = level.inputs.map((n) => n + "=" + (v[n] ? "1" : "0")).join(", ");
    const chip = document.createElement("span");
    chip.className = "combo-chip" + (ok ? " found" : "");
    chip.textContent = (ok ? "\u2713 " : "") + label;
    grid.appendChild(chip);
  });
}

function checkWin() {
  const msg = document.getElementById("msg");
  if (levelIdx < LEVELS.length - 1) {
    msg.innerHTML =
      '<div class="msg-box success"><p>ครบทุกแบบแล้ว เก่งมาก!</p>' +
      '<button class="next-btn" id="next-level-btn">ด่านต่อไป &rarr;</button></div>';
    document
      .getElementById("next-level-btn")
      .addEventListener("click", () => loadLevel(levelIdx + 1));
  } else {
    msg.innerHTML =
      '<div class="msg-box success"><p>ผ่านครบทุกด่าน เข้าใจตรรกะวงจรแล้ว!</p>' +
      '<button class="next-btn" id="restart-btn">เล่นใหม่ทั้งหมด</button></div>';
    document
      .getElementById("restart-btn")
      .addEventListener("click", () => loadLevel(0));
  }
}

function drawCircuit() {
  const level = LEVELS[levelIdx];
  const out = level.expr(state);
  const svg = document.getElementById("circuit");
  const inputs = level.inputs;
  const n = inputs.length;
  const startY = n === 2 ? 50 : 35;
  const gapY = n === 2 ? 80 : 55;

  let html =
    '<defs><marker id="arrowc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
    '<path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</marker></defs>";

  inputs.forEach((name, i) => {
    const y = startY + i * gapY;
    const on = state[name];
    const col = on ? "#1D9E75" : "#888780";
    html +=
      '<line x1="50" y1="' +
      y +
      '" x2="150" y2="90" stroke="' +
      col +
      '" stroke-width="2" fill="none" marker-end="url(#arrowc)"/>';
    html +=
      '<circle cx="50" cy="' +
      y +
      '" r="14" fill="' +
      (on ? "#9FE1CB" : "#D3D1C7") +
      '" stroke="' +
      col +
      '" stroke-width="1"/>';
    html +=
      '<text x="50" y="' +
      y +
      '" text-anchor="middle" dominant-baseline="central" style="font-size:13px; font-weight:500; fill:' +
      (on ? "#04342C" : "#444441") +
      ';">' +
      name +
      "</text>";
  });

  html +=
    '<rect x="150" y="65" width="50" height="50" rx="8" fill="#f1efe8" stroke="#d3d1c7" stroke-width="0.5"/>';
  html +=
    '<text x="175" y="90" text-anchor="middle" dominant-baseline="central" style="font-size:11px; fill:#5f5e5a;">' +
    level.gateLabel +
    "</text>";

  const bulbCol = out ? "#FAC775" : "#D3D1C7";
  const bulbStroke = out ? "#854F0B" : "#888780";
  html +=
    '<line x1="200" y1="90" x2="250" y2="90" stroke="' +
    (out ? "#BA7517" : "#888780") +
    '" stroke-width="2" fill="none" marker-end="url(#arrowc)"/>';
  html +=
    '<circle cx="260" cy="90" r="16" fill="' +
    bulbCol +
    '" stroke="' +
    bulbStroke +
    '" stroke-width="1.5"/>';
  html +=
    '<text x="260" y="90" text-anchor="middle" dominant-baseline="central" style="font-size:11px; fill:' +
    (out ? "#412402" : "#444441") +
    ';">' +
    (out ? "ON" : "OFF") +
    "</text>";

  svg.innerHTML = html;
}

document.getElementById("reset-btn").addEventListener("click", () => loadLevel(levelIdx));
document.getElementById("restart-all-btn").addEventListener("click", () => loadLevel(0));

loadLevel(0);
