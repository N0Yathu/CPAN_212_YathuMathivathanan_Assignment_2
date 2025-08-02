const express = require('express')
const router = express.Router()
const Recipe = require('../models/recipe')

router.get('/', async (req, res) => {
  const recipes = await Recipe.find()
  res.json(recipes)
})

router.post('/', async (req, res) => {
  const recipe = new Recipe(req.body)
  await recipe.save()
  res.json(recipe)
})

router.get('/:id', async (req, res) => {
  const recipe = await Recipe.findById(req.params.id)
  res.json(recipe)
})

router.put('/:id', async (req, res) => {
  const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(recipe)
})

router.delete('/:id', async (req, res) => {
  await Recipe.findByIdAndDelete(req.params.id)
  res.json({ message: 'Deleted' })
})

module.exports = router
