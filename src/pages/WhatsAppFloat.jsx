function WhatsAppFloat() {
  const phoneNumber = "917404779615";

  const message = encodeURIComponent(
    "Hello! I visited your portfolio and would like to connect with you."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
      >
        <path d="M16.04 2.67A13.32 13.32 0 0 0 4.5 22.65L2.67 29.33l6.84-1.79A13.33 13.33 0 1 0 16.04 2.67zm0 24.4c-1.98 0-3.92-.53-5.62-1.53l-.4-.24-4.06 1.06 1.08-3.96-.26-.41a11.07 11.07 0 1 1 9.26 5.08zm6.07-8.29c-.33-.17-1.97-.97-2.27-1.08-.3-.11-.53-.17-.75.17-.22.33-.86 1.08-1.05 1.3-.19.22-.39.25-.72.08-.33-.17-1.4-.51-2.67-1.64-.99-.88-1.66-1.97-1.86-2.3-.2-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.55.11-.22.06-.42-.03-.59-.08-.17-.75-1.8-1.03-2.47-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.3.33-1.16 1.13-1.16 2.75s1.19 3.19 1.36 3.41c.17.22 2.34 3.57 5.67 5.01.79.34 1.41.55 1.89.7.79.25 1.5.22 2.06.13.63-.09 1.97-.81 2.25-1.59.28-.78.28-1.44.2-1.59-.09-.14-.31-.22-.64-.39z" />
      </svg>
    </a>
  );
}

export default WhatsAppFloat;