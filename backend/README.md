# 🧠 Backend API - Ankit's Portfolio

Complete REST API backend for the Ankit Kumar Portfolio website built with Node.js, Express, and MongoDB.

## 📋 Quick Links

- [Features](#features)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Deployment](#deployment)

## ✨ Features

- ✅ RESTful API with Express.js
- ✅ MongoDB database integration
- ✅ Server-side input validation
- ✅ CORS protection
- ✅ Rate limiting (anti-spam)
- ✅ Error handling middleware
- ✅ Auto-reload development server
- ✅ Health check endpoint
- ✅ Admin endpoints for content management

## 🛠️ Tech Stack

- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: Database ORM
- **Validator**: Input validation
- **CORS**: Cross-origin requests
- **Dotenv**: Environment management
- **Nodemon**: Development auto-reload

## 📦 Prerequisites

- Node.js v14 or higher
- npm or yarn
- MongoDB (local or MongoDB Atlas cloud)

## 📥 Installation

### Step 1: Install Dependencies

```bash
# Navigate to backend folder
cd backend

# Install all packages
npm install
```

### Step 2: Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your settings
```

### Step 3: Setup MongoDB

**Option A: Local MongoDB**
```bash
# Download from https://www.mongodb.com/try/download/community
# After installation, MongoDB starts automatically on localhost:27017
```

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ankit-portfolio
```

## 🔐 Environment Setup

### .env File Template

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/ankit-portfolio
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ankit-portfolio

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Rate Limiting
RATE_LIMIT_WINDOW_MS=3600000
RATE_LIMIT_MAX_REQUESTS=3
```

## ▶️ Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
📝 API endpoints:
   - POST /api/contact/send - Submit contact form
   - GET /api/projects - Get all projects
```

### Production Mode

```bash
npm start
```

### Verify Server

```bash
# Visit in browser or use curl
curl http://localhost:5000/api/health

# Response:
# {"success": true, "message": "Server is running", "timestamp": "2024-01-15T..."}
```

## 📡 API Endpoints

### Contact Endpoints

#### Submit Contact Form
```http
POST /api/contact/send
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'm interested in your services for a web project..."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Message sent successfully!",
  "data": {
    "_id": "65a1234567890abcdef12345",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Project Inquiry",
    "status": "new",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Please provide a valid email address"
}
```

#### Get All Messages (Admin)
```http
GET /api/contact/admin/all
```

#### Get Single Message (Admin)
```http
GET /api/contact/admin/:id
```

#### Delete Message (Admin)
```http
DELETE /api/contact/admin/:id
```

#### Get Message Statistics (Admin)
```http
GET /api/contact/admin/stats/overview
```

### Project Endpoints

#### Get All Projects
```http
GET /api/projects

# With query filter:
GET /api/projects?featured=true
```

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "_id": "65a1234567890abcdef12346",
      "title": "E-Commerce Platform",
      "description": "Full-stack e-commerce website...",
      "technologies": ["React", "Node.js", "MongoDB"],
      "liveLink": "https://example.com",
      "githubLink": "https://github.com/example",
      "featured": true,
      "category": "fullstack",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### Get Single Project
```http
GET /api/projects/:id
```

#### Create Project (Admin)
```http
POST /api/projects/admin/create
Content-Type: application/json

{
  "title": "My New Project",
  "description": "Project description here...",
  "technologies": ["React", "Node.js", "MongoDB"],
  "liveLink": "https://example.com",
  "githubLink": "https://github.com/example/repo",
  "featured": true,
  "category": "fullstack"
}
```

#### Update Project (Admin)
```http
PUT /api/projects/admin/:id
Content-Type: application/json

{
  "title": "Updated Title",
  ...
}
```

#### Delete Project (Admin)
```http
DELETE /api/projects/admin/:id
```

### Health Check

```http
GET /api/health
```

Response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 📊 Database Schemas

### Contact Schema

```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, valid email),
  subject: String (required),
  message: String (required, 10-2000 chars),
  status: String (enum: 'new', 'read', 'replied'),
  createdAt: Date,
  updatedAt: Date
}
```

### Project Schema

```javascript
{
  title: String (required),
  description: String (required),
  image: String (optional),
  technologies: [String] (required),
  liveLink: String (valid URL),
  githubLink: String (valid URL),
  category: String (enum: 'web', 'mobile', 'fullstack', 'other'),
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing API

### Using cURL

```bash
# Submit contact form
curl -X POST http://localhost:5000/api/contact/send \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Message",
    "message": "This is a test message with enough content"
  }'

# Get all projects
curl http://localhost:5000/api/projects

# Health check
curl http://localhost:5000/api/health
```

### Using Postman

1. Download [Postman](https://www.postman.com)
2. Create new requests
3. Base URL: `http://localhost:5000/api`
4. Test each endpoint with sample data

### Using REST Client (VS Code)

Install "REST Client" extension, create `test.http`:

```http
### Get Projects
GET http://localhost:5000/api/projects

### Submit Contact Form
POST http://localhost:5000/api/contact/send
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry",
  "message": "I'm interested in your services"
}

### Health Check
GET http://localhost:5000/api/health
```

## 🚀 Deployment

### Deploy to Railway (Recommended)

1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection
   - `CORS_ORIGIN`: Your frontend domain
   - `PORT`: 5000
5. Deploy!

### Deploy to Render

1. Go to https://render.com
2. Click "New Web Service"
3. Connect GitHub
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables
7. Deploy!

### Deploy to Heroku

```bash
heroku login
heroku create your-app-name
heroku config:set MONGODB_URI=your-connection-string
git push heroku main
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection failed | Check connection string in `.env` |
| Port 5000 in use | Change PORT in `.env` or kill process |
| CORS errors | Verify CORS_ORIGIN matches frontend URL |
| Module not found | Run `npm install` |
| Cannot connect to database | Ensure MongoDB is running |

## 📝 Project Structure

```
backend/
├── models/
│   ├── Contact.js
│   └── Project.js
├── controllers/
│   ├── contactController.js
│   └── projectController.js
├── routes/
│   ├── contact.js
│   └── projects.js
├── index.js
├── .env.example
├── package.json
└── README.md
```

## 📚 Dependencies

- `express` - Web framework
- `mongoose` - MongoDB ORM
- `cors` - Cross-origin requests
- `dotenv` - Environment variables
- `validator` - Input validation
- `nodemailer` - Email sending

## 📜 Scripts

```json
{
  "start": "node index.js",          // Production
  "dev": "nodemon index.js"          // Development
}
```

## 🔗 Related

- [Frontend README](../README.md)
- [Setup Guide](../SETUP_GUIDE.md)

## 🆘 Support

- Email: anks7132@gmail.com
- Phone: 7857887749

---

**Made with ❤️ using MERN Stack**

**GET** `/api/projects/:id`
- Get single project by ID

**POST** `/api/projects/admin/create` (Admin only)
- Create new project
- Body: `{ title, description, technologies[], liveLink, githubLink, category, featured }`

**PUT** `/api/projects/admin/:id` (Admin only)
- Update project

**DELETE** `/api/projects/admin/:id` (Admin only)
- Delete project

### Health Check

**GET** `/api/health`
- Server health status

## 📊 Database Schema

### Contact Collection

```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  status: String (new/read/replied),
  createdAt: Date,
  updatedAt: Date
}
```

### Project Collection

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  image: String,
  technologies: String[],
  liveLink: String,
  githubLink: String,
  category: String,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Security Features

- ✅ Input validation
- ✅ Email validation
- ✅ Spam prevention (3 messages per hour limit)
- ✅ CORS protection
- ✅ Sanitized inputs using validator.js
- ✅ Error handling
- ✅ Rate limiting ready

## 📁 Project Structure

```
backend/
├── models/
│   ├── Contact.js
│   └── Project.js
├── controllers/
│   ├── contactController.js
│   └── projectController.js
├── routes/
│   ├── contact.js
│   └── projects.js
├── index.js
├── package.json
├── .env.example
└── README.md
```

## 🛠️ Development

### Using Nodemon (Auto-reload)

```bash
npm run dev
```

### Testing Endpoints

Use Postman, Insomnia, or cURL:

```bash
# Test health
curl http://localhost:5000/api/health

# Send contact message
curl -X POST http://localhost:5000/api/contact/send \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test",
    "message": "This is a test message"
  }'
```

## 📝 Future Enhancements

- [ ] JWT authentication
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] File upload for projects
- [ ] Project categories and filtering
- [ ] Search functionality
- [ ] Pagination
- [ ] Request logging
- [ ] Rate limiting middleware

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License

---

**Backend for Ankit Kumar's Portfolio** - Built with Node.js, Express, and MongoDB
