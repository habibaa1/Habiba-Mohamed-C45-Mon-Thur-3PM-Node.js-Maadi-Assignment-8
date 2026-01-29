import { Router } from "express";
import * as controller from "./book.controller.js";

const router = Router();

router.post("/collection/books", controller.createBooksCollection);
router.post("/collection/books/index", controller.createTitleIndex);

router.post("/books", controller.insertOneBook);
router.post("/books/batch", controller.insertManyBooks);

router.patch("/books/Future", controller.updateFuture);

router.get("/books/title", controller.getByTitle);
router.get("/books/year", controller.getBetweenYears);
router.get("/books/genre", controller.getByGenre);
router.get("/books/skip-limit", controller.skipLimitBooks);
router.get("/books/year-integer", controller.yearAsInteger);
router.get("/books/exclude-genres", controller.excludeGenres);

router.delete("/books/before-year", controller.deleteBeforeYear);

router.get("/books/aggregate1", controller.aggregate1);
router.get("/books/aggregate2", controller.aggregate2);
router.get("/books/aggregate3", controller.aggregate3);

export default router;
