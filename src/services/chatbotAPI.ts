// API service for AI employee/chatbot generation - uses mock API in development
import MockAPI, { MockChatbotRequest, MockChatbotResponse } from './mockAPI';

export interface ChatbotRequest {
  companyName: string;
  industry: string;
  services: string;
  targetAudience: string;
  tone: string;
}

export interface ChatbotResponse {
  id: string;
  name: string;
  description: string;
  personality: string;
  knowledgeBase: string[];
  responses: {
    greeting: string;
    commonQuestions: { question: string; answer: string }[];
    fallback: string;
  };
  configuration: {
    maxTokens: number;
    temperature: number;
    model: string;
  };
}

export class ChatbotAPI {
  private static baseUrl = process.env.NODE_ENV === 'production' 
    ? 'https://api.bfyautomation.com' 
    : 'http://localhost:3001';

  static async generateChatbot(request: ChatbotRequest): Promise<ChatbotResponse> {
    // Use mock API in development or when no backend is available
    if (process.env.NODE_ENV === 'development' || !this.baseUrl.includes('api.bfyautomation.com')) {
      const mockRequest: MockChatbotRequest = {
        companyName: request.companyName,
        industry: request.industry,
        services: request.services,
        targetAudience: request.targetAudience,
        tone: request.tone,
      };
      return await MockAPI.generateChatbot(mockRequest);
    }

    try {
      const response = await fetch(`${this.baseUrl}/api/chatbots/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error generating chatbot:', error);
      throw error;
    }
  }

  static async getChatbot(id: string): Promise<ChatbotResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/api/chatbots/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching chatbot:', error);
      throw error;
    }
  }

  static async updateChatbot(id: string, updates: Partial<ChatbotRequest>): Promise<ChatbotResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/api/chatbots/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating chatbot:', error);
      throw error;
    }
  }

  static async deployChatbot(id: string): Promise<{ deploymentUrl: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/chatbots/${id}/deploy`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error deploying chatbot:', error);
      throw error;
    }
  }

  static async testChatbot(id: string, message: string): Promise<{ response: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/chatbots/${id}/test`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error testing chatbot:', error);
      throw error;
    }
  }
}
