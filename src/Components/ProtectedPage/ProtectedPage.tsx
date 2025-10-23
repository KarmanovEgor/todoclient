// src/Components/ProtectedMain/ProtectedMain.tsx
import React from 'react';
import Header from '../Header/Header';
import TaskList from '../TaskList/TaskList';
import type { Todo } from '../../types/index';


//Интерфейс всех пропсов из App.tsx
interface ProtectedMainProps {
  logout: () => void;
  todos: Todo[];
  
  // Для управления задачами
  onDeleteTodo: (id: string) => Promise<void>;
  onToggleTodo: (id: string) => Promise<void>;
  onAddTodo: (data: { title: string; descr: string }, reset: () => void) => Promise<void>;
  
  // // Для управления состоянием (если используется в TaskList или формах)
  // isEdit: boolean;
  // setIsEdit: Dispatch<SetStateAction<boolean>>;
  // setIsError: Dispatch<SetStateAction<boolean>>;
  // isSuccess: boolean;
  // setSuccess: Dispatch<SetStateAction<boolean>>;
  // errorMessage: string | null;
}

const ProtectedMain: React.FC<ProtectedMainProps> = ({
  logout,
  todos,
  onDeleteTodo,
  onToggleTodo,
  onAddTodo,
}) => {
  return (
    <>
      <Header isLogin={true} onLogout={logout} />
      <main>
        <TaskList
          tasks={todos}
          onDelete={onDeleteTodo}
          onToggle={onToggleTodo}
          onAddTodo={onAddTodo}
        />
      </main>
    </>
  );
};

export default ProtectedMain;