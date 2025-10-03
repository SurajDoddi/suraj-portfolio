"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Minimize2 } from "lucide-react";
import { personalInfo } from "@/lib/data";

interface Message {
  type: 'bot' | 'user';
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { type: 'bot', text: "Hi! I'm Suraj's AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickResponses: { [key: string]: string } = {
    "hello": "Hello! Thanks for reaching out. I'm here to help you learn more about Suraj.",
    "hi": "Hi there! What would you like to know about Suraj?",
    "email": `You can reach Suraj at ${personalInfo.email}`,
    "contact": `Feel free to connect with Suraj via:\n📧 Email: ${personalInfo.email}\n📱 Phone: ${personalInfo.phone}\n💼 LinkedIn: ${personalInfo.linkedin}`,
    "phone": `Suraj's phone number is ${personalInfo.phone}`,
    "linkedin": `Connect with Suraj on LinkedIn: ${personalInfo.linkedin}`,
    "github": `Check out Suraj's GitHub: ${personalInfo.github}`,
    "skills": "Suraj is skilled in C++, Python, TypeScript, JavaScript, Go, SQL, and has experience with React, Next.js, Node.js, and many more technologies. Check out the Skills section for more details!",
    "experience": "Suraj has experience as a Software Engineer and Data Scientist. Visit the Experience section to learn more about his professional journey!",
    "projects": "Suraj has worked on various exciting projects involving full-stack development, machine learning, and data analytics. Check out the Projects section!",
    "education": "Suraj is currently pursuing an MS in Computer Science at the University of Florida. Visit the Education section for more details!",
    "resume": "You can download Suraj's resume using the Resume button in the top navigation bar!",
    "help": "I can help you with:\n• Contact information\n• Skills and expertise\n• Work experience\n• Projects\n• Education background\n\nJust ask me anything!",
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase().trim();
    
    // Check for exact or partial matches
    for (const [key, response] of Object.entries(quickResponses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    // Default responses based on keywords
    if (lowerMessage.includes("who") || lowerMessage.includes("about")) {
      return "Suraj Doddi is a Software Engineer and Data Scientist specializing in full-stack development, machine learning, and data analytics. He's currently pursuing his MS in Computer Science at the University of Florida.";
    }
    
    if (lowerMessage.includes("work") || lowerMessage.includes("job")) {
      return "Suraj has professional experience in software engineering and data science. Check out the Experience section to learn more about his work history!";
    }

    if (lowerMessage.includes("location") || lowerMessage.includes("where")) {
      return "Suraj is based in Florida and is currently studying at the University of Florida.";
    }

    // Default fallback
    return "I'm here to help! You can ask me about Suraj's skills, experience, projects, education, or how to contact him. What would you like to know?";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    setInput("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(userMessage);
      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 p-5 bg-gradient-to-r from-blue-600 via-blue-700 to-amber-600 hover:from-blue-700 hover:via-blue-800 hover:to-amber-700 text-white rounded-full shadow-2xl transition-all hover:scale-110 z-50 animate-bounce border-2 border-white/20"
          aria-label="Open chat"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[32rem] bg-gradient-to-br from-slate-900/95 to-blue-900/95 backdrop-blur-xl rounded-2xl shadow-2xl z-50 flex flex-col animate-scale-in border-2 border-blue-400/30">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-amber-600 p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Suraj's Assistant</h3>
                <p className="text-white/80 text-xs">Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded-full transition-all"
              aria-label="Close chat"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl whitespace-pre-line ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-amber-600 text-white'
                      : 'bg-gradient-to-r from-blue-800/50 to-slate-800/50 text-blue-100 border border-blue-400/30'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gradient-to-r from-blue-800/50 to-slate-800/50 text-blue-100 p-3 rounded-2xl border border-blue-400/30">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-blue-400/30 bg-gradient-to-r from-slate-900/80 to-blue-900/80 backdrop-blur-xl rounded-2xl shadow-2xl z-50 flex flex-col animate-scale-in border-2 border-blue-400/30 rounded-b-2xl">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 bg-blue-800/50 text-blue-100 placeholder-blue-300 rounded-full border border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="p-3 bg-gradient-to-r from-blue-600 to-amber-600 text-white rounded-full hover:from-blue-700 hover:to-amber-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

