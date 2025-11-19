import ChatBanner from './components/ChatBanner/ChatBanner';
import Dashboard from './components/Dashboard/Dashboard';
import MIKIImage from '../src/assets/MIKI-Avatar.png';


function App() {

  const handleSendMessage = (message) => {
    console.log('Received message:', message);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <Dashboard />
        <ChatBanner
          avatarUrl={MIKIImage}
          name="AVA"
          message="👋 Hey there! I am AVA. Looking to revolutionize your sales process? I can show you how."
          placeholder="Ask me anything..."
          onSendMessage={handleSendMessage}
          position="bottom-right"
        />
      </div>
    </>
  );
}

export default App;

const styles = `
.app {
  width: 100%;
  min-height: 100vh;
  background: #E8E5F5;
}
`;
