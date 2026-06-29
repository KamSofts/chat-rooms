import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { JoinProvider } from './utils/JoinContext.jsx';

createRoot(document.getElementById('root')).render(
    <JoinProvider>
        <App />
    </JoinProvider>
);
