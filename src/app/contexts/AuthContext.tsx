import React, { createContext, useContext, useState, ReactNode } from 'react';

// 1. 유저 정보 타입 정의
export interface UserInfo {
  email: string;
  name: string;
  nickname?: string;
}

// 2. 컨텍스트 타입 정의
export interface AuthContextType {
  userType: 'user' | 'agent' | null;
  isLoggedIn: boolean;
  userInfo: UserInfo | null;
  login: (type: 'user' | 'agent') => void;
  logout: () => void;
}

// 3. Context 생성
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 4. Provider 컴포넌트 내보내기 (이름으로 export)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [userType, setUserType] = useState<'user' | 'agent' | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  const login = (type: 'user' | 'agent') => {
    setUserType(type);
    setIsLoggedIn(true);
    localStorage.setItem('userType', type);
  };

  const logout = () => {
    setUserType(null);
    setIsLoggedIn(false);
    setUserInfo(null);
    localStorage.removeItem('userType');
    localStorage.removeItem('authToken');
  };

  return (
    <AuthContext.Provider value={{ userType, isLoggedIn, userInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 5. 🔥 에러의 주범! useAuth 훅을 반드시 정확하게 export 해줍니다!
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth는 AuthProvider 안에서만 사용해야 합니다.');
  }
  return context;
}