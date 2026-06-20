// =======================
// عرض تفاصيل الوصفة (Modal)
// =======================
function showRecipeDetails(button) {
    const card = button.closest(".recipe-card");

    const title = card.dataset.title;
    const time = card.dataset.time;
    const difficulty = card.dataset.difficulty;
    const image = card.dataset.image;

    const ingredients = JSON.parse(card.dataset.ingredients || "[]");
    const steps = JSON.parse(card.dataset.steps || "[]");

    // تعبئة البيانات
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalTime").textContent = "⏱ " + time;
    document.getElementById("modalDifficulty").textContent = "🔥 " + difficulty;
    document.getElementById("modalImage").src = image;
    document.getElementById("modalImage").alt = title;

    // المكونات
    const ingredientsList = document.getElementById("modalIngredients");
    ingredientsList.innerHTML = "";

    ingredients.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      ingredientsList.appendChild(li);
    });

    // الخطوات
    const stepsList = document.getElementById("modalSteps");
    stepsList.innerHTML = "";

    steps.forEach(step => {
      const li = document.createElement("li");
      li.textContent = step;
      stepsList.appendChild(li);
    });

    // إظهار المودال
    document.getElementById("recipeModal").style.display = "flex";
    document.body.style.overflow = "hidden";
}


// =======================
// إغلاق المودال
// =======================
function closeModal() {
    document.getElementById("recipeModal").style.display = "none";
    document.body.style.overflow = "auto";
}


// إغلاق عند الضغط خارج المحتوى
window.addEventListener("click", function (event) {
    const modal = document.getElementById("recipeModal");
    if (event.target === modal) {
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    }
});


// =======================
// البحث في الوصفات
// =======================
function searchRecipes() {
    const input = document.getElementById("searchInput").value.toLowerCase().trim();
    const cards = document.querySelectorAll(".recipe-card");

    cards.forEach(card => {
      const title = (card.dataset.title || "").toLowerCase();
      const country = (card.dataset.country || "").toLowerCase();
      const category = (card.dataset.category || "").toLowerCase();

      const match =
        title.includes(input) ||
        country.includes(input) ||
        category.includes(input);

      card.style.display = match ? "block" : "none";
    });
}


// =======================
// البحث بالزر Enter
// =======================
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          searchRecipes();
        }
      });
    }
});


// =======================
// إغلاق المودال بزر Escape
// =======================
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
    }
});