const express = require("express");
const router = express.Router();

const categoriesControllers = require("../controllers/category.controllers");

router.get("/", categoriesControllers.getCategoriesController);
router.get("/films", categoriesControllers.countCategoriesFilmController);
router.post("/", categoriesControllers.createCategoryController);
router.put("/:id", categoriesControllers.updateCategoryController);
router.delete("/:id", categoriesControllers.deleteCategoryController);

router.get("/:id", categoriesControllers.getFilmCategoryController);
// /statistics/films-per-category

module.exports = router;
