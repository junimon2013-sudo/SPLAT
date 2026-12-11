// SPLAT! 커스텀 스테이지 - "새 스테이지" (stage14)
// 이 파일을 1stage.js, 2stage.js, 3stage.js... 순서대로(1부터 시작, 빈 번호 없이) 이름 붙여서
// index.html과 같은 폴더에 올리세요. index.html은 다시 안 건드려도 자동으로 인식됩니다.
(function () {
  window.SPLAT_CUSTOM_STAGES = window.SPLAT_CUSTOM_STAGES || [];
  window.SPLAT_CUSTOM_STAGES.push({
  id: "stage14",
  name: "새 스테이지",
  timeLimit: 90,
  playerCount: 0, // 0=전체(2~4), 또는 2/3/4 고정
  viewMode: "top", // "top"(위에서 보기) | "side"(옆에서 보기, 중력·점프)
  jumpHeight: 120, gravityUp: 1400, gravityDown: 2200, // 사이드모드 전용
  spaceToolEnabled: false, // SPACE=도구 사용 ON/OFF (엔진 별도 지원 필요)
  sharedCamera: true, // true=전원 공유 카메라, false=각자 독립 카메라
  dashDistance: 86, // SHIFT 대시 이동거리(px)
  swordRange: 46, // SPACE 칼질이 닿는 거리(px)
  cameraDistance: 500, // 독립 카메라일 때 화면 범위(px)
  freeView: false, // 독립 카메라일 때 각자 카메라 직접 조작 가능 여부
  darkness: false, // 암전 모드 (개인별 부채꼴 시야)
  visionRadius: 260, // 시야 반지름(px)
  visionAngle: 80, // 시야 각도(도)
  darknessIntensity: 45, // 시야 밖 어두운 정도 - 15(약)/45(중)/75(강)
  bounds: { width: 1600, height: 800 },
  spawns: [
    { x: 100, y: 400, count: 4 },
  ], // 부족한 인원은 무작위로 흩뿌려짐
  walls: [
    { x: 150, y: 350, w: 100, h: 200 },
    { x: 250, y: 540, w: 50, h: 50, movement: { type: "waypoints", loopMode: "pingpong", waypoints: [{ x: 250, y: 540, speed: 60 }, { x: 250, y: 650, speed: 40 }] } },
  ],
  keys: [
  ],
  doors: [
  ],
  plates: [
  ],
  teleporters: [ // 항상 2개가 한 쌍(linkedId로 서로 연결)
  ],
  triggers: [ // 밟으면 순서대로 실행 - steps[].actions[]: kind(move/color/shake/camera)
  ],
  portals: [ // 양방향 - kind(size/speed)에 따라 왼→오는 factor를 곱하고 오→왼은 나눔(누적)
    { id: "po1", x: 200, y: 700, w: 100, h: 100, kind: "size", factor: 1.3 },
  ],
  heavyBlocks: [ // 필요 인원(requiredPlayers) 이상이 같은 방향으로 붙어서 밀어야 움직임
    { id: "hb1", x: 150, y: 700, w: 50, h: 100, requiredPlayers: 2 },
  ],
  switches: [ // 가까이서 E를 누르면 targetId로 지정한 토글 블럭의 보임/안보임이 반전됨
  ],
  toggleBlocks: [ // 스위치로 켜고 끌 수 있는 블럭. visible = 게임 시작 시 보이는 상태
  ],
  zOrder: [{"type":"wall"},{"type":"pit"},{"type":"destructible","id":"db1"},{"type":"heavyBlock","id":"hb1"},{"type":"portal","id":"po1"}], // 오브젝트가 그려지는 순서(타입을 넘나드는 위/아래 관계)
  sideGoal: { x: 1400, y: 700, w: 60, h: 100 }, // 사이드모드 전용 - 여기 닿으면 클리어
  sideKillbricks: [ // 사이드모드 전용 - 고정 가시(닿으면 죽음)
  ],
  sideOneWays: [ // 사이드모드 전용 - 밑에서 뛰어오르면 통과, 위에서는 서있을 수 있음
  ],
  sidePads: [ // 사이드모드 전용 - padType(yellow/pink/red/blue)에 따라 자동 발동
  ],
  sideModePortals: [ // 사이드모드 전용 - 닿으면 게임모드(큐브/십/볼/유에프오/로봇/스파이더)가 바뀜
  ],
  sideOrbs: [ // 사이드모드 전용 - 안에서 점프키를 눌러야 발동(노랑/분홍/빨강/파랑/초록/검정/스파이더)
  ],
  sideSpeedPortals: [ // 사이드모드 전용 - 겉보기 배율(speedLabel)과 실제 적용 배율이 다름(지오메트리 대시처럼)
  ],
  sidePlatforms: [ // 사이드모드 전용 - 서있을 수 있는 발판(땅)
  ],
  sideWater: [ // 사이드모드 전용 - 바닥과 평행한 물 "선"(닿으면 죽음). w=길이, 높이 없음
  ],
  platforms: [
  ],
  pits: [ // 물웅덩이 (텍스처: water)
    { x: 150, y: 0, w: 50, h: 350 },
  ],
  killbricks: [ // 닿으면 즉시 탈락
  ],
  destructibles: [ // SPACE 칼질로 부술 수 있는 블럭 (부서지면 파티클 효과)
    { id: "db1", x: 150, y: 550, w: 50, h: 150, hitsToBreak: 1 },
  ],
  goal: { x: 1400, y: 320, w: 60, h: 160 },
  });
})();
