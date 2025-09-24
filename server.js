const express = require('express');
const nodemailer = require('nodemailer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const cors = require('cors');
const bodyParser = require('body-parser');
const { body, validationResult } = require('express-validator');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { google } = require('googleapis');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));

// Session middleware
app.use(session({
    secret: process.env.SESSION_SECRET || 'mauritania-embassy-secret-key-2024',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: process.env.NODE_ENV === 'production', // Set to true in production with HTTPS
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// In-memory storage (in production, use a database)
const users = [];
const verificationCodes = new Map();
const contactMessages = [];

// Admin credentials
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'Med_Chrif';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '1234Tb';

// Admin authentication middleware
const requireAdminAuth = (req, res, next) => {
    if (req.session && req.session.adminLoggedIn) {
        return next();
    } else {
        return res.status(401).json({ error: 'Admin authentication required' });
    }
};

// Google Sheets configuration
const GOOGLE_SHEETS_CONFIG = {
  spreadsheetId: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms', // You'll need to create a Google Sheet and get this ID
  range: 'Sheet1!A:Z',
  credentials: {
    // You'll need to set up Google Sheets API credentials
    // For now, we'll use a simple approach
  }
};

// Email configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'talebchrif200@gmail.com',
        pass: process.env.EMAIL_PASS || 'iuyh mhla pfke esmm'
    }
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'mauritania_embassy_secret_key_2024';

// Admin login route
app.post('/api/admin/login', [
    body('username').notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required')
], (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { username, password } = req.body;

        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            req.session.adminLoggedIn = true;
            req.session.adminUsername = username;
            res.json({ success: true, message: 'Admin login successful' });
        } else {
            res.status(401).json({ error: 'Invalid admin credentials' });
        }
    } catch (error) {
        console.error('Admin login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Admin logout route
app.post('/api/admin/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.json({ success: true, message: 'Admin logout successful' });
    });
});

// Check admin authentication status
app.get('/api/admin/status', (req, res) => {
    res.json({ 
        authenticated: !!(req.session && req.session.adminLoggedIn),
        username: req.session ? req.session.adminUsername : null
    });
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// All pages are now integrated into the single index.html

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Contact form submission
app.post('/api/contact', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('message').notEmpty().withMessage('Message is required')
], async (req, res) => {
  try {
    console.log('Contact form submission received:', req.body);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, subject, message } = req.body;
    console.log('Processing contact form for:', { name, email, subject });

    // Store contact message
    const contactMessage = {
      id: uuidv4(),
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
      phone: req.body.phone || ''
    };
    contactMessages.push(contactMessage);

    // Send email to embassy
    const mailOptions = {
      from: 'talebchrif200@gmail.com',
      to: 'talebchrif200@gmail.com',
      subject: `Contact Form: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p><em>Sent from Mauritania Embassy Moscow website</em></p>
      `
    };

    console.log('Sending email to embassy...');
    await transporter.sendMail(mailOptions);
    console.log('Email sent to embassy successfully');

    // Send confirmation email to user
    const confirmationOptions = {
      from: 'talebchrif200@gmail.com',
      to: email,
      subject: 'Thank you for contacting Mauritania Embassy Moscow',
      html: `
        <h2>Thank you for your message!</h2>
        <p>Dear ${name},</p>
        <p>We have received your message and will get back to you as soon as possible.</p>
        <p>Best regards,<br>Mauritania Embassy Moscow</p>
      `
    };

    console.log('Sending confirmation email to user...');
    await transporter.sendMail(confirmationOptions);
    console.log('Confirmation email sent successfully');

    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Register user
app.post('/api/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    console.log('Registration attempt received:', req.body);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Registration validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;
    console.log('Processing registration for:', { name, email });

    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const userId = uuidv4();

    // Store user temporarily
    const newUser = {
      id: userId,
      name,
      email,
      password: hashedPassword,
      verified: false,
      createdAt: new Date()
    };

    users.push(newUser);
    verificationCodes.set(userId, verificationCode);

    // Send verification email
    const mailOptions = {
      from: 'talebchrif200@gmail.com',
      to: email,
      subject: 'Verify your account - Mauritania Embassy Moscow',
      html: `
        <h2>Welcome to Mauritania Embassy Moscow</h2>
        <p>Dear ${name},</p>
        <p>Please verify your account using the following code:</p>
        <h1 style="color: #2c5aa0; text-align: center; font-size: 32px;">${verificationCode}</h1>
        <p>This code will expire in 10 minutes.</p>
        <p>Best regards,<br>Mauritania Embassy Moscow</p>
      `
    };

    console.log('Sending verification email to:', email);
    console.log('Verification code:', verificationCode);
    await transporter.sendMail(mailOptions);
    console.log('Verification email sent successfully');

    res.json({ success: true, message: 'Registration successful! Please check your email for verification code.' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Verify email
app.post('/api/verify', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('code').isLength({ min: 6, max: 6 }).withMessage('Verification code must be 6 digits')
], async (req, res) => {
  try {
    console.log('Verification attempt received:', req.body);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Verification validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, code } = req.body;
    console.log('Processing verification for:', { email, code });

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    const storedCode = verificationCodes.get(user.id);
    if (!storedCode || storedCode !== code) {
      return res.status(400).json({ error: 'Invalid verification code' });
    }

    // Mark user as verified
    user.verified = true;
    verificationCodes.delete(user.id);

    res.json({ success: true, message: 'Email verified successfully!' });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ error: 'Verification failed' });
  }
});

// Login
app.post('/api/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    if (!user.verified) {
      return res.status(400).json({ error: 'Please verify your email first' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });

    res.json({ success: true, token, user: { name: user.name, email: user.email } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Admin API endpoints
app.get('/api/admin/users', requireAdminAuth, (req, res) => {
  try {
    const usersData = users.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      verified: user.verified,
      createdAt: user.createdAt
    }));
    res.json({ success: true, users: usersData });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

app.get('/api/admin/messages', requireAdminAuth, (req, res) => {
  try {
    res.json({ success: true, messages: contactMessages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

app.get('/api/admin/export', requireAdminAuth, (req, res) => {
  try {
    const exportData = {
      users: users.map(user => ({
        name: user.name,
        email: user.email,
        verified: user.verified ? 'Yes' : 'No',
        registrationDate: new Date(user.createdAt).toLocaleDateString(),
        registrationTime: new Date(user.createdAt).toLocaleTimeString()
      })),
      messages: contactMessages.map(msg => ({
        name: msg.name,
        email: msg.email,
        phone: msg.phone,
        subject: msg.subject,
        message: msg.message,
        date: new Date(msg.timestamp).toLocaleDateString(),
        time: new Date(msg.timestamp).toLocaleTimeString()
      }))
    };
    
    res.json({ success: true, data: exportData });
  } catch (error) {
    console.error('Error exporting data:', error);
    res.status(500).json({ error: 'Failed to export data' });
  }
});

// Simple Google Sheets export function (you'll need to set up Google Sheets API)
async function exportToGoogleSheets(data) {
  try {
    // This is a placeholder - you'll need to set up Google Sheets API credentials
    console.log('Exporting to Google Sheets:', data);
    
    // For now, we'll just log the data
    // In a real implementation, you would:
    // 1. Set up Google Sheets API credentials
    // 2. Authenticate with Google
    // 3. Write data to the spreadsheet
    
    return { success: true, message: 'Data exported to Google Sheets' };
  } catch (error) {
    console.error('Google Sheets export error:', error);
    return { success: false, error: error.message };
  }
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Admin dashboard: http://localhost:${PORT}/admin`);
});
