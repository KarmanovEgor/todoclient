import React from 'react';
import type { CurrentUserContextType } from '../types/index';

export const CurrentUserContext = React.createContext<CurrentUserContextType>({
  user: null,
  setUser: () => {},
});