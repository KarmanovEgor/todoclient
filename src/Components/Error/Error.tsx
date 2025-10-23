// src/Components/Error/Error.tsx
import { Link, useNavigate } from "react-router-dom";
import "./Error.css";

const ErrorPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="error">
      <div className="error__container">
        <h1 className="error__title">404</h1>
        <p className="error__text">Страница не найдена</p>
        <Link
          to=""
          onClick={(e) => {
            e.preventDefault();
            navigate(-1);
          }}
          className="error__link"
        >
          Назад
        </Link>
      </div>
    </section>
  );
};

export default ErrorPage;