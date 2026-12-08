// WhatsApp bot contact details. Number is in international format, digits only.
export const WHATSAPP_NUMBER = '919180390353';

export const WHATSAPP_DISPLAY_NUMBER = '+91-9180390353';

export const WHATSAPP_DEFAULT_MESSAGE =
    "Hi Kartavya Technology — I'd like to know how AI can help my business.";

// Builds a wa.me click-to-chat link that opens the bot with a prefilled message.
export const whatsappLink = (message = WHATSAPP_DEFAULT_MESSAGE) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
