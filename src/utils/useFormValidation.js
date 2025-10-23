import { useCallback, useState } from "react";

export default function useFormValidation(initialState = {}) {
  const [values, setValues] = useState(initialState);
  const [errors, setError] = useState({});
  const [isInputValid, setIsInputValid] = useState({});
  const [isValid, setIsValid] = useState(false);

  function handleChange(evt) {
    const name = evt.target.name;
    const value = evt.target.value;
    const validationMessage = evt.target.validationMessage;
    const valid = evt.target.validity.valid;
    const form = evt.target.form;

    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));

    setError((prevErrors) => ({
      ...prevErrors,
      [name]: validationMessage,
    }));

    setIsInputValid((prevValid) => ({
      ...prevValid,
      [name]: valid,
    }));

    setIsValid(form.checkValidity());
  }

  const reset = useCallback((newInitial = {}) => {
    setValues(newInitial);
    setError({});
    setIsInputValid({});
    setIsValid(false);
  }, []);

  const setInitialData = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  return { values, errors, isInputValid, isValid, handleChange, reset, setInitialData };
}