let meals = [];
let nextId = 1;

// get todays meal
const getTodaysMeals = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return meals.filter((meal) => {
    const mealDate = new Date(meal.timestamp);
    mealDate.setHours(0, 0, 0, 0);
    return mealDate.getTime() === today.getTime();
  });
};

// Controllers 1: getAllTodayMeals
const getAllTodaysMeals = (req, res) => {
  const todayMeals = getTodaysMeals();
  res.json({ meals: todayMeals });
};

// Controller 2: getTodaysSummary
const getTodaysSummary = (req, res) => {
  const todayMeals = getTodaysMeals();

  const totalProtein = todayMeals.reduce(
    (sum, meal) => sum + meal.protein_grams,
    0
  );
  const proteinGoal = 150;

  res.json({
    meal_count: todayMeals.length,
    total_protein: totalProtein,
    protein_goal: proteinGoal,
    goal_met: totalProtein >= proteinGoal,
  });
};

//Controller 3: addMeal
const addMeal = (req, res) => {
  const { meal_name, protein_grams } = req.body; // FIXED: Changed 'name' to 'meal_name'

  if (!meal_name || meal_name === "") {
    return res.status(400).json({ error: "Assign name to your meal" });
  }

  if (!protein_grams || protein_grams <= 0) {
    return res.status(400).json({ error: "Protein must be a positive number" });
  }

  const newMeal = {
    id: nextId++,
    meal_name: meal_name, // FIXED: Changed 'name' to 'meal_name'
    protein_grams: protein_grams,
    timestamp: new Date(),
  };

  meals.push(newMeal);
  res.status(201).json({ meal: newMeal });
};

// Controller 4: Delete Meal
const deleteMeal = (req, res) => {
  const { id } = req.params;
  const mealIndex = meals.findIndex((m) => m.id === parseInt(id));

  if (mealIndex === -1) {
    return res.status(404).json({ error: "Meal not found" });
  }

  meals.splice(mealIndex, 1);
  res.json({ message: "Meal deleted Successfully" });
};

//Controller 5: Update Meal
const updateMeal = (req, res) => {
  const { id } = req.params;
  const { meal_name, protein_grams } = req.body; // FIXED: Changed 'name' to 'meal_name'

  //validate protein value
  if (!protein_grams || protein_grams <= 0) {
    return res.status(400).json({
      error: "Protein must be a positive number",
    });
  }

  const mealIndex = meals.findIndex((m) => m.id === parseInt(id));

  // Check if meal exists
  if (mealIndex === -1) {
    return res.status(404).json({
      error: "Meal not found",
    });
  }

  meals[mealIndex].meal_name = meal_name; // FIXED: Changed 'name' to 'meal_name'
  meals[mealIndex].protein_grams = protein_grams;

  res.json({
    message: "Meal updated successfully",
    meal: meals[mealIndex],
  });
};

module.exports = {
  getAllTodaysMeals,
  getTodaysSummary,
  addMeal,
  deleteMeal,
  updateMeal,
};
