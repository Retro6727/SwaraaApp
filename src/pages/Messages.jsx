import React, { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'twixtalks_dm_demo_v1';

// Demo users
const USERS = [
  { id: 'user1', name: 'Alice' },
  { id: 'user2', name: 'Bob' }
];

function getOtherUser(currentId) {
  return USERS.find(u => u.id !== currentId);
}

const Messages = () => {
  const [currentUser, setCurrentUser] = useState(USERS[0].id);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setMessages(JSON.parse(raw));
    } catch {
      setMessages([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error('Failed to save messages:', error);
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    setMessages(msgs => [
      ...msgs,
      {
        id: Date.now(),
        from: currentUser,
        to: getOtherUser(currentUser).id,
        text: input.trim(),
        time: new Date().toISOString()
      }
    ]);
    setInput('');
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter') send();
  };

  const otherUser = getOtherUser(currentUser);
  const chat = messages.filter(
    m =>
      (m.from === currentUser && m.to === otherUser.id) ||
      (m.from === otherUser.id && m.to === currentUser)
  );

  return (
    <main className="max-w-2xl mx-auto p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Messages</h1>
        <div className="flex gap-2">
          {USERS.map(u => (
            <button
              key={u.id}
              onClick={() => setCurrentUser(u.id)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                currentUser === u.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {u.name}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="border rounded-lg bg-gray-50 shadow h-[500px] flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {chat.length === 0 && (
            <div className="text-gray-400 text-center mt-20">
              No messages yet. Say hello 👋
            </div>
          )}
          {chat.map(m => (
            <div
              key={m.id}
              className={`flex ${
                m.from === currentUser ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-xs shadow ${
                  m.from === currentUser
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-white text-gray-900 border rounded-bl-none'
                }`}
              >
                <p className="text-sm">{m.text}</p>
                <span className="block text-[10px] text-gray-300 mt-1">
                  {new Date(m.time).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Box */}
        <div className="flex items-center gap-2 border-t p-3 bg-white">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Type a message..."
          />
          <button
            onClick={send}
            className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
};

export default Messages;