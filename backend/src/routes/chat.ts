import { Router, Request, Response } from 'express';
import { AzureOpenAI } from '@azure/openai';

interface ChatMessage {
  role: 'user' | 'agent';
  content: string;
}

interface ChatRequest {
  message: string;
  history: ChatMessage[];
}

const router = Router();

// Initialize Azure OpenAI client
let azureClient: AzureOpenAI | null = null;

const initializeClient = () => {
  if (!azureClient && process.env.AZURE_OPENAI_ENDPOINT && process.env.AZURE_OPENAI_API_KEY) {
    azureClient = new AzureOpenAI({
      endpoint: process.env.AZURE_OPENAI_ENDPOINT,
      apiKey: process.env.AZURE_OPENAI_API_KEY,
      apiVersion: '2024-02-15-preview'
    });
  }
};

const HR_SYSTEM_PROMPT = `You are a helpful HR assistant for an employee portal. Your role is to help employees with questions about:
- Leave and time-off policies
- Payroll and compensation
- Benefits and health insurance
- Company policies and procedures
- Employee resources

Be professional, friendly, and concise. If the question is outside your scope (not HR-related), politely redirect the conversation back to HR topics.
Do not provide legal advice. Always recommend consulting with HR for complex matters.`;

router.post('/chat', async (req: Request, res: Response) => {
  try {
    const { message, history } = req.body as ChatRequest;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid message format' });
    }

    initializeClient();

    // If Azure OpenAI is not configured, return a mock response
    if (!azureClient) {
      console.log('Azure OpenAI not configured, returning mock response');
      const mockResponses = [
        "I'm here to help with HR questions. Please contact the HR department for specific guidance on leave policies, payroll, or benefits.",
        "That's a great question! I recommend reaching out to the HR team directly at hr@peoplehub.com for detailed information.",
        "I can provide general information, but for official HR matters, please consult with our HR team."
      ];
      const mockReply = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      return res.json({ reply: mockReply });
    }

    // Build message history for Azure OpenAI
    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: HR_SYSTEM_PROMPT }
    ];

    // Add conversation history
    if (Array.isArray(history) && history.length > 0) {
      for (const msg of history) {
        messages.push({
          role: msg.role === 'user' ? 'user' : 'assistant',
          content: msg.content
        });
      }
    }

    // Add the current message
    messages.push({ role: 'user', content: message });

    // Call Azure OpenAI API
    const response = await azureClient.chat.completions.create({
      model: process.env.AZURE_OPENAI_DEPLOYMENT || 'gpt-4o',
      messages: messages as any,
      max_tokens: 500,
      temperature: 0.7
    });

    const reply = response.choices[0]?.message?.content || 'Unable to generate response';

    res.json({ reply });
  } catch (error) {
    console.error('Chat API error:', error);
    res.status(500).json({
      error: 'Failed to process chat request',
      reply: "I'm having trouble processing your request right now. Please try again later."
    });
  }
});

export default router;
