const DATA_URL = "./data.json";
const ICON_BASE = "./assets/images/";

function safeText(text) {
  return String(text ?? "");
}

function iconPath(iconValue) {

  const icon = safeText(iconValue);
    return iconValue
}

function renderSummaryItems(data) {
  const list = document.getElementById("summary-list");
  if (!list) return;

  list.innerHTML = "";

  data.forEach((item) => {
    const category = safeText(item.category);
    const score = Number(item.score);

    const li = document.createElement("li");
    li.className = "item";
    li.dataset.type = category;

    li.innerHTML = `
      <div class="item__left">
        <img src="${iconPath(item.icon)}" alt="" aria-hidden="true" />
        <span class="item__name">${category}</span>
      </div>
      <div class="item__score">${Number.isFinite(score) ? score : 0}<span>/ 100</span></div>
    `;

    list.appendChild(li);
  });
}

function setOverallScore(data, mode = "design") {
  // mode:
  // - "design": 디자인 예시처럼 76 고정
  // - "average": data.json 평균으로 계산
  const scoreNumEl = document.getElementById("score-num");
  const scoreOutofEl = document.getElementById("score-outof");
  if (!scoreNumEl || !scoreOutofEl) return;

  scoreOutofEl.textContent = "100";

  if (mode === "average") {
    const scores = data.map((d) => Number(d.score)).filter((n) => Number.isFinite(n));
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    scoreNumEl.textContent = String(avg);
    return;
  }

  // 디자인 기본값
  scoreNumEl.textContent = "76";
}

async function init() {
  try {
    const res = await fetch(DATA_URL);
    if (!res.ok) throw new Error(`Failed to load data.json (${res.status})`);
    const data = await res.json();

    if (!Array.isArray(data)) throw new Error("data.json is not an array");

    renderSummaryItems(data);

    // ✅ 필요하면 "average"로 바꾸면 왼쪽 점수도 자동 계산됨
    setOverallScore(data, "design");
  } catch (err) {
    console.error(err);

    // data.json 로드 실패해도 페이지가 깨지지 않게 최소한의 fallback
    const list = document.getElementById("summary-list");
    if (list && list.children.length === 0) {
      list.innerHTML = `
        <li class="item" data-type="Reaction">
          <div class="item__left">
            <img src="./images/icon-reaction.svg" alt="" aria-hidden="true" />
            <span class="item__name">Reaction</span>
          </div>
          <div class="item__score">80<span>/ 100</span></div>
        </li>
        <li class="item" data-type="Memory">
          <div class="item__left">
            <img src="./images/icon-memory.svg" alt="" aria-hidden="true" />
            <span class="item__name">Memory</span>
          </div>
          <div class="item__score">92<span>/ 100</span></div>
        </li>
        <li class="item" data-type="Verbal">
          <div class="item__left">
            <img src="./images/icon-verbal.svg" alt="" aria-hidden="true" />
            <span class="item__name">Verbal</span>
          </div>
          <div class="item__score">61<span>/ 100</span></div>
        </li>
        <li class="item" data-type="Visual">
          <div class="item__left">
            <img src="./images/icon-visual.svg" alt="" aria-hidden="true" />
            <span class="item__name">Visual</span>
          </div>
          <div class="item__score">72<span>/ 100</span></div>
        </li>
      `;
    }
  }
}

init();
