export const WHATSAPP_NUMBER = '919944349494';
export const WHATSAPP_DISPLAY_NUMBER = '+91 99443 49494';

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
