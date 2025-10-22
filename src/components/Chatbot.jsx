import React, { useState } from 'react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm your Verdyn Solutions AI Assistant. How can I help you today?",
      isBot: true
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    // Add user message
    const userMessage = {
      text: inputValue,
      isBot: false
    };
    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response after a delay
    setTimeout(() => {
      const botResponse = {
        text: getBotResponse(inputValue),
        isBot: true
      };
      setMessages(prevMessages => [...prevMessages, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (userMessage) => {
    const lowerCaseMessage = userMessage.toLowerCase();
    
    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
      return "Hello there! I'm your AI assistant. How can I help you today?";
    } else if (lowerCaseMessage.includes('service')) {
      return "We offer a comprehensive range of services including:\n\n• Consulting Services\n• Software Development\n• AI & Machine Learning Solutions\n• Web Design & Development\n• Client Staffing\n• Cloud Solutions\n\nWhich service interests you most?";
    } else if (lowerCaseMessage.includes('contact')) {
      return "You can reach us at:\n\n📧 info@verdynsolutions.co.in\n📞 +91 73819-65865\n\n🏢 Our office is located in Bhubaneswar, Odisha, India.\n\nBusiness Hours: Monday - Friday: 9:00 AM - 6:00 PM";
    } else if (lowerCaseMessage.includes('thank')) {
      return "You're welcome! Is there anything else I can help you with?";
    } else if (lowerCaseMessage.includes('team') || lowerCaseMessage.includes('founder')) {
      return "Our leadership team includes:\n\n• Mr. Satyajit Nayak - Managing Director\n• Ms. Priyanka Singh - Co-Founder & CEO\n• Mr. Manohar Kumar - Co-Founder & COO\n\nWe're a team of dedicated professionals passionate about technology and innovation.";
    } else {
      return "Thanks for your message! Our team will get back to you shortly. In the meantime, feel free to browse our website or contact us directly at info@verdynsolutions.co.in\n\nYou can also explore our services by typing 'services' or learn more about our team by typing 'team'.";
    }
  };

  return (
    <div className="chatbot-container">
      <div className={`chatbot-icon ${isOpen ? 'open' : ''}`} onClick={toggleChatbot}>
        {/* Enhanced Robot AI Bot Icon */}
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 9V7c0-1.1-.9-2-2-2h-3c0-1.66-1.34-3-3-3S9 3.34 9 5H6c-1.1 0-2 .9-2 2v2c-1.66 0-3 1.34-3 3s1.34 3 3 3v4c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-4c1.66 0 3-1.34 3-3s-1.34-3-3-3zm-2 10H6V7h12v12zm-9-6c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zm4 0c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zm-4-4c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1zm4 0c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1z"/>
          {/* Added antenna elements for a more modern robot look */}
          <circle cx="12" cy="2" r="1" fill="currentColor"/>
          <circle cx="15" cy="3" r="0.5" fill="currentColor"/>
          <circle cx="9" cy="3" r="0.5" fill="currentColor"/>
        </svg>
      </div>
      
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>Verdyn AI Assistant</h3>
            <button className="chatbot-close" onClick={toggleChatbot}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.isBot ? 'bot' : 'user'}`}>
                <div className="message-text">
                  {message.text.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      <br />
                    </span>
                  ))}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}
          </div>
          
          <form className="chatbot-input" onSubmit={handleSendMessage}>
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Type your message..."
            />
            <button type="submit">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;