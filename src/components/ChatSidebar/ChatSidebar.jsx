import React, { useState } from 'react';

const ChatSidebar = ({ isOpen, onClose, onSidePanelOpen }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm Ava, your AI sales consultant. I noticed you've been exploring our platform - that's exciting! I'd love to understand and book a meeting.",
      sender: 'bot',
      time: '9:41 AM'
    },
    {
      id: 2,
      text: "Sure! I'd love to book a meeting with you!",
      sender: 'user',
      time: '9:41 AM'
    },
    {
      id: 3,
      text: "Okay, let's schedule the meeting for you. Please share your business email.",
      sender: 'bot',
      time: '9:41 AM'
    }
  ]);

  const [inputValue, setInputValue] = useState('');

  const handleOpenSidePanel = () => {
    if (onSidePanelOpen) {
      onSidePanelOpen();
    }
  };

  const handleSend = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputValue,
        sender: 'user',
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      };
      setMessages([...messages, newMessage]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      <style>{styles}</style>
      {isOpen && (
        <div className={`chat-sidebar ${isOpen ? 'open' : ''}`}>
          <div className="chat-sidebar-header">
            <h3 className="chat-sidebar-title">Ava - AI Sales Representative</h3>
            <div className="chat-sidebar-actions">
              <button className="chat-action-btn" onClick={onClose}>
                <i className="fas fa-times"></i>
              </button>
              <button className="chat-action-btn" onClick={handleOpenSidePanel} title="Open side panel">
              <i class="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>

          <div className="chat-messages-container">
            {messages.map((message) => (
              <div key={message.id} className={`chat-message ${message.sender}`}>
                <div className="message-bubble">
                  <p className="message-text">{message.text}</p>
                  <span className="message-time">{message.time}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="chat-input-container">
            <div className="chat-input-wrapper">
              <i className="fas fa-bolt chat-input-icon"></i>
              <input
                type="text"
                className="chat-input"
                placeholder="Chat with Ava"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button className="chat-attach-btn">
                <i className="fas fa-paperclip"></i>
              </button>
              <button className="chat-send-btn" onClick={handleSend}>
                <i className="fas fa-paper-plane"></i>
              </button>
              
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatSidebar;

const styles = `
.chat-sidebar {
  position: relative;
  width: 0;
  height: 100%;
  background: #FFFFFF;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: width 0.3s ease;
  border-radius: 12px 12px 12px 12px;
}

.chat-sidebar.open {
  width: clamp(350px, 25vw, 470px);
}

.chat-sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #E5E7EB;
  background: #FFFFFF;
  flex-shrink: 0;
}

.chat-sidebar-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  flex: 1;
}

.chat-sidebar-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.chat-action-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: #6B7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.chat-action-btn:hover {
  background: #F3F4F6;
  color: #111827;
}

.chat-action-btn i {
  font-size: 14px;
}

.chat-messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #F9FAFB;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chat-message {
  display: flex;
  width: 100%;
}

.chat-message.bot {
  justify-content: flex-start;
}

.chat-message.user {
  justify-content: flex-end;
}

.message-bubble {
  max-width: 75%;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.chat-message.bot .message-bubble {
  background: #FFFFFF;
  padding: 12px 16px;
  border-radius: 12px 12px 12px 4px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.chat-message.user .message-bubble {
  background: #6366F1;
  padding: 12px 16px;
  border-radius: 12px 12px 4px 12px;
}

.message-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: #111827;
}

.chat-message.user .message-text {
  color: #FFFFFF;
}

.message-time {
  font-size: 11px;
  color: #9CA3AF;
  align-self: flex-end;
}

.chat-message.user .message-time {
  color: rgba(255, 255, 255, 0.8);
}

.chat-input-container {
  padding: 16px 20px;
  background: #FFFFFF;
  border-top: 1px solid #E5E7EB;
  flex-shrink: 0;
}

.chat-input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #F9FAFB;
  border: 1px solid #E5E7EB;
  border-radius: 24px;
  padding: 8px 12px;
  transition: all 0.2s ease;
}

.chat-input-wrapper:focus-within {
  border-color: #6366F1;
  background: #FFFFFF;
}

.chat-input-icon {
  color: #6E77C2;
  font-size: 18px;
  flex-shrink: 0;
}

.chat-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: #111827;
  padding: 4px 8px;
}

.chat-input::placeholder {
  color: #9CA3AF;
}

.chat-send-btn,
.chat-attach-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: #6366F1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.chat-send-btn:hover,
.chat-attach-btn:hover {
  background: #E5E7EB;
  color: #111827;
}

.chat-send-btn i,
.chat-attach-btn i {
  font-size: 14px;
}

.chat-messages-container::-webkit-scrollbar {
  width: 6px;
}

.chat-messages-container::-webkit-scrollbar-track {
  background: #F3F4F6;
}

.chat-messages-container::-webkit-scrollbar-thumb {
  background: #D1D5DB;
  border-radius: 3px;
}

.chat-messages-container::-webkit-scrollbar-thumb:hover {
  background: #9CA3AF;
}

@media (min-width: 2560px) {
  .chat-sidebar.open {
    width: 470px;
  }
}

@media (min-width: 1920px) and (max-width: 2559px) {
  .chat-sidebar.open {
    width: 450px;
  }
}

@media (min-width: 1440px) and (max-width: 1919px) {
  .chat-sidebar.open {
    width: 400px;
  }
}

@media (max-width: 1439px) {
  .chat-sidebar.open {
    width: 350px;
  }
}

@media (max-width: 768px) {
  .chat-sidebar {
    border-radius: 8px 8px 8px 8px;
  }

  .chat-sidebar.open {
    width: 100%;
    height: 50%;
  }
}

@media (max-width: 480px) {
  .chat-sidebar-header {
    padding: 12px 16px;
  }

  .chat-sidebar-title {
    font-size: 14px;
  }

  .chat-messages-container {
    padding: 16px;
  }

  .message-bubble {
    max-width: 85%;
  }

  .chat-input-container {
    padding: 12px 16px;
  }
}

.side-panel-video-section {
  flex-shrink: 0;
  background: #1a1a1a;
  border-bottom: 1px solid #E5E7EB;
}

.side-panel-video-container {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
}

.side-panel-video-feed {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.side-panel-video-controls {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  align-items: center;
  background: rgba(30, 30, 30, 0.9);
  backdrop-filter: blur(10px);
  padding: 8px 12px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.side-panel-video-control-btn {
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  color: white;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.side-panel-video-control-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.side-panel-video-control-btn.end-call-btn {
  background: #EF4444;
  border-color: #EF4444;
}

.side-panel-video-control-btn.end-call-btn:hover {
  background: #DC2626;
  border-color: #DC2626;
}

.side-panel-video-control-btn i {
  font-size: 14px;
}

.side-panel-chat-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.side-panel-messages {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 16px;
}

.side-panel-message {
  display: flex;
  width: 100%;
}

.side-panel-message.bot {
  justify-content: flex-start;
}

.side-panel-message.user {
  justify-content: flex-end;
}

.side-panel-message-bubble {
  max-width: 80%;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.side-panel-message.bot .side-panel-message-bubble {
  background: #FFFFFF;
  padding: 12px 16px;
  border-radius: 12px 12px 12px 4px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.side-panel-message.user .side-panel-message-bubble {
  background: #6366F1;
  padding: 12px 16px;
  border-radius: 12px 12px 4px 12px;
}

.side-panel-message-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: #111827;
}

.side-panel-message.user .side-panel-message-text {
  color: #FFFFFF;
}

.side-panel-message-time {
  font-size: 11px;
  color: #9CA3AF;
  align-self: flex-end;
}

.side-panel-message.user .side-panel-message-time {
  color: rgba(255, 255, 255, 0.8);
}

.side-panel-input-container {
  padding: 16px 0 0 0;
  background: transparent;
  border-top: 1px solid #E5E7EB;
  flex-shrink: 0;
  margin-top: auto;
  width: 100%;
}

.side-panel-input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 24px;
  padding: 8px 12px;
  transition: all 0.2s ease;
}

.side-panel-input-wrapper:focus-within {
  border-color: #6366F1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.side-panel-input-icon {
  color: #6E77C2;
  font-size: 18px;
  flex-shrink: 0;
}

.side-panel-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: #111827;
  padding: 4px 8px;
}

.side-panel-input::placeholder {
  color: #9CA3AF;
}

.side-panel-send-btn,
.side-panel-attach-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: #6366F1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.side-panel-send-btn:hover,
.side-panel-attach-btn:hover {
  background: #E5E7EB;
  color: #111827;
}

.side-panel-send-btn i,
.side-panel-attach-btn i {
  font-size: 14px;
}

.side-panel-messages::-webkit-scrollbar {
  width: 6px;
}

.side-panel-messages::-webkit-scrollbar-track {
  background: #F3F4F6;
}

.side-panel-messages::-webkit-scrollbar-thumb {
  background: #D1D5DB;
  border-radius: 3px;
}

.side-panel-messages::-webkit-scrollbar-thumb:hover {
  background: #9CA3AF;
}
`;

