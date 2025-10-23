import { type ChangeEventHandler } from 'react';
import './ThemeMod.css';

const ThemeMode = () => {
  // Функции для установки темы
  const setDark = () => {
    localStorage.setItem('theme', 'dark');
    document.documentElement.setAttribute('data-theme', 'dark');
  };

  const setLight = () => {
    localStorage.setItem('theme', 'light');
    document.documentElement.setAttribute('data-theme', 'light');
  };

  // Определение начальной темы при загрузке
  const storedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const defaultDark = storedTheme === 'dark' || (storedTheme === null && prefersDark);

  if (defaultDark) {
    setDark();
  }

  // Обработчик переключения темы
  const toggleTheme: ChangeEventHandler<HTMLInputElement> = (e) => {
    if (e.target.checked) {
      setDark();
    } else {
      setLight();
    }
  };

  return (
    <div className="theme__wrapper">
      <span>☀️</span>
      <label className="theme__toggle" htmlFor="checkbox">
        <input
          type="checkbox"
          id="checkbox"
          onChange={toggleTheme}
          defaultChecked={defaultDark}
          aria-label="Переключить темную тему"
        />
        <div className="theme__slider"></div>
      </label>
      <span>🌒</span>
    </div>  
  );
};

export default ThemeMode;