import { useState, useCallback, useEffect } from 'react';
import { ChatInterface, type Message } from './ChatInterface';
import { ApiKeyForm } from './ApiKeyForm';
import LettaService from './services/LettaService';
import './App.css';

function App() {
  const [apiKey, setApiKey] = useState<string>('');
  const [lettaService, setLettaService] = useState<LettaService | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  // Load API key from localStorage on mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('letta-api-key');
    if (savedApiKey) {
      setApiKey(savedApiKey);
      setLettaService(new LettaService({ apiKey: savedApiKey }));
    }
  }, []);

  const handleApiKeySubmit = useCallback(async (newApiKey: string) => {
    setIsConnecting(true);
    
    try {
      // Basic API key validation
      if (!newApiKey || newApiKey.length < 10) {
        throw new Error('Please enter a valid API key. API keys should be longer than 10 characters.');
      }
      
      console.log('Testing API key:', newApiKey.substring(0, 10) + '...');
      
      const service = new LettaService({ apiKey: newApiKey });
      
      // Test the connection
      const isConnected = await service.testConnection();
      if (!isConnected) {
        throw new Error('Failed to connect to Letta AI. Please check your API key and ensure it\'s valid for Letta Cloud (api.letta.com).');
      }
      
      // Save API key and initialize service
      localStorage.setItem('letta-api-key', newApiKey);
      setApiKey(newApiKey);
      setLettaService(service);
      
      // Add a welcome message
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: "Hello! I'm Letta AI. How can I help you today?",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
      
    } catch (error: any) {
      console.error('Failed to initialize Letta service:', error);
      
      let errorMessage = error.message || 'Failed to connect to Letta AI. Please check your API key and try again.';
      
      // Add specific guidance for common issues
      if (error.message?.includes('401') || error.message?.includes('Unauthorized')) {
        errorMessage = 'Invalid API key. Please check that:\n\n1. Your API key is correct\n2. Your API key is for Letta Cloud (not self-hosted)\n3. Your API key has the necessary permissions\n\nGet your API key from: https://cloud.letta.com';
      }
      
      alert(errorMessage);
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const handleSendMessage = useCallback(async (messageText: string) => {
    if (!lettaService || isLoading) return;

    // Add user message immediately
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Send message to Letta AI
      const response = await lettaService.sendMessage(messageText);
      
      if (response.error) {
        throw new Error(response.error);
      }

      // Add AI response
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.message,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (error: any) {
      console.error('Error sending message:', error);
      
      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Error: ${error.message || 'Failed to send message. Please try again.'}`,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [lettaService, isLoading]);

  const handleClearChat = useCallback(() => {
    setMessages([]);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('letta-api-key');
    setApiKey('');
    setLettaService(null);
    setMessages([]);
  }, []);

  // Show API key form if no API key is set
  if (!apiKey || !lettaService) {
    return (
      <ApiKeyForm 
        onApiKeySubmit={handleApiKeySubmit} 
        isLoading={isConnecting}
      />
    );
  }

  return (
    <div className="app">
      <div className="app-header">
        <button onClick={handleClearChat} className="clear-button">
          Clear Chat
        </button>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
      
      <ChatInterface
        onSendMessage={handleSendMessage}
        messages={messages}
        isLoading={isLoading}
      />
    </div>
  );
}

export default App;
