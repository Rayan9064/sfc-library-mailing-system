const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
require('dotenv').config();

const dataLoader = require('./services/dataLoader');
const mailService = require('./services/mailService');
const libraryRoutes = require('./routes/libraryRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Load data on startup
(async () => {
  await dataLoader.loadData();
})();

// Routes
app.use('/api', libraryRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Library Notification Backend'
  });
});

// Cron job - runs daily at 9 AM (only in non-test environments)
if (process.env.NODE_ENV !== 'test') {
  cron.schedule('0 9 * * *', async () => {
    console.log('Running daily notification cron job at 9 AM');

    try {
      // Send reminders for books due in 2 days
      const booksDueSoon = dataLoader.getBooksDueSoon(2);
      console.log(`Found ${booksDueSoon.length} books due in 2 days`);

      for (const book of booksDueSoon) {
        await mailService.sendDueReminder(
          book.studentEmail,
          book.studentName,
          book.bookTitle,
          book.dueDate
        );
      }

      // Send overdue notices
      const overdueBooks = dataLoader.getOverdueBooks();
      console.log(`Found ${overdueBooks.length} overdue books`);

      for (const book of overdueBooks) {
        await mailService.sendOverdueNotice(
          book.studentEmail,
          book.studentName,
          book.bookTitle,
          book.dueDate
        );
      }

      console.log('Daily notification cron job completed');
    } catch (error) {
      console.error('Error in daily cron job:', error);
    }
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Start server only if not in test environment
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Library Notification Backend server is running on port ${PORT}`);
    console.log(`Health check available at http://localhost:${PORT}/health`);
  });
}

module.exports = app;