import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: String,
    year: mongoose.Schema.Types.Mixed,
    genres: [String]
});

export const Book = mongoose.model("Book", bookSchema);