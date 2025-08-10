import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiSend, 
  FiMic, 
  FiPaperclip,
  FiZap,
  FiUser,
  FiMessageCircle,
  FiClock,
  FiMail,
  FiUsers,
  FiBarChart2
} from 'react-icons/fi';

const Chat = ({ selectedRole }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: `Hi there! I'm your White Collar AI assistant. I can help you with workplace tasks like pulling data, sending emails, assigning work, and more. How can I assist you today?`,
      timestamp: new Date().toISOString(),
      suggestions: [
        "Show me this week's project updates",
        "Send email to team about meeting",
        "Assign task to Daniel Kim",
        "Pull sales data for Q3"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const examplePrompts = [
    {
      category: "Data & Analytics",
      icon: FiBarChart2,
      color: "text-blue-500",
      prompts: [
        "Show me the project completion rates for this quarter",
        "Pull the team productivity metrics for last month",
        "Get me the budget vs actual spending for Project Atlas",
        "What are the top 3 bottlenecks in our current projects?",
        "Generate a summary of all pending approvals"
      ]
    },
    {
      category: "Communication",
      icon: FiMail,
      color: "text-green-500",
      prompts: [
        "Send an email to the design team about tomorrow's review meeting",
        "Draft a project status update for stakeholders",
        "Notify Alex Johnson about the budget approval",
        "Send a reminder to all team members about the deadline",
        "Create a meeting invite for the client presentation"
      ]
    },
    {
      category: "Task Management",
      icon: FiUsers,
      color: "text-purple-500",
      prompts: [
        "Assign the UI mockup task to Priya Patel with a 3-day deadline",
        "Create a new task for database optimization and assign to Maria Lopez",
        "Move the client feedback task to Daniel Kim",
        "Set up a recurring weekly standup for the Atlas team",
        "Mark the design review task as completed"
      ]
    },
    {
      category: "Quick Actions",
      icon: FiZap,
      color: "text-orange-500",
      prompts: [
        "Block my calendar for the next 2 hours for deep work",
        "Reschedule all meetings for tomorrow afternoon",
        "Find an available 1-hour slot for the team next week",
        "Cancel the 3 PM meeting and notify attendees",
        "Create a new project called 'Mobile App Redesign'"
      ]
    }
  ];

  const quickActions = [
    { text: "Show project updates", icon: FiBarChart2 },
    { text: "Send team email", icon: FiMail },
    { text: "Assign new task", icon: FiUsers },
    { text: "Schedule meeting", icon: FiClock },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response = generateAIResponse(message);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: response.content,
        timestamp: new Date().toISOString(),
        suggestions: response.suggestions,
        actionData: response.actionData
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (input) => {
    const lowerInput = input.toLowerCase();
    
    // Data & Analytics responses
    if (lowerInput.includes('project') && (lowerInput.includes('update') || lowerInput.includes('status'))) {
      return {
        content: "Here are this week's project updates:\n\n• Project Atlas: 65% complete, on track for September deadline\n• Project Orion: 40% complete, currently on hold pending client feedback\n• Website Redesign: 45% complete, slightly behind schedule\n\nWould you like me to send a detailed report to stakeholders?",
        suggestions: ["Send detailed report", "Show budget breakdown", "View team assignments"],
        actionData: { type: 'project_status' }
      };
    }
    
    if (lowerInput.includes('sales') || lowerInput.includes('budget') || lowerInput.includes('metrics')) {
      return {
        content: "I've pulled the latest financial data:\n\n💰 Q3 Revenue: $285,000 (+12% vs Q2)\n📊 Project Atlas Budget: $45k spent of $60k allocated\n📈 Team productivity up 8% this month\n\nShall I generate a detailed financial report?",
        suggestions: ["Generate full report", "Export to Excel", "Schedule finance review"],
        actionData: { type: 'financial_data' }
      };
    }

    // Communication responses
    if (lowerInput.includes('email') || lowerInput.includes('send') || lowerInput.includes('notify')) {
      return {
        content: "I can help you with that email. Here's a draft:\n\n**To:** Team Members\n**Subject:** Project Update & Next Steps\n\n*Hi team, I wanted to share some updates on our current projects and outline our next steps...*\n\nWould you like me to customize this further or send it now?",
        suggestions: ["Customize email", "Send now", "Add recipients"],
        actionData: { type: 'email_draft' }
      };
    }

    // Task Management responses
    if (lowerInput.includes('assign') || lowerInput.includes('task')) {
      const teamMember = extractTeamMember(lowerInput);
      return {
        content: `I'll create and assign the task${teamMember ? ` to ${teamMember}` : ''}:\n\n📋 **Task Created**\n• Title: ${extractTaskTitle(lowerInput)}\n• Assigned to: ${teamMember || 'Select team member'}\n• Due date: ${extractDeadline(lowerInput) || 'To be set'}\n• Priority: Medium\n\nTask has been created and notification sent!`,
        suggestions: ["View task details", "Assign another task", "Set reminder"],
        actionData: { type: 'task_created' }
      };
    }

    // Quick Actions responses
    if (lowerInput.includes('calendar') || lowerInput.includes('meeting') || lowerInput.includes('schedule')) {
      return {
        content: "I've checked your calendar:\n\n📅 **Available Slots This Week:**\n• Tomorrow 2:00 PM - 3:00 PM\n• Wednesday 10:00 AM - 11:30 AM\n• Friday 1:00 PM - 2:30 PM\n\nWhich slot would you prefer for the meeting?",
        suggestions: ["Book tomorrow 2 PM", "Find next week slots", "Create recurring meeting"],
        actionData: { type: 'calendar_check' }
      };
    }

    // Default response
    return {
      content: "I understand you'd like help with that. As an AI assistant, I can help you with:\n\n• 📊 Pulling data and generating reports\n• 📧 Drafting and sending emails\n• 👥 Assigning tasks to team members\n• 📅 Managing your calendar\n• 💼 Project management tasks\n\nCould you provide more details about what you need?",
      suggestions: ["Show project data", "Draft an email", "Assign a task", "Check calendar"],
      actionData: null
    };
  };

  const extractTeamMember = (input) => {
    const names = ['daniel kim', 'priya patel', 'alex johnson', 'maria lopez', 'john smith', 'samantha lee'];
    return names.find(name => input.toLowerCase().includes(name)) || null;
  };

  const extractTaskTitle = (input) => {
    if (input.includes('ui') || input.includes('mockup')) return 'UI Mockup Design';
    if (input.includes('database')) return 'Database Optimization';
    if (input.includes('review')) return 'Code Review';
    return 'New Task';
  };

  const extractDeadline = (input) => {
    if (input.includes('3 day')) return '3 days';
    if (input.includes('week')) return '1 week';
    if (input.includes('tomorrow')) return 'Tomorrow';
    return null;
  };

  const handleQuickAction = (action) => {
    handleSendMessage(action);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link 
                to="/dashboard" 
                className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <FiArrowLeft className="text-xl" />
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <FiMessageCircle className="text-white text-sm" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">AI Assistant</h1>
                  <p className="text-sm text-slate-500">Your workplace companion</p>
                </div>
              </div>
            </div>
            <div className="text-sm text-slate-500">
              Online • Powered by White Collar AI
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl mx-auto w-full flex">
        {/* Example Prompts Sidebar */}
        <div className="w-80 bg-white border-r border-slate-200 p-6 overflow-y-auto">
          <h3 className="font-semibold text-slate-800 mb-4">Example Prompts</h3>
          
          <div className="space-y-6">
            {examplePrompts.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div key={index}>
                  <div className="flex items-center space-x-2 mb-3">
                    <IconComponent className={`text-lg ${category.color}`} />
                    <h4 className="font-medium text-slate-700 text-sm">{category.category}</h4>
                  </div>
                  <div className="space-y-2">
                    {category.prompts.map((prompt, promptIndex) => (
                      <button
                        key={promptIndex}
                        onClick={() => handleSendMessage(prompt)}
                        className="block w-full text-left text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-50 p-2 rounded-lg transition-colors"
                      >
                        "{prompt}"
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex space-x-3 max-w-2xl ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' ? 'bg-blue-500' : 'bg-slate-100'
                  }`}>
                    {message.type === 'user' ? (
                      <FiUser className="text-white text-sm" />
                    ) : (
                      <FiMessageCircle className="text-slate-600 text-sm" />
                    )}
                  </div>

                  {/* Message Content */}
                  <div className={`rounded-lg px-4 py-3 ${
                    message.type === 'user' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-white border border-slate-200'
                  }`}>
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {message.content}
                    </div>
                    
                    {/* Suggestions */}
                    {message.suggestions && (
                      <div className="mt-3 pt-3 border-t border-slate-200 space-y-2">
                        <div className="text-xs text-slate-500 mb-2">Suggestions:</div>
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="block w-full text-left text-sm bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-lg transition-colors text-slate-700"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="text-xs text-slate-400 mt-2">
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex space-x-3 max-w-2xl">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <FiMessageCircle className="text-slate-600 text-sm" />
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg px-4 py-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-6 py-3 border-t bg-slate-50">
            <div className="flex space-x-2 mb-3">
              {quickActions.map((action, index) => {
                const IconComponent = action.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action.text)}
                    className="flex items-center space-x-2 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm hover:bg-slate-50 transition-colors"
                  >
                    <IconComponent className="text-slate-500" />
                    <span>{action.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-6 pt-0">
            <div className="flex items-center space-x-3 bg-white border border-slate-300 rounded-lg px-4 py-3">
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <FiPaperclip className="text-lg" />
              </button>
              
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder="Ask me anything about your work..."
                className="flex-1 bg-transparent outline-none text-slate-800 placeholder-slate-500"
              />
              
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <FiMic className="text-lg" />
              </button>
              
              <button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim()}
                className={`p-2 rounded-lg transition-colors ${
                  inputValue.trim()
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <FiSend className="text-lg" />
              </button>
            </div>
            
            <div className="text-xs text-slate-500 text-center mt-2">
              AI responses are simulated for this preview. In production, this would connect to real AI services.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
