import { FC, SyntheticEvent, useState, useEffect } from 'react';
import { LoginUI } from '@ui-pages';
import { loginUserApi } from '../../utils/burger-api';
import { setCookie } from '../../utils/cookie';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from '../../services/store';
import {
  setUser,
  clearUser,
  setError,
  clearError,
  setAuthChecked
} from '../../services/Slices/UserSlice';
import { selectIsUserAuthenticated } from '../../services/Selectors/UserSelectors';
import { useSelector } from '../../services/store';

export const Login: FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = useSelector(selectIsUserAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      // Возвращаем на предыдущую страницу или на главную
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  //при изменении email или password очищаем ошибку
  useEffect(() => {
    if (error && (email || password)) {
      setError('');
    }
  }, [email, password, error]);

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    //валидация
    if (!email.trim()) {
      setError('Введите email');
      return;
    }

    if (!password.trim()) {
      setError('Введите пароль');
      return;
    }

    //предотвращаем множественные сабмиты
    if (isLoading) return;

    setIsLoading(true);
    setError('');

    try {
      const data = await loginUserApi({ email, password });
      //сохраняем токены в куки
      setCookie('accessToken', data.accessToken);
      setCookie('refreshToken', data.refreshToken);
      //сохраняем данные пользователя в стор
      dispatch(setUser(data.user));
      dispatch(setAuthChecked(true));
      //очищаем форму
      setEmail('');
      setPassword('');
      //возвращаем на предыдущую страницу или на главную
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    } catch (error) {
      setError('Ошибка при входе. Проверьте правильность введённых данных');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginUI
      errorText={error}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
    />
  );
};
