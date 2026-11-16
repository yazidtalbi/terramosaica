export const contactEmail = "info@terramosaica.com";
export const contactPhone = "+212 664-960189";
export const contactPhoneHref = "tel:+212664960189";
export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_1 || contactPhone;
export const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`;
export const instagramUrl = "https://www.instagram.com/terramosaica/";
