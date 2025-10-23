// src/Components/Input/Input.tsx
import React from 'react';
import './Input.css';
import type { InputProps } from '../../types';

const Input: React.FC<InputProps> = ({
  selectname,
  name,
  type,
  title,
  minLength,
  maxLength,
  value,
  isInputValid,
  error,
  onChange,
  placeholder,
  isEdit = false,
  pattern,
}) => {
  return (
    <>
      {selectname !== 'profile' ? (
        <label className="login__label">
          <span className="login__subtitle">{title}</span>
          <input
            type={type}
            name={name}
            minLength={minLength || undefined}
            maxLength={maxLength || undefined}
            className={`login__input ${
              isInputValid === undefined || isInputValid ? '' : 'login__input_invaid'
            }`}
            value={value}
            pattern={pattern}
            onChange={onChange}
            placeholder={placeholder}
            required
          />
          <span className="login__error">{error}</span>
        </label>
      ) : (
        <>
          <label className="profile__label">
            <span className="profile__subtitle">{title}</span>
            <input
              type={type}
              name={name}
              minLength={minLength || undefined}
              maxLength={maxLength || undefined}
              className={`profile__input ${
                isInputValid === undefined || isInputValid ? '' : 'profile__input_invaid'
              }`}
              value={value}
              pattern={pattern}
              placeholder={placeholder}
              disabled={!isEdit}
              onChange={onChange}
              required
            />
          </label>
          <span
            className={`profile__error ${
              name === 'username' ? 'profile__error_type_name' : ''
            }`}
          >
            {error}
          </span>
        </>
      )}
    </>
  );
};

export default Input;