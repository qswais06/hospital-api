import express from "express";
import db from "./db.js";
import patientsRouter from "./routes/patients.js";
import { Pool } from "pg";
import cors from "cors";


const app = express();
const PORT = 5001;
app.use(cors());
app.use(express.json());

app.use("/api/patients", patientsRouter);

app.get("/", async (req, res) => {

    try{
        const result = await db.query("SELECT * from patients")
        res.json(result.rows);
    }catch(err){
        res.status(500).json({message :"no clue what happened"});
    }
 
});

try {
  await db.query("SELECT 1");
  console.log("Connected to PostgreSQL");
} catch (err) {
  console.log("Database connection failed:", err.message);
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});