const componentTypes = {
  wire: {
    pins: 2,
    mode: "pair",
    accent: "#e4572e",
    paletteVerb: "선택",
  },
  resistor: {
    pins: 2,
    mode: "pair",
    accent: "#2f855a",
    paletteVerb: "선택",
  },
  capacitor: {
    pins: 2,
    mode: "pair",
    accent: "#2563eb",
    paletteVerb: "선택",
  },
  led: {
    pins: 2,
    mode: "pair",
    accent: "#dc2626",
    paletteVerb: "선택",
  },
  transistor: {
    pins: 3,
    mode: "multi",
    accent: "#ca8a04",
    paletteVerb: "선택",
  },
  dip8: {
    pins: 1,
    mode: "dip8",
    accent: "#0f766e",
    paletteVerb: "선택",
  },
  switch: {
    pins: 2,
    mode: "pair",
    accent: "#475569",
    paletteVerb: "선택",
  },
  sensor: {
    pins: 3,
    mode: "multi",
    accent: "#7c3aed",
    paletteVerb: "선택",
  },
};

const componentTypeLabels = {
  wire: "점퍼선",
  resistor: "저항",
  capacitor: "커패시터",
  led: "LED",
  transistor: "트랜지스터",
  dip8: "8핀 IC",
  switch: "스위치",
  sensor: "센서",
};

const weeks = [
  {
    id: "week-0",
    label: "OT",
    title: "오리엔테이션과 브레드보드 기초",
    goal: "브레드보드 구조, 전원 레일 극성, 기본 실험실 안전 수칙을 익힌다.",
    summary:
      "정규 실험 전에 전원 레일 연결 구조와 가운데 홈의 역할을 이해하고, 위험이 낮은 기본 배치를 연습하는 주차입니다.",
    stock: [
      { id: "w0-wire", type: "wire", label: "점퍼선", quantity: 18, description: "간단한 연결과 연속성 확인 연습에 사용하는 기본 배선입니다." },
      { id: "w0-res-1k", type: "resistor", label: "1 kΩ 저항", quantity: 6, description: "전류 제한과 기본 직렬 회로에 사용하는 시작용 저항입니다." },
      { id: "w0-led-red", type: "led", label: "빨간 LED", quantity: 4, description: "극성과 직렬 연결 개념을 확인할 때 사용합니다." },
      { id: "w0-breadboard", label: "하프 사이즈 브레드보드", quantity: 1, placeable: false, description: "이번 실험의 기본 작업 보드입니다." },
      { id: "w0-meter", label: "디지털 멀티미터", quantity: 1, placeable: false, description: "연속성 및 전압 확인에 사용하는 기준 장비입니다." },
    ],
  },
  {
    id: "week-2",
    label: "2주차",
    title: "옴의 법칙과 직렬 회로",
    goal: "간단한 저항 회로의 전류와 전압 강하를 예측한다.",
    summary:
      "실험실에 들어가기 전에 직렬 저항 체인을 미리 그려 보고, 전원 레일과 예상 노드 전압을 정리할 수 있습니다.",
    stock: [
      { id: "w2-wire", type: "wire", label: "점퍼선", quantity: 22, description: "직렬 회로를 구성할 때 쓰는 짧은 연결선입니다." },
      { id: "w2-res-330", type: "resistor", label: "330 Ω 저항", quantity: 5, description: "LED 전류 제한과 직렬 회로 실험에 사용합니다." },
      { id: "w2-res-1k", type: "resistor", label: "1 kΩ 저항", quantity: 6, description: "계산과 측정을 비교하기 위한 기본 저항입니다." },
      { id: "w2-led", type: "led", label: "초록 LED", quantity: 3, description: "간단한 시험 회로의 동작 확인용 표시 부품입니다." },
      { id: "w2-psu", label: "직류 전원공급기", quantity: 1, placeable: false, description: "안정된 DC 전원을 제공합니다." },
    ],
  },
  {
    id: "week-3",
    label: "3주차",
    title: "KCL, KVL과 병렬 분기",
    goal: "노드 전류 보존과 루프 전압 관계를 이해한다.",
    summary:
      "분기점이 많은 회로를 보기 좋게 배치하는 연습에 초점을 둡니다. 전류가 나뉘는 경로를 미리 정리해 두면 실험이 훨씬 수월해집니다.",
    stock: [
      { id: "w3-wire", type: "wire", label: "점퍼선", quantity: 24, description: "분기 노드를 유연하게 연결할 수 있는 기본 배선입니다." },
      { id: "w3-res-1k", type: "resistor", label: "1 kΩ 저항", quantity: 6, description: "병렬 가지에 사용하는 기본 저항입니다." },
      { id: "w3-res-2k2", type: "resistor", label: "2.2 kΩ 저항", quantity: 4, description: "가지별 전류 비교를 위한 대체 저항입니다." },
      { id: "w3-switch", type: "switch", label: "미니 스위치", quantity: 2, description: "분기 경로를 켜고 끄며 전류 변화를 측정할 때 사용합니다." },
      { id: "w3-meter", label: "디지털 멀티미터", quantity: 1, placeable: false, description: "분기 전류 측정에 필요한 장비입니다." },
    ],
  },
  {
    id: "week-4",
    label: "4주차",
    title: "다이오드와 LED 바이어스",
    goal: "극성을 정확히 배치하고 순방향 전압 특성을 예상한다.",
    summary:
      "다이오드 방향, 직렬 저항 조합, 측정 지점을 실제 조립 전에 미리 설계해 볼 수 있는 주차입니다.",
    stock: [
      { id: "w4-wire", type: "wire", label: "점퍼선", quantity: 24, description: "기본 배선에 사용하는 일반 연결선입니다." },
      { id: "w4-res-330", type: "resistor", label: "330 Ω 저항", quantity: 5, description: "LED 실험에서 전류 제한용으로 사용하는 저항입니다." },
      { id: "w4-led-red", type: "led", label: "빨간 LED", quantity: 4, description: "다이오드 특성 확인에 사용하는 기본 부품입니다." },
      { id: "w4-led-yellow", type: "led", label: "노란 LED", quantity: 4, description: "색상별 순방향 전압 비교에 사용할 수 있습니다." },
      { id: "w4-diode-note", label: "1N4148 다이오드 세트", quantity: 4, placeable: false, description: "실험실에는 제공되지만 현재 앱에서는 LED처럼 단순 모델로 확장할 수 있습니다." },
    ],
  },
  {
    id: "week-5",
    label: "5주차",
    title: "RC 충전과 방전",
    goal: "시정수 개념을 실제 커패시터 배치와 연결해 이해한다.",
    summary:
      "커패시터가 보드의 어디를 가로지르는지, 저항이 어떻게 연결되는지, 오실로스코프 프로브를 어디에 둘지 미리 생각해 볼 수 있습니다.",
    stock: [
      { id: "w5-wire", type: "wire", label: "점퍼선", quantity: 24, description: "RC 노드를 연결할 때 쓰는 기본 배선입니다." },
      { id: "w5-res-10k", type: "resistor", label: "10 kΩ 저항", quantity: 4, description: "시정수를 정하는 저항입니다." },
      { id: "w5-cap-10u", type: "capacitor", label: "10 uF 커패시터", quantity: 3, description: "과도 응답 실험에 사용하는 전해 커패시터입니다." },
      { id: "w5-switch", type: "switch", label: "푸시 스위치", quantity: 1, description: "충전 시작이나 리셋 동작에 사용합니다." },
      { id: "w5-scope", label: "오실로스코프", quantity: 1, placeable: false, description: "측정할 프로브 위치를 미리 정리해 두면 실험이 더 수월해집니다." },
    ],
  },
  {
    id: "week-6",
    label: "6주차",
    title: "트랜지스터 스위치 회로",
    goal: "베이스, 컬렉터, 이미터 배선을 헷갈리지 않고 구분한다.",
    summary:
      "3핀 소자의 방향을 미리 익히고, 베이스 저항과 LED 부하를 어떻게 놓을지 설계해 두면 실험실에서 훨씬 빠르게 조립할 수 있습니다.",
    stock: [
      { id: "w6-wire", type: "wire", label: "점퍼선", quantity: 24, description: "기본 연결에 사용하는 일반 배선입니다." },
      { id: "w6-transistor", type: "transistor", label: "NPN 트랜지스터", quantity: 3, description: "3개의 핀을 가진 스위칭 소자입니다." },
      { id: "w6-res-1k", type: "resistor", label: "1 kΩ 저항", quantity: 4, description: "베이스 전류 제한용 저항입니다." },
      { id: "w6-led", type: "led", label: "빨간 LED", quantity: 4, description: "출력 동작을 눈으로 확인하는 부하입니다." },
      { id: "w6-psu", label: "직류 전원공급기", quantity: 1, placeable: false, description: "컬렉터 전원을 공급합니다." },
    ],
  },
  {
    id: "week-7",
    label: "7주차",
    title: "연산증폭기 반전 증폭기",
    goal: "8핀 IC를 가운데 홈에 맞춰 안정적으로 배치한다.",
    summary:
      "이번 주 핵심은 DIP 패키지 위치 선정입니다. 먼저 연산증폭기를 가운데 홈에 걸쳐 놓고, 이후 입력과 피드백, 전원 배선을 정리해 볼 수 있습니다.",
    stock: [
      { id: "w7-wire", type: "wire", label: "점퍼선", quantity: 28, description: "신호선과 전원선 연결에 사용합니다." },
      { id: "w7-opamp", type: "dip8", label: "LM358 연산증폭기", quantity: 1, description: "E행 또는 F행의 홀을 클릭하면 패키지가 자동 배치됩니다." },
      { id: "w7-res-10k", type: "resistor", label: "10 kΩ 저항", quantity: 4, description: "입력 및 피드백 저항입니다." },
      { id: "w7-cap-100n", type: "capacitor", label: "100 nF 커패시터", quantity: 2, description: "전원 디커플링에 사용하는 커패시터입니다." },
      { id: "w7-scope", label: "오실로스코프", quantity: 1, placeable: false, description: "이득과 파형 품질 비교에 사용합니다." },
    ],
  },
  {
    id: "week-9",
    label: "9주차",
    title: "비반전 증폭기와 이득 조절",
    goal: "저항 비율에 따른 예상 이득을 비교한다.",
    summary:
      "반전 증폭기 때의 IC 배치 패턴을 재사용하면서, 더 깔끔한 피드백 경로와 기준 전압 배치를 미리 연습할 수 있습니다.",
    stock: [
      { id: "w9-wire", type: "wire", label: "점퍼선", quantity: 28, description: "일반적인 신호 및 전원 연결에 사용합니다." },
      { id: "w9-opamp", type: "dip8", label: "LM358 연산증폭기", quantity: 1, description: "증폭 회로용 8핀 패키지입니다." },
      { id: "w9-res-4k7", type: "resistor", label: "4.7 kΩ 저항", quantity: 4, description: "피드백 또는 바이어스 저항으로 사용합니다." },
      { id: "w9-res-10k", type: "resistor", label: "10 kΩ 저항", quantity: 4, description: "이득 설정용 저항입니다." },
      { id: "w9-cap-100n", type: "capacitor", label: "100 nF 커패시터", quantity: 2, description: "바이패스용 커패시터입니다." },
    ],
  },
  {
    id: "week-10",
    label: "10주차",
    title: "능동 필터 설계",
    goal: "신호 경로 순서와 커패시터 방향을 초기에 정리한다.",
    summary:
      "각 RC 가지가 연산증폭기 주변 어디에 들어가는지 미리 설계하면, 실제 측정 중에도 회로가 훨씬 읽기 쉬워집니다.",
    stock: [
      { id: "w10-wire", type: "wire", label: "점퍼선", quantity: 30, description: "필터 단계 주변의 촘촘한 배선에 사용합니다." },
      { id: "w10-opamp", type: "dip8", label: "LM358 연산증폭기", quantity: 1, description: "능동 필터의 핵심 8핀 패키지입니다." },
      { id: "w10-res-10k", type: "resistor", label: "10 kΩ 저항", quantity: 6, description: "필터 가지에 사용하는 저항입니다." },
      { id: "w10-cap-10n", type: "capacitor", label: "10 nF 커패시터", quantity: 4, description: "주파수 특성을 정하는 커패시터입니다." },
      { id: "w10-cap-100n", type: "capacitor", label: "100 nF 커패시터", quantity: 2, description: "추가 필터링이나 바이패스용으로 사용합니다." },
    ],
  },
  {
    id: "week-11",
    label: "11주차",
    title: "비교기와 임계값 검출",
    goal: "기준 전압, 입력 신호, 출력 구간을 명확히 배치한다.",
    summary:
      "실제 입력 신호를 넣기 전에 임계값 노드와 출력 경로를 미리 정리해 두면 비교기 배선 실수를 크게 줄일 수 있습니다.",
    stock: [
      { id: "w11-wire", type: "wire", label: "점퍼선", quantity: 28, description: "비교기 회로 배선용 기본 연결선입니다." },
      { id: "w11-opamp", type: "dip8", label: "LM358 / 비교기 IC", quantity: 1, description: "가운데 홈에 걸쳐 안정적으로 배치합니다." },
      { id: "w11-res-10k", type: "resistor", label: "10 kΩ 저항", quantity: 5, description: "임계값 분압 회로에 사용하는 저항입니다." },
      { id: "w11-led", type: "led", label: "표시 LED", quantity: 2, description: "출력 상태를 시각적으로 보여 줍니다." },
      { id: "w11-sensor", type: "sensor", label: "광센서 모듈", quantity: 1, description: "3핀 입력 소스로 사용하는 센서입니다." },
    ],
  },
  {
    id: "week-12",
    label: "12주차",
    title: "발진기와 파형 생성",
    goal: "타이밍 루프와 피드백 배치를 시각적으로 이해한다.",
    summary:
      "피드백 경로, 타이밍 커패시터, 출력 표시 구간을 미리 분리해 보며 자기 구동 파형 회로를 설계하는 데 도움을 줍니다.",
    stock: [
      { id: "w12-wire", type: "wire", label: "점퍼선", quantity: 30, description: "타이밍 및 출력 경로 연결에 사용하는 배선입니다." },
      { id: "w12-opamp", type: "dip8", label: "LM358 연산증폭기", quantity: 1, description: "발진 회로 중심이 되는 8핀 패키지입니다." },
      { id: "w12-res-100k", type: "resistor", label: "100 kΩ 저항", quantity: 4, description: "타이밍 설정용 저항입니다." },
      { id: "w12-cap-1u", type: "capacitor", label: "1 uF 커패시터", quantity: 3, description: "타이밍 설정용 커패시터입니다." },
      { id: "w12-led", type: "led", label: "점멸 LED", quantity: 2, description: "출력 파형 변화를 눈으로 확인할 수 있습니다." },
    ],
  },
  {
    id: "week-13",
    label: "13주차",
    title: "센서 신호 컨디셔닝",
    goal: "전원선과 신호선을 헷갈리지 않게 전치 회로를 배치한다.",
    summary:
      "센서 핀, 기준 네트워크, 연산증폭기 증폭 단계를 미리 구성해 두면 실험실에서는 측정 자체에 더 집중할 수 있습니다.",
    stock: [
      { id: "w13-wire", type: "wire", label: "점퍼선", quantity: 30, description: "일반적인 신호 및 전원 연결에 사용합니다." },
      { id: "w13-sensor", type: "sensor", label: "온도 센서", quantity: 1, description: "3핀 센서 형태를 단순화한 모델입니다." },
      { id: "w13-opamp", type: "dip8", label: "LM358 연산증폭기", quantity: 1, description: "신호 컨디셔닝용 증폭기 패키지입니다." },
      { id: "w13-res-10k", type: "resistor", label: "10 kΩ 저항", quantity: 4, description: "바이어스 설정용 저항입니다." },
      { id: "w13-cap-100n", type: "capacitor", label: "100 nF 커패시터", quantity: 2, description: "바이패스용 커패시터입니다." },
    ],
  },
  {
    id: "week-14",
    label: "14주차",
    title: "최종 설계 점검과 자유 실험",
    goal: "마지막 실험 전에 완성도 높은 사전 배치안을 준비한다.",
    summary:
      "이전 주차에서 사용한 패턴을 조합해 최종 설계 초안을 만들고, 추가로 확인할 측정 항목까지 함께 검토할 수 있습니다.",
    stock: [
      { id: "w14-wire", type: "wire", label: "점퍼선", quantity: 32, description: "범용 연결에 사용하는 기본 배선입니다." },
      { id: "w14-opamp", type: "dip8", label: "LM358 연산증폭기", quantity: 1, description: "선택적으로 사용할 수 있는 증폭기 패키지입니다." },
      { id: "w14-res-10k", type: "resistor", label: "10 kΩ 저항", quantity: 6, description: "여러 회로에 유연하게 사용할 수 있는 기본 저항입니다." },
      { id: "w14-cap-100n", type: "capacitor", label: "100 nF 커패시터", quantity: 4, description: "범용 커패시터 재고입니다." },
      { id: "w14-led", type: "led", label: "표시 LED", quantity: 3, description: "출력 상태를 눈으로 확인하는 표시 부품입니다." },
      { id: "w14-transistor", type: "transistor", label: "NPN 트랜지스터", quantity: 2, description: "스위칭 회로 확장에 사용할 수 있습니다." },
    ],
  },
];

const sandboxConfig = createSandboxConfig(weeks);

const boardModel = createBoardModel();
const boardHoleMap = new Map(boardModel.holes.map((hole) => [hole.id, hole]));
const wirePalette = ["#e4572e", "#127475", "#2563eb", "#7c3aed", "#ca8a04", "#b83232"];
const moveVectors = {
  up: { col: 0, row: -1 },
  down: { col: 0, row: 1 },
  left: { col: -1, row: 0 },
  right: { col: 1, row: 0 },
};
const storageKeys = {
  current: "breadboard-studio-layouts-v2",
  legacy: "breadboard-studio-layouts-v1",
};

const state = {
  currentMode: "week",
  selectedWeekId: weeks[0].id,
  selectedStockId: null,
  selectedItemId: null,
  draftHoles: [],
  layouts: loadLayouts(),
  message: {
    text: "주차를 선택하고 브레드보드 배치를 시작해 보세요.",
    tone: "neutral",
  },
};

const elements = {
  modeSwitch: document.getElementById("modeSwitch"),
  weekList: document.getElementById("weekList"),
  weekCount: document.getElementById("weekCount"),
  heroWeekLabel: document.getElementById("heroWeekLabel"),
  weekTitle: document.getElementById("weekTitle"),
  weekSummary: document.getElementById("weekSummary"),
  weekGoal: document.getElementById("weekGoal"),
  placedCount: document.getElementById("placedCount"),
  availableCount: document.getElementById("availableCount"),
  inventoryEyebrow: document.getElementById("inventoryEyebrow"),
  inventoryTitle: document.getElementById("inventoryTitle"),
  inventoryHint: document.getElementById("inventoryHint"),
  inventoryList: document.getElementById("inventoryList"),
  activeToolLabel: document.getElementById("activeToolLabel"),
  placementGuide: document.getElementById("placementGuide"),
  breadboardSvg: document.getElementById("breadboardSvg"),
  selectionState: document.getElementById("selectionState"),
  inspectorPanel: document.getElementById("inspectorPanel"),
  placementList: document.getElementById("placementList"),
  placementSummary: document.getElementById("placementSummary"),
  appMessage: document.getElementById("appMessage"),
  clearWeekBtn: document.getElementById("clearWeekBtn"),
  exportBtn: document.getElementById("exportBtn"),
};

bootstrap();

function bootstrap() {
  elements.modeSwitch.addEventListener("click", handleModeSwitchClick);
  elements.clearWeekBtn.addEventListener("click", clearCurrentView);
  elements.exportBtn.addEventListener("click", exportCurrentView);
  elements.breadboardSvg.addEventListener("click", handleBoardClick);
  elements.placementList.addEventListener("click", handlePlacementListClick);
  elements.inspectorPanel.addEventListener("click", handleInspectorClick);
  elements.inspectorPanel.addEventListener("change", handleInspectorChange);
  render();
}

function render() {
  renderModeSwitch();
  renderWeekList();
  renderHero();
  renderInventory();
  renderBoard();
  renderInspector();
  renderPlacedItems();
  renderMessage();
}

function renderModeSwitch() {
  elements.modeSwitch.querySelectorAll("[data-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === state.currentMode);
  });
}

function handleModeSwitchClick(event) {
  const button = event.target.closest("[data-mode]");
  if (!button) {
    return;
  }

  const nextMode = button.dataset.mode;
  if (nextMode === state.currentMode) {
    return;
  }

  state.currentMode = nextMode;
  state.selectedStockId = null;
  state.selectedItemId = null;
  state.draftHoles = [];
  setMessage(
    nextMode === "sandbox"
      ? "샌드박스 모드로 전환했습니다. 공통 부품을 자유롭게 배치해 보세요."
      : "주차별 실험 모드로 돌아왔습니다. 원하는 주차를 선택해 이어서 설계하세요.",
    "neutral"
  );
  render();
}

function renderWeekList() {
  elements.weekCount.textContent =
    state.currentMode === "sandbox" ? "샌드박스 사용 중" : `${weeks.length}개 주차`;
  elements.weekList.innerHTML = weeks
    .map(
      (week) => `
        <button class="week-item${state.currentMode === "week" && week.id === state.selectedWeekId ? " active" : ""}" type="button" data-week-id="${week.id}">
          <strong>${escapeHtml(week.label)}</strong>
          <span>${escapeHtml(week.title)}</span>
        </button>
      `
    )
    .join("");

  elements.weekList.querySelectorAll("[data-week-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentMode = "week";
      state.selectedWeekId = button.dataset.weekId;
      state.selectedStockId = null;
      state.selectedItemId = null;
      state.draftHoles = [];
      setMessage("주차를 바꿨습니다. 부품을 선택해 배치를 이어서 설계하세요.", "neutral");
      render();
    });
  });
}

function renderHero() {
  const currentView = getCurrentView();
  const layout = getCurrentLayout();
  const placeableCount = currentView.stock.filter(isPlaceableItem).length;

  elements.heroWeekLabel.textContent = state.currentMode === "sandbox" ? "모드" : currentView.label;
  elements.weekTitle.textContent = currentView.title;
  elements.weekSummary.textContent = currentView.summary;
  elements.weekGoal.textContent = currentView.goal;
  elements.placedCount.textContent = String(layout.items.length);
  elements.availableCount.textContent = String(placeableCount);
  elements.clearWeekBtn.textContent = state.currentMode === "sandbox" ? "샌드박스 초기화" : "이번 주 초기화";
}

function renderInventory() {
  const currentView = getCurrentView();
  const layout = getCurrentLayout();
  const selectedStock = getSelectedStockItem();

  elements.inventoryEyebrow.textContent = state.currentMode === "sandbox" ? "샌드박스 부품함" : "부품 목록";
  elements.inventoryTitle.textContent = state.currentMode === "sandbox" ? "자유 배치 가능 부품" : "이번 주 사용 가능 부품";
  elements.inventoryHint.textContent =
    state.currentMode === "sandbox"
      ? `공통 부품 ${currentView.stock.length}종`
      : `총 ${currentView.stock.length}개 품목`;
  elements.inventoryList.innerHTML = currentView.stock
    .map((stockItem) => {
      const component = componentTypes[stockItem.type];
      const placeable = isPlaceableItem(stockItem);
      const usedCount = countItemsByStockId(layout, stockItem.id);
      const exhausted = placeable && Number.isFinite(stockItem.quantity) && usedCount >= stockItem.quantity;
      const isActive = selectedStock && selectedStock.id === stockItem.id;
      const quantityLabel = Number.isFinite(stockItem.quantity) ? `${stockItem.quantity}개 보유` : "무제한";
      const pinLabel = placeable ? `${component.pins}개 홀 사용` : "참고용 장비";

      return `
        <article class="inventory-card">
          <div class="inventory-topline">
            <h4>${escapeHtml(stockItem.label)}</h4>
            <span class="badge">${escapeHtml(placeable ? "배치 가능" : "실험 장비")}</span>
          </div>
          <p>${escapeHtml(stockItem.description || "설명이 아직 없습니다.")}</p>
          <div class="inventory-meta">
            <span class="meta-pill">${escapeHtml(quantityLabel)}</span>
            <span class="meta-pill">${escapeHtml(pinLabel)}</span>
            ${placeable ? `<span class="meta-pill">${usedCount}개 배치됨</span>` : ""}
          </div>
          <div class="inventory-actions">
            <span class="panel-meta">${placeable ? `종류: ${componentTypeLabels[stockItem.type] || stockItem.type}` : "현재 보드에 직접 배치하지 않는 장비입니다."}</span>
            <button
              class="use-btn${isActive ? " active" : ""}"
              type="button"
              data-stock-id="${stockItem.id}"
              ${placeable && !exhausted ? "" : "disabled"}
            >
              ${placeable ? (isActive ? "선택됨" : component.paletteVerb) : "배치 불가"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  elements.inventoryList.querySelectorAll("[data-stock-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const stockId = button.dataset.stockId;
      if (state.selectedStockId === stockId) {
        state.selectedStockId = null;
        state.draftHoles = [];
        setMessage("선택한 배치 도구를 해제했습니다.", "neutral");
      } else {
        state.selectedStockId = stockId;
        state.selectedItemId = null;
        state.draftHoles = [];
        setMessage(buildPlacementInstruction(getSelectedStockItem()), "neutral");
      }
      render();
    });
  });

  const activeTool = getSelectedStockItem();
  const selectedItem = getSelectedItem();
  elements.activeToolLabel.textContent = activeTool ? activeTool.label : selectedItem ? `${selectedItem.label} 선택됨` : "선택 없음";
  elements.placementGuide.textContent = activeTool
    ? buildPlacementInstruction(activeTool, true)
    : selectedItem
      ? "오른쪽 패널에서 선택한 부품을 이동, 복제, 삭제할 수 있습니다."
      : "부품을 선택하면 배치 방법이 여기에 표시됩니다.";
}

function renderBoard() {
  const layout = getCurrentLayout();
  const occupiedHoles = new Set(layout.placements.flatMap((placement) => placement.holes));
  const selectedHoleSet = new Set(state.draftHoles);
  const placementMarkup = layout.placements.map(renderPlacementSvg).join("");

  elements.breadboardSvg.innerHTML = `
    <rect class="breadboard-shell" x="20" y="20" width="940" height="520" rx="30"></rect>
    <rect class="breadboard-trench" x="48" y="284" width="884" height="34" rx="17"></rect>
    <line class="board-guide" x1="56" y1="132" x2="920" y2="132"></line>
    <line class="board-guide" x1="56" y1="446" x2="920" y2="446"></line>
    ${renderBoardLabels()}
    <g class="placement-layer">${placementMarkup}</g>
    <g class="hole-layer">
      ${boardModel.holes
        .map((hole) => {
          const classNames = [
            "hole",
            occupiedHoles.has(hole.id) ? "occupied" : "",
            selectedHoleSet.has(hole.id) ? "selected" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return `<circle class="${classNames}" cx="${hole.x}" cy="${hole.y}" r="6.2" data-hole-id="${hole.id}">
            <title>${escapeHtml(hole.id)}</title>
          </circle>`;
        })
        .join("")}
    </g>
  `;
}

function renderBoardLabels() {
  const columnLabels = Array.from({ length: 30 }, (_, index) => {
    const col = index + 1;
    const x = boardModel.startX + index * boardModel.columnGap;
    return `<text class="board-label" x="${x}" y="122" text-anchor="middle">${col}</text>`;
  }).join("");

  const rowLabels = boardModel.rowLabels
    .map((row) => `<text class="board-label" x="42" y="${row.y + 4}" text-anchor="middle">${row.label}</text>`)
    .join("");

  const powerLabels = boardModel.powerLabels
    .map(
      (label) =>
        `<text class="power-label ${label.kind}" x="${label.x}" y="${label.y}">${escapeHtml(label.text)}</text>`
    )
    .join("");

  return `${columnLabels}${rowLabels}${powerLabels}`;
}

function renderPlacements() {
  const layout = getCurrentLayout();
  elements.placementSummary.textContent = `${layout.placements.length}개`;

  if (!layout.placements.length) {
    elements.placementList.innerHTML = `<div class="empty-state">아직 배치된 부품이 없습니다. 왼쪽 부품 목록에서 부품을 선택한 뒤 브레드보드 홀을 눌러 시작하세요.</div>`;
    return;
  }

  elements.placementList.innerHTML = layout.placements
    .map(
      (placement) => `
        <article class="placement-card">
          <div>
            <h5>${escapeHtml(placement.label)}</h5>
            <p>${escapeHtml(formatHoleList(placement.holes))}</p>
          </div>
          <button class="remove-btn" type="button" data-placement-id="${placement.id}">삭제</button>
        </article>
      `
    )
    .join("");

  elements.placementList.querySelectorAll("[data-placement-id]").forEach((button) => {
    button.addEventListener("click", () => removePlacement(button.dataset.placementId));
  });
}

function renderMessage() {
  elements.appMessage.textContent = state.message.text;
  elements.appMessage.className = "message-bar";
  if (state.message.tone === "success") {
    elements.appMessage.classList.add("success");
  }
  if (state.message.tone === "error") {
    elements.appMessage.classList.add("error");
  }
}

function handleBoardClick(event) {
  const holeId = event.target.dataset.holeId;
  if (!holeId) {
    return;
  }

  const item = getSelectedStockItem();
  if (!item) {
    setMessage("보드를 클릭하기 전에 먼저 배치할 부품을 선택하세요.", "error");
    renderMessage();
    return;
  }

  const layout = getCurrentLayout();
  const component = componentTypes[item.type];
  const usedCount = countPlacements(layout, item.id);
  const occupiedHoles = new Set(layout.placements.flatMap((placement) => placement.holes));
  if (Number.isFinite(item.quantity) && usedCount >= item.quantity) {
    setMessage(`이번 주에 사용할 ${item.label} 수량을 모두 배치했습니다.`, "error");
    render();
    return;
  }

  if (component.mode === "dip8") {
    placeDip8(item, holeId);
    return;
  }

  if (occupiedHoles.has(holeId)) {
    setMessage(`${holeId} 위치는 이미 사용 중입니다. 빈 브레드보드 홀을 선택하세요.`, "error");
    renderMessage();
    return;
  }

  if (state.draftHoles.includes(holeId)) {
    state.draftHoles = state.draftHoles.filter((id) => id !== holeId);
    setMessage(`${holeId} 위치를 현재 배치 초안에서 제거했습니다.`, "neutral");
    render();
    return;
  }

  state.draftHoles = [...state.draftHoles, holeId];

  if (state.draftHoles.length >= component.pins) {
    const placement = createPlacement(item, state.draftHoles.slice(0, component.pins));
    layout.placements.push(placement);
    state.draftHoles = [];
    saveLayouts();
    setMessage(`${item.label}를 ${formatHoleList(placement.holes)} 위치에 배치했습니다.`, "success");
  } else {
    const remaining = component.pins - state.draftHoles.length;
    setMessage(`${item.label}: 배치를 완료하려면 홀 ${remaining}개를 더 선택하세요.`, "neutral");
  }

  render();
}

function placeDip8(item, holeId) {
  const hole = boardHoleMap.get(holeId);
  if (!hole || hole.section !== "terminal" || !["E", "F"].includes(hole.row) || hole.col > 27) {
    setMessage("8핀 IC는 E행 또는 F행의 1열부터 27열 사이 위치에서 시작해야 합니다.", "error");
    render();
    return;
  }

  const startCol = hole.col;
  const holes = [
    `E${startCol}`,
    `E${startCol + 1}`,
    `E${startCol + 2}`,
    `E${startCol + 3}`,
    `F${startCol}`,
    `F${startCol + 1}`,
    `F${startCol + 2}`,
    `F${startCol + 3}`,
  ];

  const occupiedHoles = new Set(getCurrentLayout().placements.flatMap((placement) => placement.holes));
  const blockedHole = holes.find((candidate) => occupiedHoles.has(candidate));
  if (blockedHole) {
    setMessage(`${item.label}를 배치할 수 없습니다. ${blockedHole} 위치가 이미 사용 중입니다.`, "error");
    renderMessage();
    return;
  }

  const placement = createPlacement(item, holes);
  getCurrentLayout().placements.push(placement);
  saveLayouts();
  setMessage(`${item.label}를 가운데 홈 기준 ${startCol}열부터 ${startCol + 3}열까지 배치했습니다.`, "success");
  render();
}

function clearCurrentWeek() {
  const layout = getCurrentLayout();
  layout.placements = [];
  state.draftHoles = [];
  state.selectedStockId = null;
  saveLayouts();
  setMessage(
    state.currentMode === "sandbox" ? "샌드박스 배치를 초기화했습니다." : "이번 주 배치도를 초기화했습니다.",
    "success"
  );
  render();
}

async function exportCurrentWeek() {
  const currentView = getCurrentView();
  const layout = getCurrentLayout();
  const payload = JSON.stringify(
    {
      mode: state.currentMode,
      entryId: currentView.id,
      entryLabel: currentView.label,
      title: currentView.title,
      placements: layout.placements.map((placement) => ({
        label: placement.label,
        type: placement.type,
        holes: placement.holes,
      })),
    },
    null,
    2
  );

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(payload);
      setMessage("현재 화면의 배치 정보를 JSON 형식으로 클립보드에 복사했습니다.", "success");
    } else {
      setMessage("이 브라우저에서는 클립보드 접근을 지원하지 않습니다. 개발자 콘솔에서 JSON 결과를 확인하세요.", "error");
      console.log(payload);
    }
  } catch (error) {
    console.error(error);
    setMessage("복사에 실패했습니다. 로컬 파일 환경에서는 브라우저가 클립보드 접근을 막을 수 있습니다.", "error");
  }

  renderMessage();
}

function removePlacement(placementId) {
  const layout = getCurrentLayout();
  layout.placements = layout.placements.filter((placement) => placement.id !== placementId);
  saveLayouts();
  setMessage("선택한 부품을 배치도에서 삭제했습니다.", "success");
  render();
}

function createPlacement(item, holes) {
  return {
    id:
      window.crypto && window.crypto.randomUUID
        ? window.crypto.randomUUID()
        : `placement-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    stockId: item.id,
    label: item.label,
    type: item.type,
    holes,
  };
}

function renderPlacementSvg(placement) {
  const points = placement.holes.map((holeId) => boardHoleMap.get(holeId)).filter(Boolean);
  if (!points.length) {
    return "";
  }

  switch (placement.type) {
    case "wire":
      return renderWire(points, placement.label);
    case "resistor":
      return renderResistor(points, placement.label, "#2f855a");
    case "capacitor":
      return renderCapacitor(points, placement.label, "#2563eb");
    case "led":
      return renderLed(points, placement.label, "#dc2626");
    case "transistor":
      return renderMultiPin(points, placement.label, "#ca8a04");
    case "sensor":
      return renderMultiPin(points, placement.label, "#7c3aed");
    case "switch":
      return renderSwitch(points, placement.label, "#475569");
    case "dip8":
      return renderDip8(points, placement.label, "#0f766e");
    default:
      return renderMultiPin(points, placement.label, "#182230");
  }
}

function renderWire(points, label) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  const controlY = Math.min(start.y, end.y) - 30;
  return `
    <path d="M ${start.x} ${start.y} Q ${(start.x + end.x) / 2} ${controlY} ${end.x} ${end.y}"
      fill="none" stroke="#e4572e" stroke-width="4" class="placement-stroke"></path>
    <text class="placement-label" x="${(start.x + end.x) / 2}" y="${controlY - 8}">${escapeHtml(shortenLabel(label))}</text>
  `;
}

function renderResistor(points, label, color) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  return renderCenteredBody(start, end, label, color, `
    <rect x="-26" y="-9" width="52" height="18" rx="8" fill="#f3d9b1" stroke="${color}" stroke-width="2"></rect>
    <line x1="-12" y1="-6" x2="-12" y2="6" stroke="${color}" stroke-width="2"></line>
    <line x1="0" y1="-6" x2="0" y2="6" stroke="${color}" stroke-width="2"></line>
    <line x1="12" y1="-6" x2="12" y2="6" stroke="${color}" stroke-width="2"></line>
  `);
}

function renderCapacitor(points, label, color) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  return renderCenteredBody(start, end, label, color, `
    <line x1="-10" y1="-12" x2="-10" y2="12" stroke="${color}" stroke-width="3"></line>
    <line x1="10" y1="-12" x2="10" y2="12" stroke="${color}" stroke-width="3"></line>
  `);
}

function renderLed(points, label, color) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  return renderCenteredBody(start, end, label, color, `
    <circle cx="0" cy="0" r="13" fill="rgba(220, 38, 38, 0.16)" stroke="${color}" stroke-width="2.5"></circle>
    <path d="M -6 5 L 2 0 L -6 -5 Z" fill="${color}"></path>
    <line x1="3" y1="-6" x2="3" y2="6" stroke="${color}" stroke-width="2.5"></line>
  `);
}

function renderSwitch(points, label, color) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  return renderCenteredBody(start, end, label, color, `
    <rect x="-22" y="-8" width="44" height="16" rx="8" fill="#e2e8f0" stroke="${color}" stroke-width="2"></rect>
    <line x1="-12" y1="0" x2="10" y2="-8" stroke="${color}" stroke-width="2.5"></line>
  `);
}

function renderMultiPin(points, label, color) {
  const path = points.map((point) => `${point.x},${point.y}`).join(" ");
  const centroid = points.reduce((acc, point) => ({ x: acc.x + point.x, y: acc.y + point.y }), { x: 0, y: 0 });
  const centerX = centroid.x / points.length;
  const centerY = centroid.y / points.length;
  return `
    <polyline points="${path}" fill="none" stroke="${color}" stroke-width="4" class="placement-stroke"></polyline>
    <circle cx="${centerX}" cy="${centerY}" r="16" fill="white" stroke="${color}" stroke-width="2.5"></circle>
    <text class="placement-label" x="${centerX}" y="${centerY + 4}">${escapeHtml(shortenLabel(label, 3))}</text>
  `;
}

function renderDip8(points, label, color) {
  const left = Math.min(...points.map((point) => point.x)) - 14;
  const right = Math.max(...points.map((point) => point.x)) + 14;
  const top = Math.min(...points.map((point) => point.y)) + 10;
  const bottom = Math.max(...points.map((point) => point.y)) - 10;
  const centerX = (left + right) / 2;
  const bodyTop = top + 8;
  const bodyHeight = Math.max(28, bottom - top - 16);

  const leadLines = points
    .map((point) => {
      const targetY = point.y < 300 ? bodyTop : bodyTop + bodyHeight;
      return `<line x1="${point.x}" y1="${point.y}" x2="${point.x}" y2="${targetY}" stroke="${color}" stroke-width="2.4"></line>`;
    })
    .join("");

  return `
    <g>
      ${leadLines}
      <rect x="${left}" y="${bodyTop}" width="${right - left}" height="${bodyHeight}" rx="14" fill="#11393a" stroke="${color}" stroke-width="2.5"></rect>
      <circle cx="${left + 18}" cy="${bodyTop + 14}" r="5" fill="#dbeafe"></circle>
      <text class="placement-label" x="${centerX}" y="${bodyTop + bodyHeight / 2 + 4}" fill="#f8fafc">${escapeHtml(shortenLabel(label, 10))}</text>
    </g>
  `;
}

function renderCenteredBody(start, end, label, color, innerMarkup) {
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.max(Math.hypot(dx, dy), 52);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const bodyHalf = Math.min(34, length / 3);

  return `
    <g transform="translate(${midX} ${midY}) rotate(${angle})">
      <line x1="${-length / 2}" y1="0" x2="${-bodyHalf}" y2="0" stroke="${color}" stroke-width="3.2" class="placement-stroke"></line>
      <line x1="${bodyHalf}" y1="0" x2="${length / 2}" y2="0" stroke="${color}" stroke-width="3.2" class="placement-stroke"></line>
      ${innerMarkup}
      <text class="placement-label" x="0" y="-18">${escapeHtml(shortenLabel(label, 8))}</text>
    </g>
  `;
}

function buildPlacementInstruction(item, concise = false) {
  if (!item) {
    return "배치할 부품을 먼저 선택하세요.";
  }

  const component = componentTypes[item.type];
  if (component.mode === "dip8") {
    return concise
      ? "E열 또는 F열의 시작 홀을 클릭하면 8핀 IC가 자동으로 가로 배치됩니다."
      : `${item.label}: E열 또는 F열의 시작 홀 하나를 클릭하면 8핀 IC가 가운데 홈을 가로질러 자동 배치됩니다.`;
  }

  if (item.type === "wire") {
    return concise
      ? "홀 2개를 클릭하면 직각 경로의 점퍼선이 만들어집니다."
      : `${item.label}: 브레드보드의 홀 2개를 차례대로 클릭하면 직각 경로의 점퍼선이 배치됩니다.`;
  }

  return concise
    ? `${component.pins}개 홀을 순서대로 클릭하면 ${item.label}이 배치됩니다.`
    : `${item.label}: 브레드보드의 홀 ${component.pins}개를 차례대로 클릭하면 배치가 완료됩니다.`;
}

function canPlaceAnotherItem(stockItem, layout) {
  if (!Number.isFinite(stockItem.quantity)) {
    return true;
  }
  return countItemsByStockId(layout, stockItem.id) < stockItem.quantity;
}

function countItemsByStockId(layout, stockId) {
  return layout.items.filter((item) => item.stockId === stockId).length;
}

function canMoveItem(item, direction) {
  const shiftedHoles = getShiftedHoles(item, direction);
  return Boolean(shiftedHoles && canUseHolesForItem(item, shiftedHoles, item.id));
}

function canDuplicateItem(item) {
  const stockItem = getStockItemById(item.stockId);
  if (stockItem && !canPlaceAnotherItem(stockItem, getCurrentLayout())) {
    return false;
  }

  return ["right", "left", "down", "up"].some((direction) => {
    const shiftedHoles = getShiftedHoles(item, direction);
    return shiftedHoles && canUseHolesForItem(item, shiftedHoles);
  });
}

function getShiftedHoles(item, direction) {
  const vector = moveVectors[direction];
  if (!vector) {
    return null;
  }

  if (item.type === "dip8" && vector.row !== 0) {
    return null;
  }

  const shifted = item.holes.map((holeId) => shiftHole(holeId, vector.col, vector.row));
  return shifted.every(Boolean) ? shifted : null;
}

function shiftHole(holeId, columnDelta, rowDelta) {
  const hole = boardHoleMap.get(holeId);
  if (!hole) {
    return null;
  }

  const nextCol = hole.col + columnDelta;
  if (nextCol < 1 || nextCol > 30) {
    return null;
  }

  const currentRowIndex = boardModel.rowOrder.indexOf(hole.row);
  if (currentRowIndex < 0) {
    return null;
  }

  const nextRow = boardModel.rowOrder[currentRowIndex + rowDelta];
  if (!nextRow) {
    return null;
  }

  const nextHoleId = `${nextRow}${nextCol}`;
  return boardHoleMap.has(nextHoleId) ? nextHoleId : null;
}

function canUseHolesForItem(item, holes, excludeItemId = null) {
  if (!Array.isArray(holes) || !holes.length) {
    return false;
  }

  const component = componentTypes[item.type];
  if (!component) {
    return false;
  }

  if (holes.length > component.pins && item.type !== "dip8") {
    return false;
  }

  if (holes.some((holeId) => !boardHoleMap.has(holeId))) {
    return false;
  }

  if (new Set(holes).size !== holes.length) {
    return false;
  }

  const occupiedHoles = getOccupiedHoleSet(getCurrentLayout().items, excludeItemId);
  if (holes.some((holeId) => occupiedHoles.has(holeId))) {
    return false;
  }

  return isValidItemShape(item.type, holes);
}

function isValidItemShape(type, holes) {
  if (type === "dip8") {
    return isValidDip8Shape(holes);
  }

  const component = componentTypes[type];
  if (!component) {
    return false;
  }

  return holes.length <= component.pins;
}

function isValidDip8Shape(holes) {
  if (holes.length !== 8) {
    return false;
  }

  const points = holes.map((holeId) => boardHoleMap.get(holeId));
  if (points.some((point) => !point || point.section !== "terminal" || !["E", "F"].includes(point.row))) {
    return false;
  }

  const eCols = points.filter((point) => point.row === "E").map((point) => point.col).sort((a, b) => a - b);
  const fCols = points.filter((point) => point.row === "F").map((point) => point.col).sort((a, b) => a - b);

  if (eCols.length !== 4 || fCols.length !== 4) {
    return false;
  }

  const sequential = (cols) => cols.every((col, index) => col === cols[0] + index);
  return sequential(eCols) && sequential(fCols) && eCols[0] === fCols[0] && eCols[0] <= 27;
}

function getOccupiedHoleSet(items, excludeItemId = null) {
  return new Set(
    items
      .filter((item) => item.id !== excludeItemId)
      .flatMap((item) => item.holes)
  );
}

function isPlaceableItem(item) {
  return Boolean(item.type && componentTypes[item.type] && item.placeable !== false);
}

function getCurrentWeek() {
  return weeks.find((week) => week.id === state.selectedWeekId) || weeks[0];
}

function getCurrentView() {
  return state.currentMode === "sandbox" ? sandboxConfig : getCurrentWeek();
}

function getCurrentLayoutKey() {
  return state.currentMode === "sandbox" ? sandboxConfig.id : state.selectedWeekId;
}

function getCurrentLayout() {
  const layoutKey = getCurrentLayoutKey();
  if (!state.layouts[layoutKey]) {
    state.layouts[layoutKey] = { items: [] };
  }
  if (!Array.isArray(state.layouts[layoutKey].items)) {
    state.layouts[layoutKey].items = [];
  }
  return state.layouts[layoutKey];
}

function getSelectedStockItem() {
  return getCurrentView().stock.find((item) => item.id === state.selectedStockId) || null;
}

function getSelectedItem() {
  return getCurrentLayout().items.find((item) => item.id === state.selectedItemId) || null;
}

function getStockItemById(stockId) {
  if (!stockId) {
    return null;
  }

  const fromCurrentView = getCurrentView().stock.find((item) => item.id === stockId);
  if (fromCurrentView) {
    return fromCurrentView;
  }

  for (const week of weeks) {
    const found = week.stock.find((item) => item.id === stockId);
    if (found) {
      return found;
    }
  }

  return sandboxConfig.stock.find((item) => item.id === stockId) || null;
}

function loadLayouts() {
  try {
    const raw = localStorage.getItem(storageKeys.current) || localStorage.getItem(storageKeys.legacy);
    const parsed = raw ? JSON.parse(raw) : {};
    return normalizeLayouts(parsed);
  } catch (error) {
    console.error(error);
    return {};
  }
}

function saveLayouts() {
  try {
    localStorage.setItem(storageKeys.current, JSON.stringify(state.layouts));
  } catch (error) {
    console.error("layout save failed", error);
  }
}

function setMessage(text, tone) {
  state.message = { text, tone };
}

function normalizeLayouts(layouts) {
  const normalized = {};

  Object.entries(layouts || {}).forEach(([layoutKey, layout]) => {
    const rawItems = Array.isArray(layout?.items)
      ? layout.items
      : Array.isArray(layout?.placements)
        ? layout.placements
        : [];

    const items = [];
    rawItems.forEach((rawItem) => {
      const normalizedItem = normalizeItem(rawItem, items);
      if (normalizedItem) {
        items.push(normalizedItem);
      }
    });

    normalized[layoutKey] = { items };
  });

  return normalized;
}

function normalizeItem(rawItem, existingItems = []) {
  if (!rawItem || typeof rawItem !== "object") {
    return null;
  }

  if (!rawItem.type || !componentTypes[rawItem.type]) {
    return null;
  }

  const holes = Array.isArray(rawItem.holes) ? rawItem.holes.filter((holeId) => boardHoleMap.has(holeId)) : [];
  if (!isValidItemShape(rawItem.type, holes)) {
    return null;
  }

  const defaultLabel = componentTypeLabels[rawItem.type] || "부품";
  return {
    id: typeof rawItem.id === "string" && rawItem.id ? rawItem.id : createId("item"),
    stockId: typeof rawItem.stockId === "string" ? rawItem.stockId : null,
    label: typeof rawItem.label === "string" && rawItem.label.trim() ? rawItem.label : defaultLabel,
    type: rawItem.type,
    holes,
    properties: normalizeProperties(rawItem, existingItems),
  };
}

function normalizeProperties(rawItem, existingItems = []) {
  const rawProperties = rawItem?.properties && typeof rawItem.properties === "object" ? rawItem.properties : {};

  if (rawItem.type === "wire") {
    return {
      wireColor:
        typeof rawProperties.wireColor === "string" && rawProperties.wireColor
          ? rawProperties.wireColor
          : pickNextWireColor(existingItems),
    };
  }

  return {};
}

function createSandboxConfig(weeksData) {
  const stockMap = new Map();

  weeksData.forEach((week) => {
    week.stock.filter(isPlaceableItem).forEach((item) => {
      const key = `${item.type}:${item.label}`;
      if (!stockMap.has(key)) {
        stockMap.set(key, {
          id: `sandbox-${item.type}-${stockMap.size + 1}`,
          type: item.type,
          label: item.label,
          quantity: null,
          description: item.description,
        });
      }
    });
  });

  return {
    id: "sandbox",
    label: "샌드박스",
    title: "샌드박스 자유 배치",
    goal: "주차 제한 없이 공통 부품을 자유롭게 배치하고 회로 아이디어를 시험한다.",
    summary:
      "수업 주차와 관계없이 자주 쓰는 부품을 수량 제한 없이 배치하면서, 회로 구조와 배선 흐름을 미리 연습할 수 있는 모드입니다.",
    stock: Array.from(stockMap.values()),
  };
}

function createBoardModel() {
  const startX = 90;
  const columnGap = 27;
  const holes = [];

  const railRows = [
    { label: "T+", y: 62, kind: "positive" },
    { label: "T-", y: 94, kind: "negative" },
    { label: "B+", y: 466, kind: "positive" },
    { label: "B-", y: 498, kind: "negative" },
  ];

  const terminalRows = [
    { label: "A", y: 166 },
    { label: "B", y: 194 },
    { label: "C", y: 222 },
    { label: "D", y: 250 },
    { label: "E", y: 278 },
    { label: "F", y: 328 },
    { label: "G", y: 356 },
    { label: "H", y: 384 },
    { label: "I", y: 412 },
    { label: "J", y: 440 },
  ];

  const rows = [...railRows, ...terminalRows];

  for (let col = 1; col <= 30; col += 1) {
    const x = startX + (col - 1) * columnGap;
    rows.forEach((row) => {
      holes.push({
        id: `${row.label}${col}`,
        x,
        y: row.y,
        section: row.label.includes("+") || row.label.includes("-") ? "rail" : "terminal",
        row: row.label,
        col,
      });
    });
  }

  return {
    holes,
    rows,
    rowOrder: rows.map((row) => row.label),
    startX,
    columnGap,
    powerLabels: [
      { text: "+ 레일", x: 900, y: 67, kind: "positive" },
      { text: "- 레일", x: 900, y: 99, kind: "negative" },
      { text: "+ 레일", x: 900, y: 471, kind: "positive" },
      { text: "- 레일", x: 900, y: 503, kind: "negative" },
    ],
  };
}

function formatHoleList(holes) {
  if (holes.length <= 2) {
    return holes.join(" ~ ");
  }
  return holes.join(", ");
}

function directionToKorean(direction) {
  switch (direction) {
    case "up":
      return "위";
    case "down":
      return "아래";
    case "left":
      return "왼쪽";
    case "right":
      return "오른쪽";
    default:
      return direction;
  }
}

function pickNextWireColor(items) {
  const wireCount = items.filter((item) => item.type === "wire").length;
  return wirePalette[wireCount % wirePalette.length];
}

function findDataTarget(startNode, key) {
  let node = startNode;
  while (node && node !== elements.breadboardSvg) {
    if (node.dataset && node.dataset[key]) {
      return node.dataset[key];
    }
    node = node.parentNode;
  }

  if (node && node.dataset && node.dataset[key]) {
    return node.dataset[key];
  }

  return null;
}

function createId(prefix) {
  if (window.crypto && window.crypto.randomUUID) {
    return `${prefix}-${window.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function structuredCloneSafe(value) {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
}

function shortenLabel(label, maxWords = 2) {
  return String(label)
    .split(" ")
    .slice(0, maxWords)
    .join(" ");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function buildPlacementInstruction(item, concise = false) {
  if (!item) {
    return "배치할 수 있는 부품을 먼저 선택하세요.";
  }
  const component = componentTypes[item.type];
  if (component.mode === "dip8") {
    return concise
      ? "E행 또는 F행의 홀을 클릭하면 8핀 IC가 가운데 홈을 가로질러 배치됩니다."
      : `${item.label}: E행 또는 F행의 홀 하나를 클릭하면 8핀 IC가 4개 열에 걸쳐 자동 배치됩니다.`;
  }
  const clicks = component.pins;
  return concise
    ? `${item.label}를 배치하려면 브레드보드 홀 ${clicks}개를 클릭하세요.`
    : `${item.label}: 브레드보드 홀 ${clicks}개를 차례대로 클릭하면 배치가 완료됩니다.`;
}

function countPlacements(layout, stockId) {
  return layout.placements.filter((placement) => placement.stockId === stockId).length;
}

function isPlaceableItem(item) {
  return Boolean(item.type && componentTypes[item.type] && item.placeable !== false);
}

function getCurrentWeek() {
  return weeks.find((week) => week.id === state.selectedWeekId) || weeks[0];
}

function getCurrentView() {
  return state.currentMode === "sandbox" ? sandboxConfig : getCurrentWeek();
}

function getCurrentLayoutKey() {
  return state.currentMode === "sandbox" ? sandboxConfig.id : state.selectedWeekId;
}

function getCurrentLayout() {
  const layoutKey = getCurrentLayoutKey();
  if (!state.layouts[layoutKey]) {
    state.layouts[layoutKey] = { placements: [] };
  }
  return state.layouts[layoutKey];
}

function getSelectedStockItem() {
  return getCurrentView().stock.find((item) => item.id === state.selectedStockId) || null;
}

function loadLayouts() {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : {};
    return normalizeLayouts(parsed);
  } catch (error) {
    console.error(error);
    return {};
  }
}

function saveLayouts() {
  localStorage.setItem(storageKey, JSON.stringify(state.layouts));
}

function setMessage(text, tone) {
  state.message = { text, tone };
}

function normalizeLayouts(layouts) {
  const normalized = {};
  Object.entries(layouts || {}).forEach(([weekId, layout]) => {
    normalized[weekId] = {
      placements: Array.isArray(layout?.placements) ? layout.placements : [],
    };
  });
  return normalized;
}

function createSandboxConfig(weeksData) {
  const stockMap = new Map();

  weeksData.forEach((week) => {
    week.stock.filter(isPlaceableItem).forEach((item) => {
      const key = `${item.type}:${item.label}`;
      if (!stockMap.has(key)) {
        stockMap.set(key, {
          id: `sandbox-${item.type}-${stockMap.size + 1}`,
          type: item.type,
          label: item.label,
          quantity: null,
          description: item.description,
        });
      }
    });
  });

  return {
    id: "sandbox",
    label: "샌드박스",
    title: "샌드박스 자유 배치",
    goal: "주차 제한 없이 공통 부품을 자유롭게 배치하며 회로 아이디어를 시험한다.",
    summary:
      "수업 주차와 상관없이 자주 쓰는 부품을 수량 제한 없이 올려 보며, 회로 아이디어나 배선 구조를 편하게 실험할 수 있는 모드입니다.",
    stock: Array.from(stockMap.values()),
  };
}

function createBoardModel() {
  const startX = 90;
  const columnGap = 27;
  const holes = [];

  const railRows = [
    { label: "T+", y: 62, kind: "positive" },
    { label: "T-", y: 94, kind: "negative" },
    { label: "B+", y: 466, kind: "positive" },
    { label: "B-", y: 498, kind: "negative" },
  ];

  const terminalRows = [
    { label: "A", y: 166 },
    { label: "B", y: 194 },
    { label: "C", y: 222 },
    { label: "D", y: 250 },
    { label: "E", y: 278 },
    { label: "F", y: 328 },
    { label: "G", y: 356 },
    { label: "H", y: 384 },
    { label: "I", y: 412 },
    { label: "J", y: 440 },
  ];

  for (let col = 1; col <= 30; col += 1) {
    const x = startX + (col - 1) * columnGap;
    railRows.forEach((row) => {
      holes.push({
        id: `${row.label}${col}`,
        x,
        y: row.y,
        section: "rail",
        row: row.label,
        col,
      });
    });
    terminalRows.forEach((row) => {
      holes.push({
        id: `${row.label}${col}`,
        x,
        y: row.y,
        section: "terminal",
        row: row.label,
        col,
      });
    });
  }

  return {
    holes,
    startX,
    columnGap,
    rowLabels: [...railRows, ...terminalRows].map((row) => ({
      label: row.label,
      y: row.y,
    })),
    powerLabels: [
      { text: "+ 레일", x: 900, y: 67, kind: "positive" },
      { text: "- 레일", x: 900, y: 99, kind: "negative" },
      { text: "+ 레일", x: 900, y: 471, kind: "positive" },
      { text: "- 레일", x: 900, y: 503, kind: "negative" },
    ],
  };
}

function formatHoleList(holes) {
  if (holes.length <= 2) {
    return holes.join(" to ");
  }
  return holes.join(", ");
}

function shortenLabel(label, maxWords = 2) {
  return label
    .split(" ")
    .slice(0, maxWords)
    .join(" ");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderBoard() {
  const layout = getCurrentLayout();
  const occupiedHoles = getOccupiedHoleSet(layout.items);
  const selectedHoleSet = new Set(state.draftHoles);
  const selectedItemId = state.selectedItemId;
  const itemMarkup = layout.items.map((item) => renderItemGroup(item, item.id === selectedItemId)).join("");

  elements.breadboardSvg.innerHTML = `
    <rect class="breadboard-shell" x="20" y="20" width="940" height="520" rx="30"></rect>
    <rect class="breadboard-trench" x="48" y="284" width="884" height="34" rx="17"></rect>
    <line class="board-guide" x1="56" y1="132" x2="920" y2="132"></line>
    <line class="board-guide" x1="56" y1="446" x2="920" y2="446"></line>
    ${renderBoardLabels()}
    <g class="placement-layer">${itemMarkup}</g>
    <g class="hole-layer">
      ${boardModel.holes
        .map((hole) => {
          const classNames = [
            "hole",
            occupiedHoles.has(hole.id) ? "occupied" : "",
            selectedHoleSet.has(hole.id) ? "selected" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return `<circle class="${classNames}" cx="${hole.x}" cy="${hole.y}" r="6.2" data-hole-id="${hole.id}">
            <title>${escapeHtml(hole.id)}</title>
          </circle>`;
        })
        .join("")}
    </g>
  `;
}

function renderBoardLabels() {
  const columnLabels = Array.from({ length: 30 }, (_, index) => {
    const col = index + 1;
    const x = boardModel.startX + index * boardModel.columnGap;
    return `<text class="board-label" x="${x}" y="122" text-anchor="middle">${col}</text>`;
  }).join("");

  const rowLabels = boardModel.rows
    .map((row) => `<text class="board-label" x="42" y="${row.y + 4}" text-anchor="middle">${row.label}</text>`)
    .join("");

  const powerLabels = boardModel.powerLabels
    .map(
      (label) =>
        `<text class="power-label ${label.kind}" x="${label.x}" y="${label.y}">${escapeHtml(label.text)}</text>`
    )
    .join("");

  return `${columnLabels}${rowLabels}${powerLabels}`;
}

function renderItemGroup(item, selected) {
  const points = item.holes.map((holeId) => boardHoleMap.get(holeId)).filter(Boolean);
  if (!points.length) {
    return "";
  }

  return `
    <g class="placed-item${selected ? " selected" : ""}" data-item-id="${item.id}">
      ${selected ? renderSelectionHalo(points) : ""}
      ${renderItemSvg(item, points)}
    </g>
  `;
}

function renderItemSvg(item, points) {
  switch (item.type) {
    case "wire":
      return renderWire(points, item);
    case "resistor":
      return renderResistor(points, item.label, "#2f855a");
    case "capacitor":
      return renderCapacitor(points, item.label, "#2563eb");
    case "led":
      return renderLed(points, item.label, "#dc2626");
    case "transistor":
      return renderMultiPin(points, item.label, "#ca8a04");
    case "sensor":
      return renderMultiPin(points, item.label, "#7c3aed");
    case "switch":
      return renderSwitch(points, item.label, "#475569");
    case "dip8":
      return renderDip8(points, item.label, "#0f766e");
    default:
      return renderMultiPin(points, item.label, "#182230");
  }
}

function renderSelectionHalo(points) {
  return points
    .map((point) => `<circle class="item-anchor-halo" cx="${point.x}" cy="${point.y}" r="11"></circle>`)
    .join("");
}

function renderInspector() {
  const selectedItem = getSelectedItem();
  const activeTool = getSelectedStockItem();

  if (selectedItem) {
    const stockItem = getStockItemById(selectedItem.stockId);
    const currentWireColor = selectedItem.properties?.wireColor || wirePalette[0];

    elements.selectionState.textContent = "부품 선택됨";
    elements.inspectorPanel.innerHTML = `
      <div class="inspector-card">
        <div class="inspector-topline">
          <div>
            <h5>${escapeHtml(selectedItem.label)}</h5>
            <p>${escapeHtml(stockItem?.description || "현재 배치된 부품의 세부 설정입니다.")}</p>
          </div>
          <span class="badge">${escapeHtml(componentTypeLabels[selectedItem.type] || selectedItem.type)}</span>
        </div>

        <div class="inspector-grid">
          <div class="inspector-row">
            <span>사용 홀</span>
            <strong>${escapeHtml(formatHoleList(selectedItem.holes))}</strong>
          </div>
          <div class="inspector-row">
            <span>출처 부품</span>
            <strong>${escapeHtml(stockItem?.label || "사용자 정의 부품")}</strong>
          </div>
        </div>

        <div class="inspector-field">
          <label for="selectedItemLabel">표시 이름</label>
          <input
            id="selectedItemLabel"
            class="inspector-input"
            type="text"
            data-inspector-field="label"
            value="${escapeAttribute(selectedItem.label)}"
          />
        </div>

        ${
          selectedItem.type === "wire"
            ? `
              <div class="inspector-field">
                <label>와이어 색상</label>
                <div class="swatch-row">
                  ${wirePalette
                    .map(
                      (color) => `
                        <button
                          class="swatch-btn${currentWireColor === color ? " active" : ""}"
                          type="button"
                          data-item-action="wire-color"
                          data-color="${color}"
                          style="background:${color};"
                          aria-label="${color} 색상 선택"
                        ></button>
                      `
                    )
                    .join("")}
                </div>
              </div>
            `
            : ""
        }

        <div class="inspector-field">
          <label>보드에서 이동</label>
          <div class="move-pad">
            <button class="move-btn placeholder" type="button" disabled aria-hidden="true">.</button>
            <button class="move-btn" type="button" data-item-action="move" data-direction="up" ${canMoveItem(selectedItem, "up") ? "" : "disabled"}>위</button>
            <button class="move-btn placeholder" type="button" disabled aria-hidden="true">.</button>
            <button class="move-btn" type="button" data-item-action="move" data-direction="left" ${canMoveItem(selectedItem, "left") ? "" : "disabled"}>왼쪽</button>
            <button class="ghost-btn" type="button" data-item-action="clear-selection">선택 해제</button>
            <button class="move-btn" type="button" data-item-action="move" data-direction="right" ${canMoveItem(selectedItem, "right") ? "" : "disabled"}>오른쪽</button>
            <button class="move-btn placeholder" type="button" disabled aria-hidden="true">.</button>
            <button class="move-btn" type="button" data-item-action="move" data-direction="down" ${canMoveItem(selectedItem, "down") ? "" : "disabled"}>아래</button>
            <button class="move-btn placeholder" type="button" disabled aria-hidden="true">.</button>
          </div>
        </div>

        <div class="inspector-actions">
          <button class="ghost-btn" type="button" data-item-action="duplicate" ${canDuplicateItem(selectedItem) ? "" : "disabled"}>복제</button>
          <button class="remove-btn" type="button" data-item-action="delete">삭제</button>
        </div>
      </div>
    `;
    return;
  }

  if (activeTool) {
    const component = componentTypes[activeTool.type];
    const selectedCount = state.draftHoles.length;
    elements.selectionState.textContent =
      selectedCount > 0 ? `${selectedCount}/${component.pins}개 홀 선택 중` : "도구 준비됨";
    elements.inspectorPanel.innerHTML = `
      <div class="inspector-card">
        <div class="inspector-topline">
          <div>
            <h5>${escapeHtml(activeTool.label)}</h5>
            <p>${escapeHtml(buildPlacementInstruction(activeTool))}</p>
          </div>
          <span class="badge">${escapeHtml(componentTypeLabels[activeTool.type] || activeTool.type)}</span>
        </div>
        <div class="inspector-grid">
          <div class="inspector-row">
            <span>필요한 홀 수</span>
            <strong>${component.pins}개</strong>
          </div>
          <div class="inspector-row">
            <span>선택한 홀</span>
            <strong>${selectedCount > 0 ? escapeHtml(formatHoleList(state.draftHoles)) : "아직 없음"}</strong>
          </div>
        </div>
        <div class="inspector-actions">
          <button class="ghost-btn" type="button" data-item-action="clear-selection">도구 해제</button>
        </div>
      </div>
    `;
    return;
  }

  elements.selectionState.textContent = "선택 없음";
  elements.inspectorPanel.innerHTML = `
    <div class="empty-state">
      왼쪽에서 부품을 선택하거나, 보드에 놓인 부품을 클릭하면 여기에서 이동, 복제, 색상 변경 같은 세부 조정을 할 수 있습니다.
    </div>
  `;
}

function renderPlacedItems() {
  const layout = getCurrentLayout();
  const selectedItemId = state.selectedItemId;

  elements.placementSummary.textContent = `${layout.items.length}개`;

  if (!layout.items.length) {
    elements.placementList.innerHTML = `<div class="empty-state">아직 배치된 부품이 없습니다. 왼쪽 부품 목록에서 부품을 선택하고 보드의 홀을 눌러 첫 배치를 시작해 보세요.</div>`;
    return;
  }

  elements.placementList.innerHTML = layout.items
    .map(
      (item) => `
        <article class="placement-card${item.id === selectedItemId ? " active" : ""}" data-item-id="${item.id}">
          <div>
            <h5>${escapeHtml(item.label)}</h5>
            <p>${escapeHtml(componentTypeLabels[item.type] || item.type)} · ${escapeHtml(formatHoleList(item.holes))}</p>
          </div>
          <button class="remove-btn" type="button" data-item-action="delete" data-item-id="${item.id}">삭제</button>
        </article>
      `
    )
    .join("");
}

function renderMessage() {
  elements.appMessage.textContent = state.message.text;
  elements.appMessage.className = "message-bar";
  if (state.message.tone === "success") {
    elements.appMessage.classList.add("success");
  }
  if (state.message.tone === "error") {
    elements.appMessage.classList.add("error");
  }
}

function handleBoardClick(event) {
  const itemId = findDataTarget(event.target, "itemId");
  if (itemId) {
    selectItem(itemId, "보드에서 부품을 선택했습니다.");
    return;
  }

  const holeId = event.target.dataset.holeId;
  if (!holeId) {
    return;
  }

  handleHoleClick(holeId);
}

function handleHoleClick(holeId) {
  const stockItem = getSelectedStockItem();
  if (!stockItem) {
    if (getSelectedItem()) {
      setMessage("선택된 부품은 오른쪽 패널에서 이동하거나 삭제할 수 있습니다. 새 부품을 놓으려면 왼쪽에서 부품을 다시 선택하세요.", "neutral");
      renderMessage();
      return;
    }

    setMessage("보드를 누르기 전에 먼저 배치할 부품을 선택하세요.", "error");
    renderMessage();
    return;
  }

  const layout = getCurrentLayout();
  const component = componentTypes[stockItem.type];
  if (!canPlaceAnotherItem(stockItem, layout)) {
    setMessage(`${stockItem.label}은 이번 화면에서 사용할 수 있는 수량을 모두 배치했습니다.`, "error");
    render();
    return;
  }

  if (component.mode === "dip8") {
    placeDip8(stockItem, holeId);
    return;
  }

  const occupiedHoles = getOccupiedHoleSet(layout.items);
  if (occupiedHoles.has(holeId)) {
    setMessage(`${holeId} 홀은 이미 사용 중입니다. 비어 있는 홀을 선택해 주세요.`, "error");
    renderMessage();
    return;
  }

  if (state.draftHoles.includes(holeId)) {
    state.draftHoles = state.draftHoles.filter((candidate) => candidate !== holeId);
    setMessage(`${holeId} 홀을 현재 배치 초안에서 제거했습니다.`, "neutral");
    render();
    return;
  }

  const nextDraft = [...state.draftHoles, holeId];
  if (!canUseHolesForItem({ type: stockItem.type }, nextDraft)) {
    state.draftHoles = nextDraft.slice(0, component.pins);
    const remaining = Math.max(component.pins - state.draftHoles.length, 0);
    setMessage(
      remaining > 0
        ? `${stockItem.label}: 현재까지 ${state.draftHoles.length}개 홀을 선택했습니다. 남은 ${remaining}개 홀을 이어서 선택하세요.`
        : `${stockItem.label}: 선택한 홀 조합으로는 배치할 수 없습니다. 다른 홀을 골라 주세요.`,
      remaining > 0 ? "neutral" : "error"
    );
    render();
    return;
  }

  state.draftHoles = nextDraft;

  if (nextDraft.length >= component.pins) {
    const newItem = createItem(stockItem, nextDraft.slice(0, component.pins), layout);
    layout.items.push(newItem);
    state.selectedItemId = newItem.id;
    state.selectedStockId = null;
    state.draftHoles = [];
    saveLayouts();
    setMessage(`${newItem.label}을 ${formatHoleList(newItem.holes)} 위치에 배치했습니다.`, "success");
  } else {
    const remaining = component.pins - nextDraft.length;
    setMessage(`${stockItem.label}: 배치를 완료하려면 홀 ${remaining}개를 더 선택하세요.`, "neutral");
  }

  render();
}

function placeDip8(stockItem, holeId) {
  const hole = boardHoleMap.get(holeId);
  if (!hole || hole.section !== "terminal" || !["E", "F"].includes(hole.row) || hole.col > 27) {
    setMessage("8핀 IC는 E열 또는 F열의 1번부터 27번 사이 홀에서 시작해야 합니다.", "error");
    render();
    return;
  }

  const startCol = hole.col;
  const holes = [
    `E${startCol}`,
    `E${startCol + 1}`,
    `E${startCol + 2}`,
    `E${startCol + 3}`,
    `F${startCol}`,
    `F${startCol + 1}`,
    `F${startCol + 2}`,
    `F${startCol + 3}`,
  ];

  if (!canUseHolesForItem({ type: stockItem.type }, holes)) {
    setMessage(`${stockItem.label}을 이 위치에 놓을 수 없습니다. 주변 홀 사용 현황을 확인해 주세요.`, "error");
    renderMessage();
    return;
  }

  const layout = getCurrentLayout();
  const newItem = createItem(stockItem, holes, layout);
  layout.items.push(newItem);
  state.selectedItemId = newItem.id;
  state.selectedStockId = null;
  state.draftHoles = [];
  saveLayouts();
  setMessage(`${stockItem.label}을 ${startCol}번부터 ${startCol + 3}번 열까지 자동 배치했습니다.`, "success");
  render();
}

function handlePlacementListClick(event) {
  const deleteButton = event.target.closest("[data-item-action='delete']");
  if (deleteButton) {
    removeItem(deleteButton.dataset.itemId);
    return;
  }

  const card = event.target.closest("[data-item-id]");
  if (!card) {
    return;
  }

  selectItem(card.dataset.itemId, "배치 목록에서 부품을 선택했습니다.");
}

function handleInspectorClick(event) {
  const actionTarget = event.target.closest("[data-item-action]");
  if (!actionTarget) {
    return;
  }

  const action = actionTarget.dataset.itemAction;
  if (action === "move") {
    moveSelectedItem(actionTarget.dataset.direction);
    return;
  }

  if (action === "duplicate") {
    duplicateSelectedItem();
    return;
  }

  if (action === "delete") {
    const selectedItem = getSelectedItem();
    if (selectedItem) {
      removeItem(selectedItem.id);
    }
    return;
  }

  if (action === "wire-color") {
    updateSelectedWireColor(actionTarget.dataset.color);
    return;
  }

  if (action === "clear-selection") {
    if (state.selectedItemId) {
      state.selectedItemId = null;
      setMessage("부품 선택을 해제했습니다.", "neutral");
    } else {
      state.selectedStockId = null;
      state.draftHoles = [];
      setMessage("배치 도구 선택을 해제했습니다.", "neutral");
    }
    render();
  }
}

function handleInspectorChange(event) {
  if (event.target.dataset.inspectorField !== "label") {
    return;
  }

  const selectedItem = getSelectedItem();
  if (!selectedItem) {
    return;
  }

  const nextLabel = event.target.value.trim();
  selectedItem.label = nextLabel || getStockItemById(selectedItem.stockId)?.label || selectedItem.label;
  saveLayouts();
  setMessage("부품 표시 이름을 업데이트했습니다.", "success");
  render();
}

function selectItem(itemId, messageText) {
  if (!itemId) {
    return;
  }

  state.selectedItemId = itemId;
  state.selectedStockId = null;
  state.draftHoles = [];
  if (messageText) {
    setMessage(messageText, "neutral");
  }
  render();
}

function moveSelectedItem(direction) {
  const selectedItem = getSelectedItem();
  if (!selectedItem) {
    return;
  }

  const shiftedHoles = getShiftedHoles(selectedItem, direction);
  if (!shiftedHoles || !canUseHolesForItem(selectedItem, shiftedHoles, selectedItem.id)) {
    setMessage(`${directionToKorean(direction)} 방향으로는 더 이동할 수 없습니다.`, "error");
    renderMessage();
    return;
  }

  selectedItem.holes = shiftedHoles;
  saveLayouts();
  setMessage(`${selectedItem.label} 배치를 ${directionToKorean(direction)} 방향으로 이동했습니다.`, "success");
  render();
}

function duplicateSelectedItem() {
  const selectedItem = getSelectedItem();
  if (!selectedItem) {
    return;
  }

  const layout = getCurrentLayout();
  const stockItem = getStockItemById(selectedItem.stockId);
  if (stockItem && !canPlaceAnotherItem(stockItem, layout)) {
    setMessage(`${selectedItem.label}은 사용할 수 있는 수량을 모두 배치했습니다.`, "error");
    renderMessage();
    return;
  }

  const candidateDirections = ["right", "left", "down", "up"];
  const nextHoles = candidateDirections
    .map((direction) => getShiftedHoles(selectedItem, direction))
    .find((holes) => holes && canUseHolesForItem(selectedItem, holes));

  if (!nextHoles) {
    setMessage("복제할 빈 공간이 없습니다. 주변에 여유 홀을 만들어 주세요.", "error");
    renderMessage();
    return;
  }

  const duplicatedItem = structuredCloneSafe(selectedItem);
  duplicatedItem.id = createId("item");
  duplicatedItem.holes = nextHoles;
  duplicatedItem.properties = normalizeProperties(duplicatedItem, layout.items);
  layout.items.push(duplicatedItem);
  state.selectedItemId = duplicatedItem.id;
  saveLayouts();
  setMessage(`${duplicatedItem.label} 복제본을 새 위치에 만들었습니다.`, "success");
  render();
}

function updateSelectedWireColor(color) {
  const selectedItem = getSelectedItem();
  if (!selectedItem || selectedItem.type !== "wire") {
    return;
  }

  selectedItem.properties = {
    ...selectedItem.properties,
    wireColor: color,
  };
  saveLayouts();
  setMessage("와이어 색상을 변경했습니다.", "success");
  render();
}

function clearCurrentView() {
  const layout = getCurrentLayout();
  layout.items = [];
  state.draftHoles = [];
  state.selectedStockId = null;
  state.selectedItemId = null;
  saveLayouts();
  setMessage(
    state.currentMode === "sandbox" ? "샌드박스 배치를 모두 지웠습니다." : "이번 주 배치를 모두 지웠습니다.",
    "success"
  );
  render();
}

async function exportCurrentView() {
  const currentView = getCurrentView();
  const layout = getCurrentLayout();
  const payload = JSON.stringify(
    {
      mode: state.currentMode,
      entryId: currentView.id,
      entryLabel: currentView.label,
      title: currentView.title,
      items: layout.items.map((item) => ({
        id: item.id,
        stockId: item.stockId,
        label: item.label,
        type: item.type,
        holes: item.holes,
        properties: item.properties,
      })),
    },
    null,
    2
  );

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(payload);
      setMessage("현재 화면의 배치 데이터를 JSON으로 클립보드에 복사했습니다.", "success");
    } else {
      setMessage("이 브라우저는 클립보드 복사를 지원하지 않아 개발자 콘솔에 JSON을 출력했습니다.", "error");
      console.log(payload);
    }
  } catch (error) {
    console.error(error);
    setMessage("JSON 복사에 실패했습니다. 로컬 파일 환경에서는 브라우저 권한 제한이 있을 수 있습니다.", "error");
  }

  renderMessage();
}

function removeItem(itemId) {
  if (!itemId) {
    return;
  }

  const layout = getCurrentLayout();
  layout.items = layout.items.filter((item) => item.id !== itemId);
  if (state.selectedItemId === itemId) {
    state.selectedItemId = null;
  }
  saveLayouts();
  setMessage("선택한 부품을 배치안에서 제거했습니다.", "success");
  render();
}

function createItem(stockItem, holes, layout) {
  return {
    id: createId("item"),
    stockId: stockItem.id,
    label: stockItem.label,
    type: stockItem.type,
    holes: [...holes],
    properties: createDefaultProperties(stockItem, layout),
  };
}

function createDefaultProperties(stockItem, layout) {
  if (stockItem.type === "wire") {
    return {
      wireColor: pickNextWireColor(layout.items),
    };
  }
  return {};
}

function renderWire(points, item) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }

  const wireColor = item.properties?.wireColor || componentTypes.wire.accent;
  const route = buildWireRoute(start, end);
  const labelX = (start.x + end.x) / 2;
  const labelY = Math.min(...route.map((point) => point.y)) - 10;

  return `
    <polyline
      points="${route.map((point) => `${point.x},${point.y}`).join(" ")}"
      fill="none"
      stroke="${wireColor}"
      stroke-width="4"
      class="placement-stroke"
    ></polyline>
    <text class="placement-label" x="${labelX}" y="${labelY}">${escapeHtml(shortenLabel(item.label))}</text>
  `;
}

function buildWireRoute(start, end) {
  if (start.x === end.x || start.y === end.y) {
    return [start, end];
  }

  const midX = (start.x + end.x) / 2;
  return [
    start,
    { x: midX, y: start.y },
    { x: midX, y: end.y },
    end,
  ];
}

function renderResistor(points, label, color) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  return renderCenteredBody(start, end, label, color, `
    <rect x="-26" y="-9" width="52" height="18" rx="8" fill="#f3d9b1" stroke="${color}" stroke-width="2"></rect>
    <line x1="-12" y1="-6" x2="-12" y2="6" stroke="${color}" stroke-width="2"></line>
    <line x1="0" y1="-6" x2="0" y2="6" stroke="${color}" stroke-width="2"></line>
    <line x1="12" y1="-6" x2="12" y2="6" stroke="${color}" stroke-width="2"></line>
  `);
}

function renderCapacitor(points, label, color) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  return renderCenteredBody(start, end, label, color, `
    <line x1="-10" y1="-12" x2="-10" y2="12" stroke="${color}" stroke-width="3"></line>
    <line x1="10" y1="-12" x2="10" y2="12" stroke="${color}" stroke-width="3"></line>
  `);
}

function renderLed(points, label, color) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  return renderCenteredBody(start, end, label, color, `
    <circle cx="0" cy="0" r="13" fill="rgba(220, 38, 38, 0.16)" stroke="${color}" stroke-width="2.5"></circle>
    <path d="M -6 5 L 2 0 L -6 -5 Z" fill="${color}"></path>
    <line x1="3" y1="-6" x2="3" y2="6" stroke="${color}" stroke-width="2.5"></line>
  `);
}

function renderSwitch(points, label, color) {
  const [start, end] = points;
  if (!start || !end) {
    return "";
  }
  return renderCenteredBody(start, end, label, color, `
    <rect x="-22" y="-8" width="44" height="16" rx="8" fill="#e2e8f0" stroke="${color}" stroke-width="2"></rect>
    <line x1="-12" y1="0" x2="10" y2="-8" stroke="${color}" stroke-width="2.5"></line>
  `);
}

function renderMultiPin(points, label, color) {
  const path = points.map((point) => `${point.x},${point.y}`).join(" ");
  const centroid = points.reduce((acc, point) => ({ x: acc.x + point.x, y: acc.y + point.y }), { x: 0, y: 0 });
  const centerX = centroid.x / points.length;
  const centerY = centroid.y / points.length;
  return `
    <polyline points="${path}" fill="none" stroke="${color}" stroke-width="4" class="placement-stroke"></polyline>
    <circle cx="${centerX}" cy="${centerY}" r="16" fill="white" stroke="${color}" stroke-width="2.5"></circle>
    <text class="placement-label" x="${centerX}" y="${centerY + 4}">${escapeHtml(shortenLabel(label, 3))}</text>
  `;
}

function renderDip8(points, label, color) {
  const left = Math.min(...points.map((point) => point.x)) - 14;
  const right = Math.max(...points.map((point) => point.x)) + 14;
  const top = Math.min(...points.map((point) => point.y)) + 10;
  const bottom = Math.max(...points.map((point) => point.y)) - 10;
  const centerX = (left + right) / 2;
  const bodyTop = top + 8;
  const bodyHeight = Math.max(28, bottom - top - 16);

  const leadLines = points
    .map((point) => {
      const targetY = point.y < 300 ? bodyTop : bodyTop + bodyHeight;
      return `<line x1="${point.x}" y1="${point.y}" x2="${point.x}" y2="${targetY}" stroke="${color}" stroke-width="2.4"></line>`;
    })
    .join("");

  return `
    <g>
      ${leadLines}
      <rect x="${left}" y="${bodyTop}" width="${right - left}" height="${bodyHeight}" rx="14" fill="#11393a" stroke="${color}" stroke-width="2.5"></rect>
      <circle cx="${left + 18}" cy="${bodyTop + 14}" r="5" fill="#dbeafe"></circle>
      <text class="placement-label" x="${centerX}" y="${bodyTop + bodyHeight / 2 + 4}" fill="#f8fafc">${escapeHtml(shortenLabel(label, 10))}</text>
    </g>
  `;
}

function renderCenteredBody(start, end, label, color, innerMarkup) {
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.max(Math.hypot(dx, dy), 52);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const bodyHalf = Math.min(34, length / 3);

  return `
    <g transform="translate(${midX} ${midY}) rotate(${angle})">
      <line x1="${-length / 2}" y1="0" x2="${-bodyHalf}" y2="0" stroke="${color}" stroke-width="3.2" class="placement-stroke"></line>
      <line x1="${bodyHalf}" y1="0" x2="${length / 2}" y2="0" stroke="${color}" stroke-width="3.2" class="placement-stroke"></line>
      ${innerMarkup}
      <text class="placement-label" x="0" y="-18">${escapeHtml(shortenLabel(label, 8))}</text>
    </g>
  `;
}
