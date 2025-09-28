import { useState } from "react";
import "./App.css";
function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    []
  );

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input }]);
    const userMessage = input;
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Gabim në server " },
      ]);
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-box">
        <div className="chatbot-header">Chatbot Pos.al</div>

        <div className="chatbot-messages">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`message ${m.role === "user" ? "user" : "assistant"}`}
            >
              {m.content}
            </div>
          ))}
        </div>

        <div className="chatbot-input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Shkruaj pyetjen..."
          />
          <button onClick={sendMessage}>Dërgo</button>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
