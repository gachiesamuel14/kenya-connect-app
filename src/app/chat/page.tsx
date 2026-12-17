"use client";

import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { from: "them", text: "Habari! Nice to match with you 😊" },
    { from: "me", text: "Hello! How are you?" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input) return;
    setMessages([...messages, { from: "me", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "them", text: "That's cool! Where in Kenya are you from?" }]);
    }, 1000);
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg flex flex-col h-[600px]">
      <div className="p-4 border-b font-bold">Chat with Amina</div>
      <div className="flex-1 p-4 overflow-y-auto space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-xs p-3 rounded-2xl ${m.from === "me" ? "bg-orange-600 text-white" : "bg-gray-200"}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t flex gap-2">
        <input
          className="flex-1 border p-3 rounded-full"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && send()}
          placeholder="Type a message..."
        />
        <button onClick={send} className="bg-orange-600 text-white px-6 rounded-full">Send</button>
      </div>
    </div>
  );
}
