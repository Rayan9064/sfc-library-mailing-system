const fs = require('fs');
const path = require('path');

// Sample data for seeding
const sampleData = [
  {
    studentName: 'John Doe',
    studentEmail: 'john.doe@example.com',
    bookTitle: 'Introduction to Algorithms',
    borrowDate: '2025-09-15',
    dueDate: '2025-09-29'
  },
  {
    studentName: 'Jane Smith',
    studentEmail: 'jane.smith@example.com',
    bookTitle: 'Clean Code',
    borrowDate: '2025-09-10',
    dueDate: '2025-09-24'
  },
  {
    studentName: 'Bob Johnson',
    studentEmail: 'bob.johnson@example.com',
    bookTitle: 'JavaScript: The Good Parts',
    borrowDate: '2025-09-18',
    dueDate: '2025-10-02'
  },
  {
    studentName: 'Alice Brown',
    studentEmail: 'alice.brown@example.com',
    bookTitle: 'Design Patterns',
    borrowDate: '2025-09-20',
    dueDate: '2025-10-04'
  },
  {
    studentName: 'Charlie Wilson',
    studentEmail: 'charlie.wilson@example.com',
    bookTitle: 'The Pragmatic Programmer',
    borrowDate: '2025-09-22',
    dueDate: '2025-10-06'
  }
];

// Function to generate CSV content
function generateCSV(data) {
  const headers = ['studentName', 'studentEmail', 'bookTitle', 'borrowDate', 'dueDate'];
  const csvRows = [headers.join(',')];

  data.forEach(row => {
    const values = headers.map(header => `"${row[header]}"`);
    csvRows.push(values.join(','));
  });

  return csvRows.join('\n');
}

// Seed JSON data
const jsonFilePath = path.join(__dirname, '../data/library-data.json');
fs.writeFileSync(jsonFilePath, JSON.stringify(sampleData, null, 2));
console.log('Sample JSON data generated at:', jsonFilePath);

// Seed CSV data
const csvFilePath = path.join(__dirname, '../data/library-data.csv');
const csvContent = generateCSV(sampleData);
fs.writeFileSync(csvFilePath, csvContent);
console.log('Sample CSV data generated at:', csvFilePath);

console.log('Seeding completed! Generated', sampleData.length, 'sample records.');