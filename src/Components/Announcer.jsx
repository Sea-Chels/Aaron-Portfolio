import React, { useState } from 'react';
import { AnnouncerContext } from '../announce';

// The one polite live region for the app; screen readers hear page changes from here.
export const AnnouncerProvider = ({ children }) => {
  const [message, setMessage] = useState('');
  return (
    <AnnouncerContext.Provider value={setMessage}>
      {children}
      <p className="visually-hidden" role="status" aria-live="polite">
        {message}
      </p>
    </AnnouncerContext.Provider>
  );
};
