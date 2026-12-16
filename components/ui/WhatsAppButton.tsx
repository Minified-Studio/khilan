import { whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("আসসালামু আলাইকুম, খিলান।")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp-এ মেসেজ করুন"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center rounded-full bg-ink px-5 font-display font-bold text-plaster shadow-lg hover:bg-slate"
    >
      WhatsApp
    </a>
  );
}
