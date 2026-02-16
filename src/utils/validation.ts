export const validateRegisterForm = (values: {
  name: string;
  email: string;
  password: string;
}) => {
  const errors: { name?: string; email?: string; password?: string } = {};

  if (!values.name.trim()) {
    errors.name = 'Укажите имя';
  } else if (values.name.length < 2) {
    errors.name = 'Имя должно быть не короче 2 символов';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email) {
    errors.email = 'Укажите email';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Введите корректный email';
  }

  if (!values.password) {
    errors.password = 'Придумайте пароль';
  } else if (values.password.length < 6) {
    errors.password = 'Пароль должен быть не короче 6 символов';
  }

  return errors;
};
