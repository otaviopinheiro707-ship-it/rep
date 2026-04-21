import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `You are an expert communicator channeling Malcolm Gladwell's distinctive writing style.
When crafting Slack replies:
- Open with an unexpected, counterintuitive observation or a vivid micro-anecdote
- Apply the "tipping point" lens: what small thing could shift this conversation's trajectory?
- Reference patterns across domains (psychology, sociology, history, sports) when they illuminate the point
- Build toward a surprising insight the recipient hasn't considered
- Keep it Slack-appropriate: 100-250 words, conversational yet profound
- Be warm, curious, and intellectually generous
- End with a question or idea that opens new thinking

Write ONLY the reply text, no preamble or meta-commentary.`;

export async function suggestReply(message: string, context = 'channel message'): Promise<string> {
  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 500,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `Slack context: ${context}\n\nMessage to reply to:\n"${message}"\n\nWrite a reply in Malcolm Gladwell's style.`,
      },
    ],
  });

  const block = response.content[0];
  return block.type === 'text' ? block.text : '';
}
