let meals = [];
let nextId = 1;
let editMealId = null;

const mealNameInput = document.getElementById("meal_name");
const proteinInput = document.getElementById("protein_grams");
const addMealBtn = document.getElementById("addMealBtn");

// Show all meals
function showAllMeals() {
  const mealsContainer = document.querySelector(".bottomTwo");
  mealsContainer.innerHTML = `<h2>Today's Meals</h2>`;

  meals.forEach(function (meal) {
    mealsContainer.innerHTML += `
      <div class="meal-item">
        <div class="meal-info">
          <div class="meal-name">${meal.name}</div>
          <div class="meal-protein">${meal.protein}g protein</div>
        </div>
        <button class="edit-btn" data-id="${meal.id}">Edit</button>
        <button class="delete-btn" onclick="deleteMeal(${meal.id})">Delete</button>
      </div>
    `;
  });

  // ✅ Attach click listener to all edit buttons
  const editButtons = document.querySelectorAll(".edit-btn");
  editButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mealId = parseInt(btn.getAttribute("data-id"));
      editMeal(mealId);
    });
  });
}

addMealBtn.addEventListener("click", function () {
  const mealName = mealNameInput.value.trim();
  const protein = parseInt(proteinInput.value);

  if (mealName === "") {
    alert("Please Enter meal name!");
    return;
  }

  if (isNaN(protein) || protein <= 0) {
    alert("Please enter valid Protein!");
    return;
  }

  // 🟢 If in "edit" mode, update the existing meal
  if (editMealId !== null) {
    const meal = meals.find((m) => m.id === editMealId);
    if (meal) {
      meal.name = mealName;
      meal.protein = protein;
    }

    // reset edit mode
    editMealId = null;
    addMealBtn.textContent = "Add Meal";
  }
  // 🟢 Else add new meal
  else {
    meals.push({
      id: nextId++,
      name: mealName,
      protein: protein,
    });
  }

  // update UI
  showAllMeals();
  updateStats();

  // reset inputs
  mealNameInput.value = "";
  proteinInput.value = "";
});

function editMeal(id) {
  editMealId = id;
  const meal = meals.find((m) => m.id === id);

  mealNameInput.value = meal.name;
  proteinInput.value = meal.protein;

  addMealBtn.textContent = "Update Meal";
}

function deleteMeal(id) {
  const index = meals.findIndex((meal) => meal.id === id);
  // console.log("meal index is:", index)

  meals.splice(index, 1);
  // console.log("Remaining meals:", meals)

  showAllMeals();
  updateStats();
}

function updateStats() {
  const mealCount = meals.length;
  // console.log("Total meal are: ", mealCount)

  totalProtein = 0;
  const proteinCount = meals.forEach(
    (meal) => (totalProtein += parseInt(meal.protein))
  );

  // console.log("Total protein is:", totalProtein)

  const percentage = (totalProtein / 110) * 100;
  // console.log("percentage is:", percentage)

  document.getElementById("mealCount").textContent = mealCount;
  document.getElementById("totalProtein").textContent = totalProtein + "g";
  document.getElementById("goalProgress").textContent =
    Math.round(percentage) + "%";
  document.getElementById("progressBar").value = percentage;
}
