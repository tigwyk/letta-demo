<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project: Letta AI Chat Interface

This is a fully functional React+Vite project that creates a ChatGPT-like interface for interacting with Letta AI Cloud.

### Key Features (✅ Completed):
- Modern React 19 with TypeScript
- Vite for fast development and building (using rolldown-vite 7.1.14)
- ChatGPT-style conversation interface with auto-resizing text area
- Full integration with Letta AI Cloud API using official `@letta-ai/letta-client`
- Secure API key management with localStorage
- Responsive design with modern UI components
- Real-time chat functionality
- Automatic agent discovery and management
- Comprehensive error handling and user feedback
- Professional styling with CSS modules

### Architecture:
- **App.tsx**: Main application with state management and API key flow
- **ChatInterface.tsx**: Core chat UI component with message display and input
- **ApiKeyForm.tsx**: Secure API key input and validation component
- **LettaService.ts**: Complete Letta API integration service
- **CSS Modules**: Component-scoped styling for maintainable CSS

### API Integration:
- Uses correct Letta API endpoints: `POST /v1/agents/{agent_id}/messages`
- Proper authentication with Bearer tokens
- Automatic agent discovery and creation
- Message parsing for assistant responses
- Comprehensive error handling for API failures

### Development Guidelines:
- Use functional components with hooks (already implemented)
- Implement proper TypeScript types (fully typed)
- Follow React best practices (implemented throughout)
- Use CSS modules for component styling (in use)
- Implement proper error handling for API calls (comprehensive error handling)
- Include loading states and user feedback (implemented)
- Maintain secure API key storage (localStorage with proper validation)

### Testing Notes:
- Requires valid Letta AI Cloud API key
- Successfully tested with real Letta agents
- Handles authentication, agent discovery, and message sending
- Responsive design works on desktop and mobile