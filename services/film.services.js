// connection in services
const connectionMySQL = require("../connection");

// service
function getFilms() {
  return new Promise((resolve, reject) => {
    let sql = "SELECT * FROM film";
    connectionMySQL.query(sql, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function getFilmById(filmId) {
  return new Promise((resolve, reject) => {
    let sql = "SELECT * FROM film WHERE id=?";
    let params = [filmId];
    connectionMySQL.query(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// filmTitle = VARCHAR, releaseYear= INT, rating= Decimal(4,2), categoryId = INT
function createFilm(filmTitle, releaseYear, rating, categoryId) {
  return new Promise((resolve, reject) => {
    let sql =
      "INSERT INTO film (title, release_year, rating, category_id) VALUES (?,?,?,?)";
    let params = [filmTitle, releaseYear, rating, categoryId];
    connectionMySQL.query(sql, params, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

function updateFilm(filmTitle, releaseYear, rating, categoryId, id) {
  return new Promise((resolve, reject) => {
    let sql =
      "UPDATE film SET title=? , release_year=? , rating=?, category_id=? WHERE id =?";
    let params = [filmTitle, releaseYear, rating, categoryId, id];
    connectionMySQL.query(sql, params, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

function deleteFilm(filmId) {
  return new Promise((resolve, reject) => {
    let sql = "DELETE FROM film WHERE id =?";
    let params = [filmId];
    connectionMySQL.query(sql, params, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

module.exports = {
  getFilms,
  getFilmById,
  createFilm,
  updateFilm,
  deleteFilm,
};
