
import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Название обязательно'],
    minlength: [2, 'Название должно содержать минимум 2 символа'],
    maxlength: [20, 'Название должно содержать максимум 20 символов'],
    trim: true,
  },
  author: {
    type: String,
    required: [true, 'Автор обязателен'],
    minlength: [2, 'Имя автора должно содержать минимум 2 символа'],
    maxlength: [20, 'Имя автора должно содержать максимум 20 символов'],
    trim: true,
  },
  year: {
    type: Number,
    required: [true, 'Год выпуска обязателен'],
  },
});

const Book = mongoose.model('Book', bookSchema);

export default Book;
