import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || '',
  baseURL: 'https://api.deepseek.com/v1',
});

export async function generateMeetingSummary(params: {
  meetingTopic: string;
  attendees: string;
  rawNotes: string;
  keyDecisions: string;
  actionItems: string;
}) {
  const { meetingTopic, attendees, rawNotes, keyDecisions, actionItems } = params;

  const prompt = `You are an expert meeting documentation specialist. Generate a structured meeting summary from the provided notes.

**Meeting Topic:** ${meetingTopic}
**Attendees:** ${attendees}
**Raw Meeting Notes/Transcript:** ${rawNotes}
**Key Decisions Made:** ${keyDecisions || 'To be extracted from notes'}
**Action Items Mentioned:** ${actionItems || 'To be extracted from notes'}

Generate:
1. Meeting header (date, topic, attendees)
2. Executive summary (2-3 sentences)
3. Decisions log (table format: Decision, Rationale, Owner)
4. Action items table (Task, Owner, Due Date, Status)
5. Open questions not yet resolved
6. Suggested agenda for next meeting

Format with markdown tables. Extract all action items with clear owners and due dates.`;

  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: 'You are an expert meeting documentation specialist who creates clear, actionable meeting summaries.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.5,
    max_tokens: 2500,
  });

  return response.choices[0].message.content || 'No response generated.';
}
