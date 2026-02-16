import { FC, SyntheticEvent, useState, useEffect } from 'react';
import { RegisterUI } from '@ui-pages';
import { validateRegisterForm } from '../../utils/validation';
import { registerUserApi } from '../../utils/burger-api';

export const Register: FC = () => {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorText, setErrorText] = useState('');

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    setErrorText('');

    const errors = validateRegisterForm({ name: userName, email, password });

    if (Object.keys(errors).length > 0) {
      const errorMessages = Object.values(errors).filter(Boolean);
      setErrorText(`Ошибки: ${errorMessages.join(', ')}`);
      return;
    }

    registerUserApi({ name: userName, email, password })
      .then(() => {
        setUserName('');
        setEmail('');
        setPassword('');
        setErrorText('✅ Регистрация прошла успешно!');
      })
      .catch((error) => {
        let message = 'Ошибка при регистрации';
        if (error.message?.includes('409')) {
          message = 'Пользователь с таким email уже зарегистрирован';
        }
        setErrorText(message);
      });
  };

  return (
    <RegisterUI
      errorText={errorText}
      email={email}
      userName={userName}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      setUserName={setUserName}
      handleSubmit={handleSubmit}
    />
  );
};
