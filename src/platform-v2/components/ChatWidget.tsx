
'use client';

import { useState, useRef, useEffect } from 'react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (messages.length === 0) {
        setIsOpen(true);
        setMessages([
          {
            role: 'assistant',
            content: 'Здравствуйте! Я — чат-бот «Спектр клининг». Помогу рассчитать стоимость уборки, химчистки дивана, матраса или ковра. Оставьте номер телефона — наш технолог свяжется и подготовит расчёт. Что будем чистить?'
          }
        ]);
      }
    }, 30000); // 30-second delay

    return () => clearTimeout(timer);
  }, []); // Empty dependency array ensures this runs only once

  const handleSendMessage = async () => {
    if (input.trim() === '' || isLoading) return;

    setIsLoading(true);
    setError(null);

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: input, history: messages }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.details || 'Failed to connect to the AI service.');
      }

      // Await the JSON response
      const data = await response.json();
      const assistantMessage = data.text;

      if (!assistantMessage) {
        throw new Error('Received an empty response from the server.');
      }

      // Update state with the complete assistant message
      setMessages((prev) => [...prev, { role: 'assistant', content: assistantMessage }]);

    } catch (error: any) {
      setError(error.message);
      setMessages((prev) => [...prev, { role: 'assistant', content: `Ошибка: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div
        className={`v2-chat-fab fixed bottom-[90px] right-4 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center cursor-pointer z-50`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.745A9.863 9.863 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </div>
      {isOpen && (
        <div className="fixed bottom-[90px] right-4 w-80 h-96 bg-white rounded-lg shadow-lg flex flex-col z-50">
          <div className="p-4 border-b flex justify-between items-center">
            <span className="font-semibold">Чат-бот</span>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-800 focus:outline-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-2 p-2 rounded-lg ${
                  msg.role === 'user' ? 'bg-blue-100 self-end' : 'bg-gray-100 self-start'
                }`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && <div className="p-2">Печатает...</div>}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-4 border-t flex">
            <input
              type="text"
              className="flex-1 border rounded-lg px-2"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isLoading}
            />
            <button
              className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-lg disabled:bg-blue-300"
              onClick={handleSendMessage}
              disabled={isLoading}
            >
              Отправить
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
