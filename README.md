# Mentorship Evaluation System (MERN)

A complete mentorship platform where mentors submit reviews, students view progress, and AI summarizes feedback into actionable insights.

## Features

- **Modern UI** - Beautiful React frontend with Tailwind CSS
- **Role-based Dashboards** - Separate mentor and student interfaces
- **AI-Powered Summaries** - Gemini AI converts reviews into actionable points
- **Real-time Notifications** - Toast notifications for all actions
- **Progress Tracking** - Visual progress bars and metrics
- **Data Persistence** - MongoDB integration with complete CRUD operations
- **Responsive Design** - Mobile-friendly interface

##  Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Vite** - Fast development server
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **React Hot Toast** - Modern notifications


### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Gemini AI** - Google's AI model for summaries
- **bcryptjs** - Password hashing

##  Project Structure

```
mentorship-evaluation-system/
├── backend/
│   ├── src/
│   │   ├── controllers/     # API logic
│   │   ├── models/         # Database schemas
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── middleware/     # Auth middleware
│   │   └── data/          # Sample data
│   ├── .env              # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   └── api/          # API utilities
│   ├── package.json
│   └── index.html
└── README.md
```

##  Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally
- Git

### 1. Clone Repository
```bash
git clone https://github.com/Sukhdevsingh123/Mentorship-System
cd mentorship-evaluation-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Environment Variables
Create `backend/.env` file:
```env
# Database
MONGO_URI=mongodb://localhost:27017/mentorship-Evaluation-System

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here

# Gemini AI API
GEMINI_API_KEY=your-gemini-api-key-here

# Server Port (optional)
PORT=5002
```

### 4. Start Backend
```bash
npm start
```
Backend runs on: `http://localhost:5002`

### 5. Frontend Setup
```bash
cd frontend
npm install
```

### 6. Frontend Environment (Optional)
Create `frontend/.env` file:
```env
VITE_API_BASE_URL=http://localhost:5002/api
```

### 7. Start Frontend
```bash
npm run dev
```
Frontend runs on: `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Students
- `GET /api/students` - Get all students

### Reviews
- `POST /api/reviews` - Submit mentor review
- `GET /api/reviews/:studentId` - Get student reviews

### AI Summaries
- `POST /api/ai/summary` - Generate AI summary
- `GET /api/ai/summaries/:studentId` - Get student summaries

### Leads
- `POST /api/leads` - Submit mentorship application

### Health
- `GET /health` - Server health check

##  Features Overview

### Phase 1: Data Optimization ✅
- **Cleaned messy dataset** - Removed duplicates and standardized fields
- **Date normalization** - Converted various date formats to ISO
- **Field optimization** - Removed unused fields and structured data
- **Scalability ready** - MongoDB schema designed for growth

### Phase 2: Website Landing Page ✅
- **Hero section** - Attractive gradient design
- **Feature showcase** - Key benefits highlighted
- **Application form** - Lead capture with validation
- **Modern UI** - Glassmorphism effects and animations

### Phase 3: Role-based Dashboards ✅
- **Mentor Dashboard** - Student management and review submission
- **Student Dashboard** - Progress tracking and review viewing
- **Loading states** - Smooth user experience
- **Error handling** - Comprehensive error management

### Phase 4: AI Integration ✅
- **Gemini AI** - Real AI-powered summaries
- **Actionable insights** - 3 bullet points per review
- **Database storage** - Persistent summary storage
- **Fallback handling** - Graceful error recovery

### Phase 5: Code Quality ✅
- **Clean architecture** - Separation of concerns
- **Reusable components** - Modular design
- **Modern hooks** - React best practices
- **Type safety** - Consistent data structures

### Phase 6: System Design ✅
- **End-to-end flow** - Complete user journey
- **Authentication** - Secure role-based access
- **Data persistence** - MongoDB integration
- **Real-time updates** - Live progress tracking

##  System Flow

1. **Lead Generation** → User applies via website form
2. **Registration** → Lead becomes registered user (mentor/student)
3. **Review Submission** → Mentors provide detailed feedback
4. **AI Processing** → Reviews converted to actionable summaries
5. **Progress Tracking** → Students monitor improvement over time
6. **Continuous Loop** → Ongoing mentorship cycle

##  Key Achievements

### Completed Requirements
- [x] Messy data cleanup API
- [x] Mentorship program landing page
- [x] Mentor/student dashboard SPA
- [x] AI summary generation for reviews
- [x] Code refactoring and optimization
- [x] Complete system design documentation

###  Advanced Features
- **Toast Notifications** - Modern user feedback
- **Loading States** - Professional UX
- **Progress Metrics** - Visual performance tracking
- **Responsive Design** - Mobile-optimized
- **AI Integration** - Real Gemini AI implementation
- **Database Storage** - Persistent data management

##  Testing

### Test Users
- **Mentor**: mentor@example.com / 123456
- **Student**: student@example.com / 123456

### Test Features
1. Register new accounts
2. Login as mentor to submit reviews
3. Login as student to view progress
4. Generate AI summaries from reviews
5. Track progress over time

##  Demo

### Live Demo
Access the application at: `http://localhost:5173`

### Key Demo Points
1. **Landing Page** - `/` - Mentorship program overview
2. **Student Registration** - `/register` - Create student account
3. **Mentor Login** - `/login` - Access mentor dashboard
4. **Student Dashboard** - `/student` - View progress and reviews
5. **Mentor Dashboard** - `/mentor` - Submit reviews


### Environment Notes
- Backend requires MongoDB running on default port
- Frontend proxy configured for API calls
- Gemini AI API key required for summaries
- JWT secret should be secure in production

##  License

MIT License - Feel free to use this project for learning and development.

---

**Built with ❤️ using modern web technologies**