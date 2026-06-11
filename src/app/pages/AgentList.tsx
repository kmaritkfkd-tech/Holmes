import { useState } from "react";
import { useParams, Link } from "react-router";
import { ChevronLeft, Star, Phone, MapPin, ShieldCheck, Award, X, Calendar as CalendarIcon, Clock } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import "react-day-picker/dist/style.css";
import { toast } from "sonner";
import { clsx } from "clsx";
import { MOCK_AGENTS } from "../data";

const TIME_SLOTS = [
  '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00'
];

export function AgentList() {
  const { id } = useParams();
  
  const [bookingAgent, setBookingAgent] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleReservation = () => {
    if (!selectedDate || !selectedTime) {
      toast.error('방문하실 날짜와 시간을 모두 선택해주세요.');
      return;
    }

    toast.success(`${bookingAgent.name}에 방문 예약이 신청되었습니다.`, {
      description: `${format(selectedDate, 'M월 d일 (E)', { locale: ko })} ${selectedTime}에 뵙겠습니다!`,
    });
    
    // Reset and close modal
    setBookingAgent(null);
    setSelectedDate(new Date());
    setSelectedTime(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 relative">
      <style>{`
        .rdp {
          --rdp-cell-size: 40px;
          --rdp-accent-color: #2563eb;
          --rdp-background-color: #eff6ff;
          margin: 0;
        }
        .rdp-day_selected, .rdp-day_selected:focus-visible, .rdp-day_selected:hover {
          background-color: var(--rdp-accent-color);
          color: white;
          font-weight: bold;
        }
        .rdp-day:hover:not(.rdp-day_selected):not([disabled]) {
          background-color: var(--rdp-background-color);
          color: var(--rdp-accent-color);
        }
        .rdp-button:focus-visible:not([disabled]) {
          outline: 2px solid var(--rdp-accent-color);
          outline-offset: 2px;
        }
      `}</style>

      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between">
        <Link to={`/property/${id}`} className="p-2 -ml-2 text-slate-600 hover:text-slate-900 transition-colors">
          <ChevronLeft size={24} />
        </Link>
        <h1 className="text-base font-bold text-slate-900 absolute left-1/2 -translate-x-1/2">
          인근 공인중개사
        </h1>
        <div className="w-10"></div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-1">거리순 추천 중개사</h2>
          <p className="text-sm text-slate-500">해당 매물과 가장 가까운 믿을 수 있는 중개사입니다.</p>
        </div>

        <div className="flex flex-col gap-4">
          {MOCK_AGENTS.map((agent) => (
            <div key={agent.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-slate-900">{agent.name}</h3>
                    {agent.isVerified && (
                      <span className="flex items-center gap-0.5 text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                        <ShieldCheck size={12} /> 안심중개
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1 font-medium text-slate-700">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      {agent.rating} ({agent.reviews})
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> 매물에서 {agent.distance}
                    </span>
                  </div>
                </div>
                {agent.isTopAgent && (
                  <div className="text-orange-500 bg-orange-50 p-2 rounded-full">
                    <Award size={20} />
                  </div>
                )}
              </div>

              <div className="flex gap-2 mb-4">
                {agent.tags.map((tag, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-md font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <button 
                  onClick={() => setBookingAgent(agent)}
                  className="flex items-center justify-center gap-2 h-11 rounded-xl bg-slate-50 text-slate-700 font-bold hover:bg-slate-100 hover:text-blue-600 transition-colors"
                >
                  <CalendarIcon size={18} /> 방문 예약
                </button>
                <button className="flex items-center justify-center gap-2 h-11 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20">
                  <Phone size={18} /> 전화 문의
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reservation Modal Overlay */}
      {bookingAgent && (
        <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div 
            className="bg-white w-full md:w-[440px] md:rounded-3xl rounded-t-3xl overflow-hidden flex flex-col max-h-[90vh] shadow-2xl animate-in slide-in-from-bottom-full md:slide-in-from-bottom-0 md:zoom-in-95 duration-300"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{bookingAgent.name} 방문 예약</h2>
                <p className="text-xs text-slate-500 mt-0.5">매물을 직접 보고 상세한 상담을 받아보세요.</p>
              </div>
              <button 
                onClick={() => setBookingAgent(null)} 
                className="p-2 -mr-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-8 scrollbar-hide">
              {/* Calendar Section */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <CalendarIcon size={18} className="text-blue-600" />
                  <h3 className="font-bold text-slate-900">날짜 선택</h3>
                  {selectedDate && (
                    <span className="ml-auto text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {format(selectedDate, 'M월 d일 (E)', { locale: ko })}
                    </span>
                  )}
                </div>
                <div className="bg-slate-50/50 border border-slate-200 rounded-2xl p-4 flex justify-center shadow-inner shadow-slate-100/50">
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={(day) => {
                      if (day) setSelectedDate(day);
                    }}
                    locale={ko}
                    disabled={{ before: new Date() }}
                    showOutsideDays={false}
                  />
                </div>
              </section>

              {/* Time Section */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={18} className="text-blue-600" />
                  <h3 className="font-bold text-slate-900">시간 선택</h3>
                  {selectedTime && (
                    <span className="ml-auto text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {selectedTime}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={clsx(
                        "h-10 rounded-lg text-sm font-medium transition-all duration-200",
                        selectedTime === time
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-105"
                          : "bg-white border border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600"
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-white sticky bottom-0 z-10">
              <button 
                onClick={handleReservation}
                className={clsx(
                  "w-full font-bold text-lg h-14 rounded-xl transition-all duration-200",
                  selectedDate && selectedTime
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 active:scale-[0.98]"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                {selectedDate && selectedTime ? '예약 신청하기' : '날짜와 시간을 선택해주세요'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}