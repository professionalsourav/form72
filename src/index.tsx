import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Provider } from "react-redux";

import {BrowserRouter}   from 'react-router-dom';
import { RegisterContextProvider } from './context/RegistrationForm';
import store from './Redux/Store';


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <RegisterContextProvider>
        <App />
      </RegisterContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);


reportWebVitals();
