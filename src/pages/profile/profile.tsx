import { ProfileUI } from '@ui-pages';
import { FC, SyntheticEvent, useEffect, useState } from 'react';
import { useSelector, useDispatch } from '../../services/store';
import { setUser } from '../../services/Slices/UserSlice';

import { selectUserData } from '../../services/Selectors/UserSelectors';
import { updateUserApi } from '../../utils/burger-api';

export const Profile: FC = () => {
  /** TODO: взять переменную из стора */
  const user = useSelector(selectUserData);
  const dispatch = useDispatch();

  const [formValue, setFormValue] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setFormValue((prevState) => ({
      ...prevState,
      name: user?.name || '',
      email: user?.email || ''
    }));
  }, [user]);

  const isFormChanged =
    formValue.name !== user?.name ||
    formValue.email !== user?.email ||
    !!formValue.password;

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();

    if (!user) return;

    setIsLoading(true);
    setError('');

    const { name, email, password } = formValue;

    if (name === user.name && email === user.email && !password) {
      setError('Нет изменений для сохранения');
      setIsLoading(false);
      return;
    }

    updateUserApi({ name, email, password })
      .then((response) => {
        if (response.success) {
          dispatch(setUser(response.user));

          setFormValue((prev) => ({ ...prev, password: '' }));
        } else {
          setError('Не удалось обновить данные');
        }
      })
      .catch((error) => {
        setError(error.message || 'Ошибка при обновлении данных');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleCancel = (e: SyntheticEvent) => {
    e.preventDefault();
    setFormValue({
      name: user?.name || '',
      email: user?.email || '',
      password: ''
    });
    setError('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValue((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
    if (error) setError('');
  };

  return (
    <ProfileUI
      formValue={formValue}
      isFormChanged={isFormChanged}
      handleCancel={handleCancel}
      handleSubmit={handleSubmit}
      handleInputChange={handleInputChange}
    />
  );

  //return null;
};
