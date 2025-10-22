// Mock API service for development - replace with real backend
export interface MockUser {
  id: string;
  email: string;
  name: string;
  company?: string;
  subscription?: {
    plan: 'free' | 'pro' | 'enterprise';
    expiresAt?: string;
  };
  createdAt: string;
  lastLoginAt: string;
}

export interface MockArticleRequest {
  topic: string;
  keywords: string;
  targetAudience: string;
  articleLength: number;
}

export interface MockArticleResponse {
  title: string;
  content: string;
  htmlContent: string;
  metaDescription: string;
  keywords: string[];
  wordCount: number;
}

export interface MockChatbotRequest {
  companyName: string;
  industry: string;
  services: string;
  targetAudience: string;
  tone: string;
}

export interface MockChatbotResponse {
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

class MockAPI {
  private static users: MockUser[] = [];
  private static articles: MockArticleResponse[] = [];
  private static chatbots: MockChatbotResponse[] = [];

  // Authentication methods
  static async login(email: string, password: string): Promise<{ user: MockUser; token: string; refreshToken: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let user = this.users.find(u => u.email === email);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    user.lastLoginAt = new Date().toISOString();
    return {
      user,
      token: `mock-token-${user.id}`,
      refreshToken: `mock-refresh-${user.id}`
    };
  }

  static async register(email: string, password: string, name: string, company?: string): Promise<{ user: MockUser; token: string; refreshToken: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (this.users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }
    
    const user: MockUser = {
      id: `user-${Date.now()}`,
      email,
      name,
      company,
      subscription: { plan: 'free' },
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };
    
    this.users.push(user);
    return {
      user,
      token: `mock-token-${user.id}`,
      refreshToken: `mock-refresh-${user.id}`
    };
  }

  static async getCurrentUser(token: string): Promise<MockUser | null> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const userId = token.replace('mock-token-', '');
    return this.users.find(u => u.id === userId) || null;
  }

  // Article generation methods
  static async generateArticle(request: MockArticleRequest): Promise<MockArticleResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const article: MockArticleResponse = {
      title: `The Complete Guide to ${request.topic}`,
      content: this.generateMockContent(request),
      htmlContent: this.generateMockHTML(request),
      metaDescription: `Learn everything about ${request.topic} in this comprehensive guide. Perfect for ${request.targetAudience}.`,
      keywords: request.keywords.split(',').map(k => k.trim()),
      wordCount: request.articleLength
    };
    
    this.articles.push(article);
    return article;
  }

  // Chatbot generation methods
  static async generateChatbot(request: MockChatbotRequest): Promise<MockChatbotResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const chatbot: MockChatbotResponse = {
      id: `chatbot-${Date.now()}`,
      name: `${request.companyName} Assistant`,
      description: `AI assistant for ${request.companyName} specializing in ${request.industry}`,
      personality: this.generatePersonality(request.tone),
      knowledgeBase: [
        `Company: ${request.companyName}`,
        `Industry: ${request.industry}`,
        `Services: ${request.services}`,
        `Target Audience: ${request.targetAudience}`
      ],
      responses: {
        greeting: `Hello! I'm the AI assistant for ${request.companyName}. How can I help you today?`,
        commonQuestions: [
          {
            question: "What services do you offer?",
            answer: `We offer ${request.services}. I'd be happy to provide more details about any specific service.`
          },
          {
            question: "How can I get started?",
            answer: `Great question! For ${request.targetAudience}, I recommend starting with our consultation process. Would you like me to connect you with our team?`
          }
        ],
        fallback: "I'm not sure about that specific question, but I'd be happy to connect you with our team for more detailed assistance."
      },
      configuration: {
        maxTokens: 150,
        temperature: 0.7,
        model: 'gpt-4'
      }
    };
    
    this.chatbots.push(chatbot);
    return chatbot;
  }

  // Helper methods
  private static generateMockContent(request: MockArticleRequest): string {
    return `# The Complete Guide to ${request.topic}

## Introduction

Welcome to our comprehensive guide on ${request.topic}. This article is designed specifically for ${request.targetAudience} and covers everything you need to know about this important topic.

## Key Points

1. **Understanding ${request.topic}**: The fundamentals every ${request.targetAudience} should know
2. **Best Practices**: Proven strategies that work
3. **Common Mistakes**: What to avoid
4. **Future Trends**: Where the industry is heading

## Conclusion

${request.topic} is an essential topic for ${request.targetAudience}. By following the guidelines in this article, you'll be well-equipped to succeed.

---

*This article was generated using AI technology and optimized for SEO with keywords: ${request.keywords}*`;
  }

  private static generateMockHTML(request: MockArticleRequest): string {
    return `<article>
  <header>
    <h1>The Complete Guide to ${request.topic}</h1>
    <meta name="description" content="Learn everything about ${request.topic} in this comprehensive guide. Perfect for ${request.targetAudience}.">
    <meta name="keywords" content="${request.keywords}">
  </header>
  
  <div class="content">
    <h2>Introduction</h2>
    <p>Welcome to our comprehensive guide on <strong>${request.topic}</strong>. This article is designed specifically for <em>${request.targetAudience}</em> and covers everything you need to know about this important topic.</p>
    
    <h2>Key Points</h2>
    <ol>
      <li><strong>Understanding ${request.topic}</strong>: The fundamentals every ${request.targetAudience} should know</li>
      <li><strong>Best Practices</strong>: Proven strategies that work</li>
      <li><strong>Common Mistakes</strong>: What to avoid</li>
      <li><strong>Future Trends</strong>: Where the industry is heading</li>
    </ol>
    
    <h2>Conclusion</h2>
    <p>${request.topic} is an essential topic for ${request.targetAudience}. By following the guidelines in this article, you'll be well-equipped to succeed.</p>
    
    <footer>
      <p><em>This article was generated using AI technology and optimized for SEO with keywords: ${request.keywords}</em></p>
    </footer>
  </div>
</article>`;
  }

  private static generatePersonality(tone: string): string {
    const personalities = {
      professional: "Professional, knowledgeable, and helpful. Maintains a formal tone while being approachable.",
      friendly: "Warm, welcoming, and conversational. Uses a casual tone to make users feel comfortable.",
      casual: "Relaxed and informal. Speaks like a friend while still being helpful and informative.",
      authoritative: "Confident and expert-like. Provides definitive answers and demonstrates deep knowledge.",
      helpful: "Patient, supportive, and solution-oriented. Focuses on providing clear, actionable assistance."
    };
    
    return personalities[tone as keyof typeof personalities] || personalities.helpful;
  }
}

export default MockAPI;
