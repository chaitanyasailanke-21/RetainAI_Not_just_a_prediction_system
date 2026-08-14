import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = 3000;

// Lazy initialization of Gemini AI client
function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// AI Communication Generator endpoint
app.post('/api/generate-message', async (req, res) => {
  try {
    const { customerName = 'Alex', companyName = 'TechCorp Inc.', riskLevel = 'High (92% Churn Prob.)', action = '15% Discount', channel = 'Email', additionalContext = '' } = req.body;

    const ai = getGenAIClient();
    if (!ai) {
      // Fallback message if API key not available yet
      const defaultEmail = `Hi ${customerName},\n\nWe've noticed you haven't been logging into RetainAI as frequently over the past month. We value ${companyName}'s partnership and want to ensure you're getting the absolute most out of our platform.\n\nTo help re-align our tools with your current quarterly goals, I'd like to offer a complimentary strategy session with one of our senior success managers. Additionally, as a token of our appreciation for your continued trust, we'd like to apply a 15% discount to your next billing cycle.\n\nPlease let me know if you have 15 minutes this Thursday to connect.\n\nBest regards,\nThe RetainAI Success Team`;
      
      const defaultSms = `Hi ${customerName}, we noticed your activity dropped on RetainAI. We value ${companyName}! Reply YES to claim a 15% discount on your next cycle + a free 1-on-1 strategy session with our team.`;

      return res.json({ message: channel === 'Email' ? defaultEmail : defaultSms, isFallback: true });
    }

    const prompt = `You are an expert customer success manager at RetainAI. Write a personalized, highly effective retention ${channel.toUpperCase()} message for a high-value customer.

Customer Details:
- Name: ${customerName}
- Company: ${companyName}
- Risk Level: ${riskLevel}
- Recommended Offer/Action: ${action}
${additionalContext ? `- Context: ${additionalContext}` : ''}

Format rules:
- If channel is Email: Start with a warm greeting, reference their company, acknowledge their recent activity drop without being creepy, clearly explain the value offer (${action}), give a clear low-friction call-to-action, and sign off nicely as "The RetainAI Success Team".
- If channel is SMS: Keep it concise (under 280 characters), punchy, empathetic, and offer a clear quick reply action.
- Do NOT include subject line tags or markdown headings unless relevant. Keep tone professional, executive, and warm.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
    });

    const generatedText = response.text ? response.text.trim() : 'Could not generate message.';
    res.json({ message: generatedText, isFallback: false });
  } catch (error: any) {
    console.error('Error generating message:', error);
    res.status(500).json({ error: error.message || 'Failed to generate communication message.' });
  }
});

// Explainable AI Churn Risk explanation endpoint
app.post('/api/explain-churn', async (req, res) => {
  try {
    const { customerName = 'Customer #10245', churnProb = 78, contractType = 'Month-to-month', monthlyCharges = '$145.50', factors = [] } = req.body;

    const ai = getGenAIClient();
    if (!ai) {
      const defaultExplanation = `The customer has a high churn probability (${churnProb}%) primarily because they are on a ${contractType} contract while simultaneously experiencing high monthly charges (${monthlyCharges}) relative to their cohort. This creates a volatile scenario where switching costs are low, but financial friction is high. Recent support activity indicates frustration, though their multi-service bundle provides a slight anchor against immediate departure.`;
      return res.json({ explanation: defaultExplanation, isFallback: true });
    }

    const factorsString = factors.map((f: any) => `${f.name} (${f.impact > 0 ? '+' : ''}${f.impact}): ${f.detail}`).join('; ');

    const prompt = `You are an AI Data Scientist explaining a machine learning churn prediction model (SHAP feature attribution) to an executive user.

Customer Details:
- Name/ID: ${customerName}
- Churn Probability: ${churnProb}%
- Contract Type: ${contractType}
- Monthly Charges: ${monthlyCharges}
- Key SHAP Risk Factors: ${factorsString}

Write a clear, authoritative, plain-language 3-4 sentence explanation of why this specific customer is flagged at high risk, highlighting the primary drivers and potential mitigating factors. Highlight key metrics in clean terms.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
    });

    res.json({ explanation: response.text ? response.text.trim() : 'Explanation unavailable.', isFallback: false });
  } catch (error: any) {
    console.error('Error explaining churn:', error);
    res.status(500).json({ error: error.message || 'Failed to generate explanation.' });
  }
});

// AI Dataset Insights endpoint
app.post('/api/analyze-dataset', async (req, res) => {
  try {
    const { totalCustomers, highRiskCount, sampleCustomers = [] } = req.body;

    const ai = getGenAIClient();
    if (!ai) {
      return res.json({
        summary: `Dataset of ${totalCustomers || 5240} accounts analyzed. ${highRiskCount || 428} accounts exhibit high churn risk (avg 31.6% probability). Primary churn drivers are month-to-month contracts and high monthly billing tiers.`,
        recommendations: [
          'Target high-risk month-to-month accounts with 15% annual contract conversion discounts.',
          'Trigger proactive success manager outreach for accounts with >2 support tickets in 30 days.',
          'Automate re-engagement email sequences for inactive accounts.'
        ]
      });
    }

    const prompt = `Analyze this customer retention dataset summary and provide 1 sentence executive summary plus 3 actionable recommendations.
Dataset stats: ${totalCustomers} total accounts, ${highRiskCount} high risk accounts.
Sample data: ${JSON.stringify(sampleCustomers.slice(0, 5))}

Return JSON format:
{
  "summary": "Executive summary sentence...",
  "recommendations": ["Recommendation 1", "Recommendation 2", "Recommendation 3"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Error analyzing dataset:', error);
    res.status(500).json({ error: 'Failed to analyze dataset.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RetainAI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
