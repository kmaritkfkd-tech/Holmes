import { useState, useEffect, useRef } from "react";
import { X, TrendingDown, Send, AlertCircle, CheckCircle2 } from "lucide-react";

const LISTINGS: Record<string, { address: string; type: string; maxFee: number }> = {
  "1": { address: "서울시 강남구 역삼동", type: "월세 1000/80", maxFee: 0.5 },
  "2": { address: "서울시 서초구 방배동", type: "전세 25,000만원", maxFee: 0.4 },
  "3": { address: "서울시 마포구 연남동", type: "월세 2000/120", maxFee: 0.5 },
  default: { address: "서울시 강남구 역삼동", type: "월세 1000/80", maxFee: 0.5 },
};

interface CommissionWheelModalProps {
  open: boolean;
  onClose: () => void;
  listingId?: string;
}

export function CommissionWheelModal({ open, onClose, listingId }: CommissionWheelModalProps) {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const listing = listingId ? (LISTINGS[listingId] ?? LISTINGS.default) : LISTINGS.default;

  const fee = parseFloat(value);
  const hasValue = value !== "" && !isNaN(fee);
  const isValid = hasValue && fee > 0 && fee <= listing.maxFee;
  const isOverLimit = hasValue && fee > listing.maxFee;

  useEffect(() => {
    if (open) {
      setValue("");
      setSubmitted(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Allow numbers and one decimal point, max 4 chars like "0.50"
    if (/^\d*\.?\d{0,2}$/.test(raw)) {
      setValue(raw);
    }
  };

  const handleSubmit = () => {
    if (!isValid || submitted) return;
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1400);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div
        className="relative w-full md:max-w-md bg-white rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
              <TrendingDown size={17} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-lg leading-tight">수수료 제안</p>
              <p className="text-blue-200 text-xs mt-0.5">희망 수수료율을 입력하세요</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Property Info */}
        <div className="px-5 py-3 bg-blue-50 border-b border-blue-100">
          <p className="text-xs text-blue-500 font-medium mb-0.5">관련 매물</p>
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-800">
              {listing.type} · {listing.address}
            </p>
            <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-medium whitespace-nowrap ml-2">
              상한 {listing.maxFee}%
            </span>
          </div>
        </div>

        {/* Input Section */}
        <div className="px-5 py-8">
          <label className="block text-xs font-semibold text-slate-500 mb-3 tracking-widest uppercase">
            희망 수수료율
          </label>

          {/* Large input */}
          <div className={`
            flex items-center gap-2 rounded-2xl border-2 px-5 transition-colors
            ${isOverLimit
              ? "border-red-400 bg-red-50"
              : hasValue && isValid
                ? "border-blue-500 bg-blue-50"
                : "border-slate-200 bg-slate-50 focus-within:border-blue-400 focus-within:bg-white"
            }
          `}>
            <input
              ref={inputRef}
              type="text"
              inputMode="decimal"
              value={value}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="0.35"
              className="flex-1 h-16 bg-transparent outline-none text-slate-900 placeholder-slate-300"
              style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.02em" }}
            />
            <span
              className="font-bold text-slate-400 flex-shrink-0"
              style={{ fontSize: 28, fontWeight: 700 }}
            >
              %
            </span>
          </div>

          {/* Quick presets */}
          <div className="flex gap-2 mt-4">
            {["0.2", "0.3", "0.35", "0.4"].map(preset => (
              <button
                key={preset}
                onClick={() => setValue(preset)}
                className={`
                  flex-1 py-2 rounded-xl text-sm font-bold border transition-all
                  ${value === preset
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600"
                  }
                `}
              >
                {preset}%
              </button>
            ))}
          </div>
        </div>

        {/* Validation */}
        <div className="px-5 pb-4">
          {!hasValue ? (
            <div className="flex items-center gap-2 text-slate-400 text-sm px-1">
              <AlertCircle size={15} />
              <span>법정 상한은 {listing.maxFee}%입니다</span>
            </div>
          ) : isOverLimit ? (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 px-4 py-2.5 rounded-xl border border-red-100">
              <AlertCircle size={15} className="flex-shrink-0" />
              <span>법정 상한({listing.maxFee}%)을 초과했습니다</span>
            </div>
          ) : fee <= 0 ? (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 px-4 py-2.5 rounded-xl border border-red-100">
              <AlertCircle size={15} className="flex-shrink-0" />
              <span>0%보다 높게 입력해주세요</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-blue-700 text-sm bg-blue-50 px-4 py-2.5 rounded-xl border border-blue-100">
              <CheckCircle2 size={15} className="flex-shrink-0" />
              <span>유효한 수수료입니다.</span>
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="px-5 pb-8">
          <button
            onClick={handleSubmit}
            disabled={!isValid || submitted}
            className={`
              w-full h-14 rounded-2xl font-bold text-lg flex items-center justify-center gap-2.5
              transition-all duration-200 active:scale-[0.98]
              ${submitted
                ? "bg-green-500 text-white shadow-lg shadow-green-200"
                : isValid
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }
            `}
          >
            {submitted ? (
              <>
                <CheckCircle2 size={20} />
                제안 완료!
              </>
            ) : (
              <>
                <Send size={18} />
                {isValid ? `${fee.toFixed(2)}% 제안 제출하기` : "제안 제출하기"}
              </>
            )}
          </button>
          <p className="text-[11px] text-center text-slate-400 mt-2.5">
            경매 종료 전까지 여러 번 수정할 수 있습니다
          </p>
        </div>
      </div>
    </div>
  );
}
