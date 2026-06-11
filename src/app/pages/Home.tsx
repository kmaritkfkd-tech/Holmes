import { Link } from "react-router";
import { Search, Map, Sparkles, Building2, Home as HomeIcon, TrendingUp } from "lucide-react";
import { MOCK_PROPERTIES } from "../data";
import { PropertyCard } from "../components/PropertyCard";

export function Home() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white pt-12 pb-24 px-4 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc3NDM4NTM2N3ww&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/50 backdrop-blur-md px-3 py-1.5 rounded-full text-sm font-medium mb-6 border border-blue-400/50">
            <Sparkles size={16} className="text-yellow-300" />
            <span>2030을 위한 AI 집값 예측 서비스, AI방</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            어떤 동네,<br />어떤 방을 구하세요?
          </h1>
          
          <div className="mt-8 bg-white p-2 rounded-2xl shadow-xl flex items-center max-w-2xl text-slate-800">
            <div className="pl-4 text-blue-600">
              <Search size={24} />
            </div>
            <input 
              type="text" 
              placeholder="원하는 지역명, 지하철역, 단지명을 입력해주세요"
              className="w-full h-12 px-4 bg-transparent border-none outline-none text-base font-medium placeholder-slate-400"
            />
            <button className="bg-blue-600 text-white font-bold h-12 px-6 rounded-xl hover:bg-blue-700 transition-colors whitespace-nowrap">
              방 찾기
            </button>
          </div>
        </div>
      </section>

      {/* Quick Links Banner (Puzzle Inspired Layout) */}
      <section className="max-w-4xl mx-auto px-4 -mt-10 relative z-20">
        {/* Outer glowing frame mimicking the image */}
        <div className="p-[2px] rounded-3xl bg-gradient-to-r from-blue-300 via-cyan-200 to-indigo-300 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
          <div className="bg-white rounded-[22px] p-2 flex flex-col gap-2">
            
            {/* Top Row */}
            <div className="flex flex-col sm:flex-row gap-2 h-auto sm:h-40">
              {/* 원/투룸 */}
              <Link to="/search" className="flex-1 bg-blue-50 rounded-[18px] p-6 relative group hover:bg-blue-100 transition-colors border border-transparent hover:border-blue-200 overflow-hidden flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-[18px] text-blue-900 mb-2">원/투룸</h3>
                  <p className="text-[13px] text-blue-700/80 leading-[1.6] font-medium">
                    전세/월세, 오피스텔, 단기까지<br />
                    모~든 종류의 매물을 한눈에!
                  </p>
                </div>
                <div className="absolute right-4 bottom-4 text-blue-500/30 group-hover:text-blue-500/50 group-hover:scale-110 transition-all duration-300">
                  <HomeIcon size={48} strokeWidth={1.5} />
                </div>
              </Link>
              
              {/* 아파트 */}
              <Link to="/search" className="flex-1 bg-indigo-50 rounded-[18px] p-6 relative group hover:bg-indigo-100 transition-colors border border-transparent hover:border-indigo-200 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-extrabold text-[18px] text-indigo-900">아파트</h3>
                    <span className="text-[11px] font-bold text-rose-500 bg-white px-2.5 py-1 rounded-full border border-rose-100 shadow-sm">새단장</span>
                  </div>
                  <p className="text-[13px] text-indigo-700/80 leading-[1.6] font-medium">
                    가장 빠른 실거래가 알림!<br />
                    풍부한 단지 정보 및 실시간 랭킹까지!
                  </p>
                </div>
                <div className="absolute right-4 bottom-4 text-indigo-500/30 group-hover:text-indigo-500/50 group-hover:scale-110 transition-all duration-300">
                  <Building2 size={48} strokeWidth={1.5} />
                </div>
              </Link>
            </div>

            {/* Bottom Row */}
            <div className="flex flex-col sm:flex-row gap-2 h-auto sm:h-36 mt-2">
              {/* 주택/빌라 */}
              <Link to="/search" className="flex-1 bg-emerald-50 rounded-[18px] p-5 relative group hover:bg-emerald-100 transition-colors border border-transparent hover:border-emerald-200 overflow-hidden">
                <h3 className="font-extrabold text-[16px] text-emerald-900 mb-1.5">주택/빌라</h3>
                <p className="text-[12px] text-emerald-700/80 leading-[1.6] font-medium">
                  전월세부터 매매까지<br />모~든 매물!
                </p>
                <div className="absolute right-3 bottom-3 text-emerald-500/30 group-hover:text-emerald-500/50 group-hover:scale-110 transition-all duration-300">
                  <HomeIcon size={38} strokeWidth={1.5} />
                </div>
              </Link>
              
              {/* 오피스텔 */}
              <Link to="/search" className="flex-1 bg-cyan-50 rounded-[18px] p-5 relative group hover:bg-cyan-100 transition-colors border border-transparent hover:border-cyan-200 overflow-hidden">
                <h3 className="font-extrabold text-[16px] text-cyan-900 mb-1.5">오피스텔</h3>
                <p className="text-[12px] text-cyan-700/80 leading-[1.6] font-medium">
                  상세한 단지정보와<br />다양한 매물 확인!
                </p>
                <div className="absolute right-3 bottom-3 text-cyan-500/30 group-hover:text-cyan-500/50 group-hover:scale-110 transition-all duration-300">
                  <Building2 size={38} strokeWidth={1.5} />
                </div>
              </Link>
              
              {/* 분양 */}
              <Link to="/search" className="flex-1 bg-purple-50 rounded-[18px] p-5 relative group hover:bg-purple-100 transition-colors border border-transparent hover:border-purple-200 overflow-hidden">
                <h3 className="font-extrabold text-[16px] text-purple-900 mb-1.5">분양</h3>
                <p className="text-[12px] text-purple-700/80 leading-[1.6] font-medium">
                  전국의 모든<br />분양/청약 정보
                </p>
                <div className="absolute right-3 bottom-3 text-purple-500/30 group-hover:text-purple-500/50 group-hover:scale-110 transition-all duration-300">
                  <TrendingUp size={38} strokeWidth={1.5} />
                </div>
              </Link>
            </div>
            
          </div>
        </div>
      </section>

      {/* AI Prediction Teaser */}
      <section className="max-w-7xl mx-auto px-4 mt-16 mb-8">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-64 h-64 bg-blue-600 blur-[100px] opacity-40 rounded-full pointer-events-none"></div>
          
          <div className="text-white z-10 space-y-4 max-w-lg">
            <div className="flex items-center gap-2 text-blue-400 font-bold tracking-wider text-sm">
              <Sparkles size={16} />
              AI PRICE PREDICTION
            </div>
            <h2 className="text-2xl md:text-4xl font-bold leading-tight">
              이 집, 내년엔 얼마일까?<br />
              <span className="text-blue-400">데이터가 알려주는 미래 가격</span>
            </h2>
            <p className="text-slate-300 md:text-lg">
              수십만 건의 실거래가와 주변 인프라 데이터를 분석해 2030 세대의 합리적인 선택을 돕습니다.
            </p>
            <Link to="/search" className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-colors mt-4">
              AI 예측 모델 체험하기
            </Link>
          </div>
          
          <div className="z-10 w-full md:w-auto relative">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl w-full md:w-80 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-white font-bold">마포구 연남동 투룸</span>
                <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">상승 예측</span>
              </div>
              <div className="h-32 flex items-end gap-2">
                {[40, 45, 42, 55, 65, 85].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-blue-600/50 to-blue-400 rounded-t-sm" style={{ height: `${h}%` }}></div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex justify-between">
                <span className="text-slate-400 text-sm">현재 전세가</span>
                <span className="text-white font-bold">2억 5천</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Properties */}
      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">오늘의 추천 매물</h2>
            <p className="text-slate-500 mt-1">AI가 분석한 가성비 좋은 방을 확인하세요</p>
          </div>
          <Link to="/search" className="text-sm font-bold text-blue-600 hover:text-blue-700">더보기</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_PROPERTIES.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>
      </section>
    </div>
  );
}