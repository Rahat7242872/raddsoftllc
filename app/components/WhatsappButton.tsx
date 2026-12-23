import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../lib/site";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Raddsoft LLC on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-600/30 transition-transform duration-300 hover:scale-110 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <span aria-hidden="true" className="absolute h-full w-full animate-ping rounded-full bg-green-400 opacity-30" />
      <FaWhatsapp size={26} className="relative" />
    </a>
  );
}
