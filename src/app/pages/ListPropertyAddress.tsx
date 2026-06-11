import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ChevronLeft, MapPin, Search } from "lucide-react";

export function ListPropertyAddress() {
  const navigate = useNavigate();
  const location = useLocation();
  const { priceType, propertyType } = location.state || {};

  const [address, setAddress] = useState("");
  const [detailAddress, setDetailAddress] = useState("");
  const [floor, setFloor] = useState("");
  const [size, setSize] = useState("");

  const canProceed = address && floor && size;

  const handleNext = () => {
    if (canProceed) {
      navigate("/list-property/options", {
        state: {
          priceType,
          propertyType,
          address,
          detailAddress,
          floor,
          size,
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/list-property/start" className="p-2 -ml-2 text-slate-600">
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
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
          </div>
          <p className="text-sm text-slate-500">2 / 9 단계</p>
        </div>

        {/* Selected Info */}
        <div className="mb-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <p className="text-sm text-blue-700">
            <span className="font-bold">{priceType}</span> · <span className="font-bold">{propertyType}</span>
          </p>
        </div>

        {/* Address Input */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            매물 주소를 입력해주세요
          </h2>
          <p className="text-slate-600 mb-6">정확한 주소를 입력하면 더 많은 관심을 받아요</p>

          <div className="space-y-4">
            {/* Main Address */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                주소 <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="예) 서울시 강남구 역삼동 123-45"
                  className="w-full h-12 pl-11 pr-4 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors"
                />
                <Search className="absolute left-3.5 top-3.5 text-slate-400" size={20} />
              </div>
            </div>

            {/* Detail Address */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                상세 주소 (선택)
              </label>
              <input
                type="text"
                value={detailAddress}
                onChange={(e) => setDetailAddress(e.target.value)}
                placeholder="예) 101동 502호"
                className="w-full h-12 px-4 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors"
              />
            </div>

            {/* Floor */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                해당층 / 건물층 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={floor}
                onChange={(e) => setFloor(e.target.value)}
                placeholder="예) 5층/12층"
                className="w-full h-12 px-4 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors"
              />
            </div>

            {/* Size */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                전용면적 <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="예) 33"
                  className="w-full h-12 px-4 pr-12 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors"
                />
                <span className="absolute right-4 top-3.5 text-slate-500 font-medium">m²</span>
              </div>
            </div>
          </div>
        </div>

        {/* Map Preview Placeholder */}
        <div className="mb-6">
          <div className="aspect-video w-full bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200">
            <div className="text-center">
              <MapPin size={48} className="text-slate-400 mx-auto mb-2" />
              <p className="text-sm text-slate-500">주소를 입력하면 지도가 표시됩니다</p>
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
