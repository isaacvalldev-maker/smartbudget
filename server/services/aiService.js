const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Categorize transaction using AI
const categorizeTransaction = async (description, amount, existingCategories) => {
  try {
    const categoryList = existingCategories.map(cat => cat.name).join(', ');

    const prompt = `
You are a financial assistant. Based on the transaction description, categorize it.

Transaction: "${description}"
Amount: $${amount}

Available categories: ${categoryList}

Return ONLY the most appropriate category name from the list above. If none fits perfectly, choose the closest match.
`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 50
    });

    const suggestedCategory = response.choices[0].message.content.trim();
    return suggestedCategory;
  } catch (error) {
    console.error('AI Categorization error:', error);
    return null;
  }
};

// Analyze spending patterns
const analyzeSpendingPatterns = async (transactions) => {
  try {
    const transactionSummary = transactions.map(t => ({
      category: t.category?.name || 'Uncategorized',
      amount: t.amount,
      type: t.type,
      date: t.date
    }));

    const prompt = `
You are a financial advisor. Analyze these transactions and provide insights:

${JSON.stringify(transactionSummary, null, 2)}

Provide:
1. Main spending patterns (2-3 sentences)
2. Top 3 categories where they spend most
3. 2 actionable recommendations to save money

Be concise and practical. Format your response as JSON:
{
  "patterns": "...",
  "topCategories": ["category1", "category2", "category3"],
  "recommendations": ["rec1", "rec2"]
}
`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 300
    });

    const analysis = JSON.parse(response.choices[0].message.content);
    return analysis;
  } catch (error) {
    console.error('AI Analysis error:', error);
    return {
      patterns: 'Unable to analyze patterns at this time.',
      topCategories: [],
      recommendations: []
    };
  }
};

// Get personalized savings suggestions
const getSavingsSuggestions = async (income, expenses, categoryBreakdown) => {
  try {
    const prompt = `
You are a financial advisor. Based on this financial data, provide personalized savings advice:

Monthly Income: $${income}
Monthly Expenses: $${expenses}
Savings Rate: ${((income - expenses) / income * 100).toFixed(1)}%

Category Breakdown:
${JSON.stringify(categoryBreakdown, null, 2)}

Provide 3 specific, actionable suggestions to improve their savings. Be encouraging and practical.
Format as JSON array: ["suggestion1", "suggestion2", "suggestion3"]
`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 250
    });

    const suggestions = JSON.parse(response.choices[0].message.content);
    return suggestions;
  } catch (error) {
    console.error('AI Suggestions error:', error);
    return ['Unable to generate suggestions at this time.'];
  }
};

// Predict next month expenses
const predictExpenses = async (historicalData) => {
  try {
    const prompt = `
Based on this historical spending data, predict the next month's expenses:

${JSON.stringify(historicalData, null, 2)}

Provide:
1. Predicted total expenses for next month
2. Brief reasoning (1-2 sentences)

Format as JSON:
{
  "predictedAmount": number,
  "reasoning": "..."
}
`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.5,
      max_tokens: 150
    });

    const prediction = JSON.parse(response.choices[0].message.content);
    return prediction;
  } catch (error) {
    console.error('AI Prediction error:', error);
    return null;
  }
};

module.exports = {
  categorizeTransaction,
  analyzeSpendingPatterns,
  getSavingsSuggestions,
  predictExpenses
};
