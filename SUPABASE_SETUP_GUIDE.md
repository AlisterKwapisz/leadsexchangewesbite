# Supabase Setup Guide for Integrated Apps

This guide will help you set up your Supabase database with all the necessary tables for both the Article Generator and AI Employee apps.

## 📋 Required Tables

The integrated apps require **6 main tables**:

### 1. **profiles** 
- **Purpose**: User management and authentication
- **Key Fields**: `id` (UUID, primary key), `email`, `created_at`
- **Relationships**: Referenced by all other tables

### 2. **email_captures**
- **Purpose**: Email collection and blacklisting system
- **Key Fields**: `id`, `email` (unique), `blacklisted`, `created_at`

### 3. **article_generations** 
- **Purpose**: Stores generated articles (Writer Wizard Hub)
- **Key Fields**: `id`, `user_id`, `title`, `elements` (JSONB), `html`, `intent`, `created_at`
- **Relationships**: References `profiles(id)`

### 4. **chat_sessions**
- **Purpose**: AI Employee chat sessions
- **Key Fields**: `id`, `user_id`, `website_url`, `created_at`
- **Relationships**: References `profiles(id)`

### 5. **chat_messages**
- **Purpose**: Individual messages in chat sessions
- **Key Fields**: `id`, `session_id`, `user_id`, `role`, `content`, `created_at`
- **Relationships**: References `chat_sessions(id)` and `profiles(id)`

### 6. **rate_limits**
- **Purpose**: API rate limiting system
- **Key Fields**: `id`, `user_id`, `endpoint`, `request_count`, `window_start`, `created_at`
- **Relationships**: References `profiles(id)`

## 🚀 Setup Instructions

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note down your project URL and anon key

### Step 2: Run the SQL Setup
1. Go to your Supabase dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `supabase_setup.sql`
4. Click **Run** to execute the script

### Step 3: Set Up Edge Functions
You'll need to create these edge functions in Supabase:

#### **trigger-generation** (for Article Generator)
```typescript
// Handles article generation requests
// Should call your n8n webhook for article generation
```

#### **chat-with-employee** (for AI Employee)
```typescript
// Handles chat messages and AI responses
// Should call your n8n webhook for AI chat
```

#### **receive-ai-message** (for AI Employee)
```typescript
// Receives responses from n8n and stores them in chat_messages
```

#### **test-n8n-webhook** (for testing)
```typescript
// Test endpoint for your n8n webhooks
```

### Step 4: Environment Variables
Create a `.env` file in your project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

### Step 5: Test the Integration
1. Start your development server: `npm run dev`
2. Navigate to `/article-generator` or `/ai-employee`
3. Try signing up and using the apps

## 🔐 Security Features Included

- **Row Level Security (RLS)**: All tables have RLS enabled
- **User Isolation**: Users can only access their own data
- **Automatic Profile Creation**: Profiles are created automatically on signup
- **Proper Relationships**: Foreign key constraints ensure data integrity

## 📊 Database Schema Diagram

```
auth.users (Supabase Auth)
    ↓
profiles (1:1)
    ↓
├── article_generations (1:many)
├── chat_sessions (1:many)
│   └── chat_messages (1:many)
└── rate_limits (1:many)

email_captures (standalone)
```

## 🛠️ Edge Functions Setup

Each edge function should be created in your Supabase dashboard under **Edge Functions**. They should:

1. **trigger-generation**: Accept article generation requests and call your n8n workflow
2. **chat-with-employee**: Handle chat messages and call your AI employee n8n workflow  
3. **receive-ai-message**: Receive responses from n8n and store in database
4. **test-n8n-webhook**: Simple test endpoint

## ✅ Verification Checklist

- [ ] All 6 tables created successfully
- [ ] RLS policies applied
- [ ] Indexes created for performance
- [ ] Edge functions deployed
- [ ] Environment variables set
- [ ] Apps accessible at `/article-generator` and `/ai-employee`
- [ ] Authentication working across both apps
- [ ] Data isolation working (users only see their own data)

## 🆘 Troubleshooting

**Issue**: "Table doesn't exist" errors
**Solution**: Make sure you ran the complete `supabase_setup.sql` script

**Issue**: Authentication not working
**Solution**: Check your environment variables and Supabase project settings

**Issue**: Edge functions failing
**Solution**: Verify your n8n webhooks are accessible and properly configured

**Issue**: RLS blocking access
**Solution**: Ensure you're signed in and the RLS policies are correctly applied
