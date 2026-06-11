import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, Building2, Home as HomeIcon, Briefcase, Building } from "lucide-react";

export function ListPropertyStart() {
  const navigate = useNavigate();
  const [selectedPriceType, setSelectedPriceType] = useState<string>("");
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>("");

  const priceTypes = [
    { value: "전세", label: "전세" },
    { value: "매매", label: "매매" },
    { value: "월세", label: "월세" },
  ];

  const propertyTypes = [
    { value: "아파트", label: "아파트", icon: Building2 },
    { value: "빌라", label: "빌라", icon: HomeIcon },
    { value: "주택", label: "주택", icon: Building },
    { value: "오피스텔", label: "오피스텔", icon: Briefcase },
  ];

  const canProceed = selectedPriceType && selectedPropertyType;

  const handleNext = () => {
    if (canProceed) {
      navigate("/list-property/address", {
        state: { priceType: selectedPriceType, propertyType: selectedPropertyType }
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="p-2 -ml-2 text-slate-600">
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
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
          </div>
          <p className="text-sm text-slate-500">1 / 9 단계</p>
        </div>

        {/* Transaction Type Selection */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            어떤 거래 방식인가요?
          </h2>
          <p className="text-slate-600 mb-6">매물의 거래 유형을 선택해주세요</p>

          <div className="grid grid-cols-3 gap-3">
            {priceTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedPriceType(type.value)}
                className={`
                  h-16 rounded-xl border-2 transition-all font-medium
                  ${selectedPriceType === type.value
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }
                `}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Property Type Selection */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            어떤 종류의 부동산인가요?
          </h2>
          <p className="text-slate-600 mb-6">매물의 부동산 유형을 선택해주세요</p>

          <div className="grid grid-cols-2 gap-4">
            {propertyTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.value}
                  onClick={() => setSelectedPropertyType(type.value)}
                  className={`
                    p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3
                    ${selectedPropertyType === type.value
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                    }
                  `}
                >
                  <Icon
                    size={40}
                    className={selectedPropertyType === type.value ? "text-blue-600" : "text-slate-400"}
                  />
                  <span className={`font-medium ${selectedPropertyType === type.value ? "text-blue-700" : "text-slate-700"}`}>
                    {type.label}
                  </span>
                </button>
              );
            })}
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
