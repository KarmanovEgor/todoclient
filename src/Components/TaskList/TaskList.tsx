import React, { useState } from "react";
import Task from "../Task/Task";
import CreateTaskPopup from "../CreateTaskPopup/CreateTaskPopup";
import './Tasklist.css';
import type { Todo } from '../../types/index';

interface TaskListProps {
  tasks: Todo[];
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
  onAddTodo?: (data: { title: string; descr: string }, reset: () => void) => Promise<void>;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggle, onDelete, onAddTodo}) => {
  const [filter, setFilter] = useState<string>("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const categories = ["Все задачи", "Выполненные", "Активные"];

  // Функция для определения категории задачи
  const getTaskCategory = (task: Todo): string => {
    return task.isCompleted ? "Выполненные" : "Активные";
  };

  // Фильтрация задач
  const filteredTasks = !filter || filter === "Все задачи"
    ? tasks
    : tasks.filter((task) => getTaskCategory(task) === filter);

  const handleCreateTask = async (data: { title: string; descr: string }) => {
    if (onAddTodo) {
      await onAddTodo(data, () => {});
    }
  };

  return (
    <section className="tasklist">
      <div className="tasklist__header">
        <h1 className="tasklist__title">Список задач</h1>
        <ul className="tasklist__category-list">
          {categories.map((category) => (
            <li key={category}>
              <button
                className={`tasklist__category-btn ${
                  filter === category ? "tasklist__category-btn_active" : ""
                }`}
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
        <button
          className="tasklist__button"
          type="button"
          onClick={() => setIsPopupOpen(true)}
        >
          Добавить задачу
        </button>
      </div>
      <div className="tasklist__container">
        <div className="tasklist__items">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <Task
                key={task._id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          ) : (
            <p className="tasklist__no-results">Нет задач для отображения</p>
          )}
        </div>
      </div>

      <CreateTaskPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        onCreateTask={handleCreateTask}
      />
    </section>
  );
};

export default TaskList;