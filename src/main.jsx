import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import AuthContext from './contexts/AuthContext';
import LeadContextProvider from './contexts/LeadContextProvider';
import './index.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthContext>
      <LeadContextProvider>
        <App />
      </LeadContextProvider>
    </AuthContext>
  </React.StrictMode>
);