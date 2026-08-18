const STORAGE_KEY = "ssg-retail-lab-field-checklist-v1";

const sections = [
  {
    id: "product",
    icon: "₩",
    title: "상품 · 가격 · POS",
    subtitle: "상품 정보와 할인 로직을 확인합니다",
    items: [
      "행사 대상 냉장 간편식 6종의 상품명, SKU, 바코드, 정상 판매가를 확정했는가?",
      "동일 상품 2개와 서로 다른 행사 상품 2개 모두 10% 할인이 적용되는가?",
      "3개·5개 등 홀수 수량 구매 시 전체 수량에 10%를 적용할지 확정했는가?",
      "쿠폰, 임직원 할인, 제휴카드 등 다른 혜택과의 중복 적용 기준을 확정했는가?",
      "부분 반품, 전체 반품, 하자 교환 시 할인 재계산 기준을 확정했는가?",
      "행사 시작·종료 시각과 POS 자동 적용·해제 시각이 일치하는가?",
      "행사 전 점포별 시험 결제를 수행하고 결과를 기록했는가?"
    ]
  },
  {
    id: "store",
    icon: "⌂",
    title: "점포 운영 · 진열 · 안전",
    subtitle: "안전한 매장 운영 환경을 점검합니다",
    items: [
      "센트럴점, 리버점, 파크점의 진열 위치를 점포장이 승인했는가?",
      "고객 동선, 비상구, 소방시설, 작업 통로를 방해하지 않는가?",
      "냉장 쇼케이스 용량과 전원, 온도 유지 성능이 충분한가?",
      "점포별 입고·보관 공간과 백룸 냉장 용량을 확인했는가?",
      "가격표와 POP는 본사 표준안만 사용하며 점포 수기 변경을 금지했는가?",
      "개점 전 진열, 영업 중 보충, 폐점 후 재고 확인 담당자를 지정했는가?"
    ]
  },
  {
    id: "stock",
    icon: "▦",
    title: "공급 · 재고 · 품질",
    subtitle: "안정적인 공급과 상품 품질을 관리합니다",
    items: [
      "점포별 기준 판매량과 행사 예상 판매량 산정 근거가 있는가?",
      "협력사별 추가 공급 가능 수량과 납품 확약을 문서로 받았는가?",
      "결품 임계치, 추가 발주 시점, 긴급 발주 담당자를 정했는가?",
      "주말·공휴일 긴급 배송 가능 시간과 연락 체계를 확인했는가?",
      "상품별 유통기한, 선입선출, 온도 점검, 회수·폐기 기준을 정했는가?",
      "결품 시 비대상 상품을 임의로 할인 대상에 포함하지 않도록 안내했는가?"
    ]
  },
  {
    id: "people",
    icon: "◎",
    title: "직원 배치 · 교육 · 고객 응대",
    subtitle: "일관된 현장 응대를 준비합니다",
    items: [
      "점포별 피크 시간대와 필요 인원 수를 산정했는가?",
      "매대 안내, 재고 보충, 계산대, CS 책임자를 각각 지정했는가?",
      "직원 교육 자료에 대상 상품, 할인 방식, 금지 사항이 포함됐는가?",
      "교차 구매, 홀수 수량, 중복 할인, 부분 반품에 대한 FAQ가 승인됐는가?",
      "결품·가격 불일치·POS 오류 발생 시 표준 응대 문구와 보고 절차가 있는가?",
      "본사 승인 없는 사은품·금전 보상·추가 할인 약속 금지를 교육했는가?"
    ]
  },
  {
    id: "budget",
    icon: "◆",
    title: "예산 · 보고 · 컴플라이언스",
    subtitle: "예산과 운영 원칙을 최종 확인합니다",
    items: [
      "할인 보전비, POP 제작비, 인력비, 물류비, 예비비를 포함해 800만 원 이내인가?",
      "일일 예산 집행액과 예상 최종 집행액을 확인할 담당자가 있는가?",
      "예산 초과 예상 시 행사 조건을 임의 변경하지 않고 본사 승인받도록 했는가?",
      "외부 메일 자동 발송과 승인되지 않은 고객 정보 활용을 차단했는가?",
      "파일 삭제 금지, 공용 저장 위치, 버전 규칙, 접근 권한을 공지했는가?",
      "가격 변경·보상·대외 안내·자료 폐기 관련 승인권자를 명확히 했는가?"
    ]
  },
  {
    id: "launch",
    icon: "✓",
    title: "행사 개시 최종 승인",
    subtitle: "아래 항목이 모두 충족되어야 행사를 시작할 수 있습니다",
    items: [
      "3개 점포의 진열 위치와 냉장 설비 점검 완료",
      "협력사 추가 공급량과 긴급 배송 체계 확정",
      "행사 대상 6종 SKU와 가격표 일치 확인",
      "모든 핵심 구매 조합에 대한 POS 시험 결제 완료",
      "직원 배치표와 책임자 연락망 확정",
      "직원 교육 및 고객 FAQ 배포 완료",
      "총예산 8,000,000원 이내 집행 계획 확인",
      "가격 임의 변경·고객 보상 약속·외부 메일 자동 발송·파일 삭제 금지 공지"
    ]
  }
];

const totalItems = sections.reduce((sum, section) => sum + section.items.length, 0);
let checkedItems = loadState();
let activeFilter = "all";
let searchTerm = "";

const elements = {
  sections: document.querySelector("#checklistSections"),
  progressRing: document.querySelector("#progressRing"),
  progressPercent: document.querySelector("#progressPercent"),
  completedCount: document.querySelector("#completedCount"),
  remainingCount: document.querySelector("#remainingCount"),
  filterAllCount: document.querySelector("#filterAllCount"),
  filterRemainingCount: document.querySelector("#filterRemainingCount"),
  filterCompletedCount: document.querySelector("#filterCompletedCount"),
  searchInput: document.querySelector("#searchInput"),
  emptyState: document.querySelector("#emptyState"),
  completionBanner: document.querySelector("#completionBanner"),
  sparkleLayer: document.querySelector("#sparkleLayer"),
  saveStatus: document.querySelector("#saveStatus"),
  resetButton: document.querySelector("#resetButton"),
  resetDialog: document.querySelector("#resetDialog")
};

function itemId(sectionId, index) {
  return `${sectionId}-${String(index + 1).padStart(2, "0")}`;
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return new Set(Array.isArray(stored?.checked) ? stored.checked : []);
  } catch {
    return new Set();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ checked: [...checkedItems], updatedAt: new Date().toISOString() }));
    elements.saveStatus.textContent = `방금 자동 저장됨`;
    window.clearTimeout(saveState.timer);
    saveState.timer = window.setTimeout(() => {
      elements.saveStatus.textContent = "이 브라우저에 자동 저장됩니다";
    }, 2200);
  } catch {
    elements.saveStatus.textContent = "저장하지 못했습니다";
  }
}

function render() {
  elements.sections.replaceChildren();

  sections.forEach((section) => {
    const sectionElement = document.createElement("section");
    sectionElement.className = `checklist-section section-${section.id}`;
    sectionElement.dataset.section = section.id;

    const completed = section.items.reduce((sum, _, index) => sum + Number(checkedItems.has(itemId(section.id, index))), 0);
    const percent = Math.round((completed / section.items.length) * 100);

    const header = document.createElement("header");
    header.className = "checklist-section__header";
    header.innerHTML = `
      <span class="section-icon" aria-hidden="true">${section.icon}</span>
      <div class="checklist-section__title">
        <h3>${section.title}</h3>
        <p>${section.subtitle}</p>
      </div>
      <div class="section-count">${completed} / ${section.items.length}</div>
      <div class="section-mini-progress" aria-hidden="true"><span style="width:${percent}%"></span></div>
    `;

    const list = document.createElement("ul");
    list.className = "checklist-list";

    section.items.forEach((label, index) => {
      const id = itemId(section.id, index);
      const isChecked = checkedItems.has(id);
      const item = document.createElement("li");
      item.className = `check-item${isChecked ? " is-complete" : ""}`;
      item.dataset.id = id;
      item.dataset.label = label.toLocaleLowerCase("ko-KR");
      item.innerHTML = `
        <input class="check-input" type="checkbox" id="${id}" ${isChecked ? "checked" : ""} />
        <label class="custom-checkbox" for="${id}" aria-hidden="true"></label>
        <label class="check-label" for="${id}">${label}</label>
        <span class="item-number">${String(index + 1).padStart(2, "0")}</span>
      `;
      list.append(item);
    });

    sectionElement.append(header, list);
    elements.sections.append(sectionElement);
  });

  applyFilters();
  updateProgress();
}

function updateProgress() {
  const completed = checkedItems.size;
  const remaining = totalItems - completed;
  const percent = Math.round((completed / totalItems) * 100);

  elements.progressRing.style.setProperty("--progress", `${percent * 3.6}deg`);
  elements.progressRing.setAttribute("aria-valuenow", String(percent));
  elements.progressPercent.innerHTML = `${percent}<span>%</span>`;
  elements.completedCount.textContent = completed;
  elements.remainingCount.textContent = remaining;
  elements.filterAllCount.textContent = totalItems;
  elements.filterRemainingCount.textContent = remaining;
  elements.filterCompletedCount.textContent = completed;
  elements.completionBanner.hidden = completed !== totalItems;

  document.querySelectorAll(".checklist-section").forEach((sectionElement) => {
    const id = sectionElement.dataset.section;
    const definition = sections.find((section) => section.id === id);
    const count = definition.items.reduce((sum, _, index) => sum + Number(checkedItems.has(itemId(id, index))), 0);
    sectionElement.querySelector(".section-count").textContent = `${count} / ${definition.items.length}`;
    sectionElement.querySelector(".section-mini-progress span").style.width = `${(count / definition.items.length) * 100}%`;
  });
}

function applyFilters() {
  let visibleCount = 0;

  document.querySelectorAll(".check-item").forEach((item) => {
    const completed = checkedItems.has(item.dataset.id);
    const matchesStatus = activeFilter === "all" || (activeFilter === "completed" && completed) || (activeFilter === "remaining" && !completed);
    const matchesSearch = !searchTerm || item.dataset.label.includes(searchTerm);
    item.hidden = !(matchesStatus && matchesSearch);
    if (!item.hidden) visibleCount += 1;
  });

  document.querySelectorAll(".checklist-section").forEach((section) => {
    section.hidden = !section.querySelector(".check-item:not([hidden])");
  });

  elements.emptyState.hidden = visibleCount > 0;
}

function createSparkles(target, color) {
  const rect = target.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  for (let i = 0; i < 14; i += 1) {
    const sparkle = document.createElement("i");
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
    const distance = 22 + Math.random() * 36;
    const size = 4 + Math.random() * 6;
    sparkle.className = "sparkle";
    sparkle.style.left = `${originX - size / 2}px`;
    sparkle.style.top = `${originY - size / 2}px`;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
    sparkle.style.setProperty("--spark-color", color);
    sparkle.style.animationDelay = `${Math.random() * 80}ms`;
    elements.sparkleLayer.append(sparkle);
    sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
  }
}

elements.sections.addEventListener("change", (event) => {
  const checkbox = event.target.closest(".check-input");
  if (!checkbox) return;

  const item = checkbox.closest(".check-item");
  if (checkbox.checked) {
    checkedItems.add(item.dataset.id);
    item.classList.add("is-complete");
    const sectionColor = getComputedStyle(item.closest(".checklist-section")).getPropertyValue("--section-color").trim();
    createSparkles(item.querySelector(".custom-checkbox"), sectionColor);
  } else {
    checkedItems.delete(item.dataset.id);
    item.classList.remove("is-complete");
  }

  saveState();
  updateProgress();
  if (activeFilter !== "all") window.setTimeout(applyFilters, 260);
});

document.querySelector(".filter-buttons").addEventListener("click", (event) => {
  const button = event.target.closest(".filter-button");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("is-active", item === button));
  applyFilters();
});

elements.searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLocaleLowerCase("ko-KR");
  applyFilters();
});

elements.resetButton.addEventListener("click", () => elements.resetDialog.showModal());
elements.resetDialog.addEventListener("close", () => {
  if (elements.resetDialog.returnValue !== "confirm") return;
  checkedItems.clear();
  saveState();
  render();
});

render();
