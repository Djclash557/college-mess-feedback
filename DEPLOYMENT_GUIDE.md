# 🚀 Production Deployment Guide

## 📋 **Prerequisites**
- Backend deployed to a cloud service (Heroku, Vercel, Railway, etc.)
- Frontend deployed to a hosting service (Vercel, Netlify, GitHub Pages, etc.)
- MongoDB Atlas database (already configured)

## 🔧 **Backend Deployment Steps**

### 1. **Environment Variables for Backend**
Create these environment variables in your backend hosting service:

```env
PORT=5000
MONGO_URI=mongodb+srv://djclashjoshi:1fGtumEUAiLr2P8J@cluster0.lvxerut.mongodb.net/
JWT_SECRET=your_secure_jwt_secret_here
NODE_ENV=production
```

### 2. **Backend Hosting Options**
- **Heroku**: Easy deployment with Git integration
- **Vercel**: Great for Node.js apps
- **Railway**: Simple deployment
- **DigitalOcean**: More control, requires server setup

### 3. **Update CORS Settings**
In your backend `index.js`, update CORS to allow your frontend domain:

```javascript
app.use(cors({
  origin: ['https://your-frontend-domain.com', 'http://localhost:3000'],
  credentials: true
}));
```

## 🌐 **Frontend Deployment Steps**

### 1. **Build for Production**
```bash
cd college-mess-frontend
npm run build
```

### 2. **Environment Variables for Frontend**
Create these environment variables in your frontend hosting service:

```env
REACT_APP_API_BASE_URL=https://your-backend-domain.com
REACT_APP_UPLOADS_URL=https://your-backend-domain.com/uploads
```

### 3. **Frontend Hosting Options**
- **Vercel**: Excellent for React apps
- **Netlify**: Great free tier
- **GitHub Pages**: Free hosting
- **Firebase Hosting**: Google's hosting service

## 🔐 **Admin Panel Access in Production**

### 1. **Current Admin Credentials**
- **Username**: `admin`
- **Password**: `admin123`

### 2. **Security Recommendations**
- Change default admin password
- Implement proper authentication
- Add rate limiting
- Use HTTPS only

### 3. **Update Admin Credentials**
You can either:
- Change the hardcoded credentials in `AdminLoginPage.jsx`
- Implement a proper admin authentication system with database

## 📱 **Testing After Deployment**

### 1. **Test Feedback Submission**
- Submit feedback with images
- Verify data appears in MongoDB Atlas

### 2. **Test Admin Panel**
- Login with admin credentials
- View submitted feedback
- Check if images display properly
- Test status updates

### 3. **Test Image Display**
- Verify uploaded images are visible
- Check image links work correctly

## 🚨 **Common Issues & Solutions**

### 1. **CORS Errors**
- Ensure backend CORS includes your frontend domain
- Check if backend is accessible from frontend

### 2. **Image Not Displaying**
- Verify uploads directory is accessible
- Check image URLs in browser console
- Ensure backend static file serving is working

### 3. **Database Connection Issues**
- Verify MongoDB Atlas connection string
- Check if IP whitelist includes your hosting service
- Ensure database user has proper permissions

## 🔒 **Security Checklist**

- [ ] HTTPS enabled on both frontend and backend
- [ ] Environment variables properly set
- [ ] Admin credentials changed from default
- [ ] CORS properly configured
- [ ] File upload size limits set
- [ ] Input validation implemented
- [ ] Error messages don't expose sensitive info

## 📞 **Support**

If you encounter issues:
1. Check browser console for errors
2. Verify backend logs
3. Test API endpoints directly
4. Ensure all environment variables are set correctly
