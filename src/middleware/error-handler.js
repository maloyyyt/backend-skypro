const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  if (res.headersSent) {
    return next(err);
  }

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({
      message: 'Ошибка валидации данных',
      error: err.message,
    });
  }

  res.status(500).json({
    message: 'Внутренняя ошибка сервера',
    error: err.message,
  });
};

export default errorHandler;