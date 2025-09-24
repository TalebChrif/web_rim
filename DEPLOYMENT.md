# 🚀 Free Deployment Guide - Mauritania Embassy Website

## 🌟 Free Hosting Options

### Option 1: Vercel (Recommended - Easiest)
1. **Sign up**: Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. **Connect GitHub**: Connect your GitHub account
3. **Deploy**: 
   - Push your code to GitHub
   - Import project in Vercel
   - Set environment variables in Vercel dashboard
4. **Environment Variables** (in Vercel dashboard):
   ```
   EMAIL_USER=talebchrif200@gmail.com
   EMAIL_PASS=iuyh mhla pfke esmm
   JWT_SECRET=mauritania-embassy-jwt-secret-2024
   SESSION_SECRET=mauritania-embassy-session-secret-2024
   ADMIN_USERNAME=Med_Chrif
   ADMIN_PASSWORD=1234Tb
   NODE_ENV=production
   ```

### Option 2: Railway (Great for Node.js)
1. **Sign up**: Go to [railway.app](https://railway.app) and sign up
2. **Deploy**: 
   - Connect GitHub repository
   - Railway will auto-detect Node.js
   - Set environment variables
3. **Environment Variables** (same as above)

### Option 3: Render (Free tier available)
1. **Sign up**: Go to [render.com](https://render.com)
2. **Deploy**: 
   - Create new Web Service
   - Connect GitHub repository
   - Set environment variables

### Option 4: Heroku (Free tier discontinued, but paid options available)
1. **Sign up**: Go to [heroku.com](https://heroku.com)
2. **Install Heroku CLI**
3. **Deploy**: 
   ```bash
   heroku create your-app-name
   heroku config:set EMAIL_USER=talebchrif200@gmail.com
   heroku config:set EMAIL_PASS="iuyh mhla pfke esmm"
   # ... set other variables
   git push heroku main
   ```

## 🔧 Pre-Deployment Checklist

### 1. Create GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit - Mauritania Embassy Website"
git branch -M main
git remote add origin https://github.com/yourusername/mauritania-embassy.git
git push -u origin main
```

### 2. Environment Variables Setup
Create a `.env` file locally (don't commit this):
```env
EMAIL_USER=talebchrif200@gmail.com
EMAIL_PASS=iuyh mhla pfke esmm
JWT_SECRET=mauritania-embassy-jwt-secret-2024
SESSION_SECRET=mauritania-embassy-session-secret-2024
ADMIN_USERNAME=Med_Chrif
ADMIN_PASSWORD=1234Tb
NODE_ENV=production
```

### 3. Test Locally
```bash
npm install
npm start
```

## 🌐 Domain Setup (Optional)

### Free Custom Domain Options:
1. **Freenom**: Get free .tk, .ml, .ga domains
2. **GitHub Pages**: For static sites
3. **Cloudflare**: Free DNS management

### Custom Domain Setup:
1. Buy domain or use free domain
2. Point DNS to your hosting provider
3. Configure SSL certificate (usually automatic)

## 📱 Mobile Optimization
- ✅ Responsive design already implemented
- ✅ Touch-friendly navigation
- ✅ Mobile-optimized forms

## 🔒 Security Features
- ✅ Admin authentication
- ✅ Email verification
- ✅ Session management
- ✅ Input validation
- ✅ CORS protection

## 📊 Monitoring (Optional)
- **Uptime Robot**: Free uptime monitoring
- **Google Analytics**: Free website analytics
- **Sentry**: Free error tracking

## 🚀 Quick Deploy Commands

### For Vercel:
```bash
npm install -g vercel
vercel login
vercel --prod
```

### For Railway:
```bash
npm install -g @railway/cli
railway login
railway deploy
```

## 🎯 Post-Deployment
1. Test all functionality
2. Check email sending
3. Test admin login
4. Verify contact form
5. Test user registration

## 📞 Support
- Vercel: [vercel.com/support](https://vercel.com/support)
- Railway: [railway.app/docs](https://railway.app/docs)
- Render: [render.com/docs](https://render.com/docs)

---

**Your website will be live at**: `https://your-app-name.vercel.app` (or similar)

**Admin access**: `https://your-app-name.vercel.app/admin`
- Username: `Med_Chrif`
- Password: `1234Tb`
