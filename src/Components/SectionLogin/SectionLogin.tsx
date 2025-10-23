// src/Components/SectionLogin/SectionLogin.tsx
import React, { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Preloader from '../Preloader/Preloader';
import { ErrorContext } from '../../Context/ErrorContext';
import { SendContext } from '../../Context/SendContext';
import './SectionLogin.css';

interface SectionLoginProps {
  name: string;
  children: React.ReactNode;
  isValid: boolean;
  onSubmit: (e: React.FormEvent) => void;
  setIsError: (value: boolean) => void;
}

const SectionLogin: React.FC<SectionLoginProps> = ({
  name,
  children,
  isValid,
  onSubmit,
  setIsError,
}) => {
  const { isError } = useContext(ErrorContext);
  const { isSend } = useContext(SendContext);

  useEffect(() => {
    setIsError(false);
  }, [setIsError]);

  return (
    <section className="login page__login">
      <Link to="/" className="login__link-home" />
      <h1 className="login__title">
        {name === 'signin' ? 'Рады видеть!' : 'Добро пожаловать!'}
      </h1>
      <form noValidate name={name} onSubmit={onSubmit}>
        {children}
        {name === 'signin' ? (
          <>
            <span
              className={`login__error-request ${
                isError ? 'login__error-request_active' : ''
              }`}
            >
              При входе произошла ошибка.
            </span>
            <button
              type="submit"
              className={`login__submit ${
                isValid && !isError ? '' : 'login__submit_disabled'
              }`}
              disabled={!isValid || isSend || isError}
            >
              {isSend ? <Preloader name="button" /> : 'Войти'}
            </button>
          </>
        ) : name === 'signup' ? (
          <>
            <span
              className={`login__error-request login__error-request_type_reg ${
                isError ? 'login__error-request_active' : ''
              }`}
            >
              При регистрации произошла ошибка.
            </span>
            <button
              type="submit"
              className={`login__submit ${
                isValid && !isError ? '' : 'login__submit_disabled'
              }`}
              disabled={!isValid || isSend || isError}
            >
              {isSend ? <Preloader name="button" /> : 'Зарегистрироваться'}
            </button>
          </>
        ) : null}
      </form>
      {name === 'signin' ? (
        <p className="login__text">
          Ещё не зарегистрированы?{' '}
          <Link to="/signup" className="login__link">
            Регистрация
          </Link>
        </p>
      ) : name === 'signup' ? (
        <p className="login__text">
          Уже зарегистрированы?{' '}
          <Link to="/signin" className="login__link">
            Войти
          </Link>
        </p>
      ) : (
        <Link to="/">Выйти из аккаунта</Link>
      )}
    </section>
  );
};

export default SectionLogin;