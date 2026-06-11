import { useState } from "react";
import { Link } from "react-router";
import { ChevronLeft, Calculator, TrendingUp, Info } from "lucide-react";

export function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState("30000");
  const [interestRate, setInterestRate] = useState("4.5");
  const [loanPeriod, setLoanPeriod] = useState("30");
  const [loanType, setLoanType] = useState<"equal-principal" | "equal-payment">("equal-payment");

  const calculateLoan = () => {
    const principal = parseFloat(loanAmount) * 10000; // Convert to actual amount
    const monthlyRate = parseFloat(interestRate) / 100 / 12;
    const months = parseInt(loanPeriod) * 12;

    if (loanType === "equal-payment") {
      // 원리금균등상환
      const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) /
                            (Math.pow(1 + monthlyRate, months) - 1);
      const totalPayment = monthlyPayment * months;
      const totalInterest = totalPayment - principal;

      return {
        monthlyPayment: Math.round(monthlyPayment / 10000),
        totalPayment: Math.round(totalPayment / 10000),
        totalInterest: Math.round(totalInterest / 10000)
      };
    } else {
      // 원금균등상환
      const monthlyPrincipal = principal / months;
      const firstMonthInterest = principal * monthlyRate;
      const firstMonthPayment = monthlyPrincipal + firstMonthInterest;
      const totalInterest = monthlyPrincipal * monthlyRate * (months + 1) / 2 * months;
      const totalPayment = principal + totalInterest;

      return {
        monthlyPayment: Math.round(firstMonthPayment / 10000),
        totalPayment: Math.round(totalPayment / 10000),
        totalInterest: Math.round(totalInterest / 10000)
      };
    }
  };

  const result = calculateLoan();

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="p-2 -ml-2 text-slate-600">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="font-bold text-slate-900">대출 계산기</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Calculator className="text-blue-600" size={28} />
            주택담보대출 계산기
          </h2>
          <p className="text-slate-600">
            대출 금액과 조건을 입력하면 월 상환액을 확인할 수 있습니다
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl p-6 mb-6 border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-6">대출 조건 입력</h3>

          <div className="space-y-6">
            {/* Loan Amount */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                대출 금액
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="w-full h-14 px-4 pr-16 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg font-bold"
                />
                <span className="absolute right-4 top-4 text-slate-500 font-medium">만원</span>
              </div>
              <div className="flex gap-2 mt-3">
                {[10000, 30000, 50000, 100000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setLoanAmount(String(amount))}
                    className="flex-1 h-10 bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-600 font-medium rounded-lg transition-colors text-sm"
                  >
                    {amount >= 10000 ? `${amount / 10000}억` : `${amount}만`}
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                연 이자율
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="w-full h-14 px-4 pr-12 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg font-bold"
                />
                <span className="absolute right-4 top-4 text-slate-500 font-medium">%</span>
              </div>
            </div>

            {/* Loan Period */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                대출 기간
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={loanPeriod}
                  onChange={(e) => setLoanPeriod(e.target.value)}
                  className="w-full h-14 px-4 pr-12 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none transition-colors text-lg font-bold"
                />
                <span className="absolute right-4 top-4 text-slate-500 font-medium">년</span>
              </div>
              <div className="flex gap-2 mt-3">
                {[10, 20, 30, 40].map((period) => (
                  <button
                    key={period}
                    onClick={() => setLoanPeriod(String(period))}
                    className="flex-1 h-10 bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-600 font-medium rounded-lg transition-colors text-sm"
                  >
                    {period}년
                  </button>
                ))}
              </div>
            </div>

            {/* Loan Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                상환 방식
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setLoanType("equal-payment")}
                  className={`
                    h-14 rounded-xl border-2 transition-all font-medium
                    ${loanType === "equal-payment"
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }
                  `}
                >
                  원리금균등상환
                </button>
                <button
                  onClick={() => setLoanType("equal-principal")}
                  className={`
                    h-14 rounded-xl border-2 transition-all font-medium
                    ${loanType === "equal-principal"
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }
                  `}
                >
                  원금균등상환
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Result Section */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 mb-6 text-white">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={20} />
            <h3 className="font-bold text-lg">계산 결과</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <p className="text-blue-200 text-sm mb-1">
                {loanType === "equal-payment" ? "월 상환액 (고정)" : "첫 달 상환액"}
              </p>
              <p className="text-3xl font-black">
                {result.monthlyPayment.toLocaleString()}만원
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <p className="text-blue-200 text-sm mb-1">총 상환액</p>
                <p className="text-xl font-bold">
                  {result.totalPayment.toLocaleString()}만원
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <p className="text-blue-200 text-sm mb-1">총 이자</p>
                <p className="text-xl font-bold">
                  {result.totalInterest.toLocaleString()}만원
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-start gap-2">
            <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-bold mb-1">안내사항</p>
              <ul className="space-y-1 text-blue-800">
                <li>• 원리금균등상환: 매월 같은 금액을 상환합니다</li>
                <li>• 원금균등상환: 원금은 일정하고 이자가 점점 줄어듭니다</li>
                <li>• 실제 대출 금리는 은행마다 다를 수 있습니다</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
