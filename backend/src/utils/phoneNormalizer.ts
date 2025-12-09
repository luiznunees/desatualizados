export const normalizePhone = (phone: string): string => {
    // Remove non-numeric characters
    let numeric = phone.replace(/\D/g, '');

    // Check if it starts with 55 (Brazil country code), if not, maybe add it?
    // User prompt example: "51 980985330" -> "51980985330" (for WAHA API)
    // WAHA usually expects country code. Providing "55" prefix is safer for WAHA if not present, 
    // but the prompt example "51980985330" implies NO country code or maybe it's local.
    // Wait, WAHA documentation usually requires country code for chatId: `5551980985330@c.us`.
    // The prompt says: "51 980985330 (formato: 51980985330 para API WAHA)"
    // And in the code snippet: `chatId: ${phone}@c.us`.
    // If the user said "51980985330 for API WAHA", I will respect that exact format (DDD + Number).
    // However, standard WAHA/WhatsApp usually needs "55" for Brazil. 
    // I will implement a check: if length is 10 or 11 (DDD+Number), prepend 55.
    // BUT the user explicit examples "51980985330" might mean they handle "55" internally or the instance is local.
    // Let's look at the `sendWhatsAppMessage` snippet in prompt:
    // `chatId: ${phone}@c.us`.
    // If `phone` is 51980985330, then `51980985330@c.us`. This is 11 digits.
    // Usually it accepts this if the instance country is set.
    // I will just strip non-numerics as requested.

    return numeric;
};

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
