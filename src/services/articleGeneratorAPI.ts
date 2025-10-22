// API service for article generation - uses mock API in development
import MockAPI, { MockArticleRequest, MockArticleResponse } from './mockAPI';

export interface ArticleRequest {
  topic: string;
  keywords: string;
  targetAudience: string;
  articleLength: number;
}

export interface ArticleResponse {
  title: string;
  content: string;
  htmlContent: string;
  metaDescription: string;
  keywords: string[];
  wordCount: number;
}

export class ArticleGeneratorAPI {
  private static baseUrl = process.env.NODE_ENV === 'production' 
    ? 'https://api.bfyautomation.com' 
    : 'http://localhost:3001';

  static async generateArticle(request: ArticleRequest): Promise<ArticleResponse> {
    // Use mock API in development or when no backend is available
    if (process.env.NODE_ENV === 'development' || !this.baseUrl.includes('api.bfyautomation.com')) {
      const mockRequest: MockArticleRequest = {
        topic: request.topic,
        keywords: request.keywords,
        targetAudience: request.targetAudience,
        articleLength: request.articleLength,
      };
      return await MockAPI.generateArticle(mockRequest);
    }

    try {
      const response = await fetch(`${this.baseUrl}/api/articles/generate`, {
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
      console.error('Error generating article:', error);
      throw error;
    }
  }

  static async getArticleTemplates(): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/articles/templates`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching templates:', error);
      return [];
    }
  }

  static async saveArticle(article: ArticleResponse): Promise<{ id: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/articles/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(article),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error saving article:', error);
      throw error;
    }
  }
}
