
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'Имя обязательно'],
    minlength: [2, 'Имя должно содержать минимум 2 символа'],
    maxlength: [20, 'Имя должно содержать максимум 20 символов'],
    trim: true,
  },
  lastName: {
    type: String,
    required: [true, 'Фамилия обязательна'],
    minlength: [2, 'Фамилия должна содержать минимум 2 символа'],
    maxlength: [20, 'Фамилия должна содержать максимум 20 символов'],
    trim: true,
  },
  username: {
    type: String,
    required: [true, 'Username обязателен'],
    minlength: [5, 'Username должен содержать минимум 5 символов'],
    maxlength: [5, 'Username должен содержать максимум 5 символов'],
    trim: true,
  },
});

const User = mongoose.model('User', userSchema);

export default User;
