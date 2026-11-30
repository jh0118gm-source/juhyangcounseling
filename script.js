
/****************************************************
 * 마음틔움 홈페이지 기능
 * 1. 모바일 메뉴
 * 2. 상담여정 게시글
 * 3. 이야기 게시판 및 필터
 * 4. 글 읽기 모달
 * 5. 문의 이메일 보내기
 * 6. 관리자 화면 미리보기
 ****************************************************/

/*
  [중요]
  아래 이메일 주소를 실제 문의를 받을 이메일로 변경하세요.

  현재 문의 폼은 이메일 프로그램을 여는 방식입니다.
  서버에 문의가 저장되는 기능은 아직 연결되어 있지 않습니다.
*/

const CONTACT_EMAIL = "jh0118gm@naver.com";

/****************************************************
 * 게시글 데이터
 ****************************************************/

const journeyArticles = [
  {
    id: "journey-1",
    title: "상담이라는 길을 걷기로 했다",
    category: "상담여정",
    icon: "🌱",
    date: "상담여정 기록",
    summary:
      "사람을 이해하려는 마음을 지켜가며 상담교사가 되기 위한 여정을 시작합니다.",
    content: `
누군가의 마음을 이해한다는 것은 생각보다 쉽지 않은 일이다. 겉으로 드러나는 말과 행동만으로 그 사람을 온전히 이해할 수 없고, 때로는 자신조차 설명하기 어려운 마음을 가지고 살아가기도 한다.

상담을 공부하면서 가장 많이 생각하게 된 것은 사람을 바라보는 시선이었다. 누군가의 행동을 문제라고 판단하기 전에, 그 행동이 어떤 마음에서 시작되었는지 궁금해하는 것. 그리고 그 마음을 충분히 들여다볼 수 있도록 기다려주는 것.

앞으로 상담교사가 되기까지 많은 것을 배우고 경험하게 될 것이다. 때로는 자신이 부족하다고 느끼고, 어떤 말을 건네야 할지 고민하는 순간도 있을 것이다. 그럼에도 사람을 이해하려는 마음만큼은 꾸준히 지켜가고 싶다.

이 공간은 그 마음을 잊지 않기 위한 기록의 시작이다.
`
  },

  {
    id: "journey-2",
    title: "좋은 상담자가 되기 위해 필요한 것은 무엇일까?",
    category: "상담여정",
    icon: "🤍",
    date: "상담여정 기록",
    summary:
      "상담 이론과 기법을 넘어, 한 사람의 이야기를 어떤 태도로 듣고 있는지 돌아봅니다.",
    content: `
상담을 공부할수록 좋은 상담자가 되는 데 정답이 하나만 있는 것은 아니라는 생각이 든다. 상담 이론을 이해하고 다양한 기법을 배우는 것도 중요하지만, 그보다 먼저 한 사람의 이야기를 어떤 태도로 듣고 있는지를 돌아보게 된다.

내가 생각하는 좋은 상담자는 자신의 기준으로 상대를 쉽게 판단하지 않는 사람이다. 상대가 나와 다른 생각을 가지고 있더라도 그 생각이 형성된 이유를 궁금해하고, 당장 변화시키려 하기보다 스스로 자신의 마음을 이해할 수 있도록 함께하는 사람.

물론 공감만으로 모든 문제가 해결되는 것은 아니다. 때로는 현실적인 도움과 구체적인 방향을 제시해야 하고, 적절한 경계와 책임도 필요하다. 그래서 따뜻함과 전문성을 함께 갖춘 상담자가 되고 싶다.

아직 배워가는 과정이지만, 내가 어떤 상담자가 되고 싶은지 계속 질문하며 그 답을 조금씩 찾아가고 있다.
`
  },

  {
    id: "journey-3",
    title: "아이의 행동 뒤에 있는 마음을 바라보기",
    category: "상담여정",
    icon: "🌿",
    date: "상담여정 기록",
    summary:
      "아이의 행동을 지도하는 것과 아이의 마음을 이해하는 일은 함께 이루어져야 한다고 생각합니다.",
    content: `
아이들과 함께하는 시간을 통해 행동만으로 아이를 이해해서는 안 된다는 것을 배워가고 있다. 어떤 아이는 자신의 마음을 말로 표현하는 대신 짜증을 내거나, 장난을 치거나, 조용히 자리를 피하기도 한다.

처음에는 그 행동을 어떻게 지도해야 할지 고민하지만, 시간이 지나면서 그 행동 뒤에 어떤 마음이 있을지 생각하게 된다. 관심이 필요했을 수도 있고, 자신의 감정을 표현하는 방법을 몰랐을 수도 있고, 누군가에게 이해받고 싶은 마음이 있었을지도 모른다.

아이의 행동을 무조건 허용하는 것이 이해는 아니다. 필요한 규칙과 경계를 알려주면서도 아이의 마음을 함께 살펴볼 수 있어야 한다고 생각한다.

아이를 바꾸려고 하기 전에 아이를 이해하려는 시선. 앞으로 내가 상담교사로 살아가면서 잊지 않고 싶은 태도이다.
`
  }
];


/****************************************************
 * 세상과 나누는 이야기
 ****************************************************/

const storyArticles = [
  {
    id: "story-1",
    title: "아이는 문제가 없다. 다만, 이해받지 못한 마음이 있을 뿐이다.",
    category: "아이",
    icon: "🌱",
    date: "마음에 관한 이야기",
    summary:
      "아이의 행동을 고치기 전에, 그 행동이 어떤 마음에서 시작되었는지 생각해 봅니다.",
    content: `
우리는 아이의 행동을 마주하면 먼저 그 행동을 바로잡으려고 한다. 수업 시간에 집중하지 못하거나, 친구와 다투거나, 갑자기 화를 내는 모습을 보면 왜 그런 행동을 했는지 묻기보다 어떻게 하면 행동을 바꿀 수 있을지 고민하게 된다.

물론 아이에게 규칙을 알려주고 책임 있는 행동을 가르치는 일은 중요하다. 하지만 행동만 바라보면 그 행동이 나타나게 된 마음을 놓칠 수 있다.

어떤 아이는 자신의 감정을 표현하는 방법을 배우는 중일 수 있다. 속상한 마음을 말로 설명하지 못해 화를 내기도 하고, 불안한 마음을 감추기 위해 괜찮은 척하기도 한다. 누군가 자신을 알아봐 주기를 바라는 마음이 장난이나 관심을 끄는 행동으로 나타날 수도 있다.

그래서 아이의 행동을 마주할 때 한 번쯤 질문해 보고 싶다.

'이 아이는 지금 어떤 마음일까?'

아이의 행동을 이해한다는 것은 모든 행동을 허용한다는 의미가 아니다. 필요한 규칙과 경계를 알려주되, 아이를 문제라고 부르지 않는 것. 행동을 지도하면서도 아이의 마음을 함께 살펴보는 것.

아이에게 필요한 것은 자신의 행동을 돌아볼 기회와, 그 과정에서 자신을 이해하려고 노력하는 어른일지도 모른다.
`
  },

  {
    id: "story-2",
    title: "공감은 해결책을 주는 것보다 먼저 시작된다",
    category: "공감",
    icon: "🤍",
    date: "마음에 관한 이야기",
    summary:
      "누군가의 고민을 들었을 때 해결책을 서두르기보다 먼저 마음을 듣는 일이 중요합니다.",
    content: `
누군가 고민을 이야기하면 우리는 자연스럽게 해결책을 생각하게 된다. 어떻게 하면 나아질 수 있을지, 무엇을 해야 할지, 어떤 방법이 도움이 될지 고민하고 조언을 건넨다.

하지만 고민을 이야기하는 사람이 항상 해결책을 원하는 것은 아닐 수 있다. 때로는 자신의 이야기를 충분히 들어주기를 바라고, 그때 느꼈던 감정을 이해받고 싶어 한다.

'그럴 수 있겠다.'
'그때 많이 속상했겠구나.'
'네가 그렇게 느낀 이유가 궁금해.'

이러한 말들은 문제를 해결해 주지는 않지만, 자신의 마음을 안전하게 표현할 수 있는 공간을 만들어 줄 수 있다.

공감은 상대방의 모든 생각에 동의하는 것이 아니다. 상대가 어떤 경험을 했고, 그 경험 속에서 어떤 마음을 느꼈는지 이해하려고 노력하는 것이다.

상대의 이야기를 들으며 해결책을 서두르지 않는 것. 충분히 듣고 난 뒤 함께 방법을 찾아가는 것. 어쩌면 그것이 상담의 시작일 수 있다.
`
  },

  {
    id: "story-3",
    title: "아이를 이해하기 위해서는 부모의 마음도 함께 살펴야 한다",
    category: "관계",
    icon: "🌳",
    date: "마음에 관한 이야기",
    summary:
      "아이의 성장과 변화는 아이 혼자만의 일이 아니라 관계 속에서 함께 이루어집니다.",
    content: `
아이를 이해하기 위해서는 아이가 살아가는 환경과 관계도 함께 살펴볼 필요가 있다. 특히 부모와 아이의 관계는 아이가 자신의 감정을 표현하고 세상을 이해하는 데 많은 영향을 준다.

부모 역시 처음부터 모든 것을 알고 있는 완벽한 어른은 아니다. 부모도 자신의 경험과 감정, 삶의 어려움 속에서 아이를 키우고 있다. 때로는 자신이 자라면서 경험했던 방식대로 아이를 대하기도 하고, 지친 마음 때문에 아이의 행동을 여유 있게 바라보기 어려울 수도 있다.

그래서 부모의 행동을 비판하거나 책임을 묻는 것만으로는 충분하지 않다고 생각한다. 부모가 자신의 마음을 돌아보고 아이를 조금 더 이해할 수 있도록 돕는 과정도 필요하다.

아이에게 이해와 지지가 필요하듯 부모에게도 이해와 지지가 필요할 수 있다. 아이와 부모를 서로 떨어진 대상으로 바라보기보다, 함께 살아가고 성장하는 관계로 바라보고 싶다.

아이를 돕는 일은 아이만을 바라보는 데서 끝나지 않는다. 아이가 살아가는 관계와 환경을 함께 이해하는 것, 그것도 상담에서 중요하게 생각해야 할 부분이다.
`
  },

  {
    id: "story-4",
    title: "괜찮다는 말 뒤에 숨겨진 마음",
    category: "공감",
    icon: "☁️",
    date: "마음에 관한 이야기",
    summary:
      "괜찮다는 말이 언제나 괜찮다는 의미는 아닐 수 있습니다.",
    content: `
누군가에게 무슨 일이 있냐고 물었을 때 돌아오는 대답은 생각보다 간단하다.

'괜찮아.'

하지만 그 말이 정말 괜찮다는 의미인지, 더 이야기하고 싶지 않다는 의미인지, 혹은 자신의 마음을 어떻게 설명해야 할지 모르겠다는 의미인지는 알기 어렵다.

우리는 때때로 다른 사람에게 걱정을 끼치고 싶지 않아서 괜찮다고 말한다. 자신의 감정을 드러내는 것이 익숙하지 않아서, 혹은 그 감정을 말로 표현하는 것이 어려워서 그렇게 대답하기도 한다.

괜찮다는 말에 무조건 더 묻는 것이 좋은 것은 아닐 수 있다. 하지만 그 말 뒤에 다른 마음이 있을 가능성을 기억하고, 언제든 이야기할 수 있다는 마음을 전해주는 것은 의미가 있을 것이다.

'지금 이야기하지 않아도 괜찮아. 혹시 나중에 이야기하고 싶으면 들어줄게.'

마음을 표현할 수 있는 시간과 공간을 기다려주는 것. 때로는 그것만으로도 충분한 시작이 될 수 있다.
`
  },

  {
    id: "story-5",
    title: "아이에게 필요한 것은 완벽한 어른일까?",
    category: "아이",
    icon: "🌼",
    date: "마음에 관한 이야기",
    summary:
      "완벽한 어른보다 자신의 실수를 인정하고 다시 관계를 이어가는 어른에 대해 생각합니다.",
    content: `
아이들을 만나다 보면 늘 좋은 모습만 보여주고 싶다는 생각이 들 때가 있다. 아이에게 친절하고, 이해심 있고, 언제나 적절한 말을 건네는 어른이 되고 싶다.

하지만 실제로 아이들과 함께하는 시간에는 예상하지 못한 상황이 생기고, 때로는 나 역시 지치거나 판단이 앞설 때가 있다.

그럴 때 좋은 어른이란 한 번도 실수하지 않는 사람이 아니라, 자신의 실수를 돌아보고 아이에게 필요한 방식으로 관계를 회복하려고 노력하는 사람일 수 있다는 생각이 든다.

잘못된 행동을 했을 때 인정하고 사과하는 것, 아이의 이야기를 다시 듣는 것, 다음에는 어떻게 할 수 있을지 함께 생각하는 것.

아이에게 완벽한 어른을 보여주는 것보다, 부족함을 인정하고 성장하는 모습을 보여주는 것도 중요한 배움이 될 수 있다.

나 역시 아이들과 함께 성장하는 어른이 되고 싶다.
`
  },

  {
    id: "story-6",
    title: "기다려주는 것도 상담의 한 과정이다",
    category: "관계",
    icon: "🍃",
    date: "마음에 관한 이야기",
    summary:
      "변화를 재촉하지 않고 각자의 속도를 존중하는 기다림의 의미를 생각합니다.",
    content: `
누군가의 변화를 돕고 싶을 때 우리는 그 사람이 조금 더 빨리 나아지기를 바라곤 한다. 고민이 줄어들기를, 마음이 편안해지기를, 새로운 행동을 시작하기를 기대한다.

하지만 사람마다 자신의 마음을 이해하고 변화를 받아들이는 속도는 다르다. 어떤 사람은 자신의 감정을 바로 이야기할 수 있지만, 어떤 사람은 오랜 시간이 필요할 수도 있다.

기다림은 아무것도 하지 않는 것과 다르다. 상대가 준비될 때까지 관심을 유지하고, 필요할 때 도움을 건넬 수 있도록 곁에 있는 것이다.

상담에서도 모든 순간에 질문을 하거나 방향을 제시해야 하는 것은 아닐 수 있다. 때로는 침묵 속에서 자신의 마음을 정리할 시간을 주는 것이 필요하다.

변화를 재촉하기보다 그 사람의 속도를 존중하는 것. 기다림 역시 사람을 이해하는 하나의 태도라고 생각한다.
`
  }
];


/****************************************************
 * 마음틔움 홈페이지 기능
 *
 * 중요:
 * 기존 파일 맨 위의 CONTACT_EMAIL,
 * journeyArticles 배열, storyArticles 배열은 그대로 유지하세요.
 * 아래 코드는 그 데이터 바로 아래부터 파일 끝까지 교체하세요.
 ****************************************************/


/****************************************************
 * DOM 요소
 ****************************************************/

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const journeyPosts = document.getElementById("journeyPosts");
const storyPosts = document.getElementById("storyPosts");
const storyFilters = document.getElementById("storyFilters");
const storySearch = document.getElementById("storySearch");
const storyMore = document.getElementById("storyMore");
const storyEmpty = document.getElementById("storyEmpty");
const contactForm = document.getElementById("contactForm");

let currentStoryFilter = "all";
let currentSearchTerm = "";
let showAllStories = false;

const INITIAL_STORY_COUNT = 3;


/****************************************************
 * 모바일 메뉴
 ****************************************************/

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/****************************************************
 * 게시글 카드 생성
 ****************************************************/

function createPostCard(article, index) {
  const card = document.createElement("article");
  card.className = "post-card";

  const coverClass = `cover-${(index % 6) + 1}`;

  const cover = document.createElement("div");
  cover.className = `post-cover ${coverClass}`;
  cover.textContent = article.icon || "🌱";

  const content = document.createElement("div");
  content.className = "post-content";

  const category = document.createElement("span");
  category.className = "post-category";
  category.textContent = article.category;

  const title = document.createElement("h3");
  title.textContent = article.title;

  const summary = document.createElement("p");
  summary.textContent = article.summary;

  const readButton = document.createElement("button");
  readButton.className = "post-read";
  readButton.type = "button";
  readButton.textContent = "글 읽어보기 →";

  const date = document.createElement("span");
  date.className = "post-date";
  date.textContent = article.date || "";

  content.append(category, title, summary, readButton, date);
  card.append(cover, content);

  readButton.addEventListener("click", () => {
    openArticle(article);
  });

  card.addEventListener("click", event => {
    if (event.target.closest(".post-read")) return;
    openArticle(article);
  });

  card.style.cursor = "pointer";

  return card;
}


/****************************************************
 * 상담여정 게시글 표시
 ****************************************************/

function renderJourneyPosts() {
  if (!journeyPosts) return;

  journeyPosts.innerHTML = "";

  journeyArticles.forEach((article, index) => {
    journeyPosts.appendChild(createPostCard(article, index));
  });
}


/****************************************************
 * 마음 이야기 필터링 및 검색
 ****************************************************/

function getFilteredStories() {
  return storyArticles.filter(article => {
    const matchesCategory =
      currentStoryFilter === "all" ||
      article.category === currentStoryFilter;

    const searchText = [
      article.title,
      article.summary,
      article.content,
      article.category
    ].join(" ").toLowerCase();

    const matchesSearch =
      !currentSearchTerm ||
      searchText.includes(currentSearchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });
}


/****************************************************
 * 마음 이야기 게시글 표시
 ****************************************************/

function renderStoryPosts() {
  if (!storyPosts) return;

  const filtered = getFilteredStories();

  storyPosts.innerHTML = "";

  const visibleArticles = showAllStories
    ? filtered
    : filtered.slice(0, INITIAL_STORY_COUNT);

  visibleArticles.forEach((article, index) => {
    storyPosts.appendChild(createPostCard(article, index));
  });

  // 검색 결과가 없을 때
  if (storyEmpty) {
    storyEmpty.hidden = filtered.length !== 0;
  }

  // 더보기 버튼 표시 여부
  if (storyMore) {
    const hasMore = filtered.length > INITIAL_STORY_COUNT;

    storyMore.hidden = !hasMore;

    if (showAllStories && hasMore) {
      storyMore.innerHTML = '접기 <span>−</span>';
    } else {
      storyMore.innerHTML = '더보기 <span>＋</span>';
    }
  }
}


/****************************************************
 * 카테고리 필터
 ****************************************************/

if (storyFilters) {
  storyFilters.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      storyFilters.querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

      button.classList.add("active");

      currentStoryFilter = button.dataset.filter;
      showAllStories = false;

      renderStoryPosts();
    });
  });
}


/****************************************************
 * 검색 기능
 ****************************************************/

if (storySearch) {
  storySearch.addEventListener("input", () => {
    currentSearchTerm = storySearch.value.trim();
    showAllStories = false;

    renderStoryPosts();
  });
}


/****************************************************
 * 더보기 / 접기
 ****************************************************/

if (storyMore) {
  storyMore.addEventListener("click", () => {
    showAllStories = !showAllStories;
    renderStoryPosts();

    if (showAllStories) {
      storyMore.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });
}


/****************************************************
 * 글 읽기 모달
 ****************************************************/

function openArticle(article) {
  const oldModal = document.querySelector(".article-modal");

  if (oldModal) {
    oldModal.remove();
  }

  const modal = document.createElement("div");
  modal.className = "article-modal";

  const modalContent = document.createElement("div");
  modalContent.className = "article-modal-content";

  const closeButton = document.createElement("button");
  closeButton.className = "article-modal-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "닫기");
  closeButton.textContent = "×";

  const category = document.createElement("p");
  category.className = "post-category";
  category.textContent = article.category;

  const title = document.createElement("h2");
  title.textContent = article.title;

  const date = document.createElement("p");
  date.className = "post-date";
  date.textContent = article.date || "";

  const body = document.createElement("div");
  body.className = "article-modal-body";
  body.textContent = article.content.trim();

  modalContent.append(closeButton, category, title, date, body);
  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  document.body.style.overflow = "hidden";

  function closeModal() {
    modal.remove();
    document.body.style.overflow = "";
    document.removeEventListener("keydown", escHandler);
  }

  function escHandler(event) {
    if (event.key === "Escape") {
      closeModal();
    }
  }

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", escHandler);
}


/****************************************************
 * 문의 폼
 ****************************************************/

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const type = document.getElementById("contactType").value;
    const message = document.getElementById("contactMessage").value.trim();
    const privacyAgree = document.getElementById("privacyAgree").checked;

    if (!name || !email || !type || !message) {
      alert("모든 항목을 작성해 주세요.");
      return;
    }

    if (!privacyAgree) {
      alert("개인정보 처리 동의가 필요합니다.");
      return;
    }

    if (
      CONTACT_EMAIL === "여기에이메일주소입력@example.com" ||
      CONTACT_EMAIL.includes("여기에")
    ) {
      alert("script.js의 CONTACT_EMAIL에 실제 이메일 주소를 입력해 주세요.");
      return;
    }

    const subject = `[마음틔움 문의] ${type}`;

    const body = `
문의 유형: ${type}

이름: ${name}
답변받을 이메일: ${email}

문의 내용:
${message}
`;

    const mailtoLink =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    alert(
      "작성한 문의를 이메일로 전달하기 위해 이메일 프로그램을 열겠습니다. 이메일 프로그램에서 보내기를 완료해 주세요."
    );

    window.location.href = mailtoLink;
  });
}


/****************************************************
 * 관리자 화면 미리보기
 ****************************************************/

function renderAdminPreview() {
  const total = document.getElementById("adminTotal");
  const waiting = document.getElementById("adminWaiting");
  const answered = document.getElementById("adminAnswered");
  const list = document.getElementById("adminInquiryList");

  if (!total || !waiting || !answered || !list) return;

  total.textContent = "0";
  waiting.textContent = "0";
  answered.textContent = "0";

  list.innerHTML = `
    <div class="admin-empty">
      <p>현재 실제 문의 데이터가 연결되어 있지 않습니다.</p>
      <p>문의 관리 기능은 서버 연결 후 사용할 수 있습니다.</p>
    </div>
  `;
}


/****************************************************
 * 현재 연도
 ****************************************************/

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/****************************************************
 * 초기 실행
 ****************************************************/

renderJourneyPosts();
renderStoryPosts();
renderAdminPreview();
