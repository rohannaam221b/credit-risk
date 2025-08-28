import React, { useState, useEffect, useRef } from 'react';
import { Home, MessageCircle, Search, FileText, BarChart3, Settings, Send, Paperclip, Mic, Bot, User, Moon, Sun } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Avatar, AvatarFallback } from './components/ui/avatar';
import { Badge } from './components/ui/badge';
import { Card } from './components/ui/card';

// Types
interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  options?: string[];
}

interface ConversationState {
  step: number;
  selectedService?: number;
  selectedCardType?: number;
  selectedOperation?: number;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationState, setConversationState] = useState<ConversationState>({ step: 0 });
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when new messages are added
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize with greeting message
  useEffect(() => {
    const initialMessage: Message = {
      id: '1',
      content: 'Hello! Welcome to CreditBot Credit & Risk Services 🤖\n\nI can help you with credit card operations, loan applications, and proactive risk monitoring using AI-driven insights.\n\nPlease choose a service:',
      isUser: false,
      timestamp: new Date(),
      options: [
        '1️⃣ Credit Card Services',
        '2️⃣ Loan Services', 
        '3️⃣ Risk Insights'
      ]
    };
    setMessages([initialMessage]);
  }, []);

  // Simulate typing indicator
  const showTypingIndicator = (callback: () => void, delay: number = 1500) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, delay);
  };

  // Add message to conversation
  const addMessage = (content: string, isUser: boolean, options?: string[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      isUser,
      timestamp: new Date(),
      options
    };
    setMessages(prev => [...prev, newMessage]);
  };

  // Handle service selection
  const handleServiceSelection = (serviceNumber: number, serviceText: string) => {
    addMessage(serviceText, true);
    
    showTypingIndicator(() => {
      if (serviceNumber === 1) {
        // Credit Card Services
        const response = "Excellent! You selected Credit Card Services. What type of credit card are you interested in?";
        const cardOptions = [
          '💳 Classic/Standard',
          '🏆 Gold',
          '💎 Platinum',
          '⭐ Titanium/Premium',
          '🤝 Co-branded/Partner',
          '🏢 Business/Corporate'
        ];
        addMessage(response, false, cardOptions);
        setConversationState({ step: 1, selectedService: serviceNumber });
      } else if (serviceNumber === 2) {
        // Loan Services
        const response = "Great choice! I can help you with loan services. What type of loan are you looking for?";
        const loanOptions = [
          '🏠 Home Loan',
          '🚗 Auto Loan',
          '👨‍💼 Personal Loan',
          '📚 Education Loan',
          '💼 Business Loan',
          '🔄 Loan Against Property'
        ];
        addMessage(response, false, loanOptions);
        setConversationState({ step: 1, selectedService: serviceNumber });
      } else if (serviceNumber === 3) {
        // Risk Insights
        const response = "Perfect! I can provide comprehensive risk insights and monitoring. What would you like to explore?";
        const riskOptions = [
          '📊 Portfolio Risk Analysis',
          '🚨 Real-time Risk Alerts',
          '📈 Credit Score Monitoring',
          '🎯 Risk Factor Assessment',
          '📋 Compliance Reports',
          '🔍 Fraud Detection'
        ];
        addMessage(response, false, riskOptions);
        setConversationState({ step: 1, selectedService: serviceNumber });
      }
    });
  };

  // Handle card type selection
  const handleCardTypeSelection = (cardIndex: number, cardText: string) => {
    addMessage(cardText, true);
    
    showTypingIndicator(() => {
      const response = `Excellent! You selected ${cardText}. What would you like to do today?`;
      const operationOptions = [
        '1️⃣ Apply for new card',
        '2️⃣ Check application status',
        '3️⃣ Credit limit change',
        '4️⃣ Block/Report lost card',
        '5️⃣ View transactions',
        '6️⃣ Raise dispute',
        '7️⃣ Card benefits',
        '8️⃣ Pay bill',
        '9️⃣ Redeem rewards',
        '🔟 Risk insights'
      ];
      addMessage(response, false, operationOptions);
      setConversationState({ 
        step: 2, 
        selectedService: conversationState.selectedService,
        selectedCardType: cardIndex 
      });
    });
  };

  // Handle operation selection
  const handleOperationSelection = (operationIndex: number, operationText: string) => {
    addMessage(operationText, true);
    
    showTypingIndicator(() => {
      let response = '';
      
      switch(operationIndex) {
        case 0: // Apply for new card
          response = `Great! I'll help you apply for a new card. Here's what I need:\n\n📋 Required Information:\n• Full Name\n• Date of Birth\n• PAN Number\n• Annual Income\n• Contact Details\n\n🤖 AI Processing:\n• Document analysis and verification\n• Credit risk scoring\n• Eligibility assessment\n\n📊 Expected Outcome:\n• Application status\n• Risk score (1-1000)\n• Approved credit limit\n\nWould you like to start the application process?`;
          break;
        case 1: // Check application status
          response = `I can help you check your application status. Please provide your application reference number or registered mobile number.\n\n🔍 What I'll show you:\n• Current application stage\n• Processing timeline\n• Required documents (if any)\n• Expected completion date`;
          break;
        case 2: // Credit limit change
          response = `I can help you request a credit limit change. Our AI will analyze:\n\n📈 Factors Considered:\n• Payment history\n• Current utilization\n• Income assessment\n• Risk profile\n\n⚡ Instant Decision:\nMost requests are processed within minutes using our advanced risk algorithms.\n\nWhat's your current credit limit and desired new limit?`;
          break;
        default:
          response = `I'm processing your request for "${operationText}". Our AI-powered system will provide you with personalized insights and recommendations.\n\nPlease provide any additional details or ask specific questions about this service.`;
      }
      
      addMessage(response, false);
      setConversationState({ 
        step: 3, 
        selectedService: conversationState.selectedService,
        selectedCardType: conversationState.selectedCardType,
        selectedOperation: operationIndex
      });
    });
  };

  // Handle option button clicks
  const handleOptionClick = (optionIndex: number, optionText: string) => {
    if (conversationState.step === 0) {
      handleServiceSelection(optionIndex + 1, optionText);
    } else if (conversationState.step === 1 && conversationState.selectedService === 1) {
      handleCardTypeSelection(optionIndex, optionText);
    } else if (conversationState.step === 2) {
      handleOperationSelection(optionIndex, optionText);
    }
  };

  // Handle sending messages
  const handleSendMessage = () => {
    if (inputValue.trim()) {
      addMessage(inputValue, true);
      setInputValue('');
      
      showTypingIndicator(() => {
        addMessage("Thank you for your message. Our AI is analyzing your request and will provide a personalized response based on your profile and current conversation context.", false);
      });
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const sidebarItems = [
    { icon: Home, label: 'Home', active: false },
    { icon: MessageCircle, label: 'Chatbot', active: true },
    { icon: Search, label: 'User Search', active: false },
    { icon: FileText, label: 'Credit Reports', active: false },
    { icon: BarChart3, label: 'Risk Analytics', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  const quickActions = [
    'Credit Score Analysis',
    'Loan Application Review',
    'Risk Factor Assessment', 
    'Portfolio Analysis',
    'Regulatory Compliance'
  ];

  const riskMetrics = [
    { label: 'Default Rate', value: '2.3%', status: 'success' },
    { label: 'Avg Credit Score', value: '742', status: 'neutral' },
    { label: 'Portfolio Risk', value: 'Medium', status: 'warning' },
    { label: 'Processing Queue', value: '127', status: 'neutral' },
  ];

  return (
    <div className={`h-screen flex ${isDarkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <div className={`${isSidebarCollapsed ? 'w-16' : 'w-72'} bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 transition-all duration-300 flex flex-col`}>
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            {!isSidebarCollapsed && (
              <div>
                <h2 className="font-semibold text-slate-900 dark:text-white">CreditBot</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Risk & Analytics</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {sidebarItems.map((item, index) => (
              <button
                key={index}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  item.active 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {!isSidebarCollapsed && <span>{item.label}</span>}
              </button>
            ))}
          </div>
        </nav>

        {/* Dark Mode Toggle */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-700">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleDarkMode}
            className="w-full justify-start gap-3"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            {!isSidebarCollapsed && <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>}
          </Button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-slate-800">
        {/* Chat Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Credit Risk Assistant</h1>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600 dark:text-green-400">Online</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="lg:hidden"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.isUser ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
            >
              {!message.isUser && (
                <Avatar className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500">
                  <AvatarFallback>
                    <Bot className="w-5 h-5 text-white" />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className={`max-w-md ${message.isUser ? 'order-first' : ''}`}>
                <div
                  className={`p-4 rounded-2xl ${
                    message.isUser
                      ? 'bg-blue-500 text-white rounded-br-md'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white rounded-bl-md'
                  }`}
                >
                  <p className="whitespace-pre-line">{message.content}</p>
                </div>
                
                {message.options && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {message.options.map((option, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleOptionClick(index, option)}
                        className="text-left justify-start h-auto p-3 border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 hover:scale-[1.02]"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                )}
                
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>

              {message.isUser && (
                <Avatar className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500">
                  <AvatarFallback>
                    <User className="w-5 h-5 text-white" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 justify-start animate-in slide-in-from-bottom-2 duration-300">
              <Avatar className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500">
                <AvatarFallback>
                  <Bot className="w-5 h-5 text-white" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-2xl rounded-bl-md">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about credit risk, loan analysis, or upload documents..."
                className="pr-20 h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-600 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Mic className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button 
              onClick={handleSendMessage}
              className="h-12 w-12 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white"
              disabled={!inputValue.trim()}
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-80 bg-slate-50 dark:bg-slate-900 border-l border-slate-200 dark:border-slate-700 p-6 hidden lg:block">
        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-2">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {action}
              </Button>
            ))}
          </div>
        </div>

        {/* Risk Metrics */}
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Risk Metrics</h3>
          <div className="space-y-4">
            {riskMetrics.map((metric, index) => (
              <Card key={index} className="p-4 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-300">{metric.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">{metric.value}</span>
                    <Badge 
                      variant={metric.status === 'success' ? 'default' : metric.status === 'warning' ? 'secondary' : 'outline'}
                      className={
                        metric.status === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                        metric.status === 'warning' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' :
                        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }
                    >
                      {metric.status === 'success' ? '●' : metric.status === 'warning' ? '●' : '●'}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}