const checkAuth = async (req, res, next) => {
  const { name } = req.query;

  if (name !== undefined) {
    return next(); // Allow access to 'open' route without authentication
  } else {
    res.status(401).send("Unauthorized");
  }
};

module.exports = {
  checkAuth,
};
