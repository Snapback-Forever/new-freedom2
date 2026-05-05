import express from "express"
import cors from "cors"
import config from "./config.js"
import db from "./db/index.js"
import routes from "./routes/index.js"
import cookieParser from "cookie-parser"
import { app } from "./socket/index.js"
// const app = express()

const PORT = config.PORT || 8080

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
  : [
      "http://localhost:5173",
      "http://localhost:4173",
      "https://newFreedomaz.com"
    ]
    
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser tools with no origin (like curl/Postman)
      if (!origin) return callback(null, true)
      if (allowedOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error(`Not allowed by CORS: ${origin}`))
    },
    credentials: true
  })
)

app.get("/", (req, res)=> {
  res.json({ message: `Server is running at ${PORT}`})
})

app.use(express.json())
app.use(cookieParser())
app.use(routes)
db.connect(app)

export default app