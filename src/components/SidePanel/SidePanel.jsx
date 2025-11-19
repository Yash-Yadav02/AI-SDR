import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

const SidePanel = ({
  isOpen,
  onClose,
  side = 'right',
  children,
  title,
  width,
  showCloseButton = true,
  onOpen,
  onBackClick,
}) => {
  const getPanelWidth = () => {
    if (typeof window === 'undefined') return 400;
    const viewportWidth = window.innerWidth;
    if (viewportWidth >= 2560) return 600;
    if (viewportWidth >= 1920) return 550;
    if (viewportWidth >= 1440) return 500;
    if (viewportWidth >= 1024) return 450;
    if (viewportWidth >= 768) return 400;
    return viewportWidth;
  };

  useEffect(() => {
    const panelWidth = width || getPanelWidth();
    const body = document.body;
    const rootElement = document.getElementById('root');
    
    if (isOpen) {
      body.style.display = 'grid';
      if (side === 'right') {
        body.style.gridTemplateColumns = `1fr ${panelWidth}px`;
        body.style.gridTemplateAreas = '"content panel"';
      } else {
        body.style.gridTemplateColumns = `${panelWidth}px 1fr`;
        body.style.gridTemplateAreas = '"panel content"';
      }
      body.style.width = '100vw';
      body.style.height = '100vh';
      body.style.margin = '0';
      body.style.padding = '0';
      body.style.overflow = 'hidden';
      body.style.transition = 'grid-template-columns 0.3s ease';
      
      if (rootElement) {
        rootElement.style.gridArea = 'content';
        rootElement.style.width = '100%';
        rootElement.style.height = '100%';
        rootElement.style.overflow = 'auto';
      }
      
      if (onOpen) {
        onOpen();
      }
    } else {
      body.style.display = '';
      body.style.gridTemplateColumns = '';
      body.style.gridTemplateAreas = '';
      body.style.width = '';
      body.style.height = '';
      body.style.margin = '';
      body.style.padding = '';
      body.style.overflow = '';
      body.style.transition = '';
      
      if (rootElement) {
        rootElement.style.gridArea = '';
        rootElement.style.width = '';
        rootElement.style.height = '';
        rootElement.style.overflow = '';
      }
    }
    
    return () => {
      body.style.display = '';
      body.style.gridTemplateColumns = '';
      body.style.gridTemplateAreas = '';
      body.style.width = '';
      body.style.height = '';
      body.style.margin = '';
      body.style.padding = '';
      body.style.overflow = '';
      body.style.transition = '';
      
      if (rootElement) {
        rootElement.style.gridArea = '';
        rootElement.style.width = '';
        rootElement.style.height = '';
        rootElement.style.overflow = '';
      }
    };
  }, [isOpen, side, width, onOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen && onClose) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const panelWidth = width || getPanelWidth();

  const panelContent = (
    <>
      <style>{styles}</style>
      <div 
        className={`side-panel ${side} ${isOpen ? 'open' : ''}`}
        style={{ width: `${panelWidth}px` }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'side-panel-title' : undefined}
      >
        {(title || showCloseButton) && (
          <div className="side-panel-header">
            {title && (
              <h2 id="side-panel-title" className="side-panel-title">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button 
                className="side-panel-close-btn"
                onClick={onClose}
                aria-label="Close side panel"
              >
                <i className="fas fa-times"></i>
              </button>
            )}
            <button 
              className="side-panel-back-btn"
              onClick={onBackClick || onClose}
              aria-label="Back to video call"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
          </div>
        )}

        <div className="side-panel-content">
          <div className="side-panel-content-wrapper">
            {children}
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(panelContent, document.body);
};

export default SidePanel;

const styles = `

.side-panel {
  grid-area: panel;
  height: 100vh;
  background: #FFFFFF;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
  opacity: 0;
  visibility: hidden;
}

.side-panel.right {
  border-left: 1px solid #E5E7EB;
}

.side-panel.left {
  border-right: 1px solid #E5E7EB;
}

.side-panel.right.open,
.side-panel.left.open {
  opacity: 1;
  visibility: visible;
}

.side-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #E5E7EB;
  background: #FFFFFF;
  flex-shrink: 0;
  min-height: 64px;
}

.side-panel-title {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  flex: 1;
}

.side-panel-close-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: #6B7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: all 0.2s ease;
  flex-shrink: 0;
  margin-left: 16px;
}

.side-panel-close-btn:hover {
  background: #F3F4F6;
  color: #111827;
}

.side-panel-close-btn:active {
  transform: scale(0.95);
}

.side-panel-close-btn i {
  font-size: 16px;
}

.side-panel-back-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: #6B7280;
  cursor: pointer;
  display: flex !important;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: all 0.2s ease;
  flex-shrink: 0;
  margin-left: 16px;
  padding: 0;
  outline: none;
  position: relative;
  z-index: 1;
}

.side-panel-back-btn:hover {
  background: #F3F4F6;
  color: #111827;
}

.side-panel-back-btn:active {
  transform: scale(0.95);
}

.side-panel-back-btn i {
  font-size: 16px !important;
  display: inline-block !important;
  width: auto;
  height: auto;
  line-height: 1;
  color: inherit;
}

.side-panel-content {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #F9FAFB;
}

.side-panel-content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow-y: auto;
  overflow-x: hidden;
  min-height: 0;
}

@media (min-width: 2560px) {
  .side-panel {
    width: clamp(400px, 30vw, 600px);
  }
}

@media (min-width: 1920px) and (max-width: 2559px) {
  .side-panel {
    width: clamp(380px, 28vw, 550px);
  }
}

@media (min-width: 1440px) and (max-width: 1919px) {
  .side-panel {
    width: clamp(360px, 25vw, 500px);
  }
}

@media (min-width: 1024px) and (max-width: 1439px) {
  .side-panel {
    width: clamp(340px, 30vw, 450px);
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .side-panel {
    width: clamp(320px, 40vw, 400px);
  }
}

@media (max-width: 767px) {
  .side-panel {
    width: 100vw;
    max-width: 100vw;
  }
  
  .side-panel-header {
    padding: 16px 20px;
    min-height: 56px;
  }
  
  .side-panel-title {
    font-size: 16px;
  }
  
  .side-panel-content-wrapper {
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .side-panel-header {
    padding: 12px 16px;
    min-height: 48px;
  }
  
  .side-panel-title {
    font-size: 14px;
  }
  
  .side-panel-content-wrapper {
    padding: 16px;
  }
  
  .side-panel-close-btn {
    width: 32px;
    height: 32px;
  }
  
  .side-panel-back-btn {
    width: 32px;
    height: 32px;
  }
}

.side-panel-content-wrapper::-webkit-scrollbar {
  width: 8px;
}

.side-panel-content-wrapper::-webkit-scrollbar-track {
  background: #F3F4F6;
}

.side-panel-content-wrapper::-webkit-scrollbar-thumb {
  background: #D1D5DB;
  border-radius: 4px;
}

.side-panel-content-wrapper::-webkit-scrollbar-thumb:hover {
  background: #9CA3AF;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.side-panel.open .side-panel-content-wrapper {
  animation: slideIn 0.3s ease;
}
`;

