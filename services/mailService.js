const nodemailer = require('nodemailer');
require('dotenv').config();

class MailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  async sendEmail(to, subject, html) {
    try {
      const mailOptions = {
        from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
        to,
        subject,
        html
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', info.messageId);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('Error sending email:', error);
      return { success: false, error: error.message };
    }
  }

  async sendBorrowedConfirmation(studentEmail, studentName, bookTitle, borrowDate, dueDate) {
    const subject = 'Book Borrowed Confirmation';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Book Borrowed Successfully</h2>
        <p>Dear ${studentName},</p>
        <p>You have successfully borrowed the following book:</p>
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p><strong>Book Title:</strong> ${bookTitle}</p>
          <p><strong>Borrow Date:</strong> ${borrowDate}</p>
          <p><strong>Due Date:</strong> ${dueDate}</p>
        </div>
        <p>Please return the book by the due date to avoid any late fees.</p>
        <p>Thank you for using our library services!</p>
        <p>Best regards,<br>Library Management Team</p>
      </div>
    `;

    return await this.sendEmail(studentEmail, subject, html);
  }

  async sendDueReminder(studentEmail, studentName, bookTitle, dueDate) {
    const subject = 'Book Due Date Reminder';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ff6b35;">Due Date Reminder</h2>
        <p>Dear ${studentName},</p>
        <p>This is a friendly reminder that your borrowed book is due soon:</p>
        <div style="background-color: #fff3cd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #ffc107;">
          <p><strong>Book Title:</strong> ${bookTitle}</p>
          <p><strong>Due Date:</strong> ${dueDate}</p>
        </div>
        <p>Please return the book by the due date to avoid any late fees.</p>
        <p>Thank you for your attention to this matter.</p>
        <p>Best regards,<br>Library Management Team</p>
      </div>
    `;

    return await this.sendEmail(studentEmail, subject, html);
  }

  async sendOverdueNotice(studentEmail, studentName, bookTitle, dueDate) {
    const subject = 'Overdue Book Notice';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc3545;">Overdue Book Notice</h2>
        <p>Dear ${studentName},</p>
        <p>Your borrowed book is currently overdue:</p>
        <div style="background-color: #f8d7da; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #dc3545;">
          <p><strong>Book Title:</strong> ${bookTitle}</p>
          <p><strong>Due Date:</strong> ${dueDate}</p>
          <p><strong>Status:</strong> <span style="color: #dc3545; font-weight: bold;">OVERDUE</span></p>
        </div>
        <p>Please return the book as soon as possible to avoid additional late fees.</p>
        <p>If you have any questions, please contact the library.</p>
        <p>Best regards,<br>Library Management Team</p>
      </div>
    `;

    return await this.sendEmail(studentEmail, subject, html);
  }
}

module.exports = new MailService();