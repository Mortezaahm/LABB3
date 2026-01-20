const express = require("express");
const router = express.Router();

const filmsControllers = require("../controllers/film.controllers");

router.get("/", filmsControllers.getFilmsController);
router.get("/:id", filmsControllers.getFilmByIdController);
router.post("/", filmsControllers.createFilmController);
router.put("/:id", filmsControllers.updateFilmController);
router.delete("/:id", filmsControllers.deleteFilmController);

module.exports = router;
