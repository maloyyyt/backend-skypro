
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import connectDB from './config/db.js';
import usersRouter from './routes/users.js';
import booksRouter from './routes/books.js';
import logger from './middleware/logger.js';
import errorHandler from './middleware/error-handler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors({
  origin: /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
}));

app.use(express.json());
app.use(logger);

app.use('/users', usersRouter);
app.use('/books', booksRouter);

// Обработка неизвестных маршрутов
app.use((req, res) => {
  res.status(404).json({
    message: 'Маршрут не найден',
  });
});

// Обработка ошибок
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, '127.0.0.1', () => {
      console.log(`Server started at http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error('Server startup error:', error.message);
    process.exit(1);
  }
};

startServer();
