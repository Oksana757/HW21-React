import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // Импортируем провайдер
import { store } from './store';        // Импортируем созданный тобой store
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* ВАЖНО: Provider должен быть САМЫМ ВЕРХНИМ компонентом */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);