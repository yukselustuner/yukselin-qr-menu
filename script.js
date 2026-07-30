const menuItems = [
  {name:"Ali Nazik Kebabı",category:"Kebaplar",desc:"Köz patlıcan, süzme yoğurt ve özel baharatlı kuzu eti.",price:"420 ₺",icon:"🍆",badge:"Şefin Önerisi"},
  {name:"Fıstıklı Kebap",category:"Kebaplar",desc:"Antep fıstığıyla harmanlanmış özel kıyma kebabı.",price:"460 ₺",icon:"🥩",badge:"Özel"},
  {name:"Patlıcan Kebabı",category:"Kebaplar",desc:"Közlenmiş patlıcan ve zırh kıymasıyla geleneksel lezzet.",price:"410 ₺",icon:"🍢"},
  {name:"Yuvalama",category:"Ana Yemekler",desc:"Minik köfteler, nohut ve yoğurtlu terbiyeyle.",price:"320 ₺",icon:"🥣",badge:"Yöresel"},
  {name:"İçli Köfte",category:"Ara Sıcaklar",desc:"İnce bulgur kabuğu, cevizli ve baharatlı iç harç.",price:"145 ₺",icon:"🧆"},
  {name:"Lahmacun",category:"Fırından",desc:"Taş fırında ince hamur, zırh kıyma ve taze yeşillik.",price:"130 ₺",icon:"🫓"},
  {name:"Gavurdağı Salatası",category:"Salatalar",desc:"Domates, ceviz, nar ekşisi ve sumak.",price:"175 ₺",icon:"🥗"},
  {name:"Katmer",category:"Tatlılar",desc:"Antep fıstığı, kaymak ve incecik hamur.",price:"220 ₺",icon:"🥮",badge:"Favori"},
  {name:"Fıstıklı Baklava",category:"Tatlılar",desc:"Günlük üretim, bol Antep fıstıklı.",price:"190 ₺",icon:"🍰"},
  {name:"Menengiç Kahvesi",category:"İçecekler",desc:"Geleneksel aromasıyla sıcak servis edilir.",price:"90 ₺",icon:"☕"},
  {name:"Ev Yapımı Ayran",category:"İçecekler",desc:"Yoğun kıvamlı, köpüklü ve ferahlatıcı.",price:"65 ₺",icon:"🥛"}
];

const grid = document.getElementById("menuGrid");
const categoriesEl = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
let activeCategory = "Tümü";

const categories = ["Tümü", ...new Set(menuItems.map(x => x.category))];

function renderCategories(){
  categoriesEl.innerHTML = categories.map(cat =>
    `<button class="category-btn ${cat===activeCategory?"active":""}" data-category="${cat}">${cat}</button>`
  ).join("");
}

function renderMenu(){
  const term = searchInput.value.trim().toLocaleLowerCase("tr");
  const filtered = menuItems.filter(item => {
    const categoryMatch = activeCategory === "Tümü" || item.category === activeCategory;
    const searchMatch = `${item.name} ${item.desc} ${item.category}`.toLocaleLowerCase("tr").includes(term);
    return categoryMatch && searchMatch;
  });

  resultCount.textContent = `${filtered.length} ürün`;
  grid.innerHTML = filtered.length ? filtered.map(item => `
    <article class="menu-card">
      <div class="food-icon">${item.icon}</div>
      <div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        ${item.badge ? `<span class="badge">${item.badge}</span>` : ""}
      </div>
      <div class="price">${item.price}</div>
    </article>
  `).join("") : `<div class="empty">Aradığınız ürünü bulamadık.</div>`;
}

categoriesEl.addEventListener("click", e => {
  const btn = e.target.closest("[data-category]");
  if(!btn) return;
  activeCategory = btn.dataset.category;
  renderCategories();
  renderMenu();
});

searchInput.addEventListener("input", renderMenu);

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("themeBtn").textContent =
    document.body.classList.contains("dark") ? "☀" : "☾";
});

renderCategories();
renderMenu();
