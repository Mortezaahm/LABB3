const express = require("express");
// const cors = require("cors");  För framtids FrontEnd
const app = express();
require("dotenv").config();

const port = process.env.PORT;

app.use(express.json());

// app.use(cors({origin: 'http://127.0.0.1:5500'})); För framtids FrontEnd

const filmMiddlewares = require("./middlewares/film.middlewares"); // Just write any name in params like this just for /movies -> ?name=Morteza

const filmRoutes = require("./routes/film.routes");
app.use("/api/movies", filmMiddlewares.checkAuth, filmRoutes);

const categoriesRoutes = require("./routes/categories.routes");
app.use("/api/categories", categoriesRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
