"use client";

import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I'm Rutuja Patil's AI Resume Assistant. Ask me about skills, projects, education, or career goals.",
    },
  ]);

  const [history, setHistory] = useState([]);

  const messagesEndRef = useRef(null);

  // Auto scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setHistory((prev) => [...prev, message]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: data.reply || "No response from AI.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Something went wrong. Please try again.",
        },
      ]);
    }

    setLoading(false);
    setMessage("");
  };

  return (
    <div className="flex h-screen bg-black text-white">

      {/* Sidebar */}
      <div className="w-72 bg-zinc-900 border-r border-zinc-800 p-4 overflow-y-auto">
        <h1 className="text-xl font-bold mb-6">
          AI Resume Chatbot
        </h1>

        <h2 className="font-semibold mb-3">
          Chat History
        </h2>

        <div className="space-y-2">
          {history.length === 0 ? (
            <div className="text-zinc-400 text-sm">
              No chat history yet
            </div>
          ) : (
            history.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-800 p-3 rounded-lg text-sm"
              >
                {item}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-col flex-1">

        {/* Header */}
        <div className="border-b border-zinc-800 p-4">
          <h2 className="text-lg font-semibold">
            Ask anything about Rutuja Patil
          </h2>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-4 flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-xl px-4 py-3 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-blue-600"
                    : "bg-zinc-800"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing Animation */}
          {loading && (
            <div className="bg-zinc-800 inline-flex gap-1 px-4 py-3 rounded-2xl">
              <span className="animate-bounce">•</span>
              <span className="animate-bounce">•</span>
              <span className="animate-bounce">•</span>
            </div>
          )}

          {/* Auto-scroll anchor */}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Box */}
        <div className="border-t border-zinc-800 p-4">
          <div className="flex gap-3">

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Ask about projects, skills, education..."
              className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 outline-none"
            />

            <button
              onClick={sendMessage}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"
            >
              Send
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}