require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const recipesRouter = require('./routes/recipes_router')

const app = express()
const PORT = process.env.PORT || 8001

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err))

app.use('/recipe', recipesRouter)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
