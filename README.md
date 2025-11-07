# Letta AI Chat Interface

A modern ChatGPT-like interface for interacting with Letta AI Cloud, built with React + Vite + TypeScript.

![Letta Chat Interface](https://img.shields.io/badge/Status-Fully_Functional-brightgreen)
![React](https://img.shields.io/badge/React-19.1.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![Vite](https://img.shields.io/badge/Vite-7.1.14_rolldown-purple)

## ✨ Features

- 🚀 **Modern Stack**: Built with React 19, TypeScript, and Vite (rolldown-vite)
- 💬 **ChatGPT-Style Interface**: Clean, intuitive chat UI with auto-resizing text area
- 🔐 **Secure API Integration**: Official Letta AI client with secure local API key storage
- 🤖 **Smart Agent Management**: Automatic agent discovery and creation
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⚡ **Fast Development**: Hot module replacement with Vite
- 🎨 **Professional UI**: Component-scoped CSS modules with modern styling
- 🔄 **Real-time Messaging**: Instant communication with Letta AI agents
- 🛡️ **Error Handling**: Comprehensive error management and user feedback
- 🔍 **Developer Experience**: Full TypeScript support with proper type definitions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- [Letta AI Cloud](https://cloud.letta.com) API key

### Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd letta-demo
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

### First Run Setup

1. When you first open the application, you'll see an API key form
2. Get your API key from [Letta AI Cloud](https://cloud.letta.com)
3. Enter your API key (it will be stored securely in localStorage)
4. The app will automatically discover your existing agents or create one
5. Start chatting immediately!

## 📁 Project Structure

```
src/
├── App.tsx              # Main application with state management
├── App.css              # Global application styles
├── main.tsx             # Application entry point
├── index.css            # Base CSS styles
├── ChatInterface.tsx    # Core chat UI component
├── ChatInterface.css    # Chat interface styles
├── ApiKeyForm.tsx       # API key input and validation
├── ApiKeyForm.css       # API key form styles
├── services/
│   └── LettaService.ts  # Complete Letta AI integration
└── assets/
    └── react.svg        # React logo asset
```

## 🔧 Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🌐 API Integration

The application integrates with Letta AI Cloud through the official SDK:

### Key Integration Features:
- **Authentication**: Secure Bearer token authentication
- **Agent Management**: Automatic discovery and creation of agents
- **Message Handling**: Proper message formatting and response parsing
- **Error Recovery**: Robust error handling with user-friendly messages

### API Endpoints Used:
- `GET /v1/agents` - List available agents
- `POST /v1/agents` - Create new agent if needed
- `POST /v1/agents/{agent_id}/messages` - Send messages to agents

### Message Format:
```typescript
// Request format
{
  "input": "user message here",
  "streaming": false,
  "max_steps": 50
}

// Response format  
{
  "messages": [...],
  "stop_reason": {...},
  "usage": {...}
}
```

## 🛠️ Technology Stack

### Core Dependencies:
- **React 19.1.1** - Latest React with improved performance
- **TypeScript 5.9.3** - Static type checking for better code quality
- **Vite (rolldown-vite 7.1.14)** - Ultra-fast build tool with rolldown bundler
- **@letta-ai/letta-client 0.0.68665** - Official Letta AI TypeScript SDK

### Development Dependencies:
- ESLint with TypeScript support for code quality
- React hooks and refresh plugins for better DX

## 🏗️ Architecture Details

### Component Architecture:
- **App.tsx**: Central state management, handles API key flow and message coordination
- **ChatInterface.tsx**: Pure UI component for chat display and input handling
- **ApiKeyForm.tsx**: Form component with validation and security features

### Service Layer:
- **LettaService.ts**: Abstraction layer for Letta AI API interactions
  - Handles authentication and token management
  - Manages agent lifecycle (discovery/creation)
  - Provides typed message sending interface
  - Implements comprehensive error handling

### Styling Approach:
- CSS Modules for component-scoped styling
- Modern CSS with flexbox and grid layouts
- Responsive design principles
- Professional color scheme and typography

## 🔒 Security Features

- **API Key Storage**: Secure localStorage implementation
- **Input Validation**: Client-side validation for API keys and messages
- **Error Sanitization**: Safe error message display without exposing sensitive data
- **No Hardcoded Secrets**: All sensitive data managed through environment or user input

## 🐛 Troubleshooting

### Common Issues:

**API Key Invalid:**
- Ensure your Letta AI Cloud API key is valid and active
- Check that you have proper permissions on your Letta account

**Agent Creation Failed:**
- Verify your account has agent creation permissions
- Check the browser console for specific error messages

**Message Sending Failed:**
- Confirm your agent is active and responsive
- Check network connectivity to api.letta.com

### Debug Mode:
Open browser dev tools and check the console for detailed logging of:
- Authentication attempts
- Agent discovery process  
- Message sending requests and responses
- Error details with full context

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines:
- Follow TypeScript best practices
- Maintain component modularity
- Add proper error handling for new features
- Update documentation for API changes
- Test with real Letta AI agents

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Letta AI](https://letta.com/) for providing the AI agent platform
- [Vite](https://vitejs.dev/) for the blazing-fast development experience
- [React](https://react.dev/) for the component framework
- ChatGPT interface design inspiration

## 📞 Support

- 🐛 **Bug Reports**: Open an issue on GitHub
- 💡 **Feature Requests**: Start a discussion in GitHub Discussions
- 📖 **Documentation**: Check this README and inline code comments
- 🔧 **API Issues**: Refer to [Letta AI Documentation](https://docs.letta.com/)

---

**⚠️ Important Notes:**
- Keep your Letta AI API key secure and never commit it to version control
- This application requires an active internet connection to communicate with Letta AI Cloud
- For production deployment, consider implementing additional security measures
