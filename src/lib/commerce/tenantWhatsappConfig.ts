import fs from 'fs';
import path from 'path';

export interface WhatsAppFaqItem {
  id: string;
  keyword: string;
  question: string;
  answer: string;
  priceNgn?: number;
}

export interface TenantWhatsAppConfig {
  tenantId: string;
  businessName: string;
  enabled: boolean;
  providerMode: 'meta_cloud' | 'evolution';
  phoneNumberId?: string;
  handoverPhone: string;
  welcomeMessage: string;
  bookingPrompt: string;
  includePaystackTrigger: boolean;
  paystackPaymentLink?: string;
  faqMenu: WhatsAppFaqItem[];
  updatedAt: string;
}

const LOCAL_WA_CONFIG_PATH = path.join(process.cwd(), 'local_db', 'tenant_whatsapp_configs.json');
const TMP_WA_CONFIG_PATH = path.join('/tmp', 'tenant_whatsapp_configs.json');

function readConfigs(): Record<string, TenantWhatsAppConfig> {
  for (const filePath of [TMP_WA_CONFIG_PATH, LOCAL_WA_CONFIG_PATH]) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {}
  }
  return {};
}

function writeConfigs(configs: Record<string, TenantWhatsAppConfig>): void {
  const payload = JSON.stringify(configs, null, 2);
  for (const filePath of [LOCAL_WA_CONFIG_PATH, TMP_WA_CONFIG_PATH]) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, payload, 'utf8');
      return;
    } catch {}
  }
}

export function getTenantWhatsAppConfig(tenantId: string, businessName = 'Your Business'): TenantWhatsAppConfig {
  const all = readConfigs();
  if (all[tenantId]) return all[tenantId];
  return {
    tenantId,
    businessName,
    enabled: true,
    providerMode: 'meta_cloud',
    handoverPhone: '',
    welcomeMessage: `Hello! Welcome to ${businessName}. Reply with a number or keyword below to get instant prices, book a service, or speak to our desk.`,
    bookingPrompt: 'Please reply with your Full Name, Service Needed, and Preferred Date/Location so our desk can confirm immediately.',
    includePaystackTrigger: true,
    faqMenu: [
      {
        id: 'faq-price',
        keyword: 'price',
        question: '1. View Prices & Packages',
        answer: `Our standard packages start from ₦25,000. Reply "BOOK" to reserve a slot or "AGENT" to speak with our sales desk.`,
      },
      {
        id: 'faq-hours',
        keyword: 'hours',
        question: '2. Opening Hours & Location',
        answer: `We operate Mon–Sat, 8:00 AM – 6:00 PM WAT. Reply "AGENT" for direct assistance.`,
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}

export function saveTenantWhatsAppConfig(
  tenantId: string,
  patch: Partial<TenantWhatsAppConfig>
): TenantWhatsAppConfig {
  const all = readConfigs();
  const current = getTenantWhatsAppConfig(tenantId, patch.businessName || 'Your Business');
  const next: TenantWhatsAppConfig = {
    ...current,
    ...patch,
    tenantId,
    faqMenu: Array.isArray(patch.faqMenu) ? patch.faqMenu : current.faqMenu,
    updatedAt: new Date().toISOString(),
  };
  all[tenantId] = next;
  writeConfigs(all);
  return next;
}

export function simulateTenantWhatsAppReply(
  config: TenantWhatsAppConfig,
  incomingText: string
): { route: 'faq' | 'booking' | 'handover' | 'welcome'; reply: string } {
  const msg = String(incomingText || '').trim().toLowerCase();
  if (!msg) {
    return { route: 'welcome', reply: config.welcomeMessage };
  }
  if (msg.includes('agent') || msg.includes('human') || msg.includes('staff') || msg.includes('help')) {
    const contactNote = config.handoverPhone
      ? ` Our desk (${config.handoverPhone}) has been notified and will reply shortly.`
      : ' Our sales desk has been notified and will reply shortly.';
    return { route: 'handover', reply: `Routing you to a human representative now.${contactNote}` };
  }
  if (msg.includes('book') || msg.includes('order') || msg.includes('schedule')) {
    const payNote =
      config.includePaystackTrigger && config.paystackPaymentLink
        ? `\n\nReady to lock your slot? Pay securely here: ${config.paystackPaymentLink}`
        : '';
    return { route: 'booking', reply: `${config.bookingPrompt}${payNote}` };
  }
  const matched = config.faqMenu.find(
    (item) =>
      msg.includes(item.keyword.toLowerCase()) ||
      msg === item.question.charAt(0)
  );
  if (matched) {
    const priceSuffix = matched.priceNgn ? ` (₦${matched.priceNgn.toLocaleString()})` : '';
    return { route: 'faq', reply: `${matched.question}${priceSuffix}\n${matched.answer}` };
  }
  const menuLines = config.faqMenu.map((f) => `• ${f.question} (type "${f.keyword}")`).join('\n');
  return {
    route: 'welcome',
    reply: `${config.welcomeMessage}\n\n${menuLines}\n• Type "BOOK" to place an order/booking\n• Type "AGENT" to speak to staff`,
  };
}
