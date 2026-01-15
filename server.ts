import express from "express"
import cors from "cors"
import morgan from "morgan"

const app = express()
const PORT = process.env.PORT || 3000

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
)

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"))
}

app.get("/", (req, res) => {
  res.send("Hello, World!")
})

app.get("/message", (req, res) => {
  res.json({ message: "This is a message from the server." })
})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})