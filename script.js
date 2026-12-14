
const prompts = [
  {
    id: 1,
    title: "Cinematic City",
    description: "ساخت ویدیوی سینمایی از یک شهر آینده‌نگر",
    category: "video",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700",
    prompt: "Create a cinematic futuristic city at night, neon lights, realistic atmosphere, smooth camera movement, ultra detailed, 4K."
  },
  {
    id: 2,
    title: "Dream Architecture",
    description: "ساخت تصویر معماری رویایی و مدرن",
    category: "image",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=700",
    prompt: "Create a surreal modern architectural masterpiece, soft cinematic lighting, minimal design, elegant geometry, ultra realistic."
  },
  {
    id: 3,
    title: "Fantasy World",
    description: "خلق یک دنیای فانتزی و جادویی",
    category: "creative",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=700",
    prompt: "Create a magical fantasy world with beautiful landscapes, mysterious atmosphere, cinematic composition and incredible detail."
  },
  {
    id: 4,
    title: "Luxury Product",
    description: "ساخت تبلیغات لوکس برای محصولات",
    category: "image",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    prompt: "Create a premium luxury product advertisement, studio lighting, elegant composition, detailed textures, commercial photography."
  },
  {
    id: 5,
    title: "Nature Film",
    description: "ساخت ویدیوی سینمایی از طبیعت",
    category: "video",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700",
    prompt: "Create a cinematic nature film, beautiful mountains, atmospheric clouds, golden sunlight, realistic camera movement."
  },
  {
    id: 6,
    title: "Abstract Art",
    description: "خلق آثار هنری انتزاعی",
    category: "creative",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=700",
    prompt: "Create an abstract digital artwork with beautiful shapes, vibrant gradients, artistic lighting and futuristic details."
  }
];

const grid = document.getElementById("promptGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");

const modal = document.getElementById("promptModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");
const copyButton = document.getElementById("copyButton");
const copyMessage = document.getElementById("copyMessage");

const languageButton = document.getElementById("languageButton");

let currentCategory = "all";
let currentLanguage = "fa";
let selectedPrompt = null;

const translations = {
  fa: {
    search: "دنبال چه پرامپتی هستی؟",
    count: "پرامپت",
    view: "مشاهده پرامپت",
    copy: "کپی پرامپت",
    copied: "پرامپت کپی شد ✓",
    failed: "کپی خودکار در دسترس نیست",
    empty: "پرامپتی پیدا نشد.",
    promptTitle: "متن پرامپت"
  },
  en: {
    search: "What prompt are you looking for?",
    count: "prompts",
    view: "View Prompt",
    copy: "Copy Prompt",
    copied: "Prompt copied ✓",
    failed: "Automatic copying unavailable",
    empty: "No prompts found.",
    promptTitle: "Prompt Text"
  }
};

function renderPrompts() {
  const search = searchInput.value.trim().toLowerCase();

  const filtered = prompts.filter(prompt => {
    const categoryMatch =
      currentCategory === "all" ||
      prompt.category === currentCategory;

    const searchMatch = [
      prompt.title,
      prompt.description,
      prompt.prompt,
      prompt.category
    ].some(value => value.toLowerCase().includes(search));

    return categoryMatch && searchMatch;
  });

  resultCount.textContent =
    `${filtered.length} ${translations[currentLanguage].count}`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-message">
        ${translations[currentLanguage].empty}
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(prompt => `
    <article class="prompt-card">
      <img
        class="prompt-image"
        src="${prompt.image}"
        alt="${prompt.title}"
        loading="lazy"
      >

      <div class="prompt-info">
        <h3>${prompt.title}</h3>
        <p>${prompt.description}</p>

        <span class="prompt-tag">
          ${prompt.category.toUpperCase()}
        </span>

        <button class="details-button" data-id="${prompt.id}">
          ${translations[currentLanguage].view}
        </button>
      </div>
    </article>
  `).join("");
}

function openPrompt(id) {
  selectedPrompt = prompts.find(
    prompt => prompt.id === Number(id)
  );

  if (!selectedPrompt) return;

  modalBody.innerHTML = `
    <h2>${selectedPrompt.title}</h2>
    <p>${selectedPrompt.description}</p>

    <h3 style="margin-top:20px">
      ${translations[currentLanguage].promptTitle}
    </h3>

    <div class="prompt-text"></div>
  `;

  modalBody.querySelector(".prompt-text").textContent =
    selectedPrompt.prompt;

  copyButton.textContent =
    translations[currentLanguage].copy;

  copyMessage.textContent = "";

  modal.classList.add("show");
}

grid.addEventListener("click", event => {
  const button = event.target.closest(".details-button");

  if (button) {
    openPrompt(button.dataset.id);
  }
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("show");
  }
});

copyButton.addEventListener("click", async () => {
  if (!selectedPrompt) return;

  try {
    await navigator.clipboard.writeText(
      selectedPrompt.prompt
    );

    copyMessage.textContent =
      translations[currentLanguage].copied;

  } catch (error) {
    copyMessage.textContent =
      translations[currentLanguage].failed;
  }
});

searchInput.addEventListener("input", renderPrompts);

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active")
      ?.classList.remove("active");

    button.classList.add("active");

    currentCategory = button.dataset.category;

    renderPrompts();
  });
});

function changeLanguage() {
  currentLanguage =
    currentLanguage === "fa" ? "en" : "fa";

  const site = document.getElementById("site");

  site.dir = currentLanguage === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-fa]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageButton.textContent =
    currentLanguage === "fa" ? "EN" : "FA";

  searchInput.placeholder =
    translations[currentLanguage].search;

  document.querySelectorAll(".category").forEach(button => {
    button.textContent = button.dataset[currentLanguage];
  });

  if (selectedPrompt && modal.classList.contains("show")) {
    openPrompt(selectedPrompt.id);
  }

  renderPrompts();
}

languageButton.addEventListener("click", changeLanguage);

renderPrompts();
