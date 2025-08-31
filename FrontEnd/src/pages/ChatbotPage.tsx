import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Send, Phone, Smile, Heart, Frown, Meh, AlertTriangle } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  emotion?: string;
}

const ChatbotPage: React.FC = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { addChatMessage } = useData();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m here to help you. How are you feeling today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const emotions = [
    { icon: Smile, label: 'Happy', value: 'happy', color: 'text-green-500' },
    { icon: Heart, label: 'Loved', value: 'loved', color: 'text-pink-500' },
    { icon: Meh, label: 'Okay', value: 'okay', color: 'text-yellow-500' },
    { icon: Frown, label: 'Sad', value: 'sad', color: 'text-blue-500' },
    { icon: AlertTriangle, label: 'Anxious', value: 'anxious', color: 'text-red-500' }
  ];

  const quickReplies = [
    'I\'m feeling overwhelmed',
    'I need someone to talk to',
    'I\'m having trouble sleeping',
    'I feel anxious about exams',
    'I\'m feeling lonely'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (text: string, emotion?: string) => {
    if (!text.trim()) return;

    // Save chat message to admin dashboard
    if (user) {
      addChatMessage({
        studentId: user.id,
        studentName: user.name,
        message: text
      });
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
      emotion
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setSelectedEmotion('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(text, emotion),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userText: string, emotion?: string): string => {
    const lowerText = userText.toLowerCase();
    
    if (lowerText.includes('overwhelmed') || emotion === 'anxious') {
      return 'I understand feeling overwhelmed can be really difficult. Let\'s try some breathing exercises together. Take a deep breath in for 4 counts, hold for 4, then exhale for 4. Would you like me to guide you through more coping strategies?';
    }
    
    if (lowerText.includes('lonely') || lowerText.includes('alone')) {
      return 'Feeling lonely is a common experience, especially for students. Remember that you\'re not alone in feeling this way. Would you like to explore our peer support forum where you can connect with others who understand?';
    }
    
    if (lowerText.includes('sleep') || lowerText.includes('sleeping')) {
      return 'Sleep troubles can really affect how we feel. Some helpful tips: try to keep a regular sleep schedule, avoid screens before bed, and create a calming bedtime routine. Would you like specific relaxation techniques?';
    }
    
    if (lowerText.includes('exam') || lowerText.includes('study')) {
      return 'Exam stress is very common. Breaking study sessions into smaller chunks, taking regular breaks, and practicing relaxation can help. Would you like me to share some study stress management techniques?';
    }
    
    return 'Thank you for sharing that with me. Your feelings are valid and it\'s important that you reached out. Can you tell me more about what\'s been on your mind lately?';
  };

  const handleEmergency = () => {
    window.open('tel:+911234567890', '_self');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            MANAS AI Support
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Intelligent mental health support powered by advanced AI - Safe, confidential, and available 24/7
          </p>
        </div>

        {/* Emergency Button */}
        <div className="mb-6">
          <button
            onClick={handleEmergency}
            className="w-full bg-red-500 text-white py-3 px-6 rounded-xl hover:bg-red-600 transition-all duration-300 transform hover:scale-[1.02] font-semibold flex items-center justify-center space-x-2"
          >
            <Phone size={20} />
            <span>Emergency Helpline - Call Now</span>
          </button>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Emotion Selector */}
          <div className="bg-gray-50 p-4 border-b">
            <p className="text-sm text-gray-600 mb-3">{t('howAreYouFeeling')}</p>
            <div className="flex space-x-3">
              {emotions.map((emotion) => {
                const Icon = emotion.icon;
                return (
                  <button
                    key={emotion.value}
                    onClick={() => setSelectedEmotion(emotion.value)}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                      selectedEmotion === emotion.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={24} className={emotion.color} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  } animate-fade-in`}
                >
                  <p className="text-sm">{message.text}</p>
                  {message.emotion && (
                    <span className="text-xs opacity-70 mt-1 block">
                      Feeling: {message.emotion}
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-6 py-4 border-t bg-gray-50">
            <p className="text-sm text-gray-600 mb-3">Quick responses:</p>
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => sendMessage(reply, selectedEmotion)}
                  className="px-3 py-2 bg-white text-gray-700 rounded-lg border hover:bg-blue-50 hover:border-blue-300 transition-colors text-sm"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-6 border-t">
            <div className="flex space-x-4">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputText, selectedEmotion)}
                placeholder={t('typeMessage')}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => sendMessage(inputText, selectedEmotion)}
                disabled={!inputText.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;