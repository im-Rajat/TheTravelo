import { SITE_CONTACT } from '../data/travelData';

export function WhatsAppButton() {
  const prefilledText = encodeURIComponent(
    'Hello THE TRAVELO! I would like to enquire about flights or travel packages.'
  );
  const href = `${SITE_CONTACT.whatsappUrl}?text=${prefilledText}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
      className="group fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl ring-4 ring-white/80 transition duration-200 hover:scale-105 hover:bg-[#1ebe5d]"
    >
      {/* WhatsApp glyph */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current transition group-hover:scale-110"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.353.615 4.651 1.784 6.678L2.667 29.333l6.827-1.79A13.28 13.28 0 0 0 16.004 29.333C23.37 29.333 29.333 23.37 29.333 16S23.37 2.667 16.004 2.667Zm0 24.228a10.85 10.85 0 0 1-5.535-1.516l-.397-.236-4.052 1.062 1.081-3.95-.259-.406A10.86 10.86 0 0 1 5.105 16c0-6.009 4.89-10.896 10.899-10.896 6.005 0 10.893 4.887 10.893 10.896 0 6.005-4.888 10.895-10.893 10.895Zm5.975-8.16c-.327-.164-1.938-.956-2.239-1.065-.3-.109-.519-.164-.737.164-.218.327-.846 1.065-1.037 1.284-.191.218-.382.246-.709.082-.327-.164-1.383-.51-2.634-1.625-.974-.869-1.632-1.943-1.823-2.27-.191-.327-.02-.504.144-.667.147-.147.327-.382.491-.573.164-.191.218-.327.327-.546.109-.218.055-.409-.027-.573-.082-.164-.737-1.776-1.01-2.432-.266-.638-.536-.552-.737-.562-.191-.01-.409-.012-.627-.012s-.573.082-.873.409c-.3.327-1.146 1.12-1.146 2.732s1.173 3.168 1.337 3.387c.164.218 2.309 3.526 5.593 4.944.781.337 1.391.539 1.867.69.784.249 1.498.214 2.062.13.629-.094 1.938-.792 2.211-1.557.273-.764.273-1.42.191-1.557-.082-.137-.3-.218-.627-.382Z" />
      </svg>
    </a>
  );
}
