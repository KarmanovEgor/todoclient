import React from 'react';
import type { SendContextType } from '../types/index';

export const SendContext = React.createContext<SendContextType>({
  isSend: false,
  setIsSend: () => {},
});