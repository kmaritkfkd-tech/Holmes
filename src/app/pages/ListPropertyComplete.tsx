import { Link } from "react-router";
import { CheckCircle2, Home, Search } from "lucide-react";

export function ListPropertyComplete() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle2 size={56} className="text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          방 내놓기 완료!
        </h1>
        <p className="text-slate-600 mb-8">
          매물이 성공적으로 등록되었습니다.<br />
          중개사가 곧 연락드릴 예정입니다.
        </p>

        {/* Info Cards */}
        <div className="space-y-3 mb-8">
          <div className="bg-white rounded-xl p-4 border border-slate-200 text-left">
            <p className="text-sm text-slate-500 mb-1">다음 단계</p>
            <p className="font-bold text-slate-900">중개사 방문 예정</p>
          </div>

          <div className="bg-white rounded-xl p-4 border border-slate-200 text-left">
            <p className="text-sm text-slate-500 mb-1">예상 소요 시간</p>
            <p className="font-bold text-slate-900">1-2일 내 연락 예정</p>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 text-left">
            <p className="text-sm text-blue-600 mb-1">💡 팁</p>
            <p className="text-sm text-blue-900">
              마이페이지에서 매물 진행 상황을 확인할 수 있어요
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          <Link
            to="/"
            className="w-full h-14 bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
          >
            <Home size={20} />
            홈으로 가기
          </Link>

          <Link
            to="/search"
            className="w-full h-14 bg-white text-slate-700 font-medium rounded-xl flex items-center justify-center gap-2 border-2 border-slate-200 hover:border-slate-300 transition-colors"
          >
            <Search size={20} />
            다른 매물 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
