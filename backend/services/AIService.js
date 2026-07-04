const { GoogleGenerativeAI } = require('@google/generative-ai');

class AIService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AIzaSy_placeholder');
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async generateFinancialAdvice(transactions, balance) {
    try {
      const summary = transactions.map(t => `${t.date}: ${t.type} of ${t.amount} for ${t.description} (${t.category})`).join('\n');
      
      const prompt = `
        As a Senior Financial Advisor, analyze these transactions and provide 3 actionable insights:
        Current Balance: ${balance}
        Transactions:
        ${summary}
        
        Provide advice on spending habits, potential savings, and a financial health score (0-100).
        Format the response as JSON: { "insights": ["insight1", "insight2", "insight3"], "healthScore": number, "rating": "string" }
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Attempt to parse JSON from response
      try {
        return JSON.parse(text.match(/\{[\s\S]*\}/)[0]);
      } catch (e) {
        return { 
          insights: ["Monitor your high-category spending.", "Increase your savings rate.", "Review recurring subscriptions."],
          healthScore: 75,
          rating: "Good"
        };
      }
    } catch (err) {
      console.error('AI Service error:', err);
      return { 
        insights: ["Unable to analyze transactions at this moment."],
        healthScore: 0,
        rating: "N/A"
      };
    }
  }
}

module.exports = new AIService();
