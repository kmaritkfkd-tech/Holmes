import React from 'react';
import ReactDOM from 'react-dom/client';

// 1. 메인 파일 연결 (아까 성공하신 경로 그대로!)
import App from './app/App'; 

// 2. 인증 컨텍스트만 연결합니다 (라우터는 여기서 지웁니다!)
import { AuthProvider } from './app/contexts/AuthContext'; 

import './styles/tailwind.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* ❌ BrowserRouter는 중복 에러의 주범이므로 삭제했습니다! */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);