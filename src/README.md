# CreditBot - Credit Risk Assessment Chatbot

A modern, professional credit risk assessment chatbot interface for banking and financial services applications.

## Features

- 🤖 Interactive conversational AI interface
- 💳 Credit card services and applications
- 🏦 Loan application processing
- 📊 Real-time risk monitoring and analytics
- 🌓 Light/Dark mode support
- 📱 Fully responsive design
- ⚡ Fast and smooth animations
- 🎨 Modern banking UI/UX

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS v4** for styling
- **Vite** for fast development and building
- **Radix UI** for accessible UI primitives
- **Lucide React** for icons
- **shadcn/ui** component library

## Getting Started

### Prerequisites

Make sure you have Node.js 18+ installed on your machine.

### Installation

1. Clone the repository or download the project files

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

The application should now be running and you can interact with the credit risk assessment chatbot!

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## Project Structure

```
├── App.tsx                 # Main application component
├── src/
│   └── main.tsx           # React entry point
├── components/
│   ├── ui/                # shadcn/ui components
│   └── figma/             # Custom components
├── styles/
│   └── globals.css        # Global styles and CSS variables
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── package.json           # Dependencies and scripts
```

## Features Walkthrough

### Chatbot Conversation Flow

1. **Initial Greeting** - Choose from Credit Card Services, Loan Services, or Risk Insights
2. **Service Selection** - Based on your choice, see relevant options
3. **Detailed Operations** - Specific actions like applying for cards, checking status, etc.
4. **AI-Powered Responses** - Get personalized insights and recommendations

### UI Components

- **Sidebar Navigation** - Easy access to different sections
- **Chat Interface** - Message bubbles with typing indicators
- **Option Buttons** - Interactive choices for conversation flow
- **Right Panel** - Quick actions and real-time risk metrics
- **Dark Mode** - Toggle between light and dark themes

## Customization

### Colors
The application uses CSS custom properties for theming. You can modify colors in `/styles/globals.css`.

### Components
All UI components are built with shadcn/ui and can be customized in the `/components/ui` directory.

### Conversation Flow
Modify the conversation logic in `App.tsx` to add new services or change the flow.

## License

This project is for demonstration purposes.