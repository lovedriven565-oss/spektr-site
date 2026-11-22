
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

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
      <button
        type="button"
        className="v2-chat-fab fixed bottom-[90px] right-4 w-12 h-12 bg-[var(--v2-accent)] hover:bg-[var(--v2-ink)] text-white rounded-full flex items-center justify-center shadow-lg transition-all z-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--v2-accent)]"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Закрыть онлайн-чат' : 'Открыть онлайн-чат'}
        aria-expanded={isOpen}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.745A9.863 9.863 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed bottom-[90px] right-4 w-80 max-w-[calc(100vw-32px)] h-96 bg-white rounded-2xl shadow-2xl border border-slate-200/80 flex flex-col z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          role="dialog"
          aria-label="Онлайн-консультант Спектр Клининг"
        >
          <div className="p-3.5 bg-[var(--v2-ink)] text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <div>
                <p className="font-semibold text-sm leading-none">Консультант Спектр</p>
                <p className="text-[11px] text-slate-300 mt-0.5">Отвечаем за пару секунд</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-white p-1 rounded-md transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
              aria-label="Закрыть чат"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 p-3.5 overflow-y-auto text-sm space-y-2">
            {messages.length === 0 && (
              <div className="text-center py-6 text-slate-500 text-xs">
                <p className="font-medium text-slate-700 text-sm mb-1">Здравствуйте!</p>
                <p>Задайте любой вопрос по услугам, стоимости или срокам уборки.</p>
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  <a
                    href="/quote"
                    className="px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:border-[var(--v2-accent)] hover:text-[var(--v2-accent)] transition-colors"
                  >
                    Получить расчёт
                  </a>
                  <a
                    href="/prices"
                    className="px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:border-[var(--v2-accent)] hover:text-[var(--v2-accent)] transition-colors"
                  >
                    Цены
                  </a>
                  <a
                    href="https://t.me/Spectr_Cleaning_Bot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:border-[var(--v2-accent)] hover:text-[var(--v2-accent)] transition-colors"
                  >
                    Telegram
                  </a>
                </div>
              </div>
            )}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2.5 rounded-xl text-sm leading-relaxed max-w-[85%] ${
                  msg.role === 'user'
                    ? 'bg-[var(--v2-accent)] text-white self-end ml-auto'
                    : 'bg-slate-100 text-slate-800 self-start mr-auto'
                }`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && (
              <div className="p-2.5 rounded-xl bg-slate-100 text-slate-500 text-xs self-start mr-auto flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
                <span>Печатает...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-slate-100 bg-slate-50/60 flex items-center gap-2">
            <input
              type="text"
              className="flex-1 border border-slate-200 bg-white rounded-lg px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[var(--v2-accent)] focus:ring-1 focus:ring-[var(--v2-accent)]"
              value={input}
              placeholder="Напишите вопрос..."
              aria-label="Ваше сообщение"
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isLoading}
            />
            <button
              type="button"
              className="px-3.5 py-2 bg-[var(--v2-accent)] hover:bg-[var(--v2-ink)] text-white font-medium text-sm rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              aria-label="Отправить сообщение"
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
