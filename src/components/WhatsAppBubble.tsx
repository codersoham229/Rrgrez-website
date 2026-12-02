"use client";

import React, { useState } from "react";
import { ExternalLink, MessageCircle, Send, X } from "lucide-react";

const QUICK_PROMPTS = [
  "Gifts under ₹999 for a birthday",
  "Bulk festive / return gifts enquiry",
  "Personalised gift box options",
];

const DEMO_WHATSAPP_NUMBER = "918041239800";

function WhatsAppMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="32" r="32" fill="#25A817" />
      <path
        d="M32.02 14.5C22.36 14.5 14.5 22.35 14.5 32.01C14.5 35.42 15.48 38.61 17.17 41.3L15.16 48.66L22.71 46.68C25.32 48.19 28.34 49.05 31.57 49.05H32.02C41.68 49.05 49.53 41.2 49.53 31.54C49.53 21.88 41.68 14.5 32.02 14.5ZM42.26 39.29C41.83 40.51 39.77 41.62 38.76 41.76C37.84 41.89 36.68 41.94 35.4 41.53C34.62 41.28 33.62 40.95 32.35 40.4C27.01 38.09 23.52 32.72 23.25 32.36C22.98 32 21.05 29.43 21.05 26.78C21.05 24.13 22.44 22.82 22.93 22.29C23.42 21.76 24.01 21.63 24.37 21.63C24.73 21.63 25.09 21.63 25.41 21.65C25.74 21.66 26.19 21.52 26.63 22.58C27.08 23.66 28.16 26.31 28.29 26.58C28.43 26.85 28.52 27.16 28.34 27.52C28.16 27.88 28.07 28.11 27.8 28.42C27.53 28.74 27.23 29.13 26.99 29.37C26.72 29.64 26.44 29.93 26.75 30.47C27.07 31.01 28.15 32.79 29.76 34.23C31.83 36.07 33.57 36.64 34.11 36.91C34.65 37.18 34.97 37.14 35.29 36.78C35.6 36.42 36.64 35.21 37 34.67C37.36 34.13 37.72 34.22 38.21 34.4C38.71 34.58 41.36 35.89 41.9 36.16C42.44 36.43 42.8 36.56 42.93 36.79C43.07 37.02 43.07 38.07 42.26 39.29Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function WhatsAppBubble() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const buildWhatsAppUrl = (text: string) => {
    const encoded = encodeURIComponent(text.trim() || "Hi Rangrez Gifts! I'd love help choosing a gift.");
    return `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encoded}`;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {/* Compact Gift Concierge Popover */}
      {open && (
        <div
          role="dialog"
          aria-label="Rangrez Gifts WhatsApp Concierge"
          className="w-[min(340px,calc(100vw-2rem))] rounded-3xl bg-[#FFF8ED] border border-[#292522]/12 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#174F50] text-[#FFF8ED] px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <WhatsAppMark className="w-8 h-8 shrink-0" />
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-fraunces)] text-sm font-bold leading-tight truncate">
                  Rangrez Gift Concierge
                </p>
                <p className="text-[11px] text-[#F2BD4B] font-medium">
                  WhatsApp Chat · Demo Preview
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
              className="p-1.5 rounded-full text-[#FFF8ED]/80 hover:text-[#FFF8ED] hover:bg-[#FFF8ED]/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3">
            <div className="rounded-2xl rounded-tl-sm bg-white border border-[#292522]/10 p-3 text-xs text-[#292522] leading-relaxed shadow-xs">
              Namaste! Looking for a birthday hamper, custom mug, or bulk
              festive favours? Pick a quick topic or send us a note.
            </div>

            <div className="space-y-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <a
                  key={prompt}
                  href={buildWhatsAppUrl(prompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F6EBE0]/80 hover:bg-[#F2BD4B]/30 border border-[#292522]/8 text-xs font-medium text-[#292522] transition-colors"
                >
                  <span className="truncate">{prompt}</span>
                  <ExternalLink className="w-3 h-3 text-[#174F50] shrink-0" />
                </a>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your gift question..."
                aria-label="WhatsApp message"
                className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-white border border-[#292522]/15 text-xs text-[#292522] placeholder:text-[#5D544D]/70 focus:outline-none focus:border-[#174F50]"
              />
              <button
                type="submit"
                aria-label="Start WhatsApp chat"
                className="w-9 h-9 rounded-full bg-[#25A817] hover:bg-[#1f9113] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Bubble Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close WhatsApp gift chat" : "Chat with Rangrez Gifts on WhatsApp"}
        aria-expanded={open}
        className="group relative inline-flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174F50] cursor-pointer"
      >
        {!open && (
          <span className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF8ED] text-[#292522] text-xs font-semibold border border-[#292522]/12 shadow-md opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
            <MessageCircle className="w-3.5 h-3.5 text-[#174F50]" />
            Gift Help on WhatsApp
          </span>
        )}
        <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full ring-2 ring-[#FFF8ED] shadow-lg shadow-[#292522]/20 transition-transform duration-200 group-hover:scale-105 group-active:scale-95 overflow-hidden flex items-center justify-center bg-[#25A817]">
          {open ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <WhatsAppMark className="w-full h-full" />
          )}
        </span>
      </button>
    </div>
  );
}
