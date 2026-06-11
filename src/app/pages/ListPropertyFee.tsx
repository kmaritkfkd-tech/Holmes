import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ChevronLeft, Info } from "lucide-react";

export function ListPropertyFee() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevState = location.state || {};

  const [desiredFee, setDesiredFee] = useState("");

  // Calculate standard fee based on price type
  const calculateStandardFee = () => {
    const { priceType, deposit, monthly, price } = prevState;

    if (priceType === "매매" && price) {
      // 매매: 거래금액의 0.4~0.9%
      const amount = Number(price) * 10000;
      if (amount < 50000000) return "0.6%";
      if (amount < 200000000) return "0.5%";
      return "0.4%";
    } else {
      // 전세/월세: 보증금+월세*100의 0.3~0.8%
      const amount = (Number(deposit || 0) + Number(monthly || 0) * 100) * 10000;
      if (amount < 50000000) return "0.5%";
      if (amount < 100000000) return "0.4%";
      return "0.3%";
    }
  };

  const standardFee = calculateStandardFee();

  const handleNext = () => {
    navigate("/list-property/matching", {
      state: {
        ...prevState,
        desiredFee: desiredFee || standardFee,
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/list-property/price" className="p-2 -ml-2 text-slate-600">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="font-bold text-slate-900">방 내놓기</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
          </div>
          <p className="text-sm text-slate-500">6 / 9 단계</p>
        </div>

        {/* Standard Fee Info */}
        <div className="mb-8 bg-blue-50 rounded-2xl p-6 border border-blue-100">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
              <Info size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-1">법정 중개 수수료</h3>
              <p className="text-sm text-blue-700">
                현재 매물의 법정 상한 수수료는 <span className="font-bold">{standardFee}</span>입니다
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 text-sm text-slate-600">
            <p className="mb-2 font-medium">💡 수수료 계산 기준</p>
            <ul className="space-y-1 ml-4 list-disc text-xs">
              <li>5천만원 미만: 0.6% 이하</li>
              <li>5천만~2억원: 0.5% 이하</li>
              <li>2억~6억원: 0.4% 이하</li>
              <li>6억~12억원: 0.5% 이하</li>
              <li>12억원 이상: 0.6% 이하</li>
            </ul>
          </div>
        </div>

        {/* Fee Input */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            희망 중개 수수료를 입력하세요
          </h2>
          <p className="text-slate-600 mb-6">
            입력하지 않으면 법정 수수료가 적용됩니다
          </p>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              희망 수수료 (선택)
            </label>
            <div className="relative">
              <input
                type="text"
                value={desiredFee}
                onChange={(e) => setDesiredFee(e.target.value)}
                placeholder={`예) ${standardFee} 또는 협의 가능`}
                className="w-full h-14 px-4 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg"
              />
            </div>
            <p className="mt-2 text-sm text-slate-500">
              중개인과의 협상을 통해 수수료를 조정할 수 있습니다
            </p>
          </div>
        </div>

        <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
          <p className="text-sm text-amber-900">
            <span className="font-bold">참고:</span> 중개 수수료는 중개사와 협의하여 조정할 수 있습니다.
            다음 단계에서 여러 중개사의 제안을 비교하고 협상할 수 있어요!
          </p>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={handleNext}
            className="w-full h-14 rounded-xl font-bold text-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-[0.98]"
          >
            중개사 매칭 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}
