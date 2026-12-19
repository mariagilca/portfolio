import React from 'react';
import clsx from 'clsx';
import {ArrowsOutSimple} from '@phosphor-icons/react/dist/ssr/ArrowsOutSimple';
import {ArrowsInSimple} from '@phosphor-icons/react/dist/ssr/ArrowsInSimple';
import {useFocusMode} from '../../context/focusMode';
import styles from './styles.module.css';

export default function FocusModeToggle({className}) {
  const {isFocusMode, toggleFocusMode} = useFocusMode();
  const Icon = isFocusMode ? ArrowsInSimple : ArrowsOutSimple;
  return (
    <button
      type="button"
      className={clsx(styles.focusModeToggle, className)}
      onClick={toggleFocusMode}
      aria-pressed={isFocusMode}>
      <Icon aria-hidden="true" size={18} />
      {isFocusMode ? 'Exit focus mode' : 'Focus mode'}
    </button>
  );
}
