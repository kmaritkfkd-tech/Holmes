import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ChevronLeft, Calendar, Clock, CheckCircle2, Sparkles } from "lucide-react";

export function ListPropertySchedule() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevState = location.state || {};
  const { selectedAgent } = prevState;

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date;
  });

  const timeSlots = [
    "10:00", "11:00", "12:00", "13:00", "14:00",
    "15:00", "16:00", "17:00", "18:00"
  ];

  const canProceed = selectedDate && selectedTime;

  const handleComplete = () => {
    if (canProceed) {
      // In real app, save the listing and schedule
      navigate("/list-property/complete", {
        state: {
          ...prevState,
          visitDate: selectedDate,
          visitTime: selectedTime,
        }
      });
    }
  };

  const formatDate = (date: Date) => {
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    return {
      day: days[date.getDay()],
      date: date.getDate(),
      month: date.getMonth() + 1,
      full: `${date.getMonth() + 1}월 ${date.getDate()}일`
    };
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/list-property/agents" className="p-2 -ml-2 text-slate-600">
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
          <p className="text-sm text-slate-500">9 / 9 단계 - 마지막 단계입니다!</p>
        </div>

        {/* Agent Info */}
        {selectedAgent && (
          <div className="mb-8 bg-blue-50 rounded-2xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 size={24} className="text-blue-600" />
              <h3 className="font-bold text-blue-900">선택한 중개사</h3>
            </div>
            <p className="text-blue-700 font-medium">{selectedAgent.name}</p>
            <p className="text-sm text-blue-600 mt-1">{selectedAgent.phone}</p>
          </div>
        )}

        {/* Date & Time Selection */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            방문 일정을 예약하세요
          </h2>
          <p className="text-slate-600 mb-6">
            중개사가 매물을 방문할 날짜와 시간을 선택하세요
          </p>

          {/* Date Selection */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
              <Calendar size={18} />
              방문 날짜
            </label>
            <div className="grid grid-cols-7 gap-2">
              {dates.map((date) => {
                const formatted = formatDate(date);
                const dateStr = date.toISOString().split("T")[0];
                const isSelected = selectedDate === dateStr;

                return (
                  <button
                    key={dateStr}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`
                      aspect-square rounded-xl border-2 transition-all flex flex-col items-center justify-center
                      ${isSelected
                        ? "border-blue-600 bg-blue-50"
                        : "border-slate-200 bg-white hover:border-slate-300"
                      }
                    `}
                  >
                    <span className={`text-xs mb-1 ${isSelected ? "text-blue-600" : "text-slate-500"}`}>
                      {formatted.day}
                    </span>
                    <span className={`text-lg font-bold ${isSelected ? "text-blue-600" : "text-slate-900"}`}>
                      {formatted.date}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Selection */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
              <Clock size={18} />
              방문 시간
            </label>
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.map((time) => {
                const isSelected = selectedTime === time;

                return (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`
                      h-12 rounded-xl border-2 transition-all font-medium
                      ${isSelected
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                      }
                    `}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Summary */}
          {selectedDate && selectedTime && (
            <div className="p-5 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl text-white">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={20} className="text-yellow-300" />
                <h3 className="font-bold">예약 정보</h3>
              </div>
              <p className="text-blue-100 text-sm mb-2">선택하신 방문 일정</p>
              <p className="text-xl font-bold">
                {formatDate(new Date(selectedDate)).full} {selectedTime}
              </p>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-100 rounded-xl">
          <p className="text-sm text-slate-600">
            💡 <span className="font-bold">안내사항</span>
          </p>
          <ul className="text-sm text-slate-600 space-y-1 ml-4 list-disc mt-2">
            <li>방문 예약 후 중개사가 연락드립니다</li>
            <li>사전에 매물을 깨끗하게 정리해주세요</li>
            <li>일정 변경이 필요한 경우 중개사에게 연락하세요</li>
          </ul>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={handleComplete}
            disabled={!canProceed}
            className={`
              w-full h-14 rounded-xl font-bold text-lg transition-all
              ${canProceed
                ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }
            `}
          >
            방 내놓기 완료
          </button>
        </div>
      </div>
    </div>
  );
}
