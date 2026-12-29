const chapters = [
  { number: "02", title: "HTML 與 CSS 初體驗", text: "文字、圖片與版面美化", category: "html" },
  { number: "03", title: "CSS 與 JavaScript 入門", text: "樣式切換與圖片互動", category: "js" },
  { number: "06", title: "CSS 版面編排", text: "區塊、間距與版面設計", category: "css" },
  { number: "09", title: "多層級選單", text: "主選單與子選單導覽", category: "css" },
  { number: "11", title: "表單與多媒體", text: "表格、清單、影片與聲音", category: "html" },
  { number: "14", title: "陣列與函式", text: "資料處理與事件觸發", category: "js" },
  { number: "15", title: "文件物件模型", text: "querySelector 與 classList", category: "js" },
  { number: "16", title: "常用 JavaScript 功能", text: "延遲、計時與內容更新", category: "js" }
];

const grid = document.querySelector("#chapterGrid");
chapters.forEach((item) => {
  const card = document.createElement("article");
  card.className = "chapter-card";
  card.dataset.category = item.category;
  card.innerHTML = `
    <span class="tag">${item.category.toUpperCase()}</span>
    <h3>${item.number}. ${item.title}</h3>
    <p>${item.text}</p>
  `;
  grid.appendChild(card);
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".chapter-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
menuToggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelector(".dropdown button").addEventListener("click", () => {
  document.querySelector(".dropdown").classList.toggle("open");
});

const images = [
  { name: "作品一／幾何藍調", className: "art-one" },
  { name: "作品二／綠色構築", className: "art-two" },
  { name: "作品三／橙光結構", className: "art-three" }
];
let currentImage = 0;
const demoArt = document.querySelector("#demoArt");
const caption = document.querySelector("#imageCaption");

function showNextImage() {
  let next;
  do {
    next = Math.floor(Math.random() * images.length);
  } while (images.length > 1 && next === currentImage);
  currentImage = next;
  demoArt.className = `art ${images[next].className}`;
  demoArt.setAttribute("aria-label", images[next].name);
  caption.textContent = images[next].name;
}

document.querySelector("#changeImage").addEventListener("click", showNextImage);
demoArt.addEventListener("click", () => {
  const figure = document.querySelector("#imageDemo");
  if (!figure.classList.contains("fullscreen")) showNextImage();
});
document.querySelector("#imageDemo").addEventListener("dblclick", () => {
  document.querySelector("#imageDemo").classList.toggle("fullscreen");
});
