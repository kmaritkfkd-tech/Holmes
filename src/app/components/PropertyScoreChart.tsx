import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';
import { Info, Sparkles, CheckCircle2, Star, TrendingUp } from 'lucide-react';
import { clsx } from 'clsx';

interface ScoreData {
  subject: string;
  score: number;
  fullMark: number;
  description: string;
}

// Convert 100-point scores to 5-star ratings
const convertToStars = (score: number): number => {
  return Math.round((score / 100) * 5 * 10) / 10;
};

const defaultScores: ScoreData[] = [
  { subject: '학군지', score: 4.3, fullMark: 5, description: '근처 중고등학교 개수 및 고등학교 입결로 점수 부여' },
  { subject: '교통', score: 4.6, fullMark: 5, description: '역과 도보 몇 분 거리인지, 버스 정류장, 버스의 개수 등으로 점수 부여' },
  { subject: '자연', score: 3.9, fullMark: 5, description: '공원, 한강 등의 녹지가 반경 몇 m에 있는지에 따라 점수 부여' },
  { subject: '일조량', score: 4.4, fullMark: 5, description: '남향, 북향, 층고로 일조량 판단 후 점수 부여' },
  { subject: '건물 상태', score: 4.8, fullMark: 5, description: '건축 년도, 커뮤니티 시설, 세대수에 따른 점수 부여' },
  { subject: '인프라', score: 4.5, fullMark: 5, description: '마트·병원·은행·관공서 등의 편의 시설이 반경 몇 m / 몇 개의 시설이 존재하는지에 따라 점수 부여' },
];

export function PropertyScoreChart({ data = defaultScores, aiScore }: { data?: ScoreData[], aiScore?: number }) {
  // Calculate average star rating
  const avgStars = data.reduce((acc, curr) => acc + curr.score, 0) / data.length;
  const displayScore = Math.round(avgStars * 10) / 10;

  // Star rendering component
  const StarRating = ({ rating, size = 20 }: { rating: number; size?: number }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={size}
            className={clsx(
              i < fullStars ? "text-yellow-500 fill-yellow-500" :
              i === fullStars && hasHalfStar ? "text-yellow-500 fill-yellow-500/50" :
              "text-slate-300"
            )}
          />
        ))}
      </div>
    );
  };

  // Generate 5-year price prediction data
  const currentYear = new Date().getFullYear();
  const priceData = [
    { year: currentYear, price: 100 },
    { year: currentYear + 1, price: 105 },
    { year: currentYear + 2, price: 112 },
    { year: currentYear + 3, price: 118 },
    { year: currentYear + 4, price: 125 },
    { year: currentYear + 5, price: 131 },
  ];

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header section */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="text-blue-600" size={20} />
            AI 매물 다면 평가
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            6가지 다면 평가 기준으로 산출된 매물 별점입니다.
          </p>
        </div>
      </div>

      {/* Main Score & Chart area */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50/30 rounded-2xl p-6 mb-6 relative overflow-hidden">
        {/* Background decorative element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -ml-10 -mb-10"></div>

        <div className="flex flex-col gap-6 relative z-10">
          <div className="text-center">
            <span className="text-sm font-bold text-blue-600/80 mb-2 block">종합 AI 평점</span>
            <div className="flex items-center justify-center gap-3 mb-2">
              <StarRating rating={displayScore} size={32} />
            </div>
            <div className="flex items-end justify-center gap-1.5">
              <span className="text-4xl font-black text-slate-900 tracking-tighter">{displayScore}</span>
              <span className="text-lg font-bold text-slate-500 mb-1">/ 5.0</span>
            </div>
          </div>

          <div className="w-full aspect-[4/3] relative -ml-2 sm:-ml-4 max-h-[320px] mx-auto mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <PolarGrid gridType="polygon" stroke="#cbd5e1" strokeWidth={1} />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#334155', fontSize: 13, fontWeight: 700 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 5]}
                  tick={false}
                  axisLine={false}
                />
                <Radar
                  name="AI 평가"
                  dataKey="score"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#colorScore)"
                  activeDot={{ r: 6, fill: '#2563eb', stroke: '#fff', strokeWidth: 2 }}
                />
                <Tooltip
                  cursor={false}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
                    padding: '12px 16px',
                    fontWeight: 'bold',
                    color: '#1e293b',
                    backgroundColor: 'white'
                  }}
                  itemStyle={{ color: '#2563eb' }}
                  formatter={(value: number) => [`${value}점`, '평가 별점']}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Price Prediction Chart */}
      <div className="bg-white rounded-2xl p-6 mb-6 border border-slate-200">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="text-green-600" size={20} />
          <h4 className="font-bold text-slate-800">5년 가격 변동 예측</h4>
        </div>
        <div className="w-full h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="year"
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(year) => `${year}년`}
              />
              <YAxis
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  padding: '8px 12px'
                }}
                formatter={(value: number) => [`${value}%`, '예상 가격']}
                labelFormatter={(year) => `${year}년`}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-slate-500 mt-3 text-center">
          현재 가격 대비 상승률 예측 (AI 기반)
        </p>
      </div>

      {/* Criteria Descriptions Grid */}
      <div>
        <h4 className="text-sm font-bold text-slate-800 mb-4 px-1 flex items-center gap-2">
          <CheckCircle2 size={16} className="text-blue-500" />
          세부 평가 지표
        </h4>
        <div className="flex flex-col gap-2">
          {data.map((item, idx) => (
            <div
              key={idx}
              className="group flex flex-col p-3.5 rounded-xl bg-white border border-slate-200 hover:border-blue-200 hover:shadow-md hover:shadow-blue-900/5 transition-all duration-200"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-slate-700 flex items-center gap-2">
                  <span className={clsx(
                    "w-2 h-2 rounded-full",
                    item.score >= 4.5 ? "bg-blue-500" :
                    item.score >= 4.0 ? "bg-emerald-500" :
                    item.score >= 3.5 ? "bg-orange-400" : "bg-slate-400"
                  )}></span>
                  {item.subject}
                </span>
                <div className="flex items-center gap-2">
                  <StarRating rating={item.score} size={16} />
                  <span className={clsx(
                    "font-bold text-[15px]",
                    item.score >= 4.5 ? "text-blue-600" :
                    item.score >= 4.0 ? "text-emerald-600" :
                    item.score >= 3.5 ? "text-orange-500" : "text-slate-500"
                  )}>
                    {item.score}
                  </span>
                </div>
              </div>
              <p className="text-[13px] text-slate-500 flex items-start gap-1.5 pl-4 leading-relaxed">
                <Info size={14} className="shrink-0 text-slate-400 mt-0.5" />
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}