#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Mauritania Embassy Website - Deployment Helper');
console.log('================================================\n');

// Check if .env file exists
if (!fs.existsSync('.env')) {
    console.log('📝 Creating .env file from template...');
    const envContent = `# Email Configuration
EMAIL_USER=talebchrif200@gmail.com
EMAIL_PASS=iuyh mhla pfke esmm

# JWT Secret
JWT_SECRET=mauritania-embassy-jwt-secret-2024

# Session Secret
SESSION_SECRET=mauritania-embassy-session-secret-2024

# Admin Credentials
ADMIN_USERNAME=Med_Chrif
ADMIN_PASSWORD=1234Tb

# Server Configuration
PORT=3000
NODE_ENV=production`;

    fs.writeFileSync('.env', envContent);
    console.log('✅ .env file created successfully!\n');
} else {
    console.log('✅ .env file already exists!\n');
}

// Check if all required files exist
const requiredFiles = [
    'package.json',
    'server.js',
    'public/index.html',
    'public/styles.css',
    'public/script.js',
    'public/admin.html',
    'vercel.json',
    'railway.json',
    'netlify.toml'
];

console.log('🔍 Checking required files...');
let allFilesExist = true;

requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`✅ ${file}`);
    } else {
        console.log(`❌ ${file} - MISSING`);
        allFilesExist = false;
    }
});

if (allFilesExist) {
    console.log('\n🎉 All files are ready for deployment!');
    console.log('\n📋 Next steps:');
    console.log('1. Push your code to GitHub');
    console.log('2. Choose a hosting platform:');
    console.log('   - Vercel (recommended): https://vercel.com');
    console.log('   - Railway: https://railway.app');
    console.log('   - Render: https://render.com');
    console.log('3. Set environment variables in your hosting platform');
    console.log('4. Deploy! 🚀');
    console.log('\n📖 See DEPLOYMENT.md for detailed instructions');
} else {
    console.log('\n❌ Some files are missing. Please check the errors above.');
}

console.log('\n🔗 Useful links:');
console.log('- Vercel: https://vercel.com');
console.log('- Railway: https://railway.app');
console.log('- Render: https://render.com');
console.log('- GitHub: https://github.com');
