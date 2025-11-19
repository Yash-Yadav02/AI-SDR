import React, { useState } from 'react';

const InputBox = ({ 
  placeholder = 'Type here...', 
  onSend, 
  sendIcon = 'fa-paper-plane',
  onIconClick
}) => {
  const [value, setValue] = useState('');

  const handleSend = () => {
    if (onIconClick) {
      onIconClick();
    } else if (onSend) {
      onSend(value);
      setValue('');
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
      <div className="input-box-container">
        <textarea
          className="input-box"
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button 
          className="send-button" 
          onClick={handleSend}
        >
          <i className={`fas ${sendIcon}`}></i>
        </button>
      </div>
    </>
  );
};

export default InputBox;

const styles = `
.input-box-container {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  height: 90px;
  background: #FFFFFF;
  border-radius: 16px;
  padding: 14px 8px 14px 14px;
  box-shadow: none;
  border: none;
}

.input-box {
  flex: 1;
  border: none;
  outline: none;
  padding: 0;
  font-size: 13px;
  color: #111827;
  background: transparent;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  resize: none;
}

.input-box::placeholder {
  color: #9CA3AF;
  font-size: 13px;
}

.send-button {
  background: #6366F1;
  color: white;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
  padding: 0;
  align-self: flex-end;
}

.send-button:hover {
  background: #4F46E5;
}

.send-button:active {
  transform: scale(0.95);
}

.send-button i {
  font-size: 12px;
}
`;

