import React from "react";
import Header from "../Header/Header";
import Login from "../Login/Login";
import Registration from "../Registration/Registration";
import Error from "../Error/Error";
import "./Main.css";
import TaskList from "../TaskList/TaskList";
import type { Todo } from "../../types/index";

interface MainProps {
  name: string;
  setIsError: (error: boolean) => void;
  onRegistration?: (username: string, email: string, password: string) => void;
  onLogin?: (email: string, password: string) => void;
  onDeleteTodo?: (id: string) => void;
  onToggleTodo?: (id: string) => void;
  onAddTodo?: (data: { title: string; descr: string }, reset: () => void) => Promise<void>;
  todos?: Todo[];
}

const Main: React.FC<MainProps> = ({
  name,
  setIsError,
  onRegistration,
  onLogin,
  onDeleteTodo,
  onToggleTodo,
  onAddTodo,
  todos = [],
}) => {
  return (
    <>
    <Header isLogin={false} />
    <main className="main">
      {name === "signin" && onLogin ? (
        <Login name={name} setIsError={setIsError} onLogin={onLogin} />
      ) : name === "signup" && onRegistration ? (
        <Registration
          name={name}
          setIsError={setIsError}
          onRegistration={onRegistration}
        />
      ) : name === "error" ? (
        <Error />
      ) : name === "todos" ? (
        <TaskList
          tasks={todos}
          onDelete={onDeleteTodo}
          onToggle={onToggleTodo}
          onAddTodo={onAddTodo}
        />
      ) : (
        <div>Страница не найдена</div>
      )}
    </main>
    </>
  );
};

export default Main;