export function normalizeMessage(value: string): string {
    return value.normalize('NFKC')
        .replace(/\bbasecamp\b/gi, 'base camp')
        .replace(/\btrekkng\b/gi, 'trekking')
        .replace(/\btreking\b/gi, 'trekking')
        .replace(/\bpakage\b/gi, 'package')
        .replace(/\biternary\b/gi, 'itinerary')
        .replace(/\bitenary\b/gi, 'itinerary')
        .replace(/\bhow\s+r\s+u\b/gi, 'how are you')
        .replace(/\bhow\s+are\s+u\b/gi, 'how are you')
        .replace(/\bthank\s+u\b/gi, 'thank you')
        .replace(/\s+/g, ' ')
        .trim();
}

export function conversationReply(value: string): string | undefined {
    const q = normalizeMessage(value)
        .toLowerCase()
        .replace(/[\p{P}\p{S}]+/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    if (/^(hi+|hy+|hey+|hello+|hlo|good morning|good afternoon|good evening)$/.test(q))
        return 'Hello! Welcome to Indus Trekking & Tour. How can I help you plan your adventure in Pakistan?';

    if (/^(how are you|how are you doing|how do you do|how is it going|hi how are you|hello how are you)$/.test(q))
        return 'Thanks for asking! I am here to help you explore Pakistan. Are you interested in trekking, climbing, expeditions or sightseeing?';

    if (/^(assalam o alaikum|assalamualaikum|assalamu alaikum|salam|salaam)$/.test(q))
        return 'Wa Alaikum Assalam! Welcome to Indus Trekking & Tour. How can I help you?';

    if (/^(thanks|thank you|thanks a lot|thank you very much|thx|shukriya)$/.test(q))
        return 'You are welcome! Feel free to ask me about our adventures, itineraries or travel planning.';

    if (/^(bye|goodbye|see you|allah hafiz|khuda hafiz)$/.test(q))
        return 'Thank you for visiting Indus Trekking & Tour. We look forward to helping you plan your adventure.';

    if (/^(bonjour|salut)$/.test(q))
        return 'Bonjour ! Comment puis-je vous aider a organiser votre voyage au Pakistan ?';

    if (/^(hola|buenos dias)$/.test(q))
        return 'Hola! Como puedo ayudarte a planificar tu viaje a Pakistan?';

    if (/^(hallo|guten tag)$/.test(q))
        return 'Hallo! Wie kann ich Ihnen bei Ihrer Reiseplanung helfen?';

    if (/^(who are you|what are you|are you a bot|are you human)$/.test(q))
        return 'I am the Indus Website Guide, an automated travel assistant. I can help you explore published adventures and connect with our team.';

    if (/^(ok|okay|great|nice|alright|sure|perfect)$/.test(q))
        return 'What else would you like to know about your adventure?';

    return undefined;
}