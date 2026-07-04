const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');

class ReportingService {
  async generatePDF(transactions, user) {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      let buffers = [];
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      doc.fontSize(25).text('Financial Report', { align: 'center' });
      doc.fontSize(12).text(`Generated for: ${user.name}`, { align: 'center' });
      doc.moveDown();

      transactions.forEach(t => {
        doc.text(`${t.date.toDateString()} - ${t.description}: ${t.type === 'income' ? '+' : '-'}${t.amount} (${t.category})`);
      });

      doc.end();
    });
  }

  async generateExcel(transactions) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Transactions');

    worksheet.columns = [
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Description', key: 'description', width: 30 },
      { header: 'Type', key: 'type', width: 10 },
      { header: 'Category', key: 'category', width: 15 },
      { header: 'Amount', key: 'amount', width: 10 }
    ];

    transactions.forEach(t => {
      worksheet.addRow({
        date: t.date.toDateString(),
        description: t.description,
        type: t.type,
        category: t.category,
        amount: t.amount
      });
    });

    return await workbook.xlsx.writeBuffer();
  }
}

module.exports = new ReportingService();
