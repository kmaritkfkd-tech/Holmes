import { useState, useRef, useEffect } from "react";
import { X, Send, MapPin, ChevronRight, Phone, MoreVertical } from "lucide-react";

interface Message {
  id: number;
  sender: "me" | "other";
  text: string;
  time: string;
}

interface ChatRoom {
  id: string;
  name: string;
  address: string;
  type: string;
  price: string;
  avatar: string;
  unread: number;
  lastMessage: string;
  lastTime: string;
}

interface AgentChatModalProps {
  open: boolean;
  onClose: () => void;
  defaultRoomId?: string;
}

const chatRooms: ChatRoom[] = [
  {
    id: "1",
    name: "김매도",
    address: "서울시 강남구 역삼동",
    type: "월세 1000/80",
    price: "1000/80",
    avatar: "김",
    unread: 2,
    lastMessage: "네, 내일 오후 2시에 방문 가능합니다.",
    lastTime: "14:32",
  },
  {
    id: "2",
    name: "이건물주",
    address: "서울시 서초구 방배동",
    type: "전세 25,000만원",
    price: "25000",
    avatar: "이",
    unread: 0,
    lastMessage: "수수료 협의 부탁드립니다.",
    lastTime: "어제",
  },
  {
    id: "3",
    name: "박임대인",
    address: "서울시 마포구 연남동",
    type: "월세 2000/120",
    price: "2000/120",
    avatar: "박",
    unread: 1,
    lastMessage: "사진 추가로 보내드렸습니다.",
    lastTime: "월요일",
  },
];

const initialMessages: Record<string, Message[]> = {
  "1": [
    { id: 1, sender: "other", text: "안녕하세요, 역삼동 매물 관련해서 연락드립니다.", time: "13:50" },
    { id: 2, sender: "me", text: "네, 안녕하세요! AI방 공인중개사사무소입니다. 수수료 0.35%로 제안드리고 싶은데요.", time: "13:52" },
    { id: 3, sender: "other", text: "조금 더 낮추기 어려우신가요? 다른 중개사분은 0.3% 제안하셨어요.", time: "14:10" },
    { id: 4, sender: "me", text: "저희는 전담 매니저가 직접 방문 후 3D 촬영까지 무료로 제공해드립니다. 그 점 감안하면 0.35%도 충분히 합리적이라고 생각합니다.", time: "14:15" },
    { id: 5, sender: "other", text: "네, 내일 오후 2시에 방문 가능합니다.", time: "14:32" },
  ],
  "2": [
    { id: 1, sender: "other", text: "방배동 전세 매물 문의드립니다.", time: "어제 11:20" },
    { id: 2, sender: "me", text: "네, 담당자 연결해드리겠습니다. 어떤 점이 궁금하신가요?", time: "어제 11:25" },
    { id: 3, sender: "other", text: "수수료 협의 부탁드립니다.", time: "어제 11:40" },
  ],
  "3": [
    { id: 1, sender: "other", text: "연남동 월세 매물입니다. 관심 있으신가요?", time: "월요일 09:10" },
    { id: 2, sender: "me", text: "네, 확인했습니다. 사진 좀 더 보내주실 수 있나요?", time: "월요일 09:30" },
    { id: 3, sender: "other", text: "사진 추가로 보내드렸습니다.", time: "월요일 10:05" },
  ],
};

export function AgentChatModal({ open, onClose, defaultRoomId }: AgentChatModalProps) {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(defaultRoomId ?? null);
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (defaultRoomId) setSelectedRoom(defaultRoomId);
  }, [defaultRoomId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selectedRoom]);

  if (!open) return null;

  const currentRoom = chatRooms.find((r) => r.id === selectedRoom);
  const currentMessages = selectedRoom ? (messages[selectedRoom] ?? []) : [];

  const handleSend = () => {
    if (!inputText.trim() || !selectedRoom) return;
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`;
    const newMsg: Message = {
      id: Date.now(),
      sender: "me",
      text: inputText.trim(),
      time: timeStr,
    };
    setMessages((prev) => ({
      ...prev,
      [selectedRoom]: [...(prev[selectedRoom] ?? []), newMsg],
    }));
    setInputText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full md:max-w-3xl bg-white rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        style={{ height: "88vh", maxHeight: "700px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex-shrink-0">
          {selectedRoom && currentRoom ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedRoom(null)}
                className="text-white/80 hover:text-white p-1 -ml-1 transition-colors"
              >
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center font-bold text-sm">
                {currentRoom.avatar}
              </div>
              <div>
                <p className="font-bold leading-tight">{currentRoom.name}</p>
                <div className="flex items-center gap-1 text-blue-100 text-xs">
                  <MapPin size={10} />
                  <span>{currentRoom.address}</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="font-bold text-lg">채팅</p>
          )}

          <div className="flex items-center gap-2">
            {selectedRoom && (
              <>
                <button className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors">
                  <Phone size={18} />
                </button>
                <button className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors">
                  <MoreVertical size={18} />
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Property Info Bar */}
        {selectedRoom && currentRoom && (
          <div className="flex items-center gap-3 px-5 py-3 bg-blue-50 border-b border-blue-100 flex-shrink-0">
            <div className="flex-1">
              <p className="text-xs text-blue-500 font-medium">관련 매물</p>
              <p className="text-sm font-bold text-slate-800">
                {currentRoom.type} · {currentRoom.address}
              </p>
            </div>
            <span className="text-xs bg-blue-600 text-white px-2.5 py-1 rounded-full font-medium">
              협의중
            </span>
          </div>
        )}

        {/* Content */}
        {!selectedRoom ? (
          /* Room List */
          <div className="flex-1 overflow-y-auto">
            <div className="px-5 py-4">
              <p className="text-xs font-medium text-slate-400 mb-3">최근 대화</p>
              <div className="space-y-1">
                {chatRooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room.id)}
                    className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all text-left group"
                  >
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                        {room.avatar}
                      </div>
                      {room.unread > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                          {room.unread}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-0.5">
                        <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {room.name}
                        </p>
                        <p className="text-xs text-slate-400">{room.lastTime}</p>
                      </div>
                      <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                        <MapPin size={10} className="flex-shrink-0" />
                        <span className="truncate">{room.address} · {room.type}</span>
                      </p>
                      <p className="text-sm text-slate-600 truncate">{room.lastMessage}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Chat Messages */
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 bg-slate-50">
              {currentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${msg.sender === "me" ? "flex-row-reverse" : "flex-row"}`}
                >
                  {msg.sender === "other" && (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 mb-1">
                      {currentRoom?.avatar}
                    </div>
                  )}
                  <div className={`flex flex-col gap-1 max-w-[72%] ${msg.sender === "me" ? "items-end" : "items-start"}`}>
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.sender === "me"
                          ? "bg-blue-600 text-white rounded-br-sm"
                          : "bg-white text-slate-800 rounded-bl-sm border border-slate-100"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <p className="text-[10px] text-slate-400 px-1">{msg.time}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="flex-shrink-0 px-4 py-3 bg-white border-t border-slate-100">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="메시지를 입력하세요..."
                  className="flex-1 h-11 px-4 rounded-full border-2 border-slate-200 focus:border-blue-500 outline-none text-sm transition-colors bg-slate-50 focus:bg-white"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputText.trim()}
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
                    inputText.trim()
                      ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-md shadow-blue-200"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
