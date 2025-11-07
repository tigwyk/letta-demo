import { LettaClient } from '@letta-ai/letta-client';

export interface LettaConfig {
  apiKey: string;
  project?: string;
  baseUrl?: string;
}

export interface LettaMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface LettaResponse {
  message: string;
  error?: string;
}

class LettaService {
  private client: LettaClient;
  private agentId: string | null = null;

  constructor(config: LettaConfig) {
    console.log('Initializing Letta client with config:', { 
      hasApiKey: !!config.apiKey, 
      apiKeyPrefix: config.apiKey.substring(0, 10) + '...', // Show first 10 chars for debugging
      project: config.project,
      baseUrl: config.baseUrl 
    });
    
    // Connect to Letta Cloud - try different authentication formats
    try {
      // First try without specifying a project (use default)
      this.client = new LettaClient({
        token: config.apiKey,
        ...(config.project && { project: config.project }),
        ...(config.baseUrl && { baseUrl: config.baseUrl })
      });
      console.log('Letta client initialized successfully');
    } catch (error) {
      console.error('Error initializing Letta client:', error);
      throw error;
    }
  }

  private async ensureAgent(): Promise<string> {
    if (this.agentId) {
      console.log('Using existing agent:', this.agentId);
      return this.agentId;
    }

    try {
      console.log('Fetching available agents...');
      // Use the internal _agents property that we know exists
      const agentsClient = (this.client as any)._agents;
      
      let agents;
      if (agentsClient && typeof agentsClient.list === 'function') {
        agents = await agentsClient.list();
      } else {
        // Fallback to the working method we know from logs
        agents = await this.client.agents.list();
      }
      
      console.log('Available agents:', agents);
      
      if (agents && agents.length > 0) {
        this.agentId = agents[0].id;
        console.log('Using existing agent:', this.agentId);
        return this.agentId!;
      }

      console.log('Creating new agent...');
      // Create a new agent if none exist
      let newAgent;
      if (agentsClient && typeof agentsClient.create === 'function') {
        newAgent = await agentsClient.create({
          name: "ChatBot",
          system: "You are a helpful AI assistant. Please respond naturally and helpfully to user messages.",
        });
      } else {
        newAgent = await this.client.agents.create({
          name: "ChatBot",
          system: "You are a helpful AI assistant. Please respond naturally and helpfully to user messages.",
        });
      }
      
      this.agentId = newAgent.id;
      console.log('Created new agent:', this.agentId);
      return this.agentId!;
    } catch (error) {
      console.error('Error in ensureAgent:', error);
      throw new Error(`Failed to initialize or create agent: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async sendMessage(message: string): Promise<LettaResponse> {
    console.log('Sending message:', message);
    
    try {
      const agentId = await this.ensureAgent();
      console.log('Using agent ID:', agentId);
      
      const token = (this.client as any)._options?.token || (this.client as any).token;
      
      if (!token) {
        throw new Error('No API token available');
      }
      
      // Use the correct Letta API format based on documentation
      console.log('Sending message to Letta API...');
      const response = await fetch(`https://api.letta.com/v1/agents/${agentId}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input: message,
          streaming: false,
          max_steps: 50
        })
      });
      
      console.log('HTTP Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response body:', errorText);
        throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
      }
      
      const data = await response.json();
      console.log('Response from Letta API:', data);

      // Extract the assistant's response from the Letta response format
      let assistantMessage = 'Sorry, I could not process your request.';
      
      if (data && data.messages && Array.isArray(data.messages) && data.messages.length > 0) {
        // Find the last assistant message in the response
        const assistantMessages = data.messages.filter((msg: any) => 
          msg.message_type === 'assistant_message' || 
          (msg.role && msg.role === 'assistant')
        );
        
        if (assistantMessages.length > 0) {
          const lastAssistantMessage = assistantMessages[assistantMessages.length - 1];
          assistantMessage = lastAssistantMessage.content || lastAssistantMessage.text || lastAssistantMessage.message || assistantMessage;
        } else {
          // Fallback: get the last message regardless of type
          const lastMessage = data.messages[data.messages.length - 1];
          assistantMessage = lastMessage.content || lastMessage.text || lastMessage.message || assistantMessage;
        }
      } else if (data.content) {
        assistantMessage = data.content;
      } else if (data.message) {
        assistantMessage = data.message;
      }

      console.log('Final assistant message:', assistantMessage);

      return {
        message: assistantMessage,
      };
    } catch (error: any) {
      console.error('Letta API Error (full details):', error);
      
      let errorMessage = 'An unexpected error occurred. Please try again.';
      
      if (error.message) {
        errorMessage = error.message;
      }
      
      return {
        message: '',
        error: errorMessage,
      };
    }
  }

  // Test connection to Letta API
  async testConnection(): Promise<boolean> {
    console.log('Testing Letta API connection...');
    try {
      const agents = await this.client.agents.list();
      console.log('Connection test successful, agents:', agents);
      return true;
    } catch (error) {
      console.error('Connection test failed:', error);
      return false;
    }
  }
}

export default LettaService;