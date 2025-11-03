const express = require('express')
const router = express.Router()

const {
    getAllTodaysMeals,
    getTodaysSummary,
    addMeal,
    deleteMeal,
    updateMeal
} = require('../controllers/mealController')

// define routes 
router.get('/today', getAllTodaysMeals)
router.get('/today/summary', getTodaysSummary)
router.post('/', addMeal)
router.delete("/:id", deleteMeal)
router.patch('/:id', updateMeal)


module.exports = router;