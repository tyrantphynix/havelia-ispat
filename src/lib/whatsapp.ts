import { company } from './data';

export interface WhatsAppCartLine {
  name: string;
  quantity: number;
  unit: string;
  note?: string;
}

export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const num = (phoneNumber || company.whatsappNumber).replace(/[^0-9]/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function buildRfqMessage(params: {
  lang: 'en' | 'hi';
  items: WhatsAppCartLine[];
  notes?: string;
  customerName?: string;
  customerPhone?: string;
  customerCompany?: string;
  deliveryLocation?: string;
  branchName?: string;
  extraMessage?: string;
}): string {
  const lines: string[] = [];
  if (params.lang === 'hi') {
    lines.push('नमस्ते हवेलिया इस्पात टीम,');
    lines.push('मुझे निम्नलिखित सामग्री के लिए कोटेशन चाहिए:');
  } else {
    lines.push('Hello Havelia Ispat Team,');
    lines.push('Please share today’s quotation for the following requirement:');
  }
  lines.push('');

  if (params.branchName) {
    lines.push(`${params.lang === 'hi' ? 'शाखा' : 'Preferred Branch'}: ${params.branchName}`);
  }
  if (params.customerName) {
    lines.push(`${params.lang === 'hi' ? 'नाम' : 'Name'}: ${params.customerName}`);
  }
  if (params.customerCompany) {
    lines.push(`${params.lang === 'hi' ? 'कंपनी' : 'Company'}: ${params.customerCompany}`);
  }
  if (params.customerPhone) {
    lines.push(`${params.lang === 'hi' ? 'फ़ोन' : 'Phone'}: ${params.customerPhone}`);
  }
  if (params.deliveryLocation) {
    lines.push(`${params.lang === 'hi' ? 'डिलीवरी स्थान' : 'Site Location'}: ${params.deliveryLocation}`);
  }

  if (params.items.length > 0) {
    lines.push('');
    lines.push(params.lang === 'hi' ? '--- सामग्री सूची ---' : '--- Material List ---');
    params.items.forEach((item, idx) => {
      const noteText = item.note ? ` (${item.note})` : '';
      lines.push(`${idx + 1}. ${item.name} — ${item.quantity} ${item.unit}${noteText}`);
    });
  }

  if (params.extraMessage) {
    lines.push('');
    lines.push(`${params.lang === 'hi' ? 'विवरण' : 'Details'}: ${params.extraMessage}`);
  }

  if (params.notes) {
    lines.push('');
    lines.push(`${params.lang === 'hi' ? 'टिप्पणी' : 'Note'}: ${params.notes}`);
  }

  lines.push('');
  lines.push(params.lang === 'hi' ? 'धन्यवाद।' : 'Thank you.');
  return lines.join('\n');
}

