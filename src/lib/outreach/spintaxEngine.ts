/**
 * @file src/lib/outreach/spintaxEngine.ts
 * 
 * 2026 DYNAMIC SPINTAX & COPY PERMUTATION ENGINE
 * 
 * Prevents text hash comparison and pattern blacklisting across bulk email, SMS, and Social DMs
 * by generating unique, natural text variations for every message.
 */

/**
 * Parses nested Spintax format `{option1|option2|option3}` and returns a randomly selected option.
 */
export function parseSpintax(text: string): string {
  const spintaxRegex = /\{([^{}]+)\}/g;
  
  let result = text;
  while (spintaxRegex.test(result)) {
    result = result.replace(spintaxRegex, (_, choicesStr) => {
      const choices = choicesStr.split('|');
      const index = Math.floor(Math.random() * choices.length);
      return choices[index];
    });
  }
  return result;
}

/**
 * Generates N unique permutations from a spintax template string.
 */
export function generateSpintaxVariations(template: string, count: number = 10): string[] {
  const variations = new Set<string>();
  let attempts = 0;
  const maxAttempts = count * 20;

  while (variations.size < count && attempts < maxAttempts) {
    variations.add(parseSpintax(template));
    attempts++;
  }

  return Array.from(variations);
}

/**
 * Spintax templates for Email & Social DM Outreach
 */
export const SPINTAX_TEMPLATES = {
  permissionIcebreaker: `{Good day|Hello|Greetings}! 👋 Is this the {management team|owner|directorate|executive desk} at *{bizName}* in {area}?

When customers search for *{bizName}* on Google right now, third-party directories and competitor ads show up instead of an official site. We already {built|engineered|staged} a live Official Mobile Website + 24/7 WhatsApp AI Closer for *{bizName}* (₦0 monthly fees).

{May I|Should we|Would you like us to} send your private live preview link and 15s audio briefing?`,

  prototypeDelivery: `Here is your live Official Mobile Website + 24/7 WhatsApp AI prototype for *{bizName}*:
👉 {previewUrl}

🎙️ (Tap the green audio soundwave pill on page for your 15s audio briefing)

⚡ Top 3 High-ROI Capabilities Ready For {bizName}:
• Google Visibility + 24/7 WhatsApp AI Closer (< 3s replies with prices & photos)
• 24/7 Booking + Fake-Alert Proof Deposit Lock (Moniepoint / Paystack verified)
• Instant Solar / Sector BOQ Quoter (₦80k–₦95k one-time • 50% milestone deposit • ₦0/month forever)

Pay 50% (₦40,000) to launch within 48 hours and pay the rest only after live approval on your phone:
📲 WhatsApp: {whatsappUrl}

Best regards,
*{senderName}* • Bethelmind Digital Solutions (CAC Reg: 9912717)`,

  emailSubject: `{Competitors are showing up on Google for {bizName}|Live Mobile Website + 24/7 WhatsApp AI for {bizName}|Stop losing {area} buyers after hours} — Preview Ready`,
};
