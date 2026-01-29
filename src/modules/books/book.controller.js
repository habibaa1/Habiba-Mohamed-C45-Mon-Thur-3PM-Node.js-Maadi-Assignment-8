import * as service from "./book.service.js";

/* 1 */
export const createBooksCollection = async (req, res) => {
    await service.createBooksCollection();
    res.json({ message: "Books collection created" });
};

/* 4 */
export const createTitleIndex = async (req, res) => {
    await service.createTitleIndex();
    res.json({ message: "Index created" });
};

/* 5 */
export const insertOneBook = async (req, res) => {
    const book = await service.insertOne(req.body);
    res.json(book);
};

/* 6 */
export const insertManyBooks = async (req, res) => {
    const books = await service.insertMany(req.body);
    res.json(books);
};

/* 8 */
export const updateFuture = async (req, res) => {
    const result = await service.updateFuture();
    res.json(result);
};

/* 9 */
export const getByTitle = async (req, res) => {
    const book = await service.findByTitle(req.query.title);
    res.json(book);
};

/* 10 */
export const getBetweenYears = async (req, res) => {
    const books = await service.findBetweenYears(+req.query.from, +req.query.to);
    res.json(books);
};

/* 11 */
export const getByGenre = async (req, res) => {
    const books = await service.findByGenre(req.query.genre);
    res.json(books);
};

/* 12 */
export const skipLimitBooks = async (req, res) => {
    const books = await service.skipLimit();
    res.json(books);
};

/* 13 */
export const yearAsInteger = async (req, res) => {
    const books = await service.yearAsInteger();
    res.json(books);
};

/* 14 */
export const excludeGenres = async (req, res) => {
    const books = await service.excludeGenres();
    res.json(books);
};

/* 15 */
export const deleteBeforeYear = async (req, res) => {
    const result = await service.deleteBeforeYear(+req.query.year);
    res.json(result);
};

/* 16 */
export const aggregate1 = async (req, res) => {
    res.json(await service.aggregate1());
};

/* 17 */
export const aggregate2 = async (req, res) => {
    res.json(await service.aggregate2());
};

/* 18 */
export const aggregate3 = async (req, res) => {
    res.json(await service.aggregate3());
};
