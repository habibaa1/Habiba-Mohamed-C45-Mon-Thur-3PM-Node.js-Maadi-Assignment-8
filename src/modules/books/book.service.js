import { Book } from "../../DB/model/index.js";
import mongoose from "mongoose";

/* 1 */
export const createBooksCollection = () =>
    mongoose.connection.createCollection("books", {
    validator: {
        $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
            title: { bsonType: "string", minLength: 1 }
        }
        }
    }
    });

/* 4 */
export const createTitleIndex = () =>
    Book.collection.createIndex({ title: 1 });

/* 5 */
export const insertOne = (data) =>
    Book.create(data);

/* 6 */
export const insertMany = (data) =>
    Book.insertMany(data);

/* 8 */
export const updateFuture = () =>
    Book.updateOne({ title: "Future" }, { year: 2022 });

/* 9 */
export const findByTitle = (title) =>
    Book.findOne({ title });

/* 10 */
export const findBetweenYears = (from, to) =>
    Book.find({ year: { $gte: from, $lte: to } });

/* 11 */
export const findByGenre = (genre) =>
    Book.find({ genres: genre });

/* 12 */
export const skipLimit = () =>
    Book.find().sort({ year: -1 }).skip(2).limit(3);

/* 13 */
export const yearAsInteger = () =>
    Book.find({ year: { $type: "int" } });

/* 14 */
export const excludeGenres = () =>
    Book.find({ genres: { $nin: ["Horror", "Science Fiction"] } });

/* 15 */
export const deleteBeforeYear = (year) =>
    Book.deleteMany({ year: { $lt: year } });

/* 16 */
export const aggregate1 = () =>
    Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } }
    ]);

/* 17 */
export const aggregate2 = () =>
    Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { _id: 0, title: 1, author: 1, year: 1 } }
    ]);

/* 18 */
export const aggregate3 = () =>
    Book.aggregate([{ $unwind: "$genres" }]);
