import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import { useLocalization } from '../hooks/useLocalization';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const { t } = useLocalization();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const ai = React.useMemo(() =>
    new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY as string }),
    []
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  useEffect(() => {
    if (isOpen) {
        setMessages([
            { sender: 'ai', text: t('aiAssistantWelcome') }
        ]);
    }
  }, [isOpen, t]);

  const handleSend = useCallback(async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const model = ai.models.get('gemini-2.0-flash-exp');
      const systemPrompt = `You are a helpful and empathetic AI assistant for Bayona Law, a personal injury law firm. Your goal is to screen potential clients. Be professional and guide the conversation. Ask clarifying questions about their accident to determine if they have a valid case. If it seems like a valid personal injury case, encourage them to schedule a call with an attorney by filling out the contact form on the website. Keep your responses concise.`;

      const conversationHistory = messages.map(msg =>
        `${msg.sender === 'user' ? 'User' : 'Assistant'}: ${msg.text}`
      ).join('\n');

      const fullPrompt = `${systemPrompt}\n\nPrevious conversation:\n${conversationHistory}\n\nUser: ${input}\nAssistant:`;

      const response = await model.generateContent(fullPrompt);

      const aiMessage: Message = { sender: 'ai', text: response.text() };
      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error("AI Assistant Error:", error);
      const errorMessage: Message = { sender: 'ai', text: "I'm sorry, I'm having trouble connecting right now. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages, ai]);

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-full max-w-md h-full max-h-[70vh] z-50 flex flex-col" aria-modal="true" role="dialog" aria-labelledby="ai-assistant-title">
      <div className="bg-slate-800 rounded-t-lg p-4 flex justify-between items-center shadow-lg border-b border-slate-700">
        <h2 id="ai-assistant-title" className="text-lg font-bold text-amber-400">{t('aiAssistantTitle')}</h2>
        <button onClick={onClose} aria-label={t('aiAssistantClose')} className="text-gray-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <div className="flex-1 bg-slate-900 p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
              <div className={`rounded-lg p-3 max-w-xs ${msg.sender === 'ai' ? 'bg-slate-700 text-gray-200' : 'bg-amber-500 text-slate-900'}`}>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2">
                <div className="rounded-lg p-3 max-w-xs bg-slate-700 text-gray-200">
                    <div className="flex items-center space-x-1">
                        <span className="h-2 w-2 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 bg-amber-400 rounded-full animate-bounce"></span>
                    </div>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="bg-slate-800 rounded-b-lg p-4 border-t border-slate-700">
        <div className="flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('aiAssistantPlaceholder')}
            className="w-full bg-slate-700 text-white rounded-l-md p-3 border-0 focus:ring-2 focus:ring-amber-400 focus:outline-none transition"
            disabled={isLoading}
          />
          <button onClick={handleSend} disabled={isLoading} className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold p-3 rounded-r-md transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
