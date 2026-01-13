import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App, { TestFn2 } from './App.jsx';
import TestFn from './TestFn.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
        <TestFn />
        <TestFn2 name='adam' age={30} />
    </StrictMode>
);
