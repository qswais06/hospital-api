import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM patients ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const { patientName, age, department } = req.body;
    const result = await db.query(
      "INSERT INTO patients (patientname, age, department) VALUES ($1, $2, $3) RETURNING *",
      [patientName, Number(age), department]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", async(req,res)=>{
        const id = req.params.id;
        try{
            await db.query("DELETE FROM patients WHERE id = $1", [id]);
            res.json({message: "patient deleted"});
        }catch(err){
            res.status(500).json({message:"no clue why"});
        }

});

export default router;