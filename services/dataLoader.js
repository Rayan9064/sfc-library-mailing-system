const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

class DataLoader {
  constructor() {
    this.data = [];
    this.dataFileJson = path.join(__dirname, '../data/library-data.json');
    this.dataFileCsv = path.join(__dirname, '../data/library-data.csv');
    this.sampleDataFile = path.join(__dirname, '../data/sampleData.json');
  }

  async loadData() {
    try {
      // First check for sampleData.json (for testing)
      if (fs.existsSync(this.sampleDataFile)) {
        const fileContent = fs.readFileSync(this.sampleDataFile, 'utf8');
        this.data = JSON.parse(fileContent);
        console.log(`Loaded ${this.data.length} records from sampleData.json`);
      } else if (fs.existsSync(this.dataFileJson)) {
        const fileContent = fs.readFileSync(this.dataFileJson, 'utf8');
        this.data = JSON.parse(fileContent);
        console.log(`Loaded ${this.data.length} records from JSON file`);
      } else if (fs.existsSync(this.dataFileCsv)) {
        this.data = [];
        return new Promise((resolve, reject) => {
          fs.createReadStream(this.dataFileCsv)
            .pipe(csv())
            .on('data', (row) => {
              this.data.push(row);
            })
            .on('end', () => {
              console.log(`Loaded ${this.data.length} records from CSV file`);
              resolve();
            })
            .on('error', (error) => {
              console.error('Error loading CSV data:', error);
              this.data = [];
              reject(error);
            });
        });
      } else {
        console.log('Data file not found, starting with empty data');
        this.data = [];
      }
    } catch (error) {
      console.error('Error loading data:', error);
      this.data = [];
    }
  }

  getAllBooks() {
    return this.data;
  }

  getBooksByStudent(email) {
    return this.data.filter(book => book.studentEmail === email);
  }

  getBooksDueSoon(days = 2) {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + days);

    return this.data.filter(book => {
      const dueDate = new Date(book.dueDate);
      return dueDate >= today && dueDate <= futureDate;
    });
  }

  getOverdueBooks() {
    const today = new Date();
    return this.data.filter(book => {
      const dueDate = new Date(book.dueDate);
      return dueDate < today;
    });
  }

  // Method to add/update data (for future DB integration)
  saveData(newData, format = 'json') {
    this.data = newData;
    try {
      if (format === 'json') {
        fs.writeFileSync(this.dataFileJson, JSON.stringify(this.data, null, 2));
        console.log('Data saved successfully to JSON');
      } else if (format === 'csv') {
        // For CSV, we'd need to convert to CSV format, but for now, keep simple
        console.log('CSV save not implemented yet');
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }
}

module.exports = new DataLoader();