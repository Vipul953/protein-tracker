const express = require('express')
const app = express()

app.use(express.json())

let meals = [];
let nextId = 1;

app.get("/", (req, res) => {
  res.json({ message: "Protein Tracker API" });
});



// log a meal
app.post("/meals", (req, res) => {
  const { name, protein_grams } = req.body;

  if (!name || name.trim() === ''){
    return res.status(400).json({error: 'Name is required'})
  }

  if (protein_grams === undefined || protein_grams < 0){
    return res.status(400).json({error: 'Protein grams must be a positive number'})
  }

  const meal = {
    id: nextId++,
    name,
    protein_grams,
    timestamp: new Date(),
  };

  meals.push(meal);
  res.status(201).json(meal);
});

app.get('/meals', (req, res) => {
    res.json({
        total: meals.length,
        meals: meals
    })
})

// today's total protein
app.get('/meals/today', (req, res) => {
  const today = new Date()
  today.setHours(0,0,0,0)

  const todaysMeals = meals.filter(meal => {
    const mealDate = new Date(meal.timestamp)
    mealDate.setHours(0,0,0,0)
    return mealDate.getTime() === today.getTime()
  }).map((meal, index) => ({
    ...meal,
    meal_number: index + 1
  }))

  const totalProtein = todaysMeals.reduce((sum, meal) => sum + meal.protein_grams, 0)

  res.json({
    date: today.toISOString().split('T')[0],
    meal_count: todaysMeals.length,
    total_protein: totalProtein,
    meals: todaysMeals
  })
})

// total protein 
app.get('/meals/stats/total', (req, res) => {
    const total = meals.reduce((sum, meal) => sum + meal.protein_grams, 0)

    res.json({
        total_protein: total,
        meal_count: meals.length 
    })
})

// Access meal with ID 
app.get('/meals/:id', (req,res) => {
    const meal = meals.find(m => m.id === parseInt(req.params.id))

    if(!meal) {
        return res.status(404).json({error: 'meal not found'})
    }

    res.json(meal)
})

// Delete a meal 
app.delete('/meals/:id', (req, res) => {
    const index = meals.findIndex(m => m.id === parseInt(req.params.id))

    if(index === -1){
        res.status(404).json({error: 'meal not found'})
    }

    meals.splice(index, 1)
    res.status(204).send()
})

// update a meal 
app.put('/meals/:id', (req, res) => {
    const meal = meals.find(m => m.id === parseInt(req.params.id))

    if (!meal){
        res.json({error: 'meal not found'})
    }

    const {name, protein_grams} = req.body

    if(name) meal.name = name 
    if(protein_grams) meal.protein_grams = protein_grams

    res.json(meal)
})








const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});