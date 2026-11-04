export const OPEN_WHATSAPP_EVENT = 'open-whatsapp'

export function openWhatsAppPanel() {
  window.dispatchEvent(new Event(OPEN_WHATSAPP_EVENT))
}
