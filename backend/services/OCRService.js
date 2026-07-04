const Tesseract = require('tesseract.js');

class OCRService {
  async scanReceipt(imagePath) {
    try {
      const { data: { text } } = await Tesseract.recognize(imagePath, 'eng');
      
      // Basic extraction logic (can be improved with regex/NLP)
      const amountMatch = text.match(/(?:Total|Amount|Sum|USD|[\$€£])\s*[:\s]*(\d+[\.,]\d{2})/i);
      const merchantMatch = text.split('\n')[0]; // Often the first line
      
      return {
        merchant: merchantMatch?.trim() || 'Unknown Merchant',
        amount: amountMatch ? parseFloat(amountMatch[1].replace(',', '.')) : 0,
        rawText: text
      };
    } catch (err) {
      console.error('OCR Processing failed:', err);
      throw new Error('Failed to scan receipt');
    }
  }
}

module.exports = new OCRService();
