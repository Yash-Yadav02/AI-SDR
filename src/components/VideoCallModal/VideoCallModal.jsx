import React, { useState } from 'react';
import ChatSidebar from '../ChatSidebar/ChatSidebar';
import MiKIImage from '../../assets/MIKI-Avatar.png';

const VideoCallModal = ({ isOpen, onClose, onSidePanelOpen }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleEndCall = () => {
    onClose();
  };

  const handleToggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const handleSidePanelOpen = () => {
    onClose();
    if (onSidePanelOpen) {
      onSidePanelOpen();
    }
  };

  return (
    <>
      <style>{styles}</style>
      {isOpen && (
        <div className="video-call-overlay">
          <div className="video-call-wrapper">
            <div className={`video-call-modal ${isChatOpen ? 'with-chat' : ''}`}>
              <div className="live-badge">
                <span className="live-dot"></span>
                Live Conversation
              </div>

              <button className="close-modal-btn" onClick={onClose}>
              <i className="fa-solid fa-down-left-and-up-right-to-center"></i>
              </button>

              <div className="main-video">
                <img 
                  src={MiKIImage} 
                  alt="Main video" 
                  className="video-feed"
                />
              </div>

              <div className="small-video-thumbnail">
                <img 
                  src={MiKIImage} 
                  alt="Small video" 
                  className="thumbnail-feed"
                />
              </div>

              <div className="control-bar">
                <button className="control-btn">
                  <i className="fas fa-microphone icon-border icon-border"></i>
                  <span>Voice</span>
                </button>

                <button className="control-btn">
                  <i className="fas fa-video icon-border"></i>
                  <span>Video</span>
                </button>

                <button className="control-btn">
                  <i className="fas fa-volume-high icon-border"></i>
                  <span>Mute Ava</span>
                </button>

                <button className="control-btn">
                  <i className="fas fa-closed-captioning icon-border"></i>
                  <span>Caption</span>
                </button>

                <button className="control-btn">
                  <i className="fas fa-paperclip icon-border"></i>
                  <span>Attach</span>
                </button>

                <button className="control-btn" onClick={handleToggleChat}>
                  <i className="fas fa-comment icon-border"></i>
                  <span>Chat</span>
                </button>

                <button className="control-btn" onClick={handleEndCall}>
                  <i className="fas fa-times close-btn-border"></i>
                  <span>End</span>
                </button>
              </div>
            </div>

            <ChatSidebar 
              isOpen={isChatOpen} 
              onClose={handleToggleChat}
              onSidePanelOpen={handleSidePanelOpen}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default VideoCallModal;

const styles = `
.video-call-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(3px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: fadeIn 0.3s ease;
}

.video-call-wrapper {
  display: flex;
  width: calc(100% - 6rem);
  max-width: 95vw;
  height: calc(100vh - 6rem);
  max-height: 95vh;
  gap: 1rem;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.video-call-modal {
  position: relative;
  width: 100%;
  height: 100%;
  background: #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: slideUp 0.3s ease;
  transition: width 0.3s ease, border-radius 0.3s ease;
}



.video-call-modal.with-chat {
  width: calc(100% - clamp(350px, 25vw, 470px));
  border-radius: 12px 12px 12px 12px;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.live-badge {
  position: absolute;
  top: clamp(12px, 2vh, 20px);
  left: clamp(12px, 2vw, 20px);
  background: #10B981;
  color: white;
  padding: clamp(6px, 1vh, 8px) clamp(12px, 2vw, 16px);
  border-radius: 20px;
  font-size: clamp(12px, 1.5vw, 14px);
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 10;
}

.live-dot {
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.close-modal-btn {
  position: absolute;
  top: clamp(12px, 2vh, 20px);
  right: clamp(12px, 2vw, 20px);
  width: clamp(40px, 5vw, 48px);
  height: clamp(40px, 5vw, 48px);
  background: rgba(0, 0, 0, 0.5);
  border: none;
  border-radius: 50%;
  color: white;
  font-size: clamp(16px, 2vw, 20px);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: background 0.2s ease;
}

.close-modal-btn:hover {
  background: rgba(0, 0, 0, 0.7);
}

.main-video {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
}

.video-feed {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.small-video-thumbnail {
  position: absolute;
  top: clamp(60px, 8vh, 80px);
  right: clamp(12px, 2vw, 20px);
  width: clamp(120px, 15vw, 200px);
  height: clamp(90px, 12vh, 150px);
  border-radius: clamp(8px, 1vw, 12px);
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  border: 3px solid rgba(255, 255, 255, 0.3);
  z-index: 10;
}

.thumbnail-feed {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.control-bar {
  position: absolute;
  bottom: clamp(20px, 4vh, 40px);
  left: 50%;
  transform: translateX(-50%);
  background: rgba(30, 30, 30, 0.95);
  opacity: 60%;
  backdrop-filter: blur(10px);
  padding: clamp(10px, 2vh, 16px) clamp(16px, 3vw, 24px);
  border-radius: 20px;
  display: flex;
  gap: clamp(8px, 1.5vw, 16px);
  align-items: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  z-index: 10;
  max-width: 95%;
  flex-wrap: nowrap;
  overflow-x: auto;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.icon-border {
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 10px;
  border-radius: 50%;
}

.close-btn-border {
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 8px;
  border-radius: 50%;
  background: red;
}

.control-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(4px, 0.5vh, 6px);
  background: transparent;
  border: none;
  color: white;
  cursor: pointer;
  padding: clamp(6px, 1vh, 8px) clamp(8px, 1.5vw, 12px);
  transition: all 0.2s ease;
  min-width: clamp(50px, 7vw, 60px);
  flex-shrink: 0;
}

.control-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.control-btn i {
  font-size: clamp(16px, 2.5vw, 20px);
}

.control-btn span {
  font-size: clamp(9px, 1.2vw, 11px);
  font-weight: 500;
  white-space: nowrap;
}

.control-btn.end-btn {
  background: #EF4444;
}

.control-btn.end-btn:hover {
  background: #DC2626;
}

@media (min-width: 2560px) {
  .video-call-modal.with-chat {
    width: calc(100% - 470px);
  }
}

@media (min-width: 1920px) and (max-width: 2559px) {
  .video-call-modal.with-chat {
    width: calc(100% - 450px);
  }
}

@media (min-width: 1440px) and (max-width: 1919px) {
  .video-call-modal.with-chat {
    width: calc(100% - 400px);
  }
}

@media (max-width: 1439px) {
  .video-call-modal.with-chat {
    width: calc(100% - 350px);
  }
}

@media (max-width: 1024px) {
  .video-call-wrapper {
    width: calc(100% - 1rem);
    height: calc(100vh - 1rem);
  }

  .video-call-modal {
    width: 100%;
  }

  .video-call-modal.with-chat {
    width: calc(100% - 350px);
    border-radius: 12px 12px 12px 12px;
  }
}

@media (max-width: 768px) {
  .video-call-overlay {
    padding: 0.5rem;
  }

  .video-call-wrapper {
    width: calc(100% - 1rem);
    height: calc(100vh - 1rem);
    flex-direction: column;
  }

  .video-call-modal {
    width: 100%;
    border-radius: 8px 8px 8px 8px;
  }

  .video-call-modal.with-chat {
    width: 100%;
    height: 50%;
    border-radius: 8px 8px 8px 8px;
  }

  .control-bar {
    gap: 6px;
    padding: 8px 12px;
  }

  .control-btn {
    min-width: 45px;
    padding: 6px 8px;
    gap: 4px;
  }
}

@media (max-width: 480px) {
  .video-call-overlay {
    padding: 0.25rem;
  }

  .video-call-wrapper {
    width: calc(100% - 0.5rem);
    height: calc(100vh - 0.5rem);
  }

  .video-call-modal {
    border-radius: 6px 6px 0 0;
  }

  .control-bar {
    gap: 4px;
    padding: 6px 10px;
  }

  .control-btn {
    min-width: 40px;
    padding: 4px 6px;
  }

  .control-btn span {
    display: none;
  }
}

@media (min-width: 1920px) {
  .video-call-wrapper {
    max-width: 1600px;
    max-height: 1000px;
  }
}
`;

