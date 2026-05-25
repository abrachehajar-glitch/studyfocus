import React, { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import './AiAssistantPage.css';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

const AiAssistantPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hello! I'm your FocusFlow AI assistant. I can help you plan your courses, schedule your tasks, or give you advice on time management. What do you need help with today?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate AI typing delay and generate dynamic response
    setTimeout(() => {
      let responseText = "I'm not quite sure how to help with that. Could you try asking about planning your schedule, course recommendations, or time management tips?";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes('plan') || lowerText.includes('schedule') || lowerText.includes('week')) {
        responseText = "I can certainly help plan your schedule! Based on your current focus areas, I recommend starting with your hardest subject (like Artificial Intelligence) in the morning when your energy is high. Shall we block out a 2-hour Pomodoro session for tomorrow at 9 AM?";
      } else if (lowerText.includes('time') || lowerText.includes('manage') || lowerText.includes('better')) {
        responseText = "Time management is key! Try the Pomodoro technique: 25 minutes of intense focus, followed by a 5-minute break. I can start a session for you right now if you're ready.";
      } else if (lowerText.includes('software') || lowerText.includes('engineering')) {
        responseText = "For Software Engineering, I suggest breaking down your project into smaller milestones. First, focus on finalizing the architecture. Have you reviewed the design patterns module yet?";
      } else if (lowerText.includes('hello') || lowerText.includes('hi')) {
        responseText = "Hello again! Ready to tackle your study goals for today?";
      }

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseText
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1200);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const prompts = [
    "Help me plan my week",
    "Suggest a study schedule for Software Engineering",
    "How do I manage my time better?"
  ];

  return (
    <div className="page-container ai-page">
      <div className="page-header">
        <h1>AI Study Assistant</h1>
        <p>Your personal guide for course planning and time management.</p>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-bubble ${msg.sender}`}>
              <div className="message-avatar">
                {msg.sender === 'ai' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="message-content">
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="chat-input-area">
          <div className="prompts-container">
            {prompts.map((prompt, idx) => (
              <button 
                key={idx} 
                className="prompt-pill"
                onClick={() => handleSend(prompt)}
              >
                <Sparkles size={14} /> {prompt}
              </button>
            ))}
          </div>
          
          <div className="input-wrapper">
            <textarea 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask me anything..."
              rows={1}
            />
            <button className="send-btn" onClick={() => handleSend()}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiAssistantPage;
