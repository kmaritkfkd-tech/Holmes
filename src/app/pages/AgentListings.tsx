import { useState } from "react";
import { Link } from "react-router";
import {
  MapPin, Clock, TrendingUp, Eye, MessageCircle, MoreVertical,
  CheckCircle2, XCircle, AlertCircle, Home, Building2, Search, Filter,
  ChevronRight, CalendarCheck
} from "lucide-react";
import { CommissionWheelModal } from "../components/CommissionWheelModal";

type Status = "active" | "pending" | "contracted" | "closed";

interface Listing {
  id: string;
  address: string;
  detailAddress: string;
  type: "월세" | "전세" | "매매";
  deposit: number;
  monthly?: number;
  size: number; // 평
  floor: number;
  status: Status;
  views: number;
  inquiries: number;
  registeredAt: string;
  thumbnail: string;
  fee: string;
  tags: string[];
}

const MOCK_LISTINGS: Listing[] = [
  {
    id: "1",
    address: "서울시 강남구 역삼동",
    detailAddress: "역삼동 123-4 OO빌라 302호",
    type: "월세",
    deposit: 1000,
    monthly: 80,
    size: 12,
    floor: 3,
    status: "active",
    views: 142,
    inquiries: 7,
    registeredAt: "2026.05.01",
    thumbnail: "",
    fee: "0.35%",
    tags: ["풀옵션", "역세권", "반려동물 가능"],
  },
  {
    id: "2",
    address: "서울시 서초구 방배동",
    detailAddress: "방배동 456-1 방배아파트 1005호",
    type: "전세",
    deposit: 25000,
    size: 25,
    floor: 10,
    status: "pending",
    views: 89,
    inquiries: 3,
    registeredAt: "2026.05.03",
    thumbnail: "",
    fee: "0.38%",
    tags: ["아파트", "남향", "신축"],
  },
  {
    id: "3",
    address: "서울시 마포구 연남동",
    detailAddress: "연남동 789-2 연남빌딩 201호",
    type: "월세",
    deposit: 2000,
    monthly: 120,
    size: 18,
    floor: 2,
    status: "active",
    views: 203,
    inquiries: 12,
    registeredAt: "2026.04.28",
    thumbnail: "",
    fee: "0.4%",
    tags: ["오피스텔", "홍대 근처", "주차 가능"],
  },
  {
    id: "4",
    address: "서울시 성동구 성수동",
    detailAddress: "성수동 321-9 성수타워 504호",
    type: "매매",
    deposit: 85000,
    size: 30,
    floor: 5,
    status: "contracted",
    views: 311,
    inquiries: 18,
    registeredAt: "2026.04.15",
    thumbnail: "",
    fee: "0.4%",
    tags: ["매매", "성수동", "트렌디"],
  },
  {
    id: "5",
    address: "서울시 송파구 잠실동",
    detailAddress: "잠실동 1-1 잠실아파트 2201호",
    type: "전세",
    deposit: 45000,
    size: 34,
    floor: 22,
    status: "closed",
    views: 422,
    inquiries: 25,
    registeredAt: "2026.03.20",
    thumbnail: "",
    fee: "0.3%",
    tags: ["아파트", "잠실역", "고층"],
  },
  {
    id: "6",
    address: "서울시 용산구 이태원동",
    detailAddress: "이태원동 55-7 이태원빌라 101호",
    type: "월세",
    deposit: 500,
    monthly: 65,
    size: 9,
    floor: 1,
    status: "active",
    views: 57,
    inquiries: 2,
    registeredAt: "2026.05.08",
    thumbnail: "",
    fee: "0.35%",
    tags: ["원룸", "이태원", "외국인 가능"],
  },
];

const STATUS_CONFIG: Record<Status, { label: string; color: string; bg: string; icon: React.ComponentType<{ size?: number; className?: string }> }> = {
  active:     { label: "거래 중",   color: "text-blue-600",   bg: "bg-blue-50 border-blue-200",   icon: TrendingUp },
  pending:    { label: "협의 중",   color: "text-amber-600",  bg: "bg-amber-50 border-amber-200",  icon: AlertCircle },
  contracted: { label: "계약 완료", color: "text-green-600",  bg: "bg-green-50 border-green-200",  icon: CheckCircle2 },
  closed:     { label: "거래 종료", color: "text-slate-500",  bg: "bg-slate-50 border-slate-200",  icon: XCircle },
};

const FILTER_TABS: { key: "all" | Status; label: string }[] = [
  { key: "all",        label: "전체" },
  { key: "active",     label: "거래 중" },
  { key: "pending",    label: "협의 중" },
  { key: "contracted", label: "계약 완료" },
  { key: "closed",     label: "종료" },
];

function PriceTag({ listing }: { listing: Listing }) {
  if (listing.type === "월세") {
    return (
      <span className="text-slate-800">
        월세 <span className="font-bold">{listing.deposit.toLocaleString()}</span>
        <span className="text-slate-400">/</span>
        <span className="font-bold">{listing.monthly}</span>만
      </span>
    );
  }
  if (listing.type === "전세") {
    return (
      <span className="text-slate-800">
        전세 <span className="font-bold">{listing.deposit.toLocaleString()}</span>만
      </span>
    );
  }
  return (
    <span className="text-slate-800">
      매매 <span className="font-bold">{listing.deposit.toLocaleString()}</span>만
    </span>
  );
}

// Placeholder thumbnail colors
const THUMB_COLORS = [
  "from-blue-400 to-indigo-500",
  "from-emerald-400 to-teal-500",
  "from-violet-400 to-purple-500",
  "from-orange-400 to-rose-500",
  "from-sky-400 to-blue-500",
  "from-pink-400 to-fuchsia-500",
];

export function AgentListings() {
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [search, setSearch] = useState("");
  const [wheelOpen, setWheelOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filtered = MOCK_LISTINGS.filter(l => {
    const matchStatus = filter === "all" || l.status === filter;
    const matchSearch =
      search === "" ||
      l.address.includes(search) ||
      l.detailAddress.includes(search) ||
      l.type.includes(search);
    return matchStatus && matchSearch;
  });

  const counts = {
    all: MOCK_LISTINGS.length,
    active: MOCK_LISTINGS.filter(l => l.status === "active").length,
    pending: MOCK_LISTINGS.filter(l => l.status === "pending").length,
    contracted: MOCK_LISTINGS.filter(l => l.status === "contracted").length,
    closed: MOCK_LISTINGS.filter(l => l.status === "closed").length,
  };

  return (
    <div className="pb-24">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white px-4 pt-10 pb-14">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-blue-200 text-sm mb-3">
            <Link to="/agent" className="hover:text-white transition-colors">홈</Link>
            <ChevronRight size={14} />
            <span className="text-white">내 매물</span>
          </div>
          <h1 className="text-2xl font-bold mb-1">내 매물 관리</h1>
          <p className="text-blue-200 text-sm">총 {MOCK_LISTINGS.length}개 매물을 관리하고 있습니다</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-6">
        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: "거래 중", count: counts.active, color: "text-blue-600", bg: "bg-white" },
            { label: "협의 중", count: counts.pending, color: "text-amber-500", bg: "bg-white" },
            { label: "계약 완료", count: counts.contracted, color: "text-green-600", bg: "bg-white" },
            { label: "거래 종료", count: counts.closed, color: "text-slate-400", bg: "bg-white" },
          ].map(card => (
            <div key={card.label} className={`${card.bg} rounded-2xl p-4 shadow-md border border-slate-100`}>
              <p className="text-xs text-slate-500 mb-1">{card.label}</p>
              <p className={`text-2xl font-bold ${card.color}`}>{card.count}<span className="text-sm font-medium ml-0.5">건</span></p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="주소 또는 거래 유형으로 검색"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-blue-400 transition-colors"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-5 scrollbar-hide">
          {FILTER_TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`
                flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all border
                ${filter === tab.key
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }
              `}
            >
              {tab.label}
              <span className={`ml-1.5 text-xs font-bold ${filter === tab.key ? "text-blue-200" : "text-slate-400"}`}>
                {counts[tab.key]}
              </span>
            </button>
          ))}
        </div>

        {/* Listing cards */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 size={28} className="text-slate-400" />
            </div>
            <p className="text-slate-500">해당하는 매물이 없습니다</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((listing, idx) => {
              const statusCfg = STATUS_CONFIG[listing.status];
              const StatusIcon = statusCfg.icon;
              const isMenuOpen = openMenuId === listing.id;

              return (
                <div
                  key={listing.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all"
                >
                  <div className="flex">
                    {/* Thumbnail */}
                    <div className={`w-28 md:w-36 flex-shrink-0 bg-gradient-to-br ${THUMB_COLORS[idx % THUMB_COLORS.length]} flex flex-col items-center justify-center gap-1`}>
                      <Home size={24} className="text-white/80" />
                      <span className="text-white/90 text-xs font-bold">{listing.type}</span>
                      <span className="text-white/70 text-xs">{listing.size}평</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-4 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="min-w-0">
                          {/* Status badge */}
                          <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border mb-1.5 ${statusCfg.bg} ${statusCfg.color}`}>
                            <StatusIcon size={11} />
                            {statusCfg.label}
                          </span>
                          <p className="font-bold text-slate-900 text-sm leading-snug truncate">
                            {listing.detailAddress}
                          </p>
                          <div className="flex items-center gap-1 text-slate-400 text-xs mt-0.5">
                            <MapPin size={10} />
                            <span className="truncate">{listing.address}</span>
                          </div>
                        </div>

                        {/* More menu */}
                        <div className="relative flex-shrink-0">
                          <button
                            onClick={() => setOpenMenuId(isMenuOpen ? null : listing.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                          >
                            <MoreVertical size={16} />
                          </button>
                          {isMenuOpen && (
                            <div className="absolute right-0 top-8 w-36 bg-white rounded-xl shadow-xl border border-slate-100 z-20 overflow-hidden">
                              {["수정하기", "숨기기", "삭제하기"].map(action => (
                                <button
                                  key={action}
                                  onClick={() => setOpenMenuId(null)}
                                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-slate-50 ${action === "삭제하기" ? "text-red-500" : "text-slate-700"}`}
                                >
                                  {action}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Price */}
                      <p className="text-sm mb-2">
                        <PriceTag listing={listing} />
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {listing.tags.map(tag => (
                          <span key={tag} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Stats row */}
                      <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Eye size={11} />
                          조회 {listing.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle size={11} />
                          문의 {listing.inquiries}
                        </span>
                        <span className="flex items-center gap-1">
                          <CalendarCheck size={11} />
                          {listing.registeredAt} 등록
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedId(listing.id);
                            setWheelOpen(true);
                          }}
                          className="flex-1 h-9 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 transition-colors flex items-center justify-center gap-1"
                        >
                          <TrendingUp size={13} />
                          수수료 제안
                        </button>
                        <Link
                          to={`/agent/bid/${listing.id}`}
                          className="flex-1 h-9 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
                        >
                          <Filter size={13} />
                          입찰 현황
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Click outside to close menu */}
      {openMenuId && (
        <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
      )}

      <CommissionWheelModal
        open={wheelOpen}
        onClose={() => setWheelOpen(false)}
        listingId={selectedId}
      />
    </div>
  );
}
