import { FC } from 'react';
import { useLocation } from 'react-router-dom';
import { ProfileMenuUI } from '@ui';
import { logoutUser } from '../../services/Slices/UserSlice';
import { useDispatch } from '../../services/store';
import { selectIsUserLoading } from '../../services/Selectors/UserSelectors';
import { useSelector } from 'react-redux';

export const ProfileMenu: FC = () => {
  const { pathname } = useLocation();
  const isLoading = useSelector(selectIsUserLoading);

  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutUser())
      .unwrap()
      .then(() => {
        window.location.href = '/';
      })
      .catch((error) => {
        console.error('Ошибка выхода:', error);

        window.location.href = '/';
      });
  };

  return <ProfileMenuUI handleLogout={handleLogout} pathname={pathname} />;
};
