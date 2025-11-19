import React, { useState } from 'react';
import InputBox from '../InputBox/InputBox';
import VideoCallModal from '../VideoCallModal/VideoCallModal';
import SidePanel from '../SidePanel/SidePanel';
import MiKIImage from '../../assets/MIKI-Avatar.png';

const ChatBanner = ({ 
  avatarUrl, 
  name = 'AVA', 
  message = 'Hey there! I am AVA. Looking to revolutionize your sales process? I can show you how.',
  placeholder = 'Ask me anything...',
  onSendMessage,
  position = 'bottom-right',
}) => {
  const [isVideoCallOpen, setIsVideoCallOpen] = useState(false);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [sidePanelMessages, setSidePanelMessages] = useState([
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
  const [sidePanelInputValue, setSidePanelInputValue] = useState('');
  
  const handleSend = (value) => {
    if (onSendMessage) {
      onSendMessage(value);
    } else {
      console.log('Message sent:', value);
    }
  };

  const handleOpenVideoCall = () => {
    setIsVideoCallOpen(true);
  };

  const handleCloseVideoCall = () => {
    setIsVideoCallOpen(false);
  };

  const handleOpenSidePanel = () => {
    setIsSidePanelOpen(true);
    setIsVideoCallOpen(false);
  };

  const handleCloseSidePanel = () => {
    setIsSidePanelOpen(false);
  };

  const handleCloseSidePanelAndOpenModal = () => {
    setIsSidePanelOpen(false);
    setIsVideoCallOpen(true);
  };

  const handleSidePanelSend = () => {
    if (sidePanelInputValue.trim()) {
      const newMessage = {
        id: sidePanelMessages.length + 1,
        text: sidePanelInputValue,
        sender: 'user',
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      };
      setSidePanelMessages([...sidePanelMessages, newMessage]);
      setSidePanelInputValue('');
    }
  };

  const handleSidePanelKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSidePanelSend();
    }
  };

  return (
    <>
      <style>{styles}</style>
      {!isSidePanelOpen && (
        <div className={`chat-banner ${position}`}>
          <div className="chat-banner-content">
            <div className="banner-message-wrapper">
              <p className="banner-message">{message}</p>
            </div>
            <div className="banner-bottom">
              {avatarUrl && (
                <div className="avatar-section">
                  <img src={avatarUrl} alt={name} className="avatar-image" />
                </div>
              )}
              <div className="banner-input">
                <InputBox 
                  placeholder={placeholder} 
                  onSend={handleSend}
                  sendIcon="fa-paper-plane"
                  onIconClick={handleOpenVideoCall}
                />
              </div>
            </div>
          </div>
        </div>
      )}
        
        <VideoCallModal 
          isOpen={isVideoCallOpen} 
          onClose={handleCloseVideoCall}
          onSidePanelOpen={handleOpenSidePanel}
        />

       
        <SidePanel
          isOpen={isSidePanelOpen}
          onClose={handleCloseSidePanel}
          onBackClick={handleCloseSidePanelAndOpenModal}
          side="right"
          title="Eva - AI Sales Representative"
        >
        
          <div className="side-panel-video-section">
            <div className="side-panel-video-container">
              <img 
                src={MiKIImage} 
                alt="Video feed" 
                className="side-panel-video-feed"
              />
              <div className="side-panel-video-controls">
                <button className="side-panel-video-control-btn">
                  <i className="fas fa-microphone"></i>
                </button>
                <button className="side-panel-video-control-btn">
                  <i className="fas fa-video"></i>
                </button>
                <button className="side-panel-video-control-btn">
                  <i className="fas fa-volume-high"></i>
                </button>
                <button className="side-panel-video-control-btn">
                  <i className="fas fa-closed-captioning"></i>
                </button>
                <button className="side-panel-video-control-btn">
                  <i className="fas fa-paperclip"></i>
                </button>
                <button className="side-panel-video-control-btn end-call-btn" onClick={handleCloseSidePanel}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
          </div>

         
          <div className="side-panel-chat-content">
            <div className="side-panel-messages">
              {sidePanelMessages.map((message) => (
                <div key={message.id} className={`side-panel-message ${message.sender}`}>
                  <div className="side-panel-message-bubble">
                    <p className="side-panel-message-text">{message.text}</p>
                    <span className="side-panel-message-time">{message.time}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="side-panel-input-container">
              <div className="side-panel-input-wrapper">
                <i className="fas fa-bolt side-panel-input-icon"></i>
                <input
                  type="text"
                  className="side-panel-input"
                  placeholder="Chat with Eva"
                  value={sidePanelInputValue}
                  onChange={(e) => setSidePanelInputValue(e.target.value)}
                  onKeyPress={handleSidePanelKeyPress}
                />
                <button className="side-panel-attach-btn">
                  <i className="fas fa-paperclip"></i>
                </button>
                <button className="side-panel-send-btn" onClick={handleSidePanelSend}>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
        </SidePanel>
    </>
  );
};

export default ChatBanner;

const styles = `
.chat-banner {
  position: fixed;
  z-index: 1000;
  width: 380px;
  background: transparent;
  border-radius: 8px;
  box-shadow: none;
  overflow: visible;
}

.chat-banner.bottom-right {
  bottom: 6rem;
  right: 20px;
}

.chat-banner.bottom-left {
  bottom: 20px;
  left: 20px;
}

.chat-banner.top-right {
  top: 20px;
  right: 20px;
}

.chat-banner.top-left {
  top: 20px;
  left: 20px;
}

.chat-banner-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
}

.banner-message-wrapper {
  width: 100%;
}

.banner-message {
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-style: normal;
  font-size: 13px;
  line-height: 20px;
  letter-spacing: 0%;
  color: #111827;
  margin: 0;
  background: #FFFFFF;
  padding: 10px 12px;
  border-radius: 8px;
  width: 100%;
}

.banner-bottom {
  display: flex;
  gap: 10px;
  align-items: center;
}

.avatar-section {
  flex-shrink: 0;
}

.avatar-image {
  width: 120px;
  height: 90px;
  border-radius: 10px;
  object-fit: cover;
  display: block;
}

.banner-input {
  flex: 1;
  margin: 0;
}

.banner-size-label {
  position: absolute;
  bottom: 6px;
  right: 8px;
  background: #007bff;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  pointer-events: none;
}

@media (max-width: 480px) {
  .chat-banner {
    width: calc(100% - 40px);
    left: 20px !important;
    right: 20px !important;
  }
  
  .avatar-image {
    width: 50px;
    height: 50px;
  }
  
  .banner-message {
    font-size: 12px;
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

