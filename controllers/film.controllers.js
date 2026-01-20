const {
  getFilms,
  getFilmById,
  createFilm,
  updateFilm,
  deleteFilm,
  getFilmCategory,
} = require("../services/film.services");

// controllers
const getFilmsController = async (req, res) => {
  try {
    const films = await getFilms();
    res.json(films);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const getFilmByIdController = async (req, res) => {
  const filmId = req.params.id;
  try {
    const film = await getFilmById(filmId);
    res.json(film);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const createFilmController = async (req, res) => {
  const { filmTitle, releaseYear, categoryId } = req.body;
  try {
    await createFilm(filmTitle, releaseYear, categoryId);
    res.json({ message: "Film created successfully" });
  } catch {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const updateFilmController = async (req, res) => {
  const { filmTitle, releaseYear, rating, categoryId } = req.body;
  const filmId = req.params.id;
  try {
    await updateFilm(filmTitle, releaseYear, rating, categoryId, filmId);
    res.json({ message: "Film updated successfully" });
  } catch {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const deleteFilmController = async (req, res) => {
  const filmId = req.params.id;
  try {
    await deleteFilm(filmId);
    res.json({ message: `Film with id ${filmId} deleted successfully` });
  } catch {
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

module.exports = {
  getFilmsController,
  getFilmByIdController,
  createFilmController,
  updateFilmController,
  deleteFilmController,
  getFilmCategoryController, // for join
};
