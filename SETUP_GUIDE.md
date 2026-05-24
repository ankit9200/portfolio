# 🚀 COMPLETE SETUP GUIDE - ANKIT'S MERN PORTFOLIO

This guide will walk you through setting up and running the complete MERN stack portfolio website.

---

## ⚙️ PREREQUISITES

Before you start, ensure you have:
- **Node.js** v14 or higher (download from https://nodejs.org)
- **npm** (comes with Node.js)
- **MongoDB** (either local or MongoDB Atlas cloud account)
- **Git** (optional, for version control)
- **VS Code** or any code editor
- **Terminal/Command Prompt** access

### Verify Installation
```bash
# Check Node.js version
node --version

# Check npm version
npm --version
```

---

## 📦 SETUP MONGODB

### Option 1: Local MongoDB Setup
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install and follow installation wizard
3. MongoDB will run on `localhost:27017` by default

### Option 2: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project and cluster
4. Get connection string (will look like):
   ```
   mongodb+srv://username:password@cluster.mongodb.net/database-name
   ```
5. Replace credentials and add to `.env` file

---

## 🎯 STEP-BY-STEP SETUP

### STEP 1: Frontend Installation

```bash
# Navigate to portfolio folder
cd portfolio

# Install all dependencies
npm install

# This will install:
# - React 18
# - React Router v6
# - Framer Motion
# - Tailwind CSS
# - Lucide React
# - Vite
# - And other required packages
```

**Expected output:**
```
added 200+ packages in X seconds
```

### STEP 2: Backend Installation

```bash
# Navigate to backend folder
cd backend

# Install backend dependencies
npm install

# This will install:
# - Express.js
# - MongoDB & Mongoose
# - CORS
# - Dotenv
# - Validator
# - Nodemon (for auto-reload)
```

---

## 🔐 SETUP ENVIRONMENT VARIABLES

### Backend .env File

1. Go to `portfolio/backend/` folder
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` file with your settings:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# Database
# For Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/ankit-portfolio

# For MongoDB Atlas Cloud:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ankit-portfolio
```

4. Save the file

---

## 🎨 CUSTOMIZE YOUR PORTFOLIO

Before running, update your personal information:

### In `src/pages/About.jsx`:
- Change name from "Ankit Kumar" to your name
- Update education: "BCA from LNMI Patna" → your education
- Update skills list
- Update experience details

### In `src/pages/Contact.jsx`:
- Update phone number: `7857887749`
- Update email: `anks7132@gmail.com`
- Update social media links

### In `src/components/Footer.jsx`:
- Update name and bio
- Update social media URLs
- Update contact information

### In `src/pages/Projects.jsx`:
- Add your actual projects
- Update project descriptions
- Add your GitHub and live links

### In `tailwind.config.js` (Optional):
- Change color scheme if desired
- Customize fonts
- Modify animations

---

## ▶️ RUNNING THE PROJECT

### Terminal 1: Start Frontend

```bash
# Make sure you're in portfolio folder (not backend)
cd portfolio

# Start development server
npm run dev
```

**Expected output:**
```
VITE v4.4.0 ready in XXX ms

➜ Local:   http://localhost:3000/
➜ press h to show help
```

✅ Frontend runs on http://localhost:3000

### Terminal 2: Start Backend

```bash
# Open a new terminal window/tab

# Navigate to backend
cd portfolio/backend

# Start backend server
npm run dev
```

**Expected output:**
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
📝 API endpoints:
   - POST /api/contact/send - Submit contact form
   - GET /api/projects - Get all projects
```

✅ Backend runs on http://localhost:5000

---

## ✅ VERIFY SETUP

1. **Open Browser:**
   - Go to http://localhost:3000
   - You should see the portfolio homepage

2. **Test Navigation:**
   - Click on Home, About, Projects, Contact
   - All pages should load smoothly

3. **Test Dark/Light Mode:**
   - Click moon/sun icon in top-right
   - Theme should toggle

4. **Test Contact Form:**
   - Fill the contact form with test data
   - Click "Send Message"
   - Should show success message if both servers are running

5. **Check Backend:**
   - Go to http://localhost:5000/api/health
   - Should show:
     ```json
     {
       "success": true,
       "message": "Server is running"
     }
     ```

---

## 🔨 BUILDING FOR PRODUCTION

### Frontend Build

```bash
# In portfolio folder
npm run build

# This creates a 'dist' folder with optimized files
# Output: dist/
```

### Preview Production Build

```bash
npm run preview

# This runs your production build locally
# Visit http://localhost:4173
```

---

## 🚀 DEPLOYING TO PRODUCTION

### Deploy Frontend (Vercel - Easiest)

1. Go to https://vercel.com
2. Connect your GitHub account
3. Import your portfolio project
4. Vercel will auto-detect React + Vite setup
5. Set `VITE_API_URL=https://your-backend.com` if needed
6. Deploy! Your frontend goes live

### Deploy Backend (Railway - Easiest)

1. Go to https://railway.app
2. Connect your GitHub account
3. Import your backend folder
4. Add environment variables in Railway dashboard
5. Railway auto-detects Node.js project
6. Deploy! Backend goes live

### Alternative: Heroku (Free tier now paid)
- Use Railway, Render, or Fly.io instead

---

## 🐛 TROUBLESHOOTING

### Problem: "Port 3000 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Problem: "MongoDB connection error"
**Solution:**
- Check MongoDB is running locally OR
- Verify MongoDB Atlas credentials in `.env`
- Check internet connection (for Atlas)

### Problem: "Cannot find module 'express'"
**Solution:**
```bash
cd backend
npm install
```

### Problem: "Backend API not responding"
**Solution:**
1. Check backend is running (`http://localhost:5000/api/health`)
2. Check `CORS_ORIGIN` in `.env` is `http://localhost:3000`
3. Check no error messages in backend terminal

### Problem: "Styles not loading (no Tailwind CSS)"
**Solution:**
```bash
npm run dev
# Sometimes Tailwind takes time to compile
# Wait 5-10 seconds or restart dev server
```

### Problem: "Contact form not sending"
**Solution:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Check for error messages
4. Verify both frontend and backend are running
5. Check backend has MongoDB connected

---

## 📁 FILE STRUCTURE REFERENCE

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx (Navigation bar)
│   │   └── Footer.jsx (Footer with links)
│   ├── pages/
│   │   ├── Home.jsx (Update hero section)
│   │   ├── About.jsx (Update bio & skills)
│   │   ├── Projects.jsx (Update projects)
│   │   └── Contact.jsx (Update contact info)
│   ├── services/
│   │   └── api.js (Backend communication)
│   ├── App.jsx (Main app component)
│   ├── main.jsx (Entry point)
│   ├── App.css (Global animations)
│   └── index.css (Global styles)
├── public/ (Static files)
├── index.html (HTML template)
├── vite.config.js (Vite configuration)
├── tailwind.config.js (Tailwind customization)
├── postcss.config.js (PostCSS config)
└── package.json (Dependencies)

backend/
├── models/
│   ├── Contact.js (Contact message schema)
│   └── Project.js (Project schema)
├── controllers/
│   ├── contactController.js (Contact logic)
│   └── projectController.js (Project logic)
├── routes/
│   ├── contact.js (Contact endpoints)
│   └── projects.js (Project endpoints)
├── index.js (Server setup)
├── .env.example (Environment template)
├── package.json (Dependencies)
└── README.md (Backend documentation)
```

---

## 📝 COMMON CUSTOMIZATIONS

### Change Color Scheme
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    }
  }
}
```

### Add New Page
1. Create `src/pages/NewPage.jsx`
2. Add route in `App.jsx`
3. Add navigation link in `Navbar.jsx`

### Add New Project
Edit `src/pages/Projects.jsx` - add to the projects array

### Change Fonts
Edit `index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family:YourFont:YourWeight');
```

---

## 📚 USEFUL COMMANDS

```bash
# Frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Backend
npm run dev          # Start with auto-reload
npm start            # Start production server

# Database
# MongoDB local - starts automatically after installation
# MongoDB Atlas - no installation needed, just connection string
```

---

## 🤝 GETTING HELP

If you encounter issues:
1. Check the **Troubleshooting** section above
2. Check browser console (F12)
3. Check terminal for error messages
4. Verify all services are running
5. Check your `.env` file configuration

---

## ✨ NEXT STEPS

After setup:
1. Customize your portfolio with your information
2. Add your real projects
3. Test all functionality
4. Deploy frontend to Vercel
5. Deploy backend to Railway
6. Update domain in frontend API calls
7. Share your portfolio!

---

## 🎉 YOU'RE ALL SET!

Your MERN portfolio is now ready! 

**Remember:**
- Keep both frontend and backend running during development
- Update your personal information
- Test before deploying
- Have fun showcasing your work!

---

**Questions or issues?** Reach out to: anks7132@gmail.com

## 🎯 CUSTOMIZATION CHECKLIST

### Update Personal Information
1. **Contact Details** - Update in `src/components/Footer.jsx`
   - Phone: 7857887749
   - Email: anks7132@gmail.com
   - LinkedIn: Update the link

2. **Projects** - Edit `src/pages/Projects.jsx`
   - Replace sample projects with your real projects
   - Update project links (liveLink, githubLink)
   - Change project descriptions and technologies

3. **Skills** - Edit `src/pages/About.jsx`
   - Update skill categories and items
   - Customize experience timeline

4. **Hero Section** - Edit `src/pages/Home.jsx`
   - Update tagline and introduction
   - Modify stats (Projects, Clients, Experience)

### Connect Backend (Optional)
Update the contact form in `src/pages/Contact.jsx` to:
- Send emails via EmailJS or similar service
- Save to a database
- Send to your email address

---

## 📁 FILE STRUCTURE

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx (Navigation with dark mode toggle)
│   │   └── Footer.jsx (Footer with social links)
│   ├── pages/
│   │   ├── Home.jsx (Hero + featured skills)
│   │   ├── About.jsx (Bio, skills, experience)
│   │   ├── Projects.jsx (Project showcase)
│   │   └── Contact.jsx (Contact form + info)
│   ├── App.jsx (Main routing component)
│   ├── App.css (App-specific animations)
│   ├── index.css (Global styles + Tailwind)
│   └── main.jsx (Entry point)
├── index.html (HTML template)
├── tailwind.config.js (Tailwind customization)
├── postcss.config.js (PostCSS config)
├── vite.config.js (Vite configuration)
└── package.json (Dependencies)
```

---

## 🌈 COLOR PALETTE

Primary Colors (Used in gradients):
- Indigo: #6366f1
- Pink: #ec4899
- Teal: #14b8a6

Background:
- Dark: #0f172a
- Darker: #020617

---

## 📞 CONTACT LINKS TO UPDATE

In `src/pages/Contact.jsx`:
- Phone: 7857887749
- Email: anks7132@gmail.com
- LinkedIn: https://www.linkedin.com/in/ankit-kumar-077694351
- GitHub: Update with your GitHub profile
- Twitter: Update with your Twitter handle

---

## 🚀 DEPLOYMENT OPTIONS

### Vercel (Recommended - Easiest)
1. Push to GitHub
2. Import repo in Vercel
3. Auto-deploys on every push

### Netlify
1. Build: `npm run build`
2. Connect Git repository
3. Build command: `npm run build`
4. Publish directory: `dist`

### GitHub Pages
```bash
npm run build
# Deploy the dist folder
```

---

## 💡 PRO TIPS

1. **Add Real Project Images**: Replace emoji icons with actual project images
2. **SEO**: Update meta tags in `index.html`
3. **Analytics**: Add Google Analytics or similar
4. **Performance**: Images should be optimized
5. **Email Form**: Use EmailJS, Formspree, or Nodemailer
6. **Blog Section**: Consider adding a blog for better SEO

---

## 🎨 ANIMATION CLASSES

Ready-to-use animation classes in `src/App.css`:
- `.float-animation` - Floating effect
- `.glow-animation` - Glowing effect
- `.slide-in-up` - Slide in from bottom
- `.slide-in-down` - Slide in from top

---

## 📱 RESPONSIVE BREAKPOINTS

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

All components are fully responsive!

---

## ✅ NEXT STEPS

1. Run `npm install`
2. Run `npm run dev`
3. Customize content with your information
4. Update projects with real projects
5. Test on mobile/tablet
6. Connect backend to contact form
7. Deploy to Vercel/Netlify
8. Add your domain

---

**Happy coding! 🚀**
