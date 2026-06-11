import { useState } from "react";
import { Search as SearchIcon, Filter, List, Map as MapIcon, ChevronDown } from "lucide-react";
import { MOCK_PROPERTIES } from "../data";
import { PropertyCard } from "../components/PropertyCard";
import { NaverMapComponent } from "../components/NaverMapComponent";
import { clsx } from "clsx";

export function Search() {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [activeFilter, setActiveFilter] = useState('전체');
  const [priceTypeFilter, setPriceTypeFilter] = useState<'all' | '전세' | '월세'>('all');

  // Filter properties logic
  const filteredProperties = MOCK_PROPERTIES.filter(p => {
    // 1. Type filter ('전체', '원룸', '투·쓰리룸' etc.)
    const typeMatch = activeFilter === '전체' || p.type.includes(activeFilter.replace('·', ''));
    
    // 2. Price type filter ('all', '전세', '월세')
    const priceTypeMatch = priceTypeFilter === 'all' || p.priceType === priceTypeFilter;
    
    return typeMatch && priceTypeMatch;
  });

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Search Sidebar */}
      <div className={clsx(
        "w-full md:w-[400px] lg:w-[480px] flex-shrink-0 bg-white border-r border-slate-200 flex flex-col z-20",
        viewMode === 'map' ? 'hidden md:flex' : 'flex'
      )}>
        {/* Filters Header */}
        <div className="p-4 border-b border-slate-200 bg-white">
          <div className="relative mb-3">
            <input 
              type="text" 
              placeholder="지역, 지하철, 학교 검색"
              className="w-full h-10 pl-10 pr-4 bg-slate-100 border border-transparent focus:border-blue-600 focus:bg-white rounded-lg text-sm transition-colors"
            />
            <SearchIcon size={18} className="absolute left-3 top-2.5 text-slate-400" />
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {['전체', '원룸', '투·쓰리룸', '오피스텔', '아파트'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={clsx(
                  "px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                  activeFilter === filter 
                    ? "bg-slate-900 text-white" 
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                )}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
            <span className="text-sm font-medium text-slate-600">
              총 <span className="text-blue-600 font-bold">{filteredProperties.length}</span>개의 방
            </span>
            <div className="flex gap-2">
              <div className="flex items-center bg-slate-100 rounded-md p-0.5">
                <button 
                  onClick={() => setPriceTypeFilter(prev => prev === '전세' ? 'all' : '전세')}
                  className={clsx(
                    "px-3 py-1 text-xs rounded transition-all",
                    priceTypeFilter === '전세' 
                      ? "bg-white text-blue-600 shadow-sm font-bold" 
                      : "text-slate-500 hover:text-slate-700 font-medium"
                  )}
                >
                  전세
                </button>
                <button 
                  onClick={() => setPriceTypeFilter(prev => prev === '월세' ? 'all' : '월세')}
                  className={clsx(
                    "px-3 py-1 text-xs rounded transition-all",
                    priceTypeFilter === '월세' 
                      ? "bg-white text-blue-600 shadow-sm font-bold" 
                      : "text-slate-500 hover:text-slate-700 font-medium"
                  )}
                >
                  월세
                </button>
              </div>
              <button className="flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900 px-2 py-1 bg-slate-50 rounded">
                <Filter size={14} /> 필터
              </button>
            </div>
          </div>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 bg-slate-50">
          <div className="space-y-3">
            {filteredProperties.map(prop => (
              <PropertyCard key={prop.id} property={prop} layout="list" />
            ))}
            {filteredProperties.length > 0 && filteredProperties.map(prop => (
              <PropertyCard key={prop.id + '-dup'} property={{...prop, id: prop.id + '-dup'}} layout="list" />
            ))}
            
            {filteredProperties.length === 0 && (
              <div className="py-12 text-center text-slate-500 text-sm">
                조건에 맞는 방이 없습니다.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className={clsx(
        "flex-1 relative bg-slate-200",
        viewMode === 'list' ? 'hidden md:block' : 'block'
      )}>
        {/* Actual Naver Map Component */}
        <div className="absolute inset-0 z-0">
          <NaverMapComponent />
        </div>

        {/* Floating Custom Map Overlay Elements (Optional overlays) */}
        <div className="absolute top-[30%] left-[40%] pointer-events-none z-10">
          <div className="bg-blue-600 text-white font-bold px-3 py-1.5 rounded-full shadow-lg relative cursor-pointer hover:bg-blue-700 transition-colors">
            월세 1000/80
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-600 rotate-45"></div>
          </div>
        </div>
        <div className="absolute top-[45%] left-[60%] pointer-events-none z-10">
          <div className="bg-white text-blue-600 border border-blue-600 font-bold px-3 py-1.5 rounded-full shadow-lg relative cursor-pointer hover:bg-blue-50 transition-colors">
            전세 2.5억
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-blue-600 rotate-45"></div>
          </div>
        </div>

        {/* Mobile View Toggle */}
        <div className="md:hidden absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex bg-white rounded-full shadow-lg border border-slate-200 p-1">
          <button 
            onClick={() => setViewMode('map')}
            className={clsx(
              "px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 transition-colors",
              viewMode === 'map' ? "bg-slate-900 text-white" : "text-slate-600"
            )}
          >
            <MapIcon size={16} /> 지도
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={clsx(
              "px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 transition-colors",
              viewMode === 'list' ? "bg-slate-900 text-white" : "text-slate-600"
            )}
          >
            <List size={16} /> 목록
          </button>
        </div>
      </div>
    </div>
  );
}