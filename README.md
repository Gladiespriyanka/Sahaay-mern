# Sahaay - AI Memory Companion 🌸

A beautiful, modern web application designed to help users capture, organize, and explore their precious memories with the assistance of AI. Built specifically with seniors in mind, Sahaay provides an intuitive interface for memory management and emotional well-being.

## ✨ Features

### 🧠 Memory Management

- **Create Rich Memories**: Add detailed memories with photos, audio, and video
- **Emotional Tagging**: Categorize memories by emotions and moods
- **Smart Organization**: Tag and categorize memories for easy retrieval
- **AI-Powered Insights**: Get sentiment analysis and memory insights

### 💬 AI Companion Chat

- **Conversational AI**: Chat with Sahaay about your memories and feelings
- **Emotional Support**: Receive gentle, supportive responses
- **Memory Exploration**: Discuss and explore your memories with AI guidance
- **Personalized Suggestions**: Get tailored recommendations based on your interactions

### 📊 Analytics & Insights

- **Memory Statistics**: Track your memory creation journey
- **Emotional Patterns**: Understand your emotional well-being over time
- **AI Analysis**: Get insights into themes, sentiments, and connections
- **Achievement System**: Unlock badges and milestones

### 🎨 Beautiful Design

- **Pastel Color Palette**: Soft, calming colors designed for comfort
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Delightful micro-interactions using Framer Motion
- **Accessible UI**: Designed with accessibility and usability in mind

## 🛠️ Technology Stack

### Frontend

- **React 18** - Modern React with hooks and context
- **Material-UI (MUI)** - Beautiful, accessible component library
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **React Hook Form** - Form handling and validation
- **React Query** - Data fetching and caching
- **Axios** - HTTP client for API requests

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - Document-based database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication and authorization
- **bcryptjs** - Password hashing
- **Firebase Admin** - Additional cloud services
- **OpenAI API** - AI-powered features

### Development Tools

- **TypeScript Ready** - Type definitions included
- **ESLint** - Code linting for both frontend and backend
- **Prettier** - Code formatting with consistent rules
- **Nodemon** - Development server auto-restart
- **Modern Scripts** - Concurrent development servers
- **Code Quality** - Automated linting and formatting

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/sahaay-mern.git
   cd sahaay-mern
   ```

2. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**

   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**

   ```bash
   cd ../backend
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Start the development servers**

   ```bash
   # From the root directory - Start both servers
   npm run dev
   
   # Or use the legacy method
   node start-dev.js
   ```

   Or start them separately:

   ```bash
   # Terminal 1 - Backend
   npm run backend

   # Terminal 2 - Frontend
   npm run frontend
   ```

6. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📱 Usage

### Getting Started

1. **Sign Up**: Create your account with email and password
2. **Complete Profile**: Add your personal information
3. **Create First Memory**: Click the "+" button to add your first memory
4. **Chat with AI**: Start a conversation with Sahaay about your memories
5. **Explore Features**: Browse your memory collection and insights

### Memory Creation

- **Title & Description**: Give your memory a meaningful title and detailed description
- **Emotions**: Select how the memory made you feel
- **Tags**: Add relevant tags for easy searching
- **People**: Tag people who were part of the memory
- **Location**: Add where the memory took place
- **Media**: Attach photos, audio, or video files

### AI Chat Features

- Ask questions about your memories
- Get emotional support and insights
- Explore connections between memories
- Receive personalized suggestions

## ⚙️ Configuration

### Environment Variables

#### Backend (.env)

```env
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/sahaay

# Authentication
JWT_SECRET=your-secret-key

# AI Features
OPENAI_API_KEY=your-openai-api-key

# Firebase (optional)
FIREBASE_PROJECT_ID=your-project-id
```

### Database Setup

#### MongoDB Local

```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod

# The application will automatically create the database
```

#### MongoDB Atlas (Cloud)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Add it to MONGODB_URI in .env

## 🧪 Development Mode

The application includes comprehensive development features:

### Mock Authentication

- When backend is unavailable, uses mock authentication
- Allows testing frontend features without backend setup
- Automatic user creation from email input

### Mock Data

- Sample memories for testing
- AI chat responses for development
- Achievement and statistics simulation

### Hot Reload

- Frontend and backend both support hot reload
- Changes are reflected immediately
- Development servers restart automatically

## 📦 Deployment

### Frontend Deployment

```bash
cd frontend
npm run build
# Deploy build folder to your hosting service
```

### Backend Deployment

```bash
cd backend
# Set NODE_ENV=production in your environment
# Configure production database
# Deploy to your hosting service
```

### Recommended Hosting

- **Frontend**: Netlify, Vercel, or Firebase Hosting
- **Backend**: Heroku, Railway, or DigitalOcean
- **Database**: MongoDB Atlas

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Material-UI team for the beautiful component library
- Framer Motion for smooth animations
- OpenAI for AI capabilities
- MongoDB team for the database
- React team for the amazing framework

## 📞 Support

For support, email support@sahaay.app or join our Discord community.

---

Made with ❤️ for preserving precious memories
