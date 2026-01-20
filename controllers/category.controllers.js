const {
  getCategories,
  getFilmCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  countCategoriesFilm,
} = require("../services/category.services");

const getCategoriesController = async (req, res) => {
  try {
    const categories = await getCategories();
    res.json(categories);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// for joining two tables
const getFilmCategoryController = async (req, res) => {
  const categoryId = req.params.id;
  try {
    const filmCategories = await getFilmCategory(categoryId);
    res.json(filmCategories);
  } catch (error) {
    return res.status(404).json({
      error: error.message,
    });
  }
};

const createCategoryController = async (req, res) => {
  const { name } = req.body;
  try {
    await createCategory(name);
    res.json({ message: "Category created successfully" });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const updateCategoryController = async (req, res) => {
  const id = req.params.id;
  const { name } = req.body;
  try {
    await updateCategory(name, id);
    res.json({ message: `Category with id: ${id} updated successfully` });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const deleteCategoryController = async (req, res) => {
  const categoryId = req.params.id;
  try {
    await deleteCategory(categoryId);
    res.json({
      message: `Category with id ${categoryId} deleted successfully`,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// Count films of the category
const countCategoriesFilmController = async (req, res) => {
  try {
    const countFilms = await countCategoriesFilm();
    res.json(countFilms);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getCategoriesController,
  getFilmCategoryController,
  createCategoryController,
  updateCategoryController,
  deleteCategoryController,
  countCategoriesFilmController,
};
