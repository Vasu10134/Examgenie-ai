import React, { useState } from "react";
import { X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

interface ExamChatRobotProps {
  examName: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ExamChatRobot: React.FC<ExamChatRobotProps> = ({ examName }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hi! I'm your AI assistant for ${examName}. Ask me anything about this exam - study tips, exam format, difficulty, or preparation strategies!`,
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputMessage, examName),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const generateBotResponse = (question: string, examName: string): string => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('difficulty') || lowerQuestion.includes('hard')) {
      return `${examName} has multiple difficulty levels - Easy, Medium, and Hard. Start with Easy practice sets to build confidence, then progress to harder levels as you improve!`;
    }
    
    if (lowerQuestion.includes('time') || lowerQuestion.includes('duration')) {
      return `The exam duration varies by difficulty level. Each practice set shows its specific time limit. I recommend practicing under time pressure to simulate real exam conditions!`;
    }
    
    if (lowerQuestion.includes('tip') || lowerQuestion.includes('study') || lowerQuestion.includes('prepare')) {
      return `Here are some study tips for ${examName}: 1) Start with easier practice sets, 2) Review your mistakes thoroughly, 3) Time yourself during practice, 4) Focus on weak areas, 5) Take regular breaks while studying!`;
    }
    
    if (lowerQuestion.includes('questions') || lowerQuestion.includes('format')) {
      return `${examName} contains multiple practice sets with varying question counts. Each set is designed to test different aspects of the subject. Check the individual practice sets for specific question counts and formats!`;
    }
    
    if (lowerQuestion.includes('score') || lowerQuestion.includes('pass')) {
      return `Focus on understanding concepts rather than just scoring. Each practice attempt helps you identify knowledge gaps. Aim for consistent improvement across multiple attempts!`;
    }
    
    return `That's a great question about ${examName}! While I don't have specific details about that, I'd recommend checking the exam instructions and practice sets. Each practice set provides detailed information about format, timing, and expectations. Is there anything specific about the practice sets or study strategies I can help you with?`;
  };

  return (
    <>
      {/* Floating Robot Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div 
          className="relative group cursor-pointer"
          onClick={() => setIsChatOpen(true)}
        >
          {/* AI Robot Icon */}
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:rotate-3">
            {/* Robot Head */}
            <div className="relative">
              {/* Main head body */}
              <div className="w-10 h-8 bg-white rounded-lg relative">
                {/* Eyes */}
                <div className="absolute top-2 left-1.5 w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
                <div className="absolute top-2 right-1.5 w-1.5 h-1.5 bg-primary rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                
                {/* Mouth/speaker */}
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-primary/30 rounded-full"></div>
                
                {/* Antenna */}
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0.5 h-2 bg-white/80 rounded-full"></div>
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-yellow-300 rounded-full animate-pulse"></div>
              </div>
              
              {/* Robot ears/sensors */}
              <div className="absolute -left-1 top-1 w-2 h-1 bg-white/60 rounded-full"></div>
              <div className="absolute -right-1 top-1 w-2 h-1 bg-white/60 rounded-full"></div>
            </div>
          </div>
          
          {/* Hover Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Ask me anything about {examName}
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-800"></div>
          </div>
          
          {/* Animated Pulse Ring */}
          <div className="absolute inset-0 w-16 h-16 rounded-xl border-2 border-primary/30 animate-ping"></div>
        </div>
      </div>

      {/* Chat Window */}
      <div 
        className={`fixed inset-0 z-50 flex justify-end transition-all duration-500 ${
          isChatOpen 
            ? 'opacity-100 visible' 
            : 'opacity-0 invisible'
        }`}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-all duration-500 ${
            isChatOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsChatOpen(false)}
        />
        
        {/* Chat Panel */}
        <div className={`relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col transition-all duration-500 ease-in-out transform origin-right ${
          isChatOpen 
            ? 'translate-x-0' 
            : 'translate-x-full'
        }`}>
            {/* Header */}
            <CardHeader className="bg-gradient-to-r from-primary to-primary/90 text-white p-4 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    {/* Mini Robot Head for Header */}
                    <div className="relative">
                      <div className="w-5 h-4 bg-white rounded-sm relative">
                        <div className="absolute top-0.5 left-1 w-0.5 h-0.5 bg-primary rounded-full"></div>
                        <div className="absolute top-0.5 right-1 w-0.5 h-0.5 bg-primary rounded-full"></div>
                        <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-2 h-0.5 bg-primary/50 rounded-full"></div>
                      </div>
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-0.5 h-1 bg-white/80 rounded-full"></div>
                      <div className="absolute -top-1.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-yellow-300 rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Exam Assistant</CardTitle>
                    <p className="text-white/80 text-sm">Ask about {examName}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20 rounded-full"
                  onClick={() => setIsChatOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </CardHeader>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-primary text-white ml-4'
                          : 'bg-gray-100 text-gray-800 mr-4'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-60 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                
                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-800 p-3 rounded-lg mr-4">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t bg-gray-50 flex-shrink-0">
              <div className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSendMessage();
                    }
                  }}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  size="icon"
                  className="bg-primary hover:bg-primary/90"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              
              {/* Quick Suggestions */}
              <div className="flex gap-2 mt-2 flex-wrap">
                <Badge 
                  variant="outline" 
                  className="cursor-pointer hover:bg-primary hover:text-white text-xs"
                  onClick={() => setInputMessage("What's the difficulty level?")}
                >
                  Difficulty
                </Badge>
                <Badge 
                  variant="outline" 
                  className="cursor-pointer hover:bg-primary hover:text-white text-xs"
                  onClick={() => setInputMessage("Give me study tips")}
                >
                  Study Tips
                </Badge>
                <Badge 
                  variant="outline" 
                  className="cursor-pointer hover:bg-primary hover:text-white text-xs"
                  onClick={() => setInputMessage("How much time do I have?")}
                >
                  Time Limit
                </Badge>
              </div>
            </div>
          </div>
        </div>
    </>
  );
};

export default ExamChatRobot;