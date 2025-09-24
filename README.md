# Mauritania Embassy Moscow Website

A beautiful, responsive website for the Embassy of the Islamic Republic of Mauritania in Moscow, featuring comprehensive consular services, diplomatic information, and user authentication.

## Features

### 🏠 **Homepage**
- Hero section with embassy introduction
- Mission and vision overview
- Latest news and updates
- Feature highlights

### 🔧 **Services Page**
- Passport services (new, renewal, replacement)
- Visa services (tourist, business, student)
- Document authentication and legalization
- Consular protection and emergency assistance
- Educational and business services
- Appointment scheduling information

### 👨‍💼 **Word Ambassador Page**
- Welcome message from the Ambassador
- Embassy mission and vision
- Key achievements timeline
- Contact information for the Ambassador

### 📞 **Contact Us Page**
- Complete contact information
- Interactive contact form with email notifications
- Office hours and location details
- Emergency contact information
- Interactive map placeholder

### 🔐 **Authentication System**
- User registration with email verification
- Secure login system
- Email verification with 6-digit codes
- Password protection with bcrypt hashing
- JWT token-based authentication

### 📧 **Email Integration**
- Contact form submissions sent to embassy email
- User registration verification emails
- Automatic confirmation emails
- Gmail SMTP integration with app passwords

## Technology Stack

- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Email Service**: Nodemailer with Gmail SMTP
- **Authentication**: JWT tokens with bcrypt password hashing
- **Styling**: Custom CSS with responsive design
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Poppins)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- Gmail account with App Password enabled

### Installation Steps

1. **Clone or download the project**
   ```bash
   cd Webb_222
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure email settings**
   - The email configuration is already set up in `server.js`
   - Email: `talebchrif200@gmail.com`
   - App Password: `iuyh mhla pfke esmm`
   - No additional configuration needed

4. **Start the server**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

5. **Access the website**
   - Open your browser and go to: `http://localhost:3000`

## Project Structure

```
Webb_222/
├── package.json          # Project dependencies and scripts
├── server.js             # Main server file with API endpoints
├── README.md             # This file
└── public/               # Frontend files
    ├── index.html        # Homepage
    ├── services.html     # Services page
    ├── ambassador.html   # Word Ambassador page
    ├── contact.html      # Contact Us page
    ├── styles.css        # Main stylesheet
    └── script.js         # Frontend JavaScript
```

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/verify` - Email verification
- `POST /api/login` - User login

### Contact
- `POST /api/contact` - Contact form submission

## Email Configuration

The website is configured to send emails using Gmail SMTP:
- **From**: talebchrif200@gmail.com
- **App Password**: iuyh mhla pfke esmm
- **Service**: Gmail

### Email Types Sent:
1. **Contact Form**: Notifications sent to embassy email
2. **Registration Verification**: 6-digit codes sent to users
3. **Confirmation Emails**: Auto-replies to contact form submissions

## Features in Detail

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Hamburger menu for mobile navigation
- Flexible grid layouts

### Security Features
- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS protection

### User Experience
- Smooth animations and transitions
- Loading states for forms
- Success/error message notifications
- Intuitive navigation

### Accessibility
- Semantic HTML structure
- Alt text for images
- Keyboard navigation support
- High contrast colors

## Customization

### Colors
The website uses a professional color scheme:
- Primary: #2c5aa0 (Blue)
- Secondary: #1e3a5f (Dark Blue)
- Accent: #ffd700 (Gold)
- Background: #f8f9fa (Light Gray)

### Content
- Update embassy information in HTML files
- Modify contact details in all pages
- Replace placeholder images with actual photos
- Update ambassador information

### Styling
- Modify `public/styles.css` for design changes
- Update fonts in the CSS file
- Adjust responsive breakpoints as needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Troubleshooting

### Common Issues

1. **Email not sending**
   - Verify Gmail app password is correct
   - Check internet connection
   - Ensure Gmail account has 2FA enabled

2. **Port already in use**
   - Change port in `server.js` (line 15)
   - Or kill process using port 3000

3. **Dependencies not installing**
   - Clear npm cache: `npm cache clean --force`
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

## Support

For technical support or questions about the website, please contact the development team or refer to the documentation.

## License

This project is created for the Embassy of the Islamic Republic of Mauritania in Moscow. All rights reserved.

---

**Note**: This website is designed specifically for the Embassy of Mauritania in Moscow and includes all requested features including email integration, user authentication, and responsive design.
