import { MessageCircle } from "lucide-react";

type FloatingWhatsappProps = {
  whatsapp: string;
  message: string;
};

export default function FloatingWhatsapp({
  whatsapp,
  message,
}: FloatingWhatsappProps) {
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-full
        bg-[#25D366]
        text-white
        shadow-lg
        transition-all
        duration-300
        hover:scale-110
        hover:shadow-2xl
      "
    >
      <MessageCircle className="h-8 w-8" />
    </a>
  );
}