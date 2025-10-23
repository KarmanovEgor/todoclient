import React from 'react';
import type { ErrorContextType } from '../types/index';

export const ErrorContext = React.createContext<ErrorContextType>({
  isError: false,
  setIsError: () => {},
});