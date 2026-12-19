import React from 'react';
import {FocusModeProvider} from '../context/focusMode';

export default function Root({children}) {
  return <FocusModeProvider>{children}</FocusModeProvider>;
}
