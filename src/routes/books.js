
import express from 'express';
import mongoose from 'mongoose';
import Book from '../models/book.js';

const router = express.Router();

// Получить все книги
router.get('/', async (req, res, next) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});

// Получить книгу по ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: 'Книга не найдена' });
    }

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: 'Книга не найдена' });
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
});

// Создать книгу
router.post('/', async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
});

// Изменить книгу
router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: 'Книга не найдена' });
    }

    const book = await Book.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ message: 'Книга не найдена' });
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
});

// Удалить книгу
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: 'Книга не найдена' });
    }

    const book = await Book.findByIdAndDelete(id);

    if (!book) {
      return res.status(404).json({ message: 'Книга не найдена' });
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
});

export default router;
