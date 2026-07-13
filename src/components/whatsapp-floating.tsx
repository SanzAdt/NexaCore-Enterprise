import { MessageCircle } from "lucide-react";

export function WhatsappFloating() {
  return (
    <a href="/contact" className="fixed bottom-5 left-5 z-40 rounded-full bg-security p-3 text-white shadow-lg" aria-label="Contact via WhatsApp">
      <MessageCircle size={18} />
    </a>
  );
}
