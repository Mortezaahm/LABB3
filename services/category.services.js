const connectionMySQL = require("../connection");

function getCategories() {
  return new Promise((resolve, reject) => {
    let sql = "SELECT * FROM categories";
    connectionMySQL.query(sql, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Join two tables and show the movie name and its category
function getFilmCategory(categoryId) {
  return new Promise((resolve, reject) => {
    let sql =
      "SELECT film.title, film.release_year, film.rating, categories.name FROM film JOIN categories ON film.category_id = categories.id WHERE categories.id= ?";
    let params = [categoryId];
    connectionMySQL.query(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function createCategory(name) {
  return new Promise((resolve, reject) => {
    let sql = "INSERT INTO categories(name) VALUES (?)";
    let params = [name];
    connectionMySQL.query(sql, params, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

function updateCategory(name, id) {
  return new Promise((resolve, reject) => {
    let sql = "UPDATE categories SET name=? WHERE id =?";
    let params = [name, id];
    connectionMySQL.query(sql, params, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

function deleteCategory(categoryId) {
  return new Promise((resolve, reject) => {
    let sql = "DELETE FROM categories WHERE id =?";
    let params = [categoryId];
    connectionMySQL.query(sql, params, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

/*
      SELECT categories.name AS category_name,
    COUNT(film.id) AS film_count
FROM categories
LEFT JOIN film
    ON film.category_id = categories.id
GROUP BY
    categories.id,
    categories.name;




    `SELECT categories.name AS category_name,
       COUNT(film.id) AS film_count FROM categories
       LEFT JOIN film ON film.category_id = categories.id
       GROUP BY categories.id, categories.name`
*/

function countCategoriesFilm() {
  return new Promise((resolve, reject) => {
    let sql = `SELECT categories.name AS category_name,
       COUNT(film.id) AS film_count FROM categories
       LEFT JOIN film ON film.category_id = categories.id
       GROUP BY categories.id, categories.name`;
    connectionMySQL.query(sql, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

module.exports = {
  getCategories,
  getFilmCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  countCategoriesFilm,
};
