import React, { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { useNavigate, MemoryRouter } from "react-router";
import {
  X, Eye, EyeOff, User, Building2, CheckCircle2, ChevronRight,
  ChevronLeft, ShieldCheck, Smartphone, Check, AlertCircle, Lock, Mail,
  IdCard, Phone, Calendar, Landmark, MapPin
} from "lucide-react";
import axios from "axios";

// 백엔드 API 서버의 기본 호스트 주소
const BACKEND_BASE_URL = "http://localhost:8080";

/* ==========================================================================
   [중요] 싱글 파일 컴파일 및 전역-로컬 컨텍스트 불일치 해결을 위한 전역 안전 가드
   ========================================================================== */
export interface UserInfo {
  email: string;
  name: string;
  nickname?: string;
}

export interface AuthContextType {
  userType: 'user' | 'agent' | null;
  isLoggedIn: boolean;
  userInfo: UserInfo | null;
  token: string | null;
  login: (type: 'user' | 'agent', token: string, user: UserInfo) => void;
  logout: () => void;
}

// 로컬 컨텍스트와 메인 앱의 전역 컨텍스트가 window 객체를 통해 물리적으로 동일한 컨텍스트 인스턴스를 공유하도록 처리합니다.
export const AuthContext = (window as any).__HolmesAuthContext || createContext<AuthContextType | undefined>(undefined);
if (!(window as any).__HolmesAuthContext) {
  (window as any).__HolmesAuthContext = AuthContext;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userType, setUserType] = useState<'user' | 'agent' | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedType = localStorage.getItem('userType') as 'user' | 'agent' | null;
    const savedToken = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('userInfo');

    if (savedType && savedToken) {
      setUserType(savedType);
      setToken(savedToken);
      setIsLoggedIn(true);
      if (savedUser) {
        try {
          setUserInfo(JSON.parse(savedUser));
        } catch (e) {
          console.error("사용자 정보 복원 실패", e);
        }
      }
    }
  }, []);

  const login = (type: 'user' | 'agent', authToken: string, user: UserInfo) => {
    setUserType(type);
    setIsLoggedIn(true);
    setToken(authToken);
    setUserInfo(user);
    
    localStorage.setItem('userType', type);
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('userInfo', JSON.stringify(user));
  };

  const logout = () => {
    setUserType(null);
    setIsLoggedIn(false);
    setToken(null);
    setUserInfo(null);
    
    localStorage.removeItem('userType');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userInfo');
  };

  return (
    <AuthContext.Provider value={{ userType, isLoggedIn, userInfo, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    // 가상 환경/독립형 프리뷰 렌더링 시 붕괴를 막기 위해 AuthContextType 형식에 완전히 들어맞는 객체를 명시적으로 형변환하여 반환합니다.
    return {
      userType: 'user',
      isLoggedIn: false,
      userInfo: null,
      token: null,
      login: () => {},
      logout: () => {}
    } as AuthContextType;
  }
  return context as AuthContextType;
}

/* ==========================================================================
   컴포넌트 및 로직 선언 시작
   ========================================================================== */
interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Mode = "login" | "register";
type RegisterStep = "type" | "account" | "personal" | "agent" | "terms" | "verify" | "success";

const STEPS_USER: RegisterStep[]  = ["type", "account", "personal", "terms", "verify", "success"];
const STEPS_AGENT: RegisterStep[] = ["type", "account", "personal", "agent", "terms", "verify", "success"];

const STEP_LABELS: Record<RegisterStep, string> = {
  type:     "유형 선택",
  account:  "계정 정보",
  personal: "개인 정보",
  agent:    "중개사 정보",
  terms:    "약관 동의",
  verify:   "본인 인증",
  success:  "가입 완료",
};

function ProgressBar({ steps, current }: { steps: RegisterStep[]; current: RegisterStep }) {
  const idx = steps.indexOf(current);
  const total = steps.length - 1; 
  const progress = idx / (total - 1);

  return (
    <div className="mb-6">
      <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
        <span>단계 {idx + 1} / {total}</span>
        <span className="text-blue-600">{STEP_LABELS[current]}</span>
      </div>
      <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${current === "success" ? 100 : progress * 100}%` }}
        />
      </div>
    </div>
  );
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [mode, setMode] = useState<Mode>("login");
  const [userType, setUserType] = useState<"user" | "agent">("user");
  const [currentStep, setCurrentStep] = useState<RegisterStep>("type");

  const [userId, setUserId] = useState(""); 
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nickname, setNickname] = useState("");

  const [agentLicense, setAgentLicense] = useState("");
  const [agentName, setAgentName] = useState("");
  const [agentAddress, setAgentAddress] = useState("");
  const [agentPhone, setAgentPhone] = useState("");

  const [agreeAll, setAgreeAll] = useState(false);
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
    marketing: false,
  });

  const [showPw, setShowPw] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [isSentCode, setIsSentCode] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setMode("login");
      setCurrentStep("type");
      setUserId("");
      setPassword("");
      setConfirmPassword("");
      setName("");
      setPhone("");
      setNickname("");
      setAgentLicense("");
      setAgentName("");
      setAgentAddress("");
      setAgentPhone("");
      setAgreeAll(false);
      setAgreements({ terms: false, privacy: false, marketing: false });
      setErrorMsg("");
      setSuccessMsg("");
      setIsLoading(false);
    }
  }, [isOpen]);

  const steps = userType === "agent" ? STEPS_AGENT : STEPS_USER;

  const handleAgreeAll = (checked: boolean) => {
    setAgreeAll(checked);
    setAgreements({
      terms: checked,
      privacy: checked,
      marketing: checked,
    });
  };

  const handleAgreementChange = (key: keyof typeof agreements, checked: boolean) => {
    const next = { ...agreements, [key]: checked };
    setAgreements(next);
    setAgreeAll(next.terms && next.privacy && next.marketing);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setIsLoading(true);

    try {
      const response = await axios.post(`${BACKEND_BASE_URL}/api/users/login`, {
        email: userId,
        password: password,
      });

      if (response.status === 200) {
        const { token, email, name, nickname, role } = response.data;
        const matchedType = role === "AGENT" || userType === "agent" ? "agent" : "user";
        login(matchedType, token || "mock-jwt-token", { email, name, nickname });
        onClose();
        if (matchedType === "agent") {
          navigate("/agent");
        } else {
          navigate("/");
        }
      }
    } catch (err: any) {
      console.error("로그인 시도 실패:", err);
      setErrorMsg(err.response?.data?.message || "아이디 또는 비밀번호가 일치하지 않습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = async () => {
    setErrorMsg("");
    setSuccessMsg("");
    setIsLoading(true);

    const requestData = {
      email: userId,
      password: password,
      name: name,
      phone: phone,
      nickname: nickname || name,
      usagePurpose: userType === "agent" ? "LANDLORD" : "BUYER",
      ...(userType === "agent" && {
        agentLicense,
        agentName,
        agentAddress,
        agentPhone,
      }),
    };

    try {
      const endpoint = userType === "agent" ? "/api/users/join-agent" : "/api/users/join";
      const response = await axios.post(`${BACKEND_BASE_URL}${endpoint}`, requestData);

      if (response.status === 200 || response.status === 201) {
        setCurrentStep("success");
      }
    } catch (err: any) {
      console.error("회원가입 요청 에러:", err);
      setErrorMsg(err.response?.data?.message || "회원가입 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = async () => {
    setErrorMsg("");
    setSuccessMsg("");
    const curIdx = steps.indexOf(currentStep);

    if (currentStep === "account") {
      if (!userId.includes("@")) {
        setErrorMsg("올바른 이메일 형식을 입력해 주세요.");
        return;
      }
      if (password.length < 6) {
        setErrorMsg("비밀번호는 최소 6자 이상이어야 합니다.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("비밀번호가 서로 일치하지 않습니다.");
        return;
      }
    }

    if (currentStep === "personal") {
      if (!name || !phone) {
        setErrorMsg("이름과 휴대폰 번호는 필수 입력 항목입니다.");
        return;
      }
    }

    if (currentStep === "agent" && userType === "agent") {
      if (!agentLicense || !agentName || !agentAddress || !agentPhone) {
        setErrorMsg("모든 중개사 등록 정보를 빠짐없이 입력해 주세요.");
        return;
      }
    }

    if (currentStep === "terms") {
      if (!agreements.terms || !agreements.privacy) {
        setErrorMsg("필수 약관 동의가 필요합니다.");
        return;
      }
    }

    if (currentStep === "verify") {
      if (!isSentCode) {
        setErrorMsg("인증번호를 발송해 주세요.");
        return;
      }
      if (verificationCode !== "123456") { 
        setErrorMsg("인증번호가 일치하지 않습니다. (테스트 번호: 123456)");
        return;
      }
      
      await handleRegisterSubmit();
      return; 
    }

    if (curIdx < steps.length - 1) {
      setCurrentStep(steps[curIdx + 1]);
    }
  };

  const handlePrev = () => {
    setErrorMsg("");
    setSuccessMsg("");
    const curIdx = steps.indexOf(currentStep);
    if (curIdx > 0) {
      setCurrentStep(steps[curIdx - 1]);
    }
  };

  const handleComplete = () => {
    login(userType, "new-user-token", { email: userId, name, nickname });
    onClose();
    if (userType === "agent") {
      navigate("/agent");
    } else {
      navigate("/");
    }
  };

  const sendVerificationCode = () => {
    setIsVerifying(true);
    setErrorMsg("");
    setSuccessMsg("");
    setTimeout(() => {
      setIsVerifying(false);
      setIsSentCode(true);
      setSuccessMsg("인증번호가 전송되었습니다! (인증번호: 123456)");
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-slate-50">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              {mode === "login" ? "홈즈 로그인" : "홈즈 회원가입"}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              {mode === "login" ? "다시 오신 것을 환영합니다!" : "공정하고 투명한 부동산 거래의 시작"}
            </p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {errorMsg && (
            <div className="mb-4 p-4 bg-red-50 rounded-2xl flex items-start gap-3 text-red-600 text-sm border border-red-100">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-4 bg-emerald-50 rounded-2xl flex items-start gap-3 text-emerald-700 text-sm border border-emerald-100">
              <Check className="shrink-0 mt-0.5 text-emerald-600" size={18} />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === "login" ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1.5">이메일 주소</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="email"
                    required
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="example@holmes.com"
                    className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1.5">비밀번호</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="비밀번호 입력"
                    className="w-full h-12 pl-12 pr-12 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setUserType("user")}
                  className={`h-11 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 border transition-all ${
                    userType === "user"
                      ? "bg-blue-50 text-blue-600 border-blue-200 shadow-sm"
                      : "bg-white text-slate-500 border-slate-150 hover:bg-slate-50"
                  }`}
                >
                  <User size={16} />
                  일반 사용자
                </button>
                <button
                  type="button"
                  onClick={() => setUserType("agent")}
                  className={`h-11 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 border transition-all ${
                    userType === "agent"
                      ? "bg-blue-50 text-blue-600 border-blue-200 shadow-sm"
                      : "bg-white text-slate-500 border-slate-150 hover:bg-slate-50"
                  }`}
                >
                  <Building2 size={16} />
                  공인중개사
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-13 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-base transition-colors shadow-lg shadow-blue-200 mt-6 flex items-center justify-center"
              >
                {isLoading ? "로그인 중..." : "로그인"}
              </button>

              <div className="text-center pt-4 border-t border-slate-100 mt-6">
                <span className="text-slate-400 text-xs">아직 홈즈 계정이 없으신가요? </span>
                <button
                  type="button"
                  onClick={() => { setMode("register"); setCurrentStep("type"); setErrorMsg(""); }}
                  className="text-blue-600 hover:underline text-xs font-bold"
                >
                  회원가입 하기
                </button>
              </div>
            </form>
          ) : (
            <div>
              {currentStep !== "success" && <ProgressBar steps={steps} current={currentStep} />}

              {currentStep === "type" && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-slate-800 text-center mb-2">가입하실 회원 유형을 선택해 주세요</h2>
                  <div className="grid grid-cols-1 gap-3">
                    <button
                      onClick={() => { setUserType("user"); setCurrentStep("account"); }}
                      className="group p-5 bg-slate-50 hover:bg-blue-50/50 border border-slate-100 hover:border-blue-200 rounded-2xl flex items-center gap-4 text-left transition-all"
                    >
                      <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <User size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-800 group-hover:text-blue-700 transition-colors">일반 사용자</h3>
                        <p className="text-xs text-slate-400 mt-1">집을 구하고 싶거나 내놓고 싶은 개인 회원</p>
                      </div>
                      <ChevronRight className="text-slate-300" size={18} />
                    </button>

                    <button
                      onClick={() => { setUserType("agent"); setCurrentStep("account"); }}
                      className="group p-5 bg-slate-50 hover:bg-blue-50/50 border border-slate-100 hover:border-blue-200 rounded-2xl flex items-center gap-4 text-left transition-all"
                    >
                      <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <Building2 size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">공인중개사</h3>
                        <p className="text-xs text-slate-400 mt-1">매물을 관리하고 수수료 비딩에 참여할 중개 회원</p>
                      </div>
                      <ChevronRight className="text-slate-300" size={18} />
                    </button>
                  </div>
                </div>
              )}

              {currentStep === "account" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">이메일 주소 (ID)</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="email"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        placeholder="이메일을 입력해 주세요"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">비밀번호 설정</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type={showPw ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="최소 6자 이상 입력"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">비밀번호 확인</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type={showPw ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="비밀번호 재입력"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === "personal" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">실명 입력</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="실명을 입력하세요"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">휴대폰 번호</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010-XXXX-XXXX"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">닉네임 (선택)</label>
                    <div className="relative">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="사용할 별명"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === "agent" && userType === "agent" && (
                <div className="space-y-4">
                  <div className="p-4 bg-amber-50 rounded-2xl flex items-start gap-3 border border-amber-100 text-xs text-amber-800">
                    <ShieldCheck size={16} className="shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">중개회원 심사 안내</p>
                      <p className="mt-0.5">허위 정보로 가입할 시 공인중개사법에 의거하여 이용 정지 및 페널티가 부여될 수 있습니다.</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">중개사무소 등록번호</label>
                    <div className="relative">
                      <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        value={agentLicense}
                        onChange={(e) => setAgentLicense(e.target.value)}
                        placeholder="등록번호 제 XXXXX호"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">상호명</label>
                    <div className="relative">
                      <Landmark className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        value={agentName}
                        onChange={(e) => setAgentName(e.target.value)}
                        placeholder="ㅇㅇ부동산 공인중개사무소"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">소재지 주소</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        value={agentAddress}
                        onChange={(e) => setAgentAddress(e.target.value)}
                        placeholder="사무소 도로명 주소"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1.5">대표전화</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="tel"
                        value={agentPhone}
                        onChange={(e) => setAgentPhone(e.target.value)}
                        placeholder="02-XXX-XXXX"
                        className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === "terms" && (
                <div className="space-y-4">
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <label className="flex items-center gap-3 cursor-pointer pb-4 border-b border-slate-200">
                      <input
                        type="checkbox"
                        checked={agreeAll}
                        onChange={(e) => handleAgreeAll(e.target.checked)}
                        className="w-5 h-5 accent-blue-600 rounded-md"
                      />
                      <span className="font-bold text-slate-800 text-sm">이용약관 전체동의</span>
                    </label>

                    <div className="space-y-3 pt-4">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={agreements.terms}
                            onChange={(e) => handleAgreementChange("terms", e.target.checked)}
                            className="w-4 h-4 accent-blue-600 rounded-md"
                          />
                          <span className="text-slate-600 text-sm">홈즈 이용약관 동의 <span className="text-blue-600">(필수)</span></span>
                        </div>
                        <ChevronRight size={16} className="text-slate-400" />
                      </label>

                      <label className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={agreements.privacy}
                            onChange={(e) => handleAgreementChange("privacy", e.target.checked)}
                            className="w-4 h-4 accent-blue-600 rounded-md"
                          />
                          <span className="text-slate-600 text-sm">개인정보 수집 및 이용 동의 <span className="text-blue-600">(필수)</span></span>
                        </div>
                        <ChevronRight size={16} className="text-slate-400" />
                      </label>

                      <label className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={agreements.marketing}
                            onChange={(e) => handleAgreementChange("marketing", e.target.checked)}
                            className="w-4 h-4 accent-blue-600 rounded-md"
                          />
                          <span className="text-slate-600 text-sm">마케팅 혜택 및 정보 알림 수신 동의 (선택)</span>
                        </div>
                        <ChevronRight size={16} className="text-slate-400" />
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === "verify" && (
                <div className="space-y-4">
                  <div className="text-center py-4">
                    <ShieldCheck size={48} className="mx-auto text-blue-600 mb-3" />
                    <h3 className="font-bold text-slate-800">휴대폰 본인인증</h3>
                    <p className="text-xs text-slate-400 mt-1">안전한 서비스 가동을 위해 번호인증을 진행합니다.</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        disabled
                        value={phone}
                        className="w-full h-12 pl-12 pr-4 bg-slate-100 border border-slate-150 rounded-xl text-slate-500 focus:outline-none text-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={sendVerificationCode}
                      disabled={isVerifying}
                      className="h-12 px-5 bg-slate-800 hover:bg-slate-900 disabled:bg-slate-300 text-white font-semibold text-sm rounded-xl transition-all shadow-sm"
                    >
                      {isVerifying ? "전송 중..." : isSentCode ? "재전송" : "인증번호 발송"}
                    </button>
                  </div>

                  {isSentCode && (
                    <div className="animate-fade-in space-y-2">
                      <label className="block text-xs font-semibold text-slate-500">인증번호 6자리 입력</label>
                      <input
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        placeholder="XXXXXX"
                        maxLength={6}
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-100 focus:border-blue-500 rounded-xl text-center font-mono font-bold text-lg focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

              {currentStep === "success" && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="text-blue-600" size={36} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">가입 성공을 축하합니다!</h2>
                  <p className="text-sm text-slate-600 mb-4">
                    <span className="font-bold text-blue-600">{name}</span>님, 환영합니다 🎉
                  </p>
                  <p className="text-sm text-slate-400 mb-8">
                    {userType === "agent" ? "공인중개사" : "일반 사용자"}로 가입되었습니다.<br />이제 모든 서비스를 이용하실 수 있어요.
                  </p>
                  <div className="bg-slate-50 rounded-xl p-4 text-left mb-6 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">아이디</span>
                      <span className="font-medium text-slate-800">{userId}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">이름</span>
                      <span className="font-medium text-slate-800">{name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">계정 유형</span>
                      <span className="font-medium text-blue-600">{userType === "agent" ? "공인중개사" : "일반 사용자"}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleComplete}
                    className="w-full h-13 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-base transition-colors shadow-lg shadow-blue-200"
                  >
                    시작하기 →
                  </button>
                </div>
              )}

              {currentStep !== "success" && currentStep !== "type" && (
                <div className="flex gap-3 mt-8 pt-4 border-t border-slate-50">
                  <button
                    onClick={handlePrev}
                    className="flex-1 h-12 border border-slate-150 hover:bg-slate-50 rounded-xl font-bold text-slate-500 flex items-center justify-center gap-2 transition-all"
                  >
                    <ChevronLeft size={18} />
                    이전
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={isLoading}
                    className="flex-1 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-100"
                  >
                    {isLoading ? "로딩 중..." : currentStep === "verify" ? "가입 완료" : "다음"}
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}

              {currentStep !== "success" && (
                <div className="text-center pt-4 mt-6 border-t border-slate-50">
                  <span className="text-slate-400 text-xs">이미 홈즈 계정이 있으신가요? </span>
                  <button
                    onClick={() => { setMode("login"); setErrorMsg(""); }}
                    className="text-blue-600 hover:underline text-xs font-bold"
                  >
                    로그인 하러 가기
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   [중요] Canvas 프리뷰 가상 러너 붕괴 차단을 위한 디폴트 내보내기 래퍼 세팅 (Preview Wrapper)
   ========================================================================== */
export default function AuthModalPreviewWrapper(props: any) {
  return (
    <MemoryRouter>
      <AuthProvider>
        <AuthModal isOpen={true} onClose={() => {}} {...props} />
      </AuthProvider>
    </MemoryRouter>
  );
}