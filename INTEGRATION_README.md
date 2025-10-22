# App Integration Instructions

This project now includes both the Article Generator and AI Employee apps integrated directly into the main website.

## Environment Variables Required

Create a `.env` file in the root directory with:

```
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key_here
```

## Database Setup

You need to set up a unified Supabase database that includes all tables from both apps:

### Tables Required:
- `article_generations` (from writer-wizard-hub)
- `chat_sessions` (from chatbot-lm)
- `chat_messages` (from chatbot-lm)
- `email_captures` (from both apps)
- `profiles` (from both apps)
- `rate_limits` (from chatbot-lm)

### Edge Functions Required:
- `trigger-generation` (for article generation)
- `chat-with-employee` (for AI employee chat)
- `receive-ai-message` (for AI employee chat)
- `test-n8n-webhook` (for testing)

## Routes Added

### Article Generator:
- `/article-generator` - Login/signup page
- `/article-generator/main` - Main generator interface
- `/article-generator/progress` - Generation progress
- `/article-generator/results` - Generated article results
- `/article-generator/thank-you` - Thank you page
- `/article-generator/banned` - Banned user page

### AI Employee:
- `/ai-employee` - Login/signup page
- `/ai-employee/setup` - Setup page for website URL
- `/ai-employee/chat/:sessionId` - Chat interface
- `/ai-employee/banned` - Banned user page

## Key Features

1. **Unified Authentication**: Both apps use the same Supabase authentication system
2. **Shared Database**: All data is stored in one unified database
3. **Seamless Navigation**: Users can switch between apps without re-authentication
4. **Consistent UI**: Both apps maintain their original functionality and design

## Navigation

The tools section in the header now links to the integrated apps instead of external URLs.

## Dependencies Added

- `@supabase/supabase-js` - For database and authentication
- `@types/dompurify` - For HTML sanitization
- `dompurify` - For HTML sanitization in article results

## Files Added

- All app pages in `/src/pages/`
- Supabase integration in `/src/integrations/supabase/`
- Hero image in `/src/assets/`
- CSS file in `/public/style.css`
