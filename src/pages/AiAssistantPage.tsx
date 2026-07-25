import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Paperclip, FileText, X, CheckCircle, XCircle, BookOpen, BrainCircuit } from 'lucide-react';
import './AiAssistantPage.css';

interface QuizOption {
  label: string;
  text: string;
}

interface QuizData {
  question: string;
  options: QuizOption[];
  correctLabel: string;
  explanation: string;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  quizData?: QuizData;
  isLoading?: boolean;
}

// A rich, multi-section summary template
const generateDetailedSummary = (fileName: string): string => {
  return `📄 **Analysis Complete: ${fileName}**

---

## 📚 Chapter Overview
This document covers the core principles of **Software Engineering** — a discipline concerned with the systematic development of reliable, efficient, and maintainable software systems. The material spans five major sections.

---

## 🔑 Key Concepts

**1. Software Development Life Cycle (SDLC)**
The SDLC is a structured process used for planning, creating, testing, and deploying software:
• **Planning** – Define scope, cost, and feasibility.
• **Analysis** – Gather and document requirements from stakeholders.
• **Design** – Architect the system, define data models and interfaces.
• **Implementation** – Write and unit-test the code.
• **Testing** – Integration, system, and user acceptance testing.
• **Deployment** – Release to production and monitor.
• **Maintenance** – Fix bugs, release updates, and improve features.

---

**2. Design Principles**
Good software design follows these fundamental principles:
• **Modularity** – Breaking a system into independent modules that can be developed and tested separately.
• **High Cohesion** – All elements within a module are closely related and serve a single, focused purpose.
• **Low Coupling** – Modules depend on each other as little as possible, making changes easier to manage.
• **Abstraction** – Hiding complex implementation details and exposing only what is necessary.
• **Encapsulation** – Bundling data and the methods that operate on it together within a class.

---

**3. Software Architecture Patterns**
Architecture defines the high-level structure of a software system:
• **Monolithic Architecture** – All components are packaged and deployed as a single unit. Simple to develop but hard to scale.
• **Microservices Architecture** – The application is split into many small, independent services that communicate via APIs. Highly scalable and maintainable.
• **MVC (Model-View-Controller)** – Separates the application into three components: Model (data), View (UI), and Controller (logic).

---

**4. Agile Methodology**
Agile is an iterative, incremental approach to software development:
• Work is broken into **Sprints** (typically 2-4 weeks).
• Daily **Standups** keep the team aligned.
• A **Scrum Master** facilitates the process.
• The **Product Backlog** contains a prioritized list of features.
• Agile values **working software** and **customer collaboration** over documentation and rigid plans.

---

**5. Testing Strategies**
Ensuring software quality through multiple layers:
• **Unit Testing** – Test individual functions or components in isolation.
• **Integration Testing** – Verify that combined components work correctly together.
• **Regression Testing** – Ensure that new changes don't break existing functionality.
• **User Acceptance Testing (UAT)** – Validate the software meets business requirements from the end-user's perspective.

---

## ✅ Key Takeaways
1. The SDLC provides a roadmap for every software project.
2. High cohesion and low coupling are the hallmarks of great design.
3. Microservices are preferred for large, scalable systems.
4. Agile prioritizes flexibility and customer feedback.
5. No software is complete without a robust testing strategy.

---

Are you ready to test your knowledge with a quiz? 🎯`;
};

const quizQuestions: QuizData[] = [
  {
    question: "Which design principle ensures that all elements within a module are closely related and serve a single, well-defined purpose?",
    options: [
      { label: "A", text: "Low Coupling" },
      { label: "B", text: "Abstraction" },
      { label: "C", text: "High Cohesion" },
      { label: "D", text: "Encapsulation" },
    ],
    correctLabel: "C",
    explanation: "Correct! ✅ High Cohesion means all parts of a module are closely related and work toward a single purpose. This makes modules easier to understand and maintain."
  },
  {
    question: "In Agile methodology, what is a 'Sprint'?",
    options: [
      { label: "A", text: "A type of software testing technique" },
      { label: "B", text: "A time-boxed iteration, typically 2-4 weeks, where a set of features is built" },
      { label: "C", text: "A tool used for version control" },
      { label: "D", text: "A meeting held once a year to review the project" },
    ],
    correctLabel: "B",
    explanation: "Correct! ✅ A Sprint is a fixed-length iteration (usually 2-4 weeks) in which a team completes a defined set of tasks from the product backlog."
  },
  {
    question: "Which architectural pattern separates an application into Model, View, and Controller components?",
    options: [
      { label: "A", text: "Monolithic Architecture" },
      { label: "B", text: "Microservices" },
      { label: "C", text: "Serverless" },
      { label: "D", text: "MVC (Model-View-Controller)" },
    ],
    correctLabel: "D",
    explanation: "Correct! ✅ MVC separates concerns into the Model (data), View (UI), and Controller (business logic), making applications much easier to maintain and test."
  }
];

// Quiz Card Component
const QuizCard: React.FC<{
  quizData: QuizData;
  onAnswer: (isCorrect: boolean, selectedLabel: string) => void;
}> = ({ quizData, onAnswer }) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (label: string) => {
    if (selected) return; // prevent re-answering
    setSelected(label);
    const isCorrect = label === quizData.correctLabel;
    onAnswer(isCorrect, label);
  };

  const getOptionClass = (label: string) => {
    if (!selected) return 'quiz-option';
    if (label === quizData.correctLabel) return 'quiz-option correct';
    if (label === selected) return 'quiz-option incorrect';
    return 'quiz-option dimmed';
  };

  return (
    <div className="quiz-card">
      <div className="quiz-card-header">
        <BrainCircuit size={20} />
        <span>Quick Quiz</span>
      </div>
      <p className="quiz-question">{quizData.question}</p>
      <div className="quiz-options">
        {quizData.options.map((opt) => (
          <button
            key={opt.label}
            className={getOptionClass(opt.label)}
            onClick={() => handleSelect(opt.label)}
            disabled={!!selected}
          >
            <span className="option-label">{opt.label}</span>
            <span className="option-text">{opt.text}</span>
            {selected && opt.label === quizData.correctLabel && (
              <CheckCircle size={18} className="option-icon correct-icon" />
            )}
            {selected && opt.label === selected && opt.label !== quizData.correctLabel && (
              <XCircle size={18} className="option-icon incorrect-icon" />
            )}
          </button>
        ))}
      </div>
      {selected && (
        <div className={`quiz-feedback ${selected === quizData.correctLabel ? 'correct-feedback' : 'incorrect-feedback'}`}>
          <p>{selected === quizData.correctLabel ? quizData.explanation : `Not quite! ❌ The correct answer is ${quizData.correctLabel}. ${quizData.explanation.replace('Correct! ✅ ', '')}`}</p>
        </div>
      )}
    </div>
  );
};


const AiAssistantPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hello! I'm your FocusFlow AI Study Assistant. 👋\n\nUpload a PDF of your lesson and I'll give you a detailed revision summary, then quiz you on the key concepts!\n\nYou can also ask me about course planning and time management."
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [chatPhase, setChatPhase] = useState<'idle' | 'awaiting_quiz_response' | 'in_quiz'>('idle');
  const [isTyping, setIsTyping] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const addAiMessage = (text: string, quizData?: QuizData) => {
    setIsTyping(false);
    const msg: Message = {
      id: Date.now().toString(),
      sender: 'ai',
      text,
      quizData
    };
    setMessages(prev => [...prev, msg]);
  };

  const handleSend = (text: string = inputValue) => {
    const hasText = text.trim().length > 0;
    if (!hasText && !selectedFile) return;

    let userText = text.trim();
    if (selectedFile) {
      userText = userText ? `${userText}` : `Please analyze this lesson.`;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: selectedFile ? `📎 ${selectedFile.name}\n${userText}` : userText
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    const currentFile = selectedFile;
    removeFile();
    setIsTyping(true);

    setTimeout(() => {
      if (currentFile) {
        addAiMessage(generateDetailedSummary(currentFile.name));
        setChatPhase('awaiting_quiz_response');
      } else if (chatPhase === 'awaiting_quiz_response') {
        const lower = text.toLowerCase();
        if (lower.includes('yes') || lower.includes('ready') || lower.includes('ok') || lower.includes('sure') || lower.includes('quiz') || lower.includes('go')) {
          addAiMessage("Excellent! Let's see what you've learned. Here's your first question:", quizQuestions[0]);
          setChatPhase('in_quiz');
        } else {
          addAiMessage("No problem! Come back when you're ready to test your knowledge. You can also upload another PDF or ask me anything! 😊");
          setChatPhase('idle');
        }
      } else {
        // Standard chat
        let responseText = "I'm not quite sure how to help with that. Try uploading a PDF lesson, or asking about planning your schedule!";
        const lower = text.toLowerCase();
        if (lower.includes('plan') || lower.includes('schedule') || lower.includes('week')) {
          responseText = "I can certainly help plan your schedule! I recommend starting with your hardest subject in the morning when your energy is highest, and using the Pomodoro timer for focused 25-minute sessions. Want me to set one up? 🎯";
        } else if (lower.includes('time') || lower.includes('manage')) {
          responseText = "Time management is key! Try the Pomodoro technique: 25 minutes of intense focus, followed by a 5-minute break. After 4 sessions, take a longer 15-30 minute break. Head to the Pomodoro page to start! ⏱️";
        } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
          responseText = "Hello again! 👋 Ready to tackle your study goals? Upload a PDF lesson or tell me what subject you want to work on today!";
        }
        addAiMessage(responseText);
      }
    }, 1400);
  };

  const handleQuizAnswer = (_isCorrect: boolean, quizIndex: number) => {
    setTimeout(() => {
      const nextIndex = quizIndex + 1;
      if (nextIndex < quizQuestions.length) {
        setIsTyping(true);
        setTimeout(() => {
          addAiMessage(`Great! Question ${nextIndex + 1} of ${quizQuestions.length}:`, quizQuestions[nextIndex]);
          setIsTyping(false);
        }, 800);
      } else {
        setIsTyping(true);
        setTimeout(() => {
          addAiMessage("🎉 Quiz Complete! You've finished all the questions. Keep reviewing the summary to reinforce your knowledge. Upload another PDF or ask me anything!");
          setChatPhase('idle');
          setIsTyping(false);
        }, 800);
      }
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const prompts = [
    "Help me plan my week",
    "How do I manage my time better?"
  ];

  return (
    <div className="page-container ai-page">
      <div className="page-header">
        <div>
          <h1>AI Study Assistant</h1>
          <p>Upload a lesson PDF for a detailed summary and interactive quiz.</p>
        </div>
        <div className="ai-header-badge">
          <BookOpen size={16} />
          <span>Smart Study Mode</span>
        </div>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, _idx) => (
            <div key={msg.id} className={`message-bubble ${msg.sender}`}>
              <div className="message-avatar">
                {msg.sender === 'ai' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="message-content-wrapper">
                <div className="message-content">
                  <p>{msg.text}</p>
                </div>
                {msg.quizData && (
                  <QuizCard
                    quizData={msg.quizData}
                    onAnswer={(_isCorrect, _label) => handleQuizAnswer(_isCorrect, messages.filter(m => m.quizData).indexOf(msg))}
                  />
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="message-bubble ai">
              <div className="message-avatar"><Bot size={20} /></div>
              <div className="message-content typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <div className="prompts-container">
            {prompts.map((prompt, _idx) => (
              <button key={prompt} className="prompt-pill" onClick={() => handleSend(prompt)}>
                <Sparkles size={14} /> {prompt}
              </button>
            ))}
          </div>

          {selectedFile && (
            <div className="file-preview-pill">
              <FileText size={16} className="file-icon" />
              <span className="file-name">{selectedFile.name}</span>
              <button className="remove-file-btn" onClick={removeFile}><X size={14} /></button>
            </div>
          )}

          <div className="input-wrapper">
            <input type="file" accept=".pdf" ref={fileInputRef} style={{ display: 'none' }} onChange={handleFileSelect} />
            <button className="attach-btn" onClick={() => fileInputRef.current?.click()} title="Upload PDF Lesson">
              <Paperclip size={20} />
            </button>
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Upload a PDF or ask me anything..."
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
