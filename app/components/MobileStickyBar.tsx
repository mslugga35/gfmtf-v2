"use client";

import { Phone, MessageSquare } from "lucide-react";

export default function MobileStickyBar() {
  return (
    <div className="mobile-sticky-bar">
      <a href="tel:+16892093956" className="btn btn-primary">
        <Phone size={18} />
        <span>Call Now</span>
      </a>
      <a href="sms:+16892093956" className="btn btn-ghost">
        <MessageSquare size={18} />
        <span>Text</span>
      </a>
    </div>
  );
}
