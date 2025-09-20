# 📚 Library Notification System

## 🎯 What This System Does

**For Library Staff & Students:** This is an automated system that helps manage book borrowing and ensures students return books on time. It automatically sends email reminders and overdue notices, reducing manual work and helping maintain the library's book collection.

**For Developers:** A Node.js backend application that manages library book loans, validates data, sends automated email notifications, and provides RESTful APIs for integration with frontend applications.

---

## 🚀 Quick Start (For Non-Technical Users)

### What You Need:
- ✅ Node.js installed on your computer
- ✅ A Gmail account with 2-Factor Authentication enabled
- ✅ Basic understanding of command line (we'll guide you through it)

### Step-by-Step Setup:

1. **Install the Application:**
   ```bash
   cd backend
   npm install
   ```

2. **Set Up Email (Important!):**
   - Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Generate an "App Password" for "Library System"
   - Copy the 16-character password (remove any spaces)

3. **Configure Email Settings:**
   Edit the `.env` file with your Gmail credentials:
   ```env
   SMTP_USER=your-gmail@gmail.com
   SMTP_PASS=your-16-character-app-password
   ```

4. **Start the System:**
   ```bash
   npm start
   ```

5. **Test It Works:**
   ```bash
   npm test
   ```

**That's it!** Your library notification system is now running and ready to send automated emails.

---

## 🏗️ Technical Architecture

### System Components:

```
📁 Library Notification System
├── 🎯 app.js              # Main Express server
├── 📧 services/
│   ├── mailService.js     # Email sending logic
│   └── dataLoader.js      # Data management (JSON/CSV)
├── 📚 controllers/
│   └── libraryController.js # Business logic & validation
├── 🛣️ routes/
│   └── libraryRoutes.js   # API endpoint definitions
├── 📊 data/
│   ├── library-data.json  # Production data
│   └── sampleData.json    # Test data
└── 🧪 tests/
    └── libraryController.test.js # Unit tests
```

### Key Technologies:
- **Runtime:** Node.js with Express.js
- **Email:** Nodemailer with Gmail SMTP
- **Testing:** Jest with Supertest
- **Scheduling:** Node-cron for automated tasks
- **Data:** JSON/CSV file storage

---

## ⚙️ Configuration Guide

### Environment Variables (`.env` file):

```env
# 📧 Email Configuration (Required)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-16-char-app-password

# 📧 Email Settings
FROM_EMAIL=your-gmail@gmail.com
FROM_NAME=Library System

# 🌐 Server Settings
PORT=3001
```

### Gmail Setup (Critical Step):

1. **Enable 2-Factor Authentication:**
   - Visit: https://myaccount.google.com/security
   - Turn on "2-Step Verification"

2. **Generate App Password:**
   - Visit: https://myaccount.google.com/apppasswords
   - Select "Mail" → "Other (custom name)"
   - Name: "Library Notification System"
   - Copy the 16-character password

3. **Security Note:** Never use your regular Gmail password - always use the App Password!

---

## 📡 API Reference

### Base URL: `http://localhost:3001/api`

### 📚 Book Management

#### Get All Books
```http
GET /api/books
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "studentName": "Priyan Raj",
      "studentEmail": "priyanraj370@gmail.com",
      "bookTitle": "Introduction to Data Mining",
      "borrowDate": "2025-09-10",
      "dueDate": "2025-09-22"
    }
  ],
  "count": 4
}
```

### 📧 Notification System

#### Send Book Borrowed Confirmation
```http
POST /api/notify/borrowed
Content-Type: application/json

{
  "studentEmail": "student@example.com",
  "studentName": "Student Name",
  "bookTitle": "Book Title",
  "borrowDate": "2025-09-20",
  "dueDate": "2025-10-04"
}
```

#### Send Due Date Reminder
```http
POST /api/notify/reminder
Content-Type: application/json

{
  "studentEmail": "student@example.com",
  "studentName": "Student Name",
  "bookTitle": "Book Title",
  "dueDate": "2025-09-22"
}
```

#### Send Overdue Notice
```http
POST /api/notify/overdue
Content-Type: application/json

{
  "studentEmail": "student@example.com",
  "studentName": "Student Name",
  "bookTitle": "Book Title",
  "dueDate": "2025-09-15"
}
```

### 🧪 Development & Testing Endpoints

#### Test Reminder Notifications
```http
POST /api/notify/test-reminders
```
Triggers reminder emails for books due within 2 days.

#### Test Overdue Notifications
```http
POST /api/notify/test-overdue
```
Triggers overdue notices for books past their due date.

---

## 🧪 Testing Guide

### Automated Tests:
```bash
# Run all unit tests
npm test

# Run with detailed output
npm test -- --verbose

# Run specific test file
npm test libraryController.test.js
```

### Manual Testing Script:
```bash
# Test notification system with sample data
node test-notifications.js
```

### API Testing with cURL:

**Test Book List:**
```bash
curl http://localhost:3001/api/books
```

**Test Borrowed Notification:**
```bash
curl -X POST http://localhost:3001/api/notify/borrowed \
  -H "Content-Type: application/json" \
  -d '{
    "studentEmail": "test@example.com",
    "studentName": "Test Student",
    "bookTitle": "Test Book",
    "borrowDate": "2025-09-20",
    "dueDate": "2025-10-04"
  }'
```

**Test Reminder System:**
```bash
curl -X POST http://localhost:3001/api/notify/test-reminders
```

---

## 📧 Email Templates

The system includes professionally designed HTML email templates:

### 🎉 Book Borrowed Confirmation
- **Subject:** "Book Borrowed Successfully"
- **Content:** Welcome message, book details, due date reminder
- **Design:** Clean, professional layout with library branding

### ⏰ Due Date Reminder
- **Subject:** "Book Due Date Reminder"
- **Content:** Friendly reminder with book details and due date
- **Design:** Yellow warning theme, clear call-to-action

### 🚨 Overdue Notice
- **Subject:** "Overdue Book Notice"
- **Content:** Urgent notice with overdue details and return instructions
- **Design:** Red alert theme, clear consequences mentioned

---

## 🔧 Troubleshooting Guide

### Common Issues & Solutions:

#### ❌ "Invalid login: 535-5.7.8 Username and Password not accepted"
**Solution:**
1. Ensure 2-Factor Authentication is enabled on Gmail
2. Generate a new App Password (remove all spaces)
3. Update `.env` file with correct credentials
4. Restart the server

#### ❌ "Failed to send email" / Connection timeout
**Solution:**
1. Check internet connection
2. Verify Gmail credentials
3. Ensure firewall allows SMTP (port 587)
4. Try different SMTP settings if needed

#### ❌ "Missing required fields" error
**Solution:**
- Ensure all required fields are included in API requests
- Check field names match exactly (case-sensitive)
- Verify email format is valid

#### ❌ Server won't start
**Solution:**
1. Check if port 3001 is available
2. Ensure all dependencies are installed: `npm install`
3. Check for syntax errors in configuration files
4. Verify Node.js version (requires v14+)

#### ❌ Tests failing
**Solution:**
1. Run `npm install` to ensure all test dependencies
2. Check if `.env` file exists with test configuration
3. Ensure test data files are present
4. Run `npm test -- --verbose` for detailed error information

---

## 📊 System Features

### ✅ Automated Notifications:
- **Daily Cron Job:** Runs at 9 AM every day
- **Smart Filtering:** Only sends relevant notifications
- **Duplicate Prevention:** Avoids sending multiple reminders for same book

### ✅ Data Validation:
- **Email Format:** Validates proper email addresses
- **Required Fields:** Ensures all necessary data is present
- **Date Validation:** Checks date formats and logic

### ✅ Error Handling:
- **Graceful Failures:** System continues working even if one email fails
- **Detailed Logging:** Comprehensive error messages for debugging
- **Fallback Mechanisms:** Alternative handling for edge cases

### ✅ Scalability Features:
- **File-Based Storage:** Easy to migrate to databases later
- **Modular Architecture:** Easy to extend with new features
- **RESTful APIs:** Standard interface for frontend integration

---

## 🚀 Advanced Configuration

### Custom Email Templates:
Edit `services/mailService.js` to modify email templates:
```javascript
const html = `
  <div style="font-family: Arial, sans-serif;">
    <h2>Custom Library Notice</h2>
    <!-- Your custom HTML here -->
  </div>
`;
```

### Database Integration:
Replace file storage with database by updating `services/dataLoader.js`:
```javascript
// Instead of fs.readFileSync()
// Use: mongoose, sequelize, or your preferred ORM
```

### Additional Notification Types:
Add new notification methods in `controllers/libraryController.js`:
```javascript
async sendReturnConfirmation(req, res) {
  // New notification type logic
}
```

---

## 📞 Support & Development

### For Library Staff:
- Contact your IT department for technical issues
- Check the troubleshooting section above
- Use the test endpoints to verify system functionality

### For Developers:
- **Source Code:** All code is well-documented with comments
- **Testing:** Comprehensive test suite included
- **Extensibility:** Modular design allows easy feature additions
- **Standards:** Follows RESTful API conventions

### File Structure Reference:
```
backend/
├── 📄 app.js                 # Server entry point
├── 📧 services/              # Business logic services
├── 🎯 controllers/           # Request handlers
├── 🛣️ routes/               # API route definitions
├── 📊 data/                  # Data storage files
├── 🧪 *.test.js             # Test files
├── ⚙️ .env                   # Configuration (not in git)
└── 📚 package.json          # Dependencies & scripts
```

---

## 🎯 Next Steps & Enhancements

### Immediate Improvements:
- [ ] Add database integration (MongoDB/PostgreSQL)
- [ ] Implement user authentication
- [ ] Add admin dashboard for manual notifications
- [ ] Create mobile app for students

### Advanced Features:
- [ ] Integration with library management systems
- [ ] SMS notifications as backup
- [ ] Multi-language support
- [ ] Analytics and reporting dashboard

---

**🎉 Your Library Notification System is now fully documented and ready for use!**

For questions or issues, refer to the troubleshooting section or contact your development team.