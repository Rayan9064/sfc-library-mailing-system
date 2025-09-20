const dataLoader = require('./services/dataLoader');

// Mock mail service for testing (to avoid sending real emails)
const mockMailService = {
  sendDueReminder: async (email, name, bookTitle, dueDate) => {
    console.log(`📧 [MOCK] Would send reminder email to: ${email}`);
    console.log(`   Subject: Book Due Date Reminder`);
    console.log(`   To: ${name} (${email})`);
    console.log(`   Book: ${bookTitle}`);
    console.log(`   Due Date: ${dueDate}`);
    return { success: true, messageId: 'mock-message-id' };
  },

  sendOverdueNotice: async (email, name, bookTitle, dueDate) => {
    console.log(`📧 [MOCK] Would send overdue notice to: ${email}`);
    console.log(`   Subject: Overdue Book Notice`);
    console.log(`   To: ${name} (${email})`);
    console.log(`   Book: ${bookTitle}`);
    console.log(`   Due Date: ${dueDate}`);
    return { success: true, messageId: 'mock-message-id' };
  }
};

async function testNotificationSystem() {
  console.log('🚀 Testing Library Notification System\n');

  // Load data
  await dataLoader.loadData();
  const allBooks = dataLoader.getAllBooks();

  console.log(`📚 Total books loaded: ${allBooks.length}`);
  console.log('📋 Book details:');
  allBooks.forEach((book, index) => {
    console.log(`  ${index + 1}. ${book.bookTitle} - ${book.studentName} (${book.studentEmail})`);
    console.log(`     Borrowed: ${book.borrowDate} | Due: ${book.dueDate}`);
  });

  console.log('\n⏰ Checking for books due soon (2 days)...');
  const booksDueSoon = dataLoader.getBooksDueSoon(2);
  console.log(`Found ${booksDueSoon.length} books due soon:`);
  booksDueSoon.forEach(book => {
    console.log(`  📖 ${book.bookTitle} - Due: ${book.dueDate} (${book.studentName})`);
  });

  console.log('\n⚠️  Checking for overdue books...');
  const overdueBooks = dataLoader.getOverdueBooks();
  console.log(`Found ${overdueBooks.length} overdue books:`);
  overdueBooks.forEach(book => {
    console.log(`  📕 ${book.bookTitle} - Due: ${book.dueDate} (${book.studentName}) - OVERDUE`);
  });

  console.log('\n📧 Testing notification system...\n');

  // Test reminder notifications
  if (booksDueSoon.length > 0) {
    console.log('🔔 Sending reminder notifications...');
    for (const book of booksDueSoon) {
      try {
        const result = await mockMailService.sendDueReminder(
          book.studentEmail,
          book.studentName,
          book.bookTitle,
          book.dueDate
        );
        console.log(`✅ Reminder sent to ${book.studentName} for "${book.bookTitle}"`);
      } catch (error) {
        console.log(`❌ Failed to send reminder to ${book.studentName}: ${error.message}`);
      }
    }
  }

  // Test overdue notifications
  if (overdueBooks.length > 0) {
    console.log('\n🚨 Sending overdue notifications...');
    for (const book of overdueBooks) {
      try {
        const result = await mockMailService.sendOverdueNotice(
          book.studentEmail,
          book.studentName,
          book.bookTitle,
          book.dueDate
        );
        console.log(`✅ Overdue notice sent to ${book.studentName} for "${book.bookTitle}"`);
      } catch (error) {
        console.log(`❌ Failed to send overdue notice to ${book.studentName}: ${error.message}`);
      }
    }
  }

  console.log('\n✨ Test completed!');
}

// Run the test
testNotificationSystem().catch(console.error);