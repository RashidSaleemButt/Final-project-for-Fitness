# Edusity Full-Stack Application

A complete, production-ready full-stack web application for online education and fitness courses with MongoDB, authentication, user enrollment, course management, and a developer-only control panel.

## 🚀 Features

### Core Features
- ✅ **User Authentication & Authorization** (JWT + bcrypt)
- ✅ **Role-Based Access Control** (User, Admin, Developer)
- ✅ **Course Management System**
- ✅ **User Enrollment & Progress Tracking**
- ✅ **Dynamic Website Content Management**
- ✅ **Blog Management System**
- ✅ **Developer/Admin Control Panel**
- ✅ **Responsive Design**

### Security Features
- Password hashing with bcrypt
- JWT-based authentication
- Protected API routes
- Role-based authorization
- Input validation
- CORS protection
- Environment variable management

## 📋 Technology Stack

### Frontend
- **React 19** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing

## 📁 Project Structure

```
edusity/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── userController.js    # User management
│   │   ├── courseController.js  # Course CRUD
│   │   ├── enrollmentController.js
│   │   ├── contentController.js # CMS
│   │   └── blogController.js
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── error.js             # Error handling
│   │   └── validation.js        # Input validation
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Course.js            # Course schema
│   │   ├── Enrollment.js        # Enrollment schema
│   │   ├── WebsiteContent.js    # CMS schema
│   │   └── Blog.js              # Blog schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── enrollmentRoutes.js
│   │   ├── contentRoutes.js
│   │   └── blogRoutes.js
│   ├── utils/
│   │   └── jwt.js               # JWT utilities
│   ├── .env.example             # Environment template
│   ├── package.json
│   └── server.js                # Entry point
│
├── edusity/ (frontend)
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── About/
│   │   │   ├── Blog/
│   │   │   ├── Contact/
│   │   │   ├── Course/
│   │   │   ├── Footer/
│   │   │   ├── Hero/
│   │   │   ├── Navbar/
│   │   │   ├── Programs/
│   │   │   ├── ProtectedRoute/
│   │   │   ├── Title/
│   │   │   └── VideoPlayer/
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Auth state
│   │   ├── pages/
│   │   │   ├── Login/
│   │   │   ├── Register/
│   │   │   ├── Dashboard/
│   │   │   └── Admin/           # Admin panel
│   │   ├── services/
│   │   │   ├── api.js           # Axios instance
│   │   │   ├── authService.js
│   │   │   ├── courseService.js
│   │   │   ├── enrollmentService.js
│   │   │   ├── userService.js
│   │   │   ├── contentService.js
│   │   │   └── blogService.js
│   │   ├── App.jsx              # Main app with routing
│   │   └── main.jsx             # Entry point
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
└── docs/
    ├── architecture-diagram.puml
    ├── database-diagram.puml
    └── authentication-flow-diagram.puml
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd edusity
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# Required variables:
# - MONGODB_URI
# - JWT_SECRET
# - PORT (optional, defaults to 5000)

# Start the server
npm run dev    # Development with nodemon
# or
npm start      # Production
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd edusity

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env
# VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

### 4. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB locally
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in backend/.env

## 🔐 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/edusity
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Development Mode
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd edusity
npm run dev
```

Access the application:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

### Production Build

```bash
# Build frontend
cd edusity
npm run build

# The build files will be in edusity/dist
# Serve these files with a web server (nginx, Apache, etc.)

# Run backend in production
cd backend
NODE_ENV=production npm start
```

## 📊 Database Schema

### User Collection
- User authentication and profile
- Health information
- Enrolled courses tracking
- Role-based permissions

### Course Collection
- Course details and metadata
- Instructor information
- Pricing and duration
- Syllabus and features

### Enrollment Collection
- User-course relationship
- Progress tracking
- Payment information
- Health assessment

### WebsiteContent Collection
- Dynamic website content
- Page-section structure
- Visibility controls

### Blog Collection
- Blog posts
- Categories and tags
- Author information

## 🔒 User Roles

### User (Default)
- View courses
- Enroll in courses
- Track progress
- View dashboard

### Admin
- All user permissions
- Manage users
- Manage courses
- Manage enrollments
- Manage website content

### Developer
- All admin permissions
- Delete users
- Change user roles
- Delete website content
- Full system access

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register     # Register new user
POST   /api/auth/login        # Login user
GET    /api/auth/me           # Get current user
PUT    /api/auth/updatedetails    # Update profile
PUT    /api/auth/updatepassword   # Change password
PUT    /api/auth/health-info      # Update health info
POST   /api/auth/logout       # Logout
```

### Users (Admin/Developer)
```
GET    /api/users             # Get all users
GET    /api/users/:id         # Get single user
PUT    /api/users/:id         # Update user
DELETE /api/users/:id         # Delete user (Developer only)
PUT    /api/users/:id/toggle-status   # Activate/deactivate
PUT    /api/users/:id/role    # Change role (Developer only)
GET    /api/users/stats/overview     # User statistics
```

### Courses
```
GET    /api/courses           # Get all courses
GET    /api/courses/:id       # Get single course
POST   /api/courses           # Create course (Admin/Developer)
PUT    /api/courses/:id       # Update course (Admin/Developer)
DELETE /api/courses/:id       # Delete course (Admin/Developer)
GET    /api/courses/featured/list    # Featured courses
GET    /api/courses/categories/list  # Categories
```

### Enrollments
```
POST   /api/enrollments       # Enroll in course
GET    /api/enrollments/my-enrollments   # My enrollments
GET    /api/enrollments       # All enrollments (Admin/Developer)
GET    /api/enrollments/:id   # Single enrollment
PUT    /api/enrollments/:id/progress     # Update progress
PUT    /api/enrollments/:id/status       # Update status (Admin/Developer)
DELETE /api/enrollments/:id   # Cancel enrollment
GET    /api/enrollments/stats/overview   # Statistics (Admin/Developer)
```

### Website Content
```
GET    /api/content           # Get all visible content
GET    /api/content/page/:page    # Content by page
GET    /api/content/key/:key      # Content by key
POST   /api/content           # Create content (Admin/Developer)
PUT    /api/content/:id       # Update content (Admin/Developer)
PUT    /api/content/bulk-update   # Bulk update (Admin/Developer)
PUT    /api/content/:id/toggle-visibility    # Toggle visibility
DELETE /api/content/:id       # Delete content (Developer only)
GET    /api/content/admin/all     # All content (Admin/Developer)
```

### Blogs
```
GET    /api/blogs             # Get all blogs
GET    /api/blogs/:id         # Get single blog
POST   /api/blogs             # Create blog (Admin/Developer)
PUT    /api/blogs/:id         # Update blog (Admin/Developer)
DELETE /api/blogs/:id         # Delete blog (Admin/Developer)
GET    /api/blogs/featured/list   # Featured blogs
GET    /api/blogs/categories/list # Categories
```

## 🎨 Frontend Routes

```
/                # Home page (public)
/login           # Login page
/register        # Registration page
/dashboard       # User dashboard (protected)
/admin/*         # Admin panel (admin/developer only)
/unauthorized    # Access denied page
```

## 🧪 Testing

### Create Initial Admin User
After setting up the database, you can manually create an admin user through MongoDB:

```javascript
// In MongoDB shell or Compass
use edusity

db.users.insertOne({
  fullName: "Admin User",
  email: "admin@edusity.com",
  password: "$2b$10$YourHashedPasswordHere", // Use bcrypt to hash
  role: "admin",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or register through the API and manually update the role in the database.

## 📈 Future Enhancements

- [ ] File upload for course images
- [ ] Video streaming integration
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Course reviews and ratings
- [ ] Quiz and assessment system
- [ ] Certificate generation
- [ ] Social media integration
- [ ] Mobile app (React Native)

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network access (for MongoDB Atlas)

### CORS Errors
- Verify FRONTEND_URL in backend .env
- Check VITE_API_URL in frontend .env

### Authentication Issues
- Clear browser localStorage
- Check JWT_SECRET is set
- Verify token hasn't expired

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

Created as part of the Edusity education platform project.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email support@edusity.com or open an issue in the repository.
