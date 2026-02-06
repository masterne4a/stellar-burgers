/* eslint-disable arrow-body-style */
import {
  ConstructorPage,
  Feed,
  Login,
  Register,
  ForgotPassword,
  ResetPassword,
  Profile,
  ProfileOrders,
  NotFound404
} from '@pages';
import { Modal } from '../modal';
import { OrderInfo } from '../order-info';
import { IngredientDetails } from '../ingredient-details';
import '../../index.css';
import styles from './app.module.css';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { AppHeader } from '@components';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from '../../services/store';
import { fetchUser, setAuthChecked } from '../../services/Slices/UserSlice';
import {
  selectIsAuthChecked,
  selectIsUserAuthenticated
} from '../../services/Selectors/UserSelectors';
import { fetchIngredients } from '../../services/Slices/IngredientSlice';
import { Preloader } from '../ui/preloader';

type ProtectedRouteProps = {
  children: React.ReactElement;
  requireAuth?: boolean;
};

export const ProtectedRoute = ({
  children,
  requireAuth = false
}: ProtectedRouteProps) => {
  const isAuthenticated = useSelector(selectIsUserAuthenticated);
  const navigate = useNavigate();

  useEffect(() => {
    if (requireAuth && !isAuthenticated) {
      // Если требуется авторизация и пользователь не залогинен, перенаправляем на логин
      navigate('/login', { replace: true });
    } else if (!requireAuth && isAuthenticated) {
      // Если это страница авторизации и пользователь уже залогинен, перенаправляем на главную
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate, requireAuth]);

  if (requireAuth && !isAuthenticated) {
    return null;
  }

  if (!requireAuth && isAuthenticated) {
    return null;
  }

  return children;
};

export const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const isAuthChecked = useSelector(selectIsAuthChecked);
  const isAuthenticated = useSelector(selectIsUserAuthenticated);
  const navigate = useNavigate();
  const background = (location.state as any)?.background;

  useEffect(() => {
    dispatch(fetchUser()).finally(() => {
      dispatch(setAuthChecked(true));
    });
    dispatch(fetchIngredients());
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />
      {/*Основные маршруты*/}
      <Routes location={background || location}>
        <Route path='/' element={<ConstructorPage />} />
        <Route path='/feed' element={<Feed />} />
        <Route path='/feed/:number' element={<OrderInfo />} />
        <Route path='/ingredients/:id' element={<IngredientDetails />} />
        {/*маршруты авторизации*/}
        <Route
          path='/login'
          element={
            <ProtectedRoute requireAuth={false}>
              <Login />
            </ProtectedRoute>
          }
        />
        <Route
          path='/register'
          element={
            <ProtectedRoute requireAuth={false}>
              <Register />
            </ProtectedRoute>
          }
        />
        <Route
          path='/forgot-password'
          element={
            <ProtectedRoute requireAuth={false}>
              <ForgotPassword />
            </ProtectedRoute>
          }
        />
        <Route
          path='/reset-password'
          element={
            <ProtectedRoute requireAuth={false}>
              <ResetPassword />
            </ProtectedRoute>
          }
        />
        {/*маршруты профиля*/}
        <Route
          path='/profile'
          element={
            <ProtectedRoute requireAuth>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path='/profile/orders'
          element={
            <ProtectedRoute requireAuth>
              <ProfileOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path='/profile/orders/:number'
          element={
            <ProtectedRoute requireAuth>
              <OrderInfo />
            </ProtectedRoute>
          }
        />
        <Route path='*' element={<NotFound404 />} />
      </Routes>
      {/*Маршруты модалок*/}
      {background && (
        <Routes>
          <Route
            path='/feed/:number'
            element={
              <Modal
                title=''
                onClose={() => {
                  if (background) navigate(-1);
                  else navigate('/feed', { replace: true });
                }}
              >
                <OrderInfo />
              </Modal>
            }
          />
          <Route
            path='/ingredients/:id'
            element={
              <Modal
                title=''
                onClose={() => {
                  window.history.back();
                }}
              >
                <IngredientDetails />
              </Modal>
            }
          />
          <Route
            path='/profile/orders/:number'
            element={
              <ProtectedRoute requireAuth>
                <Modal
                  title=''
                  onClose={() => {
                    if (background) navigate(-1);
                    else navigate('/profile/orders', { replace: true });
                  }}
                >
                  <OrderInfo />
                </Modal>
              </ProtectedRoute>
            }
          />
        </Routes>
      )}
    </div>
  );
};

export default App;
