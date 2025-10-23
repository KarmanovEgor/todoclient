// src/utils/useFormValidation.ts
import { useCallback, useState } from 'react';

interface FormValues {
  [key: string]: string;
}

interface FormErrors {
  [key: string]: string;
}

interface InputValidity {
  [key: string]: boolean;
}

interface UseFormValidationReturn {
  values: FormValues;
  errors: FormErrors;
  isInputValid: InputValidity;
  isValid: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  reset: (newState?: FormValues) => void;
}

export default function useFormValidation(initialState: FormValues = {}): UseFormValidationReturn {
  const [values, setValues] = useState<FormValues>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isInputValid, setIsInputValid] = useState<InputValidity>({});
  const [isValid, setIsValid] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, validity, validationMessage } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validationMessage }));
    setIsInputValid((prev) => ({ ...prev, [name]: validity.valid }));
    setIsValid(e.target.form?.checkValidity() ?? false);
  };

  const reset = useCallback((newState: FormValues = {}) => {
    setValues(newState);
    setErrors({});
    setIsInputValid({});
    setIsValid(false);
  }, []);

  return { values, errors, isInputValid, isValid, handleChange, reset };
}