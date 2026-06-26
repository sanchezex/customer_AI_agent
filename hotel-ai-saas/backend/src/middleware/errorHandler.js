function errorHandler(err, _req, res, _next) {
  console.error(err);
  res.status(500).json({ error: 'internal_error' });
}

module.exports = { errorHandler };

