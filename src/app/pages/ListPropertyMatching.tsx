import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { Sparkles, CheckCircle2 } from "lucide-react";

export function ListPropertyMatching() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevState = location.state || {};

  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "매물 정보 분석 중...",
    "주변 중개사 검색 중...",
    "중개사 프로필 확인 중...",
    "AI 매칭 점수 계산 중...",
    "최적 중개사 선정 완료!"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const stepIndex = Math.floor(progress / 20);
    setCurrentStep(Math.min(stepIndex, steps.length - 1));

    if (progress >= 100) {
      setTimeout(() => {
        navigate("/list-property/agents", {
          state: prevState
        });
      }, 1000);
    }
  }, [progress, navigate, prevState]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center animate-pulse">
            <Sparkles size={40} className="text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-slate-900 mb-3">
          AI 중개사 매칭 중
        </h1>
        <p className="text-center text-slate-600 mb-12">
          매물에 최적화된 중개사를 찾고 있어요
        </p>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center text-sm font-bold text-blue-600">
            {progress}%
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;

            return (
              <div
                key={index}
                className={`
                  flex items-center gap-3 p-4 rounded-xl transition-all duration-300
                  ${isCurrent ? "bg-blue-50 border-2 border-blue-200" : "bg-white border border-slate-200"}
                  ${isCompleted ? "opacity-60" : "opacity-100"}
                `}
              >
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all
                    ${isCompleted
                      ? "bg-green-500"
                      : isCurrent
                      ? "bg-blue-600"
                      : "bg-slate-200"
                    }
                  `}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={18} className="text-white" />
                  ) : (
                    <span className={`text-sm font-bold ${isCurrent ? "text-white" : "text-slate-400"}`}>
                      {index + 1}
                    </span>
                  )}
                </div>
                <p
                  className={`
                    text-sm font-medium transition-colors
                    ${isCurrent ? "text-blue-700" : isCompleted ? "text-slate-500" : "text-slate-400"}
                  `}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>

        {/* Info */}
        <div className="mt-8 p-4 bg-slate-100 rounded-xl">
          <p className="text-sm text-slate-600 text-center">
            잠시만 기다려주세요.<br />
            최적의 중개사를 찾고 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
}
