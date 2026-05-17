const places = {
  clinic: {
    kind: "中医门店",
    title: "守中堂",
    intro: "这里不再是弹出一句提示，而是一间可以进入的草药门店。门会在悬停时打开，药屉可以点击，药签会留在状态栏里。",
    scene: "clinic",
    actions: ["开门", "合门", "抽药签"]
  },
  arcade: {
    kind: "电玩 · 网咖",
    title: "电玩城",
    intro: "电玩城有可点击的街机按钮，也有鼠标放上去就亮起的网咖门。分数会真实变化，像一个小型入口界面。",
    scene: "arcade",
    actions: ["开始一局", "清空分数"]
  },
  school: {
    kind: "幼儿园到高中",
    title: "芒果学园",
    intro: "四个教室是四个入口。悬停时教室会翻开，点击后会保留打开状态，像真的进入不同年级。",
    scene: "school",
    actions: ["全部开门", "全部合上"]
  },
  tea: {
    kind: "奶茶店",
    title: "芒果",
    intro: "奶茶店保留你画里的芒果和机器感。点击制作会让杯子装满，机器开始旋转，再点一次就能换一杯。",
    scene: "tea",
    actions: ["制作芒果奶茶", "重置杯子"]
  },
  moon: {
    kind: "昼夜贴图",
    title: "月光剧场",
    intro: "这里使用你给的白天和夜晚贴图。鼠标放上去，黑色星空会切到白天贴图，像幕布被拉开。",
    scene: "moon",
    actions: ["切换昼夜"]
  },
  bridge: {
    kind: "互动机关",
    title: "链接桥",
    intro: "参考你的 link / break link 设想。点击芒果道路，连接会断开或重新接上，作为地图里可以玩的机关。",
    scene: "bridge",
    actions: ["断开链接", "重新链接"]
  },
  workshop: {
    kind: "隐藏店面",
    title: "机械芒果工坊",
    intro: "这里把机械芒果做成隐藏工坊。齿轮芒果可以启动和停下，后面可以继续接成装备、道具或任务系统。",
    scene: "workshop",
    actions: ["启动齿轮", "停止齿轮"]
  }
};

const mapView = document.querySelector("#mapView");
const placeView = document.querySelector("#placeView");
const placeKind = document.querySelector("#placeKind");
const placeTitle = document.querySelector("#placeTitle");
const placeIntro = document.querySelector("#placeIntro");
const placeActions = document.querySelector("#placeActions");
const interactiveStage = document.querySelector("#interactiveStage");
const modeToggle = document.querySelector("#modeToggle");

let score = 0;
let teaFill = 42;
let currentPlace = "map";

function navigate() {
  const route = window.location.hash.replace("#", "") || "map";
  currentPlace = route;

  if (route === "map" || !places[route]) {
    mapView.classList.add("active");
    placeView.classList.remove("active");
    return;
  }

  const place = places[route];
  mapView.classList.remove("active");
  placeView.classList.add("active");
  placeKind.textContent = place.kind;
  placeTitle.textContent = place.title;
  placeIntro.textContent = place.intro;
  renderActions(place);
  renderScene(place.scene);
}

function renderActions(place) {
  placeActions.innerHTML = "";
  place.actions.forEach((label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => runAction(label));
    placeActions.appendChild(button);
  });
}

function renderScene(scene) {
  const templates = {
    clinic: `
      <div class="scene-bg" style="background-image:url('assets/reference/street-gate.jpg')"></div>
      <h3 class="scene-title">悬停开门，点击药屉</h3>
      <div class="door-scene">
        <div class="draw-door" id="clinicDoor"><div class="door-inside">守中堂内室</div></div>
        <div class="drawer-bank" id="drawerBank">
          <button>陈皮</button><button>甘草</button><button>茯苓</button><button>山楂</button>
        </div>
        <div class="status-strip" id="sceneStatus">药屉还没打开。</div>
      </div>
    `,
    arcade: `
      <div class="scene-bg" style="background-image:url('assets/reference/mechanical-mango.jpg')"></div>
      <h3 class="scene-title">街机分数会累加</h3>
      <img class="sketch" src="assets/reference/mechanical-mango.jpg" alt="机械芒果线稿" />
      <div class="machine-scene">
        <div class="score-board" id="scoreBoard">0000</div>
        <div class="arcade-pad">
          <button data-score="80">A</button><button data-score="120">B</button>
          <button data-score="160">START</button><button data-score="200">COMBO</button>
        </div>
        <div class="net-door">鼠标放上来，网咖门亮起</div>
      </div>
    `,
    school: `
      <div class="scene-bg" style="background-image:url('assets/reference/parent-child.jpg')"></div>
      <h3 class="scene-title">四个年级入口</h3>
      <img class="sketch" src="assets/reference/parent-child.jpg" alt="亲子芒果线稿" />
      <div class="class-grid" id="classGrid">
        <button class="classroom"><span>幼</span><small>画芒果太阳</small></button>
        <button class="classroom"><span>小</span><small>修一条地图路</small></button>
        <button class="classroom"><span>初</span><small>整理街区任务</small></button>
        <button class="classroom"><span>高</span><small>打开夜间实验室</small></button>
      </div>
    `,
    tea: `
      <div class="scene-bg" style="background-image:url('assets/reference/blender-game.jpg')"></div>
      <h3 class="scene-title">芒果奶茶机</h3>
      <img class="sketch" src="assets/reference/blender-game.jpg" alt="奶茶机线稿" />
      <div class="tea-machine" id="teaMachine"></div>
      <div class="status-strip" id="sceneStatus">杯子还空着。</div>
    `,
    moon: `
      <h3 class="scene-title">白天 / 夜晚幕布</h3>
      <div class="moon-scene" id="moonScene">
        <img class="floating-girl" src="assets/reference/night-girl.jpg" alt="夜晚飞行女孩贴图" />
      </div>
      <div class="status-strip" id="sceneStatus">把鼠标放在星空上，会露出白天贴图。</div>
    `,
    bridge: `
      <div class="scene-bg" style="background-image:url('assets/reference/link-break.jpg')"></div>
      <h3 class="scene-title">link / break link</h3>
      <img class="sketch" src="assets/reference/link-break.jpg" alt="链接与断开线稿" />
      <div class="link-board" id="linkBoard">
        <button class="link-piece"></button>
        <button class="link-piece broken"></button>
      </div>
      <div class="status-strip" id="sceneStatus">点击任意芒果片切换连接状态。</div>
    `,
    workshop: `
      <div class="scene-bg" style="background-image:url('assets/reference/mechanical-mango.jpg')"></div>
      <h3 class="scene-title">机械芒果核心</h3>
      <img class="sketch" src="assets/reference/mechanical-mango.jpg" alt="机械芒果线稿" />
      <div class="gear-mango" id="gearMango"></div>
      <div class="status-strip" id="sceneStatus">齿轮还没启动。</div>
    `
  };

  interactiveStage.innerHTML = templates[scene];
  bindScene(scene);
}

function bindScene(scene) {
  if (scene === "clinic") {
    document.querySelectorAll("#drawerBank button").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("#drawerBank button").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        document.querySelector("#sceneStatus").textContent = `今日药签：${button.textContent}。`;
      });
    });
  }

  if (scene === "arcade") {
    document.querySelectorAll("[data-score]").forEach((button) => {
      button.addEventListener("click", () => {
        score += Number(button.dataset.score);
        document.querySelector("#scoreBoard").textContent = String(score).padStart(4, "0");
      });
    });
  }

  if (scene === "school") {
    document.querySelectorAll(".classroom").forEach((button) => {
      button.addEventListener("click", () => button.classList.toggle("open"));
    });
  }

  if (scene === "bridge") {
    document.querySelectorAll(".link-piece").forEach((button) => {
      button.addEventListener("click", () => button.classList.toggle("broken"));
    });
  }
}

function runAction(label) {
  if (currentPlace === "clinic") {
    const door = document.querySelector("#clinicDoor");
    if (label === "开门") door?.classList.add("open");
    if (label === "合门") door?.classList.remove("open");
    if (label === "抽药签") {
      const drawers = [...document.querySelectorAll("#drawerBank button")];
      drawers[Math.floor(Math.random() * drawers.length)]?.click();
    }
  }

  if (currentPlace === "arcade") {
    if (label === "开始一局") {
      score += 300;
    } else {
      score = 0;
    }
    document.querySelector("#scoreBoard").textContent = String(score).padStart(4, "0");
  }

  if (currentPlace === "school") {
    document.querySelectorAll(".classroom").forEach((room) => {
      room.classList.toggle("open", label === "全部开门");
    });
  }

  if (currentPlace === "tea") {
    const machine = document.querySelector("#teaMachine");
    const status = document.querySelector("#sceneStatus");
    if (label === "制作芒果奶茶") {
      teaFill = Math.min(92, teaFill + 18);
      machine?.style.setProperty("--fill", `${teaFill}%`);
      machine?.classList.add("blending");
      status.textContent = `芒果浓度 ${teaFill}%。`;
    } else {
      teaFill = 42;
      machine?.style.setProperty("--fill", "42%");
      machine?.classList.remove("blending");
      status.textContent = "杯子已经重置。";
    }
  }

  if (currentPlace === "moon") {
    document.body.classList.toggle("night");
    modeToggle.setAttribute("aria-pressed", document.body.classList.contains("night"));
  }

  if (currentPlace === "bridge") {
    document.querySelectorAll(".link-piece").forEach((piece) => {
      piece.classList.toggle("broken", label === "断开链接");
    });
  }

  if (currentPlace === "workshop") {
    const gear = document.querySelector("#gearMango");
    const status = document.querySelector("#sceneStatus");
    gear?.classList.toggle("running", label === "启动齿轮");
    status.textContent = label === "启动齿轮" ? "机械芒果开始运转。" : "机械芒果停下来了。";
  }
}

modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("night");
  modeToggle.setAttribute("aria-pressed", document.body.classList.contains("night"));
});

window.addEventListener("hashchange", navigate);
navigate();
