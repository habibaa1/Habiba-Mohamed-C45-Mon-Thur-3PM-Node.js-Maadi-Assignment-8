import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.post("/collection/authors", async (req, res) => {
    const author = await mongoose.connection
    .collection("authors")
    .insertOne(req.body);

    res.json(author);
});

export default router;
