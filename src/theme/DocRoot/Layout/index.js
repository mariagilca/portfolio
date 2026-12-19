import React from 'react';
import BackToTopButton from '@theme/BackToTopButton';

// Work links live in the global navigation on both desktop and mobile.
export default function DocRootLayout({children}) {
  return (
    <main className="container document">
      <BackToTopButton />
      {children}
    </main>
  );
}
