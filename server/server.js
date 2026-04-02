const express = require("express")
const cors = require("cors")
const axios = require("axios")

const app = express()

app.use(cors())

const API_KEY = "d1e568f0"

app.get("/movies/:name", async (req, res) => {

  try {

    const movieName = req.params.name

    const response = await axios.get(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}`
    )

    res.json(response.data)

  } catch (error) {

    console.log(error)
    res.send("Error fetching movies")

  }

})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})