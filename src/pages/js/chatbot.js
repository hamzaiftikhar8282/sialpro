import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";
import "../css/chatbot.css";

const Chatbot = () => {
  const [userInput, setUserInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    const loadChats = async () => {
      const querySnapshot = await getDocs(collection(db, "industryChats"));
      const chats = querySnapshot.docs.map(doc => doc.data());
      setChatHistory(chats);
    };
    loadChats();
  }, []);

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const newMessage = {
      question: userInput,
      answer: generateAnswer(userInput),
      timestamp: serverTimestamp(),
    };

    await addDoc(collection(db, "industryChats"), newMessage);
    setChatHistory(prev => [...prev, newMessage]);
    setUserInput("");
  };

  const generateAnswer = (question) => {
    const lower = question.toLowerCase();
    if (lower.includes("erp")) return "Our ERP helps manage your business efficiently.";
    if (lower.includes("mobile")) return "We offer both iOS and Android mobile apps.";
    if (lower.includes("training")) return "We provide monthly professional training sessions.";
    if (lower.includes("support")) return "24/7 customer support is available.";
    return "Thank you for your question! We'll get back to you shortly.";
  };

  return (
    <div className="chatbot-container">
      <div className="chat-history">
        {chatHistory.map((chat, idx) => (
          <div key={idx} className="chat-message">
            <div className="user-question"><strong>You:</strong> {chat.question}</div>
            <div className="bot-answer"><strong>Bot:</strong> {chat.answer}</div>
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Ask something about our services..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default Chatbot;
