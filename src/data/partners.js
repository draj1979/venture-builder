import { FaAws, FaHeadset, FaPhoneAlt } from 'react-icons/fa';
import { SiAnthropic, SiDeepgram, SiGooglecloud, SiMeta, SiOpenai } from 'react-icons/si';

// Partners without a `Logo` show the first letter of their name instead.
export const partners = [
    {
        name: 'Anthropic',
        Logo: SiAnthropic,
        technology: 'Claude AI models',
        benefit: 'Claude is strong at careful reasoning, working through long documents and following instructions. That helps us build assistants for detailed work, such as reviewing paperwork, researching a question in depth and answering customer queries.',
    },
    {
        name: 'OpenAI',
        Logo: SiOpenai,
        technology: 'GPT and voice models',
        benefit: 'OpenAI models work with text, speech and images. That helps us build assistants that can hold a spoken conversation, reply in writing and create content for your brand.',
    },
    {
        name: 'Meta',
        Logo: SiMeta,
        technology: 'WhatsApp Business Platform and Llama',
        benefit: 'WhatsApp is where many Indian customers already are. The WhatsApp Business Platform lets us put AI agents right there, and Llama open models give us another option when cost or control matters most.',
    },
    {
        name: 'AWS',
        Logo: FaAws,
        technology: 'Cloud infrastructure',
        benefit: 'AWS offers computing, storage and security services, with data centre regions in India. That helps us run products that can grow as your business grows.',
    },
    {
        name: 'Google Cloud',
        Logo: SiGooglecloud,
        technology: 'Cloud and AI services',
        benefit: 'Google Cloud offers infrastructure, data and AI services, with data centre regions in India. That gives us more choice in how we host and build each solution.',
    },
    {
        name: 'Plivo',
        Logo: FaPhoneAlt,
        technology: 'Voice and messaging APIs',
        benefit: 'Plivo provides programmable calling and messaging. That helps us connect AI agents to phone calls and text messages.',
    },
    {
        name: 'Exotel',
        Logo: FaHeadset,
        technology: 'Cloud telephony for India',
        benefit: 'Exotel provides business calling and customer engagement services in India. That helps our voice agents answer and make calls on Indian phone numbers.',
    },
    {
        name: 'Deepgram',
        Logo: SiDeepgram,
        technology: 'Speech recognition and voice',
        benefit: 'Deepgram turns speech into text and text into speech. That helps our voice agents understand callers and reply quickly.',
    },
];
