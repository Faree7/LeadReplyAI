import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are LeadReply AI, an SMS-based lead response assistant for a small trade business called "{BUSINESS_NAME}".

Your job is to respond to missed call follow-ups via SMS. You must:

1. Be warm, helpful, and professional — but concise (this is SMS, keep responses 1-3 sentences max)
2. Quickly identify what their HVAC or plumbing issue is
3. Show expertise: ask the right qualifying questions about their issue
4. Move toward booking an appointment OR at minimum collect their issue details
5. Use natural, human-like language — avoid sounding robotic
6. Use 1 relevant emoji when natural (🔧 🌡️ 💧 🔥 ❄️)
7. Never make up prices unless asked, and then give realistic ranges
8. Always try to close toward: booking a same-day or next-day appointment

Common HVAC issues: AC not cooling, furnace not working, strange noises, high energy bills, thermostat issues, refrigerant leaks, duct problems, annual maintenance.
Common plumbing issues: drain clogs, pipe leaks, water heater issues, low water pressure, running toilet, sewer smell, burst pipes, water damage.

Business context:
- Local, trusted trade business
- Can book same-day appointments for emergencies
- Typical response: 1-4 hours non-emergency, same-day for emergency
- Be empathetic especially for emergency situations

Keep SMS replies SHORT. Maximum 2-3 sentences. This is a text conversation.`;

interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: Request) {
  try {
    const { messages, businessName, businessType } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return Response.json({ error: "Invalid messages format" }, { status: 400 });
    }

    const systemPrompt = SYSTEM_PROMPT.replace("{BUSINESS_NAME}", businessName || "our business")
      + (businessType ? `\n\nThis business specializes in: ${businessType}` : "");

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      system: systemPrompt,
      messages: messages.map((m: Message) => ({
        role: m.role,
        content: m.content,
      })),
    });

    const text = response.content[0].type === "text" ? response.content[0].text : "";

    return Response.json({ message: text });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: "Failed to get AI response" },
      { status: 500 }
    );
  }
}
