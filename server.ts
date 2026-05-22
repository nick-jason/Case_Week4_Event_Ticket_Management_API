import express from 'express'
import dotenv from 'dotenv'
import routes from "./src/index.ts"
import logger from './middleware/logger.ts';

const PORT = process.env.PORT || 8000;
dotenv.config()
const app = express()

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/", (_req, res) => {
    res.json({message: "Event & Ticket Management API"})
})

app.use(logger);

app.use("/api", routes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})