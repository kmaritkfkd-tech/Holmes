import { useState } from "react";
import { Link } from "react-router";
import { MapPin, TrendingUp, MessageCircle, DollarSign, Bell, CheckCircle2, Clock } from "lucide-react";
import { CommissionWheelModal } from "../components/CommissionWheelModal";

export function AgentHome() {
  const [wheelOpen, setWheelOpen] = useState(false);
  const [wheelListingId, setWheelListingId] = useState<string | undefined>(undefined);

  const openWheel = (listingId?: string) => {
    setWheelListingId(listingId);
    setWheelOpen(true);
  };

  // Mock data for agent listings
  const newListings = [
    {
      id: "1",
      address: "서울시 강남구 역삼동",
      type: "월세",
      deposit: 1000,
      monthly: 80,
      distance: "250m",
      status: "new",
      proposedFee: "0.4%",
      timeLeft: "2시간"
    },
    {
      id: "2",
      address: "서울시 서초구 방배동",
      type: "전세",
      deposit: 25000,
      distance: "180m",
      status: "new",
      proposedFee: "0.35%",
      timeLeft: "5시간"
    },
    {
      id: "3",
      address: "서울시 마포구 연남동",
      type: "월세",
      deposit: 2000,
      monthly: 120,
      distance: "420m",
      status: "pending",
      proposedFee: "협의 중",
      timeLeft: "12시간"
    },
  ];

  const myStats = {
    monthlyDeals: 12,
    avgFee: "0.38%",
    rating: 4.8,
    reviews: 156
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white pt-12 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            중개사 대시보드
          </h1>
          <p className="text-blue-100 mb-8">
            내 권역의 새로운 매물과 수수료 제안을 확인하세요
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <p className="text-blue-200 text-sm mb-1">이번 달 거래</p>
              <p className="text-2xl font-bold">{myStats.monthlyDeals}건</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <p className="text-blue-200 text-sm mb-1">평균 수수료</p>
              <p className="text-2xl font-bold">{myStats.avgFee}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <p className="text-blue-200 text-sm mb-1">평점</p>
              <p className="text-2xl font-bold">{myStats.rating}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <p className="text-blue-200 text-sm mb-1">리뷰</p>
              <p className="text-2xl font-bold">{myStats.reviews}</p>
            </div>
          </div>
        </div>
      </section>

      {/* New Listings in My Area */}
      <section className="max-w-4xl mx-auto px-4 mt-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">내 권역 신규 매물</h2>
            <p className="text-slate-500 mt-1">거리 순으로 정렬된 매물입니다</p>
          </div>
          <button className="text-sm font-bold text-blue-600 hover:text-blue-700">
            전체보기
          </button>
        </div>

        <div className="space-y-4">
          {newListings.map((listing) => (
            <div
              key={listing.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {listing.status === "new" && (
                      <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
                        NEW
                      </span>
                    )}
                    <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded">
                      {listing.type}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">
                    {listing.address}
                  </h3>
                  <p className="text-slate-600">
                    {listing.type === "전세"
                      ? `전세 ${listing.deposit}만원`
                      : `월세 ${listing.deposit}/${listing.monthly}`
                    }
                  </p>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1 text-slate-500 text-sm mb-2">
                    <MapPin size={14} />
                    <span>{listing.distance}</span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-600 text-sm font-medium">
                    <Clock size={14} />
                    <span>{listing.timeLeft} 남음</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <DollarSign size={18} className="text-green-600" />
                  <span className="text-sm text-slate-600">제안 수수료:</span>
                  <span className="font-bold text-green-600">{listing.proposedFee}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => openWheel(listing.id)}
                    className="h-10 px-4 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    <MessageCircle size={16} className="inline mr-1" />
                    수수료 제안
                  </button>
                  <Link
                    to="/agent/bid/1"
                    className="h-10 px-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    리포트 제출
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="max-w-4xl mx-auto px-4 mt-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">빠른 메뉴</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/agent/listings"
            className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all text-center group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors">
              <TrendingUp size={24} className="text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <p className="font-bold text-slate-900">내 매물</p>
          </Link>

          <button
            onClick={() => openWheel(undefined)}
            className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all text-center group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors">
              <MessageCircle size={24} className="text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <p className="font-bold text-slate-900">채팅</p>
          </button>

          <Link
            to="/agent/stats"
            className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all text-center group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors">
              <CheckCircle2 size={24} className="text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <p className="font-bold text-slate-900">거래 현황</p>
          </Link>

          <Link
            to="/agent/notifications"
            className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all text-center group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors">
              <Bell size={24} className="text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <p className="font-bold text-slate-900">알림</p>
          </Link>
        </div>
      </section>

      <CommissionWheelModal
        open={wheelOpen}
        onClose={() => setWheelOpen(false)}
        listingId={wheelListingId}
      />
    </div>
  );
}