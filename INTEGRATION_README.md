# BFYautomation - Integrated AI Tools Platform

This project integrates two AI-powered tools directly into the main BFYautomation website:

1. **SEO HTML Article Generator** - Creates high-quality, SEO-optimized articles
2. **AI Employee Generator** - Creates intelligent chatbots for customer service

## 🚀 Features Implemented

### ✅ Unified Authentication System
- Single sign-on across both applications
- User registration and login
- Persistent authentication state
- User profile management

### ✅ Article Generator (`/article-generator`)
- Topic-based article generation
- SEO optimization with keywords
- Target audience customization
- Article length control
- HTML output formatting
- Authentication required for generation

### ✅ AI Employee Generator (`/ai-employee-maker`)
- Company-specific chatbot creation
- Industry customization
- Service/product knowledge base
- Communication tone selection
- Target audience targeting
- Authentication required for generation

### ✅ Navigation Integration
- Updated header with internal tool links
- User authentication status display
- Mobile-responsive navigation
- User dropdown menu with logout

## 🛠 Technical Implementation

### Frontend Architecture
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Router** for navigation
- **React Query** for state management

### Authentication System
- JWT-based authentication
- Local storage for token persistence
- Context API for global auth state
- Mock API for development
- Production-ready API integration

### API Services
- Modular API service architecture
- Mock API for development/testing
- Production API endpoints ready
- Error handling and loading states
- Type-safe interfaces

## 📁 Project Structure

```
src/
├── components/
│   ├── AuthModal.tsx          # Authentication modal
│   ├── Header.tsx             # Updated header with auth
│   └── ui/                    # shadcn/ui components
├── contexts/
│   └── AuthContext.tsx        # Global authentication state
├── pages/
│   ├── ArticleGenerator.tsx   # Article generation page
│   ├── ChatbotLM.tsx         # AI employee generation page
│   ├── Index.tsx             # Main landing page
│   └── NotFound.tsx          # 404 page
├── services/
│   ├── authAPI.ts            # Authentication API
│   ├── articleGeneratorAPI.ts # Article generation API
│   ├── chatbotAPI.ts         # Chatbot generation API
│   └── mockAPI.ts            # Mock API for development
└── hooks/
    └── use-toast.ts          # Toast notifications
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd pure-canvas-empty-shell

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:8080`

## 🔧 Development vs Production

### Development Mode
- Uses mock API for all functionality
- No backend required
- Simulated API delays
- Full authentication flow simulation

### Production Mode
- Connects to real API endpoints
- Requires backend server at `https://api.bfyautomation.com`
- Real authentication and data persistence

## 📱 Usage

### For Users
1. **Sign Up/Login**: Click "Sign In" in the header
2. **Access Tools**: Use the "Tools" dropdown in navigation
3. **Generate Articles**: Fill out the form and click "Generate Article"
4. **Create AI Employees**: Provide company details and generate chatbot

### For Developers
1. **Authentication**: All API calls require authentication
2. **Mock Data**: Development uses simulated data
3. **API Integration**: Replace mock API with real endpoints for production

## 🔄 Database Unification

The unified authentication system ensures:
- Single user database across both applications
- Consistent user experience
- Shared user profiles and settings
- Cross-application session management

## 🎯 Next Steps

### Backend Implementation
1. Set up authentication server
2. Implement article generation API
3. Implement chatbot generation API
4. Set up database for user management
5. Deploy to production

### Additional Features
1. User dashboard
2. Article/ch bot history
3. Subscription management
4. Analytics and reporting
5. Export functionality

## 🐛 Troubleshooting

### Common Issues
1. **Authentication not working**: Check if mock API is enabled in development
2. **API calls failing**: Verify API endpoints in production mode
3. **Styling issues**: Ensure Tailwind CSS is properly configured
4. **Build errors**: Check TypeScript types and imports

### Development Tips
- Use browser dev tools to inspect API calls
- Check console for authentication state
- Verify localStorage for token persistence
- Test both authenticated and unauthenticated states

## 📄 License

This project is proprietary to BFYautomation.

## 🤝 Contributing

For internal development only. Contact the development team for access.

---

**Note**: This implementation provides a complete frontend integration with mock APIs. The backend services need to be implemented separately to replace the mock functionality in production.
