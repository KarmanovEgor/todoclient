import Input from "../Input/Input";
import SectionLogin from "../SectionLogin/SectionLogin";
import useFormValidation from "../../utils/useFormValidation";
import { emailValid } from "../../utils/validConfig";
import type { RegisterProps } from '../../types';

export default function Register({ name, onRegistration, setIsError }: RegisterProps) {
  const { values, errors, isInputValid, isValid, handleChange } =
    useFormValidation();

  const onSubmit = (evt: React.FormEvent) => {
    evt.preventDefault();
    onRegistration(values.username || '', values.email || '', values.password || '');
  };
  const handleInputChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(evt);
    setIsError(false);
  };
  return (
    <SectionLogin
      name={name}
      isValid={isValid}
      onSubmit={onSubmit}
      setIsError={setIsError}
    >
      <Input
        name="username"
        type="text"
        title="Имя"
        minLength={2}
        maxLength={30}
        value={values.username || ''}
        isInputValid={isInputValid.username ?? false}
        error={errors.username || ''}
        onChange={handleInputChange}
        placeholder="Введите ваше имя"
      />
      <Input
        name="email"
        type="email"
        title="E-mail"
        minLength={2}
        maxLength={30}
        value={values.email || ''}
        isInputValid={isInputValid.email ?? false}
        error={errors.email || ''}
        pattern={emailValid}
        onChange={handleInputChange}
        placeholder="Введите вашу электронную почту"
      />
      <Input
        name="password"
        type="password"
        title="Пароль"
        minLength={3}
        maxLength={10}
        value={values.password || ''}
        isInputValid={isInputValid.password ?? false}
        error={errors.password || ''}
        onChange={handleInputChange}
        placeholder="Введите ваш пароль"
      />
    </SectionLogin>
  );
}
