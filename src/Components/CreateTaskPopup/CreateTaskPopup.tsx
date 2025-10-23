import React, { useState } from 'react';
import './CreateTaskPopup.css';
import Input from '../Input/Input';
import useFormValidation from '../../utils/useFormValidation';

interface CreateTaskPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: (data: { title: string; descr: string }) => Promise<void>;
}

const CreateTaskPopup: React.FC<CreateTaskPopupProps> = ({
  isOpen,
  onClose,
  onCreateTask,
}) => {
  const { values, errors, isInputValid, isValid, handleChange, reset } = useFormValidation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (evt: React.FormEvent) => {
    evt.preventDefault();
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      await onCreateTask({
        title: values.title || '',
        descr: values.descr || '',
      });
      reset();
      onClose();
    } catch (error) {
      console.error('Ошибка при создании задачи:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <div className="popup__header">
          <h2 className="popup__title">Создать новую задачу</h2>
          <button
            className="popup__close"
            onClick={onClose}
            type="button"
            aria-label="Закрыть"
          >
            ×
          </button>
        </div>
        
        <form className="popup__form" onSubmit={handleSubmit}>
          <Input
            name="title"
            type="text"
            title="Название задачи"
            minLength={2}
            maxLength={100}
            value={values.title || ''}
            isInputValid={isInputValid.title ?? false}
            error={errors.title || ''}
            onChange={handleChange}
            placeholder="Введите название задачи"
          />
          
          <Input
            name="descr"
            type="text"
            title="Описание задачи"
            minLength={2}
            maxLength={500}
            value={values.descr || ''}
            isInputValid={isInputValid.descr ?? false}
            error={errors.descr || ''}
            onChange={handleChange}
            placeholder="Введите описание задачи"
          />
          
          <div className="popup__buttons">
            <button
              type="button"
              className="popup__button popup__button_cancel"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Отмена
            </button>
            <button
              type="submit"
              className="popup__button popup__button_submit"
              disabled={!isValid || isSubmitting}
            >
              {isSubmitting ? 'Создание...' : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskPopup;
