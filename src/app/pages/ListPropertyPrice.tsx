import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ChevronLeft, Sparkles, TrendingUp } from "lucide-react";

export function ListPropertyPrice() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevState = location.state || {};
  const { priceType } = prevState;

  const [deposit, setDeposit] = useState("");
  const [monthly, setMonthly] = useState("");
  const [price, setPrice] = useState("");
  const [maintenanceFee, setMaintenanceFee] = useState("");

  // Mock AI-based price recommendation
  const [recommendedDeposit, setRecommendedDeposit] = useState("1000");
  const [recommendedMonthly, setRecommendedMonthly] = useState("80");
  const [recommendedPrice, setRecommendedPrice] = useState("45000");

  useEffect(() => {
    // In real app, calculate based on address, size, options, etc.
    const basePrice = Math.floor(Math.random() * 5000) + 8000;
    if (priceType === "전세") {
      setRecommendedDeposit(String(basePrice));
    } else if (priceType === "월세") {
      setRecommendedDeposit(String(Math.floor(basePrice * 0.15)));
      setRecommendedMonthly(String(Math.floor(basePrice * 0.01)));
    } else {
      setRecommendedPrice(String(basePrice * 10));
    }
  }, [priceType]);

  const applyRecommendation = () => {
    if (priceType === "전세") {
      setDeposit(recommendedDeposit);
    } else if (priceType === "월세") {
      setDeposit(recommendedDeposit);
      setMonthly(recommendedMonthly);
    } else {
      setPrice(recommendedPrice);
    }
  };

  const canProceed =
    (priceType === "전세" && deposit) ||
    (priceType === "월세" && deposit && monthly) ||
    (priceType === "매매" && price);

  const handleNext = () => {
    if (canProceed) {
      navigate("/list-property/fee", {
        state: {
          ...prevState,
          deposit: deposit || undefined,
          monthly: monthly || undefined,
          price: price || undefined,
          maintenanceFee,
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/list-property/photos" className="p-2 -ml-2 text-slate-600">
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
          <p className="text-sm text-slate-500">5 / 9 단계</p>
        </div>

        {/* AI Recommendation */}
        <div className="mb-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={20} className="text-yellow-300" />
            <h3 className="font-bold">AI 추천 가격</h3>
          </div>
          <p className="text-blue-100 text-sm mb-4">
            주변 시세와 매물 정보를 분석한 추천 가격입니다
          </p>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-4">
            {priceType === "전세" && (
              <p className="text-2xl font-bold">전세 {Number(recommendedDeposit).toLocaleString()}만원</p>
            )}
            {priceType === "월세" && (
              <p className="text-2xl font-bold">
                월세 {Number(recommendedDeposit).toLocaleString()}/{Number(recommendedMonthly).toLocaleString()}
              </p>
            )}
            {priceType === "매매" && (
              <p className="text-2xl font-bold">{(Number(recommendedPrice) / 10000).toFixed(1)}억원</p>
            )}
          </div>

          <button
            onClick={applyRecommendation}
            className="w-full h-11 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
          >
            <TrendingUp size={18} />
            추천 가격 적용하기
          </button>
        </div>

        {/* Price Input */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            희망 거래 가격을 입력해주세요
          </h2>
          <p className="text-slate-600 mb-6">실제 거래를 원하는 가격을 입력하세요</p>

          <div className="space-y-4">
            {priceType === "전세" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  전세금 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={deposit}
                    onChange={(e) => setDeposit(e.target.value)}
                    placeholder="예) 10000"
                    className="w-full h-14 px-4 pr-16 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg"
                  />
                  <span className="absolute right-4 top-4 text-slate-500 font-medium">만원</span>
                </div>
              </div>
            )}

            {priceType === "월세" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    보증금 <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={deposit}
                      onChange={(e) => setDeposit(e.target.value)}
                      placeholder="예) 1000"
                      className="w-full h-14 px-4 pr-16 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg"
                    />
                    <span className="absolute right-4 top-4 text-slate-500 font-medium">만원</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    월세 <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={monthly}
                      onChange={(e) => setMonthly(e.target.value)}
                      placeholder="예) 80"
                      className="w-full h-14 px-4 pr-16 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg"
                    />
                    <span className="absolute right-4 top-4 text-slate-500 font-medium">만원</span>
                  </div>
                </div>
              </>
            )}

            {priceType === "매매" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  매매가 <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="예) 45000"
                    className="w-full h-14 px-4 pr-16 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg"
                  />
                  <span className="absolute right-4 top-4 text-slate-500 font-medium">만원</span>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                관리비 (선택)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={maintenanceFee}
                  onChange={(e) => setMaintenanceFee(e.target.value)}
                  placeholder="예) 10"
                  className="w-full h-14 px-4 pr-16 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg"
                />
                <span className="absolute right-4 top-4 text-slate-500 font-medium">만원</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={`
              w-full h-14 rounded-xl font-bold text-lg transition-all
              ${canProceed
                ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }
            `}
          >
            다음
          </button>
        </div>
      </div>
    </div>
  );
}
