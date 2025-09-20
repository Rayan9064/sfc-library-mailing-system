const dataLoader = require('../services/dataLoader');
const mailService = require('../services/mailService');

class LibraryController {
  // Helper function to validate email format
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // GET /books - List all borrowed books
  async getBooks(req, res) {
    try {
      const books = dataLoader.getAllBooks();
      res.json({
        success: true,
        data: books,
        count: books.length
      });
    } catch (error) {
      console.error('Error fetching books:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  // POST /notify/borrowed - Send borrowed confirmation email
  async sendBorrowedNotification(req, res) {
    try {
      const { studentEmail, studentName, bookTitle, borrowDate, dueDate } = req.body;

      if (!studentEmail || !studentName || !bookTitle || !borrowDate || !dueDate) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: studentEmail, studentName, bookTitle, borrowDate, dueDate'
        });
      }

      // Validate email format
      if (!this.validateEmail(studentEmail)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid email format'
        });
      }

      const result = await mailService.sendBorrowedConfirmation(
        studentEmail,
        studentName,
        bookTitle,
        borrowDate,
        dueDate
      );

      if (result.success) {
        res.json({
          success: true,
          message: 'Borrowed confirmation email sent successfully',
          messageId: result.messageId
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Failed to send email',
          details: result.error
        });
      }
    } catch (error) {
      console.error('Error sending borrowed notification:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  // POST /notify/reminder - Send due date reminder email
  async sendReminderNotification(req, res) {
    try {
      const { studentEmail, studentName, bookTitle, dueDate } = req.body;

      if (!studentEmail || !studentName || !bookTitle || !dueDate) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: studentEmail, studentName, bookTitle, dueDate'
        });
      }

      // Validate email format
      if (!this.validateEmail(studentEmail)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid email format'
        });
      }

      const result = await mailService.sendDueReminder(
        studentEmail,
        studentName,
        bookTitle,
        dueDate
      );

      if (result.success) {
        res.json({
          success: true,
          message: 'Reminder email sent successfully',
          messageId: result.messageId
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Failed to send email',
          details: result.error
        });
      }
    } catch (error) {
      console.error('Error sending reminder notification:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  // POST /notify/overdue - Send overdue notice email
  async sendOverdueNotification(req, res) {
    try {
      const { studentEmail, studentName, bookTitle, dueDate } = req.body;

      if (!studentEmail || !studentName || !bookTitle || !dueDate) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: studentEmail, studentName, bookTitle, dueDate'
        });
      }

      // Validate email format
      if (!this.validateEmail(studentEmail)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid email format'
        });
      }

      const result = await mailService.sendOverdueNotice(
        studentEmail,
        studentName,
        bookTitle,
        dueDate
      );

      if (result.success) {
        res.json({
          success: true,
          message: 'Overdue notice email sent successfully',
          messageId: result.messageId
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Failed to send email',
          details: result.error
        });
      }
    } catch (error) {
      console.error('Error sending overdue notification:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }
}

module.exports = LibraryController;