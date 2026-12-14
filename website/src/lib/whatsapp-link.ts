export const defaultWhatsAppMessage = "Hello Indus Trekking & Tour Team,\n\nI'm interested in exploring your travel and adventure packages in Pakistan. Could you please share information about available trips, itineraries, pricing, and booking arrangements?\n\nThank you!";

export function whatsappLink(value: string, message = defaultWhatsAppMessage): string {
  const input = value.trim();
  let number = input;
  if (/^https?:/i.test(input)) {
    try {
      const url = new URL(input);
      if (url.protocol !== 'https:' || url.username || url.password || url.port) return '';
      if (url.hostname === 'wa.me') number = url.pathname.replace(/^\/|\/$/g, '');
      else if (['api.whatsapp.com','web.whatsapp.com'].includes(url.hostname) && url.pathname === '/send') number = url.searchParams.get('phone') || '';
      else return '';
    } catch { return ''; }
  }
  if (!/^\+?[\d ().-]+$/.test(number)) return '';
  const digits = number.replace(/\D/g, '').replace(/^00/, '');
  if (!/^[1-9]\d{9,14}$/.test(digits)) return '';
  return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message || defaultWhatsAppMessage);
}

export function whatsappPageMessage(pathname: string, heading?: string): string {
  const parts = pathname.split('/').filter(Boolean);
  const category = parts[0];
  if (!['trekking','expeditions','climbing','journeys','destinations'].includes(category) || parts.length !== 2 || ['custom','compare'].includes(parts[1])) return defaultWhatsAppMessage;
  if (category === 'destinations' && ['trekking','expeditions','climbing','journeys','tours'].includes(parts[1])) return defaultWhatsAppMessage;
  const name = (heading || '').replace(/\s+/g, ' ').trim().slice(0, 160) || parts[1].split('-').map(word=>word.charAt(0).toUpperCase()+word.slice(1)).join(' ');
  return "Hello Indus Trekking & Tour Team,\n\nI'm interested in " + name + ". Could you please share the available itineraries, departure dates, package pricing, and booking requirements?\n\nThank you!";
}
