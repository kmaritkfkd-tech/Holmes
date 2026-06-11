import { useState } from "react";
import { useParams, Link } from "react-router";
import { ChevronLeft, Share, Heart, MapPin, Sparkles, Building, Ruler, ArrowUpRight } from "lucide-react";
import { MOCK_PROPERTIES, formatPrice } from "../data";
import { PropertyScoreChart } from "../components/PropertyScoreChart";

export function PropertyDetail() {
  const { id } = useParams();
  const property = MOCK_PROPERTIES.find(p => p.id === id) || MOCK_PROPERTIES[0];
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Combine the main property image with some high-quality mockup images for the carousel
  const images = [
    property.imageUrl,
    "https://images.unsplash.com/photo-1520106392146-ef585c111254?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzc1NTQyMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1579632151052-92f741fb9b79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYmVkcm9vbSUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NzU0Mzg2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1628602813647-c70518049674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMG1vZGVybiUyMGJhdGhyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzc1NTU5MzIwfDA&ixlib=rb-4.1.0&q=80&w=1080"
  ];

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="pb-24 lg:pb-0 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white min-h-screen border-x border-slate-200">
        {/* Mobile Header */}
        <div className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between lg:hidden">
          <Link to="/search" className="p-2 -ml-2 text-slate-600">
            <ChevronLeft size={24} />
          </Link>
          <div className="flex gap-2">
            <button className="p-2 text-slate-600"><Share size={20} /></button>
            <button className="p-2 text-slate-600"><Heart size={20} /></button>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="flex flex-col lg:flex-row">
          {/* Left Column: Images & Info */}
          <div className="flex-1 lg:border-r border-slate-200">
            {/* Gallery */}
            <div className="aspect-[4/3] lg:aspect-video w-full bg-slate-100 relative group overflow-hidden">
              <div 
                className="w-full h-full flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
              >
                {images.map((imgUrl, idx) => (
                  <img 
                    key={idx}
                    src={imgUrl} 
                    alt={`${property.title} - ${idx + 1}`} 
                    className="w-full h-full object-cover shrink-0"
                  />
                ))}
              </div>
              
              {/* Left Arrow */}
              <button 
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 z-10"
              >
                <ChevronLeft size={24} strokeWidth={2.5} />
              </button>
              {/* Right Arrow */}
              <button 
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 z-10"
              >
                <ChevronLeft size={24} strokeWidth={2.5} className="rotate-180" />
              </button>
              
              <div className="absolute bottom-4 right-4 bg-slate-900/70 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm">
                {currentImageIndex + 1} / {images.length}
              </div>
            </div>

            <div className="p-6">
              {/* Core Info */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">
                    {property.type}
                  </span>
                  <span className="text-sm font-medium text-slate-500 flex items-center gap-1">
                    <MapPin size={14} /> {property.address}
                  </span>
                </div>
                
                <h1 className="text-3xl font-bold text-slate-900 mb-2">
                  {formatPrice(property)}
                </h1>
                <p className="text-lg font-medium text-slate-700 mb-6">
                  {property.title}
                </p>

                {/* Grid Info */}
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 py-6 border-y border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-50 p-2 rounded-lg text-slate-500">
                      <Ruler size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">전용면적</p>
                      <p className="text-sm font-bold text-slate-900">{property.size}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-50 p-2 rounded-lg text-slate-500">
                      <Building size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">해당층/건물층</p>
                      <p className="text-sm font-bold text-slate-900">{property.floor}</p>
                    </div>
                  </div>
                  <div className="col-span-2 flex items-center gap-3">
                    <div className="bg-slate-50 p-2 rounded-lg text-slate-500">
                      <span className="font-bold">₩</span>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">관리비</p>
                      <p className="text-sm font-bold text-slate-900">매월 {property.maintenanceFee}만원</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-10">
                <h3 className="text-lg font-bold text-slate-900 mb-3">매물 특징</h3>
                <div className="flex flex-wrap gap-2">
                  {property.tags.map((tag: string, idx: number) => (
                    <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: AI Prediction (Sticky on Desktop) */}
          <div className="w-full lg:w-[400px] p-6 lg:p-8 bg-slate-50/50">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <PropertyScoreChart aiScore={property.aiScore} />
              </div>

              <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-slate-200 lg:relative lg:p-0 lg:border-none lg:bg-transparent z-40">
                <div className="max-w-5xl mx-auto flex gap-3">
                  <button className="hidden lg:flex w-14 h-14 items-center justify-center rounded-xl border border-slate-300 text-slate-500 hover:border-slate-400 hover:text-slate-700 transition-colors">
                    <Heart size={24} />
                  </button>
                  <Link 
                    to={`/property/${id}/agents`}
                    className="flex-1 flex items-center justify-center bg-blue-600 text-white font-bold text-lg h-14 rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-[0.98]"
                  >
                    중개사에게 연락하기
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}