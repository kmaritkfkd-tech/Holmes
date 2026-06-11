import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { ChevronLeft, Star, MapPin, Phone, MessageCircle, TrendingDown, CheckCircle2, X, Send } from "lucide-react";

interface Agent {
  id: string;
  name: string;
  distance: string;
  rating: number;
  reviews: number;
  phone: string;
  monthlyDeals: number;
  proposedFee: string;
  status: "pending" | "accepted" | "rejected";
  aiScore: number;
}

export function ListPropertyAgents() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevState = location.state || {};

  const [agents, setAgents] = useState<Agent[]>([
    {
      id: "1",
      name: "AI방 공인중개사사무소",
      distance: "150m",
      rating: 4.9,
      reviews: 234,
      phone: "02-123-4567",
      monthlyDeals: 12,
      proposedFee: "0.3%",
      status: "pending",
      aiScore: 98
    },
    {
      id: "2",
      name: "믿음 부동산",
      distance: "280m",
      rating: 4.7,
      reviews: 156,
      phone: "02-234-5678",
      monthlyDeals: 8,
      proposedFee: "0.4%",
      status: "pending",
      aiScore: 92
    },
    {
      id: "3",
      name: "프라임 공인중개사",
      distance: "420m",
      rating: 4.8,
      reviews: 189,
      phone: "02-345-6789",
      monthlyDeals: 15,
      proposedFee: "0.35%",
      status: "pending",
      aiScore: 95
    },
  ]);

  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ sender: "me" | "agent"; text: string }>>([]);

  const handleNegotiate = (agentId: string, newFee: string) => {
    // Send negotiation offer
    alert(`${newFee} 수수료로 재협상 제안을 보냈습니다!`);
  };

  const handleAccept = (agentId: string) => {
    setAgents(agents.map(a =>
      a.id === agentId ? { ...a, status: "accepted" as const } : a
    ));
  };

  const handleReject = (agentId: string) => {
    setAgents(agents.map(a =>
      a.id === agentId ? { ...a, status: "rejected" as const } : a
    ));
  };

  const openChat = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowChat(true);
    setChatHistory([
      { sender: "agent", text: `안녕하세요, ${agent.name}입니다. 무엇을 도와드릴까요?` }
    ]);
  };

  const sendMessage = () => {
    if (chatMessage.trim()) {
      setChatHistory([...chatHistory, { sender: "me", text: chatMessage }]);
      setChatMessage("");

      // Mock agent response
      setTimeout(() => {
        setChatHistory(prev => [...prev, {
          sender: "agent",
          text: "네, 확인했습니다. 추가로 궁금하신 점이 있으시면 말씀해주세요!"
        }]);
      }, 1000);
    }
  };

  const handleProceed = () => {
    const acceptedAgent = agents.find(a => a.status === "accepted");
    if (acceptedAgent) {
      navigate("/list-property/schedule", {
        state: {
          ...prevState,
          selectedAgent: acceptedAgent
        }
      });
    }
  };

  const hasAcceptedAgent = agents.some(a => a.status === "accepted");

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="p-2 -ml-2 text-slate-600">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="font-bold text-slate-900">중개사 선택</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
            <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
          </div>
          <p className="text-sm text-slate-500">8 / 9 단계</p>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            매칭된 중개사를 확인하세요
          </h2>
          <p className="text-slate-600 mb-6">
            AI가 추천하는 최적의 중개사와 협상하세요
          </p>
        </div>

        {/* Agent Cards */}
        <div className="space-y-4">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className={`
                bg-white rounded-2xl p-6 border-2 transition-all
                ${agent.status === "accepted"
                  ? "border-green-500 bg-green-50"
                  : agent.status === "rejected"
                  ? "border-slate-200 bg-slate-50 opacity-50"
                  : "border-slate-200 hover:border-blue-300"
                }
              `}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-lg text-slate-900">{agent.name}</h3>
                    {agent.aiScore >= 95 && (
                      <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded">
                        AI추천
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                      <span className="font-bold">{agent.rating}</span>
                      <span>({agent.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{agent.distance}</span>
                    </div>
                  </div>
                </div>

                {agent.status === "accepted" && (
                  <div className="flex items-center gap-1 text-green-600 font-bold text-sm">
                    <CheckCircle2 size={20} />
                    선택됨
                  </div>
                )}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-slate-50 rounded-xl">
                <div>
                  <p className="text-xs text-slate-500 mb-1">월평균 거래</p>
                  <p className="text-lg font-bold text-slate-900">{agent.monthlyDeals}건</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">제안 수수료</p>
                  <p className="text-lg font-bold text-blue-600">{agent.proposedFee}</p>
                </div>
              </div>

              {/* Actions */}
              {agent.status === "pending" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => openChat(agent)}
                    className="flex-1 h-11 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} />
                    채팅하기
                  </button>
                  <button
                    onClick={() => handleNegotiate(agent.id, "0.25%")}
                    className="flex-1 h-11 bg-amber-50 text-amber-700 font-medium rounded-xl hover:bg-amber-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <TrendingDown size={18} />
                    재협상
                  </button>
                  <button
                    onClick={() => handleAccept(agent.id)}
                    className="flex-1 h-11 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    선택
                  </button>
                </div>
              )}

              {agent.status === "accepted" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => openChat(agent)}
                    className="flex-1 h-11 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} />
                    채팅하기
                  </button>
                  <button
                    onClick={() => handleReject(agent.id)}
                    className="h-11 px-4 bg-slate-100 text-slate-600 font-medium rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    취소
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Modal */}
      {showChat && selectedAgent && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-end md:items-center md:justify-center">
          <div className="bg-white w-full md:max-w-lg md:rounded-2xl flex flex-col max-h-[90vh] md:max-h-[600px]">
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">{selectedAgent.name}</h3>
              <button
                onClick={() => setShowChat(false)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatHistory.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`
                      max-w-[70%] px-4 py-2.5 rounded-2xl
                      ${msg.sender === "me"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-900"
                      }
                    `}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-slate-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="메시지를 입력하세요..."
                  className="flex-1 h-11 px-4 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-0 outline-none"
                />
                <button
                  onClick={sendMessage}
                  className="w-11 h-11 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={handleProceed}
            disabled={!hasAcceptedAgent}
            className={`
              w-full h-14 rounded-xl font-bold text-lg transition-all
              ${hasAcceptedAgent
                ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }
            `}
          >
            {hasAcceptedAgent ? "다음 단계로" : "중개사를 선택해주세요"}
          </button>
        </div>
      </div>
    </div>
  );
}
