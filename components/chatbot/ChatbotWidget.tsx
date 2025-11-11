
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { ChatMessage } from '../../types';
import { sendMessageToGemini, updateChatHistory } from '../../services/geminiService';
import { GenerateContentResponse } from '@google/genai';

const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;
    
    const userMessageText = input;
    const userMessage: ChatMessage = { id: Date.now(), text: userMessageText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const result = await sendMessageToGemini(userMessageText);
        
        let botMessage: ChatMessage = { id: Date.now() + 1, text: '', sender: 'bot' };
        setMessages(prev => [...prev, botMessage]);

        if (typeof result === 'string') {
             // Non-streamed response, update UI at once. History is already updated in the service.
             setMessages(prev => prev.map(m => m.id === botMessage.id ? {...m, text: result} : m));
        } else {
             // Streamed response
             let fullText = '';
             for await (const chunk of result) {
                const chunkText = (chunk as GenerateContentResponse).text;
                fullText += chunkText;
                setMessages(prev => prev.map(m => m.id === botMessage.id ? {...m, text: fullText} : m));
            }
            // After stream is complete, update history in the service
            updateChatHistory(userMessageText, fullText);
        }
    } catch (error) {
        console.error(error);
        const errorMessageText = "Sorry, something went wrong.";
        const errorMessage: ChatMessage = { id: Date.now() + 1, text: errorMessageText, sender: 'bot' };
        setMessages(prev => [...prev, errorMessage]);
        updateChatHistory(userMessageText, errorMessageText);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-light-accent dark:bg-dark-accent text-white rounded-full shadow-lg flex items-center justify-center z-50 transition-transform transform hover:scale-110"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? <X size={32} /> : <MessageSquare size={32} />}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-full max-w-sm h-[60vh] bg-light-bg-primary dark:bg-dark-bg-primary rounded-lg shadow-2xl flex flex-col z-50 animate-fade-in" role="dialog" aria-live="polite">
          <header className="p-4 bg-light-bg-secondary dark:bg-dark-bg-secondary flex items-center gap-3 rounded-t-lg">
            <Bot className="text-light-accent dark:text-dark-accent" />
            <h3 className="font-bold text-lg">AI Assistant</h3>
          </header>
          
          <div className="flex-grow p-4 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-light-accent dark:bg-dark-accent flex items-center justify-center text-white flex-shrink-0" aria-hidden="true"><Bot size={20}/></div>}
                  <div className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg ${msg.sender === 'user' ? 'bg-light-accent dark:bg-dark-accent text-white' : 'bg-light-bg-secondary dark:bg-dark-bg-secondary'}`}>
                    <p className="text-sm break-words">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-end gap-2 justify-start" aria-label="Assistant is typing">
                     <div className="w-8 h-8 rounded-full bg-light-accent dark:bg-dark-accent flex items-center justify-center text-white flex-shrink-0"><Bot size={20}/></div>
                      <div className="px-4 py-2 rounded-lg bg-light-bg-secondary dark:bg-dark-bg-secondary">
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                        </div>
                      </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-grow px-4 py-2 bg-light-bg-secondary dark:bg-dark-bg-secondary border border-gray-300 dark:border-gray-600 rounded-full focus:ring-light-accent focus:border-light-accent"
                aria-label="Your message"
              />
              <button onClick={handleSend} disabled={isLoading} className="p-3 bg-light-accent dark:bg-dark-accent text-white rounded-full disabled:opacity-50" aria-label="Send message">
                <Send size={20}/>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
