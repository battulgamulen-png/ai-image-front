"use client";

import { useState, useRef, useEffect } from "react";
import { Send, RefreshCcw } from "lucide-react";
import axios from "axios";
type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: "assistant", text: "How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll доош автоматаар
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now(), role: "user", text: input };
    const newMessages = [...messages, userMessage];

    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const { data } = await axios.post(
        "https://ai-image-back-rfqe.onrender.com/chat",
        {
          messages: newMessages.map((m) => ({ role: m.role, text: m.text })),
        }
      );

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        text: data.reply || "No response from AI.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: Message = {
        id: Date.now() + 2,
        role: "assistant",
        text: "Error: could not get AI response.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const refreshChat = () => {
    setMessages([
      { id: 1, role: "assistant", text: "How can I help you today?" },
    ]);
    setInput("");
  };

  return (
    <div className="w-100 h-[600px] bg-white border rounded-xl shadow-md flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <h2 className="font-semibold text-sm">Chat assistant</h2>
        <button
          onClick={refreshChat}
          className="text-gray-400 hover:text-black transition"
          title="Refresh chat"
        >
          <RefreshCcw size={16} />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 p-4 space-y-3 overflow-y-auto flex flex-col"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`max-w-[80%] px-4 py-2 rounded-xl text-sm break-words ${
              msg.role === "assistant"
                ? "bg-black text-white self-start"
                : "bg-gray-200 text-black self-end"
            }`}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="max-w-[80%] px-4 py-2 rounded-xl text-sm bg-gray-100 text-gray-600 self-start">
            AI is typing...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-3 py-2 text-sm border rounded-lg outline-none"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center disabled:opacity-50"
          disabled={loading}
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
