import { useState, useEffect } from "react";
import {  useNavigate, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Header from "./Components/Header/Header";
import TaskList from "./Components/TaskList/TaskList";
import Preloader from "./Components/Preloader/Preloader";
import Main from "./Components/Main/Main";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import ProtectedMain from "./Components/ProtectedPage/ProtectedPage";
import { CurrentUserContext } from "./Context/CurrentUserContext";
import { ErrorContext } from "./Context/ErrorContext";
import { SendContext } from "./Context/SendContext";
import apiMain from "./utils/MainApi";
import type { User, Todo } from "./types";

function App() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [isSend, setIsSend] = useState<boolean>(false);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isCheckToken, setIsCheckToken] = useState<boolean>(true);
  // const [isSuccess, setIsSuccess] = useState<boolean>(false);
  

  useEffect(() => {
    // Проверка токена и авторизация пользователя
    const checkToken = async () => {
      const token = localStorage.getItem('jwt');
      if (token) {
        try {
          // Получаем данные пользователя (приватный метод)
          const userData = await apiMain.getUser();
          setCurrentUser(userData);
          setLoggedIn(true);
          
          // Получаем задачи (приватный метод) - только после успешной авторизации
          const todosData = await apiMain.getTodos();
          setTodos(todosData);
        } catch (err) {
          console.error('Токен недействителен:', err);
          localStorage.removeItem('jwt');
        }
      }
      setIsCheckToken(false);
    };

    checkToken();
  }, []);

  // Обработчик добавления задачи (приватный)
  const handleAddTodoSubmit = async (data: { title: string; descr: string }, reset: () => void) => {
    if (!loggedIn) {
      console.error('Пользователь не авторизован');
      return;
    }
    
    try {
      const newTodo = await apiMain.createTodo(data);
      setTodos([newTodo, ...todos]);
      reset();
    } catch (error) {
      console.error(`Ошибка при добавлении задачи: ${error}`);
    }
  };

  // Обработчик удаления задачи (приватный)
  const handleDeleteTodo = async (todoId: string) => {
    if (!loggedIn) {
      console.error('Пользователь не авторизован');
      return;
    }
    
    try {
      await apiMain.deleteTodo(todoId);
      setTodos(todos.filter(todo => todo._id !== todoId));
    } catch (error) {
      console.error(`Ошибка при удалении задачи: ${error}`);
    }
  };

  // Обработчик переключения статуса задачи (приватный)
  const handleToggleTodo = async (todoId: string) => {
    if (!loggedIn) {
      console.error('Пользователь не авторизован');
      return;
    }
    
    try {
      const todoToUpdate = todos.find(todo => todo._id === todoId);
      if (!todoToUpdate) return;
      
      const updatedTodo = await apiMain.updateTodo(todoId, {
        isCompleted: !todoToUpdate.isCompleted
      });
      
      setTodos(todos.map(todo => 
        todo._id === todoId ? updatedTodo : todo
      ));
    } catch (error) {
      console.error(`Ошибка при обновлении задачи: ${error}`);
    }
  };

  // Обработчик входа (публичный)
  const handleLogin = async (email: string, password: string) => {
    try {
      setIsSend(true);
      const res = await apiMain.authorization(email, password);
      localStorage.setItem("jwt", res.token);
      setLoggedIn(true);
      
      // Получаем данные пользователя после успешного входа (приватный)
      const userData = await apiMain.getUser();
      setCurrentUser(userData);
      
      // Получаем задачи после успешного входа (приватный)
      const todosData = await apiMain.getTodos();
      setTodos(todosData);
      
      navigate("/todos");
    } catch (err) {
  
      setIsError(true);
      console.error(`Ошибка при авторизации: ${err}`);
    } finally {
      setIsSend(false);
    }
  };

  // Обработчик регистрации (публичный)
  const handleRegister = async (username: string, email: string, password: string) => {
    try {
      setIsSend(true);
      await apiMain.registration(email, password, username);
      
      // Автоматический вход после регистрации (публичный)
      const authRes = await apiMain.authorization(email, password);
      localStorage.setItem("jwt", authRes.token);
      setLoggedIn(true);
      
      // Получаем данные пользователя (приватный)
      const userData = await apiMain.getUser();
      setCurrentUser(userData);
      
      // Получаем задачи (приватный)
      const todosData = await apiMain.getTodos();
      setTodos(todosData);
      
      navigate("/todos");
      window.scrollTo(0, 0);
    } catch (err) {
      setIsError(true);
      console.error(`Ошибка при регистрации: ${err}`);
    } finally {
      setIsSend(false);
    }
  };

  // Выход из системы
  const logout = () => {
    localStorage.clear();
    setLoggedIn(false);
    setCurrentUser(null);
    setTodos([]); // Очищаем задачи при выходе
    navigate("/");
  };

  if (isCheckToken) {
    return <Preloader />;
  }

  return (
    <ErrorContext.Provider value={{ isError, setIsError }}>
      <CurrentUserContext.Provider value={{ user: currentUser, setUser: setCurrentUser }}>
        <SendContext.Provider value={{ isSend, setIsSend }}>
          <Routes>
            <Route
              path="/signin"
              element={
                loggedIn ? (
                  <Navigate to="/todos" replace />
                ) : (
                  <Main
                    name="signin"
                    onLogin={handleLogin}
                    setIsError={setIsError}
                  />
                )
              }
            />

            <Route
              path="/signup"
              element={
                loggedIn ? (
                  <Navigate to="/todos" replace />
                ) : (
                  <Main
                    name="signup"
                    onRegistration={handleRegister}
                    setIsError={setIsError}
                  />
                )
              }
            />

            <Route
              path="/todos"
              element={
                <ProtectedRoute loggedIn={loggedIn}>
                  <ProtectedMain
                    logout={logout}
                    // setIsError={setIsError}
                    // isSuccess={isSuccess}
                    // setSuccess={setIsSuccess}
                    // errorMessage={errorMessage}
                    todos={todos}
                    onDeleteTodo={handleDeleteTodo} 
                    onToggleTodo={handleToggleTodo}
                    onAddTodo={handleAddTodoSubmit}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/"
              element={
                <div className="app__container">
                  <Header isLogin={loggedIn} onLogout={logout} />
                  <h1 className="todo__title">Планируй и действуй</h1>
                  {/* Для неавторизованных пользователей показываем только приветствие */}
                  {!loggedIn ? (
                    <div className="public-message">
                      <p>Войдите или зарегистрируйтесь, чтобы увидеть свои задачи</p>
                    </div>
                  ) : (
                    // Для авторизованных показываем задачи
                    <TaskList 
                      tasks={todos} 
                      onDelete={handleDeleteTodo}
                      onToggle={handleToggleTodo}
                      onAddTodo={handleAddTodoSubmit}
                    />
                  )}
                </div>
              }
            />
          </Routes>
        </SendContext.Provider>
      </CurrentUserContext.Provider>
    </ErrorContext.Provider>
  );
}

export default App;