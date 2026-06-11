import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Home, TrendingUp, MessageCircle, User, Bell, Building2 } from "lucide-react";
import { clsx } from "clsx";
import { Toaster } from "sonner";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import { CommissionWheelModal } from "./CommissionWheelModal";

export function AgentLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [wheelOpen, setWheelOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 border-b border-blue-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/agent" className="flex items-center gap-2">
              <div className="bg-white text-blue-600 p-1.5 rounded-lg">
                <Building2 size={20} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">AI방 중개사</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/agent" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
                홈
              </Link>
              <Link to="/agent/listings" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
                내 매물
              </Link>
              <button
                onClick={() => setWheelOpen(true)}
                className="text-sm font-medium text-white/90 hover:text-white transition-colors"
              >
                채팅
              </button>
              <Link to="/agent/stats" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
                거래 현황
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-white hover:text-white/80 p-2 rounded-full hover:bg-white/10 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="relative group">
              <button className="text-white hover:text-white/80 p-2 rounded-full hover:bg-white/10 transition-colors focus:outline-none">
                <User size={20} />
              </button>

              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50">
                <div className="p-2 space-y-1">
                  <Link to="/agent/profile" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg hover:text-blue-600 transition-colors">
                    내 프로필
                  </Link>
                  <Link to="/agent/settings" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg hover:text-blue-600 transition-colors">
                    설정
                  </Link>
                  <div className="h-px bg-slate-100 my-1 mx-2"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left block px-4 py-2 text-sm text-slate-500 hover:bg-slate-50 rounded-lg hover:text-slate-700 transition-colors"
                  >
                    로그아웃
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 flex justify-around pb-safe z-50">
        {[
          { icon: Home, label: "홈", path: "/agent", isChat: false },
          { icon: TrendingUp, label: "매물", path: "/agent/listings", isChat: false },
          { icon: MessageCircle, label: "채팅", path: "", isChat: true },
          { icon: Bell, label: "알림", path: "/agent/notifications", isChat: false },
          { icon: User, label: "MY", path: "/agent/profile", isChat: false },
        ].map((item, idx) => {
          const isActive = !item.isChat && location.pathname === item.path;
          if (item.isChat) {
            return (
              <button
                key={idx}
                onClick={() => setWheelOpen(true)}
                className="flex flex-col items-center p-3 gap-1 text-slate-400"
              >
                <item.icon size={22} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          }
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

      <CommissionWheelModal open={wheelOpen} onClose={() => setWheelOpen(false)} />
    </div>
  );
}
