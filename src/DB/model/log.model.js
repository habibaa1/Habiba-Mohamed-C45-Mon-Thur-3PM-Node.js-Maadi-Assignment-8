import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
    message: String,
    createdAt: { type: Date, default: Date.now }
});

export const Log = mongoose.model("Log", logSchema);
