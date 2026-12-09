"use client";

import React from "react";
import Image from "next/image";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917994455922"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95 pointer-events-auto"
    >
      <Image
        src="/WhatsApp_icon.webp"
        alt=""
        width={56}
        height={56}
        className="w-12 h-12 md:w-14 md:h-14 object-contain drop-shadow-md"
      />
    </a>
  );
}
