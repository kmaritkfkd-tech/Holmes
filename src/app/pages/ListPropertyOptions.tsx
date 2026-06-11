import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ChevronLeft, Check } from "lucide-react";

export function ListPropertyOptions() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevState = location.state || {};

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const options = [
    "엘리베이터",
    "경비원",
    "주차 가능",
    "침대",
    "책상",
    "에어컨",
    "냉장고",
    "세탁기",
    "전자레인지",
    "인덕션 레인지",
    "가스레인지",
    "신발장",
    "옷장",
    "싱크대",
    "베란다",
    "풀옵션",
  ];

  const toggleOption = (option: string) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter((o) => o !== option));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  const handleNext = () => {
    navigate("/list-property/photos", {
      state: {
        ...prevState,
        options: selectedOptions,
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/list-property/address" className="p-2 -ml-2 text-slate-600">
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
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
          </div>
          <p className="text-sm text-slate-500">3 / 9 단계</p>
        </div>

        {/* Options Selection */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            매물의 옵션을 선택해주세요
          </h2>
          <p className="text-slate-600 mb-6">
            있는 옵션을 모두 선택하면 더 많은 관심을 받아요
          </p>

          {selectedOptions.length > 0 && (
            <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-blue-700">
                <span className="font-bold">{selectedOptions.length}개</span> 옵션 선택됨
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {options.map((option) => {
              const isSelected = selectedOptions.includes(option);
              return (
                <button
                  key={option}
                  onClick={() => toggleOption(option)}
                  className={`
                    h-14 rounded-xl border-2 transition-all font-medium relative
                    ${isSelected
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }
                  `}
                >
                  {option}
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                      <Check size={14} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 bg-slate-100 rounded-xl">
          <p className="text-sm text-slate-600">
            💡 <span className="font-bold">팁:</span> 옵션이 많을수록 임차인의 관심이 높아집니다. 정확하게 입력해주세요!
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
            다음
          </button>
        </div>
      </div>
    </div>
  );
}
