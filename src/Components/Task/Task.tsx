import React from "react";
import "./Task.css";
import type { Todo } from '../../types/index';

interface TaskProps {
  task: Todo;
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const Task: React.FC<TaskProps> = ({ task, onToggle, onDelete }) => {
  // Форматирование даты создания
  const formattedDate = new Date(task.createdAt).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="task">
      <div className="task__section task__section-left">
        <h3 className="task__title">{task.title}</h3>
        <p className="task__text">{task.descr}</p> 
        <div className="task__state">
          <span
            className={`task__status ${
              task.isCompleted
                ? "task__status_completed"
                : "task__status_active"
            }`}
          >
            {task.isCompleted ? "✅ Выполнена" : "🔄 В работе"}
          </span>
          <p className="task__date">Создана: {formattedDate}</p>
        </div>
      </div>
      <div className="task__section task__actions">
        <button
          className="task__button task__button_delete"
          onClick={() => onDelete?.(task._id)}
          disabled={!onDelete}
        >
          Удалить
        </button>
        <button
          className="task__button task__button_toggle"
          onClick={() => onToggle?.(task._id)}
          disabled={!onToggle}
        >
          {task.isCompleted ? "Вернуть в работу" : "Выполнено"}
        </button>
      </div>
    </section>
  );
};

export default Task;