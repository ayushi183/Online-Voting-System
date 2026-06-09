/**
 * App Root Component
 * Wires together the global context provider (AppProvider), React Router,
 * and configures the layout options for the Toast notifications.
 */
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        {/* React Router Mount */}
        <AppRoutes />

        {/* Global Notifications System Configuration */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#0a102b',
              color: '#f3f4f6',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.4)',
            },
            success: {
              iconTheme: {
                primary: '#3b82f6', // Secure blue success theme
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#f43f5e', // Rose/Red warning theme
                secondary: '#ffffff',
              },
            },
          }}
        />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
