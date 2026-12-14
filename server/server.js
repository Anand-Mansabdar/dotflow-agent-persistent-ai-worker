import express from 'express'
import cors from "cors"
import cookieParser from 'cookie-parser'
import { configDotenv } from 'dotenv'

const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}))

app.use(cookieParser())
app.use(express.json())


app.get("/", (req, res) => {
  return res.json({
    message: "Server is live"
  })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})