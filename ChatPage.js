import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Image, Smile, Phone, Video, MoreVertical, Search, Check, CheckCheck } from 'lucide-react';
import './ChatPage.css';

const ChatPage = () => {
  const [conversations, setConversations] = useState([
    { 
      id: 1, 
      user: { 
        name: 'Sarah Wilson', 
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
        online: true
      },
      lastMessage: 'That sounds great! Let\'s schedule for Saturday.',
      lastTime: '2:30 PM',
      unread: 2,
      messages: [
        { id: 1, sender: 'them', text: 'Hi! I saw your profile and I\'d love to learn React from you!', time: '2:00 PM', read: true },
        { id: 2, sender: 'me', text: 'Hey Sarah! Sure, I\'d be happy to help. What\'s your current experience level?', time: '2:05 PM', read: true },
        { id: 3, sender: 'them', text: 'I\'ve been doing web design for 2 years, but I\'m new to React. I know JavaScript basics.', time: '2:10 PM', read: true },
        { id: 4, sender: 'me', text: 'Perfect! I can teach you React fundamentals. In exchange, could you help me with Figma?', time: '2:15 PM', read: true },
        { id: 5, sender: 'them', text: 'That sounds great! Let\'s schedule for Saturday.', time: '2:30 PM', read: false }
      ]
    },
    { 
      id: 2, 
      user: { 
        name: 'Mike Chen', 
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        online: false
      },
      lastMessage: 'Thanks for the Python tips!',
      lastTime: 'Yesterday',
      unread: 0,
      messages: [
        { id: 1, sender: 'them', text: 'Thanks for the Python tips!', time: 'Yesterday', read: true }
      ]
    },
    { 
      id: 3, 
      user: { 
        name: 'Emma Rodriguez', 
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        online: true
      },
      lastMessage: 'See you at the session tomorrow!',
      lastTime: 'Monday',
      unread: 0,
      messages: [
        { id: 1, sender: 'them', text: 'See you at the session tomorrow!', time: 'Monday', read: true }
      ]
    }
  ]);

  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConversation.messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      sender: 'me',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };

    setConversations(prev => prev.map(conv => 
      conv.id === selectedConversation.id 
        ? { ...conv, messages: [...conv.messages, message], lastMessage: newMessage, lastTime: 'Just now' }
        : conv
    ));

    setSelectedConversation(prev => ({
      ...prev,
      messages: [...prev.messages, message]
    }));

    setNewMessage('');
  };

  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="chat-page">
      {/* Conversations Sidebar */}
      <div className="conversations-sidebar">
        <div className="sidebar-header">
          <h2>Messages</h2>
          <button className="new-chat-btn">+</button>
        </div>
        
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search conversations..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="conversations-list">
          {filteredConversations.map(conv => (
            <div 
              key={conv.id}
              className={`conversation-item ${selectedConversation.id === conv.id ? 'active' : ''}`}
              onClick={() => setSelectedConversation(conv)}
            >
              <div className="avatar-wrapper">
                <img src={conv.user.avatar} alt={conv.user.name} />
                {conv.user.online && <span className="online-indicator" />}
              </div>
              <div className="conv-info">
                <div className="conv-header">
                  <span className="conv-name">{conv.user.name}</span>
                  <span className="conv-time">{conv.lastTime}</span>
                </div>
                <p className="conv-preview">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && <span className="unread-badge">{conv.unread}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="chat-area">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="chat-header">
              <div className="chat-user-info">
                <img src={selectedConversation.user.avatar} alt={selectedConversation.user.name} />
                <div>
                  <h3>{selectedConversation.user.name}</h3>
                  <span className={`status ${selectedConversation.user.online ? 'online' : ''}`}>
                    {selectedConversation.user.online ? 'Online' : 'Offline'}
                  </span>
                </div>
              </div>
              <div className="chat-actions">
                <button className="action-btn"><Phone size={18} /></button>
                <button className="action-btn"><Video size={18} /></button>
                <button className="action-btn"><MoreVertical size={18} /></button>
              </div>
            </div>

            {/* Messages */}
            <div className="messages-container">
              {selectedConversation.messages.map(message => (
                <div 
                  key={message.id} 
                  className={`message ${message.sender === 'me' ? 'sent' : 'received'}`}
                >
                  <div className="message-bubble">
                    <p>{message.text}</p>
                    <div className="message-meta">
                      <span className="message-time">{message.time}</span>
                      {message.sender === 'me' && (
                        <span className="message-status">
                          {message.read ? <CheckCheck size={14} /> : <Check size={14} />}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <form className="message-input-area" onSubmit={handleSendMessage}>
              <button type="button" className="attach-btn"><Paperclip size={20} /></button>
              <button type="button" className="attach-btn"><Image size={20} /></button>
              <input 
                type="text" 
                placeholder="Type a message..." 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button type="button" className="attach-btn"><Smile size={20} /></button>
              <button type="submit" className="send-btn" disabled={!newMessage.trim()}>
                <Send size={20} />
              </button>
            </form>
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="empty-icon">💬</div>
            <h3>Select a conversation</h3>
            <p>Choose from your existing conversations or start a new one</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;