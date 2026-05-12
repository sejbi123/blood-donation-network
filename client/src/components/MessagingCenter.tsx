import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, MessageCircle, Clock, CheckCheck } from "lucide-react";

interface Message {
  id: number;
  sender: string;
  senderRole: "donor" | "hospital" | "patient";
  content: string;
  timestamp: string;
  read: boolean;
  avatar: string;
}

interface Conversation {
  id: number;
  participantName: string;
  participantRole: "donor" | "hospital" | "patient";
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  avatar: string;
}

export default function MessagingCenter() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [messageText, setMessageText] = useState("");

  const conversations: Conversation[] = [
    {
      id: 1,
      participantName: "City General Hospital",
      participantRole: "hospital",
      lastMessage: "Thank you for your donation yesterday!",
      lastMessageTime: "2 hours ago",
      unreadCount: 0,
      avatar: "🏥",
    },
    {
      id: 2,
      participantName: "Emergency Medical Center",
      participantRole: "hospital",
      lastMessage: "We have an urgent O+ request. Can you help?",
      lastMessageTime: "15 min ago",
      unreadCount: 1,
      avatar: "🚨",
    },
    {
      id: 3,
      participantName: "Sarah Johnson",
      participantRole: "patient",
      lastMessage: "Thank you so much for saving my life!",
      lastMessageTime: "1 day ago",
      unreadCount: 0,
      avatar: "👩",
    },
  ];

  const messages: Message[] = [
    {
      id: 1,
      sender: "City General Hospital",
      senderRole: "hospital",
      content: "Thank you for your donation yesterday! Your O+ blood has been used to help 3 patients.",
      timestamp: "2 hours ago",
      read: true,
      avatar: "🏥",
    },
    {
      id: 2,
      sender: "You",
      senderRole: "donor",
      content: "Great to hear! Happy to help. When can I donate again?",
      timestamp: "1 hour ago",
      read: true,
      avatar: "👨",
    },
    {
      id: 3,
      sender: "City General Hospital",
      senderRole: "hospital",
      content: "You can donate again after 56 days. We'll send you a reminder!",
      timestamp: "1 hour ago",
      read: true,
      avatar: "🏥",
    },
  ];

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Handle message sending logic
      setMessageText("");
    }
  };

  return (
    <div className="flex h-[600px] gap-4">
      {/* Conversations List */}
      <div className="w-80 border border-white/20 rounded-lg overflow-hidden flex flex-col">
        <div className="p-4 border-b border-white/20 bg-gradient-to-r from-red-500/10 to-blue-500/10">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Messages
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map(conv => (
            <button
              key={conv.id}
              onClick={() => setSelectedConversation(conv.id)}
              className={`w-full p-4 border-b border-white/10 text-left hover:bg-white/5 transition-colors ${
                selectedConversation === conv.id ? "bg-white/10" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">{conv.avatar}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{conv.participantName}</p>
                  <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <div className="bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {conv.unreadCount}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 border border-white/20 rounded-lg overflow-hidden flex flex-col">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-white/20 bg-gradient-to-r from-red-500/10 to-blue-500/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-2xl">
                  {conversations.find(c => c.id === selectedConversation)?.avatar}
                </div>
                <div>
                  <p className="font-semibold">
                    {conversations.find(c => c.id === selectedConversation)?.participantName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {conversations.find(c => c.id === selectedConversation)?.participantRole}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                View Profile
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.senderRole === "donor" ? "justify-end" : "justify-start"}`}
                >
                  {msg.senderRole !== "donor" && <div className="text-2xl">{msg.avatar}</div>}
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.senderRole === "donor"
                        ? "bg-red-600 text-white rounded-br-none"
                        : "bg-white/10 text-foreground rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <div className="flex items-center gap-1 mt-1 justify-end">
                      <span className="text-xs opacity-70">{msg.timestamp}</span>
                      {msg.senderRole === "donor" && msg.read && (
                        <CheckCheck className="w-3 h-3" />
                      )}
                    </div>
                  </div>
                  {msg.senderRole === "donor" && <div className="text-2xl">👨</div>}
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-white/20 flex gap-2">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Button
                size="sm"
                onClick={handleSendMessage}
                className="bg-red-600 hover:bg-red-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Select a conversation to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
