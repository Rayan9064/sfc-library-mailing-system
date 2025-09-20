const request = require('supertest');

// Mock the mailService to prevent real email sends
jest.mock('../services/mailService', () => ({
  sendBorrowedConfirmation: jest.fn().mockResolvedValue({ success: true, messageId: 'test-id' }),
  sendDueReminder: jest.fn().mockResolvedValue({ success: true, messageId: 'test-id' }),
  sendOverdueNotice: jest.fn().mockResolvedValue({ success: true, messageId: 'test-id' })
}));

// Mock the cron job to prevent it from running during tests
jest.mock('node-cron', () => ({
  schedule: jest.fn()
}));

// Mock the dataLoader
jest.mock('../services/dataLoader', () => ({
  getAllBooks: jest.fn().mockReturnValue([
    {
      studentName: "Priyan Raj",
      studentEmail: "priyanraj370@gmail.com",
      bookTitle: "Introduction to Data Mining",
      borrowDate: "2025-09-10",
      dueDate: "2025-09-22"
    },
    {
      studentName: "Priyan Raj",
      studentEmail: "priyanraj370@gmail.com",
      bookTitle: "Blockchain Basics",
      borrowDate: "2025-09-05",
      dueDate: "2025-09-19"
    },
    {
      studentName: "Mohammed Rayan",
      studentEmail: "mohammedrayan9064@gmail.com",
      bookTitle: "Software Engineering: A Practitioner's Approach",
      borrowDate: "2025-09-08",
      dueDate: "2025-09-24"
    },
    {
      studentName: "Mohammed Rayan",
      studentEmail: "mohammedrayan9064@gmail.com",
      bookTitle: "Artificial Intelligence: A Modern Approach",
      borrowDate: "2025-08-25",
      dueDate: "2025-09-15"
    }
  ]),
  loadData: jest.fn().mockResolvedValue()
}));

const app = require('../app');

let server;

beforeAll((done) => {
  // Set test environment to prevent cron job from starting
  process.env.NODE_ENV = 'test';
  server = app.listen(0, done);
});

afterAll((done) => {
  server.close(done);
});

describe('Library Controller', () => {
  it('should return books list', async () => {
    const response = await request(server).get('/api/books');
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
    expect(response.body.count).toBeGreaterThan(0);
  });

  it('should send borrowed notification', async () => {
    const payload = {
      studentEmail: 'test@example.com',
      studentName: 'Test Student',
      bookTitle: 'Test Book',
      borrowDate: '2023-01-01',
      dueDate: '2023-01-15'
    };
    const response = await request(server).post('/api/notify/borrowed').send(payload);
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toContain('Borrowed confirmation email sent successfully');
  });

  it('should send reminder notification', async () => {
    const payload = {
      studentEmail: 'test@example.com',
      studentName: 'Test Student',
      bookTitle: 'Test Book',
      dueDate: '2023-01-15'
    };
    const response = await request(server).post('/api/notify/reminder').send(payload);
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toContain('Reminder email sent successfully');
  });

  it('should send overdue notification', async () => {
    const payload = {
      studentEmail: 'test@example.com',
      studentName: 'Test Student',
      bookTitle: 'Test Book',
      dueDate: '2023-01-15'
    };
    const response = await request(server).post('/api/notify/overdue').send(payload);
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toContain('Overdue notice email sent successfully');
  });

  it('should return 400 for missing fields in borrowed notification', async () => {
    const payload = {
      studentEmail: 'test@example.com',
      // Missing other required fields
    };
    const response = await request(server).post('/api/notify/borrowed').send(payload);
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toContain('Missing required fields');
  });

  it('should return 400 for invalid email format in borrowed notification', async () => {
    const payload = {
      studentEmail: 'invalid-email',
      studentName: 'Test Student',
      bookTitle: 'Test Book',
      borrowDate: '2023-01-01',
      dueDate: '2023-01-15'
    };
    const response = await request(server).post('/api/notify/borrowed').send(payload);
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Invalid email format');
  });

  it('should return 400 for invalid email format in reminder notification', async () => {
    const payload = {
      studentEmail: 'invalid.email@',
      studentName: 'Test Student',
      bookTitle: 'Test Book',
      dueDate: '2023-01-15'
    };
    const response = await request(server).post('/api/notify/reminder').send(payload);
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Invalid email format');
  });

  it('should return 400 for invalid email format in overdue notification', async () => {
    const payload = {
      studentEmail: '@example.com',
      studentName: 'Test Student',
      bookTitle: 'Test Book',
      dueDate: '2023-01-15'
    };
    const response = await request(server).post('/api/notify/overdue').send(payload);
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Invalid email format');
  });

  it('should return 400 for email without domain in borrowed notification', async () => {
    const payload = {
      studentEmail: 'test@',
      studentName: 'Test Student',
      bookTitle: 'Test Book',
      borrowDate: '2023-01-01',
      dueDate: '2023-01-15'
    };
    const response = await request(server).post('/api/notify/borrowed').send(payload);
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Invalid email format');
  });
});