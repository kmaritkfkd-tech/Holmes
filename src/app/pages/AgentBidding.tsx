import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, Clock, TrendingDown, Send, AlertCircle } from "lucide-react";

export function AgentBidding() {
  const navigate = useNavigate();
  const [myBid, setMyBid] = useState("");
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours in seconds
  const [currentBids, setCurrentBids] = useState([
    { agentName: "믿음 부동산", fee: "0.35%", time: "5분 전", isMe: false },
    { agentName: "프라임 공인중개사", fee: "0.38%", time: "12분 전", isMe: false },
    { agentName: "스타 부동산", fee: "0.4%", time: "25분 전", isMe: false },
  ]);

  const lowestBid = Math.min(...currentBids.map(b => parseFloat(b.fee)));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmitBid = () => {
    if (myBid && parseFloat(myBid) > 0) {
      setCurrentBids([
        { agentName: "AI방 공인중개사사무소 (나)", fee: `${myBid}%`, time: "방금", isMe: true },
        ...currentBids.filter(b => !b.isMe)
      ]);
      setMyBid("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/agent" className="p-2 -ml-2 text-slate-600">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="font-bold text-slate-900">수수료 경매</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Timer */}
        <div className="mb-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-600 font-medium mb-1">경매 종료까지</p>
              <div className="flex items-center gap-2">
                <Clock size={24} className="text-red-600" />
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-600 mb-1">현재 최저 수수료</p>
              <p className="text-2xl font-bold text-green-600">{lowestBid}%</p>
            </div>
          </div>
        </div>

        {/* Property Info */}
        <div className="mb-8 bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="font-bold text-lg text-slate-900 mb-4">매물 정보</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">주소</span>
              <span className="font-medium text-slate-900">서울시 강남구 역삼동</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">거래 유형</span>
              <span className="font-medium text-slate-900">월세 1000/80</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">거리</span>
              <span className="font-medium text-slate-900">250m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">법정 상한 수수료</span>
              <span className="font-medium text-blue-600">0.5%</span>
            </div>
          </div>
        </div>

        {/* Current Bids */}
        <div className="mb-8">
          <h2 className="font-bold text-lg text-slate-900 mb-4">현재 제안 현황</h2>
          <div className="space-y-3">
            {currentBids.map((bid, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border-2 transition-all ${
                  bid.isMe
                    ? "bg-blue-50 border-blue-600"
                    : idx === 0
                    ? "bg-green-50 border-green-500"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-900 flex items-center gap-2">
                      {bid.agentName}
                      {idx === 0 && !bid.isMe && (
                        <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
                          최저가
                        </span>
                      )}
                      {bid.isMe && (
                        <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded">
                          내 제안
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{bid.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">{bid.fee}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bid Input */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <TrendingDown className="text-blue-600" size={20} />
            수수료 제안하기
          </h2>

          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              희망 수수료율
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                min="0"
                max="0.5"
                value={myBid}
                onChange={(e) => setMyBid(e.target.value)}
                placeholder="예) 0.3"
                className="w-full h-14 px-4 pr-12 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg font-bold"
              />
              <span className="absolute right-4 top-4 text-slate-500 font-medium">%</span>
            </div>
          </div>

          {parseFloat(myBid) > 0 && parseFloat(myBid) < lowestBid && (
            <div className="mb-4 p-3 bg-green-50 rounded-xl border border-green-200">
              <p className="text-sm text-green-700 flex items-center gap-2">
                <AlertCircle size={16} />
                현재 최저가보다 낮은 수수료입니다! 선택될 확률이 높습니다.
              </p>
            </div>
          )}

          <button
            onClick={handleSubmitBid}
            disabled={!myBid || parseFloat(myBid) <= 0}
            className={`
              w-full h-14 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2
              ${myBid && parseFloat(myBid) > 0
                ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }
            `}
          >
            <Send size={20} />
            제안 제출하기
          </button>

          <p className="text-xs text-slate-500 mt-3 text-center">
            제안은 경매 종료 전까지 여러 번 수정할 수 있습니다
          </p>
        </div>
      </div>
    </div>
  );
}
