# Marine Concierge AI - User Guide

## Getting Started

To use the Marine Concierge AI assistant, you need to add your Google AI (Gemini) API key to the environment variables.

### 1. Get Your API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### 2. Configure Environment

Open `.env.local` and replace `your_api_key_here` with your actual API key:

```env
GOOGLE_GENERATIVE_AI_API_KEY=AIzaSy...your_actual_key_here
```

### 3. Restart Development Server

After adding the API key, restart the development server:

```bash
# Stop the current server (Ctrl+C)
npm run dev
```

## Using the Marine Concierge

### Opening the Chat

1. Look for the floating wave icon in the bottom-right corner
2. Click the icon to open the chat overlay
3. The glassmorphism panel will slide up with a smooth animation

### Example Conversations

**Ask about models:**
- "Tell me about the Sport 8.5"
- "What's the difference between the Luxury 10.5 and Explorer 12.5?"
- "Which model is best for offshore fishing?"

**Ask about materials:**
- "What materials do you use?"
- "Tell me about Hypalon"
- "Why carbon fiber?"

**Ask about engines:**
- "What engine options are available?"
- "Which engine is best for the Explorer?"

**High-intent questions (triggers smart lead gen):**
- "How much does the Luxury 10.5 cost?"
- "Can I schedule a test drive?"
- "When can I see the boats?"
- "I want to book a sea trial"

## Features

### Context-Aware Responses

The AI has deep knowledge of:
- All three RIB models (Sport 8.5, Luxury 10.5, Explorer 12.5)
- Materials (Hypalon, Carbon Fiber, Kevlar)
- Engine options (Mercury, Yamaha, Twin configurations)
- Company history and brand values
- Sea trial process and pricing guidance

### Smart Interactions

- **Streaming responses**: Messages appear in real-time as the AI types
- **Haptic feedback**: Subtle vibrations on mobile devices
- **Typing indicators**: Animated dots show when AI is thinking
- **Glassmorphism UI**: Premium, translucent design matching the site aesthetic

### Performance

- **Lazy loaded**: Chat component only loads when needed
- **Client-side rendering**: No impact on initial page load
- **Optimized animations**: Smooth 60fps+ interactions
- **Lightweight**: Minimal bundle size impact

## Troubleshooting

### Chat not responding

1. Check that your API key is correctly set in `.env.local`
2. Restart the development server
3. Check the browser console for errors
4. Verify your API key is valid at [Google AI Studio](https://makersuite.google.com/app/apikey)

### API key not working

- Make sure there are no extra spaces in the `.env.local` file
- Verify the key starts with `AIzaSy`
- Check that you've enabled the Gemini API in your Google Cloud project

### Slow responses

- This is normal for the first request (cold start)
- Subsequent requests should be faster
- Check your internet connection

## Next Steps

The current implementation provides a solid foundation. Future enhancements could include:

1. **Generative UI Actions**: Make the AI trigger scroll-to-section, 3D model highlights, etc.
2. **Sea Trial Form**: Integrate a booking form that appears for high-intent users
3. **Conversation Memory**: Store chat history in local storage
4. **Voice Input**: Add speech-to-text for hands-free interaction
5. **Analytics**: Track popular questions and user intent signals

---

**Note**: The Marine Concierge uses Gemini 1.5 Pro for advanced natural language understanding and context-aware responses. API usage is billed by Google based on token consumption.
