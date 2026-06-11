import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Search, Map, Heart, User, Home, Sparkles } from "lucide-react";
import { clsx } from "clsx";
import { Toaster } from "sonner";
import { AuthModal } from "./AuthModal";
import { useAuth } from "../contexts/AuthContext";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <Toaster position="top-center" richColors />
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                <Home size={20} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-blue-600 tracking-tight">홈즈</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/search" className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">원룸·투룸</Link>
              <Link to="/search" className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">오피스텔</Link>
              <Link to="/search" className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">아파트</Link>
              <Link to="/loan-calculator" className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">대출계산기</Link>
              <Link to="/search" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1">
                <Sparkles size={16} /> AI 집값 예측
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex relative">
              <input 
                type="text" 
                placeholder="어떤 동네, 어떤 방을 찾으세요?"
                className="w-64 h-10 pl-10 pr-4 rounded-full bg-slate-100 border-none text-sm focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
              />
              <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            </div>
            
            <div className="flex items-center gap-3">
              <button className="text-slate-500 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100">
                <Heart size={20} />
              </button>
              
              <div className="relative group">
                <button className="text-slate-500 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 focus:outline-none">
                  <User size={20} />
                </button>
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50">
                  <div className="p-2 space-y-1">
                    {!isLoggedIn ? (
                      <button
                        onClick={() => setIsAuthModalOpen(true)}
                        className="w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg hover:text-blue-600 transition-colors font-medium"
                      >
                        로그인 / 회원가입
                      </button>
                    ) : (
                      <>
                        <Link to="/" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg hover:text-blue-600 transition-colors">
                          마이페이지
                        </Link>
                        <Link to="/" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg hover:text-blue-600 transition-colors">
                          내가 올려놓은 매물
                        </Link>
                        <Link to="/" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg hover:text-blue-600 transition-colors">
                          찜한 방
                        </Link>
                        <Link to="/" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg hover:text-blue-600 transition-colors">
                          최근 본 방
                        </Link>
                        <div className="h-px bg-slate-100 my-1 mx-2"></div>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left block px-4 py-2 text-sm text-slate-500 hover:bg-slate-50 rounded-lg hover:text-slate-700 transition-colors"
                        >
                          로그아웃
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <Link to="/list-property/start" className="hidden md:block text-sm font-medium text-white bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                방 내놓기
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 flex justify-around pb-safe">
        {[
          { icon: Home, label: "홈", path: "/" },
          { icon: Map, label: "지도", path: "/search" },
          { icon: Sparkles, label: "AI예측", path: "/search" },
          { icon: Heart, label: "관심", path: "/" },
          { icon: User, label: "MY", path: "/" },
        ].map((item, idx) => {
          const isActive = location.pathname === item.path && (item.path !== "/" || location.pathname === "/");
          return (
            <Link 
              key={idx} 
              to={item.path} 
              className={clsx(
                "flex flex-col items-center p-3 gap-1",
                isActive ? "text-blue-600" : "text-slate-400"
              )}
            >
              <item.icon size={22} className={clsx(isActive && "fill-blue-50/50")} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
}