import { MessageCircle } from "lucide-react";

export function WhatsappFloat() {
  return (
    <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-105 hover:bg-green-600" aria-label="Chat on WhatsApp">
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
