const express = require('express');
const router = express.Router();
const LibraryController = require('../controllers/libraryController');

const libraryController = new LibraryController();

// Bind methods to maintain 'this' context
const boundGetBooks = libraryController.getBooks.bind(libraryController);
const boundSendBorrowedNotification = libraryController.sendBorrowedNotification.bind(libraryController);
const boundSendReminderNotification = libraryController.sendReminderNotification.bind(libraryController);
const boundSendOverdueNotification = libraryController.sendOverdueNotification.bind(libraryController);

// GET /books - List all borrowed books
router.get('/books', boundGetBooks);

// POST /notify/borrowed - Send borrowed confirmation email
router.post('/notify/borrowed', boundSendBorrowedNotification);

// POST /notify/reminder - Send due date reminder email
router.post('/notify/reminder', boundSendReminderNotification);

// POST /notify/overdue - Send overdue notice email
router.post('/notify/overdue', boundSendOverdueNotification);

// POST /notify/test-reminders - Test reminder notifications (for development)
router.post('/notify/test-reminders', async (req, res) => {
  try {
    const dataLoader = require('../services/dataLoader');
    const mailService = require('../services/mailService');

    // Reload data to get latest
    await dataLoader.loadData();

    const booksDueSoon = dataLoader.getBooksDueSoon(2);
    const results = [];

    for (const book of booksDueSoon) {
      const result = await mailService.sendDueReminder(
        book.studentEmail,
        book.studentName,
        book.bookTitle,
        book.dueDate
      );
      results.push({
        student: book.studentName,
        email: book.studentEmail,
        book: book.bookTitle,
        dueDate: book.dueDate,
        success: result.success,
        messageId: result.messageId
      });
    }

    res.json({
      success: true,
      message: `Sent ${results.length} reminder notifications`,
      results: results
    });
  } catch (error) {
    console.error('Error in test reminders:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send test reminders'
    });
  }
});

// POST /notify/test-overdue - Test overdue notifications (for development)
router.post('/notify/test-overdue', async (req, res) => {
  try {
    const dataLoader = require('../services/dataLoader');
    const mailService = require('../services/mailService');

    // Reload data to get latest
    await dataLoader.loadData();

    const overdueBooks = dataLoader.getOverdueBooks();
    const results = [];

    for (const book of overdueBooks) {
      const result = await mailService.sendOverdueNotice(
        book.studentEmail,
        book.studentName,
        book.bookTitle,
        book.dueDate
      );
      results.push({
        student: book.studentName,
        email: book.studentEmail,
        book: book.bookTitle,
        dueDate: book.dueDate,
        success: result.success,
        messageId: result.messageId
      });
    }

    res.json({
      success: true,
      message: `Sent ${results.length} overdue notifications`,
      results: results
    });
  } catch (error) {
    console.error('Error in test overdue:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send test overdue notifications'
    });
  }
});

module.exports = router;