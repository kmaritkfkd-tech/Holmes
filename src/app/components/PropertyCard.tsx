import { Link } from "react-router";
import { formatPrice } from "../data";
import { Sparkles, MapPin } from "lucide-react";

interface PropertyCardProps {
  property: any;
  layout?: 'grid' | 'list';
}

export function PropertyCard({ property, layout = 'grid' }: PropertyCardProps) {
  const isList = layout === 'list';
  
  return (
    <Link 
      to={`/property/${property.id}`}
      className={`group bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-blue-600 hover:shadow-lg transition-all duration-200 flex ${isList ? 'flex-row h-36' : 'flex-col'}`}
    >
      <div className={`relative overflow-hidden ${isList ? 'w-40 flex-shrink-0' : 'aspect-[4/3] w-full'}`}>
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2 flex gap-1">
          <span className="bg-slate-900/70 text-white text-[10px] font-bold px-2 py-1 rounded-sm backdrop-blur-sm">
            {property.type}
          </span>
        </div>
      </div>
      
      <div className={`p-4 flex flex-col ${isList ? 'flex-1 justify-center' : ''}`}>
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-lg font-bold text-slate-900">
            {formatPrice(property)}
          </h3>
          <div className="flex items-center gap-1 bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded-full">
            <Sparkles size={10} />
            <span>AI {property.aiScore}점</span>
          </div>
        </div>
        
        <p className="text-sm font-medium text-slate-800 truncate mb-1">
          {property.title}
        </p>
        
        <p className="text-xs text-slate-500 mb-3 flex items-center gap-1 truncate">
          <MapPin size={12} /> {property.address} · {property.floor} · {property.size}
        </p>
        
        <div className="flex flex-wrap gap-1 mt-auto">
          {property.tags.map((tag: string, idx: number) => (
            <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] px-2 py-1 rounded-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}