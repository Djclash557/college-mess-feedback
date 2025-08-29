# 🍽️ College Mess Feedback System

A comprehensive feedback management system for college mess facilities, built with React frontend and Node.js backend, featuring image uploads, admin panel, and real-time analytics.

## ✨ Features

- **Student Feedback Submission**: Submit feedback with ratings, comments, and photo uploads
- **Admin Dashboard**: Comprehensive admin panel with analytics and feedback management
- **Image Management**: Support for photo uploads with secure storage
- **Real-time Analytics**: Food quality, cleanliness, and staff behavior metrics
- **Status Tracking**: Track feedback from Pending → In Progress → Marked
- **Responsive Design**: Mobile-friendly interface for all devices
- **MongoDB Integration**: Cloud database with MongoDB Atlas

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool
- **CSS3** - Custom styling with CSS variables
- **React Router** - Client-side routing

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

### Database
- **MongoDB Atlas** - Cloud-hosted MongoDB

## 📁 Project Structure

```
college-mess/
├── backend/                 # Backend server
│   ├── config/             # Database configuration
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── middleware/         # Authentication middleware
│   ├── uploads/            # Image storage
│   └── index.js            # Server entry point
├── college-mess-frontend/   # React frontend
│   ├── src/
│   │   ├── pages/          # Application pages
│   │   ├── config/         # API configuration
│   │   └── assets/         # Static assets
│   └── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account

### Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGO_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Start the server:
```bash
npm start
# or
npm run dev
```

### Frontend Setup
```bash
cd college-mess-frontend
npm install
npm run dev
```

## 🔐 Admin Access

- **URL**: `/admin-login`
- **Username**: `admin`
- **Password**: `admin123`

⚠️ **Important**: Change these credentials before production deployment!

## 📱 Usage

### For Students
1. Navigate to the feedback form
2. Fill in your details and ratings
3. Upload optional photos
4. Submit feedback

### For Admins
1. Login with admin credentials
2. View all feedback submissions
3. Update feedback status
4. Analyze feedback metrics
5. Manage the system

## 🌐 API Endpoints

### Feedback
- `POST /api/feedback` - Submit new feedback
- `GET /api/feedback` - Get all feedback
- `PUT /api/feedback/:id/status` - Update feedback status

### Files
- `GET /uploads/:filename` - Serve uploaded images

## 🚀 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed production deployment instructions.

### Quick Deploy
1. **Backend**: Deploy to Vercel, Heroku, or Railway
2. **Frontend**: Deploy to Vercel, Netlify, or GitHub Pages
3. **Database**: MongoDB Atlas (already configured)
4. **Environment Variables**: Set production URLs

## 🔒 Security Features

- Input validation and sanitization
- File type restrictions (images only)
- File size limits (5MB max)
- CORS protection
- Environment variable protection

## 📊 Features in Detail

### Feedback System
- **Meal Types**: Breakfast, Lunch, Snacks, Dinner
- **Rating Categories**: Food Quality, Cleanliness, Staff Behavior
- **Photo Support**: JPEG, PNG, GIF uploads
- **Comments**: Detailed feedback and suggestions

### Admin Dashboard
- **Real-time Analytics**: Average ratings and trends
- **Word Analysis**: Most common words in feedback
- **Status Management**: Track feedback progress
- **Search & Filter**: Find specific feedback entries

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

For support or questions:
- Create an issue on GitHub
- Check the deployment guide
- Review the API documentation

## 🙏 Acknowledgments

- Built with modern web technologies
- Designed for educational institutions
- Focused on user experience and accessibility

---

**Made with ❤️ for better college mess experiences**
