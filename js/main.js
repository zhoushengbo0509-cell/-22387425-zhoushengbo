/* =========================================================
 * main.js
 * 1) 한/중 언어 전환 기능 (Korean / Chinese language toggle)
 * 2) 간단한 방명록 메모 기능 (localStorage 기반 간단 메모)
 * ========================================================= */

// ---- 1. 다국어 사전 / i18n dictionary ----
const I18N = {
  ko: {
    "site.title": "포트폴리오 · 作品集",
    "site.logo": "안녕하세요! 👋",
    "nav.about": "자기소개 · 自我介绍",
    "nav.works": "포트폴리오 · 作品集",
    "nav.travel": "여행 가이드 · 旅行指南",
    "hero.title": "안녕하세요, 저는 주성보입니다! 👋<br/>你好，我是朱成普！",
    "hero.sub": "대구대학교 AI컴퓨터공학과 재학생 · 大邱大学 AI 计算机专业在读",
    "hero.tip": "우측 상단 버튼으로 언어를 전환할 수 있어요 · 点击右上角按钮可切换语言",
    "about.title": "01. 자기소개 · 自我介绍",
    "about.info": "기본 정보 · 基本信息",
    "about.name": "이름 · 姓名",
    "about.major": "전공 · 专业",
    "about.majorVal": "AI컴퓨터공학 · AI 计算机",
    "about.city": "거주 · 城市",
    "about.hobby": "취미 · 爱好",
    "about.hobbyVal": "게임 · 여행 · 编程 · 游戏 · 旅行 · 写代码",
    "about.intro": "소개 글 · 个人介绍",
    "about.introText": "안녕하세요! 한국에서 AI컴퓨터공학을 공부하고 있습니다. 웹 개발과 프로그래밍을 배우며 작은 프로젝트를 직접 만들어 보는 것을 좋아해요. 你好！我在韩国学习 AI 计算机专业，喜欢做网页开发和编程，乐于动手完成一个个小项目。",
    "works.title": "02. 포트폴리오 · 作品集",
    "works.w1.title": "개인 홈페이지 · 个人主页",
    "works.w1.desc": "HTML/CSS/JS로 만든 반응형 개인 소개 웹사이트입니다. · 用 HTML/CSS/JS 制作的响应式个人介绍网站。",
    "works.w2.title": "할 일 관리 앱 · 待办清单应用",
    "works.w2.desc": "할 일을 추가·완료·삭제할 수 있는 간단한 웹 앱입니다. · 可添加、完成、删除待办事项的简单网页应用。",
    "works.w3.title": "미니 게임 · 小游戏",
    "works.w3.desc": "브라우저에서 바로 플레이할 수 있는 간단한 미니 게임을 기획 중입니다. · 正在策划可在浏览器直接游玩的简单小游戏。",
    "travel.title": "03. 여행 가이드 · 旅行指南",
    "travel.sub": "대구·경상도 지역 추천 여행지 · 大邱及庆尚道推荐景点",
    "travel.p1.name": "알프스 공원 · 阿尔卑斯公园",
    "travel.p1.desc": "넓은 잔디밭과 계절 꽃을 볼 수 있는 대구 대표 공원이에요. · 大邱代表性公园，有宽阔草坪和四季花卉。",
    "travel.p2.name": "김광석 길 · 金光石路",
    "travel.p2.desc": "벽화와 노래비가 있는 추억의 거리, 사진 찍기 좋아요. · 有壁画和歌手纪念碑的怀旧街道，很适合拍照。",
    "travel.p3.name": "부산 해운대 · 釜山海云台",
    "travel.p3.desc": "바다를 보며 휴식하기 좋은 동해안 대표 해변입니다. · 适合看海放松的东海代表性海滩。",
    "travel.memo.title": "방명록 메모 · 留言板",
    "travel.memo.sub": "방문한 곳과 느낌을 간단히 적어 보세요. · 简单记录你去过的地方和感受。",
    "travel.memo.placeholder": "예: 부산 바다가 정말 좋았어요! / 例：釜山的海真的很棒！",
    "travel.memo.add": "등록 · 提交",
    "travel.memo.empty": "아직 메모가 없어요. 첫 메모를 남겨보세요! · 还没有留言，来留第一条吧！",
    "footer.text": "© 2026 주성보 · 오픈소스 SW 과제 · © 2026 朱成普 · 开源软件作业"
  },
  zh: {
    "site.title": "作品集 · 포트폴리오",
    "site.logo": "你好呀！👋",
    "nav.about": "自我介绍 · 자기소개",
    "nav.works": "作品集 · 포트폴리오",
    "nav.travel": "旅行指南 · 여행 가이드",
    "hero.title": "你好，我是朱成普！👋<br/>안녕하세요, 저는 주성보입니다!",
    "hero.sub": "大邱大学 AI 计算机专业在读 · 대구대학교 AI컴퓨터공학과 재학생",
    "hero.tip": "点击右上角按钮可切换语言 · 우측 상단 버튼으로 언어를 전환할 수 있어요",
    "about.title": "01. 自我介绍 · 자기소개",
    "about.info": "基本信息 · 기본 정보",
    "about.name": "姓名 · 이름",
    "about.major": "专业 · 전공",
    "about.majorVal": "AI 计算机 · AI컴퓨터공학",
    "about.city": "城市 · 거주",
    "about.hobby": "爱好 · 취미",
    "about.hobbyVal": "游戏 · 旅行 · 写代码 · 게임 · 여행 · 프로그래밍",
    "about.intro": "个人介绍 · 소개 글",
    "about.introText": "你好！我在韩国学习 AI 计算机专业，喜欢做网页开发和编程，乐于动手完成一个个小项目。 안녕하세요! 한국에서 AI컴퓨터공학을 공부하고 있습니다. 웹 개발과 프로그래밍을 배우며 작은 프로젝트를 직접 만들어 보는 것을 좋아해요.",
    "works.title": "02. 作品集 · 포트폴리오",
    "works.w1.title": "个人主页 · 개인 홈페이지",
    "works.w1.desc": "用 HTML/CSS/JS 制作的响应式个人介绍网站。 · HTML/CSS/JS로 만든 반응형 개인 소개 웹사이트입니다.",
    "works.w2.title": "待办清单应用 · 할 일 관리 앱",
    "works.w2.desc": "可添加、完成、删除待办事项的简单网页应用。 · 할 일을 추가·완료·삭제할 수 있는 간단한 웹 앱입니다.",
    "works.w3.title": "小游戏 · 미니 게임",
    "works.w3.desc": "正在策划可在浏览器直接游玩的简单小游戏。 · 브라우저에서 바로 플레이할 수 있는 간단한 미니 게임을 기획 중입니다.",
    "travel.title": "03. 旅行指南 · 여행 가이드",
    "travel.sub": "大邱及庆尚道推荐景点 · 대구·경상도 지역 추천 여행지",
    "travel.p1.name": "阿尔卑斯公园 · 알프스 공원",
    "travel.p1.desc": "大邱代表性公园，有宽阔草坪和四季花卉。 · 넓은 잔디밭과 계절 꽃을 볼 수 있는 대구 대표 공원이에요.",
    "travel.p2.name": "金光石路 · 김광석 길",
    "travel.p2.desc": "有壁画和歌手纪念碑的怀旧街道，很适合拍照。 · 벽화와 노래비가 있는 추억의 거리, 사진 찍기 좋아요.",
    "travel.p3.name": "釜山海云台 · 부산 해운대",
    "travel.p3.desc": "适合看海放松的东海代表性海滩。 · 바다를 보며 휴식하기 좋은 동해안 대표 해변입니다.",
    "travel.memo.title": "留言板 · 방명록 메모",
    "travel.memo.sub": "简单记录你去过的地方和感受。 · 방문한 곳과 느낌을 간단히 적어 보세요.",
    "travel.memo.placeholder": "例：釜山的海真的很棒！/ 예: 부산 바다가 정말 좋았어요!",
    "travel.memo.add": "提交 · 등록",
    "travel.memo.empty": "还没有留言，来留第一条吧！ · 아직 메모가 없어요. 첫 메모를 남겨보세요!",
    "footer.text": "© 2026 朱成普 · 开源软件作业 · © 2026 주성보 · 오픈소스 SW 과제"
  }
};

let currentLang = localStorage.getItem("lang") || "ko";

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.setAttribute("data-lang", lang);

  // data-i18n 속성이 있는 요소 교체 / replace text
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key] !== undefined) {
      el.innerHTML = I18N[lang][key];
    }
  });

  // placeholder 교체 / replace placeholder
  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-placeholder");
    if (I18N[lang][key] !== undefined) {
      el.placeholder = I18N[lang][key];
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(currentLang);

  const toggleBtn = document.getElementById("langToggle");
  toggleBtn.addEventListener("click", () => {
    applyLang(currentLang === "ko" ? "zh" : "ko");
  });

  // ---- 2. 방명록 메모 기능 / memo with localStorage ----
  const memoInput = document.getElementById("memoInput");
  const memoAdd = document.getElementById("memoAdd");
  const memoList = document.getElementById("memoList");
  const memoEmpty = document.getElementById("memoEmpty");
  const STORAGE_KEY = "memoList";

  function loadMemos() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function renderMemos() {
    const memos = loadMemos();
    memoList.innerHTML = "";
    memoEmpty.style.display = memos.length ? "none" : "block";
    memos.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      memoList.appendChild(li);
    });
  }

  function addMemo() {
    const text = memoInput.value.trim();
    if (!text) {
      alert(currentLang === "ko" ? "메모를 입력해 주세요!" : "请输入留言内容！");
      return;
    }
    const memos = loadMemos();
    memos.push(text);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
    memoInput.value = "";
    renderMemos();
  }

  memoAdd.addEventListener("click", addMemo);
  memoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addMemo();
  });

  renderMemos();
});
