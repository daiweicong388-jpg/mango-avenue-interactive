const shopData = {
  shouzhong: {
    tag: "中医门店",
    title: "守中堂",
    copy: "木药柜、药香、温热的灯笼和一张老式问诊桌。今日坐堂主题是体质调理，门口的小抽屉会随机亮起一味药材。",
    status: "守中堂的灯笼亮了，药柜里传来很轻的木屉声。",
    actions: ["抽一味今日药签", "听老医师讲节气"]
  },
  arcade: {
    tag: "电玩 · 网咖",
    title: "霓虹电玩城",
    copy: "一半是街机，一半是网咖。玻璃门里有赛车、格斗、音游和通宵座位，招牌会跟着路过的人闪烁。",
    status: "电玩城刷新了今日榜单，网咖区还有临窗座位。",
    actions: ["投币开局", "查看网咖空位"]
  },
  school: {
    tag: "幼儿园到高中",
    title: "芒果学园",
    copy: "同一条林荫校道串起幼儿园、小学、初中和高中。晚自习灯光刚亮，操场边的值日铃正在响。",
    status: "芒果学园放学铃响起，门口出现一排小黄帽。",
    actions: ["查看课程表", "去操场看看"]
  },
  tea: {
    tag: "奶茶店",
    title: "芒果",
    copy: "整条街最甜的窗口，主打芒果鲜奶、芒果冰沙和带一点海盐的芝士顶。排队牌会显示今日限定。",
    status: "芒果奶茶店上新了晚霞芒果冰。",
    actions: ["点一杯招牌", "摇一摇隐藏菜单"]
  },
  books: {
    tag: "书店",
    title: "晚灯书局",
    copy: "门口永远有一盏不太亮的灯，里面卖漫画、旧课本、诗集和给街坊寄存的明信片。",
    status: "晚灯书局翻到了几张旧明信片。",
    actions: ["翻今日推荐", "写一张明信片"]
  },
  flower: {
    tag: "花铺",
    title: "春屿花铺",
    copy: "冷柜里有白玫瑰、洋桔梗和一桶刚到的向日葵。老板会根据天气给路人配一小束花。",
    status: "春屿花铺把门口的花桶换成了暖黄色。",
    actions: ["配一束花", "看今日花语"]
  },
  photo: {
    tag: "照相馆",
    title: "慢闪照相馆",
    copy: "保留胶片冲洗和证件照，也给学生、情侣、街坊拍一年一张的纪念照。闪光灯会在整点亮一下。",
    status: "慢闪照相馆的橱窗换上了新样片。",
    actions: ["拍一张街拍", "进入暗房"]
  },
  bakery: {
    tag: "面包房",
    title: "三点半面包房",
    copy: "下午三点半出炉第一盘菠萝包，傍晚还有肉桂卷和盐可颂。靠近时能看见烤箱的橘色火光。",
    status: "面包房刚出炉一盘盐可颂。",
    actions: ["买今日出炉", "闻一闻烤箱"]
  },
  station: {
    tag: "社区驿站",
    title: "街角驿站",
    copy: "收快递、借雨伞、贴寻物启事，也负责保管大家临时放下的小东西。公告栏每天都不一样。",
    status: "街角驿站公告栏更新了三张便签。",
    actions: ["查看公告栏", "取一个包裹"]
  }
};

const street = document.querySelector("#street");
const modal = document.querySelector("#modal");
const modalClose = document.querySelector("#modalClose");
const modalTag = document.querySelector("#modalTag");
const modalTitle = document.querySelector("#modalTitle");
const modalCopy = document.querySelector("#modalCopy");
const modalActions = document.querySelector("#modalActions");
const statusTitle = document.querySelector("#statusTitle");
const statusText = document.querySelector("#statusText");

let activeShop = null;

function openShop(key) {
  const data = shopData[key];
  if (!data) return;

  activeShop = key;
  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalCopy.textContent = data.copy;
  modalActions.innerHTML = "";

  data.actions.forEach((label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      statusTitle.textContent = data.title;
      statusText.textContent = `${label}完成了。${data.status}`;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });
    modalActions.appendChild(button);
  });

  statusTitle.textContent = data.title;
  statusText.textContent = data.status;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

document.querySelectorAll("[data-shop]").forEach((shop) => {
  shop.addEventListener("click", () => openShop(shop.dataset.shop));
  shop.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openShop(shop.dataset.shop);
    }
  });
});

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    street.scrollBy({ left: Number(button.dataset.scroll), behavior: "smooth" });
  });
});

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(`#${button.dataset.jump}`);
    target.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    target.focus({ preventScroll: true });
  });
});

modalClose.addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (activeShop) {
    document.querySelector(`[data-shop="${activeShop}"]`)?.focus();
  }
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modalClose.click();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    modalClose.click();
  }
});
