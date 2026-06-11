import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ChevronLeft, Camera, X } from "lucide-react";

export function ListPropertyPhotos() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevState = location.state || {};

  const [photos, setPhotos] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPhotos = Array.from(files).map((file) => URL.createObjectURL(file));
      setPhotos([...photos, ...newPhotos]);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const canProceed = photos.length > 0;

  const handleNext = () => {
    if (canProceed) {
      navigate("/list-property/price", {
        state: {
          ...prevState,
          photos,
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/list-property/options" className="p-2 -ml-2 text-slate-600">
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
            <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
          </div>
          <p className="text-sm text-slate-500">4 / 9 단계</p>
        </div>

        {/* Photo Upload */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            매물 사진을 올려주세요
          </h2>
          <p className="text-slate-600 mb-6">
            좋은 사진일수록 더 많은 관심을 받아요 (최소 1장)
          </p>

          {/* Upload Button */}
          <label className="block mb-6 cursor-pointer">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="aspect-video w-full bg-white rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-600 transition-colors flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Camera size={32} className="text-blue-600" />
              </div>
              <p className="font-bold text-slate-900 mb-1">사진 추가하기</p>
              <p className="text-sm text-slate-500">클릭하여 사진을 선택하세요</p>
            </div>
          </label>

          {/* Photo Grid */}
          {photos.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold text-slate-900">
                  {photos.length}장의 사진
                </p>
                <p className="text-xs text-slate-500">첫 번째 사진이 대표 사진이 됩니다</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {photos.map((photo, index) => (
                  <div key={index} className="relative group aspect-square">
                    <img
                      src={photo}
                      alt={`매물 사진 ${index + 1}`}
                      className="w-full h-full object-cover rounded-xl"
                    />
                    {index === 0 && (
                      <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
                        대표
                      </div>
                    )}
                    <button
                      onClick={() => removePhoto(index)}
                      className="absolute top-2 right-2 w-7 h-7 bg-slate-900/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={16} className="text-white" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-100 rounded-xl">
          <p className="text-sm text-slate-600 mb-2">
            💡 <span className="font-bold">좋은 사진 찍는 법</span>
          </p>
          <ul className="text-sm text-slate-600 space-y-1 ml-4 list-disc">
            <li>밝은 시간대에 촬영하세요</li>
            <li>방 전체가 보이도록 넓게 찍어주세요</li>
            <li>거실, 침실, 화장실, 주방 등을 골고루 촬영하세요</li>
          </ul>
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
