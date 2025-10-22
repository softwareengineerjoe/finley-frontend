import React, { useState } from 'react';

const Chatbot = () => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]); // [{role: 'user'|'ai', text: string, citations?: Array}]

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Add user question to history
      setHistory(prev => [...prev, { role: 'user', text: question }]);
      const res = await fetch('http://localhost:8000/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) throw new Error('Failed to fetch response');
      const data = await res.json();
      console.log('Backend response:', data);
      // Add AI response to history, including citations if present
      setHistory(prev => [
        ...prev,
        {
          role: 'ai',
          text: data.answer,
          citations: Array.isArray(data.citations) ? data.citations : [],
        },
      ]);
      setQuestion('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
   
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl p-0 border border-gray-200 flex flex-col h-full">
        <div className="bg-blue-700 rounded-t-xl py-4 px-6 text-white text-2xl font-bold text-center">Finley AI</div>
        {/* Chat history section */}
        <div className="flex-1 overflow-y-auto px-6 py-4 bg-gray-900 text-gray-100 text-sm font-mono border-b border-gray-300">
          {history.length === 0 ? (
            <div className="text-gray-400 text-center mt-10">Start the conversation...</div>
          ) : (
            history.map((msg, idx) => (
              <div key={idx} className={msg.role === 'user' ? 'text-right' : 'text-left'}>
                <div
                  className={`inline-block my-2 px-4 py-2 rounded-lg max-w-[80%] whitespace-pre-line ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-white-300'}`}
                >
                  {msg.role === 'user' ? `${msg.text}` : msg.text}
                </div>
                {/* Citations for AI messages */}
                {msg.role === 'ai' && msg.citations && msg.citations.length > 0 && (
                  <div className="mt-2 ml-2">
                    <div className="text-xs text-gray-400 mb-1">References:</div>
                    <ul className="list-disc pl-4">
                      {msg.citations.map((cite, cidx) => (
                        <li key={cidx} className="mb-1">
                          <a
                            href={cite.url || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                          >
                            {cite.title || cite.filepath || 'Referenced file'}
                          </a>
                          {cite.chunk_id && (
                            <span className="ml-2 text-gray-500">(Section {cite.chunk_id})</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        {/* Input section */}
        <form onSubmit={handleSubmit} className="flex gap-2 p-4 bg-gray-100 rounded-b-xl border-t border-gray-200">
          <input
            type="text"
            className="flex-1 border border-blue-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-base bg-white"
            placeholder="Type your question..."
            value={question}
            onChange={e => setQuestion(e.target.value)}
            required
            disabled={loading}
            autoFocus
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? '...' : 'Send'}
          </button>
        </form>
        {error && (
          <div className="p-4 bg-red-100 border-t border-red-300 rounded-b-xl text-red-700 text-center animate-fade-in">
            <strong>Error:</strong> {error}
          </div>
        )}
      </div>
  );
};

export default Chatbot;
