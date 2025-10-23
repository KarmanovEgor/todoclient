// src/Components/Header/Header.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import ThemeMode from '../ThemeMod/ThemeMod';
import './Header.css';
import logo from '../../assets/react.svg';

interface HeaderProps {
  isLogin?: boolean; 
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLogin, onLogout }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (isLogin) {
      // Если пользователь залогинен — выходим
      if (onLogout) {
        onLogout();
      }
      // После выхода можно перенаправить на главную
      navigate('/');
    } else {
      // Если не залогинен — переходим на страницу входа
      navigate('/signin');
    }
  };

  return (
    <header className="header__container">
      <img src={logo} alt="Логотип" className="header__logo" />
      <ThemeMode />
      <button className="header__button" type="button" onClick={handleClick}>
        {isLogin ? 'Выйти' : 'Войти'}
      </button>
    </header>
  );
};

export default Header;